"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CAPABILITY_BRANCHES, SKILL_LOGOS } from "./capability-data";
import {
  MacFolderIcon,
  renderMacIcon,
  type MacAppId,
} from "./macos-icons";
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  VOLUNTEERING_ITEMS,
  WORK_EXPERIENCE,
  type ExperienceItem,
} from "./portfolio-data";
import { ProjectPlayground } from "./project-playground";
import { submitWeb3Form } from "./web3forms";

export type MacWallpaperId = "bigsur" | "dusk" | "aurora" | "light";

export const BIG_SUR_WALLPAPER_URL =
  "/assets/aistudio/macos-big-sur-apple-layers-fluidic-colorful-wwdc-stock--1455_4f6e598c.jpg";

export type MacWindowViewProps = {
  appId: MacAppId;
  onOpenApp: (id: MacAppId) => void;
  wallpaper: MacWallpaperId;
  onChangeWallpaper: (wp: MacWallpaperId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  dockMagnify: boolean;
  onToggleDockMagnify: () => void;
  reduceFx: boolean;
  onToggleReduceFx: () => void;
  clock24h: boolean;
  onToggleClock24h: () => void;
  trashEmpty: boolean;
  onEmptyTrash: () => void;
  onRestoreTrash: () => void;
  onNotify: (msg: string) => void;
};

const LOGO_ASSETS: Record<ExperienceItem["logoId"], string> = {
  utu: "/assets/aistudio/University-of-Turku-Finland_efa054c7.png",
  kiit: "/assets/aistudio/KIIT-logo-HD_6fe5601a.webp",
  everest: "/assets/aistudio/040273ac-aca6-402f-95ae-b8b7680d0555_removalai_preview_e35661fb.png",
  lits: "/assets/aistudio/1_a3aa7d21.jpg",
  kritech: "/assets/aistudio/2_74c87e62.jpg",
  therapeace: "/assets/aistudio/2_1df6be82.jpg",
  himalayan: "/assets/aistudio/4_9332f1dc.jpg",
  landmark: "/assets/aistudio/5_3ef56afa.png",
};

type GalleryAlbum = "Moments" | "Finland" | "Events" | "Community";

const GALLERY_PHOTOS: {
  id: number;
  src: string;
  alt: string;
  album: GalleryAlbum;
  file: string;
}[] = [
  {
    id: 1,
    src: "/assets/aistudio/SKD01391.JPG_4eafc836.jpg",
    alt: "Group photo outdoors at night in festive attire",
    album: "Moments",
    file: "SKD01391.JPG",
  },
  {
    id: 2,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__7__a7286ffd.jpeg",
    alt: "Three friends smiling beside a Christmas tree indoors",
    album: "Finland",
    file: "IMG_1146_07.JPEG",
  },
  {
    id: 3,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__5__c4103d8f.jpeg",
    alt: "Ritesh and a friend beside a SINCE AI banner under purple lighting",
    album: "Events",
    file: "SINCE_AI.JPEG",
  },
  {
    id: 4,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__4__744b9ef2.jpeg",
    alt: "Mirror selfie in a charcoal wool coat, blue shirt, and tie",
    album: "Moments",
    file: "IMG_1146_04.JPEG",
  },
  {
    id: 5,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__2__52ab751f.jpeg",
    alt: "Ritesh and a friend in front of a Junction backdrop",
    album: "Events",
    file: "JUNCTION_02.JPEG",
  },
  {
    id: 6,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM_23694c61.jpeg",
    alt: "Portrait outdoors in sunglasses and a brown jacket in front of Feeniks",
    album: "Finland",
    file: "FEENIKS_TURKU.JPEG",
  },
  {
    id: 7,
    src: "/assets/aistudio/DSC03254_cd713e59.jpg",
    alt: "Stage performance under a red spotlight with an umbrella and microphone",
    album: "Events",
    file: "DSC03254.JPG",
  },
  {
    id: 8,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__6__e774e9ea.jpeg",
    alt: "Standing beside EDISS and Nokia banners at Auditorium Sven",
    album: "Events",
    file: "NOKIA_HACK.JPEG",
  },
  {
    id: 9,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__3__78f7cf30.jpeg",
    alt: "Holding a holographic sticker while wearing a JunctionX Turku Volunteer lanyard",
    album: "Events",
    file: "JUNCTIONX_TURKU.JPEG",
  },
  {
    id: 10,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__1__cf581eae.jpeg",
    alt: "Three friends posing around The European Tech Renaissance Junction banner",
    album: "Events",
    file: "JUNCTION_01.JPEG",
  },
  {
    id: 11,
    src: "/assets/aistudio/DSC01332.JPG_6228f108.jpg",
    alt: "Seated auditorium crowd during a campus event",
    album: "Events",
    file: "DSC01332.JPG",
  },
  {
    id: 12,
    src: "/assets/aistudio/WhatsApp_Image_2024-10-14_at_12.27.29_bcbdc444_8cccf67a.jpg",
    alt: "Holding an NSS award certificate outdoors at night in a suit",
    album: "Community",
    file: "NSS_AWARD.JPG",
  },
  {
    id: 13,
    src: "/assets/aistudio/IMG_5802.JPG_c349cc8b.jpg",
    alt: "Receiving an NSS Day certificate on stage",
    album: "Community",
    file: "IMG_5802.JPG",
  },
  {
    id: 15,
    src: "/assets/aistudio/IMG_0868.JPG_f4f0a83c.jpg",
    alt: "Group photo on stage at Happiness Concert 2K23",
    album: "Community",
    file: "IMG_0868.JPG",
  },
];

type FinderSection = {
  id: MacAppId | "recents";
  label: string;
};

const FINDER_SIDEBAR: FinderSection[] = [
  { id: "recents", label: "Desktop" },
  { id: "about", label: "About Me" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "volunteering", label: "Volunteering" },
  { id: "photos", label: "Photos" },
  { id: "cv", label: "CV.pdf" },
];

function FinderView({ onOpenApp }: { onOpenApp: (id: MacAppId) => void }) {
  const [section, setSection] = useState<MacAppId | "recents">("recents");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [history, setHistory] = useState<(MacAppId | "recents")[]>(["recents"]);
  const [histIdx, setHistIdx] = useState(0);

  const navigateTo = (next: MacAppId | "recents") => {
    const trimmed = history.slice(0, histIdx + 1);
    if (trimmed[trimmed.length - 1] !== next) {
      trimmed.push(next);
    }
    setHistory(trimmed);
    setHistIdx(trimmed.length - 1);
    setSection(next);
    setSearch("");
  };

  const goBack = () => {
    if (histIdx > 0) {
      const i = histIdx - 1;
      setHistIdx(i);
      setSection(history[i]);
      setSearch("");
    }
  };

  const goForward = () => {
    if (histIdx < history.length - 1) {
      const i = histIdx + 1;
      setHistIdx(i);
      setSection(history[i]);
      setSearch("");
    }
  };

  const desktopEntries = useMemo(() => {
    const all: { id: MacAppId; name: string; kind: string; meta: string }[] = [
      { id: "education", name: "Education", kind: "Folder", meta: `${EDUCATION_ITEMS.length} degrees` },
      { id: "experience", name: "Experience", kind: "Folder", meta: `${WORK_EXPERIENCE.length} roles` },
      { id: "skills", name: "Skills", kind: "Folder", meta: `${SKILL_GROUPS.length} domains` },
      { id: "projects", name: "Projects", kind: "Folder", meta: `${PROJECTS.length} case studies` },
      { id: "certificates", name: "Certificates", kind: "Folder", meta: `${CERTIFICATIONS.length} verified` },
      { id: "volunteering", name: "Volunteering", kind: "Folder", meta: `${VOLUNTEERING_ITEMS.length} communities` },
      { id: "photos", name: "Photos", kind: "Folder", meta: `${GALLERY_PHOTOS.length} images` },
      { id: "cv", name: "CV.pdf", kind: "PDF Document", meta: "Ritesh Yadav CV" },
      { id: "about", name: "About Me", kind: "Contact Card", meta: "Turku, Finland" },
    ];
    const q = search.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.kind.toLowerCase().includes(q) ||
        e.meta.toLowerCase().includes(q),
    );
  }, [search]);

  const activeLabel = FINDER_SIDEBAR.find((s) => s.id === section)?.label ?? "Desktop";

  return (
    <div className="macos-finder-shell">
      <aside className="macos-finder-sidebar" aria-label="Finder locations">
        <p className="macos-sidebar-heading">Favorites</p>
        {FINDER_SIDEBAR.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`macos-sidebar-item ${section === item.id ? "is-active" : ""}`}
            onClick={() => navigateTo(item.id)}
          >
            <span className="macos-sidebar-icon">
              {item.id === "recents" ? (
                <MacFolderIcon size={16} accent="sky" />
              ) : (
                renderMacIcon(item.id, 16)
              )}
            </span>
            <span className="macos-sidebar-label">{item.label}</span>
          </button>
        ))}
      </aside>

      <div className="macos-finder-main">
        <div className="macos-finder-toolbar">
          <div className="macos-toolbar-nav">
            <button type="button" onClick={goBack} disabled={histIdx === 0} aria-label="Back">
              Back
            </button>
            <button
              type="button"
              onClick={goForward}
              disabled={histIdx >= history.length - 1}
              aria-label="Forward"
            >
              Forward
            </button>
            <span className="macos-finder-crumb">{activeLabel}</span>
          </div>
          <div className="macos-toolbar-right">
            {section === "recents" && (
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter…"
                aria-label="Filter Finder items"
                className="macos-finder-search"
              />
            )}
            <div className="macos-segmented" role="group" aria-label="View mode">
              <button
                type="button"
                className={viewMode === "grid" ? "is-active" : ""}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                className={viewMode === "list" ? "is-active" : ""}
                onClick={() => setViewMode("list")}
              >
                List
              </button>
            </div>
          </div>
        </div>

        <div className="macos-finder-scroll" data-lenis-prevent>
          {section === "recents" ? (
            desktopEntries.length === 0 ? (
              <div className="macos-trash-empty">No folders matching &ldquo;{search}&rdquo;.</div>
            ) : viewMode === "grid" ? (
              <div className="macos-finder-grid">
                {desktopEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="macos-finder-tile"
                    onClick={() => onOpenApp(entry.id)}
                  >
                    <span className="macos-finder-tile-icon">{renderMacIcon(entry.id, 52)}</span>
                    <span className="macos-finder-tile-name">{entry.name}</span>
                    <span className="macos-finder-tile-meta">{entry.meta}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="macos-finder-list">
                <div className="macos-finder-list-head">
                  <span>Name</span>
                  <span>Kind</span>
                  <span>Details</span>
                </div>
                {desktopEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="macos-finder-list-row"
                    onClick={() => onOpenApp(entry.id)}
                  >
                    <span className="macos-row-name">
                      {renderMacIcon(entry.id, 18)}
                      <span>{entry.name}</span>
                    </span>
                    <span className="macos-row-muted">{entry.kind}</span>
                    <span className="macos-row-muted tabular">{entry.meta}</span>
                  </button>
                ))}
              </div>
            )
          ) : (
            <div className="macos-embedded-view">
              <InlineSectionContent id={section} onOpenApp={onOpenApp} />
            </div>
          )}
        </div>

        <div className="macos-finder-status">
          <span>
            {section === "recents" ? `${desktopEntries.length} items` : `Viewing ${activeLabel}`}
          </span>
          {section !== "recents" ? (
            <button
              type="button"
              className="macos-inline-link"
              onClick={() => onOpenApp(section)}
            >
              Open in standalone window
            </button>
          ) : (
            <span>Click any folder to open</span>
          )}
        </div>
      </div>
    </div>
  );
}

function AboutView({ onOpenApp }: { onOpenApp: (id: MacAppId) => void }) {
  return (
    <div className="macos-pane macos-about-pane" data-lenis-prevent>
      <div className="macos-contact-card">
        <img
          src={PROFILE.avatar}
          alt={PROFILE.name}
          className="macos-contact-avatar"
          referrerPolicy="no-referrer"
        />

        <div className="macos-contact-heading">
          <h3>{PROFILE.name}</h3>
          <p>Software, Data &amp; Automation Engineer</p>
        </div>

        <div className="macos-contact-actions" role="group" aria-label="Quick actions">
          <button
            type="button"
            className="macos-contact-action"
            onClick={() => onOpenApp("mail")}
          >
            <span className="macos-contact-action-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3.8 6.5 12 12.6l8.2-6.1" />
              </svg>
            </span>
            <span className="macos-contact-action-label">mail</span>
          </button>

          <button
            type="button"
            className="macos-contact-action"
            onClick={() => onOpenApp("cv")}
          >
            <span className="macos-contact-action-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5" />
              </svg>
            </span>
            <span className="macos-contact-action-label">CV</span>
          </button>

          <a className="macos-contact-action" href={PROFILE.phoneHref}>
            <span className="macos-contact-action-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v2.5a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 1.5h2.5a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.8 9.2a16 16 0 0 0 6 6l1.06-1.06a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="macos-contact-action-label">call</span>
          </a>

          <button
            type="button"
            className="macos-contact-action"
            onClick={() => onOpenApp("notes")}
          >
            <span className="macos-contact-action-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M8 9h8M8 13h8M8 17h5" />
              </svg>
            </span>
            <span className="macos-contact-action-label">notes</span>
          </button>
        </div>

        <hr className="macos-contact-divider" />

        <dl className="macos-contact-details">
          <div>
            <dt>study</dt>
            <dd>University of Turku</dd>
          </div>
          <div>
            <dt>focus</dt>
            <dd>Data Analytics &amp; Automation</dd>
          </div>
          <div>
            <dt>location</dt>
            <dd>Turku, Finland</dd>
          </div>
          <div>
            <dt>languages</dt>
            <dd>English, Finnish, Nepali, Hindi</dd>
          </div>
          <div>
            <dt>email</dt>
            <dd>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </dd>
          </div>
          <div>
            <dt>phone</dt>
            <dd>
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href="https://github.com/riyetesh" target="_blank" rel="noopener noreferrer">
                github.com/riyetesh
              </a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a
                href="https://www.linkedin.com/in/theriteshyadav/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/theriteshyadav
              </a>
            </dd>
          </div>
          <div>
            <dt>Medium</dt>
            <dd>
              <a href={PROFILE.mediumHref} target="_blank" rel="noopener noreferrer">
                medium.com/@riyetesh
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function EducationView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Education</h3>
        <p className="macos-meta-line">
          {EDUCATION_ITEMS.length} institutions · Click any institution to expand
        </p>
      </div>

      <div className="macos-record-list">
        {EDUCATION_ITEMS.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className={`macos-record-row macos-expandable-row ${isOpen ? "is-expanded" : ""}`}
            >
              <button
                type="button"
                className="macos-expand-trigger"
                aria-expanded={isOpen}
                onClick={() => setExpandedId((curr) => (curr === item.id ? null : item.id))}
              >
                <div className="macos-record-logo">
                  <img
                    src={LOGO_ASSETS[item.logoId]}
                    alt={`${item.organization} logo`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="macos-record-body">
                  <div className="macos-record-top">
                    <h4>{item.organization}</h4>
                    <span className="macos-meta-line tabular">{item.period}</span>
                  </div>
                  <p className="macos-record-role">
                    {item.role} · {item.location}
                  </p>
                </div>
                <span className="macos-expand-state">{isOpen ? "Hide" : "Expand"}</span>
              </button>

              {isOpen && (
                <div className="macos-expand-panel">
                  {item.highlight && <p className="macos-record-copy">{item.highlight}</p>}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="macos-bullet-list">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {item.communityBadges && item.communityBadges.length > 0 && (
                    <div className="macos-community-badges">
                      {item.communityBadges.map((badge) => (
                        <span key={badge.label} className="macos-community-chip">
                          <img
                            src={badge.logo}
                            alt=""
                            aria-hidden="true"
                            className={badge.invertOnLight ? "is-inverted" : undefined}
                            referrerPolicy="no-referrer"
                          />
                          <span>{badge.label}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noreferrer" className="macos-btn-ext">
                      Visit website
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function ExperienceView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Work Experience</h3>
        <p className="macos-meta-line">
          {WORK_EXPERIENCE.length} roles · Click any role to expand
        </p>
      </div>

      <div className="macos-record-list">
        {WORK_EXPERIENCE.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className={`macos-record-row macos-expandable-row ${isOpen ? "is-expanded" : ""}`}
            >
              <button
                type="button"
                className="macos-expand-trigger"
                aria-expanded={isOpen}
                onClick={() => setExpandedId((curr) => (curr === item.id ? null : item.id))}
              >
                <div className="macos-record-logo">
                  <img
                    src={LOGO_ASSETS[item.logoId]}
                    alt={`${item.organization} logo`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="macos-record-body">
                  <div className="macos-record-top">
                    <h4>{item.role}</h4>
                    <span className="macos-meta-line tabular">{item.period}</span>
                  </div>
                  <p className="macos-record-role">
                    {item.organization} · {item.location}
                  </p>
                </div>
                <span className="macos-expand-state">{isOpen ? "Hide" : "Expand"}</span>
              </button>

              {isOpen && (
                <div className="macos-expand-panel">
                  <div className="macos-kv-list">
                    <div className="macos-kv-row">
                      <span>Role</span>
                      <span>{item.role}</span>
                    </div>
                    <div className="macos-kv-row">
                      <span>Organization</span>
                      <span>{item.organization}</span>
                    </div>
                    <div className="macos-kv-row">
                      <span>Location</span>
                      <span>{item.location}</span>
                    </div>
                    <div className="macos-kv-row">
                      <span>Timeline</span>
                      <span className="tabular">{item.period}</span>
                    </div>
                  </div>
                  {item.highlight && <p className="macos-record-copy">{item.highlight}</p>}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="macos-bullet-list">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noreferrer" className="macos-btn-ext">
                      Open organization
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

const SKILL_DOMAIN_THEME: Record<
  string,
  { accent: string; softBg: string; border: string; label: string }
> = {
  data: {
    accent: "#0284c7",
    softBg: "linear-gradient(135deg, rgba(14,165,233,0.12), rgba(56,189,248,0.04))",
    border: "rgba(2, 132, 199, 0.2)",
    label: "Data & ML",
  },
  dev: {
    accent: "#059669",
    softBg: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(52,211,153,0.04))",
    border: "rgba(5, 150, 105, 0.2)",
    label: "Software Dev",
  },
  systems: {
    accent: "#d97706",
    softBg: "linear-gradient(135deg, rgba(245,158,11,0.13), rgba(251,191,36,0.04))",
    border: "rgba(217, 119, 6, 0.22)",
    label: "Systems & OT",
  },
  design: {
    accent: "#e11d48",
    softBg: "linear-gradient(135deg, rgba(244,63,94,0.11), rgba(251,113,133,0.04))",
    border: "rgba(225, 29, 72, 0.18)",
    label: "UI & Design",
  },
};

function DomainGlyph({ id }: { id: string }) {
  if (id === "data") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 3 3 5-6" />
      </svg>
    );
  }
  if (id === "dev") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (id === "systems") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  );
}

const SKILL_ICON_BY_NAME: Record<string, string> = Object.fromEntries(
  SKILL_LOGOS.map((item) => [item.name.toLowerCase(), item.src]),
);

function findSkillLogo(label: string): string | null {
  const lower = label.toLowerCase();
  if (SKILL_ICON_BY_NAME[lower]) return SKILL_ICON_BY_NAME[lower];
  if (lower.includes("python")) return SKILL_ICON_BY_NAME["python"];
  if (lower.includes("typescript")) return SKILL_ICON_BY_NAME["typescript"];
  if (lower.includes("javascript")) return SKILL_ICON_BY_NAME["javascript"];
  if (lower.includes("react")) return SKILL_ICON_BY_NAME["react"];
  if (lower.includes("next.js")) return SKILL_ICON_BY_NAME["next.js"];
  if (lower.includes("node")) return SKILL_ICON_BY_NAME["node.js"];
  if (lower.includes("django")) return SKILL_ICON_BY_NAME["django"];
  if (lower.includes("flask")) return SKILL_ICON_BY_NAME["flask"];
  if (lower.includes("pandas")) return SKILL_ICON_BY_NAME["pandas"];
  if (lower.includes("power bi")) return SKILL_ICON_BY_NAME["power bi"];
  if (lower.includes("scikit")) return SKILL_ICON_BY_NAME["scikit-learn"];
  if (lower.includes("tensorflow")) return SKILL_ICON_BY_NAME["tensorflow"];
  if (lower.includes("mysql")) return SKILL_ICON_BY_NAME["mysql"];
  if (lower.includes("postgres")) return SKILL_ICON_BY_NAME["postgresql"];
  if (lower.includes("linux")) return SKILL_ICON_BY_NAME["linux"];
  if (lower.includes("aws")) return SKILL_ICON_BY_NAME["aws"];
  if (lower.includes("git")) return SKILL_ICON_BY_NAME["git"];
  if (lower.includes("java") && !lower.includes("script")) return SKILL_ICON_BY_NAME["java"];
  if (lower.includes("c++") || lower.includes("c / c++")) return SKILL_ICON_BY_NAME["c++"];
  if (lower.includes("figma")) return SKILL_ICON_BY_NAME["figma"];
  if (lower.includes("opencv")) return SKILL_ICON_BY_NAME["opencv"];
  return null;
}

function SkillIcon({ label, accent }: { label: string; accent: string }) {
  const logoSrc = findSkillLogo(label);
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt=""
        className="macos-skill-chip-img"
        referrerPolicy="no-referrer"
      />
    );
  }
  const lower = label.toLowerCase();
  if (lower.includes("sql")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    );
  }
  if (lower.includes("excel") || lower.includes("visualisation")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    );
  }
  if (lower.includes("network")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="19" r="2.5" />
        <circle cx="19" cy="19" r="2.5" />
        <path d="M12 7.5v4.5M12 12l-5.5 5M12 12l5.5 5" />
      </svg>
    );
  }
  if (lower.includes("plc") || lower.includes("scada")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (lower.includes("ui/ux") || lower.includes("prototyp")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    );
  }
  if (lower.includes("seo")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

const PROJECT_ACCENTS: Record<string, { color: string; bg: string }> = {
  marisafe: { color: "#0f766e", bg: "rgba(15, 118, 110, 0.1)" },
  hellodoc: { color: "#0a68e5", bg: "rgba(10, 104, 229, 0.1)" },
  attendsure: { color: "#b45309", bg: "rgba(217, 119, 6, 0.12)" },
};

function SkillsView() {
  const [group, setGroup] = useState<string>("all");
  const groups = useMemo(
    () => (group === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === group)),
    [group],
  );

  const relatedBranches = useMemo(() => {
    if (group === "all") return CAPABILITY_BRANCHES;
    return CAPABILITY_BRANCHES.filter((b) => b.id === group);
  }, [group]);

  const totalSkills = useMemo(
    () => SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0),
    [],
  );

  return (
    <div className="macos-pane macos-skills-pane" data-lenis-prevent>
      <div className="macos-pane-head-row macos-skills-head">
        <div>
          <h3>Skills &amp; Capabilities</h3>
          <p className="macos-meta-line">
            {totalSkills} tools &amp; technologies across {SKILL_GROUPS.length} core domains
          </p>
        </div>
        <div className="macos-segmented macos-skills-tabs" role="tablist" aria-label="Skill domain filter">
          <button
            type="button"
            role="tab"
            aria-selected={group === "all"}
            className={group === "all" ? "is-active" : ""}
            onClick={() => setGroup("all")}
          >
            All
          </button>
          {SKILL_GROUPS.map((g) => {
            const theme = SKILL_DOMAIN_THEME[g.id] ?? SKILL_DOMAIN_THEME.dev;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={group === g.id}
                className={group === g.id ? "is-active" : ""}
                onClick={() => setGroup(g.id)}
              >
                <span
                  className="macos-tab-dot"
                  style={{ background: theme.accent }}
                  aria-hidden="true"
                />
                {g.title.split(" ")[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`macos-skills-grid ${groups.length === 1 ? "is-single" : ""}`}>
        {groups.map((cat) => {
          const theme = SKILL_DOMAIN_THEME[cat.id] ?? SKILL_DOMAIN_THEME.dev;
          return (
            <section
              key={cat.id}
              className="macos-skill-card"
              style={{ borderColor: theme.border, background: theme.softBg }}
            >
              <header className="macos-skill-card-head">
                <span
                  className="macos-skill-domain-icon"
                  style={{ color: theme.accent, borderColor: theme.border }}
                >
                  <DomainGlyph id={cat.id} />
                </span>
                <div className="macos-skill-card-titles">
                  <h4>{cat.title}</h4>
                  <p>{cat.summary}</p>
                </div>
                <span className="macos-skill-count tabular" style={{ color: theme.accent }}>
                  {cat.items.length}
                </span>
              </header>

              <div className="macos-skill-chips">
                {cat.items.map((skill) => (
                  <span key={skill} className="macos-skill-chip">
                    <span className="macos-skill-chip-icon">
                      <SkillIcon label={skill} accent={theme.accent} />
                    </span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="macos-divider-section">
        <div className="macos-applied-head">
          <p className="macos-sidebar-heading">Applied in real projects</p>
          <span className="macos-meta-line">
            {relatedBranches.reduce((sum, b) => sum + b.leaves.length, 0)} capabilities
          </span>
        </div>

        <div className="macos-applied-grid">
          {relatedBranches.flatMap((branch) =>
            branch.leaves.map((leaf) => {
              const theme = SKILL_DOMAIN_THEME[branch.id] ?? SKILL_DOMAIN_THEME.dev;
              return (
                <article key={leaf.id} className="macos-applied-card">
                  <div className="macos-applied-card-top">
                    <span className="macos-skill-chip-icon is-lg">
                      <SkillIcon label={leaf.label} accent={theme.accent} />
                    </span>
                    <div>
                      <strong>{leaf.label}</strong>
                      <p className="macos-applied-uses">{leaf.usedFor.join(" · ")}</p>
                    </div>
                  </div>
                  <div className="macos-applied-projects">
                    {leaf.projects.map((p) => {
                      const pStyle = PROJECT_ACCENTS[p.key] ?? {
                        color: "#1d1d1f",
                        bg: "rgba(15,23,42,0.06)",
                      };
                      return (
                        <div key={`${leaf.id}-${p.key}`} className="macos-applied-proj-row">
                          <span
                            className="macos-proj-mini-tag"
                            style={{ color: pStyle.color, background: pStyle.bg }}
                          >
                            {p.title}
                          </span>
                          <p>{p.note}</p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectHeroVisual({ projectKey, accent }: { projectKey: string; accent: string }) {
  if (projectKey === "marisafe") {
    return (
      <svg viewBox="0 0 480 180" className="macos-proj-visual-svg" aria-hidden="true">
        <defs>
          <linearGradient id="msBg" x1="0" y1="0" x2="480" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
        <rect width="480" height="180" fill="url(#msBg)" />
        <g stroke="rgba(148,163,184,0.16)" strokeWidth="1">
          <line x1="0" y1="45" x2="480" y2="45" />
          <line x1="0" y1="90" x2="480" y2="90" />
          <line x1="0" y1="135" x2="480" y2="135" />
          <line x1="120" y1="0" x2="120" y2="180" />
          <line x1="240" y1="0" x2="240" y2="180" />
          <line x1="360" y1="0" x2="360" y2="180" />
        </g>
        <circle cx="140" cy="90" r="56" fill="rgba(220,38,38,0.08)" stroke="rgba(248,113,113,0.45)" strokeWidth="1.4" />
        <circle cx="140" cy="90" r="34" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="140" y1="90" x2="178" y2="56" stroke="#f87171" strokeWidth="2.2" />
        <circle cx="168" cy="65" r="4.5" fill="#ef4444" />
        <circle cx="118" cy="108" r="3.5" fill="#34d399" />
        <rect x="234" y="34" width="212" height="112" rx="12" fill="rgba(15,23,42,0.72)" stroke="rgba(148,163,184,0.28)" strokeWidth="1.2" />
        <rect x="252" y="52" width="76" height="10" rx="4" fill="#ef4444" opacity="0.92" />
        <rect x="252" y="72" width="166" height="7" rx="3.5" fill="rgba(226,232,240,0.35)" />
        <rect x="252" y="88" width="128" height="7" rx="3.5" fill="rgba(226,232,240,0.24)" />
        <rect x="252" y="112" width="64" height="18" rx="6" fill="#10b981" />
        <rect x="326" y="112" width="74" height="18" rx="6" fill="rgba(248,113,113,0.22)" stroke="#ef4444" strokeWidth="1" />
      </svg>
    );
  }
  if (projectKey === "hellodoc") {
    return (
      <svg viewBox="0 0 480 180" className="macos-proj-visual-svg" aria-hidden="true">
        <defs>
          <linearGradient id="hdBg" x1="0" y1="0" x2="480" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
        </defs>
        <rect width="480" height="180" fill="url(#hdBg)" />
        <path d="M98 90 H182 M298 90 H382" stroke={accent} strokeWidth="2.2" strokeDasharray="5 5" opacity="0.65" />
        <rect x="36" y="48" width="90" height="84" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
        <circle cx="81" cy="84" r="14" fill="rgba(37,99,235,0.14)" />
        <circle cx="81" cy="84" r="5.5" fill={accent} />
        <rect x="55" y="109" width="52" height="7" rx="3.5" fill="#cbd5e1" />
        <rect x="180" y="34" width="120" height="112" rx="18" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.8" />
        <path d="M240 66 v30 M225 81 h30" stroke={accent} strokeWidth="5" strokeLinecap="round" />
        <rect x="202" y="114" width="76" height="9" rx="4.5" fill="rgba(37,99,235,0.28)" />
        <rect x="354" y="48" width="90" height="84" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
        <rect x="372" y="72" width="54" height="8" rx="4" fill={accent} />
        <rect x="372" y="88" width="38" height="8" rx="4" fill="#cbd5e1" />
        <rect x="372" y="104" width="46" height="8" rx="4" fill="#10b981" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 180" className="macos-proj-visual-svg" aria-hidden="true">
      <defs>
        <linearGradient id="asBg" x1="0" y1="0" x2="480" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>
      <rect width="480" height="180" fill="url(#asBg)" />
      <rect x="136" y="22" width="208" height="136" rx="16" fill="#ffffff" stroke="#fcd34d" strokeWidth="1.5" />
      <g stroke={accent} strokeWidth="2.8" fill="none" strokeLinecap="round">
        <path d="M164 46 h20 M164 46 v20" />
        <path d="M316 46 h-20 M316 46 v20" />
        <path d="M164 134 h20 M164 134 v-20" />
        <path d="M316 134 h-20 M316 134 v-20" />
        <rect x="206" y="56" width="68" height="68" rx="8" strokeDasharray="4 4" strokeWidth="2" />
        <circle cx="228" cy="82" r="3.5" fill={accent} stroke="none" />
        <circle cx="252" cy="82" r="3.5" fill={accent} stroke="none" />
        <path d="M226 104 h28" strokeWidth="2.2" />
      </g>
      <rect x="358" y="64" width="84" height="22" rx="7" fill="#ffffff" stroke="#fde68a" strokeWidth="1.4" />
      <circle cx="372" cy="75" r="4" fill="#10b981" />
      <rect x="383" y="72" width="46" height="6" rx="3" fill="#92400e" opacity="0.55" />
    </svg>
  );
}

function ProjectBadgeIcon({ projectKey }: { projectKey: string }) {
  if (projectKey === "marisafe") {
    return (
      <img
        src="/assets/generated/marisafe_brand_logo.jpg"
        alt=""
        className="macos-proj-badge-img"
      />
    );
  }
  const bg = projectKey === "hellodoc" ? "#2563eb" : "#d97706";
  const label = projectKey === "hellodoc" ? "HD" : "AS";
  return (
    <span className="macos-proj-badge-mono" style={{ background: bg }} aria-hidden="true">
      {label}
    </span>
  );
}

function ProjectsView() {
  const [selectedKey, setSelectedKey] = useState<string>(PROJECTS[0].key);
  const [tab, setTab] = useState<"overview" | "demo" | "case">("overview");
  const project = PROJECTS.find((p) => p.key === selectedKey) ?? PROJECTS[0];

  const handleSelectProject = (key: string) => {
    setSelectedKey(key);
  };

  return (
    <div className="macos-finder-shell">
      <aside className="macos-finder-sidebar" aria-label="Projects list">
        <p className="macos-sidebar-heading">Case Studies</p>
        {PROJECTS.map((proj) => (
          <button
            key={proj.key}
            type="button"
            className={`macos-sidebar-item macos-proj-side-item ${selectedKey === proj.key ? "is-active" : ""}`}
            onClick={() => handleSelectProject(proj.key)}
          >
            <span className="macos-proj-side-badge">
              <ProjectBadgeIcon projectKey={proj.key} />
            </span>
            <span className="macos-proj-side-text">
              <span className="macos-sidebar-label">{proj.title}</span>
              <small className="tabular">{proj.year}</small>
            </span>
          </button>
        ))}
      </aside>

      <div className="macos-finder-main">
        <div className="macos-finder-toolbar macos-proj-toolbar">
          <div className="macos-segmented" role="tablist" aria-label="Project details view">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "overview"}
              className={tab === "overview" ? "is-active" : ""}
              onClick={() => setTab("overview")}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "demo"}
              className={tab === "demo" ? "is-active" : ""}
              onClick={() => setTab("demo")}
            >
              Interactive Demo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "case"}
              className={tab === "case" ? "is-active" : ""}
              onClick={() => setTab("case")}
            >
              Case Study
            </button>
          </div>
          {project.live && (
            <a
              href={project.live.href}
              target="_blank"
              rel="noreferrer"
              className="macos-btn-blue"
            >
              {project.live.label}
            </a>
          )}
        </div>

        <div className="macos-pane macos-proj-pane" data-lenis-prevent>
          <div className="macos-proj-visual-frame">
            <ProjectHeroVisual projectKey={project.key} accent={project.accent} />
            <div className="macos-proj-visual-overlay">
              <span className="macos-proj-hero-badge">
                <ProjectBadgeIcon projectKey={project.key} />
              </span>
              <div>
                <h3>{project.title}</h3>
                <p>
                  {project.category} · <span className="tabular">{project.year}</span> · {project.role}
                </p>
              </div>
            </div>
          </div>

          {tab === "overview" && (
            <div className="macos-proj-tab-body">
              <p className="macos-body-copy">{project.brief}</p>

              <div className="macos-proj-action-strip">
                <button
                  type="button"
                  className="macos-btn-blue"
                  onClick={() => setTab("demo")}
                >
                  Launch Interactive Demo
                </button>
                <button
                  type="button"
                  className="macos-btn-neutral"
                  onClick={() => setTab("case")}
                >
                  Read Full Case Study
                </button>
              </div>

              <div className="macos-proj-summary-grid">
                <div className="macos-proj-summary-card">
                  <small>Problem</small>
                  <p>{project.problem}</p>
                </div>
                <div className="macos-proj-summary-card">
                  <small>What I built</small>
                  <p>{project.outcome}</p>
                </div>
              </div>

              <div className="macos-kv-list">
                {project.highlights.map((h) => (
                  <div key={h.label} className="macos-kv-row">
                    <span>{h.label}</span>
                    <span>{h.value}</span>
                  </div>
                ))}
              </div>

              <div className="macos-skill-chips">
                {project.technologies.map((tech) => (
                  <span key={tech} className="macos-skill-chip">
                    <span className="macos-skill-chip-icon">
                      <SkillIcon label={tech} accent={project.accent} />
                    </span>
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {tab === "demo" && (
            <div className="macos-proj-tab-body macos-proj-demo-wrap">
              <ProjectPlayground projectKey={project.key} />
            </div>
          )}

          {tab === "case" && (
            <div className="macos-proj-tab-body">
              <div className="macos-stage-list">
                {project.stages.map((s) => (
                  <div key={s.index} className="macos-stage-row">
                    <span className="macos-stage-idx tabular">{s.index}.</span>
                    <div>
                      <strong>{s.name}</strong>
                      <p className="macos-record-copy">{s.copy}</p>
                      <ul className="macos-bullet-list">
                        {s.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="macos-divider-section">
                <p className="macos-sidebar-heading">Technical Notes</p>
                <div className="macos-kv-list">
                  {project.techDepth.map((td) => (
                    <div key={td.label} className="macos-kv-row">
                      <span>{td.label}</span>
                      <span>{td.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="macos-divider-section">
                <p className="macos-sidebar-heading">Reflections</p>
                <div className="macos-proj-reflections">
                  <div>
                    <small>What I learned</small>
                    <p>{project.learned}</p>
                  </div>
                  <div>
                    <small>What I would change</small>
                    <p>{project.change}</p>
                  </div>
                  <div>
                    <small>Next step</small>
                    <p>{project.next}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CertificatesView() {
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Certifications</h3>
        <p className="macos-meta-line">{CERTIFICATIONS.length} verified credentials</p>
      </div>
      <div className="macos-record-list">
        {CERTIFICATIONS.map((cert) => (
          <article key={cert.title} className="macos-record-row">
            <div className="macos-record-logo">
              <img src={cert.logo} alt={cert.logoAlt} referrerPolicy="no-referrer" />
            </div>
            <div className="macos-record-body">
              <div className="macos-record-top">
                <h4>{cert.title}</h4>
                <span className="macos-meta-line tabular">{cert.period}</span>
              </div>
              <p className="macos-record-role">{cert.issuer}</p>
              <p className="macos-record-copy">{cert.detail}</p>
              <a href={cert.link} target="_blank" rel="noreferrer" className="macos-btn-ext">
                Verify credential
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function VolunteeringView() {
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Leadership &amp; Volunteering</h3>
        <p className="macos-meta-line">{VOLUNTEERING_ITEMS.length} communities across 3 countries</p>
      </div>
      <div className="macos-record-list">
        {VOLUNTEERING_ITEMS.map((item) => (
          <article key={`${item.org}-${item.role}`} className="macos-record-row">
            <div className="macos-record-logo">
              <img
                src={item.logo}
                alt={item.logoAlt}
                className={item.invertOnLight ? "is-inverted" : undefined}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="macos-record-body">
              <div className="macos-record-top">
                <h4>{item.org}</h4>
                <span className="macos-meta-line">{item.location}</span>
              </div>
              <p className="macos-record-role">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

type PhotoCollection = "Library" | "Favorites" | GalleryAlbum;

const PHOTO_ALBUMS: GalleryAlbum[] = ["Finland", "Events", "Community", "Moments"];

function PhotosView() {
  const [collection, setCollection] = useState<PhotoCollection>("Library");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tileSize, setTileSize] = useState(148);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [zoom, setZoom] = useState<number>(1);
  const [rotations, setRotations] = useState<Record<number, number>>({});
  const [infoOpen, setInfoOpen] = useState(false);
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  const visiblePhotos = useMemo(() => {
    if (collection === "Library") return GALLERY_PHOTOS;
    if (collection === "Favorites") return GALLERY_PHOTOS.filter((p) => favorites.includes(p.id));
    return GALLERY_PHOTOS.filter((p) => p.album === collection);
  }, [collection, favorites]);

  const activeIndex = visiblePhotos.findIndex((p) => p.id === activeId);
  const activePhoto = activeIndex >= 0 ? visiblePhotos[activeIndex] : null;
  const activeRotation = activePhoto ? rotations[activePhoto.id] ?? 0 : 0;
  const isActiveFav = activePhoto ? favorites.includes(activePhoto.id) : false;

  const toggleFavorite = (id: number) => {
    setFavorites((curr) => (curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]));
  };

  const rotateActive = () => {
    if (!activePhoto) return;
    setRotations((curr) => ({
      ...curr,
      [activePhoto.id]: ((curr[activePhoto.id] ?? 0) + 90) % 360,
    }));
  };

  const stepPhoto = (delta: number) => {
    if (visiblePhotos.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + delta + visiblePhotos.length) % visiblePhotos.length;
    setActiveId(visiblePhotos[nextIdx].id);
    setZoom(1);
  };

  const selectCollection = (next: PhotoCollection) => {
    setCollection(next);
    setActiveId(null);
    setZoom(1);
    setInfoOpen(false);
  };

  useEffect(() => {
    if (activeId !== null && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeId]);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setZoom(1);
        setActiveId((curr) => {
          const idx = visiblePhotos.findIndex((p) => p.id === curr);
          if (idx < 0 || visiblePhotos.length === 0) return curr;
          return visiblePhotos[(idx + 1) % visiblePhotos.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setZoom(1);
        setActiveId((curr) => {
          const idx = visiblePhotos.findIndex((p) => p.id === curr);
          if (idx < 0 || visiblePhotos.length === 0) return curr;
          return visiblePhotos[(idx - 1 + visiblePhotos.length) % visiblePhotos.length].id;
        });
      } else if (e.key === "Escape") {
        if (infoOpen) {
          setInfoOpen(false);
        } else {
          setActiveId(null);
          setZoom(1);
        }
      } else if (e.key.toLowerCase() === "f") {
        toggleFavorite(activePhoto.id);
      } else if (e.key.toLowerCase() === "i") {
        setInfoOpen((v) => !v);
      } else if (e.key.toLowerCase() === "r") {
        setRotations((curr) => ({
          ...curr,
          [activePhoto.id]: ((curr[activePhoto.id] ?? 0) + 90) % 360,
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePhoto, infoOpen, visiblePhotos]);

  const countFor = (c: PhotoCollection) => {
    if (c === "Library") return GALLERY_PHOTOS.length;
    if (c === "Favorites") return favorites.length;
    return GALLERY_PHOTOS.filter((p) => p.album === c).length;
  };

  return (
    <div className={`macos-photos-app ${sidebarOpen ? "" : "is-sidebar-collapsed"}`}>
      {sidebarOpen && (
        <aside className="macos-photos-sidebar" aria-label="Photos library navigation">
          <div className="macos-photos-side-group">
            <p className="macos-photos-side-heading">Photos</p>
            <button
              type="button"
              className={`macos-photos-side-item ${collection === "Library" ? "is-active" : ""}`}
              onClick={() => selectCollection("Library")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span>Library</span>
              <small className="tabular">{countFor("Library")}</small>
            </button>
            <button
              type="button"
              className={`macos-photos-side-item ${collection === "Favorites" ? "is-active" : ""}`}
              onClick={() => selectCollection("Favorites")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill={collection === "Favorites" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span>Favorites</span>
              <small className="tabular">{countFor("Favorites")}</small>
            </button>
          </div>

          <div className="macos-photos-side-group">
            <p className="macos-photos-side-heading">Albums</p>
            {PHOTO_ALBUMS.map((album) => (
              <button
                key={album}
                type="button"
                className={`macos-photos-side-item ${collection === album ? "is-active" : ""}`}
                onClick={() => selectCollection(album)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="5" width="16" height="14" rx="2" />
                  <path d="M8 2h8" />
                </svg>
                <span>{album}</span>
                <small className="tabular">{countFor(album)}</small>
              </button>
            ))}
          </div>
        </aside>
      )}

      <div className="macos-photos-main">
        <div className="macos-photos-toolbar">
          <div className="macos-photos-tb-left">
            <button
              type="button"
              className={`macos-photos-icon-btn ${sidebarOpen ? "is-toggled" : ""}`}
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2.5" />
                <path d="M9 4v16" />
              </svg>
            </button>

            {activePhoto ? (
              <button
                type="button"
                className="macos-photos-back-btn"
                onClick={() => {
                  setActiveId(null);
                  setZoom(1);
                  setInfoOpen(false);
                }}
                aria-label={`Back to ${collection}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span>{collection}</span>
              </button>
            ) : (
              <span className="macos-photos-tb-title">{collection}</span>
            )}
          </div>

          <div className="macos-photos-tb-center">
            {activePhoto ? (
              <span className="macos-photos-tb-counter tabular">
                {activeIndex + 1} of {visiblePhotos.length}
              </span>
            ) : (
              <div className="macos-photos-zoom-slider" aria-label="Thumbnail size">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                </svg>
                <input
                  type="range"
                  min={96}
                  max={230}
                  step={4}
                  value={tileSize}
                  onChange={(e) => setTileSize(Number(e.target.value))}
                  aria-label="Adjust photo grid thumbnail size"
                />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                </svg>
              </div>
            )}
          </div>

          <div className="macos-photos-tb-right">
            {activePhoto ? (
              <>
                <button
                  type="button"
                  className="macos-photos-icon-btn"
                  onClick={() => setZoom((z) => (z >= 2 ? 1 : Number((z + 0.5).toFixed(1))))}
                  aria-label={zoom >= 2 ? "Reset zoom" : "Zoom in"}
                  title={zoom >= 2 ? "Fit to window" : "Zoom in"}
                >
                  {zoom > 1 ? (
                    <span className="macos-photos-zoom-label tabular">{zoom.toFixed(1)}×</span>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  className={`macos-photos-icon-btn ${isActiveFav ? "is-fav" : ""}`}
                  onClick={() => toggleFavorite(activePhoto.id)}
                  aria-label={isActiveFav ? "Remove from Favorites" : "Add to Favorites"}
                  title={isActiveFav ? "Unfavorite (F)" : "Favorite (F)"}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill={isActiveFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="macos-photos-icon-btn"
                  onClick={rotateActive}
                  aria-label="Rotate photo 90 degrees"
                  title="Rotate (R)"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`macos-photos-icon-btn ${infoOpen ? "is-toggled" : ""}`}
                  onClick={() => setInfoOpen((v) => !v)}
                  aria-label="Toggle photo info"
                  title="Info (I)"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </button>
              </>
            ) : (
              <span className="macos-photos-tb-count tabular">
                {visiblePhotos.length} {visiblePhotos.length === 1 ? "photo" : "photos"}
              </span>
            )}
          </div>
        </div>

        {activePhoto ? (
          <div className="macos-photos-viewer">
            <div className="macos-photos-canvas-wrap">
              <div
                className={`macos-photos-canvas ${zoom > 1 ? "is-zoomed" : ""}`}
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
                data-lenis-prevent
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  style={{
                    transform: `scale(${zoom}) rotate(${activeRotation}deg)`,
                  }}
                />
              </div>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="macos-photos-nav-arrow is-prev"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photo"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="macos-photos-nav-arrow is-next"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photo"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}

              {infoOpen && (
                <aside className="macos-photos-info-panel" aria-label="Photo details">
                  <div className="macos-photos-info-head">
                    <strong>Info</strong>
                    <button
                      type="button"
                      onClick={() => setInfoOpen(false)}
                      aria-label="Close info panel"
                    >
                      ×
                    </button>
                  </div>
                  <p className="macos-photos-info-caption">{activePhoto.alt}</p>
                  <dl className="macos-photos-info-meta">
                    <div>
                      <dt>File</dt>
                      <dd>{activePhoto.file}</dd>
                    </div>
                    <div>
                      <dt>Album</dt>
                      <dd>{activePhoto.album}</dd>
                    </div>
                    <div>
                      <dt>Rotation</dt>
                      <dd className="tabular">{activeRotation}°</dd>
                    </div>
                    <div>
                      <dt>Favorite</dt>
                      <dd>{isActiveFav ? "Yes" : "No"}</dd>
                    </div>
                  </dl>
                </aside>
              )}
            </div>

            <div className="macos-photos-scrubber" role="listbox" aria-label="Photo thumbnails">
              {visiblePhotos.map((item) => {
                const isSelected = item.id === activePhoto.id;
                return (
                  <button
                    key={item.id}
                    ref={isSelected ? activeThumbRef : undefined}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`macos-photos-scrubber-thumb ${isSelected ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setZoom(1);
                    }}
                    aria-label={item.alt}
                  >
                    <img src={item.src} alt="" referrerPolicy="no-referrer" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="macos-photos-grid-scroll" data-lenis-prevent>
            {visiblePhotos.length === 0 ? (
              <div className="macos-photos-empty">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <p>No Favorites Yet</p>
                <span>Open any photo and click the heart icon to save it here.</span>
              </div>
            ) : (
              <>
                <div
                  className="macos-photos-contact-grid"
                  style={{
                    gridTemplateColumns: `repeat(auto-fill, minmax(${tileSize}px, 1fr))`,
                  }}
                >
                  {visiblePhotos.map((photo) => {
                    const isFav = favorites.includes(photo.id);
                    const rot = rotations[photo.id] ?? 0;
                    return (
                      <div key={photo.id} className="macos-photos-cell">
                        <button
                          type="button"
                          className="macos-photos-cell-btn"
                          onClick={() => {
                            setActiveId(photo.id);
                            setZoom(1);
                          }}
                          aria-label={photo.alt}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            style={rot ? { transform: `rotate(${rot}deg)` } : undefined}
                          />
                        </button>
                        <button
                          type="button"
                          className={`macos-photos-cell-fav ${isFav ? "is-fav" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(photo.id);
                          }}
                          aria-label={isFav ? "Remove from Favorites" : "Add to Favorites"}
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>
                <p className="macos-photos-footer-count tabular">
                  {visiblePhotos.length} {visiblePhotos.length === 1 ? "Photo" : "Photos"}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

type NoteEntry = { id: string; title: string; date: string; body: string; pinned?: boolean };

const DEFAULT_NOTES: NoteEntry[] = [
  {
    id: "bio",
    title: "Quick Summary",
    date: "Pinned",
    pinned: true,
    body: "Ritesh Yadav — Software, Data Analytics & Automation Engineer.\nCurrently pursuing M.Sc. Tech in ICT at the University of Turku, Finland (Data Analytics major, Automation Engineering minor).\n\nHighlights:\n• B.Tech CSE at KIIT University, India (8.62/10 CGPA, COMPEX full scholarship)\n• Full-Stack Developer at Kritech Solution & Co-Founder/CTO at Therapeace\n• Languages: English (PTE 90/90), Finnish, Nepali, Hindi\n• Built Marisafe, helloDoc, and Attendsure",
  },
  {
    id: "hiring",
    title: "Hiring Snapshot",
    date: "Recruiter brief",
    body: "Roles I'm excited about:\n• Full-Stack Software Engineer (TypeScript, React, Next.js, Node.js, Python)\n• Data Analytics & ML Engineer (Python, scikit-learn, SQL, visualization)\n• Industrial Automation & OT/Security Software\n\nChecklist:\n☐ Review CV.pdf\n☐ Check Marisafe & helloDoc\n☐ Say hello via Mail\n\nDirect contact: riyetesh@gmail.com | +358 41 589 5146",
  },
  {
    id: "journey",
    title: "Three Countries",
    date: "2020 - 2026",
    body: "Butwal, Nepal → Bhubaneswar, India → Kathmandu, Nepal → Turku, Finland.\n\nEvery move expanded my focus: from school math and Rotaract volunteering, to computer science and ML engineering, to data analytics and industrial automation in Finland.",
  },
  {
    id: "scratchpad",
    title: "Scratchpad",
    date: "Editable",
    body: "Write a quick note, role brief, or interview question here — notes stay saved in your browser.",
  },
];

function loadSavedNotes(): NoteEntry[] {
  if (typeof window === "undefined") return DEFAULT_NOTES;
  try {
    const raw = window.localStorage.getItem("macos-notes-v2");
    if (raw) {
      const parsed = JSON.parse(raw) as NoteEntry[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_NOTES;
}

function NotesView({ onNotify }: { onNotify: (msg: string) => void }) {
  const [notes, setNotes] = useState<NoteEntry[]>(loadSavedNotes);
  const [activeId, setActiveId] = useState<string>(() => loadSavedNotes()[0]?.id ?? "bio");
  const [query, setQuery] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const persist = (next: NoteEntry[]) => {
    setNotes(next);
    try {
      window.localStorage.setItem("macos-notes-v2", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = !q
      ? notes
      : notes.filter(
          (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q),
        );
    return [...filtered].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [notes, query]);

  const current = notes.find((n) => n.id === activeId) ?? visibleNotes[0] ?? notes[0];
  const wordCount = current.body.trim() ? current.body.trim().split(/\s+/).length : 0;

  const taskItems = useMemo(() => {
    const lines = current.body.split("\n");
    const found: { lineIndex: number; done: boolean; label: string }[] = [];
    lines.forEach((line, lineIndex) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("☐ ") || trimmed.startsWith("☑ ")) {
        found.push({
          lineIndex,
          done: trimmed.startsWith("☑ "),
          label: trimmed.slice(2).trim() || "Untitled task",
        });
      }
    });
    return found;
  }, [current.body]);

  const updateBody = (val: string) => {
    persist(
      notes.map((n) =>
        n.id === current.id ? { ...n, body: val, date: n.pinned ? "Pinned" : "Edited" } : n,
      ),
    );
  };

  const updateTitle = (val: string) => {
    persist(notes.map((n) => (n.id === current.id ? { ...n, title: val } : n)));
  };

  const togglePin = (id: string) => {
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    const nextPinned = !target.pinned;
    persist(
      notes.map((n) =>
        n.id === id
          ? { ...n, pinned: nextPinned, date: nextPinned ? "Pinned" : "Edited" }
          : n,
      ),
    );
    onNotify(nextPinned ? "Pinned note" : "Unpinned note");
  };

  const toggleTask = (lineIndex: number) => {
    const lines = current.body.split("\n");
    const target = lines[lineIndex];
    if (typeof target !== "string") return;
    if (target.trimStart().startsWith("☐ ")) {
      lines[lineIndex] = target.replace("☐ ", "☑ ");
    } else if (target.trimStart().startsWith("☑ ")) {
      lines[lineIndex] = target.replace("☑ ", "☐ ");
    }
    updateBody(lines.join("\n"));
  };

  const insertSnippet = (snippet: string) => {
    const ta = textareaRef.current;
    if (!ta) {
      updateBody(`${current.body}${snippet}`);
      return;
    }
    const start = ta.selectionStart ?? current.body.length;
    const end = ta.selectionEnd ?? start;
    const next = current.body.slice(0, start) + snippet + current.body.slice(end);
    updateBody(next);
    window.requestAnimationFrame(() => {
      ta.focus();
      const pos = start + snippet.length;
      ta.setSelectionRange(pos, pos);
    });
  };

  const addNote = () => {
    const id = `note-${Date.now()}`;
    const next: NoteEntry = {
      id,
      title: "Untitled Note",
      date: "Just now",
      body: "",
    };
    persist([next, ...notes]);
    setActiveId(id);
    setQuery("");
  };

  const deleteNote = (id: string) => {
    if (notes.length <= 1) return;
    const remaining = notes.filter((n) => n.id !== id);
    persist(remaining);
    if (activeId === id && remaining[0]) {
      setActiveId(remaining[0].id);
    }
  };

  const copyCurrentNote = () => {
    const text = `${current.title}\n\n${current.body}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    onNotify("Copied note to clipboard");
  };

  const exportCurrentNote = () => {
    const content = `${current.title}\n\n${current.body}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const slug =
      current.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "note";
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.txt`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 400);
    onNotify(`Exported ${slug}.txt`);
  };

  return (
    <div className="macos-finder-shell">
      <aside className="macos-finder-sidebar macos-notes-sidebar" aria-label="Notes list">
        <div className="macos-notes-side-head">
          <p className="macos-sidebar-heading">Notes ({notes.length})</p>
          <button
            type="button"
            className="macos-note-add-btn"
            onClick={addNote}
            aria-label="New note"
            title="New note"
          >
            +
          </button>
        </div>
        <input
          type="search"
          className="macos-notes-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes…"
          aria-label="Search notes"
        />
        <div className="macos-notes-list-scroll" data-lenis-prevent>
          {visibleNotes.length === 0 ? (
            <p className="macos-notes-empty">No matching notes</p>
          ) : (
            visibleNotes.map((note) => (
              <button
                key={note.id}
                type="button"
                className={`macos-note-list-item ${current.id === note.id ? "is-active" : ""}`}
                onClick={() => setActiveId(note.id)}
              >
                <span className="macos-note-item-title-row">
                  <strong>{note.title || "Untitled"}</strong>
                  {note.pinned && (
                    <span className="macos-note-pin-mark" aria-label="Pinned note">
                      Pin
                    </span>
                  )}
                </span>
                <p className="macos-note-snippet">
                  {note.body.replace(/\s+/g, " ").trim().slice(0, 56) || "No content yet"}
                </p>
                <span>{note.date}</span>
              </button>
            ))
          )}
        </div>
      </aside>
      <div className="macos-finder-main macos-notes-editor" data-lenis-prevent>
        <div className="macos-notes-toolbar">
          <div className="macos-notes-format-group">
            <button type="button" onClick={() => insertSnippet("\n• ")} title="Insert bullet">
              Bullet
            </button>
            <button type="button" onClick={() => insertSnippet("\n☐ ")} title="Insert checklist item">
              Task
            </button>
            <button
              type="button"
              onClick={() => insertSnippet("\n──────────────\n")}
              title="Insert divider"
            >
              Rule
            </button>
            <button
              type="button"
              className={current.pinned ? "is-toggled" : ""}
              onClick={() => togglePin(current.id)}
              title={current.pinned ? "Unpin note" : "Pin note"}
            >
              {current.pinned ? "Unpin" : "Pin"}
            </button>
          </div>
          <div className="macos-notes-format-group">
            <button type="button" onClick={exportCurrentNote} title="Download note as .txt">
              Export
            </button>
            <button type="button" onClick={copyCurrentNote} title="Copy note text">
              Copy
            </button>
            {notes.length > 1 && (
              <button
                type="button"
                className="is-danger"
                onClick={() => deleteNote(current.id)}
              >
                Delete
              </button>
            )}
          </div>
        </div>
        {taskItems.length > 0 && (
          <div className="macos-notes-tasks" role="group" aria-label="Interactive checklist">
            {taskItems.map((task) => (
              <button
                key={task.lineIndex}
                type="button"
                className={`macos-notes-task-chip ${task.done ? "is-done" : ""}`}
                onClick={() => toggleTask(task.lineIndex)}
                aria-pressed={task.done}
              >
                <span aria-hidden="true">{task.done ? "☑" : "☐"}</span>
                <span>{task.label}</span>
              </button>
            ))}
          </div>
        )}
        <div className="macos-notes-body-wrap">
          <div className="macos-notes-editor-top">
            <p className="macos-meta-line">
              {current.pinned ? "Pinned · " : `${current.date} · `}Auto-saved locally
            </p>
          </div>
          <input
            className="macos-notes-title-input"
            value={current.title}
            onChange={(e) => updateTitle(e.target.value)}
            aria-label="Note title"
          />
          <textarea
            ref={textareaRef}
            value={current.body}
            onChange={(e) => updateBody(e.target.value)}
            placeholder="Start typing…"
            aria-label={`Edit note ${current.title}`}
          />
        </div>
        <div className="macos-notes-footer tabular">
          <span>
            {wordCount} {wordCount === 1 ? "word" : "words"}
            {taskItems.length > 0
              ? ` · ${taskItems.filter((t) => t.done).length}/${taskItems.length} tasks`
              : ""}
          </span>
          <span>{current.body.length} chars</span>
        </div>
      </div>
    </div>
  );
}

const TERMINAL_COMMANDS = [
  "help",
  "ls",
  "whoami",
  "pwd",
  "date",
  "uname -a",
  "neofetch",
  "languages",
  "cat about.txt",
  "cat contact.txt",
  "cat resume.txt",
  "education",
  "experience",
  "projects",
  "skills",
  "certificates",
  "volunteering",
  "history",
  "echo ",
  "theme ",
  "open ",
  "clear",
];

const TERMINAL_OPEN_TARGETS = [
  "about",
  "education",
  "experience",
  "skills",
  "projects",
  "certificates",
  "volunteering",
  "photos",
  "cv",
  "notes",
  "mail",
  "settings",
  "finder",
  "trash",
  "github",
  "linkedin",
  "medium",
  "whatsapp",
];

const TERMINAL_THEME_TARGETS = ["bigsur", "dusk", "aurora", "light", "dark"];

function TerminalView({
  onOpenApp,
  onChangeWallpaper,
  darkMode,
  onToggleDarkMode,
}: {
  onOpenApp: (id: MacAppId) => void;
  onChangeWallpaper: (wp: MacWallpaperId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}) {
  const [history, setHistory] = useState<string[]>([
    "Last login: Sat Dec 19 on ttys001",
    "Type 'help' for commands, Tab to autocomplete, Ctrl+L to clear.",
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const openUrl = (url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.click();
  };

  const handleAutocomplete = () => {
    const raw = input;
    const lower = raw.toLowerCase();
    if (!lower.trim()) return;

    if (lower.startsWith("open ")) {
      const partial = lower.slice(5).trim();
      const match = TERMINAL_OPEN_TARGETS.find((t) => t.startsWith(partial));
      if (match) setInput(`open ${match}`);
      return;
    }
    if (lower.startsWith("theme ")) {
      const partial = lower.slice(6).trim();
      const match = TERMINAL_THEME_TARGETS.find((t) => t.startsWith(partial));
      if (match) setInput(`theme ${match}`);
      return;
    }
    if (lower.startsWith("cat ")) {
      const partial = lower.slice(4).trim();
      const match = ["about.txt", "contact.txt", "resume.txt"].find((f) => f.startsWith(partial));
      if (match) setInput(`cat ${match}`);
      return;
    }
    const match = TERMINAL_COMMANDS.find((c) => c.startsWith(lower));
    if (match) setInput(match);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 25));
    setHistCursor(-1);

    let out: string[] = [];
    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    if (cmd === "help") {
      out = [
        "Commands: ls, whoami, pwd, date, uname -a, neofetch, languages, history, echo <text>",
        "Files:    cat about.txt | cat contact.txt | cat resume.txt",
        "Profile:  education, experience, projects, skills, certificates, volunteering",
        "Control:  theme <bigsur|dusk|aurora|light|dark>, open <app|github|linkedin|medium|whatsapp>, clear",
      ];
    } else if (cmd === "ls") {
      out = [
        "about.txt   contact.txt   resume.txt   Education/   Experience/   Skills/   Projects/   Photos/   CV.pdf",
      ];
    } else if (cmd === "pwd") {
      out = ["/Users/riteshyadav/Desktop"];
    } else if (cmd === "date") {
      out = [new Date().toString()];
    } else if (cmd === "uname -a" || cmd === "uname") {
      out = ["Darwin ritesh-mac.local 25.0 arm64 — Portfolio Desktop"];
    } else if (cmd === "neofetch" || cmd === "fastfetch") {
      out = [
        "  ritesh@macbook-pro",
        "  ------------------",
        "  Role:       Software, Data Analytics & Automation Engineer",
        "  Location:   Turku, Finland (University of Turku)",
        "  Degree:     M.Sc. Tech ICT · B.Tech CSE (8.62/10)",
        "  Languages:  English (PTE 90/90), Finnish, Nepali, Hindi",
        `  Appearance: ${darkMode ? "Dark Mode" : "Light Mode"}`,
        `  Projects:   ${PROJECTS.length} featured · ${SKILL_GROUPS.length} skill domains`,
      ];
    } else if (cmd === "languages") {
      out = ["English (PTE 90/90)", "Finnish", "Nepali", "Hindi"];
    } else if (cmd === "history") {
      out =
        cmdHistory.length === 0
          ? ["(no prior commands)"]
          : [...cmdHistory].reverse().map((entry, idx) => `  ${idx + 1}  ${entry}`);
    } else if (cmd.startsWith("echo ")) {
      out = [trimmed.slice(5)];
    } else if (cmd === "whoami") {
      out = ["ritesh — Software, Data Analytics & Automation Engineer (Turku, Finland)"];
    } else if (cmd === "cat about.txt") {
      out = [PROFILE.tagline, `Languages: English (PTE 90/90), Finnish, Nepali, Hindi`];
    } else if (cmd === "cat contact.txt") {
      out = [
        `Email:    ${PROFILE.email}`,
        `Phone:    ${PROFILE.phone}`,
        `GitHub:   https://github.com/riyetesh`,
        `LinkedIn: https://www.linkedin.com/in/theriteshyadav/`,
        `Medium:   ${PROFILE.mediumHref}`,
      ];
    } else if (cmd === "cat resume.txt") {
      out = [
        "EDUCATION",
        ...EDUCATION_ITEMS.map((e) => `  • ${e.organization} (${e.period}) — ${e.role}`),
        "EXPERIENCE",
        ...WORK_EXPERIENCE.map((e) => `  • ${e.role} @ ${e.organization} (${e.period})`),
      ];
    } else if (cmd === "education") {
      out = EDUCATION_ITEMS.map((e) => `${e.organization} (${e.period}) — ${e.role}`);
    } else if (cmd === "experience") {
      out = WORK_EXPERIENCE.map(
        (e) => `${e.role} @ ${e.organization} (${e.period})${e.highlight ? ` — ${e.highlight}` : ""}`,
      );
    } else if (cmd === "projects") {
      out = PROJECTS.map((p) => `${p.title} (${p.year}) — ${p.category}`);
    } else if (cmd === "skills") {
      out = SKILL_GROUPS.map((g) => `${g.title}: ${g.items.join(", ")}`);
    } else if (cmd === "certificates") {
      out = CERTIFICATIONS.map((c) => `${c.title} — ${c.issuer} (${c.period})`);
    } else if (cmd === "volunteering") {
      out = VOLUNTEERING_ITEMS.map((v) => `${v.role} @ ${v.org} (${v.location})`);
    } else if (cmd.startsWith("theme ")) {
      const target = cmd.slice(6).trim();
      if (target === "dark") {
        if (!darkMode) onToggleDarkMode();
        out = ["Appearance switched to Dark Mode."];
      } else if (target === "light") {
        if (darkMode) onToggleDarkMode();
        onChangeWallpaper("light");
        out = ["Appearance switched to Light Mode & wallpaper."];
      } else if (target === "bigsur" || target === "dusk" || target === "aurora") {
        onChangeWallpaper(target);
        out = [`Wallpaper switched to ${target}.`];
      } else {
        out = ["Usage: theme <bigsur | dusk | aurora | light | dark>"];
      }
    } else if (cmd.startsWith("open ")) {
      const target = cmd.slice(5).trim().replace(".pdf", "").replace(/\s+/g, "");
      const map: Record<string, MacAppId> = {
        education: "education",
        experience: "experience",
        skills: "skills",
        projects: "projects",
        certificates: "certificates",
        certs: "certificates",
        volunteering: "volunteering",
        photos: "photos",
        gallery: "photos",
        cv: "cv",
        resume: "cv",
        about: "about",
        aboutme: "about",
        notes: "notes",
        mail: "mail",
        settings: "settings",
        finder: "finder",
        trash: "trash",
      };
      const externalMap: Record<string, string> = {
        github: "https://github.com/riyetesh",
        linkedin: "https://www.linkedin.com/in/theriteshyadav/",
        medium: PROFILE.mediumHref,
        whatsapp: PROFILE.whatsappHref,
      };
      if (externalMap[target]) {
        openUrl(externalMap[target]);
        out = [`Opening ${target} (${externalMap[target]})...`];
      } else {
        const match = map[target];
        if (match) {
          onOpenApp(match);
          out = [`Opening ${target}...`];
        } else {
          out = [`open: ${target}: No such app or folder`];
        }
      }
    } else {
      out = [`zsh: command not found: ${trimmed}. Try 'help'.`];
    }

    setHistory((prev) => [...prev, `ritesh@macbook ~ % ${trimmed}`, ...out]);
    window.setTimeout(() => endRef.current?.scrollIntoView({ block: "end" }), 20);
  };

  return (
    <div
      className="macos-terminal-body"
      data-lenis-prevent
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((line, i) => (
        <pre key={`${i}-${line.slice(0, 12)}`} className="macos-terminal-line">
          {line}
        </pre>
      ))}
      <form
        className="macos-terminal-form"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
      >
        <span className="macos-terminal-prompt">ritesh@macbook ~ %</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              handleAutocomplete();
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
              e.preventDefault();
              setHistory([]);
            } else if (e.key === "ArrowUp" && cmdHistory.length > 0) {
              e.preventDefault();
              const next = Math.min(cmdHistory.length - 1, histCursor + 1);
              setHistCursor(next);
              setInput(cmdHistory[next]);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = histCursor - 1;
              if (next < 0) {
                setHistCursor(-1);
                setInput("");
              } else {
                setHistCursor(next);
                setInput(cmdHistory[next]);
              }
            }
          }}
          placeholder="try 'neofetch', 'languages', or Tab"
          aria-label="Terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
      <div ref={endRef} />
    </div>
  );
}

function MailView({ onNotify }: { onNotify: (msg: string) => void }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("Hello from your portfolio");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const presets = [
    "Role Opportunity",
    "Project Collaboration",
    "Quick Question",
  ];

  const resetFeedback = () => {
    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    onNotify(`Copied ${PROFILE.email}`);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const copyDraft = () => {
    const draft = `To: ${PROFILE.email}\nSubject: ${subject}\nFrom: ${name} <${from}>\n\n${body || "Hi Ritesh,"}`;
    navigator.clipboard?.writeText(draft).catch(() => {});
    onNotify("Copied draft message");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setFeedback("");

    const result = await submitWeb3Form({
      name,
      email: from,
      subject,
      message: body,
    });

    if (result.ok) {
      setStatus("success");
      setFeedback(
        "Message sent successfully. Thanks for reaching out — I will reply soon.",
      );
      setName("");
      setFrom("");
      setBody("");
      onNotify("Message sent successfully.");
    } else {
      setStatus("error");
      setFeedback(result.message);
    }
  };

  return (
    <div className="macos-mail-shell" data-lenis-prevent>
      <div className="macos-mail-direct-card">
        <div className="macos-mail-direct-copy">
          <small>Direct Email</small>
          <strong>{PROFILE.email}</strong>
        </div>
        <button type="button" className="macos-btn-blue" onClick={copyEmail}>
          {copiedEmail ? "Copied" : "Copy Email"}
        </button>
      </div>

      <form className="macos-mail-form" onSubmit={handleSubmit}>
        <div className="macos-mail-presets" aria-label="Subject presets">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              className={`macos-mail-preset ${subject === p ? "is-active" : ""}`}
              onClick={() => setSubject(p)}
              disabled={status === "submitting"}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="macos-mail-field">
          <label htmlFor="macos-mail-name">Name:</label>
          <input
            id="macos-mail-name"
            name="name"
            required
            disabled={status === "submitting"}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              resetFeedback();
            }}
            placeholder="Your name"
          />
        </div>
        <div className="macos-mail-field">
          <label htmlFor="macos-mail-from">From:</label>
          <input
            id="macos-mail-from"
            name="email"
            type="email"
            required
            disabled={status === "submitting"}
            value={from}
            onChange={(e) => {
              setFrom(e.target.value);
              resetFeedback();
            }}
            placeholder="you@company.com"
          />
        </div>
        <div className="macos-mail-field">
          <label htmlFor="macos-mail-subject">Subject:</label>
          <input
            id="macos-mail-subject"
            name="subject"
            required
            disabled={status === "submitting"}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
        <textarea
          className="macos-mail-textarea"
          name="message"
          required
          disabled={status === "submitting"}
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            resetFeedback();
          }}
          placeholder="Write your message here — or copy my email above."
          aria-label="Email body"
        />
        {status === "success" && (
          <p className="form-status is-success" role="status" aria-live="polite">
            {feedback}
          </p>
        )}
        {status === "error" && (
          <p className="form-status is-error" role="alert">
            {feedback}
          </p>
        )}
        <div className="macos-mail-foot">
          <button
            type="button"
            className="macos-btn-neutral"
            onClick={copyDraft}
            disabled={status === "submitting"}
          >
            Copy Draft
          </button>
          <button
            type="submit"
            className="macos-btn-blue contact-submit-btn"
            disabled={status === "submitting"}
          >
            {status === "submitting" && (
              <span className="btn-spinner" aria-hidden="true" />
            )}
            <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

/**
 * Renders the user's real CV PDF natively onto HiDPI <canvas> pages using pdf.js.
 * Works cleanly inside Brave Shields & sandboxed iframes (no <iframe src="*.pdf">).
 */
function CvView() {
  const [zoom, setZoom] = useState(100);
  const [pageCount, setPageCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const container = pagesRef.current;
    if (!container) return;

    async function renderRealPdf() {
      setLoading(true);
      setError(null);
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({ url: PROFILE.cvHref });
        const pdf = await loadingTask.promise;
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }

        setPageCount(pdf.numPages);
        const target = pagesRef.current;
        if (!target) {
          void loadingTask.destroy();
          return;
        }
        target.innerHTML = "";

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const baseWidth = Math.min(680, Math.max(300, target.clientWidth - 28));
        const renderWidth = baseWidth * (zoom / 100);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) break;
          const page = await pdf.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const cssScale = renderWidth / unscaledViewport.width;
          const viewport = page.getViewport({ scale: cssScale * dpr });

          const pageWrap = document.createElement("div");
          pageWrap.className = "macos-pdf-page";
          pageWrap.style.width = `${Math.round(renderWidth)}px`;

          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.setAttribute("aria-label", `CV page ${pageNum} of ${pdf.numPages}`);

          pageWrap.appendChild(canvas);
          target.appendChild(pageWrap);

          await page.render({ canvas, viewport }).promise;
          page.cleanup();
        }

        void loadingTask.destroy();
        if (!cancelled) setLoading(false);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not render PDF preview.");
          setLoading(false);
        }
      }
    }

    void renderRealPdf();
    return () => {
      cancelled = true;
    };
  }, [zoom]);

  return (
    <div className="macos-cv-shell">
      <div className="macos-finder-toolbar macos-cv-toolbar">
        <div className="macos-cv-title-group">
          <span className="macos-finder-crumb">Ritesh_Yadav_CV.pdf</span>
          {pageCount > 0 && (
            <span className="macos-cv-page-meta tabular">
              {pageCount} {pageCount === 1 ? "page" : "pages"}
            </span>
          )}
        </div>
        <div className="macos-cv-controls">
          <div className="macos-segmented" role="group" aria-label="Zoom level">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 15))}
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              className="tabular"
              onClick={() => setZoom(100)}
              aria-label="Reset zoom"
            >
              {zoom}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(160, z + 15))}
              aria-label="Zoom in"
            >
              +
            </button>
          </div>
          <a href={PROFILE.cvHref} target="_blank" rel="noreferrer" className="macos-btn-neutral">
            Open PDF
          </a>
          <a href={PROFILE.cvHref} download="Ritesh_Yadav_CV.pdf" className="macos-btn-blue">
            Download
          </a>
        </div>
      </div>

      <div className="macos-cv-canvas" data-lenis-prevent>
        {error ? (
          <div className="macos-pdf-fallback">
            <strong>Preview couldn&rsquo;t render in this browser view.</strong>
            <p>{error}</p>
            <div className="macos-action-row">
              <a href={PROFILE.cvHref} target="_blank" rel="noreferrer" className="macos-btn-blue">
                Open Real CV PDF
              </a>
              <a href={PROFILE.cvHref} download="Ritesh_Yadav_CV.pdf" className="macos-btn-neutral">
                Download CV
              </a>
            </div>
          </div>
        ) : (
          <div className="macos-pdf-stack">
            {loading && pageCount === 0 && (
              <div className="macos-pdf-loading" role="status">
                Loading Ritesh_Yadav_CV.pdf…
              </div>
            )}
            <div ref={pagesRef} className="macos-pdf-pages" />
          </div>
        )}
      </div>
    </div>
  );
}

function MacSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`macos-switch ${checked ? "is-on" : ""}`}
      onClick={onChange}
    >
      <span className="macos-switch-knob" aria-hidden="true" />
    </button>
  );
}

function SettingsView({
  wallpaper,
  onChangeWallpaper,
  darkMode,
  onToggleDarkMode,
  dockMagnify,
  onToggleDockMagnify,
  reduceFx,
  onToggleReduceFx,
  clock24h,
  onToggleClock24h,
}: Pick<
  MacWindowViewProps,
  | "wallpaper"
  | "onChangeWallpaper"
  | "darkMode"
  | "onToggleDarkMode"
  | "dockMagnify"
  | "onToggleDockMagnify"
  | "reduceFx"
  | "onToggleReduceFx"
  | "clock24h"
  | "onToggleClock24h"
>) {
  const wallpapers: { id: MacWallpaperId; name: string; desc: string; swatch: string }[] = [
    {
      id: "dusk",
      name: "Wireframe Dusk",
      desc: "Coral sunset over plum wireframe terrain (default)",
      swatch: "linear-gradient(180deg, #2d1438 0%, #9b3066 52%, #ff7a92 100%)",
    },
    {
      id: "bigsur",
      name: "Big Sur Layers",
      desc: "Fluid colorful macOS layers",
      swatch: `url('${BIG_SUR_WALLPAPER_URL}') center / cover no-repeat`,
    },
    {
      id: "aurora",
      name: "Turku Aurora",
      desc: "Nordic twilight with soft emerald sky bands",
      swatch: "linear-gradient(160deg, #0b162a 0%, #0f4c5c 55%, #2ec4b6 100%)",
    },
    {
      id: "light",
      name: "Porcelain Light",
      desc: "Bright glacier waves matching the portfolio",
      swatch: "linear-gradient(145deg, #f4f7fb 0%, #dce7f7 52%, #b9d1ee 100%)",
    },
  ];

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>System Settings</h3>
        <p className="macos-meta-line">Appearance, wallpaper, dock behavior, and clock format</p>
      </div>

      <p className="macos-sidebar-heading">Appearance</p>
      <div className="macos-appearance-grid">
        <button
          type="button"
          className={`macos-appearance-card ${!darkMode ? "is-active" : ""}`}
          onClick={() => {
            if (darkMode) onToggleDarkMode();
          }}
        >
          <span className="macos-appearance-preview is-light" aria-hidden="true">
            <span className="is-bar" />
            <span className="is-body" />
          </span>
          <strong>Light</strong>
        </button>
        <button
          type="button"
          className={`macos-appearance-card ${darkMode ? "is-active" : ""}`}
          onClick={() => {
            if (!darkMode) onToggleDarkMode();
          }}
        >
          <span className="macos-appearance-preview is-dark" aria-hidden="true">
            <span className="is-bar" />
            <span className="is-body" />
          </span>
          <strong>Dark</strong>
        </button>
      </div>

      <div className="macos-divider-section">
        <p className="macos-sidebar-heading">Wallpaper</p>
        <div className="macos-wp-grid">
          {wallpapers.map((wp) => (
            <button
              key={wp.id}
              type="button"
              className={`macos-wp-card ${wallpaper === wp.id ? "is-active" : ""}`}
              onClick={() => onChangeWallpaper(wp.id)}
            >
              <span className="macos-wp-swatch" style={{ background: wp.swatch }} />
              <strong>{wp.name}</strong>
              <span>{wp.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="macos-divider-section macos-settings-toggles">
        <div className="macos-toggle-row">
          <span>
            <strong>Window Dark Mode</strong>
            <small>Apply dark chrome and surfaces across all macOS apps</small>
          </span>
          <MacSwitch checked={darkMode} onChange={onToggleDarkMode} label="Window Dark Mode" />
        </div>
        <div className="macos-toggle-row">
          <span>
            <strong>Dock Magnification</strong>
            <small>Smoothly enlarge dock icons on pointer hover</small>
          </span>
          <MacSwitch checked={dockMagnify} onChange={onToggleDockMagnify} label="Dock Magnification" />
        </div>
        <div className="macos-toggle-row">
          <span>
            <strong>24-Hour Clock</strong>
            <small>Switch menu bar time between 12-hour and 24-hour display</small>
          </span>
          <MacSwitch checked={clock24h} onChange={onToggleClock24h} label="24-Hour Clock" />
        </div>
        <div className="macos-toggle-row">
          <span>
            <strong>Reduce Motion</strong>
            <small>Minimize window spring animations inside the desktop</small>
          </span>
          <MacSwitch checked={reduceFx} onChange={onToggleReduceFx} label="Reduce Motion" />
        </div>
      </div>
    </div>
  );
}

const TRASH_ITEMS = [
  {
    id: "draft-fig",
    name: "portfolio-draft-v1.fig",
    summary: "Archived layout",
    kind: "Design",
    detail: "Early wireframe experiment replaced by the interactive macOS desktop layout.",
  },
  {
    id: "old-cv",
    name: "old-resume-2023.pdf",
    summary: "Superseded by CV.pdf",
    kind: "Document",
    detail: "Previous resume snapshot before the University of Turku M.Sc. update.",
  },
  {
    id: "unused-css",
    name: "unused-gradient-test.css",
    summary: "Deleted experiment",
    kind: "Style",
    detail: "Experimental backdrop gradient test discarded in favor of the sky horizon footer.",
  },
];

function TrashView({
  trashEmpty,
  onEmptyTrash,
  onRestoreTrash,
  onNotify,
}: {
  trashEmpty: boolean;
  onEmptyTrash: () => void;
  onRestoreTrash: () => void;
  onNotify: (msg: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  const visibleItems = useMemo(
    () => (trashEmpty ? [] : TRASH_ITEMS.filter((item) => !removedIds.includes(item.id))),
    [removedIds, trashEmpty],
  );
  const selectedItem = visibleItems.find((item) => item.id === selectedId) ?? null;

  const handleEmptyAll = () => {
    setSelectedId(null);
    setRemovedIds([]);
    onEmptyTrash();
  };

  const handleRestoreAll = () => {
    setSelectedId(null);
    setRemovedIds([]);
    onRestoreTrash();
  };

  const handleDeleteOne = (id: string, name: string) => {
    const next = [...removedIds, id];
    setRemovedIds(next);
    setSelectedId(null);
    if (next.length >= TRASH_ITEMS.length) {
      onEmptyTrash();
      setRemovedIds([]);
    }
    onNotify(`Removed ${name}`);
  };

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head-row">
        <div>
          <h3>Trash</h3>
          <p className="macos-meta-line">
            {visibleItems.length === 0
              ? "Empty"
              : `${visibleItems.length} archived ${visibleItems.length === 1 ? "draft" : "drafts"} · Click to inspect`}
          </p>
        </div>
        {visibleItems.length === 0 ? (
          <button type="button" className="macos-btn-neutral" onClick={handleRestoreAll}>
            Put Back Drafts
          </button>
        ) : (
          <button type="button" className="macos-btn-danger" onClick={handleEmptyAll}>
            Empty Trash
          </button>
        )}
      </div>
      {visibleItems.length === 0 ? (
        <div className="macos-trash-empty">
          <p>Trash is completely clean.</p>
        </div>
      ) : (
        <>
          <div className="macos-finder-list">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`macos-finder-list-row ${selectedId === item.id ? "is-selected" : ""}`}
                onClick={() => setSelectedId((curr) => (curr === item.id ? null : item.id))}
              >
                <span>{item.name}</span>
                <span className="macos-row-muted">{item.summary}</span>
                <span className="macos-row-muted">{item.kind}</span>
              </button>
            ))}
          </div>
          {selectedItem && (
            <div className="macos-trash-preview">
              <div className="macos-trash-preview-copy">
                <strong>{selectedItem.name}</strong>
                <p>{selectedItem.detail}</p>
              </div>
              <div className="macos-trash-preview-actions">
                <button
                  type="button"
                  className="macos-btn-neutral"
                  onClick={() => {
                    handleDeleteOne(selectedItem.id, selectedItem.name);
                  }}
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function InlineSectionContent({ id, onOpenApp }: { id: MacAppId; onOpenApp: (id: MacAppId) => void }) {
  switch (id) {
    case "about":
      return <AboutView onOpenApp={onOpenApp} />;
    case "education":
      return <EducationView />;
    case "experience":
      return <ExperienceView />;
    case "skills":
      return <SkillsView />;
    case "projects":
      return <ProjectsView />;
    case "certificates":
      return <CertificatesView />;
    case "volunteering":
      return <VolunteeringView />;
    case "photos":
      return <PhotosView />;
    case "cv":
      return <CvView />;
    default:
      return null;
  }
}

export function MacWindowContent(props: MacWindowViewProps) {
  switch (props.appId) {
    case "finder":
      return <FinderView onOpenApp={props.onOpenApp} />;
    case "about":
      return <AboutView onOpenApp={props.onOpenApp} />;
    case "education":
      return <EducationView />;
    case "experience":
      return <ExperienceView />;
    case "skills":
      return <SkillsView />;
    case "projects":
      return <ProjectsView />;
    case "certificates":
      return <CertificatesView />;
    case "volunteering":
      return <VolunteeringView />;
    case "photos":
      return <PhotosView />;
    case "notes":
      return <NotesView onNotify={props.onNotify} />;
    case "terminal":
      return (
        <TerminalView
          onOpenApp={props.onOpenApp}
          onChangeWallpaper={props.onChangeWallpaper}
          darkMode={props.darkMode}
          onToggleDarkMode={props.onToggleDarkMode}
        />
      );
    case "mail":
      return <MailView onNotify={props.onNotify} />;
    case "cv":
      return <CvView />;
    case "settings":
      return (
        <SettingsView
          wallpaper={props.wallpaper}
          onChangeWallpaper={props.onChangeWallpaper}
          darkMode={props.darkMode}
          onToggleDarkMode={props.onToggleDarkMode}
          dockMagnify={props.dockMagnify}
          onToggleDockMagnify={props.onToggleDockMagnify}
          reduceFx={props.reduceFx}
          onToggleReduceFx={props.onToggleReduceFx}
          clock24h={props.clock24h}
          onToggleClock24h={props.onToggleClock24h}
        />
      );
    case "trash":
      return (
        <TrashView
          trashEmpty={props.trashEmpty}
          onEmptyTrash={props.onEmptyTrash}
          onRestoreTrash={props.onRestoreTrash}
          onNotify={props.onNotify}
        />
      );
    default:
      return null;
  }
}
