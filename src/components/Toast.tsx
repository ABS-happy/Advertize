import { Icon } from './Icon';

interface ToastProps {
  message: string | null;
  icon?: string;
}

export function Toast({ message, icon = 'check_circle' }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-8 left-1/2 z-[60] animate-toast-pop pointer-events-none"
    >
      <div className="flex items-center gap-2 rounded-full bg-surface-container-highest/95 backdrop-blur-xl border border-primary/50 px-4 py-2.5 text-on-surface shadow-2xl">
        <Icon name={icon} filled className="text-[18px] text-primary shrink-0" />
        <span className="font-label text-[13px] font-semibold whitespace-nowrap">
          {message}
        </span>
      </div>
    </div>
  );
}
