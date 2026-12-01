import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_TERMS_DOCUMENT_EN } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October Terms of Service | October Academy",
  description: "The terms of service for the October app.",
  alternates: {
    canonical: "/october/en/terms",
    languages: { ko: "/october/terms", en: "/october/en/terms" },
  },
};

export default function OctoberTermsEnglishPage() {
  return <LegalDocumentPage document={OCTOBER_TERMS_DOCUMENT_EN} />;
}
