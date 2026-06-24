import { MYZ_CEO } from "@/lib/site/content/myz-studio";
import { SITE_IMAGES } from "@/lib/site/images";

export function CeoSection() {
  return (
    <article className="ch-ceo">
      <div className="ch-ceo__visual">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SITE_IMAGES.subpage.ceo} alt="" />
      </div>
      <div className="ch-ceo__content">
        <p className="subpage-lead__eyebrow">CEO Message</p>
        <h2 className="ch-ceo__headline">{MYZ_CEO.title}</h2>
        <div className="ch-ceo__text">
          {MYZ_CEO.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="ch-ceo__sign">{MYZ_CEO.signature}</p>
      </div>
    </article>
  );
}
