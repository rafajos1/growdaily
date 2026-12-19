"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";

/** Pages where a "Book a free call" button floats in the corner and leads to Ivy. Ivy screens for
 *  fractional delivery work, so she shows on the marketing pages, not inside the
 *  free apps, the faith pages or demos that have their own chat. */
const SHOW_ON = ["/build", "/learn", "/about", "/free-ai-policy-guide"];

export function IvyLauncher() {
  const path = usePathname() ?? "";
  // On a phone the button waits until the top of the page has scrolled by, so it never sits on the
  // headline, the first buttons or the track record. On wider screens it is always there.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const sync = () => setPast(window.scrollY > 500);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [path]);
  const show = path === "/" || SHOW_ON.some((p) => path === p || path.startsWith(`${p}/`));
  if (!show) return null;
  return (
    <Link
      href="/start"
      className={`fixed bottom-[max(12px,env(safe-area-inset-bottom))] right-[max(12px,env(safe-area-inset-right))] z-40 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-navy px-3.5 text-[13px] font-semibold text-white sm:bottom-[max(16px,env(safe-area-inset-bottom))] sm:right-[max(16px,env(safe-area-inset-right))] sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm shadow-lg shadow-navy/20 transition hover:bg-navy-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:hidden ${past ? "" : "max-sm:invisible max-sm:opacity-0"}`}
    >
      <CalendarCheck className="h-4 w-4 text-teal-bright" aria-hidden /> Book a free call
    </Link>
  );
}
