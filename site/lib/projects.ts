export type ProjectStatus = "live" | "building" | "experiment" | "archived";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  link?: string;
  repo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  // Live
  {
    title: "RotorWise AI",
    description:
      "Automotive diagnostics platform combining Gemini's reasoning with a TypeScript frontend to interpret fault codes and recommend repair paths.",
    stack: ["TypeScript", "Next.js", "Gemini API"],
    status: "live",
    link: "https://rotorwise.ai",
    featured: true,
  },
  {
    title: "JobTrakr",
    description:
      "AI-assisted job application dashboard that tracks applications, parses listings, and surfaces follow-up actions.",
    stack: ["TypeScript", "React", "Gemini API"],
    status: "live",
    link: "https://jobtrakr.app",
    featured: true,
  },
  {
    title: "Vehicle Management API",
    description:
      "Fleet management backend built in C#/.NET with REST endpoints for vehicles, servicing schedules, and driver assignments.",
    stack: ["C#", ".NET", "SQL Server"],
    status: "live",
    repo: "https://github.com/lukeponga-dev/vehicle-api",
  },
  {
    title: "Traffic Cameras NZ",
    description:
      "Geospatial intelligence app aggregating live traffic camera feeds across New Zealand with map-based exploration.",
    stack: ["TypeScript", "Next.js", "Leaflet"],
    status: "live",
    link: "https://traffic-cameras-nz.vercel.app",
    featured: true,
  },
  {
    title: "NASA APOD Viewer",
    description:
      "Astronomy Picture of the Day browser consuming NASA's public API with date navigation and media handling.",
    stack: ["TypeScript", "React", "NASA API"],
    status: "live",
    link: "https://nasa-apod-viewer.vercel.app",
  },
  {
    title: "AI Chat Interface SDK",
    description:
      "Reusable LLM chat UI components — streaming responses, markdown rendering, and provider-agnostic adapters.",
    stack: ["TypeScript", "React", "LLM APIs"],
    status: "live",
    repo: "https://github.com/lukeponga-dev/ai-chat-sdk",
    featured: true,
  },

  // Building
  {
    title: "PriceSnap",
    description:
      "AI price intelligence engine that tracks product pricing and detects anomalies across retailers.",
    stack: ["TypeScript", "Python", "Gemini API"],
    status: "building",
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
  live: "Live",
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
