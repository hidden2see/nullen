"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be unavailable; the class still switches for this visit.
    }
  }

  return (
    <header className="sticky top-0 z-10 border-b-4 border-ink bg-paper py-4">
      <div className="mx-auto w-[calc(100%-3rem)] max-w-[80rem]">
        <nav
          aria-label="Main"
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="group flex max-w-max min-w-0 flex-1 items-center"
          >
            <Image
              src="/logo.png"
              alt="Nullen logo"
              width={1110}
              height={216}
              priority
              sizes="min(100vw, 280px)"
              className="h-10 w-auto max-w-[200px] object-contain group-hover:animate-logo-flash motion-reduce:group-hover:animate-none md:h-12 md:max-w-[280px] dark:invert"
            />
          </Link>

          <button
            type="button"
            aria-controls="site-menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="-mr-3 inline-flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span
              aria-hidden="true"
              className="flex h-5 w-5 flex-col justify-between"
            >
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-full bg-ink" />
            </span>
          </button>

          <ul
            id="site-menu"
            className={`w-full flex-col items-start gap-3 pb-3 md:w-auto md:flex-row md:items-center md:gap-8 md:p-0 ${
              open ? "flex" : "hidden md:flex"
            }`}
          >
            <li>
              <Link
                href="/#endpoints"
                onClick={() => setOpen(false)}
                className="text-[0.9375rem] font-bold tracking-[0.05em] text-ink uppercase transition-colors hover:text-clay"
              >
                Docs
              </Link>
            </li>
            <li>
              <Link
                href="/#pricing"
                onClick={() => setOpen(false)}
                className="text-[0.9375rem] font-bold tracking-[0.05em] text-ink uppercase transition-colors hover:text-clay"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="text-[0.9375rem] font-bold tracking-[0.05em] text-ink uppercase transition-colors hover:text-clay"
              >
                Contact
              </Link>
            </li>
            <li className="w-full md:ml-auto md:w-auto">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="inline-flex w-full items-center justify-center border-[3px] border-ink px-4 py-3 text-[0.9375rem] font-bold leading-[1.2] tracking-[0.05em] text-ink uppercase transition-colors hover:bg-sand md:w-auto"
              >
                <span className="dark:hidden">Dark</span>
                <span className="hidden dark:inline">Light</span>
              </button>
            </li>
            <li className="w-full md:w-auto">
              <Link
                href="/#endpoints"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center border-[3px] border-ink bg-ink px-6 py-3 text-[0.9375rem] font-semibold leading-[1.2] text-paper transition-[translate,background-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1 hover:-translate-y-1 hover:bg-[var(--button-hover)] md:w-auto"
              >
                Get a free API key
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
