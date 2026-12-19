export { Modal, panel, eyebrow } from "../habitwise/ui";

export const ACCENT = "#0b677b";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
export const btn = {
  primary: `inline-flex items-center justify-center gap-2 rounded-[7px] bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink transition hover:bg-accent-hover disabled:opacity-60 ${focus}`,
  secondary: `inline-flex items-center justify-center gap-2 rounded-[7px] border border-line bg-raised px-4 py-2.5 text-sm font-semibold text-fg transition hover:bg-raised-hover disabled:opacity-60 ${focus}`,
  danger: `inline-flex items-center justify-center gap-2 rounded-[7px] bg-up px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110 ${focus}`,
  ghost: `inline-flex items-center justify-center rounded-lg p-2 text-muted transition hover:bg-raised hover:text-fg ${focus}`,
};
export const input = `w-full rounded-[7px] border border-line bg-sunken px-3 py-2.5 text-base text-fg placeholder:text-dim ${focus}`;
/** A quiet inline text field that looks like text until focused. */
export const inline = `w-full rounded-md border border-transparent bg-transparent px-1.5 py-1 text-fg hover:border-line focus:border-line focus:bg-sunken ${focus}`;
export const label = "block text-sm font-semibold";
