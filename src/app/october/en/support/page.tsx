import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { OCTOBER_SUPPORT_DOCUMENT_EN } from "@/lib/october-legal";

export const metadata: Metadata = {
  title: "October Support | October Academy",
  description: "How to contact us about the October app, report a harmful reply, and delete your account.",
  alternates: {
    canonical: "/october/en/support",
    languages: { ko: "/october/support", en: "/october/en/support" },
  },
};

export default function OctoberSupportEnglishPage() {
  return <LegalDocumentPage document={OCTOBER_SUPPORT_DOCUMENT_EN} />;
}
