"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 rounded-[7px] border border-line bg-raised px-4 font-semibold text-fg hover:bg-raised-hover print:hidden">
      <Printer className="h-4 w-4" aria-hidden /> Print or save as PDF
    </button>
  );
}
