import Link from "next/link";
import type { SiteConfig } from "@/lib/site/types";

export function SiteLogo({ brand, size = "md" }: { brand: SiteConfig["brand"]; size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? 52 : size === "sm" ? 32 : 40;
  if (brand.logoSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={brand.logoSrc} alt={brand.name} style={{ height: dim }} className="w-auto object-contain" />
    );
  }
  return (
    <span
      className="flex shrink-0 items-center justify-center font-extrabold"
      style={{
        width: dim,
        height: dim,
        borderRadius: "var(--site-logo-radius)",
        background: "var(--site-logo-bg)",
        color: "var(--site-logo-color)",
        fontSize: size === "lg" ? 20 : 15,
      }}
    >
      {brand.logoText ?? brand.name.charAt(0)}
    </span>
  );
}

export function NavLinks({
  items,
  className = "",
  linkClassName = "",
}: {
  items: SiteConfig["header"]["nav"];
  className?: string;
  linkClassName?: string;
}) {
  return (
    <nav className={className}>
      <ul className="flex items-center gap-1 lg:gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className={`px-3 py-2 text-[15px] font-semibold transition-colors hover:text-[var(--site-brand)] ${linkClassName}`}
              style={{ color: "var(--site-text-secondary)" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export type HeaderShellProps = {
  config: SiteConfig;
  children?: React.ReactNode;
};
