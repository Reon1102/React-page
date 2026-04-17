// ─── LOGO ────────────────────────────────────────────────────
let _logoId = 0;
export function Logo({ size = 56 }) {
  const id = `logoGrad-${++_logoId}`;
  const glow = `logoGlow-${id}`;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" aria-label="OyaTSU">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#0ea5e9" />
          <stop offset="50%"  stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <filter id={glow}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer arc — large open circle, gap at bottom-left */}
      <path
        d="M 40 50 C 40 30, 60 20, 80 20 C 120 20, 160 50, 160 100 C 160 130, 140 150, 120 160 C 100 170, 80 170, 60 160 C 50 155, 45 150, 40 140"
        stroke={`url(#${id})`}
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter={`url(#${glow})`}
      />
      {/* Inner fish-tail / secondary arc */}
      <path
        d="M 130 80 C 135 90, 138 100, 132 115 C 126 128, 112 136, 100 138"
        stroke={`url(#${id})`}
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
        filter={`url(#${glow})`}
      />
      {/* Small accent dot / tail tip */}
      <circle
        cx="95" cy="148" r="7"
        fill={`url(#${id})`}
        filter={`url(#${glow})`}
      />
    </svg>
  );
}

// ─── WEB ICON 🌐 ─────────────────────────────────────────────
export function WebIcon({ size = 28, color = "#2F6BFF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Globe outer circle */}
      <circle cx="16" cy="16" r="13" stroke={color} strokeWidth="1.8" />
      {/* Equator */}
      <path d="M3 16h26" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Upper latitude */}
      <path d="M6 10h20" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      {/* Lower latitude */}
      <path d="M6 22h20" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      {/* Central longitude ellipse */}
      <ellipse cx="16" cy="16" rx="6" ry="13" stroke={color} strokeWidth="1.5" />
      {/* Left longitude arc */}
      <path d="M16 3 C10 7 8 12 8 16 C8 20 10 25 16 29" stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

// ─── MOBILE ICON 📱 ──────────────────────────────────────────
export function MobileIcon({ size = 28, color = "#2F6BFF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Phone body */}
      <rect x="9" y="3" width="14" height="26" rx="3.5" stroke={color} strokeWidth="1.8" />
      {/* Top notch */}
      <rect x="13" y="6.5" width="6" height="2.5" rx="1.2" fill={color} opacity="0.3" />
      {/* Home button */}
      <circle cx="16" cy="26" r="1.4" fill={color} opacity="0.65" />
      {/* Screen content lines */}
      <rect x="12" y="12" width="8" height="1.5" rx="0.75" fill={color} opacity="0.45" />
      <rect x="12" y="15.5" width="6" height="1.5" rx="0.75" fill={color} opacity="0.3" />
      <rect x="12" y="19" width="7" height="1.5" rx="0.75" fill={color} opacity="0.3" />
    </svg>
  );
}

// ─── AI ICON 🧠 ──────────────────────────────────────────────
export function AiIcon({ size = 28, color = "#2F6BFF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Brain left lobe */}
      <path
        d="M16 27 C10 27 5 23 5 18 C5 15.5 6.2 13.5 8 12.2 C7.6 11.3 7.5 10.3 7.5 9.5 C7.5 6.5 9.8 4 12.5 4 C13.4 4 14.2 4.25 15 4.7 C15.3 4.3 15.7 4 16 4"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
      {/* Brain right lobe */}
      <path
        d="M16 4 C16.3 4 16.7 4.3 17 4.7 C17.8 4.25 18.6 4 19.5 4 C22.2 4 24.5 6.5 24.5 9.5 C24.5 10.3 24.4 11.3 24 12.2 C25.8 13.5 27 15.5 27 18 C27 23 22 27 16 27 Z"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
      {/* Center divider */}
      <line x1="16" y1="4" x2="16" y2="27" stroke={color} strokeWidth="1.2" strokeDasharray="2 2" opacity="0.4" />
      {/* Neural nodes */}
      <circle cx="12" cy="12" r="1.5" fill={color} opacity="0.7" />
      <circle cx="20" cy="12" r="1.5" fill={color} opacity="0.7" />
      <circle cx="11" cy="18" r="1.5" fill={color} opacity="0.6" />
      <circle cx="21" cy="18" r="1.5" fill={color} opacity="0.6" />
      <circle cx="16" cy="15" r="1.8" fill={color} opacity="0.8" />
      {/* Connections */}
      <line x1="12" y1="12" x2="16" y2="15" stroke={color} strokeWidth="1" opacity="0.35" />
      <line x1="20" y1="12" x2="16" y2="15" stroke={color} strokeWidth="1" opacity="0.35" />
      <line x1="11" y1="18" x2="16" y2="15" stroke={color} strokeWidth="1" opacity="0.35" />
      <line x1="21" y1="18" x2="16" y2="15" stroke={color} strokeWidth="1" opacity="0.35" />
    </svg>
  );
}

// ─── EYE ICON 👁️ (Vision) ────────────────────────────────────
export function EyeIcon({ size = 28, color = "#2F6BFF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Outer eye shape */}
      <path
        d="M3 16 C6 9 10 5.5 16 5.5 C22 5.5 26 9 29 16 C26 23 22 26.5 16 26.5 C10 26.5 6 23 3 16 Z"
        stroke={color} strokeWidth="1.8" fill="none"
      />
      {/* Iris */}
      <circle cx="16" cy="16" r="5" stroke={color} strokeWidth="1.8" />
      {/* Pupil */}
      <circle cx="16" cy="16" r="2.2" fill={color} opacity="0.65" />
      {/* Highlight */}
      <circle cx="17.8" cy="14.2" r="1" fill="#fff" opacity="0.9" />
      {/* Lash hints top */}
      <path d="M10 9.5 L11.5 11.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      <path d="M16 7 L16 9.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      <path d="M22 9.5 L20.5 11.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

// ─── TARGET ICON 🎯 (Mission) ────────────────────────────────
export function TargetIcon({ size = 32, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Outer ring */}
      <circle cx="16" cy="16" r="13.5" stroke={color} strokeWidth="1.6" opacity="0.5" />
      {/* Middle ring */}
      <circle cx="16" cy="16" r="9" stroke={color} strokeWidth="1.6" opacity="0.75" />
      {/* Inner ring */}
      <circle cx="16" cy="16" r="4.5" stroke={color} strokeWidth="1.6" />
      {/* Bullseye */}
      <circle cx="16" cy="16" r="2" fill={color} />
      {/* Arrow shaft */}
      <line x1="23.5" y1="8.5" x2="18" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Arrow head */}
      <polyline points="20,8.5 23.5,8.5 23.5,12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

// ─── STAR ICON ⭐ ─────────────────────────────────────────────
export function StarIcon({ size = 22, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2 L14.9 8.6 L22 9.3 L17 14 L18.5 21 L12 17.5 L5.5 21 L7 14 L2 9.3 L9.1 8.6 Z"
        fill={color}
        stroke={color}
        strokeWidth="0.8"
        strokeLinejoin="round"
        opacity="0.95"
      />
    </svg>
  );
}

// ─── HEART ICON ❤️ ───────────────────────────────────────────
export function HeartIcon({ size = 22, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21 C12 21 2.5 14.5 2.5 8.5 C2.5 5.5 4.8 3 7.5 3 C9.4 3 11.1 4.1 12 5.8 C12.9 4.1 14.6 3 16.5 3 C19.2 3 21.5 5.5 21.5 8.5 C21.5 14.5 12 21 12 21 Z"
        fill={color}
        stroke={color}
        strokeWidth="0.8"
        strokeLinejoin="round"
        opacity="0.95"
      />
    </svg>
  );
}

// ─── ROCKET ICON 🚀 (showcase — 64×64 viewBox, gradient + glow) ──
let _rocketId = 0;
export function RocketIcon({ size = 22, color = "#fff" }) {
  const isShowcase = size >= 48;
  const id = `rocketGrad-${++_rocketId}`;
  const filterId = `rocketGlow-${id}`;

  if (isShowcase) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Body */}
        <path
          d="M32 6 C32 6 50 13 50 30 L50 42 L32 54 L14 42 L14 30 C14 13 32 6 32 6 Z"
          stroke={`url(#${id})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={`url(#${filterId})`}
        />
        {/* Window */}
        <circle
          cx="32" cy="27" r="7"
          stroke={`url(#${id})`}
          strokeWidth="3"
          fill="none"
          filter={`url(#${filterId})`}
        />
        {/* Left fin */}
        <path
          d="M14 36 L5 46 L15 43"
          stroke={`url(#${id})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={`url(#${filterId})`}
        />
        {/* Right fin */}
        <path
          d="M50 36 L59 46 L49 43"
          stroke={`url(#${id})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={`url(#${filterId})`}
        />
        {/* Exhaust flame */}
        <path
          d="M26 54 L32 62 L38 54"
          stroke={`url(#${id})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={`url(#${filterId})`}
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2 C12 2 18 5 18 12 L18 16 L12 20 L6 16 L6 12 C6 5 12 2 12 2 Z"
        fill={color} opacity="0.95"
      />
      <circle cx="12" cy="10" r="2.2" fill="rgba(47,107,255,0.55)" />
      <path d="M6 14 L3 18 L6.5 16.5 Z" fill={color} opacity="0.65" />
      <path d="M18 14 L21 18 L17.5 16.5 Z" fill={color} opacity="0.65" />
      <path d="M10 20 L12 23.5 L14 20" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.55" />
    </svg>
  );
}

// ─── BUILDING ICON (CEO info) ────────────────────────────────
export function BuildingIcon({ size = 16, color = "#6B7280" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="4" width="12" height="10" rx="1" stroke={color} strokeWidth="1.4" />
      <path d="M5 4 V2 H11 V4" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="5" y="8" width="2" height="2" rx="0.4" fill={color} opacity="0.6" />
      <rect x="9" y="8" width="2" height="2" rx="0.4" fill={color} opacity="0.6" />
      <rect x="6.5" y="11" width="3" height="3" rx="0.4" fill={color} opacity="0.5" />
    </svg>
  );
}

// ─── PIN ICON (CEO info) ─────────────────────────────────────
export function PinIcon({ size = 16, color = "#6B7280" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path
        d="M8 2 C5.8 2 4 3.8 4 6 C4 9 8 14 8 14 C8 14 12 9 12 6 C12 3.8 10.2 2 8 2 Z"
        stroke={color}
        strokeWidth="1.4"
        fill="none"
      />
      <circle cx="8" cy="6" r="1.5" fill={color} opacity="0.6" />
    </svg>
  );
}

// ─── BRIEFCASE ICON (CEO info) ───────────────────────────────
export function BriefcaseIcon({ size = 16, color = "#6B7280" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="5" width="12" height="9" rx="1.5" stroke={color} strokeWidth="1.4" />
      <path d="M5 5 V4 C5 3 5.8 2 7 2 H9 C10.2 2 11 3 11 4 V5" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <line x1="2" y1="9" x2="14" y2="9" stroke={color} strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}
