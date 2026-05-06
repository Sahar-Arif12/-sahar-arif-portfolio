export const profile = {
  name: "Sahar Arif",
  title: "Full Stack Developer",
  tagline:
    "Full-stack delivery across Flutter, React, and Python backends (FastAPI, Django, Flask) plus Java/Spring Boot where the stack calls for it — from monoliths to microservices, event-driven flows, and cloud on AWS, Azure, and GCP. Strong Python depth for APIs and services; focused on performance, clean architecture, and polished user experiences.",
  location: "Lahore, Pakistan",
  phone: "+92 (305) 8882770",
  email: "sahararif4244@gmail.com",
  social: {
    email: "mailto:sahararif4244@gmail.com",
  },
};

/** Linked / Twitter cards — also wired through vite `transformIndexHtml` when `VITE_SITE_ORIGIN` is set */
export const siteMeta = {
  title: "Sahar Arif | Full Stack Developer",
  description:
    "Full-stack engineer — Flutter, React, Python (FastAPI, Django, Flask), Spring Boot. Lahore; remote-friendly.",
};

/** Shown in Hero + hiring strip — edit dates anytime */
export const availability = {
  headline: "Open to full-time full-stack roles",
  detail: "Python-heavy backends welcome · Flutter · React · remote-friendly · Lahore (PK)",
};

/** Spotlight card below Hero — must match `projects[].id` */
export const featuredProjectId = "indrive";

/** File must live in `public/` — it is served at the site root (`/your-file.pdf`). Override name via `VITE_RESUME_FILENAME`. */
const resumeFilename = String(import.meta.env?.VITE_RESUME_FILENAME ?? "")
  .trim()
  .replace(/^\/+/, "") || "resume.pdf";

export const resumePdfPath = `/${resumeFilename}`;

/** Suggested filename when saving — override with `VITE_RESUME_DOWNLOAD_AS` */
export const resumePdfDownloadName =
  String(import.meta.env?.VITE_RESUME_DOWNLOAD_AS ?? "").trim() || resumeFilename;

export type Testimonial = { quote: string; name: string; role: string };

/** Swap attributions for real names when you have permission */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Crisp communication across disciplines — keeps frontend and API contracts aligned instead of letting ambiguity pile up.",
    name: "Cross-functional teammate",
    role: "Product-minded collaborator",
  },
  {
    quote:
      "Treats mobile UX like the main character: predictable states, reusable widgets, and adult supervision around edge cases.",
    name: "Mobile guild peer",
    role: "Flutter-focused squad",
  },
  {
    quote:
      "Shows up with diagrams, test mindset, and receipts — the kind of engineer you trust with production paths.",
    name: "Backend counterpart",
    role: "Spring Boot / APIs",
  },
];

export const heroTechPills = [
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "JavaScript / TypeScript",
  "React",
  "GraphQL",
  "REST",
  "Flutter",
  "Dart",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Microservices",
  "Monolithic",
  "Event-driven",
  "Pub/Sub",
  "Queues",
  "AWS",
  "Azure",
  "GCP",
  "Docker",
  "Terraform",
  "GenAI & RAG",
  "Git · GitHub · GitLab",
];

/** Workspace-style gallery — replace `src` values with your own hosted images anytime. */
export const codingGallery = [
  {
    src: "https://picsum.photos/seed/sahar-dev-1/1200/800",
    alt: "Laptop on a desk with code on the screen",
    caption: "Build & ship",
  },
  {
    src: "https://picsum.photos/seed/sahar-dev-2/1200/800",
    alt: "IDE with programming code",
    caption: "In the editor",
  },
  {
    src: "https://picsum.photos/seed/sahar-dev-3/1200/800",
    alt: "Laptop showing development work",
    caption: "Full-stack focus",
  },
  {
    src: "https://picsum.photos/seed/sahar-dev-4/1200/800",
    alt: "Hands typing on a keyboard with code",
    caption: "Ship with care",
  },
  {
    src: "https://picsum.photos/seed/sahar-dev-5/1200/800",
    alt: "Developer workspace with monitors",
    caption: "Deep work",
  },
  {
    src: "https://picsum.photos/seed/sahar-dev-6/1200/800",
    alt: "Code on a screen with syntax highlighting",
    caption: "Clean architecture mindset",
  },
] as const;

export const experience = [
  {
    company: "Devsinc",
    role: "Full Stack Developer",
    period: "March 2025 – Present",
    highlights: [
      "Architect and maintain production-grade backends with Python (FastAPI): scalable APIs, modular services, robust workflows.",
      "Integrate services into evaluation pipelines — embeddings, tool-search orchestration — improving intelligence and automation.",
      "Develop and optimize React apps with reusable UI components for maintainability and performance.",
      "Build Flutter mobile apps with consistent UI/UX, responsive layouts, and sync with APIs and web workflows.",
      "End-to-end validation across Python, React, and Flutter, improving reliability on edge cases.",
      "Collaborate in Agile teams delivering cohesive full-stack solutions.",
    ],
  },
  {
    company: "Karbon",
    role: "Full Stack Developer",
    period: "Previous role",
    highlights: [
      "Full-stack management systems with Spring Boot and React and a clean architecture mindset.",
      "Frontend modules and RESTful APIs for admin and operational workflows.",
      "Optimized backend operations and database integrations for responsiveness.",
      "Reusable, modular structures aligned with modern engineering practices.",
    ],
  },
  {
    company: "Google Developer Student Clubs",
    role: "Woman Tech Lead",
    period: "June 2022 – March 2025",
    highlights: [
      "Mentored members in programming and software development.",
      "Organized networking events connecting students with industry.",
      "Facilitated peer learning sessions for community technical growth.",
    ],
  },
];

export type ProjectLayer = {
  title: string;
  description: string;
  bullets: string[];
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  context: string;
  contribution: string;
  stack: string[];
  domains: string[];
  layers: ProjectLayer[];
  outcomes: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "golfforever",
    name: "GolfForever",
    tagline: "Production fitness & mobility for golfers",
    summary:
      "Consumer health app combining guided programs, movement tracking, and a polished mobile experience tuned for real training sessions.",
    context:
      "GolfForever targets athletes who need structured mobility and strength work without friction in the flow. The product emphasizes clarity, repetition-friendly UX, and reliable sync so coaches and users never lose progress.",
    contribution:
      "Built production Flutter UI with Dart and BLoC: reusable widgets, exercise and tracking flows, and predictable state across screens. Worked closely with API contracts so models, events, and UI stayed in sync under real session conditions.",
    stack: ["Flutter", "Dart", "BLoC", "Widgets", "REST", "Material", "Cupertino patterns"],
    domains: ["Mobile", "Health & fitness", "Offline-tolerant UX"],
    layers: [
      {
        title: "Widgets & UX",
        description: "Flutter-first UI with BLoC-friendly composition and reuse across programs.",
        bullets: [
          "Custom widgets for exercise cards, timers, and progress — built for reuse instead of one-off screens.",
          "BLoC (events → states) to keep training flows testable and UI reactions consistent.",
          "Responsive layouts for phones through tablets used in training facilities.",
        ],
      },
      {
        title: "Data & integration",
        description: "Synchronized training state with backend-driven content and conservative caching assumptions.",
        bullets: [
          "REST integration with explicit loading / empty / error states so athletes always know what happened.",
          "Thin mapping layers from JSON/DTOs into models the BLoC and widgets consume.",
          "Instrumentation-friendly hooks for analytics around completion and drop-off (privacy-aware).",
        ],
      },
      {
        title: "Quality & delivery",
        description: "Hardening paths that matter in production fitness apps.",
        bullets: [
          "Edge-case testing around interrupted sessions, backgrounding, and partial sync retries.",
          "Regression-safe refactors by isolating domain logic from presentation where complexity grew.",
        ],
      },
    ],
    outcomes: [
      "Faster feature iteration through a shared component library rather than one-off screens.",
      "More stable session tracking across flaky networks by tightening state transitions and user feedback.",
      "Cleaner handoffs to backend through documented request/response expectations per flow.",
    ],
  },
  {
    id: "indrive",
    name: "InDrive",
    tagline: "Flutter mobile — widgets & product UI",
    summary:
      "Consumer Flutter app work focused on building and refining widgets and screens for a high-traffic mobile experience — composition, performance on device, and clean state as features scaled.",
    context:
      "Mobile surfaces need predictable widget trees, smooth rebuild boundaries, and patterns that stay maintainable when product and design iterate quickly. The work centered on reusable Flutter building blocks rather than fragile one-off layouts.",
    contribution:
      "Implemented and iterated on Flutter widgets and feature flows in Dart, using BLoC-style structured state where it kept UI reactions clear. Paid attention to layout performance, theming (Material / platform cues), and alignment with backend payloads.",
    stack: ["Flutter", "Dart", "BLoC", "Widgets", "REST / JSON", "Material", "Cupertino"],
    domains: ["Mobile", "On-demand / marketplace", "High-scale consumer UX"],
    layers: [
      {
        title: "Widgets & composition",
        description: "Modular Flutter UI that teams could extend without rewriting foundations.",
        bullets: [
          "Broke screens into composable widgets with clear inputs and rebuild scope.",
          "Shared patterns for lists, actions, and empty/error states to keep the app visually consistent.",
          "Tuned layouts for different phone sizes and safe areas common in rider/driver flows.",
        ],
      },
      {
        title: "State & data",
        description: "BLoC-friendly flows tied to real API contracts.",
        bullets: [
          "Events and states structured so async work (location, offers, session data) didn’t fight the widget layer.",
          "Loading and failure UX wired through state — not ad-hoc setState sprawl.",
          "Defensive parsing and mapping before data hit the presentation tree.",
        ],
      },
      {
        title: "Quality on device",
        description: "Mobile-specific rigor for production.",
        bullets: [
          "Regression checks around navigation stacks and deep links where flows chained screens.",
          "Reduced jank by isolating expensive work from build methods where it mattered.",
        ],
      },
    ],
    outcomes: [
      "Faster feature delivery through reusable widgets instead of duplicated screen logic.",
      "Clearer state stories for complex flows — easier reviews and fewer edge-case bugs.",
      "More consistent mobile UX as new surfaces reused the same building blocks.",
    ],
  },
  {
    id: "volunteer-ms",
    name: "Volunteer Management System",
    tagline: "Full stack — Spring Boot + React",
    summary:
      "End-to-end platform for onboarding volunteers, coordinating stakeholders, and assigning operational tasks — Java/Spring Boot APIs and services with a React admin front end.",
    context:
      "Nonprofits and programs need trustworthy records, role-based access, and REST APIs that the React dashboard and future clients can share. Spring Boot anchored transactional workflows; React delivered staff-facing operational UX.",
    contribution:
      "Built Spring Boot REST services and persistence for core domains, and React modules for admins: onboarding, stakeholders, tasks, and approvals — with validation and rules enforced on the server, not only in the browser.",
    stack: ["Spring Boot", "Java", "REST", "JPA / relational modeling", "React", "JavaScript / TypeScript", "Auth-aware APIs"],
    domains: ["B2B / internal tools", "Workflow", "Compliance-minded CRUD"],
    layers: [
      {
        title: "Backend & domain",
        description: "Service layer organized around clear aggregates and use cases.",
        bullets: [
          "REST resources shaped around onboarding, stakeholder roles, and task lifecycle transitions.",
          "Validation at boundaries (DTOs) with consistent error payloads for the React admin client.",
          "Database design focused on referential integrity and query paths for common operational reports.",
        ],
      },
      {
        title: "Frontend (admin)",
        description: "Operational speed without sacrificing safety.",
        bullets: [
          "Wizard-style onboarding flows with server-driven validation feedback.",
          "Tables and filters tuned for staff workflows — keyboard-friendly where it mattered.",
          "Optimistic patterns avoided where audit trails were required; explicit commits instead.",
        ],
      },
      {
        title: "Cross-cutting",
        description: "Production hygiene for long-lived internal systems.",
        bullets: [
          "Logging and correlation-friendly error handling for support teams.",
          "Separation of concerns between controllers, services, and persistence to ease testing.",
        ],
      },
    ],
    outcomes: [
      "Faster volunteer intake through guided flows instead of ad-hoc spreadsheets.",
      "Fewer data inconsistencies by enforcing transitions in the service layer, not only the UI.",
      "Clearer ownership of APIs for future mobile or partner integrations.",
    ],
  },
  {
    id: "pharmalytics",
    name: "Pharmalytics",
    tagline: "Full stack — Spring Boot + React analytics",
    summary:
      "Pharmaceutical analytics platform: Spring Boot services and APIs for inventory and forecasting data, with a React web app for dashboards, demand signals, and near–real-time inventory views.",
    context:
      "Supply-sensitive operations need trustworthy backends for business rules and reporting, plus a React layer that makes forecasts and stock posture legible — without overwhelming operators when data is stale or partial.",
    contribution:
      "Worked across the stack: Spring Boot REST resources and persistence for operational/analytics domains, and React dashboards (charts, filters, drill-downs) consuming those APIs — with clear contracts for forecasting and inventory payloads.",
    stack: [
      "Spring Boot",
      "Java",
      "REST",
      "JPA / SQL",
      "React",
      "JavaScript / TypeScript",
      "Charting / visualization",
      "Analytics & forecasting (integration)",
    ],
    domains: ["Full stack web", "Pharma / inventory", "Forecasting UX"],
    layers: [
      {
        title: "Backend (Spring Boot)",
        description: "Services and APIs backing analytics and inventory workflows.",
        bullets: [
          "REST endpoints shaped around demand, inventory, and reporting use cases with consistent DTOs.",
          "Validation and domain rules enforced server-side for data operators rely on.",
          "Database modeling and queries aligned to how the React app consumed summaries vs detail views.",
        ],
      },
      {
        title: "Frontend (React)",
        description: "Dashboards that turn API data into decisions.",
        bullets: [
          "Progressive disclosure — summary first, drill-down for detail when users need it.",
          "Charts and tables wired to Spring endpoints with loading, empty, and stale states.",
          "Defensive handling when forecast or inventory fields were partial or delayed.",
        ],
      },
      {
        title: "Integration & reliability",
        description: "End-to-end clarity from API to UI.",
        bullets: [
          "Refresh strategies matched endpoint cost and freshness needs (batch vs polling).",
          "Centralized error handling in the client with actionable feedback for transient failures.",
        ],
      },
    ],
    outcomes: [
      "Single product surface for forecasts and live inventory instead of fragmented tools.",
      "Fewer mismatches between what the API guaranteed and what dashboards displayed.",
      "Safer iteration by keeping React visualization layers decoupled from stable Spring contracts where possible.",
    ],
  },
];

export const education = [
  {
    school: "The University of Lahore",
    degree: "Bachelor of Computer Science",
    period: "Feb 2021 – Feb 2025",
    detail: "GPA: 3.93 / 4.0",
    courses:
      "Data Structures & Algorithms, Software Engineering, Operating Systems, Web Programming, AI, Database Systems, System Design",
  },
  {
    school: "Punjab Group of Colleges",
    degree: "Intermediate in Medical Sciences",
    period: "May 2018 – June 2020",
    detail: "",
    courses: "",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "Dart", "C++", "SQL"],
  },
  {
    title: "Python backends",
    items: ["FastAPI", "Django", "Flask", "Pydantic"],
  },
  {
    title: "APIs & protocols",
    items: ["REST / RESTful", "GraphQL", "HTTP", "JSON", "Protobuf"],
  },
  {
    title: "Frontend & mobile",
    items: ["React", "Flutter", "HTML5", "CSS", "Material Design", "Cupertino", "BLoC"],
  },
  {
    title: "Java / enterprise",
    items: ["Spring Boot"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "Architecture & messaging",
    items: [
      "Monolithic",
      "Microservices",
      "Event-driven",
      "Pub/Sub",
      "Message queues",
      "System design",
      "OOP",
    ],
  },
  {
    title: "Data & tooling (Python)",
    items: ["Pandas", "NumPy", "Matplotlib", "PyTest"],
  },
  {
    title: "AI & GenAI",
    items: ["GenAI", "RAG", "OpenAI", "Gemini", "Anthropic", "Llama", "LLM orchestration"],
  },
  {
    title: "Cloud",
    items: ["AWS", "Azure", "GCP (Cloud Run, Pub/Sub, BigQuery, Cloud Build)"],
  },
  {
    title: "DevOps & IaC",
    items: ["Docker", "Terraform", "CI/CD (GitHub Actions)", "Git", "GitHub", "GitLab"],
  },
];

/** Personality bits — surfaced on-site and in the portfolio assistant */
export const funnyThingsSection = {
  eyebrow: "Hot takes (harmless)",
  title: "Facts about Sahar",
  description:
    "Resume-coded highlights on the left; these are the unrated director’s cut — floating around like they pay rent.",
  bits: [
    {
      tag: "Mic check",
      title: "Singing",
      body: "I'll narrate my whole day in song if you let me. Shower acoustics are undefeated.",
    },
    {
      tag: "Marie Kondo-coded",
      title: "Decluttering",
      body: "Boxes, labels, donate piles — clearing physical clutter so my brain has room for one more edge case.",
    },
    {
      tag: "Analog shaders",
      title: "Painting",
      body: "Canvas mess > merge conflicts. Color blocking and gradients without a CSS debugger.",
    },
    {
      tag: "Main-character posting",
      title: "Ragebait-adjacent humor",
      body: "I don't start fights — I just caption things like I'm pitching a Netflix drama. Hot takes for the plot; screenshots for evidence.",
    },
  ],
} as const;
