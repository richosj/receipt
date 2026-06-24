"use client";

import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";
import { NavLinks, SiteLogo } from "@/components/site/primitives/SiteLogo";

/** Type A — Classic Corporate: 좌 로고 · 중앙 메뉴 · 우 CTA */
export function HeaderClassic({ config }: { config: SiteConfig }) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-[var(--site-bg)]"
      style={{ borderBottom: "1px solid var(--site-border)", height: "var(--site-header-h)" }}
    >
      <div className="site-container flex h-full items-center justify-between gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <SiteLogo brand={config.brand} />
          <span className="hidden text-[17px] font-extrabold tracking-tight sm:block" style={{ color: "var(--site-text)" }}>
            {config.brand.name}
          </span>
        </Link>

        <div className="hidden flex-1 justify-center lg:flex">
          <NavLinks items={config.header.nav} />
        </div>

        <div className="flex items-center gap-3">
          {config.header.cta && (
            <Link href={config.header.cta.href} className="site-btn-primary !px-5 !py-2.5 !text-[14px]">
              {config.header.cta.label}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
