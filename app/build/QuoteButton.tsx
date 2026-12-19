"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Interest } from "../../lib/build/idea";
import { INTEREST_EVENT } from "./IdeaForm";

/** Jumps to the quote form on this page with the matching service picked. A guided build starts with a call, which books through Ivy. */
export function QuoteButton({ interest, className }: { interest: Interest; className: string }) {
  if (interest === "Guided build") {
    return (
      <Link href="/start" className={className}>
        Book a free call <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    );
  }
  return (
    <a
      href="#idea"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: interest }));
        setTimeout(() => document.getElementById("idea-text")?.focus({ preventScroll: true }), 400);
      }}
      className={className}
    >
      Ask for a quote <ArrowRight className="h-4 w-4" aria-hidden />
    </a>
  );
}
