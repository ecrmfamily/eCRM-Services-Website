import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <video
        className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/ecrm-background.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-ink/60" />
      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
        <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white ring-1 ring-white/30">
          {site.hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {site.hero.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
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
        <p className="mt-4 text-sm text-white/80">{site.hero.note}</p>
        </div>
      </Container>
    </section>
  );
}
