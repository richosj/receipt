import { MYZ_BUSINESS } from "@/lib/site/content/myz-studio";
import { SITE_IMAGES } from "@/lib/site/images";

/** 진흥기업 사업소개형 — 풀폭 이미지 + 텍스트 스택 */
export function BusinessCards() {
  return (
    <div className="ch-business-stack">
      {MYZ_BUSINESS.map((item, i) => {
        const shortTitle = item.title.split("(")[0].trim();
        const en = item.title.match(/\(([^)]+)\)/)?.[1] ?? "";
        return (
          <article key={item.title} className="ch-business-stack__item">
            <div className="ch-business-stack__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SITE_IMAGES.business[i] ?? SITE_IMAGES.business[0]} alt="" />
              <div className="ch-business-stack__media-overlay" />
              <span className="ch-business-stack__num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="ch-business-stack__body">
              {en && <p className="ch-business-stack__en">{en}</p>}
              <h3 className="ch-business-stack__title">{shortTitle}</h3>
              <p className="ch-business-stack__desc">{item.description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
