"use client";

import { useState } from "react";
import { playTapSfx } from "./arcade-sound";
import { SKILL_LOGOS } from "./capability-data";
import { CapabilityTree3D } from "./capability-tree-3d";
import { SKILL_GROUPS } from "./portfolio-data";
import {
  MarqueeParallaxDrift,
  ParallaxLayer,
  ScrollReveal,
} from "./scroll-parallax";

const MARQUEE_ROW_A = SKILL_LOGOS.slice(0, 13);
const MARQUEE_ROW_B = SKILL_LOGOS.slice(13);

export function CapabilityTree() {
  const [viewMode, setViewMode] = useState<"tree" | "matrix">("tree");
  const [selectedLeafId, setSelectedLeafId] = useState<string>("python");

  return (
    <section id="skills" className="section-block" aria-label="My skills and interactive 3D tree">
      <ScrollReveal className="section-header-row">
        <div>
          <p className="section-kicker">03. My Skills</p>
          <h2 className="section-title">Skills across my stack.</h2>
          <p className="section-lead">
            Orbit my 3D skill tree and click any node to focus it, or switch to List View.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Skill view mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "tree"}
            className={`filter-tab${viewMode === "tree" ? " active" : ""}`}
            onClick={() => {
              playTapSfx();
              setViewMode("tree");
            }}
          >
            3D Skill Tree
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "matrix"}
            className={`filter-tab${viewMode === "matrix" ? " active" : ""}`}
            onClick={() => {
              playTapSfx();
              setViewMode("matrix");
            }}
          >
            List View
          </button>
        </div>
      </ScrollReveal>

      {viewMode === "tree" ? (
        <div className="tree-3d-shell">
          <ParallaxLayer yRange={[16, -12]} scaleRange={[0.98, 1]}>
            <CapabilityTree3D activeLeafId={selectedLeafId} onSelectLeaf={setSelectedLeafId} />
          </ParallaxLayer>
        </div>
      ) : (
        <div className="skills-matrix">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-group-card">
              <h3>{group.title}</h3>
              <p className="skill-group-desc">{group.summary}</p>
              <p className="skill-group-list">{group.items.join(" · ")}</p>
            </article>
          ))}
        </div>
      )}

      <div className="skills-marquee-wrap" aria-label="Technologies and engineering tools carousel">
        <MarqueeParallaxDrift direction="left">
          <div className="skills-marquee-track track-left">
            {[...MARQUEE_ROW_A, ...MARQUEE_ROW_A].map((item, idx) => (
              <button
                key={`row-a-${item.name}-${idx}`}
                type="button"
                className="skills-marquee-item"
                onClick={() => {
                  playTapSfx();
                  if (item.leafId) {
                    setSelectedLeafId(item.leafId);
                    setViewMode("tree");
                  }
                }}
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="skills-marquee-icon"
                  referrerPolicy="no-referrer"
                />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </MarqueeParallaxDrift>

        <MarqueeParallaxDrift direction="right">
          <div className="skills-marquee-track track-right">
            {[...MARQUEE_ROW_B, ...MARQUEE_ROW_B].map((item, idx) => (
              <button
                key={`row-b-${item.name}-${idx}`}
                type="button"
                className="skills-marquee-item"
                onClick={() => {
                  playTapSfx();
                  if (item.leafId) {
                    setSelectedLeafId(item.leafId);
                    setViewMode("tree");
                  }
                }}
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="skills-marquee-icon"
                  referrerPolicy="no-referrer"
                />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </MarqueeParallaxDrift>
      </div>
    </section>
  );
}

export default CapabilityTree;
