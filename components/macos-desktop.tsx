"use client";

import React, { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { playCoinSfx, playTapSfx } from "./arcade-sound";
import { renderMacIcon, type MacAppId } from "./macos-icons";
import {
  BIG_SUR_WALLPAPER_URL,
  MacWindowContent,
  type MacWallpaperId,
} from "./macos-window-views";
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "./portfolio-data";

type AppMeta = {
  id: MacAppId;
  title: string;
  defaultW: number;
  defaultH: number;
  minW: number;
  minH: number;
  darkChrome?: boolean;
  seamlessChrome?: boolean;
};

const APP_META: Record<MacAppId, AppMeta> = {
  finder: { id: "finder", title: "Finder", defaultW: 790, defaultH: 485, minW: 480, minH: 340 },
  launchpad: { id: "launchpad", title: "Launchpad", defaultW: 680, defaultH: 460, minW: 420, minH: 320 },
  about: { id: "about", title: "About Me", defaultW: 390, defaultH: 568, minW: 320, minH: 460, seamlessChrome: true },
  notes: { id: "notes", title: "Notes", defaultW: 690, defaultH: 440, minW: 420, minH: 320 },
  terminal: { id: "terminal", title: "Terminal — zsh", defaultW: 640, defaultH: 405, minW: 380, minH: 260, darkChrome: true },
  mail: { id: "mail", title: "New Message", defaultW: 560, defaultH: 425, minW: 380, minH: 320 },
  projects: { id: "projects", title: "Projects", defaultW: 810, defaultH: 500, minW: 480, minH: 360 },
  education: { id: "education", title: "Education", defaultW: 700, defaultH: 480, minW: 420, minH: 320 },
  experience: { id: "experience", title: "Experience", defaultW: 670, defaultH: 470, minW: 420, minH: 320 },
  skills: { id: "skills", title: "Skills", defaultW: 730, defaultH: 485, minW: 440, minH: 340 },
  certificates: { id: "certificates", title: "Certificates", defaultW: 650, defaultH: 445, minW: 420, minH: 320 },
  volunteering: { id: "volunteering", title: "Volunteering", defaultW: 650, defaultH: 450, minW: 420, minH: 320 },
  photos: { id: "photos", title: "Photos", defaultW: 820, defaultH: 520, minW: 480, minH: 360 },
  cv: { id: "cv", title: "CV.pdf — Preview", defaultW: 760, defaultH: 515, minW: 460, minH: 360 },
  settings: { id: "settings", title: "System Settings", defaultW: 650, defaultH: 465, minW: 420, minH: 340 },
  trash: { id: "trash", title: "Trash", defaultW: 540, defaultH: 370, minW: 360, minH: 260 },
  linkedin: { id: "linkedin", title: "LinkedIn", defaultW: 540, defaultH: 370, minW: 360, minH: 260 },
  github: { id: "github", title: "GitHub", defaultW: 540, defaultH: 370, minW: 360, minH: 260 },
};

const EXTERNAL_APP_LINKS: Partial<Record<MacAppId, { url: string; label: string }>> = {
  linkedin: { url: "https://www.linkedin.com/in/theriteshyadav/", label: "LinkedIn" },
  github: { url: "https://github.com/riyetesh", label: "GitHub" },
};

function openExternalLink(url: string) {
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.click();
}

const DESKTOP_ICONS: { id: MacAppId; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "cv", label: "CV.pdf" },
  { id: "about", label: "About Me" },
  { id: "photos", label: "Photos" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "volunteering", label: "Volunteering" },
  { id: "notes", label: "Notes" },
  { id: "trash", label: "Trash" },
];

const DOCK_MAIN_ITEMS: { id: MacAppId; label: string }[] = [
  { id: "finder", label: "Finder" },
  { id: "launchpad", label: "Launchpad" },
  { id: "about", label: "About Me" },
  { id: "terminal", label: "Terminal" },
  { id: "mail", label: "Mail" },
  { id: "projects", label: "Projects" },
  { id: "settings", label: "Settings" },
];

const DOCK_LINK_ITEMS: { id: MacAppId; label: string }[] = [
  { id: "github", label: "GitHub" },
  { id: "linkedin", label: "LinkedIn" },
];

const LAUNCHPAD_APPS: { id: MacAppId; label: string }[] = [
  { id: "finder", label: "Finder" },
  { id: "about", label: "About Me" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "volunteering", label: "Volunteering" },
  { id: "photos", label: "Photos" },
  { id: "cv", label: "CV.pdf" },
  { id: "notes", label: "Notes" },
  { id: "terminal", label: "Terminal" },
  { id: "mail", label: "Mail" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "github", label: "GitHub" },
  { id: "settings", label: "Settings" },
  { id: "trash", label: "Trash" },
];

type WinState = {
  id: MacAppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  fromDock?: boolean;
};

type ResizeEdge = "e" | "s" | "w" | "se" | "sw";
type MenuKey = "apple" | "file" | "edit" | "view" | "go" | "window" | "help";
type SnapZone = "left" | "right" | "top" | null;

const IOS_DOCK_APPS: { id: MacAppId; label: string }[] = [
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "cv", label: "CV.pdf" },
  { id: "mail", label: "Mail" },
];

/* ─── Authentic Crisp SVG Traffic Light Controls ─── */
function TrafficLights({
  title,
  maximized,
  onClose,
  onMinimize,
  onZoom,
}: {
  title: string;
  maximized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
}) {
  return (
    <div className="macos-traffic-lights" role="group" aria-label="Window controls">
      <button
        type="button"
        className="macos-light is-close"
        onClick={onClose}
        aria-label={`Close ${title}`}
      >
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path
            d="M3.5 3.5L8.5 8.5M8.5 3.5L3.5 8.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <button
        type="button"
        className="macos-light is-min"
        onClick={onMinimize}
        aria-label={`Minimize ${title}`}
      >
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M2.8 6H9.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        className="macos-light is-zoom"
        onClick={onZoom}
        aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`}
      >
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          {maximized ? (
            <>
              <path d="M2.5 5.5H5.5V2.5L2.5 5.5Z" fill="currentColor" />
              <path d="M9.5 6.5H6.5V9.5L9.5 6.5Z" fill="currentColor" />
            </>
          ) : (
            <>
              <polygon points="3,3 7.6,3 3,7.6" fill="currentColor" />
              <polygon points="9,9 4.4,9 9,4.4" fill="currentColor" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}

/* ─── Wallpapers (Big Sur image + SVG alternatives) ─── */
const MacWallpaper = memo(function MacWallpaper({ id }: { id: MacWallpaperId }) {
  if (id === "bigsur") {
    return (
      <img
        src={BIG_SUR_WALLPAPER_URL}
        alt=""
        aria-hidden="true"
        className="macos-wallpaper-svg macos-wallpaper-img"
        draggable={false}
      />
    );
  }
  if (id === "dusk") {
    const horizonLines = Array.from({ length: 18 }, (_, i) => {
      const t = i / 17;
      const y = 456 + Math.pow(t, 1.85) * 340;
      return { y, op: 0.16 + t * 0.28 };
    });

    const leftRidgeLines = Array.from({ length: 11 }, (_, i) => {
      const off = i * 16;
      return `M-40,${490 + off * 0.45} Q80,${365 + off * 0.55} 185,${325 + off * 0.48} T365,${275 + off * 0.52} Q470,${335 + off * 0.65} 565,${405 + off * 0.55} Q645,${445 + off * 0.5} 720,${462 + off * 0.3}`;
    });

    const rightRidgeLines = Array.from({ length: 11 }, (_, i) => {
      const off = i * 16;
      return `M1480,${495 + off * 0.45} Q1360,${375 + off * 0.55} 1245,${320 + off * 0.5} T1075,${285 + off * 0.54} Q975,${355 + off * 0.62} 880,${425 + off * 0.52} Q805,${448 + off * 0.5} 720,${462 + off * 0.3}`;
    });

    return (
      <svg
        className="macos-wallpaper-svg"
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wpDuskSky" x1="720" y1="0" x2="720" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b0e2e" />
            <stop offset="34%" stopColor="#3c153a" />
            <stop offset="68%" stopColor="#72234b" />
            <stop offset="100%" stopColor="#a8355f" />
          </linearGradient>
          <radialGradient id="wpDuskGlow" cx="720" cy="318" r="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff9ab4" stopOpacity="0.68" />
            <stop offset="40%" stopColor="#e84b7a" stopOpacity="0.38" />
            <stop offset="72%" stopColor="#6c1c48" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1f0d2b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wpDuskSun" x1="720" y1="128" x2="720" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff9ab8" />
            <stop offset="52%" stopColor="#ff7397" />
            <stop offset="100%" stopColor="#ff4678" />
          </linearGradient>
          <linearGradient id="wpDuskGround" x1="720" y1="452" x2="720" y2="810" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3a1036" />
            <stop offset="38%" stopColor="#1f0928" />
            <stop offset="100%" stopColor="#0f0518" />
          </linearGradient>
          <radialGradient id="wpDuskReflect" cx="720" cy="462" r="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff648e" stopOpacity="0.78" />
            <stop offset="45%" stopColor="#d9386b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1a0721" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wpMtnFill" x1="720" y1="220" x2="720" y2="490" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#160922" />
            <stop offset="100%" stopColor="#260c30" />
          </linearGradient>
        </defs>

        <rect width="1440" height="520" fill="url(#wpDuskSky)" />
        <circle cx="720" cy="318" r="395" fill="url(#wpDuskGlow)" />
        <circle cx="720" cy="318" r="196" fill="url(#wpDuskSun)" />
        <circle cx="720" cy="318" r="218" stroke="rgba(255,130,170,0.24)" strokeWidth="26" fill="none" />

        <path
          d="M0,335 L95,292 L175,322 L255,250 L330,278 L412,218 L480,282 L555,345 L625,405 L685,436 L755,436 L830,398 L915,342 L995,268 L1065,244 L1142,272 L1220,214 L1305,286 L1385,266 L1440,308 L1440,490 L0,490 Z"
          fill="url(#wpMtnFill)"
        />
        <rect y="452" width="1440" height="358" fill="url(#wpDuskGround)" />
        <ellipse cx="720" cy="466" rx="280" ry="74" fill="url(#wpDuskReflect)" />

        <g fill="none" stroke="#d95ea3" strokeWidth="1" opacity="0.3">
          {leftRidgeLines.map((d, i) => (
            <path key={`l-${i}`} d={d} />
          ))}
          {rightRidgeLines.map((d, i) => (
            <path key={`r-${i}`} d={d} />
          ))}
        </g>

        <g fill="none" stroke="#cc4fa2" strokeWidth="1">
          {horizonLines.map((l, i) => (
            <line key={`h-${i}`} x1="0" y1={l.y} x2="1440" y2={l.y} strokeOpacity={l.op} />
          ))}
          {Array.from({ length: 19 }, (_, i) => {
            const xBottom = (i - 9) * 190 + 720;
            const xTop = (i - 9) * 18 + 720;
            return (
              <line
                key={`v-${i}`}
                x1={xTop}
                y1={454}
                x2={xBottom}
                y2={810}
                strokeOpacity="0.18"
              />
            );
          })}
          <path
            d="M-30,685 Q280,625 580,645 T1180,615 Q1310,602 1220,565 T760,520"
            stroke="#ff62a5"
            strokeWidth="1.7"
            strokeOpacity="0.68"
          />
          <path
            d="M-30,695 Q300,636 600,654 T1195,624 Q1335,608 1245,570 T765,526"
            stroke="#ff85bc"
            strokeWidth="1"
            strokeOpacity="0.42"
          />
        </g>
      </svg>
    );
  }

  if (id === "aurora") {
    return (
      <svg
        className="macos-wallpaper-svg"
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wpAuroraSky" x1="720" y1="0" x2="720" y2="810" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#071226" />
            <stop offset="52%" stopColor="#0d2642" />
            <stop offset="100%" stopColor="#0a1929" />
          </linearGradient>
          <radialGradient id="wpAuroraBand1" cx="480" cy="240" r="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#0284c7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#071226" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="wpAuroraBand2" cx="980" cy="290" r="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.42" />
            <stop offset="48%" stopColor="#14b8a6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#071226" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="810" fill="url(#wpAuroraSky)" />
        <ellipse cx="480" cy="240" rx="640" ry="260" fill="url(#wpAuroraBand1)" />
        <ellipse cx="980" cy="290" rx="560" ry="240" fill="url(#wpAuroraBand2)" />
        <path
          d="M-40,360 C240,180 510,320 790,190 C1040,80 1240,260 1480,150 L1480,310 C1230,380 1000,240 760,340 C500,450 240,300 -40,460 Z"
          fill="rgba(52,211,153,0.16)"
        />
        <path
          d="M0,590 Q240,510 520,570 T1040,520 Q1260,480 1440,560 L1440,810 L0,810 Z"
          fill="#071525"
        />
        <path
          d="M0,655 Q340,590 720,645 T1440,605 L1440,810 L0,810 Z"
          fill="#040d18"
        />
      </svg>
    );
  }

  return (
    <svg
      className="macos-wallpaper-svg"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wpLightBg" x1="0" y1="0" x2="1440" y2="810" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5f8fd" />
          <stop offset="48%" stopColor="#e5eef9" />
          <stop offset="100%" stopColor="#cce0f6" />
        </linearGradient>
        <linearGradient id="wpLightWave1" x1="0" y1="220" x2="1440" y2="680" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#bfdbfe" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id="wpLightWave2" x1="1440" y1="360" x2="0" y2="810" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.52" />
        </linearGradient>
      </defs>
      <rect width="1440" height="810" fill="url(#wpLightBg)" />
      <path
        d="M-60,340 C260,180 560,460 880,310 C1140,185 1300,260 1500,190 L1500,820 L-60,820 Z"
        fill="url(#wpLightWave1)"
      />
      <path
        d="M-60,540 C300,380 620,630 980,460 C1220,350 1350,430 1500,390 L1500,820 L-60,820 Z"
        fill="url(#wpLightWave2)"
      />
    </svg>
  );
});

function AppleLogoIcon() {
  return (
    <svg width="13" height="15" viewBox="0 0 14 17" fill="currentColor" aria-hidden="true">
      <path d="M11.6 8.95c-.02-1.92 1.57-2.85 1.64-2.89-.9-1.31-2.29-1.49-2.78-1.51-1.18-.12-2.31.7-2.91.7-.6 0-1.52-.68-2.5-.66-1.28.02-2.46.75-3.12 1.89-1.34 2.32-.34 5.75.96 7.63.64.92 1.4 1.96 2.39 1.92.96-.04 1.32-.62 2.48-.62 1.15 0 1.48.62 2.49.6 1.03-.02 1.68-.94 2.31-1.86.73-1.06 1.03-2.1 1.05-2.15-.02-.01-2-.77-2.01-3.05zM9.7 3.24c.53-.64.89-1.53.79-2.42-.76.03-1.69.51-2.24 1.15-.49.56-.92 1.47-.8 2.34.85.07 1.72-.43 2.25-1.07z" />
    </svg>
  );
}

/* ─── 120fps Liquid Glass Parabolic Dock Item (Zero React Re-renders) ─── */
const DockIconItem = memo(function DockIconItem({
  id,
  label,
  mouseX,
  magnify,
  running,
  bouncing,
  externalUrl,
  onClick,
  onExternalClick,
}: {
  id: MacAppId;
  label: string;
  mouseX: MotionValue<number>;
  magnify: boolean;
  running: boolean;
  bouncing: boolean;
  externalUrl?: string;
  onClick: (id: MacAppId) => void;
  onExternalClick?: (label: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);

  const distance = useTransform(mouseX, (val) => {
    if (!magnify || val === Infinity) return 220;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 220;
    return val - bounds.x - bounds.width / 2;
  });

  const scaleRaw = useTransform(distance, [-125, -60, 0, 60, 125], [1, 1.18, 1.42, 1.18, 1]);
  const liftRaw = useTransform(distance, [-125, -60, 0, 60, 125], [0, -5, -14, -5, 0]);
  const widthRaw = useTransform(distance, [-125, 0, 125], [44, 58, 44]);

  const scale = useSpring(scaleRaw, { mass: 0.12, stiffness: 320, damping: 22 });
  const y = useSpring(liftRaw, { mass: 0.12, stiffness: 320, damping: 22 });
  const width = useSpring(widthRaw, { mass: 0.12, stiffness: 320, damping: 22 });

  if (externalUrl) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`macos-dock-item ${bouncing ? "is-bouncing" : ""}`}
        style={{ width }}
        onClick={() => onExternalClick?.(label)}
        aria-label={`Open ${label} in new tab`}
      >
        <span className="macos-dock-tooltip">{label}</span>
        <motion.span className="macos-dock-icon-box" style={{ scale, y }}>
          {renderMacIcon(id, 42)}
        </motion.span>
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={`macos-dock-item ${bouncing ? "is-bouncing" : ""}`}
      style={{ width }}
      onClick={() => onClick(id)}
      aria-label={`Open ${label}`}
    >
      <span className="macos-dock-tooltip">{label}</span>
      <motion.span className="macos-dock-icon-box" style={{ scale, y }}>
        {renderMacIcon(id, 42)}
      </motion.span>
      {running && <span className="macos-dock-dot" aria-hidden="true" />}
    </motion.button>
  );
});

const MacosDock = memo(function MacosDock({
  magnify,
  bouncingId,
  openIds,
  onOpenApp,
  onNotify,
}: {
  magnify: boolean;
  bouncingId: MacAppId | null;
  openIds: Set<MacAppId>;
  onOpenApp: (id: MacAppId) => void;
  onNotify: (msg: string) => void;
}) {
  const dockRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(Infinity);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: 50, y: 20, tilt: 0, active: 0 });
  const currentRef = useRef({ x: 50, y: 20, tilt: 0, active: 0 });

  const scheduleOpticalLoop = useCallback(() => {
    if (rafRef.current) return;
    const step = () => {
      const el = dockRef.current;
      if (!el) {
        rafRef.current = 0;
        return;
      }
      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.16;

      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;
      c.tilt += (t.tilt - c.tilt) * ease;
      c.active += (t.active - c.active) * 0.14;

      el.style.setProperty("--dock-mx", `${c.x.toFixed(2)}%`);
      el.style.setProperty("--dock-my", `${c.y.toFixed(2)}%`);
      el.style.setProperty("--dock-inv-x", `${(100 - c.x).toFixed(2)}%`);
      el.style.setProperty("--dock-tilt", c.tilt.toFixed(3));
      el.style.setProperty("--dock-active", c.active.toFixed(3));

      const settled =
        Math.abs(t.x - c.x) < 0.08 &&
        Math.abs(t.y - c.y) < 0.08 &&
        Math.abs(t.tilt - c.tilt) < 0.004 &&
        Math.abs(t.active - c.active) < 0.008;

      if (settled) {
        rafRef.current = 0;
      } else {
        rafRef.current = window.requestAnimationFrame(step);
      }
    };
    rafRef.current = window.requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      const rect = dockRef.current?.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        targetRef.current.x = rx * 100;
        targetRef.current.y = ry * 100;
        targetRef.current.tilt = (rx - 0.5) * 2;
        targetRef.current.active = 1;
        scheduleOpticalLoop();
      }
    },
    [mouseX, scheduleOpticalLoop],
  );

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse") return;
      targetRef.current.active = 1;
      scheduleOpticalLoop();
    },
    [scheduleOpticalLoop],
  );

  const handlePointerLeave = useCallback(() => {
    mouseX.set(Infinity);
    targetRef.current.active = 0;
    targetRef.current.tilt = 0;
    targetRef.current.y = 18;
    scheduleOpticalLoop();
  }, [mouseX, scheduleOpticalLoop]);

  return (
    <div className="macos-dock-wrap" onClick={(e) => e.stopPropagation()}>
      <div
        ref={dockRef}
        className="macos-dock"
        role="toolbar"
        aria-label="macOS Dock"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="macos-dock-glass-layers" aria-hidden="true">
          <div className="macos-dock-sheen" />
          <div className="macos-dock-prism" />
          <div className="macos-dock-caustic" />
        </div>
        <div className="macos-dock-rim" aria-hidden="true" />
        {DOCK_MAIN_ITEMS.map((item) => (
          <DockIconItem
            key={item.id}
            id={item.id}
            label={item.label}
            mouseX={mouseX}
            magnify={magnify}
            running={openIds.has(item.id)}
            bouncing={bouncingId === item.id}
            onClick={onOpenApp}
          />
        ))}
        <span className="macos-dock-divider" aria-hidden="true" />
        {DOCK_LINK_ITEMS.map((item) => (
          <DockIconItem
            key={item.id}
            id={item.id}
            label={item.label}
            mouseX={mouseX}
            magnify={magnify}
            running={false}
            bouncing={bouncingId === item.id}
            externalUrl={EXTERNAL_APP_LINKS[item.id]?.url}
            onClick={onOpenApp}
            onExternalClick={(label) => {
              playTapSfx();
              onNotify(`Opening ${label}…`);
            }}
          />
        ))}
      </div>
    </div>
  );
});

/* ─── 120fps Draggable & Resizable macOS Window (Zero Parent Re-renders) ─── */
const MacosWindow = memo(function MacosWindow({
  win,
  isFocused,
  stageSize,
  disableMotion,
  darkMode,
  exitKind,
  wallpaper,
  dockMagnify,
  reduceFx,
  clock24h,
  trashEmpty,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onCommitRect,
  onSnapPreview,
  onSnapCommit,
  onOpenApp,
  onChangeWallpaper,
  onToggleDarkMode,
  onToggleDockMagnify,
  onToggleReduceFx,
  onToggleClock24h,
  onEmptyTrash,
  onRestoreTrash,
  onNotify,
}: {
  win: WinState;
  isFocused: boolean;
  stageSize: { w: number; h: number };
  disableMotion: boolean;
  darkMode: boolean;
  exitKind: "minimize" | "close";
  wallpaper: MacWallpaperId;
  dockMagnify: boolean;
  reduceFx: boolean;
  clock24h: boolean;
  trashEmpty: boolean;
  onFocus: (id: MacAppId) => void;
  onClose: (id: MacAppId) => void;
  onMinimize: (id: MacAppId) => void;
  onToggleMaximize: (id: MacAppId) => void;
  onCommitRect: (id: MacAppId, rect: Partial<Pick<WinState, "x" | "y" | "w" | "h">>) => void;
  onSnapPreview: (zone: SnapZone) => void;
  onSnapCommit: (id: MacAppId, zone: SnapZone) => void;
  onOpenApp: (id: MacAppId) => void;
  onChangeWallpaper: (wp: MacWallpaperId) => void;
  onToggleDarkMode: () => void;
  onToggleDockMagnify: () => void;
  onToggleReduceFx: () => void;
  onToggleClock24h: () => void;
  onEmptyTrash: () => void;
  onRestoreTrash: () => void;
  onNotify: (msg: string) => void;
}) {
  const meta = APP_META[win.id];
  const mx = useMotionValue(win.x);
  const my = useMotionValue(win.y);
  const mw = useMotionValue(win.w);
  const mh = useMotionValue(win.h);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mx.set(win.maximized ? 0 : win.x);
    my.set(win.maximized ? 0 : win.y);
    mw.set(win.w);
    mh.set(win.h);
  }, [mh, mw, mx, my, win.h, win.maximized, win.w, win.x, win.y]);

  const handleDragStart = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    if (win.maximized) return;

    onFocus(win.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = mx.get();
    const originY = my.get();
    const curW = mw.get();

    const target = e.currentTarget;
    const stageEl = target.closest(".macos-stage");
    target.setPointerCapture(e.pointerId);
    sectionRef.current?.classList.add("is-interacting");
    let activeSnap: SnapZone = null;

    const onMove = (ev: PointerEvent) => {
      const nx = Math.max(-curW + 140, Math.min(stageSize.w - 140, originX + (ev.clientX - startX)));
      const ny = Math.max(0, Math.min(stageSize.h - 110, originY + (ev.clientY - startY)));
      mx.set(nx);
      my.set(ny);

      let nextSnap: SnapZone = null;
      if (stageEl) {
        const sRect = stageEl.getBoundingClientRect();
        if (ev.clientY - sRect.top <= 16) {
          nextSnap = "top";
        } else if (ev.clientX - sRect.left <= 24) {
          nextSnap = "left";
        } else if (sRect.right - ev.clientX <= 24) {
          nextSnap = "right";
        }
      }
      if (nextSnap !== activeSnap) {
        activeSnap = nextSnap;
        onSnapPreview(nextSnap);
      }
    };

    const onUp = () => {
      target.releasePointerCapture(e.pointerId);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onUp);
      target.removeEventListener("pointercancel", onUp);
      sectionRef.current?.classList.remove("is-interacting");
      onSnapPreview(null);
      if (activeSnap) {
        onSnapCommit(win.id, activeSnap);
      } else {
        onCommitRect(win.id, { x: Math.round(mx.get()), y: Math.round(my.get()) });
      }
    };

    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onUp);
    target.addEventListener("pointercancel", onUp);
  };

  const handleResizeStart = (edge: ResizeEdge) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.maximized) return;
    e.stopPropagation();
    onFocus(win.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = mx.get();
    const originY = my.get();
    const originW = mw.get();
    const originH = mh.get();

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    sectionRef.current?.classList.add("is-interacting");

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      let nextX = originX;
      let nextW = originW;
      let nextH = originH;

      if (edge === "e" || edge === "se") {
        nextW = Math.max(meta.minW, Math.min(stageSize.w - originX - 8, originW + dx));
      }
      if (edge === "w" || edge === "sw") {
        const clampedW = Math.max(meta.minW, Math.min(originX + originW - 8, originW - dx));
        nextX = originX + (originW - clampedW);
        nextW = clampedW;
      }
      if (edge === "s" || edge === "se" || edge === "sw") {
        nextH = Math.max(meta.minH, Math.min(stageSize.h - originY - 82, originH + dy));
      }

      mx.set(nextX);
      mw.set(nextW);
      mh.set(nextH);
    };

    const onUp = () => {
      target.releasePointerCapture(e.pointerId);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onUp);
      target.removeEventListener("pointercancel", onUp);
      sectionRef.current?.classList.remove("is-interacting");
      onCommitRect(win.id, {
        x: Math.round(mx.get()),
        y: Math.round(originY),
        w: Math.round(mw.get()),
        h: Math.round(mh.get()),
      });
    };

    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onUp);
    target.addEventListener("pointercancel", onUp);
  };

  const dockTargetY = Math.max(220, stageSize.h - win.y - win.h * 0.38);
  const dockTargetX = Math.round(stageSize.w / 2 - (win.x + win.w / 2)) * 0.45;
  const useDarkWindow = Boolean(meta.darkChrome || darkMode);

  return (
    <motion.section
      ref={sectionRef}
      className={`macos-window-frame macos-window ${isFocused ? "is-focused" : ""} ${win.maximized ? "is-maximized" : ""} ${useDarkWindow ? "is-dark" : ""} ${meta.seamlessChrome ? "is-seamless" : ""}`}
      style={{
        x: mx,
        y: my,
        width: win.maximized ? undefined : mw,
        height: win.maximized ? undefined : mh,
        zIndex: win.z,
        transformOrigin: exitKind === "minimize" ? "50% 100%" : "50% 50%",
      }}
      initial={
        disableMotion
          ? false
          : win.fromDock
            ? { opacity: 0, scale: 0.36, y: win.y + 180 }
            : { opacity: 0, scale: 0.92 }
      }
      animate={{ opacity: 1, scale: 1 }}
      exit={
        disableMotion
          ? undefined
          : exitKind === "minimize"
            ? {
                opacity: 0,
                scale: 0.24,
                x: win.x + dockTargetX,
                y: win.y + dockTargetY,
                transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
              }
            : {
                opacity: 0,
                scale: 0.88,
                transition: { duration: 0.16, ease: "easeOut" },
              }
      }
      transition={{
        opacity: { duration: 0.18, ease: "easeOut" },
        scale: { type: "spring", stiffness: 390, damping: 31, mass: 0.68 },
      }}
      onPointerDown={() => onFocus(win.id)}
      onClick={(e) => e.stopPropagation()}
      aria-label={`${meta.title} window`}
    >
      <header
        className="macos-window-titlebar"
        onPointerDown={handleDragStart}
        onDoubleClick={() => onToggleMaximize(win.id)}
      >
        <div className="macos-titlebar-side is-left">
          <TrafficLights
            title={meta.title}
            maximized={win.maximized}
            onClose={() => onClose(win.id)}
            onMinimize={() => onMinimize(win.id)}
            onZoom={() => onToggleMaximize(win.id)}
          />
        </div>
        <span className="macos-window-title">{meta.seamlessChrome ? "" : meta.title}</span>
        <span className="macos-titlebar-side is-right" aria-hidden="true" />
      </header>

      <div className="macos-window-content">
        <MacWindowContent
          appId={win.id}
          onOpenApp={onOpenApp}
          wallpaper={wallpaper}
          onChangeWallpaper={onChangeWallpaper}
          darkMode={darkMode}
          onToggleDarkMode={onToggleDarkMode}
          dockMagnify={dockMagnify}
          onToggleDockMagnify={onToggleDockMagnify}
          reduceFx={reduceFx}
          onToggleReduceFx={onToggleReduceFx}
          clock24h={clock24h}
          onToggleClock24h={onToggleClock24h}
          trashEmpty={trashEmpty}
          onEmptyTrash={onEmptyTrash}
          onRestoreTrash={onRestoreTrash}
          onNotify={onNotify}
        />
      </div>

      {!win.maximized && (
        <>
          <div
            className="macos-resize-edge is-e"
            onPointerDown={handleResizeStart("e")}
            aria-hidden="true"
          />
          <div
            className="macos-resize-edge is-s"
            onPointerDown={handleResizeStart("s")}
            aria-hidden="true"
          />
          <div
            className="macos-resize-edge is-w"
            onPointerDown={handleResizeStart("w")}
            aria-hidden="true"
          />
          <div
            className="macos-resize-edge is-sw"
            onPointerDown={handleResizeStart("sw")}
            aria-hidden="true"
          />
          <div
            className="macos-resize-handle"
            onPointerDown={handleResizeStart("se")}
            aria-hidden="true"
          />
        </>
      )}
    </motion.section>
  );
});

const darkModeListeners = new Set<() => void>();

function subscribeDarkMode(cb: () => void) {
  darkModeListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "macos-dark-mode") cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    darkModeListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getDarkModeSnapshot() {
  try {
    return window.localStorage.getItem("macos-dark-mode") === "true";
  } catch {
    return false;
  }
}

function getDarkModeServerSnapshot() {
  return false;
}

export function MacosDesktop({
  onOpenContact,
  launchRequest,
}: {
  onOpenContact: () => void;
  launchRequest?: { id: MacAppId; nonce: number } | null;
}) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [windows, setWindows] = useState<WinState[]>([]);
  const [focusedId, setFocusedId] = useState<MacAppId | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<MacAppId | null>(null);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [controlOpen, setControlOpen] = useState(false);
  const [batteryOpen, setBatteryOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [launchpadQuery, setLaunchpadQuery] = useState("");
  const [aboutMacOpen, setAboutMacOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const [wallpaper, setWallpaper] = useState<MacWallpaperId>("dusk");
  const darkMode = useSyncExternalStore(
    subscribeDarkMode,
    getDarkModeSnapshot,
    getDarkModeServerSnapshot,
  );
  const [exitKinds, setExitKinds] = useState<Partial<Record<MacAppId, "minimize" | "close">>>({});
  const [brightness, setBrightness] = useState(100);
  const [dockMagnify, setDockMagnify] = useState(true);
  const [reduceFx, setReduceFx] = useState(false);
  const [clock24h, setClock24h] = useState(false);
  const [trashEmpty, setTrashEmpty] = useState(false);
  const [bouncingId, setBouncingId] = useState<MacAppId | null>(null);
  const [toast, setToast] = useState("");
  const [clockText, setClockText] = useState("Sat 19 Dec  10:04 PM");
  const [shortTime, setShortTime] = useState("10:04");
  const [stageSize, setStageSize] = useState({ w: 1080, h: 600 });
  const [snapPreview, setSnapPreview] = useState<SnapZone>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileAppId, setMobileAppId] = useState<MacAppId | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [isMobile]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const day = now.toLocaleDateString("en-GB", { weekday: "short" });
      const date = now.getDate();
      const month = now.toLocaleDateString("en-GB", { month: "short" });
      const time = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: !clock24h,
      });
      const compact = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !clock24h,
      }).replace(/\s?(AM|PM)$/i, "");
      setClockText(`${day} ${date} ${month}  ${time}`);
      setShortTime(compact);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, [clock24h]);

  const closeTransient = useCallback(() => {
    setActiveMenu(null);
    setControlOpen(false);
    setBatteryOpen(false);
    setContextMenu(null);
  }, []);

  const openApp = useCallback(
    (id: MacAppId) => {
      closeTransient();
      setSpotlightOpen(false);
      setSpotlightQuery("");
      setSpotlightIdx(0);

      if (id === "launchpad") {
        playTapSfx();
        setLaunchpadOpen((v) => !v);
        return;
      }

      const ext = EXTERNAL_APP_LINKS[id];
      if (ext) {
        playTapSfx();
        setLaunchpadOpen(false);
        notify(`Opening ${ext.label}…`);
        openExternalLink(ext.url);
        return;
      }

      setLaunchpadOpen(false);
      setBouncingId(id);
      window.setTimeout(() => setBouncingId((curr) => (curr === id ? null : curr)), 480);
      playTapSfx();

      const stageW = stageSize.w;
      const stageH = stageSize.h;

      setWindows((prev) => {
        const nextZ = prev.reduce((max, win) => Math.max(max, win.z), 20) + 1;
        const existing = prev.find((w) => w.id === id);
        if (existing) {
          return prev.map((w) =>
            w.id === id
              ? { ...w, minimized: false, fromDock: w.minimized, z: nextZ }
              : w,
          );
        }

        const meta = APP_META[id];
        const w = Math.min(meta.defaultW, Math.max(300, stageW - 56));
        const h = Math.min(meta.defaultH, Math.max(260, stageH - 110));
        const offset = (prev.length % 5) * 26;
        const x = Math.max(18, Math.round((stageW - w) / 2 - 42 + offset));
        const y = Math.max(16, Math.round((stageH - h - 78) / 2 + offset * 0.7));

        return [
          ...prev,
          { id, x, y, w, h, z: nextZ, minimized: false, maximized: false, fromDock: false },
        ];
      });
      setFocusedId(id);
    },
    [closeTransient, notify, stageSize.h, stageSize.w],
  );

  const minimizeWindow = useCallback((id: MacAppId) => {
    setExitKinds((prev) => ({ ...prev, [id]: "minimize" }));
    setWindows((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, minimized: true } : w));
      const top = next.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
      setFocusedId(top ? top.id : null);
      return next;
    });
  }, []);

  const handleDockClick = useCallback(
    (id: MacAppId) => {
      if (id === "launchpad") {
        openApp(id);
        return;
      }
      const existing = windows.find((w) => w.id === id);
      if (existing && !existing.minimized && focusedId === id) {
        minimizeWindow(id);
        playTapSfx();
        return;
      }
      openApp(id);
    },
    [focusedId, minimizeWindow, openApp, windows],
  );

  const focusWindow = useCallback((id: MacAppId) => {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      const topZ = prev.reduce((max, win) => Math.max(max, win.z), 20);
      if (target && target.z === topZ) return prev;
      return prev.map((w) => (w.id === id ? { ...w, z: topZ + 1 } : w));
    });
    setFocusedId(id);
  }, []);

  const closeWindow = useCallback((id: MacAppId) => {
    setExitKinds((prev) => ({ ...prev, [id]: "close" }));
    setWindows((prev) => {
      const next = prev.filter((w) => w.id !== id);
      const top = next.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
      setFocusedId(top ? top.id : null);
      return next;
    });
  }, []);

  const toggleMaximize = useCallback((id: MacAppId) => {
    setWindows((prev) => {
      const nextZ = prev.reduce((max, win) => Math.max(max, win.z), 20) + 1;
      return prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized, z: nextZ } : w,
      );
    });
    setFocusedId(id);
  }, []);

  const commitRect = useCallback(
    (id: MacAppId, rect: Partial<Pick<WinState, "x" | "y" | "w" | "h">>) => {
      setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...rect } : w)));
    },
    [],
  );

  const handleSnapCommit = useCallback(
    (id: MacAppId, zone: SnapZone) => {
      if (!zone) return;
      const gap = 8;
      const usableH = Math.max(260, stageSize.h - 90);
      setWindows((prev) => {
        const nextZ = prev.reduce((max, win) => Math.max(max, win.z), 20) + 1;
        return prev.map((w) => {
          if (w.id !== id) return w;
          if (zone === "top") {
            return { ...w, maximized: true, z: nextZ };
          }
          const halfW = Math.max(320, Math.round((stageSize.w - gap * 3) / 2));
          return {
            ...w,
            maximized: false,
            x: zone === "left" ? gap : gap * 2 + halfW,
            y: gap,
            w: halfW,
            h: usableH,
            z: nextZ,
          };
        });
      });
      setFocusedId(id);
    },
    [stageSize.h, stageSize.w],
  );

  const centerWindow = useCallback(
    (id: MacAppId) => {
      const meta = APP_META[id];
      const w = Math.min(meta.defaultW, Math.max(300, stageSize.w - 56));
      const h = Math.min(meta.defaultH, Math.max(260, stageSize.h - 110));
      const x = Math.max(12, Math.round((stageSize.w - w) / 2));
      const y = Math.max(12, Math.round((stageSize.h - h - 78) / 2));
      setWindows((prev) =>
        prev.map((win) => (win.id === id ? { ...win, maximized: false, x, y, w, h } : win)),
      );
      closeTransient();
    },
    [closeTransient, stageSize.h, stageSize.w],
  );

  const closeAllWindows = useCallback(() => {
    setWindows([]);
    setFocusedId(null);
    closeTransient();
  }, [closeTransient]);

  const cascadeWindows = useCallback(() => {
    setWindows((prev) =>
      prev.map((w, idx) => ({
        ...w,
        minimized: false,
        maximized: false,
        x: 30 + idx * 28,
        y: 22 + idx * 26,
        z: 20 + idx,
      })),
    );
    closeTransient();
  }, [closeTransient]);

  const handleEmptyTrash = useCallback(() => {
    setTrashEmpty(true);
    notify("Trash emptied");
  }, [notify]);

  const handleRestoreTrash = useCallback(() => {
    setTrashEmpty(false);
    notify("Archived drafts restored");
  }, [notify]);

  const handleToggleDarkMode = useCallback(() => {
    const next = !getDarkModeSnapshot();
    try {
      window.localStorage.setItem("macos-dark-mode", String(next));
    } catch {
      // ignore storage errors
    }
    darkModeListeners.forEach((cb) => cb());
  }, []);
  const handleToggleDockMagnify = useCallback(() => setDockMagnify((v) => !v), []);
  const handleToggleReduceFx = useCallback(() => setReduceFx((v) => !v), []);
  const handleToggleClock24h = useCallback(() => setClock24h((v) => !v), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setControlOpen(false);
        setBatteryOpen(false);
        setContextMenu(null);
        setSpotlightOpen(false);
        setLaunchpadOpen(false);
        setAboutMacOpen(false);
        if (fullscreen) setFullscreen(false);
      }
      if (
        e.altKey &&
        e.code === "Space" &&
        document.activeElement?.closest(".macos-desktop-shell")
      ) {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
        setSpotlightIdx(0);
      }
      if (
        e.key === "Enter" &&
        selectedIcon &&
        !spotlightOpen &&
        !launchpadOpen &&
        document.activeElement?.closest(".macos-desktop-shell") &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        openApp(selectedIcon);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen, launchpadOpen, openApp, selectedIcon, spotlightOpen]);

  const lastLaunchNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!launchRequest || launchRequest.nonce === lastLaunchNonceRef.current) return;
    lastLaunchNonceRef.current = launchRequest.nonce;
    const raf = window.requestAnimationFrame(() => {
      if (isMobile) {
        playTapSfx();
        setMobileAppId(launchRequest.id === "launchpad" ? null : launchRequest.id);
      } else {
        openApp(launchRequest.id);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isMobile, launchRequest, openApp]);

  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".macos-window")) return;
    e.preventDefault();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(e.clientX - rect.left, Math.max(12, rect.width - 216));
    const y = Math.min(e.clientY - rect.top, Math.max(12, rect.height - 220));
    setActiveMenu(null);
    setControlOpen(false);
    setBatteryOpen(false);
    setContextMenu({ x, y });
  };

  const activeAppTitle = focusedId ? APP_META[focusedId].title.split(" — ")[0] : "Finder";

  const spotlightResults = useMemo(() => {
    const q = spotlightQuery.trim().toLowerCase();
    const items: { key: string; title: string; subtitle: string; appId: MacAppId }[] = [
      ...LAUNCHPAD_APPS.map((a) => ({
        key: `app-${a.id}`,
        title: a.label,
        subtitle: EXTERNAL_APP_LINKS[a.id]
          ? `External Link · ${EXTERNAL_APP_LINKS[a.id]!.url.replace(/^https?:\/\//, "")}`
          : "Application / Folder",
        appId: a.id,
      })),
      ...PROJECTS.map((p) => ({
        key: `proj-${p.key}`,
        title: p.title,
        subtitle: `${p.category} · ${p.year}`,
        appId: "projects" as MacAppId,
      })),
      ...WORK_EXPERIENCE.map((w) => ({
        key: `work-${w.id}`,
        title: `${w.role} — ${w.organization}`,
        subtitle: `Experience · ${w.period}`,
        appId: "experience" as MacAppId,
      })),
      ...EDUCATION_ITEMS.map((ed) => ({
        key: `edu-${ed.id}`,
        title: ed.organization,
        subtitle: `Education · ${ed.role}`,
        appId: "education" as MacAppId,
      })),
      ...SKILL_GROUPS.flatMap((g) =>
        g.items.map((skill) => ({
          key: `sk-${g.id}-${skill}`,
          title: skill,
          subtitle: `Skill · ${g.title}`,
          appId: "skills" as MacAppId,
        })),
      ),
      ...CERTIFICATIONS.map((c) => ({
        key: `cert-${c.title}`,
        title: c.title,
        subtitle: `Certificate · ${c.issuer}`,
        appId: "certificates" as MacAppId,
      })),
    ];

    if (!q) return items.slice(0, 8);
    return items
      .filter((i) => i.title.toLowerCase().includes(q) || i.subtitle.toLowerCase().includes(q))
      .slice(0, 9);
  }, [spotlightQuery]);

  const filteredLaunchpad = useMemo(() => {
    const q = launchpadQuery.trim().toLowerCase();
    if (!q) return LAUNCHPAD_APPS;
    return LAUNCHPAD_APPS.filter((a) => a.label.toLowerCase().includes(q));
  }, [launchpadQuery]);

  const openIds = useMemo(() => new Set(windows.map((w) => w.id)), [windows]);
  const disableMotion = Boolean(prefersReduced || reduceFx);

  const toggleMenu = (key: MenuKey) => {
    setControlOpen(false);
    setBatteryOpen(false);
    setActiveMenu((curr) => (curr === key ? null : key));
  };

  const hoverSwitchMenu = (key: MenuKey) => {
    if (activeMenu && activeMenu !== key) {
      setActiveMenu(key);
    }
  };

  return (
    <section
      id="desktop"
      className="macos-section"
      aria-label="Interactive macOS desktop portfolio"
    >
      <div className="macos-section-intro">
        <p className="section-kicker">Interactive Desktop</p>
        <h2>{isMobile ? "Explore my portfolio like iOS" : "Explore my portfolio like macOS"}</h2>
        <p>
          {isMobile
            ? "Tap any app icon to open my education, experience, skills, projects, and real CV in full screen."
            : "Double-click any folder to inspect my education, experience, skills, and projects — or launch apps from the dock below."}
        </p>
      </div>

      {isMobile ? (
        <div
          className={`macos-desktop-shell is-ios-mode is-wp-${wallpaper} ${darkMode ? "is-dark-mode" : ""}`}
          aria-label="iOS-style mobile portfolio launcher"
        >
          <MacWallpaper id={wallpaper} />

          {/* ─── iOS Status Bar with Dynamic Island ─── */}
          <div className="ios-statusbar">
            <span className="ios-status-time tabular">{shortTime}</span>
            <span className="ios-dynamic-island" aria-hidden="true" />
            <span className="ios-status-icons" aria-hidden="true">
              <svg width="15" height="10" viewBox="0 0 16 11" fill="currentColor">
                <rect x="0" y="7" width="3" height="4" rx="1" />
                <rect x="4.3" y="5" width="3" height="6" rx="1" />
                <rect x="8.6" y="2.5" width="3" height="8.5" rx="1" />
                <rect x="12.9" y="0" width="3" height="11" rx="1" opacity="0.5" />
              </svg>
              <svg width="20" height="10" viewBox="0 0 22 11" fill="none">
                <rect x="0.7" y="1" width="18" height="9" rx="2.3" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
                <rect x="2.5" y="2.8" width="14.4" height="5.4" rx="1.2" fill="currentColor" />
                <path d="M20.2 3.8v3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
              </svg>
            </span>
          </div>

          <p className="ios-home-hint">Tap any app or folder to explore</p>

          {/* ─── iOS 4-Column App Grid ─── */}
          <div className="ios-app-grid">
            {LAUNCHPAD_APPS.map((app) => {
              const ext = EXTERNAL_APP_LINKS[app.id];
              if (ext) {
                return (
                  <a
                    key={app.id}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ios-app-tile"
                    onClick={() => {
                      playTapSfx();
                      notify(`Opening ${ext.label}…`);
                    }}
                    aria-label={`Open ${app.label} in new tab`}
                  >
                    <span className="ios-app-squircle">
                      {renderMacIcon(app.id, 46)}
                    </span>
                    <span className="ios-app-label">{app.label}</span>
                  </a>
                );
              }
              return (
                <button
                  key={app.id}
                  type="button"
                  className="ios-app-tile"
                  onClick={() => {
                    playTapSfx();
                    setMobileAppId(app.id);
                  }}
                  aria-label={`Open ${app.label}`}
                >
                  <span className="ios-app-squircle">
                    {renderMacIcon(app.id, 46, { emptyTrash: trashEmpty })}
                  </span>
                  <span className="ios-app-label">{app.label}</span>
                </button>
              );
            })}
          </div>

          {/* ─── iOS Liquid Glass Dock ─── */}
          <div className="ios-dock macos-liquid-glass" role="toolbar" aria-label="Pinned apps">
            {IOS_DOCK_APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                className="ios-dock-btn"
                onClick={() => {
                  playTapSfx();
                  setMobileAppId(app.id);
                }}
                aria-label={`Open ${app.label}`}
              >
                {renderMacIcon(app.id, 46)}
              </button>
            ))}
          </div>

          {/* ─── Full-Screen Native iOS Sheet ─── */}
          <AnimatePresence>
            {mobileAppId && (
              <motion.div
                className={`ios-app-sheet ${APP_META[mobileAppId].darkChrome || darkMode ? "is-dark" : ""}`}
                initial={disableMotion ? false : { y: "100%", opacity: 0.92 }}
                animate={{ y: 0, opacity: 1 }}
                exit={disableMotion ? undefined : { y: "100%", opacity: 0.92 }}
                transition={{ type: "spring", stiffness: 360, damping: 34, mass: 0.7 }}
                role="dialog"
                aria-modal="true"
                aria-label={APP_META[mobileAppId].title}
              >
                <header className="ios-sheet-header">
                  <button
                    type="button"
                    className="ios-sheet-back"
                    onClick={() => setMobileAppId(null)}
                  >
                    Home
                  </button>
                  <span className="ios-sheet-title">
                    {APP_META[mobileAppId].title.split(" — ")[0]}
                  </span>
                  <button
                    type="button"
                    className="ios-sheet-close"
                    onClick={() => setMobileAppId(null)}
                    aria-label="Close app"
                  >
                    Done
                  </button>
                </header>
                <div className="ios-sheet-body" data-lenis-prevent>
                  <MacWindowContent
                    appId={mobileAppId}
                    onOpenApp={(nextId) => {
                      if (nextId === "launchpad") {
                        setMobileAppId(null);
                      } else {
                        setMobileAppId(nextId);
                      }
                    }}
                    wallpaper={wallpaper}
                    onChangeWallpaper={setWallpaper}
                    darkMode={darkMode}
                    onToggleDarkMode={handleToggleDarkMode}
                    dockMagnify={dockMagnify}
                    onToggleDockMagnify={handleToggleDockMagnify}
                    reduceFx={reduceFx}
                    onToggleReduceFx={handleToggleReduceFx}
                    clock24h={clock24h}
                    onToggleClock24h={handleToggleClock24h}
                    trashEmpty={trashEmpty}
                    onEmptyTrash={handleEmptyTrash}
                    onRestoreTrash={handleRestoreTrash}
                    onNotify={notify}
                  />
                </div>
                <button
                  type="button"
                  className="ios-home-indicator-btn"
                  onClick={() => setMobileAppId(null)}
                  aria-label="Return to Home Screen"
                >
                  <span className="ios-home-indicator" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.div
                className="macos-toast macos-liquid-glass"
                initial={disableMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={disableMotion ? undefined : { opacity: 0, y: 8 }}
                role="status"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
      <div
        ref={desktopRef}
        className={`macos-desktop-shell is-wp-${wallpaper} ${darkMode ? "is-dark-mode" : ""} ${fullscreen ? "is-fullscreen" : ""}`}
        onClick={() => closeTransient()}
      >
        <MacWallpaper id={wallpaper} />

        {brightness !== 100 && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 88,
              pointerEvents: "none",
              background:
                brightness < 100
                  ? `rgba(0, 0, 0, ${(100 - brightness) * 0.012})`
                  : `rgba(255, 255, 255, ${(brightness - 100) * 0.012})`,
            }}
          />
        )}

        {/* ─── Liquid Glass macOS Menu Bar ─── */}
        <div
          className="macos-menubar macos-liquid-bar"
          role="menubar"
          aria-label="macOS menu bar"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="macos-menubar-left">
            <div className="macos-menu-anchor">
              <button
                type="button"
                className={`macos-menubar-btn macos-apple-btn ${activeMenu === "apple" ? "is-open" : ""}`}
                onClick={() => toggleMenu("apple")}
                onMouseEnter={() => hoverSwitchMenu("apple")}
                aria-label="Apple menu"
              >
                <AppleLogoIcon />
              </button>
              {activeMenu === "apple" && (
                <div className="macos-dropdown macos-liquid-glass">
                  <button
                    type="button"
                    onClick={() => {
                      setAboutMacOpen(true);
                      closeTransient();
                    }}
                  >
                    About This Portfolio
                  </button>
                  <div className="macos-dropdown-sep" />
                  <button type="button" onClick={() => openApp("settings")}>
                    System Settings…
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFullscreen((v) => !v);
                      closeTransient();
                    }}
                  >
                    {fullscreen ? "Exit Full Screen" : "Enter Full Screen"}
                  </button>
                  <div className="macos-dropdown-sep" />
                  <button type="button" onClick={closeAllWindows}>
                    Close All Windows
                  </button>
                </div>
              )}
            </div>

            <span className="macos-active-app">{activeAppTitle}</span>

            {(["file", "edit", "view", "go", "window", "help"] as MenuKey[]).map((key) => {
              const labels: Record<MenuKey, string> = {
                apple: "",
                file: "File",
                edit: "Edit",
                view: "View",
                go: "Go",
                window: "Window",
                help: "Help",
              };
              return (
                <div key={key} className="macos-menu-anchor macos-menubar-desktop-only">
                  <button
                    type="button"
                    className={`macos-menubar-btn ${activeMenu === key ? "is-open" : ""}`}
                    onClick={() => toggleMenu(key)}
                    onMouseEnter={() => hoverSwitchMenu(key)}
                  >
                    {labels[key]}
                  </button>
                  {activeMenu === key && (
                    <div className="macos-dropdown macos-liquid-glass">
                      {key === "file" && (
                        <>
                          <button type="button" onClick={() => openApp("finder")}>
                            New Finder Window
                          </button>
                          <button type="button" onClick={() => openApp("cv")}>
                            Open CV.pdf
                          </button>
                          <button type="button" onClick={() => openApp("about")}>
                            About Me
                          </button>
                          <div className="macos-dropdown-sep" />
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) closeWindow(focusedId);
                              closeTransient();
                            }}
                          >
                            Close Window
                          </button>
                        </>
                      )}
                      {key === "edit" && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
                              notify(`Copied ${PROFILE.email}`);
                              closeTransient();
                            }}
                          >
                            Copy Email Address
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSpotlightOpen(true);
                              closeTransient();
                            }}
                          >
                            Spotlight Search…
                          </button>
                        </>
                      )}
                      {key === "view" && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setWallpaper("bigsur");
                              closeTransient();
                            }}
                          >
                            Big Sur Layers {wallpaper === "bigsur" ? "(Active)" : ""}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWallpaper("dusk");
                              closeTransient();
                            }}
                          >
                            Wireframe Dusk {wallpaper === "dusk" ? "(Active)" : ""}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWallpaper("aurora");
                              closeTransient();
                            }}
                          >
                            Turku Aurora {wallpaper === "aurora" ? "(Active)" : ""}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWallpaper("light");
                              closeTransient();
                            }}
                          >
                            Porcelain Light {wallpaper === "light" ? "(Active)" : ""}
                          </button>
                          <div className="macos-dropdown-sep" />
                          <button
                            type="button"
                            onClick={() => {
                              handleToggleDarkMode();
                              closeTransient();
                            }}
                          >
                            Dark Mode {darkMode ? "(On)" : "(Off)"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setFullscreen((v) => !v);
                              closeTransient();
                            }}
                          >
                            {fullscreen ? "Exit Full Screen" : "Enter Full Screen"}
                          </button>
                        </>
                      )}
                      {key === "go" && (
                        <>
                          <button type="button" onClick={() => openApp("education")}>
                            Education
                          </button>
                          <button type="button" onClick={() => openApp("experience")}>
                            Experience
                          </button>
                          <button type="button" onClick={() => openApp("skills")}>
                            Skills
                          </button>
                          <button type="button" onClick={() => openApp("projects")}>
                            Projects
                          </button>
                          <button type="button" onClick={() => openApp("certificates")}>
                            Certificates
                          </button>
                          <button type="button" onClick={() => openApp("volunteering")}>
                            Volunteering
                          </button>
                          <button type="button" onClick={() => openApp("photos")}>
                            Photos
                          </button>
                          <div className="macos-dropdown-sep" />
                          <button type="button" onClick={() => openApp("terminal")}>
                            Terminal
                          </button>
                          <button type="button" onClick={() => openApp("notes")}>
                            Notes
                          </button>
                        </>
                      )}
                      {key === "window" && (
                        <>
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) minimizeWindow(focusedId);
                              closeTransient();
                            }}
                          >
                            Minimize
                          </button>
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) toggleMaximize(focusedId);
                              closeTransient();
                            }}
                          >
                            Zoom
                          </button>
                          <div className="macos-dropdown-sep" />
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) handleSnapCommit(focusedId, "left");
                              closeTransient();
                            }}
                          >
                            Tile Window to Left
                          </button>
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) handleSnapCommit(focusedId, "right");
                              closeTransient();
                            }}
                          >
                            Tile Window to Right
                          </button>
                          <button
                            type="button"
                            disabled={!focusedId}
                            onClick={() => {
                              if (focusedId) centerWindow(focusedId);
                            }}
                          >
                            Center Window
                          </button>
                          <div className="macos-dropdown-sep" />
                          <button type="button" onClick={cascadeWindows}>
                            Cascade Open Windows
                          </button>
                          <button type="button" onClick={closeAllWindows}>
                            Close All Windows
                          </button>
                        </>
                      )}
                      {key === "help" && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setSpotlightOpen(true);
                              closeTransient();
                            }}
                          >
                            Search Portfolio
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playCoinSfx();
                              onOpenContact();
                              closeTransient();
                            }}
                          >
                            Contact Ritesh Yadav
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="macos-menubar-right">
            <div className="macos-menu-anchor">
              <button
                type="button"
                className="macos-menubar-btn macos-status-icon"
                onClick={() => {
                  setActiveMenu(null);
                  setControlOpen(false);
                  setBatteryOpen((v) => !v);
                }}
                aria-label="Battery status"
                title="Battery 100%"
              >
                <svg width="20" height="10" viewBox="0 0 22 11" fill="none" aria-hidden="true">
                  <rect x="0.7" y="1" width="18.2" height="9" rx="2.4" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
                  <rect x="2.4" y="2.7" width="14.8" height="5.6" rx="1.2" fill="currentColor" />
                  <path d="M20.3 3.7v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
                </svg>
              </button>
              {batteryOpen && (
                <div className="macos-popover macos-liquid-glass macos-battery-popover">
                  <div className="macos-popover-row">
                    <strong>Battery</strong>
                    <span className="tabular">100%</span>
                  </div>
                  <p>Power Source: Studio Display</p>
                </div>
              )}
            </div>

            <button
              type="button"
              className="macos-menubar-btn macos-status-icon"
              onClick={() => {
                closeTransient();
                setSpotlightOpen((v) => !v);
                setSpotlightIdx(0);
              }}
              aria-label="Open Spotlight search"
              title="Spotlight Search"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.8" />
                <line x1="10.7" y1="10.7" x2="14" y2="14" />
              </svg>
            </button>

            <div className="macos-menu-anchor">
              <button
                type="button"
                className="macos-menubar-btn macos-status-icon"
                onClick={() => {
                  setActiveMenu(null);
                  setBatteryOpen(false);
                  setControlOpen((v) => !v);
                }}
                aria-label="Control Center"
                title="Control Center"
              >
                <svg width="14" height="13" viewBox="0 0 16 15" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <rect x="1.2" y="1.5" width="13.6" height="4.8" rx="2.4" />
                  <circle cx="4" cy="3.9" r="1.4" fill="currentColor" stroke="none" />
                  <rect x="1.2" y="8.7" width="13.6" height="4.8" rx="2.4" />
                  <circle cx="12" cy="11.1" r="1.4" fill="currentColor" stroke="none" />
                </svg>
              </button>
              {controlOpen && (
                <div className="macos-popover macos-liquid-glass macos-control-popover">
                  <p className="macos-control-label">Display Brightness</p>
                  <input
                    type="range"
                    min={70}
                    max={115}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    aria-label="Desktop brightness"
                    className="macos-slider"
                  />
                  <p className="macos-control-label">Wallpaper</p>
                  <div className="macos-control-wp-row">
                    {(["bigsur", "dusk", "aurora", "light"] as MacWallpaperId[]).map((wp) => (
                      <button
                        key={wp}
                        type="button"
                        className={wallpaper === wp ? "is-active" : ""}
                        onClick={() => setWallpaper(wp)}
                      >
                        {wp === "bigsur"
                          ? "Big Sur"
                          : wp === "dusk"
                            ? "Dusk"
                            : wp === "aurora"
                              ? "Aurora"
                              : "Light"}
                      </button>
                    ))}
                  </div>
                  <div className="macos-dropdown-sep" />
                  <button
                    type="button"
                    className="macos-control-toggle"
                    onClick={handleToggleDarkMode}
                  >
                    <span>Dark Mode</span>
                    <span>{darkMode ? "On" : "Off"}</span>
                  </button>
                  <button
                    type="button"
                    className="macos-control-toggle"
                    onClick={handleToggleDockMagnify}
                  >
                    <span>Dock Magnification</span>
                    <span>{dockMagnify ? "On" : "Off"}</span>
                  </button>
                  <button
                    type="button"
                    className="macos-control-toggle"
                    onClick={handleToggleClock24h}
                  >
                    <span>24-Hour Clock</span>
                    <span>{clock24h ? "On" : "Off"}</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              className="macos-menubar-btn macos-status-icon"
              onClick={() => setFullscreen((v) => !v)}
              aria-label={fullscreen ? "Exit fullscreen desktop" : "Expand desktop fullscreen"}
              title={fullscreen ? "Exit full screen" : "Full screen"}
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {fullscreen ? (
                  <path d="M5 1.8V5H1.8M9 1.8V5h3.2M5 12.2V9H1.8M9 12.2V9h3.2" />
                ) : (
                  <path d="M1.8 5V1.8H5M12.2 5V1.8H9M1.8 9v3.2H5M12.2 9v3.2H9" />
                )}
              </svg>
            </button>

            <span className="macos-clock tabular">{clockText}</span>
          </div>
        </div>

        {/* ─── Desktop Stage ─── */}
        <div
          ref={stageRef}
          className="macos-stage"
          onClick={() => {
            setSelectedIcon(null);
            closeTransient();
          }}
          onContextMenu={handleDesktopContextMenu}
        >
          <div className="macos-desktop-icons" aria-label="Desktop folders and files">
            {DESKTOP_ICONS.map((icon) => (
              <button
                key={icon.id}
                type="button"
                className={`macos-desktop-icon ${selectedIcon === icon.id ? "is-selected" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeTransient();
                  setSelectedIcon(icon.id);
                  if (window.matchMedia("(max-width: 767px)").matches) {
                    openApp(icon.id);
                  }
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  openApp(icon.id);
                }}
                aria-label={`${icon.label}. Double-click to open.`}
              >
                <span className="macos-desktop-icon-art">
                  {renderMacIcon(icon.id, 52, { emptyTrash: trashEmpty })}
                </span>
                <span className="macos-desktop-icon-label">{icon.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence>
            {selectedIcon && (
              <motion.div
                className="macos-selection-bar macos-liquid-glass"
                initial={disableMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={disableMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <span>{APP_META[selectedIcon].title.split(" — ")[0]} selected</span>
                {EXTERNAL_APP_LINKS[selectedIcon] ? (
                  <a
                    href={EXTERNAL_APP_LINKS[selectedIcon]!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => notify(`Opening ${EXTERNAL_APP_LINKS[selectedIcon]!.label}…`)}
                  >
                    Open
                  </a>
                ) : (
                  <button type="button" onClick={() => openApp(selectedIcon)}>
                    Open
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─── Liquid Glass Window Snap Preview ─── */}
          <AnimatePresence>
            {snapPreview && (
              <motion.div
                className={`macos-snap-preview is-${snapPreview}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>

          {/* ─── Open Floating Windows ─── */}
          <AnimatePresence>
            {windows
              .filter((w) => !w.minimized)
              .map((win) => (
                <MacosWindow
                  key={win.id}
                  win={win}
                  isFocused={focusedId === win.id}
                  stageSize={stageSize}
                  disableMotion={disableMotion}
                  darkMode={darkMode}
                  exitKind={exitKinds[win.id] ?? "close"}
                  wallpaper={wallpaper}
                  dockMagnify={dockMagnify}
                  reduceFx={reduceFx}
                  clock24h={clock24h}
                  trashEmpty={trashEmpty}
                  onFocus={focusWindow}
                  onClose={closeWindow}
                  onMinimize={minimizeWindow}
                  onToggleMaximize={toggleMaximize}
                  onCommitRect={commitRect}
                  onSnapPreview={setSnapPreview}
                  onSnapCommit={handleSnapCommit}
                  onOpenApp={openApp}
                  onChangeWallpaper={setWallpaper}
                  onToggleDarkMode={handleToggleDarkMode}
                  onToggleDockMagnify={handleToggleDockMagnify}
                  onToggleReduceFx={handleToggleReduceFx}
                  onToggleClock24h={handleToggleClock24h}
                  onEmptyTrash={handleEmptyTrash}
                  onRestoreTrash={handleRestoreTrash}
                  onNotify={notify}
                />
              ))}
          </AnimatePresence>

          {/* ─── Right-Click Desktop Context Menu ─── */}
          {contextMenu && (
            <div
              className="macos-dropdown macos-liquid-glass macos-context-menu"
              style={{ left: contextMenu.x, top: contextMenu.y }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => openApp("finder")}>
                New Finder Window
              </button>
              <button type="button" onClick={() => openApp("about")}>
                Get Info (About Me)
              </button>
              <div className="macos-dropdown-sep" />
              <button type="button" onClick={() => openApp("settings")}>
                Change Wallpaper…
              </button>
              <button type="button" onClick={() => openApp("terminal")}>
                Open Terminal
              </button>
              <div className="macos-dropdown-sep" />
              <button type="button" onClick={cascadeWindows}>
                Clean Up Windows
              </button>
            </div>
          )}

          {/* ─── Launchpad Overlay ─── */}
          <AnimatePresence>
            {launchpadOpen && (
              <motion.div
                className="macos-launchpad-overlay"
                initial={disableMotion ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={disableMotion ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLaunchpadOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Launchpad"
              >
                <div className="macos-launchpad-search" onClick={(e) => e.stopPropagation()}>
                  <input
                    autoFocus
                    value={launchpadQuery}
                    onChange={(e) => setLaunchpadQuery(e.target.value)}
                    placeholder="Search apps and folders"
                    aria-label="Search Launchpad"
                  />
                </div>
                <div className="macos-launchpad-grid" onClick={(e) => e.stopPropagation()}>
                  {filteredLaunchpad.map((app) => {
                    const ext = EXTERNAL_APP_LINKS[app.id];
                    if (ext) {
                      return (
                        <a
                          key={app.id}
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="macos-launchpad-item"
                          onClick={() => {
                            playTapSfx();
                            setLaunchpadOpen(false);
                            notify(`Opening ${ext.label}…`);
                          }}
                          aria-label={`Open ${app.label} in new tab`}
                        >
                          <span className="macos-launchpad-icon">
                            {renderMacIcon(app.id, 58)}
                          </span>
                          <span>{app.label}</span>
                        </a>
                      );
                    }
                    return (
                      <button
                        key={app.id}
                        type="button"
                        className="macos-launchpad-item"
                        onClick={() => openApp(app.id)}
                      >
                        <span className="macos-launchpad-icon">
                          {renderMacIcon(app.id, 58, { emptyTrash: trashEmpty })}
                        </span>
                        <span>{app.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─── Spotlight Overlay ─── */}
          <AnimatePresence>
            {spotlightOpen && (
              <motion.div
                className="macos-spotlight-backdrop"
                initial={disableMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={disableMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.14 }}
                onClick={() => setSpotlightOpen(false)}
              >
                <motion.div
                  className="macos-spotlight-bar macos-liquid-glass"
                  initial={disableMotion ? false : { y: -12, scale: 0.97 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={disableMotion ? undefined : { y: -8, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 440, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-label="Spotlight Search"
                >
                  <div className="macos-spotlight-input-row">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                      <circle cx="7" cy="7" r="4.8" />
                      <line x1="10.7" y1="10.7" x2="14" y2="14" />
                    </svg>
                    <input
                      autoFocus
                      value={spotlightQuery}
                      onChange={(e) => {
                        setSpotlightQuery(e.target.value);
                        setSpotlightIdx(0);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setSpotlightIdx((i) =>
                            Math.min(Math.max(0, spotlightResults.length - 1), i + 1),
                          );
                        } else if (e.key === "ArrowUp") {
                          e.preventDefault();
                          setSpotlightIdx((i) => Math.max(0, i - 1));
                        } else if (e.key === "Enter" && spotlightResults[spotlightIdx]) {
                          e.preventDefault();
                          openApp(spotlightResults[spotlightIdx].appId);
                        }
                      }}
                      placeholder="Spotlight Search — try Education, Marisafe, Python…"
                      aria-label="Spotlight Search input"
                    />
                  </div>
                  <div className="macos-spotlight-results" data-lenis-prevent>
                    {spotlightResults.length === 0 ? (
                      <p className="macos-spotlight-empty">No matching items found.</p>
                    ) : (
                      spotlightResults.map((res, idx) => {
                        const ext = EXTERNAL_APP_LINKS[res.appId];
                        if (ext) {
                          return (
                            <a
                              key={res.key}
                              href={ext.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`macos-spotlight-row ${idx === spotlightIdx ? "is-highlighted" : ""}`}
                              onMouseEnter={() => setSpotlightIdx(idx)}
                              onClick={() => {
                                playTapSfx();
                                setSpotlightOpen(false);
                                setSpotlightQuery("");
                                setSpotlightIdx(0);
                                notify(`Opening ${ext.label}…`);
                              }}
                            >
                              <span className="macos-spotlight-icon">
                                {renderMacIcon(res.appId, 24)}
                              </span>
                              <span className="macos-spotlight-text">
                                <strong>{res.title}</strong>
                                <small>{res.subtitle}</small>
                              </span>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={res.key}
                            type="button"
                            className={`macos-spotlight-row ${idx === spotlightIdx ? "is-highlighted" : ""}`}
                            onMouseEnter={() => setSpotlightIdx(idx)}
                            onClick={() => openApp(res.appId)}
                          >
                            <span className="macos-spotlight-icon">
                              {renderMacIcon(res.appId, 24)}
                            </span>
                            <span className="macos-spotlight-text">
                              <strong>{res.title}</strong>
                              <small>{res.subtitle}</small>
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─── About This Portfolio Dialog ─── */}
          <AnimatePresence>
            {aboutMacOpen && (
              <motion.div
                className="macos-aboutmac-backdrop"
                initial={disableMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={disableMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.14 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setAboutMacOpen(false);
                }}
              >
                <motion.div
                  className="macos-aboutmac-overlay macos-liquid-glass"
                  initial={disableMotion ? false : { opacity: 0, scale: 0.92, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={disableMotion ? undefined : { opacity: 0, scale: 0.94, y: 4 }}
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label="About This Portfolio"
                >
                  <div className="macos-aboutmac-close macos-traffic-lights">
                    <button
                      type="button"
                      className="macos-light is-close is-always-active"
                      onClick={() => setAboutMacOpen(false)}
                      aria-label="Close About dialog"
                    >
                      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                        <path
                          d="M3.5 3.5L8.5 8.5M8.5 3.5L3.5 8.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="macos-aboutmac-avatar"
                    referrerPolicy="no-referrer"
                  />
                  <h3>{PROFILE.name}</h3>
                  <p className="macos-meta-line">Portfolio Desktop · Turku, Finland</p>
                  <div className="macos-aboutmac-specs">
                    <div>
                      <span>Education</span>
                      <strong>University of Turku (M.Sc. ICT)</strong>
                    </div>
                    <div>
                      <span>Focus</span>
                      <strong>Data Analytics &amp; Automation</strong>
                    </div>
                    <div>
                      <span>Languages</span>
                      <strong>English (PTE 90/90), Nepali, Hindi</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="macos-btn-blue"
                    onClick={() => {
                      setAboutMacOpen(false);
                      openApp("about");
                    }}
                  >
                    Open Full Profile
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.div
                className="macos-toast macos-liquid-glass"
                initial={disableMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={disableMotion ? undefined : { opacity: 0, y: 8 }}
                role="status"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <MacosDock
          magnify={dockMagnify && !disableMotion}
          bouncingId={bouncingId}
          openIds={openIds}
          onOpenApp={handleDockClick}
          onNotify={notify}
        />
      </div>
      )}
    </section>
  );
}

export default MacosDesktop;
