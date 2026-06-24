import Link from "next/link";
import { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

/** 진흥기업형 — 비주얼 배너 + breadcrumb (타이틀은 SubPageLayout head) */
export function SubPageHero({
  breadcrumb,
  imageKey,
  image,
}: {
  breadcrumb?: { label: string; href?: string }[];
  imageKey?: BannerKey;
  image?: string;
}) {
  const bg = image ?? (imageKey ? SITE_IMAGES.subpage[imageKey] : undefined);

  if (bg) {
    return (
      <section className="subpage-visual -mt-[var(--site-header-total)]" aria-hidden={false}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" className="subpage-visual__img" />
        <div className="subpage-visual__overlay" />
        <div className="subpage-visual__bar site-container">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="subpage-crumb" aria-label="breadcrumb">
              <Link href="/" className="subpage-crumb__link">
                HOME
              </Link>
              {breadcrumb.map((item, i) => (
                <span key={i} className="subpage-crumb__item">
                  <span className="subpage-crumb__sep" aria-hidden>
                    /
                  </span>
                  {item.href ? (
                    <Link href={item.href} className="subpage-crumb__link">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="subpage-crumb__current">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="subpage-visual subpage-visual--plain -mt-[var(--site-header-total)]">
      <div className="subpage-visual__bar site-container">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="subpage-crumb subpage-crumb--dark" aria-label="breadcrumb">
            <Link href="/" className="subpage-crumb__link">
              HOME
            </Link>
            {breadcrumb.map((item, i) => (
              <span key={i} className="subpage-crumb__item">
                <span className="subpage-crumb__sep" aria-hidden>
                  /
                </span>
                {item.href ? (
                  <Link href={item.href} className="subpage-crumb__link">
                    {item.label}
                  </Link>
                ) : (
                  <span className="subpage-crumb__current">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

export function SubPageContent({ children }: { children: React.ReactNode }) {
  return (
    <section className="subpage-body">
      <div className="site-container subpage-content subpage-content--full">{children}</div>
    </section>
  );
}
