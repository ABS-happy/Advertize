import { useState } from 'react';
import { BRANDS, CURRENT_USER, REELS } from '../data/catalog';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface UserProfileScreenProps {
  followedBrandIds: string[];
  likedReelIds: string[];
  onToggleFollow: (brandId: string) => void;
  onOpenBrand: (brandId: string) => void;
  onSelectReel: (reelId: string) => void;
  onEditInterests: () => void;
  onResetPreferences: () => void;
}

export function UserProfileScreen({
  followedBrandIds,
  likedReelIds,
  onToggleFollow,
  onOpenBrand,
  onSelectReel,
  onEditInterests,
  onResetPreferences,
}: UserProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<'following' | 'liked'>('following');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const likedReels = REELS.filter((r) => likedReelIds.includes(r.id));

  return (
    <div className="min-h-screen w-full max-w-[960px] mx-auto pt-6 md:pt-8 pb-24 md:pb-12 flex flex-col gap-5">
      {/* Top Bar */}
      <header className="px-4 md:px-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <SafeImage
            src={CURRENT_USER.avatar}
            alt={`${CURRENT_USER.name} avatar`}
            fallbackIcon="person"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-primary shrink-0"
          />
          <div className="flex flex-col min-w-0 gap-0.5">
            <h1 className="font-display text-[22px] md:text-[28px] font-bold leading-[28px] text-on-surface truncate">
              {CURRENT_USER.handle}
            </h1>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] font-bold text-primary tabular-nums">
                {followedBrandIds.length} FOLLOWING
              </span>
              <span className="font-body text-[12px] text-on-surface-variant tabular-nums">
                · {likedReelIds.length} Liked
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          aria-label="Profile settings"
          className="w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant inline-flex items-center justify-center shrink-0 hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <Icon name="settings" className="text-[20px]" />
        </button>
      </header>

      {/* Two Tabs */}
      <div
        className="px-4 md:px-8 border-b border-outline-variant grid grid-cols-2 max-w-full"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'following'}
          onClick={() => setActiveTab('following')}
          className={`min-h-[44px] py-2.5 font-label text-[13px] font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'following'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-on-surface'
          }`}
        >
          Following Brands
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'liked'}
          onClick={() => setActiveTab('liked')}
          className={`min-h-[44px] py-2.5 font-label text-[13px] font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'liked'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-on-surface'
          }`}
        >
          Liked Reels
        </button>
      </div>

      {/* Panels */}
      <main className="flex-1">
        {activeTab === 'following' ? (
          <section
            role="tabpanel"
            aria-label="Following brands"
            className="px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-2.5"
          >
            {BRANDS.map((brand) => {
              const isFollowing = followedBrandIds.includes(brand.id);
              return (
                <div
                  key={brand.id}
                  className="rounded-[20px] bg-surface-container border border-outline-variant p-3.5 flex items-center justify-between gap-3 hover:border-outline transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenBrand(brand.id)}
                    className="flex items-center gap-3 min-w-0 text-left cursor-pointer flex-1"
                  >
                    <SafeImage
                      src={brand.avatar}
                      alt={`${brand.name} logo`}
                      className="w-11 h-11 rounded-full object-cover border border-outline-variant shrink-0"
                    />
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-headline text-[16px] font-semibold text-on-surface truncate">
                          {brand.name}
                        </span>
                        {brand.verified && (
                          <Icon
                            name="verified"
                            filled
                            className="text-primary text-[15px] shrink-0"
                            ariaLabel="Verified"
                          />
                        )}
                      </div>
                      <span className="font-body text-[12px] text-on-surface-variant truncate">
                        {brand.handle} · {brand.categoryLabel}
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFollow(brand.id)}
                    className={`min-h-[34px] rounded-full px-3.5 py-1 font-label text-[12px] font-bold shrink-0 cursor-pointer transition-colors ${
                      isFollowing
                        ? 'bg-surface-container-highest border border-outline-variant text-on-surface hover:border-primary'
                        : 'bg-primary text-on-primary border border-primary hover:brightness-95'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}
          </section>
        ) : likedReels.length === 0 ? (
          <div className="py-16 px-4 flex flex-col items-center justify-center text-center gap-3">
            <Icon
              name="favorite_border"
              className="text-[40px] text-on-surface-variant"
            />
            <h2 className="font-display text-[20px] font-bold text-on-surface">
              No liked reels yet
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant max-w-xs">
              Double-tap any reel or tap the heart icon to build your collection.
            </p>
          </div>
        ) : (
          <section
            role="tabpanel"
            aria-label="Liked reels"
            className="grid grid-cols-3 md:px-8 gap-0.5 md:gap-2.5"
          >
            {likedReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => onSelectReel(reel.id)}
                className="aspect-[9/16] relative bg-surface-container overflow-hidden md:rounded-[16px] md:border md:border-outline-variant hover:md:border-primary transition-colors cursor-pointer group"
              >
                <SafeImage
                  src={reel.image}
                  alt={`Liked ${reel.productName} reel`}
                  fallbackLabel={reel.productName}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-surface/70 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <span className="absolute bottom-2 left-2 font-mono text-[11px] font-bold text-on-surface tabular-nums">
                  ${reel.price}
                </span>
              </button>
            ))}
          </section>
        )}
      </main>

      {/* Settings Sheet */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center bg-surface/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setSettingsOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Profile preferences"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[400px] rounded-t-[24px] md:rounded-[24px] bg-surface-container/95 backdrop-blur-xl border-t md:border border-outline-variant p-5 pb-8 md:pb-5 flex flex-col gap-3 animate-sheet-up"
          >
            <div
              className="w-10 h-1 rounded-full bg-outline mx-auto md:hidden"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between pb-1">
              <h2 className="font-display text-[20px] font-bold text-on-surface">
                Preferences
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close preferences"
                className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface inline-flex items-center justify-center cursor-pointer"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                onEditInterests();
              }}
              className="w-full min-h-[48px] rounded-[16px] bg-surface-container-high border border-outline-variant hover:border-primary px-4 py-3 flex items-center justify-between text-on-surface cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-3 font-label text-[14px] font-semibold">
                <Icon name="interests" className="text-primary text-[20px]" />
                <span>Edit Your Interests</span>
              </span>
              <Icon name="chevron_right" className="text-on-surface-variant text-[20px]" />
            </button>
            <button
              type="button"
              onClick={() => {
                onResetPreferences();
                setSettingsOpen(false);
              }}
              className="w-full min-h-[48px] rounded-[16px] bg-surface-container-high border border-outline-variant hover:border-error px-4 py-3 flex items-center justify-between text-on-surface cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-3 font-label text-[14px] font-semibold">
                <Icon name="restart_alt" className="text-error text-[20px]" />
                <span>Reset Saved Preferences</span>
              </span>
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
