"use client";

import React, { useState } from "react";
import { playTapSfx } from "./arcade-sound";
import {
  EDUCATION_ITEMS,
  VOLUNTEERING_ITEMS,
  WORK_EXPERIENCE,
  type ExperienceItem,
} from "./portfolio-data";
import { ParallaxLayer, ScrollReveal } from "./scroll-parallax";

const LOGO_ASSETS: Record<ExperienceItem["logoId"], { src: string; alt: string }> = {
  utu: {
    src: "/assets/aistudio/University-of-Turku-Finland_efa054c7.png",
    alt: "University of Turku logo",
  },
  kiit: {
    src: "/assets/aistudio/KIIT-logo-HD_6fe5601a.webp",
    alt: "KIIT University logo",
  },
  everest: {
    src: "/assets/aistudio/040273ac-aca6-402f-95ae-b8b7680d0555_removalai_preview_e35661fb.png",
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

const ACADEMIC_DISPLAY: Record<
  string,
  { heading: string; program: string; timeline: string }
> = {
  everest: {
    heading: "Everest English Boarding School, Butwal",
    program: "High School",
    timeline: "Passing Year · 2020",
  },
  kiit: {
    heading: "KIIT University, Bhubaneswar",
    program: "B.Tech in CSE",
    timeline: "2021 - 2025",
  },
  utu: {
    heading: "University of Turku, Finland",
    program: "M.Sc. Tech ICT",
    timeline: "2026 - Present",
  },
};

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M5 1.75V4M11 1.75V4M2 6.5h12" />
    </svg>
  );
}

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

        <rect x="0" y="0" width="440" height="420" rx="22" fill="url(#expBgGrad)" />
        <rect x="0" y="0" width="440" height="420" rx="22" fill="url(#expGrid)" />

        <circle cx="340" cy="96" r="108" fill="rgba(0, 102, 204, 0.06)" />
        <circle cx="105" cy="328" r="96" fill="rgba(5, 150, 105, 0.06)" />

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

        <g transform="translate(36, 46)">
          <rect x="0" y="0" width="184" height="122" rx="14" fill="#ffffff" stroke="rgba(15,23,42,0.1)" strokeWidth="1.2" />
          <rect x="0" y="0" width="184" height="26" rx="14" fill="#f5f5f7" />
          <rect x="0" y="14" width="184" height="12" fill="#f5f5f7" />
          <circle cx="16" cy="13" r="3.5" fill="#cbd5e1" />
          <circle cx="28" cy="13" r="3.5" fill="#cbd5e1" />
          <circle cx="40" cy="13" r="3.5" fill="#cbd5e1" />

          <rect x="18" y="42" width="66" height="8" rx="4" fill="#0066cc" opacity="0.88" />
          <rect x="18" y="58" width="138" height="7" rx="3.5" fill="#e2e8f0" />
          <rect x="30" y="72" width="110" height="7" rx="3.5" fill="#dbeafe" />
          <rect x="30" y="86" width="90" height="7" rx="3.5" fill="#e2e8f0" />
          <rect x="18" y="100" width="52" height="7" rx="3.5" fill="#059669" opacity="0.75" />
        </g>

        <g transform="translate(238, 126)">
          <rect x="0" y="0" width="166" height="156" rx="16" fill="#1d1d1f" />
          <rect x="16" y="20" width="134" height="32" rx="8" fill="#2a2d34" stroke="rgba(255,255,255,0.1)" />
          <circle cx="32" cy="36" r="4.5" fill="#34d399" />
          <rect x="46" y="33" width="68" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="16" y="62" width="134" height="32" rx="8" fill="#2a2d34" stroke="rgba(255,255,255,0.1)" />
          <circle cx="32" cy="78" r="4.5" fill="#38bdf8" />
          <rect x="46" y="75" width="84" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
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

        <g transform="translate(42, 232)">
          <rect x="0" y="0" width="170" height="134" rx="16" fill="#ffffff" stroke="rgba(15,23,42,0.1)" strokeWidth="1.2" />
          <circle cx="52" cy="54" r="24" fill="none" stroke="#dbeafe" strokeWidth="7" />
          <path d="M 52 30 A 24 24 0 0 1 75 61" fill="none" stroke="#0066cc" strokeWidth="7" strokeLinecap="round" />
          <circle cx="52" cy="54" r="7" fill="#1d1d1f" />

          <rect x="96" y="54" width="10" height="24" rx="3" fill="#cbd5e1" />
          <rect x="112" y="42" width="10" height="36" rx="3" fill="#0066cc" opacity="0.85" />
          <rect x="128" y="34" width="10" height="44" rx="3" fill="#059669" />
          <rect x="144" y="48" width="10" height="30" rx="3" fill="#94a3b8" />

          <rect x="20" y="96" width="130" height="6" rx="3" fill="#f1f5f9" />
          <rect x="20" y="108" width="92" height="6" rx="3" fill="#e2e8f0" />
        </g>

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
  compact = false,
}: {
  items: ExperienceItem[];
  compact?: boolean;
}) {
  return (
    <ol className={`apple-timeline-list${compact ? " compact" : ""}`}>
      {items.map((item) => (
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
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function JourneyTimeline() {
  const [selectedEduId, setSelectedEduId] = useState<string | null>(null);
  const [volunteerOpen, setVolunteerOpen] = useState(false);

  const chronologicalEducation = [...EDUCATION_ITEMS].sort((a, b) => a.sortKey - b.sortKey);
  const selectedEdu = chronologicalEducation.find((item) => item.id === selectedEduId) ?? null;

  return (
    <>
      <section id="experience" className="section-block" aria-label="My work experience">
        <ScrollReveal className="section-header-row">
          <div>
            <p className="section-kicker">04. Experience</p>
            <h2 className="section-title">Where I&apos;ve worked.</h2>
          </div>
        </ScrollReveal>

        <div className="experience-split">
          <ParallaxLayer className="experience-list-col" yRange={[14, -10]}>
            <TimelineList items={WORK_EXPERIENCE} compact />
          </ParallaxLayer>
          <ParallaxLayer
            className="experience-visual-col"
            yRange={[44, -36]}
            rotateRange={[-1.2, 1]}
          >
            <ExperienceIllustration />
          </ParallaxLayer>
        </div>
      </section>

      <section id="education" className="section-block" aria-label="Academic journey">
        <ScrollReveal className="academic-header">
          <h2 className="academic-title">Academic Journey</h2>
          <p className="academic-subtitle">The foundation behind how I learn and think.</p>
        </ScrollReveal>

        <div className="academic-grid">
          {chronologicalEducation.map((item, idx) => {
            const display = ACADEMIC_DISPLAY[item.id];
            const asset = LOGO_ASSETS[item.logoId];
            const isSelected = selectedEduId === item.id;
            return (
              <ScrollReveal key={item.id} delay={idx * 0.08}>
                <button
                  type="button"
                  className={`academic-item${isSelected ? " active" : ""}`}
                  aria-expanded={isSelected}
                  onClick={() => {
                    playTapSfx();
                    setSelectedEduId((prev) => (prev === item.id ? null : item.id));
                  }}
                >
                  <div className="academic-emblem-circle">
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      className={`academic-emblem-img${item.logoId === "everest" ? " academic-emblem-img--everest" : ""}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="academic-institution">
                    {display ? display.heading : `${item.organization}, ${item.location}`}
                  </h3>
                  <p className="academic-meta-line tabular">
                    <span>{display ? display.program : item.role}</span>
                    <span className="academic-date-chip">
                      <CalendarIcon />
                      <span>{display ? display.timeline : item.period}</span>
                    </span>
                  </p>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {selectedEdu && (
          <div className="academic-detail-drawer" role="region" aria-label={`${selectedEdu.organization} details`}>
            <div className="academic-detail-top">
              <div>
                <p className="academic-detail-kicker tabular">
                  {selectedEdu.period} · {selectedEdu.location}
                </p>
                <h4>{selectedEdu.role}</h4>
                <p className="academic-detail-org">
                  {selectedEdu.organization}
                  {selectedEdu.link && (
                    <>
                      {" · "}
                      <a href={selectedEdu.link} target="_blank" rel="noreferrer" className="apple-text-link">
                        Visit site
                      </a>
                    </>
                  )}
                </p>
              </div>
              <button
                type="button"
                className="apple-expand-btn"
                onClick={() => {
                  playTapSfx();
                  setSelectedEduId(null);
                }}
              >
                Close
              </button>
            </div>

            {selectedEdu.highlight && (
              <p className="apple-timeline-highlight">{selectedEdu.highlight}</p>
            )}

            {selectedEdu.bullets && selectedEdu.bullets.length > 0 && (
              <ul className="apple-timeline-bullets">
                {selectedEdu.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}

            {selectedEdu.communityBadges && selectedEdu.communityBadges.length > 0 && (
              <div className="edu-community-row">
                {selectedEdu.communityBadges.map((badge) => (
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
          </div>
        )}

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
