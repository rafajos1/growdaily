/**
 * The two ways to work with Rafael: the two-week Pilot Rescue first, then the monthly retainer. One source for the home page, the services
 * page and Ivy's offer on /start, so a price is never typed in two places.
 */
export const RETAINERS = [
  {
    id: "rescue",
    name: "Pilot Rescue",
    terms: "One stalled initiative · two weeks · fixed fee",
    text: "For one AI pilot or data initiative that has stalled. In two weeks I find what's really blocking it, put one owner on each piece and hand you a clear go, fix or stop decision with a 30-day plan to get it into production. Continue on a retainer within 30 days and the fee is credited toward it.",
    fromUsd: 9500,
    from: false,
    unit: "fixed fee",
  },
  {
    id: "fractional",
    name: "Fractional delivery lead",
    terms: "Monthly retainer · month to month",
    text: "Your senior delivery leader, part time. I run the weekly sprint and roadmap rhythm, unblock your engineers and vendors, keep the backlog honest and send you a one-page status every Friday.",
    fromUsd: 8500,
    from: true,
    unit: "a month",
  },
] as const;

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
