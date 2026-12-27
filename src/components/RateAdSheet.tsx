import { useEffect, useState } from 'react';
import type { AdReel } from '../types';
import { Icon } from './Icon';

interface RateAdSheetProps {
  reel: AdReel | null;
  averageRating: number;
  ratingCount: number;
  existingUserRating: number | null;
  onClose: () => void;
  onSubmit: (reelId: string, rating: number) => void;
}

export function RateAdSheet({
  reel,
  averageRating,
  ratingCount,
  existingUserRating,
  onClose,
  onSubmit,
}: RateAdSheetProps) {
  const [selectedRating, setSelectedRating] = useState<number>(4);

  useEffect(() => {
    if (reel) {
      setSelectedRating(existingUserRating ?? 4);
    }
  }, [reel, existingUserRating]);

  useEffect(() => {
    if (!reel) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center bg-surface/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Rate this drop"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] rounded-t-[24px] md:rounded-[24px] bg-surface-container/95 backdrop-blur-xl border-t md:border border-outline-variant p-5 md:p-6 pb-8 md:pb-6 flex flex-col gap-6 animate-sheet-up shadow-2xl"
      >
        {/* Drag Handle */}
        <div
          className="w-10 h-1 rounded-full bg-outline mx-auto md:hidden"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[22px] font-bold leading-[28px] tracking-[-0.25px] text-on-surface">
            Rate this drop
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rating sheet"
            className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        {/* Total Score Summary */}
        <div className="flex flex-col items-center gap-1 py-2">
          <div className="inline-flex items-center gap-1.5">
            <span className="font-display text-[36px] font-extrabold leading-[40px] text-on-surface tabular-nums">
              {averageRating.toFixed(1)}
            </span>
            <Icon
              name="star"
              filled
              className="text-[32px] text-primary"
            />
          </div>
          <p className="font-body text-[12px] font-medium text-on-surface-variant tabular-nums">
            Based on {ratingCount.toLocaleString()} ratings · {reel.productName}
          </p>
        </div>

        {/* Interactive Star Selector */}
        <div className="flex flex-col items-center gap-2.5">
          <div
            className="flex items-center justify-center gap-2.5"
            role="radiogroup"
            aria-label="Your rating"
          >
            {[1, 2, 3, 4, 5].map((value) => {
              const active = value <= selectedRating;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`Rate ${value} ${value === 1 ? 'star' : 'stars'}`}
                  onClick={() => setSelectedRating(value)}
                  className={`min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-full transition-transform duration-100 active:scale-90 cursor-pointer ${
                    active
                      ? 'text-primary hover:scale-105'
                      : 'text-outline hover:text-on-surface-variant'
                  }`}
                >
                  <Icon
                    name="star"
                    filled={active}
                    className="text-[36px]"
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[12px] font-bold text-primary tabular-nums">
            {selectedRating} / 5 SELECTED
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={() => {
            onSubmit(reel.id, selectedRating);
            onClose();
          }}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-bold transition-transform duration-100 active:scale-[0.97] hover:brightness-95 cursor-pointer"
        >
          <span>{existingUserRating ? 'Update Rating' : 'Submit Rating'}</span>
        </button>
      </section>
    </div>
  );
}
