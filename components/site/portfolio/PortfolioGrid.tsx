"use client";

import { useCmsGallery } from "@/lib/site/use-cms";
import { SITE_IMAGES } from "@/lib/site/images";

/** 진흥기업 시공사업형 — 리스트 + 썸네일 */
export function PortfolioGrid() {
  const items = useCmsGallery();

  if (!items.length) {
    return (
      <div className="ch-empty">
        <p>등록된 포트폴리오가 없습니다.</p>
      </div>
    );
  }

  return (
    <ul className="ch-portfolio-list">
      {items.map((item, i) => (
        <li key={item.id} className="ch-portfolio-list__item">
          <div className="ch-portfolio-list__thumb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE_IMAGES.projects[i % SITE_IMAGES.projects.length]} alt="" />
          </div>
          <div className="ch-portfolio-list__body">
            <span className="ch-portfolio-list__cat">{item.category}</span>
            <h3 className="ch-portfolio-list__title">{item.title}</h3>
            <time className="ch-portfolio-list__date">{item.date}</time>
          </div>
          <span className="ch-portfolio-list__arrow" aria-hidden>
            →
          </span>
        </li>
      ))}
    </ul>
  );
}
