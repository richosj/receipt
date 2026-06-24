import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";

/** Footer Type A — Corporate Standard: 다크 배경, 사업자 정보 + 사이트맵 */
export function FooterStandard({ config }: { config: SiteConfig }) {
  return (
    <footer style={{ background: "var(--site-footer-bg)", color: "var(--site-footer-text)" }}>
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="text-[18px] font-extrabold text-white">{config.brand.name}</p>
            <p className="mt-4 text-[13px] leading-relaxed">{config.contact.address}</p>
            <p className="mt-2 text-[13px]">{config.contact.email}</p>
            <p className="mt-2 text-[13px]">{config.contact.phone}</p>
            <p className="mt-8 text-[12px] text-white/40">{config.footer.copyright}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {config.footer.columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-[12px] font-bold uppercase tracking-widest text-white/50">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-[14px] transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--site-border-dark)" }}
        >
          <div className="flex flex-wrap gap-6">
            {config.footer.legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-[12px] font-semibold text-white/70 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          {config.footer.familySites && (
            <select
              className="rounded-lg border bg-transparent px-4 py-2.5 text-[13px] text-white/70"
              style={{ borderColor: "var(--site-border-dark)" }}
              defaultValue=""
              aria-label="Family Site"
            >
              <option value="" disabled>Family Site</option>
              {config.footer.familySites.map((s) => (
                <option key={s.label} value={s.href}>{s.label}</option>
              ))}
            </select>
          )}
        </div>
      </div>
    </footer>
  );
}
