import { Check } from "lucide-react";

import { InquiryForm } from "@/components/forms/InquiryForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { demoPage } from "@/data/demo";
import { productInterestOptions } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Start a project",
  description: demoPage.description,
  path: "/demo",
});

export default function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow={demoPage.eyebrow}
        title={demoPage.title}
        description={demoPage.description}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ul className="space-y-4">
            {demoPage.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink">
                <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary-strong" />
                {point}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-black/5 p-6 shadow-soft sm:p-8">
            <InquiryForm intent="demo" productOptions={productInterestOptions} />
          </div>
        </Container>
      </section>
    </>
  );
}
