"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MEGA_DESCRIPTIONS, MEGA_QUICK_LINKS } from "@/lib/site/content/subpages";
import type { SiteConfig } from "@/lib/site/types";

function Logo({ brand, light }: { brand: SiteConfig["brand"]; light?: boolean }) {
  return (
    <span
      className="header-logo text-[17px] font-bold tracking-[-0.02em] md:text-[19px]"
      style={{ color: light ? "#fff" : "var(--site-text)" }}
    >
      {brand.name}
    </span>
  );
}

export function HeaderDaewoong({ config, transparent = false }: { config: SiteConfig; transparent?: boolean }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lightHeader = transparent && !scrolled && !openMenu;

  const onScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 40);
    if (y < 72) setVisible(true);
    else if (y > lastY.current + 4) {
      setVisible(false);
      setOpenMenu(null);
    } else if (y < lastY.current - 4) setVisible(true);
    lastY.current = y;
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  function handleEnter(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  }

  function handleLeave() {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  }

  const activeItem = config.header.nav.find((n) => n.label === openMenu);
  const mega = activeItem ? MEGA_DESCRIPTIONS[activeItem.label] : null;
  const quickLinks = activeItem ? MEGA_QUICK_LINKS[activeItem.label] : null;

  return (
    <header
      className="header-wrap fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out"
      style={{ transform: visible ? "translateY(0)" : "translateY(-100%)" }}
      onMouseLeave={handleLeave}
    >
      <div
        className="header-main border-b transition-all duration-300"
        style={{
          background: lightHeader ? "transparent" : "rgba(255,255,255,0.98)",
          borderColor: openMenu ? "var(--site-border)" : lightHeader ? "transparent" : "var(--site-border)",
          backdropFilter: lightHeader ? "none" : "blur(16px)",
          boxShadow: scrolled || openMenu ? "var(--site-shadow-soft)" : "none",
        }}
      >
        <div className="site-container grid h-[64px] grid-cols-[auto_1fr_auto] items-center gap-4 md:h-[var(--site-header-h)] md:gap-8">
          <Link href="/" className="shrink-0" aria-label="홈">
            <Logo brand={config.brand} light={lightHeader} />
          </Link>

          <nav className="hidden justify-center lg:flex" aria-label="주 메뉴">
            <div className="flex items-center">
              {config.header.nav.map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                const isOpen = openMenu === item.label;
                return (
                  <div key={item.label} className="relative" onMouseEnter={() => handleEnter(item.label)}>
                    <Link
                      href={item.href}
                      className="header-nav-link relative block whitespace-nowrap px-4 py-2 text-[14px] font-medium transition xl:px-5 xl:text-[15px]"
                      style={{
                        color: lightHeader && !openMenu ? (active ? "#fff" : "rgba(255,255,255,0.85)") : active || isOpen ? "var(--site-accent)" : "var(--site-text)",
                        fontWeight: active || isOpen ? 700 : 500,
                      }}
                    >
                      {item.label}
                      {isOpen && (
                        <span className="absolute bottom-0 left-4 right-4 h-[2px] xl:left-5 xl:right-5" style={{ background: "var(--site-accent)" }} />
                      )}
                    </Link>
                  </div>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center justify-end gap-2">
            {config.header.cta && (
              <Link
                href={config.header.cta.href}
                className={`header-cta hidden whitespace-nowrap px-5 py-2.5 text-[13px] font-semibold transition md:inline-flex ${lightHeader && !openMenu ? "border border-white/50 text-white hover:bg-white/10" : "site-btn-primary !py-2.5 !px-5"}`}
              >
                {config.header.cta.label}
              </Link>
            )}
            <button
              type="button"
              className="header-menu-btn flex h-10 w-10 items-center justify-center lg:hidden"
              style={{ color: lightHeader && !openMenu ? "#fff" : "var(--site-text)" }}
              aria-label="메뉴"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileOpen ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu panel */}
      {openMenu && activeItem && (
        <div
          className="mega-menu hidden border-b lg:block"
          style={{ background: "var(--site-bg)", borderColor: "var(--site-border)" }}
          onMouseEnter={() => handleEnter(openMenu)}
        >
          <div className="site-container grid gap-10 py-10 lg:grid-cols-[minmax(240px,280px)_1fr_minmax(200px,240px)] lg:gap-12 lg:py-12">
            <div>
              <p className="home-en-title">{mega?.title ?? activeItem.label}</p>
              <p className="mt-4 text-[15px] leading-[1.8]" style={{ color: "var(--site-text-secondary)" }}>
                {mega?.desc ?? activeItem.description ?? config.brand.tagline}
              </p>
              <Link href={activeItem.href} className="site-link-arrow mt-6 inline-flex">
                {activeItem.label} 바로가기 <span aria-hidden>→</span>
              </Link>
            </div>
            {activeItem.children ? (
              <div className="grid gap-0 sm:grid-cols-2">
                {activeItem.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="mega-menu__link group"
                    style={{ color: pathname === child.href ? "var(--site-accent)" : "var(--site-text)" }}
                  >
                    <span className="text-[15px] font-bold transition group-hover:text-[var(--site-accent)]">{child.label}</span>
                    {child.description && (
                      <span className="mt-1 block text-[13px] leading-relaxed" style={{ color: "var(--site-text-muted)" }}>
                        {child.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ) : quickLinks ? (
              <div className="grid gap-0 sm:grid-cols-2 lg:col-span-1">
                {quickLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="mega-menu__link group">
                    <span className="text-[15px] font-bold transition group-hover:text-[var(--site-accent)]">{link.label}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed" style={{ color: "var(--site-text-muted)" }}>
                      {link.desc}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex items-center">
                <Link href={activeItem.href} className="site-btn-primary">
                  {activeItem.label} 페이지로 이동
                </Link>
              </div>
            )}
            {quickLinks && activeItem.children && (
              <div className="hidden border-l pl-8 lg:block" style={{ borderColor: "var(--site-border)" }}>
                <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>
                  Quick Links
                </p>
                <div className="mt-4 space-y-3">
                  {quickLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="block text-[14px] font-semibold transition hover:text-[var(--site-accent)]" style={{ color: "var(--site-text)" }}>
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-b lg:hidden" style={{ background: "var(--site-bg)", borderColor: "var(--site-border)" }}>
          <nav className="site-container py-4">
            {config.header.nav.map((item) => (
              <div key={item.label} className="border-b py-3 last:border-0" style={{ borderColor: "var(--site-border)" }}>
                <Link href={item.href} className="block text-[16px] font-bold" style={{ color: "var(--site-text)" }}>
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-2 space-y-1 pl-3">
                    {item.children.map((child) => (
                      <Link key={child.label} href={child.href} className="block py-1.5 text-[14px]" style={{ color: "var(--site-text-secondary)" }}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {config.header.cta && (
              <Link href={config.header.cta.href} className="site-btn-primary mt-4 block w-full py-3 text-center">
                {config.header.cta.label}
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
