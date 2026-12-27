interface IconProps {
  name: string;
  filled?: boolean;
  className?: string;
  ariaHidden?: boolean;
  ariaLabel?: string;
}

export function Icon({
  name,
  filled = false,
  className = '',
  ariaHidden = true,
  ariaLabel,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
      aria-hidden={ariaLabel ? undefined : ariaHidden}
      aria-label={ariaLabel}
    >
      {name}
    </span>
  );
}
