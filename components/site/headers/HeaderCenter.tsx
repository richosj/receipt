"use client";

import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";
import { SiteLogo } from "@/components/site/primitives/SiteLogo";

/** Type C — Center Stacked: 중앙 로고 + 하단 메뉴 */
export function HeaderCenter({ config }: { config: SiteConfig }) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-[var(--site-bg)]"
      style={{ borderBottom: "1px solid var(--site-border)" }}
    >
      <div className="site-container flex flex-col items-center py-5 lg:py-6">
        <Link href="/" className="flex flex-col items-center gap-3">
          <SiteLogo brand={config.brand} size="lg" />
          <span className="text-[13px] font-bold uppercase tracking-[0.35em]" style={{ color: "var(--site-text-muted)" }}>
            {config.brand.name}
          </span>
        </Link>

        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
          {config.header.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-[14px] font-semibold tracking-wide transition hover:text-[var(--site-brand)]"
              style={{ color: "var(--site-text-secondary)" }}
            >
              {item.label}
            </Link>
          ))}
          {config.header.cta && (
            <>
              <span className="mx-2 hidden h-4 w-px lg:inline-block" style={{ background: "var(--site-border)" }} />
              <Link href={config.header.cta.href} className="site-btn-primary !px-5 !py-2 !text-[13px]">
                {config.header.cta.label}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
