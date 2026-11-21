import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { iconMap } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { reasons, reasonsIntro } from "@/data/reasons";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why choose us",
  description: reasonsIntro.description,
  path: "/why-choose-us",
});

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHeader
        eyebrow={reasonsIntro.eyebrow}
        title={reasonsIntro.title}
        description={reasonsIntro.description}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = iconMap[reason.icon];
            return (
              <article key={reason.title} className="group lift-card rounded-2xl border border-black/5 bg-white p-6 shadow-soft sm:p-8">
                <div className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                  {reason.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{reason.description}</p>
              </article>
            );
          })}
        </Container>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">
            Services we take on
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <li key={service.title} className="rounded-2xl bg-white p-6 shadow-soft">
                <p className="text-sm font-semibold text-primary-strong">{service.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
