import { describe, expect, it } from "vitest";
import { WORKSHOP } from "./config";
import { ackFor, ASK_RAFAEL_TEXT, cleanFields, cleanWords, decide, GUIDE_TEXT, HUMAN_TEXT, IDENTITY_TEXT, isFit, nextStep, OFF_TOPIC_TEXT, offerText, questionFor, safeAck, validateContact, type Fields } from "./flow";
import { buildLeadEmail } from "./notify";

const full: Fields = { orgType: "Nonprofit", role: "COO", aiStage: "informal", worry: "no_policy", teamSize: "11-50", leaderInRoom: true, timing: "this_quarter" };

describe("nextStep", () => {
  it("asks for the first thing it doesn't know", () => {
    expect(nextStep({})).toBe("org");
    expect(nextStep({ orgType: "Business" })).toBe("ai_stage");
    expect(nextStep({ orgType: "Business", aiStage: "informal" })).toBe("worry");
    expect(nextStep({ orgType: "Business", aiStage: "informal", worry: "other", teamSize: "1-10" })).toBe("team");
    expect(nextStep({ ...full, timing: undefined })).toBe("timing");
    expect(nextStep(full)).toBe("contact");
  });
  it("asks only for the missing half of the team question", () => {
    expect(questionFor("team", { teamSize: "1-10" })).toMatch(/leader/);
    expect(questionFor("team", { leaderInRoom: true })).toMatch(/how many/);
  });
});

describe("isFit", () => {
  it("fits when AI is in use at any stage, a leader attends and timing is within two quarters", () => {
    expect(isFit(full)).toBe(true);
    expect(isFit({ ...full, aiStage: "rollout_planned" })).toBe(true);
    expect(isFit({ ...full, aiStage: "established", timing: "next_quarter" })).toBe(true);
  });
  it("does not fit when AI hasn't started, no leader attends, or they're only exploring", () => {
    expect(isFit({ ...full, aiStage: "not_started" })).toBe(false);
    expect(isFit({ ...full, leaderInRoom: false })).toBe(false);
    expect(isFit({ ...full, timing: "exploring" })).toBe(false);
    expect(isFit({})).toBe(false);
  });
});

describe("cleanFields", () => {
  it("keeps only values the workflow knows", () => {
    expect(cleanFields({ orgType: "Bank", aiStage: "unknown", worry: "data_leak", teamSize: "huge", leaderInRoom: "yes", timing: "unknown", fit: true })).toEqual({ worry: "data_leak", leaderInRoom: true });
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
    expect(safeAck("We guarantee you'll be compliant.")).toBe("");
    expect(safeAck("What tools do you use?")).toBe("");
    expect(safeAck("x".repeat(300))).toBe("");
  });
});

describe("ackFor (the topic guard)", () => {
  it("shows Ivy's own words only when the visitor answered the intake", () => {
    expect(ackFor({ topic: "answer", reply: "That makes sense." })).toBe("That makes sense.");
  });
  it("answers a personal or off-topic message with the fixed line, never the model's words", () => {
    expect(ackFor({ topic: "off_topic", reply: "Rafael lives in Colorado." })).toBe(OFF_TOPIC_TEXT);
    expect(OFF_TOPIC_TEXT).toContain("I can't answer that for you right now.");
  });
  it("uses fixed lines for business questions and for who Ivy is", () => {
    expect(ackFor({ topic: "business_question", reply: "It covers policy." })).toBe(ASK_RAFAEL_TEXT);
    expect(ackFor({ topic: "about_ivy", reply: "I'm a person." })).toBe(IDENTITY_TEXT);
  });
  it("drops the model's words when the topic is missing or unknown", () => {
    expect(ackFor({ reply: "Here is a poem." })).toBe("Thanks.");
    expect(ackFor({ topic: "poetry", reply: "Here is a poem." })).toBe("Thanks.");
    expect(ackFor(null)).toBe("Thanks.");
  });
});

describe("decide", () => {
  it("offers the workshop at the configured price when the team fits", () => {
    const r = decide({ ...full, timing: undefined }, { topic: "answer", timing: "this_quarter", reply: "We can do it for $99." });
    expect(r.step).toBe("contact");
    expect(r.fit).toBe(true);
    expect(r.reply).toContain(offerText());
    expect(r.reply).toContain(`$${WORKSHOP.priceUsd.toLocaleString("en-US")}`);
    expect(r.reply).not.toContain("$99");
  });
  it("points a team that hasn't started to the guides, with no price", () => {
    const r = decide({ ...full, aiStage: "not_started", timing: undefined }, { timing: "this_quarter", reply: "Got it." });
    expect(r.fit).toBe(false);
    expect(r.reply).toContain(GUIDE_TEXT);
    expect(r.reply).not.toContain("$");
  });
  it("hands over as soon as they ask for a person", () => {
    const r = decide({}, { wantsHuman: true, orgType: "Business", reply: "Sure." });
    expect(r).toMatchObject({ step: "contact", wantsHuman: true, reply: HUMAN_TEXT });
  });
  it("answers an off-topic message with the fixed line and repeats the question", () => {
    const r = decide({}, { topic: "off_topic", reply: "Here is a poem about cats." });
    expect(r.reply).toBe(`${OFF_TOPIC_TEXT} ${questionFor("org", {})}`);
  });
  it("turns away the personal part of a message but keeps what answered the question", () => {
    const r = decide({}, { topic: "off_topic", orgType: "Nonprofit", reply: "He lives in Colorado." });
    expect(r.fields.orgType).toBe("Nonprofit");
    expect(r.reply).toBe(`${OFF_TOPIC_TEXT} ${questionFor("ai_stage", r.fields)}`);
  });
  it("still hands over when an off-topic message also asks for a person", () => {
    expect(decide({}, { topic: "off_topic", wantsHuman: true, reply: "x" }).reply).toBe(HUMAN_TEXT);
  });
  it("skips questions the visitor already answered", () => {
    const r = decide({}, { orgType: "Nonprofit", aiStage: "informal", teamSize: "11-50", reply: "Thanks." });
    expect(r.step).toBe("worry");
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
  const lead = { traceId: "tr_0123456789abcdef", contact: { name: "Sam <Rivera>", email: "sam@example.org" }, fields: full, fit: true, wantsHuman: false, words: "We use <b>ChatGPT</b> a lot." };
  it("stands on its own: state, their words, what was done, next step", () => {
    const { subject, text, html } = buildLeadEmail(lead);
    expect(subject).toBe("New workshop lead (good fit): Nonprofit (Sam <Rivera>)");
    expect(text).toContain("- AI today: People use AI tools on their own");
    expect(text).toContain("We use <b>ChatGPT</b> a lot.");
    expect(text).toContain("Recommended next step: Good fit. Email to book the free 20-minute call.");
    expect(html).toContain("We use &lt;b&gt;ChatGPT&lt;/b&gt; a lot.");
    expect(html).not.toContain("<b>ChatGPT</b>");
  });
  it("keeps the subject on one line", () => {
    expect(buildLeadEmail({ ...lead, contact: { ...lead.contact, name: "Sam\nBcc: x@y.z" } }).subject).not.toMatch(/\n/);
  });
});
