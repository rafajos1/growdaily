"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, Download, FileText, FileUp, Fingerprint, Plus, Printer, RotateCcw, ShieldCheck, Trash2, X } from "lucide-react";
import { ARTIFACTS, generate, issue, issuedFile, registerCsvFor, sha256 } from "../../lib/audit/artifacts";
import { COMMON_TOOLS, DATA_KINDS, newTool, PLANS, rateTool, SENSITIVITY, SIZES, TIER_LABEL, type Answer, type Tier, type Tool } from "../../lib/governwise/logic";
import {
  CONTROLS,
  controlsCsv,
  findingFor,
  findings,
  FUNCTIONS,
  maturity,
  newEngagement,
  normalize,
  parseImport,
  readinessIssues,
  resultFor,
  score,
  STATUSES,
  uid,
  type Control,
  type ControlResult,
  type ArtifactType,
  type Engagement,
  type Finding,
  type Severity,
  type Status,
} from "../../lib/audit/model";

const KEY = "growdaily.audit.v1";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const input = "w-full rounded-lg border border-line bg-sunken px-3 py-2 text-sm text-fg placeholder:text-dim focus:border-accent/60 focus:outline-none";
const label = "text-xs font-semibold uppercase tracking-[0.08em] text-muted";
const btn = `inline-flex items-center gap-1.5 rounded-lg border border-line bg-raised px-3 py-2 text-sm font-semibold text-fg hover:bg-raised-hover ${focus}`;
const tabCls = (on: boolean) => `rounded-lg px-3 py-2 text-sm font-semibold ${focus} ${on ? "bg-accent text-accent-ink" : "text-muted hover:text-fg"}`;
const STATUS_STYLE: Record<Status, string> = { "not-assessed": "border-line text-muted", met: "border-down/60 bg-down/10 text-down", partial: "border-accent/60 bg-accent/10 text-accent", "not-met": "border-up/60 bg-up/10 text-up", na: "border-line bg-raised text-soft" };
const SEV_STYLE: Record<Severity, string> = { high: "text-up", medium: "text-accent", low: "text-soft" };
const statusName = (s: Status) => STATUSES.find((x) => x.id === s)!.label;
const today = () => new Date().toISOString().slice(0, 10);
const stamp = (iso: string) => new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "audit";

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

type Tab = "overview" | "register" | "checklist" | "findings" | "documents" | "report" | "log";

export function AuditApp() {
  const [list, setList] = useState<Engagement[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [ready, setReady] = useState(false);
  const [newName, setNewName] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const v = JSON.parse(raw) as { engagements: Engagement[]; active?: string };
        setList((v.engagements ?? []).map(normalize));
        setActiveId(v.active ?? v.engagements?.[0]?.id ?? null);
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ engagements: list, active: activeId }));
    } catch {
      setMsg("Couldn't save in this browser. Export a backup now.");
    }
  }, [list, activeId, ready]);

  const active = list.find((e) => e.id === activeId) ?? null;
  const update = (fn: (e: Engagement) => Engagement, logText?: string) =>
    setList((ls) =>
      ls.map((e) => {
        if (e.id !== activeId) return e;
        const now = new Date().toISOString();
        const next = fn(e);
        return { ...next, updated: now, log: logText ? [{ at: now, text: logText }, ...next.log].slice(0, 500) : next.log };
      }),
    );

  const create = () => {
    const name = newName.trim();
    if (!name) return;
    const e = newEngagement(name, today());
    setList((ls) => [e, ...ls]);
    setActiveId(e.id);
    setTab("overview");
    setNewName("");
  };
  const onImport = async (f: File | undefined) => {
    if (!f) return;
    try {
      const incoming = parseImport(await f.text());
      setList((ls) => [...incoming.map((e) => (ls.some((x) => x.id === e.id) ? { ...e, id: uid(), client: `${e.client} (imported)` } : e)), ...ls]);
      setActiveId(incoming[0].id);
      setMsg(`Imported ${incoming.length} audit${incoming.length === 1 ? "" : "s"}.`);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "That file couldn't be read.");
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="grid content-start gap-4 print:hidden" aria-label="Audits">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            create();
          }}
          className="grid gap-2 rounded-2xl border border-line bg-panel p-4"
        >
          <label htmlFor="new-audit" className={label}>
            New audit
          </label>
          <input id="new-audit" className={input} value={newName} maxLength={80} onChange={(e) => setNewName(e.target.value)} placeholder="Client organization name" />
          <button type="submit" disabled={!newName.trim()} className={`${btn} justify-center disabled:opacity-50`}>
            <Plus className="h-4 w-4" aria-hidden /> Start audit
          </button>
        </form>
        <nav className="grid gap-1.5">
          {list.length === 0 && <p className="text-sm text-muted">No audits yet.</p>}
          {list.map((e) => {
            const s = score(e);
            return (
              <button key={e.id} type="button" onClick={() => setActiveId(e.id)} className={`rounded-xl border p-3 text-left ${focus} ${e.id === activeId ? "border-accent/60 bg-accent/[0.06]" : "border-line bg-panel hover:border-[#9fb0c2]"}`}>
                <span className="block font-semibold">{e.client}</span>
                <span className="text-xs text-muted">
                  {s.pct}% · {s.assessed}/{s.total} assessed
                </span>
              </button>
            );
          })}
        </nav>
        <div className="grid gap-2 rounded-2xl border border-line bg-panel p-4 text-sm">
          <button type="button" className={btn} onClick={() => download(`governwise-audits-${today()}.json`, JSON.stringify({ engagements: list }, null, 2), "application/json")} disabled={!list.length}>
            <Download className="h-4 w-4" aria-hidden /> Back up all audits
          </button>
          <button type="button" className={btn} onClick={() => fileRef.current?.click()}>
            <FileUp className="h-4 w-4" aria-hidden /> Import from a backup
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => void onImport(e.target.files?.[0])} />
          <p className="text-xs text-dim">Audits are saved only in this browser. Back up after each session.</p>
          {msg && (
            <p role="status" className="text-xs text-accent">
              {msg}
            </p>
          )}
        </div>
      </aside>

      <section className="min-w-0">
        {!active ? (
          <div className="rounded-2xl border border-line bg-panel p-8 text-muted">Start an audit for a client organization, or import a backup.</div>
        ) : (
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
              <h2 className="text-2xl font-extrabold tracking-tight">{active.client}</h2>
              <div className="flex flex-wrap gap-1 rounded-xl border border-line p-1">
                {(["overview", "register", "checklist", "findings", "documents", "report", "log"] as Tab[]).map((t) => (
                  <button key={t} type="button" className={tabCls(tab === t)} onClick={() => setTab(t)}>
                    {t === "overview" ? "Overview" : t === "register" ? `AI register (${active.tools.length})` : t === "checklist" ? "Checklist" : t === "findings" ? `Findings (${findings(active).length})` : t === "documents" ? `Documents (${active.artifacts.length})` : t === "report" ? "Report" : "Change log"}
                  </button>
                ))}
              </div>
            </div>
            {tab === "overview" && <Overview e={active} update={update} onDelete={() => { if (window.confirm(`Delete the audit for ${active.client}? This can't be undone unless you have a backup.`)) { setList((ls) => ls.filter((x) => x.id !== active.id)); setActiveId(null); } }} />}
            {tab === "register" && <Register e={active} update={update} />}
            {tab === "checklist" && <Checklist e={active} update={update} />}
            {tab === "documents" && <Documents e={active} update={update} />}
            {tab === "findings" && <Findings e={active} update={update} />}
            {tab === "report" && <Report e={active} />}
            {tab === "log" && (
              <ol className="grid gap-1 rounded-2xl border border-line bg-panel p-5 text-sm">
                {active.log.map((l, i) => (
                  <li key={i} className="grid grid-cols-[150px_minmax(0,1fr)] gap-3 border-b border-hairline py-1.5 last:border-0">
                    <span className="font-mono text-xs text-dim">{stamp(l.at)}</span>
                    <span className="text-soft">{l.text}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

type Update = (fn: (e: Engagement) => Engagement, log?: string) => void;

function Field({ id, text, value, onChange, type = "text", placeholder }: { id: string; text: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <input id={id} type={type} className={input} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Overview({ e, update, onDelete }: { e: Engagement; update: Update; onDelete: () => void }) {
  const set = (k: keyof Engagement) => (v: string) => update((x) => ({ ...x, [k]: v }));
  const issues = readinessIssues(e);
  const blockers = issues.filter((i) => i.level === "blocker");
  const overall = score(e);
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-5">
        <div className="rounded-2xl border border-line bg-panel p-4 sm:col-span-1">
          <p className={label}>Overall</p>
          <p className="mt-1 text-4xl font-extrabold">{overall.pct}%</p>
          <p className="text-sm text-soft">{maturity(overall.pct)}</p>
        </div>
        {FUNCTIONS.map((f) => {
          const s = score(e, f.id);
          return (
            <div key={f.id} className="rounded-2xl border border-line bg-panel p-4">
              <p className={label}>{f.name}</p>
              <p className="mt-1 text-2xl font-extrabold">{s.pct}%</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sunken" aria-hidden>
                <div className="h-full rounded-full bg-accent" style={{ width: `${s.pct}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-muted">
                {s.assessed}/{s.total} assessed
              </p>
            </div>
          );
        })}
      </div>

      <div className={`rounded-2xl border p-5 ${blockers.length ? "border-accent/40 bg-accent/[0.05]" : "border-down/40 bg-down/[0.06]"}`}>
        <p className="flex items-center gap-2 font-bold">
          {blockers.length ? <AlertTriangle className="h-5 w-5 text-accent" aria-hidden /> : <ShieldCheck className="h-5 w-5 text-down" aria-hidden />}
          {blockers.length ? `Not audit-ready yet: ${blockers.length} blocker${blockers.length === 1 ? "" : "s"}, ${issues.length - blockers.length} warning${issues.length - blockers.length === 1 ? "" : "s"}` : issues.length ? `Audit-ready, with ${issues.length} warning${issues.length === 1 ? "" : "s"} to tidy up` : "Audit-ready: every control assessed, evidenced and followed up"}
        </p>
        {issues.length > 0 && (
          <ul className="mt-3 max-h-60 space-y-1 overflow-auto text-sm text-soft">
            {issues.map((i) => (
              <li key={i.text} className="flex gap-2">
                <span className={`shrink-0 font-mono text-[11px] uppercase ${i.level === "blocker" ? "text-accent" : "text-dim"}`}>{i.level}</span> {i.text}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-4 rounded-2xl border border-line bg-panel p-5 sm:grid-cols-2">
        <Field id="ov-client" text="Client" value={e.client} onChange={set("client")} />
        <div className="grid gap-1">
          <label htmlFor="ov-type" className={label}>
            Organization type
          </label>
          <select id="ov-type" className={input} value={e.orgType} onChange={(x) => set("orgType")(x.target.value)}>
            {["Business", "Nonprofit", "Church or ministry", "School", "Public sector"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <Field id="ov-contact" text="Client contact" value={e.contact} onChange={set("contact")} placeholder="Name, role" />
        <Field id="ov-auditor" text="Auditor" value={e.auditor} onChange={set("auditor")} placeholder="Your name" />
        <Field id="ov-owner" text="Client's AI owner" value={e.aiOwner} onChange={set("aiOwner")} placeholder="Name and role at the client" />
        <div className="grid gap-1">
          <label htmlFor="ov-size" className={label}>
            People (staff and regular volunteers)
          </label>
          <select id="ov-size" className={input} value={e.size} onChange={(x) => set("size")(x.target.value)}>
            {SIZES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <fieldset className="grid gap-1.5 sm:col-span-2">
          <legend className={label}>Information the client handles</legend>
          <div className="mt-1 grid gap-1.5 sm:grid-cols-2">
            {DATA_KINDS.map((d) => (
              <label key={d.id} className="flex items-start gap-2 text-sm text-soft">
                <input type="checkbox" className="mt-0.5 accent-[#0b677b]" checked={e.dataKinds.includes(d.id)} onChange={() => update((x) => ({ ...x, dataKinds: x.dataKinds.includes(d.id) ? x.dataKinds.filter((k) => k !== d.id) : [...x.dataKinds, d.id] }))} />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>
        <Field id="ov-start" text="Start date" type="date" value={e.start} onChange={set("start")} />
        <Field id="ov-end" text="Report date" type="date" value={e.end} onChange={set("end")} />
        <div className="grid gap-1 sm:col-span-2">
          <label htmlFor="ov-scope" className={label}>
            Scope
          </label>
          <textarea id="ov-scope" rows={2} className={input} value={e.scope} onChange={(x) => set("scope")(x.target.value)} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => download(`${slug(e.client)}-ai-audit.json`, JSON.stringify(e, null, 2), "application/json")}>
          <Download className="h-4 w-4" aria-hidden /> Back up this audit
        </button>
        <button type="button" className={btn} onClick={() => download(`${slug(e.client)}-ai-audit.csv`, controlsCsv(e), "text/csv")}>
          <Download className="h-4 w-4" aria-hidden /> Controls &amp; findings (CSV)
        </button>
        <button type="button" className={`${btn} text-up`} onClick={onDelete}>
          <Trash2 className="h-4 w-4" aria-hidden /> Delete audit
        </button>
      </div>
    </div>
  );
}

function Checklist({ e, update }: { e: Engagement; update: Update }) {
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "todo" | "gaps">("all");
  const show = (c: Control) => {
    const r = resultFor(e, c.id);
    if (filter === "todo") return r.status === "not-assessed" || ((r.status === "met" || r.status === "partial") && !r.evidence.length);
    if (filter === "gaps") return r.status === "partial" || r.status === "not-met";
    return true;
  };
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-1 print:hidden">
        {(["all", "todo", "gaps"] as const).map((f) => (
          <button key={f} type="button" className={tabCls(filter === f)} onClick={() => setFilter(f)}>
            {f === "all" ? "All controls" : f === "todo" ? "Needs work" : "Gaps only"}
          </button>
        ))}
      </div>
      {FUNCTIONS.map((f) => {
        const cs = CONTROLS.filter((c) => c.fn === f.id && show(c));
        if (!cs.length) return null;
        return (
          <section key={f.id} aria-labelledby={`fn-${f.id}`}>
            <h3 id={`fn-${f.id}`} className="text-lg font-extrabold">
              {f.name} <span className="text-sm font-normal text-muted">· {f.blurb}</span>
            </h3>
            <ul className="mt-3 grid gap-2">
              {cs.map((c) => (
                <ControlCard key={c.id} c={c} r={resultFor(e, c.id)} open={open === c.id} toggle={() => setOpen(open === c.id ? null : c.id)} update={update} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function ControlCard({ c, r, open, toggle, update }: { c: Control; r: ControlResult; open: boolean; toggle: () => void; update: Update }) {
  const [ev, setEv] = useState({ label: "", where: "", date: today() });
  const setResult = (p: Partial<ControlResult>, log?: string) => update((e) => ({ ...e, results: { ...e.results, [c.id]: { ...resultFor(e, c.id), ...p } } }), log);
  const gap = r.status === "partial" || r.status === "not-met";
  const f = findingFor(c, r);
  const setFinding = (p: Partial<Finding>, log?: string) => setResult({ finding: { ...f, ...p } }, log);
  const missingEvidence = (r.status === "met" || r.status === "partial") && !r.evidence.length;
  return (
    <li className="rounded-xl border border-line bg-panel">
      <button type="button" onClick={toggle} aria-expanded={open} className={`flex w-full items-center gap-3 p-4 text-left ${focus}`}>
        <span className="w-10 shrink-0 font-mono text-xs text-dim">{c.id}</span>
        <span className="min-w-0 flex-1 font-semibold">{c.title}</span>
        {missingEvidence && <AlertTriangle className="h-4 w-4 shrink-0 text-accent" aria-label="No evidence yet" />}
        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATUS_STYLE[r.status]}`}>{statusName(r.status)}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="grid gap-4 border-t border-hairline p-4">
          <p className="text-sm text-soft">
            <strong className="text-fg">What good looks like:</strong> {c.good} <span className="font-mono text-xs text-dim">NIST AI RMF {c.rmf}</span>
          </p>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Status for ${c.id}`}>
            {STATUSES.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={r.status === s.id} onClick={() => r.status !== s.id && setResult({ status: s.id }, `${c.id} status: ${statusName(r.status)} → ${s.label}.`)} className={`rounded-lg border px-3 py-1.5 text-sm font-semibold ${focus} ${r.status === s.id ? STATUS_STYLE[s.id] : "border-line text-muted hover:text-fg"}`}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="grid gap-1">
            <label htmlFor={`n-${c.id}`} className={label}>
              Notes {r.status === "na" && "(say why it doesn't apply)"}
            </label>
            <textarea id={`n-${c.id}`} rows={2} className={input} value={r.notes} onChange={(x) => setResult({ notes: x.target.value })} placeholder="What you saw, who you spoke with, any caveats" />
          </div>

          <div className="grid gap-2">
            <p className={label}>Evidence</p>
            {r.evidence.length === 0 && <p className="text-sm text-dim">None recorded. Expected: {c.evidence.join("; ")}.</p>}
            <ul className="grid gap-1.5">
              {r.evidence.map((x) => (
                <li key={x.id} className="flex items-start gap-2 rounded-lg border border-line bg-sunken px-3 py-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-down" aria-hidden />
                  <span className="min-w-0 flex-1 break-words">
                    <strong>{x.label}</strong> · {/^https?:\/\//.test(x.where) ? <a href={x.where} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-2 hover:underline">{x.where}</a> : x.where} {x.date && <span className="text-dim">· {x.date}</span>}
                  </span>
                  <button type="button" aria-label={`Remove evidence ${x.label}`} onClick={() => setResult({ evidence: r.evidence.filter((y) => y.id !== x.id) }, `${c.id} evidence removed: ${x.label}.`)} className={`text-muted hover:text-up ${focus}`}>
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {c.evidence.map((s) => (
                <button key={s} type="button" onClick={() => setEv({ ...ev, label: s })} className={`rounded-full border border-line px-2.5 py-1 text-xs text-soft hover:border-accent/50 ${focus}`}>
                  + {s}
                </button>
              ))}
            </div>
            <form
              className="grid gap-2 sm:grid-cols-[1fr_1.3fr_140px_auto]"
              onSubmit={(x) => {
                x.preventDefault();
                if (!ev.label.trim() || !ev.where.trim()) return;
                setResult({ evidence: [...r.evidence, { id: uid(), label: ev.label.trim(), where: ev.where.trim(), date: ev.date }] }, `${c.id} evidence added: ${ev.label.trim()}.`);
                setEv({ label: "", where: "", date: today() });
              }}
            >
              <input aria-label="Evidence" className={input} value={ev.label} onChange={(x) => setEv({ ...ev, label: x.target.value })} placeholder="What it is" />
              <input aria-label="Where it's kept" className={input} value={ev.where} onChange={(x) => setEv({ ...ev, where: x.target.value })} placeholder="Link, file name or location" />
              <input aria-label="Date collected" type="date" className={input} value={ev.date} onChange={(x) => setEv({ ...ev, date: x.target.value })} />
              <button type="submit" className={btn} disabled={!ev.label.trim() || !ev.where.trim()}>
                Add
              </button>
            </form>
          </div>

          {gap && (
            <div className="grid gap-3 rounded-lg border border-accent/30 bg-accent/[0.04] p-3 sm:grid-cols-2">
              <p className={`${label} sm:col-span-2`}>Finding</p>
              <div className="grid gap-1 sm:col-span-2">
                <label htmlFor={`rec-${c.id}`} className={label}>
                  Recommendation
                </label>
                <textarea id={`rec-${c.id}`} rows={2} className={input} value={f.recommendation} onChange={(x) => setFinding({ recommendation: x.target.value })} />
              </div>
              <div className="grid gap-1">
                <label htmlFor={`sev-${c.id}`} className={label}>
                  Severity
                </label>
                <select id={`sev-${c.id}`} className={input} value={f.severity} onChange={(x) => setFinding({ severity: x.target.value as Severity }, `${c.id} finding severity set to ${x.target.value}.`)}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="grid gap-1">
                <label htmlFor={`st-${c.id}`} className={label}>
                  Status
                </label>
                <select id={`st-${c.id}`} className={input} value={f.state} onChange={(x) => setFinding({ state: x.target.value as Finding["state"] }, `${c.id} finding marked ${x.target.value}.`)}>
                  <option value="open">Open</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <Field id={`ow-${c.id}`} text="Owner" value={f.owner} onChange={(v) => setFinding({ owner: v })} placeholder="Client owner" />
              <Field id={`du-${c.id}`} text="Due" type="date" value={f.due} onChange={(v) => setFinding({ due: v })} />
            </div>
          )}
        </div>
      )}
    </li>
  );
}

function Findings({ e, update }: { e: Engagement; update: Update }) {
  const rows = findings(e);
  const setF = (id: string, p: Partial<Finding>, log?: string) =>
    update((x) => {
      const c = CONTROLS.find((k) => k.id === id)!;
      const r = resultFor(x, id);
      return { ...x, results: { ...x.results, [id]: { ...r, finding: { ...findingFor(c, r), ...p } } } };
    }, log);
  if (!rows.length) return <p className="rounded-2xl border border-line bg-panel p-6 text-muted">No findings yet. Controls marked partly met or not met appear here.</p>;
  return (
    <ul className="grid gap-2">
      {rows.map(({ control: c, result: r, finding: f }) => (
        <li key={c.id} className="grid gap-3 rounded-xl border border-line bg-panel p-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="font-semibold">
              <span className={`mr-2 font-mono text-xs uppercase ${SEV_STYLE[f.severity]}`}>{f.severity}</span>
              {c.id} {c.title} <span className="text-sm font-normal text-muted">· {statusName(r.status)}</span>
            </p>
            <p className="mt-1 text-sm text-soft">{f.recommendation}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 md:w-[420px]">
            <input aria-label={`Owner for ${c.id}`} className={input} value={f.owner} placeholder="Owner" onChange={(x) => setF(c.id, { owner: x.target.value })} />
            <input aria-label={`Due date for ${c.id}`} type="date" className={input} value={f.due} onChange={(x) => setF(c.id, { due: x.target.value })} />
            <select aria-label={`Status for ${c.id} finding`} className={input} value={f.state} onChange={(x) => setF(c.id, { state: x.target.value as Finding["state"] }, `${c.id} finding marked ${x.target.value}.`)}>
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Report({ e }: { e: Engagement }) {
  const overall = score(e);
  const rows = useMemo(() => findings(e), [e]);
  const blockers = readinessIssues(e).filter((i) => i.level === "blocker").length;
  const fmt = (d: string) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "");
  const cell = "border border-[#d5dbe3] px-2 py-1.5 align-top";
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <p className="text-sm text-muted">{blockers ? `Draft: ${blockers} blocker${blockers === 1 ? "" : "s"} still open on the Overview tab.` : "Final: every control assessed and evidenced."}</p>
        <button type="button" className={btn} onClick={() => window.print()}>
          <Printer className="h-4 w-4" aria-hidden /> Print or save as PDF
        </button>
      </div>
      <article className="rounded-2xl bg-white p-6 text-[#14202e] shadow-xl sm:p-10 print:rounded-none print:p-0 print:shadow-none">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5b6b80]">AI governance audit{blockers ? " · draft" : ""}</p>
        <h1 className="mt-2 text-3xl font-extrabold">{e.client}</h1>
        <p className="mt-1 text-sm text-[#5b6b80]">
          {e.orgType}
          {e.contact && ` · Client contact: ${e.contact}`}
          {e.auditor && ` · Auditor: ${e.auditor}`}
          {(e.start || e.end) && ` · ${fmt(e.start)}${e.end ? ` to ${fmt(e.end)}` : ""}`}
        </p>
        <p className="mt-3 text-sm">
          <strong>Scope:</strong> {e.scope}
        </p>

        <h2 className="mt-8 text-xl font-bold">Summary</h2>
        <p className="mt-1 text-sm">
          Overall maturity: <strong>{overall.pct}% ({maturity(overall.pct)})</strong> across {overall.counted} applicable controls, mapped to the four functions of the NIST AI Risk Management Framework. {rows.length} finding{rows.length === 1 ? "" : "s"}: {rows.filter((r) => r.finding.severity === "high").length} high, {rows.filter((r) => r.finding.severity === "medium").length} medium, {rows.filter((r) => r.finding.severity === "low").length} low.
        </p>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr className="bg-[#eef2f6]">
              <th className={`${cell} text-left`}>Function</th>
              <th className={`${cell} text-left`}>Score</th>
              <th className={`${cell} text-left`}>Maturity</th>
            </tr>
          </thead>
          <tbody>
            {FUNCTIONS.map((f) => {
              const s = score(e, f.id);
              return (
                <tr key={f.id}>
                  <td className={cell}>
                    <strong>{f.name}</strong>: {f.blurb}
                  </td>
                  <td className={cell}>{s.pct}%</td>
                  <td className={cell}>{maturity(s.pct)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h2 className="mt-8 text-xl font-bold">Findings and recommendations</h2>
        {rows.length === 0 ? (
          <p className="mt-1 text-sm">No gaps found.</p>
        ) : (
          <table className="mt-3 w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#eef2f6]">
                <th className={`${cell} text-left`}>Severity</th>
                <th className={`${cell} text-left`}>Control</th>
                <th className={`${cell} text-left`}>Recommendation</th>
                <th className={`${cell} text-left`}>Owner · due</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ control: c, result: r, finding: f }) => (
                <tr key={c.id} style={{ breakInside: "avoid" }}>
                  <td className={`${cell} font-semibold capitalize`}>{f.severity}</td>
                  <td className={cell}>
                    {c.id} {c.title} ({STATUSES.find((s) => s.id === r.status)!.label})
                  </td>
                  <td className={cell}>{f.recommendation}</td>
                  <td className={cell}>
                    {f.owner || "Not set"}
                    {f.due && ` · ${fmt(f.due)}`}
                    {f.state !== "open" && ` · ${f.state === "done" ? "Done" : "In progress"}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h2 className="mt-8 text-xl font-bold">Control detail and evidence</h2>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr className="bg-[#eef2f6]">
              <th className={`${cell} text-left`}>Control</th>
              <th className={`${cell} text-left`}>Status</th>
              <th className={`${cell} text-left`}>Notes and evidence</th>
            </tr>
          </thead>
          <tbody>
            {CONTROLS.map((c) => {
              const r = resultFor(e, c.id);
              return (
                <tr key={c.id} style={{ breakInside: "avoid" }}>
                  <td className={cell}>
                    <strong>{c.id}</strong> {c.title}
                    <span className="block text-xs text-[#5b6b80]">NIST AI RMF {c.rmf}</span>
                  </td>
                  <td className={cell}>{STATUSES.find((s) => s.id === r.status)!.label}</td>
                  <td className={cell}>
                    {r.notes && <span className="block">{r.notes}</span>}
                    {r.evidence.map((x) => (
                      <span key={x.id} className="block text-xs text-[#3a4a5e]">
                        Evidence: {x.label} ({x.where}
                        {x.date ? `, ${x.date}` : ""})
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-8 text-xs text-[#5b6b80]">
          Prepared with Governwise Audit by GrowDaily. This report reflects the evidence reviewed during the audit period. It is practical governance guidance, not legal advice; controls are mapped to the NIST AI Risk Management Framework (AI RMF 1.0) for reference.
        </p>
      </article>
    </div>
  );
}

const TIER_STYLE: Record<Tier, string> = { approved: "border-down/60 bg-down/10 text-down", limited: "border-accent/60 bg-accent/10 text-accent", "not-allowed": "border-up/60 bg-up/10 text-up" };

function Register({ e, update }: { e: Engagement; update: Update }) {
  const patch = (id: string, p: Partial<Tool>) => update((x) => ({ ...x, tools: x.tools.map((t) => (t.id === id ? { ...t, ...p } : t)) }));
  const add = (name: string) => update((x) => ({ ...x, tools: [...x.tools, newTool(name)] }), `AI register: added ${name || "a tool"}.`);
  const unused = COMMON_TOOLS.filter((n) => !e.tools.some((t) => t.name === n));
  return (
    <div className="grid gap-4">
      <p className="text-sm text-muted">List every AI tool the client&apos;s people use, including free tools on personal phones and AI built into existing software. Ratings follow the same fixed rules as the free Governwise kit and feed the AI register and AI policy documents.</p>
      <div className="flex flex-wrap gap-2">
        {unused.map((n) => (
          <button key={n} type="button" onClick={() => add(n)} className={`inline-flex items-center gap-1 rounded-full border border-line bg-raised px-3 py-1.5 text-sm text-soft hover:border-accent/50 ${focus}`}>
            <Plus className="h-3.5 w-3.5" aria-hidden /> {n}
          </button>
        ))}
        <button type="button" onClick={() => add("")} className={`inline-flex items-center gap-1 rounded-full border border-accent/50 px-3 py-1.5 text-sm font-semibold text-accent ${focus}`}>
          <Plus className="h-3.5 w-3.5" aria-hidden /> Another tool
        </button>
      </div>
      {e.tools.map((t) => {
        const r = rateTool(t);
        return (
          <div key={t.id} className="grid gap-3 rounded-xl border border-line bg-panel p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${TIER_STYLE[r.tier]}`}>{TIER_LABEL[r.tier]}</span>
              <button type="button" onClick={() => update((x) => ({ ...x, tools: x.tools.filter((y) => y.id !== t.id) }), `AI register: removed ${t.name || "a tool"}.`)} className={`inline-flex items-center gap-1 text-sm text-muted hover:text-up ${focus}`}>
                <Trash2 className="h-4 w-4" aria-hidden /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Field id={`tn-${t.id}`} text="Tool" value={t.name} onChange={(v) => patch(t.id, { name: v })} />
              <Field id={`tu-${t.id}`} text="Used for" value={t.use} onChange={(v) => patch(t.id, { use: v })} placeholder="e.g. donor letters" />
              <div className="grid gap-1">
                <label htmlFor={`tp-${t.id}`} className={label}>
                  Account
                </label>
                <select id={`tp-${t.id}`} className={input} value={t.plan} onChange={(x) => patch(t.id, { plan: x.target.value as Tool["plan"] })}>
                  {PLANS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-1">
                <label htmlFor={`td-${t.id}`} className={label}>
                  Most sensitive information
                </label>
                <select id={`td-${t.id}`} className={input} value={t.data} onChange={(x) => patch(t.id, { data: x.target.value as Tool["data"] })}>
                  {SENSITIVITY.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-1">
                <label htmlFor={`tt-${t.id}`} className={label}>
                  Training on data off?
                </label>
                <select id={`tt-${t.id}`} className={input} value={t.trainingOff} onChange={(x) => patch(t.id, { trainingOff: x.target.value as Answer })}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="unsure">Not sure</option>
                </select>
              </div>
              <div className="grid content-end gap-1.5 text-sm text-soft">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-[#0b677b]" checked={t.aboutPeople} onChange={(x) => patch(t.id, { aboutPeople: x.target.checked })} /> Decisions about people
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-[#0b677b]" checked={t.publicFacing} onChange={(x) => patch(t.id, { publicFacing: x.target.checked })} /> Public sees its output
                </label>
              </div>
            </div>
            <p className="text-sm text-muted">{r.reasons.join(" ")}</p>
          </div>
        );
      })}
    </div>
  );
}

function Documents({ e, update }: { e: Engagement; update: Update }) {
  const [type, setType] = useState<ArtifactType>("register");
  const [verified, setVerified] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const generated = generate(e, type);
  const text = e.drafts[type] ?? generated;
  const edited = e.drafts[type] !== undefined && e.drafts[type] !== generated;
  const meta = ARTIFACTS.find((a) => a.type === type)!;
  const versions = e.artifacts.filter((a) => a.type === type).sort((a, b) => b.version - a.version);
  const doIssue = async () => {
    if (!e.auditor.trim()) return window.alert("Add your name as the auditor on the Overview tab first, so the document records who issued it.");
    setBusy(true);
    const a = await issue(e, type, text, e.auditor.trim());
    update((x) => ({ ...x, artifacts: [...x.artifacts, a] }), `Issued ${a.title} (SHA-256 ${a.sha256.slice(0, 12)}…).`);
    setBusy(false);
  };
  const verify = async (id: string, content: string, hash: string) => {
    const ok = (await sha256(content)) === hash;
    setVerified((v) => ({ ...v, [id]: ok }));
  };
  return (
    <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav className="grid content-start gap-1.5" aria-label="Documents">
        {ARTIFACTS.map((a) => {
          const n = e.artifacts.filter((x) => x.type === a.type).length;
          return (
            <button key={a.type} type="button" onClick={() => setType(a.type)} className={`rounded-xl border p-3 text-left ${focus} ${type === a.type ? "border-accent/60 bg-accent/[0.06]" : "border-line bg-panel hover:border-[#9fb0c2]"}`}>
              <span className="flex items-center gap-2 font-semibold">
                <FileText className="h-4 w-4 text-accent" aria-hidden /> {a.name}
              </span>
              <span className="text-xs text-muted">{n ? `${n} issued · latest v${Math.max(...e.artifacts.filter((x) => x.type === a.type).map((x) => x.version))}` : "Not issued yet"}</span>
            </button>
          );
        })}
      </nav>
      <div className="grid min-w-0 gap-4">
        <div>
          <h3 className="text-xl font-extrabold">{meta.name}</h3>
          <p className="text-sm text-muted">{meta.blurb} Built from this audit; edit freely, then issue a numbered version. Issued versions are locked and fingerprinted.</p>
        </div>
        <textarea aria-label={`${meta.name} text`} className={`${input} min-h-[420px] font-mono text-[13px] leading-relaxed`} value={text} onChange={(x) => update((y) => ({ ...y, drafts: { ...y.drafts, [type]: x.target.value } }))} />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void doIssue()} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-accent-ink hover:brightness-110 disabled:opacity-60">
            <Fingerprint className="h-4 w-4" aria-hidden /> Issue v{versions.length ? versions[0].version + 1 : 1}
          </button>
          <button type="button" className={btn} onClick={() => download(`${slug(e.client)}-${type}-draft.md`, text, "text/markdown")}>
            <Download className="h-4 w-4" aria-hidden /> Download draft
          </button>
          {type === "register" && (
            <button type="button" className={btn} onClick={() => download(`${slug(e.client)}-ai-register.csv`, registerCsvFor(e), "text/csv")}>
              <Download className="h-4 w-4" aria-hidden /> Register spreadsheet
            </button>
          )}
          {e.drafts[type] !== undefined && (
            <button type="button" className={btn} onClick={() => window.confirm("Replace your edits with freshly generated text from the audit?") && update((y) => { const d = { ...y.drafts }; delete d[type]; return { ...y, drafts: d }; })}>
              <RotateCcw className="h-4 w-4" aria-hidden /> {edited ? "Regenerate from audit" : "Refresh from audit"}
            </button>
          )}
        </div>
        <div>
          <p className={label}>Issued versions</p>
          {versions.length === 0 ? (
            <p className="mt-1 text-sm text-dim">None yet.</p>
          ) : (
            <ul className="mt-2 grid gap-2">
              {versions.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-line bg-panel px-3 py-2 text-sm">
                  <span className="font-bold">v{a.version}</span>
                  <span className="text-soft">{stamp(a.issuedAt)} · {a.issuedBy}</span>
                  <span className="font-mono text-xs text-dim" title={a.sha256}>
                    SHA-256 {a.sha256.slice(0, 16)}…
                  </span>
                  <span className="ml-auto flex gap-2">
                    <button type="button" className={btn} onClick={() => void verify(a.id, a.content, a.sha256)}>
                      {verified[a.id] === undefined ? "Verify" : verified[a.id] ? "Intact" : "Changed!"}
                    </button>
                    <button type="button" className={btn} onClick={() => download(`${slug(a.title)}.md`, issuedFile(a), "text/markdown")}>
                      <Download className="h-4 w-4" aria-hidden /> Download
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
