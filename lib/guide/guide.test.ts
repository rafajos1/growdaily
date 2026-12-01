import { describe, expect, it } from "vitest";
import { buildAlertEmail } from "../build/notify";
import { GUIDE_MD } from "./content";
import { parseGuide, parseInline } from "./markdown";
import { guideCopyEmail, validateGuideSignup } from "./signup";

describe("parseGuide", () => {
  const blocks = parseGuide(GUIDE_MD);
  it("finds the four steps and the closing sections", () => {
    const h2 = blocks.filter((b) => b.kind === "h2").map((b) => (b as { text: string }).text);
    expect(h2).toEqual([
      "Why you need one now",
      "Step 1: Find out what AI you already use",
      "Step 2: Sort your tools and your information",
      "Step 3: Write your one-page policy",
      "Step 4: Roll it out so people follow it",
      "Notes for nonprofits",
      "Your checklist",
      "Want help with this?",
    ]);
  });
  it("reads both tables with matching columns", () => {
    const tables = blocks.filter((b) => b.kind === "table") as { head: string[]; rows: string[][] }[];
    expect(tables).toHaveLength(2);
    for (const t of tables) for (const r of t.rows) expect(r).toHaveLength(t.head.length);
    expect(tables[1].rows.map((r) => r[0])).toEqual(["Public", "Internal", "Personal", "Sensitive", "Secret"]);
  });
  it("reads the checklist as tasks", () => {
    expect(blocks.find((b) => b.kind === "tasks")).toMatchObject({ items: expect.arrayContaining(["Sort tools into green, yellow and red"]) });
  });
  it("doesn't mention churches", () => {
    expect(GUIDE_MD.toLowerCase()).not.toMatch(/church|congregation|pastor/);
  });
});

describe("parseInline", () => {
  it("splits bold, italic and links, and leaves template brackets alone", () => {
    expect(parseInline("**Owner:** [name] see [the start page](/start) *now*")).toEqual([
      { t: "b", v: "Owner:" },
      { t: "text", v: " [name] see " },
      { t: "a", v: "the start page", href: "/start" },
      { t: "text", v: " " },
      { t: "i", v: "now" },
    ]);
  });
});

describe("validateGuideSignup", () => {
  it("cleans a good sign-up", () => {
    expect(validateGuideSignup({ name: "  Sam  Rivera ", email: "Sam@Example.org", organization: "Food Bank" })).toEqual({ name: "Sam Rivera", email: "sam@example.org", organization: "Food Bank" });
  });
  it("asks for what's missing", () => {
    expect(validateGuideSignup({ email: "a@b.co", organization: "X" })).toEqual({ error: "Add your name." });
    expect(validateGuideSignup({ name: "Sam", email: "nope", organization: "X" })).toEqual({ error: "Enter a valid email address." });
    expect(validateGuideSignup({ name: "Sam", email: "a@b.co" })).toEqual({ error: "Add your organization's name." });
  });
});

describe("guide emails", () => {
  it("links the reader to their guide", () => {
    const { text, html, subject } = guideCopyEmail("Sam <b>Rivera</b>");
    expect(subject).toBe("Your free guide: Your First AI Policy");
    expect(text).toContain("https://www.growdaily.ai/free-ai-policy-guide/guide");
    expect(html).toContain("Hi Sam,");
    expect(html).not.toContain("<b>Rivera");
  });
  it("tells Rafael it's a guide sign-up", () => {
    const alert = buildAlertEmail({ name: "Sam", email: "sam@example.org", orgType: "Nonprofit", interest: "AI governance", idea: "Downloaded the free AI policy starter guide." }, null, "/free-ai-policy-guide");
    expect(alert.subject).toBe("New AI policy guide sign-up: Sam");
    expect(alert.text).toContain("signed up for the free AI policy starter guide");
  });
});
