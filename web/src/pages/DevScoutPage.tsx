import { useEffect, useState, type ReactNode } from "react";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { useAuth } from "../lib/auth/useAuth";
import { useIsDeveloper } from "../lib/dev/devAuth";
import {
  loadScout,
  setScoutVerdict,
  type ScoutAccess,
  type ScoutSource,
  type ScoutState,
  type ScoutVerdict,
} from "../lib/dev/questionScout";

type Tab = "review" | "certified" | "rejected";

const TABS: { id: Tab; label: string; empty: string }[] = [
  { id: "review", label: "To review", empty: "Nothing to review. The scout looks for new sites once a week." },
  { id: "certified", label: "Certified", empty: "No certified sites yet." },
  { id: "rejected", label: "Rejected", empty: "No rejected sites." },
];

const ACCESS: Record<ScoutAccess, string> = {
  open: "Open to read",
  partial: "Partly open",
  account: "Needs an account",
  paid: "Paid",
  unknown: "Access not checked",
};

const RECOMMENDATION = { certify: "Looks valid", reject: "Looks unsuitable", unsure: "Not sure" };

/** Question sites the weekly scout found, for a developer to certify or reject. */
export function DevScoutPage() {
  const { user, loading } = useAuth();
  const isDeveloper = useIsDeveloper();
  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Nav />
      <main className="mx-auto max-w-5xl px-6 py-10">
        {loading ? null : !user || !isDeveloper ? (
          <p className="font-body text-[var(--ink-soft)]">This page is for Mathlingo developers.</p>
        ) : (
          <Scout />
        )}
      </main>
      <Footer />
    </div>
  );
}

function Scout() {
  const [state, setState] = useState<ScoutState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("review");
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void loadScout().then((r) => {
      if (cancelled) return;
      if (r.ok) setState(r.value);
      else setError(r.message);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function decide(id: string, status: ScoutVerdict["status"] | null, note = "") {
    setSaving(id);
    setError(null);
    const r = await setScoutVerdict(id, status, note);
    setSaving(null);
    if (r.ok) setState((cur) => cur && { ...cur, verdicts: r.value.verdicts });
    else setError(r.message);
  }

  const tabOf = (s: ScoutSource): Tab => state?.verdicts[s.id]?.status ?? "review";
  const shown = state?.sources.filter((s) => tabOf(s) === tab);
  const lastRun = state?.runs.at(-1);

  return (
    <div className="font-body">
      <h1 className="font-display text-3xl text-[var(--ink)]">Question scout</h1>
      <p className="mt-1 max-w-3xl text-sm text-[var(--ink-soft)]">
        Quant interview question sites found on the web and social media. Certify a site and the importer works through its
        questions a batch a day, checking each for duplicates and solving it again before adding it.
      </p>
      {lastRun && (
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Last scouted {new Date(lastRun.at).toLocaleDateString()}: {lastRun.found.length} new. {lastRun.note}
        </p>
      )}
      {state?.importUrl && (
        <p className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--ink)]">
          Imported questions are waiting for you.{" "}
          <a href={state.importUrl} target="_blank" rel="noreferrer" className="font-medium text-[var(--accent)] hover:underline">
            Review them on GitHub
          </a>{" "}
          and merge to add them to the bank.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`rounded-full border px-3 py-1 ${tab === t.id ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--line)] text-[var(--ink-soft)]"}`}
          >
            {t.label}
            {state ? ` · ${state.sources.filter((s) => tabOf(s) === t.id).length}` : ""}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-4 space-y-4">
        {!shown ? (
          !error && <div className="h-24 animate-pulse rounded-2xl bg-[var(--panel)]" />
        ) : shown.length === 0 ? (
          <p className="text-sm text-[var(--ink-soft)]">{TABS.find((t) => t.id === tab)?.empty}</p>
        ) : (
          shown.map((s) => (
            <SourceCard
              key={s.id}
              source={s}
              verdict={state?.verdicts[s.id]}
              busy={saving !== null}
              onDecide={(status, note) => void decide(s.id, status, note)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function SourceCard({
  source: s,
  verdict,
  busy,
  onDecide,
}: {
  source: ScoutSource;
  verdict?: ScoutVerdict;
  busy: boolean;
  onDecide: (status: ScoutVerdict["status"] | null, note?: string) => void;
}) {
  const [note, setNote] = useState("");
  return (
    <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-lg font-medium text-[var(--ink)]">
          <SafeLink href={s.url}>{s.name}</SafeLink>
        </h2>
        <span className="text-xs text-[var(--ink-soft)]">
          {ACCESS[s.access]}
          {s.questionCount !== null && ` · claims ${s.questionCount.toLocaleString()} questions`}
        </span>
      </div>
      <p className="mt-1 text-sm text-[var(--ink)]">{s.summary}</p>

      <dl className="mt-4 space-y-1.5 text-sm">
        <Fact label="Scout says">
          <span className="font-medium">{RECOMMENDATION[s.recommendation]}.</span> {s.reason}
          {!s.visited && <span className="text-[var(--ink-soft)]"> Judged from search results only; the site was not opened.</span>}
        </Fact>
        {s.concerns.length > 0 && <Fact label="Watch for">{s.concerns.join(" ")}</Fact>}
        <Fact label="Terms">
          {s.terms.note} {s.terms.url && <SafeLink href={s.terms.url}>Read them</SafeLink>}
        </Fact>
        {s.topics.length > 0 && <Fact label="Topics">{s.topics.join(", ")}</Fact>}
        <Fact label="Found via">
          {s.foundVia.map((f, i) => (
            <span key={i}>
              {i > 0 && ", "}
              {f.platform}: {f.url ? <SafeLink href={f.url}>{f.label}</SafeLink> : f.label}
            </span>
          ))}
        </Fact>
        {verdict?.note && <Fact label="Your note">{verdict.note}</Fact>}
        {verdict?.status === "certified" && <Fact label="Import">{importText(s)}</Fact>}
      </dl>

      {verdict ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => onDecide(null)}
          className="mt-4 rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] hover:border-[var(--accent)] disabled:opacity-50"
        >
          Move back to review
        </button>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={1000}
            aria-label={`Note for the importer about ${s.name}`}
            placeholder="Note for the importer (optional), e.g. probability only"
            className="min-w-0 flex-1 basis-64 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-sm text-[var(--ink)]"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => onDecide("certified", note)}
            className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-white disabled:opacity-50"
          >
            Certify and import
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => onDecide("rejected", note)}
            className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] hover:border-[var(--accent)] disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      )}
    </article>
  );
}

function importText({ import: i }: ScoutSource): string {
  if (!i) return "Queued for the next daily import.";
  const counts = `${i.found} checked: ${i.added} added, ${i.duplicate} already in the bank, ${i.skipped} skipped.`;
  const lead = { running: "In progress.", done: "Finished.", blocked: "Blocked." }[i.status];
  return [lead, counts, i.note].filter(Boolean).join(" ");
}

/** Scouted URLs come from the open web, so only http(s) ones become links. */
function SafeLink({ href, children }: { href: string; children: ReactNode }) {
  if (!/^https?:\/\//i.test(href)) return <>{children}</>;
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="text-[var(--accent)] hover:underline">
      {children}
    </a>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3">
      <dt className="text-[var(--ink-soft)]">{label}</dt>
      <dd className="min-w-0 break-words text-[var(--ink)]">{children}</dd>
    </div>
  );
}
