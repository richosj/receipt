"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteConfig } from "@/lib/site/types";

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Logo({ brand }: { brand: SiteConfig["brand"] }) {
  if (brand.logoSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={brand.logoSrc} alt={brand.name} className="h-[var(--site-logo-size)] w-auto object-contain" />
    );
  }
  return (
    <span
      className="flex h-[var(--site-logo-size)] w-[var(--site-logo-size)] items-center justify-center rounded-[var(--site-logo-radius)] text-[15px] font-extrabold"
      style={{ background: "var(--site-logo-bg)", color: "var(--site-logo-color)" }}
    >
      {brand.logoText ?? brand.name.charAt(0)}
    </span>
  );
}

export function HeaderCorporate({ config }: { config: SiteConfig }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "var(--site-bg)" : "rgba(255,255,255,0.92)",
        borderBottom: scrolled ? "1px solid var(--site-border)" : "1px solid transparent",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Utility bar — desktop */}
      <div
        className="hidden border-b lg:block"
        style={{ borderColor: "var(--site-border)", background: "var(--site-bg-muted)" }}
      >
        <div className="site-container flex h-9 items-center justify-end gap-5 text-[12px] font-medium" style={{ color: "var(--site-text-secondary)" }}>
          {config.header.utilityLinks?.map((link) => (
            <Link key={link.label} href={link.href} className="transition hover:text-[var(--site-brand)]">
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="site-container flex h-[var(--site-header-h)] items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo brand={config.brand} />
          <span className="hidden text-[17px] font-extrabold tracking-tight sm:block" style={{ color: "var(--site-text)" }}>
            {config.brand.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {config.header.nav.map((item) => (
            <div
              key={item.label}
              className="group relative"
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 px-4 py-2 text-[15px] font-semibold transition"
                style={{ color: "var(--site-text)" }}
              >
                {item.label}
                {item.children && <ChevronDown />}
              </Link>
              {item.children && openMenu === item.label && (
                <div
                  className="absolute left-0 top-full min-w-[180px] rounded-xl border py-2 shadow-lg"
                  style={{ background: "var(--site-bg)", borderColor: "var(--site-border)" }}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2.5 text-[14px] font-medium transition hover:bg-[var(--site-bg-muted)]"
                      style={{ color: "var(--site-text-secondary)" }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {config.header.cta && (
            <Link href={config.header.cta.href} className="site-btn-primary hidden !py-2.5 !text-[14px] sm:inline-flex">
              {config.header.cta.label}
            </Link>
          )}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
            style={{ color: "var(--site-text)" }}
            aria-label="메뉴"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="border-t lg:hidden"
          style={{ background: "var(--site-bg)", borderColor: "var(--site-border)" }}
        >
          <nav className="site-container max-h-[70vh] overflow-y-auto py-4">
            {config.header.nav.map((item) => (
              <div key={item.label} className="border-b py-3 last:border-0" style={{ borderColor: "var(--site-border)" }}>
                <Link
                  href={item.href}
                  className="block text-[16px] font-bold"
                  style={{ color: "var(--site-text)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-2 space-y-1 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block py-1.5 text-[14px]"
                        style={{ color: "var(--site-text-secondary)" }}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {config.header.cta && (
              <Link href={config.header.cta.href} className="site-btn-primary mt-4 w-full" onClick={() => setMobileOpen(false)}>
                {config.header.cta.label}
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
