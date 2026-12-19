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

const GALLERY_PHOTOS: {
  id: number;
  src: string;
  alt: string;
}[] = [
  {
    id: 1,
    src: "/assets/aistudio/SKD01391.JPG_4eafc836.jpg",
    alt: "Group photo outdoors at night in festive attire",
  },
  {
    id: 2,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__7__a7286ffd.jpeg",
    alt: "Three friends smiling beside a Christmas tree indoors",
  },
  {
    id: 3,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__5__c4103d8f.jpeg",
    alt: "Ritesh and a friend beside a SINCE AI banner under purple lighting",
  },
  {
    id: 4,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__4__744b9ef2.jpeg",
    alt: "Mirror selfie in a charcoal wool coat, blue shirt, and tie",
  },
  {
    id: 5,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__2__52ab751f.jpeg",
    alt: "Ritesh and a friend in front of a Junction backdrop",
  },
  {
    id: 6,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM_23694c61.jpeg",
    alt: "Portrait outdoors in sunglasses and a brown jacket in front of Feeniks",
  },
  {
    id: 7,
    src: "/assets/aistudio/DSC03254_cd713e59.jpg",
    alt: "Stage performance under a red spotlight with an umbrella and microphone",
  },
  {
    id: 8,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__6__e774e9ea.jpeg",
    alt: "Standing beside EDISS and Nokia banners at Auditorium Sven",
  },
  {
    id: 9,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__3__78f7cf30.jpeg",
    alt: "Holding a holographic sticker while wearing a JunctionX Turku Volunteer lanyard",
  },
  {
    id: 10,
    src: "/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.46.38_PM__1__cf581eae.jpeg",
    alt: "Three friends posing around The European Tech Renaissance Junction banner",
  },
  {
    id: 11,
    src: "/assets/aistudio/DSC01332.JPG_6228f108.jpg",
    alt: "Seated auditorium crowd during a campus event",
  },
  {
    id: 12,
    src: "/assets/aistudio/WhatsApp_Image_2024-10-14_at_12.27.29_bcbdc444_8cccf67a.jpg",
    alt: "Holding an NSS award certificate outdoors at night in a suit",
  },
  {
    id: 13,
    src: "/assets/aistudio/IMG_5802.JPG_c349cc8b.jpg",
    alt: "Receiving an NSS Day certificate on stage",
  },
  {
    id: 14,
    src: "/assets/aistudio/DSC04821.JPG_51aeea8b.jpg",
    alt: "Volunteering in a classroom wearing an NSS polo",
  },
  {
    id: 15,
    src: "/assets/aistudio/IMG_0868.JPG_f4f0a83c.jpg",
    alt: "Group photo on stage at Happiness Concert 2K23",
  },
  {
    id: 16,
    src: "/assets/aistudio/DSC05052.JPG_a861a410.jpg",
    alt: "NSS School of Computer Engineering volunteers holding a banner in front of a school",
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

function SocialBrandIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key === "linkedin") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  if (key === "github") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    );
  }
  if (key === "medium") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
      </svg>
    );
  }
  if (key === "whatsapp") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.09-1.54A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.18 15.05l-.3-.18-3.02.91.93-2.94-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-2.92 4.3c-.2-.44-.4-.45-.58-.46h-.5c-.18 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.78 2.84 4.39 3.87 2.17.85 2.61.68 3.08.64.47-.04 1.52-.62 1.73-1.22.22-.6.22-1.11.15-1.22-.06-.1-.24-.17-.5-.3-.26-.13-1.52-.75-1.76-.84-.24-.08-.41-.13-.58.13-.17.26-.66.84-.81 1.01-.15.17-.3.19-.56.06-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.28-1.52-1.43-1.78-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.08-.17.04-.32-.02-.45-.06-.13-.56-1.39-.79-1.88z" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const ABOUT_SOCIALS = [
  {
    label: "LinkedIn",
    handle: "in/theriteshyadav",
    href: "https://www.linkedin.com/in/theriteshyadav/",
    accent: "#0a66c2",
    bg: "rgba(10, 102, 194, 0.09)",
    external: true,
  },
  {
    label: "GitHub",
    handle: "@riyetesh",
    href: "https://github.com/riyetesh",
    accent: "#18181b",
    bg: "rgba(24, 24, 27, 0.08)",
    external: true,
  },
  {
    label: "Medium",
    handle: "@riyetesh",
    href: PROFILE.mediumHref,
    accent: "#1d1d1f",
    bg: "rgba(29, 29, 31, 0.07)",
    external: true,
  },
  {
    label: "WhatsApp",
    handle: PROFILE.phone,
    href: PROFILE.whatsappHref,
    accent: "#15803d",
    bg: "rgba(22, 163, 74, 0.1)",
    external: true,
  },
  {
    label: "Email",
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    accent: "#0a68e5",
    bg: "rgba(10, 104, 229, 0.09)",
    external: false,
  },
];

function AboutView({ onOpenApp }: { onOpenApp: (id: MacAppId) => void }) {
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-about-hero">
        <div className="macos-about-avatar-wrap">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="macos-about-avatar"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h3>{PROFILE.name}</h3>
          <p className="macos-about-role">{PROFILE.headline}</p>
          <p className="macos-meta-line">
            <span>Turku, Finland</span>
            <span aria-hidden="true">·</span>
            <span>University of Turku (M.Sc. Tech ICT)</span>
          </p>
          <div className="macos-action-row">
            <button type="button" className="macos-btn-blue" onClick={() => onOpenApp("mail")}>
              Send Email
            </button>
            <button type="button" className="macos-btn-neutral" onClick={() => onOpenApp("cv")}>
              Preview CV.pdf
            </button>
            <a href={PROFILE.cvHref} download="Ritesh_Yadav_CV.pdf" className="macos-btn-neutral">
              Download CV
            </a>
          </div>
        </div>
      </div>

      <p className="macos-body-copy">{PROFILE.tagline}</p>

      <div className="macos-social-section">
        <p className="macos-sidebar-heading">Social &amp; Connect</p>
        <div className="macos-social-grid">
          {ABOUT_SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noreferrer" : undefined}
              className="macos-social-card"
            >
              <span
                className="macos-social-badge"
                style={{ color: social.accent, background: social.bg }}
              >
                <SocialBrandIcon label={social.label} />
              </span>
              <span className="macos-social-text">
                <strong>{social.label}</strong>
                <small>{social.handle}</small>
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="macos-kv-list">
        <div className="macos-kv-row">
          <span>Email</span>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
        <div className="macos-kv-row">
          <span>Phone</span>
          <a href={PROFILE.phoneHref} className="tabular">
            {PROFILE.phone}
          </a>
        </div>
        <div className="macos-kv-row">
          <span>Current Program</span>
          <span>M.Sc. Tech ICT · Data Analytics &amp; Automation Engineering</span>
        </div>
        <div className="macos-kv-row">
          <span>B.Tech Foundation</span>
          <span>KIIT University, India · 8.62/10 CGPA (COMPEX Scholar)</span>
        </div>
        <div className="macos-kv-row">
          <span>Languages</span>
          <span>English (PTE 90/90) · Nepali · Hindi</span>
        </div>
      </div>

      <div className="macos-quick-folders">
        <button type="button" className="macos-quick-card" onClick={() => onOpenApp("education")}>
          <MacFolderIcon size={28} accent="sky" glyph="education" />
          <span>Education</span>
        </button>
        <button type="button" className="macos-quick-card" onClick={() => onOpenApp("experience")}>
          <MacFolderIcon size={28} accent="indigo" glyph="experience" />
          <span>Experience</span>
        </button>
        <button type="button" className="macos-quick-card" onClick={() => onOpenApp("skills")}>
          <MacFolderIcon size={28} accent="teal" glyph="skills" />
          <span>Skills</span>
        </button>
        <button type="button" className="macos-quick-card" onClick={() => onOpenApp("projects")}>
          <MacFolderIcon size={28} accent="blue" glyph="projects" />
          <span>Projects</span>
        </button>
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

function PhotosView() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const activeIndex = GALLERY_PHOTOS.findIndex((p) => p.id === activeId);
  const activePhoto = activeIndex >= 0 ? GALLERY_PHOTOS[activeIndex] : null;

  const stepPhoto = (delta: number) => {
    if (GALLERY_PHOTOS.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    setActiveId(GALLERY_PHOTOS[nextIdx].id);
  };

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepPhoto(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepPhoto(-1);
      } else if (e.key === "Escape") {
        setActiveId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="macos-pane macos-photos-pane" data-lenis-prevent>
      <div className="macos-pane-head-row macos-photos-head">
        <div>
          <h3>Photos</h3>
          <p className="macos-meta-line tabular">{GALLERY_PHOTOS.length} photos</p>
        </div>
        {activePhoto ? (
          <div className="macos-photos-head-actions">
            <span className="macos-photo-counter tabular">
              {activeIndex + 1} / {GALLERY_PHOTOS.length}
            </span>
            <button type="button" className="macos-btn-neutral" onClick={() => setActiveId(null)}>
              Library
            </button>
          </div>
        ) : null}
      </div>

      {activePhoto ? (
        <div className="macos-photo-lightbox">
          <div className="macos-photo-stage">
            <img src={activePhoto.src} alt={activePhoto.alt} referrerPolicy="no-referrer" />
          </div>
          <div className="macos-photo-controls">
            <button
              type="button"
              className="macos-btn-neutral"
              onClick={() => stepPhoto(-1)}
              aria-label="Previous photo"
            >
              Previous
            </button>
            <button
              type="button"
              className="macos-btn-neutral"
              onClick={() => stepPhoto(1)}
              aria-label="Next photo"
            >
              Next
            </button>
          </div>
          <div className="macos-photo-strip" role="listbox" aria-label="Photo thumbnails">
            {GALLERY_PHOTOS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={item.id === activePhoto.id}
                className={`macos-photo-thumb ${item.id === activePhoto.id ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <img src={item.src} alt={item.alt} referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="macos-photos-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="macos-photo-tile"
              onClick={() => setActiveId(photo.id)}
              aria-label={photo.alt}
            >
              <img src={photo.src} alt={photo.alt} referrerPolicy="no-referrer" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type NoteEntry = { id: string; title: string; date: string; body: string };

const DEFAULT_NOTES: NoteEntry[] = [
  {
    id: "bio",
    title: "Quick Summary",
    date: "Pinned",
    body: "Ritesh Yadav — Software, Data Analytics & Automation Engineer.\nCurrently pursuing M.Sc. Tech in ICT at the University of Turku, Finland (Data Analytics major, Automation Engineering minor).\n\nHighlights:\n• B.Tech CSE at KIIT University, India (8.62/10 CGPA, COMPEX full scholarship)\n• Full-Stack Developer at Kritech Solution & Co-Founder/CTO at Therapeace\n• PTE Academic: 90/90\n• Built Marisafe, helloDoc, and Attendsure",
  },
  {
    id: "hiring",
    title: "Hiring Snapshot",
    date: "Recruiter brief",
    body: "Roles I'm excited about:\n• Full-Stack Software Engineer (TypeScript, React, Next.js, Node.js, Python)\n• Data Analytics & ML Engineer (Python, scikit-learn, SQL, visualization)\n• Industrial Automation & OT/Security Software\n\nAvailability: Open to internships, thesis collaborations & part-time/graduate roles in Finland or remote.\nDirect contact: riyetesh@gmail.com | +358 41 589 5146",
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
    if (!q) return notes;
    return notes.filter(
      (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q),
    );
  }, [notes, query]);

  const current = notes.find((n) => n.id === activeId) ?? notes[0];
  const wordCount = current.body.trim() ? current.body.trim().split(/\s+/).length : 0;

  const updateBody = (val: string) => {
    persist(
      notes.map((n) =>
        n.id === current.id ? { ...n, body: val, date: "Edited" } : n,
      ),
    );
  };

  const updateTitle = (val: string) => {
    persist(notes.map((n) => (n.id === current.id ? { ...n, title: val } : n)));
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
                <strong>{note.title || "Untitled"}</strong>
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
          </div>
          <div className="macos-notes-format-group">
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
        <div className="macos-notes-body-wrap">
          <div className="macos-notes-editor-top">
            <p className="macos-meta-line">{current.date} · Auto-saved locally</p>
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
          <span>{wordCount} {wordCount === 1 ? "word" : "words"}</span>
          <span>{current.body.length} chars</span>
        </div>
      </div>
    </div>
  );
}

function TerminalView({
  onOpenApp,
  onChangeWallpaper,
}: {
  onOpenApp: (id: MacAppId) => void;
  onChangeWallpaper: (wp: MacWallpaperId) => void;
}) {
  const [history, setHistory] = useState<string[]>([
    "Last login: Sat Dec 19 on ttys001",
    "Type 'help' to see available commands.",
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 20));
    setHistCursor(-1);

    let out: string[] = [];
    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    if (cmd === "help") {
      out = [
        "Commands: ls, whoami, pwd, date, uname -a, cat about.txt, education, experience, projects, skills, certificates, volunteering, theme <bigsur|dusk|aurora|light>, open <app>, clear",
      ];
    } else if (cmd === "ls") {
      out = [
        "About Me   Education   Experience   Skills   Projects   Certificates   Volunteering   Photos   CV.pdf",
      ];
    } else if (cmd === "pwd") {
      out = ["/Users/riteshyadav/Desktop"];
    } else if (cmd === "date") {
      out = [new Date().toString()];
    } else if (cmd === "uname -a" || cmd === "uname") {
      out = ["Darwin ritesh-mac.local 25.0 arm64 — Portfolio Desktop"];
    } else if (cmd === "whoami") {
      out = ["ritesh — Software, Data Analytics & Automation Engineer (Turku, Finland)"];
    } else if (cmd === "cat about.txt") {
      out = [PROFILE.tagline, `Contact: ${PROFILE.email} | ${PROFILE.phone}`];
    } else if (cmd === "education") {
      out = EDUCATION_ITEMS.map((e) => `${e.organization} (${e.period}) — ${e.role}`);
    } else if (cmd === "experience") {
      out = WORK_EXPERIENCE.map((e) => `${e.role} @ ${e.organization} (${e.period})`);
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
      if (target === "bigsur" || target === "dusk" || target === "aurora" || target === "light") {
        onChangeWallpaper(target);
        out = [`Wallpaper switched to ${target}.`];
      } else {
        out = ["Usage: theme <bigsur | dusk | aurora | light>"];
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
        safari: "safari",
        settings: "settings",
        finder: "finder",
        trash: "trash",
      };
      const match = map[target];
      if (match) {
        onOpenApp(match);
        out = [`Opening ${target}...`];
      } else {
        out = [`open: ${target}: No such app or folder`];
      }
    } else {
      out = [`zsh: command not found: ${trimmed}. Try 'help'.`];
    }

    setHistory((prev) => [...prev, `ritesh@macbook ~ % ${trimmed}`, ...out]);
    window.setTimeout(() => endRef.current?.scrollIntoView({ block: "end" }), 20);
  };

  return (
    <div className="macos-terminal-body" data-lenis-prevent>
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
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && cmdHistory.length > 0) {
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
          placeholder="type 'ls' or 'open projects'"
          aria-label="Terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
      <div ref={endRef} />
    </div>
  );
}

function SafariView({ onNotify }: { onNotify: (msg: string) => void }) {
  const bookmarks = [
    {
      label: "GitHub",
      host: "github.com/riyetesh",
      url: "https://github.com/riyetesh",
      group: "Profiles",
      tag: "Code",
      note: "Source code, repositories, and open-source builds including Attendsure.",
      accent: "#18181b",
    },
    {
      label: "LinkedIn",
      host: "linkedin.com/in/theriteshyadav",
      url: "https://www.linkedin.com/in/theriteshyadav/",
      group: "Profiles",
      tag: "Career",
      note: "Career timeline, university updates from Turku, and community leadership.",
      accent: "#0a66c2",
    },
    {
      label: "Medium",
      host: "medium.com/@riyetesh",
      url: "https://medium.com/@riyetesh",
      group: "Writing",
      tag: "Essays",
      note: "Technical essays, notes on software engineering, and lessons learned.",
      accent: "#27272a",
    },
    {
      label: "helloDoc",
      host: "hellodoc-lfx5.onrender.com",
      url: "https://hellodoc-lfx5.onrender.com/",
      group: "Live Projects",
      tag: "Live App",
      note: "Live SVM-powered telemedicine app connecting patients, clinicians, and admins.",
      accent: "#2563eb",
    },
    {
      label: "Attendsure",
      host: "github.com/riyetesh/Attendsure",
      url: "https://github.com/riyetesh/Attendsure",
      group: "Live Projects",
      tag: "Repo",
      note: "Offline OpenCV LBPH + Haar Cascade classroom attendance app.",
      accent: "#d97706",
    },
    {
      label: "Therapeace",
      host: "therapeace.framer.ai",
      url: "https://therapeace.framer.ai/",
      group: "Live Projects",
      tag: "Product",
      note: "Co-founded digital mental wellness platform built as CTO.",
      accent: "#059669",
    },
  ];
  const [history, setHistory] = useState<string[]>(["GitHub"]);
  const [histIdx, setHistIdx] = useState(0);
  const [reloading, setReloading] = useState(false);

  const selectedLabel = history[histIdx] ?? bookmarks[0].label;
  const selected = bookmarks.find((b) => b.label === selectedLabel) ?? bookmarks[0];

  const openBookmark = (label: string) => {
    if (label === selected.label) return;
    const next = history.slice(0, histIdx + 1);
    next.push(label);
    setHistory(next);
    setHistIdx(next.length - 1);
  };

  const goBack = () => {
    if (histIdx > 0) setHistIdx(histIdx - 1);
  };

  const goForward = () => {
    if (histIdx < history.length - 1) setHistIdx(histIdx + 1);
  };

  const handleReload = () => {
    setReloading(true);
    window.setTimeout(() => setReloading(false), 380);
  };

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(selected.url).catch(() => {});
    onNotify(`Copied ${selected.host}`);
  };

  const grouped = ["Profiles", "Live Projects", "Writing"].map((group) => ({
    group,
    items: bookmarks.filter((b) => b.group === group),
  }));

  return (
    <div className="macos-safari-shell">
      <div className="macos-safari-bar">
        <div className="macos-nav-arrows" role="group" aria-label="Browser navigation">
          <button
            type="button"
            disabled={histIdx === 0}
            onClick={goBack}
            aria-label="Back"
          >
            Back
          </button>
          <button
            type="button"
            disabled={histIdx >= history.length - 1}
            onClick={goForward}
            aria-label="Forward"
          >
            Forward
          </button>
        </div>
        <div className="macos-safari-address">
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="macos-safari-lock"
          >
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="macos-safari-host">{selected.host}</span>
          <button
            type="button"
            className="macos-safari-addr-btn"
            onClick={handleCopyUrl}
            title="Copy URL"
            aria-label="Copy URL"
          >
            Copy
          </button>
          <button
            type="button"
            className={`macos-safari-addr-btn ${reloading ? "is-spin" : ""}`}
            onClick={handleReload}
            title="Reload preview"
            aria-label="Reload preview"
          >
            Reload
          </button>
        </div>
        <a href={selected.url} target="_blank" rel="noreferrer" className="macos-btn-blue">
          Open Site
        </a>
      </div>
      <div className="macos-safari-bookmarks">
        {bookmarks.map((b) => (
          <button
            key={b.label}
            type="button"
            className={selected.label === b.label ? "is-active" : ""}
            onClick={() => openBookmark(b.label)}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="macos-pane macos-safari-start" data-lenis-prevent>
        <div className={`macos-safari-feature ${reloading ? "is-reloading" : ""}`}>
          <span
            className="macos-safari-glyph is-lg"
            style={{ background: selected.accent }}
          >
            {selected.label.slice(0, 1)}
          </span>
          <div className="macos-safari-feature-copy">
            <div className="macos-safari-feature-head">
              <h4>{selected.label}</h4>
              <span className="macos-safari-tag">{selected.tag}</span>
            </div>
            <p className="macos-meta-line">{selected.url}</p>
            <p className="macos-record-copy">{selected.note}</p>
          </div>
          <a href={selected.url} target="_blank" rel="noreferrer" className="macos-btn-blue">
            Visit
          </a>
        </div>

        {grouped.map((section) => (
          <div key={section.group} className="macos-safari-group">
            <p className="macos-sidebar-heading">{section.group}</p>
            <div className="macos-safari-grid">
              {section.items.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  className={`macos-safari-card ${selected.label === b.label ? "is-active" : ""}`}
                  onClick={() => openBookmark(b.label)}
                >
                  <span className="macos-safari-glyph" style={{ background: b.accent }}>
                    {b.label.slice(0, 1)}
                  </span>
                  <div className="macos-safari-card-copy">
                    <strong>{b.label}</strong>
                    <p>{b.host}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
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

function TrashView({
  trashEmpty,
  onEmptyTrash,
  onRestoreTrash,
}: {
  trashEmpty: boolean;
  onEmptyTrash: () => void;
  onRestoreTrash: () => void;
}) {
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head-row">
        <div>
          <h3>Trash</h3>
          <p className="macos-meta-line">{trashEmpty ? "Empty" : "3 archived drafts"}</p>
        </div>
        {trashEmpty ? (
          <button type="button" className="macos-btn-neutral" onClick={onRestoreTrash}>
            Put Back Drafts
          </button>
        ) : (
          <button type="button" className="macos-btn-danger" onClick={onEmptyTrash}>
            Empty Trash
          </button>
        )}
      </div>
      {trashEmpty ? (
        <div className="macos-trash-empty">
          <p>Trash is completely clean.</p>
        </div>
      ) : (
        <div className="macos-finder-list">
          <div className="macos-finder-list-row is-static">
            <span>portfolio-draft-v1.fig</span>
            <span className="macos-row-muted">Archived layout</span>
            <span className="macos-row-muted">Design</span>
          </div>
          <div className="macos-finder-list-row is-static">
            <span>old-resume-2023.pdf</span>
            <span className="macos-row-muted">Superseded by CV.pdf</span>
            <span className="macos-row-muted">Document</span>
          </div>
          <div className="macos-finder-list-row is-static">
            <span>unused-gradient-test.css</span>
            <span className="macos-row-muted">Deleted experiment</span>
            <span className="macos-row-muted">Style</span>
          </div>
        </div>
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
      return <TerminalView onOpenApp={props.onOpenApp} onChangeWallpaper={props.onChangeWallpaper} />;
    case "safari":
      return <SafariView onNotify={props.onNotify} />;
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
        />
      );
    default:
      return null;
  }
}
