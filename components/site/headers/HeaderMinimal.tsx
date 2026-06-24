"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteConfig } from "@/lib/site/types";
import { NavLinks, SiteLogo } from "@/components/site/primitives/SiteLogo";

function IconSearch() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
    </svg>
  );
}

/** Type B — Modern Minimal: 좌 로고 · 우 메뉴+아이콘 · 스크롤 blur */
export function HeaderMinimal({ config }: { config: SiteConfig }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        height: "var(--site-header-h)",
        background: scrolled ? "color-mix(in srgb, var(--site-bg) 82%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--site-border)" : "1px solid transparent",
      }}
    >
      <div className="site-container flex h-full items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <SiteLogo brand={config.brand} size="sm" />
          <span className="text-[16px] font-bold tracking-tight" style={{ color: "var(--site-text)" }}>
            {config.brand.name.split(" ")[0]}
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav className="hidden items-center md:flex">
            <NavLinks items={config.header.nav} linkClassName="!text-[14px] !font-medium" />
          </nav>
          <button type="button" className="p-2.5 opacity-60 transition hover:opacity-100" aria-label="검색" style={{ color: "var(--site-text)" }}>
            <IconSearch />
          </button>
          {config.header.cta && (
            <Link
              href={config.header.cta.href}
              className="ml-1 rounded-full px-4 py-2 text-[13px] font-bold transition"
              style={{ background: "var(--site-text)", color: "var(--site-text-inverse)" }}
            >
              {config.header.cta.label}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
