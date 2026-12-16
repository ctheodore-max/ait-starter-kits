import crypto from 'node:crypto';

export interface ScryptCredential {
  salt: string;
  hash: string;
}

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_AUTH_ATTEMPTS = 10;

// Deterministic server-only fallback HMAC derivation bound to this applet ID so
// signed chapter QR passes issued in dev preview and published Cloud Run agree
// seamlessly when QR_SIGNING_SECRET env var is not explicitly configured.
const PROJECT_SIGNING_CONTEXT = 'ait-companion-monograph::1b0789a6-22f7-4ca0-b676-babbeb17e98a::v2026';

export class AuthorSecurityService {
  private readonly fallbackSigningSecret: string;
  private claimedCredential: ScryptCredential | null = null;
  private readonly sessions = new Map<string, number>();
  private readonly failedAttempts = new Map<string, { count: number; resetAt: number }>();

  constructor(customSecret?: string) {
    this.fallbackSigningSecret =
      customSecret ||
      crypto.createHash('sha256').update(PROJECT_SIGNING_CONTEXT).digest('hex');
  }

  private getSigningKey(): string {
    const envSecret = process.env.QR_SIGNING_SECRET?.trim();
    return envSecret && envSecret.length >= 16 ? envSecret : this.fallbackSigningSecret;
  }

  public hasPersistentSigningSecret(): boolean {
    const envSecret = process.env.QR_SIGNING_SECRET?.trim();
    return Boolean(envSecret && envSecret.length >= 16);
  }

  public signChapterToken(chapterNumber: number): string {
    if (!Number.isInteger(chapterNumber) || chapterNumber < 0 || chapterNumber > 10) {
      throw new Error(`Invalid chapter number: ${chapterNumber}`);
    }
    const sig = crypto
      .createHmac('sha256', this.getSigningKey())
      .update(`ait-chapter:${chapterNumber}`)
      .digest('hex')
      .slice(0, 16);
    return `c${chapterNumber}.${sig}`;
  }

  public getAllSignedChapterTokens(): Record<number, string> {
    const out: Record<number, string> = {};
    for (let ch = 0; ch <= 10; ch += 1) {
      out[ch] = this.signChapterToken(ch);
    }
    return out;
  }

  public verifyChapterToken(token: string | undefined | null): number | null {
    if (!token || typeof token !== 'string') return null;
    const trimmed = token.trim();
    const match = /^c(\d{1,2})\.([a-f0-9]{16})$/i.exec(trimmed);
    if (!match) return null;
    const ch = Number(match[1]);
    if (!Number.isInteger(ch) || ch < 0 || ch > 10) return null;

    const expected = this.signChapterToken(ch);
    const actualBuf = Buffer.from(trimmed.toLowerCase(), 'utf8');
    const expectedBuf = Buffer.from(expected.toLowerCase(), 'utf8');
    if (actualBuf.length !== expectedBuf.length) return null;
    return crypto.timingSafeEqual(actualBuf, expectedBuf) ? ch : null;
  }

  public isAuthorConfigured(): boolean {
    const envPass = process.env.AUTHOR_ADMIN_PASSCODE?.trim();
    return Boolean(envPass && envPass.length > 0) || this.claimedCredential !== null;
  }

  private isRateLimited(clientKey: string): boolean {
    const now = Date.now();
    const entry = this.failedAttempts.get(clientKey);
    if (!entry) return false;
    if (now > entry.resetAt) {
      this.failedAttempts.delete(clientKey);
      return false;
    }
    return entry.count >= MAX_AUTH_ATTEMPTS;
  }

  private recordFailure(clientKey: string): void {
    const now = Date.now();
    const entry = this.failedAttempts.get(clientKey);
    if (!entry || now > entry.resetAt) {
      this.failedAttempts.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    } else {
      entry.count += 1;
    }
  }

  private clearFailures(clientKey: string): void {
    this.failedAttempts.delete(clientKey);
  }

  public bootstrapAuthorPasscode(
    passcode: string,
    clientKey = 'local'
  ): { ok: true; token: string } | { ok: false; status: number; error: string } {
    if (this.isRateLimited(clientKey)) {
      return { ok: false, status: 429, error: 'Too many attempts. Try again in 15 minutes.' };
    }
    if (this.isAuthorConfigured()) {
      return { ok: false, status: 403, error: 'Author passcode is already configured.' };
    }
    if (typeof passcode !== 'string' || passcode.trim().length < 8) {
      return { ok: false, status: 400, error: 'Author passcode must be at least 8 characters.' };
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode.trim(), salt, 64).toString('hex');
    this.claimedCredential = { salt, hash };
    this.clearFailures(clientKey);
    return { ok: true, token: this.issueSession() };
  }

  public loginAuthor(
    passcode: string,
    clientKey = 'local'
  ): { ok: true; token: string } | { ok: false; status: number; error: string } {
    if (this.isRateLimited(clientKey)) {
      return { ok: false, status: 429, error: 'Too many sign-in attempts. Please wait 15 minutes.' };
    }
    if (typeof passcode !== 'string' || passcode.length === 0) {
      this.recordFailure(clientKey);
      return { ok: false, status: 401, error: 'Passcode is required.' };
    }

    const envPass = process.env.AUTHOR_ADMIN_PASSCODE?.trim();
    let valid = false;

    if (envPass && envPass.length > 0) {
      const providedDigest = crypto.createHash('sha256').update(passcode.trim()).digest();
      const expectedDigest = crypto.createHash('sha256').update(envPass).digest();
      valid = crypto.timingSafeEqual(providedDigest, expectedDigest);
    } else if (this.claimedCredential) {
      const derived = crypto.scryptSync(
        passcode.trim(),
        this.claimedCredential.salt,
        64
      );
      const stored = Buffer.from(this.claimedCredential.hash, 'hex');
      valid = derived.length === stored.length && crypto.timingSafeEqual(derived, stored);
    }

    if (!valid) {
      this.recordFailure(clientKey);
      return { ok: false, status: 401, error: 'Invalid author passcode.' };
    }

    this.clearFailures(clientKey);
    return { ok: true, token: this.issueSession() };
  }

  private issueSession(): string {
    const token = crypto.randomBytes(32).toString('hex');
    this.sessions.set(token, Date.now() + SESSION_TTL_MS);
    return token;
  }

  public verifyBearerHeader(authHeader: string | undefined): boolean {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) return false;
    const expiresAt = this.sessions.get(token);
    if (!expiresAt) return false;
    if (Date.now() > expiresAt) {
      this.sessions.delete(token);
      return false;
    }
    return true;
  }

  public revokeBearerHeader(authHeader: string | undefined): void {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return;
    const token = authHeader.slice('Bearer '.length).trim();
    if (token) {
      this.sessions.delete(token);
    }
  }
}
