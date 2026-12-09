export type ProjectStatus = "live" | "building" | "experiment" | "archived";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  links?: { label: string; href: string }[];
  featured?: boolean;
}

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
