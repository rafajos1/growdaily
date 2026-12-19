import { describe, expect, it } from "vitest";
import { RETAINERS } from "./config";
import { cleanFields, cleanWords, decide, GOVERNANCE_TEXT, GUIDE_TEXT, HUMAN_TEXT, isFit, nextStep, OFF_TOPIC_TEXT, offerText, questionFor, recommendedAction, safeAck, validateContact, type Fields } from "./flow";
import { buildLeadEmail } from "./notify";

const full: Fields = { orgType: "Business", role: "COO", need: "ai_initiative", blocker: "stalled_pilot", teamSize: "11-50", decisionMaker: true, timing: "this_quarter" };

describe("nextStep", () => {
  it("asks for the first thing it doesn't know", () => {
    expect(nextStep({})).toBe("org");
    expect(nextStep({ orgType: "Business" })).toBe("need");
    expect(nextStep({ orgType: "Business", need: "ai_initiative" })).toBe("blocker");
    expect(nextStep({ orgType: "Business", need: "ai_initiative", blocker: "other", teamSize: "1-10" })).toBe("team");
    expect(nextStep({ ...full, timing: undefined })).toBe("timing");
    expect(nextStep(full)).toBe("contact");
  });
  it("asks only for the missing half of the team question", () => {
    expect(questionFor("team", { teamSize: "1-10" })).toMatch(/decides/);
    expect(questionFor("team", { decisionMaker: true })).toMatch(/how many/);
  });
  it("skips the delivery questions for a governance question", () => {
    expect(nextStep({ orgType: "Nonprofit", need: "governance" })).toBe("contact");
  });
});

describe("isFit", () => {
  it("fits when there is a real initiative, the decision maker is involved and timing is within two quarters", () => {
    expect(isFit(full)).toBe(true);
    expect(isFit({ ...full, need: "software_or_data" })).toBe(true);
    expect(isFit({ ...full, need: "agile_scaling", timing: "next_quarter" })).toBe(true);
  });
  it("does not fit with nothing concrete, no decision maker, or only exploring", () => {
    expect(isFit({ ...full, need: "nothing_yet" })).toBe(false);
    expect(isFit({ ...full, need: "governance" })).toBe(false);
    expect(isFit({ ...full, decisionMaker: false })).toBe(false);
    expect(isFit({ ...full, timing: "exploring" })).toBe(false);
    expect(isFit({})).toBe(false);
  });
});

describe("cleanFields", () => {
  it("keeps only values the workflow knows", () => {
    expect(cleanFields({ orgType: "Bank", need: "unknown", blocker: "no_owner", teamSize: "huge", decisionMaker: "yes", timing: "unknown", fit: true })).toEqual({ blocker: "no_owner", decisionMaker: true });
    expect(cleanFields(null)).toEqual({});
  });
});

describe("safeAck", () => {
  it("keeps a short, plain acknowledgement", () => {
    expect(safeAck("That makes sense, thanks for sharing.")).toBe("That makes sense, thanks for sharing.");
  });
  it("drops anything with money, numbers, promises or a question", () => {
    expect(safeAck("We can do it for $3,000.")).toBe("");
    expect(safeAck("I can offer a 20 percent discount.")).toBe("");
    expect(safeAck("We guarantee you'll ship on time.")).toBe("");
    expect(safeAck("What tools do you use?")).toBe("");
    expect(safeAck("x".repeat(300))).toBe("");
  });
});

describe("decide", () => {
  it("offers both ways to work together at the configured prices when the lead fits", () => {
    const r = decide({ ...full, timing: undefined }, { timing: "this_quarter", reply: "We can do it for $99." });
    expect(r.step).toBe("contact");
    expect(r.fit).toBe(true);
    expect(r.reply).toContain(offerText());
    for (const x of RETAINERS) expect(r.reply).toContain(`$${x.fromUsd.toLocaleString("en-US")}`);
    expect(r.reply).not.toContain("$99");
  });
  it("points someone with nothing concrete yet to the guides, with no price", () => {
    const r = decide({ ...full, need: "nothing_yet", timing: undefined }, { timing: "this_quarter", reply: "Got it." });
    expect(r.fit).toBe(false);
    expect(r.reply).toContain(GUIDE_TEXT);
    expect(r.reply).not.toContain("$");
  });
  it("sends a governance question straight to Rafael, with no price", () => {
    const r = decide({ orgType: "Nonprofit" }, { need: "governance", reply: "Happy to help." });
    expect(r).toMatchObject({ step: "contact", wantsHuman: true, reply: GOVERNANCE_TEXT });
    expect(r.reply).not.toContain("$");
    expect(recommendedAction(false, true, "governance")).toMatch(/governance/);
  });
  it("hands over as soon as they ask for a person", () => {
    const r = decide({}, { wantsHuman: true, orgType: "Business", reply: "Sure." });
    expect(r).toMatchObject({ step: "contact", wantsHuman: true, reply: HUMAN_TEXT });
  });
  it("answers an off-topic message with the fixed line and repeats the question", () => {
    const r = decide({}, { offTopic: true, reply: "Here is a poem about cats." });
    expect(r.reply).toBe(`${OFF_TOPIC_TEXT} ${questionFor("org", {})}`);
  });
  it("skips questions the visitor already answered", () => {
    const r = decide({}, { orgType: "Nonprofit", need: "software_or_data", teamSize: "11-50", reply: "Thanks." });
    expect(r.step).toBe("blocker");
  });
  it("never takes a fit, a price or a step from the model", () => {
    const r = decide({}, { fit: true, step: "contact", price: 1, reply: "ok" });
    expect(r.step).toBe("org");
    expect(r.fit).toBeUndefined();
  });
});

describe("validateContact and cleanWords", () => {
  it("needs a name and a real-looking email", () => {
    expect(validateContact({ name: "", email: "a@b.co" })).toHaveProperty("error");
    expect(validateContact({ name: "Sam", email: "nope" })).toHaveProperty("error");
    expect(validateContact({ name: " Sam  Rivera ", email: "Sam@Example.org" })).toEqual({ name: "Sam Rivera", email: "sam@example.org" });
  });
  it("keeps at most twelve messages", () => {
    expect(cleanWords(Array.from({ length: 20 }, (_, i) => `m${i}`)).split("\n")).toHaveLength(12);
    expect(cleanWords("nope")).toBe("");
  });
});

describe("buildLeadEmail", () => {
  const lead = { traceId: "tr_0123456789abcdef", contact: { name: "Sam <Rivera>", email: "sam@example.org" }, fields: full, fit: true, wantsHuman: false, words: "Our <b>pilot</b> never launched." };
  it("stands on its own: state, their words, what was done, next step", () => {
    const { subject, text, html } = buildLeadEmail(lead);
    expect(subject).toBe("New delivery lead (good fit): Business (Sam <Rivera>)");
    expect(text).toContain("- Trying to ship: An AI initiative");
    expect(text).toContain("- What's stuck: A pilot that never reached users");
    expect(text).toContain("Our <b>pilot</b> never launched.");
    expect(text).toContain("Recommended next step: Good fit. Email to book the free 20-minute call.");
    expect(html).toContain("Our &lt;b&gt;pilot&lt;/b&gt; never launched.");
    expect(html).not.toContain("<b>pilot</b>");
  });
  it("keeps the subject on one line", () => {
    expect(buildLeadEmail({ ...lead, contact: { ...lead.contact, name: "Sam\nBcc: x@y.z" } }).subject).not.toMatch(/\n/);
  });
});
