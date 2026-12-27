import { getBrandById, REELS } from '../data/catalog';
import type { AdReel } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface SavedDropsScreenProps {
  savedReelIds: string[];
  onToggleSave: (reelId: string) => void;
  onOpenQuickView: (reel: AdReel) => void;
  onGoExplore: () => void;
}

export function SavedDropsScreen({
  savedReelIds,
  onToggleSave,
  onOpenQuickView,
  onGoExplore,
}: SavedDropsScreenProps) {
  const savedReels = REELS.filter((r) => savedReelIds.includes(r.id));

  return (
    <div className="min-h-screen w-full max-w-[1160px] mx-auto px-4 md:px-8 pt-6 md:pt-8 pb-24 md:pb-12 flex flex-col gap-5">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <h1 className="font-display text-[26px] md:text-[32px] font-bold leading-[32px] md:leading-[38px] tracking-[-0.4px] text-on-surface">
          Saved Drops
        </h1>
        <span className="font-mono text-[12px] font-bold px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant tabular-nums">
          {savedReels.length} SAVED
        </span>
      </header>

      {/* Content */}
      <main className="flex-1">
        {savedReels.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant">
              <Icon name="bookmark_border" className="text-[28px]" />
            </div>
            <h2 className="font-display text-[22px] font-bold text-on-surface">
              No saved drops yet
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant max-w-xs">
              Bookmark any reel while scrolling to keep offers and limited drops handy.
            </p>
            <button
              type="button"
              onClick={onGoExplore}
              className="mt-2 min-h-[44px] rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-[13px] font-bold cursor-pointer hover:brightness-95"
            >
              Explore Drops
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {savedReels.map((reel) => {
              const brand = getBrandById(reel.brandId);
              return (
                <article
                  key={reel.id}
                  className="rounded-[20px] bg-surface-container border border-outline-variant overflow-hidden flex flex-col group hover:border-primary transition-colors"
                >
                  <div className="aspect-[9/16] relative overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenQuickView(reel)}
                      className="block w-full h-full cursor-pointer text-left"
                      aria-label={`Quick view ${brand.name} ${reel.productName}`}
                    >
                      <SafeImage
                        src={reel.image}
                        alt={`${brand.name} ${reel.productName}`}
                        fallbackLabel={reel.productName}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => onToggleSave(reel.id)}
                      aria-label={`Remove ${reel.productName} from saved drops`}
                      className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md text-primary inline-flex items-center justify-center hover:bg-surface transition-colors cursor-pointer"
                    >
                      <Icon name="bookmark" filled className="text-[18px]" />
                    </button>
                    <span className="absolute bottom-2.5 left-2.5 font-mono text-[12px] font-bold px-2.5 py-1 rounded-full bg-primary text-on-primary tabular-nums pointer-events-none">
                      {reel.badgeText}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuickView(reel)}
                    className="p-3 flex flex-col gap-0.5 text-left cursor-pointer"
                  >
                    <span className="font-headline text-[14px] font-bold text-on-surface truncate">
                      {brand.name}
                    </span>
                    <span className="font-body text-[12px] font-medium text-on-surface-variant truncate">
                      {reel.productName}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
