import Link from "next/link";
import Container from "./Container";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate/20 bg-paper/95 backdrop-blur-sm">
      <Container>
        <nav aria-label="Primary" className="relative flex h-16 items-center justify-between gap-3">
          <Link href="/" className="font-mono text-sm font-semibold tracking-tight hover:text-accent">
            <span aria-hidden="true" className="mr-2 inline-grid h-7 w-7 place-items-center rounded border border-accent/50 text-xs text-accent">LP</span>Luke Ponga
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-5 md:flex">
              {links.map((link) => <NavLink key={link.href} {...link} />)}
            </div>
            <ThemeToggle />
            <MobileNav links={links} />
          </div>
        </nav>
      </Container>
    </header>
  );
}
