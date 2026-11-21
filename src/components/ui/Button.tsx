import Link from "next/link";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "btn-shine bg-primary-strong text-white shadow-soft hover:-translate-y-0.5 hover:bg-primary-strong-hover hover:shadow-[0_16px_30px_-16px_rgb(0_157_224/0.8)]",
  secondary:
    "bg-white text-ink ring-1 ring-black/10 hover:-translate-y-0.5 hover:bg-primary/5 hover:ring-primary/50",
  onDark:
    "btn-shine bg-gradient-to-br from-primary to-[#33b4ea] text-ink hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-16px_rgb(0_157_224/0.9)]",
} as const;

type Variant = keyof typeof variants;

type Common = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type LinkButton = Common & { href: string };
type NativeButton = Common &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

function classesFor(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
}

function isLink(props: LinkButton | NativeButton): props is LinkButton {
  return typeof props.href === "string" && props.href.length > 0;
}

export function Button(props: LinkButton | NativeButton) {
  const classes = classesFor(props.variant, props.className);

  if (isLink(props)) {
    return (
      <Link href={props.href} className={classes}>
        {props.children}
      </Link>
    );
  }

  const { children, type = "button", href, variant, className, ...buttonProps } = props;
  void href;
  void variant;
  void className;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
