import { SiteLayoutClient } from "@/components/site/SiteLayoutClient";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayoutClient>{children}</SiteLayoutClient>;
}
