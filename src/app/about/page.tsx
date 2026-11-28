import {
  Eye,
  Handshake,
  MessageSquareText,
  PenTool,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { aboutPage } from "@/data/about";
import { pageMetadata } from "@/lib/seo";

const statementIcons: Record<string, LucideIcon> = {
  Mission: Target,
  Vision: Eye,
};

const valueIcons: Record<string, LucideIcon> = {
  Clarity: MessageSquareText,
  Reliability: ShieldCheck,
  Partnership: Handshake,
  Craft: PenTool,
};

export const metadata = pageMetadata({
  title: "About",
  description: aboutPage.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        description={aboutPage.description}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {aboutPage.profileTitle}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              {aboutPage.profile.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {aboutPage.facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-surface p-5">
                <dt className="text-sm font-medium text-muted">{fact.label}</dt>
                <dd className="mt-1 font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {[aboutPage.mission, aboutPage.vision].map((item) => {
            const Icon = statementIcons[item.title];
            return (
              <article key={item.title} className="rounded-2xl bg-white p-8 shadow-soft">
                {Icon ? (
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                ) : null}
                <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </article>
            );
          })}
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">
            {aboutPage.valuesTitle}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {aboutPage.values.map((value) => {
              const Icon = valueIcons[value.title];
              return (
                <article key={value.title} className="group lift-card rounded-2xl border border-black/5 bg-gradient-to-br from-white to-primary/5 p-6">
                  {Icon ? (
                    <div className="icon-pop mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                  ) : null}
                  <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
      <section className="bg-surface py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">
            {aboutPage.timelineTitle}
          </h2>
          <p className="mt-3 text-sm text-muted">{aboutPage.timelineNote}</p>
          <ol className="mt-8 space-y-6 border-l border-primary/30 pl-6">
            {aboutPage.timeline.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute top-1.5 -left-[1.65rem] h-3 w-3 rounded-full bg-primary" />
                <p className="text-sm font-semibold text-primary-strong">{item.year}</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{aboutPage.teamTitle}</h2>
          <p className="mt-3 max-w-2xl text-muted">{aboutPage.teamDescription}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.team.map((member) => (
              <li key={member.id} className="group lift-card rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink text-lg font-semibold text-white"
                >
                  {member.initials}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">{member.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{member.bio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
