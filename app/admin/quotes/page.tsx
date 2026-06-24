import { QuoteEditor } from "@/components/admin/AdminApp";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";

export const metadata = { title: "견적·영수증" };

export default function AdminQuotesPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <AdminPageHeader
        title="견적·영수증"
        description="견적서와 영수증을 작성하고, 인쇄·PDF 저장 및 발송 설정까지 한 번에 처리합니다."
        icon="ri-file-list-3-line"
      />
      <QuoteEditor />
    </div>
  );
}
