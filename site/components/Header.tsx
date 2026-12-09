import Link from "next/link";
import Container from "./Container";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";

const links = [
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about" },
  { href: "/cv", label: "cv" },
  { href: "/contact", label: "contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate/20 bg-paper/95 backdrop-blur-sm dark:bg-ink/95">
      <Container>
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between relative"
        >
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight transition-colors hover:text-accent"
          >
            lukeponga
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 sm:gap-6">
            {links.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
            <ThemeToggle />
          </div>
          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <MobileNav />
          </div>
        </nav>
      </Container>
    </header>
  );
}
