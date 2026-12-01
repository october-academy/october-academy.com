import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_SUPPORT_DOCUMENT } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October 지원 | 옥토버 아카데미",
  description: "October 앱에 대한 문의, 해로운 답장 신고와 처리 기한, 계정 삭제 방법을 안내합니다.",
  alternates: {
    canonical: "/october/support",
    languages: { ko: "/october/support", en: "/october/en/support" },
  },
};

export default function OctoberSupportPage() {
  return <LegalDocumentPage document={OCTOBER_SUPPORT_DOCUMENT} />;
}
