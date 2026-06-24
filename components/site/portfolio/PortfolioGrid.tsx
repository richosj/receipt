"use client";

import { useCmsGallery } from "@/lib/site/use-cms";
import { SITE_IMAGES } from "@/lib/site/images";

export function PortfolioGrid() {
  const items = useCmsGallery();

  if (!items.length) {
    return (
      <p className="border px-6 py-16 text-center text-[15px]" style={{ borderColor: "var(--site-border)", color: "var(--site-text-muted)" }}>
        등록된 포트폴리오가 없습니다.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <article
          key={item.id}
          className="group overflow-hidden border transition hover:border-[var(--site-text)]"
          style={{ borderColor: "var(--site-border)", background: "var(--site-bg)" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_IMAGES.projects[i % SITE_IMAGES.projects.length]}
              alt=""
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 bg-black/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {item.category}
            </span>
          </div>
          <div className="p-6 md:p-8">
            <h3 className="font-title text-[16px] font-bold leading-snug md:text-[17px]" style={{ color: "var(--site-text)" }}>
              {item.title}
            </h3>
            <time className="mt-4 block text-[13px] tabular-nums" style={{ color: "var(--site-text-muted)" }}>
              {item.date}
            </time>
          </div>
        </article>
      ))}
    </div>
  );
}
