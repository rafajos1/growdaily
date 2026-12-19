"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import type { Interest } from "../../lib/build/idea";
import { QuoteButton } from "./QuoteButton";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** What the fixed-scope rows need from a Service; passed in so the page's long copy stays out of the browser bundle. */
export interface ScopeItem {
  name: string;
  interest: Interest;
  price: string;
  priced?: boolean;
  tagline: string;
  includes: string[];
  href?: string;
}

/**
 * Fixed-scope work. On a phone each service is one tappable row with its name and price, and
 * one row opens at a time. From tablet up the rows sit in two columns, all open, with nothing to tap.
 */
export function FixedScopeList({ items }: { items: ScopeItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<string | null>(null);
  // Until the page is live in the browser we don't know the width, so CSS alone shows the right layout.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <ul className="grid gap-2 md:grid-cols-2 md:gap-4">
      {items.map((sv, i) => {
        const isOpen = open === sv.name;
        const panel = `${base}-scope-${i}`;
        const head = (
          <>
            <span className="text-base font-bold md:text-lg">{sv.name}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${sv.priced ? "bg-teal-tint text-accent" : "bg-sunken text-muted"}`}>{sv.price}</span>
              <ChevronDown className={`h-4 w-4 text-muted transition md:hidden ${isOpen ? "rotate-180" : ""}`} aria-hidden />
            </span>
          </>
        );
        return (
          <li key={sv.name} className="flex flex-col rounded-xl border border-line bg-panel">
            <h4>
              {wide ? (
                <span className="flex items-center justify-between gap-3 px-5 pt-5">{head}</span>
              ) : (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => setOpen(isOpen ? null : sv.name)}
                  className={`flex min-h-14 w-full md:min-h-0 items-center justify-between gap-3 rounded-xl px-4 py-3 text-left md:px-5 md:pb-0 md:pt-5 ${focus}`}
                >
                  {head}
                </button>
              )}
            </h4>
            <div id={panel} className={`${isOpen ? "flex" : "hidden md:flex"} flex-1 flex-col px-4 pb-4 md:px-5 md:pb-5 md:pt-2`}>
              <p className="text-sm text-soft">{sv.tagline}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm text-muted">
                {sv.includes.map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <QuoteButton interest={sv.interest} className={`inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent hover:underline ${focus}`} />
                {sv.href && (
                  <Link href={sv.href} className={`rounded-md text-sm font-semibold text-soft hover:text-fg hover:underline ${focus}`}>
                    Learn more<span className="sr-only"> about {sv.name}</span>
                  </Link>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export interface AppItem {
  name: string;
  href: string;
  short: string;
  beta?: boolean;
  /** How this audience uses the app, when it differs from the general line. */
  note?: string;
}

export interface AudienceTab {
  slug: string;
  label: string;
  /** One sentence on how GrowDaily helps this audience. */
  pitch: string;
  apps: AppItem[];
}

function AppCard({ app, span = "" }: { app: AppItem; span?: string }) {
  return (
    <li className={`flex flex-col rounded-xl border border-line bg-panel p-4 ${span}`}>
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold">
        {app.name}
        {app.beta && <span className="rounded-full bg-teal-tint px-2 py-0.5 text-[10px] font-bold text-accent">New · Beta</span>}
      </p>
      <p className="mt-1 flex-1 text-sm text-muted">{app.note ?? app.short}</p>
      <a href={app.href} className={`mt-3 inline-flex items-center gap-1 self-start rounded text-sm font-semibold text-accent hover:underline ${focus}`}>
        Try<span className="sr-only"> {app.name}</span> live <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
    </li>
  );
}

/**
 * Grid classes for a set of app cards, and how wide the first card is, so no card is left alone on a row.
 * Five cards: the first runs full width on a phone with a 2x2 under it, then 2+1 over 3, then five across.
 * Four cards: 2x2, then four across. The full list of 13 leads with a wide first card too.
 */
function layout(count: number): { grid: string; first: string } {
  if (count === 5) return { grid: "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5", first: "col-span-2 lg:col-span-1" };
  if (count === 4) return { grid: "grid grid-cols-2 gap-3 md:grid-cols-4", first: "" };
  return { grid: "grid grid-cols-2 gap-3 lg:grid-cols-7", first: count % 2 ? "col-span-2" : "" };
}

/**
 * Who we help and the apps to try, in one place: a tab per audience with its few most relevant
 * apps, and a switch to see every app. All panels are in the page, so every app link can be found.
 */
export function AudienceShowcase({ tabs, all }: { tabs: AudienceTab[]; all: AppItem[] }) {
  const base = useId();
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const move: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in move)) return;
    e.preventDefault();
    const next = (move[e.key] + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Who we help" className="grid grid-cols-3 gap-1 rounded-[10px] bg-raised p-1 sm:inline-grid">
        {tabs.map((t, i) => (
          <button
            key={t.slug}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={`min-h-11 rounded-[7px] px-2 py-2 text-[13px] font-semibold leading-tight transition sm:px-5 sm:text-sm ${active === i ? "bg-navy text-white" : "text-soft hover:bg-raised-hover hover:text-fg"} ${focus}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tabs.map((t, i) => (
        <div key={t.slug} role="tabpanel" id={`${base}-panel-${i}`} aria-labelledby={`${base}-tab-${i}`} hidden={active !== i} className="mt-5">
          <p className="max-w-[62ch] text-soft">
            {t.pitch}{" "}
            <Link href={`/build/${t.slug}`} className={`whitespace-nowrap rounded font-semibold text-accent hover:underline ${focus}`}>
              How I help {t.label.toLowerCase()} →
            </Link>
          </p>
          <ul className={`mt-4 ${layout(t.apps.length).grid}`}>
            {t.apps.map((a, n) => (
              <AppCard key={a.name} app={a} span={n === 0 ? layout(t.apps.length).first : ""} />
            ))}
          </ul>
        </div>
      ))}

      <button
        type="button"
        aria-expanded={showAll}
        aria-controls={`${base}-all`}
        onClick={() => setShowAll(!showAll)}
        className={`mt-5 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold text-accent hover:underline ${focus}`}
      >
        {showAll ? "Hide the full list" : `View all ${all.length} live apps`}
        <ChevronDown className={`h-4 w-4 transition ${showAll ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <div id={`${base}-all`} hidden={!showAll}>
        <ul className={`mt-2 ${layout(all.length).grid}`}>
          {all.map((a, n) => (
            <AppCard key={a.name} app={a} span={n === 0 ? layout(all.length).first : ""} />
          ))}
        </ul>
      </div>
    </div>
  );
}
