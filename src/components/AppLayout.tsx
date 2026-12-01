import { ReactNode } from 'react';
import { MainTab } from '../types/curio';
import { BottomNavigation } from './BottomNavigation';

interface AppLayoutProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  children: ReactNode;
}

const DESKTOP_TABS: { id: MainTab; label: string; labelJa: string }[] = [
  { id: 'discover', label: 'Discover', labelJa: '発見' },
  { id: 'topics', label: 'Topics', labelJa: 'トピック' },
  { id: 'learning', label: 'My Learning', labelJa: 'マイ学習' },
  { id: 'profile', label: 'Profile', labelJa: 'プロフィール' },
];

export function AppLayout({
  activeTab,
  onSelectTab,
  children,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#13284B] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8 md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('discover')}
            className="justify-self-start text-xl font-bold tracking-tight text-[#13284B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#13284B] rounded"
          >
            Curio
          </button>

          {/* Desktop navigation */}
          <nav
            aria-label="デスクトップナビゲーション"
            className="hidden md:flex items-center gap-7"
          >
            {DESKTOP_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 text-sm whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#13284B] ${
                    active
                      ? 'border-[#13284B] font-semibold text-[#13284B]'
                      : 'border-transparent font-medium text-slate-600 hover:text-[#13284B] hover:border-slate-300'
                  }`}
                >
                  {tab.label} · {tab.labelJa}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:py-8">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onSelectTab={onSelectTab} />
    </div>
  );
}
