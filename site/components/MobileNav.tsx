"use client";

import { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";

const links = [
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about" },
  { href: "/cv", label: "cv" },
  { href: "/contact", label: "contact" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
      >
        <span
          className={`block h-0.5 w-5 bg-slate dark:bg-slate transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-2" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 bg-slate dark:bg-slate transition-all duration-300 ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 bg-slate dark:bg-slate transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 right-0 md:hidden bg-paper/95 dark:bg-ink/95 backdrop-blur-sm border-b border-slate/20">
          <nav className="flex flex-col gap-4 p-4">
            {links.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onClick={closeMenu}
              />
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
