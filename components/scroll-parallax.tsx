"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

let activeLenis: Lenis | null = null;

export function smoothScrollTo(target: string | number) {
  if (typeof window === "undefined") return;
  if (activeLenis) {
    if (typeof target === "number") {
      activeLenis.scrollTo(target, { duration: 1.15 });
    } else {
      const el = document.querySelector(target);
      if (el instanceof HTMLElement) {
        activeLenis.scrollTo(el, { offset: -84, duration: 1.15 });
      }
    }
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

export function SmoothScrollManager({ paused }: { paused: boolean }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      activeLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    });
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const dest = document.querySelector(hash);
      if (dest instanceof HTMLElement) {
        event.preventDefault();
        lenis.scrollTo(dest, { offset: -84, duration: 1.15 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!activeLenis) return;
    if (paused) {
      activeLenis.stop();
    } else {
      activeLenis.start();
    }
  }, [paused]);

  return null;
}

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress-line" style={{ scaleX }} aria-hidden="true" />;
}

export function ParallaxLayer({
  children,
  className,
  yRange = [24, -24],
  xRange,
  scaleRange,
  rotateRange,
  disableOnMobile = true,
}: {
  children: React.ReactNode;
  className?: string;
  yRange?: [number, number];
  xRange?: [number, number];
  scaleRange?: [number, number];
  rotateRange?: [number, number];
  disableOnMobile?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!disableOnMobile) return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [disableOnMobile]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const inactive = Boolean(prefersReduced) || (disableOnMobile && isMobile);

  const rawY = useTransform(scrollYProgress, [0, 1], inactive ? [0, 0] : yRange);
  const y = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.35 });

  const rawX = useTransform(scrollYProgress, [0, 1], inactive || !xRange ? [0, 0] : xRange);
  const x = useSpring(rawX, { stiffness: 150, damping: 24, mass: 0.35 });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.48, 1],
    inactive || !scaleRange ? [1, 1, 1] : [scaleRange[0], scaleRange[1], scaleRange[1]],
  );
  const scale = useSpring(rawScale, { stiffness: 150, damping: 26, mass: 0.35 });

  const rawRotate = useTransform(
    scrollYProgress,
    [0, 1],
    inactive || !rotateRange ? [0, 0] : rotateRange,
  );
  const rotate = useSpring(rawRotate, { stiffness: 140, damping: 24, mass: 0.35 });

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y,
          x: xRange ? x : undefined,
          scale: scaleRange ? scale : undefined,
          rotate: rotateRange ? rotate : undefined,
          willChange: inactive ? undefined : "transform",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HeroParallaxSplit({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const inactive = Boolean(prefersReduced) || isMobile;

  const rawLeftY = useTransform(scrollYProgress, [0, 1], inactive ? [0, 0] : [0, -26]);
  const leftY = useSpring(rawLeftY, { stiffness: 160, damping: 26, mass: 0.3 });

  const rawRightY = useTransform(scrollYProgress, [0, 1], inactive ? [0, 0] : [0, -56]);
  const rightY = useSpring(rawRightY, { stiffness: 150, damping: 24, mass: 0.35 });

  const rawRightScale = useTransform(scrollYProgress, [0, 1], inactive ? [1, 1] : [1, 0.975]);
  const rightScale = useSpring(rawRightScale, { stiffness: 160, damping: 26 });

  return (
    <div ref={ref} className="apple-hero-grid">
      <motion.div style={{ y: leftY, willChange: inactive ? undefined : "transform" }}>
        {left}
      </motion.div>
      <motion.div
        style={{
          y: rightY,
          scale: rightScale,
          willChange: inactive ? undefined : "transform",
        }}
      >
        {right}
      </motion.div>
    </div>
  );
}

export function PortraitParallaxImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-18, 22]);
  const y = useSpring(rawY, { stiffness: 150, damping: 26, mass: 0.35 });

  return (
    <div ref={ref} className="apple-portrait-media">
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        style={{
          y,
          scale: prefersReduced ? 1 : 1.09,
          willChange: prefersReduced ? undefined : "transform",
        }}
      />
    </div>
  );
}

export function MarqueeParallaxDrift({
  children,
  direction = "left",
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range: [number, number] =
    prefersReduced ? [0, 0] : direction === "left" ? [42, -42] : [-42, 42];
  const rawX = useTransform(scrollYProgress, [0, 1], range);
  const x = useSpring(rawX, { stiffness: 140, damping: 24, mass: 0.35 });

  return (
    <div ref={ref} className="skills-marquee-row">
      <motion.div style={{ x, willChange: prefersReduced ? undefined : "transform" }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
