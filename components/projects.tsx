"use client";

import React, { useEffect, useRef, useState } from "react";
import { playTapSfx } from "./arcade-sound";
import { PROJECTS, type Project } from "./portfolio-data";
import { ProjectPlayground } from "./project-playground";

const STAGE_STEPS = [
  "Problem framed",
  "Research",
  "Architecture",
  "Interface design",
  "Implementation",
  "Testing",
  "Launch",
] as const;

type FilterId = "all" | "ai" | "safety";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All (3)" },
  { id: "safety", label: "OT & Safety" },
  { id: "ai", label: "AI & Vision" },
];

function matchesFilter(project: Project, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "safety") return project.key === "marisafe";
  return project.key === "hellodoc" || project.key === "attendsure";
}

function ProjectVisual({ project }: { project: Project }) {
  const a = project.accent;
  if (project.key === "marisafe") {
    return (
      <svg viewBox="0 0 480 270" className="proj-svg" aria-hidden="true">
        <rect width="480" height="270" fill="#f8fafc" />
        <g stroke="#e2e8f0" strokeWidth="1">
          <line x1="0" y1="68" x2="480" y2="68" />
          <line x1="0" y1="135" x2="480" y2="135" />
          <line x1="0" y1="202" x2="480" y2="202" />
        </g>
        <circle cx="150" cy="135" r="70" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="150" cy="135" r="44" fill="none" stroke={a} strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="150" y1="135" x2="196" y2="96" stroke={a} strokeWidth="2.5" />
        <circle cx="185" cy="105" r="5" fill={a} />
        <rect x="252" y="66" width="176" height="138" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="272" y="88" width="76" height="12" rx="4" fill={a} opacity="0.9" />
        <rect x="272" y="114" width="134" height="10" rx="4" fill="#e2e8f0" />
        <rect x="272" y="134" width="106" height="10" rx="4" fill="#e2e8f0" />
        <rect x="272" y="162" width="58" height="18" rx="6" fill="#10b981" />
      </svg>
    );
  }
  if (project.key === "hellodoc") {
    return (
      <svg viewBox="0 0 480 270" className="proj-svg" aria-hidden="true">
        <rect width="480" height="270" fill="#f0f7ff" />
        <path d="M72 135 H176 M304 135 H408" stroke={a} strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
        <rect x="46" y="92" width="88" height="86" rx="14" fill="#fff" stroke="#dbeafe" strokeWidth="1.5" />
        <circle cx="90" cy="135" r="14" fill={a} opacity="0.16" />
        <circle cx="90" cy="135" r="6" fill={a} />
        <rect x="176" y="72" width="128" height="126" rx="18" fill="#fff" stroke="#bfdbfe" strokeWidth="1.5" />
        <path d="M240 108 v32 M224 124 h32" stroke={a} strokeWidth="4.5" strokeLinecap="round" />
        <rect x="200" y="162" width="80" height="10" rx="5" fill={a} opacity="0.3" />
        <rect x="346" y="92" width="88" height="86" rx="14" fill="#fff" stroke="#dbeafe" strokeWidth="1.5" />
        <rect x="366" y="120" width="48" height="9" rx="4" fill={a} />
        <rect x="366" y="139" width="34" height="9" rx="4" fill="#cbd5e1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 270" className="proj-svg" aria-hidden="true">
      <rect width="480" height="270" fill="#fffbeb" />
      <rect x="128" y="48" width="224" height="174" rx="18" fill="#ffffff" stroke="#fde68a" strokeWidth="1.5" />
      <g stroke={a} strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M158 76 h22 M158 76 v22" />
        <path d="M322 76 h-22 M322 76 v22" />
        <path d="M158 194 h22 M158 194 v-22" />
        <path d="M322 194 h-22 M322 194 v-22" />
        <rect x="204" y="96" width="72" height="78" rx="8" strokeDasharray="4 4" />
        <circle cx="226" cy="126" r="4" fill={a} stroke="none" />
        <circle cx="254" cy="126" r="4" fill={a} stroke="none" />
        <path d="M224 150 h32" />
      </g>
    </svg>
  );
}

function CaseStudyModal({
  project,
  attachedVideoUrl,
  onAttachVideo,
  onClose,
  onGotoProject,
}: {
  project: Project;
  attachedVideoUrl?: string;
  onAttachVideo: (projectKey: string, url: string) => void;
  onClose: () => void;
  onGotoProject: (delta: number) => void;
}) {
  const [mediaTab, setMediaTab] = useState<"video" | "demo">("video");
  const [activeStage, setActiveStage] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const videoSrc = attachedVideoUrl || project.video?.src;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timeline = timelineRef.current;
    let frame = 0;
    const onScroll = () => {
      if (frame || !timeline) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!timeline) return;
        const children = Array.from(timeline.children) as HTMLElement[];
        const center = timeline.scrollLeft + timeline.clientWidth / 2;
        let nearest = 0;
        let best = Infinity;
        children.forEach((child, i) => {
          const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
          if (dist < best) {
            best = dist;
            nearest = i;
          }
        });
        setActiveStage(nearest);
      });
    };
    timeline?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      timeline?.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onClose]);

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onAttachVideo(project.key, objectUrl);
  };

  return (
    <div
      className="case-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div className="case-sheet" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="case-close"
          onClick={onClose}
          aria-label="Close case study"
        >
          ×
        </button>

        <header className="case-hero">
          <p className="case-kicker">
            {project.year} <span aria-hidden="true">·</span> {project.category}{" "}
            <span aria-hidden="true">·</span> {project.role}
          </p>
          <div className="case-title-row">
            <div className="case-logo-badge">
              <img
                src={project.logo}
                alt={project.logoAlt}
                className="case-logo-img"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2>{project.title}</h2>
          </div>
          <p className="case-tagline">{project.tagline}</p>

          <div className="case-summary-grid">
            <div>
              <small>Problem</small>
              <p>{project.problem}</p>
            </div>
            <div>
              <small>What I built</small>
              <p>{project.outcome}</p>
            </div>
            <div>
              <small>My focus</small>
              <p>{project.contribution}</p>
            </div>
          </div>

          <div className="case-meta-links">
            <span className="case-stack-line">
              {project.technologies.join(" · ")}
            </span>
            {project.live && (
              <a
                href={project.live.href}
                target="_blank"
                rel="noreferrer"
                className="apple-btn-primary-sm"
              >
                Open {project.live.label}
              </a>
            )}
          </div>
        </header>

        <div className="case-body">
          <div className="video-stage">
            <div className="video-stage-head">
              <div className="filter-bar" role="tablist" aria-label="Project showcase mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === "video"}
                  className={`filter-tab${mediaTab === "video" ? " active" : ""}`}
                  onClick={() => {
                    playTapSfx();
                    setMediaTab("video");
                  }}
                >
                  Video Walkthrough
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === "demo"}
                  className={`filter-tab${mediaTab === "demo" ? " active" : ""}`}
                  onClick={() => {
                    playTapSfx();
                    setMediaTab("demo");
                  }}
                >
                  Interactive Demo
                </button>
              </div>

              <div className="video-upload-control">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="sr-only"
                  onChange={handleVideoFileChange}
                />
                <button
                  type="button"
                  className="apple-btn-inline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {videoSrc ? "Replace Video" : "Attach Video (.mp4)"}
                </button>
              </div>
            </div>

            {mediaTab === "video" ? (
              videoSrc ? (
                <div className="video-player-frame">
                  <video
                    key={videoSrc}
                    src={videoSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="video-player"
                  />
                </div>
              ) : (
                <div className="video-empty-theater">
                  <ProjectVisual project={project} />
                  <div className="video-theater-overlay">
                    <div className="video-theater-copy">
                      <b>Video walkthrough</b>
                      <p>
                        Attach a local MP4/WebM demo video or switch to the Interactive Demo tab to try {project.title}.
                      </p>
                    </div>
                    <div className="video-theater-actions">
                      <button
                        type="button"
                        className="apple-btn-primary-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Load Video
                      </button>
                      <button
                        type="button"
                        className="apple-btn-secondary-sm"
                        onClick={() => {
                          playTapSfx();
                          setMediaTab("demo");
                        }}
                      >
                        Try Interactive Demo
                      </button>
                    </div>
                  </div>
                </div>
              )
            ) : (
              <ProjectPlayground projectKey={project.key} />
            )}
          </div>

          <div className="collapsible-section">
            <button
              type="button"
              className="collapsible-trigger"
              aria-expanded={detailsOpen}
              onClick={() => {
                playTapSfx();
                setDetailsOpen((v) => !v);
              }}
            >
              <span>Architecture &amp; Notes</span>
              <span className="collapsible-state">{detailsOpen ? "Collapse" : "Read all"}</span>
            </button>

            {detailsOpen && (
              <div className="case-deep-dive">
                <div className="case-section">
                  <div className="case-section-head">
                    <h3>Build Stages</h3>
                    <span className="tabular">
                      {String(activeStage + 1).padStart(2, "0")} /{" "}
                      {String(project.stages.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="case-timeline" ref={timelineRef}>
                    {project.stages.map((stage, i) => (
                      <article
                        key={stage.name}
                        className={`case-stage${i === activeStage ? " active" : ""}`}
                      >
                        <span className="case-stage-idx">{stage.index}</span>
                        <h4>{stage.name}</h4>
                        <p>{stage.copy}</p>
                        <ul>
                          {stage.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="case-section">
                  <h3>What I Owned</h3>
                  <div className="case-contrib-grid">
                    {[
                      { label: "Designed", items: project.designed },
                      { label: "Developed", items: project.developed },
                      { label: "Researched", items: project.researched },
                      { label: "Managed", items: project.managed },
                    ]
                      .filter((c) => c.items.length > 0)
                      .map((col) => (
                        <div key={col.label} className="case-contrib-col">
                          <b>{col.label}</b>
                          <ul>
                            {col.items.map((entry) => (
                              <li key={entry}>{entry}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="case-section">
                  <button
                    type="button"
                    className="apple-btn-secondary-sm"
                    onClick={() => {
                      playTapSfx();
                      setTechOpen((v) => !v);
                    }}
                    aria-expanded={techOpen}
                  >
                    {techOpen ? "Hide Technical Notes" : "Show Technical Notes"}
                  </button>
                  {techOpen && (
                    <dl className="case-tech-grid">
                      {project.techDepth.map((row) => (
                        <div key={row.label}>
                          <dt>{row.label}</dt>
                          <dd>{row.detail}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                <div className="case-section">
                  <h3>Reflections</h3>
                  <div className="case-learnings">
                    <div>
                      <b>What I learned</b>
                      <p>{project.learned}</p>
                    </div>
                    <div>
                      <b>What I would change</b>
                      <p>{project.change}</p>
                    </div>
                    <div>
                      <b>Next step</b>
                      <p>{project.next}</p>
                    </div>
                  </div>
                  <ol className="case-process-line">
                    {STAGE_STEPS.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>

          <nav className="case-nav">
            <button type="button" className="apple-btn-secondary-sm" onClick={() => onGotoProject(-1)}>
              Previous
            </button>
            <button type="button" className="apple-btn-ghost" onClick={onClose}>
              Close
            </button>
            <button type="button" className="apple-btn-secondary-sm" onClick={() => onGotoProject(1)}>
              Next
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}

export function Projects({
  selectedProjectKey,
  onSelectProject,
  visitedPipes,
}: {
  selectedProjectKey: string | null;
  onSelectProject: (key: string | null) => void;
  visitedPipes: string[];
}) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [attachedVideos, setAttachedVideos] = useState<Record<string, string>>({});

  const projectIndex = selectedProjectKey
    ? PROJECTS.findIndex((p) => p.key === selectedProjectKey)
    : -1;
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  const filtered = PROJECTS.filter((p) => matchesFilter(p, filter));

  const gotoProject = (delta: number) => {
    if (projectIndex < 0) return;
    playTapSfx();
    const nextIdx = (projectIndex + delta + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx].key);
  };

  const handleAttachVideo = (projectKey: string, url: string) => {
    setAttachedVideos((prev) => ({ ...prev, [projectKey]: url }));
  };

  return (
    <section id="projects" className="section-block" aria-label="Selected projects">
      <div className="section-header-row">
        <div>
          <p className="section-kicker">02. Selected Work</p>
          <h2 className="section-title">What I&apos;ve built.</h2>
          <p className="section-lead">
            Open any project for its video walkthrough, live demo, or architecture notes.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-tab${filter === f.id ? " active" : ""}`}
              onClick={() => {
                playTapSfx();
                setFilter(f.id);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-bento">
        {filtered.map((item, idx) => {
          const isVisited = visitedPipes.includes(item.key);
          const hasVideo = Boolean(attachedVideos[item.key] || item.video?.src);
          const isWide = idx === 0 && filter === "all";
          return (
            <button
              key={item.key}
              type="button"
              className={`project-card${isWide ? " project-card-featured" : ""}`}
              onClick={() => {
                playTapSfx();
                onSelectProject(item.key);
              }}
            >
              <div className="project-card-media">
                <div className="proj-logo-stage">
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    className="proj-brand-logo"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="project-card-body">
                <p className="project-meta">
                  <span>{item.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                  {hasVideo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="meta-done">Video ready</span>
                    </>
                  )}
                  {isVisited && !hasVideo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="meta-done">Viewed</span>
                    </>
                  )}
                </p>
                <h3>{item.title}</h3>
                <p className="project-desc">{item.outcome}</p>
                <span className="project-cta">Open walkthrough &amp; demo</span>
              </div>
            </button>
          );
        })}
      </div>

      {project && (
        <CaseStudyModal
          key={project.key}
          project={project}
          attachedVideoUrl={attachedVideos[project.key]}
          onAttachVideo={handleAttachVideo}
          onClose={() => onSelectProject(null)}
          onGotoProject={gotoProject}
        />
      )}
    </section>
  );
}

export default Projects;
