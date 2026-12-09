"use client";

import React, { useCallback, useEffect, useState } from "react";
import { playCoinSfx, playTapSfx } from "../components/arcade-sound";
import { CapabilityTree } from "../components/capability-tree";
import {
  KonamiOverlay,
  TerminalOverlay,
  useKonami,
} from "../components/easter-eggs";
import { JourneyTimeline } from "../components/journey-timeline";
import { HeroSection } from "../components/hero-section";
import { KeloFooter } from "../components/kelo-footer";
import { ABILITY_MILESTONES, MarioWorld, VOLUNTEER_SPOTS } from "../components/mario-world";
import {
  JOURNEY_ITEMS,
  PROFILE,
  PROJECTS,
} from "../components/portfolio-data";
import { Projects } from "../components/projects";
import { type RitbotMood } from "../components/ritbot";
import { RitbotCompanion } from "../components/ritbot-companion";
import { useRitbotSpeech } from "../components/use-ritbot-speech";

export default function Home() {
  const [unlockedAbilities, setUnlockedAbilities] = useState<string[]>(["ab-origin"]);
  const [volunteeringSeen, setVolunteeringSeen] = useState<string[]>([]);
  const [visitedPipes, setVisitedPipes] = useState<string[]>([]);
  const [flagReached, setFlagReached] = useState(false);

  const [selectedProjectKey, setSelectedProjectKey] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiOpen, setKonamiOpen] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [notice, setNotice] = useState("");

  const { bubble: ritbotBubble, say: ritbotSay } = useRitbotSpeech({
    chatOpen: false,
  });

  const announce = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2600);
  }, []);

  const handleUnlockAbility = useCallback(
    (abilityId: string) => {
      setUnlockedAbilities((curr) => {
        if (curr.includes(abilityId)) return curr;
        const next = [...curr, abilityId];
        if (next.length === ABILITY_MILESTONES.length) {
          ritbotSay("All story abilities unlocked from Nepal to Finland!", "success", "all-abilities");
        }
        return next;
      });
    },
    [ritbotSay],
  );

  const handleDiscoverVolunteer = useCallback(
    (volId: string) => {
      setVolunteeringSeen((curr) => {
        if (curr.includes(volId)) return curr;
        const next = [...curr, volId];
        const spot = VOLUNTEER_SPOTS.find((v) => v.id === volId);
        if (spot) {
          ritbotSay(`Community impact: ${spot.title} (${spot.org})`, "attentive", `vol:${volId}`);
        }
        return next;
      });
    },
    [ritbotSay],
  );

  const handleOpenProject = useCallback(
    (key: string | null) => {
      setSelectedProjectKey(key);
      if (key) {
        setVisitedPipes((curr) => (curr.includes(key) ? curr : [...curr, key]));
        const found = PROJECTS.find((p) => p.key === key);
        if (found) {
          ritbotSay(`${found.title}: ${found.tagline}`, "attentive", `proj:${found.key}`);
        }
      }
    },
    [ritbotSay],
  );

  const handleReachFlag = useCallback(() => {
    setFlagReached(true);
    ritbotSay("Finland chapter unlocked! Ready to build what comes next together.", "success", "flag");
  }, [ritbotSay]);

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

  const handleBotNavigate = (href: string) => {
    if (href === "#contact") {
      setContactOpen(true);
    } else if (href === "#projects") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#education") {
      document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#experience") {
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#skills") {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#training") {
      document.getElementById("training")?.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#world") {
      document.getElementById("world")?.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("/")) {
      window.open(href, "_blank", "noopener");
    } else if (href.startsWith("mailto:")) {
      setContactOpen(true);
    }
  };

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

  const explorerTotal = ABILITY_MILESTONES.length + VOLUNTEER_SPOTS.length + PROJECTS.length + 1;
  const explorerCount =
    unlockedAbilities.length + volunteeringSeen.length + visitedPipes.length + (flagReached ? 1 : 0);

  return (
    <div className="site-root">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="topbar">
        <a href="#world" className="brand-mark">
          Ritesh Yadav
        </a>

        <nav className="topbar-nav" aria-label="Primary navigation">
          <a href="#world">Story</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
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
      </header>

      <main className="main-container">
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onStartJourney={() =>
            document.getElementById("world")?.scrollIntoView({ behavior: "smooth" })
          }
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

        <Projects
          selectedProjectKey={selectedProjectKey}
          onSelectProject={handleOpenProject}
          visitedPipes={visitedPipes}
        />

        <CapabilityTree />

        <JourneyTimeline />
      </main>

      <KeloFooter
        onOpenContact={() => setContactOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <div className="explorer-dock">
        <button
          type="button"
          className="dock-btn"
          onClick={() => {
            playTapSfx();
            setSearchOpen(true);
          }}
        >
          Search · ⌘K
        </button>
        <button
          type="button"
          className="dock-btn"
          onClick={() => {
            playTapSfx();
            setTerminalOpen(true);
          }}
        >
          CLI
        </button>
        <span className="dock-progress tabular" title="World completion progress">
          Quest {explorerCount}/{explorerTotal}
        </span>
      </div>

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
              <p className="search-group-label">Cartridges</p>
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
                      href={item.type === "education" ? "#education" : "#experience"}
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

      <RitbotCompanion
        onNavigateLink={handleBotNavigate}
        onFoundEgg={() => {
          announce("Ritbot glitch egg discovered!");
        }}
        speechBubble={
          ritbotBubble
            ? { line: ritbotBubble.line, mood: ritbotBubble.mood as RitbotMood }
            : null
        }
      />

      <KonamiOverlay open={konamiOpen} onClose={() => setKonamiOpen(false)} />
      <TerminalOverlay
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onWarpProject={(key) => handleOpenProject(key)}
        onEggCommand={(command) => {
          ritbotSay(
            command === "coffee"
              ? "Finnish filter coffee detected. Energy restored."
              : "You rang from the underground terminal!",
            command === "coffee" ? "excited" : "surprised",
            `terminal:${command}`,
          );
        }}
      />

      {notice && (
        <div className="toast-banner" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
