interface FocusPassIconProps {
  className?: string;
}

export function FocusPassIcon({ className = "h-10 w-10" }: FocusPassIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      role="img"
      aria-label="FocusPass icon"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="14" fill="#9BDA92" />
      <circle cx="27" cy="25" r="15" fill="none" stroke="#1A7B1E" strokeWidth="4" />
      <rect x="21" y="13" width="12" height="23" rx="3.5" fill="#fff" />
      <path d="M24.5 16.5h5" stroke="#9BDA92" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="m23.5 25.5 3.2 3.2 6.2-7"
        fill="none"
        stroke="#1A7B1E"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="27" r="6.5" fill="#fff" />
      <path
        d="m11 22.2 1.4 3 3.3.4-2.4 2.2.7 3.2-3-1.6-3 1.6.7-3.2-2.4-2.2 3.3-.4L11 22.2Z"
        fill="#1A7B1E"
      />
    </svg>
  );
}