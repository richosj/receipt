import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";

export function HeroSection({ hero }: { hero: SiteConfig["hero"] }) {
  const titleLines = hero.title.split("\n");

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden" style={{ background: "var(--site-bg-dark)" }}>
      {/* 배경 — 영상 대체 그radient + 패턴 */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: `linear-gradient(135deg, var(--site-brand-dark) 0%, var(--site-bg-dark) 45%, var(--site-bg-dark-soft) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="site-container relative z-10 pb-24 pt-40">
        {hero.eyebrow && (
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white/50">
            {hero.eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold leading-[1.15] tracking-tight text-white">
          {titleLines.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-[clamp(1rem,2vw,1.2rem)] leading-relaxed text-white/70">
          {hero.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          {hero.ctaPrimary && (
            <Link href={hero.ctaPrimary.href} className="site-btn-primary">
              {hero.ctaPrimary.label}
            </Link>
          )}
          {hero.ctaSecondary && (
            <Link href={hero.ctaSecondary.href} className="site-btn-outline site-btn-outline-light">
              {hero.ctaSecondary.label}
            </Link>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">아래로</span>
        <div className="mx-auto mt-2 h-8 w-[1px] animate-pulse bg-white/30" />
      </div>
    </section>
  );
}

export function StatsSection({ stats }: { stats: SiteConfig["stats"] }) {
  const subtitleLines = stats.subtitle.split("\n");

  return (
    <section className="site-section" style={{ background: "var(--site-bg)" }}>
      <div className="site-container">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-widest" style={{ color: "var(--site-brand)" }}>
              {stats.title}
            </p>
            <h2 className="site-section-title mt-3 whitespace-pre-line">{subtitleLines.join("\n")}</h2>
          </div>
          {stats.link && (
            <Link href={stats.link.href} className="site-link-arrow shrink-0">
              {stats.link.label}
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.items.map((item) => (
            <div
              key={item.label}
              className="group rounded-2xl border p-8 transition hover:border-[var(--site-brand)] hover:shadow-lg"
              style={{ borderColor: "var(--site-border)", background: "var(--site-bg-muted)" }}
            >
              <div className="flex items-baseline gap-0.5">
                <span
                  className="text-[clamp(2.5rem,5vw,3.25rem)] font-extrabold tabular-nums leading-none tracking-tight"
                  style={{ color: "var(--site-brand)" }}
                >
                  {item.value}
                </span>
                {item.unit && (
                  <span className="text-[1.25rem] font-bold" style={{ color: "var(--site-brand)" }}>
                    {item.unit}
                  </span>
                )}
              </div>
              <p className="mt-4 text-[15px] font-bold" style={{ color: "var(--site-text)" }}>{item.label}</p>
              {item.note && (
                <p className="mt-1 text-[12px]" style={{ color: "var(--site-text-muted)" }}>*{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EsgSection({ esg }: { esg: SiteConfig["esg"] }) {
  return (
    <section className="site-section" style={{ background: "var(--site-bg-dark-soft)" }}>
      <div className="site-container">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-white/50">{esg.title}</p>
            <h2 className="mt-3 whitespace-pre-line text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold leading-tight tracking-tight text-white">
              {esg.subtitle}
            </h2>
          </div>
          {esg.link && (
            <Link href={esg.link.href} className="site-link-arrow shrink-0 !text-white">
              {esg.link.label} <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {esg.cards.map((card) => (
            <div
              key={card.category}
              className="rounded-2xl border p-7"
              style={{ borderColor: "var(--site-border-dark)", background: "rgba(255,255,255,0.04)" }}
            >
              <p className="text-[11px] font-bold tracking-widest text-white/40">{card.category}</p>
              <p className="mt-4 text-[14px] font-semibold text-white/80">{card.title}</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-[2.5rem] font-extrabold tabular-nums text-white">{card.value}</span>
                {card.unit && <span className="text-lg font-bold text-[var(--site-accent)]">{card.unit}</span>}
              </div>
              {card.description && (
                <p className="mt-2 text-[13px] text-white/45">{card.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsSection({ news }: { news: SiteConfig["news"] }) {
  const [featured, ...rest] = news.items;

  return (
    <section className="site-section" style={{ background: "var(--site-bg-muted)" }}>
      <div className="site-container">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="site-section-title">{news.title}</h2>
          {news.link && (
            <Link href={news.link.href} className="site-link-arrow hidden sm:inline-flex">
              {news.link.label} <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {featured && (
            <Link
              href={featured.href}
              className="group flex flex-col justify-end overflow-hidden rounded-2xl p-8 min-h-[280px] transition hover:scale-[1.01]"
              style={{ background: "linear-gradient(160deg, var(--site-brand) 0%, var(--site-brand-dark) 100%)" }}
            >
              {featured.category && (
                <span className="mb-3 inline-block w-fit rounded-full bg-white/20 px-3 py-1 text-[12px] font-bold text-white">
                  {featured.category}
                </span>
              )}
              <h3 className="text-[1.35rem] font-bold leading-snug text-white group-hover:underline">
                {featured.title}
              </h3>
              <p className="mt-3 text-[13px] text-white/60">{featured.date}</p>
            </Link>
          )}

          <div className="flex flex-col gap-3">
            {rest.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col rounded-xl border px-6 py-5 transition hover:border-[var(--site-brand)]"
                style={{ background: "var(--site-bg)", borderColor: "var(--site-border)" }}
              >
                <h3
                  className="text-[15px] font-bold leading-snug group-hover:text-[var(--site-brand)]"
                  style={{ color: "var(--site-text)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px]" style={{ color: "var(--site-text-muted)" }}>{item.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HighlightsSection({ highlights }: { highlights: SiteConfig["highlights"] }) {
  const blocks = [highlights.business, highlights.career];

  return (
    <section className="site-section !py-0">
      <div className="grid lg:grid-cols-2">
        {blocks.map((block, i) => (
          <div
            key={block.title}
            className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden p-10 lg:p-14"
            style={{
              background: i === 0 ? "var(--site-gradient-highlight-a)" : "var(--site-gradient-highlight-b)",
            }}
          >
            <p className="text-[13px] font-bold uppercase tracking-widest text-white/50">{block.title}</p>
            <h3 className="mt-3 text-[1.75rem] font-extrabold text-white">{block.title}</h3>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/65">{block.description}</p>
            <Link
              href={block.link.href}
              className="site-link-arrow mt-6 !text-white group-hover:gap-3"
            >
              {block.link.label} <span aria-hidden>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ config }: { config: SiteConfig }) {
  return (
    <section className="site-section" style={{ background: "var(--site-brand-light)" }}>
      <div className="site-container text-center">
        <h2 className="site-section-title">고객 문의</h2>
        <p className="site-section-sub mx-auto max-w-lg">
          견적·영수증 자동화에 대해 궁금한 점이 있으시면 언제든 연락 주세요.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={`tel:${config.contact.phone.replace(/-/g, "")}`} className="site-btn-primary">
            {config.contact.phone}
          </a>
          <Link href="/contact" className="site-btn-outline">
            온라인 문의
          </Link>
        </div>
      </div>
    </section>
  );
}
