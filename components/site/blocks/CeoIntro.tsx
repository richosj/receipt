import type { CeoContent } from "@/lib/site/builder";

/** CEO 인사말 v1 — 좌 프로필 / 우 타이포 */
export function CeoIntroSplit({ content }: { content: CeoContent }) {
  return (
    <section className="site-section" style={{ background: "var(--site-bg)" }}>
      <div className="site-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-[var(--site-radius-lg)] lg:mx-0 mx-auto w-full">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(160deg, var(--site-brand-light) 0%, color-mix(in srgb, var(--site-brand) 25%, white) 100%)`,
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
              <p className="site-eyebrow !text-white/70">CEO Message</p>
              <p className="mt-2 text-[28px] font-extrabold text-white">{content.name}</p>
              <p className="mt-1 text-[15px] font-medium text-white/80">{content.role}</p>
            </div>
          </div>

          <div className="lg:py-8">
            <p className="site-eyebrow">CEO 인사말</p>
            <h2 className="site-display mt-4">{content.headline}</h2>
            <div className="mt-8 space-y-5">
              {content.message.map((para, i) => (
                <p key={i} className="site-body-lg">{para}</p>
              ))}
            </div>
            <p className="mt-10 text-[15px] font-bold" style={{ color: "var(--site-text)" }}>
              {content.name} · {content.role}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** CEO 인사말 v2 — 풀 브랜드 그라데이션 · 중앙 정렬 */
export function CeoIntroCenter({ content }: { content: CeoContent }) {
  return (
    <section
      className="site-section relative overflow-hidden"
      style={{
        background: `linear-gradient(165deg, var(--site-brand-dark) 0%, var(--site-brand) 45%, color-mix(in srgb, var(--site-brand) 70%, black) 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="site-container relative max-w-3xl py-8 text-center lg:py-16">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/50">CEO Message</p>
        <h2 className="mt-6 text-[clamp(1.75rem,5vw,3rem)] font-extrabold leading-[1.2] tracking-tight text-white">
          {content.headline}
        </h2>
        <div className="mx-auto mt-10 max-w-2xl space-y-6 text-left lg:text-center">
          {content.message.map((para, i) => (
            <p key={i} className="text-[17px] leading-[1.85] text-white/75">{para}</p>
          ))}
        </div>
        <div className="mt-14 inline-flex flex-col items-center gap-1 border-t border-white/20 pt-8">
          <span className="text-[20px] font-bold text-white">{content.name}</span>
          <span className="text-[14px] text-white/60">{content.role}</span>
        </div>
      </div>
    </section>
  );
}
