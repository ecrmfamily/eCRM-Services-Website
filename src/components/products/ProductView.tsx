import { Check } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CrmMockup } from "@/components/ui/CrmMockup";
import { CtaSection } from "@/components/ui/CtaSection";
import { FaqList } from "@/components/ui/FaqList";
import { iconMap } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, site } from "@/config/site";
import type { Product } from "@/data/products";

export function ProductView({ product }: { product: Product }) {
  const Icon = iconMap[product.icon];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: product.summary,
          url: absoluteUrl(`/products/${product.slug}`),
          provider: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <section className="border-b border-black/5 bg-surface">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-semibold text-primary-strong">{product.eyebrow}</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-strong shadow-soft">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {product.name}
              </h1>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-muted">{product.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              <span className="font-semibold">Who it is for. </span>
              {product.audience}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/demo">{site.labels.requestDemo}</Button>
              <Button href="/contact" variant="secondary">
                {site.cta.secondary.label}
              </Button>
            </div>
          </div>
          <CrmMockup title={product.name} />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">What it covers</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <article key={feature.title} className="group lift-card rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
                <h3 className="text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-ink">Why teams switch</h2>
            <ul className="mt-8 space-y-5">
              {product.benefits.map((benefit) => (
                <li key={benefit.title} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary-strong" />
                  <div>
                    <h3 className="font-semibold text-ink">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            {product.screenshots.map((shot) => (
              <figure key={shot.title} className="rounded-2xl bg-white p-4 shadow-soft">
                <CrmMockup title={shot.title} />
                <figcaption className="px-2 pt-4 pb-2">
                  <p className="font-semibold text-ink">{shot.title}</p>
                  <p className="mt-1 text-sm text-muted">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">Questions</h2>
          <div className="mt-8">
            <FaqList items={product.faqs} />
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
