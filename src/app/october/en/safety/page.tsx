import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_SAFETY_DOCUMENT_EN } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October Safety | October Academy",
  description: "How October discloses that it is an AI, responds to a risk of suicide or self-harm, and protects minors.",
  alternates: {
    canonical: "/october/en/safety",
    languages: { ko: "/october/safety", en: "/october/en/safety" },
  },
};

export default function OctoberSafetyEnglishPage() {
  return <LegalDocumentPage document={OCTOBER_SAFETY_DOCUMENT_EN} />;
}
