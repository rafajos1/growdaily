"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

/** Pages where a "Chat with Ivy" button floats in the corner. Ivy screens for the
 *  AI governance workshop, so she shows on the marketing pages, not inside the
 *  free apps, the faith pages or demos that have their own chat. */
const SHOW_ON = ["/build", "/learn", "/about", "/free-ai-policy-guide"];

export function IvyLauncher() {
  const path = usePathname() ?? "";
  const show = path === "/" || SHOW_ON.some((p) => path === p || path.startsWith(`${p}/`));
  if (!show) return null;
  return (
    <Link
      href="/start"
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-5 text-sm font-bold text-amber-ink shadow-lg shadow-black/30 transition hover:bg-amber-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber print:hidden"
    >
      <MessageCircle className="h-4 w-4" aria-hidden /> Chat with Ivy
    </Link>
  );
}
