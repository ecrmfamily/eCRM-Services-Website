"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import logo from "../../../public/logo.png";
import { site } from "@/config/site";

function Mark() {
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-xl font-bold text-white">
      e
      <span className="absolute right-1 bottom-1 h-2.5 w-2.5 rounded-[3px] bg-primary" />
    </span>
  );
}

export function Logo({
  priority = false,
}: {
  tone?: "dark" | "light";
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href="/"
      className="inline-flex items-center justify-start rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {failed ? (
        <Mark />
      ) : (
        <Image
          src={logo}
          alt={site.name}
          priority={priority}
          onError={() => setFailed(true)}
          className="h-18 w-51 shrink-0 object-contain object-left"
        />
      )}
    </Link>
  );
}
