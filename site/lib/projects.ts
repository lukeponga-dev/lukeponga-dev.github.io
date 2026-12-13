export type PortfolioCategory = "Full-Stack & AI" | "Mobile & Native" | "Systems & Tools";

export interface ProjectArchitecture {
  description: string;
  flow: string[];
  tradeoff?: string;
}

export interface PortfolioProject {
  title: string;
  category: PortfolioCategory;
  status: string;
  published: boolean;
  description: string;
  architecture?: ProjectArchitecture;
  stack: string[];
  links: { label: string; href: string }[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Open Stream",
    category: "Mobile & Native",
    status: "Windows & Xbox",
    published: false,
    description: "Native Xbox and Windows streaming application featuring controller navigation, account integration and media playback.",
    stack: [],
    links: [],
  },
  {
    title: "Watch-Stream",
    category: "Mobile & Native",
    status: "Microsoft Store · Xbox",
    published: true,
    description: "Microsoft Store media application designed for television and console experiences.",
    architecture: {
      description: "C#, .NET 10, NativeAOT UWP, XAML gamepad focus navigation, an embedded streaming pipeline, and self-hosted Docker backend support.",
      flow: ["Xbox / Windows client", "Embedded streaming pipeline", "Streaming service or self-hosted backend"],
      tradeoff: "Controller-first navigation and sandboxed console execution shape the client experience.",
    },
    stack: ["C#", ".NET 10", "UWP", "XAML", "Docker"],
    links: [
      { label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9nshptr2l518" },
      { label: "GitHub", href: "https://github.com/lukeponga-dev/stremio-xbox-app" },
    ],
  },
  {
    title: "Stream Free",
    category: "Mobile & Native",
    status: "Windows & Xbox",
    published: false,
    description: "Windows and Xbox media application featuring native playback and content discovery.",
    stack: [],
    links: [],
  },
  {
    title: "PriceSnap",
    category: "Full-Stack & AI",
    status: "Google Play · Edge API",
    published: true,
    description: "AI-powered product identification and second-hand pricing application for the New Zealand market.",
    architecture: {
      description: "Kotlin / Jetpack Compose client backed by a Vercel Edge TypeScript API (pricesnap-server.vercel.app), integrating Gemini Flash multimodal vision for instant market valuation.",
      flow: ["Android camera capture", "Vercel Edge TypeScript API", "Gemini Flash vision + NZ market comps"],
    },
    stack: ["Kotlin", "Jetpack Compose", "TypeScript", "Vercel Edge", "Gemini Flash"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.lukeponga.pricesnap" },
      { label: "Project site", href: "https://pricesnap-website.vercel.app/" },
    ],
  },
  {
    title: "NZ Speed Cameras",
    category: "Systems & Tools",
    status: "Live camera map",
    published: true,
    description: "Interactive traffic intelligence platform with live camera data and geospatial mapping.",
    stack: ["React", "TypeScript", "Geospatial mapping"],
    links: [
      { label: "Live map", href: "https://traffic-cameras-nz-app.vercel.app/map" },
      { label: "GitHub", href: "https://github.com/lukeponga-dev/traffic-cameras-nz-app" },
    ],
  },
  {
    title: "Nexus Research Platform",
    category: "Full-Stack & AI",
    status: "Multi-agent AI research",
    published: false,
    description: "Multi-agent AI research platform with automated analysis and summarisation.",
    stack: ["Generative AI", "AI agents", "Automation"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/nexus-research" },
    ],
  },
  {
    title: "LabFlow AI",
    category: "Full-Stack & AI",
    status: "AI-assisted analysis",
    published: false,
    description: "AI-assisted data analysis, anomaly detection and corrective-action platform.",
    stack: ["Gemini", "Google AI Studio", "Multimodal analysis"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/labflow-ai-multimodal-experiment-reasoning" },
    ],
  },
  {
    title: "Architectural Alchemist",
    category: "Full-Stack & AI",
    status: "AI visualisation",
    published: false,
    description: "Experimental AI-powered architectural visualisation and privacy-focused image processing.",
    stack: [],
    links: [],
  },
  {
    title: "Biometric Canary",
    category: "Systems & Tools",
    status: "Digital identity research",
    published: false,
    description: "Privacy-preserving digital identity research using zero-knowledge proofs.",
    stack: [],
    links: [],
  },
];
