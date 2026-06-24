import type { ReactNode } from "react";

export function SubPageLead({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="subpage-lead">
      <p className="home-en-title">{eyebrow}</p>
      <h2 className="home-en-display mt-3 max-w-2xl">{title}</h2>
      <p className="mt-6 max-w-3xl text-[15px] leading-[1.9] md:text-[16px]" style={{ color: "var(--site-text-secondary)" }}>
        {body}
      </p>
    </div>
  );
}

export function SubPageStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="subpage-stats">
      {items.map((item) => (
        <div key={item.label} className="subpage-stats__item">
          <span className="subpage-stats__value">{item.value}</span>
          <span className="subpage-stats__label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function SubPageFeatureGrid({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="subpage-feature-grid">
      {items.map((item) => (
        <article key={item.title} className="subpage-feature-grid__item">
          <h3 className="text-[16px] font-bold md:text-[17px]" style={{ color: "var(--site-text)" }}>
            {item.title}
          </h3>
          <p className="mt-3 text-[14px] leading-[1.8]" style={{ color: "var(--site-text-secondary)" }}>
            {item.desc}
          </p>
        </article>
      ))}
    </div>
  );
}

export function SubPageContentBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="subpage-content-block">
      <h2 className="subpage-content-block__title">{title}</h2>
      <div className="subpage-content-block__body">{children}</div>
    </section>
  );
}

export function SubPageProcessSteps({ items }: { items: { step: string; title: string; desc: string }[] }) {
  return (
    <ol className="subpage-process">
      {items.map((item) => (
        <li key={item.step} className="subpage-process__item">
          <span className="subpage-process__step">{item.step}</span>
          <div>
            <h3 className="subpage-process__title">{item.title}</h3>
            <p className="subpage-process__desc">{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SubPageDownloadList({ items }: { items: { title: string; format: string; updated: string }[] }) {
  return (
    <ul className="subpage-downloads">
      {items.map((item) => (
        <li key={item.title} className="subpage-downloads__item">
          <div>
            <p className="subpage-downloads__title">{item.title}</p>
            <p className="subpage-downloads__meta">
              {item.format} · 업데이트 {item.updated}
            </p>
          </div>
          <button type="button" className="site-btn-outline !py-2 !px-4 text-[13px]">
            다운로드
          </button>
        </li>
      ))}
    </ul>
  );
}

export function SubPageSocialGrid({ items }: { items: { name: string; handle: string; desc: string }[] }) {
  return (
    <div className="subpage-social-grid">
      {items.map((item) => (
        <article key={item.name} className="subpage-social-grid__item">
          <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>
            {item.name}
          </p>
          <h3 className="mt-3 text-[17px] font-bold" style={{ color: "var(--site-text)" }}>
            {item.handle}
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
            {item.desc}
          </p>
        </article>
      ))}
    </div>
  );
}
