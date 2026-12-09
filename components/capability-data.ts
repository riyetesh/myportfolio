export type CapabilityLeaf = {
  id: string;
  label: string;
  usedFor: string[];
  projects: { key: string; title: string; note: string }[];
};

export type CapabilityBranch = {
  id: "data" | "dev" | "systems" | "design";
  name: string;
  accent: string;
  shape: "crystal" | "cube" | "hex" | "sphere";
  angleDeg: number;
  elevation: number;
  leaves: CapabilityLeaf[];
};

export const CAPABILITY_BRANCHES: CapabilityBranch[] = [
  {
    id: "data",
    name: "Data & ML",
    accent: "#38bdf8",
    shape: "crystal",
    angleDeg: -135,
    elevation: 2.95,
    leaves: [
      {
        id: "python",
        label: "Python",
        usedFor: ["ML pipelines", "Computer vision", "OT rule engines"],
        projects: [
          { key: "hellodoc", title: "helloDoc", note: "I built the SVM symptom triage backend in Python." },
          { key: "attendsure", title: "Attendsure", note: "I built the local OpenCV recognition runner." },
        ],
      },
      {
        id: "scikit-learn",
        label: "scikit-learn",
        usedFor: ["Classification models", "Feature vectorization"],
        projects: [{ key: "hellodoc", title: "helloDoc", note: "I trained the SVM classifier for clinical routing." }],
      },
      {
        id: "tensorflow",
        label: "TensorFlow",
        usedFor: ["Deep learning experiments", "Model benchmarking"],
        projects: [{ key: "attendsure", title: "Attendsure", note: "I benchmarked deep vision vs lightweight LBPH." }],
      },
      {
        id: "pandas-bi",
        label: "Pandas & Power BI",
        usedFor: ["Data cleaning", "Stakeholder dashboards"],
        projects: [{ key: "marisafe", title: "Marisafe", note: "I structured vessel audit summaries and metrics." }],
      },
    ],
  },
  {
    id: "dev",
    name: "Software Dev",
    accent: "#10b981",
    shape: "cube",
    angleDeg: -45,
    elevation: 3.6,
    leaves: [
      {
        id: "typescript",
        label: "TypeScript & JS",
        usedFor: ["Type-safe UI", "Full-stack web delivery"],
        projects: [{ key: "marisafe", title: "Marisafe", note: "I built the safety telemetry interface in TypeScript." }],
      },
      {
        id: "react-next",
        label: "React & Next.js",
        usedFor: ["Interactive consoles", "Responsive frontends"],
        projects: [
          { key: "marisafe", title: "Marisafe", note: "I engineered role-based bridge and audit views." },
          { key: "hellodoc", title: "helloDoc", note: "I built patient, clinician, and admin portals." },
        ],
      },
      {
        id: "node-django",
        label: "Node & Django",
        usedFor: ["REST APIs", "Flask", "Authentication"],
        projects: [{ key: "hellodoc", title: "helloDoc", note: "I connected appointment and prescription services." }],
      },
      {
        id: "java-cpp",
        label: "Java & C++",
        usedFor: ["Algorithms", "Core systems programming"],
        projects: [{ key: "attendsure", title: "Attendsure", note: "Low-level performance thinking for CPU-bound code." }],
      },
    ],
  },
  {
    id: "systems",
    name: "Systems & OT",
    accent: "#f59e0b",
    shape: "hex",
    angleDeg: 45,
    elevation: 2.95,
    leaves: [
      {
        id: "plc-scada",
        label: "PLC / SCADA",
        usedFor: ["OT threat detection", "Marine safety alerts"],
        projects: [{ key: "marisafe", title: "Marisafe", note: "I modeled Modbus/PLC anomalies alongside fire zones." }],
      },
      {
        id: "sql-mysql",
        label: "SQL & MySQL",
        usedFor: ["Relational schemas", "Audit ledgers"],
        projects: [
          { key: "hellodoc", title: "helloDoc", note: "I designed patient and prescription tables." },
          { key: "marisafe", title: "Marisafe", note: "I structured tamper-evident incident histories." },
        ],
      },
      {
        id: "linux-admin",
        label: "Linux & Windows",
        usedFor: ["Lab systems admin", "Networking basics"],
        projects: [{ key: "attendsure", title: "Attendsure", note: "I deployed and tuned the tool on standard lab PCs." }],
      },
      {
        id: "aws-git",
        label: "AWS & Git",
        usedFor: ["Cloud fundamentals", "Version control"],
        projects: [{ key: "hellodoc", title: "helloDoc", note: "I deployed and maintained the live web service." }],
      },
    ],
  },
  {
    id: "design",
    name: "UI & Design",
    accent: "#fb7185",
    shape: "sphere",
    angleDeg: 135,
    elevation: 2.55,
    leaves: [
      {
        id: "figma",
        label: "Figma",
        usedFor: ["Wireframes", "Component specs"],
        projects: [{ key: "hellodoc", title: "helloDoc", note: "I mapped patient and clinician screens before coding." }],
      },
      {
        id: "ui-ux",
        label: "UI / UX Design",
        usedFor: ["Accessible flows", "Clear hierarchy"],
        projects: [{ key: "marisafe", title: "Marisafe", note: "I simplified multi-role alerts to avoid fatigue." }],
      },
      {
        id: "prototyping",
        label: "Prototyping",
        usedFor: ["Interactive flows", "Desktop operator UI"],
        projects: [{ key: "attendsure", title: "Attendsure", note: "I designed a 3-button GUI for non-technical staff." }],
      },
    ],
  },
];

export type SkillLogoItem = {
  name: string;
  src: string;
  leafId?: string;
};

export const SKILL_LOGOS: SkillLogoItem[] = [
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", leafId: "python" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", leafId: "typescript" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", leafId: "typescript" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", leafId: "react-next" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", leafId: "react-next" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", leafId: "node-django" },
  { name: "Django", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg", leafId: "node-django" },
  { name: "Flask", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg", leafId: "node-django" },
  { name: "Pandas", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg", leafId: "pandas-bi" },
  { name: "scikit-learn", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg", leafId: "scikit-learn" },
  { name: "TensorFlow", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg", leafId: "tensorflow" },
  { name: "OpenCV", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg", leafId: "python" },
  { name: "Power BI", src: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg", leafId: "pandas-bi" },
  { name: "NumPy", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg", leafId: "pandas-bi" },
  { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", leafId: "sql-mysql" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", leafId: "sql-mysql" },
  { name: "AWS", src: "/assets/aistudio/3_75c7be36.jpg", leafId: "aws-git" },
  { name: "Linux", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg", leafId: "linux-admin" },
  { name: "Docker", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", leafId: "linux-admin" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", leafId: "aws-git" },
  { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", leafId: "java-cpp" },
  { name: "C++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", leafId: "java-cpp" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", leafId: "react-next" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", leafId: "figma" },
  { name: "Three.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg", leafId: "react-next" },
];
