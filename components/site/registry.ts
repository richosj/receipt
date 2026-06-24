import type { ComponentType } from "react";
import type { SiteConfig, FooterVariant, HeaderVariant } from "@/lib/site/types";
import { HeaderCorporate } from "@/components/site/headers/HeaderCorporate";
import { HeaderClassic } from "@/components/site/headers/HeaderClassic";
import { HeaderMinimal } from "@/components/site/headers/HeaderMinimal";
import { HeaderDaewoong } from "@/components/site/headers/HeaderDaewoong";
import { HeaderCenter } from "@/components/site/headers/HeaderCenter";
import { FooterCorporate } from "@/components/site/footers/FooterCorporate";
import { FooterStandard } from "@/components/site/footers/FooterStandard";
import { FooterClean } from "@/components/site/footers/FooterClean";

type HeaderProps = { config: SiteConfig; transparent?: boolean };
type FooterProps = { config: SiteConfig };

export const headerRegistry: Record<HeaderVariant, ComponentType<HeaderProps>> = {
  corporate: HeaderCorporate,
  daewoong: HeaderDaewoong,
  classic: HeaderClassic,
  minimal: HeaderMinimal,
  center: HeaderCenter,
};

export const footerRegistry: Record<FooterVariant, ComponentType<FooterProps>> = {
  corporate: FooterCorporate,
  standard: FooterStandard,
  clean: FooterClean,
};

export function resolveHeader(variant: HeaderVariant) {
  return headerRegistry[variant] ?? HeaderCorporate;
}

export function resolveFooter(variant: FooterVariant) {
  return footerRegistry[variant] ?? FooterCorporate;
}
