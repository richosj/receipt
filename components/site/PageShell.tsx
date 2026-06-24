import { SubPageLayout } from "@/components/site/subpage/SubPageLayout";
import type { ReactNode } from "react";
import type { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

export function PageShell({
  title,
  breadcrumb,
  imageKey,
  lead,
  children,
  sectionLabel,
}: {
  title: string;
  breadcrumb?: { label: string; href?: string }[];
  imageKey?: BannerKey;
  lead?: ReactNode;
  children: ReactNode;
  sectionLabel?: string;
}) {
  return (
    <SubPageLayout
      pageTitle={title}
      sectionLabel={sectionLabel ?? breadcrumb?.[0]?.label}
      breadcrumb={breadcrumb ?? [{ label: title }]}
      imageKey={imageKey}
      lead={lead}
      wide
    >
      {children}
    </SubPageLayout>
  );
}
