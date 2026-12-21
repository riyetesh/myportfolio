export { PROJECTS, type Project, type ProjectStage } from "./projects-data";

export type CommunityBadge = {
  label: string;
  logo: string;
  invertOnLight?: boolean;
};

export type VolunteeringItem = {
  org: string;
  role: string;
  location: string;
  logo: string;
  logoAlt: string;
  invertOnLight?: boolean;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  sortKey: number;
  location: string;
  highlight?: string;
  bullets?: string[];
  communityBadges?: CommunityBadge[];
  link?: string;
  type: "work" | "education";
  logoId: "utu" | "kiit" | "everest" | "kritech" | "landmark" | "lits" | "therapeace" | "himalayan";
};

export type CertificationItem = {
  title: string;
  issuer: string;
  period: string;
  detail: string;
  link: string;
  logo: string;
  logoAlt: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  summary: string;
  items: string[];
};

export const PROFILE = {
  name: "Ritesh Yadav",
  handle: "riteshyadav",
  headline: "Software, Data Analytics & Automation Engineer",
  tagline:
    "I'm studying M.Sc. Tech in ICT (Data Analytics, minor in Automation Engineering) at the University of Turku while building full-stack software and ML systems.",
  location: "Finland",
  university: "University of Turku (M.Sc. Tech ICT)",
  email: "riyetesh@gmail.com",
  phone: "+358 41 589 5146",
  phoneHref: "tel:+358415895146",
  whatsappHref: "https://wa.me/358415895146",
  mediumHref: "https://medium.com/@riyetesh",
  cvHref: "/assets/aistudio/Ritesh_Yadav_CV_ec67eb14.pdf",
  cvLabel: "Curriculum Vitae (PDF)",
  avatar: "/assets/aistudio/photo_fa951f38.jpeg",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/theriteshyadav/" },
    { label: "GitHub", href: "https://github.com/riyetesh" },
    { label: "Medium", href: "https://medium.com/@riyetesh" },
    { label: "Email", href: "mailto:riyetesh@gmail.com" },
  ],
} as const;

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "kritech",
    role: "Full-Stack Developer",
    organization: "Kritech Solution",
    period: "09/2025 - 07/2026",
    sortKey: 202509,
    location: "Butwal, Nepal",
    highlight: "Built and maintained full-stack web applications.",
    type: "work",
    logoId: "kritech",
  },
  {
    id: "landmark",
    role: "English PTE Instructor",
    organization: "Landmark Education",
    period: "09/2025 - 07/2026",
    sortKey: 202509,
    location: "Butwal, Nepal",
    highlight: "Taught PTE Academic preparation after scoring 90/90.",
    type: "work",
    logoId: "landmark",
  },
  {
    id: "lumbini",
    role: "System Administrator & CS Instructor",
    organization: "Lumbini Institute of Technical Sciences (LITS)",
    period: "10/2025 - 06/2026",
    sortKey: 202510,
    location: "Butwal, Nepal",
    highlight: "Managed systems administration and taught computer science courses.",
    type: "work",
    logoId: "lits",
  },
  {
    id: "therapeace-role",
    role: "Co-Founder & CTO",
    organization: "Therapeace",
    period: "11/2024 - 10/2025",
    sortKey: 202411,
    location: "Remote",
    highlight: "Co-founded Therapeace and served as CTO.",
    link: "https://therapeace.framer.ai/",
    type: "work",
    logoId: "therapeace",
  },
  {
    id: "himalayan",
    role: "Research & Development Intern",
    organization: "Himalayan Capital Limited",
    period: "06/2023 - 10/2023",
    sortKey: 202306,
    location: "Kathmandu, Nepal",
    highlight: "Worked on data analysis supporting a NRS 1 billion mutual fund launch.",
    link: "https://himalayancapital.com/",
    type: "work",
    logoId: "himalayan",
  },
];

export const EDUCATION_ITEMS: ExperienceItem[] = [
  {
    id: "utu",
    role: "M.Sc. Tech Information & Communication Technology",
    organization: "University of Turku",
    period: "08/2026 - Present",
    sortKey: 202608,
    location: "Turku, Finland",
    highlight: "Major in Data Analytics with a minor in Automation Engineering.",
    bullets: [
      "I focus on applied machine learning, data analytics, and industrial automation.",
      "I volunteer at Junctionx, Since AI, and Nokia Hackathon events.",
    ],
    communityBadges: [
      {
        label: "Junctionx",
        logo: "/assets/aistudio/junction-emblem-logo-white-no-background_f0a33518.png",
        invertOnLight: true,
      },
      {
        label: "Since AI",
        logo: "/assets/aistudio/og-default_ba1422b6.png",
      },
      {
        label: "Nokia Hackathon",
        logo: "/assets/generated/nokia_hack_emblem.jpg",
      },
    ],
    link: "https://www.utu.fi/en",
    type: "education",
    logoId: "utu",
  },
  {
    id: "kiit",
    role: "B.Tech Computer Science & Engineering",
    organization: "Kalinga Institute of Industrial Technology (KIIT)",
    period: "06/2021 - 06/2025",
    sortKey: 202106,
    location: "Bhubaneswar, India",
    highlight: "Graduated with 8.62/10 CGPA on a fully funded Indian Embassy COMPEX scholarship.",
    bullets: [
      "I earned an 8.62/10 CGPA in Computer Science and Engineering.",
      "I served as Creative Lead for MLSA, Design Lead in NSS, and volunteered with KIIT E-Cell.",
    ],
    communityBadges: [
      { label: "MLSA Creative Lead", logo: "/assets/aistudio/images_a70eee4b.jpg" },
      { label: "NSS Design Lead", logo: "/assets/aistudio/3_97033e11.jpg" },
      { label: "KIIT E-Cell", logo: "/assets/aistudio/5_307465ab.jpg" },
    ],
    link: "https://kiit.ac.in/",
    type: "education",
    logoId: "kiit",
  },
  {
    id: "everest",
    role: "High School",
    organization: "Everest English Boarding School",
    period: "Ended 2020",
    sortKey: 202006,
    location: "Butwal, Nepal",
    highlight: "Completed 12 years of schooling before earning a full merit scholarship for B.Tech.",
    bullets: [
      "Built strong foundations in mathematics, science, and programming.",
      "Active in community outreach with Rotaract Club of Butwal Synergy.",
    ],
    communityBadges: [
      { label: "Rotaract Butwal Synergy", logo: "/assets/aistudio/1_3d7a7448.jpg" },
    ],
    type: "education",
    logoId: "everest",
  },
];

export const VOLUNTEERING_ITEMS: VolunteeringItem[] = [
  {
    org: "Junctionx",
    role: "Hackathon Volunteer",
    location: "Turku, Finland",
    logo: "/assets/aistudio/junction-emblem-logo-white-no-background_f0a33518.png",
    logoAlt: "Junctionx logo",
    invertOnLight: true,
  },
  {
    org: "Since AI",
    role: "AI Community Volunteer",
    location: "Turku, Finland",
    logo: "/assets/aistudio/og-default_ba1422b6.png",
    logoAlt: "Since AI logo",
  },
  {
    org: "Microsoft Learn Student Ambassadors",
    role: "Creative Lead",
    location: "KIIT, India",
    logo: "/assets/aistudio/images_a70eee4b.jpg",
    logoAlt: "Microsoft Learn Student Ambassador badge",
  },
  {
    org: "National Service Scheme (NSS)",
    role: "Design Lead",
    location: "KIIT, India",
    logo: "/assets/aistudio/3_97033e11.jpg",
    logoAlt: "National Service Scheme logo",
  },
  {
    org: "KIIT Entrepreneurship Cell",
    role: "Student Volunteer",
    location: "KIIT, India",
    logo: "/assets/aistudio/5_307465ab.jpg",
    logoAlt: "KIIT Entrepreneurship Cell logo",
  },
  {
    org: "Rotaract Club of Butwal Synergy",
    role: "Community Volunteer",
    location: "Butwal, Nepal",
    logo: "/assets/aistudio/1_3d7a7448.jpg",
    logoAlt: "Rotaract Club of Butwal Synergy logo",
  },
];

export const JOURNEY_ITEMS: ExperienceItem[] = [
  ...EDUCATION_ITEMS.slice(0, 1),
  ...WORK_EXPERIENCE,
  ...EDUCATION_ITEMS.slice(1),
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "UI / UX Design Specialization",
    issuer: "California Institute of the Arts (CalArts)",
    period: "Oct - Nov 2024",
    detail: "Visual UI systems, UX fundamentals, information architecture & prototyping",
    link: "https://coursera.org/share/02bc1ad94e440395664c5893e6a544d5",
    logo: "/assets/aistudio/1_a93e59d1.jpg",
    logoAlt: "California College of the Arts seal",
  },
  {
    title: "Business Analytics: Communicating with Data",
    issuer: "University of Illinois Urbana-Champaign",
    period: "Sep - Oct 2024",
    detail: "Data storytelling, analytical framing & stakeholder reporting",
    link: "https://coursera.org/verify/HHQHWHQBVZU0",
    logo: "/assets/aistudio/2_cc0d0156.jpg",
    logoAlt: "University of Illinois Urbana-Champaign logo",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    period: "Apr - Aug 2024",
    detail: "Cloud architecture fundamentals, compute, networking & security",
    link: "https://www.credly.com/go/12pbJg1i",
    logo: "/assets/aistudio/3_75c7be36.jpg",
    logoAlt: "Amazon Web Services logo",
  },
];

export const SKILL_GROUPS: SkillCategory[] = [
  {
    id: "data",
    title: "Data & ML",
    summary: "Statistical modeling, ML pipelines, and clear visualisation.",
    items: ["Python", "Power BI", "SQL", "Pandas", "scikit-learn", "TensorFlow", "Excel", "Data Visualisation"],
  },
  {
    id: "dev",
    title: "Software Development",
    summary: "Full-stack web apps, REST APIs, and relational databases.",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Django", "Flask", "MySQL", "Java", "C / C++"],
  },
  {
    id: "systems",
    title: "Systems & OT",
    summary: "Linux/Windows admin, cloud fundamentals, and industrial safety.",
    items: ["Windows/Linux Admin", "AWS Cloud", "Networking Basics", "Git", "PLC / SCADA"],
  },
  {
    id: "design",
    title: "UI & Design",
    summary: "Interface workflows, clickable prototypes, and fluent communication.",
    items: ["Figma", "UI/UX Design", "Prototyping", "Technical SEO", "English (PTE 90/90)", "Finnish", "Nepali", "Hindi"],
  },
];
