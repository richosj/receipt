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
      <p className="subpage-lead__eyebrow">{eyebrow}</p>
      <h2 className="subpage-lead__title">{title}</h2>
      <p className="subpage-lead__body">{body}</p>
    </div>
  );
}

export function SubPageStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="ch-stats-row">
      {items.map((item) => (
        <div key={item.label} className="ch-stats-row__item">
          <span className="ch-stats-row__value">{item.value}</span>
          <span className="ch-stats-row__label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function SubPageFeatureGrid({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="ch-info-grid">
      {items.map((item, i) => (
        <article key={item.title} className="ch-info-grid__item">
          <span className="ch-info-grid__num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="ch-info-grid__title">{item.title}</h3>
          <p className="ch-info-grid__desc">{item.desc}</p>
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
    <section className="ch-section">
      <h2 className="ch-section__title">{title}</h2>
      <div className="ch-section__body">{children}</div>
    </section>
  );
}

export function SubPageProcessSteps({ items }: { items: { step: string; title: string; desc: string }[] }) {
  return (
    <ol className="ch-process">
      {items.map((item) => (
        <li key={item.step} className="ch-process__item">
          <span className="ch-process__step">{item.step}</span>
          <div>
            <h3 className="ch-process__title">{item.title}</h3>
            <p className="ch-process__desc">{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SubPageDownloadList({ items }: { items: { title: string; format: string; updated: string }[] }) {
  return (
    <ul className="ch-downloads">
      {items.map((item) => (
        <li key={item.title} className="ch-downloads__item">
          <div>
            <p className="ch-downloads__title">{item.title}</p>
            <p className="ch-downloads__meta">
              {item.format} · 업데이트 {item.updated}
            </p>
          </div>
          <button type="button" className="site-btn-outline ch-downloads__btn">
            Download
          </button>
        </li>
      ))}
    </ul>
  );
}

export function SubPageSocialGrid({ items }: { items: { name: string; handle: string; desc: string }[] }) {
  return (
    <div className="ch-info-grid ch-info-grid--2">
      {items.map((item) => (
        <article key={item.name} className="ch-info-grid__item">
          <p className="subpage-lead__eyebrow">{item.name}</p>
          <h3 className="ch-info-grid__title">{item.handle}</h3>
          <p className="ch-info-grid__desc">{item.desc}</p>
        </article>
      ))}
    </div>
  );
}
