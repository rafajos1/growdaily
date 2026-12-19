"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Loader2, Mic, Send, Square } from "lucide-react";
import { IdeaForm } from "../build/IdeaForm";
import { BOOKING_URL } from "../../lib/build/contact";
import { MAX_MESSAGE } from "../../lib/intake/config";
import { cleanFields, GREETING, HUMAN_TEXT, questionFor, type Fields } from "../../lib/intake/flow";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const input = `block min-h-12 w-full rounded-[7px] border border-line bg-sunken px-3.5 text-base text-fg placeholder:text-muted ${focus}`;
const button = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[7px] bg-navy px-5 text-base font-semibold text-white transition hover:bg-navy-hover disabled:opacity-60 ${focus}`;

/** The parts of the browser's speech-to-text we use. Chrome, Edge and Safari have it; Firefox does not. */
interface Listener {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type ListenerMaker = new () => Listener;
const listenerMaker = (): ListenerMaker | undefined => {
  const w = window as unknown as { SpeechRecognition?: ListenerMaker; webkitSpeechRecognition?: ListenerMaker };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

interface Line {
  from: "assistant" | "visitor";
  text: string;
}

type Stage = "chat" | "contact" | "fallback" | "sent";
const STAGES: Stage[] = ["chat", "contact", "fallback", "sent"];

/** Where an unfinished chat is kept, in this browser tab only, so a reload or a trip to another page doesn't lose it. */
const SAVED = "growdaily-intake-v2";
const firstLine = (): Line[] => [{ from: "assistant", text: `${GREETING} ${questionFor("org", {})}` }];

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
  const [lines, setLines] = useState<Line[]>(firstLine);
  const [fields, setFields] = useState<Fields>({});
  const [traceId, setTraceId] = useState<string | undefined>();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("chat");
  const [wantsHuman, setWantsHuman] = useState(false);
  const [fit, setFit] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  // Set when they skip the questions: one optional line about what they need, sent with their details.
  const [skipped, setSkipped] = useState(false);
  const [note, setNote] = useState("");
  // The conversation scrolls inside its own pane, so the answer box under it never slides off the screen.
  const paneRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [restored, setRestored] = useState(false);
  // Answering by voice: the browser turns speech into text in the answer box, and the visitor still presses send.
  const [canListen, setCanListen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const listener = useRef<Listener | null>(null);

  useEffect(() => {
    setCanListen(Boolean(listenerMaker()));
    return () => listener.current?.abort();
  }, []);

  const talk = () => {
    if (listening) {
      listener.current?.stop();
      return;
    }
    const Maker = listenerMaker();
    if (!Maker) return;
    const r = new Maker();
    r.lang = "en-US";
    r.interimResults = true;
    r.continuous = false;
    const before = draft.trim();
    r.onresult = (e) => {
      let heard = "";
      for (let i = 0; i < e.results.length; i++) heard += e.results[i][0].transcript;
      setDraft(`${before ? `${before} ` : ""}${heard.trim()}`.slice(0, MAX_MESSAGE));
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setVoiceNote("The microphone is blocked for this site. You can type your answer instead.");
      else if (e.error !== "aborted" && e.error !== "no-speech") setVoiceNote("I couldn't hear that. Try again, or type your answer.");
    };
    r.onend = () => setListening(false);
    listener.current = r;
    setVoiceNote(null);
    setListening(true);
    try {
      r.start();
    } catch {
      setListening(false);
    }
  };

  // Pick the chat back up after a reload, a closed tab reopened, or a visit to another page.
  useEffect(() => {
    try {
      const raw = JSON.parse(window.sessionStorage.getItem(SAVED) ?? "null") as Record<string, unknown> | null;
      const saved = Array.isArray(raw?.lines) ? (raw.lines as Line[]).filter((l) => (l?.from === "assistant" || l?.from === "visitor") && typeof l.text === "string").slice(0, 80) : [];
      if (raw && saved.length > 1) {
        setLines(saved);
        setFields(cleanFields(raw.fields));
        if (typeof raw.traceId === "string") setTraceId(raw.traceId);
        if (STAGES.includes(raw.stage as Stage)) setStage(raw.stage as Stage);
        setWantsHuman(raw.wantsHuman === true);
        setFit(raw.fit === true);
        setSkipped(raw.skipped === true);
      }
    } catch {
      // Storage is off or the saved chat is unreadable: start fresh.
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      if (lines.length > 1) window.sessionStorage.setItem(SAVED, JSON.stringify({ lines, fields, traceId, stage, wantsHuman, fit, skipped }));
      else window.sessionStorage.removeItem(SAVED);
    } catch {
      // Storage is off: the chat still works, it just won't survive a reload.
    }
  }, [restored, lines, fields, traceId, stage, wantsHuman, fit, skipped]);

  // Each new message: show the latest lines, and keep whatever the visitor has to do next on screen.
  useEffect(() => {
    const pane = paneRef.current;
    if (pane) pane.scrollTop = pane.scrollHeight;
    if (lines.length > 1) dockRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [lines, stage, busy]);

  const startOver = () => {
    listener.current?.abort();
    setLines(firstLine());
    setFields({});
    setTraceId(undefined);
    setDraft("");
    setError(null);
    setVoiceNote(null);
    setStage("chat");
    setWantsHuman(false);
    setFit(false);
    setSkipped(false);
    setNote("");
  };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const message = draft.replace(/\s+/g, " ").trim();
    if (!message || busy) return;
    listener.current?.stop();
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

  /** No questions: straight to name and email. Saved like a request for a person, so Rafael replies himself. */
  const skip = () => {
    setSkipped(true);
    setWantsHuman(true);
    setLines([...lines, { from: "assistant", text: HUMAN_TEXT }]);
    setStage("contact");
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
        body: JSON.stringify({ traceId, fields, wantsHuman, name, email, website, page, words: [...lines.filter((l) => l.from === "visitor").map((l) => l.text), ...(note.trim() ? [note.trim()] : [])] }),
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
      <div ref={paneRef} tabIndex={0} role="group" aria-label="Conversation with Ivy" className={`overflow-y-auto overscroll-contain rounded-lg pr-1 ${focus} ${stage === "chat" ? "max-h-[min(56svh,560px)]" : "max-h-[min(34svh,340px)]"}`}>
      <ol className="space-y-3" aria-live="polite" aria-label="Conversation">
        {lines.map((l, i) => (
          <li key={i} className={l.from === "visitor" ? "flex justify-end" : "flex justify-start"}>
            <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-base ${l.from === "visitor" ? "bg-teal-tint text-fg" : "border border-line bg-sunken text-fg"}`}>
              <span className="sr-only">{l.from === "visitor" ? "You: " : "Assistant: "}</span>
              {l.text}
            </p>
          </li>
        ))}
        {busy && stage === "chat" && (
          <li className="flex justify-start">
            <p className="inline-flex items-center gap-2 rounded-2xl border border-line bg-sunken px-4 py-2.5 text-sm text-soft">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Thinking…
            </p>
          </li>
        )}
      </ol>
      </div>

      <div ref={dockRef} className="scroll-mb-4">

      {stage === "chat" && (
        <form onSubmit={send} className="mt-4 flex gap-2">
          <label htmlFor="intake-message" className="sr-only">
            Your answer
          </label>
          <input id="intake-message" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_MESSAGE} placeholder={listening ? "Listening…" : canListen ? "Type or speak your answer" : "Type your answer"} autoComplete="off" className={input} />
          {canListen && (
            <button
              type="button"
              onClick={talk}
              disabled={busy}
              aria-pressed={listening}
              aria-label={listening ? "Stop listening" : "Answer by voice"}
              title={listening ? "Stop listening" : "Answer by voice"}
              className={`inline-flex min-h-12 min-w-12 items-center justify-center rounded-[7px] border-[1.5px] transition disabled:opacity-60 ${listening ? "border-accent bg-teal-tint text-accent" : "border-navy text-navy hover:bg-[#e4ebf1]"} ${focus}`}
            >
              {listening ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Mic className="h-5 w-5" aria-hidden />}
            </button>
          )}
          <button type="submit" disabled={busy || !draft.trim()} className={button} aria-label="Send">
            <Send className="h-4 w-4" aria-hidden />
          </button>
        </form>
      )}
      {stage === "chat" && (listening || voiceNote) && (
        <p role="status" className="mt-2 text-sm text-soft">
          {listening ? "Listening… speak your answer, then press send." : voiceNote}
        </p>
      )}
      {stage === "chat" && (
        <p className="mt-3 text-sm text-soft">
          In a hurry?{" "}
          <button type="button" onClick={skip} disabled={busy} className={`rounded text-left font-semibold text-accent underline underline-offset-2 hover:text-fg ${focus}`}>
            Skip the questions and just leave your name and email
          </button>
        </p>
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
          {skipped && (
            <div>
              <label htmlFor="intake-note" className="mb-1.5 block text-sm font-semibold">
                What&apos;s stuck? <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea id="intake-note" rows={2} maxLength={MAX_MESSAGE} value={note} onChange={(e) => setNote(e.target.value)} className={`${input} py-3`} />
            </div>
          )}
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
            {busy ? "Sending…" : "Send to Rafael"}
          </button>
        </form>
      )}

      {stage === "sent" && (
        <div className="mt-5 space-y-4 border-t border-line pt-5" aria-live="polite">
          <p className="flex items-start gap-3 rounded-xl border border-down/40 bg-down/10 p-4 text-sm text-soft">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-down" aria-hidden />
            <span>
              <strong className="text-fg">Thanks, {name.split(" ")[0]}.</strong> Rafael has your details and will email {email} to set up your call.
            </span>
          </p>
          {BOOKING_URL && (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={button}>
              Pick a time now
            </a>
          )}
        </div>
      )}

      {stage === "fallback" && (
        <div className="mt-5 border-t border-line pt-5">
          <IdeaForm defaultInterest="Not sure yet" page={page} />
        </div>
      )}

      </div>

      {stage !== "fallback" && (
        <p className="mt-4 text-xs text-soft">
          You&apos;re chatting with Ivy, an AI assistant, not a person. We keep this conversation for up to 90 days to improve the assistant, and use your details only to reply to you. Please don&apos;t share passwords or customer data.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
            Privacy
          </Link>
        </p>
      )}
      {lines.length > 1 && (
        <button type="button" onClick={startOver} className={`mt-2 rounded text-xs font-semibold text-soft underline underline-offset-2 hover:text-fg ${focus}`}>
          Start a new chat
        </button>
      )}
    </div>
  );
}
