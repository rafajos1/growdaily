/**
 * Settings for the intake chat on /start. The model never sees or writes a
 * price: code reads the two retainers from lib/offers.ts and puts them in the offer.
 */
export { RETAINERS } from "../offers";

/** Saved with every run, so a change in behaviour can be traced to the prompt that caused it. */
export const PROMPT_VERSION = "intake-v2";

/** Visitor messages allowed in one chat before it hands over to a person. */
export const MAX_TURNS = 12;

/** Chat messages allowed per visitor per day, across all chats. */
export const DAILY_MESSAGES = 40;

export const MAX_MESSAGE = 600;

/** The name this agent logs under in agent_events, read by the agent monitor. */
export const AGENT_NAME = "Intake chatbot";

/** Optional override, set in Vercel as INTAKE_MODEL. Defaults to the site's model. */
export const intakeModel = () => process.env.INTAKE_MODEL?.trim() || undefined;
