"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GsapHeroFade, GsapReveal } from "@/components/site/GsapReveal";
import { SITE_IMAGES } from "@/lib/site/images";
import { MYZ_BUSINESS } from "@/lib/site/content/myz-studio";
import { useCmsGallery, useCmsNotices, useCmsHeroSlides } from "@/lib/site/use-cms";

function SectionHead({
  eyebrow,
  title,
  linkHref,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div className="home-section-head">
      <div>
        <p className="home-en-title">{eyebrow}</p>
        <h2 className="home-en-display mt-2">{title}</h2>
      </div>
      {linkHref && linkLabel && (
        <Link href={linkHref} className="site-link-arrow shrink-0">
          {linkLabel} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}

/* ── Hero ── */
export function HomeHero() {
  const cmsSlides = useCmsHeroSlides();
  const slides = cmsSlides.map((s, i) => ({
    ...s,
    imageUrl: s.imageUrl ?? SITE_IMAGES.hero[i % SITE_IMAGES.hero.length],
  }));
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 8000);
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[index] ?? slides[0];
  if (!slide) return null;

  const titleLines = slide.title.split("\n");

  return (
    <section className="home-hero">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.imageUrl} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
        </div>
      ))}

      <div className="site-container home-hero__content">
        <GsapHeroFade>
          {slide.eyebrow && (
            <p data-hero-fade className="home-hero-eyebrow mb-5 text-white/55">{slide.eyebrow}</p>
          )}
          <h1 data-hero-fade className="home-hero-title max-w-[16ch] text-white">
            {titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/75 md:mt-8 md:text-[16px] md:leading-[1.85]">
            {slide.subtitle}
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
            {slide.ctaPrimaryHref && slide.ctaPrimaryLabel && (
              <Link href={slide.ctaPrimaryHref} className="site-btn-primary site-btn-lg">
                {slide.ctaPrimaryLabel}
              </Link>
            )}
            {slide.ctaSecondaryHref && slide.ctaSecondaryLabel && (
              <Link href={slide.ctaSecondaryHref} className="site-btn-ghost-light site-btn-lg">
                {slide.ctaSecondaryLabel}
              </Link>
            )}
          </div>
        </GsapHeroFade>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 right-0 z-10 site-container flex items-center justify-end gap-4 md:bottom-10">
          <span className="text-[13px] tabular-nums text-white/45">
            {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`슬라이드 ${i + 1}`}
                className={`h-[2px] transition-all ${i === index ? "w-8 bg-white" : "w-4 bg-white/30"}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ── 회사 소개 ── */
export function HomeIntro() {
  const links = [
    { label: "CEO 인사말", href: "/about/ceo" },
    { label: "회사개요", href: "/about" },
    { label: "기업연혁", href: "/about/history" },
    { label: "오시는 길", href: "/about/directions" },
  ];

  return (
    <section className="home-section" style={{ background: "var(--site-bg)" }}>
      <GsapReveal>
        <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-[var(--site-bg-muted)] lg:max-w-[560px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE_IMAGES.intro} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="home-en-title">Always by your side</p>
            <h2 className="home-en-display mt-3">
              Enable Today,
              <br />
              Empower Tomorrow
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] md:mt-8 md:text-[16px] md:leading-[1.9]" style={{ color: "var(--site-text-secondary)" }}>
              MYZ Studio는 2016년 창립 이래 디지털·브랜드·AI 크리에이티브 산업과 함께해 왔습니다. 10년 이상 축적된 기술력으로 더 나은 비즈니스 경험을
              만듭니다.
            </p>
            <ul className="mt-8 divide-y border-t md:mt-10" style={{ borderColor: "var(--site-border)" }}>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="home-quick-link group">
                    <span>{l.label}</span>
                    <span className="transition group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ── 사업영역 ── */
export function HomeBusiness() {
  return (
    <section className="home-section" style={{ background: "var(--site-bg-muted)" }}>
      <GsapReveal>
        <div className="site-container">
        <SectionHead eyebrow="Our Business" title="Shaping the Future" linkHref="/business" linkLabel="전체 사업영역" />
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {MYZ_BUSINESS.map((item, i) => (
            <Link key={item.title} href="/business" className="home-business-card group">
              <div className="home-business-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_IMAGES.business[i] ?? SITE_IMAGES.business[0]}
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              </div>
              <div className="home-business-card__body">
                <h3 className="text-[17px] font-bold leading-snug text-white md:text-[18px]">
                  {item.title.split("(")[0].trim()}
                </h3>
                <p className="mt-2 line-clamp-3 text-[14px] leading-[1.7] text-white/75">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ── 프로젝트 ── */
export function HomeProjectCarousel() {
  const gallery = useCmsGallery();
  const projects =
    gallery.length > 0
      ? gallery.slice(0, 5).map((g, i) => ({
          title: g.title,
          category: g.category,
          image: SITE_IMAGES.projects[i % SITE_IMAGES.projects.length],
        }))
      : [
          { title: "글로벌 테크 기업 공식 웹사이트 구축", category: "웹/앱", image: SITE_IMAGES.projects[0] },
          { title: "패션 그룹 CI 리브랜딩", category: "브랜딩", image: SITE_IMAGES.projects[1] },
          { title: "성수동 팝업스토어 VMD", category: "공간/VMD", image: SITE_IMAGES.projects[2] },
        ];

  return (
    <section className="home-section !pb-[calc(var(--site-section-py)*0.65)]" style={{ background: "var(--site-bg)" }}>
      <GsapReveal>
        <div className="site-container">
          <SectionHead eyebrow="Featured Works" title="진행 중인 프로젝트" linkHref="/portfolio" linkLabel="포트폴리오 보기" />
        </div>
      </GsapReveal>
      <div className="home-scroll">
        <div className="home-scroll__track">
          {projects.map((p) => (
            <Link key={p.title} href="/portfolio" className="home-carousel__slide group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/50">{p.category}</span>
                <h3 className="mt-2 max-w-[28ch] text-[17px] font-bold leading-snug text-white md:text-[18px]">{p.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-white/75 transition group-hover:gap-3">
                  페이지 보기 <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 가치 ── */
export function HomeValueSection() {
  return (
    <section className="home-value-section">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SITE_IMAGES.sustainability} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />
      <GsapReveal className="site-container relative z-10 w-full">
        <div className="max-w-xl">
          <p className="home-en-title !text-white/50">Creative Foundations</p>
          <h2 className="home-en-display mt-3 text-white">
            Sustainable
            <br />
            Excellence.
          </h2>
          <p className="mt-6 text-[15px] leading-[1.85] text-white/80 md:mt-8 md:text-[16px]">
            우리는 디자인과 기술, 그리고 AI를 균형 있게 결합한 책임 있는 크리에이티브를 실천합니다. MYZ Studio는 장기적 관점의 디지털 자산과 효율적
            워크플로우로 미래 세대가 누릴 브랜드 기반을 만듭니다.
          </p>
          <Link href="/about" className="site-btn-ghost-light site-btn-lg mt-8 md:mt-10">
            회사소개 보기
          </Link>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ── 뉴스 ── */
export function HomeNewsMarquee() {
  const notices = useCmsNotices();
  const items = notices.length
    ? notices
    : [{ id: "1", title: "2026 상반기 프로젝트 접수 안내", date: "2026. 06. 01", category: "안내", published: true }];

  return (
    <section className="home-section !pb-[calc(var(--site-section-py)*0.65)]" style={{ background: "var(--site-bg-muted)" }}>
      <GsapReveal>
        <div className="site-container">
          <SectionHead eyebrow="More to Discover" title="알림마당" linkHref="/media" linkLabel="전체보기" />
        </div>
      </GsapReveal>
      <div className="home-scroll">
        <div className="home-scroll__track">
          {items.map((n) => (
            <Link key={n.id} href="/media" className="home-news-card group flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--site-accent)" }}>
                {n.category}
              </span>
              <h3
                className="mt-3 flex-1 text-[16px] font-bold leading-snug transition group-hover:text-[var(--site-accent)] md:text-[17px]"
                style={{ color: "var(--site-text)" }}
              >
                {n.title}
              </h3>
              <time className="mt-6 block text-[13px] tabular-nums" style={{ color: "var(--site-text-muted)" }}>
                {n.date}
              </time>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 브랜드 마무리 ── */
export function HomeBrandClose() {
  return (
    <section className="home-brand-close">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SITE_IMAGES.brand} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      <GsapReveal className="site-container relative z-10 w-full max-w-2xl">
        <p className="text-[22px] font-bold tracking-tight text-white md:text-[26px]">MYZ Studio</p>
        <p className="mt-6 text-[15px] leading-[1.9] text-white/80 md:mt-8 md:text-[16px]">
          MYZ Studio는 단순한 제작을 넘어 사람이 머무는 디지털 공간과 그 공간을 둘러싼 브랜드 경험까지 함께 설계합니다. 기술과 감각, 그리고 배려를
          더해 조화로운 미래를 완성합니다.
        </p>
        <Link href="/contact" className="site-btn-primary site-btn-lg mt-8 md:mt-10">
          프로젝트 문의
        </Link>
      </GsapReveal>
    </section>
  );
}
