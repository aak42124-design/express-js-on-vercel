import React from 'react';

interface Props {
  size?: number;
  className?: string;
}

export default function PenguinMascot({ size = 200, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="penguinGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g filter="url(#penguinGlow)">
        {/* ── Body (dark back) ── */}
        {/* Left back */}
        <polygon points="68,90 56,130 60,170 80,180 88,140" fill="#1A1A2E" />
        {/* Center back */}
        <polygon points="68,90 88,140 100,180 100,100" fill="#16162B" />
        {/* Right back */}
        <polygon points="100,100 100,180 120,180 132,140 112,90" fill="#1A1A2E" />
        {/* Far right back */}
        <polygon points="112,90 132,140 140,170 144,130 132,90" fill="#20203A" />

        {/* ── Belly (white/light) ── */}
        {/* Left belly */}
        <polygon points="76,100 68,130 72,168 88,178 88,120" fill="#E8E4F0" />
        {/* Center belly */}
        <polygon points="88,100 88,178 112,178 112,100" fill="#F0EDF5" />
        {/* Right belly */}
        <polygon points="112,100 112,178 128,168 132,130 124,100" fill="#E8E4F0" />

        {/* ── Head ── */}
        {/* Left head */}
        <polygon points="72,60 68,80 80,92 92,88 88,60" fill="#1A1A2E" />
        {/* Top head */}
        <polygon points="88,48 100,44 112,48 112,60 88,60" fill="#20203A" />
        {/* Right head */}
        <polygon points="112,48 128,60 132,80 120,92 108,88 112,60" fill="#1A1A2E" />
        {/* Forehead left */}
        <polygon points="80,56 88,48 88,60 80,68" fill="#222240" />
        {/* Forehead right */}
        <polygon points="112,48 120,56 120,68 112,60" fill="#222240" />

        {/* ── Face (white) ── */}
        <polygon points="80,68 88,60 100,56 112,60 120,68 120,82 100,90 80,82" fill="#F0EDF5" />
        {/* Left cheek */}
        <polygon points="80,68 80,82 88,88 92,78" fill="#E0DCF0" />
        {/* Right cheek */}
        <polygon points="120,68 120,82 112,88 108,78" fill="#E0DCF0" />

        {/* ── Eyes ── */}
        {/* Left eye white */}
        <ellipse cx="90" cy="74" rx="6" ry="7" fill="#FFFFFF" />
        {/* Left eye pupil */}
        <ellipse cx="91" cy="75" rx="3.5" ry="4" fill="#1A1A2E" />
        {/* Left eye highlight */}
        <circle cx="93" cy="73" r="1.5" fill="#FFFFFF" />

        {/* Right eye white */}
        <ellipse cx="110" cy="74" rx="6" ry="7" fill="#FFFFFF" />
        {/* Right eye pupil */}
        <ellipse cx="109" cy="75" rx="3.5" ry="4" fill="#1A1A2E" />
        {/* Right eye highlight */}
        <circle cx="111" cy="73" r="1.5" fill="#FFFFFF" />

        {/* ── Beak ── */}
        <polygon points="96,82 100,88 104,82" fill="#E8943A" />
        <polygon points="96,82 104,82 100,90" fill="#D4842E" />

        {/* ── Feet ── */}
        {/* Left foot */}
        <polygon points="76,178 68,186 72,192 84,190 88,178" fill="#E8943A" />
        <polygon points="68,186 64,194 72,196 72,192" fill="#D4842E" />
        <polygon points="84,190 88,196 96,194 88,178" fill="#D4842E" />

        {/* Right foot */}
        <polygon points="112,178 104,190 116,192 132,192 124,186 124,178" fill="#E8943A" />
        <polygon points="104,190 96,194 104,196 116,192" fill="#D4842E" />
        <polygon points="124,186 132,194 136,190 124,178" fill="#D4842E" />

        {/* ── Wings/Flippers ── */}
        {/* Left wing */}
        <polygon points="56,100 52,140 58,170 68,168 64,130 68,100" fill="#16162B" />
        <polygon points="52,140 48,158 58,170" fill="#12122A" />

        {/* Right wing (holding flag) */}
        <polygon points="144,100 148,130 152,160 142,168 132,168 136,140 132,100" fill="#16162B" />
        <polygon points="148,130 152,148 152,160" fill="#12122A" />

        {/* ── French Flag ── */}
        {/* Flag pole */}
        <line x1="152" y1="56" x2="152" y2="160" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round" />
        {/* Blue stripe */}
        <polygon points="154,56 154,88 170,88 170,56" fill="#002395" />
        {/* White stripe */}
        <polygon points="170,56 170,88 186,88 186,56" fill="#FFFFFF" />
        {/* Red stripe */}
        <polygon points="186,56 186,88 202,88 202,56" fill="#ED2939" />
        {/* Flag top ball */}
        <circle cx="152" cy="54" r="3" fill="#C4A35A" />

        {/* ── Bow tie ── */}
        <polygon points="92,96 100,100 108,96 100,92" fill="#B8A9E8" />
        <polygon points="92,104 100,100 108,104 100,108" fill="#9B87E8" />
        <circle cx="100" cy="100" r="2" fill="#D4CCF7" />
      </g>
    </svg>
  );
}
