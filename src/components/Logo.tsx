import React from 'react';

interface LogoProps {
  size?: number;
  withText?: boolean;
  className?: string;
}

export default function Logo({ size = 40, withText = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
        aria-hidden="true"
      >
        <defs>
          <filter id="logoGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <g filter="url(#logoGlow)">
          {/* Outer hexagonal gem ring - faceted low-poly style */}
          {/* Top-left facet */}
          <polygon points="16,6 24,4 28,10 20,12" fill="#B8A9E8" />
          {/* Top facet */}
          <polygon points="24,4 34,8 32,14 28,10" fill="#9B87E8" />
          {/* Top-right facet */}
          <polygon points="34,8 40,16 36,22 32,14" fill="#7C6AD4" />
          {/* Right facet */}
          <polygon points="40,16 42,26 38,32 36,22" fill="#6B5CA8" />
          {/* Bottom-right facet */}
          <polygon points="42,26 38,36 30,38 38,32" fill="#5A4D8A" />
          {/* Bottom facet */}
          <polygon points="38,36 28,42 20,38 30,38" fill="#7C6AD4" />
          {/* Bottom-left facet */}
          <polygon points="28,42 14,38 10,30 20,38" fill="#9B87E8" />
          {/* Left facet */}
          <polygon points="14,38 6,28 8,18 10,30" fill="#B8A9E8" />
          {/* Top-left inner facet */}
          <polygon points="6,28 8,18 16,6 14,14" fill="#C4B5F0" />

          {/* Inner cutout - hexagonal hole */}
          <polygon
            points="24,14 32,18 34,26 30,32 22,32 18,26 16,18"
            fill="#0D0D0D"
            stroke="#0D0D0D"
            strokeWidth="1"
          />

          {/* Inner ring facets for depth */}
          <polygon points="24,14 28,10 32,18" fill="#9B87E8" opacity="0.6" />
          <polygon points="32,18 36,22 34,26" fill="#7C6AD4" opacity="0.5" />
          <polygon points="34,26 38,32 30,32" fill="#6B5CA8" opacity="0.4" />
          <polygon points="30,32 22,32 18,26" fill="#7C6AD4" opacity="0.5" />
          <polygon points="18,26 10,30 16,18" fill="#9B87E8" opacity="0.6" />
          <polygon points="16,18 8,18 24,14" fill="#B8A9E8" opacity="0.5" />
        </g>
      </svg>

      {withText && (
        <span
          className="heading-display text-[1.15rem] tracking-tight select-none"
          style={{ fontFamily: 'Poppins, sans-serif', color: '#F0EDE8' }}
        >
          Rixora
        </span>
      )}
    </div>
  );
}
