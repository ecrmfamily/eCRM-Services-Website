import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="mesh relative overflow-hidden border-b border-black/5">
      <div className="orb orb-a -top-20 right-10 h-48 w-48 bg-primary/30" />
      <Container className="relative py-16 sm:py-20">
        {eyebrow ? (
          <p className="text-sm font-semibold text-primary-strong">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          {description}
        </p>
      </Container>
    </section>
  );
}
