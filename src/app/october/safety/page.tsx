import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_SAFETY_DOCUMENT } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October 안전 안내 | 옥토버 아카데미",
  description: "October가 AI임을 알리는 방법, 자살과 자해 위험에 대응하는 방식, 미성년자 보호를 안내합니다.",
  alternates: {
    canonical: "/october/safety",
    languages: { ko: "/october/safety", en: "/october/en/safety" },
  },
};

export default function OctoberSafetyPage() {
  return <LegalDocumentPage document={OCTOBER_SAFETY_DOCUMENT} />;
}
