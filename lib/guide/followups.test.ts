import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as unsubscribe } from "../../app/api/guide/unsubscribe/route";
import { cancelFollowUps, checkUnsubscribe, FOLLOW_UPS, followUpEmail, scheduleGuideFollowUps, unsubscribeLinks, unsubscribeToken } from "./followups";

const ENV = { ...process.env };
const signup = { name: "Dana Ruiz", email: "dana@example.org", organization: "Example Org" };
const ids = ["1a2b3c4d-0000-4000-8000-00000000000a", "1a2b3c4d-0000-4000-8000-00000000000b"];

beforeEach(() => {
  process.env.RESEND_API_KEY = "re_test";
  process.env.INQUIRY_FROM = "GrowDaily <hello@growdaily.ai>";
  process.env.INQUIRY_EMAIL = "raf@example.com";
});
afterEach(() => {
  process.env = { ...ENV };
  vi.unstubAllGlobals();
});

describe("follow-up copy", () => {
  it("has days 3, 7 and 14 in Raf's approved wording", () => {
    expect(FOLLOW_UPS.map((f) => f.day)).toEqual([3, 7, 14]);
    expect(FOLLOW_UPS.map((f) => f.subject)).toEqual(["The first step most teams skip", "The mistake I see most often", "Want a second pair of eyes on your policy?"]);
  });
  it("greets by first name, signs as Rafael and links to stop", () => {
    const { text, html } = followUpEmail(FOLLOW_UPS[0], "Dana Ruiz", "https://www.growdaily.ai/free-ai-policy-guide/unsubscribe?x=1");
    expect(text.startsWith("Hi Dana,\n")).toBe(true);
    expect(text).toContain("\nRafael\n");
    expect(text).toContain("Stop these emails: https://www.growdaily.ai/free-ai-policy-guide/unsubscribe?x=1");
    expect(html).toContain('<a href="https://www.growdaily.ai/free-ai-policy-guide/guide">growdaily.ai/free-ai-policy-guide/guide</a>');
  });
  it("adds a mailing address only when one is set", () => {
    expect(followUpEmail(FOLLOW_UPS[2], "Dana", "u").text).not.toContain("PO Box");
    process.env.MAIL_POSTAL_ADDRESS = "PO Box 1, Colorado Springs, CO";
    expect(followUpEmail(FOLLOW_UPS[2], "Dana", "u").text).toContain("PO Box 1, Colorado Springs, CO");
  });
});

describe("unsubscribe links", () => {
  it("accept their own token and nothing else", () => {
    const t = unsubscribeToken(signup.email, ids);
    expect(checkUnsubscribe(signup.email, ids, t)).toBe(true);
    expect(checkUnsubscribe("DANA@example.org", ids, t)).toBe(true);
    expect(checkUnsubscribe("someone@else.org", ids, t)).toBe(false);
    expect(checkUnsubscribe(signup.email, [ids[0]], t)).toBe(false);
    expect(checkUnsubscribe(signup.email, ["../../domains"], unsubscribeToken(signup.email, ["../../domains"]))).toBe(false);
  });
  it("change when the key changes", () => {
    const t = unsubscribeToken(signup.email, ids);
    process.env.RESEND_API_KEY = "re_other";
    expect(checkUnsubscribe(signup.email, ids, t)).toBe(false);
  });
});

describe("scheduleGuideFollowUps", () => {
  it("does nothing without a verified sender", async () => {
    delete process.env.INQUIRY_FROM;
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    expect(await scheduleGuideFollowUps(signup)).toBe(0);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("schedules last-first so each email can cancel the ones after it", async () => {
    let n = 0;
    const calls: Record<string, unknown>[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, init: RequestInit) => {
        calls.push(JSON.parse(String(init.body)));
        return new Response(JSON.stringify({ id: `00000000-0000-4000-8000-00000000000${++n}` }), { status: 200 });
      }),
    );
    const now = Date.UTC(2026, 11, 1, 3, 0, 0);
    expect(await scheduleGuideFollowUps(signup, now)).toBe(3);
    expect(calls.map((c) => c.subject)).toEqual(["Want a second pair of eyes on your policy?", "The mistake I see most often", "The first step most teams skip"]);
    expect(calls.map((c) => c.scheduled_at)).toEqual(["2026-12-15T03:00:00.000Z", "2026-12-08T03:00:00.000Z", "2026-12-04T03:00:00.000Z"]);
    expect(calls[0].to).toEqual(["dana@example.org"]);
    expect(calls[0].reply_to).toBe("raf@example.com");

    const later = (c: Record<string, unknown>) => new URL(String((c.headers as Record<string, string>)["List-Unsubscribe"]).slice(1, -1)).searchParams.get("ids");
    expect(later(calls[0])).toBe("");
    expect(later(calls[1])).toBe("00000000-0000-4000-8000-000000000001");
    expect(later(calls[2])).toBe("00000000-0000-4000-8000-000000000002,00000000-0000-4000-8000-000000000001");
    expect((calls[2].headers as Record<string, string>)["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");
  });

  it("keeps going when one email fails", async () => {
    let n = 0;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => (++n === 1 ? new Response("nope", { status: 500 }) : new Response(JSON.stringify({ id: `00000000-0000-4000-8000-00000000000${n}` })))),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await scheduleGuideFollowUps(signup)).toBe(2);
  });
});

describe("unsubscribe route", () => {
  const cancelled: string[] = [];
  beforeEach(() => {
    cancelled.length = 0;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        cancelled.push(url);
        return new Response("{}", { status: 200 });
      }),
    );
  });

  it("cancels from the page's button and goes back to the page", async () => {
    const { page } = unsubscribeLinks(signup.email, ids);
    const q = new URL(page).searchParams;
    const res = await unsubscribe(
      new Request("https://www.growdaily.ai/api/guide/unsubscribe", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: q.toString() }),
    );
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("https://www.growdaily.ai/free-ai-policy-guide/unsubscribe?done=1");
    expect(cancelled).toEqual(ids.map((id) => `https://api.resend.com/emails/${id}/cancel`));
  });

  it("cancels from a mail app's one-click request", async () => {
    const { oneClick } = unsubscribeLinks(signup.email, ids);
    const res = await unsubscribe(new Request(oneClick, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "List-Unsubscribe=One-Click" }));
    expect(res.status).toBe(200);
    expect(cancelled).toHaveLength(2);
  });

  it("refuses a tampered link", async () => {
    const { oneClick } = unsubscribeLinks(signup.email, ids);
    const res = await unsubscribe(new Request(oneClick.replace("dana%40example.org", "eve%40example.org"), { method: "POST", body: "List-Unsubscribe=One-Click" }));
    expect(res.status).toBe(400);
    expect(cancelled).toHaveLength(0);
  });
});

describe("cancelFollowUps", () => {
  it("counts only the ones Resend cancelled", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: string) => new Response("{}", { status: url.includes("0a") ? 200 : 422 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await cancelFollowUps(ids)).toBe(1);
  });
});
