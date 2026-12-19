/**
 * The two ways to work with Rafael. One source for the home page, the services
 * page and Ivy's offer on /start, so a price is never typed in two places.
 */
export const RETAINERS = [
  {
    id: "fractional",
    name: "Fractional delivery lead",
    terms: "Monthly retainer · 40 hours a month, about 10 a week",
    text: "Your senior delivery leader, part time. I run the weekly sprint and roadmap rhythm, unblock your engineers and vendors, keep the backlog honest and send you a one-page status every Friday.",
    fromUsd: 6000,
    unit: "a month",
  },
  {
    id: "interim",
    name: "Interim launch lead",
    terms: "One project · 60 to 90 days",
    text: "For one stalled AI or software initiative. I come in, set up the team's rhythm and AI guardrails, get it over the finish line and hand it back with a clear way to keep it running.",
    fromUsd: 18000,
    unit: "for the project",
  },
] as const;

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
