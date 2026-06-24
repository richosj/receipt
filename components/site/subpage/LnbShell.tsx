"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SubPageHero } from "@/components/site/SubPageHero";
import type { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

export type LnbItem = { label: string; href: string };

export function LnbShell({
  sectionLabel,
  nav,
  pageTitle,
  imageKey = "about",
  breadcrumbRoot,
  lead,
  children,
}: {
  sectionLabel: string;
  nav: LnbItem[];
  pageTitle: string;
  imageKey?: BannerKey;
  breadcrumbRoot: { label: string; href: string };
  lead?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div style={{ background: "var(--site-bg)" }}>
      <SubPageHero
        title={pageTitle}
        imageKey={imageKey}
        breadcrumb={[breadcrumbRoot, { label: pageTitle }]}
      />

      <div className="site-container py-14 md:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16 xl:gap-24">
          <aside className="shrink-0 lg:w-[200px]">
            <p className="mb-6 text-[13px] font-semibold" style={{ color: "var(--site-text-muted)" }}>
              {sectionLabel}
            </p>
            <nav className="flex flex-row flex-wrap gap-x-4 gap-y-1 lg:flex-col lg:gap-0">
              {nav.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== breadcrumbRoot.href && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative py-3 text-[15px] transition lg:border-b lg:border-[var(--site-border)]"
                    style={{
                      color: active ? "var(--site-text)" : "var(--site-text-muted)",
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    {active && (
                      <span
                        className="absolute bottom-0 left-0 hidden h-[2px] w-full lg:block"
                        style={{ background: "var(--site-accent)" }}
                      />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0 flex-1">
            {lead && <GsapReveal className="mb-14 md:mb-16">{lead}</GsapReveal>}
            <GsapReveal delay={lead ? 0.08 : 0}>{children}</GsapReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
