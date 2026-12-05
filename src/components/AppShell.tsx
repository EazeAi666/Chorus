import { type ReactNode, useState } from 'react';
import {
  Compass,
  Disc,
  Disc3,
  Gamepad2,
  Globe,
  Globe2,
  Home,
  Menu,
  MessageSquare,
  Radio,
  Search,
  User,
  Users,
  Video,
  X,
} from 'lucide-react';
import type { PageId, UserProfile } from '../types/platform';

interface AppShellProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  user: UserProfile;
  unreadMessages: number;
  onQuickSearch: (query: string) => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: PageId;
  label: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'african-music', label: 'African Music', icon: Globe },
  { id: 'global-music', label: 'Global Music', icon: Globe2 },
  { id: 'radio', label: 'Radio', icon: Radio },
  { id: 'videos', label: 'Music Videos', icon: Video },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'catalogue', label: 'Streaming Arch', icon: Disc },
  { id: 'communities', label: 'Communities', icon: Users },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'live', label: 'Live', icon: Radio },
  { id: 'profile', label: 'Profile', icon: User },
];

export function AppShell({
  activePage,
  onNavigate,
  user,
  unreadMessages,
  onQuickSearch,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activePage)?.label ?? 'Home';

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(headerQuery);
    onNavigate('discover');
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#10111D] text-white">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Primary navigation"
        className="fixed inset-y-0 left-0 z-30 hidden w-[240px] flex-col border-r border-white/8 bg-[#121322] pb-24 lg:flex"
      >
        {/* CHORUS Brand Mark */}
        <div className="flex h-16 items-center gap-3 border-b border-white/8 px-5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#29204D] to-[#9668FF]/50 border border-[#9668FF]/40 shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#36C9E8]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M4 12h3l2-6 4 12 2-6h5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="min-w-0">
            <span className="font-display text-base font-extrabold tracking-wider text-white">
              CHORUS
            </span>
            <p className="text-[10px] uppercase tracking-widest text-[#36C9E8]">
              ONE PLATFORM
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#29204D] text-white'
                    : 'text-[#A5A8B8] hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#36C9E8]' : 'text-[#A5A8B8]'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.id === 'messages' && unreadMessages > 0 && (
                  <span className="font-mono text-xs tabular-nums text-[#36C9E8]">
                    {unreadMessages}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Profile Switcher inside Sidebar */}
        <div className="border-t border-white/8 p-3">
          <button
            type="button"
            onClick={() => handleNavClick(activePage === 'profile' ? 'home' : 'profile')}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/5"
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-full object-cover border border-white/15"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user.name}
              </p>
              <p className="truncate text-xs text-[#A5A8B8]">
                {activePage === 'profile' ? 'Back to Home' : `${user.points.toLocaleString()} pts`}
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-[240px]">
        {/* Top Bar (3-zone contract, <=56px on mobile to honor <=15% sticky budget) */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-white/8 bg-[#10111D]/90 px-4 backdrop-blur-md sm:h-16 sm:gap-8 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A5A8B8] hover:bg-white/5 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-display text-base font-semibold text-white whitespace-nowrap shrink-0">
              {activeLabel}
            </span>
          </div>

          {/* Center Search Bar on Tablet/Desktop */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden max-w-md flex-1 md:block"
          >
            <label htmlFor="global-search" className="sr-only">
              Search tracks, artists, and communities
            </label>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A8B8]" />
              <input
                id="global-search"
                type="search"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="Search tracks, artists, communities..."
                className="h-9 w-full rounded-xl border border-white/10 bg-[#171828] pl-10 pr-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
              />
            </div>
          </form>

          {/* Right Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNavClick(activePage === 'profile' ? 'home' : 'profile')
              }
              className="flex h-9 items-center gap-2 rounded-xl border border-white/12 bg-[#171828] px-3.5 text-xs font-medium text-white transition-colors hover:border-[#9668FF]/60 hover:bg-[#29204D]/60 whitespace-nowrap shrink-0"
            >
              {activePage === 'profile' ? 'Dashboard' : user.username}
            </button>
          </div>
        </header>

        {/* Page Content Viewport (padded bottom for Persistent Player) */}
        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 pb-28 sm:px-8 sm:py-8 sm:pb-28">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-[280px] max-w-[85vw] flex-col border-r border-white/10 bg-[#121322] p-4">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <span className="font-display text-base font-extrabold tracking-wider text-white">
                  CHORUS
                </span>
                <p className="text-[10px] uppercase tracking-widest text-[#36C9E8]">
                  ONE PLATFORM. EVERY VOICE.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A5A8B8] hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mt-4">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#A5A8B8]" />
                <input
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="Search platform..."
                  className="h-10 w-full rounded-xl border border-white/10 bg-[#171828] pl-9 pr-3 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
                />
              </div>
            </form>

            <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#29204D] text-white'
                        : 'text-[#A5A8B8] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? 'text-[#36C9E8]' : 'text-[#A5A8B8]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'messages' && unreadMessages > 0 && (
                      <span className="font-mono text-xs tabular-nums text-[#36C9E8]">
                        {unreadMessages}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-white/8 pt-4">
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-white/5"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-[#A5A8B8]">
                    {user.username}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
