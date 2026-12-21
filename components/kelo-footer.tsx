"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "./portfolio-data";

function SignatureMark() {
  return (
    <svg
      viewBox="0 0 210 64"
      className="footer-hand-signature"
      fill="none"
      aria-label="Ritesh Yadav signature"
    >
      <path
        d="M22 48 C26 24, 34 10, 42 12 C48 14, 34 30, 26 32 C38 30, 46 38, 49 46 C53 40, 58 29, 63 32 C66 34, 62 45, 68 45 C75 45, 81 18, 86 15 C84 26, 78 44, 85 45 C92 46, 97 34, 104 34 C108 34, 104 42, 98 42 C106 46, 114 38, 121 34 C126 31, 129 36, 124 41 C128 45, 136 42, 141 33 C145 25, 151 11, 154 11 C156 11, 145 43, 150 45 C155 46, 162 32, 168 35 C172 37, 170 46, 179 44 C188 42, 196 36, 202 35"
        stroke="url(#sigGradSky)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 52 C68 48, 134 45, 198 49"
        stroke="url(#sigGradSky)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <defs>
        <linearGradient id="sigGradSky" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#334147" stopOpacity="0.4" />
          <stop offset="45%" stopColor="#1c2428" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#334147" stopOpacity="0.36" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function TowPlaneSvg() {
  return (
    <svg
      viewBox="0 0 180 144"
      className="footer-plane-svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wingTopGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f8fafb" />
          <stop offset="52%" stopColor="#e8edef" />
          <stop offset="100%" stopColor="#c5cfd3" />
        </linearGradient>
        <linearGradient id="wingBotGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8eb" />
          <stop offset="60%" stopColor="#c7d0d4" />
          <stop offset="100%" stopColor="#a7b3b8" />
        </linearGradient>
        <linearGradient id="fuselageGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#e8e2d8" />
          <stop offset="72%" stopColor="#b96d54" />
          <stop offset="100%" stopColor="#6f4337" />
        </linearGradient>
        <linearGradient id="tailWingGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f6f7" />
          <stop offset="100%" stopColor="#b8c3c7" />
        </linearGradient>
        <linearGradient id="canopyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7297a6" />
          <stop offset="55%" stopColor="#3c5560" />
          <stop offset="100%" stopColor="#1e2d34" />
        </linearGradient>
        <filter id="planeShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="1" dy="5" stdDeviation="4" floodColor="#23424c" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter="url(#planeShadow)">
        <path
          d="M116 66 L128 45 L137 47 L133 67 Z"
          fill="url(#tailWingGrad)"
          stroke="#7f8e94"
          strokeWidth="0.7"
        />
        <path
          d="M116 78 L128 99 L137 97 L133 77 Z"
          fill="#9fadb3"
          stroke="#748389"
          strokeWidth="0.7"
        />

        <path
          d="M42 70 L39 10 C39 7.5 41.5 6 45 6 L53 7 C55.5 7.5 57.5 9.5 58 13 L66 70 Z"
          fill="url(#wingTopGrad)"
          stroke="#808f95"
          strokeWidth="0.75"
        />
        <path d="M55 9 L62 67" stroke="#9eaab0" strokeWidth="0.7" opacity="0.8" />
        <path d="M40.5 22 L57.5 23.5" stroke="#c89b3c" strokeWidth="2.1" opacity="0.85" />
        <path d="M40.2 17 L56.8 18.2" stroke="#b94836" strokeWidth="2.1" opacity="0.85" />

        <path
          d="M42 74 L39 134 C39 136.5 41.5 138 45 138 L53 137 C55.5 136.5 57.5 134.5 58 131 L66 74 Z"
          fill="url(#wingBotGrad)"
          stroke="#748288"
          strokeWidth="0.75"
        />
        <path d="M55 135 L62 77" stroke="#8f9ca2" strokeWidth="0.7" opacity="0.8" />
        <path d="M40.5 122 L57.5 120.5" stroke="#a67c2c" strokeWidth="2.1" opacity="0.8" />
        <path d="M40.2 127 L56.8 125.8" stroke="#96392a" strokeWidth="2.1" opacity="0.8" />

        <path
          d="M15 72 C15 65 26 60 44 60 L72 60 L124 66.5 L134 68.5 L134 75.5 L124 77.5 L72 84 L44 84 C26 84 15 79 15 72 Z"
          fill="url(#fuselageGrad)"
          stroke="#6b5e57"
          strokeWidth="0.8"
        />
        <path
          d="M20 71.5 L126 70.5 L126 74.2 L20 73.5 Z"
          fill="#d4a438"
          opacity="0.92"
        />
        <path
          d="M15 72 C15 67.5 18.5 64 23 62.6 L23 81.4 C18.5 80 15 76.5 15 72 Z"
          fill="#b84a35"
        />
        <path d="M23 62.5 L23 81.5" stroke="#e4b74b" strokeWidth="2.2" />

        <path
          d="M52 65.5 C57 62.5 76 62.5 86 66.2 L86 77.8 C76 81.5 57 81.5 52 78.5 Z"
          fill="url(#canopyGrad)"
          stroke="#2d3c42"
          strokeWidth="0.8"
        />
        <path
          d="M56 67 C63 64.5 74 64.8 81 67"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <path
          d="M118 71.5 L139 54 L144 55 L140 72.5 L141 78 L120 75 Z"
          fill="#9c7e5d"
          stroke="#6d563f"
          strokeWidth="0.7"
        />

        <ellipse cx="13.5" cy="72" rx="3.4" ry="4.5" fill="#8f2d21" />
        <ellipse cx="12" cy="71" rx="1.6" ry="2.2" fill="#e27a66" opacity="0.6" />
      </g>

      <g className="footer-plane-prop">
        <ellipse cx="11.5" cy="72" rx="1.8" ry="22" fill="#2c3e45" opacity="0.5" />
        <line
          x1="11.5"
          y1="51"
          x2="11.5"
          y2="93"
          stroke="#182529"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      <g className="footer-tow-bridle" stroke="#496e7d" strokeWidth="1.35" strokeLinecap="round">
        <line x1="140" y1="72" x2="155" y2="72" />
        <line x1="155" y1="72" x2="180" y2="44" />
        <line x1="155" y1="72" x2="180" y2="100" />
      </g>
    </svg>
  );
}

export function KeloFooter({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const skyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-18, 12]);
  const planeX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [54, 0]);
  const planeY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [14, -4]);

  return (
    <footer ref={footerRef} className="sky-footer">
      <div className="sky-footer-backdrop" aria-hidden="true">
        <motion.img
          src="/assets/generated/footer_cloud_sky_bg.jpg"
          alt=""
          className="sky-footer-img"
          style={{ y: skyY }}
          referrerPolicy="no-referrer"
        />
        <div className="sky-footer-top-fade" />
      </div>

      <div className="sky-footer-signature" aria-hidden="true">
        <SignatureMark />
      </div>

      <div className="sky-footer-inner">
        <div className="sky-footer-heading-wrap">
          <span className="sky-footer-ghost-hey" aria-hidden="true">
            HEY
          </span>
          <button
            type="button"
            className="sky-footer-cta-heading"
            onClick={onOpenContact}
            aria-label="Open contact form"
          >
            <span>CONTACT</span>{" "}
            <span className="sky-footer-cta-accent">ME</span>
          </button>
        </div>

        <p className="sky-footer-sub">You can find me on my socials below.</p>

        <motion.div
          className="sky-footer-flight-parallax"
          style={{ x: planeX, y: planeY }}
        >
          <div className="sky-footer-flight">
            <TowPlaneSvg />

            <div className="sky-footer-banner-wrap">
              <svg
                viewBox="0 0 460 66"
                preserveAspectRatio="none"
                className="sky-footer-banner-bg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="bannerClothGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#eff3f4" />
                    <stop offset="16%" stopColor="#f8fafb" />
                    <stop offset="32%" stopColor="#dfe6e8" />
                    <stop offset="50%" stopColor="#ffffff" />
                    <stop offset="68%" stopColor="#dce3e6" />
                    <stop offset="86%" stopColor="#fbfcfc" />
                    <stop offset="100%" stopColor="#e5ebed" />
                  </linearGradient>
                  <linearGradient id="bannerVerticalShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
                    <stop offset="48%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="rgba(100,128,138,0.22)" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 10 Q 54 6, 114 9 T 232 7 T 350 9 Q 408 11, 456 6 L 447 59 Q 396 54, 338 58 T 222 57 T 106 59 Q 52 55, 2 58 Z"
                  fill="url(#bannerClothGrad)"
                  stroke="#9fb3ba"
                  strokeWidth="0.9"
                />
                <path
                  d="M2 10 Q 54 6, 114 9 T 232 7 T 350 9 Q 408 11, 456 6 L 447 59 Q 396 54, 338 58 T 222 57 T 106 59 Q 52 55, 2 58 Z"
                  fill="url(#bannerVerticalShade)"
                />
                {/* Left bridle grommet rings */}
                <circle cx="8" cy="14" r="2.2" fill="#7c98a2" stroke="#496e7d" strokeWidth="0.7" />
                <circle cx="8" cy="54" r="2.2" fill="#7c98a2" stroke="#496e7d" strokeWidth="0.7" />
              </svg>
              <div className="sky-footer-banner-sheen" aria-hidden="true" />

              <nav className="sky-footer-socials" aria-label="Social links">
                <a
                  href="https://www.linkedin.com/in/theriteshyadav/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sky-footer-social-link"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                <a
                  href="https://github.com/riyetesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sky-footer-social-link"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.2A9.8 9.8 0 0 0 8.9 21.3c.49.09.67-.21.67-.47v-1.7c-2.73.59-3.31-1.31-3.31-1.31-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.5 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.31-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.7 1.01a9.4 9.4 0 0 1 4.92 0c1.88-1.27 2.7-1.01 2.7-1.01.54 1.35.2 2.35.1 2.6.63.69 1.01 1.57 1.01 2.64 0 3.77-2.3 4.6-4.49 4.84.35.31.67.91.67 1.84v2.73c0 .26.18.57.68.47A9.8 9.8 0 0 0 12 2.2Z" />
                  </svg>
                </a>

                <a
                  href={PROFILE.mediumHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sky-footer-social-link"
                  aria-label="Medium"
                  title="Medium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42Zm2.94 0c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75Z" />
                  </svg>
                </a>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sky-footer-social-link"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.6 14.8L2 22l5.33-1.4A9.9 9.9 0 1 0 12.04 2Zm5.55 14c-.24.67-1.39 1.28-1.92 1.36-.49.07-1.1.1-1.78-.12-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.37.26-.28.57-.35.76-.35h.54c.17 0 .41-.06.64.49.24.57.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.12.59.17.29.75 1.23 1.6 1.99 1.1.98 2.02 1.28 2.31 1.43.28.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.93.28.14.47.21.54.33.07.12.07.7-.17 1.37Z" />
                  </svg>
                </a>

                <button
                  type="button"
                  className="sky-footer-social-link"
                  onClick={onOpenContact}
                  aria-label="Send email"
                  title="Email"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m3.5 6.5 8.5 6.3 8.5-6.3" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </motion.div>

        <p className="sky-footer-copy">© 2026 Ritesh Yadav</p>
      </div>
    </footer>
  );
}

export default KeloFooter;
