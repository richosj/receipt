import type { ReactNode } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";

export function AdminPageHeader({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description?: string;
  icon: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_4px_14px_rgba(49,130,246,0.35)]">
          <AdminIcon name={icon} className="text-[22px]" />
        </div>
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">{title}</h1>
          {description && <p className="mt-1 text-[14px] leading-relaxed text-ink-secondary">{description}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
