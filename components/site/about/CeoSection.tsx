import { MYZ_CEO } from "@/lib/site/content/myz-studio";
import { SITE_IMAGES } from "@/lib/site/images";

export function CeoSection() {
  return (
    <article className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
      <div className="relative aspect-[3/4] max-w-[240px] overflow-hidden bg-[var(--site-bg-muted)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SITE_IMAGES.subpage.ceo} alt="" className="h-full w-full object-cover" />
      </div>
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: "var(--site-text-muted)" }}>
          CEO Message
        </p>
        <h2 className="mt-4 text-[clamp(1.375rem,2.5vw,1.75rem)] font-bold leading-snug tracking-tight" style={{ color: "var(--site-text)" }}>
          {MYZ_CEO.title}
        </h2>
        <div className="mt-10 space-y-5">
          {MYZ_CEO.paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-[1.9]" style={{ color: "var(--site-text-secondary)" }}>
              {p}
            </p>
          ))}
        </div>
        <p className="mt-12 border-t pt-8 text-[14px] font-semibold" style={{ borderColor: "var(--site-border)", color: "var(--site-text)" }}>
          {MYZ_CEO.signature}
        </p>
      </div>
    </article>
  );
}
