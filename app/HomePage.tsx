import Image from "next/image";
import Link from "next/link";
import { RETAINERS, usd } from "../lib/offers";
import { SiteFooter, SiteHeader, START } from "./build/parts";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const btn = `inline-flex items-center justify-center rounded-[7px] bg-navy font-semibold text-white transition hover:bg-navy-hover ${focus}`;
const ghost = `inline-flex items-center justify-center rounded-[7px] border-[1.5px] border-navy font-semibold text-navy transition hover:bg-[#e4ebf1] ${focus}`;
const gutter = "px-[max(5vw,16px)]";
const wrap = "mx-auto max-w-[1240px]";
const h2 = "text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.08]";

const FRAMEWORK = [
  {
    title: "1. Strategic alignment & AI governance",
    text: "Agree what ships first, who owns it and the few guardrails your AI really needs. No 40-page policy.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0f1b2d" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="5" cy="18" r="2.2" />
        <circle cx="19" cy="18" r="2.2" />
        <path d="M12 7.5v4M5 15.5v-2h14v2M12 11.5v2" />
      </svg>
    ),
  },
  {
    title: "2. Scaled agile & release execution",
    text: "Two-week sprints, one owner for each piece, a clean Jira or Azure DevOps board and a one-page Friday status for you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0f1b2d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M17 8a6 6 0 1 0 1 6" />
        <path d="M18 4v4h-4" />
        <path d="M13 19h7M17 16l3 3-3 3" />
      </svg>
    ),
  },
  {
    title: "3. AI-augmented delivery & metrics",
    text: "Agents that help groom the backlog and flag risk early, plus a few numbers that show whether the launch is on track.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0f1b2d" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        <text x="12" y="14.3" fontSize="6" fontFamily="inherit" fontWeight="700" fill="#0f1b2d" stroke="none" textAnchor="middle">
          AI
        </text>
      </svg>
    ),
  },
];

const FAMILIAR = [
  "Your AI pilot worked in the demo and never reached real users.",
  "The launch date keeps moving and nobody can say why.",
  "Scope grows every week. The budget doesn't.",
  "Your developers are busy, but no one owns the finish line.",
  "Your vendor and your team point at each other when things slip.",
  "You're the founder, and you've become the project manager by default.",
];

const COMPARE: { row: string; me: string; hire: string; agency: string }[] = [
  { row: "Cost", me: "From $8,500 a month", hire: "About $206K a year in base pay, plus benefits", agency: "Often $150 to $300 an hour" },
  { row: "Commitment", me: "Month to month", hire: "Permanent headcount", agency: "Fixed contract" },
  { row: "Who leads", me: "A director who has run multi-million-dollar programs", hire: "Whoever you can recruit", agency: "Often a junior PM on their side" },
  { row: "Your team after", me: "Runs it themselves", hire: "Depends on that one person", agency: "Often stays dependent on them" },
];

const PROOF = [
  { stat: "1 to 14", text: "Agile pods scaled on a major healthcare system's data mesh and Databricks modernization at Blueprint Technologies." },
  { stat: "1 to 6", text: "Delivery pods grown as Director of Technical Delivery at a leading clean energy company." },
  { stat: "4 to ~30", text: "Users of Optimus, the Azure DevOps agile agent on MCP that I built." },
];

/** The home page, built from the December 2026 homepage mockup. Pain first: hero, "Sound familiar?", offers, comparison, then how I work and track record. */
export function HomePage() {
  return (
    <div className="text-[17px] leading-[1.55]">
      <SiteHeader home />

      <main>
        <section id="top" className={`${gutter} py-[clamp(36px,5vw,72px)]`}>
          <div className={`${wrap} flex flex-wrap items-center gap-10`}>
            <div className="flex flex-[1_1_440px] flex-col gap-6">
              <h1 className="text-[clamp(44px,5.6vw,68px)] font-extrabold leading-[1.08]">
                Your AI or data modernization is stuck.
                <br />
                I&apos;ll launch it.
              </h1>
              <p className="max-w-[30em] text-xl text-soft">Senior delivery leadership, part-time, with practical guardrails, for a fraction of a full-time hire.</p>
              <div className="flex flex-wrap gap-3.5">
                <Link href={START} className={`${btn} min-h-[52px] px-[22px]`}>
                  Schedule an intro
                </Link>
                <a href="#framework" className={`${ghost} min-h-[52px] px-[22px]`}>
                  Explore the framework
                </a>
              </div>
              <p className="text-sm text-muted">Rafael Abreu · Director of Technical Delivery · SAFe 6 Enterprise Leadership · Microsoft 365 Copilot and Claude</p>
            </div>
            <div className="mx-auto max-w-[480px] flex-[1_1_340px]">
              <svg viewBox="0 0 400 440" className="block h-auto w-full" role="img" aria-label="Three stacked layers: Strategy and Governance on top, Scaled Agile Execution in the middle, AI Delivery Engine at the base">
                <g stroke="#19a7c2" strokeWidth="1.5" strokeLinejoin="round">
                  <polygon points="40,330 200,410 200,428 40,348" fill="#0a1422" />
                  <polygon points="200,410 360,330 360,348 200,428" fill="#13223a" />
                  <polygon points="200,250 360,330 200,410 40,330" fill="#0f1b2d" />
                  <polygon points="60,230 200,300 200,318 60,248" fill="#148da5" />
                  <polygon points="200,300 340,230 340,248 200,318" fill="#19a7c2" />
                  <polygon points="200,160 340,230 200,300 60,230" fill="#5d6c82" />
                  <polygon points="90,130 200,185 200,201 90,146" fill="#2a384f" />
                  <polygon points="200,185 310,130 310,146 200,201" fill="#344460" />
                  <polygon points="200,75 310,130 200,185 90,130" fill="#3b4b66" />
                </g>
                <g fill="#fff" fontSize="17" fontWeight="600" textAnchor="middle">
                  <text x="200" y="125">Strategy &amp;</text>
                  <text x="200" y="146">Governance</text>
                  <text x="200" y="226">Scaled Agile</text>
                  <text x="200" y="247">Execution</text>
                  <text x="200" y="353">AI Delivery</text>
                  <text x="200" y="374">Engine</text>
                </g>
              </svg>
            </div>
          </div>
        </section>

        <section aria-labelledby="familiar-heading" className={`${gutter} bg-navy py-[clamp(40px,6vw,88px)] text-[#e6edf3]`}>
          <div className={`${wrap} flex flex-wrap gap-10`}>
            <div className="flex-[1_1_300px]">
              <h2 id="familiar-heading" className={`${h2} text-white`}>
                Sound familiar?
              </h2>
              <p className="mt-4 max-w-[24em] text-navy-soft">None of this means your team is weak. It means nobody owns getting it shipped. That&apos;s what I fix.</p>
            </div>
            <ul className="grid flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-9">
              {FAMILIAR.map((x) => (
                <li key={x} className="border-t border-navy-line py-4">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="retainers" aria-labelledby="retainers-heading" className={`${gutter} scroll-mt-6 py-[clamp(40px,6vw,88px)]`}>
          <div className={wrap}>
            <h2 id="retainers-heading" className={h2}>
              Two ways to work together
            </h2>
            <p className="mt-4 max-w-[38em] text-soft">&ldquo;Fractional&rdquo; means a part-time senior leader, month to month. You get the experience without the full-time hire.</p>
            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
              {RETAINERS.map((r) => (
                <div key={r.id} className="flex flex-col gap-3.5 rounded-xl border border-line bg-panel p-8">
                  <h3 className="text-[26px] font-bold leading-[1.1]">{r.name}</h3>
                  <p className="text-[15px] font-semibold text-accent">{r.terms}</p>
                  <p className="text-soft">{r.text}</p>
                  <p className="mt-auto pt-2 text-3xl font-extrabold">
                    {r.from ? "From " : ""}
                    {usd(r.fromUsd)} <span className="text-[15px] font-normal text-muted">{r.unit}</span>
                  </p>
                  <Link href={START} className={`${btn} min-h-[52px] px-5 text-center`}>
                    Book consultation
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="compare-heading" className={`${gutter} pb-[clamp(48px,6vw,88px)]`}>
          <div className={wrap}>
            <h2 id="compare-heading" className={`${h2} max-w-[18em]`}>
              Why fractional beats a hire or an agency
            </h2>
            <div className="mt-7 overflow-x-auto rounded-xl border border-line bg-panel" tabIndex={0} role="region" aria-labelledby="compare-heading">
              <table className="w-full min-w-[620px] border-separate border-spacing-0 text-left text-base [&_td]:border-b [&_td]:border-line [&_td]:px-3 [&_td]:py-3.5 [&_td]:align-top [&_th]:border-b [&_th]:border-line [&_th]:px-3 [&_th]:py-3.5 [&_th]:align-top [&_tr:last-child_td]:border-b-0 [&_tr:last-child_th]:border-b-0">
                <thead>
                  <tr>
                    <td className="w-[22%]" />
                    <th scope="col" className="w-[26%] bg-navy font-bold text-white">
                      Fractional (me)
                    </th>
                    <th scope="col" className="w-[26%] font-bold">
                      Full-time hire
                    </th>
                    <th scope="col" className="w-[26%] font-bold">
                      Agency
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((c) => (
                    <tr key={c.row}>
                      <th scope="row" className="font-medium text-muted">
                        {c.row}
                      </th>
                      <td className="bg-teal-tint font-semibold">{c.me}</td>
                      <td>{c.hire}</td>
                      <td>{c.agency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="framework" aria-labelledby="framework-heading" className={`${gutter} scroll-mt-6 pb-[clamp(48px,6vw,88px)] pt-[clamp(28px,4vw,56px)]`}>
          <div className={wrap}>
            <h2 id="framework-heading" className="text-[clamp(28px,3vw,38px)] font-bold leading-[1.08]">
              How I work
            </h2>
            <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
              {FRAMEWORK.map((f) => (
                <div key={f.title} className="flex flex-col gap-3.5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[7px] bg-raised">{f.icon}</div>
                  <div className="flex-1 rounded-[7px] border border-line bg-panel p-[22px]">
                    <h3 className="text-xl font-semibold leading-[1.15]">{f.title}</h3>
                    <p className="mt-2.5 text-base text-soft">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className={`${gutter} scroll-mt-6 bg-navy py-[clamp(40px,6vw,88px)] text-[#e6edf3]`}>
          <div className={`${wrap} flex flex-wrap items-start gap-10`}>
            <Image
              src="/rafael-abreu-portrait.jpg"
              alt="Rafael Abreu, founder of GrowDaily"
              width={1000}
              height={1500}
              sizes="300px"
              className="aspect-[4/5] w-[300px] max-w-full flex-[0_1_300px] rounded-xl bg-[#22324b] object-cover object-[50%_22%]"
            />
            <div className="flex-[1_1_480px]">
              <h2 id="about-heading" className={`${h2} max-w-[16em] text-white`}>
                I&apos;ve done this at scale. Now I do it for you.
              </h2>
              <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-7">
                {PROOF.map((p) => (
                  <div key={p.stat}>
                    <p className="text-[46px] font-extrabold leading-none text-teal-bright">{p.stat}</p>
                    <p className="mt-2.5 text-base text-navy-soft">{p.text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-7 text-base font-semibold text-white">SAFe 6 certified (Enterprise Leadership) · Trained on Microsoft 365 Copilot, Claude and Databricks GenAI · AI agents taken from pilot to production at enterprise scale</p>
              <p className="mt-5 max-w-[44em] text-navy-soft">Technology leader since 2000. I&apos;ve worked with CEOs, CTOs and CIOs on multi-million-dollar programs. Bilingual in English and Spanish.</p>
            </div>
          </div>
        </section>

        <section id="book" aria-labelledby="book-heading" className={`${gutter} py-[clamp(48px,7vw,104px)] text-center`}>
          <h2 id="book-heading" className="mx-auto max-w-[16em] text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.08]">
            Tell me what&apos;s stuck. You&apos;ll know quickly if I can help.
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link href={START} className={`${btn} min-h-14 px-7`}>
              Book a free 20-minute call
            </Link>
          </div>
          <p className="mt-3.5 text-sm text-muted">A few quick questions with Ivy, my intake assistant, then I reply to find a time. No pitch deck, no pressure.</p>
        </section>
      </main>

      <div className={gutter}>
        <SiteFooter home />
      </div>
    </div>
  );
}
