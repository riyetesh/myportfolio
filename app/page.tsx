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
import { MarioWorld } from "../components/mario-world";
import {
  JOURNEY_ITEMS,
  PROFILE,
  PROJECTS,
} from "../components/portfolio-data";
import { CaseStudyModal } from "../components/projects";
import {
  ScrollProgressLine,
  SmoothScrollManager,
  smoothScrollTo,
} from "../components/scroll-parallax";

export default function Home() {
  const [unlockedAbilities, setUnlockedAbilities] = useState<string[]>(["ab-origin"]);
  const [volunteeringSeen, setVolunteeringSeen] = useState<string[]>([]);
  const [flagReached, setFlagReached] = useState(false);

  const [selectedProjectKey, setSelectedProjectKey] = useState<string | null>(null);
  const [attachedVideos, setAttachedVideos] = useState<Record<string, string>>({});
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiOpen, setKonamiOpen] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [notice, setNotice] = useState("");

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

  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${contactName}`;
    const body = `Name: ${contactName}\nEmail: ${contactEmail}\n\n${contactMessage}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactOpen(false);
    announce("Opening your mail client...");
  };

  const query = searchQuery.trim().toLowerCase();
  const matchingProjects = PROJECTS.filter(
    (p) =>
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.technologies.some((t) => t.toLowerCase().includes(query)),
  );
  const matchingJourney = JOURNEY_ITEMS.filter(
    (j) =>
      !query ||
      j.role.toLowerCase().includes(query) ||
      j.organization.toLowerCase().includes(query) ||
      j.location.toLowerCase().includes(query),
  ).slice(0, 5);

  const anyModalOpen = Boolean(
    selectedProjectKey || contactOpen || searchOpen || terminalOpen || konamiOpen,
  );

  return (
    <div className="site-root">
      <SmoothScrollManager paused={anyModalOpen} />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="topbar">
        <a href="#world" className="brand-mark">
          Ritesh Yadav
        </a>

        <nav className="topbar-nav" aria-label="Primary navigation">
          <a href="#desktop">Desktop</a>
          <a href="#world">Story</a>
        </nav>

        <div className="topbar-cta">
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

        <MacosDesktop onOpenContact={() => setContactOpen(true)} />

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
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search "Marisafe", "Kritech", "SVM", "Turku"...'
                aria-label="Search portfolio"
              />
              <button type="button" className="btn-ghost" onClick={() => setSearchOpen(false)}>
                Esc
              </button>
            </div>

            <div className="search-results">
              <p className="search-group-label">Projects</p>
              {matchingProjects.map((proj) => (
                <button
                  key={proj.key}
                  type="button"
                  className="search-row"
                  onClick={() => {
                    setSearchOpen(false);
                    handleOpenProject(proj.key);
                  }}
                >
                  <span>
                    <b>{proj.title}</b> · {proj.category}
                  </span>
                  <small>{proj.technologies.join(", ")}</small>
                </button>
              ))}

              {matchingJourney.length > 0 && (
                <>
                  <p className="search-group-label">Timeline Milestones</p>
                  {matchingJourney.map((item) => (
                    <a
                      key={item.id}
                      href="#desktop"
                      className="search-row"
                      onClick={() => setSearchOpen(false)}
                    >
                      <span>
                        <b>{item.role}</b> · {item.organization}
                      </span>
                      <small>{item.period}</small>
                    </a>
                  ))}
                </>
              )}

              {matchingProjects.length === 0 && matchingJourney.length === 0 && (
                <p className="search-empty">
                  No matches for &ldquo;{searchQuery}&rdquo;. Try &ldquo;Marisafe&rdquo;, &ldquo;Kritech&rdquo;, or &ldquo;Turku&rdquo;.
                </p>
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
          aria-label="Contact Ritesh Yadav"
          onClick={() => setContactOpen(false)}
        >
          <div className="contact-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="case-close"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact dialog"
            >
              ×
            </button>
            <p className="section-kicker">Direct Contact</p>
            <h2>Message Ritesh Yadav</h2>
            <p className="contact-sub">
              Reach me at <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> or{" "}
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>.
            </p>
            <form className="contact-form" onSubmit={submitContact}>
              <input
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                required
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Your email"
              />
              <textarea
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder="What would you like to build or discuss?"
                aria-label="Your message"
              />
              <button type="submit" className="btn-primary">
                Send via Email Client
              </button>
            </form>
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
