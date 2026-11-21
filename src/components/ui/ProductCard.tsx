import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { iconMap } from "@/components/ui/icons";
import { site } from "@/config/site";
import { comingSoon, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const Icon = iconMap[product.icon];

  return (
    <article className="group lift-card flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
      <div className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary-strong">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
        {product.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {product.summary}
      </p>
      <ul className="mt-5 space-y-2">
        {product.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 text-sm text-ink">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong" />
            {highlight}
          </li>
        ))}
      </ul>
      <Link
        href={`/products/${product.slug}`}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-strong hover:gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {site.labels.learnMore}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </article>
  );
}

export function ComingSoonCard() {
  const Icon = iconMap[comingSoon.icon];

  return (
    <article className="group lift-card flex h-full flex-col rounded-2xl border border-dashed border-primary/40 bg-gradient-to-br from-white to-primary/10 p-6">
      <div className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-strong shadow-soft">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
        {comingSoon.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {comingSoon.description}
      </p>
      <Link
        href={comingSoon.href}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-strong hover:gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {comingSoon.cta}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </article>
  );
}
