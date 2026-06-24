import { GsapReveal } from "@/components/site/GsapReveal";
import { SubPageContent, SubPageHero } from "@/components/site/SubPageHero";
import type { ReactNode } from "react";
import type { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

export function PageShell({
  title,
  breadcrumb,
  imageKey,
  lead,
  children,
}: {
  title: string;
  breadcrumb?: { label: string; href?: string }[];
  imageKey?: BannerKey;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <SubPageHero title={title} breadcrumb={breadcrumb} imageKey={imageKey} />
      <SubPageContent>
        {lead && (
          <GsapReveal className="mb-14 md:mb-20">
            {lead}
          </GsapReveal>
        )}
        <GsapReveal delay={lead ? 0.08 : 0}>{children}</GsapReveal>
      </SubPageContent>
    </>
  );
}
