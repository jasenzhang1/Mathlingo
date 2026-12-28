import { describeFunctionError } from "../functionErrors";
import { supabase } from "../supabase";

/**
 * Question sites found by the weekly scout, and a developer's verdict on each.
 * Read and written through the `question-scout` Edge Function; the state lives
 * in `scout/*.json` on the repo's `question-scout` branch. See `scout.md`.
 */

export interface ScoutLead {
  /** "Instagram", "Reddit", "Web search", … */
  platform: string;
  /** The account, thread or page, e.g. "@quant_prof". */
  label: string;
  /** null for a plain web search, which has no page of its own. */
  url: string | null;
}

/** How much of the site can be read without an account or payment. */
export type ScoutAccess = "open" | "partial" | "account" | "paid" | "unknown";

export interface ScoutImport {
  status: "running" | "done" | "blocked";
  /** Questions seen on the site so far, and what became of them. */
  found: number;
  added: number;
  duplicate: number;
  skipped: number;
  /** Why it is blocked, or what was skipped. */
  note?: string;
}

export interface ScoutSource {
  id: string;
  name: string;
  url: string;
  summary: string;
  foundVia: ScoutLead[];
  access: ScoutAccess;
  /** As the site claims it; null when it doesn't say. */
  questionCount: number | null;
  topics: string[];
  /** What its terms say about copying, in the agent's words. */
  terms: { url: string | null; note: string };
  concerns: string[];
  recommendation: "certify" | "reject" | "unsure";
  reason: string;
  /** False when the agent only saw search results, never the site itself. */
  visited: boolean;
  firstSeen: string;
  lastChecked: string;
  import?: ScoutImport;
}

export interface ScoutRun {
  at: string;
  found: string[];
  note: string;
}

export interface ScoutVerdict {
  status: "certified" | "rejected";
  note: string;
  at: string;
}

export interface ScoutState {
  runs: ScoutRun[];
  sources: ScoutSource[];
  verdicts: Record<string, ScoutVerdict>;
  /** GitHub page for reviewing imported questions not yet on main; null when there are none. */
  importUrl: string | null;
}

type Result<T> = { ok: true; value: T } | { ok: false; message: string };

async function call<T>(body: Record<string, unknown>): Promise<Result<T>> {
  const { data, error } = await supabase.functions.invoke<T>("question-scout", { body });
  if (error) {
    const failure = await describeFunctionError(error);
    return {
      ok: false,
      message:
        failure.reason === "unavailable"
          ? "The question-scout function can't be reached. If it isn't deployed yet, run ./supabase/deploy.sh YOUR_PROJECT_REF question-scout."
          : failure.message,
    };
  }
  return data ? { ok: true, value: data } : { ok: false, message: "The scout returned nothing." };
}

export const loadScout = () => call<ScoutState>({ action: "list" });

/** `status: null` withdraws the verdict and puts the site back in review. */
export const setScoutVerdict = (id: string, status: ScoutVerdict["status"] | null, note = "") =>
  call<{ verdicts: Record<string, ScoutVerdict> }>({ action: "verdict", id, status, note });
