export type ProjectStatus = "live" | "building" | "experiment" | "archived";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  links?: { label: string; href: string }[];
  featured?: boolean;
}

export type PortfolioCategory = "Full-Stack & AI" | "Mobile & Native" | "Systems & Tools";

export interface PortfolioProject {
  title: string;
  category: PortfolioCategory;
  status: string;
  published: boolean;
  context: string;
  architecture: string;
  outcome: string;
  stack: string[];
  flow: string[];
  tradeoff: string;
  links: { label: string; href: string }[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "StreamioX & Watch Stream",
    category: "Mobile & Native",
    status: "Microsoft Store · Xbox UWP",
    published: true,
    context: "Native 10-foot TV media streaming clients built for Xbox Series S/X and Windows.",
    architecture: "C#, .NET 10, NativeAOT UWP, XAML gamepad focus navigation, an embedded streaming pipeline, and optional self-hosted Docker backend support.",
    outcome: "Published to Microsoft Store; engineered for low-latency controller UX and sandboxed console execution.",
    stack: ["C#", ".NET 10", "UWP", "XAML", "Docker"],
    flow: ["Xbox / Windows client", "Embedded stream pipeline", "Streaming service or self-hosted backend"],
    tradeoff: "Controller-first focus restoration and console sandbox constraints shape the UI and runtime; a self-hosted backend remains optional.",
    links: [
      { label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9nshptr2l518" },
      { label: "GitHub", href: "https://github.com/lukeponga-dev/stremio-xbox-app" },
    ],
  },
  {
    title: "PriceSnap",
    category: "Full-Stack & AI",
    status: "Live on Google Play",
    published: true,
    context: "A New Zealand secondhand resale appraisal Android app (dev.lukeponga.pricesnap).",
    architecture: "Kotlin / Jetpack Compose client backed by a Vercel Edge TypeScript API (pricesnap-server.vercel.app), integrating Gemini Flash multimodal vision for instant market valuation.",
    outcome: "Live on Google Play; automates local NZ pricing comps from a single camera capture.",
    stack: ["Kotlin", "Jetpack Compose", "TypeScript", "Vercel Edge", "Gemini Flash"],
    flow: ["Android camera capture", "Vercel Edge TypeScript API", "Gemini Flash vision + NZ market comps"],
    tradeoff: "The mobile client handles capture and presentation; image analysis and valuation stay behind the edge API.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.lukeponga.pricesnap" },
      { label: "Project site", href: "https://pricesnap-website.vercel.app/" },
    ],
  },
  {
    title: "RotorWise AI",
    category: "Mobile & Native",
    status: "Published diagnostic tool",
    published: true,
    context: "A specialized mechanical and electrical troubleshooting assistant for Mazda RX-8 rotary engines.",
    architecture: "A cross-platform mobile wrapper deployed via Render, structured diagnostic decision trees, and domain-tuned AI prompts.",
    outcome: "Published diagnostic tool translating complex rotary fault symptoms into step-by-step inspection workflows.",
    stack: ["Mobile", "Render", "AI prompts", "Diagnostic workflows"],
    flow: ["Mobile wrapper", "Render deployment", "Diagnostic decision trees + AI prompts"],
    tradeoff: "Structured inspection workflows keep troubleshooting actionable while AI prompts help interpret domain-specific symptoms.",
    links: [],
  },
  {
    title: "Hamilton Historical Photo Archive",
    category: "Systems & Tools",
    status: "Searchable archive",
    published: false,
    context: "A searchable civic heritage archive indexing historical Waikato photography.",
    architecture: "React/Next.js frontend, PostgreSQL relational indexing, and a DigitalNZ v3 API ingestion pipeline.",
    outcome: "Fast metadata filtering and high-resolution archival browsing for local historical records.",
    stack: ["React", "Next.js", "PostgreSQL", "DigitalNZ v3"],
    flow: ["Next.js archive", "PostgreSQL metadata index", "DigitalNZ v3 ingestion"],
    tradeoff: "Relational metadata indexing supports precise filtering while archival imagery remains linked to its source.",
    links: [],
  },
  {
    title: "SpacePhoto",
    category: "Mobile & Native",
    status: ".NET MAUI cross-platform app",
    published: false,
    context: "An offline-capable NASA Astronomy Picture of the Day (APOD) gallery for Windows and Android.",
    architecture: "C#, .NET MAUI, MVVM pattern, SQLite local favorites cache, pinch/wheel zoom viewer, and native file-system downloader.",
    outcome: "A cross-device gallery with dynamic theme switching and persistent offline storage.",
    stack: ["C#", ".NET MAUI", "MVVM", "SQLite", "NASA APOD"],
    flow: ["Windows / Android app", "NASA APOD API", "SQLite favorites + native file system"],
    tradeoff: "Remote APOD content is paired with locally cached favorites and native downloads for offline access.",
    links: [],
  },
];

export const projects: Project[] = [
  {
    title: "Watch-Stream",
    description:
      "A C# and XAML media app for Xbox and Windows. I designed the interface for the D-pad: back out of a detail screen and focus returns to the card you left.",
    stack: ["C#", "UWP", "XAML"],
    status: "live",
    links: [
      { label: "Microsoft Store listing", href: "https://apps.microsoft.com/detail/9nshptr2l518" },
      { label: "Source code", href: "https://github.com/lukeponga-dev/stremio-xbox-app" },
    ],
    featured: true,
  },
  {
    title: "PriceSnap",
    description:
      "Take a photo of a second-hand item to get an estimated price range in NZD. PriceSnap supports guest access and saves past scans for reference.",
    stack: ["Android", "TypeScript", "REST API"],
    status: "live",
    links: [
      { label: "Google Play listing", href: "https://play.google.com/store/apps/details?id=dev.lukeponga.pricesnap" },
      { label: "Project website", href: "https://pricesnap-website.vercel.app/" },
    ],
    featured: true,
  },
  {
    title: "Kiwi Traffic Watch",
    description:
      "Find public traffic cameras across New Zealand. Search by location or browse the map to check nearby camera feeds.",
    stack: ["React", "TypeScript", "Mapping"],
    status: "live",
    links: [
      { label: "Live map", href: "https://traffic-cameras-nz-app.vercel.app/map" },
      { label: "Source code", href: "https://github.com/lukeponga-dev/traffic-cameras-nz-app" },
    ],
    featured: true,
  },
  {
    title: "Nexus Research",
    description:
      "A Gemini 3 Hackathon prototype that explores how to carry relevant context across PDFs, structured data and images without asking researchers to upload the same files again.",
    stack: ["Gemini 3", "Multimodal AI", "Context management"],
    status: "experiment",
    links: [
      { label: "Devpost write-up", href: "https://devpost.com/software/nexus-research" },
    ],
    featured: true,
  },
  {
    title: "JobTrakr",
    description:
      "A job application tracker for organising listings, applications and follow-ups in one place.",
    stack: ["TypeScript", "React"],
    status: "live",
    links: [{ label: "Project website", href: "https://jobtrakr.app/" }],
  },
  {
    title: "NASA APOD Viewer",
    description:
      "A viewer for NASA’s Astronomy Picture of the Day, with date navigation and support for different media types.",
    stack: ["TypeScript", "React", "NASA API"],
    status: "live",
    links: [{ label: "Open viewer", href: "https://nasa-apod-viewer.vercel.app/" }],
  },
  {
    title: "ExposureWatch",
    description:
      "Check if an email address appears in known data breaches, see what information was exposed, and understand which incidents contribute to the risk score.",
    stack: ["SvelteKit", "TypeScript", "XposedOrNot API"],
    status: "live",
    links: [
      { label: "Open ExposureWatch", href: "https://exposurewatch.vercel.app/" },
      { label: "Source code", href: "https://github.com/lukeponga-dev/exposurewatch" },
    ],
  },
  {
    title: "LifeOS",
    description:
      "Personal productivity system unifying tasks, habits, and notes into a single deterministic workflow.",
    stack: ["TypeScript", "Next.js"],
    status: "building",
  },
  {
    title: "AI Portfolio Assistant",
    description:
      "A planned Gemini-powered guide for answering questions about my projects and experience. It isn’t available on this site yet.",
    stack: ["TypeScript", "Gemini API"],
    status: "building",
  },

  // Experiments
  {
    title: "LabFlow AI",
    description:
      "A Gemini 3 Hackathon prototype for comparing experiment runs. I built it in Google AI Studio to review CSV data, PDF protocols and images together and flag differences worth checking.",
    stack: ["Gemini 3 Pro", "Google AI Studio", "Multimodal analysis"],
    status: "experiment",
    links: [{ label: "Devpost write-up", href: "https://devpost.com/software/labflow-ai-multimodal-experiment-reasoning" }],
  },
  {
    title: "CodeAgent X",
    description:
      "A software engineering prototype that uses repository context, logs and screenshots to explain bugs and propose code changes for review. Built for the Gemini 3 Hackathon.",
    stack: ["Gemini 3 Pro", "Static analysis", "GitHub API"],
    status: "experiment",
    links: [{ label: "Devpost write-up", href: "https://devpost.com/software/codeagent-x" }],
  },
  {
    title: "Agentic Workflow Tests",
    description:
      "Explorations of multi-step agent patterns — tool use, planning loops, and structured output validation.",
    stack: ["TypeScript", "LLM APIs"],
    status: "experiment",
  },
  {
    title: "UI Prototypes",
    description:
      "Rapid interface experiments testing layout systems, motion, and accessibility patterns.",
    stack: ["React", "Tailwind CSS"],
    status: "experiment",
  },
  {
    title: "Micro-APIs",
    description:
      "Small, single-purpose APIs built to test deployment patterns and integration surfaces.",
    stack: ["TypeScript", "Node.js"],
    status: "experiment",
  },
];

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Public projects",
  building: "In progress",
  experiment: "Experiments",
  archived: "Archived",
};

export const statusOrder: ProjectStatus[] = [
  "live",
  "building",
  "experiment",
  "archived",
];

export const featuredProjects = projects.filter((p) => p.featured);
