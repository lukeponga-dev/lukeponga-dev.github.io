import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lukeponga-dev.github.io/"),
  title: {
    default: "Luke Ponga | Software Developer in Hamilton",
    template: "%s — Luke Ponga",
  },
  description:
    "Luke Ponga’s software portfolio: C# and .NET apps, public data tools and practical AI projects. Based in Hamilton, New Zealand.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NZ" className={`dark ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: 'try { if ((localStorage.getItem("theme") ?? localStorage.getItem("pragmatic-ai-theme")) === "light") document.documentElement.classList.remove("dark"); } catch {}' }} /></head>
      <body className="flex min-h-screen flex-col">
        <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
