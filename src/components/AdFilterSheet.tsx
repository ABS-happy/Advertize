import { useEffect, useMemo, useState } from 'react';
import {
  BRANDS,
  FILTER_CATEGORIES,
  OFFER_TYPES,
  REELS,
  SUBCATEGORIES_BY_CATEGORY,
} from '../data/catalog';
import { DEFAULT_FILTERS, filterReels } from '../hooks/useAdvertizeState';
import type { CategoryName, FilterState, OfferType } from '../types';
import { Icon } from './Icon';

interface AdFilterSheetProps {
  isOpen: boolean;
  initialFilters: FilterState;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
}

export function AdFilterSheet({
  isOpen,
  initialFilters,
  onClose,
  onApply,
}: AdFilterSheetProps) {
  const [draft, setDraft] = useState<FilterState>(initialFilters);
  const [brandQuery, setBrandQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(initialFilters);
      setBrandQuery('');
    }
  }, [isOpen, initialFilters]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subCategories = SUBCATEGORIES_BY_CATEGORY[draft.category];

  const visibleBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return BRANDS;
    return BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.handle.toLowerCase().includes(q) ||
        b.categoryLabel.toLowerCase().includes(q)
    );
  }, [brandQuery]);

  const matchingCount = useMemo(
    () => filterReels(REELS, draft).length,
    [draft]
  );

  if (!isOpen) return null;

  const handleCategoryClick = (category: CategoryName) => {
    setDraft((prev) => ({
      ...prev,
      category,
      subCategory: null,
    }));
  };

  const handleSubCategoryClick = (sub: string) => {
    setDraft((prev) => ({
      ...prev,
      subCategory: prev.subCategory === sub ? null : sub,
    }));
  };

  const handleBrandToggle = (brandId: string) => {
    setDraft((prev) => ({
      ...prev,
      brandIds: prev.brandIds.includes(brandId)
        ? prev.brandIds.filter((id) => id !== brandId)
        : [...prev.brandIds, brandId],
    }));
  };

  const handleOfferToggle = (offer: OfferType) => {
    setDraft((prev) => ({
      ...prev,
      offerTypes: prev.offerTypes.includes(offer)
        ? prev.offerTypes.filter((o) => o !== offer)
        : [...prev.offerTypes, offer],
    }));
  };

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
    setBrandQuery('');
  };

  const priceDisplay =
    draft.maxBudget >= 300 ? '$20 – $300+' : `$20 – $${draft.maxBudget}`;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center bg-surface/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Top dismiss bar on mobile */}
      <div className="md:hidden fixed top-0 inset-x-0 px-4 pt-4 flex items-center justify-between pointer-events-none z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close filter sheet"
          className="pointer-events-auto w-10 h-10 rounded-full bg-surface/80 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center cursor-pointer"
        >
          <Icon name="close" className="text-[18px]" />
        </button>
        <span className="font-mono text-[12px] font-bold px-3 py-1 rounded-full bg-surface/80 backdrop-blur-md border border-outline-variant text-on-surface-variant">
          FILTERS
        </span>
      </div>

      {/* Sheet container */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Filter Feed"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[460px] max-h-[86vh] overflow-y-auto no-scrollbar rounded-t-[24px] md:rounded-[24px] bg-surface-container/95 backdrop-blur-xl border-t md:border border-outline-variant p-4 md:p-6 pb-8 md:pb-6 flex flex-col gap-4 animate-sheet-up shadow-2xl"
      >
        {/* Drag Handle */}
        <div
          className="w-10 h-1 rounded-full bg-outline mx-auto md:hidden shrink-0"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[22px] font-bold leading-[28px] tracking-[-0.25px] text-on-surface">
            Filter Feed
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[36px] px-2 font-label text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filter modal"
              className="hidden md:inline-flex w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface items-center justify-center hover:border-primary transition-colors cursor-pointer"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Category
          </span>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTER_CATEGORIES.map((category) => {
              const active = draft.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryClick(category)}
                  className={`shrink-0 whitespace-nowrap min-h-[36px] rounded-full px-3.5 py-1.5 font-label text-[12px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-Category / Type */}
        {subCategories.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant">
              Type
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {subCategories.map((sub) => {
                const active = draft.subCategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSubCategoryClick(sub)}
                    className={`min-h-[34px] rounded-full px-3 py-1 font-label text-[12px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Brand Search & Pills */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Brand
          </span>
          <div className="relative">
            <Icon
              name="search"
              className="text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder="Search brands..."
              aria-label="Search brands"
              className="w-full min-h-[42px] rounded-full bg-surface-container-high border border-outline-variant pl-10 pr-4 py-2 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {visibleBrands.map((brand) => {
              const active = draft.brandIds.includes(brand.id);
              return (
                <button
                  key={brand.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleBrandToggle(brand.id)}
                  className={`min-h-[34px] rounded-full px-3 py-1 font-label text-[12px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {brand.name}
                </button>
              );
            })}
            {visibleBrands.length === 0 && (
              <span className="text-[12px] text-on-surface-variant">
                No brands match &ldquo;{brandQuery}&rdquo;
              </span>
            )}
          </div>
        </div>

        {/* Budget Range */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant">
              Budget Range
            </span>
            <span className="font-mono text-[12px] font-bold text-primary tabular-nums">
              {priceDisplay}
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={300}
            step={10}
            value={draft.maxBudget}
            aria-label="Maximum budget"
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                maxBudget: Number(e.target.value),
              }))
            }
            className="w-full lime-slider cursor-pointer"
          />
          <div className="flex items-center justify-between font-mono text-[12px] font-bold text-on-surface-variant tabular-nums">
            <span>$20</span>
            <span>$300+</span>
          </div>
        </div>

        {/* Offer Type */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Offer Type
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {OFFER_TYPES.map((offer) => {
              const active = draft.offerTypes.includes(offer);
              return (
                <button
                  key={offer}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleOfferToggle(offer)}
                  className={`min-h-[34px] rounded-full px-3 py-1 font-label text-[12px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {offer}
                </button>
              );
            })}
          </div>
        </div>

        {/* Apply CTA */}
        <button
          type="button"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
          className="w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-bold transition-transform duration-100 active:scale-[0.97] hover:brightness-95 cursor-pointer"
        >
          <span>
            Apply Filters ({matchingCount}{' '}
            {matchingCount === 1 ? 'Reel' : 'Reels'})
          </span>
        </button>
      </section>
    </div>
  );
}
