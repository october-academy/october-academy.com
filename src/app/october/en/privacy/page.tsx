import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_PRIVACY_DOCUMENT_EN } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October Privacy Policy | October Academy",
  description: "The privacy policy for the October app.",
  alternates: {
    canonical: "/october/en/privacy",
    languages: { ko: "/october/privacy", en: "/october/en/privacy" },
  },
};

export default function OctoberPrivacyEnglishPage() {
  return <LegalDocumentPage document={OCTOBER_PRIVACY_DOCUMENT_EN} />;
}
