"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { inquirySchema, type InquiryInput } from "@/lib/validation";

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-red-600";

export function InquiryForm({
  intent,
  productOptions,
}: {
  intent: "contact" | "demo";
  productOptions: string[];
}) {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema) as Resolver<InquiryInput>,
    defaultValues: {
      intent,
      name: "",
      email: "",
      phone: "",
      company: "",
      product: "",
      message: "",
      preferredDate: "",
      companyWebsite: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerMessage(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, intent }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        delivered?: boolean;
      };

      if (!response.ok || !payload.ok) {
        setServerMessage(
          payload.message ??
            "We could not send that. Please email us directly.",
        );
        return;
      }

      setDone(true);
      setServerMessage(
        payload.delivered
          ? "Thank you. We have your message and will reply shortly."
          : "Thank you. The form was received, but email delivery is not configured in this environment yet.",
      );
    } catch {
      setServerMessage("We could not reach the server. Please try again or email us.");
    }
  });

  if (done) {
    return (
      <div className="rounded-2xl bg-surface p-8" role="status">
        <h2 className="text-2xl font-semibold text-ink">Message received</h2>
        <p className="mt-3 text-muted">{serverMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <input type="hidden" {...register("intent")} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} htmlFor="name">
          <input
            id="name"
            autoComplete="name"
            className={inputClass}
            aria-invalid={errors.name ? true : undefined}
            {...register("name")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message} htmlFor="email">
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={errors.email ? true : undefined}
            {...register("email")}
          />
        </Field>
        <Field label="Phone" error={errors.phone?.message} htmlFor="phone">
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            aria-invalid={errors.phone ? true : undefined}
            {...register("phone")}
          />
        </Field>
        <Field label="Company" error={errors.company?.message} htmlFor="company">
          <input
            id="company"
            autoComplete="organization"
            className={inputClass}
            aria-invalid={errors.company ? true : undefined}
            {...register("company")}
          />
        </Field>
      </div>
      <Field label="What do you need" error={errors.product?.message} htmlFor="product">
        <select
          id="product"
          className={inputClass}
          aria-invalid={errors.product ? true : undefined}
          {...register("product")}
        >
          <option value="">Select a service</option>
          {productOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      {intent === "demo" ? (
        <Field
          label="Preferred date"
          error={errors.preferredDate?.message}
          htmlFor="preferredDate"
          hint="Optional. We will confirm a time by email."
        >
          <input
            id="preferredDate"
            type="date"
            className={inputClass}
            {...register("preferredDate")}
          />
        </Field>
      ) : null}
      <Field
        label="Message"
        error={errors.message?.message}
        htmlFor="message"
        hint={intent === "demo" ? "Optional. Tell us what you want to see." : undefined}
      >
        <textarea
          id="message"
          rows={5}
          className={inputClass}
          aria-invalid={errors.message ? true : undefined}
          {...register("message")}
        />
      </Field>
      {serverMessage ? (
        <p className="text-sm text-red-700" role="alert">
          {serverMessage}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? site.labels.sending
            : intent === "demo"
              ? site.labels.requestDemo
              : site.labels.sendMessage}
        </Button>
        <p className="text-xs text-muted">
          By sending this, you agree we can reply using the details you provided. See the{" "}
          <a className="font-medium text-primary-strong underline" href="/privacy-policy">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
