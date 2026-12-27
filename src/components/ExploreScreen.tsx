import { useMemo, useState } from 'react';
import { EXPLORE_CATEGORIES, getBrandById, REELS } from '../data/catalog';
import type { ExploreCategory } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface ExploreScreenProps {
  onSelectReel: (reelId: string) => void;
}

export function ExploreScreen({ onSelectReel }: ExploreScreenProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ExploreCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REELS.filter((reel) => {
      if (
        activeCategory !== 'All' &&
        reel.exploreCategory !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      const brand = getBrandById(reel.brandId);
      return (
        brand.name.toLowerCase().includes(q) ||
        reel.productName.toLowerCase().includes(q) ||
        reel.caption.toLowerCase().includes(q) ||
        reel.exploreCategory.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen w-full max-w-[1160px] mx-auto px-4 md:px-8 pt-4 md:pt-8 pb-24 md:pb-12 flex flex-col gap-5">
      {/* Top Search Header */}
      <header className="flex flex-col gap-3">
        <div className="hidden md:flex items-baseline justify-between">
          <h1 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.5px] text-on-surface">
            Explore Drops
          </h1>
          <span className="font-mono text-[12px] font-bold text-on-surface-variant tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'REEL' : 'REELS'}
          </span>
        </div>

        <div className="relative flex items-center md:max-w-xl">
          <Icon
            name="search"
            className="text-[20px] text-on-surface-variant absolute left-4 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brands, drops, or products..."
            aria-label="Search brands, drops, or products"
            className="w-full min-h-[44px] rounded-full bg-surface-container border border-outline-variant text-on-surface placeholder:text-on-surface-variant pl-11 pr-4 py-2 font-body text-[14px] focus:border-primary focus:outline-none"
          />
        </div>

        {/* Horizontal Scrollable Category Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1"
          role="tablist"
          aria-label="Categories"
        >
          {EXPLORE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[36px] rounded-full px-4 py-1.5 font-label text-[12px] font-semibold shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary border border-primary'
                    : 'bg-surface-container text-on-surface border border-outline-variant hover:border-primary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </header>

      {/* Responsive Masonry Grid */}
      <main className="flex-1">
        {filtered.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-center gap-3">
            <Icon
              name="search_off"
              className="text-[40px] text-on-surface-variant"
            />
            <h2 className="font-display text-[20px] font-bold text-on-surface">
              Nothing found
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant">
              Try a different keyword or switch category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
              className="mt-2 min-h-[40px] rounded-full bg-primary text-on-primary px-5 py-2 font-label text-[13px] font-bold cursor-pointer"
            >
              Show All Drops
            </button>
          </div>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4">
            {filtered.map((reel) => {
              const brand = getBrandById(reel.brandId);
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => onSelectReel(reel.id)}
                  className={`group block w-full text-left break-inside-avoid rounded-[20px] overflow-hidden relative bg-surface-container border border-outline-variant hover:border-primary transition-colors cursor-pointer ${reel.aspectClass}`}
                >
                  <SafeImage
                    src={reel.image}
                    alt={`${brand.name} ${reel.productName}`}
                    fallbackLabel={brand.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                    <span className="font-headline text-[13px] font-semibold text-on-surface truncate">
                      {brand.name}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[12px] font-bold text-primary tabular-nums shrink-0">
                      <Icon name="play_arrow" className="text-[14px]" />
                      {reel.viewsLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
