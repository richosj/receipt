"use client";

import { usePathname } from "next/navigation";
import { SitePopup } from "@/components/site/SitePopup";
import { resolveFooter, resolveHeader } from "@/components/site/registry";
import { corporateDefaultConfig } from "@/lib/site/configs/corporate-default";

export function SiteLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const config = corporateDefaultConfig;
  const Header = resolveHeader(config.header.variant);
  const Footer = resolveFooter(config.footer.variant);
  const hasUtility = (config.header.utilityLinks?.length ?? 0) > 0;

  return (
    <div
      data-site-theme={config.id}
      data-header-utility={hasUtility ? "true" : "false"}
      className="min-h-screen antialiased"
      style={{ background: "var(--site-bg)", color: "var(--site-text)" }}
    >
      <Header config={config} transparent={isHome} />
      <main style={isHome ? undefined : { paddingTop: "var(--site-header-total)" }}>{children}</main>
      <Footer config={config} />
      <SitePopup />
    </div>
  );
}
