"use client";

import { useState } from "react";
import { business, telLink, whatsappLink } from "@/config/business";
import { PhoneIcon, MenuIcon, CloseIcon } from "./icons";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-6 py-6 md:py-8" aria-label="Main">
      <a href="#top" className="font-display text-3xl leading-none text-ink md:text-[34px]">
        {business.name}
        {business.nameSuffix && <span className="text-xl md:text-[22px]">{business.nameSuffix}</span>}
      </a>

      <ul className="hidden gap-10 text-base font-light md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition-colors hover:text-ink-soft">
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 md:gap-5">
        <a href={telLink()} aria-label={`Call ${business.phone}`} className="hidden h-11 w-11 items-center justify-center rounded-full hover:bg-white/50 sm:flex">
          <PhoneIcon />
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="rounded-full bg-ink px-6 py-3 text-[15px] text-white transition hover:bg-[#2c3a52] md:px-7 md:py-3.5">
          Book Now
        </a>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <ul className="absolute inset-x-4 top-20 z-40 flex flex-col rounded-3xl bg-white p-3 shadow-xl md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-5 py-4 text-lg hover:bg-cream">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
