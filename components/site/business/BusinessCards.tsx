import { MYZ_BUSINESS } from "@/lib/site/content/myz-studio";
import { SITE_IMAGES } from "@/lib/site/images";

export function BusinessCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {MYZ_BUSINESS.map((item, i) => (
        <article key={item.title} className="group overflow-hidden border" style={{ borderColor: "var(--site-border)" }}>
          <div className="relative aspect-[16/10] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_IMAGES.business[i] ?? SITE_IMAGES.business[0]}
              alt=""
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-8 md:p-10">
            <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--site-accent)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-title text-[18px] font-bold leading-snug md:text-[20px]" style={{ color: "var(--site-text)" }}>
              {item.title}
            </h3>
            <p className="mt-5 text-[15px] leading-[1.85]" style={{ color: "var(--site-text-secondary)" }}>
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
