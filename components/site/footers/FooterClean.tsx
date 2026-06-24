import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";

/** Footer Type B — Clean & Information Rich: 라이트 배경 + CTA + 3단 정보 */
export function FooterClean({ config }: { config: SiteConfig }) {
  return (
    <footer style={{ background: "var(--site-bg-muted)", color: "var(--site-text-secondary)" }}>
      <div className="site-container border-b py-16 text-center lg:py-20" style={{ borderColor: "var(--site-border)" }}>
        <h2 className="site-display mx-auto max-w-2xl !text-[clamp(1.75rem,4vw,2.5rem)]">
          함께 비즈니스를 시작하세요
        </h2>
        <p className="site-body-lg mx-auto mt-4 max-w-lg">
          견적·영수증 자동화부터 기업 홈페이지까지, 지금 바로 문의해 주세요.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="site-btn-primary">문의하기</Link>
          <Link href="/admin" className="site-btn-outline">온라인 견적</Link>
        </div>
      </div>

      <div className="site-container grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>Contact</p>
          <p className="mt-3 text-[15px] font-bold" style={{ color: "var(--site-text)" }}>{config.contact.phone}</p>
          <p className="mt-1 text-[14px]">{config.contact.email}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>Address</p>
          <p className="mt-3 text-[14px] leading-relaxed">{config.contact.address}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>Links</p>
          <ul className="mt-3 space-y-2">
            {config.header.nav.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="text-[14px] font-medium transition hover:text-[var(--site-brand)]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-container border-t py-6 text-center text-[12px]" style={{ borderColor: "var(--site-border)" }}>
        {config.footer.copyright}
      </div>
    </footer>
  );
}
