import { useEffect, useRef, useState } from 'react';
import { formatCompactCount, getBrandById } from '../data/catalog';
import type { AdReel } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface ReelsFeedScreenProps {
  reels: AdReel[];
  initialReelId?: string | null;
  onClearInitialReel?: () => void;
  likedReelIds: string[];
  savedReelIds: string[];
  followedBrandIds: string[];
  isMuted: boolean;
  activeFilterCount: number;
  getReelRatingStats: (reel: AdReel) => {
    average: number;
    count: number;
    userRating: number | null;
  };
  onToggleMute: () => void;
  onOpenFilter: () => void;
  onToggleLike: (reelId: string) => void;
  onLikeOnce: (reelId: string) => void;
  onToggleSave: (reelId: string) => void;
  onToggleFollow: (brandId: string) => void;
  onOpenRate: (reel: AdReel) => void;
  onOpenQuickView: (reel: AdReel) => void;
  onOpenBrand: (brandId: string) => void;
  onShareReel: (reel: AdReel) => void;
  onResetFilters: () => void;
}

export function ReelsFeedScreen({
  reels,
  initialReelId,
  onClearInitialReel,
  likedReelIds,
  savedReelIds,
  followedBrandIds,
  isMuted,
  activeFilterCount,
  getReelRatingStats,
  onToggleMute,
  onOpenFilter,
  onToggleLike,
  onLikeOnce,
  onToggleSave,
  onToggleFollow,
  onOpenRate,
  onOpenQuickView,
  onOpenBrand,
  onShareReel,
  onResetFilters,
}: ReelsFeedScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [burstReelId, setBurstReelId] = useState<string | null>(null);
  const lastTapRef = useRef<{ reelId: string; time: number }>({
    reelId: '',
    time: 0,
  });

  // Scroll to targeted reel when navigated from Explore / Profile / Brand Profile
  useEffect(() => {
    if (!initialReelId || reels.length === 0) return;
    const idx = reels.findIndex((r) => r.id === initialReelId);
    if (idx !== -1 && containerRef.current) {
      const target = containerRef.current.children[idx] as HTMLElement | undefined;
      if (target) {
        target.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        setActiveIndex(idx);
      }
    }
    onClearInitialReel?.();
  }, [initialReelId, reels, onClearInitialReel]);

  // Reset active index when filtered list shrinks
  useEffect(() => {
    if (activeIndex >= reels.length && reels.length > 0) {
      setActiveIndex(0);
      if (containerRef.current) {
        containerRef.current.scrollTo({ top: 0 });
      }
    }
  }, [reels.length, activeIndex]);

  // Track active reel on scroll
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || el.clientHeight === 0) return;
    const nextIdx = Math.round(el.scrollTop / el.clientHeight);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < reels.length) {
      setActiveIndex(nextIdx);
    }
  };

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(reels.length - 1, index));
    const el = containerRef.current;
    if (!el) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  // Keyboard navigation on desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleCardTap = (reelId: string) => {
    const now = Date.now();
    if (
      lastTapRef.current.reelId === reelId &&
      now - lastTapRef.current.time < 280
    ) {
      onLikeOnce(reelId);
      setBurstReelId(reelId);
      window.setTimeout(() => {
        setBurstReelId((cur) => (cur === reelId ? null : cur));
      }, 650);
    }
    lastTapRef.current = { reelId, time: now };
  };

  const activeReel = reels[activeIndex] ?? reels[0];

  if (reels.length === 0) {
    return (
      <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 text-center gap-4 bg-surface">
        <div className="w-16 h-16 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary">
          <Icon name="tune" className="text-[28px]" />
        </div>
        <h2 className="font-display text-[24px] font-bold text-on-surface">
          No drops match those filters
        </h2>
        <p className="font-body text-[14px] text-on-surface-variant max-w-xs">
          Try widening your budget range or clearing a category to keep scrolling.
        </p>
        <div className="flex items-center gap-3 mt-2">
          <button
            type="button"
            onClick={onResetFilters}
            className="min-h-[44px] rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-[13px] font-bold cursor-pointer hover:brightness-95"
          >
            Reset Filters
          </button>
          <button
            type="button"
            onClick={onOpenFilter}
            className="min-h-[44px] rounded-full bg-surface-container-high border border-outline-variant text-on-surface px-5 py-2.5 font-label text-[13px] font-semibold cursor-pointer hover:border-primary"
          >
            Edit Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] flex items-center justify-center md:py-5 overflow-hidden bg-surface">
      {/* Subtle desktop ambient backdrop synced to current reel */}
      {activeReel && (
        <div
          className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <SafeImage
            src={activeReel.image}
            alt=""
            className="w-full h-full object-cover scale-110 blur-[80px] opacity-25 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-surface/65" />
        </div>
      )}

      {/* Stage wrapper */}
      <div className="relative z-10 w-full h-full md:h-[min(860px,calc(100dvh-40px))] md:w-auto md:aspect-[9/16] md:rounded-[28px] md:overflow-hidden md:border md:border-outline-variant md:shadow-[0_24px_80px_rgba(0,0,0,0.65)] bg-surface">
        {/* Minimal Top Overlay */}
        <header className="absolute top-0 inset-x-0 z-30 px-4 pt-4 pb-2 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 pointer-events-auto rounded-full bg-surface/70 backdrop-blur-md border border-outline-variant px-3 py-1.5">
            <span className="font-display text-[15px] font-bold leading-[20px] text-on-surface">
              Advertize
            </span>
            <span className="font-mono text-[11px] font-bold leading-[14px] tracking-[0.4px] text-primary">
              REELS
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
              className="w-10 h-10 rounded-full bg-surface/70 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
            >
              <Icon
                name={isMuted ? 'volume_off' : 'volume_up'}
                className="text-[18px]"
              />
            </button>
            <button
              type="button"
              onClick={onOpenFilter}
              aria-label="Filter ads"
              className="relative w-10 h-10 rounded-full bg-surface/70 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
            >
              <Icon name="tune" className="text-[18px]" />
              {activeFilterCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-mono text-[10px] font-bold inline-flex items-center justify-center ring-2 ring-surface tabular-nums"
                  aria-hidden="true"
                >
                  {activeFilterCount}
                </span>
              )}
              {activeFilterCount === 0 && (
                <span
                  className="sr-only"
                >
                  No filters active
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Scrollable Vertical Snap Feed */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="h-full w-full snap-y snap-mandatory overflow-y-auto no-scrollbar"
        >
          {reels.map((reel) => {
            const brand = getBrandById(reel.brandId);
            const isLiked = likedReelIds.includes(reel.id);
            const isSaved = savedReelIds.includes(reel.id);
            const isFollowing = followedBrandIds.includes(brand.id);
            const ratingStats = getReelRatingStats(reel);
            const likesCount = reel.baseLikes + (isLiked ? 1 : 0);
            const savesCount = reel.baseSaves + (isSaved ? 1 : 0);

            return (
              <section
                key={reel.id}
                aria-label={`${brand.name} ${reel.productName} ad reel`}
                onClick={() => handleCardTap(reel.id)}
                className="h-full w-full snap-start snap-always relative flex flex-col justify-end overflow-hidden select-none"
              >
                <SafeImage
                  src={reel.image}
                  alt={`${brand.name} ${reel.productName} advertisement`}
                  fallbackLabel={`${brand.name} — ${reel.productName}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Top & Bottom Contrast Scrims */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/10 to-surface/95 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Double-tap heart burst */}
                {burstReelId === reel.id && (
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                    aria-hidden="true"
                  >
                    <Icon
                      name="favorite"
                      filled
                      className="text-[96px] text-primary drop-shadow-[0_4px_24px_rgba(204,255,0,0.6)] animate-heart-burst"
                    />
                  </div>
                )}

                {/* Overlay Content Area */}
                <div
                  className="relative z-20 px-4 pb-24 md:pb-6 flex flex-col gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-end justify-between gap-3">
                    {/* Bottom-Left: Brand info + Follow + 1-line Caption */}
                    <div className="flex-1 min-w-0 flex flex-col gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => onOpenBrand(brand.id)}
                          className="shrink-0 cursor-pointer rounded-full"
                          aria-label={`View ${brand.name} profile`}
                        >
                          <SafeImage
                            src={brand.avatar}
                            alt={`${brand.name} logo`}
                            className="w-10 h-10 rounded-full object-cover border border-primary"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenBrand(brand.id)}
                          className="flex items-center gap-1 min-w-0 cursor-pointer hover:opacity-90"
                        >
                          <span className="font-headline text-[16px] font-semibold text-on-surface truncate">
                            {brand.name}
                          </span>
                          {brand.verified && (
                            <Icon
                              name="verified"
                              filled
                              className="text-primary text-[16px] shrink-0"
                              ariaLabel="Verified brand"
                            />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFollow(brand.id)}
                          className={`min-h-[30px] rounded-full px-3 py-1 font-label text-[12px] font-bold shrink-0 whitespace-nowrap transition-colors duration-100 cursor-pointer border ${
                            isFollowing
                              ? 'bg-primary text-on-primary border-primary'
                              : 'bg-surface/70 backdrop-blur-md border-on-surface/40 text-on-surface hover:border-primary'
                          }`}
                        >
                          {isFollowing ? 'Following' : 'Follow'}
                        </button>
                      </div>
                      <p className="font-body text-[14px] font-medium leading-[20px] text-on-surface line-clamp-2 drop-shadow-sm">
                        {reel.caption}
                      </p>
                    </div>

                    {/* Right Side Vertical Icon Stack */}
                    <div className="flex flex-col items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleLike(reel.id)}
                        aria-label={isLiked ? 'Unlike ad' : 'Like ad'}
                        aria-pressed={isLiked}
                        className={`flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-90 ${
                          isLiked ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        <span className="w-11 h-11 rounded-full bg-surface/70 backdrop-blur-md inline-flex items-center justify-center border border-outline-variant/60 hover:border-primary/60 transition-colors">
                          <Icon
                            name="favorite"
                            filled={isLiked}
                            className="text-[20px]"
                          />
                        </span>
                        <span className="font-mono text-[11px] font-bold tabular-nums bg-surface/70 px-1.5 py-0.5 rounded-full text-on-surface">
                          {formatCompactCount(likesCount)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenRate(reel)}
                        aria-label={`Rate ad, current rating ${ratingStats.average}`}
                        className={`flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-90 ${
                          ratingStats.userRating
                            ? 'text-primary'
                            : 'text-on-surface'
                        }`}
                      >
                        <span className="w-11 h-11 rounded-full bg-surface/70 backdrop-blur-md inline-flex items-center justify-center border border-outline-variant/60 hover:border-primary/60 transition-colors">
                          <Icon
                            name="star"
                            filled={Boolean(ratingStats.userRating)}
                            className="text-[20px]"
                          />
                        </span>
                        <span className="font-mono text-[11px] font-bold tabular-nums bg-surface/70 px-1.5 py-0.5 rounded-full text-on-surface">
                          {ratingStats.average.toFixed(1)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSave(reel.id)}
                        aria-label={isSaved ? 'Remove saved ad' : 'Save ad'}
                        aria-pressed={isSaved}
                        className={`flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-90 ${
                          isSaved ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        <span className="w-11 h-11 rounded-full bg-surface/70 backdrop-blur-md inline-flex items-center justify-center border border-outline-variant/60 hover:border-primary/60 transition-colors">
                          <Icon
                            name="bookmark"
                            filled={isSaved}
                            className="text-[20px]"
                          />
                        </span>
                        <span className="font-mono text-[11px] font-bold tabular-nums bg-surface/70 px-1.5 py-0.5 rounded-full text-on-surface">
                          {formatCompactCount(savesCount)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onShareReel(reel)}
                        aria-label="Share ad"
                        className="flex flex-col items-center gap-1 text-on-surface cursor-pointer transition-transform active:scale-90"
                      >
                        <span className="w-11 h-11 rounded-full bg-surface/70 backdrop-blur-md inline-flex items-center justify-center border border-outline-variant/60 hover:border-primary/60 transition-colors">
                          <Icon name="send" className="text-[19px]" />
                        </span>
                        <span className="font-mono text-[11px] font-bold bg-surface/70 px-1.5 py-0.5 rounded-full text-on-surface">
                          Share
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Standout Bottom Pill Button */}
                  <button
                    type="button"
                    onClick={() => onOpenQuickView(reel)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-bold transition-transform duration-100 active:scale-[0.97] hover:brightness-95 cursor-pointer shadow-lg"
                  >
                    <Icon name={reel.ctaIcon} className="text-[18px]" />
                    <span>{reel.ctaLabel}</span>
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Desktop vertical stepper controls */}
      <div className="hidden md:flex flex-col items-center gap-3 ml-5 relative z-10">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous reel"
          className="w-11 h-11 rounded-full bg-surface-container/90 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary hover:text-primary disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Icon name="keyboard_arrow_up" className="text-[24px]" />
        </button>
        <span className="font-mono text-[12px] font-bold text-on-surface-variant tabular-nums">
          {activeIndex + 1}/{reels.length}
        </span>
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex >= reels.length - 1}
          aria-label="Next reel"
          className="w-11 h-11 rounded-full bg-surface-container/90 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary hover:text-primary disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Icon name="keyboard_arrow_down" className="text-[24px]" />
        </button>
      </div>
    </div>
  );
}
