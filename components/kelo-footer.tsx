"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "./portfolio-data";
import { ScrollReveal } from "./scroll-parallax";

function HelsinkiClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Europe/Helsinki",
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const interval = window.setInterval(tick, 15000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="footer-clock tabular" suppressHydrationWarning>
      {time || "--:--"}
    </span>
  );
}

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
        stroke="url(#sigGradDark)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 52 C68 48, 134 45, 198 49"
        stroke="url(#sigGradDark)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <defs>
        <linearGradient id="sigGradDark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#f3f4f6" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9ca3af" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function KeloFooter({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onOpenContact();
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <ScrollReveal>
          <div className="footer-dark-stage">
            <div className="footer-signature-wrap" aria-hidden="true">
              <SignatureMark />
            </div>

            <div className="footer-stage-content">
              <h2 className="footer-stage-title">
                Good ideas. Bold systems. All welcome.
              </h2>
              <p className="footer-stage-sub">
                Send them all. Let&apos;s build something dependable together.
              </p>

              <div className="footer-cta-row">
                <button
                  type="button"
                  className="footer-pill-white"
                  onClick={onOpenContact}
                >
                  Let&apos;s Connect
                </button>
                <button
                  type="button"
                  className="footer-pill-outline"
                  onClick={() => void copyEmail()}
                >
                  <svg
                    viewBox="0 0 20 20"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                    <path d="m3.5 6 6.5 4.8L16.5 6" />
                  </svg>
                  <span>{copied ? "Copied Email" : "Copy Email"}</span>
                </button>
              </div>

              <nav className="footer-contact-links" aria-label="Social media and WhatsApp links">
                <a
                  href="https://www.linkedin.com/in/theriteshyadav/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-dark-link-pill"
                >
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                    <path d="M5.4 7.7H2.9v9.4h2.5V7.7ZM4.15 3.6a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM17.1 11.7c0-2.55-1.36-4.2-3.5-4.2-1.26 0-2.16.69-2.56 1.38V7.7H8.6v9.4h2.5v-5.05c0-1.33.66-2.15 1.77-2.15 1.05 0 1.63.75 1.63 2.15v5.05h2.6v-5.4Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/riyetesh"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-dark-link-pill"
                >
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 2.2a7.8 7.8 0 0 0-2.47 15.2c.39.07.53-.17.53-.38v-1.46c-2.16.47-2.62-.92-2.62-.92-.35-.9-.86-1.14-.86-1.14-.71-.48.05-.47.05-.47.78.05 1.2.8 1.2.8.7 1.2 1.83.85 2.28.65.07-.5.27-.85.5-1.04-1.73-.2-3.54-.86-3.54-3.84 0-.85.3-1.54.8-2.09-.08-.2-.35-.99.08-2.06 0 0 .65-.21 2.15.8a7.4 7.4 0 0 1 3.92 0c1.5-1.01 2.15-.8 2.15-.8.43 1.07.16 1.86.08 2.06.5.55.8 1.24.8 2.09 0 2.99-1.82 3.64-3.55 3.83.28.24.53.72.53 1.45v2.15c0 .21.14.46.54.38A7.8 7.8 0 0 0 10 2.2Z"
                    />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.mediumHref}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-dark-link-pill"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42Zm2.94 0c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75Z" />
                  </svg>
                  <span>Medium</span>
                </a>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-dark-link-pill"
                  aria-label="Chat on WhatsApp"
                >
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                    <path d="M10 2.2A7.75 7.75 0 0 0 3.25 13.8L2.3 17.6l3.9-1a7.75 7.75 0 1 0 3.8-14.4Zm4.34 10.97c-.19.53-1.08 1-1.5 1.06-.38.06-.86.09-1.39-.08-.32-.1-.73-.24-1.26-.47-2.21-.95-3.65-3.19-3.76-3.34-.11-.15-.9-1.2-.9-2.28 0-1.08.56-1.61.76-1.83.2-.22.44-.27.58-.27h.42c.14 0 .32-.05.5.38.19.45.64 1.56.69 1.67.06.11.1.25.02.4-.08.15-.12.25-.23.38-.11.13-.24.3-.34.4-.11.11-.23.24-.1.46.13.22.58.96 1.24 1.55.86.76 1.58 1 1.8 1.11.22.11.35.09.48-.05.13-.15.56-.65.71-.88.15-.22.3-.18.5-.11.2.07 1.3.61 1.52.72.22.11.37.17.42.26.06.1.06.56-.13 1.09Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </nav>
            </div>
          </div>
        </ScrollReveal>

        <div className="footer-bottom-bar">
          <p className="footer-credits-copy">
            <span>
              Turku, Finland · <HelsinkiClock /> EET · Made with curiosity &amp; care.
            </span>
          </p>
          <p className="footer-credits-copy">
            © 2026 Ritesh Yadav. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default KeloFooter;
