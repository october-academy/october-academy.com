import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_PRIVACY_DOCUMENT } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October 개인정보처리방침 | 옥토버 아카데미",
  description: "October 앱의 개인정보처리방침입니다.",
  alternates: { canonical: "/october/privacy" },
};

export default function OctoberPrivacyPage() {
  return <LegalDocumentPage document={OCTOBER_PRIVACY_DOCUMENT} />;
}
