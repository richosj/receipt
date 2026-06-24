"use client";

import Link from "next/link";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SubPageContent, SubPageHero } from "@/components/site/SubPageHero";
import { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

function SubPageHeaderInner({
  title,
  subtitle,
  breadcrumb,
  imageKey,
  image,
}: {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
  imageKey?: BannerKey;
  image?: string;
}) {
  const bg = image ?? (imageKey ? SITE_IMAGES.subpage[imageKey] : undefined);

  if (bg) {
    return (
      <section className="subpage-banner -mt-[var(--site-header-total)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" />
        <div className="subpage-banner__overlay" />
        <div className="subpage-banner__content site-container">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="mb-4 flex flex-wrap items-center gap-2 text-[13px]" aria-label="breadcrumb">
              <Link href="/" className="text-white/50 transition hover:text-white">
                홈
              </Link>
              {breadcrumb.map((item, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-white/30">/</span>
                  {item.href ? (
                    <Link href={item.href} className="text-white/50 transition hover:text-white">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white/85">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="subpage-banner__title">{title}</h1>
          {subtitle && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/80">{subtitle}</p>}
        </div>
      </section>
    );
  }

  return (
    <>
      <SubPageHero title={title} breadcrumb={breadcrumb} />
      {subtitle && (
        <div className="site-container border-b pb-10 pt-2" style={{ borderColor: "var(--site-border)" }}>
          <p className="max-w-2xl text-[16px] leading-relaxed md:text-[17px]" style={{ color: "var(--site-text-secondary)" }}>
            {subtitle}
          </p>
        </div>
      )}
    </>
  );
}

export function SubPageHeader(props: Parameters<typeof SubPageHeaderInner>[0]) {
  return <SubPageHeaderInner {...props} />;
}

export function PageBody({ children }: { children: React.ReactNode }) {
  return (
    <SubPageContent>
      <GsapReveal>{children}</GsapReveal>
    </SubPageContent>
  );
}

export function ContentBlock({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mb-14 last:mb-0">
      {title && <h2 className="site-section-title mb-6">{title}</h2>}
      <div className="space-y-4 text-[15px] leading-[1.85]" style={{ color: "var(--site-text-secondary)" }}>
        {children}
      </div>
    </div>
  );
}
