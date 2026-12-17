"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { playTapSfx } from "./arcade-sound";
import { PROFILE } from "./portfolio-data";
import { ParallaxLayer, ScrollReveal } from "./scroll-parallax";

type HeroIconKind =
  | "code"
  | "layers"
  | "bars"
  | "pulse"
  | "aperture"
  | "nodes"
  | "shield"
  | "compass";

type HeroSkillMode = {
  id: string;
  label: string;
  leftIcon: HeroIconKind;
  rightIcon: HeroIconKind;
  centerBg: string;
  centerText: string;
  leftBg: string;
  rightBg: string;
  accentRgb: [number, number, number];
  secondaryRgb: [number, number, number];
  tagline: string;
};

const HERO_SKILL_MODES: HeroSkillMode[] = [
  {
    id: "fullstack",
    label: "Full-Stack Engineer",
    leftIcon: "code",
    rightIcon: "layers",
    centerBg: "#f2f3f6",
    centerText: "#18181b",
    leftBg: "#edf2fa",
    rightBg: "#f2effa",
    accentRgb: [66, 114, 198],
    secondaryRgb: [122, 108, 188],
    tagline: "Building dependable web platforms, APIs, and production software.",
  },
  {
    id: "data",
    label: "Data & Analytics",
    leftIcon: "bars",
    rightIcon: "pulse",
    centerBg: "#eff4f8",
    centerText: "#18181b",
    leftBg: "#ebf5f0",
    rightBg: "#f5f2eb",
    accentRgb: [52, 132, 168],
    secondaryRgb: [72, 148, 120],
    tagline: "Turning telemetry, signals, and SQL pipelines into clear decisions.",
  },
  {
    id: "ml",
    label: "ML & Computer Vision",
    leftIcon: "aperture",
    rightIcon: "nodes",
    centerBg: "#f2eff7",
    centerText: "#18181b",
    leftBg: "#f7eff4",
    rightBg: "#edf2fa",
    accentRgb: [118, 96, 178],
    secondaryRgb: [164, 104, 142],
    tagline: "Applying TensorFlow, PyTorch, and real-time vision in practice.",
  },
  {
    id: "automation",
    label: "OT & Automation",
    leftIcon: "shield",
    rightIcon: "compass",
    centerBg: "#eff5f2",
    centerText: "#18181b",
    leftBg: "#f7f1ea",
    rightBg: "#edf1f9",
    accentRgb: [58, 134, 108],
    secondaryRgb: [96, 122, 176],
    tagline: "Bridging ICT, industrial safety, and automation engineering at Turku.",
  },
];

function MinimalBlackIcon({ kind }: { kind: HeroIconKind }) {
  const shared = {
    viewBox: "0 0 20 20",
    width: 17,
    height: 17,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "code":
      return (
        <svg {...shared}>
          <path d="M6.8 6.2 3.2 10l3.6 3.8" />
          <path d="m13.2 6.2 3.6 3.8-3.6 3.8" />
          <path d="m11.2 4.8-2.4 10.4" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="M10 3.4 3.5 6.8 10 10.2l6.5-3.4L10 3.4Z" />
          <path d="M3.5 10.2 10 13.6l6.5-3.4" />
          <path d="M3.5 13.6 10 17l6.5-3.4" />
        </svg>
      );
    case "bars":
      return (
        <svg {...shared}>
          <path d="M4.5 15.8V10.5" />
          <path d="M10 15.8V5.2" />
          <path d="M15.5 15.8V8.4" />
        </svg>
      );
    case "pulse":
      return (
        <svg {...shared}>
          <path d="M2.8 10.5h3.1l2.1-4.8 3.3 9 2.3-4.2h3.6" />
        </svg>
      );
    case "aperture":
      return (
        <svg {...shared}>
          <circle cx="10" cy="10" r="6.2" />
          <circle cx="10" cy="10" r="2.2" />
          <path d="M10 2.5v1.6M10 15.9v1.6M2.5 10h1.6M15.9 10h1.6" />
        </svg>
      );
    case "nodes":
      return (
        <svg {...shared}>
          <circle cx="10" cy="4.6" r="1.7" />
          <circle cx="5.2" cy="14.4" r="1.7" />
          <circle cx="14.8" cy="14.4" r="1.7" />
          <path d="m8.9 6.1-2.8 6.8M11.1 6.1l2.8 6.8M6.9 14.4h6.2" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M10 3.2 4.4 5.5v4.3c0 3.7 2.4 6.2 5.6 7.1 3.2-.9 5.6-3.4 5.6-7.1V5.5L10 3.2Z" />
          <path d="m7.7 10.1 1.6 1.6 3.2-3.4" />
        </svg>
      );
    case "compass":
      return (
        <svg {...shared}>
          <circle cx="10" cy="10" r="6.6" />
          <polygon points="12.5,7.5 10.9,11.1 7.5,12.5 9.1,8.9" />
        </svg>
      );
  }
}

function HeroSphericalDotField({
  containerRef,
  accentRgb,
  secondaryRgb,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  accentRgb: [number, number, number];
  secondaryRgb: [number, number, number];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const accentRef = useRef(accentRgb);
  const secondaryRef = useRef(secondaryRgb);

  useEffect(() => {
    accentRef.current = accentRgb;
    secondaryRef.current = secondaryRgb;
  }, [accentRgb, secondaryRgb]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = {
      targetX: 0.5,
      targetY: 0.45,
      x: 0.5,
      y: 0.45,
      active: 0,
      targetActive: 0,
    };

    const currentAccent = [...accentRef.current];
    const currentSecondary = [...secondaryRef.current];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(340, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      pointer.targetX = Math.max(0, Math.min(1, nx));
      pointer.targetY = Math.max(0, Math.min(1, ny));
      pointer.targetActive = 1;
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = (now - startTime) * 0.001;

      for (let i = 0; i < 3; i += 1) {
        currentAccent[i] += (accentRef.current[i] - currentAccent[i]) * 0.06;
        currentSecondary[i] += (secondaryRef.current[i] - currentSecondary[i]) * 0.06;
      }

      if (pointer.targetActive === 0) {
        pointer.targetX = 0.5 + Math.cos(t * 0.42) * 0.14;
        pointer.targetY = 0.44 + Math.sin(t * 0.34) * 0.11;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.085;
      pointer.y += (pointer.targetY - pointer.y) * 0.085;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.44;
      const px = pointer.x * width;
      const py = pointer.y * height;

      const ar = Math.round(currentAccent[0]);
      const ag = Math.round(currentAccent[1]);
      const ab = Math.round(currentAccent[2]);
      const sr = Math.round(currentSecondary[0]);
      const sg = Math.round(currentSecondary[1]);
      const sb = Math.round(currentSecondary[2]);

      const orbRadius = Math.min(width * 0.38, 360);
      const grad1 = ctx.createRadialGradient(px, py, 0, px, py, orbRadius);
      grad1.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${0.11 + pointer.active * 0.06})`);
      grad1.addColorStop(0.5, `rgba(${sr}, ${sg}, ${sb}, 0.045)`);
      grad1.addColorStop(1, "rgba(251, 251, 253, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const oppX = width - px * 0.65 + width * 0.15;
      const oppY = height * 0.5 + (cy - py) * 0.3;
      const grad2 = ctx.createRadialGradient(oppX, oppY, 0, oppX, oppY, orbRadius * 0.8);
      grad2.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, 0.075)`);
      grad2.addColorStop(1, "rgba(251, 251, 253, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const spacing = width < 640 ? 18 : 21;
      const maxRx = Math.min(width * 0.41, 410);
      const maxRy = Math.min(height * 0.39, 196);
      const morphRadius = width < 640 ? 140 : 205;

      const cols = Math.floor((maxRx * 2) / spacing);
      const rows = Math.floor((maxRy * 2) / spacing);
      const startX = cx - (cols * spacing) / 2;
      const startY = cy - (rows * spacing) / 2;

      for (let row = 0; row <= rows; row += 1) {
        const baseY = startY + row * spacing;
        const dyNorm = (baseY - cy) / maxRy;

        for (let col = 0; col <= cols; col += 1) {
          const baseX = startX + col * spacing;
          const dxNorm = (baseX - cx) / maxRx;
          const ellipDist = Math.sqrt(dxNorm * dxNorm + dyNorm * dyNorm);

          if (ellipDist > 1) continue;

          const sphereFalloff = Math.pow(Math.cos(ellipDist * Math.PI * 0.5), 1.25);

          const mdx = baseX - px;
          const mdy = baseY - py;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          let drawX = baseX;
          let drawY = baseY;
          let dotRadius = 0.9 + sphereFalloff * 0.55;
          let colorMix = 0;

          if (!prefersReduced && mDist < morphRadius) {
            const norm = 1 - mDist / morphRadius;
            const wave = Math.sin(norm * Math.PI * 0.85);
            const push = wave * (8.5 + pointer.active * 8.5);
            const inv = mDist > 0.001 ? 1 / mDist : 0;

            drawX += mdx * inv * push;
            drawY += mdy * inv * push;
            dotRadius += norm * norm * (1.05 + pointer.active * 0.45);
            colorMix = norm * norm;
          }

          const r = Math.round(29 + (ar - 29) * colorMix);
          const g = Math.round(29 + (ag - 29) * colorMix);
          const b = Math.round(31 + (ab - 31) * colorMix);
          const alpha = sphereFalloff * (0.11 + colorMix * (0.24 + pointer.active * 0.14));

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, [containerRef, prefersReduced]);

  return <canvas ref={canvasRef} className="hero-ambient-canvas" aria-hidden="true" />;
}

export function HeroSection({
  onOpenContact,
  onStartJourney,
}: {
  onOpenContact: () => void;
  onStartJourney: () => void;
}) {
  const [skillIndex, setSkillIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % HERO_SKILL_MODES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SKILL_MODES[skillIndex];

  const cycleNext = () => {
    playTapSfx();
    setSkillIndex((prev) => (prev + 1) % HERO_SKILL_MODES.length);
  };

  const cyclePrev = () => {
    playTapSfx();
    setSkillIndex((prev) => (prev - 1 + HERO_SKILL_MODES.length) % HERO_SKILL_MODES.length);
  };

  return (
    <section className="hero-showcase" aria-label="Introduction">
      <div ref={heroStageRef} className="hero-interactive-stage">
        <HeroSphericalDotField
          containerRef={heroStageRef}
          accentRgb={current.accentRgb}
          secondaryRgb={current.secondaryRgb}
        />
        <div className="hero-edge-vignette" aria-hidden="true" />

        <ParallaxLayer yRange={[0, -24]}>
          <div className="hero-showcase-center">
            <p className="hero-greeting">Hi!</p>

            <h1 className="hero-display-name">
              <span className="hero-im">I&apos;m </span>
              <strong>Ritesh</strong>
            </h1>

            <div
              className="hero-skill-switcher"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <button
                type="button"
                className="hero-side-badge"
                style={{ backgroundColor: current.leftBg }}
                onClick={cyclePrev}
                aria-label={`Previous skill (${current.label})`}
                title="Previous skill"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`left-${current.id}`}
                    className="hero-side-icon-wrap"
                    initial={prefersReduced ? false : { scale: 0.72, opacity: 0, rotate: -12 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={prefersReduced ? undefined : { scale: 0.72, opacity: 0, rotate: 12 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MinimalBlackIcon kind={current.leftIcon} />
                  </motion.span>
                </AnimatePresence>
              </button>

              <button
                type="button"
                className="hero-center-skill-pill"
                style={{
                  backgroundColor: current.centerBg,
                  color: current.centerText,
                }}
                onClick={cycleNext}
                aria-live="polite"
                aria-label={`Active skill: ${current.label}. Click to cycle skills.`}
                title="Click to switch skill"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`center-${current.id}`}
                    className="hero-center-skill-inner"
                    initial={prefersReduced ? false : { y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? undefined : { y: -8, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span>{current.label}</span>
                  </motion.span>
                </AnimatePresence>
              </button>

              <button
                type="button"
                className="hero-side-badge"
                style={{ backgroundColor: current.rightBg }}
                onClick={cycleNext}
                aria-label={`Next skill (${current.label})`}
                title="Next skill"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`right-${current.id}`}
                    className="hero-side-icon-wrap"
                    initial={prefersReduced ? false : { scale: 0.72, opacity: 0, rotate: 12 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={prefersReduced ? undefined : { scale: 0.72, opacity: 0, rotate: -12 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MinimalBlackIcon kind={current.rightIcon} />
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="hero-tagline-slot" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`tag-${current.id}`}
                  className="hero-showcase-tagline"
                  initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {current.tagline}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="hero-showcase-actions">
              <button
                type="button"
                className="hero-dark-pill"
                onClick={onOpenContact}
              >
                Get in Touch
              </button>
              <a
                href={PROFILE.cvHref}
                target="_blank"
                rel="noreferrer"
                className="hero-light-pill"
              >
                Download CV
              </a>
            </div>
          </div>
        </ParallaxLayer>
      </div>

      <ScrollReveal className="journey-prompt-strip" delay={0.08}>
        <button
          type="button"
          className="journey-prompt-btn"
          onClick={onStartJourney}
        >
          Wanna know my journey?
        </button>
      </ScrollReveal>
    </section>
  );
}

export default HeroSection;
