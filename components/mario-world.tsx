"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  isMusicEnabled,
  isSoundEnabled,
  playAbilitySfx,
  playCoinSfx,
  playCrowdCheerSfx,
  playFinaleSfx,
  playFlagWaveSfx,
  playFrostSfx,
  playHackathonSfx,
  playJumpSfx,
  playPlaneSfx,
  playSchoolBellSfx,
  playSkillOrbSfx,
  playTapSfx,
  playTechBeepSfx,
  playTrainSfx,
  playUpgradeFanfareSfx,
  playVolunteerSfx,
  playWindChimeSfx,
  setMusicBiome,
  setMusicEnabled,
  setSoundEnabled,
  startBgMusic,
  stopBgMusic,
} from "./arcade-sound";
import { ParallaxLayer, ScrollReveal } from "./scroll-parallax";

export type StoryStop = {
  id: string;
  order: number;
  label: string;
  badge: string;
  act: string;
  role: string;
  period: string;
  location: string;
  subtitle: string;
  quip: string;
  x: number;
  kind: "landmark" | "transit" | "finale";
  buildingKind?:
    | "nepal-house"
    | "everest-school"
    | "kiit-campus"
    | "himalayan-tower"
    | "kiit-grad"
    | "therapeace-loft"
    | "kritech-studio"
    | "lumbini-college"
    | "pte-pavilion"
    | "landmark-center"
    | "utu-campus";
  vehicleKind?: "train-india-1" | "train-nepal-1" | "train-india-2" | "train-nepal-2" | "plane-finland";
  targetX?: number;
  distanceLabel?: string;
  abilityId?: string;
  abilityTitle?: string;
  skillsGained?: string[];
  skillTrack?: "engineering" | "data" | "systems" | "leadership";
  accent: string;
};

export type VolunteerSpot = {
  id: string;
  title: string;
  org: string;
  detail: string;
  x: number;
  color: string;
};

export type SkillToken = {
  id: string;
  label: string;
  x: number;
  yOffset: number;
  color: string;
};

export const VOLUNTEER_SPOTS: VolunteerSpot[] = [
  {
    id: "vol-rotaract",
    title: "Rotaract Synergy",
    org: "Rotaract Club of Butwal Synergy",
    detail: "Participated in local community outreach and service initiatives in Butwal.",
    x: 465,
    color: "#e11d48",
  },
  {
    id: "vol-ecell",
    title: "KIIT E-Cell",
    org: "KIIT Entrepreneurship Cell",
    detail: "Volunteered with student entrepreneurship events and startup workshops at KIIT.",
    x: 2445,
    color: "#7c3aed",
  },
  {
    id: "vol-mlsa",
    title: "MLSA Lead",
    org: "Microsoft Learn Student Ambassadors",
    detail: "Served as Creative Lead organizing ML workshops and student hackathons at KIIT.",
    x: 2625,
    color: "#2563eb",
  },
  {
    id: "vol-nss",
    title: "NSS Lead",
    org: "National Service Scheme",
    detail: "Served as Design Lead for community outreach initiatives during B.Tech at KIIT.",
    x: 2775,
    color: "#dc2626",
  },
  {
    id: "vol-turku",
    title: "Junctionx & Since AI",
    org: "Junctionx Turku · Since AI Turku",
    detail: "Active hackathon and AI community volunteer in Turku, Finland.",
    x: 10435,
    color: "#0ea5e9",
  },
];

export type HackathonSpot = {
  id: string;
  title: string;
  detail: string;
  x: number;
  color: string;
};

export const HACKATHON_SPOTS: HackathonSpot[] = [
  {
    id: "hack-nokia",
    title: "Nokia Hackathon",
    detail: "Competed in the Nokia Hackathon in Finland, building industrial and telecom prototypes.",
    x: 10585,
    color: "#1d4ed8",
  },
];

export const SKILL_TOKENS: SkillToken[] = [
  { id: "sk-cpp", label: "C / C++", x: 2045, yOffset: 64, color: "#f59e0b" },
  { id: "sk-java", label: "Java", x: 2535, yOffset: 76, color: "#ea580c" },
  { id: "sk-git", label: "Git", x: 2875, yOffset: 64, color: "#10b981" },
  { id: "sk-excel", label: "Excel", x: 3630, yOffset: 68, color: "#059669" },
  { id: "sk-sql", label: "SQL", x: 3990, yOffset: 72, color: "#0284c7" },
  { id: "sk-pandas", label: "Pandas", x: 4895, yOffset: 68, color: "#2563eb" },
  { id: "sk-tf", label: "TensorFlow", x: 5295, yOffset: 74, color: "#d97706" },
  { id: "sk-aws", label: "AWS Cloud", x: 6155, yOffset: 68, color: "#0ea5e9" },
  { id: "sk-react", label: "React", x: 6535, yOffset: 72, color: "#06b6d4" },
  { id: "sk-node", label: "Node.js", x: 6950, yOffset: 66, color: "#16a34a" },
  { id: "sk-linux", label: "Linux Admin", x: 7415, yOffset: 74, color: "#7c3aed" },
  { id: "sk-django", label: "Django / Flask", x: 7785, yOffset: 68, color: "#e11d48" },
  { id: "sk-powerbi", label: "Power BI", x: 9880, yOffset: 70, color: "#eab308" },
  { id: "sk-dataviz", label: "Data Viz", x: 10325, yOffset: 66, color: "#38bdf8" },
  { id: "sk-scada", label: "PLC / SCADA", x: 10700, yOffset: 74, color: "#10b981" },
];

export const STORY_STOPS: StoryStop[] = [
  {
    id: "nepal-home",
    order: 1,
    label: "Nepal Home",
    badge: "HOME",
    act: "PROLOGUE",
    role: "Born in Nepal",
    period: "Origins",
    location: "Nepal",
    subtitle: "The journey begins in a sunlit brick home beneath the Nepali sky.",
    quip: "Taking apart toys just to see how they work.",
    x: 240,
    kind: "landmark",
    buildingKind: "nepal-house",
    abilityId: "ab-origin",
    abilityTitle: "Curiosity",
    skillsGained: ["Curiosity", "Problem Solving"],
    skillTrack: "leadership",
    accent: "#dc2626",
  },
  {
    id: "everest-school",
    order: 2,
    label: "Everest School",
    badge: "12YR",
    act: "CHAPTER 01",
    role: "Everest English Boarding School",
    period: "12 Years of Schooling",
    location: "Nepal",
    subtitle: "Twelve years at Everest School built math rigor, fluency, and a love for code.",
    quip: "Twelve years complete. Ready for engineering.",
    x: 760,
    kind: "landmark",
    buildingKind: "everest-school",
    abilityId: "ab-everest",
    abilityTitle: "12-Year Rigor",
    skillsGained: ["Mathematics", "Logic", "Foundational Coding"],
    skillTrack: "engineering",
    accent: "#2563eb",
  },
  {
    id: "train-india-1",
    order: 3,
    label: "Train to India",
    badge: "RAIL",
    act: "TRANSIT 01",
    role: "Border Express to KIIT",
    period: "06/2021",
    location: "Nepal to India",
    subtitle: "With an Indian Embassy COMPEX scholarship in hand, the train rolls south to Odisha.",
    quip: "Chai in one hand, scholarship letter in the other.",
    x: 1320,
    kind: "transit",
    vehicleKind: "train-india-1",
    targetX: 1880,
    distanceLabel: "1,150 KM",
    accent: "#b45309",
  },
  {
    id: "kiit-1",
    order: 4,
    label: "KIIT University",
    badge: "IN",
    act: "CHAPTER 02",
    role: "KIIT University (B.Tech CSE)",
    period: "2021 to 2023",
    location: "Bhubaneswar, India",
    subtitle: "At KIIT University in Bhubaneswar, computer science core, MLSA, and NSS take off.",
    quip: "Sunscreen on. C++, Java, and Python compiled cleanly.",
    x: 2240,
    kind: "landmark",
    buildingKind: "kiit-campus",
    abilityId: "ab-kiit-core",
    abilityTitle: "CS Core & Leadership",
    skillsGained: ["C / C++", "Java", "Python", "MySQL", "Git"],
    skillTrack: "engineering",
    accent: "#d97706",
  },
  {
    id: "train-nepal-1",
    order: 5,
    label: "Train to Nepal",
    badge: "RAIL",
    act: "TRANSIT 02",
    role: "Express Back to Kathmandu",
    period: "06/2023",
    location: "India to Nepal",
    subtitle: "Summer internship unlocked. Heading back north into the Himalayan foothills.",
    quip: "Catching the overnight express back to Kathmandu.",
    x: 2960,
    kind: "transit",
    vehicleKind: "train-nepal-1",
    targetX: 3520,
    distanceLabel: "1,050 KM",
    accent: "#059669",
  },
  {
    id: "himalayan-capital",
    order: 6,
    label: "Himalayan Cap.",
    badge: "INT",
    act: "CHAPTER 03",
    role: "R&D Intern at Himalayan Capital",
    period: "06/2023 to 10/2023",
    location: "Kathmandu, Nepal",
    subtitle: "Internship in Kathmandu turning market data into NRS 1 billion mutual fund strategy.",
    quip: "Excel sheets by morning, market insights by evening.",
    x: 3820,
    kind: "landmark",
    buildingKind: "himalayan-tower",
    abilityId: "ab-himalayan",
    abilityTitle: "R&D Internship",
    skillsGained: ["Excel", "SQL", "Data Analysis", "Market Research"],
    skillTrack: "data",
    accent: "#0284c7",
  },
  {
    id: "train-india-2",
    order: 7,
    label: "Train to India",
    badge: "RAIL",
    act: "TRANSIT 03",
    role: "Final Year Return to KIIT",
    period: "Late 2023",
    location: "Nepal to India",
    subtitle: "Riding back south to finish B.Tech engineering, train ML models, and graduate.",
    quip: "Round trip two. Thesis and finals await.",
    x: 4180,
    kind: "transit",
    vehicleKind: "train-india-2",
    targetX: 4740,
    distanceLabel: "1,150 KM",
    accent: "#d97706",
  },
  {
    id: "kiit-2",
    order: 8,
    label: "Convocation 8.62",
    badge: "8.62",
    act: "CHAPTER 04",
    role: "B.Tech Graduate · 8.62/10 CGPA",
    period: "06/2025",
    location: "Bhubaneswar, India",
    subtitle: "Convocation day at KIIT: graduated with 8.62/10 CGPA on a full merit scholarship.",
    quip: "8.62/10 CGPA earned! Graduation cap on.",
    x: 5100,
    kind: "landmark",
    buildingKind: "kiit-grad",
    abilityId: "ab-grad",
    abilityTitle: "8.62/10 CGPA & ML",
    skillsGained: ["scikit-learn", "TensorFlow", "Pandas", "AWS Cloud", "Django"],
    skillTrack: "data",
    accent: "#dc2626",
  },
  {
    id: "train-nepal-2",
    order: 9,
    label: "Train to Nepal",
    badge: "RAIL",
    act: "TRANSIT 04",
    role: "Homebound Express to Build",
    period: "Mid 2025",
    location: "India to Nepal",
    subtitle: "Engineering degree in hand. Heading home to launch a startup and teach.",
    quip: "Next mission: ship fast and mentor hundreds.",
    x: 5480,
    kind: "transit",
    vehicleKind: "train-nepal-2",
    targetX: 6020,
    distanceLabel: "1,100 KM",
    accent: "#059669",
  },
  {
    id: "therapeace",
    order: 10,
    label: "Therapeace",
    badge: "CTO",
    act: "CHAPTER 05",
    role: "Co-Founder & CTO at Therapeace",
    period: "11/2024 to 10/2025",
    location: "Nepal",
    subtitle: "Built a modern mental wellness startup from blank canvas to functioning platform.",
    quip: "Calm wellness UX on top, intense sprints underneath.",
    x: 6320,
    kind: "landmark",
    buildingKind: "therapeace-loft",
    abilityId: "ab-therapeace",
    abilityTitle: "Startup CTO & UX",
    skillsGained: ["Product Architecture", "UI / UX Design", "Team Leadership"],
    skillTrack: "leadership",
    accent: "#059669",
  },
  {
    id: "kritech",
    order: 11,
    label: "Kritech Sol.",
    badge: "DEV",
    act: "CHAPTER 06",
    role: "Full-Stack Developer at Kritech",
    period: "09/2025 to 07/2026",
    location: "Butwal, Nepal",
    subtitle: "Shipped responsive client web applications end to end alongside technical SEO.",
    quip: "Client launches shipped cleanly from UI to backend.",
    x: 6740,
    kind: "landmark",
    buildingKind: "kritech-studio",
    abilityId: "ab-kritech",
    abilityTitle: "Full-Stack Web",
    skillsGained: ["JavaScript", "React", "Node.js", "Flask", "Technical SEO"],
    skillTrack: "engineering",
    accent: "#0891b2",
  },
  {
    id: "lumbini",
    order: 12,
    label: "LITS",
    badge: "LITS",
    act: "CHAPTER 07",
    role: "System Admin & CS Trainer at LITS",
    period: "10/2025 to 06/2026",
    location: "Butwal, Nepal",
    subtitle: "Managed Windows and Linux lab systems at LITS while teaching computer science to diploma students.",
    quip: "Patched Linux lab servers by noon, taught loops at one.",
    x: 7200,
    kind: "landmark",
    buildingKind: "lumbini-college",
    abilityId: "ab-lumbini",
    abilityTitle: "Systems & Linux",
    skillsGained: ["Windows / Linux Admin", "Networking", "IT Labs", "CS Teaching"],
    skillTrack: "systems",
    accent: "#7c3aed",
  },
  {
    id: "pte-score",
    order: 13,
    label: "PTE 90/90",
    badge: "90",
    act: "CHAPTER 08",
    role: "PTE Academic Score: 90 / 90",
    period: "2025",
    location: "Nepal",
    subtitle: "Took the PTE Academic exam and achieved a perfect 90 out of 90 across every section.",
    quip: "90 out of 90! Perfect score unlocked.",
    x: 7610,
    kind: "landmark",
    buildingKind: "pte-pavilion",
    abilityId: "ab-pte",
    abilityTitle: "PTE 90/90",
    skillsGained: ["English (PTE 90/90)", "Academic Fluency"],
    skillTrack: "leadership",
    accent: "#f59e0b",
  },
  {
    id: "landmark",
    order: 14,
    label: "Landmark Ed.",
    badge: "EDU",
    act: "CHAPTER 09",
    role: "PTE Instructor at Landmark Education",
    period: "09/2025 to 07/2026",
    location: "Butwal, Nepal",
    subtitle: "Brought that 90/90 mastery into the classroom, coaching students toward their study goals.",
    quip: "Coached students to speak and write with confidence.",
    x: 7960,
    kind: "landmark",
    buildingKind: "landmark-center",
    abilityId: "ab-landmark",
    abilityTitle: "PTE Coaching",
    skillsGained: ["Public Speaking", "PTE Coaching", "Mentoring"],
    skillTrack: "leadership",
    accent: "#e11d48",
  },
  {
    id: "plane-finland",
    order: 15,
    label: "Jet to Finland",
    badge: "JET",
    act: "TRANSIT 05",
    role: "6,800 km International Flight",
    period: "08/2026",
    location: "Nepal to Finland",
    subtitle: "Rising 36,000 feet above clouds, crossing continents from sunlight into Nordic aurora.",
    quip: "Six thousand eight hundred kilometers north to Turku.",
    x: 8300,
    kind: "transit",
    vehicleKind: "plane-finland",
    targetX: 9680,
    distanceLabel: "6,800 KM",
    accent: "#2563eb",
  },
  {
    id: "utu",
    order: 16,
    label: "Univ. of Turku",
    badge: "FI",
    act: "CHAPTER 10",
    role: "M.Sc. ICT at University of Turku",
    period: "08/2026 to Present",
    location: "Turku, Finland",
    subtitle: "Majoring in Data Analytics with an Automation minor in snowy Turku, Finland.",
    quip: "Minus twelve Celsius outside. Filter coffee to the rescue.",
    x: 10060,
    kind: "landmark",
    buildingKind: "utu-campus",
    abilityId: "ab-utu",
    abilityTitle: "Analytics & Automation",
    skillsGained: ["Data Analytics", "Power BI", "Data Visualisation", "Automation & OT"],
    skillTrack: "systems",
    accent: "#0ea5e9",
  },
  {
    id: "finale",
    order: 17,
    label: "Next Chapter",
    badge: "FIN",
    act: "FINALE",
    role: "Let's Build What's Next",
    period: "2026 Onward",
    location: "Finland / Global",
    subtitle: "From Nepal to India to Finland, every milestone led here. To be continued...",
    quip: "Excited for what we will build together next.",
    x: 10900,
    kind: "finale",
    accent: "#10b981",
  },
];

export const ABILITY_MILESTONES = STORY_STOPS.filter((s) => s.abilityId && s.abilityTitle).map((s) => ({
  id: s.abilityId!,
  stopId: s.id,
  title: s.abilityTitle!,
  source: s.label,
  track: s.skillTrack ?? "engineering",
  x: s.x,
}));

type WorldProps = {
  unlockedAbilities: string[];
  volunteeringSeen: string[];
  finaleReached: boolean;
  onUnlockAbility: (abilityId: string) => void;
  onDiscoverVolunteer: (volId: string) => void;
  onReachFinale: () => void;
  onOpenContact: () => void;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
};

type FloatingUpgrade = {
  x: number;
  y: number;
  title: string;
  skillsText: string;
  life: number;
  maxLife: number;
  color: string;
};

type Snowflake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
};

type BiomeId = "NEPAL_HOME" | "INDIA_1" | "NEPAL_INTERN" | "INDIA_2" | "NEPAL_WORK" | "FLIGHT" | "FINLAND";

const WORLD_WIDTH = 11260;
const STAGE_HEIGHT = 420;
const GROUND_Y = 344;
const GRAVITY = 1520;
const JUMP_VEL = -520;
const MOVE_SPEED = 370;

function formatKm(num: number): string {
  return String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getBiomeForX(x: number): BiomeId {
  if (x < 1560) return "NEPAL_HOME";
  if (x < 3250) return "INDIA_1";
  if (x < 4480) return "NEPAL_INTERN";
  if (x < 5820) return "INDIA_2";
  if (x < 8420) return "NEPAL_WORK";
  if (x < 9620) return "FLIGHT";
  return "FINLAND";
}

function isIndiaBiome(b: BiomeId) {
  return b === "INDIA_1" || b === "INDIA_2";
}

function isNepalBiome(b: BiomeId) {
  return b === "NEPAL_HOME" || b === "NEPAL_INTERN" || b === "NEPAL_WORK";
}

function getBiomeMeta(b: BiomeId): { label: string; accent: string } {
  if (isIndiaBiome(b)) return { label: "India", accent: "#f59e0b" };
  if (b === "FLIGHT") return { label: "In Flight", accent: "#60a5fa" };
  if (b === "FINLAND") return { label: "Finland", accent: "#38bdf8" };
  return { label: "Nepal", accent: "#f43f5e" };
}

function findNearestStop(x: number): StoryStop {
  let best = STORY_STOPS[0];
  let bestDist = Math.abs(x - best.x);
  for (let i = 1; i < STORY_STOPS.length; i++) {
    const d = Math.abs(x - STORY_STOPS[i].x);
    if (d < bestDist) {
      best = STORY_STOPS[i];
      bestDist = d;
    }
  }
  return best;
}

type FlagCountry = "NP" | "IN" | "FI";

const FLAG_SPOTS: { x: number; country: FlagCountry; label: string }[] = [
  { x: 85, country: "NP", label: "Flag of Nepal" },
  { x: 1690, country: "IN", label: "Flag of India" },
  { x: 3395, country: "NP", label: "Flag of Nepal" },
  { x: 4610, country: "IN", label: "Flag of India" },
  { x: 5910, country: "NP", label: "Flag of Nepal" },
  { x: 9790, country: "FI", label: "Flag of Finland" },
];

// Authentic country flags rendered with crisp geometry
function drawCountryFlag(
  ctx: CanvasRenderingContext2D,
  country: FlagCountry,
  x: number,
  topY: number,
  elapsed: number,
) {
  const wave = Math.sin(elapsed * 4.2 + x * 0.02) * 1.8;
  // Pole & golden finial
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x, topY, 3, GROUND_Y - topY);
  ctx.fillStyle = "#fbbf24";
  ctx.beginPath();
  ctx.arc(x + 1.5, topY - 2, 4, 0, Math.PI * 2);
  ctx.fill();

  const fx = x + 3;
  const fy = topY + 2;

  if (country === "NP") {
    // Authentic Double-Pennant Flag of Nepal (Navy outer border, Crimson fill, white moon & sun)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + 32, fy + 16 + wave);
    ctx.lineTo(fx + 14, fy + 16 + wave * 0.5);
    ctx.lineTo(fx + 34, fy + 38 + wave);
    ctx.lineTo(fx, fy + 38);
    ctx.closePath();
    ctx.fillStyle = "#dc143c";
    ctx.fill();
    ctx.strokeStyle = "#003893";
    ctx.lineWidth = 3;
    ctx.stroke();

    // White crescent moon in upper triangle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(fx + 10, fy + 12, 3.6, 0, Math.PI, false);
    ctx.fill();
    // White 12-ray sun in lower triangle
    ctx.beginPath();
    ctx.arc(fx + 10.5, fy + 28, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (country === "IN") {
    // Authentic Tricolor Flag of India (Saffron, White + 24-spoke Navy Ashoka Chakra, India Green)
    const w = 45;
    const h = 30;
    ctx.fillStyle = "#ff9933";
    ctx.fillRect(fx, fy, w, h / 3);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(fx, fy + h / 3, w, h / 3);
    ctx.fillStyle = "#138808";
    ctx.fillRect(fx, fy + (2 * h) / 3, w, h / 3);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx, fy, w, h);

    // Ashoka Chakra Wheel
    const cx = fx + w / 2;
    const cy = fy + h / 2 + wave * 0.2;
    ctx.strokeStyle = "#000080";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
    ctx.stroke();
    for (let a = 0; a < 8; a++) {
      const ang = (Math.PI * a) / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * 4, cy + Math.sin(ang) * 4);
      ctx.stroke();
    }
  } else {
    // Authentic Flag of Finland (White field + offset Nordic Blue Cross)
    const w = 46;
    const h = 28;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(fx, fy, w, h);
    ctx.fillStyle = "#003580";
    ctx.fillRect(fx + 12, fy, 7, h);
    ctx.fillRect(fx, fy + 10.5, w, 7);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx, fy, w, h);
  }
}

const GAME_LOGO_URLS = {
  everest: "/assets/aistudio/040273ac-aca6-402f-95ae-b8b7680d0555_removalai_preview_e35661fb.png",
  kiit: "/assets/aistudio/KIIT-logo-HD_6fe5601a.webp",
  himalayan: "/assets/aistudio/4_9332f1dc.jpg",
  therapeace: "/assets/aistudio/2_1df6be82.jpg",
  kritech: "/assets/aistudio/2_74c87e62.jpg",
  lits: "/assets/aistudio/1_a3aa7d21.jpg",
  landmark: "/assets/aistudio/5_3ef56afa.png",
  utu: "/assets/aistudio/University-of-Turku-Finland_efa054c7.png",
  rotaract: "/assets/aistudio/1_3d7a7448.jpg",
  ecell: "/assets/aistudio/5_307465ab.jpg",
  mlsa: "/assets/aistudio/images_a70eee4b.jpg",
  nss: "/assets/aistudio/3_97033e11.jpg",
  junction: "/assets/aistudio/junction-emblem-logo-white-no-background_f0a33518.png",
  sinceai: "/assets/aistudio/og-default_ba1422b6.png",
  nokia: "/assets/generated/nokia_hack_emblem.jpg",
} as const;

type GameLogoKey = keyof typeof GAME_LOGO_URLS;

function drawContainedLogo(
  ctx: CanvasRenderingContext2D,
  logos: Record<string, HTMLImageElement>,
  key: GameLogoKey,
  cx: number,
  cy: number,
  maxW: number,
  maxH: number,
  options?: { invert?: boolean; roundClip?: boolean },
) {
  const img = logos[key];
  if (!img || !img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return;

  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const dx = cx - w / 2;
  const dy = cy - h / 2;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  if (options?.roundClip) {
    const r = Math.min(maxW, maxH) / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
  }
  if (options?.invert) {
    ctx.filter = "brightness(0)";
  }
  ctx.drawImage(img, dx, dy, w, h);
  ctx.restore();
}

export function MarioWorld({
  unlockedAbilities,
  volunteeringSeen,
  finaleReached,
  onUnlockAbility,
  onDiscoverVolunteer,
  onReachFinale,
  onOpenContact,
}: WorldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<Record<string, HTMLImageElement>>({});

  const [muted, setMuted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [stageActive, setStageActive] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [playerPct, setPlayerPct] = useState(2);
  const [activeStopId, setActiveStopId] = useState<string>(STORY_STOPS[0].id);
  const [currentBiome, setCurrentBiome] = useState<BiomeId>("NEPAL_HOME");
  const [visitedStopIds, setVisitedStopIds] = useState<string[]>(["nepal-home"]);
  const [collectedCount, setCollectedCount] = useState(0);
  const [activeTransitLabel, setActiveTransitLabel] = useState<string | null>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const [subtitleLine, setSubtitleLine] = useState<string>(STORY_STOPS[0].subtitle);

  const callbacksRef = useRef({
    onUnlockAbility,
    onDiscoverVolunteer,
    onReachFinale,
  });

  const stateSetsRef = useRef({
    unlockedAbilities,
    volunteeringSeen,
    finaleReached,
    autoTour,
  });

  useEffect(() => {
    callbacksRef.current = {
      onUnlockAbility,
      onDiscoverVolunteer,
      onReachFinale,
    };
    stateSetsRef.current = {
      unlockedAbilities,
      volunteeringSeen,
      finaleReached,
      autoTour,
    };
  }, [
    onUnlockAbility,
    onDiscoverVolunteer,
    onReachFinale,
    unlockedAbilities,
    volunteeringSeen,
    finaleReached,
    autoTour,
  ]);

  const simRef = useRef({
    player: {
      x: 138,
      y: GROUND_Y - 42,
      vx: 0,
      vy: 0,
      w: 30,
      h: 42,
      onGround: true,
      facing: 1 as 1 | -1,
      walkPhase: 0,
      targetX: null as number | null,
      pendingAction: null as (() => void) | null,
      quipText: STORY_STOPS[0].quip,
      quipTimer: 4.5,
      capTossTimer: 0,
      danceTimer: 0,
      wearingGradCap: false,
    },
    transit: null as {
      stopId: string;
      kind: NonNullable<StoryStop["vehicleKind"]>;
      startX: number;
      endX: number;
      progress: number;
      duration: number;
      distanceKm: number;
      label: string;
    } | null,
    triggeredTransits: new Set<string>(),
    visitedStops: new Set<string>(["nepal-home"]),
    seenVolunteers: new Set<string>(),
    seenHackathons: new Set<string>(),
    collectedSkills: new Set<string>(),
    floatingUpgrades: [] as FloatingUpgrade[],
    scholarshipStamped: false,
    finaleActive: false,
    finaleTimer: 0,
    cameraX: 0,
    keys: { left: false, right: false },
    particles: [] as Particle[],
    snowflakes: [] as Snowflake[],
    elapsed: 0,
    inView: true,
    autoTourTimer: 0,
    autoTourIndex: 0,
  });

  const showSubtitle = useCallback(
    (params: {
      fallbackLine: string;
      quip?: string;
    }) => {
      setSubtitleLine(params.fallbackLine);
      if (params.quip) {
        simRef.current.player.quipText = params.quip;
        simRef.current.player.quipTimer = 4.2;
      }
    },
    [],
  );

  const spawnBurst = useCallback(
    (x: number, y: number, color: string, count = 12) => {
      const sim = simRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 65 + Math.random() * 145;
        sim.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 95,
          life: 0,
          maxLife: 0.8 + Math.random() * 0.3,
          color,
          size: 4 + Math.random() * 3,
        });
      }
    },
    [],
  );

  const spawnUpgradePopup = useCallback(
    (x: number, title: string, skillsText: string, color: string) => {
      simRef.current.floatingUpgrades.push({
        x,
        y: GROUND_Y - 134,
        title,
        skillsText,
        life: 0,
        maxLife: 6.8,
        color,
      });
    },
    [],
  );

  const unlockStop = useCallback(
    (stop: StoryStop) => {
      const sim = simRef.current;
      const firstVisit = !sim.visitedStops.has(stop.id);
      sim.visitedStops.add(stop.id);
      setActiveStopId(stop.id);
      if (firstVisit) {
        setVisitedStopIds(Array.from(sim.visitedStops));
      }
      sim.player.quipText = stop.quip;
      sim.player.quipTimer = 4.6;

      const isUpgradeStop = stop.id !== "nepal-home" && (stop.skillsGained?.length || stop.kind === "finale");
      if (isUpgradeStop) {
        sim.player.danceTimer = 2.6;
      }

      if (stop.buildingKind === "everest-school") {
        playSchoolBellSfx();
        playUpgradeFanfareSfx();
      } else if (stop.buildingKind === "kiit-grad") {
        playCrowdCheerSfx();
        playUpgradeFanfareSfx();
        sim.player.wearingGradCap = true;
        if (firstVisit) sim.player.capTossTimer = 2.4;
      } else if (stop.buildingKind === "kritech-studio" || stop.buildingKind === "lumbini-college") {
        playTechBeepSfx();
        playUpgradeFanfareSfx();
      } else if (stop.kind === "finale") {
        playFinaleSfx();
      } else if (isUpgradeStop) {
        playUpgradeFanfareSfx();
      } else if (firstVisit) {
        playAbilitySfx();
      } else {
        playTapSfx();
      }

      if (stop.kind === "finale") {
        if (!sim.finaleActive) {
          sim.finaleActive = true;
          sim.finaleTimer = 0;
          spawnBurst(stop.x, GROUND_Y - 120, "#10b981", 24);
          spawnBurst(stop.x + 28, GROUND_Y - 140, "#fbbf24", 18);
          callbacksRef.current.onReachFinale();
        }
      } else if (stop.abilityId) {
        if (firstVisit || !stateSetsRef.current.unlockedAbilities.includes(stop.abilityId)) {
          spawnBurst(stop.x, GROUND_Y - 130, stop.accent, 18);
          spawnBurst(stop.x, GROUND_Y - 105, "#fbbf24", 10);
          callbacksRef.current.onUnlockAbility(stop.abilityId);
        }
        if (stop.skillsGained && stop.skillsGained.length > 0 && stop.id !== "nepal-home") {
          const headline =
            stop.id === "kiit-2"
              ? "8.62 / 10 CGPA · UPGRADED!"
              : stop.id === "pte-score"
                ? "PTE 90 / 90 · ACHIEVED!"
                : `UPGRADED · ${stop.abilityTitle?.toUpperCase() ?? "SKILL UP"}`;
          spawnUpgradePopup(stop.x, headline, `+ ${stop.skillsGained.join(" · ")}`, stop.accent);
        }
      }

      showSubtitle({
        fallbackLine: stop.subtitle,
      });
    },
    [showSubtitle, spawnBurst, spawnUpgradePopup],
  );

  const triggerVolunteer = useCallback(
    (vol: VolunteerSpot) => {
      const sim = simRef.current;
      const first = !sim.seenVolunteers.has(vol.id);
      sim.seenVolunteers.add(vol.id);
      if (first) {
        playVolunteerSfx();
        spawnBurst(vol.x, GROUND_Y - 82, vol.color, 12);
        callbacksRef.current.onDiscoverVolunteer(vol.id);
      } else {
        playTapSfx();
      }

      showSubtitle({
        fallbackLine: `${vol.title}: ${vol.detail}`,
      });
    },
    [showSubtitle, spawnBurst],
  );

  const triggerHackathon = useCallback(
    (hack: HackathonSpot) => {
      const sim = simRef.current;
      const first = !sim.seenHackathons.has(hack.id);
      sim.seenHackathons.add(hack.id);
      if (first) {
        playHackathonSfx();
        spawnBurst(hack.x, GROUND_Y - 82, hack.color, 14);
      } else {
        playTapSfx();
      }

      showSubtitle({
        fallbackLine: `${hack.title}: ${hack.detail}`,
      });
    },
    [showSubtitle, spawnBurst],
  );

  const startTransit = useCallback(
    (stop: StoryStop) => {
      const sim = simRef.current;
      if (!stop.vehicleKind || !stop.targetX || sim.transit) return;

      sim.triggeredTransits.add(stop.id);
      sim.visitedStops.add(stop.id);
      setVisitedStopIds(Array.from(sim.visitedStops));
      setActiveStopId(stop.id);
      sim.player.targetX = null;
      sim.player.pendingAction = null;
      sim.player.vy = 0;
      sim.player.vx = 0;
      sim.player.facing = 1;
      sim.player.danceTimer = 0;
      sim.player.quipText = stop.quip;
      sim.player.quipTimer = 4.2;

      const isPlane = stop.vehicleKind === "plane-finland";
      const distanceKm = isPlane ? 6800 : 1120;
      const label = isPlane
        ? "Flight to Finland (6,800 km)"
        : stop.vehicleKind.includes("india")
          ? "Train to India (1,150 km)"
          : "Train to Nepal (1,100 km)";

      setActiveTransitLabel(label);

      if (isPlane) {
        playPlaneSfx();
        spawnBurst(stop.x, GROUND_Y - 80, "#2563eb", 16);
      } else {
        playTrainSfx();
        spawnBurst(stop.x, GROUND_Y - 80, stop.accent, 10);
      }

      showSubtitle({
        fallbackLine: stop.subtitle,
      });

      sim.transit = {
        stopId: stop.id,
        kind: stop.vehicleKind,
        startX: stop.x,
        endX: stop.targetX,
        progress: 0,
        duration: isPlane ? 4.3 : 2.35,
        distanceKm,
        label,
      };
    },
    [showSubtitle, spawnBurst],
  );

  const triggerJump = useCallback(() => {
    const sim = simRef.current;
    setStageActive(true);
    startBgMusic();
    if (sim.transit) return;
    const p = sim.player;
    if (p.onGround) {
      p.vy = JUMP_VEL;
      p.onGround = false;
      playJumpSfx();
    }
  }, []);

  const goToStop = useCallback(
    (stop: StoryStop, keepAutoTour = false) => {
      setStageActive(true);
      startBgMusic();
      if (!keepAutoTour) setAutoTour(false);
      const sim = simRef.current;
      if (sim.transit) return;
      playTapSfx();
      setActiveStopId(stop.id);
      setCurrentBiome(getBiomeForX(stop.x));

      const dist = Math.abs(stop.x - (sim.player.x + sim.player.w / 2));
      if (dist > 700) {
        sim.player.x = Math.max(24, stop.x - 160);
        sim.player.y = GROUND_Y - sim.player.h;
        sim.player.vx = 0;
      }

      if (stop.kind === "transit") {
        sim.player.targetX = stop.x;
        sim.player.pendingAction = () => startTransit(stop);
      } else {
        sim.player.targetX = stop.x;
        sim.player.pendingAction = () => unlockStop(stop);
      }
    },
    [startTransit, unlockStop],
  );

  const movePlayerTo = useCallback((wx: number, pendingAction: (() => void) | null = null, jump = false) => {
    setAutoTour(false);
    startBgMusic();
    const sim = simRef.current;
    if (sim.transit) return;
    sim.player.targetX = Math.max(24, Math.min(WORLD_WIDTH - 24, wx));
    sim.player.pendingAction = pendingAction;
    if (jump) triggerJump();
  }, [triggerJump]);

  const toggleAutoTour = useCallback(() => {
    playTapSfx();
    setStageActive(true);
    setAutoTour((prev) => {
      const next = !prev;
      if (next) {
        startBgMusic();
        const sim = simRef.current;
        sim.autoTourIndex = 0;
        sim.autoTourTimer = 0.25;
      }
      return next;
    });
  }, []);

  const resetWorld = useCallback(() => {
    playTapSfx();
    setAutoTour(false);
    setActiveTransitLabel(null);
    const sim = simRef.current;
    sim.player = {
      x: 138,
      y: GROUND_Y - 42,
      vx: 0,
      vy: 0,
      w: 30,
      h: 42,
      onGround: true,
      facing: 1,
      walkPhase: 0,
      targetX: null,
      pendingAction: null,
      quipText: STORY_STOPS[0].quip,
      quipTimer: 4.5,
      capTossTimer: 0,
      danceTimer: 0,
      wearingGradCap: false,
    };
    sim.transit = null;
    sim.triggeredTransits = new Set<string>();
    sim.visitedStops = new Set<string>(["nepal-home"]);
    sim.seenVolunteers = new Set<string>();
    sim.seenHackathons = new Set<string>();
    sim.collectedSkills = new Set<string>();
    sim.floatingUpgrades = [];
    sim.scholarshipStamped = false;
    sim.finaleActive = false;
    sim.finaleTimer = 0;
    sim.cameraX = 0;
    sim.particles = [];
    setMusicBiome("NEPAL_HOME");
    setSubtitleLine(STORY_STOPS[0].subtitle);
    setPlayerPct(2);
    setActiveStopId(STORY_STOPS[0].id);
    setCurrentBiome("NEPAL_HOME");
    setVisitedStopIds(["nepal-home"]);
    setCollectedCount(0);
  }, []);

  const toggleSound = useCallback(() => {
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    setMuted(!next);
    if (next) {
      playCoinSfx();
      if (isMusicEnabled()) startBgMusic();
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const next = !isMusicEnabled();
    setMusicEnabled(next);
    setMusicOn(next);
    if (next && isSoundEnabled()) {
      playTapSfx();
      startBgMusic();
    }
  }, []);

  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        simRef.current.inView = entry.isIntersecting;
        if (!entry.isIntersecting) {
          stopBgMusic();
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    const onVis = () => {
      if (document.hidden) stopBgMusic();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      stopBgMusic();
    };
  }, []);

  useEffect(() => {
    const isTyping = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      return el?.tagName === "INPUT" || el?.tagName === "TEXTAREA" || el?.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      if (document.querySelector('[role="dialog"]')) return;
      const keys = simRef.current.keys;

      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keys.left = true;
        simRef.current.player.targetX = null;
        setAutoTour(false);
        setStageActive(true);
        startBgMusic();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keys.right = true;
        simRef.current.player.targetX = null;
        setAutoTour(false);
        setStageActive(true);
        startBgMusic();
      } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || (e.key === " " && stageActive)) {
        if (e.key === " " || e.key === "ArrowUp") e.preventDefault();
        triggerJump();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const keys = simRef.current.keys;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [stageActive, triggerJump]);

  useEffect(() => {
    if (Object.keys(logosRef.current).length === 0) {
      for (const [key, url] of Object.entries(GAME_LOGO_URLS)) {
        const img = new window.Image();
        img.src = url;
        logosRef.current[key] = img;
      }
    }

    if (simRef.current.snowflakes.length === 0) {
      const flakes: Snowflake[] = [];
      for (let i = 0; i < 90; i++) {
        flakes.push({
          x: 9500 + Math.random() * 1850,
          y: Math.random() * GROUND_Y,
          r: 2 + Math.random() * 2.5,
          speed: 22 + Math.random() * 36,
          drift: Math.random() * Math.PI * 2,
        });
      }
      simRef.current.snowflakes = flakes;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = performance.now();
    let hudTick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.floor(STAGE_HEIGHT * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      if (!simRef.current.inView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;

      const sim = simRef.current;
      const p = sim.player;
      const viewW = canvas.getBoundingClientRect().width || 900;

      if (!reducedMotion) sim.elapsed += dt;
      if (p.quipTimer > 0) p.quipTimer = Math.max(0, p.quipTimer - dt);
      if (p.capTossTimer > 0) p.capTossTimer = Math.max(0, p.capTossTimer - dt);
      if (p.danceTimer > 0) p.danceTimer = Math.max(0, p.danceTimer - dt);
      if (sim.finaleActive) sim.finaleTimer += dt;

      for (const flake of sim.snowflakes) {
        flake.y += flake.speed * dt;
        flake.x += Math.sin(sim.elapsed * 1.4 + flake.drift) * 14 * dt;
        if (flake.y > GROUND_Y) {
          flake.y = -4;
          flake.x = 9500 + ((flake.x - 9500 + 1850) % 1850);
        }
      }

      if (stateSetsRef.current.autoTour && !sim.transit && p.targetX === null) {
        sim.autoTourTimer -= dt;
        if (sim.autoTourTimer <= 0) {
          const idx = sim.autoTourIndex;
          if (idx < STORY_STOPS.length) {
            const stop = STORY_STOPS[idx];
            sim.autoTourIndex += 1;
            sim.autoTourTimer =
              stop.vehicleKind === "plane-finland" ? 4.9 : stop.kind === "transit" ? 2.8 : 2.9;
            p.targetX = stop.x;
            p.pendingAction =
              stop.kind === "transit" ? () => startTransit(stop) : () => unlockStop(stop);
          } else {
            setAutoTour(false);
          }
        }
      }

      if (sim.transit) {
        const t = sim.transit;
        t.progress = Math.min(1, t.progress + dt / t.duration);
        const eased = t.progress < 0.5 ? 2 * t.progress * t.progress : 1 - Math.pow(-2 * t.progress + 2, 2) / 2;
        const currX = t.startX + (t.endX - t.startX) * eased;

        if (t.kind === "plane-finland") {
          const arc = Math.sin(t.progress * Math.PI);
          p.x = currX - p.w / 2;
          p.y = GROUND_Y - 58 - arc * 175;
          const liveKm = Math.round(t.progress * 6800);
          const liveAlt = Math.round(arc * 36000);
          setActiveTransitLabel(`Flight to Finland · ${formatKm(liveKm)} / 6,800 KM · ${formatKm(liveAlt)} FT`);
          if (Math.random() < 0.42) {
            sim.particles.push({
              x: p.x - 28,
              y: p.y + 18,
              vx: -36,
              vy: 4,
              life: 0,
              maxLife: 0.55,
              color: "#ffffff",
              size: 6,
            });
          }
        } else {
          p.x = currX - p.w / 2;
          p.y = GROUND_Y - 50;
          const liveKm = Math.round(t.progress * t.distanceKm);
          setActiveTransitLabel(`${t.label.split("(")[0].trim()} · ${formatKm(liveKm)} / ${formatKm(t.distanceKm)} KM`);
          if (Math.random() < 0.3) {
            sim.particles.push({
              x: currX + 26,
              y: GROUND_Y - 84,
              vx: -20,
              vy: -38,
              life: 0,
              maxLife: 0.65,
              color: "#e2e8f0",
              size: 7,
            });
          }
        }

        if (t.progress >= 1) {
          const arrivedBiome = getBiomeForX(t.endX);
          sim.transit = null;
          setActiveTransitLabel(null);
          p.x = t.endX;
          p.y = GROUND_Y - p.h;
          p.vy = 0;
          p.onGround = true;
          if (arrivedBiome !== "INDIA_2") p.wearingGradCap = false;
          setMusicBiome(arrivedBiome);
          if (isIndiaBiome(arrivedBiome)) {
            p.quipText = "Sunny Indian plains. Shades equipped.";
          } else if (arrivedBiome === "NEPAL_INTERN" || arrivedBiome === "NEPAL_WORK") {
            p.quipText = "Back in Nepal's crisp mountain air.";
          } else if (arrivedBiome === "FINLAND") {
            p.quipText = "Snowy Turku reached. Winter parka on.";
          }
          p.quipTimer = 4.2;
          spawnBurst(p.x + p.w / 2, GROUND_Y - 68, "#059669", 12);
        }
      } else {
        let moveDir = 0;
        if (sim.keys.left) moveDir -= 1;
        if (sim.keys.right) moveDir += 1;

        if (moveDir === 0 && p.targetX !== null) {
          const diff = p.targetX - (p.x + p.w / 2);
          if (Math.abs(diff) > 8) {
            moveDir = diff > 0 ? 1 : -1;
          } else {
            p.targetX = null;
            p.vx = 0;
            if (p.pendingAction) {
              const act = p.pendingAction;
              p.pendingAction = null;
              act();
            }
          }
        }

        if (moveDir !== 0) {
          p.vx = moveDir * MOVE_SPEED;
          p.facing = moveDir > 0 ? 1 : -1;
          p.walkPhase += dt * 13;
        } else {
          p.vx *= Math.pow(0.001, dt);
          if (Math.abs(p.vx) < 4) p.vx = 0;
        }

        p.x += p.vx * dt;
        p.x = Math.max(20, Math.min(WORLD_WIDTH - p.w - 20, p.x));

        if (!sim.scholarshipStamped && p.x + p.w / 2 >= 1100) {
          sim.scholarshipStamped = true;
          playCoinSfx();
          spawnBurst(1110, GROUND_Y - 125, "#fbbf24", 14);
        }

        // Collectible Skill Pickups along the way
        for (const sk of SKILL_TOKENS) {
          if (!sim.collectedSkills.has(sk.id) && Math.abs(p.x + p.w / 2 - sk.x) < 28) {
            sim.collectedSkills.add(sk.id);
            setCollectedCount(sim.collectedSkills.size);
            playSkillOrbSfx();
            spawnBurst(sk.x, GROUND_Y - sk.yOffset, sk.color, 10);
            spawnUpgradePopup(sk.x, "SKILL GAINED", `+ ${sk.label}`, sk.color);
          }
        }

        for (const stop of STORY_STOPS) {
          if (
            stop.kind === "transit" &&
            !sim.triggeredTransits.has(stop.id) &&
            moveDir > 0 &&
            Math.abs(p.x + p.w / 2 - stop.x) < 28
          ) {
            startTransit(stop);
            break;
          }
        }

        for (const stop of STORY_STOPS) {
          if (stop.kind !== "transit" && Math.abs(p.x + p.w / 2 - stop.x) < 38) {
            if (!sim.visitedStops.has(stop.id)) {
              unlockStop(stop);
            }
          }
        }

        for (const vol of VOLUNTEER_SPOTS) {
          if (!sim.seenVolunteers.has(vol.id) && Math.abs(p.x + p.w / 2 - vol.x) < 32) {
            triggerVolunteer(vol);
          }
        }

        for (const hack of HACKATHON_SPOTS) {
          if (!sim.seenHackathons.has(hack.id) && Math.abs(p.x + p.w / 2 - hack.x) < 32) {
            triggerHackathon(hack);
          }
        }

        p.vy += GRAVITY * dt;
        p.y += p.vy * dt;
        p.onGround = false;
        if (p.y + p.h >= GROUND_Y) {
          p.y = GROUND_Y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      }

      const targetCam = Math.max(0, Math.min(WORLD_WIDTH - viewW, p.x - viewW * 0.36));
      sim.cameraX += (targetCam - sim.cameraX) * Math.min(1, dt * 8.2);

      hudTick += dt;
      if (hudTick > 0.14) {
        hudTick = 0;
        const centerX = p.x + p.w / 2;
        const pct = Math.min(100, Math.max(1, Math.round((centerX / 10900) * 100)));
        const nextBiome = getBiomeForX(centerX);
        const nearest = findNearestStop(centerX);
        setPlayerPct(pct);
        setCurrentBiome(nextBiome);
        setActiveStopId((prev) => (prev === nearest.id ? prev : nearest.id));
        setMusicBiome(nextBiome);
      }

      sim.floatingUpgrades = sim.floatingUpgrades.filter((up) => {
        up.life += dt;
        up.y -= 5.2 * dt;
        return up.life < up.maxLife;
      });

      sim.particles = sim.particles.filter((pt) => {
        pt.life += dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.color !== "#e2e8f0" && pt.color !== "#ffffff") pt.vy += 420 * dt;
        return pt.life < pt.maxLife;
      });

      // ─── CANVAS RENDER ───
      ctx.clearRect(0, 0, viewW, STAGE_HEIGHT);
      const cam = sim.cameraX;
      const worldCenter = cam + viewW * 0.5;
      const skyBiome = getBiomeForX(worldCenter);

      // 1) Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      if (skyBiome === "NEPAL_HOME") {
        skyGrad.addColorStop(0, "#bfdbfe");
        skyGrad.addColorStop(1, "#f0f9ff");
      } else if (isIndiaBiome(skyBiome)) {
        skyGrad.addColorStop(0, "#fde047");
        skyGrad.addColorStop(0.55, "#fef3c7");
        skyGrad.addColorStop(1, "#fffbeb");
      } else if (skyBiome === "NEPAL_INTERN" || skyBiome === "NEPAL_WORK") {
        skyGrad.addColorStop(0, "#bae6fd");
        skyGrad.addColorStop(1, "#ecfdf5");
      } else if (skyBiome === "FLIGHT") {
        skyGrad.addColorStop(0, "#1e3a8a");
        skyGrad.addColorStop(0.55, "#3b82f6");
        skyGrad.addColorStop(1, "#dbeafe");
      } else {
        skyGrad.addColorStop(0, "#090f24");
        skyGrad.addColorStop(1, "#1e3a5f");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, viewW, GROUND_Y);

      // 2) Sun in India / Aurora & Stars in Flight & Finland
      if (isIndiaBiome(skyBiome)) {
        const sunX = viewW * 0.8;
        const sunY = 74;
        ctx.save();
        ctx.fillStyle = "rgba(245, 158, 11, 0.25)";
        ctx.beginPath();
        ctx.arc(sunX, sunY, 54 + Math.sin(sim.elapsed * 2.4) * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      } else if (skyBiome === "FINLAND" || skyBiome === "FLIGHT") {
        ctx.fillStyle = "#e2e8f0";
        for (let s = 0; s < 32; s++) {
          const sx = ((s * 97 - cam * 0.1) % viewW + viewW) % viewW;
          const sy = 16 + ((s * 47) % 130);
          ctx.fillRect(sx, sy, 2, 2);
        }
        if (skyBiome === "FINLAND") {
          ctx.save();
          for (let band = 0; band < 3; band++) {
            ctx.beginPath();
            ctx.moveTo(0, 78 + band * 18);
            for (let x = 0; x <= viewW; x += 28) {
              const wave = Math.sin(x * 0.014 + sim.elapsed * 1.15 + band) * 19;
              ctx.lineTo(x, 68 + band * 16 + wave);
            }
            ctx.strokeStyle = band === 0 ? "rgba(52, 211, 153, 0.4)" : "rgba(45, 212, 191, 0.26)";
            ctx.lineWidth = 15;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Clouds
      const cloudXs = [
        180, 720, 1280, 1900, 2600, 3250, 3900, 4550, 5200, 5850, 6600, 7250,
        8250, 8550, 8850, 9150,
      ];
      cloudXs.forEach((cx, idx) => {
        const sx = cx - cam * 0.42 - sim.elapsed * 7;
        if (sx < -140 || sx > viewW + 140) return;
        const isFlightCloud = cx > 8100;
        const cy = isFlightCloud ? 72 + (idx % 4) * 38 : 42 + (idx % 3) * 24;
        ctx.fillStyle = isIndiaBiome(skyBiome) ? "#fff7ed" : "#ffffff";
        ctx.fillRect(sx, cy, isFlightCloud ? 78 : 56, 16);
        ctx.fillRect(sx + 14, cy - 10, isFlightCloud ? 46 : 32, 12);
        ctx.strokeStyle = isIndiaBiome(skyBiome) ? "#f59e0b" : "#94a3b8";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx, cy, isFlightCloud ? 78 : 56, 16);
      });

      // Parallax Scenery
      const mountainPeaks = [180, 490, 820, 1140, 3560, 3890, 6240, 6620, 7020, 7420, 7820, 8180];
      mountainPeaks.forEach((mx, i) => {
        const sx = mx - cam * 0.68;
        if (sx < -180 || sx > viewW + 180) return;
        const h = i % 2 === 0 ? 156 : 122;
        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.moveTo(sx - 135, GROUND_Y);
        ctx.lineTo(sx, GROUND_Y - h);
        ctx.lineTo(sx + 135, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(sx - 44, GROUND_Y - h + 50);
        ctx.lineTo(sx, GROUND_Y - h);
        ctx.lineTo(sx + 44, GROUND_Y - h + 50);
        ctx.lineTo(sx + 15, GROUND_Y - h + 40);
        ctx.lineTo(sx, GROUND_Y - h + 52);
        ctx.lineTo(sx - 17, GROUND_Y - h + 42);
        ctx.closePath();
        ctx.fill();
      });

      [1940, 2110, 2440, 2820, 4760, 5040, 5400].forEach((px) => {
        const sx = px - cam * 0.84;
        if (sx < -70 || sx > viewW + 70) return;
        const sway = Math.sin(sim.elapsed * 2.2 + px * 0.01) * 3;
        ctx.fillStyle = "#92400e";
        ctx.fillRect(sx - 4, GROUND_Y - 76, 8, 76);
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(sx - 24 + sway, GROUND_Y - 84, 48, 10);
        ctx.fillRect(sx - 15 + sway, GROUND_Y - 94, 30, 10);
      });

      if (skyBiome === "FLIGHT") {
        ctx.fillStyle = "rgba(30, 64, 175, 0.34)";
        ctx.fillRect(0, GROUND_Y - 26, viewW, 26);
      }

      [9820, 9950, 10340, 10760, 11080].forEach((tx, idx) => {
        const sx = tx - cam * 0.88;
        if (sx < -70 || sx > viewW + 70) return;
        const h = idx % 2 === 0 ? 96 : 78;
        ctx.fillStyle = "#475569";
        ctx.fillRect(sx - 4, GROUND_Y - 18, 8, 18);
        ctx.fillStyle = "#065f46";
        ctx.beginPath();
        ctx.moveTo(sx - 28, GROUND_Y - 18);
        ctx.lineTo(sx, GROUND_Y - h);
        ctx.lineTo(sx + 28, GROUND_Y - 18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(sx - 13, GROUND_Y - h + 28);
        ctx.lineTo(sx, GROUND_Y - h);
        ctx.lineTo(sx + 13, GROUND_Y - h + 28);
        ctx.closePath();
        ctx.fill();
      });

      // ─── WORLD-SPACE GROUND & INFRASTRUCTURE ───
      ctx.save();
      ctx.translate(-cam, 0);

      const groundSegments: [number, number, string, string][] = [
        [0, 1560, "#059669", "#cbd5e1"],
        [1560, 3250, "#d97706", "#fde68a"],
        [3250, 4480, "#10b981", "#d1fae5"],
        [4480, 5820, "#d97706", "#fde68a"],
        [5820, 8420, "#10b981", "#d1fae5"],
        [8420, 9620, "#1e3a8a", "#0f172a"],
        [9620, WORLD_WIDTH, "#ffffff", "#94a3b8"],
      ];
      groundSegments.forEach(([x1, x2, topColor, bodyColor]) => {
        ctx.fillStyle = topColor;
        ctx.fillRect(x1, GROUND_Y - 6, x2 - x1, 8);
        ctx.fillStyle = bodyColor;
        ctx.fillRect(x1, GROUND_Y + 2, x2 - x1, STAGE_HEIGHT - GROUND_Y);
      });
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, GROUND_Y + 2, WORLD_WIDTH, 3);

      // Railway sleeper tracks cleanly between stations
      [
        [1265, 1915],
        [2905, 3555],
        [4125, 4775],
        [5425, 6055],
      ].forEach(([s, e]) => {
        ctx.fillStyle = "#78350f";
        for (let rx = s; rx < e; rx += 22) {
          ctx.fillRect(rx, GROUND_Y - 3, 12, 5);
        }
        ctx.fillStyle = "#334155";
        ctx.fillRect(s, GROUND_Y - 5, e - s, 3);
      });

      // Flight Scale Distance Markers across 6,800 km International Span
      ctx.fillStyle = "#334155";
      ctx.fillRect(8245, GROUND_Y - 6, 175, 8);
      ctx.fillRect(9580, GROUND_Y - 6, 170, 8);
      for (let d = 8560; d <= 9440; d += 220) {
        const kmMark = Math.round(((d - 8300) / (9680 - 8300)) * 6800);
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.fillRect(d - 42, GROUND_Y - 32, 84, 20);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${formatKm(kmMark)} KM`, d, GROUND_Y - 18);
      }
      ctx.textAlign = "left";

      // Non-overlapping Authentic Country Flags at clean open spaces
      for (const fl of FLAG_SPOTS) {
        drawCountryFlag(ctx, fl.country, fl.x, GROUND_Y - 126, sim.elapsed);
      }

      // Indian Embassy Scholarship Arch cleanly spaced at x = 1110
      {
        const sx = 1110;
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(sx - 5, GROUND_Y - 118, 10, 116);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.strokeRect(sx - 5, GROUND_Y - 118, 10, 116);
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(sx - 72, GROUND_Y - 150, 144, 32);
        ctx.strokeRect(sx - 72, GROUND_Y - 150, 144, 32);
        ctx.textAlign = "center";
        ctx.fillStyle = "#92400e";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.fillText("INDIAN EMBASSY", sx, GROUND_Y - 137);
        ctx.fillStyle = "#0f172a";
        ctx.fillText("COMPEX SCHOLARSHIP", sx, GROUND_Y - 124);
      }
      ctx.textAlign = "left";

      // ─── COLLECTIBLE SKILL TOKENS ALONG THE WAY ───
      for (const sk of SKILL_TOKENS) {
        if (sim.collectedSkills.has(sk.id)) continue;
        const bobY = Math.sin(sim.elapsed * 4 + sk.x * 0.02) * 4;
        const ty = GROUND_Y - sk.yOffset + bobY;
        ctx.save();
        ctx.fillStyle = sk.color;
        ctx.beginPath();
        ctx.arc(sk.x, ty, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(sk.x - 3, ty - 3, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(sk.x - 34, ty - 30, 68, 15);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 8px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(sk.label, sk.x, ty - 19);
        ctx.restore();
      }

      // ─── LANDMARK BUILDINGS ───
      for (const stop of STORY_STOPS) {
        if (stop.kind !== "landmark") continue;
        const bx = stop.x;

        if (stop.buildingKind === "nepal-house") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 54, GROUND_Y - 88, 112, 86);
          ctx.fillStyle = "#fff7ed";
          ctx.fillRect(bx - 57, GROUND_Y - 91, 112, 44);
          ctx.fillStyle = "#b91c1c";
          ctx.fillRect(bx - 57, GROUND_Y - 47, 112, 42);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 57, GROUND_Y - 91, 112, 86);
          ctx.fillStyle = "#92400e";
          ctx.beginPath();
          ctx.moveTo(bx - 68, GROUND_Y - 91);
          ctx.lineTo(bx - 1, GROUND_Y - 128);
          ctx.lineTo(bx + 66, GROUND_Y - 91);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#78350f";
          ctx.fillRect(bx - 42, GROUND_Y - 76, 22, 20);
          ctx.fillRect(bx + 18, GROUND_Y - 76, 22, 20);
          ctx.fillRect(bx - 12, GROUND_Y - 42, 24, 37);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(bx - 50, GROUND_Y - 16, 12, 12);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 12px 'Pixelify Sans', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("NEPAL HOME", bx - 1, GROUND_Y - 138);
          ctx.textAlign = "left";
        } else if (stop.buildingKind === "everest-school") {
          // School body with "12 YEARS" crown cleanly on top (NO flag on school!)
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 90, GROUND_Y - 114, 184, 112);
          ctx.fillStyle = "#eff6ff";
          ctx.fillRect(bx - 93, GROUND_Y - 117, 184, 112);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 93, GROUND_Y - 117, 184, 112);
          // Main school fascia
          ctx.fillStyle = "#1d4ed8";
          ctx.fillRect(bx - 93, GROUND_Y - 141, 184, 24);
          ctx.strokeRect(bx - 93, GROUND_Y - 141, 184, 24);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 8.5px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("EVEREST ENGLISH BOARDING", bx - 1, GROUND_Y - 126);
          // "12 YEARS" crown at the top of school
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(bx - 48, GROUND_Y - 163, 94, 22);
          ctx.strokeRect(bx - 48, GROUND_Y - 163, 94, 22);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.fillText("12 YEARS", bx - 1, GROUND_Y - 148);
          ctx.textAlign = "left";
          // Classroom windows & portico
          ctx.fillStyle = "#93c5fd";
          for (let wx = -74; wx <= 50; wx += 41) {
            ctx.fillRect(bx + wx, GROUND_Y - 98, 24, 22);
            ctx.strokeRect(bx + wx, GROUND_Y - 98, 24, 22);
          }
          ctx.fillStyle = "#1e3a8a";
          ctx.fillRect(bx - 16, GROUND_Y - 46, 32, 41);
          drawContainedLogo(ctx, logosRef.current, "everest", bx - 1, GROUND_Y - 82, 42, 42);
        } else if (stop.buildingKind === "kiit-campus") {
          // Large Monumental 3-Wing University Campus for KIIT University
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 126, GROUND_Y - 102, 256, 100);
          // Left & right academic wings
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(bx - 129, GROUND_Y - 105, 256, 100);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 129, GROUND_Y - 105, 256, 100);
          // Taller central heritage block
          ctx.fillStyle = "#fde68a";
          ctx.fillRect(bx - 56, GROUND_Y - 134, 112, 129);
          ctx.strokeRect(bx - 56, GROUND_Y - 134, 112, 129);
          // Grand university dome & spire
          ctx.fillStyle = "#d97706";
          ctx.beginPath();
          ctx.arc(bx, GROUND_Y - 134, 40, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 2, GROUND_Y - 190, 4, 16);
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.arc(bx, GROUND_Y - 192, 4, 0, Math.PI * 2);
          ctx.fill();
          // Wing windows
          ctx.fillStyle = "#38bdf8";
          for (const wy of [92, 62]) {
            for (const wx of [-114, -84, 68, 98]) {
              ctx.fillRect(bx + wx, GROUND_Y - wy, 16, 18);
              ctx.strokeRect(bx + wx, GROUND_Y - wy, 16, 18);
            }
          }
          // Portico pillars & central archway
          ctx.fillStyle = "#fffbeb";
          for (const colX of [-44, -22, 14, 36]) {
            ctx.fillRect(bx + colX, GROUND_Y - 94, 8, 89);
            ctx.strokeRect(bx + colX, GROUND_Y - 94, 8, 89);
          }
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 15, GROUND_Y - 52, 30, 47);
          drawContainedLogo(ctx, logosRef.current, "kiit", bx, GROUND_Y - 104, 42, 34);
          // Banner plaque
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 88, GROUND_Y - 154, 176, 20);
          ctx.fillStyle = "#fbbf24";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("KIIT UNIVERSITY · B.TECH", bx, GROUND_Y - 140);
          ctx.textAlign = "left";
        } else if (stop.buildingKind === "himalayan-tower") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 58, GROUND_Y - 138, 120, 136);
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(bx - 61, GROUND_Y - 141, 120, 136);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 61, GROUND_Y - 141, 120, 136);
          ctx.fillStyle = "#38bdf8";
          for (let wy = 118; wy >= 62; wy -= 24) {
            ctx.fillRect(bx - 45, GROUND_Y - wy, 24, 14);
            ctx.fillRect(bx - 13, GROUND_Y - wy, 24, 14);
            ctx.fillRect(bx + 19, GROUND_Y - wy, 24, 14);
          }
          ctx.fillStyle = "#059669";
          ctx.fillRect(bx - 61, GROUND_Y - 163, 120, 22);
          ctx.strokeRect(bx - 61, GROUND_Y - 163, 120, 22);
          // "INTERNSHIP" crown badge right at top of Himalayan Capital building
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(bx - 48, GROUND_Y - 184, 94, 21);
          ctx.strokeRect(bx - 48, GROUND_Y - 184, 94, 21);
          ctx.textAlign = "center";
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 9.5px 'JetBrains Mono', monospace";
          ctx.fillText("INTERNSHIP", bx - 1, GROUND_Y - 170);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 9px 'JetBrains Mono', monospace";
          ctx.fillText("HIMALAYAN CAPITAL", bx - 1, GROUND_Y - 149);
          ctx.textAlign = "left";
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - 49, GROUND_Y - 40, 96, 26);
          ctx.strokeRect(bx - 49, GROUND_Y - 40, 96, 26);
          drawContainedLogo(ctx, logosRef.current, "himalayan", bx - 1, GROUND_Y - 27, 88, 22);
        } else if (stop.buildingKind === "kiit-grad") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 88, GROUND_Y - 120, 180, 118);
          ctx.fillStyle = "#fff7ed";
          ctx.fillRect(bx - 91, GROUND_Y - 123, 180, 118);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 91, GROUND_Y - 123, 180, 118);
          ctx.fillStyle = "#f59e0b";
          for (let mx = -78; mx <= 68; mx += 18) {
            ctx.fillRect(bx + mx, GROUND_Y - 121, 10, 8);
          }
          // Prominent CGPA crest banner
          ctx.fillStyle = "#dc2626";
          ctx.fillRect(bx - 82, GROUND_Y - 148, 164, 24);
          ctx.strokeRect(bx - 82, GROUND_Y - 148, 164, 24);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(bx - 56, GROUND_Y - 170, 112, 22);
          ctx.strokeRect(bx - 56, GROUND_Y - 170, 112, 22);
          ctx.textAlign = "center";
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.fillText("8.62 / 10 CGPA", bx, GROUND_Y - 155);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 9.5px 'JetBrains Mono', monospace";
          ctx.fillText("KIIT CONVOCATION HALL", bx, GROUND_Y - 132);
          // Central ceremonial plaque + KIIT logo
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(bx - 42, GROUND_Y - 96, 84, 30);
          ctx.strokeRect(bx - 42, GROUND_Y - 96, 84, 30);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 9px 'JetBrains Mono', monospace";
          ctx.fillText("B.TECH CSE", bx, GROUND_Y - 78);
          drawContainedLogo(ctx, logosRef.current, "kiit", bx - 64, GROUND_Y - 82, 28, 28);
          drawContainedLogo(ctx, logosRef.current, "kiit", bx + 64, GROUND_Y - 82, 28, 28);
          ctx.textAlign = "left";
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 18, GROUND_Y - 48, 36, 43);
        } else if (stop.buildingKind === "therapeace-loft") {
          // Modern Glass & Timber Startup Studio
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 70, GROUND_Y - 114, 144, 112);
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(bx - 73, GROUND_Y - 117, 144, 112);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 73, GROUND_Y - 117, 144, 112);
          // Warm cedar accent wing & angled modern glass canopy
          ctx.fillStyle = "#b45309";
          ctx.fillRect(bx - 73, GROUND_Y - 117, 36, 112);
          ctx.strokeRect(bx - 73, GROUND_Y - 117, 36, 112);
          // Floor-to-ceiling tinted curtain glass showcasing Therapeace emblem
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - 28, GROUND_Y - 102, 88, 52);
          ctx.strokeRect(bx - 28, GROUND_Y - 102, 88, 52);
          drawContainedLogo(ctx, logosRef.current, "therapeace", bx + 16, GROUND_Y - 76, 76, 44);
          // Rooftop garden strip
          ctx.fillStyle = "#10b981";
          ctx.fillRect(bx - 68, GROUND_Y - 125, 42, 8);
          // Header signage
          ctx.fillStyle = "#064e3b";
          ctx.fillRect(bx - 73, GROUND_Y - 140, 144, 23);
          ctx.strokeRect(bx - 73, GROUND_Y - 140, 144, 23);
          ctx.fillStyle = "#34d399";
          ctx.font = "700 9.5px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("THERAPEACE · CTO", bx - 1, GROUND_Y - 125);
          ctx.textAlign = "left";
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 10, GROUND_Y - 40, 26, 35);
        } else if (stop.buildingKind === "kritech-studio") {
          // Tall Multi-Storied Modern Tech Building (4 floors + penthouse sign)
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 64, GROUND_Y - 170, 132, 168);
          ctx.fillStyle = "#f1f5f9";
          ctx.fillRect(bx - 67, GROUND_Y - 173, 132, 168);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 67, GROUND_Y - 173, 132, 168);
          // 3 Upper office floors with illuminated dev screens
          for (const floorY of [142, 110, 78]) {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(bx - 54, GROUND_Y - floorY, 106, 22);
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(bx - 46, GROUND_Y - floorY + 5, 24, 12);
            ctx.fillStyle = "#34d399";
            ctx.fillRect(bx - 12, GROUND_Y - floorY + 5, 24, 12);
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(bx + 22, GROUND_Y - floorY + 5, 24, 12);
          }
          // Ground glass lobby with Kritech logo sign
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - 46, GROUND_Y - 44, 90, 39);
          ctx.strokeRect(bx - 46, GROUND_Y - 44, 90, 39);
          drawContainedLogo(ctx, logosRef.current, "kritech", bx - 1, GROUND_Y - 25, 80, 28);
          // Rooftop spire & tech banner
          ctx.fillStyle = "#0891b2";
          ctx.fillRect(bx - 67, GROUND_Y - 195, 132, 22);
          ctx.strokeRect(bx - 67, GROUND_Y - 195, 132, 22);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 9.5px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("KRITECH SOLUTION", bx - 1, GROUND_Y - 180);
          ctx.textAlign = "left";
        } else if (stop.buildingKind === "lumbini-college") {
          // Large Multi-Wing Technical Institute Named "LITS"
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 108, GROUND_Y - 126, 220, 124);
          ctx.fillStyle = "#fef9c3";
          ctx.fillRect(bx - 111, GROUND_Y - 129, 220, 124);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 111, GROUND_Y - 129, 220, 124);
          // Central raised clock/crest tower
          ctx.fillStyle = "#ede9fe";
          ctx.fillRect(bx - 46, GROUND_Y - 152, 92, 147);
          ctx.strokeRect(bx - 46, GROUND_Y - 152, 92, 147);
          // Prominent LITS crown sign
          ctx.fillStyle = "#7c3aed";
          ctx.fillRect(bx - 76, GROUND_Y - 176, 152, 24);
          ctx.strokeRect(bx - 76, GROUND_Y - 176, 152, 24);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 12px 'Pixelify Sans', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("LITS · SYSADMIN", bx, GROUND_Y - 159);
          ctx.textAlign = "left";
          // Server lab wing (left)
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 96, GROUND_Y - 104, 38, 72);
          ctx.fillStyle = Math.floor(sim.elapsed * 4) % 2 === 0 ? "#10b981" : "#38bdf8";
          ctx.fillRect(bx - 90, GROUND_Y - 94, 26, 6);
          ctx.fillRect(bx - 90, GROUND_Y - 76, 26, 6);
          ctx.fillRect(bx - 90, GROUND_Y - 58, 26, 6);
          // CS Classroom wing (right)
          ctx.fillStyle = "#e0e7ff";
          ctx.fillRect(bx + 56, GROUND_Y - 104, 42, 46);
          ctx.strokeRect(bx + 56, GROUND_Y - 104, 42, 46);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 9px 'JetBrains Mono', monospace";
          ctx.fillText("CS LAB", bx + 61, GROUND_Y - 77);
          // Central LITS crest & doorway
          drawContainedLogo(ctx, logosRef.current, "lits", bx, GROUND_Y - 94, 44, 44, {
            roundClip: true,
          });
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(bx - 28, GROUND_Y - 144, 56, 22);
          ctx.strokeRect(bx - 28, GROUND_Y - 144, 56, 22);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 11px 'Pixelify Sans', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("LITS", bx, GROUND_Y - 129);
          ctx.textAlign = "left";
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(bx - 16, GROUND_Y - 50, 32, 45);
        } else if (stop.buildingKind === "pte-pavilion") {
          // PTE Academic 90/90 Achievement Flag Standard (flag/milestone, not a building)
          const wave = Math.sin(sim.elapsed * 4.4) * 3.5;
          // Stone pedestal plinth
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(bx - 26, GROUND_Y - 14, 52, 12);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 26, GROUND_Y - 14, 52, 12);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(bx - 18, GROUND_Y - 22, 36, 8);
          ctx.strokeRect(bx - 18, GROUND_Y - 22, 36, 8);
          // Flagpole & golden star finial
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 2, GROUND_Y - 166, 4, 144);
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.arc(bx, GROUND_Y - 170, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Waving Achievement Pennant Flag
          ctx.beginPath();
          ctx.moveTo(bx + 2, GROUND_Y - 162);
          ctx.lineTo(bx + 98, GROUND_Y - 156 + wave);
          ctx.lineTo(bx + 84, GROUND_Y - 134 + wave * 0.6);
          ctx.lineTo(bx + 98, GROUND_Y - 112 + wave);
          ctx.lineTo(bx + 2, GROUND_Y - 108);
          ctx.closePath();
          ctx.fillStyle = "#0f172a";
          ctx.fill();
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          // Flag Label
          ctx.textAlign = "center";
          ctx.fillStyle = "#fbbf24";
          ctx.font = "700 8.5px 'JetBrains Mono', monospace";
          ctx.fillText("PTE ACADEMIC", bx + 46, GROUND_Y - 142 + wave * 0.45);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 13px 'Pixelify Sans', sans-serif";
          ctx.fillText("90 / 90", bx + 46, GROUND_Y - 122 + wave * 0.5);
          ctx.textAlign = "left";
        } else if (stop.buildingKind === "landmark-center") {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 64, GROUND_Y - 110, 132, 108);
          ctx.fillStyle = "#fff1f2";
          ctx.fillRect(bx - 67, GROUND_Y - 113, 132, 108);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 67, GROUND_Y - 113, 132, 108);
          ctx.fillStyle = "#e11d48";
          ctx.fillRect(bx - 67, GROUND_Y - 136, 132, 23);
          ctx.strokeRect(bx - 67, GROUND_Y - 136, 132, 23);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 9px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("LANDMARK EDUCATION", bx - 1, GROUND_Y - 121);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - 48, GROUND_Y - 96, 94, 42);
          ctx.strokeRect(bx - 48, GROUND_Y - 96, 94, 42);
          drawContainedLogo(ctx, logosRef.current, "landmark", bx - 1, GROUND_Y - 75, 84, 34);
          ctx.textAlign = "left";
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(bx - 13, GROUND_Y - 42, 26, 37);
        } else if (stop.buildingKind === "utu-campus") {
          // Large Grand Nordic University Complex for University of Turku
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 126, GROUND_Y - 116, 256, 114);
          ctx.fillStyle = "#991b1b";
          ctx.fillRect(bx - 129, GROUND_Y - 119, 256, 114);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx - 129, GROUND_Y - 119, 256, 114);
          // Snow-capped wing roofs
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(bx - 133, GROUND_Y - 127, 264, 8);
          ctx.strokeRect(bx - 133, GROUND_Y - 127, 264, 8);
          // Central tall clock & bell tower
          ctx.fillStyle = "#7f1d1d";
          ctx.fillRect(bx - 52, GROUND_Y - 166, 104, 161);
          ctx.strokeRect(bx - 52, GROUND_Y - 166, 104, 161);
          // Pediment gable + snowy peak
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.moveTo(bx - 62, GROUND_Y - 166);
          ctx.lineTo(bx, GROUND_Y - 204);
          ctx.lineTo(bx + 62, GROUND_Y - 166);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Illuminated tall library windows across both wings
          ctx.fillStyle = "#fde047";
          for (const wy of [98, 62]) {
            for (const wx of [-114, -84, 68, 98]) {
              ctx.fillRect(bx + wx, GROUND_Y - wy, 16, 22);
              ctx.strokeRect(bx + wx, GROUND_Y - wy, 16, 22);
            }
          }
          // UTU Crest + Clock Medallion
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 30, GROUND_Y - 148, 60, 22);
          ctx.fillStyle = "#34d399";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("UTU · M.SC", bx, GROUND_Y - 133);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - 36, GROUND_Y - 112, 72, 44);
          ctx.strokeRect(bx - 36, GROUND_Y - 112, 72, 44);
          drawContainedLogo(ctx, logosRef.current, "utu", bx, GROUND_Y - 90, 64, 36);
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(bx - 16, GROUND_Y - 52, 32, 47);
          // Main university nameplate banner above peak
          ctx.fillStyle = "#f8fafc";
          ctx.font = "700 13px 'Pixelify Sans', sans-serif";
          ctx.fillText("UNIVERSITY OF TURKU", bx, GROUND_Y - 214);
          ctx.textAlign = "left";

          // Interactive Snowman cleanly spaced at x = bx + 185 (10245)
          const smX = bx + 185;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(smX, GROUND_Y - 14, 11, 0, Math.PI * 2);
          ctx.arc(smX, GROUND_Y - 31, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#f97316";
          ctx.fillRect(smX + 2, GROUND_Y - 32, 6, 3);
          ctx.fillStyle = "#003580";
          ctx.fillRect(smX - 6, GROUND_Y - 42, 12, 5);
        }
      }

      // ─── VOLUNTEERING STATIONS (NON-OVERLAPPING) ───
      for (const vol of VOLUNTEER_SPOTS) {
        const seen = stateSetsRef.current.volunteeringSeen.includes(vol.id);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(vol.x - 2, GROUND_Y - 64, 4, 62);
        ctx.fillStyle = seen ? vol.color : "#ffffff";
        ctx.fillRect(vol.x - 48, GROUND_Y - 94, 96, 30);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.strokeRect(vol.x - 48, GROUND_Y - 94, 96, 30);
        ctx.textAlign = "center";
        ctx.fillStyle = seen ? "#ffffff" : "#0f172a";
        ctx.font = "700 8px 'JetBrains Mono', monospace";
        ctx.fillText("VOLUNTEER", vol.x, GROUND_Y - 82);
        ctx.fillText(vol.title, vol.x, GROUND_Y - 70);
        ctx.textAlign = "left";

        if (vol.id === "vol-rotaract") {
          drawContainedLogo(ctx, logosRef.current, "rotaract", vol.x, GROUND_Y - 118, 32, 32, {
            roundClip: true,
          });
        } else if (vol.id === "vol-ecell") {
          drawContainedLogo(ctx, logosRef.current, "ecell", vol.x, GROUND_Y - 118, 32, 32, {
            roundClip: true,
          });
        } else if (vol.id === "vol-mlsa") {
          drawContainedLogo(ctx, logosRef.current, "mlsa", vol.x, GROUND_Y - 118, 34, 34);
        } else if (vol.id === "vol-nss") {
          drawContainedLogo(ctx, logosRef.current, "nss", vol.x, GROUND_Y - 118, 32, 32, {
            roundClip: true,
          });
        } else if (vol.id === "vol-turku") {
          drawContainedLogo(ctx, logosRef.current, "junction", vol.x - 22, GROUND_Y - 120, 32, 32);
          drawContainedLogo(ctx, logosRef.current, "sinceai", vol.x + 22, GROUND_Y - 120, 42, 26);
        }
      }

      // ─── HACKATHON STATIONS ───
      for (const hack of HACKATHON_SPOTS) {
        const visited = sim.seenHackathons.has(hack.id);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(hack.x - 2, GROUND_Y - 64, 4, 62);
        ctx.fillStyle = visited ? hack.color : "#f8fafc";
        ctx.fillRect(hack.x - 50, GROUND_Y - 94, 100, 30);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.strokeRect(hack.x - 50, GROUND_Y - 94, 100, 30);
        ctx.textAlign = "center";
        ctx.fillStyle = visited ? "#ffffff" : "#1d4ed8";
        ctx.font = "700 8px 'JetBrains Mono', monospace";
        ctx.fillText("HACKATHON", hack.x, GROUND_Y - 82);
        ctx.fillText(hack.title, hack.x, GROUND_Y - 70);
        ctx.textAlign = "left";
        drawContainedLogo(ctx, logosRef.current, "nokia", hack.x, GROUND_Y - 118, 34, 34, {
          roundClip: true,
        });
      }

      // ─── ANIMATED VEHICLES ───
      for (const stop of STORY_STOPS) {
        if (stop.kind !== "transit") continue;
        const isMovingThis = sim.transit?.stopId === stop.id;
        let vx = stop.x;
        let vy = GROUND_Y - 4;
        if (isMovingThis && sim.transit) {
          const eased =
            sim.transit.progress < 0.5
              ? 2 * sim.transit.progress * sim.transit.progress
              : 1 - Math.pow(-2 * sim.transit.progress + 2, 2) / 2;
          vx = sim.transit.startX + (sim.transit.endX - sim.transit.startX) * eased;
          if (stop.vehicleKind === "plane-finland") {
            vy = GROUND_Y - 18 - Math.sin(sim.transit.progress * Math.PI) * 175;
          }
        } else if (sim.triggeredTransits.has(stop.id) && stop.targetX) {
          vx = stop.targetX - 75;
        }

        if (stop.vehicleKind !== "plane-finland") {
          const trainColor = stop.vehicleKind?.includes("india") ? "#dc2626" : "#059669";
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(vx - 54, vy - 56, 114, 48);
          ctx.fillStyle = trainColor;
          ctx.fillRect(vx - 57, vy - 59, 114, 48);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(vx - 57, vy - 59, 114, 48);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(vx - 57, vy - 66, 114, 8);
          ctx.strokeRect(vx - 57, vy - 66, 114, 8);
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(vx + 28, vy - 82, 16, 16);
          ctx.fillStyle = "#e0f2fe";
          ctx.fillRect(vx - 44, vy - 46, 26, 20);
          ctx.fillRect(vx - 8, vy - 46, 26, 20);
          ctx.fillRect(vx + 26, vy - 46, 22, 20);
          ctx.strokeRect(vx - 44, vy - 46, 26, 20);
          ctx.strokeRect(vx - 8, vy - 46, 26, 20);
          for (let wx = -40; wx <= 42; wx += 26) {
            ctx.fillStyle = "#1e293b";
            ctx.beginPath();
            ctx.arc(vx + wx, vy - 4, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.textAlign = "center";
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.fillText(isMovingThis ? "IN TRANSIT" : `EXPRESS ${stop.distanceLabel}`, vx, vy - 92);
          ctx.textAlign = "left";
        } else {
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(8215, GROUND_Y - 122, 18, 120);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.strokeRect(8215, GROUND_Y - 122, 18, 120);
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(8207, GROUND_Y - 140, 34, 18);
          ctx.strokeRect(8207, GROUND_Y - 140, 34, 18);

          ctx.save();
          const tilt = isMovingThis ? Math.cos(sim.transit!.progress * Math.PI) * -0.2 : 0;
          ctx.translate(vx, vy - 34);
          ctx.rotate(tilt);
          ctx.fillStyle = "#003580";
          ctx.beginPath();
          ctx.moveTo(-54, -10);
          ctx.lineTo(-70, -40);
          ctx.lineTo(-36, -40);
          ctx.lineTo(-24, -10);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-58, -16, 122, 30);
          ctx.strokeRect(-58, -16, 122, 30);
          ctx.fillStyle = "#003580";
          ctx.beginPath();
          ctx.moveTo(64, -16);
          ctx.lineTo(84, 0);
          ctx.lineTo(64, 14);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#38bdf8";
          for (let px = -42; px <= 44; px += 18) {
            ctx.fillRect(px, -7, 10, 9);
          }
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(-12, 6, 36, 10);
          ctx.strokeRect(-12, 6, 36, 10);
          ctx.restore();

          ctx.textAlign = "center";
          ctx.fillStyle = skyBiome === "FINLAND" || skyBiome === "FLIGHT" ? "#f8fafc" : "#0f172a";
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.fillText(isMovingThis ? "FINLAND JET (6,800 KM)" : "BOARD FLIGHT (6,800 KM)", vx, vy - 88);
          ctx.textAlign = "left";
        }
      }

      // ─── FINALE SPOTLIGHT STAGE ───
      {
        const fx = 10900;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(fx - 76, GROUND_Y - 14, 152, 14);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.strokeRect(fx - 76, GROUND_Y - 14, 152, 14);

        if (sim.finaleActive || stateSetsRef.current.finaleReached) {
          const glow = 0.25 + Math.sin(sim.elapsed * 3) * 0.08;
          ctx.fillStyle = `rgba(52, 211, 153, ${glow})`;
          ctx.beginPath();
          ctx.moveTo(fx - 40, 0);
          ctx.lineTo(fx + 40, 0);
          ctx.lineTo(fx + 84, GROUND_Y - 14);
          ctx.lineTo(fx - 84, GROUND_Y - 14);
          ctx.closePath();
          ctx.fill();
        }

        const tbcAlpha = sim.finaleActive ? Math.min(1, sim.finaleTimer * 1.4) : 0.88;
        ctx.save();
        ctx.globalAlpha = tbcAlpha;
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(fx - 140, 82, 284, 106);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(fx - 144, 78, 284, 106);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(fx - 144, 78, 284, 106);
        ctx.fillStyle = "#059669";
        ctx.fillRect(fx - 144, 78, 284, 24);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("NEXT CHAPTER", fx - 2, 94);
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 18px 'Pixelify Sans', sans-serif";
        ctx.fillText("LET'S BUILD WHAT'S NEXT", fx - 2, 128);
        const caret = Math.floor(sim.elapsed * 2.5) % 2 === 0 ? "_" : "";
        ctx.fillStyle = "#dc2626";
        ctx.font = "700 14px 'JetBrains Mono', monospace";
        ctx.fillText(`TO BE CONTINUED${caret}`, fx - 2, 160);
        ctx.restore();
      }

      // ─── CHARACTER SPRITE (WITH DANCE GROOVE & GRADUATION CAP) ───
      const playerBiome = getBiomeForX(p.x + p.w / 2);
      const drawPlayer = () => {
        const isDancing = p.danceTimer > 0 && Math.abs(p.vx) < 12;
        const danceBounce = isDancing ? Math.abs(Math.sin(sim.elapsed * 12)) * -7 : 0;
        const danceKick = isDancing ? Math.sin(sim.elapsed * 12) * 5 : 0;
        const danceLean = isDancing ? Math.sin(sim.elapsed * 6) * 0.1 : 0;

        const stride = isDancing
          ? danceKick
          : p.onGround && Math.abs(p.vx) > 20
            ? Math.sin(p.walkPhase) * 4
            : 0;
        const bob = isDancing
          ? danceBounce
          : p.onGround && Math.abs(p.vx) > 20
            ? Math.abs(Math.sin(p.walkPhase)) * -2.5
            : Math.sin(sim.elapsed * 3) * 0.8;
        const waving = isDancing
          ? Math.sin(sim.elapsed * 14) * 8 + 4
          : sim.finaleActive && playerBiome === "FINLAND"
            ? Math.sin(sim.elapsed * 9) * 4
            : 0;

        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h + bob);
        if (danceLean !== 0) ctx.rotate(danceLean);
        ctx.scale(p.facing, 1);

        ctx.fillStyle = playerBiome === "FINLAND" ? "#78350f" : "#0f172a";
        ctx.fillRect(-10 + stride, -6, 9, 6);
        ctx.fillRect(1 - stride, -6, 9, 6);

        ctx.fillStyle = isIndiaBiome(playerBiome) ? "#92400e" : "#1e3a8a";
        ctx.fillRect(-8 + stride * 0.4, -15, 7, 10);
        ctx.fillRect(1 - stride * 0.4, -15, 7, 10);

        ctx.fillStyle = playerBiome === "FINLAND" ? "#003580" : "#059669";
        ctx.fillRect(-14, -27, 6, 13);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-14, -27, 6, 13);

        if (playerBiome === "NEPAL_HOME") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-9, -28, 18, 14);
          ctx.strokeRect(-9, -28, 18, 14);
          ctx.fillStyle = "#1d4ed8";
          ctx.fillRect(2, -27, 4, 10);
        } else if (isIndiaBiome(playerBiome)) {
          ctx.fillStyle = playerBiome === "INDIA_2" && p.wearingGradCap ? "#1e293b" : "#f59e0b";
          ctx.fillRect(-9, -28, 18, 14);
          ctx.strokeRect(-9, -28, 18, 14);
          if (playerBiome === "INDIA_2" && p.wearingGradCap) {
            ctx.fillStyle = "#fbbf24";
            ctx.fillRect(-2, -27, 4, 12);
          }
        } else if (playerBiome === "NEPAL_INTERN") {
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(-9, -28, 18, 14);
          ctx.strokeRect(-9, -28, 18, 14);
          ctx.fillStyle = "#10b981";
          ctx.fillRect(1, -27, 4, 10);
        } else if (playerBiome === "NEPAL_WORK") {
          ctx.fillStyle = "#0f766e";
          ctx.fillRect(-9, -28, 18, 14);
          ctx.strokeRect(-9, -28, 18, 14);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(1, -27, 5, 11);
        } else {
          ctx.fillStyle = "#dc2626";
          ctx.fillRect(-10, -29, 20, 15);
          ctx.strokeRect(-10, -29, 20, 15);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-10, -29, 20, 4);
          ctx.fillStyle = "#003580";
          ctx.fillRect(-9, -26, 18, 4);
          if (Math.abs(p.vx) < 10 && !isDancing) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(9, -24 + waving * 0.5, 6, 7);
            ctx.strokeRect(9, -24 + waving * 0.5, 6, 7);
          }
          if (Math.sin(sim.elapsed * 2.4) > 0.2) {
            ctx.fillStyle = "rgba(255,255,255,0.75)";
            ctx.fillRect(11, -35, 7, 5);
            ctx.fillRect(19, -38, 5, 4);
          }
        }

        // Expressive dancing arms
        ctx.fillStyle = "#f1c27d";
        ctx.fillRect(8, -26 - waving, 4, 9);
        if (isDancing) {
          ctx.fillRect(-13, -28 + waving * 0.4, 4, 9);
        }

        ctx.fillStyle = "#f1c27d";
        ctx.fillRect(-8, -40, 16, 12);
        ctx.strokeRect(-8, -40, 16, 12);
        if (isIndiaBiome(playerBiome)) {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-2, -37, 11, 5);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(0, -36, 3, 2);
        } else {
          const blink = Math.sin(sim.elapsed * 3.1) > 0.96;
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(2, blink ? -34 : -36, 3, blink ? 1 : 3);
        }

        // Headgear: Nepali Dhaka Topi / Graduation Mortarboard / Finnish Beanie
        if (playerBiome === "NEPAL_HOME") {
          ctx.fillStyle = "#dc2626";
          ctx.fillRect(-9, -46, 18, 8);
          ctx.strokeRect(-9, -46, 18, 8);
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(-5, -45, 4, 4);
          ctx.fillRect(2, -45, 4, 4);
        } else if (p.wearingGradCap && playerBiome === "INDIA_2") {
          // Graduation Mortarboard Cap with Golden Tassel worn on head!
          const capLift = p.capTossTimer > 0 ? Math.abs(Math.sin(p.capTossTimer * 5)) * 14 : 0;
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-8, -46 - capLift, 16, 6);
          ctx.fillRect(-13, -49 - capLift, 26, 4);
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 1;
          ctx.strokeRect(-13, -49 - capLift, 26, 4);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(9, -47 - capLift, 3, 8);
          ctx.fillRect(-2, -50 - capLift, 4, 2);
        } else if (isNepalBiome(playerBiome) || isIndiaBiome(playerBiome)) {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-9, -45, 18, 6);
          ctx.fillRect(4, -47, 5, 3);
        } else {
          ctx.fillStyle = "#003580";
          ctx.fillRect(-9, -47, 18, 8);
          ctx.strokeRect(-9, -47, 18, 8);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-9, -42, 18, 3);
          ctx.fillRect(-3, -52, 6, 5);
        }

        // Dance sparkles around character
        if (isDancing) {
          ctx.fillStyle = "#fbbf24";
          const spY = -56 - Math.abs(Math.sin(sim.elapsed * 9)) * 6;
          ctx.fillRect(-14, spY, 4, 4);
          ctx.fillRect(12, spY + 6, 4, 4);
        }

        ctx.restore();
      };

      if (!sim.transit) {
        drawPlayer();
      } else {
        const t = sim.transit;
        const eased = t.progress < 0.5 ? 2 * t.progress * t.progress : 1 - Math.pow(-2 * t.progress + 2, 2) / 2;
        const wx = t.startX + (t.endX - t.startX) * eased;
        const wy =
          t.kind === "plane-finland"
            ? GROUND_Y - 40 - Math.sin(t.progress * Math.PI) * 175
            : GROUND_Y - 38;
        ctx.fillStyle = "#f1c27d";
        ctx.fillRect(wx - 4, wy, 10, 10);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(wx - 4, wy - 3, 10, 4);
      }

      if (p.quipTimer > 0 && p.quipText && sim.floatingUpgrades.length === 0) {
        const bubbleX = p.x + p.w / 2;
        const bubbleY = sim.transit?.kind === "plane-finland" ? p.y - 24 : p.y - 24;
        ctx.save();
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        const tw = Math.min(250, ctx.measureText(p.quipText).width + 16);
        const bx = Math.max(12, Math.min(WORLD_WIDTH - tw - 12, bubbleX - tw / 2));
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(bx + 2, bubbleY - 20, tw, 22);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(bx, bubbleY - 22, tw, 22);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, bubbleY - 22, tw, 22);
        ctx.fillStyle = "#0f172a";
        ctx.textAlign = "center";
        ctx.fillText(p.quipText, bx + tw / 2, bubbleY - 7, tw - 10);
        ctx.restore();
      }

      // ─── FLOATING SKILL UPGRADE POPUPS ───
      for (const up of sim.floatingUpgrades) {
        const alpha = up.life > up.maxLife * 0.85 ? Math.max(0, (up.maxLife - up.life) / (up.maxLife * 0.15)) : 1;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        const w1 = ctx.measureText(up.title).width;
        const w2 = ctx.measureText(up.skillsText).width;
        const boxW = Math.min(340, Math.max(w1, w2) + 22);
        const rx = Math.max(12, Math.min(WORLD_WIDTH - boxW - 12, up.x - boxW / 2));
        const ry = Math.max(18, up.y);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(rx + 2, ry + 2, boxW, 38);
        ctx.fillStyle = "#0b1220";
        ctx.fillRect(rx, ry, boxW, 38);
        ctx.strokeStyle = up.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(rx, ry, boxW, 38);
        ctx.textAlign = "center";
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(up.title, rx + boxW / 2, ry + 15, boxW - 12);
        ctx.fillStyle = "#34d399";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.fillText(up.skillsText, rx + boxW / 2, ry + 29, boxW - 12);
        ctx.restore();
      }

      ctx.fillStyle = "#ffffff";
      for (const flake of sim.snowflakes) {
        ctx.fillRect(flake.x, flake.y, flake.r, flake.r);
      }

      for (const pt of sim.particles) {
        const alpha = 1 - pt.life / pt.maxLife;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
        ctx.restore();
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [spawnBurst, spawnUpgradePopup, startTransit, triggerHackathon, triggerVolunteer, unlockStop]);

  const handleCanvasClick = useCallback(
    (event: React.MouseEvent<HTMLCanvasElement>) => {
      setStageActive(true);
      startBgMusic();
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const sim = simRef.current;
      if (sim.transit) return;

      const wx = event.clientX - rect.left + sim.cameraX;
      const wy = event.clientY - rect.top;

      // 1) Interactive Country Flags
      for (const fl of FLAG_SPOTS) {
        if (Math.abs(wx - (fl.x + 22)) <= 32 && wy >= GROUND_Y - 140 && wy <= GROUND_Y) {
          playFlagWaveSfx();
          const c = fl.country === "NP" ? "#dc143c" : fl.country === "IN" ? "#ff9933" : "#003580";
          spawnBurst(fl.x + 22, GROUND_Y - 105, c, 14);
          showSubtitle({
            fallbackLine:
              fl.country === "NP"
                ? "Home in Nepal, where engineering curiosity first began."
                : fl.country === "IN"
                  ? "Four years in India on a full merit scholarship."
                  : "Arriving in Turku, Finland for Master's studies in ICT.",
            quip: `${fl.label}!`,
          });
          return;
        }
      }

      // 2) Interactive Snowman beside UTU in Finland
      if (Math.abs(wx - 10245) <= 26 && wy >= GROUND_Y - 52 && wy <= GROUND_Y) {
        playFrostSfx();
        spawnBurst(10245, GROUND_Y - 25, "#e0f2fe", 16);
        showSubtitle({
          fallbackLine: "Building a snowman between Data Analytics lectures in Turku.",
          quip: "Nordic winter recharge!",
        });
        return;
      }

      // 3) Interactive Indian Sun in sky
      const screenX = event.clientX - rect.left;
      const skyBiome = getBiomeForX(sim.cameraX + rect.width * 0.5);
      if (isIndiaBiome(skyBiome) && Math.hypot(screenX - rect.width * 0.8, wy - 74) <= 46) {
        playCoinSfx();
        spawnBurst(wx, wy, "#f59e0b", 16);
        showSubtitle({
          fallbackLine: "42 degrees outside in Odisha, shipping software and ML models all semester.",
          quip: "Summer hackathon grind!",
        });
        return;
      }

      // 4) Interactive Himalayan Mountain click
      if (isNepalBiome(skyBiome) && wy < GROUND_Y - 110 && wy > GROUND_Y - 175) {
        playWindChimeSfx();
        spawnBurst(wx, wy, "#ffffff", 12);
        showSubtitle({
          fallbackLine: "The Himalayan peaks remind every traveler where ambition first took root.",
          quip: "Clear mountain horizon.",
        });
        return;
      }

      // 5) Volunteering & Hackathon Spots
      for (const vol of VOLUNTEER_SPOTS) {
        if (Math.abs(wx - vol.x) <= 48 && wy >= GROUND_Y - 105 && wy <= GROUND_Y) {
          movePlayerTo(vol.x, () => triggerVolunteer(vol));
          return;
        }
      }
      for (const hack of HACKATHON_SPOTS) {
        if (Math.abs(wx - hack.x) <= 50 && wy >= GROUND_Y - 105 && wy <= GROUND_Y) {
          movePlayerTo(hack.x, () => triggerHackathon(hack));
          return;
        }
      }

      // 6) Story Landmarks, Vehicles, Finale
      for (const stop of STORY_STOPS) {
        const hitRadius = stop.buildingKind === "kiit-campus" || stop.buildingKind === "utu-campus" || stop.buildingKind === "lumbini-college" ? 120 : 80;
        if (Math.abs(wx - stop.x) <= hitRadius && wy >= GROUND_Y - 210 && wy <= GROUND_Y + 6) {
          if (stop.kind === "finale" && sim.finaleActive && Math.abs(sim.player.x + sim.player.w / 2 - stop.x) < 120) {
            onOpenContact();
          } else {
            goToStop(stop);
          }
          return;
        }
      }

      movePlayerTo(wx, null, wy < GROUND_Y - 135);
    },
    [goToStop, movePlayerTo, onOpenContact, showSubtitle, spawnBurst, triggerHackathon, triggerVolunteer],
  );

  const handleCanvasMove = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const wx = event.clientX - rect.left + simRef.current.cameraX;
    const wy = event.clientY - rect.top;

    for (const fl of FLAG_SPOTS) {
      if (Math.abs(wx - (fl.x + 22)) <= 32 && wy >= GROUND_Y - 140 && wy <= GROUND_Y) {
        setHoverLabel(fl.label);
        return;
      }
    }
    if (Math.abs(wx - 10245) <= 26 && wy >= GROUND_Y - 52 && wy <= GROUND_Y) {
      setHoverLabel("Turku Snowman: Click to celebrate winter");
      return;
    }
    for (const vol of VOLUNTEER_SPOTS) {
      if (Math.abs(wx - vol.x) <= 48 && wy >= GROUND_Y - 105 && wy <= GROUND_Y) {
        setHoverLabel(`Volunteer: ${vol.title}`);
        return;
      }
    }
    for (const hack of HACKATHON_SPOTS) {
      if (Math.abs(wx - hack.x) <= 50 && wy >= GROUND_Y - 105 && wy <= GROUND_Y) {
        setHoverLabel(`Hackathon: ${hack.title}`);
        return;
      }
    }
    for (const stop of STORY_STOPS) {
      const hitRadius = stop.buildingKind === "kiit-campus" || stop.buildingKind === "utu-campus" || stop.buildingKind === "lumbini-college" ? 120 : 80;
      if (Math.abs(wx - stop.x) <= hitRadius && wy >= GROUND_Y - 210 && wy <= GROUND_Y + 6) {
        setHoverLabel(stop.kind === "transit" ? `Board ${stop.label}` : stop.role);
        return;
      }
    }
    setHoverLabel(null);
  }, []);

  const holdKey = (key: "left" | "right", down: boolean) => {
    setStageActive(true);
    if (down) startBgMusic();
    setAutoTour(false);
    simRef.current.player.targetX = null;
    simRef.current.keys[key] = down;
  };

  const activeStopIndex = Math.max(
    0,
    STORY_STOPS.findIndex((s) => s.id === activeStopId),
  );
  const activeStop = STORY_STOPS[activeStopIndex] ?? STORY_STOPS[0];
  const biomeMeta = getBiomeMeta(currentBiome);
  const stepChapter = (delta: -1 | 1) => {
    const targetIdx = Math.max(0, Math.min(STORY_STOPS.length - 1, activeStopIndex + delta));
    if (targetIdx !== activeStopIndex) {
      goToStop(STORY_STOPS[targetIdx]);
    }
  };

  return (
    <section id="world" className="section-block" aria-label="My journey interactive stage">
      <ScrollReveal className="section-header-row">
        <div>
          <p className="section-kicker">Interactive Chronicle</p>
          <h2 className="section-title">My Journey</h2>
        </div>

        <button
          type="button"
          className="apple-btn-secondary"
          onClick={toggleAutoTour}
        >
          {autoTour ? "Pause Story Tour" : "Auto-Play Journey"}
        </button>
      </ScrollReveal>

      {/* Scoped Retro 2D Game Console */}
      <ParallaxLayer yRange={[26, -14]} scaleRange={[0.975, 1]}>
        <div className="world-card gamer-frame" ref={stageWrapRef}>
        <div className="world-hud">
          <div className="hud-telemetry">
            <span className="hud-biome-pill">
              <span
                className="hud-biome-dot"
                style={{ backgroundColor: biomeMeta.accent }}
                aria-hidden="true"
              />
              {biomeMeta.label}
            </span>
            <span className="hud-stat tabular">{playerPct}%</span>
            <span className="hud-stat tabular">
              Stops {visitedStopIds.length}/{STORY_STOPS.length}
            </span>
            <span className="hud-stat tabular">
              Skills {collectedCount}/{SKILL_TOKENS.length}
            </span>
            <span className="hud-stat tabular">
              Milestones {unlockedAbilities.length}/{ABILITY_MILESTONES.length}
            </span>
            {volunteeringSeen.length > 0 && (
              <span className="hud-stat tabular">
                Community {volunteeringSeen.length}/{VOLUNTEER_SPOTS.length}
              </span>
            )}
          </div>

          <div className="hud-controls">
            <button type="button" className="hud-btn" onClick={toggleMusic} aria-pressed={musicOn && !muted}>
              {musicOn && !muted ? "Music On" : "Music Off"}
            </button>
            <button type="button" className="hud-btn" onClick={toggleSound} aria-pressed={!muted}>
              {muted ? "SFX Off" : "SFX On"}
            </button>
            <button type="button" className="hud-btn" onClick={resetWorld}>
              Reset
            </button>
          </div>
        </div>

        {/* Interactive Clickable Chapter Minimap */}
        <div className="story-minimap-bar" aria-label={`Journey timeline progress ${playerPct}%`}>
          <div className="story-minimap-track">
            <span className="story-biome-zone is-np" style={{ left: "0%", width: "14.3%" }} />
            <span className="story-biome-zone is-in" style={{ left: "14.3%", width: "15.5%" }} />
            <span className="story-biome-zone is-np" style={{ left: "29.8%", width: "11.3%" }} />
            <span className="story-biome-zone is-in" style={{ left: "41.1%", width: "12.3%" }} />
            <span className="story-biome-zone is-np" style={{ left: "53.4%", width: "23.9%" }} />
            <span className="story-biome-zone is-flight" style={{ left: "77.3%", width: "11%" }} />
            <span className="story-biome-zone is-fi" style={{ left: "88.3%", width: "11.7%" }} />
            <span className="minimap-fill" style={{ width: `${playerPct}%` }} />
            {STORY_STOPS.map((stop) => {
              const pct = Math.min(99.2, Math.max(0.8, (stop.x / 10900) * 100));
              const isActive = stop.id === activeStop.id;
              const isVisited = visitedStopIds.includes(stop.id);
              return (
                <button
                  key={stop.id}
                  type="button"
                  className={`story-pin${isActive ? " is-active" : ""}${isVisited ? " is-visited" : ""}${stop.kind === "transit" ? " is-transit" : ""}`}
                  style={{ left: `${pct}%` }}
                  onClick={() => goToStop(stop)}
                  onMouseEnter={() => setHoverLabel(`${stop.act}: ${stop.label}`)}
                  onMouseLeave={() => setHoverLabel(null)}
                  title={`${stop.act} — ${stop.role} (${stop.period})`}
                  aria-label={`Jump to ${stop.label}`}
                />
              );
            })}
          </div>
        </div>

        <div className="world-canvas-wrap">
          <canvas
            ref={canvasRef}
            className="world-canvas"
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMove}
            onMouseLeave={() => setHoverLabel(null)}
            tabIndex={0}
            aria-label="Playable 2D biography across Nepal, India, and Finland. Click anywhere to travel, click flags or scenery for sound effects and subtitles."
          />

          {activeTransitLabel && (
            <div className="transit-banner" role="status">
              {activeTransitLabel}
            </div>
          )}

          {hoverLabel && (
            <div className="world-tooltip" role="status">
              {hoverLabel}
            </div>
          )}

          {/* Centered Movie & Gameplay Subtitle Overlay (No Narrator Label) */}
          <div className="cinema-subtitle-bar" role="status" aria-live="polite">
            <p className="cinema-line">{subtitleLine}</p>
          </div>
        </div>

        {/* Active Chapter Strip */}
        <div className="story-detail-strip" key={activeStop.id}>
          <div className="story-detail-copy">
            <div className="rpg-scene-meta">
              <span className="rpg-act">{activeStop.act}</span>
              <span className="rpg-period">{activeStop.period}</span>
              <span className="rpg-period">{activeStop.location}</span>
              <span className="rpg-period tabular">
                {activeStopIndex + 1} / {STORY_STOPS.length}
              </span>
            </div>
            <h3 className="story-detail-title">{activeStop.role}</h3>
            {activeStop.skillsGained && activeStop.skillsGained.length > 0 && (
              <div className="story-skill-tags" aria-label="Skills from this chapter">
                {activeStop.skillsGained.map((sk) => (
                  <span key={sk} className="story-skill-tag">
                    {sk}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="story-detail-actions">
            <button
              type="button"
              className="hud-btn"
              onClick={() => stepChapter(-1)}
              disabled={activeStopIndex === 0}
            >
              Prev Chapter
            </button>
            {activeStop.kind === "finale" ? (
              <button
                type="button"
                className="hud-btn is-accent"
                onClick={onOpenContact}
              >
                Contact Me
              </button>
            ) : (
              <button
                type="button"
                className="hud-btn is-accent"
                onClick={() => stepChapter(1)}
              >
                Next Chapter
              </button>
            )}
          </div>
        </div>

        <div className="world-bar">
          <div className="dpad-group" aria-label="Movement controls">
            <button
              type="button"
              className="arcade-btn"
              onPointerDown={() => holdKey("left", true)}
              onPointerUp={() => holdKey("left", false)}
              onPointerLeave={() => holdKey("left", false)}
            >
              Left
            </button>
            <button
              type="button"
              className="arcade-btn"
              onPointerDown={() => holdKey("right", true)}
              onPointerUp={() => holdKey("right", false)}
              onPointerLeave={() => holdKey("right", false)}
            >
              Right
            </button>
            <button
              type="button"
              className="arcade-btn arcade-btn-jump"
              onClick={triggerJump}
            >
              Jump
            </button>
          </div>

          <div className="warp-shortcuts" aria-label="Quick scenes">
            <span className="warp-label">Scenes:</span>
            <button
              type="button"
              className="warp-link"
              onClick={() => goToStop(STORY_STOPS.find((s) => s.id === "nepal-home") ?? STORY_STOPS[0])}
            >
              Nepal
            </button>
            <button
              type="button"
              className="warp-link"
              onClick={() => goToStop(STORY_STOPS.find((s) => s.id === "kiit-1") ?? STORY_STOPS[3])}
            >
              KIIT India
            </button>
            <button
              type="button"
              className="warp-link"
              onClick={() => goToStop(STORY_STOPS.find((s) => s.id === "himalayan-capital") ?? STORY_STOPS[5])}
            >
              Kathmandu
            </button>
            <button
              type="button"
              className="warp-link"
              onClick={() => goToStop(STORY_STOPS.find((s) => s.id === "plane-finland") ?? STORY_STOPS[14])}
            >
              Flight
            </button>
            <button
              type="button"
              className={`warp-link${finaleReached ? " visited" : ""}`}
              onClick={() => goToStop(STORY_STOPS.find((s) => s.id === "finale") ?? STORY_STOPS[STORY_STOPS.length - 1])}
            >
              Turku Finale
            </button>
          </div>
        </div>
      </div>
      </ParallaxLayer>
    </section>
  );
}

export default MarioWorld;
