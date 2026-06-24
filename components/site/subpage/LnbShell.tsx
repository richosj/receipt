import { SubPageLayout } from "@/components/site/subpage/SubPageLayout";
import type { SubNavItem } from "@/components/site/subpage/SubPageLayout";
import type { SITE_IMAGES } from "@/lib/site/images";
import type { ReactNode } from "react";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

export function LnbShell({
  sectionLabel,
  nav,
  pageTitle,
  imageKey = "about",
  breadcrumbRoot,
  lead,
  children,
}: {
  sectionLabel: string;
  nav: SubNavItem[];
  pageTitle: string;
  imageKey?: BannerKey;
  breadcrumbRoot: { label: string; href: string };
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <SubPageLayout
      sectionLabel={sectionLabel}
      nav={nav}
      navRootHref={breadcrumbRoot.href}
      pageTitle={pageTitle}
      imageKey={imageKey}
      breadcrumb={[breadcrumbRoot, { label: pageTitle }]}
      lead={lead}
    >
      {children}
    </SubPageLayout>
  );
}
