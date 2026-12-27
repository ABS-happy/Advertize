import { INTEREST_OPTIONS } from '../data/catalog';
import { Icon } from './Icon';

interface PickInterestsScreenProps {
  selectedInterests: string[];
  onToggleInterest: (id: string) => void;
  onComplete: () => void;
}

export function PickInterestsScreen({
  selectedInterests,
  onToggleInterest,
  onComplete,
}: PickInterestsScreenProps) {
  return (
    <div className="min-h-screen w-full bg-surface text-on-surface relative overflow-hidden flex items-center justify-center">
      {/* Subtle ambient glow on desktop */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full opacity-[0.07]"
        style={{
          background:
            'radial-gradient(circle, #CCFF00 0%, rgba(204,255,0,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 min-h-screen md:min-h-[760px] w-full max-w-[440px] mx-auto bg-surface md:bg-surface-container-low/70 md:backdrop-blur-xl md:border md:border-outline-variant md:rounded-[28px] flex flex-col justify-between px-4 md:px-8 pt-6 pb-8 md:my-8">
        {/* Top Brand & Skip */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant px-3 py-1">
            <span className="font-display text-[16px] font-bold leading-[22px] text-on-surface">
              Advertize
            </span>
            <span className="font-mono text-[12px] font-bold leading-[14px] tracking-[0.4px] text-primary">
              REELS
            </span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="min-h-[40px] px-2 font-label text-[12px] font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-100 cursor-pointer"
          >
            Skip
          </button>
        </header>

        {/* Main Onboarding Content */}
        <main className="flex-1 flex flex-col justify-center gap-6 py-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] font-bold leading-[14px] text-primary tracking-[0.08em]">
              Personalize your feed
            </span>
            <h1 className="font-display text-[32px] font-extrabold leading-[36px] tracking-[-0.75px] text-on-surface text-balance">
              Tell us what you actually want to see.
            </h1>
            <p className="font-body text-[14px] font-medium leading-[20px] text-on-surface-variant text-pretty">
              Pick 3 or more categories to tune your ad reels from day one.
            </p>
          </div>

          {/* Grid of Rounded Pill Chips */}
          <div
            className="grid grid-cols-2 gap-2.5"
            role="group"
            aria-label="Interest categories"
          >
            {INTEREST_OPTIONS.map((option) => {
              const selected = selectedInterests.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggleInterest(option.id)}
                  className={`min-h-[48px] rounded-full px-4 py-3 font-label text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-all duration-100 cursor-pointer active:scale-[0.97] whitespace-nowrap ${
                    selected
                      ? 'bg-primary text-on-primary border border-primary'
                      : 'bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  <Icon
                    name={option.icon}
                    filled={selected}
                    className="text-[18px] shrink-0"
                  />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </main>

        {/* Bottom Full-Width Acid-Lime CTA */}
        <footer className="flex flex-col gap-2.5">
          <div className="flex items-center justify-center">
            <span className="font-mono text-[12px] font-bold leading-[14px] tracking-[0.4px] text-on-surface-variant tabular-nums">
              {selectedInterests.length} SELECTED
            </span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-bold leading-[18px] transition-transform duration-100 active:scale-[0.97] hover:brightness-95 cursor-pointer"
          >
            <span>Start Scrolling</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        </footer>
      </div>
    </div>
  );
}
