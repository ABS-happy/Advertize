import { useCallback, useRef, useState } from 'react';
import { AdFilterSheet } from './components/AdFilterSheet';
import { AppNav } from './components/AppNav';
import { BrandProfileScreen } from './components/BrandProfileScreen';
import { ExploreScreen } from './components/ExploreScreen';
import { PickInterestsScreen } from './components/PickInterestsScreen';
import { ProductQuickViewSheet } from './components/ProductQuickViewSheet';
import { RateAdSheet } from './components/RateAdSheet';
import { ReelsFeedScreen } from './components/ReelsFeedScreen';
import { SavedDropsScreen } from './components/SavedDropsScreen';
import { Toast } from './components/Toast';
import { UserProfileScreen } from './components/UserProfileScreen';
import { getBrandById, REELS } from './data/catalog';
import { useAdvertizeState } from './hooks/useAdvertizeState';
import type { AdReel, FilterState, NavTab } from './types';

export default function App() {
  const {
    state,
    filteredReels,
    activeFilterCount,
    toggleInterest,
    completeOnboarding,
    reopenOnboarding,
    toggleFollowBrand,
    toggleLikeReel,
    likeReelOnce,
    toggleSaveReel,
    submitRating,
    toggleMute,
    applyFilters,
    resetFilters,
    resetAllPreferences,
    getReelRatingStats,
  } = useAdvertizeState();

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeBrandId, setActiveBrandId] = useState<string | null>(null);
  const [pendingReelId, setPendingReelId] = useState<string | null>(null);

  const [filterOpen, setFilterOpen] = useState(false);
  const [quickViewReel, setQuickViewReel] = useState<AdReel | null>(null);
  const [ratingReel, setRatingReel] = useState<AdReel | null>(null);

  const [toast, setToast] = useState<{ message: string; icon: string } | null>(
    null
  );
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, icon = 'check_circle') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, icon });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const handleSelectTab = (tab: NavTab) => {
    setActiveBrandId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0 });
  };

  const handleOpenBrand = (brandId: string) => {
    setActiveBrandId(brandId);
    window.scrollTo({ top: 0 });
  };

  const handleSelectReel = (reelId: string) => {
    // Ensure the targeted reel is reachable even if a filter currently hides it
    if (!filteredReels.some((r) => r.id === reelId)) {
      resetFilters();
    }
    setActiveBrandId(null);
    setPendingReelId(reelId);
    setActiveTab('home');
  };

  const handleShareText = (text: string, label: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(label, 'share');
  };

  const handleApplyFilters = (filters: FilterState) => {
    applyFilters(filters);
    setActiveBrandId(null);
    setActiveTab('home');
    showToast('Feed filters updated', 'tune');
  };

  const handleToggleSaveWithToast = (reelId: string) => {
    const alreadySaved = state.savedReelIds.includes(reelId);
    toggleSaveReel(reelId);
    showToast(
      alreadySaved ? 'Removed from Saved Drops' : 'Saved to Drops',
      alreadySaved ? 'bookmark_remove' : 'bookmark'
    );
  };

  const handleToggleFollowWithToast = (brandId: string) => {
    const brand = getBrandById(brandId);
    const alreadyFollowing = state.followedBrandIds.includes(brandId);
    toggleFollowBrand(brandId);
    showToast(
      alreadyFollowing ? `Unfollowed ${brand.name}` : `Following ${brand.name}`,
      alreadyFollowing ? 'person_remove' : 'person_add'
    );
  };

  const handleSubmitRating = (reelId: string, rating: number) => {
    submitRating(reelId, rating);
    showToast(`Rated ${rating}/5 stars`, 'star');
  };

  const handleGoToStore = (reel: AdReel, selectedSize: string) => {
    const brand = getBrandById(reel.brandId);
    setQuickViewReel(null);
    showToast(
      `Ready at ${brand.name} · ${reel.productName}${selectedSize ? ` (${selectedSize})` : ''}`,
      'shopping_bag'
    );
    handleOpenBrand(brand.id);
  };

  // First-run onboarding screen (Pick Your Interests)
  if (!state.hasCompletedOnboarding) {
    return (
      <>
        <PickInterestsScreen
          selectedInterests={state.selectedInterests}
          onToggleInterest={toggleInterest}
          onComplete={() => {
            completeOnboarding();
            showToast(
              `${state.selectedInterests.length} interests saved`,
              'check_circle'
            );
          }}
        />
        <Toast message={toast?.message ?? null} icon={toast?.icon} />
      </>
    );
  }

  const ratingStats = ratingReel ? getReelRatingStats(ratingReel) : null;

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex">
      <AppNav
        activeTab={activeBrandId ? 'profile' : activeTab}
        savedCount={state.savedReelIds.length}
        activeFilterCount={activeFilterCount}
        onSelectTab={handleSelectTab}
        onOpenFilter={() => setFilterOpen(true)}
        onEditInterests={reopenOnboarding}
      />

      {/* Main Content Stage */}
      <div className="flex-1 min-w-0 md:pl-[232px]">
        {activeBrandId ? (
          <BrandProfileScreen
            brandId={activeBrandId}
            isFollowing={state.followedBrandIds.includes(activeBrandId)}
            onBack={() => setActiveBrandId(null)}
            onToggleFollow={handleToggleFollowWithToast}
            onSelectReel={handleSelectReel}
            onShareBrand={(handle) =>
              handleShareText(
                `${window.location.origin}/?brand=${encodeURIComponent(handle)}`,
                `Copied ${handle} link`
              )
            }
            onVisitStore={(brandName) =>
              showToast(`Opening ${brandName} storefront`, 'open_in_new')
            }
          />
        ) : activeTab === 'home' ? (
          <ReelsFeedScreen
            reels={filteredReels}
            initialReelId={pendingReelId}
            onClearInitialReel={() => setPendingReelId(null)}
            likedReelIds={state.likedReelIds}
            savedReelIds={state.savedReelIds}
            followedBrandIds={state.followedBrandIds}
            isMuted={state.isMuted}
            activeFilterCount={activeFilterCount}
            getReelRatingStats={getReelRatingStats}
            onToggleMute={() => {
              toggleMute();
              showToast(
                state.isMuted ? 'Sound on' : 'Sound muted',
                state.isMuted ? 'volume_up' : 'volume_off'
              );
            }}
            onOpenFilter={() => setFilterOpen(true)}
            onToggleLike={toggleLikeReel}
            onLikeOnce={likeReelOnce}
            onToggleSave={handleToggleSaveWithToast}
            onToggleFollow={handleToggleFollowWithToast}
            onOpenRate={setRatingReel}
            onOpenQuickView={setQuickViewReel}
            onOpenBrand={handleOpenBrand}
            onShareReel={(reel) => {
              const brand = getBrandById(reel.brandId);
              handleShareText(
                `${brand.name} — ${reel.productName} ($${reel.price})`,
                `Copied ${reel.productName} link`
              );
            }}
            onResetFilters={() => {
              resetFilters();
              showToast('Filters reset', 'restart_alt');
            }}
          />
        ) : activeTab === 'explore' ? (
          <ExploreScreen onSelectReel={handleSelectReel} />
        ) : activeTab === 'saved' ? (
          <SavedDropsScreen
            savedReelIds={state.savedReelIds}
            onToggleSave={handleToggleSaveWithToast}
            onOpenQuickView={setQuickViewReel}
            onGoExplore={() => handleSelectTab('explore')}
          />
        ) : (
          <UserProfileScreen
            followedBrandIds={state.followedBrandIds}
            likedReelIds={state.likedReelIds}
            onToggleFollow={handleToggleFollowWithToast}
            onOpenBrand={handleOpenBrand}
            onSelectReel={handleSelectReel}
            onEditInterests={reopenOnboarding}
            onResetPreferences={() => {
              resetAllPreferences();
              showToast('Preferences reset', 'restart_alt');
            }}
          />
        )}
      </div>

      {/* Interactive Sheets & Modals */}
      <AdFilterSheet
        isOpen={filterOpen}
        initialFilters={state.filters}
        onClose={() => setFilterOpen(false)}
        onApply={handleApplyFilters}
      />

      <ProductQuickViewSheet
        reel={quickViewReel}
        onClose={() => setQuickViewReel(null)}
        onOpenBrand={handleOpenBrand}
        onGoToStore={handleGoToStore}
      />

      <RateAdSheet
        reel={ratingReel}
        averageRating={ratingStats?.average ?? 4.8}
        ratingCount={ratingStats?.count ?? REELS[0].baseRatingCount}
        existingUserRating={ratingStats?.userRating ?? null}
        onClose={() => setRatingReel(null)}
        onSubmit={handleSubmitRating}
      />

      <Toast message={toast?.message ?? null} icon={toast?.icon} />
    </div>
  );
}
