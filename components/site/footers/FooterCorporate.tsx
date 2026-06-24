import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";

export function FooterCorporate({ config }: { config: SiteConfig }) {
  return (
    <footer style={{ background: "var(--site-footer-bg)", color: "var(--site-footer-text)" }}>
      <div className="site-container border-b py-12 md:py-16" style={{ borderColor: "var(--site-border-dark)" }}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-white/45">서울 본사</p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/70">{config.contact.address}</p>
            <p className="mt-2 text-[14px] text-white/55">
              Tel. {config.contact.phone} · {config.contact.email}
            </p>
          </div>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-white/45">Business Hours</p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/70">평일 09:00 – 18:00 (주말·공휴일 휴무)</p>
            <p className="mt-2 text-[14px] text-white/55">프로젝트 문의 24시간 이내 회신</p>
          </div>
        </div>
      </div>

      <div className="site-container py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {config.footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 text-[13px] font-bold uppercase tracking-widest text-white/45">{col.title}</h4>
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

        <div
          className="mt-14 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--site-border-dark)" }}
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {config.footer.legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-[13px] font-medium text-white/70 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          {config.footer.familySites && config.footer.familySites.length > 0 && (
            <select
              className="border bg-transparent px-4 py-2.5 text-[13px] text-white/70"
              style={{ borderColor: "var(--site-border-dark)" }}
              defaultValue=""
              aria-label="Family Site"
            >
              <option value="" disabled>
                Family Site
              </option>
              {config.footer.familySites.map((site) => (
                <option key={site.label} value={site.href}>
                  {site.label}
                </option>
              ))}
            </select>
          )}
        </div>

        <p className="mt-10 text-[12px] text-white/35">{config.footer.copyright}</p>
      </div>
    </footer>
  );
}
