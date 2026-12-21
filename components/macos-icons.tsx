"use client";

import React from "react";

export type MacAppId =
  | "finder"
  | "launchpad"
  | "about"
  | "notes"
  | "terminal"
  | "mail"
  | "projects"
  | "education"
  | "experience"
  | "skills"
  | "certificates"
  | "volunteering"
  | "photos"
  | "cv"
  | "settings"
  | "trash"
  | "linkedin"
  | "github";

type IconProps = {
  size?: number;
  className?: string;
};

export function MacFolderIcon({
  size = 56,
  accent = "blue",
  glyph,
}: {
  size?: number;
  accent?: "blue" | "sky" | "indigo" | "teal" | "slate";
  glyph?: "education" | "experience" | "skills" | "projects" | "certs" | "community" | "photos";
}) {
  const uid = React.useId().replace(/:/g, "");
  const palettes = {
    blue: { tab: "#38a3eb", top: "#66cbff", mid: "#2897ee", bot: "#1472cc", lip: "#9be0ff" },
    sky: { tab: "#34aadc", top: "#72d4ff", mid: "#36a6f4", bot: "#1d7bd1", lip: "#a6e6ff" },
    indigo: { tab: "#4f7fe3", top: "#7fb2ff", mid: "#3d85ee", bot: "#245dc4", lip: "#a8cdff" },
    teal: { tab: "#2ea9c9", top: "#6fd7ee", mid: "#2b9fd6", bot: "#1672ab", lip: "#a5ebf8" },
    slate: { tab: "#4d98d8", top: "#7bc6fa", mid: "#3e94df", bot: "#1e6eb8", lip: "#a8dcfb" },
  };
  const c = palettes[accent];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="macos-svg-icon"
    >
      <defs>
        <linearGradient id={`fb-${uid}`} x1="32" y1="12" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c.tab} />
          <stop offset="100%" stopColor={c.bot} />
        </linearGradient>
        <linearGradient id={`ff-${uid}`} x1="32" y1="19" x2="32" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c.top} />
          <stop offset="48%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.bot} />
        </linearGradient>
      </defs>
      {/* Back plate & tab */}
      <path
        d="M5.5 16.5C5.5 13.7386 7.73858 11.5 10.5 11.5H23.2C24.75 11.5 26.21 12.22 27.15 13.45L29.6 16.65H53.5C56.2614 16.65 58.5 18.8886 58.5 21.65V49C58.5 52.3137 55.8137 55 52.5 55H11.5C8.18629 55 5.5 52.3137 5.5 49V16.5Z"
        fill={`url(#fb-${uid})`}
      />
      {/* Subtle paper edge peeking out */}
      <rect x="9" y="18.2" width="46" height="5" rx="2" fill="rgba(255,255,255,0.68)" />
      {/* Front folder flap */}
      <rect x="4.5" y="20.5" width="55" height="34.5" rx="6" fill={`url(#ff-${uid})`} />
      {/* Top specular highlight */}
      <path
        d="M10.5 21.25H53.5C56.3995 21.25 58.75 23.6005 58.75 26.5V27.2C58.75 24.3005 56.3995 21.95 53.5 21.95H10.5C7.60051 21.95 5.25 24.3005 5.25 27.2V26.5C5.25 23.6005 7.60051 21.25 10.5 21.25Z"
        fill={c.lip}
        opacity="0.85"
      />
      {/* Subtle bottom crease */}
      <line x1="6.5" y1="50" x2="57.5" y2="50" stroke="rgba(10,55,115,0.22)" strokeWidth="1" />
      <line x1="6.5" y1="51.2" x2="57.5" y2="51.2" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      {/* Embossed category glyph */}
      {glyph === "education" && (
        <g transform="translate(32 38)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="rgba(12,68,128,0.18)">
          <polygon points="0,-7.5 11,-2.2 0,3.2 -11,-2.2" />
          <path d="M-6.2 0.8V5.5C-6.2 7.2 -3.4 8.5 0 8.5C3.4 8.5 6.2 7.2 6.2 5.5V0.8" fill="none" />
          <path d="M11 -2.2V5.5" fill="none" />
        </g>
      )}
      {glyph === "experience" && (
        <g transform="translate(32 38.5)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="rgba(12,68,128,0.16)">
          <rect x="-9" y="-5" width="18" height="12.5" rx="2.5" />
          <path d="M-4 -5V-7.2C-4 -8.2 -3.2 -9 -2.2 -9H2.2C3.2 -9 4 -8.2 4 -7.2V-5" fill="none" />
          <path d="M-9 0.8H9" fill="none" />
        </g>
      )}
      {glyph === "skills" && (
        <g transform="translate(32 38)" stroke="rgba(12,68,128,0.52)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M-5.5 -4.5L-10.5 0L-5.5 4.5" />
          <path d="M5.5 -4.5L10.5 0L5.5 4.5" />
          <path d="M1.8 -6.5L-1.8 6.5" />
        </g>
      )}
      {glyph === "projects" && (
        <g transform="translate(32 38)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(12,68,128,0.16)">
          <polygon points="0,-8 8.5,-3.6 0,0.8 -8.5,-3.6" />
          <path d="M-8.5 1.2L0 5.6L8.5 1.2" fill="none" strokeLinecap="round" />
          <path d="M-8.5 5.2L0 9.6L8.5 5.2" fill="none" strokeLinecap="round" />
        </g>
      )}
      {glyph === "certs" && (
        <g transform="translate(32 37.5)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="rgba(12,68,128,0.16)">
          <circle cx="0" cy="-2.2" r="5.6" />
          <path d="M-3.5 2.5L-5 9.2L0 6.8L5 9.2L3.5 2.5" fill="none" />
        </g>
      )}
      {glyph === "community" && (
        <g transform="translate(32 38.2)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="rgba(12,68,128,0.16)">
          <circle cx="0" cy="-4.5" r="3" />
          <path d="M-5.8 6.5C-5.8 2.8 -3.4 0.8 0 0.8C3.4 0.8 5.8 2.8 5.8 6.5" fill="none" />
          <circle cx="-7.5" cy="-2.2" r="2.2" />
          <circle cx="7.5" cy="-2.2" r="2.2" />
        </g>
      )}
      {glyph === "photos" && (
        <g transform="translate(32 38.2)" stroke="rgba(12,68,128,0.48)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="rgba(12,68,128,0.16)">
          <rect x="-8.5" y="-6.5" width="17" height="13" rx="2.5" />
          <circle cx="-3.5" cy="-2.2" r="1.5" fill="rgba(12,68,128,0.45)" stroke="none" />
          <path d="M-7.5 4.8L-2.5 0.2L1.5 3.6L4.2 1.2L7.5 4.8" fill="none" />
        </g>
      )}
    </svg>
  );
}

export function MacFinderIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`fbg-${uid}`} x1="12" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1ca8f5" />
          <stop offset="100%" stopColor="#0a6fd8" />
        </linearGradient>
        <linearGradient id={`fsc-${uid}`} x1="32" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8f6ff" />
          <stop offset="100%" stopColor="#b8e2ff" />
        </linearGradient>
        <clipPath id={`fcl-${uid}`}>
          <rect x="6" y="6" width="52" height="52" rx="13" />
        </clipPath>
      </defs>
      <g clipPath={`url(#fcl-${uid})`}>
        <rect x="6" y="6" width="52" height="52" rx="13" fill={`url(#fbg-${uid})`} />
        <path d="M35 6H58V58H31C28 45 30 33 35 28H27C28.5 18 31.5 10.5 35 6Z" fill={`url(#fsc-${uid})`} />
        <path d="M35 6C31.5 10.5 28.5 18 27 28H35C30 33 28 45 31 58" stroke="#0c5bb5" strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="21" y1="21" x2="21" y2="27" stroke="#111827" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="43" y1="21" x2="43" y2="27" stroke="#111827" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M16 39C20.8 46.5 43.2 46.5 48 39" stroke="#111827" strokeWidth="3.1" strokeLinecap="round" />
      </g>
      <rect x="6.5" y="6.5" width="51" height="51" rx="12.5" stroke="rgba(255,255,255,0.28)" />
    </svg>
  );
}

export function MacLaunchpadIcon({ size = 50, className }: IconProps) {
  const tiles = [
    { x: 14, y: 20, fill: "#fb923c" },
    { x: 26, y: 20, fill: "#38bdf8" },
    { x: 38, y: 20, fill: "#a78bfa" },
    { x: 14, y: 31, fill: "#facc15" },
    { x: 26, y: 31, fill: "#f87171" },
    { x: 38, y: 31, fill: "#34d399" },
    { x: 14, y: 42, fill: "#60a5fa" },
    { x: 26, y: 42, fill: "#f472b6" },
    { x: 38, y: 42, fill: "#94a3b8" },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#1c222e" stroke="rgba(255,255,255,0.18)" />
      <rect x="13" y="12" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.14)" />
      {tiles.map((t) => (
        <rect key={`${t.x}-${t.y}`} x={t.x} y={t.y} width="9" height="8" rx="2.5" fill={t.fill} />
      ))}
    </svg>
  );
}

export function MacAboutIcon({ size = 50, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#23252a" stroke="rgba(255,255,255,0.2)" />
      <path d="M51 6.5H53.5C56 8.2 58 11.4 58 15V22H51V6.5Z" fill="#0ea5e9" />
      <rect x="51" y="22" width="7" height="12" fill="#f97316" />
      <rect x="51" y="34" width="7" height="12" fill="#3b82f6" />
      <path d="M51 46H58V49C58 52.6 56 55.8 53.5 57.5H51V46Z" fill="#22c55e" />
      <circle cx="29" cy="26" r="8" fill="#cbd5e1" />
      <path d="M16 46.5C16 39.6 21.8 35.5 29 35.5C36.2 35.5 42 39.6 42 46.5V48H16V46.5Z" fill="#cbd5e1" />
    </svg>
  );
}

export function MacNotesIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`nt-${uid}`} x1="32" y1="6" x2="32" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe46b" />
          <stop offset="100%" stopColor="#f5c018" />
        </linearGradient>
        <clipPath id={`ncl-${uid}`}>
          <rect x="6" y="6" width="52" height="52" rx="13" />
        </clipPath>
      </defs>
      <g clipPath={`url(#ncl-${uid})`}>
        <rect x="6" y="6" width="52" height="52" rx="13" fill="#2a2826" />
        <rect x="6" y="6" width="52" height="15" fill={`url(#nt-${uid})`} />
        <line x1="6" y1="22.5" x2="58" y2="22.5" stroke="#d4d4d8" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.55" />
        <line x1="6" y1="32" x2="58" y2="32" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <line x1="6" y1="42" x2="58" y2="42" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
      </g>
      <rect x="6.5" y="6.5" width="51" height="51" rx="12.5" stroke="rgba(255,255,255,0.18)" />
    </svg>
  );
}

export function MacTerminalIcon({ size = 50, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#18181b" stroke="rgba(255,255,255,0.22)" />
      <rect x="10" y="10" width="44" height="44" rx="9.5" fill="#0c0d10" stroke="rgba(255,255,255,0.08)" />
      <path d="M19 22L28 29L19 36" stroke="#f8fafc" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="31" y1="36.5" x2="42" y2="36.5" stroke="#f8fafc" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

export function MacMailIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`ml-${uid}`} x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#46c3ff" />
          <stop offset="100%" stopColor="#1b6ff2" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="13" fill={`url(#ml-${uid})`} stroke="rgba(255,255,255,0.28)" />
      <rect x="14" y="20" width="36" height="24" rx="3.5" fill="#f8fafc" />
      <path d="M15 21.5L32 34L49 21.5" stroke="#2580f0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 42.5L26 32M48.5 42.5L38 32" stroke="#bfdbfe" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MacProjectsAppIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`pr-${uid}`} x1="16" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#172032" stroke="rgba(255,255,255,0.2)" />
      <path d="M44 14L50 17.5V46.5L44 50L21 31.5L15 36.2V27.8L21 32.5L44 14Z" fill={`url(#pr-${uid})`} />
      <path d="M44 14L27 32L44 50V14Z" fill="#0ea5e9" opacity="0.88" />
      <path d="M44 14L50 17.5V46.5L44 50V14Z" fill="#38bdf8" />
    </svg>
  );
}

export function MacSettingsIcon({ size = 50, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#2c2d30" stroke="rgba(255,255,255,0.22)" />
      <circle cx="32" cy="32" r="18" fill="#52525b" stroke="#a1a1aa" strokeWidth="1.5" />
      <g stroke="#e4e4e7" strokeWidth="3.2" strokeLinecap="round">
        <line x1="32" y1="12" x2="32" y2="17" />
        <line x1="32" y1="47" x2="32" y2="52" />
        <line x1="12" y1="32" x2="17" y2="32" />
        <line x1="47" y1="32" x2="52" y2="32" />
        <line x1="18" y1="18" x2="21.5" y2="21.5" />
        <line x1="42.5" y1="42.5" x2="46" y2="46" />
        <line x1="46" y1="18" x2="42.5" y2="21.5" />
        <line x1="21.5" y1="42.5" x2="18" y2="46" />
      </g>
      <circle cx="32" cy="32" r="11" fill="#27272a" stroke="#d4d4d8" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="4.5" fill="#71717a" />
    </svg>
  );
}

export function MacTrashIcon({ size = 50, empty = false, className }: IconProps & { empty?: boolean }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`tr-${uid}`} x1="16" y1="14" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#9ca3af" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#6b7280" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="14" rx="16.5" ry="4.5" fill="#e4e4e7" stroke="#9ca3af" strokeWidth="1" />
      {!empty && (
        <g>
          <path d="M23 13L27 7L35 10L39 14H23Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
          <path d="M31 14L35 8.5L42 12L40 15H31Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
        </g>
      )}
      <path d="M16 14.5L20.5 52C20.8 54.4 25.8 56 32 56C38.2 56 43.2 54.4 43.5 52L48 14.5C45 17 39 18.2 32 18.2C25 18.2 19 17 16 14.5Z" fill={`url(#tr-${uid})`} />
      <ellipse cx="32" cy="14.2" rx="13.5" ry="2.8" fill="#52525b" opacity="0.55" />
    </svg>
  );
}

export function MacPdfIcon({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="macos-svg-icon">
      <path d="M14 6H40L52 18V56C52 57.6569 50.6569 59 49 59H14C12.3431 59 11 57.6569 11 56V9C11 7.34315 12.3431 6 14 6Z" fill="#ffffff" stroke="rgba(15,23,42,0.16)" strokeWidth="1.2" />
      <path d="M40 6L52 18H42.5C41.1193 18 40 16.8807 40 15.5V6Z" fill="#e2e8f0" />
      <rect x="17" y="15" width="16" height="3" rx="1.5" fill="#cbd5e1" />
      <rect x="17" y="21" width="22" height="2.4" rx="1.2" fill="#e2e8f0" />
      <rect x="17" y="26" width="28" height="2.4" rx="1.2" fill="#e2e8f0" />
      <rect x="15" y="34" width="33" height="15" rx="3" fill="#dc2626" />
      <text x="31.5" y="45" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.06em">
        PDF
      </text>
    </svg>
  );
}

export function MacPhotosIcon({ size = 50, className }: IconProps) {
  const petals = [
    { rot: 0, fill: "#fb923c" },
    { rot: 45, fill: "#facc15" },
    { rot: 90, fill: "#a3e635" },
    { rot: 135, fill: "#34d399" },
    { rot: 180, fill: "#38bdf8" },
    { rot: 225, fill: "#60a5fa" },
    { rot: 270, fill: "#a78bfa" },
    { rot: 315, fill: "#f472b6" },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="13" fill="#ffffff" stroke="rgba(15,23,42,0.12)" />
      {petals.map((p) => (
        <ellipse
          key={p.rot}
          cx="32"
          cy="21"
          rx="6.2"
          ry="10.5"
          fill={p.fill}
          opacity="0.82"
          transform={`rotate(${p.rot} 32 32)`}
        />
      ))}
    </svg>
  );
}

export function MacLinkedInIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`li-${uid}`} x1="12" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1b84e8" />
          <stop offset="100%" stopColor="#0a58a8" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="13" fill={`url(#li-${uid})`} stroke="rgba(255,255,255,0.28)" />
      <circle cx="21.5" cy="21" r="3.4" fill="#ffffff" />
      <rect x="18.6" y="27.2" width="5.8" height="19.6" rx="1.2" fill="#ffffff" />
      <path
        d="M29.4 27.2H35v2.7h.08c.78-1.45 2.7-3 5.58-3 5.95 0 7.05 3.92 7.05 9.02v10.88H41.9v-9.65c0-2.3-.04-5.26-3.2-5.26-3.2 0-3.7 2.5-3.7 5.09v9.82h-5.6V27.2z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function MacGitHubIcon({ size = 50, className }: IconProps) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`gh-${uid}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#323842" />
          <stop offset="100%" stopColor="#11151b" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="13" fill={`url(#gh-${uid})`} stroke="rgba(255,255,255,0.2)" />
      <path
        d="M32 14.5c-9.94 0-18 8.06-18 18 0 7.95 5.16 14.7 12.31 17.08.9.16 1.23-.39 1.23-.87 0-.43-.02-1.84-.02-3.34-4.52.83-5.69-1.1-6.05-2.11-.2-.52-1.08-2.11-1.84-2.54-.63-.34-1.53-1.17-.02-1.19 1.42-.02 2.43 1.3 2.77 1.84 1.62 2.72 4.21 1.96 5.24 1.48.16-1.17.63-1.96 1.15-2.41-4-.45-8.19-2-8.19-8.89 0-1.96.7-3.58 1.84-4.84-.18-.45-.81-2.29.18-4.77 0 0 1.51-.47 4.95 1.84a17.1 17.1 0 0 1 4.5-.61c1.53 0 3.06.2 4.5.61 3.44-2.34 4.95-1.84 4.95-1.84.99 2.48.36 4.32.18 4.77 1.15 1.26 1.84 2.86 1.84 4.84 0 6.91-4.21 8.44-8.21 8.89.65.56 1.22 1.64 1.22 3.33 0 2.41-.02 4.34-.02 4.95 0 .47.34 1.04 1.24.86C44.84 47.2 50 40.45 50 32.5c0-9.94-8.06-18-18-18z"
        fill="#f8fafc"
      />
    </svg>
  );
}

export function renderMacIcon(id: MacAppId, size = 48, opts?: { emptyTrash?: boolean }) {
  switch (id) {
    case "finder":
      return <MacFinderIcon size={size} />;
    case "launchpad":
      return <MacLaunchpadIcon size={size} />;
    case "about":
      return <MacAboutIcon size={size} />;
    case "notes":
      return <MacNotesIcon size={size} />;
    case "terminal":
      return <MacTerminalIcon size={size} />;
    case "mail":
      return <MacMailIcon size={size} />;
    case "projects":
      return <MacFolderIcon size={size} accent="blue" glyph="projects" />;
    case "education":
      return <MacFolderIcon size={size} accent="sky" glyph="education" />;
    case "experience":
      return <MacFolderIcon size={size} accent="indigo" glyph="experience" />;
    case "skills":
      return <MacFolderIcon size={size} accent="teal" glyph="skills" />;
    case "certificates":
      return <MacFolderIcon size={size} accent="slate" glyph="certs" />;
    case "volunteering":
      return <MacFolderIcon size={size} accent="blue" glyph="community" />;
    case "photos":
      return <MacFolderIcon size={size} accent="sky" glyph="photos" />;
    case "cv":
      return <MacPdfIcon size={size} />;
    case "settings":
      return <MacSettingsIcon size={size} />;
    case "trash":
      return <MacTrashIcon size={size} empty={opts?.emptyTrash} />;
    case "linkedin":
      return <MacLinkedInIcon size={size} />;
    case "github":
      return <MacGitHubIcon size={size} />;
  }
}
