import type { ComponentType } from "react";
import type { SiteConfig } from "@/lib/site/types";
import type {
  CeoBlockVariant,
  FooterVariantId,
  HeaderVariantId,
  HistoryBlockVariant,
  ThemeId,
} from "@/lib/site/builder";
import { HeaderClassic } from "@/components/site/headers/HeaderClassic";
import { HeaderMinimal } from "@/components/site/headers/HeaderMinimal";
import { HeaderCenter } from "@/components/site/headers/HeaderCenter";
import { HeaderCorporate } from "@/components/site/headers/HeaderCorporate";
import { FooterStandard } from "@/components/site/footers/FooterStandard";
import { FooterClean } from "@/components/site/footers/FooterClean";
import { FooterCorporate } from "@/components/site/footers/FooterCorporate";
import { CeoIntroSplit, CeoIntroCenter } from "@/components/site/blocks/CeoIntro";
import { HistoryTimeline, HistoryRail } from "@/components/site/blocks/History";

type ShellProps = { config: SiteConfig };

/** 헤더 3종 + 레거시 corporate */
export const builderHeaderRegistry: Record<HeaderVariantId | "corporate", ComponentType<ShellProps>> = {
  classic: HeaderClassic,
  minimal: HeaderMinimal,
  center: HeaderCenter,
  corporate: HeaderCorporate,
};

export const builderFooterRegistry: Record<FooterVariantId | "corporate", ComponentType<ShellProps>> = {
  standard: FooterStandard,
  clean: FooterClean,
  corporate: FooterCorporate,
};

export const ceoBlockRegistry: Record<CeoBlockVariant, ComponentType<{ content: import("@/lib/site/builder").CeoContent }>> = {
  split: CeoIntroSplit,
  center: CeoIntroCenter,
};

export const historyBlockRegistry: Record<HistoryBlockVariant, ComponentType<{ items: import("@/lib/site/builder").HistoryEntry[] }>> = {
  timeline: HistoryTimeline,
  rail: HistoryRail,
};

export const THEME_IDS: ThemeId[] = ["trust-blue", "modern-graphite", "eco-soft"];

export function resolveBuilderHeader(v: HeaderVariantId) {
  return builderHeaderRegistry[v] ?? HeaderClassic;
}

export function resolveBuilderFooter(v: FooterVariantId) {
  return builderFooterRegistry[v] ?? FooterStandard;
}
