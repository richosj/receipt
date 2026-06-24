"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SubPageHero } from "@/components/site/SubPageHero";
import type { SITE_IMAGES } from "@/lib/site/images";
import type { ReactNode } from "react";

type BannerKey = keyof typeof SITE_IMAGES.subpage;
export type SubNavItem = { label: string; href: string };

export function SubPageLayout({
  pageTitle,
  breadcrumb,
  imageKey,
  sectionLabel,
  nav,
  navRootHref,
  lead,
  children,
  wide,
}: {
  pageTitle: string;
  breadcrumb: { label: string; href?: string }[];
  imageKey?: BannerKey;
  sectionLabel?: string;
  nav?: SubNavItem[];
  /** LNB active 판별용 루트 href (예: /media) */
  navRootHref?: string;
  lead?: ReactNode;
  children: ReactNode;
  wide?: boolean;
}) {
  const pathname = usePathname();
  const root = navRootHref ?? nav?.[0]?.href ?? "";

  return (
    <div className="subpage">
      <SubPageHero breadcrumb={breadcrumb} imageKey={imageKey} />

      <div className="subpage-head">
        <div className="site-container">
          {sectionLabel && <p className="subpage-head__section">{sectionLabel}</p>}
          <h1 className="subpage-head__title">{pageTitle}</h1>
        </div>
      </div>

      <div className="subpage-body">
        <div className={`site-container subpage-body__inner ${wide ? "subpage-body__inner--wide" : ""}`}>
          {nav && nav.length > 0 && (
            <aside className="subpage-lnb" aria-label={`${sectionLabel ?? pageTitle} 하위 메뉴`}>
              <p className="subpage-lnb__label">{sectionLabel}</p>
              <nav className="subpage-lnb__nav">
                {nav.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== root && pathname.startsWith(item.href + "/"));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`subpage-lnb__link ${active ? "is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </aside>
          )}

          <div className={`subpage-content ${!nav?.length ? "subpage-content--full" : ""}`}>
            {lead && <GsapReveal className="subpage-content__lead">{lead}</GsapReveal>}
            <GsapReveal delay={lead ? 0.06 : 0}>{children}</GsapReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
