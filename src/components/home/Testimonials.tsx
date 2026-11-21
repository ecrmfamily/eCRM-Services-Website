"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeSections } from "@/data/home";
import type { Testimonial } from "@/data/testimonials";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  if (!item) return null;

  const previous = () => setIndex((current) => (current === 0 ? items.length - 1 : current - 1));
  const next = () => setIndex((current) => (current === items.length - 1 ? 0 : current + 1));

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#e8f6fd] via-surface to-white py-20 sm:py-28"
      aria-labelledby="stories-heading"
    >
      <div className="orb orb-a top-8 left-10 h-40 w-40 bg-primary/25" />
      <Container>
        <SectionHeading
          id="stories-heading"
          eyebrow={homeSections.testimonials.eyebrow}
          title={homeSections.testimonials.title}
          description={homeSections.testimonials.description}
        />
        <div
          className="mx-auto mt-12 max-w-3xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer stories"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") previous();
            if (event.key === "ArrowRight") next();
          }}
        >
          <figure className="rounded-2xl bg-white/90 p-8 shadow-[0_24px_50px_-28px_rgb(0_157_224/0.55)] ring-1 ring-white backdrop-blur sm:p-10">
            <blockquote>
              <p className="text-xl leading-relaxed font-medium text-ink" aria-live="polite">
                “{item.quote}”
              </p>
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-semibold text-ink">{item.name}</p>
              <p className="text-sm text-muted">
                {item.role}, {item.company}
              </p>
            </figcaption>
          </figure>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {items.map((story, storyIndex) => (
                <button
                  key={story.name}
                  type="button"
                  aria-label={`Show story from ${story.name}`}
                  aria-current={storyIndex === index ? "true" : undefined}
                  onClick={() => setIndex(storyIndex)}
                  className={`h-2.5 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${storyIndex === index ? "w-8 bg-primary-strong" : "w-2.5 bg-ink/20"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous story"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink ring-1 ring-black/10 hover:ring-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next story"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink ring-1 ring-black/10 hover:ring-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
