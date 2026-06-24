import type { HistoryEntry } from "@/lib/site/builder";

/** 연혁 v1 — Vertical Timeline */
export function HistoryTimeline({ items }: { items: HistoryEntry[] }) {
  return (
    <section className="site-section" style={{ background: "var(--site-bg-muted)" }}>
      <div className="site-container max-w-4xl">
        <p className="site-eyebrow">History</p>
        <h2 className="site-section-title mt-3">회사 연혁</h2>

        <div className="relative mt-16">
          <div
            className="absolute left-4 top-0 bottom-0 w-px lg:left-1/2 lg:-translate-x-px"
            style={{ background: "var(--site-border)" }}
          />
          {items.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={item.year}
                className={`relative mb-12 flex lg:mb-16 ${isLeft ? "lg:justify-start" : "lg:justify-end"}`}
              >
                <div
                  className={`ml-10 w-full max-w-md lg:ml-0 lg:w-[calc(50%-2rem)] ${isLeft ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}
                >
                  <div className="site-card p-6 lg:p-8">
                    <span className="text-[13px] font-bold tabular-nums" style={{ color: "var(--site-brand)" }}>
                      {item.year}
                    </span>
                    <h3 className="mt-2 text-[18px] font-bold" style={{ color: "var(--site-text)" }}>{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full lg:left-1/2"
                  style={{
                    background: "var(--site-brand)",
                    boxShadow: "0 0 0 4px var(--site-bg-muted)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** 연혁 v2 — Horizontal Cards Rail */
export function HistoryRail({ items }: { items: HistoryEntry[] }) {
  return (
    <section className="site-section overflow-hidden" style={{ background: "var(--site-bg)" }}>
      <div className="site-container mb-10">
        <p className="site-eyebrow">History</p>
        <h2 className="site-section-title mt-3">회사 연혁</h2>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4 pl-[max(1.25rem,calc((100vw-var(--site-max-w))/2+1.25rem))] pr-6 snap-x snap-mandatory scrollbar-hide">
        {items.map((item) => (
          <article
            key={item.year}
            className="site-card w-[min(85vw,320px)] shrink-0 snap-start p-8 transition hover:border-[var(--site-brand)]"
          >
            <span
              className="inline-block rounded-full px-3 py-1 text-[12px] font-bold tabular-nums"
              style={{ background: "var(--site-brand-light)", color: "var(--site-brand)" }}
            >
              {item.year}
            </span>
            <h3 className="mt-5 text-[20px] font-extrabold tracking-tight" style={{ color: "var(--site-text)" }}>
              {item.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
