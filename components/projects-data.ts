// Project data synced with Ritesh Yadav's CV in first-person prose.

export type ProjectStage = {
  name: string;
  index: string;
  copy: string;
  points: string[];
};

export type Project = {
  key: string;
  title: string;
  year: string;
  category: string;
  tagline: string;
  brief: string;
  role: string;
  problem: string;
  contribution: string;
  technologies: string[];
  outcome: string;
  image?: string;
  imageAlt?: string;
  live?: { label: string; href: string };
  video?: { src?: string; poster?: string; duration: string; cue: string };
  accent: string;
  highlights: { label: string; value: string }[];
  stages: ProjectStage[];
  designed: string[];
  developed: string[];
  researched: string[];
  managed: string[];
  techDepth: { label: string; detail: string }[];
  learned: string;
  change: string;
  next: string;
};

export const PROJECTS: Project[] = [
  {
    key: "marisafe",
    title: "Marisafe",
    year: "2026",
    category: "OT Security & Maritime Safety",
    tagline: "I built a unified marine vessel fire-safety and PLC/SCADA threat monitoring console.",
    brief:
      "Unifies vessel fire-safety sensors and PLC/SCADA OT threat alerts into one role-based bridge console. Built so watch officers, engineers, and auditors can verify anomalies and log escalations without switching panels.",
    role: "Systems & Full-Stack Engineer",
    problem:
      "Ships often separate fire-alarm telemetry from OT network monitoring, slowing crew response when PLC/SCADA anomalies happen.",
    contribution: "Fire safety telemetry · PLC/SCADA threat detection · Role-based audit workflows",
    technologies: ["Python", "TypeScript", "React", "SQL", "SCADA / OT"],
    outcome:
      "I created one role-based dashboard for fire monitoring, OT threat detection, incident escalation, and audit reporting.",
    accent: "#dc2626",
    highlights: [
      { label: "Domain", value: "Maritime deck fire safety & OT link defense" },
      { label: "Architecture", value: "Role-scoped bridge, engineer & auditor views" },
      { label: "Verification", value: "Modbus/PLC anomaly rules + SLA escalation log" },
    ],
    stages: [
      {
        name: "Operational Hazard Analysis",
        index: "01",
        copy: "I mapped how bridge officers, chief engineers, and shore compliance teams triage vessel alerts.",
        points: [
          "Fire zones and PLC/SCADA telemetry lived in disconnected panels.",
          "Audit logs previously required manual stitching after drills.",
        ],
      },
      {
        name: "OT Threat Modeling",
        index: "02",
        copy: "I defined anomaly rules for marine controllers and sensor loops.",
        points: [
          "Flagged unauthorized Modbus/PLC register writes and sensor dropouts.",
          "Paired severity levels with clear crew escalation steps.",
        ],
      },
      {
        name: "Role-Based Console",
        index: "03",
        copy: "I designed operator, safety officer, and auditor views to minimize alarm fatigue.",
        points: [
          "Compartment-level deck fire state alongside OT link health.",
          "One-click incident acknowledgment, escalation, and audit exports.",
        ],
      },
      {
        name: "Outcome",
        index: "04",
        copy: "I delivered an end-to-end maritime safety and OT defense platform ready for audit review.",
        points: [
          "Combined physical fire-zone status with cyber-physical PLC alerts.",
          "Structured role-based access from watch crew to compliance leads.",
        ],
      },
    ],
    designed: ["Role-based bridge dashboards", "Incident escalation hierarchy", "Audit report layout"],
    developed: ["Fire & OT alert engine", "PLC/SCADA anomaly rules", "Audit trail persistence"],
    researched: ["Maritime OT threat vectors", "Marine safety escalation SOPs"],
    managed: ["Requirements architecture", "End-to-end verification"],
    techDepth: [
      { label: "Monitoring Scope", detail: "Dual-plane telemetry covering vessel fire sensors and PLC/SCADA OT links." },
      { label: "Security Logic", detail: "Role-based access separating Watch Officer, Chief Engineer, and Compliance Auditor." },
      { label: "Escalation Engine", detail: "SLA timers escalate unacknowledged anomalies to bridge command automatically." },
      { label: "Audit Reporting", detail: "Alert transitions, operator notes, and clearance timestamps log to a structured ledger." },
    ],
    learned: "Safety-critical UX works best when operators can verify sensor truth and escalate within three clicks.",
    change: "I would add replayable voyage timelines earlier for shore-side drills.",
    next: "Correlating engine-room thermal drift with PLC packet spikes automatically.",
  },
  {
    key: "hellodoc",
    title: "helloDoc",
    year: "2026",
    category: "AI Healthcare & Telemedicine",
    tagline: "I built an SVM-powered telemedicine app connecting patients, clinicians, and admins.",
    brief:
      "Connects patients, clinicians, and administrators inside one live telemedicine workflow. Uses a deterministic SVM classifier to guide patient intake to the right specialist while keeping clinicians in control.",
    role: "Full-Stack & ML Developer",
    problem:
      "Patients struggle to pick the right specialist early, while clinicians spend intake time sorting unstructured symptom notes.",
    contribution: "SVM prediction pipeline · Accessible UI · Interconnected clinical workflows",
    technologies: ["Python", "scikit-learn (SVM)", "React", "Node.js", "MySQL"],
    outcome:
      "I shipped an accessible telemedicine platform uniting patient intake, SVM symptom routing, clinician diagnostics, and admin oversight.",
    live: { label: "Live app", href: "https://hellodoc-lfx5.onrender.com/" },
    accent: "#2563eb",
    highlights: [
      { label: "ML Pipeline", value: "Deterministic scikit-learn SVM symptom classifier" },
      { label: "Architecture", value: "Connected patient, clinician & admin consoles" },
      { label: "Deployment", value: "Hosted live in production on Render with MySQL" },
    ],
    stages: [
      {
        name: "Clinical Intake Gap",
        index: "01",
        copy: "I examined why standard tele-consult forms miss specialist urgency signals.",
        points: [
          "Patients lacked clear guidance on which specialist to book.",
          "Clinicians and admins worked across fragmented dashboards.",
        ],
      },
      {
        name: "SVM Assessment Model",
        index: "02",
        copy: "I trained a Support Vector Machine classifier to route structured symptom inputs.",
        points: [
          "Fast, deterministic SVM predictions surfaced as decision support.",
          "Clinicians retain full diagnostic control over every case.",
        ],
      },
      {
        name: "Three-Role Architecture",
        index: "03",
        copy: "I connected patient booking, clinician review, and admin queue workflows.",
        points: [
          "Patient flow: symptom intake, specialist match, appointment tracking.",
          "Clinician & Admin views: prescription issuance, schedules, and records.",
        ],
      },
      {
        name: "Production Launch",
        index: "04",
        copy: "I deployed React, Node.js, Python SVM inference, and MySQL together.",
        points: [
          "Live hosted application accessible online.",
          "High-contrast, keyboard-accessible clinical forms.",
        ],
      },
    ],
    designed: ["Accessible clinical UI", "Patient intake flow", "Clinician & admin consoles"],
    developed: ["SVM disease classification", "Full-stack React & Node.js platform", "MySQL schema"],
    researched: ["Telemedicine triage patterns", "Accessible healthcare typography"],
    managed: ["End-to-end scope", "Render deployment"],
    techDepth: [
      { label: "ML Core", detail: "scikit-learn SVM classifier trained on symptom vectors for triage routing." },
      { label: "Backend & Data", detail: "Node.js services paired with MySQL across patient, clinician, and admin roles." },
      { label: "Accessibility", detail: "High-contrast steppers and plain-language labels built for stressed patients." },
      { label: "Deployment", detail: "Hosted live on Render with server-side model inference." },
    ],
    learned: "Healthcare software depends on clarity under stress; simple labels beat visual ornament.",
    change: "I would log clinician overrides earlier to fine-tune SVM boundary weights.",
    next: "Longitudinal symptom tracking across follow-up appointments.",
  },
  {
    key: "attendsure",
    title: "Attendsure",
    year: "2024",
    category: "Computer Vision System",
    tagline: "I engineered a low-cost LBPH + Haar cascade attendance app for modest lab PCs.",
    brief:
      "Offline desktop attendance system combining OpenCV Haar Cascade detection with LBPH recognition. Tuned to run smoothly on standard classroom CPUs with one-click CSV roll-call export.",
    role: "Developer",
    problem:
      "Manual classroom roll-call wastes minutes each session, while heavy deep-learning vision models stall on low-end school hardware.",
    contribution: "LBPH & Haar pipeline · CPU optimization · CustomTkinter staff UI",
    technologies: ["Python", "OpenCV (LBPH · Haar)", "CustomTkinter", "SQL"],
    outcome:
      "I built an offline facial recognition attendance tool that runs smoothly on budget CPUs with a clean desktop UI for non-technical staff.",
    live: { label: "Source", href: "https://github.com/riyetesh/Attendsure" },
    accent: "#d97706",
    highlights: [
      { label: "Vision Stack", value: "OpenCV Haar Cascade + LBPH local recognition" },
      { label: "Constraint", value: "100% offline inference tuned for budget CPU PCs" },
      { label: "Operator UX", value: "CustomTkinter desktop console + 1-click CSV export" },
    ],
    stages: [
      {
        name: "Hardware Constraint",
        index: "01",
        copy: "I targeted standard classroom PCs with no dedicated GPU.",
        points: [
          "Removed cloud latency and heavy model memory bottlenecks.",
          "Kept setup simple for non-technical faculty.",
        ],
      },
      {
        name: "Vision Pipeline",
        index: "02",
        copy: "I paired Haar Cascade detection with LBPH histograms for fast local recognition.",
        points: [
          "Real-time frame sampling tuned for modest processors.",
          "Lighting normalization applied prior to face matching.",
        ],
      },
      {
        name: "CustomTkinter Console",
        index: "03",
        copy: "I built a focused desktop UI so staff can run roll-call in a single click.",
        points: [
          "Live bounding-box preview with clear confidence score.",
          "One-click CSV export and manual override support.",
        ],
      },
    ],
    designed: ["CustomTkinter desktop UI", "Confidence & override flow"],
    developed: ["OpenCV Haar + LBPH pipeline", "CPU optimization", "Attendance logger"],
    researched: ["Lightweight edge vision", "Non-technical operator workflows"],
    managed: ["Hardware constraints", "Classroom testing"],
    techDepth: [
      { label: "Detection & ID", detail: "OpenCV Haar Cascade detection paired with LBPH face recognizer." },
      { label: "Desktop GUI", detail: "CustomTkinter console reducing enrollment and CSV export to 3 actions." },
      { label: "Optimization", detail: "Grayscale downsampling and frame-interval gating keep CPU load low." },
      { label: "Resilience", detail: "Runs 100% offline even when campus Wi-Fi drops." },
    ],
    learned: "Designing for real hardware budgets produces cleaner algorithms than throwing GPUs at a problem.",
    change: "I would automate multi-angle enrollment prompts for backlit rooms.",
    next: "Lightweight ONNX liveness check for unattended kiosk check-ins.",
  },
];
