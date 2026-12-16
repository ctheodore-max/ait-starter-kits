import { useCallback, useEffect, useState } from 'react';
import { AccessCardFM1 } from './components/AccessCardFM1.tsx';
import { BookReader, ReaderSectionKey } from './components/BookReader.tsx';
import { DownloadHub } from './components/DownloadHub.tsx';
import { ImplementationGuide } from './components/ImplementationGuide.tsx';
import { OverviewPortal } from './components/OverviewPortal.tsx';
import { PublicGateView } from './components/PublicGateView.tsx';
import { ReaderChapterPortal } from './components/ReaderChapterPortal.tsx';
import { StarterKitExplorer } from './components/StarterKitExplorer.tsx';
import { ActiveTab, TopNav } from './components/TopNav.tsx';
import type {
  AuthorWorkspacePayload,
  CalibrationConfig,
  ReaderUnlockedPayload,
} from './types/book.ts';
import type { ClientQrConfig } from './utils/clientHelpers.ts';
import {
  CLIENT_DEFAULT_CALIBRATION,
  downloadBlobOrBytes,
  padChapterNum,
  resolveClientPublicPortalUrl,
  sanitizeClientPortalBaseUrl,
} from './utils/clientHelpers.ts';
import { buildSingleChapterReaderPayload } from './utils/staticReaderPayload.ts';

const QR_STORAGE_KEY = 'ait_qr_studio_config_v3';
const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

function loadInitialQrConfig(): ClientQrConfig {
  const defaultBase = resolveClientPublicPortalUrl();
  try {
    const raw = localStorage.getItem(QR_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ClientQrConfig>;
      if (parsed.mode === 'github' && parsed.baseUrl) {
        return { mode: 'github', baseUrl: parsed.baseUrl };
      }
      if (parsed.mode === 'portal' && parsed.baseUrl) {
        return {
          mode: 'portal',
          baseUrl: sanitizeClientPortalBaseUrl(parsed.baseUrl),
        };
      }
    }
  } catch {
    // Storage unavailable
  }
  return { mode: 'portal', baseUrl: defaultBase };
}

export default function App() {
  // Author Bearer token lives strictly in memory (never localStorage/sessionStorage)
  const [authorToken, setAuthorToken] = useState<string | null>(null);
  const [authorConfigured, setAuthorConfigured] = useState<boolean>(false);
  const [workspace, setWorkspace] = useState<AuthorWorkspacePayload | null>(null);
  const [readerData, setReaderData] = useState<ReaderUnlockedPayload | null>(null);
  const [qrErrorMessage, setQrErrorMessage] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  const [forceAuthorLogin, setForceAuthorLogin] = useState<boolean>(false);
  const [isStarterKitLanding, setIsStarterKitLanding] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [readerNode, setReaderNode] = useState<ReaderSectionKey>(0);
  const [kitFolder, setKitFolder] = useState<number | 'root'>(0);
  const [focusedChapterOnly, setFocusedChapterOnly] = useState<boolean>(false);
  const [calibration, setCalibration] = useState<CalibrationConfig>(CLIENT_DEFAULT_CALIBRATION);
  const [qrConfig, setQrConfig] = useState<ClientQrConfig>(loadInitialQrConfig);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        QR_STORAGE_KEY,
        JSON.stringify({ mode: qrConfig.mode, baseUrl: qrConfig.baseUrl })
      );
    } catch {
      // Storage unavailable
    }
  }, [qrConfig.mode, qrConfig.baseUrl]);

  const loadAuthorWorkspace = useCallback(async (token: string) => {
    const resp = await fetch('/api/author/workspace', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!resp.ok) {
      setAuthorToken(null);
      setWorkspace(null);
      return;
    }
    const payload = (await resp.json()) as AuthorWorkspacePayload;
    setWorkspace(payload);
    setQrConfig((prev) => ({
      ...prev,
      chapterTokens: payload.chapterTokens,
    }));
  }, []);

  useEffect(() => {
    let active = true;
    const bootstrapPortal = async () => {
      try {
        const pathname = window.location.pathname.trim();
        const hash = window.location.hash.trim();
        const kitPathMatch = /^\/kit\/(ch(?:0[0-9]|10))(?:\/index\.html)?\/?$/i.exec(pathname);
        const hashKitMatch = /^#kit-(ch(?:0[0-9]|10))$/i.exec(hash);
        const matchedKitSlug = (kitPathMatch?.[1] || hashKitMatch?.[1])?.toLowerCase();
        const params = new URLSearchParams(window.location.search);
        const signedToken = params.get('k');
        const legacyKit = params.get('kit');
        const legacyCh = params.get('ch');

        // 100% Static GitHub Pages route resolution: zero backend calls or login required
        if (matchedKitSlug) {
          const chapterNum = Number(matchedKitSlug.slice(2));
          const staticPayload = buildSingleChapterReaderPayload(chapterNum);
          if (!active) return;
          if (staticPayload) {
            setReaderData(staticPayload);
            setQrErrorMessage(null);
          } else {
            setReaderData(null);
            setQrErrorMessage(
              'Unable to open this chapter Starter Kit. Please scan the QR code printed inside your chapter.'
            );
          }
          return;
        }

        if (/^\/starter-kit(?:\/index\.html)?\/?$/i.test(pathname)) {
          if (active) {
            setReaderData(null);
            setQrErrorMessage(null);
            setIsStarterKitLanding(true);
          }
          return;
        }

        if (signedToken) {
          const rResp = await fetch(
            `/api/reader/chapter?k=${encodeURIComponent(signedToken)}`
          );
          if (!active) return;
          const contentType = rResp.headers.get('content-type') || '';
          if (rResp.ok && contentType.includes('application/json')) {
            const payload = (await rResp.json()) as ReaderUnlockedPayload;
            setReaderData(payload);
            setQrErrorMessage(null);
          } else {
            const errJson = contentType.includes('application/json')
              ? ((await rResp.json().catch(() => ({}))) as { error?: string })
              : {};
            setReaderData(null);
            setQrErrorMessage(
              errJson.error ||
                'Invalid or expired QR signature. Please scan the QR code directly inside your printed or digital chapter.'
            );
          }
          return;
        }

        if (legacyKit || legacyCh) {
          setReaderData(null);
          setQrErrorMessage(
            'Direct URL guessing (?kit= or ?ch=) is blocked to protect book copyright. Scan the QR code printed inside your chapter.'
          );
          return;
        }

        if (/^\/kit\//i.test(pathname)) {
          setReaderData(null);
          setQrErrorMessage(
            'Invalid chapter QR path. Scan the exact chapter QR code inside your book (ch00 through ch10).'
          );
          return;
        }
      } catch {
        if (active) {
          setQrErrorMessage('Unable to open the requested companion route.');
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    };

    bootstrapPortal();
    return () => {
      active = false;
    };
  }, []);

  const handleAuthorLoginSuccess = async (token: string) => {
    setAuthorToken(token);
    setAuthorConfigured(true);
    setForceAuthorLogin(false);
    await loadAuthorWorkspace(token);
  };

  const handleSignOutAuthor = async () => {
    if (authorToken) {
      await fetch('/api/author/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authorToken}` },
      }).catch(() => {});
    }
    setAuthorToken(null);
    setWorkspace(null);
    setActiveTab('overview');
  };

  const handleOpenChapterInReader = (chapterNumber: number) => {
    setReaderNode(chapterNumber);
    setActiveTab('reader');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#ch${padChapterNum(chapterNumber)}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapterInKit = (chapterNumber: number, isolated = true) => {
    setKitFolder(chapterNumber);
    setFocusedChapterOnly(isolated);
    setActiveTab('starter-kit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'starter-kit') {
      setFocusedChapterOnly(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadStarterKitZip = async () => {
    if (!authorToken) return;
    setIsZipping(true);
    try {
      const resp = await fetch('/api/author/starter-kit-zip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authorToken}`,
        },
        body: JSON.stringify({ calibration }),
      });
      if (!resp.ok) {
        throw new Error('Starter Kit ZIP failed.');
      }
      const blob = await resp.blob();
      downloadBlobOrBytes(blob, 'AIT_Companion_Starter_Kit.zip', 'application/zip');
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadBookWithQrDocx = async () => {
    if (!authorToken) return;
    const filename = 'AIT_Complete_Handbook_2027_Edition.docx';
    const resp = await fetch('/api/author/docx', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authorToken}`,
      },
      body: JSON.stringify({
        scope: 'complete',
        mode: qrConfig.mode,
        baseUrl: qrConfig.baseUrl,
      }),
    });
    if (!resp.ok) {
      throw new Error('Word monograph export failed.');
    }
    const blob = await resp.blob();
    downloadBlobOrBytes(blob, filename, DOCX_MIME);
  };

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2942]">
        Verifying Companion Pass...
      </div>
    );
  }

  // 1. AUTHOR STUDIO VIEW (Authenticated Author Only)
  if (authorToken && workspace) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
        <TopNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onQuickDownloadKit={handleDownloadStarterKitZip}
          isZipping={isZipping}
          onSignOutAuthor={handleSignOutAuthor}
        />

        <main className="flex-1">
          {activeTab === 'overview' && (
            <OverviewPortal
              bookMetadata={workspace.bookMetadata}
              tables={workspace.tables}
              onNavigateTab={handleSelectTab}
              onOpenChapter={handleOpenChapterInReader}
            />
          )}

          {activeTab === 'reader' && (
            <BookReader
              chapters={workspace.chapters}
              enhancements={workspace.enhancements}
              bookMetadata={workspace.bookMetadata}
              tables={workspace.tables}
              selectedNode={readerNode}
              onSelectNode={setReaderNode}
              onJumpToStarterKitChapter={(ch) => handleOpenChapterInKit(ch, true)}
              qrConfig={qrConfig}
            />
          )}

          {activeTab === 'downloads' && (
            <DownloadHub
              authToken={authorToken}
              onDownloadStarterKit={handleDownloadStarterKitZip}
              isZippingKit={isZipping}
              qrConfig={qrConfig}
            />
          )}

          {activeTab === 'starter-kit' && (
            <StarterKitExplorer
              chapters={workspace.chapters}
              enhancements={workspace.enhancements}
              currencyPresets={workspace.currencyPresets}
              baseFiles={workspace.starterKitFiles}
              calibration={calibration}
              onChangeCalibration={setCalibration}
              selectedFolderChapter={kitFolder}
              onSelectFolderChapter={setKitFolder}
              focusedChapterOnly={focusedChapterOnly}
              onToggleFocusedChapter={setFocusedChapterOnly}
              onDownloadZip={handleDownloadStarterKitZip}
              isZipping={isZipping}
            />
          )}

          {activeTab === 'access-card' && (
            <AccessCardFM1
              chapters={workspace.chapters}
              bookMetadata={workspace.bookMetadata}
              tableFm5={workspace.tables.fm5}
              hasSigningSecret={workspace.hasSigningSecret}
              authToken={authorToken}
              qrConfig={qrConfig}
              onChangeQrConfig={setQrConfig}
              onOpenChapterInReader={handleOpenChapterInReader}
              onOpenChapterInKit={(ch) => handleOpenChapterInKit(ch, true)}
              onDownloadStarterKit={handleDownloadStarterKitZip}
              onDownloadBookWithQrDocx={handleDownloadBookWithQrDocx}
            />
          )}

          {activeTab === 'implementation' && (
            <ImplementationGuide
              steps={workspace.implementationSteps}
              quickConcepts={workspace.beginnerQuickConcepts}
              safeguards={workspace.tables.bm5}
              authToken={authorToken}
            />
          )}
        </main>

        <footer className="mt-16 border-t border-stone-200 bg-[#F3EFE8] py-8 text-xs text-stone-600">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="font-editorial text-sm font-semibold text-[#0F2942]">
                {workspace.bookMetadata.title}
              </p>
              <p className="mt-0.5">
                &copy; 2027 {workspace.bookMetadata.author} · {workspace.bookMetadata.edition}
              </p>
            </div>
            <div className="flex flex-wrap gap-5 font-medium text-[#0F2942]">
              <button type="button" onClick={() => handleSelectTab('downloads')} className="hover:underline">
                Download Word (.docx) Book
              </button>
              <button type="button" onClick={() => handleSelectTab('starter-kit')} className="hover:underline">
                Starter Kit (.zip)
              </button>
              <button type="button" onClick={() => handleSelectTab('access-card')} className="hover:underline">
                Access Card FM.1
              </button>
              <button type="button" onClick={() => handleSelectTab('implementation')} className="hover:underline">
                User Implementation Guide
              </button>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // 2. LOCKED SINGLE-CHAPTER READER VIEW (?k=<valid_hmac_token> Only)
  if (readerData && !forceAuthorLogin) {
    return (
      <ReaderChapterPortal
        data={readerData}
        onOpenAuthorLogin={() => setForceAuthorLogin(true)}
      />
    );
  }

  // 3. PUBLIC GATE / /starter-kit PORTAL GUIDE / INVALID QR / AUTHOR SIGN-IN VIEW
  return (
    <PublicGateView
      qrErrorMessage={qrErrorMessage}
      authorConfigured={authorConfigured}
      onLoginSuccess={handleAuthorLoginSuccess}
      forceShowAuthorLogin={forceAuthorLogin}
      isStarterKitLanding={isStarterKitLanding}
    />
  );
}
