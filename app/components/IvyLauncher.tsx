"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

/** Pages where a "Chat with Ivy" button floats in the corner. Ivy screens for
 *  fractional delivery work, so she shows on the marketing pages, not inside the
 *  free apps, the faith pages or demos that have their own chat. */
const SHOW_ON = ["/build", "/learn", "/about", "/free-ai-policy-guide"];

export function IvyLauncher() {
  const path = usePathname() ?? "";
  const show = path === "/" || SHOW_ON.some((p) => path === p || path.startsWith(`${p}/`));
  if (!show) return null;
  return (
    <Link
      href="/start"
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white shadow-lg shadow-navy/20 transition hover:bg-navy-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:hidden"
    >
      <MessageCircle className="h-4 w-4 text-teal-bright" aria-hidden /> Chat with Ivy
    </Link>
  );
}
