"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { ADMIN_MOBILE_TABS, ADMIN_NAV, getAdminPageMeta } from "@/lib/admin/navigation";

function isActive(pathname: string, href: string) {
  if (href === "/admin/quotes" || href === "/admin/stats") return pathname === href || pathname.startsWith(`${href}/`);
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const page = getAdminPageMeta(pathname);

  return (
    <div className="admin-root flex min-h-screen bg-surface">
      {/* ── Desktop Sidebar ── */}
      <aside className="admin-sidebar hidden w-[260px] shrink-0 flex-col bg-[#eef0f3] lg:flex">
        <div className="px-6 py-7">
          <Link href="/admin/quotes" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-brand text-white shadow-[0_4px_12px_rgba(49,130,246,0.4)]">
              <AdminIcon name="ri-shield-user-line" className="text-[20px]" />
            </div>
            <div>
              <p className="text-[16px] font-bold text-ink">MYZ Console</p>
              <p className="text-[12px] font-medium text-ink-tertiary">Business Admin</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-4" aria-label="관리자 메뉴">
          {ADMIN_NAV.map((item) => {
            if (item.children) {
              return (
                <div key={item.label} className="pt-3">
                  <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-ink-tertiary">
                    {item.label}
                  </p>
                  {item.children.map((child) => {
                    const active = isActive(pathname, child.href);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition ${
                          active ? "admin-nav-active" : "text-ink-secondary hover:bg-white/60 hover:text-ink"
                        }`}
                      >
                        <AdminIcon name={child.icon} className={active ? "text-brand" : "text-ink-tertiary"} />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              );
            }

            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition ${
                  active ? "admin-nav-active" : "text-ink-secondary hover:bg-white/60 hover:text-ink"
                }`}
              >
                <AdminIcon name={item.icon} className={active ? "text-brand" : "text-ink-tertiary"} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 p-4">
          <Link
            href="/"
            className="admin-btn admin-btn-secondary flex w-full gap-2 rounded-2xl py-3 text-[14px]"
          >
            <AdminIcon name="ri-home-4-line" className="text-[18px] text-ink-tertiary" />
            홈페이지 보기
          </Link>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="admin-topbar sticky top-0 z-40 border-b border-border/80 bg-surface-elevated/90 px-5 py-4 backdrop-blur-xl lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3 lg:hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <AdminIcon name={page.icon} className="text-[18px]" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[16px] font-bold text-ink">{page.title}</p>
                <p className="truncate text-[12px] text-ink-tertiary">{page.desc}</p>
              </div>
            </div>
            <div className="hidden lg:block">
              <p className="text-[13px] font-semibold text-ink-tertiary">MYZ Console</p>
              <p className="text-[18px] font-bold text-ink">{page.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="admin-badge admin-badge-blue hidden sm:inline-flex">
                <AdminIcon name="ri-vip-crown-line" className="mr-1 text-[14px]" />
                관리자
              </span>
              <Link href="/" className="admin-btn admin-btn-ghost lg:hidden">
                <AdminIcon name="ri-external-link-line" className="text-[18px]" />
              </Link>
            </div>
          </div>
        </header>

        <main className="admin-mobile-nav flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>

      {/* ── Mobile Bottom Tab (Toss-style) ── */}
      <nav
        className="admin-mobile-bar fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface-elevated/95 px-2 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl lg:hidden"
        aria-label="모바일 관리자 메뉴"
      >
        <div className="mx-auto flex max-w-lg">
          {ADMIN_MOBILE_TABS.map((tab) => {
            const active = isActive(pathname, tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition ${
                  active ? "text-brand" : "text-ink-tertiary"
                }`}
              >
                <AdminIcon name={tab.icon} className={`text-[22px] ${active ? "text-brand" : "text-ink-disabled"}`} />
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
