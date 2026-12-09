"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "./portfolio-data";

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

export function KeloFooter({
  onOpenContact,
  onOpenTerminal,
}: {
  onOpenContact: () => void;
  onOpenTerminal: () => void;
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
        <div className="footer-signature-card">
          <div className="footer-sig-left">
            <span className="footer-monogram" aria-hidden="true">
              RY
            </span>
            <div className="footer-sig-meta">
              <span className="footer-brand">Ritesh Yadav</span>
              <span className="footer-loc-time">
                Finland · <HelsinkiClock /> EET
              </span>
            </div>
          </div>

          <div className="footer-sig-actions">
            <button
              type="button"
              className="footer-chip-btn"
              onClick={() => void copyEmail()}
            >
              {copied ? "Copied email" : PROFILE.email}
            </button>
            <a
              href="https://www.linkedin.com/in/theriteshyadav/"
              target="_blank"
              rel="noreferrer"
              className="footer-icon-link"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/riyetesh"
              target="_blank"
              rel="noreferrer"
              className="footer-icon-link"
            >
              GitHub
            </a>
            <button
              type="button"
              className="footer-icon-link"
              onClick={onOpenTerminal}
            >
              CLI
            </button>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll back to top"
            >
              Top
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 Ritesh Yadav</span>
          <span>Data Analytics &amp; Automation Engineering</span>
        </div>
      </div>
    </footer>
  );
}

export default KeloFooter;
