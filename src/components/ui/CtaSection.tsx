import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

export function CtaSection({
  title = site.cta.title,
  description = site.cta.description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="orb orb-a -top-24 left-1/4 h-64 w-64 bg-primary/45" />
      <div className="orb orb-b -right-10 bottom-0 h-56 w-56 bg-[#33b4ea]/30" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgb(0_157_224/0.18),transparent)]" />
      <Container className="relative flex flex-col items-start justify-between gap-8 py-16 sm:py-20 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={site.cta.primary.href} variant="onDark">
            {site.cta.primary.label}
          </Button>
          <Button
            href={site.cta.secondary.href}
            variant="secondary"
            className="bg-transparent text-white ring-white/20 hover:bg-white hover:text-ink"
          >
            {site.cta.secondary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
