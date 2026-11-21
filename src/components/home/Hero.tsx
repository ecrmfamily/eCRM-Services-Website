import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CrmMockup } from "@/components/ui/CrmMockup";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="mesh relative overflow-hidden">
      <div className="orb orb-a -top-16 right-[8%] h-56 w-56 bg-primary/40" />
      <div className="orb orb-b bottom-0 left-[6%] h-40 w-40 bg-primary-strong/25" />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="inline-flex rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-primary-strong ring-1 ring-primary/20">
            {site.hero.eyebrow}
          </p>
          <h1 className="gradient-text mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {site.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {site.hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button href={site.hero.secondaryCta.href} variant="secondary">
              {site.hero.secondaryCta.label}
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">{site.hero.note}</p>
        </div>
        <CrmMockup />
      </Container>
    </section>
  );
}
