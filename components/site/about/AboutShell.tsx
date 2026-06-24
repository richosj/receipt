"use client";

import { usePathname } from "next/navigation";
import { SubPageLayout } from "@/components/site/subpage/SubPageLayout";
import { ABOUT_NAV } from "@/lib/site/content/myz-studio";
import type { SITE_IMAGES } from "@/lib/site/images";

type BannerKey = keyof typeof SITE_IMAGES.subpage;

const ABOUT_IMAGE: Record<string, BannerKey> = {
  "/about": "about",
  "/about/ceo": "ceo",
  "/about/history": "history",
  "/about/directions": "directions",
};

export function AboutShell({
  pageTitle,
  lead,
  children,
}: {
  pageTitle: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const imageKey = ABOUT_IMAGE[pathname] ?? "about";

  return (
    <SubPageLayout
      sectionLabel="회사소개"
      nav={ABOUT_NAV}
      navRootHref="/about"
      pageTitle={pageTitle}
      imageKey={imageKey}
      breadcrumb={[{ label: "회사소개", href: "/about" }, { label: pageTitle }]}
      lead={lead}
    >
      {children}
    </SubPageLayout>
  );
}
