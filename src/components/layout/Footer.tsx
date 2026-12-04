import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#030305] px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.24em] text-white">
            {siteConfig.companyName}
          </p>
          <p className="mt-2 text-xs text-[#5a5f6b]">
            {siteConfig.tagline} — Temporary operating identity.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="text-xs uppercase tracking-[0.16em] text-[#9297a3] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
