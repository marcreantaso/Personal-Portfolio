interface MarkProps {
  className?: string;
}

export function CompassMark({ className = 'h-4 w-4' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.25" fill="currentColor" />
      <path
        d="M12 2.5V7.5M12 16.5V21.5M2.5 12H7.5M16.5 12H21.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RegistrationMark({ className = 'h-4 w-4' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2.5V21.5M2.5 12H21.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CornerAccentMark({ className = 'h-5 w-5' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 4H14C17.3137 4 20 6.68629 20 10V20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="4" y="13" width="7" height="7" rx="1.5" fill="currentColor" />
    </svg>
  );
}
