"use client";

import React, { useMemo, useRef, useState } from "react";
import { CAPABILITY_BRANCHES } from "./capability-data";
import {
  MacFolderIcon,
  MacProjectsAppIcon,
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

export type MacWallpaperId = "dusk" | "aurora" | "light";

export type MacWindowViewProps = {
  appId: MacAppId;
  onOpenApp: (id: MacAppId) => void;
  wallpaper: MacWallpaperId;
  onChangeWallpaper: (wp: MacWallpaperId) => void;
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

const GALLERY_PHOTOS = [
  { id: 1, src: "/gallery/1.jpg", caption: "Campus & community moments" },
  { id: 2, src: "/gallery/2.jpg", caption: "Hackathons & workshops" },
  { id: 3, src: "/gallery/3.jpg", caption: "Life between Nepal, India & Finland" },
  { id: 4, src: "/gallery/4.jpg", caption: "Student leadership & design" },
  { id: 5, src: "/gallery/5.jpg", caption: "Building with peers" },
  { id: 6, src: "/gallery/6.jpg", caption: "Turku chapter" },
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
              ‹
            </button>
            <button
              type="button"
              onClick={goForward}
              disabled={histIdx >= history.length - 1}
              aria-label="Forward"
            >
              ›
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
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Education</h3>
        <p className="macos-meta-line">{EDUCATION_ITEMS.length} institutions · Nepal, India &amp; Finland</p>
      </div>

      <div className="macos-record-list">
        {EDUCATION_ITEMS.map((item) => (
          <article key={item.id} className="macos-record-row">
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
              {item.highlight && <p className="macos-record-copy">{item.highlight}</p>}
              {item.bullets && (
                <ul className="macos-bullet-list">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer" className="macos-inline-link">
                  Visit website ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ExperienceView() {
  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head">
        <h3>Work Experience</h3>
        <p className="macos-meta-line">{WORK_EXPERIENCE.length} roles · Full-stack, Systems &amp; Data R&amp;D</p>
      </div>

      <div className="macos-record-list">
        {WORK_EXPERIENCE.map((item) => (
          <article key={item.id} className="macos-record-row">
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
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer" className="macos-inline-link">
                  Open organization ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SkillsView() {
  const [group, setGroup] = useState<string>("all");
  const groups = useMemo(
    () => (group === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === group)),
    [group],
  );

  const relatedLeaves = useMemo(() => {
    if (group === "all") return CAPABILITY_BRANCHES.flatMap((b) => b.leaves).slice(0, 6);
    const branch = CAPABILITY_BRANCHES.find((b) => b.id === group);
    return branch ? branch.leaves : [];
  }, [group]);

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head-row">
        <div>
          <h3>Skills &amp; Capabilities</h3>
          <p className="macos-meta-line">Across data analytics, full-stack software, OT systems &amp; design</p>
        </div>
        <div className="macos-segmented" role="tablist" aria-label="Skill domain filter">
          <button
            type="button"
            role="tab"
            aria-selected={group === "all"}
            className={group === "all" ? "is-active" : ""}
            onClick={() => setGroup("all")}
          >
            All
          </button>
          {SKILL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={group === g.id}
              className={group === g.id ? "is-active" : ""}
              onClick={() => setGroup(g.id)}
            >
              {g.title.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="macos-skills-grid">
        {groups.map((cat) => (
          <section key={cat.id} className="macos-skill-group">
            <h4>{cat.title}</h4>
            <p className="macos-record-copy">{cat.summary}</p>
            <p className="macos-skill-inline-list">{cat.items.join(" · ")}</p>
          </section>
        ))}
      </div>

      <div className="macos-divider-section">
        <p className="macos-sidebar-heading">Applied in projects</p>
        <div className="macos-applied-list">
          {relatedLeaves.map((leaf) => (
            <div key={leaf.id} className="macos-applied-row">
              <div className="macos-applied-top">
                <strong>{leaf.label}</strong>
                <span className="macos-meta-line">{leaf.usedFor.join(" · ")}</span>
              </div>
              {leaf.projects.map((p) => (
                <p key={`${leaf.id}-${p.key}`} className="macos-record-copy">
                  {p.title}: {p.note}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsView() {
  const [selectedKey, setSelectedKey] = useState<string>(PROJECTS[0].key);
  const project = PROJECTS.find((p) => p.key === selectedKey) ?? PROJECTS[0];

  return (
    <div className="macos-finder-shell">
      <aside className="macos-finder-sidebar" aria-label="Projects list">
        <p className="macos-sidebar-heading">Case Studies</p>
        {PROJECTS.map((proj) => (
          <button
            key={proj.key}
            type="button"
            className={`macos-sidebar-item ${selectedKey === proj.key ? "is-active" : ""}`}
            onClick={() => setSelectedKey(proj.key)}
          >
            <MacProjectsAppIcon size={17} />
            <span className="macos-sidebar-label">{proj.title}</span>
          </button>
        ))}
      </aside>

      <div className="macos-finder-main">
        <div className="macos-pane" data-lenis-prevent>
          <div className="macos-pane-head-row">
            <div>
              <h3>{project.title}</h3>
              <p className="macos-meta-line">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </p>
            </div>
            {project.live && (
              <a
                href={project.live.href}
                target="_blank"
                rel="noreferrer"
                className="macos-btn-blue"
              >
                {project.live.label} ↗
              </a>
            )}
          </div>

          <p className="macos-body-copy">{project.brief}</p>

          <div className="macos-kv-list">
            {project.highlights.map((h) => (
              <div key={h.label} className="macos-kv-row">
                <span>{h.label}</span>
                <span>{h.value}</span>
              </div>
            ))}
            <div className="macos-kv-row">
              <span>Technologies</span>
              <span>{project.technologies.join(" · ")}</span>
            </div>
          </div>

          <div className="macos-divider-section">
            <p className="macos-sidebar-heading">Architecture &amp; Outcome</p>
            <p className="macos-record-copy">{project.outcome}</p>
            <div className="macos-stage-list">
              {project.stages.map((s) => (
                <div key={s.index} className="macos-stage-row">
                  <span className="macos-stage-idx tabular">{s.index}.</span>
                  <div>
                    <strong>{s.name}</strong>
                    <p className="macos-record-copy">{s.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
              <a href={cert.link} target="_blank" rel="noreferrer" className="macos-inline-link">
                Verify credential ↗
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
  const activePhoto = GALLERY_PHOTOS.find((p) => p.id === activeId);

  return (
    <div className="macos-pane" data-lenis-prevent>
      <div className="macos-pane-head-row">
        <div>
          <h3>Photos</h3>
          <p className="macos-meta-line">Library · {GALLERY_PHOTOS.length} moments</p>
        </div>
        {activePhoto && (
          <button type="button" className="macos-btn-neutral" onClick={() => setActiveId(null)}>
            Back to Library
          </button>
        )}
      </div>

      {activePhoto ? (
        <div className="macos-photo-lightbox">
          <img src={activePhoto.src} alt={activePhoto.caption} referrerPolicy="no-referrer" />
          <div className="macos-photo-nav">
            <button
              type="button"
              className="macos-btn-neutral"
              onClick={() =>
                setActiveId(activePhoto.id === 1 ? GALLERY_PHOTOS.length : activePhoto.id - 1)
              }
            >
              ‹ Previous
            </button>
            <p className="macos-meta-line">{activePhoto.caption}</p>
            <button
              type="button"
              className="macos-btn-neutral"
              onClick={() =>
                setActiveId(activePhoto.id === GALLERY_PHOTOS.length ? 1 : activePhoto.id + 1)
              }
            >
              Next ›
            </button>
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
            >
              <img src={photo.src} alt={photo.caption} referrerPolicy="no-referrer" />
              <span>{photo.caption}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type NoteEntry = { id: string; title: string; date: string; body: string };

function NotesView() {
  const [notes, setNotes] = useState<NoteEntry[]>([
    {
      id: "bio",
      title: "Quick Summary",
      date: "Today",
      body: "Ritesh Yadav — Software, Data Analytics & Automation Engineer.\nCurrently pursuing M.Sc. Tech in ICT at the University of Turku, Finland (Data Analytics major, Automation Engineering minor).\n\nHighlights:\n- B.Tech CSE at KIIT University, India (8.62/10 CGPA, COMPEX full scholarship)\n- Full-Stack Developer at Kritech Solution & Co-Founder/CTO at Therapeace\n- PTE Academic: 90/90\n- Built Marisafe, helloDoc, and Attendsure",
    },
    {
      id: "journey",
      title: "Three Countries",
      date: "2020 - 2026",
      body: "Butwal, Nepal -> Bhubaneswar, India -> Kathmandu, Nepal -> Turku, Finland.\n\nEvery move expanded my focus: from school math and Rotaract volunteering, to computer science and ML engineering, to data analytics and industrial automation in Finland.",
    },
    {
      id: "scratchpad",
      title: "Scratchpad",
      date: "Editable",
      body: "Write a quick note or idea here before sending an email...",
    },
  ]);
  const [activeId, setActiveId] = useState("bio");
  const current = notes.find((n) => n.id === activeId) ?? notes[0];

  const updateBody = (val: string) => {
    setNotes((prev) => prev.map((n) => (n.id === current.id ? { ...n, body: val } : n)));
  };

  const updateTitle = (val: string) => {
    setNotes((prev) => prev.map((n) => (n.id === current.id ? { ...n, title: val } : n)));
  };

  const addNote = () => {
    const id = `note-${Date.now()}`;
    const next: NoteEntry = {
      id,
      title: "Untitled Note",
      date: "Just now",
      body: "",
    };
    setNotes((prev) => [next, ...prev]);
    setActiveId(id);
  };

  const deleteNote = (id: string) => {
    if (notes.length <= 1) return;
    setNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== id);
      if (activeId === id && remaining[0]) {
        setActiveId(remaining[0].id);
      }
      return remaining;
    });
  };

  return (
    <div className="macos-finder-shell">
      <aside className="macos-finder-sidebar macos-notes-sidebar" aria-label="Notes list">
        <div className="macos-notes-side-head">
          <p className="macos-sidebar-heading">Notes</p>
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
        {notes.map((note) => (
          <button
            key={note.id}
            type="button"
            className={`macos-note-list-item ${current.id === note.id ? "is-active" : ""}`}
            onClick={() => setActiveId(note.id)}
          >
            <strong>{note.title || "Untitled"}</strong>
            <span>{note.date}</span>
          </button>
        ))}
      </aside>
      <div className="macos-finder-main macos-notes-editor" data-lenis-prevent>
        <div className="macos-notes-editor-top">
          <p className="macos-meta-line">{current.date}</p>
          {notes.length > 1 && (
            <button
              type="button"
              className="macos-inline-link"
              onClick={() => deleteNote(current.id)}
            >
              Delete note
            </button>
          )}
        </div>
        <input
          className="macos-notes-title-input"
          value={current.title}
          onChange={(e) => updateTitle(e.target.value)}
          aria-label="Note title"
        />
        <textarea
          value={current.body}
          onChange={(e) => updateBody(e.target.value)}
          placeholder="Start typing…"
          aria-label={`Edit note ${current.title}`}
        />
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
        "Commands: ls, whoami, pwd, date, uname -a, cat about.txt, education, experience, projects, skills, certificates, volunteering, theme <dusk|aurora|light>, open <app>, clear",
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
      if (target === "dusk" || target === "aurora" || target === "light") {
        onChangeWallpaper(target);
        out = [`Wallpaper switched to ${target}.`];
      } else {
        out = ["Usage: theme <dusk | aurora | light>"];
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

function SafariView() {
  const bookmarks = [
    {
      label: "GitHub",
      host: "github.com/riyetesh",
      url: "https://github.com/riyetesh",
      note: "Source code, repositories, and open-source builds including Attendsure.",
      accent: "#18181b",
    },
    {
      label: "LinkedIn",
      host: "linkedin.com/in/theriteshyadav",
      url: "https://www.linkedin.com/in/theriteshyadav/",
      note: "Career timeline, university updates from Turku, and community leadership.",
      accent: "#0a66c2",
    },
    {
      label: "Medium",
      host: "medium.com/@riyetesh",
      url: "https://medium.com/@riyetesh",
      note: "Technical essays, notes on software engineering, and lessons learned.",
      accent: "#1d1d1f",
    },
    {
      label: "helloDoc",
      host: "hellodoc-lfx5.onrender.com",
      url: "https://hellodoc-lfx5.onrender.com/",
      note: "Live SVM-powered telemedicine app connecting patients, clinicians, and admins.",
      accent: "#2563eb",
    },
    {
      label: "Attendsure",
      host: "github.com/riyetesh/Attendsure",
      url: "https://github.com/riyetesh/Attendsure",
      note: "Offline OpenCV LBPH + Haar Cascade classroom attendance app.",
      accent: "#d97706",
    },
    {
      label: "Therapeace",
      host: "therapeace.framer.ai",
      url: "https://therapeace.framer.ai/",
      note: "Co-founded digital mental wellness platform built as CTO.",
      accent: "#059669",
    },
  ];
  const [selected, setSelected] = useState(bookmarks[0]);

  return (
    <div className="macos-safari-shell">
      <div className="macos-safari-bar">
        <div className="macos-safari-address">{selected.host}</div>
        <a href={selected.url} target="_blank" rel="noreferrer" className="macos-btn-blue">
          Open Site ↗
        </a>
      </div>
      <div className="macos-safari-bookmarks">
        {bookmarks.map((b) => (
          <button
            key={b.label}
            type="button"
            className={selected.label === b.label ? "is-active" : ""}
            onClick={() => setSelected(b)}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="macos-pane macos-safari-start" data-lenis-prevent>
        <div className="macos-safari-feature">
          <span
            className="macos-safari-glyph is-lg"
            style={{ background: selected.accent }}
          >
            {selected.label.slice(0, 1)}
          </span>
          <div>
            <h4>{selected.label}</h4>
            <p className="macos-meta-line">{selected.url}</p>
            <p className="macos-record-copy">{selected.note}</p>
          </div>
          <a href={selected.url} target="_blank" rel="noreferrer" className="macos-btn-blue">
            Visit ↗
          </a>
        </div>

        <p className="macos-sidebar-heading">Favorites</p>
        <div className="macos-safari-grid">
          {bookmarks.map((b) => (
            <button
              key={b.label}
              type="button"
              className={`macos-safari-card ${selected.label === b.label ? "is-active" : ""}`}
              onClick={() => setSelected(b)}
            >
              <span className="macos-safari-glyph" style={{ background: b.accent }}>
                {b.label.slice(0, 1)}
              </span>
              <div>
                <strong>{b.label}</strong>
                <p>{b.host}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MailView({ onNotify }: { onNotify: (msg: string) => void }) {
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("Hello from your macOS portfolio");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${from}\n\n${body}`,
    )}`;
    window.location.href = mailto;
    onNotify("Opening your mail client...");
  };

  return (
    <form className="macos-mail-shell" onSubmit={handleSubmit} data-lenis-prevent>
      <div className="macos-mail-field">
        <span>To:</span>
        <strong>{PROFILE.email}</strong>
      </div>
      <div className="macos-mail-field">
        <label htmlFor="macos-mail-from">From:</label>
        <input
          id="macos-mail-from"
          type="email"
          required
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="you@domain.com"
        />
      </div>
      <div className="macos-mail-field">
        <label htmlFor="macos-mail-subject">Subject:</label>
        <input
          id="macos-mail-subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>
      <textarea
        className="macos-mail-textarea"
        required
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write your message..."
        aria-label="Email body"
      />
      <div className="macos-mail-foot">
        <button
          type="button"
          className="macos-btn-neutral"
          onClick={() => {
            navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
            onNotify(`Copied ${PROFILE.email}`);
          }}
        >
          Copy Email
        </button>
        <button type="submit" className="macos-btn-blue">
          Send Message
        </button>
      </div>
    </form>
  );
}

/**
 * Browser-safe native macOS Preview CV viewer.
 * Avoids <iframe src="...pdf"> which Brave Shields & sandboxed previews block.
 */
function CvView() {
  const [zoom, setZoom] = useState(100);

  return (
    <div className="macos-cv-shell">
      <div className="macos-finder-toolbar macos-cv-toolbar">
        <span className="macos-finder-crumb">Ritesh_Yadav_CV.pdf</span>
        <div className="macos-cv-controls">
          <div className="macos-segmented" role="group" aria-label="Zoom level">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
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
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              aria-label="Zoom in"
            >
              +
            </button>
          </div>
          <a href={PROFILE.cvHref} target="_blank" rel="noreferrer" className="macos-btn-neutral">
            Open PDF ↗
          </a>
          <a href={PROFILE.cvHref} download="Ritesh_Yadav_CV.pdf" className="macos-btn-blue">
            Download
          </a>
        </div>
      </div>

      <div className="macos-cv-canvas" data-lenis-prevent>
        <article
          className="macos-cv-sheet"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
          }}
        >
          <header className="macos-cv-header">
            <div>
              <h1>{PROFILE.name}</h1>
              <p className="macos-cv-headline">{PROFILE.headline}</p>
            </div>
            <div className="macos-cv-contact">
              <span>Turku, Finland</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href={PROFILE.phoneHref} className="tabular">
                {PROFILE.phone}
              </a>
              <span>github.com/riyetesh · linkedin.com/in/theriteshyadav</span>
            </div>
          </header>

          <section className="macos-cv-section">
            <h2>Profile</h2>
            <p>{PROFILE.tagline}</p>
          </section>

          <section className="macos-cv-section">
            <h2>Education</h2>
            {EDUCATION_ITEMS.map((ed) => (
              <div key={ed.id} className="macos-cv-item">
                <div className="macos-cv-item-top">
                  <strong>{ed.organization}</strong>
                  <span className="tabular">{ed.period}</span>
                </div>
                <p className="macos-cv-sub">
                  {ed.role} · {ed.location}
                </p>
                {ed.highlight && <p>{ed.highlight}</p>}
              </div>
            ))}
          </section>

          <section className="macos-cv-section">
            <h2>Experience</h2>
            {WORK_EXPERIENCE.map((job) => (
              <div key={job.id} className="macos-cv-item">
                <div className="macos-cv-item-top">
                  <strong>
                    {job.role} — {job.organization}
                  </strong>
                  <span className="tabular">{job.period}</span>
                </div>
                <p className="macos-cv-sub">{job.location}</p>
              </div>
            ))}
          </section>

          <section className="macos-cv-section">
            <h2>Selected Projects</h2>
            {PROJECTS.map((proj) => (
              <div key={proj.key} className="macos-cv-item">
                <div className="macos-cv-item-top">
                  <strong>
                    {proj.title} · {proj.category}
                  </strong>
                  <span className="tabular">{proj.year}</span>
                </div>
                <p>{proj.brief}</p>
                <p className="macos-cv-sub">{proj.technologies.join(" · ")}</p>
              </div>
            ))}
          </section>

          <section className="macos-cv-section">
            <h2>Skills</h2>
            <div className="macos-cv-skills">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <strong>{g.title}:</strong> {g.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="macos-cv-section">
            <h2>Certifications</h2>
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="macos-cv-item">
                <div className="macos-cv-item-top">
                  <strong>{c.title}</strong>
                  <span className="tabular">{c.period}</span>
                </div>
                <p className="macos-cv-sub">{c.issuer}</p>
              </div>
            ))}
          </section>
        </article>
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
      desc: "Coral sunset over plum wireframe terrain",
      swatch: "linear-gradient(180deg, #2d1438 0%, #9b3066 52%, #ff7a92 100%)",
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
        <p className="macos-meta-line">Personalize wallpaper, dock behavior, and clock format</p>
      </div>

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

      <div className="macos-divider-section macos-settings-toggles">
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
      return <NotesView />;
    case "terminal":
      return <TerminalView onOpenApp={props.onOpenApp} onChangeWallpaper={props.onChangeWallpaper} />;
    case "safari":
      return <SafariView />;
    case "mail":
      return <MailView onNotify={props.onNotify} />;
    case "cv":
      return <CvView />;
    case "settings":
      return (
        <SettingsView
          wallpaper={props.wallpaper}
          onChangeWallpaper={props.onChangeWallpaper}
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
