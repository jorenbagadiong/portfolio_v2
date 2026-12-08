import type { IconType } from "react-icons"
import {
  FaGithub,
  FaLinkedinIn,
  FaTelegramPlane,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCubes,
  FaBriefcase,
  FaUsers,
} from "react-icons/fa"

// Text in [square brackets] is a placeholder still to be filled in.

/** Sections of the one-page home, in page order. `id` is the anchor. */
export type NavLink = { name: string; id: string; path: string }

const section = (name: string, id: string): NavLink => ({
  name,
  id,
  path: `/#${id}`,
})

export const navLinks: NavLink[] = [
  section("home", "home"),
  section("about", "about"),
  section("work", "work"),
  section("experience", "experience"),
  section("skills", "skills"),
  section("contact", "contact"),
]

/** First frontend role (OLE Elite Software, October 2020). */
export const CAREER_START = new Date(2020, 9, 1)

/** Whole years since CAREER_START, so the copy never goes stale. */
export function yearsOfExperience(now: Date = new Date()): number {
  let years = now.getFullYear() - CAREER_START.getFullYear()
  if (now.getMonth() < CAREER_START.getMonth()) years--
  return Math.max(0, years)
}

export const experienceLabel = (now?: Date) =>
  `${yearsOfExperience(now)}+ years`

export const headline =
  "Frontend Software Engineer | React, Next.js & TypeScript"

export const intro = [
  `I'm a frontend software engineer with ${experienceLabel()} of professional experience in React, Next.js and TypeScript. Right now I build and maintain six web applications at TDH International.`,
  "Day to day that means REST API integration, shared component libraries, automated tests and production troubleshooting.",
]

export type Project = {
  slug: string
  num: string
  title: string
  /** One line, shown on cards. */
  pitch: string
  description: string
  stack: { name: string }[]
  image?: string
  imageAlt?: string
  live?: string
  github?: string
  tier: "main" | "earlier"
  /** Drafts are left out of listings and only render outside production. */
  draft?: boolean
  problem: string
  role: string
  outcome: string
  highlights?: string[]
}

const allProjects: Project[] = [
  {
    slug: "pickleball-mania",
    num: "01",
    title: "Pickleball Mania",
    pitch:
      "Real-time 3D multiplayer pickleball in the browser: 1v1 or 2v2 with friends, training with a coach, and tournaments with groups and a knockout.",
    description:
      "A free, open-source 3D pickleball game with real pickleball rules. Friends join from their own browser with a room code, with no accounts or installs. Play 1v1 or 2v2, practise serves and rallies with Coach Erwin, or run a tournament of up to 12 players across four courts. Serve, dink, smash and curve the ball, at a smooth 60 FPS.",
    stack: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "React Three Fiber" },
      { name: "Three.js" },
      { name: "Colyseus" },
      { name: "Node.js" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "Vitest" },
      { name: "Playwright" },
    ],
    image: "/assets/profile/projects/pickleballmania.png",
    imageAlt:
      "Pickleball Mania training mode: a blue indoor pickleball court seen from behind the player in an orange shirt, with Coach Erwin waiting across the net.",
    github: "https://github.com/jorenbagadiong/pickleballmania",
    tier: "main",
    problem:
      "I wanted to see how far AI-assisted building could go on something genuinely hard: a real-time multiplayer game with real pickleball rules, where every player has to see the same ball at the same moment over ordinary Wi-Fi.",
    role: "Personal project, built on my own with AI-assisted development.",
    outcome:
      "A playable, open-source prototype. The host runs it on a laptop and anyone on the same Wi-Fi joins from a browser. Unit and integration tests cover the rules and a real WebSocket match, and a Playwright test plays a full game in two browsers.",
    highlights: [
      "Server-authoritative: a Colyseus server runs movement, ball physics, faults and scoring at a fixed 60 Hz; clients only send inputs.",
      "Each client predicts its own movement with the same shared step function and reconciles with the server, while other players and the ball are interpolated between snapshots.",
      "Latency-tolerant hits: the server checks each swing against where the ball was on the frame the player saw.",
      "Training (ball machine, serves, rally) with timing and curve feedback, plus tournaments with groups, a best-of-3 knockout and up to four courts.",
    ],
  },
  {
    slug: "spendwise",
    num: "02",
    title: "SpendWise",
    pitch:
      "Personal finance tracker for income, expenses, and multiple accounts, with monthly reports, CSV export, and data that stays in your browser.",
    description:
      "A spreadsheet-style personal finance tracker for salary, daily expenses, and multiple accounts. Shows what's left each month, with a dashboard, monthly reports and trends, custom categories, CSV export, and JSON backups. Everything is saved in the browser, with no sign-up, and it has light and dark themes.",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "Zustand" },
      { name: "React Hook Form" },
      { name: "Zod" },
      { name: "Vitest" },
      { name: "Playwright" },
    ],
    image: "/assets/profile/projects/spendwise.png",
    imageAlt:
      "SpendWise landing page in dark mode: the headline “Know Where Your Money Goes.” beside a monthly summary card showing ₱45,000 income and ₱20,000 expenses.",
    live: "https://www.jorenbagadiong.dev/spendwise",
    github: "https://github.com/jorenbagadiong/spendwise",
    tier: "main",
    problem:
      "Most budgeting apps want an account before you can log a single expense, and many keep your financial data on their servers. Spreadsheets avoid that but get messy once you have several accounts and months of transactions. I wanted a tracker that feels as direct as a spreadsheet, needs no sign-up, keeps data in the browser, and still gets the money right: correct totals across accounts and months, and peso amounts that never drift from floating-point rounding.",
    role: "Personal project, built on my own.",
    outcome:
      "Shipped a tracker with a dashboard, transactions, accounts, categories, monthly reports, CSV export, and JSON backups. All data stays in the browser. The finance logic is covered by Vitest unit tests, and Playwright tests run axe accessibility checks.",
  },
  {
    slug: "motionlab",
    num: "03",
    title: "MotionLab",
    pitch:
      "Animated React component library: 24 accessible components with live playgrounds, copy-ready Motion/Anime.js code, keyboard and reduced-motion support.",
    description:
      "An animated React component library: 24 accessible components, each with a live playground for tuning the animation and copy-ready code for Motion or Anime.js. Supports keyboard use and reduced motion, and has light and dark themes.",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Motion" },
      { name: "Anime.js" },
      { name: "Zod" },
    ],
    image: "/assets/profile/projects/motionlab.png",
    imageAlt:
      "MotionLab home page: the headline “Animated components you can actually ship” beside a live text-highlight demo in a carousel.",
    live: "https://www.jorenbagadiong.dev/motionlab",
    github: "https://github.com/jorenbagadiong/motionlab",
    tier: "main",
    problem:
      "Animated UI is easy to make look good and hard to make usable. Most animation snippets online ignore keyboard users, skip prefers-reduced-motion, and come as one-off demos that need reworking before they're usable in a real project. I wanted a library where every component is accessible by default, can be tuned live before you copy it, and works with either Motion or Anime.js, so developers don't have to choose between polished motion and inclusive UX.",
    role: "Personal project, built on my own.",
    outcome:
      "Shipped 24 accessible, animated components, each with a live playground and copy-ready code for Motion or Anime.js, in light and dark themes.",
  },
  {
    slug: "pokelab",
    num: "04",
    title: "PokeLab",
    pitch:
      "Interactive Pokédex for all 1,025 Pokémon: search, stat comparison, evolution chains, favorites, and a 3D WebGL showcase.",
    description:
      "An interactive Pokédex covering all 1,025 Pokémon, powered by PokéAPI. Search by name or number, compare base stats, trace evolution chains, browse by type, save favorites, and view Pokémon in a 3D WebGL showcase.",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Three.js" },
      { name: "Anime.js" },
    ],
    image: "/assets/profile/projects/pokelab.png",
    imageAlt:
      "PokeLab home page in dark mode: a Pokédex search bar beside a large Pikachu artwork, with quick links to Charizard, Gengar, and Pikachu.",
    live: "https://www.jorenbagadiong.dev/pokelab",
    github: "https://github.com/jorenbagadiong/pokelab",
    tier: "main",
    problem:
      "Most Pokédex sites are static lists or cluttered with ads, which makes it slow to look up a Pokémon, compare stats, or follow an evolution chain. With 1,025 Pokémon and data spread across many API endpoints, the challenge was keeping search instant and the interface responsive, while still adding richer features like side-by-side stat comparison, saved favorites, and a 3D WebGL showcase that doesn't slow the page down.",
    role: "Personal project, built on my own.",
    outcome:
      "Covers all 1,025 Pokémon with live PokéAPI data: search by name or number, stat comparison, evolution chains, type browsing, favorites, and a 3D WebGL showcase.",
  },
  {
    slug: "cryptoweb-app",
    num: "05",
    title: "CryptoWeb App",
    pitch:
      "Landing page for a crypto investment platform, built to practice layout and UI animation.",
    description:
      "A personal practice project built with Next.js, Tailwind CSS, and animation libraries, showcasing my learning in modern frontend development and smooth UI interactions.",
    stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }],
    live: "https://cryptowebapp-six.vercel.app/",
    github: "https://github.com/jorenbagadiong/cryptowebapp",
    tier: "earlier",
    problem:
      "Practice building a polished, animated marketing page with Next.js and Tailwind CSS.",
    role: "Personal practice project, built on my own.",
    outcome:
      "A responsive landing page with smooth UI interactions, deployed on Vercel.",
  },
  {
    slug: "pet-grooming",
    num: "06",
    title: "Pet Grooming",
    pitch: "Landing page for a pet grooming business with a hero carousel.",
    description:
      "A personal practice project — a pet grooming landing page — built with Next.js and Tailwind CSS while exploring modern frontend development techniques.",
    stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }],
    live: "https://jorenbagadiong.github.io/petgrooming",
    github: "https://github.com/jorenbagadiong/petgrooming",
    tier: "earlier",
    problem:
      "Practice turning a landing-page design into a responsive site with Next.js and Tailwind CSS.",
    role: "Personal practice project, built on my own.",
    outcome: "A responsive landing page deployed on GitHub Pages.",
  },
  {
    slug: "cryptolist",
    num: "07",
    title: "CryptoList",
    pitch: "Live cryptocurrency price table built while learning React.",
    description:
      "A personal practice project — CryptoList, a web app displaying a list of cryptocurrency tokens — built while learning React and API data fetching.",
    stack: [{ name: "React" }, { name: "Axios" }],
    live: "https://jorenbagadiong.github.io/CryptoList/",
    github: "https://github.com/jorenbagadiong/CryptoList",
    tier: "earlier",
    problem: "Learn React and fetching live data from an API.",
    role: "Personal practice project, built on my own.",
    outcome:
      "A table of cryptocurrency tokens with price, 24-hour change, volume, and market cap, fetched with Axios.",
  },
  {
    slug: "portfolio-v1",
    num: "08",
    title: "Portfolio v1",
    pitch:
      "My first portfolio website, with a contact form powered by EmailJS.",
    description:
      "My first portfolio website, built with Next.js, Tailwind CSS, and EmailJS for contact form integration.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Axios" },
      { name: "EmailJS" },
    ],
    live: "https://portfolio-jorenbagadiong.vercel.app/",
    github: "https://github.com/jorenbagadiong/portfolio",
    tier: "earlier",
    problem: "Put my work and contact details online in one place.",
    role: "Personal project, built on my own.",
    outcome:
      "A deployed portfolio with a working contact form, later replaced by this site.",
  },
]

const showDrafts = process.env.NODE_ENV !== "production"

export const projects: Project[] = allProjects.filter(
  (p) => !p.draft || showDrafts
)

/** Projects shown in listings: never drafts. */
export const listedProjects = allProjects.filter((p) => !p.draft)
export const mainProjects = listedProjects.filter((p) => p.tier === "main")
export const earlierProjects = listedProjects.filter(
  (p) => p.tier === "earlier"
)

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug)

export type ExperienceItem = {
  company: string
  location: string
  position: string
  duration: string
  responsibilities: string[]
}

export type Strength = { icon: IconType; title: string; description: string }

// Worded to complement, not repeat, the homepage intro.
export const about: {
  title: string
  intro: string[]
  strengths: { title: string; items: Strength[] }
} = {
  title: "About Me",
  intro: [
    "I work in Agile teams with business analysts and UI/UX designers, taking features from requirements and estimation through implementation and code review.",
    "I also review junior developers' code and support releases through Git tagging.",
    "Before frontend, I spent seven years at HRD Pte Ltd in General Trias, Cavite: five years on CAD quality checks, then two years building an internal web application.",
  ],
  strengths: {
    title: "Core Strengths",
    items: [
      {
        icon: FaCubes,
        title: "Reusable Components",
        description:
          "I built a library of about 200 React icons used across six apps, and contribute to our shared component and asset libraries.",
      },
      {
        icon: FaBriefcase,
        title: "Business Application Development",
        description:
          "I turn Business Analyst tickets and Figma designs into responsive features, wired up to REST APIs.",
      },
      {
        icon: FaUsers,
        title: "Collaboration & Problem Solving",
        description:
          "Agile/Scrum ceremonies, Jira estimation and code reviews, plus chasing down UI defects and production bugs.",
      },
    ],
  },
}

export type EducationItem = {
  college: string
  degree: string
  duration: string
}

export type CertificationItem = {
  college: string
  degree: string
  duration: string
}

export const experience = {
  title: "My Experience",
  items: [
    {
      company: "TDH International Inc.",
      location: "Makati City",
      position: "Frontend Web Developer",
      duration: "February 2022 - Present",
      responsibilities: [
        "Develop and maintain frontend features across six web applications using React.js, Next.js, TypeScript and JavaScript.",
        "Translate Business Analyst enhancement tickets and Figma designs into responsive interfaces; participate in Agile/Scrum ceremonies, technical discussions and Jira ticket estimation.",
        "Integrate REST APIs and manage shared application state using React Context API.",
        "Resolve UI defects, production bugs and regressions; write or update automated tests for development tasks.",
        "Standardized icon integration across six applications by building a reusable library of approximately 200 React icons from scratch and automating SVG-to-React conversion with SVGR.",
        "Contribute to shared component and asset libraries to support consistent, reusable interfaces.",
        "Implemented network-aware image rendering to adapt to slow internet connections.",
        "Review junior developers' code and provide feedback to senior developers; support releases through Git tagging while colleagues handle publishing and deployment.",
      ],
    },
    {
      company: "MadTech Geek",
      location: "Pasay City",
      position: "Frontend Web Developer",
      duration: "July 2021 - October 2021",
      responsibilities: [
        "Developed client-facing web applications and enhanced existing websites through maintenance, optimization and troubleshooting.",
      ],
    },
    {
      company: "OLE Elite Software Philippines Inc.",
      location: "Rosario, Cavite",
      position: "Frontend Web Developer",
      duration: "October 2020 - June 2021",
      responsibilities: [
        "Built and maintained client-facing web applications, implementing enhancements and resolving technical issues.",
      ],
    },
    {
      company: "HRD Pte Ltd.",
      location: "General Trias, Cavite",
      position: "Senior Staff",
      duration: "February 2013 - March 2020",
      responsibilities: [
        "Full-stack development (2 years): developed and maintained an internal web application.",
        "Simplified document retrieval through PDF title and content search.",
        "Automated calculations that previously required manual cross-referencing of multiple tables.",
        "CAD quality checking (5 years): performed quality checks on CAD drawings.",
      ],
    },
  ] as ExperienceItem[],
}

export const education = {
  title: "My Education",
  items: [
    {
      college:
        "International Electronics and Technical Institute, Imus, Cavite",
      degree: "Associate in Information and Communication Technology",
      duration: "June 2006 - March 2008",
    },
  ] as EducationItem[],
}

export const certifications = {
  title: "Certifications",
  items: [
    {
      college: "UX+",
      degree: "Certification of Attendance in UX+ AI Conference 2026",
      duration: "2026",
    },
    {
      college: "UX+",
      degree: "Certification of Attendance in UX+ Conference 2024",
      duration: "2024",
    },
    {
      college: "UX+",
      degree: "Certification of Attendance in UX+ Conference 2023",
      duration: "2023",
    },
    {
      college: "Udemy",
      degree: "React – The Complete Guide (incl. Next.js, Redux)",
      duration: "2022",
    },
  ] as CertificationItem[],
}

export type SkillGroup = { category: string; items: string[] }

export const skills: { title: string; groups: SkillGroup[] } = {
  title: "My Skills",
  groups: [
    {
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Vite",
      ],
    },
    {
      category: "State & API",
      items: ["React Context API", "REST API integration"],
    },
    {
      category: "UI & Components",
      items: [
        "Tailwind CSS",
        "Material UI",
        "shadcn/ui",
        "Bootstrap",
        "SVGR",
        "Responsive design",
      ],
    },
    {
      category: "Testing",
      items: [
        "Jest",
        "Vitest",
        "React Testing Library",
        "Cypress",
        "Playwright",
      ],
    },
    {
      category: "Engineering & Tools",
      items: [
        "Agile/Scrum",
        "Jira",
        "Git",
        "GitHub",
        "GitLab",
        "Figma",
        "Code reviews",
        "Performance optimization",
      ],
    },
    {
      category: "Animation & 3D",
      items: ["Framer Motion", "Anime.js", "Three.js"],
    },
    {
      category: "AI-Assisted Development",
      items: ["Claude", "ChatGPT", "Codex"],
    },
  ],
}

export type SocialItem = {
  icon: IconType
  path: string
  name: string
  label: string
}

export const socials: SocialItem[] = [
  {
    name: "GitHub",
    label: "GitHub profile",
    icon: FaGithub,
    path: "https://github.com/jorenbagadiong",
  },
  {
    name: "LinkedIn",
    label: "LinkedIn profile",
    icon: FaLinkedinIn,
    path: "https://www.linkedin.com/in/joren-bagadiong-8943a3213",
  },
  {
    name: "Telegram",
    label: "Telegram",
    icon: FaTelegramPlane,
    path: "https://t.me/jorenbagadiong",
  },
]

export const contactInfo: {
  icon: IconType
  title: string
  description: string
  href?: string
}[] = [
  {
    icon: FaPhoneAlt,
    title: "Phone",
    description: "+63 915 395 4186",
    href: "tel:+639153954186",
  },
  {
    icon: FaEnvelope,
    title: "Email",
    description: "joren.bagadiong@gmail.com",
    href: "mailto:joren.bagadiong@gmail.com",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Address",
    description: "Tanza, Cavite, Philippines",
  },
]
