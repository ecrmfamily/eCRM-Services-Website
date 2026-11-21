import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import type { LegalDocument } from "@/data/legal";
import { formatDate } from "@/lib/utils";

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <>
      <PageHeader
        eyebrow={`Updated ${formatDate(document.updated)}`}
        title={document.title}
        description={document.notice}
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl space-y-10">
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </Container>
      </section>
    </>
  );
}
