import { ChevronDown } from "lucide-react";

import type { Faq } from "@/data/types";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-black/10 rounded-2xl border border-black/5 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-5 py-1 sm:px-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {item.question}
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180"
            />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
