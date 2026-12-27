import { CURRENT_USER } from '../data/catalog';
import type { NavTab } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface AppNavProps {
  activeTab: NavTab;
  savedCount: number;
  activeFilterCount: number;
  onSelectTab: (tab: NavTab) => void;
  onOpenFilter: () => void;
  onEditInterests: () => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: string }> = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'search' },
  { id: 'saved', label: 'Saved', icon: 'bookmark' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export function AppNav({
  activeTab,
  savedCount,
  activeFilterCount,
  onSelectTab,
  onOpenFilter,
  onEditInterests,
}: AppNavProps) {
  return (
    <>
      {/* Desktop Left Navigation Rail */}
      <aside
        aria-label="Primary navigation"
        className="hidden md:flex fixed top-0 left-0 bottom-0 w-[232px] z-40 bg-surface-container-low border-r border-outline-variant px-4 py-6 flex-col justify-between"
      >
        <div className="flex flex-col gap-8">
          {/* Brand wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 px-2.5 text-left cursor-pointer"
          >
            <span className="font-display text-[22px] font-extrabold tracking-[-0.5px] text-on-surface whitespace-nowrap">
              Advertize
            </span>
            <span className="font-mono text-[11px] font-bold text-primary tracking-[0.5px]">
              REELS
            </span>
          </button>

          {/* Main links */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`min-h-[46px] px-3 rounded-[14px] flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon
                      name={item.icon}
                      filled={active}
                      className="text-[22px]"
                    />
                    <span className="font-label text-[14px] font-semibold">
                      {item.label}
                    </span>
                  </span>
                  {item.id === 'saved' && savedCount > 0 && (
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        active ? 'text-on-primary' : 'text-primary'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Secondary actions */}
          <div className="pt-4 border-t border-outline-variant flex flex-col gap-1.5">
            <button
              type="button"
              onClick={onOpenFilter}
              className="min-h-[44px] px-3 rounded-[14px] flex items-center justify-between text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-3">
                <Icon name="tune" className="text-[20px]" />
                <span className="font-label text-[13px] font-semibold">
                  Filter Feed
                </span>
              </span>
              {activeFilterCount > 0 && (
                <span className="min-w-[20px] h-[20px] px-1 rounded-full bg-primary text-on-primary font-mono text-[11px] font-bold inline-flex items-center justify-center tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onEditInterests}
              className="min-h-[44px] px-3 rounded-[14px] flex items-center gap-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <Icon name="interests" className="text-[20px]" />
              <span className="font-label text-[13px] font-semibold">
                Interests
              </span>
            </button>
          </div>
        </div>

        {/* User footer chip */}
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="p-2 rounded-[16px] hover:bg-surface-container transition-colors flex items-center gap-2.5 text-left cursor-pointer"
        >
          <SafeImage
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.name}
            fallbackIcon="person"
            className="w-9 h-9 rounded-full object-cover border border-primary shrink-0"
          />
          <div className="min-w-0 flex flex-col">
            <span className="font-label text-[13px] font-semibold text-on-surface truncate">
              {CURRENT_USER.handle}
            </span>
            <span className="font-body text-[11px] text-on-surface-variant truncate">
              {CURRENT_USER.name}
            </span>
          </div>
        </button>
      </aside>

      {/* Mobile Minimal 4-Icon Bottom Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/92 backdrop-blur-md border-t border-outline-variant px-3 py-2 grid grid-cols-4 gap-1"
        style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
      >
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelectTab(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 py-1 transition-colors cursor-pointer ${
                active
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon
                name={item.icon}
                filled={active}
                className="text-[22px]"
              />
              <span className="font-label text-[11px] font-bold leading-[13px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
