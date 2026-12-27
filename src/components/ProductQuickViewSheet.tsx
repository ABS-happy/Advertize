import { useEffect, useState } from 'react';
import { getBrandById } from '../data/catalog';
import type { AdReel } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';

interface ProductQuickViewSheetProps {
  reel: AdReel | null;
  onClose: () => void;
  onOpenBrand: (brandId: string) => void;
  onGoToStore: (reel: AdReel, selectedSize: string) => void;
}

export function ProductQuickViewSheet({
  reel,
  onClose,
  onOpenBrand,
  onGoToStore,
}: ProductQuickViewSheetProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (reel) {
      setSelectedSize(reel.sizes[1] ?? reel.sizes[0] ?? '');
    }
  }, [reel]);

  useEffect(() => {
    if (!reel) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reel, onClose]);

  if (!reel) return null;

  const brand = getBrandById(reel.brandId);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center bg-surface/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Mobile top dismiss bar */}
      <div className="md:hidden fixed top-0 inset-x-0 px-4 pt-4 flex items-center justify-between pointer-events-none z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Back to Ad Reels Feed"
          className="pointer-events-auto w-10 h-10 rounded-full bg-surface/80 backdrop-blur-md border border-outline-variant text-on-surface inline-flex items-center justify-center cursor-pointer"
        >
          <Icon name="close" className="text-[18px]" />
        </button>
        <span className="font-mono text-[12px] font-bold px-3 py-1 rounded-full bg-surface/80 backdrop-blur-md border border-outline-variant text-on-surface-variant">
          QUICK VIEW
        </span>
      </div>

      {/* Sheet */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Product quick view"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] rounded-t-[24px] md:rounded-[24px] bg-surface-container/95 backdrop-blur-xl border-t md:border border-outline-variant p-5 md:p-6 pb-8 md:pb-6 flex flex-col gap-5 animate-sheet-up shadow-2xl"
      >
        {/* Drag Handle */}
        <div
          className="w-10 h-1 rounded-full bg-outline mx-auto md:hidden"
          aria-hidden="true"
        />

        {/* Desktop Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="hidden md:inline-flex absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface items-center justify-center hover:border-primary transition-colors cursor-pointer"
        >
          <Icon name="close" className="text-[18px]" />
        </button>

        {/* Product Summary Row */}
        <div className="flex items-center gap-3.5 pr-0 md:pr-8">
          <SafeImage
            src={reel.image}
            alt={reel.productName}
            fallbackLabel={reel.productName}
            className="w-24 h-24 rounded-[20px] object-cover border border-outline-variant shrink-0"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBrand(brand.id);
              }}
              className="inline-flex items-center gap-1 w-fit hover:text-primary transition-colors cursor-pointer"
            >
              <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                {brand.name}
              </span>
              {brand.verified && (
                <Icon
                  name="verified"
                  filled
                  className="text-primary text-[15px]"
                  ariaLabel="Verified brand"
                />
              )}
            </button>
            <h2 className="font-display text-[22px] font-bold leading-[26px] tracking-[-0.25px] text-on-surface text-balance">
              {reel.productName}
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[22px] font-bold text-on-surface tabular-nums">
                ${reel.price}
              </span>
              {reel.originalPrice && (
                <span className="font-mono text-[13px] font-bold text-on-surface-variant line-through tabular-nums">
                  ${reel.originalPrice}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Size / Variant Selector */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant">
              {reel.variantLabel}
            </span>
            <span className="font-mono text-[12px] font-bold text-primary">
              {reel.stockStatus}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {reel.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-[42px] rounded-full py-2 px-1 font-mono text-[12px] font-bold border transition-all cursor-pointer active:scale-[0.96] truncate ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Caption + offers note */}
        <p className="font-body text-[13px] font-medium leading-[19px] text-on-surface-variant">
          {reel.caption} · {reel.offerTypes.join(' · ')}
        </p>

        {/* Full-Width Go to Store CTA */}
        <button
          type="button"
          onClick={() => onGoToStore(reel, selectedSize)}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-bold transition-transform duration-100 active:scale-[0.97] hover:brightness-95 cursor-pointer"
        >
          <span>Go to Store</span>
          <Icon name="arrow_outward" className="text-[18px]" />
        </button>
      </section>
    </div>
  );
}
