"use client";

import React from "react";
import { PROFILE } from "./portfolio-data";

export function HeroSection({
  onOpenContact,
  onStartJourney,
}: {
  onOpenContact: () => void;
  onStartJourney: () => void;
}) {
  return (
    <section className="apple-hero" aria-label="Introduction">
      <div className="apple-hero-grid">
        <div className="apple-hero-copy">
          <p className="apple-eyebrow">Finland</p>
          <h1 className="apple-hero-title">
            I build dependable software, data, and automation systems.
          </h1>
          <p className="apple-hero-lead">
            I&apos;m an M.Sc. Tech ICT student at the University of Turku focusing on full-stack engineering, machine learning, and industrial safety.
          </p>

          <div className="apple-hero-actions">
            <a
              href={PROFILE.cvHref}
              target="_blank"
              rel="noreferrer"
              className="apple-btn-primary"
            >
              Download CV
            </a>
            <button
              type="button"
              className="apple-btn-secondary"
              onClick={onOpenContact}
            >
              Get in Touch
            </button>
          </div>
        </div>

        <aside className="apple-portrait-card" aria-label="Profile overview">
          <div className="apple-portrait-media">
            <img
              src={PROFILE.avatar}
              alt="Ritesh Yadav portrait"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="apple-portrait-meta">
            <div>
              <h2>Ritesh Yadav</h2>
              <p>Data Analytics &amp; Automation Minor · University of Turku</p>
            </div>
            <div className="apple-portrait-links">
              <a href="https://github.com/riyetesh" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://www.linkedin.com/in/theriteshyadav/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
          </div>
        </aside>
      </div>

      <div className="journey-prompt-strip">
        <button
          type="button"
          className="journey-prompt-btn"
          onClick={onStartJourney}
        >
          Wanna know my journey?
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
