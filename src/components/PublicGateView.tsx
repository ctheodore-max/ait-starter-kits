import React, { useEffect, useState } from 'react';
import { BookOpen, KeyRound, Lock, QrCode, ShieldAlert } from 'lucide-react';

interface PublicGateViewProps {
  qrErrorMessage: string | null;
  authorConfigured: boolean;
  onLoginSuccess: (token: string) => void;
  forceShowAuthorLogin?: boolean;
  isStarterKitLanding?: boolean;
}

export const PublicGateView: React.FC<PublicGateViewProps> = ({
  qrErrorMessage,
  authorConfigured,
  onLoginSuccess,
  forceShowAuthorLogin = false,
  isStarterKitLanding = false,
}) => {
  const [showAuthorForm, setShowAuthorForm] = useState<boolean>(forceShowAuthorLogin);
  const [isAuthorConfigured, setIsAuthorConfigured] = useState<boolean>(authorConfigured);
  const [backendStatus, setBackendStatus] = useState<'idle' | 'checking' | 'available' | 'static'>('idle');
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!showAuthorForm) return;
    let active = true;
    setBackendStatus('checking');
    fetch('/api/author/status')
      .then(async (resp) => {
        const ct = resp.headers.get('content-type') || '';
        if (!resp.ok || !ct.includes('application/json')) {
          if (active) setBackendStatus('static');
          return;
        }
        const json = (await resp.json()) as { configured?: boolean };
        if (active) {
          setIsAuthorConfigured(Boolean(json.configured));
          setBackendStatus('available');
        }
      })
      .catch(() => {
        if (active) setBackendStatus('static');
      });
    return () => {
      active = false;
    };
  }, [showAuthorForm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!isAuthorConfigured && passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = isAuthorConfigured ? '/api/author/login' : '/api/author/bootstrap';
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const ct = resp.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setBackendStatus('static');
        setAuthError('Author Studio login requires the local Node server; static GitHub Pages serves public chapter Starter Kits directly.');
        return;
      }
      const json = (await resp.json()) as { token?: string; error?: string };
      if (!resp.ok || !json.token) {
        setAuthError(json.error || 'Authentication failed.');
        return;
      }
      setPasscode('');
      setConfirmPasscode('');
      onLoginSuccess(json.token);
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              Official Book Companion Portal
            </p>
            <p className="font-editorial text-lg font-semibold text-[#0F2942]">
              Administrative Information Technology (AIT)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAuthorForm((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showAuthorForm ? 'Reader Info' : 'Author Studio'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        {isStarterKitLanding && !qrErrorMessage && (
          <div
            role="status"
            className="mb-6 border border-stone-300 border-t-2 border-t-[#14532D] bg-[#F0FDF4] p-4 text-xs text-stone-800"
          >
            <p className="font-semibold uppercase tracking-wider text-[#14532D]">
              Zero-Cost Digital Office (Volume 1) · Official Starter Kit Companion Portal Verified
            </p>
            <p className="mt-1 leading-relaxed text-stone-700">
              You scanned Companion Access Card FM.1. Every chapter (Chapters 0–10) keeps its own dedicated QR code in Section 7 so you only load the exact tools you need—with <strong>zero password</strong>.
              <span className="mt-1 block text-[#0F2942]">
                <strong>Beginner CSV Shortcut:</strong> Inside any chapter kit, click <strong>Copy Row 1 Headers</strong>, paste into Cell A1 of Google Sheets, then click <strong>Data → Split text to columns</strong> (choose <em>Detect automatically</em>, <em>Comma</em>, <em>Semicolon</em>, or <em>Custom</em>).
              </span>
            </p>
          </div>
        )}

        {qrErrorMessage && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 border border-stone-300 border-t-2 border-t-[#9A3412] bg-[#FFF7ED] p-4 text-sm text-stone-800"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#9A3412]">Valid Chapter QR Scan Required</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-700">{qrErrorMessage}</p>
            </div>
          </div>
        )}

        <div className="grid gap-8 border-2 border-[#0F2942] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>Zero-Cost Digital Office (Vol. 1) · Zero Password Required</span>
            </div>
            <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942]">
              Scan Your Chapter QR Code to Open Its Starter Kit Instantly
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Every chapter inside your print, Word, or digital copy of{' '}
              <strong>Administrative Information Technology (AIT)</strong> by Christopher O. Edeyoe
              contains its own unique chapter QR code. Point your phone camera or click the link—no
              password or login needed.
            </p>
            <ul className="mt-5 space-y-3 border-t border-stone-200 pt-4 text-xs leading-relaxed text-stone-700">
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <span>
                  <strong>Direct Chapter Access:</strong> Scanning Chapter 0 opens only Chapter
                  0&apos;s script and templates; scanning Chapter 4 opens only Chapter 4&apos;s tools.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                <span>
                  <strong>Zero Copy-Paste Errors:</strong> Copy verified{' '}
                  <span className="font-mono-code font-semibold">.gs</span> automation scripts, CSV
                  schemas, Docs templates, and AI prompts directly on any device.
                </span>
              </li>
            </ul>
          </div>

          <div className="border-t border-stone-200 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {showAuthorForm ? (
              backendStatus === 'static' ? (
                <div className="flex h-full flex-col justify-between border border-stone-200 bg-[#FBF9F5] p-5 text-xs">
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-[#9A3412]">
                      Static Companion Hosting Active (ait.com.ng)
                    </p>
                    <h2 className="font-editorial mt-1 text-xl font-semibold text-[#0F2942]">
                      Zero-Backend Reader Portal
                    </h2>
                    <p className="mt-2 leading-relaxed text-stone-700">
                      This portal runs 100% statically with zero backend server or sessions required.
                      All reader chapter links (<span className="font-mono-code">/kit/ch00</span>–
                      <span className="font-mono-code">/kit/ch10</span>) unlock their scripts, CSV
                      schemas, and Docs templates directly in the browser.
                    </p>
                    <p className="mt-3 leading-relaxed text-stone-600">
                      Author Word (.docx) manuscript generation runs inside the local Node workspace
                      (<span className="font-mono-code">npm run dev</span>).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAuthorForm(false)}
                    className="mt-4 w-full border border-[#0F2942] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:bg-[#F3EFE8]"
                  >
                    Back to Reader Quick Start
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                      {isAuthorConfigured ? 'Publisher Authentication' : 'First-Run Author Studio Setup'}
                    </p>
                    <h2 className="font-editorial mt-1 text-xl font-semibold text-[#0F2942]">
                      {isAuthorConfigured ? 'Author Studio Sign-In' : 'Claim Author Passcode'}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {isAuthorConfigured
                        ? 'Enter your Author Studio passcode to download book editions and print QR codes.'
                        : 'Set a private passcode (min. 8 characters) to lock Author Studio book downloads and QR publishing.'}
                    </p>
                  </div>

                  {authError && (
                    <div
                      role="alert"
                      className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-800"
                    >
                      {authError}
                    </div>
                  )}

                  <div>
                    <label htmlFor="author-passcode" className="block text-xs font-semibold text-[#1C1917]">
                      Author Passcode
                    </label>
                    <input
                      id="author-passcode"
                      type="password"
                      required
                      minLength={isAuthorConfigured ? 1 : 8}
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter author passcode..."
                      className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
                    />
                  </div>

                  {!isAuthorConfigured && (
                    <div>
                      <label
                        htmlFor="author-passcode-confirm"
                        className="block text-xs font-semibold text-[#1C1917]"
                      >
                        Confirm Passcode
                      </label>
                      <input
                        id="author-passcode-confirm"
                        type="password"
                        required
                        minLength={8}
                        value={confirmPasscode}
                        onChange={(e) => setConfirmPasscode(e.target.value)}
                        placeholder="Confirm passcode..."
                        className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || backendStatus === 'checking'}
                    className="w-full bg-[#0F2942] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#193d5f] disabled:opacity-60"
                  >
                    {isSubmitting
                      ? 'Verifying...'
                      : isAuthorConfigured
                      ? 'Unlock Author Studio'
                      : 'Set Passcode & Enter Studio'}
                  </button>
                </form>
              )
            ) : (
              <div className="flex h-full flex-col justify-between bg-[#FBF9F5] p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                    3-Second Reader Quick Start
                  </p>
                  <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-700">
                    <li>
                      <strong>1. Open Your Camera:</strong> Point your phone camera at the QR box
                      printed inside the chapter you are studying or deploying.
                    </li>
                    <li>
                      <strong>2. Tap the Link:</strong> That chapter&apos;s exact script, Docs
                      template, and CSV columns open immediately with <strong>zero password</strong>.
                    </li>
                    <li>
                      <strong>3. Copy &amp; Launch:</strong> Tap{' '}
                      <span className="font-semibold text-[#0F2942]">Copy Script</span> inside your
                      Google Sheet&apos;s Apps Script editor and follow the 15-minute checklist.
                    </li>
                  </ol>
                </div>
                <p className="mt-5 border-t border-stone-200 pt-3 text-[11px] text-stone-500">
                  Are you the book&apos;s author or publisher? Use the{' '}
                  <button
                    type="button"
                    onClick={() => setShowAuthorForm(true)}
                    className="font-semibold text-[#0F2942] underline underline-offset-2 hover:text-[#9A3412]"
                  >
                    Author Studio button
                  </button>{' '}
                  to export the unified Word (.docx) handbook and printable QR packages.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-200 bg-[#F3EFE8] py-6 text-center text-xs text-stone-600">
        &copy; 2027 Christopher O. Edeyoe · Administrative Information Technology (AIT)
      </footer>
    </div>
  );
};
