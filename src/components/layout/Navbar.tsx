"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/components/theme/ThemeProvider";
import { VenomButton } from "@/components/ui/VenomButton";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const resolveHref = (hashHref: string) => (isHome ? hashHref : `/${hashHref}`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.07] bg-[#030305]/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 md:px-12">
          {/* Brand identity */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-sm font-medium tracking-[0.22em] text-white transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
          >
            <span
              aria-hidden="true"
              className="relative flex h-5 w-5 items-center justify-center"
            >
              <span className="h-2.5 w-2.5 rotate-45 border border-white/80 transition-transform duration-500 group-hover:rotate-90" />
              <span className="absolute h-1 w-1 rounded-full bg-white" />
            </span>
            <span className="font-display text-xs font-bold uppercase tracking-[0.24em] md:text-sm">
              {siteConfig.companyName}
            </span>
          </Link>

          {/* Center descriptor (hidden on small screens, mirrors reference restraint) */}
          <div className="hidden text-[11px] tracking-[0.16em] text-[#9297a3] lg:block">
            {siteConfig.descriptor}
            <span className="ml-1.5 text-[10px] text-[#5a5f6b]">/ SYSTEMS</span>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 md:gap-5">
            <VenomButton
              label={isLight ? "Dark" : "Light"}
              ariaLabel={isLight ? "Switch to dark theme" : "Switch to light theme"}
              onClick={toggleTheme}
              background="transparent"
              gooColor={isLight ? "#060609" : "#f0f2f7"}
              textColor={isLight ? "#ffffff" : "#09090d"}
              size={34}
              strands={7}
              reach={56}
              cursor="native"
              autoplay={false}
              advanced={{
                shine: isLight ? "#edf0f7" : "#ffffff",
                rim: isLight ? 100 : 75,
                glint: isLight ? 100 : 65,
              }}
              style={{ width: 136, height: 54 }}
            />

            <Link
              href={resolveHref("#contact")}
              className="hidden text-xs tracking-[0.16em] text-[#9297a3] uppercase transition-colors hover:text-white sm:inline-block"
            >
              Start a Conversation
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="group flex h-9 w-9 flex-col items-end justify-center gap-1.5 rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50"
            >
              {menuOpen ? (
                <X className="h-5 w-5 text-white" />
              ) : (
                <>
                  <span className="h-[1.5px] w-6 bg-white transition-all duration-300 group-hover:w-4" />
                  <span className="h-[1.5px] w-4 bg-white/70 transition-all duration-300 group-hover:w-6 group-hover:bg-white" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#030305]/95 px-6 pb-10 pt-28 backdrop-blur-xl transition-all duration-500 md:px-16 md:pt-32 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Primary sections"
          className="mx-auto grid w-full max-w-[1280px] gap-12 md:grid-cols-[1.4fr_1fr]"
        >
          <ul className="space-y-3 md:space-y-4">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={resolveHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-5 py-1 text-white transition-colors"
                >
                  <span className="font-mono-tech text-xs text-[#5a5f6b] transition-colors group-hover:text-[#b6ccd8]">
                    {item.index}
                  </span>
                  <span className="font-display text-3xl font-semibold tracking-tight text-white/85 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white md:text-5xl">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-end border-t border-white/[0.08] pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5a5f6b]">
              Operating Identity
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9297a3]">
              {siteConfig.hero.supporting}
            </p>
            <div className="mt-8">
              <Link
                href={resolveHref("#contact")}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                Initiate Project Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </nav>

        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#5a5f6b]">
          <span className="font-mono-tech tracking-wider">
            {siteConfig.companyName} // {siteConfig.tagline}
          </span>
          <span className="font-mono-tech">ESC TO CLOSE</span>
        </div>
      </div>
    </>
  );
}
