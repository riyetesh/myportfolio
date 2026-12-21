"use client";

import React, { useCallback, useEffect, useState } from "react";
import { playCoinSfx } from "../components/arcade-sound";
import {
  KonamiOverlay,
  TerminalOverlay,
  useKonami,
} from "../components/easter-eggs";
import { HeroSection } from "../components/hero-section";
import { KeloFooter } from "../components/kelo-footer";
import { MacosDesktop } from "../components/macos-desktop";
import type { MacAppId } from "../components/macos-icons";
import { MarioWorld } from "../components/mario-world";
import {
  CERTIFICATIONS,
  JOURNEY_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../components/portfolio-data";
import { CaseStudyModal } from "../components/projects";
import {
  ScrollProgressLine,
  SmoothScrollManager,
  smoothScrollTo,
} from "../components/scroll-parallax";
import { submitWeb3Form } from "../components/web3forms";

export default function Home() {
  const [unlockedAbilities, setUnlockedAbilities] = useState<string[]>(["ab-origin"]);
  const [volunteeringSeen, setVolunteeringSeen] = useState<string[]>([]);
  const [flagReached, setFlagReached] = useState(false);

  const [selectedProjectKey, setSelectedProjectKey] = useState<string | null>(null);
  const [attachedVideos, setAttachedVideos] = useState<Record<string, string>>({});
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchIdx, setSearchIdx] = useState(0);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiOpen, setKonamiOpen] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [contactFeedback, setContactFeedback] = useState("");
  const [copiedContact, setCopiedContact] = useState<"email" | "phone" | null>(null);
  const [notice, setNotice] = useState("");
  const [launchRequest, setLaunchRequest] = useState<{
    id: MacAppId;
    nonce: number;
  } | null>(null);

  const openDesktopApp = useCallback((id: MacAppId) => {
    setLaunchRequest({ id, nonce: Date.now() + Math.random() });
    smoothScrollTo("#desktop");
  }, []);

  const announce = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2600);
  }, []);

  const handleUnlockAbility = useCallback((abilityId: string) => {
    setUnlockedAbilities((curr) => (curr.includes(abilityId) ? curr : [...curr, abilityId]));
  }, []);

  const handleDiscoverVolunteer = useCallback((volId: string) => {
    setVolunteeringSeen((curr) => (curr.includes(volId) ? curr : [...curr, volId]));
  }, []);

  const handleOpenProject = useCallback((key: string | null) => {
    setSelectedProjectKey(key);
  }, []);

  const handleAttachVideo = useCallback((projectKey: string, url: string) => {
    setAttachedVideos((prev) => ({ ...prev, [projectKey]: url }));
  }, []);

  const handleReachFlag = useCallback(() => {
    setFlagReached(true);
  }, []);

  useKonami(
    useCallback(() => {
      playCoinSfx();
      setKonamiOpen(true);
    }, []),
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setContactOpen(false);
        setTerminalOpen(false);
        setKonamiOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submitContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactStatus === "submitting") return;

    setContactStatus("submitting");
    setContactFeedback("");

    const result = await submitWeb3Form({
      name: contactName,
      email: contactEmail,
      message: contactMessage,
    });

    if (result.ok) {
      setContactStatus("success");
      setContactFeedback(
        "Message sent successfully. Thanks for reaching out — I will reply soon.",
      );
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      announce("Message sent successfully.");
    } else {
      setContactStatus("error");
      setContactFeedback(result.message);
    }
  };

  const copyText = (val: string, kind: "email" | "phone") => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedContact(kind);
    announce(`Copied ${val}`);
    window.setTimeout(() => setCopiedContact((curr) => (curr === kind ? null : curr)), 1800);
  };

  const query = searchQuery.trim().toLowerCase();

  type SearchEntry = {
    key: string;
    group: string;
    title: string;
    subtitle: string;
    onSelect: () => void;
  };

  const searchEntries: SearchEntry[] = [
    {
      key: "act-cv",
      group: "Quick Actions",
      title: "Download CV (PDF)",
      subtitle: "Ritesh_Yadav_CV.pdf",
      onSelect: () => {
        const a = document.createElement("a");
        a.href = PROFILE.cvHref;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.click();
      },
    },
    {
      key: "act-email",
      group: "Quick Actions",
      title: "Copy Email Address",
      subtitle: PROFILE.email,
      onSelect: () => copyText(PROFILE.email, "email"),
    },
    {
      key: "act-contact",
      group: "Quick Actions",
      title: "Connect & Contact",
      subtitle: "LinkedIn, GitHub, WhatsApp, email",
      onSelect: () => setContactOpen(true),
    },
    {
      key: "act-desktop",
      group: "Quick Actions",
      title: "Jump to macOS Desktop",
      subtitle: "Interactive apps, projects & CV",
      onSelect: () => smoothScrollTo("#desktop"),
    },
    {
      key: "act-story",
      group: "Quick Actions",
      title: "Jump to Story World",
      subtitle: "Playable journey timeline",
      onSelect: () => smoothScrollTo("#world"),
    },
    {
      key: "app-about",
      group: "macOS Apps",
      title: "About Me",
      subtitle: "Bio, languages & profile links",
      onSelect: () => openDesktopApp("about"),
    },
    {
      key: "app-projects",
      group: "macOS Apps",
      title: "Projects",
      subtitle: "All shipped systems & case studies",
      onSelect: () => openDesktopApp("projects"),
    },
    {
      key: "app-photos",
      group: "macOS Apps",
      title: "Photos",
      subtitle: "16 photos across Nepal, India & Finland",
      onSelect: () => openDesktopApp("photos"),
    },
    {
      key: "app-notes",
      group: "macOS Apps",
      title: "Notes",
      subtitle: "Editable notes & recruiter checklist",
      onSelect: () => openDesktopApp("notes"),
    },
    {
      key: "app-mail",
      group: "macOS Apps",
      title: "Mail",
      subtitle: "Send a message via Web3Forms",
      onSelect: () => openDesktopApp("mail"),
    },
    {
      key: "app-cv",
      group: "macOS Apps",
      title: "CV Preview",
      subtitle: "Inspect Ritesh_Yadav_CV.pdf",
      onSelect: () => openDesktopApp("cv"),
    },
    {
      key: "app-terminal",
      group: "macOS Apps",
      title: "Terminal",
      subtitle: "Interactive shell commands",
      onSelect: () => openDesktopApp("terminal"),
    },
    {
      key: "app-volunteering",
      group: "macOS Apps",
      title: "Volunteering",
      subtitle: "MLSA, NSS, Junctionx & Since AI",
      onSelect: () => openDesktopApp("volunteering"),
    },
    ...PROJECTS.map((p) => ({
      key: `proj-${p.key}`,
      group: "Projects",
      title: `${p.title} · ${p.category}`,
      subtitle: p.technologies.join(", "),
      onSelect: () => handleOpenProject(p.key),
    })),
    ...JOURNEY_ITEMS.map((j) => ({
      key: `j-${j.id}`,
      group: j.type === "education" ? "Education" : "Work Experience",
      title: `${j.role} · ${j.organization}`,
      subtitle: `${j.period} · ${j.location}`,
      onSelect: () => openDesktopApp(j.type === "education" ? "education" : "experience"),
    })),
    ...SKILL_GROUPS.flatMap((g) =>
      g.items.map((skill) => ({
        key: `sk-${g.id}-${skill}`,
        group: "Skills",
        title: skill,
        subtitle: g.title,
        onSelect: () => openDesktopApp("skills"),
      })),
    ),
    ...CERTIFICATIONS.map((c) => ({
      key: `cert-${c.title}`,
      group: "Certificates",
      title: c.title,
      subtitle: `${c.issuer} · ${c.period}`,
      onSelect: () => openDesktopApp("certificates"),
    })),
  ].filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.group.toLowerCase().includes(query),
  );

  const visibleSearch = query ? searchEntries.slice(0, 14) : searchEntries.slice(0, 10);
  const groupedSearch = Array.from(
    visibleSearch.reduce((map, entry) => {
      const list = map.get(entry.group) ?? [];
      list.push(entry);
      map.set(entry.group, list);
      return map;
    }, new Map<string, SearchEntry[]>()),
  );

  const anyModalOpen = Boolean(
    selectedProjectKey || contactOpen || searchOpen || terminalOpen || konamiOpen,
  );

  return (
    <div className="site-root">
      <SmoothScrollManager paused={anyModalOpen} />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="topbar">
        <a
          href="#"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Ritesh Yadav
        </a>

        <nav className="topbar-nav" aria-label="Primary navigation">
          <a href="#desktop">Desktop</a>
          <a href="#world">Story</a>
          <button
            type="button"
            className="topbar-nav-btn"
            onClick={() => setContactOpen(true)}
          >
            Contact
          </button>
        </nav>

        <div className="topbar-cta">
          <button
            type="button"
            className="topbar-search-btn"
            onClick={() => {
              setSearchIdx(0);
              setSearchOpen(true);
            }}
            aria-label="Open quick search"
          >
            Search
          </button>
          <a
            href={PROFILE.cvHref}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-sm"
          >
            Download CV
          </a>
        </div>

        <ScrollProgressLine />
      </header>

      <main className="main-container">
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onStartJourney={() => smoothScrollTo("#desktop")}
        />

        <MacosDesktop
          onOpenContact={() => setContactOpen(true)}
          launchRequest={launchRequest}
        />

        <MarioWorld
          unlockedAbilities={unlockedAbilities}
          volunteeringSeen={volunteeringSeen}
          finaleReached={flagReached}
          onUnlockAbility={handleUnlockAbility}
          onDiscoverVolunteer={handleDiscoverVolunteer}
          onReachFinale={handleReachFlag}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <KeloFooter onOpenContact={() => setContactOpen(true)} />

      {searchOpen && (
        <div
          className="case-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search portfolio"
          onClick={() => setSearchOpen(false)}
        >
          <div className="search-card" onClick={(e) => e.stopPropagation()}>
            <div className="search-head">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
                className="search-head-icon"
              >
                <circle cx="7" cy="7" r="4.8" />
                <line x1="10.7" y1="10.7" x2="14" y2="14" />
              </svg>
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSearchIdx((i) => Math.min(Math.max(0, visibleSearch.length - 1), i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSearchIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter" && visibleSearch[searchIdx]) {
                    e.preventDefault();
                    const picked = visibleSearch[searchIdx];
                    setSearchOpen(false);
                    setSearchQuery("");
                    picked.onSelect();
                  }
                }}
                placeholder='Search "Marisafe", "Python", "Turku", "CV"...'
                aria-label="Search portfolio"
              />
              <button type="button" className="btn-ghost" onClick={() => setSearchOpen(false)}>
                Esc
              </button>
            </div>

            <div className="search-results">
              {groupedSearch.length === 0 ? (
                <p className="search-empty">
                  No matches for &ldquo;{searchQuery}&rdquo;. Try &ldquo;Marisafe&rdquo;, &ldquo;Python&rdquo;, or &ldquo;Turku&rdquo;.
                </p>
              ) : (
                (() => {
                  let flatIndex = 0;
                  return groupedSearch.map(([group, entries]) => (
                    <div key={group} className="search-group">
                      <p className="search-group-label">{group}</p>
                      {entries.map((entry) => {
                        const myIndex = flatIndex++;
                        return (
                          <button
                            key={entry.key}
                            type="button"
                            className={`search-row ${myIndex === searchIdx ? "is-highlighted" : ""}`}
                            onMouseEnter={() => setSearchIdx(myIndex)}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery("");
                              entry.onSelect();
                            }}
                          >
                            <span>
                              <b>{entry.title}</b>
                            </span>
                            <small>{entry.subtitle}</small>
                          </button>
                        );
                      })}
                    </div>
                  ));
                })()
              )}
            </div>
          </div>
        </div>
      )}

      {contactOpen && (
        <div
          className="case-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Me"
          data-lenis-prevent
          onClick={() => setContactOpen(false)}
        >
          <div className="contact-card" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="case-close"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact dialog"
            >
              ×
            </button>
            <div>
              <p className="section-kicker">Contact Me</p>
              <h2>Send a message to Ritesh</h2>
              <p className="contact-sub">
                Open to engineering roles, internships &amp; collaborations in Finland or remote.
              </p>
            </div>

            <form className="contact-form" onSubmit={submitContact}>
              <input
                required
                name="name"
                value={contactName}
                onChange={(e) => {
                  setContactName(e.target.value);
                  if (contactStatus !== "idle" && contactStatus !== "submitting") {
                    setContactStatus("idle");
                    setContactFeedback("");
                  }
                }}
                disabled={contactStatus === "submitting"}
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                required
                type="email"
                name="email"
                value={contactEmail}
                onChange={(e) => {
                  setContactEmail(e.target.value);
                  if (contactStatus !== "idle" && contactStatus !== "submitting") {
                    setContactStatus("idle");
                    setContactFeedback("");
                  }
                }}
                disabled={contactStatus === "submitting"}
                placeholder="Your email"
                aria-label="Your email"
              />
              <textarea
                required
                name="message"
                value={contactMessage}
                onChange={(e) => {
                  setContactMessage(e.target.value);
                  if (contactStatus !== "idle" && contactStatus !== "submitting") {
                    setContactStatus("idle");
                    setContactFeedback("");
                  }
                }}
                disabled={contactStatus === "submitting"}
                placeholder="What would you like to build or discuss?"
                aria-label="Your message"
              />
              {contactStatus === "success" && (
                <p className="form-status is-success" role="status" aria-live="polite">
                  {contactFeedback}
                </p>
              )}
              {contactStatus === "error" && (
                <p className="form-status is-error" role="alert">
                  {contactFeedback}
                </p>
              )}
              <button
                type="submit"
                className="btn-primary contact-submit-btn"
                disabled={contactStatus === "submitting"}
              >
                {contactStatus === "submitting" && (
                  <span className="btn-spinner" aria-hidden="true" />
                )}
                <span>
                  {contactStatus === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>

            <div className="contact-copy-box">
              <div className="contact-copy-row">
                <div>
                  <small>Direct Email</small>
                  <strong>{PROFILE.email}</strong>
                </div>
                <button
                  type="button"
                  className="btn-primary-sm"
                  onClick={() => copyText(PROFILE.email, "email")}
                >
                  {copiedContact === "email" ? "Copied" : "Copy Email"}
                </button>
              </div>
              <div className="contact-copy-row is-subtle">
                <div>
                  <small>Phone / WhatsApp</small>
                  <strong className="tabular">{PROFILE.phone}</strong>
                </div>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => copyText(PROFILE.phone, "phone")}
                >
                  {copiedContact === "phone" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="contact-quick-grid" aria-label="Quick contact links">
              <a
                href="https://www.linkedin.com/in/theriteshyadav/"
                target="_blank"
                rel="noreferrer"
                className="contact-quick-pill"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/riyetesh"
                target="_blank"
                rel="noreferrer"
                className="contact-quick-pill"
              >
                GitHub
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="contact-quick-pill"
              >
                WhatsApp
              </a>
              <a
                href={PROFILE.mediumHref}
                target="_blank"
                rel="noreferrer"
                className="contact-quick-pill"
              >
                Medium
              </a>
              <a
                href={PROFILE.cvHref}
                target="_blank"
                rel="noreferrer"
                className="contact-quick-pill"
              >
                Open CV
              </a>
              <a href={PROFILE.phoneHref} className="contact-quick-pill">
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}

      <KonamiOverlay open={konamiOpen} onClose={() => setKonamiOpen(false)} />
      <TerminalOverlay
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onWarpProject={(key) => handleOpenProject(key)}
        onEggCommand={(command) => {
          announce(
            command === "coffee"
              ? "Finnish filter coffee brewed."
              : "Terminal command accepted.",
          );
        }}
      />

      {selectedProjectKey && (() => {
        const projectIndex = PROJECTS.findIndex((p) => p.key === selectedProjectKey);
        const activeProject = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
        if (!activeProject) return null;
        return (
          <CaseStudyModal
            key={activeProject.key}
            project={activeProject}
            initialTab="demo"
            attachedVideoUrl={attachedVideos[activeProject.key]}
            onAttachVideo={handleAttachVideo}
            onClose={() => setSelectedProjectKey(null)}
            onGotoProject={(delta) => {
              const nextIdx = (projectIndex + delta + PROJECTS.length) % PROJECTS.length;
              setSelectedProjectKey(PROJECTS[nextIdx].key);
            }}
          />
        );
      })()}

      {notice && (
        <div className="toast-banner" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
