import { formatCompactCount, getBrandById, REELS } from '../data/catalog';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface BrandProfileScreenProps {
  brandId: string;
  isFollowing: boolean;
  onBack: () => void;
  onToggleFollow: (brandId: string) => void;
  onSelectReel: (reelId: string) => void;
  onShareBrand: (handle: string) => void;
  onVisitStore: (brandName: string) => void;
}

export function BrandProfileScreen({
  brandId,
  isFollowing,
  onBack,
  onToggleFollow,
  onSelectReel,
  onShareBrand,
  onVisitStore,
}: BrandProfileScreenProps) {
  const brand = getBrandById(brandId);
  const brandReels = REELS.filter((r) => r.brandId === brand.id);
  const displayReels = brandReels.length >= 3 ? brandReels : [...brandReels, ...REELS.filter((r) => r.brandId !== brand.id).slice(0, 3 - brandReels.length)];
  const followersCount = brand.baseFollowers + (isFollowing ? 1 : 0);

  return (
    <div className="min-h-screen w-full max-w-[960px] mx-auto px-0 md:px-8 pt-4 md:pt-6 pb-24 md:pb-12 flex flex-col gap-4">
      {/* Top Profile Header Bar */}
      <header className="px-4 md:px-0 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface inline-flex items-center justify-center shrink-0 hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            <Icon name="arrow_back" className="text-[20px]" />
          </button>
          <div className="flex items-center gap-1 min-w-0">
            <span className="font-headline text-[18px] font-bold text-on-surface truncate">
              {brand.handle}
            </span>
            {brand.verified && (
              <Icon
                name="verified"
                filled
                className="text-primary text-[17px] shrink-0"
                ariaLabel="Verified brand"
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onShareBrand(brand.handle)}
          aria-label="Share brand profile"
          className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface inline-flex items-center justify-center shrink-0 hover:text-primary hover:border-primary transition-colors cursor-pointer"
        >
          <Icon name="more_horiz" className="text-[20px]" />
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-5">
        {/* Company Info Section */}
        <section
          aria-label="Company profile details"
          className="px-4 md:px-0 flex flex-col gap-4"
        >
          <div className="flex items-center gap-4 md:gap-6">
            <SafeImage
              src={brand.avatar}
              alt={`${brand.name} brand logo`}
              fallbackLabel={brand.name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-[20px] object-cover border border-outline-variant shrink-0"
            />
            <div className="flex-1 max-w-md grid grid-cols-3 gap-2 text-center">
              <div className="flex flex-col">
                <span className="font-mono text-[18px] md:text-[22px] font-bold text-on-surface tabular-nums">
                  {brand.reelsCount}
                </span>
                <span className="font-body text-[12px] text-on-surface-variant">
                  Ad Reels
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[18px] md:text-[22px] font-bold text-on-surface tabular-nums">
                  {formatCompactCount(followersCount)}
                </span>
                <span className="font-body text-[12px] text-on-surface-variant">
                  Followers
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[18px] md:text-[22px] font-bold text-primary tabular-nums">
                  {brand.viewsLabel}
                </span>
                <span className="font-body text-[12px] text-on-surface-variant">
                  Views
                </span>
              </div>
            </div>
          </div>

          {/* Brand Name & Bio */}
          <div className="flex flex-col gap-1 max-w-xl">
            <h1 className="font-display text-[22px] md:text-[28px] font-bold leading-[28px] text-on-surface">
              {brand.name}
            </h1>
            <p className="font-body text-[14px] font-medium leading-[20px] text-on-surface-variant text-pretty">
              {brand.bio}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 max-w-md gap-2.5">
            <button
              type="button"
              onClick={() => onToggleFollow(brand.id)}
              className={`min-h-[44px] rounded-full py-2.5 px-4 font-label text-[14px] font-bold transition-all duration-100 active:scale-[0.97] cursor-pointer ${
                isFollowing
                  ? 'bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary'
                  : 'bg-primary text-on-primary hover:brightness-95'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>

            <button
              type="button"
              onClick={() => onVisitStore(brand.name)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface py-2.5 px-4 font-label text-[14px] font-bold hover:border-primary transition-colors cursor-pointer"
            >
              <span>Visit Store</span>
              <Icon name="open_in_new" className="text-[17px]" />
            </button>
          </div>
        </section>

        {/* Reels Tab Indicator */}
        <div className="border-b border-outline-variant px-4 md:px-0 flex items-center justify-center md:justify-start">
          <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-primary border-b-2 border-primary pb-2.5 px-2">
            <Icon name="smart_display" className="text-[18px]" />
            <span>Ad Reels</span>
          </span>
        </div>

        {/* 3-Column Grid of Advertising Reels */}
        <section
          aria-label="Brand advertising reels"
          className="grid grid-cols-3 gap-0.5 md:gap-2"
        >
          {displayReels.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => onSelectReel(reel.id)}
              className="aspect-[9/16] relative bg-surface-container overflow-hidden group cursor-pointer md:rounded-[16px] md:border md:border-outline-variant hover:md:border-primary transition-colors"
            >
              <SafeImage
                src={reel.image}
                alt={`${reel.productName} reel`}
                fallbackLabel={reel.productName}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-surface/75 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-0.5 font-mono text-[12px] font-bold text-on-surface tabular-nums">
                <Icon name="play_arrow" className="text-[14px]" />
                {reel.viewsLabel}
              </span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}
