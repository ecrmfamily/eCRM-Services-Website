import { Hero } from "@/components/home/Hero";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { iconMap } from "@/components/ui/icons";
import { ComingSoonCard, ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { site } from "@/config/site";
import { homeSections } from "@/data/home";
import { products } from "@/data/products";
import { reasons } from "@/data/reasons";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { getAllPosts } from "@/lib/blog";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />
      <StatsCounter stats={site.stats} />
      <section id="services" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={homeSections.services.eyebrow}
              title={homeSections.services.title}
              description={homeSections.services.description}
            />
          </Reveal>
          <ol className="stagger mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <li key={service.title} className="group lift-card rounded-2xl border border-black/5 bg-gradient-to-b from-white to-primary/5 p-6">
                  <div className="flex items-center justify-between">
                    <span className="icon-pop flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-ink to-[#2a2a2a] text-white">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-primary-strong">{service.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={homeSections.products.eyebrow}
              title={homeSections.products.title}
              description={homeSections.products.description}
            />
          </Reveal>
          <div className="stagger mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            <ComingSoonCard />
          </div>
        </Container>
      </section>
      <section className="relative overflow-hidden bg-gradient-to-b from-surface via-white to-surface py-20 sm:py-28">
        <div className="orb orb-b top-10 right-0 h-48 w-48 bg-primary/20" />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow={homeSections.reasons.eyebrow}
              title={homeSections.reasons.title}
              description={homeSections.reasons.description}
            />
          </Reveal>
          <div className="stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => {
              const Icon = iconMap[reason.icon];
              return (
                <article key={reason.title} className="group lift-card rounded-2xl border border-transparent bg-gradient-to-br from-white to-[#eef8fd] p-6 shadow-soft">
                  <div className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{reason.summary}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
      <Testimonials items={testimonials} />
      <CtaSection />
      <BlogPreview posts={posts} />
    </>
  );
}
