import React from 'react';
import { Download, LogOut } from 'lucide-react';

export type ActiveTab =
  | 'overview'
  | 'reader'
  | 'downloads'
  | 'starter-kit'
  | 'access-card'
  | 'implementation';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onQuickDownloadKit: () => void;
  isZipping: boolean;
  onSignOutAuthor?: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'reader', label: 'Book Reader' },
  { id: 'downloads', label: 'Downloads' },
  { id: 'starter-kit', label: 'Starter Kit' },
  { id: 'access-card', label: 'Access Card FM.1' },
  { id: 'implementation', label: 'Implementation' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  onQuickDownloadKit,
  isZipping,
  onSignOutAuthor,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Editorial Monograph Title */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="min-w-0 shrink text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] lg:shrink-0"
          aria-label="Return to monograph overview"
        >
          <span className="font-editorial block truncate text-base font-semibold tracking-tight text-[#0F2942] sm:text-lg">
            Administrative Information Technology
          </span>
        </button>

        {/* Zone 2: Primary Navigation (5 concise links) */}
        <nav
          aria-label="Primary monograph navigation"
          className="hidden items-center gap-6 lg:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`shrink-0 whitespace-nowrap border-b-2 py-5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] ${
                  isActive
                    ? 'border-[#0F2942] text-[#0F2942]'
                    : 'border-transparent text-stone-600 hover:border-stone-300 hover:text-[#1C1917]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Download & Author Sign-Out */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onQuickDownloadKit}
            disabled={isZipping}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-[#0F2942] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#FBF9F5] transition-colors hover:bg-[#193d5f] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2 sm:gap-2 sm:px-4 sm:text-xs"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">{isZipping ? 'Building...' : 'Kit (.zip)'}</span>
            <span className="hidden sm:inline">
              {isZipping ? 'Building Kit...' : 'Download Starter Kit'}
            </span>
          </button>
          {onSignOutAuthor && (
            <button
              type="button"
              onClick={onSignOutAuthor}
              title="Sign out of Author Studio"
              aria-label="Sign out of Author Studio"
              className="inline-flex shrink-0 items-center gap-1.5 border border-stone-300 bg-white px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-stone-700 hover:border-[#0F2942] hover:text-[#0F2942]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Lock</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile/tablet sub-navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-4 overflow-x-auto border-t border-stone-200 px-4 py-2 lg:hidden"
      >
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className={`shrink-0 whitespace-nowrap text-xs font-medium uppercase tracking-wider ${
            activeTab === 'overview' ? 'text-[#0F2942] underline underline-offset-4' : 'text-stone-600'
          }`}
        >
          Overview
        </button>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className={`shrink-0 whitespace-nowrap text-xs font-medium uppercase tracking-wider ${
              activeTab === item.id ? 'text-[#0F2942] underline underline-offset-4' : 'text-stone-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
