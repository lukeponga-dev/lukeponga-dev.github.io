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
    title: "OpenStream TV",
    category: "Mobile & Native",
    status: "Windows & Xbox",
    published: false,
    description: "Native Xbox and Windows streaming application featuring controller navigation, account integration and media playback.",
    stack: [],
    links: [{ label: "Project site", href: "https://getopenstream.vercel.app/" }],
  },
  {
    title: "Watch-Stream",
    category: "Mobile & Native",
    status: "Microsoft Store · Xbox",
    published: true,
    description: "I built the Xbox and Windows interface in C# and XAML, using directional focus so viewers can browse and select media with a controller.",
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
    description: "Charity shop staff and second-hand sellers can photograph an item and get an estimated resale price in NZ dollars.",
    architecture: {
      description: "Kotlin / Jetpack Compose client backed by a Vercel Edge TypeScript API (pricesnap-server.vercel.app), integrating Gemini Flash multimodal vision for instant market valuation.",
      flow: ["Android camera capture", "Vercel Edge TypeScript API", "Gemini Flash vision + NZ market comps"],
    },
    stack: ["Kotlin", "Jetpack Compose", "TypeScript", "Vercel Edge", "Gemini Flash"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.lukeponga.pricesnap" },
      { label: "Server", href: "https://pricesnap-server.vercel.app/" },
      { label: "Project site", href: "https://pricesnap-website.vercel.app/" },
    ],
  },
  {
    title: "NZ Speed Cameras",
    category: "Systems & Tools",
    status: "Live camera map",
    published: true,
    description: "A React and TypeScript map lets drivers search a New Zealand location and open nearby public traffic camera feeds.",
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
    description: "A Gemini 3 Hackathon prototype that carries context between analysis and summarisation steps across PDFs, structured data and images, reducing the need to upload the same material again.",
    stack: ["React", "TypeScript", "Gemini 3 Pro", "Genkit"],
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
  {
    title: "Job Track",
    category: "Mobile & Native",
    status: "Google Play · Web",
    published: true,
    description: "Job seekers can track application deadlines, interviews and outcomes in one dashboard.",
    stack: ["React","Next.js","TypeScript"],
    links: [{"label":"Google Play","href":"https://play.google.com/store/apps/details?id=co.median.android.lpppkjr"},{"label":"Web app","href":"https://jobtrack-app.vercel.app/"}],
  },
  {
    title: "MazdaMind",
    category: "Mobile & Native",
    status: "Google Play · Android",
    published: true,
    description: "A companion for Mazda RX-8 owners with fault-code guidance, rotary engine maintenance logs and New Zealand parts suppliers.",
    stack: ["Android"],
    links: [{"label":"Google Play","href":"https://play.google.com/store/apps/details?id=com.mazdamind.mazdamind"}],
  },
  {
    title: "CodeAgent X",
    category: "Full-Stack & AI",
    status: "Engineering prototype",
    published: false,
    description: "Combines repository code, architecture diagrams and runtime errors to propose targeted fixes.",
    stack: ["Next.js","TypeScript","Gemini 3"],
    links: [],
  },
  {
    title: "AutoResearch AI",
    category: "Full-Stack & AI",
    status: "Research prototype",
    published: false,
    description: "Analyses documents and repository files so researchers can check findings against the material they supplied.",
    stack: ["React","TypeScript","Gemini 3 Pro"],
    links: [],
  },
  {
    title: "RotorWise AI",
    category: "Mobile & Native",
    status: "Diagnostics prototype",
    published: false,
    description: "Turns reported vehicle symptoms into a structured list of possible faults for investigation.",
    stack: ["React Native","Python","Gemini"],
    links: [],
  },
  {
    title: "CosmoDaily",
    category: "Systems & Tools",
    status: "Astronomy web app",
    published: false,
    description: "Brings NASA’s Astronomy Picture of the Day and its accompanying explanation into a lightweight web interface.",
    stack: ["React","Tailwind CSS","NASA APOD API"],
    links: [],
  },
  {
    title: "Dev Portfolio AI Tools",
    category: "Full-Stack & AI",
    status: "Career tools",
    published: false,
    description: "A Gemini assistant answers questions about my portfolio. A companion tool drafts CVs and cover letters from a job description.",
    stack: ["Gemini","Gemini 2.0"],
    links: [],
  },
  {
    title: "Rotary Mechanic",
    category: "Systems & Tools",
    status: "Web app",
    published: true,
    description: "A rotary automotive web app hosted on RotorSense.",
    stack: [],
    links: [{ label: "Open web app", href: "https://rotorsense.vercel.app/" }],
  },
];
