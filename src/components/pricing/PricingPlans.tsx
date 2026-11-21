"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  pricingPage,
  type BillingPeriod,
  type PricingPlan,
} from "@/data/pricing";
import { cn, formatPrice } from "@/lib/utils";

export function PricingPlans({ plans }: { plans: PricingPlan[] }) {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="group"
          aria-label={pricingPage.toggleLabel}
          className="inline-flex rounded-xl bg-surface p-1 ring-1 ring-black/5"
        >
          {(["monthly", "yearly"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={period === value}
              onClick={() => setPeriod(value)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                period === value ? "bg-white text-ink shadow-sm" : "text-muted",
              )}
            >
              {value === "monthly" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-muted">{pricingPage.periodNote}</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const amount = period === "monthly" ? plan.monthly : plan.yearlyMonthly;
          const savings =
            plan.monthly && plan.yearlyMonthly
              ? Math.round((1 - plan.yearlyMonthly / plan.monthly) * 100)
              : 0;

          return (
            <article
              key={plan.id}
              className={cn(
                "group lift-card flex h-full flex-col rounded-2xl border bg-white p-6 shadow-soft",
                plan.highlighted
                  ? "border-transparent bg-gradient-to-b from-white to-primary/10 ring-2 ring-primary/40"
                  : "border-black/5",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-ink">{plan.name}</h2>
                {plan.highlighted ? (
                  <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary-strong">
                    Most popular
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>
              <p className="mt-6 text-4xl font-semibold tracking-tight text-ink">
                {amount === null ? (
                  "Custom"
                ) : (
                  <>
                    {formatPrice(amount, pricingPage.currencySymbol)}
                    <span className="text-base font-medium text-muted">/mo</span>
                  </>
                )}
              </p>
              {period === "yearly" && savings > 0 ? (
                <p className="mt-1 text-sm font-medium text-primary-strong">
                  About {savings}% less than monthly
                </p>
              ) : (
                <p className="mt-1 text-sm text-muted">
                  {amount === null ? "Scoped to your rollout" : "Billed monthly"}
                </p>
              )}
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                href={plan.href}
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
