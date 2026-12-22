/** Content for the "Build with GrowDaily" pages: services, the apps as a portfolio, and who we build for. */

import type { Interest } from "../../lib/build/idea";

export interface Service {
  name: string;
  interest: Interest;
  tagline: string;
  includes: string[];
  /** Shown beside the name on the collapsed row: a real price where one is published, otherwise how it is priced. */
  price: string;
  /** True when `price` is a published figure, so it gets the stronger style. */
  priced?: boolean;
  /** A page with more detail, when there is one. */
  href?: string;
}

/** Fixed-scope work, offered alongside the two retainers in lib/offers.ts. */
export const SERVICES: Service[] = [
  {
    name: "Spreadsheet-to-Dashboard Sprint",
    price: "$950 flat",
    priced: true,
    interest: "Spreadsheet-to-Dashboard Sprint",
    tagline: "Stop spending hours every week turning spreadsheets into a report. In 5 business days we turn the exports you already pull into a dashboard of your own numbers that answers questions in plain English, with private details removed first.",
    includes: ["Your key numbers, trend charts and a \"what changed this week\" summary", "Plain-English questions, a tested weekly update and a 1-page AI and data rulebook", "$950 flat, credited toward full AI governance"],
    href: "/build/spreadsheet-to-dashboard-sprint",
  },
  {
    name: "AI plan",
    price: "Quoted up front",
    interest: "AI plan",
    tagline: "We find the few places AI would save your team the most time, and say plainly where it wouldn't.",
    includes: ["Short interviews with your team", "Tool recommendations, often ones you already have", "A one-page plan with next steps"],
    href: "/build/ai-consulting",
  },
  {
    name: "Build workshop",
    price: "Pilot $750 (reg. $2,000)",
    priced: true,
    interest: "AI training",
    tagline: "A hands-on workshop where your team builds its first AI app, on a real problem, with the rules to keep it safe.",
    includes: ["Half a day, live or on Zoom", "Everyone leaves with a working first version", "Pilot price $750 for our first three teams (regular $2,000)"],
    href: "/build/ai-training",
  },
  {
    name: "Guided build",
    price: "Free first call",
    interest: "Guided build",
    tagline: "Build your own AI tool with Rafael guiding you from idea to something that works, the safe way. No coding experience needed.",
    includes: ["A free 20-minute first call to shape the idea", "Paid working sessions, priced up front", "You own the tool and understand how it works"],
  },
  {
    name: "Custom AI app",
    price: "Fixed quote",
    interest: "Build an app",
    tagline: "A small, focused app or website assistant built around how you work. You own it.",
    includes: ["A fixed quote before work starts", "A small first version to try with real people", "Guardrails written with you"],
  },
  {
    name: "AI governance",
    price: "Quoted up front",
    interest: "AI governance",
    tagline: "Know which AI tools your people use and set clear rules, so your team can use AI on your own data with confidence and your leaders can see you're in control.",
    includes: ["An AI register of every tool in use, each rated with reasons", "A tailored AI policy and a short team training", "A simple test for your Claude agent, run before and after changes", "A one-page leadership or board briefing"],
    href: "/build/ai-governance",
  },
  {
    name: "Care plan",
    price: "Monthly fee",
    interest: "Care plan",
    tagline: "We keep your AI app running, up to date and improving, for a simple monthly fee.",
    includes: ["Hosting, monitoring and updates", "Small changes and improvements", "A monthly check-in"],
  },
];

export interface CaseStudy {
  name: string;
  href: string;
  color: string;
  problem: string;
  /** The problem in one short line, for the compact cards on /build. */
  short: string;
  ai: string;
  /** What an organization could build on the same idea. */
  forYou: string;
  /** Shown with a "New · Beta" badge. */
  beta?: boolean;
}

export const CASES: CaseStudy[] = [
  {
    name: "Dashwise",
    href: "/apps/dashwise",
    color: "#a3d35c",
    problem: "Small businesses have the numbers in spreadsheets, but no time or analyst to turn them into decisions.",
    short: "Numbers in spreadsheets, and no time to turn them into decisions.",
    ai: "An AI dashboard for a sample café: key numbers, charts, plain-English insights on what changed, and answers to questions about the data.",
    forYou: "A dashboard built on your own sales, donations or programs data that explains itself every week.",
    beta: true,
  },
  {
    name: "Pilotwise",
    href: "/apps/pilotwise",
    color: "#f2b54b",
    problem: "Most AI pilots never reach production because the problem, data, success measures and path to production were never pinned down.",
    short: "Most AI pilots never reach production.",
    ai: "Turns one AI use case into a pilot-to-production plan: readiness score, go/no-go exit criteria, agile phases, ROAM risks and a sponsor brief.",
    forYou: "Hands-on help framing your AI use cases and running pilots to a clear go or no-go.",
  },
  {
    name: "Spendwise",
    href: "/apps/spendwise",
    color: "#f2b54b",
    problem: "Budgets fail because people only look back at what they spent, when it's too late.",
    short: "Budgets that only look back, when it's too late.",
    ai: "Projects where the month will end at today's pace and spots repeating subscriptions on its own.",
    forYou: "Dashboards that turn your numbers into a plain-English forecast.",
  },
  {
    name: "Habitwise",
    href: "/apps/habitwise",
    color: "#53cfa0",
    problem: "Habit trackers count streaks but never say why a habit keeps slipping.",
    short: "Habit trackers never say why a habit keeps slipping.",
    ai: "A weekly review that reads the pattern (\"Thursdays are hard\") and suggests one small change.",
    forYou: "Programs and coaching tools that give each person a short, personal check-in.",
  },
  {
    name: "Planwise",
    href: "/apps/planwise",
    color: "#5cb8e6",
    problem: "A long to-do list doesn't tell you what to do first or what won't fit today.",
    short: "A long to-do list doesn't tell you what to do first.",
    ai: "Turns a messy brain dump into a realistic, time-blocked plan, most important work first.",
    forYou: "Intake tools that turn messy requests, notes or emails into organized next steps.",
  },
  {
    name: "Mealwise",
    href: "/apps/mealwise",
    color: "#ef7fa8",
    problem: "\"What's for dinner?\" with half a fridge of ingredients and no plan.",
    short: "\"What's for dinner?\" with half a fridge and no plan.",
    ai: "Suggests three meals from what you already have and writes the grocery list for the rest.",
    forYou: "Recommenders that match your products, menu or services to what a customer has and needs.",
  },
  {
    name: "Roomwise",
    href: "/apps/roomwise",
    color: "#4fc7b8",
    problem: "Church calendars live in someone's head or a paper sheet, so rooms get double-booked and requests slip through.",
    short: "Double-booked rooms and requests that slip through.",
    ai: "Turns \"a room for 25 with a projector Tuesday evenings\" into a search across every room and every week, on a map of the building.",
    forYou: "Online room requests with approvals, reminders and calendar sync, built around your building and your people.",
  },
  {
    name: "Quotewise",
    href: "/apps/quotewise",
    color: "#8fb3ff",
    problem: "Owners lose evenings typing up quotes, and slow quotes lose jobs.",
    short: "Slow quotes lose jobs, and typing them up eats evenings.",
    ai: "Turns a plain-English job description into itemized line items at the owner's own rate, ready to send and turn into an invoice.",
    forYou: "Quoting tools with your price list, online acceptance and payments, connected to your accounting software.",
  },
  {
    name: "Cafewise",
    href: "/apps/cafewise",
    color: "#d9965b",
    problem: "Cafés run out of oat milk on busy Saturdays and throw away pastries on slow Tuesdays, and few owners know what each drink really costs.",
    short: "Running out on busy days and throwing food away on slow ones.",
    ai: "Turns quick stock counts into an order list and reviews four weeks of use and waste to suggest better par levels.",
    forYou: "Ordering, costing and stock tools for your business, connected to the systems you already use.",
  },
  {
    name: "Moodwise",
    href: "/apps/moodwise",
    color: "#b48cf2",
    problem: "People rarely notice what actually lifts or drains their week.",
    short: "People rarely notice what lifts or drains their week.",
    ai: "Finds patterns in daily check-ins, using only numbers and tags, never private notes.",
    forYou: "Private, careful check-in tools for care teams, groups and programs.",
  },
  {
    name: "Church library assistant",
    href: "/demo/church-assistant",
    color: "#4fc7b8",
    problem: "Pastors want to offer AI to their church, but only if it teaches what their church teaches.",
    short: "AI for your church that teaches only what your church teaches.",
    ai: "Answers only from one church's sermons, beliefs and information, quotes its source every time, and declines what its library doesn't cover.",
    forYou: "A website or member assistant built on your own content, with your pastors deciding what goes in.",
  },
  {
    name: "Ask",
    href: "/faith/ask",
    color: "#f2b54b",
    problem: "Big questions about God feel awkward to ask a person, and search results are preachy or cluttered.",
    short: "Big questions about God feel awkward to ask a person.",
    ai: "Answers in a warm, honest voice with real passages to read, and points people in crisis to real help.",
    forYou: "An assistant that answers questions in your organization's own voice and beliefs, with clear guardrails.",
  },
  {
    name: "Find a church",
    href: "/faith/church",
    color: "#5cb8e6",
    problem: "Finding a church nearby, and knowing what to expect on a first visit, takes too much digging.",
    short: "Finding a church nearby takes too much digging.",
    ai: "Searches open map data around any town and pairs results with a plain first-visit guide.",
    forYou: "Locators and directories for your locations, partners or services.",
  },
];

export const PROCESS = [
  { title: "A free 20-minute call", text: "Tell me what's stuck. I'll say honestly whether I can help, and if I can't, I'll tell you." },
  { title: "A clear price", text: "Retainers are month to month, and fixed-scope work is quoted up front. No hourly surprises." },
  { title: "Ship it, then hand it back", text: "A steady rhythm, one owner for each piece and a one-page Friday status, until your team runs it themselves." },
];

export const PRINCIPLES = [
  { title: "Your data first", text: "AI is only as good as your data. We look at what you have first, and tell you honestly if it isn't ready yet." },
  { title: "Private by default", text: "Store only what's needed, and keep personal notes away from AI." },
  { title: "AI for one clear job", text: "Each app uses AI where it genuinely helps, and still works without it." },
  { title: "Guardrails first", text: "Clear limits on what the AI will and won't say, written with you." },
  { title: "Plain words", text: "Built for real people on their phones, not for a demo." },
];

export const BUILD_FAQS = [
  { q: "What does a fractional delivery lead do?", a: "A senior delivery leader, part time. I run the weekly sprint and roadmap rhythm, unblock your engineers and vendors, keep the backlog honest and send you a one-page status every Friday. It's month to month." },
  { q: "When does a Pilot Rescue make more sense?", a: "When one AI pilot or data initiative has stalled and you need an answer fast. In two weeks I find what's really blocking it, put one owner on each piece and hand you a go, fix or stop decision with a 30-day plan. It's a $9,500 fixed fee, credited toward a retainer if you continue within 30 days." },
  { q: "What kinds of AI apps do you build?", a: "Small, focused web apps and website assistants: tools that answer questions in your voice, turn messy requests into next steps, recommend the right product or service, or give people a short personal summary. Every app in GrowDaily is an example you can try." },
  { q: "How much does it cost?", a: "The first 20-minute call is free. A two-week Pilot Rescue is a $9,500 fixed fee, and a fractional delivery lead starts at $8,500 a month. Fixed-scope work is priced up front: the Spreadsheet-to-Dashboard Sprint is $950 flat, and guided builds, training, AI plans, apps and care plans are quoted for what you actually need." },
  { q: "Do you offer AI training for teams?", a: "Yes. Hands-on workshops, live or on Zoom, that teach your team to use AI tools well and safely on their own real work, plus a simple AI policy." },
  { q: "Can you look after an app once it's built?", a: "Yes. A care plan covers hosting, monitoring, updates, small changes and a monthly check-in, for a simple monthly fee." },
  { q: "Who owns the app?", a: "You do. We hand over the code and the accounts it runs on, so you're never locked in." },
  { q: "What does the AI cost to run?", a: "Usually a small monthly amount that depends on how many people use it. We design apps to keep it low, and we'll estimate it before you decide." },
  { q: "Will the AI say things we don't agree with?", a: "We write clear instructions and guardrails with you, test them with tricky questions, and design the app so people are pointed to a real person when it matters." },
  { q: "Do we need technical staff?", a: "No. The apps run in a web browser and on phones with nothing to install, and we handle the setup." },
];

export type AudienceSlug = "churches" | "businesses" | "nonprofits";

export interface Audience {
  slug: AudienceSlug;
  label: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  ideas: { title: string; text: string }[];
  /** A ready-made offering shown right under the hero. */
  feature?: { eyebrow: string; title: string; text: string; href: string; label: string };
  demos: string[];
  faqs: { q: string; a: string }[];
}

export const AUDIENCES: Audience[] = [
  {
    slug: "businesses",
    label: "Businesses",
    short: "Get stalled AI and software work shipped with a senior delivery lead, part time, and the few guardrails that keep your data safe.",
    title: "Fractional AI & Agile Delivery Leadership for Businesses · GrowDaily",
    description: "Fractional AI and agile delivery leadership for businesses: a senior delivery lead, part time, to get stalled AI and software work shipped, with clear AI rules and team training built in.",
    h1: "Get your AI and software work shipped",
    intro: "Your developers are busy, the launch date keeps moving and the AI pilot never reached real users. I join your team part time as its senior delivery lead: one owner for each piece, a steady sprint rhythm and the few AI rules you really need, so the work ships and your customer data stays safe.",
    ideas: [
      { title: "A website assistant that knows your business", text: "Answers customer questions from your own hours, services, policies and pricing, and hands off to you for anything else." },
      { title: "Quote and estimate builder", text: "Customers describe the job in their own words; the app asks follow-ups and drafts an estimate for you to approve." },
      { title: "Intake that sorts itself", text: "Messy emails and forms become organized requests with the next step, like Planwise does for a to-do list." },
      { title: "\"What's right for me?\" recommender", text: "Matches customers to the right product, menu item or service, like Mealwise matches meals to a fridge." },
    ],
    demos: ["Pilotwise", "Quotewise", "Roomwise"],
    faqs: [
      { q: "Where should a business start with AI?", a: "With what your team already uses. A quick AI register, a short policy and an hour of training remove most of the risk and help people use AI confidently. Our free AI governance kit gets you started in about 15 minutes." },
      { q: "Will it make things up about my business?", a: "It answers from information you give it, says when it doesn't know, and hands off to you. We test it with real customer questions before launch." },
      { q: "Do I need to change my website?", a: "No. The app can live on its own page or as a small box on your current site." },
      { q: "How long does it take?", a: "We agree on a small first version and a timeline on the free call, so you can try it with real customers quickly and improve from there." },
      { q: "What does it cost to run each month?", a: "Usually a small amount based on use. We estimate it up front and design the app to keep it low." },
    ],
  },
  {
    slug: "nonprofits",
    label: "Nonprofits",
    short: "Technology and AI projects led to the finish, with clear rules that protect donor, client and volunteer information.",
    title: "AI & Technology Delivery Leadership for Nonprofits · GrowDaily",
    description: "Part-time delivery leadership for nonprofit AI and technology projects: clear owners, a plan your board can follow, and AI rules that protect donor, client and volunteer information.",
    h1: "AI and technology projects that actually finish",
    intro: "Nobody on a nonprofit team has spare hours to run a technology project. I lead it part time: clear owners, a simple plan your board can follow and a one-page status every week. Your team holds donor, client and volunteer records people trust you with, so clear AI rules are part of the work, not an extra.",
    ideas: [
      { title: "Volunteer and FAQ assistant", text: "Answers \"When is the next shift? What do I bring?\" from your own information, any time of day." },
      { title: "Intake and referral helper", text: "Helps people describe what they need and points them to the right program or partner nearby, like Find a church does." },
      { title: "Donor thank-you drafts", text: "Drafts warm, specific thank-you notes from a gift and a few details, for your team to review and send." },
      { title: "Report and update summaries", text: "Turns program notes and numbers into a short, plain-English update for your board or donors." },
    ],
    demos: ["Find a church", "Moodwise", "Habitwise"],
    faqs: [
      { q: "Where should a nonprofit start with AI?", a: "With a list of the AI tools staff and volunteers already use, a short AI policy that protects donor and client information, and a one-page briefing for your board. Our free AI governance kit gets you started in about 15 minutes." },
      { q: "How do you keep the people we serve private?", a: "We store only what's needed, keep sensitive notes away from AI, and design access so only your team sees what they should." },
      { q: "Can it work for people who aren't comfortable with technology?", a: "Yes. The apps use plain words, work on any phone, and need no account to start." },
      { q: "Is it affordable on a nonprofit budget?", a: "First versions are deliberately small, with a fixed price after a free call, and running costs designed to stay low." },
      { q: "What if the AI gets something wrong?", a: "Anything important is reviewed by a person before it goes out, and the app makes it easy to reach your team." },
    ],
  },
  {
    slug: "churches",
    label: "Churches & ministries",
    short: "AI tools that speak only from your teaching, led from idea to launch, with a clear church AI policy on the way.",
    title: "AI for Churches, Led With Care · GrowDaily",
    description: "AI for churches and ministries, led from idea to launch by a former pastor: an AI assistant that answers only from your teaching, a clear church AI policy and a trained team.",
    h1: "AI for your church, led with care",
    intro: "I help you choose what to build, lead it to launch and train your team to run it. Churches hold some of the most sensitive information there is: pastoral care notes, prayer requests and giving records. So a clear church AI policy comes with the work, and AI serves your people without putting their trust at risk.",
    ideas: [
      { title: "A church AI assistant", text: "Answers questions only from your sermons, statement of faith and church information, with a source for every answer. Your pastors decide what goes in." },
      { title: "Plan-your-visit helper", text: "Answers \"What should I wear? Is there something for my kids?\" and helps a newcomer plan their first Sunday." },
      { title: "Sermon to small-group guide", text: "Turns this week's sermon notes into discussion questions and a short devotional for groups." },
      { title: "Care and prayer follow-up", text: "Sorts prayer requests and care needs so the right person follows up, with privacy built in." },
    ],
    feature: {
      eyebrow: "New for churches",
      title: "A church AI assistant that speaks only from your teaching",
      text: "It answers from your own sermons, statement of faith and church information, quotes its source every time, and hands everything else to a real person. Built by a former pastor of 14 years.",
      href: "/build/church-ai-assistant",
      label: "See how it works",
    },
    demos: ["Church library assistant", "Roomwise", "Ask"],
    faqs: [
      { q: "Where should a church start with AI?", a: "With a clear church AI policy: which tools are approved, and a firm line that pastoral care notes, prayer requests and giving records stay out of AI tools unless approved. Our free AI governance kit and church AI policy template help you start." },
      { q: "Will an AI assistant say things that don't match our beliefs?", a: "We write its instructions from your statement of faith and with your pastors, test it with hard questions, and have it point people to your staff on anything pastoral or sensitive." },
      { q: "What happens if someone in crisis uses it?", a: "It stops and shows real help first, like the 988 Suicide & Crisis Lifeline and your church's contact, the same way GrowDaily's Ask does." },
      { q: "Can it be added to our existing website?", a: "Yes. It can live on its own page or as a small box on the site you already have." },
      { q: "Is it affordable for a small church?", a: "First versions are deliberately small, with a fixed price agreed after a free call, and running costs designed to stay low." },
    ],
  },
];

/** The apps each audience sees first on /build, with a note where an app is used differently for them. */
export const SHOWCASE: Record<AudienceSlug, { name: string; note?: string }[]> = {
  businesses: [{ name: "Dashwise" }, { name: "Pilotwise" }, { name: "Spendwise" }, { name: "Quotewise" }, { name: "Cafewise" }],
  nonprofits: [{ name: "Dashwise", note: "For donor and program data." }, { name: "Planwise" }, { name: "Habitwise" }, { name: "Moodwise" }],
  churches: [{ name: "Roomwise" }, { name: "Church library assistant" }, { name: "Ask" }, { name: "Find a church" }],
};

export const audienceBySlug = (slug: string) => AUDIENCES.find((a) => a.slug === slug);
export const caseByName = (name: string) => CASES.find((c) => c.name === name)!;

export interface ServicePage {
  slug: "ai-governance" | "spreadsheet-to-dashboard-sprint" | "ai-training" | "ai-consulting";
  interest: Interest;
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { title: string; text: string }[];
  forWho: string[];
  /** What makes this service different, shown after what's included. */
  different?: { title: string; text: string }[];
  /** Hero buttons, when they differ from "Ask for a quote" and "See what we've built". */
  hero?: { primary: string; secondary: { label: string; href: string }; note?: string };
  /** The pain this service solves, shown before what's included. */
  problem?: { title: string; text: string[] };
  /** A day-by-day delivery plan, with what the client does each day. */
  plan?: { day: string; title: string; text: string; you: string }[];
  /** Plain answers on where client files go, who sees them and how long they're kept. */
  dataCare?: { title: string; text: string }[];
  /** Published pricing, when the service has a fixed price. Without a regular price, the price shown is the flat price. */
  price?: { regular?: number; pilot: number; pilotLabel: string; terms: string[]; note?: string; cta?: string };
  faqs: { q: string; a: string }[];
}

/** The Spreadsheet-to-Dashboard Sprint's flat price, and the full AI governance service it counts toward. */
export const SPRINT_PRICE = { flat: 950, governance: 5000, creditDays: 60 };

/** The build workshop's price; shown on the workshop page, the services list and in search results. */
export const WORKSHOP_PRICE = { regular: 2000, pilot: 750 };

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ai-governance",
    interest: "AI governance",
    label: "AI governance",
    title: "AI Governance Consulting for Businesses & Nonprofits · GrowDaily",
    description: "Practical AI governance for businesses and nonprofits of any size: an AI register of the tools your people use, a tailored AI policy, team training and a leadership briefing. Plain English, sized for you.",
    h1: "AI governance that fits how your team really works",
    intro: "Your people are already using AI, often on free personal accounts, with information you'd rather keep in house. AI governance means knowing which tools are in use, setting clear rules for them, and keeping a person responsible for the results. We put that in place with you, in plain English, without slowing your team down.",
    sections: [
      { title: "Find every AI tool in use", text: "Short conversations and a quick survey to build your AI register, including the free tools on personal phones that nobody mentions." },
      { title: "Rate each one, with reasons", text: "Approved, approved with limits, or not allowed, based on the account type, the information that goes in and who sees the results." },
      { title: "A policy people will follow", text: "A short, tailored AI policy: approved tools, what may and may not go in, human review and who to ask. Then a 45-minute session so your team actually knows it." },
      { title: "Harden what's riskiest", text: "Lock down accounts and data, fence in AI agents (least access, a person approves actions, an off-switch), test for prompt injection, and add a call-back rule against voice-clone fraud." },
      { title: "Test your Claude agent", text: "If your team runs a Claude agent, we build a simple eval for it: a set of test cases it runs several times and gets scored on, so you can check it still does the job before and after any change." },
      { title: "Test for bias", text: "Where AI affects people, like hiring, eligibility or care, we run paired tests and compare outcomes across groups, then fix and record what we find." },
      { title: "Clear ownership", text: "A RACI that names who is responsible and accountable for each AI decision, from tool approvals and agent permissions to incidents and audit records." },
      { title: "Brief your leadership", text: "A one-page summary of where you stand, the biggest risks and the next steps, for your leaders or board, plus a review date so it stays current." },
    ],
    different: [
      { title: "Evidence, not opinions", text: "Nothing is marked as met without evidence, and every document is versioned and fingerprinted, so your board, customers or auditors can verify it." },
      { title: "From someone who builds AI", text: "Extensive experience leading complex data platform projects, including enterprise AI, so we harden how AI is really used, not a theory of it." },
      { title: "Your data first", text: "Your AI is only as good as your data, so we check what goes in before we judge what comes out." },
      { title: "Sized for you", text: "Recognized frameworks like the NIST AI Risk Management Framework, translated into plain English and one-page policies people actually follow." },
      { title: "Enable, don't ban", text: "The goal is to launch AI without regret: clear rules that let your team move faster, not slower." },
      { title: "Fast and consistent", text: "A proven method and AI-assisted workflow mean quick turnaround and fixed, up-front pricing." },
    ],
    forWho: ["Owners and executive directors", "Operations and HR leads", "Boards asking \"what's our AI policy?\"", "Churches and ministries with staff and volunteers"],
    faqs: [
      { q: "Who will we work with?", a: "Rafael, who has extensive experience leading complex data platform projects, including enterprise AI, and is trained in Microsoft Enterprise AI Governance. His background is in governance, and he started GrowDaily because organizations often rush AI out the door with serious consequences. His goal: help you launch AI without regret." },
      { q: "We're small. Do we really need AI governance?", a: "If anyone on your team uses AI with work information, yes, but the small version: a list of tools, a short policy and a named person who owns it. Our free Governwise kit gets you started in about 15 minutes." },
      { q: "Will this stop our team from using AI?", a: "No. The goal is the opposite: clear rules let people use AI confidently. Most tools end up approved, some with simple limits." },
      { q: "Is this legal compliance?", a: "It's practical governance, not legal advice. We'll flag areas like health, financial or children's information where you should check with a qualified advisor, and keep your policy easy to update as laws change." },
      { q: "What do we get at the end?", a: "Your AI register, a tailored AI policy, a team training session, a simple eval for your Claude agent if you run one, and a one-page leadership briefing, all yours to keep and update." },
      { q: "How much does AI governance cost?", a: "The first 20-minute call is free. After that it's priced up front, based on the size of your team and how many tools are in use. Want to start smaller? Our $950 Spreadsheet-to-Dashboard Sprint gives you a dashboard of your own numbers and a 1-page AI and data rulebook in 5 business days, and its full price counts toward this service." },
    ],
  },
  {
    slug: "spreadsheet-to-dashboard-sprint",
    interest: "Spreadsheet-to-Dashboard Sprint",
    label: "Spreadsheet-to-Dashboard Sprint",
    title: "Spreadsheet-to-Dashboard Sprint: Your AI Dashboard in 5 Days · $950 · GrowDaily",
    description: "A $950 Spreadsheet-to-Dashboard Sprint for businesses, nonprofits and churches: in 5 business days we turn the CSV and Excel exports you already pull into a plain-English AI dashboard of your own numbers, with private details removed first and a 1-page AI and data rulebook for your team.",
    h1: "Stop spending hours every week turning spreadsheets into a report",
    intro: "In 5 business days, we turn the CSV and Excel exports you already pull into a dashboard of your own numbers that answers questions in plain English. Names and private details come out first, and your team gets simple rules so nobody pastes customer or donor records into free AI accounts.",
    hero: {
      primary: "Book a free CSV teardown",
      secondary: { label: "Try the live Dashwise demo", href: "/apps/dashwise" },
      note: "Free, 20 minutes, and no sales pitch. We look at one of your exports together, using a sample or anonymized file, and tell you honestly whether the sprint fits.",
    },
    problem: {
      title: "You don't need a data analyst or expensive reporting software. You need straight answers from your numbers.",
      text: [
        "Every week or month, someone exports files from QuickBooks, Stripe, Square or your donor system, fixes broken columns and stitches charts together for a leadership or board meeting.",
        "Meanwhile, people paste sensitive customer, financial or donor spreadsheets into free AI accounts just to get help with a formula, and nobody has time to stop it.",
      ],
    },
    sections: [
      { title: "Your own dashboard, like Dashwise", text: "Your key numbers compared with last week, clean trend charts, a short \"what changed this week\" summary and a box where you ask questions in plain English, like \"Which donors lapsed this quarter?\" It works the way our Dashwise demo does on a sample café's numbers, built on yours." },
      { title: "A simple weekly update", text: "Next week, add the same exports the same way and the dashboard updates. We test it with a second week's file before handoff, so there are no fragile macros and no expensive reporting software." },
      { title: "Your data, de-identified first", text: "You take names, emails and customer or donor IDs out of your exports before you send them. We check each file with you and mask anything left before any AI tool sees it." },
      { title: "A 1-page AI and data rulebook", text: "Plain rules for your team, written for the tools you actually use: which ones are fine for which data, what never goes in, and who to ask." },
      { title: "One round of changes", text: "On day 3 you see a short video of the dashboard with your numbers. Tell us what to change, and we make one round of changes on day 4." },
      { title: "A 30-minute handoff, recorded", text: "We walk your owner or operations lead through the weekly update and asking questions, then send the recording so anyone on your team can do it without calling IT." },
    ],
    forWho: ["Owners and operations leads", "Nonprofit finance and development leads", "Church administrators", "Anyone who rebuilds the same report every week"],
    plan: [
      { day: "Day 1", title: "Your files and your questions", text: "We read your 2 or 3 exports, check that private details are out, tidy the columns and agree on the 5 questions you ask every week.", you: "Send the exports and your 5 questions (15 minutes)" },
      { day: "Day 2", title: "The dashboard", text: "We build your dashboard: your key numbers, the trend charts, the \"what changed\" summary and the question box.", you: "Nothing" },
      { day: "Day 3", title: "Rulebook and preview", text: "We write your 1-page AI and data rulebook and send a 5-minute video of the dashboard with your numbers.", you: "Watch the video and reply with changes (10 minutes)" },
      { day: "Day 4", title: "Changes and update test", text: "We make your round of changes and test the weekly update with a second week's export.", you: "Send a second week's export (5 minutes)" },
      { day: "Day 5", title: "Handoff", text: "A 30-minute call to walk through the weekly update and asking questions. You get the recording, the links and the rulebook.", you: "Join the 30-minute call" },
    ],
    dataCare: [
      { title: "Who sees your files", text: "Rafael, and the people on your team you name. Nobody else, and nothing is shared or sold." },
      { title: "What goes to AI", text: "Only de-identified numbers. Plain-English questions are answered by Anthropic's Claude, through its business API, from those numbers alone." },
      { title: "Where your dashboard lives", text: "In a private workspace only your team can open. We agree in writing where it runs, ours or your own account, before we start." },
      { title: "How long we keep it", text: "The exports you send are deleted within 30 days of handoff. The numbers behind your dashboard stay only while you use it, and are deleted whenever you ask." },
    ],
    price: {
      pilot: SPRINT_PRICE.flat,
      pilotLabel: "One flat price",
      note: "Per organization, not per person. Paid up front, or half at kickoff and half before handoff.",
      cta: "Ask about the sprint",
      terms: [
        "5 business days from kickoff to handoff, and about an hour of your team's time",
        "Up to 3 spreadsheet or CSV exports and up to 6 key numbers or charts",
        "Your 1-page AI and data rulebook and a recorded 30-minute handoff",
        `Book our full AI governance service within ${SPRINT_PRICE.creditDays} days and the whole $${SPRINT_PRICE.flat.toLocaleString("en-US")} comes off its $${SPRINT_PRICE.governance.toLocaleString("en-US")} price`,
        "Not included, and quoted separately: live links into other systems, more than 3 data sources, or cleaning more than 24 months of old files",
      ],
    },
    faqs: [
      { q: "Who is the sprint for?", a: "Businesses, nonprofits and churches that already pull the same exports every week or month and turn them into a report by hand, and want answers without hiring a data analyst." },
      { q: "What do we get at the end?", a: "Your own dashboard with your key numbers, trend charts, a \"what changed this week\" summary and plain-English questions, a tested weekly update, a 1-page AI and data rulebook and a recorded 30-minute handoff." },
      { q: "How much of our time does it take?", a: "About an hour across the week: 15 minutes to send your exports and questions, 10 minutes to review a short video, 5 minutes to send a second week's file, and the 30-minute handoff." },
      { q: "Where do our files go, and who sees them?", a: "Only Rafael and the people you name see them. Names and IDs come out before anything reaches AI, the exports you send are deleted within 30 days of handoff, and the numbers behind your dashboard are deleted whenever you ask." },
      { q: "Can we see how it works first?", a: "Yes. Try the live Dashwise demo on a sample café's numbers, or book a free 20-minute CSV teardown: we look at one of your exports together, using a sample or anonymized file, with no sales pitch, and tell you honestly whether the sprint fits." },
      { q: "How much does it cost?", a: "$950 flat, per organization. If you book our full AI governance service within 60 days, the whole $950 comes off its $5,000 price." },
      { q: "Who will we work with?", a: "Rafael, who has been in technology leadership since 2003 and has spent about six years leading AI and cloud data platform work for large organizations, including Databricks modernization for a healthcare client whose program grew from 1 to 14 agile teams." },
    ],
  },
  {
    slug: "ai-training",
    interest: "AI training",
    label: "AI training",
    title: "AI Training Workshop: Build Your First AI App · GrowDaily",
    description: "A hands-on AI training workshop for business and nonprofit teams: build a working AI app on your own real problem, safely. No coding needed. Live or on Zoom.",
    h1: "Build your first AI app, safely, in one workshop",
    intro: "Your team knows exactly which tools it wishes it had. In this hands-on workshop, they build one: a working first version of a small app for a real problem of yours, built with AI and no coding experience. Along the way they learn what AI is good at, where it makes mistakes, and the simple rules that keep your data safe.",
    sections: [
      { title: "Pick a real problem", text: "Before the day, we choose one problem worth solving together: a tracker, an intake form, a FAQ assistant, or a spreadsheet nobody reads turned into an AI dashboard like our Dashwise demo." },
      { title: "Build it together", text: "Your team describes what they need, builds a first version with AI, tests it on real examples and improves it. Everyone leaves having built something that works." },
      { title: "Safe from day one", text: "Business accounts, what information may go in, who checks the results and who owns the app, with a simple AI policy your team can adopt." },
      { title: "Everyday AI, done right", text: "The same habits make emails, meeting notes and summaries faster, and people learn how to check AI's work." },
      { title: "Keep going", text: "A short guide to building the next app on your own, and an easy way to ask questions or book a guided session after the workshop." },
    ],
    forWho: ["Staff teams and departments", "Leadership and boards", "Volunteers", "Owners and office teams"],
    price: {
      ...WORKSHOP_PRICE,
      pilotLabel: "Pilot price for our first three teams",
      terms: [
        "Half a day, for up to 12 people, on Zoom or in person locally",
        "Includes a planning call to pick your problem, and a follow-up guide",
        "In return, a short testimonial and permission to describe what you built (nothing confidential)",
        "Your team uses its own AI accounts; we'll help you pick the right business plan",
      ],
    },
    faqs: [
      { q: "Do people need any experience with AI or coding?", a: "No. We start from the beginning and build in plain English. People who already use AI still pick up new skills." },
      { q: "What kind of app can we build in a workshop?", a: "A small, focused first version: a tracker, a form that sorts requests, an assistant that answers questions from your own documents, or a tool that drafts a routine report. We agree on it with you beforehand so it fits the time." },
      { q: "Which AI tools do you teach?", a: "Whichever your team has or would use, such as ChatGPT, Claude, Copilot or Gemini. The habits work across all of them." },
      { q: "How do you keep what we build safe?", a: "We build on business accounts, agree what information may go in, keep a person reviewing anything important, and give you a simple AI policy. For more, our AI governance service covers every AI tool your team uses." },
      { q: "Can it be done on Zoom?", a: "Yes. Workshops work live or on Zoom, and we can record it for people who can't attend." },
      { q: "How much does the workshop cost?", a: "The half-day build workshop is $2,000 for up to 12 people. Our first three teams get a pilot price of $750, in exchange for a short testimonial. Longer or custom training is quoted up front." },
    ],
  },
  {
    slug: "ai-consulting",
    interest: "AI plan",
    label: "AI consulting",
    title: "AI Consulting for Businesses & Nonprofits · GrowDaily",
    description: "Practical AI consulting for businesses and nonprofits of any size: we find where AI would save your team the most time, recommend tools you may already have, and write a clear one-page AI plan.",
    h1: "AI consulting that starts with your work, not the hype",
    intro: "You don't need an AI strategy deck. You need to know the few places AI would actually save your team time, which tools to use, and what to leave alone. Our AI plan answers exactly that, in plain words.",
    sections: [
      { title: "Listen first", text: "Short conversations with the people doing the work, to find the repetitive, time-consuming tasks." },
      { title: "Pick the right tool", text: "Often it's a tool you already pay for, used better. Sometimes it's a small custom app. Sometimes it's not AI at all." },
      { title: "Weigh the risks", text: "Privacy, accuracy and what still needs a person, for each recommendation." },
      { title: "A one-page plan", text: "The top opportunities, what to do first, and what it would take, ready to act on with or without us." },
    ],
    forWho: ["Owners and directors", "Operations and admin teams", "Programs and services", "Anyone told to \"figure out AI\""],
    faqs: [
      { q: "Will you just try to sell us a custom app?", a: "No. Many recommendations use tools you already have. If a custom app would help, we'll say so, and you can build it with us or anyone else." },
      { q: "What do we get at the end?", a: "A short, plain-English plan: the top opportunities, which tools to use, the risks, and the first steps." },
      { q: "How much of our time does it take?", a: "A few short conversations with the right people. We do the rest." },
      { q: "How much does AI consulting cost?", a: "Ask for a quote. It depends on the size of your team and how many areas we look at." },
    ],
  },
];
