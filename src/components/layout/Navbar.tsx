"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/components/theme/ThemeProvider";
import { VenomButton } from "@/components/ui/VenomButton";
import { Dock, type DockItem } from "@/components/ui/Dock";

const DOCK_SECTIONS: (DockItem & { sectionId: string })[] = [
  { label: "Home", icon: "home", sectionId: "hero" },
  { label: "About", icon: "user", sectionId: "about" },
  { label: "Capabilities", icon: "layers", sectionId: "capabilities" },
  { label: "Projects", icon: "folder", sectionId: "projects" },
  { label: "Approach", icon: "compass", sectionId: "approach" },
  { label: "Technology", icon: "cpu", sectionId: "technology" },
  { label: "The Lab", icon: "flask", sectionId: "lab" },
  { label: "Contact", icon: "mail", sectionId: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDockIdx, setActiveDockIdx] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (!isHome) return;
      const mid = window.scrollY + window.innerHeight * 0.4;
      for (let i = DOCK_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(DOCK_SECTIONS[i].sectionId);
        if (el && el.offsetTop <= mid) {
          setActiveDockIdx(i);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const handleDockSelect = (index: number) => {
    setActiveDockIdx(index);
    const target = DOCK_SECTIONS[index];
    if (!target) return;

    if (isHome) {
      const el = document.getElementById(target.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/#${target.sectionId}`);
    }
  };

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

          {/* Right action: Venom Dark/Light switcher */}
          <div className="flex items-center">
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
          </div>
        </div>
      </header>

      {/* Bottom Floating Magnification Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
        <div className="pointer-events-auto max-w-full overflow-x-auto">
          <Dock
            items={DOCK_SECTIONS}
            activeIndex={isHome ? activeDockIdx : 3}
            onChange={handleDockSelect}
            magnify={1.32}
            spread={2}
            lift={7}
            labels
            colors={
              isLight
                ? {
                    bar: "rgba(242,243,246,0.86)",
                    border: "rgba(12,13,18,0.12)",
                    icon: "rgba(12,13,18,0.55)",
                    iconActive: "#0c0d12",
                    dot: "#0c0d12",
                    label: "#0c0d12",
                    labelText: "#ffffff",
                    shadow: "rgba(0,0,0,0.18)",
                  }
                : {
                    bar: "rgba(16,17,22,0.72)",
                    border: "rgba(255,255,255,0.12)",
                    icon: "rgba(255,255,255,0.58)",
                    iconActive: "#ffffff",
                    dot: "#ffffff",
                    label: "#f7f7f7",
                    labelText: "#141413",
                    shadow: "rgba(0,0,0,0.65)",
                  }
            }
          />
        </div>
      </div>
    </>
  );
}
