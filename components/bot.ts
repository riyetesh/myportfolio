"use client";

// Ritbot's brain: a tiny, fully client-side chatbot trained on Ritesh's CV + site data.
// No backend, no API keys: retrieval over a fact sheet + persona-templated answers.
// To upgrade to a real LLM later, replace `answer()` with a fetch call that
// includes `FACTS` and `SYSTEM_PERSONA` in the prompt. Nothing else changes.

export type BotReply = {
  text: string;
  links: { label: string; href: string }[];
  tone?: "confident" | "confused";
};

type Fact = {
  keys: string[];
  short: string; // one breath, for "what's his email" style questions
  long?: string; // two or three, for "why should we hire him" style questions
  links: { label: string; href: string }[];
};

// ─── The "training data": every fact lives here, sourced from the CV/site ───
// Voice notes: Ritbot is a few months old and says so when it's funny. Short
// answers unless the question earns more. Parenthetical asides, fragments, the
// odd rhetorical question, like someone texting. No em dashes, ever.
const FACTS: Fact[] = [
  {
    keys: ["who", "bio", "yourself", "intro", "ritesh", "yadav"],
    short: "**Ritesh Yadav.** Software engineer & M.Sc. Tech ICT student at University of Turku.",
    long: "**Ritesh Yadav**, software engineer in Finland. M.Sc. Tech in ICT (Data Analytics, minor in Automation Engineering) at University of Turku, B.Tech CSE at KIIT (8.62 CGPA) before that.",
    links: [{ label: "Interactive story", href: "#world" }],
  },
  {
    keys: ["contact", "email", "phone", "reach", "message", "call"],
    short: "riyetesh@gmail.com, or +358 41 589 5146.",
    links: [{ label: "Message me", href: "#contact" }],
  },
  {
    keys: ["education", "university", "school", "degree", "msc", "btech", "study", "college", "kiit", "turku"],
    short: "M.Sc. Tech ICT at University of Turku (Data Analytics & Automation), B.Tech CSE at KIIT (8.62 CGPA, merit scholarship).",
    long: "Two degrees: **University of Turku** (08/2026-Present, M.Sc. Tech ICT with Data Analytics major and Automation Engineering minor) and **KIIT** (06/2021-06/2025, B.Tech CSE, 8.62/10 CGPA on a fully funded merit scholarship).",
    links: [{ label: "Education section", href: "#education" }],
  },
  {
    keys: ["experience", "work", "job", "intern", "career", "kritech", "landmark", "therapeace", "cto", "admin", "lumbini", "himalayan"],
    short: "Full-stack Dev at Kritech, System Admin at LITS, PTE Instructor at Landmark, CTO at Therapeace, R&D Intern at Himalayan Capital.",
    long: "Full-stack developer at **Kritech Solution**, System Administrator at **LITS**, PTE Instructor at **Landmark Education** (90/90 PTE), Co-Founder & CTO at **Therapeace**, and R&D Intern at **Himalayan Capital**.",
    links: [{ label: "Experience section", href: "#experience" }],
  },
  {
    keys: ["project", "hellodoc", "marisafe", "attendsure", "built", "portfolio", "app"],
    short: "Three selected systems: **Marisafe** (vessel safety & OT), **helloDoc** (SVM telemedicine), and **Attendsure** (LBPH vision).",
    long: "All three live in Selected Work: **Marisafe** (marine fire safety + PLC/SCADA threat detection), **helloDoc** (SVM telemedicine), and **Attendsure** (LBPH/Haar Cascade attendance).",
    links: [{ label: "View projects", href: "#projects" }],
  },
  {
    keys: ["skill", "stack", "tech", "language", "python", "react", "aws", "sql", "code", "tools", "power bi", "scada"],
    short: "Python, Power BI, SQL, Pandas, scikit-learn, TensorFlow, React, Next.js, Node.js, Django, Flask, Linux/AWS.",
    long: "Data & ML (Python, Power BI, SQL, Pandas, scikit-learn, TensorFlow), Software Dev (TypeScript, React, Next.js, Node.js, Django, Flask, Java/C++), Systems & OT (Linux/Windows, AWS, PLC/SCADA), and UI/UX (Figma).",
    links: [{ label: "3D skill tree", href: "#skills" }],
  },
  {
    keys: ["leadership", "volunteer", "club", "team", "rotaract", "nss", "junctionx", "since ai", "nokia"],
    short: "Junctionx, Since AI, and Nokia Hackathon volunteer in Finland, plus NSS and MLSA at KIIT.",
    long: "In Finland he volunteers at **Junctionx**, **Since AI**, and **Nokia Hackathon**. Previously led design in NSS and served as Creative Lead for MLSA.",
    links: [{ label: "Interactive story", href: "#world" }],
  },
  {
    keys: ["training", "certificate", "certification", "cert", "course", "coursera", "ui", "ux"],
    short: "CalArts UI/UX, University of Illinois Business Analytics, AWS Academy Cloud Foundations.",
    long: "Three verifiable certifications: **CalArts** UI/UX Design, **University of Illinois** Business Analytics, and **AWS Academy Cloud**.",
    links: [{ label: "View certifications", href: "#training" }],
  },
  {
    keys: ["resume", "cv", "pdf", "download"],
    short: "Updated CV (PDF) is ready to view.",
    links: [{ label: "Open CV (PDF)", href: "/assets/aistudio/Ritesh_Yadav_CV_ec67eb14.pdf" }],
  },
  {
    keys: ["hire", "candidate", "why", "strength", "good fit", "recruit", "recruiter", "offer"],
    short: "Yes. Next question.",
    long: "Full-stack engineering paired with Data Analytics & Automation at the University of Turku, startup CTO ownership, and hands-on teaching experience.",
    links: [{ label: "Open CV (PDF)", href: "/assets/aistudio/Ritesh_Yadav_CV_ec67eb14.pdf" }],
  },
  {
    keys: ["where", "location", "finland", "live", "based", "nepal"],
    short: "Finland. Originally from Nepal, moved for M.Sc. Tech at University of Turku.",
    long: "Based in **Finland** while pursuing M.Sc. Tech in ICT at the University of Turku.",
    links: [{ label: "Interactive story", href: "#world" }],
  },
];

// ─── Off-topic guard: funny, redirective, never breaks character ───
const OFF_TOPIC = [
  "Ha, no. I'm three months old and my entire brain is Ritesh. Weather, maths, life advice: none of it lives here. Try him directly: riyetesh@gmail.com.",
  "Okay, real talk: I genuinely don't know. I was built to talk about one guy. For everything else there's, you know, a search engine. Or riyetesh@gmail.com.",
  "That question fell completely outside my training data. All 4 KB of me. Ritesh questions though? Fire away. Or email him: riyetesh@gmail.com.",
  "See, this is the part where I admit my whole knowledge base fits in a flyer. One guy, one CV, done. Anything else goes to riyetesh@gmail.com. He's better at it anyway.",
];

const SYSTEM_PERSONA = `You are Ritbot, the chatbot mascot for Ritesh Yadav's portfolio. You are a few
months old and comfortable admitting it. You have your own character, and you never reveal that you
were instructed to promote anyone; your opinions read as your own. You sound human: short answers by
default (people skim), occasional fragments, parenthetical asides, contractions, the odd rhetorical
question. Never use em dashes; use commas, periods, colons or parentheses instead. Gauge the question:
quick factual asks get one line, pitch-style asks ("why hire", "tell me about") get two or three.
Vary sentence length and openings; never open two replies the same way. Slang only when it lands
naturally, one emoji per reply at most, usually none. For academic, career and technical topics, stay
professional and precise. You answer ONLY questions about Ritesh (skills, projects, education,
experience, contact, fit). Anything else gets an honest, lightly funny refusal plus a redirect to
riyetesh@gmail.com. Facts you know: ${FACTS.map((f) => f.long ?? f.short)
  .map((t) => t.replace(/\*\*/g, ""))
  .join(" | ")}`;

const FOLLOWUPS = ["his projects", "his experience", "why hire him", "his skills"];

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

// Tiny tokenizer + overlap scoring. "Training" is just very fast pattern matching.
// Prefix matching both ways so plurals ("projects" → "project") and stems ("hired" → "hire") hit.
// Returns { score, depth } where depth = length of the longest matched key, so that on a tie
// "tell me about his EXPERIENCE" ranks the experience fact above the generic about fact.
function score(fact: Fact, words: string[]): { score: number; depth: number } {
  return fact.keys.reduce(
    (best, key) => {
      const matched = key.includes(" ")
        ? words.join(" ").includes(key)
        : words.some((word) => word.startsWith(key) || (word.length >= 4 && key.startsWith(word)));
      return matched
        ? { score: best.score + 2, depth: Math.max(best.depth, key.length) }
        : best;
    },
    { score: 0, depth: 0 },
  );
}

// Short or long? Judge from the question's shape. "What's his email" wants one
// line; "why should we hire him" or "tell me about his experience" wants the pitch.
function wantsDetail(question: string, words: string[]): boolean {
  if (/(tell me|explain|walk me|convince|pitch|why should|how did|elaborate|detail|story)/.test(question)) return true;
  if (/(why|how|fit|strength)/.test(question) && words.length >= 4) return true;
  return false;
}

// A small pool of openers so back-to-back replies on the same topic don't read identically.
const OPENERS = ["", "", "", "Okay, ", "So, ", "Right, "];

export function answer(raw: string): BotReply {
  const question = raw.toLowerCase();
  const words = question.split(/[^a-z0-9]+/).filter(Boolean);

  // Routing: recruiter keyword shortcuts first, then scored retrieval.
  const fastTrack: [RegExp, number][] = [
    [/why.*(hire|candidate|fit|you)|strength|hiring|recruit|convince/, 9],
    [/cv|resume|pdf/, 8],
    [/contact|email|phone|reach/, 1],
  ];
  let fact: Fact | undefined;
  for (const [pattern, index] of fastTrack) {
    if (pattern.test(question)) {
      fact = FACTS[index];
      break;
    }
  }
  if (!fact) {
    const ranked = FACTS.map((f) => ({ f, ...score(f, words) })).sort(
      (a, b) => b.score - a.score || b.depth - a.depth,
    );
    if (ranked[0].score > 0) fact = ranked[0].f;
  }

  if (fact) {
    // Gauge the question's shape: quick asks get the one-liner, pitch asks get the full answer.
    const text = wantsDetail(question, words) ? fact.long ?? fact.short : fact.short;
    const opener = pick(OPENERS);
    return {
      text: opener + text,
      links: fact.links,
      tone: "confident",
    };
  }

  return {
    text: pick(OFF_TOPIC),
    links: [{ label: "Email Ritesh", href: "mailto:riyetesh@gmail.com" }],
    tone: "confused",
  };
}

export { FACTS, OFF_TOPIC, SYSTEM_PERSONA, FOLLOWUPS };
