import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { pricingFaqs, pricingPage, pricingPlans } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing",
  description: pricingPage.description,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow={pricingPage.eyebrow}
        title={pricingPage.title}
        description={pricingPage.description}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <PricingPlans plans={pricingPlans} />
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
            {pricingPage.customNote}
          </p>
        </Container>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">Pricing questions</h2>
          <div className="mt-8">
            <FaqList items={pricingFaqs} />
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
