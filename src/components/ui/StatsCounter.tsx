"use client";

import { CalendarRange, Smile, Users, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import type { Stat } from "@/config/site";

const statIcons: Record<string, LucideIcon> = {
  years: CalendarRange,
  clients: Smile,
  users: Users,
};

function useCount(target: number, play: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!play) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      const frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now();
    const duration = 1100;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, target]);

  return value;
}

function StatItem({ stat, play }: { stat: Stat; play: boolean }) {
  const value = useCount(stat.value, play);
  const Icon = statIcons[stat.id];

  return (
    <div className="rounded-2xl bg-white/80 p-6 text-center shadow-soft ring-1 ring-white backdrop-blur sm:text-left">
      {Icon ? (
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong sm:mx-0">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </div>
      ) : null}
      <p className="bg-gradient-to-r from-ink to-primary-strong bg-clip-text text-4xl font-semibold tracking-tight text-transparent tabular-nums">
        {value.toLocaleString("en-US")}
        {stat.suffix}
      </p>
      <p className="mt-1 text-sm font-medium text-muted">{stat.label}</p>
    </div>
  );
}

export function StatsCounter({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-r from-[#e7f6fd] via-surface to-[#f3fbff]"
      aria-label="Company figures"
    >
      <Container className="grid gap-4 py-10 sm:grid-cols-3 sm:py-12">
        {stats.map((stat) => (
          <StatItem key={stat.id} stat={stat} play={play} />
        ))}
      </Container>
    </section>
  );
}
