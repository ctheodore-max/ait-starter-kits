import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_CHAPTERS } from './src/data/allChapters.ts';
import {
  BEGINNER_QUICK_CONCEPTS,
  CHAPTER_ENHANCEMENTS,
} from './src/data/bestsellerEnhancements.ts';
import {
  BOOK_METADATA,
  CURRENCY_PRESETS,
  IMPLEMENTATION_STEPS,
  TABLE_BM1_SCRIPTS_SUMMARY,
  TABLE_BM2_AI_PRIVACY_SUMMARY,
  TABLE_BM3_COMPLIANCE_CROSSWALK,
  TABLE_BM5_SAFEGUARDS,
  TABLE_FM0A_ROI_PORTFOLIO,
  TABLE_FM0_QUICK_START,
  TABLE_FM2_TWELVE_PILLARS,
  TABLE_FM3_MATURITY_MODEL,
  TABLE_FM5_REPOSITORY_INDEX,
} from './src/data/frontAndBackMatter.ts';
import { AuthorSecurityService } from './src/server/tokenSecurity.ts';
import type { CalibrationConfig } from './src/types/book.ts';
import {
  createMonographDocument,
  exportDocxBytes,
} from './src/utils/docxExporter.ts';
import type { DocxBookScope } from './src/utils/docxExporter.ts';
import { generateAllChapterQrZip } from './src/utils/qrPortalHelper.ts';
import type { QrTargetMode } from './src/utils/qrPortalHelper.ts';
import {
  buildStarterKitFiles,
  buildStarterKitZipBlob,
  buildStructuredMarkdownExport,
  DEFAULT_CALIBRATION,
} from './src/utils/starterKitBuilder.ts';
import { buildSingleChapterReaderPayload } from './src/utils/staticReaderPayload.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createAppServer() {
  const app = express();
  const security = new AuthorSecurityService();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // Explicitly block any accidental direct access to private book PDF files
  app.use(['/private_assets', '/assets/aistudio'], (_req, res) => {
    res.status(403).json({ error: 'Direct download of book assets is disabled.' });
  });

  function getClientKey(req: express.Request): string {
    return req.ip || req.socket.remoteAddress || 'unknown';
  }

  function requireAuthor(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ): void {
    if (!security.verifyBearerHeader(req.headers.authorization)) {
      res.status(401).json({ error: 'Author Studio sign-in required.' });
      return;
    }
    next();
  }


  // PUBLIC READER ENDPOINT 1: Signed ?k=cN.<sig> Single-Chapter Starter Kit Only
  app.get('/api/reader/chapter', (req, res) => {
    const token = typeof req.query.k === 'string' ? req.query.k : '';
    const chapterNum = security.verifyChapterToken(token);
    if (chapterNum === null) {
      res.status(403).json({
        error:
          'Valid single-chapter QR scan required. Please scan the QR code printed inside that chapter of your book.',
      });
      return;
    }

    const payload = buildSingleChapterReaderPayload(chapterNum);
    if (!payload) {
      res.status(404).json({ error: 'Chapter starter kit not found.' });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json(payload);
  });

  // PUBLIC READER ENDPOINT 2: Canonical Permanent Book QR Route (/kit/ch00 .. /kit/ch10)
  app.get('/api/reader/kit/:chapterSlug', (req, res) => {
    const slug = (req.params.chapterSlug || '').trim().toLowerCase();
    const match = /^ch(0[0-9]|10)$/.exec(slug);
    if (!match) {
      res.status(404).json({
        error:
          'Unknown chapter starter kit path. Scan the chapter QR code printed inside your book (ch00 through ch10).',
      });
      return;
    }

    const chapterNum = Number(match[1]);
    const payload = buildSingleChapterReaderPayload(chapterNum);
    if (!payload) {
      res.status(404).json({ error: 'Chapter starter kit not found.' });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json(payload);
  });

  // AUTHOR AUTHENTICATION & BOOTSTRAP
  app.get('/api/author/status', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: security.isAuthorConfigured(),
      authenticated: security.verifyBearerHeader(req.headers.authorization),
      hasSigningSecret: security.hasPersistentSigningSecret(),
    });
  });

  app.post('/api/author/bootstrap', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = security.bootstrapAuthorPasscode(passcode, getClientKey(req));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ token: result.token });
  });

  app.post('/api/author/login', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = security.loginAuthor(passcode, getClientKey(req));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ token: result.token });
  });

  app.post('/api/author/logout', (req, res) => {
    security.revokeBearerHeader(req.headers.authorization);
    res.json({ ok: true });
  });

  // PROTECTED AUTHOR STUDIO WORKSPACE DATA
  app.get('/api/author/workspace', requireAuthor, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      chapters: ALL_CHAPTERS,
      enhancements: CHAPTER_ENHANCEMENTS,
      beginnerQuickConcepts: BEGINNER_QUICK_CONCEPTS,
      bookMetadata: BOOK_METADATA,
      currencyPresets: CURRENCY_PRESETS,
      implementationSteps: IMPLEMENTATION_STEPS,
      starterKitFiles: buildStarterKitFiles(ALL_CHAPTERS, DEFAULT_CALIBRATION),
      tables: {
        fm0: TABLE_FM0_QUICK_START,
        fm0a: TABLE_FM0A_ROI_PORTFOLIO,
        fm2: TABLE_FM2_TWELVE_PILLARS,
        fm3: TABLE_FM3_MATURITY_MODEL,
        fm5: TABLE_FM5_REPOSITORY_INDEX,
        bm1: TABLE_BM1_SCRIPTS_SUMMARY,
        bm2: TABLE_BM2_AI_PRIVACY_SUMMARY,
        bm3: TABLE_BM3_COMPLIANCE_CROSSWALK,
        bm5: TABLE_BM5_SAFEGUARDS,
      },
      chapterTokens: security.getAllSignedChapterTokens(),
      hasSigningSecret: security.hasPersistentSigningSecret(),
    });
  });

  // PDF book exports are permanently retired; respond 404 explicitly instead of SPA HTML
  app.all('/api/author/pdf*', (_req, res) => {
    res.status(404).json({
      error: 'PDF book downloads are disabled. Export the unified Word (.docx) handbook instead.',
    });
  });

  // PROTECTED SINGLE UNIFIED WORD (.DOCX) BOOK EXPORT (PYTHON-DOCX + HIGH-RES DIAGRAMS & QR CODES)
  const UNIFIED_DOCX_FILENAME = 'AIT_Complete_Handbook_2027_Edition.docx';

  app.post('/api/author/docx', requireAuthor, async (req, res) => {
    const scope = (req.body?.scope ?? 'complete') as string;
    if (scope !== 'complete') {
      res.status(400).json({
        error:
          'Only the unified master handbook ("complete") is available: AIT_Complete_Handbook_2027_Edition.docx.',
      });
      return;
    }

    const prebuiltPath = path.resolve(__dirname, 'generated_books', UNIFIED_DOCX_FILENAME);

    try {
      let buffer: Buffer;
      if (fs.existsSync(prebuiltPath)) {
        buffer = fs.readFileSync(prebuiltPath);
      } else {
        const mode: QrTargetMode = req.body?.mode === 'github' ? 'github' : 'portal';
        const baseUrl =
          typeof req.body?.baseUrl === 'string' && req.body.baseUrl.trim()
            ? req.body.baseUrl.trim()
            : BOOK_METADATA.canonicalPortalUrl;
        const chapterTokens = security.getAllSignedChapterTokens();
        const doc = await createMonographDocument(ALL_CHAPTERS, 'complete' as DocxBookScope, {
          mode,
          baseUrl,
          chapterTokens,
        });
        buffer = Buffer.from(await exportDocxBytes(doc));
      }

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      );
      res.setHeader('Content-Disposition', `attachment; filename="${UNIFIED_DOCX_FILENAME}"`);
      res.setHeader('Cache-Control', 'no-store');
      res.send(buffer);
    } catch {
      res.status(500).json({ error: 'Failed to serve Word document.' });
    }
  });

  // PROTECTED AUTHOR SIGNED QR ZIP EXPORT
  app.post('/api/author/qr-zip', requireAuthor, async (req, res) => {
    const mode: QrTargetMode = req.body?.mode === 'github' ? 'github' : 'portal';
    const baseUrl =
      typeof req.body?.baseUrl === 'string' && req.body.baseUrl.trim()
        ? req.body.baseUrl.trim()
        : BOOK_METADATA.canonicalPortalUrl;
    try {
      const zipBlob = await generateAllChapterQrZip(
        ALL_CHAPTERS,
        baseUrl,
        mode,
        security.getAllSignedChapterTokens()
      );
      const arrBuf = await zipBlob.arrayBuffer();
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="AIT_All_11_Chapter_QR_Codes.zip"');
      res.send(Buffer.from(arrBuf));
    } catch {
      res.status(500).json({ error: 'Failed to generate QR ZIP archive.' });
    }
  });

  // PROTECTED AUTHOR FULL 11-CHAPTER STARTER KIT ZIP EXPORT
  app.post('/api/author/starter-kit-zip', requireAuthor, async (req, res) => {
    const rawCalib = req.body?.calibration as Partial<CalibrationConfig> | undefined;
    const calibration: CalibrationConfig = {
      organisationName: rawCalib?.organisationName?.trim() || DEFAULT_CALIBRATION.organisationName,
      adminEmail: rawCalib?.adminEmail?.trim() || DEFAULT_CALIBRATION.adminEmail,
      currencyCode: rawCalib?.currencyCode?.trim() || DEFAULT_CALIBRATION.currencyCode,
      currencySymbol: rawCalib?.currencySymbol?.trim() || DEFAULT_CALIBRATION.currencySymbol,
      localeString: rawCalib?.localeString?.trim() || DEFAULT_CALIBRATION.localeString,
      yearPrefix: rawCalib?.yearPrefix?.trim() || DEFAULT_CALIBRATION.yearPrefix,
    };
    try {
      const zipBlob = await buildStarterKitZipBlob(ALL_CHAPTERS, calibration);
      const arrBuf = await zipBlob.arrayBuffer();
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="AIT_Companion_Starter_Kit.zip"');
      res.send(Buffer.from(arrBuf));
    } catch {
      res.status(500).json({ error: 'Failed to bundle Starter Kit ZIP.' });
    }
  });

  // PROTECTED AUTHOR STRUCTURED MARKDOWN BOOK EXPORT (SINGLE UNIFIED BOOK)
  app.post('/api/author/markdown', requireAuthor, (req, res) => {
    const rawScope = req.body?.scope ?? 'complete';
    if (rawScope !== 'complete') {
      res.status(400).json({ error: 'Invalid markdown scope.' });
      return;
    }
    const md = buildStructuredMarkdownExport(ALL_CHAPTERS, 'complete');
    const filename = 'AIT_Complete_Handbook_Ch0_to_Ch10.md';
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.send(md);
  });

  return { app, security };
}

async function startServer() {
  const { app } = createAppServer();
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`AIT Monograph & Companion Portal listening on http://0.0.0.0:${port}`);
  });
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isEntrypoint) {
  startServer().catch((err) => {
    console.error('Server startup failure:', err);
    process.exit(1);
  });
}
