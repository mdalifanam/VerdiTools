interface BrandLogoProps {
  size?: 'sm' | 'md';
  showText?: boolean;
}

export function BrandLogo({size = 'md', showText = true}: BrandLogoProps) {
  const dimension = size === 'sm' ? 24 : 28;

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#14532D" />
        <path
          d="M11.5 11.25V10.5C11.5 9.39543 12.3954 8.5 13.5 8.5H18.5C19.6046 8.5 20.5 9.39543 20.5 10.5V11.25"
          stroke="#DCFCE7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="7.5"
          y="11.25"
          width="17"
          height="12.25"
          rx="3"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M12.75 15.75L16 19.25L19.25 15.75"
          stroke="#DCFCE7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className="font-display text-[21px] font-medium leading-none tracking-[0.015em] text-[#14532D]">
          VerdiTools
        </span>
      )}
    </span>
  );
}
