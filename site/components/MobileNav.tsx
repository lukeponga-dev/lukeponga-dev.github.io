"use client";

import { useRef, useState } from "react";
import NavLink from "./NavLink";

export default function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div className="md:hidden" onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        button.current?.focus();
      }
    }}>
      <button
        ref={button}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="flex min-h-11 items-center rounded-md border border-slate/30 px-3 text-sm font-semibold"
      >
        Menu
      </button>
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="absolute left-0 right-0 top-16 rounded-b-md border border-slate/30 bg-paper px-4 py-2 shadow-md"
      >
        {links.map((link) => (
          <div className="flex min-h-11 items-center" key={link.href}>
            <NavLink {...link} onClick={() => setIsOpen(false)} />
          </div>
        ))}
      </div>
    </div>
  );
}
