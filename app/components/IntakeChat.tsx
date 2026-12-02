"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { IdeaForm } from "../build/IdeaForm";
import { BOOKING_URL } from "../../lib/build/contact";
import { MAX_MESSAGE } from "../../lib/intake/config";
import { GREETING, questionFor, type Fields } from "../../lib/intake/flow";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";
const input = `block min-h-12 w-full rounded-[10px] border border-line bg-sunken px-3.5 text-base text-fg placeholder:text-dim ${focus}`;
const button = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-amber px-5 text-base font-bold text-[#2a1c05] transition hover:brightness-110 disabled:opacity-60 ${focus}`;

interface Line {
  from: "assistant" | "visitor";
  text: string;
}

interface TurnReply {
  traceId?: string;
  fields?: Fields;
  step?: string;
  fit?: boolean;
  wantsHuman?: boolean;
  reply?: string;
  fallback?: boolean;
  error?: string;
}

/** The intake chat: a few short questions, then name and email. Falls back to the plain form if the assistant is unavailable. */
export function IntakeChat({ page = "/start" }: { page?: string }) {
  const [lines, setLines] = useState<Line[]>([{ from: "assistant", text: `${GREETING} ${questionFor("org", {})}` }]);
  const [fields, setFields] = useState<Fields>({});
  const [traceId, setTraceId] = useState<string | undefined>();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<"chat" | "contact" | "fallback" | "sent">("chat");
  const [wantsHuman, setWantsHuman] = useState(false);
  const [fit, setFit] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lines.length > 1) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [lines, stage]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const message = draft.replace(/\s+/g, " ").trim();
    if (!message || busy) return;
    const next: Line[] = [...lines, { from: "visitor", text: message }];
    setLines(next);
    setDraft("");
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/intake/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ traceId, fields, message, turn: next.filter((l) => l.from === "visitor").length }),
      });
      const json = (await res.json().catch(() => ({}))) as TurnReply;
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      if (json.traceId) setTraceId(json.traceId);
      if (json.fields) setFields(json.fields);
      if (json.reply) setLines([...next, { from: "assistant", text: json.reply }]);
      if (json.fallback) setStage("fallback");
      else if (json.step === "contact") {
        setWantsHuman(json.wantsHuman === true);
        setFit(json.fit === true);
        setStage("contact");
      }
    } catch (err) {
      // The assistant couldn't be reached: don't leave them waiting.
      setLines([...next, { from: "assistant", text: "I'm having trouble right now. Use the short form below and Rafael will reply to you." }]);
      setStage("fallback");
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/intake/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ traceId, fields, wantsHuman, name, email, website, page, words: lines.filter((l) => l.from === "visitor").map((l) => l.text) }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setStage("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-panel p-4 sm:p-6">
      <ol className="space-y-3" aria-live="polite" aria-label="Conversation">
        {lines.map((l, i) => (
          <li key={i} className={l.from === "visitor" ? "flex justify-end" : "flex justify-start"}>
            <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-base ${l.from === "visitor" ? "bg-amber/15 text-fg" : "border border-line bg-sunken text-soft"}`}>
              <span className="sr-only">{l.from === "visitor" ? "You: " : "Assistant: "}</span>
              {l.text}
            </p>
          </li>
        ))}
        {busy && stage === "chat" && (
          <li className="flex justify-start">
            <p className="inline-flex items-center gap-2 rounded-2xl border border-line bg-sunken px-4 py-2.5 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Thinking…
            </p>
          </li>
        )}
      </ol>
      <div ref={endRef} />

      {stage === "chat" && (
        <form onSubmit={send} className="mt-4 flex gap-2">
          <label htmlFor="intake-message" className="sr-only">
            Your answer
          </label>
          <input id="intake-message" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_MESSAGE} placeholder="Type your answer" autoComplete="off" className={input} />
          <button type="submit" disabled={busy || !draft.trim()} className={button} aria-label="Send">
            <Send className="h-4 w-4" aria-hidden />
          </button>
        </form>
      )}

      {stage === "contact" && (
        <form onSubmit={save} className="relative mt-5 space-y-4 border-t border-line pt-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="intake-name" className="mb-1.5 block text-sm font-semibold">
                Your name
              </label>
              <input id="intake-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
            </div>
            <div>
              <label htmlFor="intake-email" className="mb-1.5 block text-sm font-semibold">
                Email
              </label>
              <input id="intake-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            </div>
          </div>
          {/* Left empty by people; bots fill it in. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="intake-website">Website</label>
            <input id="intake-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>
          {error && (
            <p role="alert" className="text-sm text-up">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className={button}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? "Sending…" : fit || wantsHuman ? "Send to Rafael" : "Keep me posted"}
          </button>
        </form>
      )}

      {stage === "sent" && (
        <div className="mt-5 space-y-4 border-t border-line pt-5" aria-live="polite">
          <p className="flex items-start gap-3 rounded-xl border border-down/40 bg-down/10 p-4 text-sm text-soft">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-down" aria-hidden />
            <span>
              <strong className="text-fg">Thanks, {name.split(" ")[0]}.</strong> Rafael has your answers and will email {email}.
            </span>
          </p>
          {BOOKING_URL && (fit || wantsHuman) && (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={button}>
              Pick a time now
            </a>
          )}
        </div>
      )}

      {stage === "fallback" && (
        <div className="mt-5 border-t border-line pt-5">
          <IdeaForm defaultInterest="AI governance" page={page} />
        </div>
      )}

      {stage !== "fallback" && (
        <p className="mt-4 text-xs text-muted">
          You&apos;re chatting with Ivy, an AI assistant, not a person. We keep this conversation for up to 90 days to improve the assistant, and use your details only to reply to you. Please don&apos;t share passwords or customer data.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
            Privacy
          </Link>
        </p>
      )}
    </div>
  );
}
