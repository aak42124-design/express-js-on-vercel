interface Props {
  size?: number;
  className?: string;
  variant?: "idle" | "wave" | "point";
}

export default function RixoraFox({ size = 120, className = "", variant = "idle" }: Props) {
  const s = size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="foxAmbient" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="foxStarGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <linearGradient id="tailStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="eyeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
      </defs>

      <g filter="url(#foxAmbient)">
        {/* ── Tail ── */}
        <g>
          {/* Tail base */}
          <path
            d="M140,150 Q170,130 175,105 Q178,90 168,82 Q158,76 150,85 Q142,95 138,115 Z"
            fill="#2A1836"
          />
          <path
            d="M142,148 Q168,128 172,108 Q174,94 166,88 Q158,82 152,90 Q146,100 143,118 Z"
            fill="#331C40"
          />
          {/* Tail tip — glowing star */}
          <g filter="url(#foxStarGlow)">
            <polygon
              points="168,78 172,70 176,78 184,80 178,86 180,94 172,90 164,94 166,86 160,80"
              fill="url(#tailStarGrad)"
            />
          </g>
          {/* Tail highlight streak */}
          <path
            d="M148,140 Q162,125 165,108"
            stroke="rgba(192,132,252,0.15)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* ── Body ── */}
        <g>
          {/* Body main — dark fur */}
          <path
            d="M70,110 Q65,95 72,82 Q80,72 90,70 L110,70 Q120,72 128,82 Q135,95 130,110 L128,155 Q126,165 118,170 L82,170 Q74,165 72,155 Z"
            fill="#1E1228"
          />
          {/* Body shading */}
          <path
            d="M72,82 Q80,72 90,70 L100,70 L100,170 L82,170 Q74,165 72,155 Z"
            fill="#221430"
          />
          {/* Belly patch — lighter */}
          <path
            d="M82,95 Q85,85 100,82 Q115,85 118,95 L120,140 Q118,155 100,158 Q82,155 80,140 Z"
            fill="#F0E8FF"
          />
          {/* Belly inner highlight */}
          <path
            d="M88,100 Q90,92 100,90 Q110,92 112,100 L114,135 Q112,148 100,150 Q88,148 86,135 Z"
            fill="#F5EEFF"
          />
        </g>

        {/* ── Left Paw ── */}
        <path
          d="M72,155 Q68,162 65,170 Q63,175 68,178 Q74,180 78,175 L82,170"
          fill="#1E1228"
        />
        <ellipse cx="68" cy="178" rx="6" ry="4" fill="#261436" />

        {/* ── Right Paw ── */}
        <path
          d="M128,155 Q132,162 135,170 Q137,175 132,178 Q126,180 122,175 L118,170"
          fill="#1E1228"
        />
        <ellipse cx="132" cy="178" rx="6" ry="4" fill="#261436" />

        {/* ── Head ── */}
        <g>
          {/* Head base */}
          <path
            d="M68,72 Q65,52 75,38 Q85,28 100,26 Q115,28 125,38 Q135,52 132,72 L128,82 Q115,90 100,92 Q85,90 72,82 Z"
            fill="#1E1228"
          />
          {/* Head shading left */}
          <path
            d="M68,72 Q65,52 75,38 Q85,28 100,26 L100,92 Q85,90 72,82 Z"
            fill="#221430"
          />
          {/* Face patch — white/light */}
          <path
            d="M78,58 Q80,46 100,42 Q120,46 122,58 L124,76 Q120,84 100,86 Q80,84 76,76 Z"
            fill="#F0E8FF"
          />
          {/* Face inner */}
          <path
            d="M82,62 Q84,52 100,48 Q116,52 118,62 L120,74 Q116,80 100,82 Q84,80 80,74 Z"
            fill="#F5EEFF"
          />
        </g>

        {/* ── Left Ear ── */}
        <g>
          <polygon points="72,38 60,10 82,30" fill="#1E1228" />
          <polygon points="74,36 65,16 80,32" fill="#221430" />
          {/* Inner ear */}
          <polygon points="73,34 67,18 79,31" fill="#3D2050" />
          <polygon points="74,32 69,20 78,30" fill="rgba(192,132,252,0.15)" />
        </g>

        {/* ── Right Ear ── */}
        <g>
          <polygon points="128,38 140,10 118,30" fill="#1E1228" />
          <polygon points="126,36 135,16 120,32" fill="#221430" />
          {/* Inner ear */}
          <polygon points="127,34 133,18 121,31" fill="#3D2050" />
          <polygon points="126,32 131,20 122,30" fill="rgba(192,132,252,0.15)" />
        </g>

        {/* ── Eyes ── */}
        <g>
          {/* Left eye */}
          <ellipse cx="88" cy="62" rx="7" ry="8" fill="#FFFFFF" />
          <ellipse cx="89" cy="63" rx="4.5" ry="5.5" fill="url(#eyeGrad)" />
          <circle cx="89" cy="61" r="2" fill="#FFFFFF" />
          <circle cx="86" cy="64" r="1" fill="rgba(255,255,255,0.5)" />

          {/* Right eye */}
          <ellipse cx="112" cy="62" rx="7" ry="8" fill="#FFFFFF" />
          <ellipse cx="111" cy="63" rx="4.5" ry="5.5" fill="url(#eyeGrad)" />
          <circle cx="111" cy="61" r="2" fill="#FFFFFF" />
          <circle cx="108" cy="64" r="1" fill="rgba(255,255,255,0.5)" />
        </g>

        {/* ── Nose ── */}
        <ellipse cx="100" cy="74" rx="4" ry="3" fill="#2A1836" />
        <ellipse cx="100" cy="73.5" rx="2.5" ry="1.5" fill="#3D2050" />

        {/* ── Mouth ── */}
        <path
          d="M96,78 Q100,82 104,78"
          stroke="#3D2050"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* ── Whisker marks ── */}
        <g stroke="rgba(192,132,252,0.2)" strokeWidth="0.8" strokeLinecap="round">
          <line x1="76" y1="70" x2="68" y2="68" />
          <line x1="76" y1="74" x2="67" y2="75" />
          <line x1="124" y1="70" x2="132" y2="68" />
          <line x1="124" y1="74" x2="133" y2="75" />
        </g>

        {/* ── Purple collar/bandana ── */}
        <g>
          <path
            d="M74,88 Q78,92 100,95 Q122,92 126,88"
            stroke="#D8B4FE"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M74,88 Q78,91 100,94 Q122,91 126,88"
            stroke="#D8B4FE"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.4"
          />
          {/* Small pendant/star on collar */}
          <polygon
            points="100,94 102,90 104,94 100,92 96,94"
            fill="#D8B4FE"
            filter="url(#foxStarGlow)"
          />
        </g>

        {/* ── Idle breathing animation (applied via CSS class) ── */}
        {variant === "idle" && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0; 0,-2; 0,0"
            dur="3s"
            repeatCount="indefinite"
          />
        )}

        {/* ── Wave animation ── */}
        {variant === "wave" && (
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0,140,130; -8,140,130; 0,140,130"
              dur="0.6s"
              repeatCount="indefinite"
            />
            {/* Raised right paw for wave */}
            <path
              d="M130,110 Q138,105 142,98 Q144,94 140,92 Q136,94 134,100"
              fill="#1E1228"
            />
            <ellipse cx="140" cy="92" rx="5" ry="3.5" fill="#261436" />
          </g>
        )}
      </g>
    </svg>
  );
}
