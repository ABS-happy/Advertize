import { useCallback, useEffect, useMemo, useState } from 'react';
import { REELS } from '../data/catalog';
import type { AdReel, AppState, FilterState } from '../types';

const STORAGE_KEY = 'advertize_app_state_v1';

export const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  subCategory: null,
  brandIds: [],
  maxBudget: 300,
  offerTypes: [],
};

const INITIAL_STATE: AppState = {
  hasCompletedOnboarding: false,
  selectedInterests: ['footwear', 'streetwear', 'tech'],
  followedBrandIds: ['kinetix-lab', 'archive-crew', 'pulse-audio', 'glow-lab'],
  likedReelIds: [
    'zero-g-runner',
    'acid-hoodie',
    'barrier-drop-serum',
    'anc-studio-pods',
    'volt-matcha-sparkling',
    'technical-shell-jacket',
  ],
  savedReelIds: [
    'zero-g-runner',
    'acid-hoodie',
    'anc-studio-pods',
    'barrier-drop-serum',
  ],
  userRatings: {},
  isMuted: false,
  filters: DEFAULT_FILTERS,
};

function loadInitialState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      filters: {
        ...DEFAULT_FILTERS,
        ...(parsed.filters ?? {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function filterReels(reels: AdReel[], filters: FilterState): AdReel[] {
  return reels.filter((reel) => {
    if (filters.category !== 'All' && reel.category !== filters.category) {
      return false;
    }
    if (filters.subCategory && reel.subCategory !== filters.subCategory) {
      return false;
    }
    if (filters.brandIds.length > 0 && !filters.brandIds.includes(reel.brandId)) {
      return false;
    }
    if (filters.maxBudget < 300 && reel.price > filters.maxBudget) {
      return false;
    }
    if (
      filters.offerTypes.length > 0 &&
      !filters.offerTypes.some((offer) => reel.offerTypes.includes(offer))
    ) {
      return false;
    }
    return true;
  });
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.category !== 'All') count += 1;
  if (filters.subCategory) count += 1;
  if (filters.brandIds.length > 0) count += filters.brandIds.length;
  if (filters.maxBudget < 300) count += 1;
  if (filters.offerTypes.length > 0) count += filters.offerTypes.length;
  return count;
}

export function useAdvertizeState() {
  const [state, setState] = useState<AppState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const toggleInterest = useCallback((interestId: string) => {
    setState((prev) => {
      const exists = prev.selectedInterests.includes(interestId);
      return {
        ...prev,
        selectedInterests: exists
          ? prev.selectedInterests.filter((id) => id !== interestId)
          : [...prev.selectedInterests, interestId],
      };
    });
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
    }));
  }, []);

  const reopenOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: false,
    }));
  }, []);

  const toggleFollowBrand = useCallback((brandId: string) => {
    setState((prev) => {
      const exists = prev.followedBrandIds.includes(brandId);
      return {
        ...prev,
        followedBrandIds: exists
          ? prev.followedBrandIds.filter((id) => id !== brandId)
          : [...prev.followedBrandIds, brandId],
      };
    });
  }, []);

  const toggleLikeReel = useCallback((reelId: string) => {
    setState((prev) => {
      const exists = prev.likedReelIds.includes(reelId);
      return {
        ...prev,
        likedReelIds: exists
          ? prev.likedReelIds.filter((id) => id !== reelId)
          : [...prev.likedReelIds, reelId],
      };
    });
  }, []);

  const likeReelOnce = useCallback((reelId: string) => {
    setState((prev) => {
      if (prev.likedReelIds.includes(reelId)) return prev;
      return {
        ...prev,
        likedReelIds: [...prev.likedReelIds, reelId],
      };
    });
  }, []);

  const toggleSaveReel = useCallback((reelId: string) => {
    setState((prev) => {
      const exists = prev.savedReelIds.includes(reelId);
      return {
        ...prev,
        savedReelIds: exists
          ? prev.savedReelIds.filter((id) => id !== reelId)
          : [...prev.savedReelIds, reelId],
      };
    });
  }, []);

  const submitRating = useCallback((reelId: string, rating: number) => {
    setState((prev) => ({
      ...prev,
      userRatings: {
        ...prev.userRatings,
        [reelId]: rating,
      },
    }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isMuted: !prev.isMuted,
    }));
  }, []);

  const applyFilters = useCallback((filters: FilterState) => {
    setState((prev) => ({
      ...prev,
      filters,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      filters: DEFAULT_FILTERS,
    }));
  }, []);

  const resetAllPreferences = useCallback(() => {
    setState({
      ...INITIAL_STATE,
      hasCompletedOnboarding: true,
    });
  }, []);

  const filteredReels = useMemo(
    () => filterReels(REELS, state.filters),
    [state.filters]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(state.filters),
    [state.filters]
  );

  const getReelRatingStats = useCallback(
    (reel: AdReel) => {
      const userRating = state.userRatings[reel.id];
      if (!userRating) {
        return {
          average: reel.baseRating,
          count: reel.baseRatingCount,
          userRating: null,
        };
      }
      const totalScore = reel.baseRating * reel.baseRatingCount + userRating;
      const newCount = reel.baseRatingCount + 1;
      return {
        average: Number((totalScore / newCount).toFixed(1)),
        count: newCount,
        userRating,
      };
    },
    [state.userRatings]
  );

  return {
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
  };
}
