/**
 * A tiny Markdown reader for the starter guide: headings, paragraphs, bullet,
 * numbered and checkbox lists, and pipe tables. Inline bold, italic and links
 * are left in the text and drawn by the page.
 */
export type GuideBlock =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul" | "ol" | "tasks"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

export function parseGuide(md: string): GuideBlock[] {
  const blocks: GuideBlock[] = [];
  const chunks = md.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const raw of chunks) {
    const chunk = raw.trim();
    if (!chunk) continue;
    const lines = chunk.split("\n").map((l) => l.trim());
    if (chunk.startsWith("### ")) blocks.push({ kind: "h3", text: chunk.slice(4).trim() });
    else if (chunk.startsWith("## ")) blocks.push({ kind: "h2", text: chunk.slice(3).trim() });
    else if (lines.every((l) => l.startsWith("|"))) {
      const [head, , ...rows] = lines;
      blocks.push({ kind: "table", head: cells(head), rows: rows.map(cells).filter((r) => r.some(Boolean)) });
    } else if (lines.every((l) => /^- \[[ x]\] /.test(l))) blocks.push({ kind: "tasks", items: lines.map((l) => l.slice(6)) });
    else if (lines.every((l) => l.startsWith("- "))) blocks.push({ kind: "ul", items: lines.map((l) => l.slice(2)) });
    else if (lines.every((l) => /^\d+\. /.test(l))) blocks.push({ kind: "ol", items: lines.map((l) => l.replace(/^\d+\. /, "")) });
    else blocks.push({ kind: "p", text: lines.join(" ") });
  }
  return blocks;
}

export type Inline = { t: "text" | "b" | "i"; v: string } | { t: "a"; v: string; href: string };

/** Splits a line into plain, bold, italic and link pieces. Square brackets that aren't links stay as text. */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push({ t: "text", v: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: "b", v: m[1] });
    else if (m[2] !== undefined) out.push({ t: "i", v: m[2] });
    else out.push({ t: "a", v: m[3], href: m[4] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: "text", v: text.slice(last) });
  return out;
}

/** The guide's section headings, for the page's list of contents. */
export function guideHeadings(blocks: GuideBlock[]): string[] {
  return blocks.filter((b): b is { kind: "h2"; text: string } => b.kind === "h2").map((b) => b.text);
}
