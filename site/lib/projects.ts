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
      "A controller-first media app for Xbox and Windows. I built the C# and XAML interface around D-pad navigation, including returning focus to the previous card when backing out of a detail screen.",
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
      "An Android app for New Zealand second-hand pricing. A photo starts the valuation flow; the app returns an estimated NZD price range, with guest access and saved scan history.",
    stack: ["Android", "TypeScript", "REST API"],
    status: "live",
    links: [
      { label: "Project website", href: "https://pricesnap-website.vercel.app/" },
      { label: "AI case study", href: "/ai/#pricesnap" },
    ],
    featured: true,
  },
  {
    title: "Kiwi Traffic Watch",
    description:
      "An interactive map for finding public traffic cameras across New Zealand. Search for a camera and browse nearby feeds from the map.",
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
      "A Gemini 3 Hackathon prototype for research across PDFs, structured data and images. I explored how to keep relevant evidence in context without making users re-upload files.",
    stack: ["Gemini 3", "Multimodal AI", "Context management"],
    status: "experiment",
    links: [
      { label: "Devpost write-up", href: "https://devpost.com/software/nexus-research" },
      { label: "AI case study", href: "/ai/#nexus-research" },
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
      "Breach monitoring service built on Have I Been Pwned, with a Spring Boot backend and alerting pipeline.",
    stack: ["Java", "Spring Boot", "HIBP API"],
    status: "building",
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
      "Gemini-powered guide embedded in this portfolio that answers questions about my work and experience.",
    stack: ["TypeScript", "Gemini API"],
    status: "building",
  },

  // Experiments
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
  building: "Building",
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
