// Scriva logo mark — stylized quill-pen S stroke
export function ScrivaLogo({
  size = 32,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Scriva"
    >
      {/* Outer rounded square */}
      <rect width="40" height="40" rx="10" fill="currentColor" className="text-navy" />
      {/* Quill S stroke — two bezier arcs forming an S with a nib dot */}
      <path
        d="M26 10 C26 10 13 11 14 17 C15 22 28 20 27 26 C26 31 14 32 13 30"
        stroke="#F6F1E7"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="13.5" cy="30" r="1.6" fill="#C9A84C" />
    </svg>
  );
}

// Wordmark: icon + "Scriva" text
export function ScrivaWordmark({
  size = 32,
  className = '',
  textClassName = '',
}: {
  size?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <ScrivaLogo size={size} />
      <span
        className={`font-serif font-semibold tracking-tight select-none ${textClassName}`}
        style={{ fontSize: size * 0.6 }}
      >
        Scriva
      </span>
    </div>
  );
}
