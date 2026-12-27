export type NavTab = 'home' | 'explore' | 'saved' | 'profile';

export type CategoryName =
  | 'All'
  | 'Footwear'
  | 'Apparel'
  | 'Tech'
  | 'Beauty'
  | 'Food';

export type ExploreCategory =
  | 'All'
  | 'Fashion'
  | 'Tech'
  | 'Beauty'
  | 'Food'
  | 'Sneakers';

export type OfferType = 'On Sale' | 'Free Shipping' | 'Limited Drop';

export interface InterestOption {
  id: string;
  label: string;
  icon: string;
  mappedCategories: CategoryName[];
}

export interface Brand {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  verified: boolean;
  categoryLabel: string;
  bio: string;
  storeUrl: string;
  reelsCount: number;
  baseFollowers: number;
  viewsLabel: string;
}

export interface AdReel {
  id: string;
  brandId: string;
  productName: string;
  caption: string;
  image: string;
  price: number;
  originalPrice?: number;
  badgeText: string;
  ctaLabel: string;
  ctaIcon: 'shopping_bag' | 'local_offer';
  category: Exclude<CategoryName, 'All'>;
  subCategory: string;
  exploreCategory: Exclude<ExploreCategory, 'All'>;
  offerTypes: OfferType[];
  sizes: string[];
  variantLabel: string;
  stockStatus: string;
  viewsLabel: string;
  viewsCount: number;
  baseLikes: number;
  baseSaves: number;
  baseRating: number;
  baseRatingCount: number;
  aspectClass: 'aspect-[9/16]' | 'aspect-[3/4]';
}

export interface FilterState {
  category: CategoryName;
  subCategory: string | null;
  brandIds: string[];
  maxBudget: number;
  offerTypes: OfferType[];
}

export interface AppState {
  hasCompletedOnboarding: boolean;
  selectedInterests: string[];
  followedBrandIds: string[];
  likedReelIds: string[];
  savedReelIds: string[];
  userRatings: Record<string, number>;
  isMuted: boolean;
  filters: FilterState;
}
