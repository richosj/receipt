import type { Metadata } from "next";
import "@/styles/admin.css";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: { default: "MYZ Console", template: "%s · MYZ Console" },
  description: "MYZ Studio 비즈니스 관리 콘솔",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-root">
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
