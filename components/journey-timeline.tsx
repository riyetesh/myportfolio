"use client";

import React, { useState } from "react";
import { playTapSfx } from "./arcade-sound";
import {
  EDUCATION_ITEMS,
  VOLUNTEERING_ITEMS,
  WORK_EXPERIENCE,
  type ExperienceItem,
} from "./portfolio-data";

const LOGO_ASSETS: Record<ExperienceItem["logoId"], { src: string; alt: string }> = {
  utu: {
    src: "/assets/aistudio/1_00cd29e6.jpg",
    alt: "University of Turku logo",
  },
  kiit: {
    src: "/assets/aistudio/2_b503a993.jpg",
    alt: "KIIT University logo",
  },
  everest: {
    src: "/assets/aistudio/3_cf5e4a64.jpg",
    alt: "Everest English Boarding School logo",
  },
  lits: {
    src: "/assets/aistudio/1_a3aa7d21.jpg",
    alt: "Lumbini Institute of Technical Sciences logo",
  },
  kritech: {
    src: "/assets/aistudio/2_74c87e62.jpg",
    alt: "Kritech Solution logo",
  },
  therapeace: {
    src: "/assets/aistudio/2_1df6be82.jpg",
    alt: "Therapeace logo",
  },
  himalayan: {
    src: "/assets/aistudio/4_9332f1dc.jpg",
    alt: "Himalayan Capital Limited logo",
  },
  landmark: {
    src: "/assets/aistudio/5_3ef56afa.png",
    alt: "Landmark Education logo",
  },
};

function OrganizationLogo({ logoId, label }: { logoId: ExperienceItem["logoId"]; label: string }) {
  const asset = LOGO_ASSETS[logoId];
  return (
    <div className="org-logo org-logo-photo" aria-label={`${label} logo`}>
      <img src={asset.src} alt={asset.alt} className="org-logo-img" referrerPolicy="no-referrer" />
    </div>
  );
}

function ExperienceIllustration() {
  return (
    <figure className="exp-illustration-card" aria-label="Systems and software engineering illustration">
      <svg viewBox="0 0 440 420" className="exp-illustration-svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="expBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5f8ff" />
            <stop offset="55%" stopColor="#fbfbfd" />
            <stop offset="100%" stopColor="#effaf5" />
          </linearGradient>
          <linearGradient id="expAccentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066cc" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <pattern id="expGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(15,23,42,0.045)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Ambient Studio Frame */}
        <rect x="0" y="0" width="440" height="420" rx="22" fill="url(#expBgGrad)" />
        <rect x="0" y="0" width="440" height="420" rx="22" fill="url(#expGrid)" />

        {/* Soft Ambient Arcs */}
        <circle cx="340" cy="96" r="108" fill="rgba(0, 102, 204, 0.06)" />
        <circle cx="105" cy="328" r="96" fill="rgba(5, 150, 105, 0.06)" />

        {/* Architectural Connecting Spine */}
        <path
          d="M 110 118 C 195 118, 220 185, 310 185"
          fill="none"
          stroke="url(#expAccentGrad)"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.7"
        />
        <path
          d="M 110 296 C 205 296, 225 225, 310 225"
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.55"
        />
        <line x1="220" y1="78" x2="220" y2="342" stroke="rgba(15,23,42,0.08)" strokeWidth="1.5" />

        {/* Top-Left Isometric Software Window */}
        <g transform="translate(36, 46)">
          <rect x="0" y="0" width="184" height="122" rx="14" fill="#ffffff" stroke="rgba(15,23,42,0.1)" strokeWidth="1.2" />
          <rect x="0" y="0" width="184" height="26" rx="14" fill="#f5f5f7" />
          <rect x="0" y="14" width="184" height="12" fill="#f5f5f7" />
          <circle cx="16" cy="13" r="3.5" fill="#cbd5e1" />
          <circle cx="28" cy="13" r="3.5" fill="#cbd5e1" />
          <circle cx="40" cy="13" r="3.5" fill="#cbd5e1" />

          {/* Clean Code / Architecture Bars */}
          <rect x="18" y="42" width="66" height="8" rx="4" fill="#0066cc" opacity="0.88" />
          <rect x="18" y="58" width="138" height="7" rx="3.5" fill="#e2e8f0" />
          <rect x="30" y="72" width="110" height="7" rx="3.5" fill="#dbeafe" />
          <rect x="30" y="86" width="90" height="7" rx="3.5" fill="#e2e8f0" />
          <rect x="18" y="100" width="52" height="7" rx="3.5" fill="#059669" opacity="0.75" />
        </g>

        {/* Center-Right Isometric Cloud & Server Stack */}
        <g transform="translate(238, 126)">
          <rect x="0" y="0" width="166" height="156" rx="16" fill="#1d1d1f" />
          {/* Top Rack Layer */}
          <rect x="16" y="20" width="134" height="32" rx="8" fill="#2a2d34" stroke="rgba(255,255,255,0.1)" />
          <circle cx="32" cy="36" r="4.5" fill="#34d399" />
          <rect x="46" y="33" width="68" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          {/* Mid Rack Layer */}
          <rect x="16" y="62" width="134" height="32" rx="8" fill="#2a2d34" stroke="rgba(255,255,255,0.1)" />
          <circle cx="32" cy="78" r="4.5" fill="#38bdf8" />
          <rect x="46" y="75" width="84" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          {/* Bottom Telemetry Sparkline */}
          <rect x="16" y="104" width="134" height="34" rx="8" fill="#121418" />
          <path
            d="M 28 128 L 48 120 L 66 124 L 88 112 L 108 117 L 136 109"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="136" cy="109" r="3.5" fill="#34d399" />
        </g>

        {/* Bottom-Left Product & Analytics Card */}
        <g transform="translate(42, 232)">
          <rect x="0" y="0" width="170" height="134" rx="16" fill="#ffffff" stroke="rgba(15,23,42,0.1)" strokeWidth="1.2" />
          {/* Concentric Compass / Product Dial */}
          <circle cx="52" cy="54" r="24" fill="none" stroke="#dbeafe" strokeWidth="7" />
          <path d="M 52 30 A 24 24 0 0 1 75 61" fill="none" stroke="#0066cc" strokeWidth="7" strokeLinecap="round" />
          <circle cx="52" cy="54" r="7" fill="#1d1d1f" />

          {/* Histogram Columns */}
          <rect x="96" y="54" width="10" height="24" rx="3" fill="#cbd5e1" />
          <rect x="112" y="42" width="10" height="36" rx="3" fill="#0066cc" opacity="0.85" />
          <rect x="128" y="34" width="10" height="44" rx="3" fill="#059669" />
          <rect x="144" y="48" width="10" height="30" rx="3" fill="#94a3b8" />

          {/* Structural Horizon Lines */}
          <rect x="20" y="96" width="130" height="6" rx="3" fill="#f1f5f9" />
          <rect x="20" y="108" width="92" height="6" rx="3" fill="#e2e8f0" />
        </g>

        {/* Floating Junction Nodes */}
        <circle cx="220" cy="158" r="6" fill="#ffffff" stroke="#0066cc" strokeWidth="2.5" />
        <circle cx="220" cy="256" r="6" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
        <circle cx="321" cy="84" r="5" fill="#0066cc" opacity="0.7" />
        <circle cx="127" cy="202" r="4.5" fill="#059669" opacity="0.75" />
      </svg>
    </figure>
  );
}

function TimelineList({
  items,
  expandedIds,
  onToggle,
  compact = false,
}: {
  items: ExperienceItem[];
  expandedIds?: Record<string, boolean>;
  onToggle?: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <ol className={`apple-timeline-list${compact ? " compact" : ""}`}>
      {items.map((item) => {
        const isOpen = expandedIds ? Boolean(expandedIds[item.id]) : false;
        const hasDetails = Boolean(item.highlight || (item.bullets && item.bullets.length > 0));
        return (
          <li key={item.id} className="apple-timeline-row">
            <div className="apple-timeline-meta">
              <time className="tabular">{item.period}</time>
              <span>{item.location}</span>
            </div>

            <div className="apple-timeline-content">
              <OrganizationLogo logoId={item.logoId} label={item.organization} />

              <div className="apple-timeline-body">
                <div className="apple-timeline-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="apple-timeline-org">
                      {item.organization}
                      {item.link && (
                        <>
                          {" "}
                          <span aria-hidden="true">·</span>{" "}
                          <a href={item.link} target="_blank" rel="noreferrer" className="apple-text-link">
                            Visit site
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                  {!compact && item.bullets && item.bullets.length > 0 && onToggle && (
                    <button
                      type="button"
                      className="apple-expand-btn"
                      aria-expanded={isOpen}
                      onClick={() => onToggle(item.id)}
                    >
                      {isOpen ? "Less" : "Details"}
                    </button>
                  )}
                </div>

                {!compact && hasDetails && item.highlight && (
                  <p className="apple-timeline-highlight">{item.highlight}</p>
                )}

                {!compact && isOpen && item.bullets && item.bullets.length > 0 && (
                  <>
                    <ul className="apple-timeline-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    {item.communityBadges && item.communityBadges.length > 0 && (
                      <div className="edu-community-row">
                        {item.communityBadges.map((badge) => (
                          <span key={badge.label} className="edu-community-badge">
                            <span className="edu-community-thumb">
                              <img
                                src={badge.logo}
                                alt={`${badge.label} emblem`}
                                className={`edu-community-img${badge.invertOnLight ? " logo-invert" : ""}`}
                                referrerPolicy="no-referrer"
                              />
                            </span>
                            <span>{badge.label}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function JourneyTimeline() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [volunteerOpen, setVolunteerOpen] = useState(false);

  const toggleRow = (id: string) => {
    playTapSfx();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <section id="experience" className="section-block" aria-label="My work experience">
        <div className="section-header-row">
          <div>
            <p className="section-kicker">04. Experience</p>
            <h2 className="section-title">Where I&apos;ve worked.</h2>
          </div>
        </div>

        <div className="experience-split">
          <div className="experience-list-col">
            <TimelineList items={WORK_EXPERIENCE} compact />
          </div>
          <div className="experience-visual-col">
            <ExperienceIllustration />
          </div>
        </div>
      </section>

      <section id="education" className="section-block" aria-label="My education and volunteering">
        <div className="section-header-row">
          <div>
            <p className="section-kicker">05. Education</p>
            <h2 className="section-title">Where I&apos;ve studied.</h2>
            <p className="section-lead">
              My graduate and undergraduate degrees in computing and engineering.
            </p>
          </div>
        </div>

        <TimelineList items={EDUCATION_ITEMS} expandedIds={expandedIds} onToggle={toggleRow} />

        <div className="collapsible-section">
          <button
            type="button"
            className="collapsible-trigger"
            aria-expanded={volunteerOpen}
            onClick={() => {
              playTapSfx();
              setVolunteerOpen((v) => !v);
            }}
          >
            <span>Volunteering &amp; Community ({VOLUNTEERING_ITEMS.length})</span>
            <span className="collapsible-state">{volunteerOpen ? "Collapse" : "Expand"}</span>
          </button>

          {volunteerOpen && (
            <div className="cert-grid">
              {VOLUNTEERING_ITEMS.map((vol) => (
                <article key={vol.org} className="cert-card">
                  <div className="cert-card-head">
                    <div className="cert-logo-badge">
                      <img
                        src={vol.logo}
                        alt={vol.logoAlt}
                        className={`cert-logo-img${vol.invertOnLight ? " logo-invert" : ""}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="cert-meta">{vol.location}</p>
                  </div>
                  <h4>{vol.org}</h4>
                  <p className="cert-detail">{vol.role}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default JourneyTimeline;
