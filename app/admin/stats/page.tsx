import { StatsDashboard } from "@/components/admin/StatsDashboard";

export const metadata = { title: "매출 통계" };

export default function AdminStatsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <StatsDashboard />
    </div>
  );
}
