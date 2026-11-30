import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_TERMS_DOCUMENT } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October 이용약관 | 옥토버 아카데미",
  description: "October 앱의 이용약관입니다.",
  alternates: { canonical: "/october/terms" },
};

export default function OctoberTermsPage() {
  return <LegalDocumentPage document={OCTOBER_TERMS_DOCUMENT} />;
}
