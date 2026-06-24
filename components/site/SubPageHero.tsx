import Link from "next/link";
import { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

export function SubPageHero({
  title,
  breadcrumb,
  imageKey,
  image,
}: {
  title: string;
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
              <Link href="/" className="text-white/60 transition hover:text-white">
                홈
              </Link>
              {breadcrumb.map((item, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-white/40">/</span>
                  {item.href ? (
                    <Link href={item.href} className="text-white/60 transition hover:text-white">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="subpage-banner__title">{title}</h1>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b" style={{ borderColor: "var(--site-border)", background: "var(--site-bg-muted)" }}>
      <div className="site-container py-12 md:py-16">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-[13px]" aria-label="breadcrumb">
            <Link href="/" className="transition hover:text-[var(--site-accent)]" style={{ color: "var(--site-text-muted)" }}>
              홈
            </Link>
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                <span style={{ color: "var(--site-text-muted)" }}>/</span>
                {item.href ? (
                  <Link href={item.href} className="transition hover:text-[var(--site-accent)]" style={{ color: "var(--site-text-muted)" }}>
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold" style={{ color: "var(--site-text)" }}>
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-[clamp(1.5rem,3vw,1.875rem)] font-bold tracking-tight" style={{ color: "var(--site-text)" }}>
          {title}
        </h1>
      </div>
    </section>
  );
}

export function SubPageContent({ children }: { children: React.ReactNode }) {
  return (
    <section className="site-section-compact" style={{ background: "var(--site-bg)" }}>
      <div className="site-container">{children}</div>
    </section>
  );
}
