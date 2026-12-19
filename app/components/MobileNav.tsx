"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * The header's links on a phone: a menu button that opens a panel under the header.
 * From tablet up the links sit in the header itself and this is hidden.
 */
export function MobileNav({ items, cta }: { items: { href: string; label: string }[]; cta: { href: string; label: string } }) {
  const id = useId();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Going to another page closes the menu.
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const row = `flex min-h-12 items-center rounded px-1 text-base font-medium text-fg hover:text-accent ${focus}`;
  return (
    <div className="sm:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className={`flex h-11 w-11 items-center justify-center rounded-[7px] border border-line bg-panel text-fg ${focus}`}
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>
      <nav id={id} aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full z-50 border-b border-line bg-[#f7f9fb] px-[max(16px,env(safe-area-inset-left))] pb-4 shadow-lg shadow-navy/10">
        <ul className="divide-y divide-hairline">
          {items.map((x) => (
            <li key={x.href}>
              {x.href.startsWith("#") ? (
                <a href={x.href} onClick={() => setOpen(false)} className={row}>
                  {x.label}
                </a>
              ) : (
                <Link href={x.href} onClick={() => setOpen(false)} className={row}>
                  {x.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link href={cta.href} onClick={() => setOpen(false)} className={`mt-3 flex min-h-12 items-center justify-center rounded-[7px] bg-navy px-5 text-base font-semibold text-white hover:bg-navy-hover ${focus}`}>
          {cta.label}
        </Link>
      </nav>
    </div>
  );
}
