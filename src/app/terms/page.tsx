import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { termsOfUse } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms",
  description: termsOfUse.description,
  path: termsOfUse.path,
});

export default function TermsPage() {
  return <LegalDocumentView document={termsOfUse} />;
}
