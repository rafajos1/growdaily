import Link from "next/link";
import { CheckSquare } from "lucide-react";
import { parseInline, type GuideBlock } from "../../lib/guide/markdown";

export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Text({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => {
        if (part.t === "b") return <strong key={i} className="font-semibold text-fg">{part.v}</strong>;
        if (part.t === "i") return <em key={i}>{part.v}</em>;
        if (part.t === "a")
          return (
            <Link key={i} href={part.href} className="font-semibold text-accent underline-offset-2 hover:underline">
              {part.v}
            </Link>
          );
        return part.v;
      })}
    </>
  );
}

/** Draws the starter guide's blocks in the site's style; prints cleanly too. */
export function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-soft print:text-black">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2 key={i} id={anchor(b.text)} className="scroll-mt-8 pt-6 text-2xl font-extrabold tracking-tight text-fg sm:text-3xl print:text-black">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 text-xl font-bold text-fg print:text-black">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i}>
                <Text text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 pl-5 marker:text-accent">
                {b.items.map((it) => (
                  <li key={it}>
                    <Text text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-accent">
                {b.items.map((it) => (
                  <li key={it}>
                    <Text text={it} />
                  </li>
                ))}
              </ol>
            );
          case "tasks":
            return (
              <ul key={i} className="space-y-2">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <CheckSquare className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <Text text={it} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-line print:overflow-visible">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead className="bg-raised print:bg-white">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold text-fg print:text-black">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri} className="border-t border-line align-top">
                        {r.map((c, ci) => (
                          <td key={ci} className="px-4 py-3">
                            <Text text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
