import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatDelta, formatProficiency, proficiencyDelta } from "../../lib/assessment/formatProficiency";
import { Link } from "react-router-dom";
import { CodeText } from "./CodeText";
import { conceptById, concepts } from "../../data/concepts";
import { loadItemBank } from "../../data/items";
import { expFor, type ExpSnapshot } from "../../lib/assessment/exp";
import { formatDifficultyLevel } from "../../lib/assessment/difficultyLevel";
import { gradeSubmission } from "../../lib/assessment/grading";
import {
  loadCalibrations,
  recordCalibration,
  withCalibration,
  type Calibration,
} from "../../lib/assessment/itemCalibration";
import type { RawSubmission } from "../../lib/assessment/normalize";
import { routeGrader } from "../../lib/assessment/router";
import { explainScore } from "../../lib/assessment/rubric";
import {
  loadConceptState,
  loadRecentItemIds,
  loadStatesForReview,
  logResponse,
  RECENT_WINDOW,
  saveConceptStates,
} from "../../lib/assessment/persistence";
import {
  applyReview,
  blankState,
  selectNextItem,
  type ReviewOutcome,
  type SessionContext,
} from "../../lib/assessment/review";
import { canInstantiate, instantiate } from "../../lib/assessment/templating";
import {
  clearPendingItem,
  loadPendingItem,
  newSeed,
  savePendingItem,
  seededRandom,
} from "../../lib/assessment/pendingItem";
import type { ConceptState, Grade, Item, ItemFormat } from "../../lib/assessment/types";
import { useAuth } from "../../lib/auth/useAuth";
import { useSubscription } from "../../lib/billing/useSubscription";
import { useIsDeveloper } from "../../lib/dev/devAuth";
import {
  applyOverrides,
  deleteNewItem,
  loadStore,
  saveNewItem,
  saveOverride,
  type ItemOverrideStore,
} from "../../lib/dev/itemOverrides";
import { UpgradePrompt } from "../billing/UpgradePrompt";
import { ItemEditorForm } from "../dev/ItemEditorForm";
import { AnswerInput } from "./AnswerInput";
import { DailyGoal } from "./DailyGoal";
import { ProficiencyBar } from "./ProficiencyBar";
import { QuestionFeedback } from "./QuestionFeedback";
import { RubricBreakdown } from "./RubricBreakdown";

type Phase =
  | { kind: "loading" }
  | { kind: "idle" }
  | { kind: "answering"; item: Item }
  | { kind: "grading"; item: Item }
  | {
      /**
       * An open answer that got most of the way: the judge asked one
       * question about the gaps. Nothing is scored until the learner replies
       * or skips, so the second chance can still earn full credit.
       */
      kind: "follow-up";
      item: Item;
      first: Grade;
      question: string;
      originalAnswer: string;
      grading: boolean;
      error?: string;
    }
  | { kind: "graded"; item: Item; grade: Grade; outcome: ReviewOutcome }
  | { kind: "ungradeable"; item: Item; message: string }
  | { kind: "empty" };

export function AssessmentPanel({
  conceptId,
  conceptTitle,
  onStateChange,
  active = true,
}: {
  conceptId: string;
  conceptTitle: string;
  /**
   * False while the lesson page shows another tab. The panel stays mounted so
   * the learner returns to the same question, and the answer clock pauses.
   */
  active?: boolean;
  /** Fired whenever this concept's persisted state changes — on initial load
   *  and after every grade — so a caller running several concepts in sequence
   *  (a review/drill session) can track live proficiency without polling. */
  onStateChange?: (state: ConceptState) => void;
}) {
  const { user } = useAuth();
  const { can, loading: subLoading } = useSubscription();
  const canGrade = can("ai-grading");
  const isDeveloper = useIsDeveloper();
  /**
   * Developers can edit a question mid-assessment. Edits go to the same local
   * override store as `/dev/questions` (publish them from there), and are
   * layered onto this panel's pool so the edited version is what gets served.
   */
  const [devStore, setDevStore] = useState<ItemOverrideStore>(() => loadStore());
  /** The source item (template, not the drawn instance) open in the editor. */
  const [editing, setEditing] = useState<Item | null>(null);
  const [state, setState] = useState<ConceptState>(() => blankState(conceptId));
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [text, setText] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  /** Data URL from the drawing canvas / photo upload, when answering by hand. */
  const [image, setImage] = useState<string | null>(null);
  /** Browser speech-recognition output, when answering aloud. */
  const [spokenText, setSpokenText] = useState("");
  /** The learner's reply to a follow-up question. */
  const [followText, setFollowText] = useState("");
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [saveError, setSaveError] = useState<string | null>(null);
  /** Answers logged from this panel since it mounted — feeds the daily goal. */
  const [answeredHere, setAnsweredHere] = useState(0);

  /** Levels covered this session, so one sitting can't be all arithmetic. */
  const coveredLevels = useRef<Set<string>>(new Set());
  /**
   * `code` items served this session, and the format of the last one served —
   * together these drive the code-item quota in `selectNextItem`, so a
   * programming concept actually asks the learner to write code rather than
   * only to recognise it. Refs rather than state: they are read when picking
   * the next item, and nothing renders from them.
   */
  const codeServed = useRef(0);
  const lastFormat = useRef<ItemFormat | undefined>(undefined);
  /** When the current item was shown — latency is part of the FSRS grade. */
  const shownAt = useRef<number>(0);

  // Pause the answer clock while the panel is out of view — another lesson tab
  // or another browser tab — so time spent away isn’t graded as a slow answer.
  useEffect(() => {
    let hiddenSince: number | null = null;
    const sync = () => {
      const hidden = !active || document.visibilityState === "hidden";
      if (hidden && hiddenSince === null) hiddenSince = Date.now();
      if (!hidden && hiddenSince !== null) {
        if (shownAt.current) shownAt.current += Date.now() - hiddenSince;
        hiddenSince = null;
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      // Leaving while hidden (e.g. the tab switched back): credit the time away.
      if (hiddenSince !== null && shownAt.current) shownAt.current += Date.now() - hiddenSince;
    };
  }, [active]);
  /**
   * The whole sitting counts as one FSRS review, so we keep the memory state as
   * it was before the first answer and re-derive from it each time.
   */
  const session = useRef<SessionContext>({ anchor: undefined, grades: [] });

  /**
   * Templates whose solver is missing, and plain items that still contain
   * placeholders, are dropped here rather than at selection time — an item that
   * cannot be rendered should never be a candidate in the first place.
   */
  // The bank is a separate chunk (see loadItemBank); until it arrives the pool
  // is empty, which the loading phase below already covers.
  const [bank, setBank] = useState<Map<string, Item[]> | null>(null);
  useEffect(() => {
    let cancelled = false;
    void loadItemBank().then((loaded) => {
      if (!cancelled) setBank(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /**
   * Live difficulties for this concept's questions. Every learner's answers
   * push and pull them (see updateItemBelief), so the authored value in the
   * source files is only where each question started.
   */
  const [calibrations, setCalibrations] = useState<{
    conceptId: string;
    map: Map<string, Calibration>;
  } | null>(null);
  useEffect(() => {
    if (!bank) return;
    let cancelled = false;
    const ids = (bank.get(conceptId) ?? []).map((i) => i.id);
    void loadCalibrations("lesson", ids).then((map) => {
      if (!cancelled) setCalibrations({ conceptId, map });
    });
    return () => {
      cancelled = true;
    };
  }, [bank, conceptId]);
  const calibrationReady = calibrations?.conceptId === conceptId;

  /** As authored (plus a developer's local edits) — what the editor opens. */
  const sourceItems = useMemo(() => {
    const base = bank?.get(conceptId) ?? [];
    if (!isDeveloper) return base;
    return applyOverrides(base, devStore).filter((i) => i.conceptId === conceptId);
  }, [bank, conceptId, isDeveloper, devStore]);

  /** As served: at their live difficulty. */
  const conceptItems = useMemo(() => {
    const map = calibrationReady ? calibrations.map : undefined;
    return sourceItems.map((i) => withCalibration(i, map?.get(i.id)));
  }, [sourceItems, calibrations, calibrationReady]);

  const pool = useMemo(() => {
    const all = conceptItems;
    const servable = all.filter(canInstantiate);
    if (servable.length < all.length) {
      const broken = all.filter((i) => !canInstantiate(i)).map((i) => i.id);
      console.error(`Unservable items in ${conceptId}: ${broken.join(", ")}`);
    }
    /**
     * Without AI grading, open-response items are withheld rather than served
     * and refused. Serving a question we cannot mark would waste the learner's
     * effort and, worse, break the session's grade — the FSRS session grade is
     * computed from the items actually answered, so an ungradeable one in the
     * middle of a sitting distorts the schedule.
     */
    return canGrade
      ? servable
      : servable.filter((i) => routeGrader(i) !== "llm");
  }, [conceptItems, conceptId, canGrade]);

  /** How many open-response items the current tier is not seeing. */
  const withheldCount = useMemo(() => {
    if (canGrade) return 0;
    return conceptItems.filter(
      (i) => i.status !== "retired" && canInstantiate(i) && routeGrader(i) === "llm",
    ).length;
  }, [conceptItems, canGrade]);

  // Load persisted proficiency. Signed-out learners get a working session with
  // in-memory state; nothing is written until they have an account to write to.
  //
  // This runs ONCE per learner and lesson. Anything else that changes while a
  // question is open — the window regaining focus, Supabase refreshing the
  // login (which can report a momentary sign-out when the token has expired),
  // a calibration or subscription reload — must never reset the session and
  // throw the learner off the question they're answering.
  const userId = user?.id ?? null;
  const loadedKey = useRef<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    const key = `${userId ?? "anon"}|${conceptId}`;

    async function load() {
      // Wait for the tier before choosing a pool, or the session would start on
      // the free subset and then be rebuilt underneath the learner.
      if (subLoading || !bank || !calibrationReady) return;
      if (loadedKey.current === key) return;
      // Signed out for a moment mid-session (token refresh): keep going.
      if (!userId && loadedKey.current?.endsWith(`|${conceptId}`)) return;

      if (pool.length === 0) {
        if (!cancelled) setPhase({ kind: "empty" });
        return;
      }
      const startFresh = () => {
        coveredLevels.current = new Set();
        codeServed.current = 0;
        lastFormat.current = undefined;
      };
      if (!userId) {
        if (!cancelled) {
          startFresh();
          session.current = { anchor: undefined, grades: [] };
          setState(blankState(conceptId));
          if (!resumePending()) setPhase({ kind: "idle" });
          loadedKey.current = key;
        }
        return;
      }
      let loaded: ConceptState;
      let recent: string[];
      try {
        [loaded, recent] = await Promise.all([
          loadConceptState(userId, conceptId),
          loadRecentItemIds(userId, conceptId),
        ]);
      } catch {
        // Don't start: answering against a blank state would overwrite the saved one.
        if (!cancelled) setSaveError("Couldn't load your saved progress. Reload the page to try again.");
        return;
      }
      if (cancelled) return;
      startFresh();
      setState(loaded);
      setRecentIds(recent);
      session.current = { anchor: loaded.memory, grades: [] };
      if (!resumePending()) setPhase({ kind: "idle" });
      loadedKey.current = key;
    }

    void load();
    return () => {
      cancelled = true;
    };
    // resumePending reads this render's pool, like the pool.length check
    // above; it changes identity every render, and re-running on that would
    // be exactly the mid-question reset this effect is written to avoid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, conceptId, pool.length, subLoading, bank, calibrationReady]);

  // The bar decays continuously, so it needs a clock rather than a render-time
  // Date.now() — otherwise the displayed proficiency and the "due for review"
  // flag are both frozen at whenever the component last happened to re-render.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const exp: ExpSnapshot = useMemo(() => expFor(state, now), [state, now]);

  useEffect(() => {
    onStateChange?.(state);
    // onStateChange is expected to be stable per conceptId (a useCallback in
    // the caller); state is the only thing that should retrigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  /**
   * Puts a question in front of the learner and remembers it as pending, so
   * a refresh or a later visit comes back to this question (see pendingItem).
   * Returns false if the template couldn't be drawn.
   */
  const serve = useCallback(
    (template: Item, seed: number): boolean => {
      // Draw concrete values and compute this instance's answer key. The
      // learner never sees a template; `recentItemIds` still tracks the
      // template id, so the same template is not drawn again immediately.
      // The seed makes the draw repeatable.
      let item: Item;
      try {
        item = instantiate(template, seededRandom(seed));
      } catch (error) {
        console.error(error);
        return false;
      }

      savePendingItem(userId, conceptId, { itemId: template.id, seed });
      setText(item.starterCode ?? "");
      setSelected([]);
      setImage(null);
      setSpokenText("");
      setSaveError(null);
      shownAt.current = Date.now();
      setPhase({ kind: "answering", item });
      return true;
    },
    [userId, conceptId],
  );

  const nextItem = useCallback(
    (currentState: ConceptState, recent: string[]) => {
      const template = selectNextItem(pool, currentState, {
        recentItemIds: recent,
        coveredLevels: coveredLevels.current,
        codeServed: codeServed.current,
        lastFormat: lastFormat.current,
      });
      if (!template || !serve(template, newSeed())) {
        clearPendingItem(userId, conceptId);
        setPhase({ kind: "empty" });
      }
    },
    [pool, serve, userId, conceptId],
  );

  /**
   * Back to the question left unanswered last time, if it is still servable
   * (not retired, and not an open question the current plan withholds).
   */
  function resumePending(): boolean {
    const pending = loadPendingItem(userId, conceptId);
    if (!pending) return false;
    const template = pool.find((i) => i.id === pending.itemId);
    if (template && serve(template, pending.seed)) return true;
    clearPendingItem(userId, conceptId);
    return false;
  }

  function saveEdit(edited: Item) {
    const next =
      edited.id in devStore.newItems ? saveNewItem(edited) : saveOverride(edited);
    setDevStore(next);
    setEditing(null);
    // Show the edit on the question in front of you, redrawn with the same
    // seed so a templated item keeps its numbers where it can; if the edit
    // broke it, show the raw item rather than crash.
    const calibrated = withCalibration(
      edited,
      calibrationReady ? calibrations.map.get(edited.id) : undefined,
    );
    const pending = loadPendingItem(userId, conceptId);
    const seed = pending?.itemId === edited.id ? pending.seed : newSeed();
    let shown = calibrated;
    try {
      shown = instantiate(calibrated, seededRandom(seed));
    } catch (error) {
      console.error(error);
    }
    setPhase((p) => ("item" in p ? { ...p, item: shown } : p));
  }

  /**
   * Developer delete: a question that only exists locally is removed outright;
   * a question from the source files is retired through the same local
   * override store as an edit, so it stops being served here at once and the
   * removal goes out with the next "Publish to GitHub" from /dev/questions
   * (where "Revert" undoes it). Then move straight on to another question.
   */
  function deleteCurrentItem(shown: Item) {
    const source = sourceItems.find((i) => i.id === shown.id);
    if (!source) return;
    if (!confirm(`Delete "${source.id}"? It won't be served again. You can undo this from the question bank (Revert) until you publish.`)) {
      return;
    }
    const next =
      source.id in devStore.newItems
        ? deleteNewItem(source.id)
        : saveOverride({ ...source, status: "retired" });
    setDevStore(next);
    // The pool only drops it on the next render, so also mark it as just seen
    // — the selector won't pick it while anything else is available.
    const recent = [source.id, ...recentIds].slice(0, RECENT_WINDOW);
    setRecentIds(recent);
    nextItem(state, recent);
  }

  async function submit() {
    if (phase.kind !== "answering") return;
    const item = phase.item;
    const latency = (Date.now() - shownAt.current) / 1000;

    const raw: RawSubmission = {
      text,
      selectedChoiceIds: selected,
      image: image ?? undefined,
      spokenText: spokenText || undefined,
    };

    // Anything needing a round trip (OCR, the judge) shows a grading state.
    if (routeGrader(item) === "llm" || image) {
      setPhase({ kind: "grading", item });
    }

    const result = await gradeSubmission({
      item,
      raw,
      latencySeconds: latency,
    });

    if (!result.ok) {
      if (result.reason === "empty") {
        // Nothing was submitted — stay on the question rather than burning it.
        setPhase({ kind: "answering", item });
        return;
      }
      setPhase({
        kind: "ungradeable",
        item,
        message:
          result.reason === "unavailable"
            ? result.message
            : `This couldn't be graded: ${result.message}`,
      });
      return;
    }

    const grade = result.grade;

    if (offersFollowUp(grade)) {
      setFollowText("");
      setPhase({
        kind: "follow-up",
        item,
        first: grade,
        question: grade.followUp,
        originalAnswer: grade.transcript ?? text,
        grading: false,
      });
      return;
    }

    await finalize(item, grade, grade.transcript ?? text ?? selected.join(","));
  }

  /** Regrades the original answer together with the follow-up reply. */
  async function submitFollowUp() {
    if (phase.kind !== "follow-up" || phase.grading) return;
    const current = phase;
    if (!followText.trim()) {
      setPhase({ ...current, error: "Write a reply, or skip to keep your current score." });
      return;
    }
    setPhase({ ...current, grading: true, error: undefined });
    const result = await gradeSubmission({
      item: current.item,
      raw: { text: followText },
      // Timed on the original answer: the follow-up is the grader's detour,
      // and it shouldn't count against fluency.
      latencySeconds: current.first.latencySeconds,
      followUp: { question: current.question, originalAnswer: current.originalAnswer },
    });
    if (!result.ok) {
      setPhase({ ...current, grading: false, error: result.message });
      return;
    }
    // A reply can only help: never score below the first attempt.
    const best = result.grade.score >= current.first.score ? result.grade : current.first;
    await finalize(
      current.item,
      { ...best, followUp: undefined },
      `${current.originalAnswer}

[Follow-up] ${current.question}
${followText}`,
    );
  }

  /** Scores a graded answer: moves the bar, votes on the item, saves. */
  async function finalize(item: Item, grade: Grade, answer: string) {
    // The review also moves prerequisites, so it needs their real saved states;
    // any it isn't given would start from blank and be saved over the real rows.
    let states = new Map([[conceptId, state]]);
    if (user) {
      try {
        states = await loadStatesForReview(user.id);
      } catch {
        setSaveError("Couldn't reach your saved progress, so this answer wasn't counted. Try submitting again.");
        setPhase({ kind: "answering", item });
        return;
      }
      // This lesson's state here is newer than the saved row if the last save failed.
      const saved = states.get(conceptId);
      if (!saved || saved.ability.observations <= state.ability.observations) states.set(conceptId, state);
    }
    const outcome = applyReview(states, item, grade, Date.now(), session.current);
    const target = outcome.states.get(conceptId) ?? state;
    // Answered: a refresh from here should move on, not re-ask it.
    clearPendingItem(userId, conceptId);

    // Only live items move the bar, so only their grades belong in the session.
    if (item.status === "live") {
      session.current.grades.push(outcome.reviewGrade);
    }
    coveredLevels.current.add(item.cognitive);
    if (item.format === "code") codeServed.current += 1;
    lastFormat.current = item.format;
    setState(target);
    setRecentIds((prev) => [item.id, ...prev].slice(0, RECENT_WINDOW));
    setPhase({ kind: "graded", item, grade, outcome });

    if (user) {
      // Push back on the question: this answer is one vote on how hard it
      // really is, weighted by who this learner is. Best effort.
      void recordCalibration({
        bank: "lesson",
        itemId: item.id,
        authoredDifficulty: item.calibration?.authoredDifficulty ?? item.difficulty,
        discrimination: item.discrimination,
        score: outcome.effectiveScore,
        learner: outcome.learnerForItem,
      }).then((updated) => {
        if (!updated) return;
        setCalibrations((prev) =>
          prev && prev.conceptId === item.conceptId
            ? { ...prev, map: new Map(prev.map).set(item.id, updated) }
            : prev,
        );
      });

      const [saved, logged] = await Promise.all([
        saveConceptStates(user.id, [...outcome.states.values()]),
        // The transcript is what was actually graded for image/audio answers,
        // so that — not the raw input — is what the review log must preserve.
        logResponse({
          userId: user.id,
          item,
          answer,
          grade,
          masteryBefore: outcome.expBefore.ceiling,
          masteryAfter: outcome.expAfter.ceiling,
        }),
      ]);
      const error = saved.error ?? logged.error;
      if (error) setSaveError(error);
      if (!logged.error) setAnsweredHere((n) => n + 1);
    }
  }

  if (phase.kind === "loading") {
    return (
      <PanelShell>
        <Skeleton />
      </PanelShell>
    );
  }

  if (phase.kind === "empty") {
    // If the only items for this concept are open-response ones, the tier is
    // the reason the pool is empty — say that rather than "nothing here yet".
    if (!canGrade && withheldCount > 0) {
      return (
        <UpgradePrompt entitlement="ai-grading" signedIn={Boolean(user)} />
      );
    }
    return (
      <PanelShell>
        <p className="font-body text-[var(--ink-soft)]">
          No assessment items are live for {conceptTitle} yet.
        </p>
      </PanelShell>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 shadow-sm">
        <ProficiencyBar
          exp={exp}
          gain={
            phase.kind === "graded" && phase.item.status === "live"
              ? {
                  key: phase.item.id,
                  before: phase.outcome.expBefore.value,
                  after: phase.outcome.expAfter.value,
                  first: phase.outcome.firstAnswer,
                }
              : undefined
          }
        />
        {user && <DailyGoal userId={user.id} answeredHere={answeredHere} />}
        {!user && (
          <p className="font-body mt-3 rounded-lg bg-[var(--paper)] px-3 py-2 text-xs text-[var(--ink-soft)]">
            You're not signed in, so this session won't be saved.{" "}
            <Link
              to="/login"
              className="font-medium text-[var(--accent)] hover:underline"
            >
              Log in
            </Link>{" "}
            to keep your proficiency and get review reminders.
          </p>
        )}
        {saveError && (
          <p className="font-body mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            Couldn't save your progress: {saveError}
          </p>
        )}
      </div>

      {phase.kind === "idle" && (
        <PanelShell>
          <h3 className="font-display text-lg text-[var(--ink)]">
            {state.ability.observations === 0
              ? "Ready when you are"
              : exp.due
                ? "Time for a refresh"
                : "Keep going"}
          </h3>
          <p className="font-body mt-2 text-sm text-[var(--ink-soft)]">
            {state.ability.observations === 0
              ? `You'll get questions on ${conceptTitle} that adapt to how you answer — definitions first, then computation, then why the method works.`
              : `You've answered ${state.ability.observations} question${state.ability.observations === 1 ? "" : "s"} on this concept. Questions are drawn fresh each time, so you re-derive the method rather than recall an answer.`}
          </p>
          <button
            type="button"
            onClick={() => nextItem(state, recentIds)}
            className="font-body mt-5 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {state.ability.observations === 0
              ? "Start assessment"
              : "Next question"}
          </button>

          {/* Say plainly what is being held back, rather than quietly serving a
              thinner assessment and letting it look like the whole thing. */}
          {!canGrade && withheldCount > 0 && (
            <p className="font-body mt-4 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-soft)]">
              {withheldCount} question{withheldCount === 1 ? "" : "s"} on this
              concept ask you to explain your reasoning, and need AI grading.{" "}
              <Link
                to="/pricing"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                See plans
              </Link>
            </p>
          )}
        </PanelShell>
      )}

      {(phase.kind === "answering" ||
        phase.kind === "grading" ||
        phase.kind === "follow-up" ||
        phase.kind === "graded" ||
        phase.kind === "ungradeable") && (
        <PanelShell>
          <div className="flex items-start justify-between gap-3">
            <ItemHeader item={phase.item} showDifficulty={isDeveloper} />
            {isDeveloper && (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setEditing(
                      sourceItems.find((i) => i.id === phase.item.id) ?? phase.item,
                    )
                  }
                  className="font-body rounded-full border border-dashed border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--ink-soft)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Edit question (dev)
                </button>
                <button
                  type="button"
                  onClick={() => deleteCurrentItem(phase.item)}
                  className="font-body rounded-full border border-dashed border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--ink-soft)] hover:border-red-500 hover:text-red-600"
                >
                  Delete (dev)
                </button>
                <Link
                  to={`/dev/questions?concept=${encodeURIComponent(phase.item.conceptId)}`}
                  className="font-body rounded-full border border-dashed border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--ink-soft)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Question bank (dev)
                </Link>
              </div>
            )}
          </div>

          <p className="font-body mt-3 whitespace-pre-wrap text-[var(--ink)]">
            <CodeText text={phase.item.stem} />
          </p>

          <div className="mt-5">
            <AnswerInput
              item={phase.item}
              text={text}
              onTextChange={setText}
              selected={selected}
              onSelectedChange={setSelected}
              onImageChange={setImage}
              onSpokenTextChange={setSpokenText}
              disabled={phase.kind !== "answering"}
              onSubmit={() => void submit()}
            />

            {/* Live transcript of dictated speech, before submitting. */}
            {spokenText && phase.kind === "answering" && (
              <p className="font-body mt-3 rounded-xl bg-[var(--paper)] px-4 py-3 text-sm text-[var(--ink)]">
                {spokenText}
              </p>
            )}
          </div>

          {phase.kind === "answering" && (
            <button
              type="button"
              onClick={() => void submit()}
              className="font-body mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Submit answer
            </button>
          )}

          {phase.kind === "grading" && (
            <p className="font-body mt-4 text-sm text-[var(--ink-soft)]">
              Grading…
            </p>
          )}

          {phase.kind === "follow-up" && (
            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <p className="font-body text-sm font-semibold text-[var(--ink)]">
                Almost there — one more chance
              </p>
              <p className="font-body mt-1 text-xs text-[var(--ink-soft)]">
                You've got most of it. Answer this to fill the gap; your reply is
                graded together with your answer above, and full credit is still
                on the table.
              </p>
              <p className="font-body mt-3 rounded-xl bg-[var(--paper)] px-4 py-3 text-sm text-[var(--ink)]">
                <CodeText text={phase.question} />
              </p>
              <textarea
                value={followText}
                onChange={(e) => setFollowText(e.target.value)}
                disabled={phase.grading}
                rows={3}
                className="font-body mt-3 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="Your reply"
              />
              {phase.error && (
                <p className="font-body mt-2 text-xs text-red-600">{phase.error}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void submitFollowUp()}
                  disabled={phase.grading}
                  className="font-body rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {phase.grading ? "Grading…" : "Submit reply"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void finalize(phase.item, { ...phase.first, followUp: undefined }, phase.originalAnswer)
                  }
                  disabled={phase.grading}
                  className="font-body text-sm text-[var(--ink-soft)] hover:text-[var(--ink)] hover:underline disabled:opacity-50"
                >
                  Skip — keep my current score
                </button>
              </div>
            </div>
          )}

          {phase.kind === "ungradeable" && (
            <div className="mt-4 rounded-xl border border-dashed border-[var(--line)] bg-[var(--paper)] p-4">
              <p className="font-body text-sm text-[var(--ink)]">
                {phase.message}
              </p>
              <p className="font-body mt-2 text-xs text-[var(--ink-soft)]">
                Nothing was recorded — a guessed score would corrupt your
                proficiency estimate. Check your answer against the rubric
                below.
              </p>
              {phase.item.rubric && <RubricList item={phase.item} />}
              <button
                type="button"
                onClick={() => nextItem(state, recentIds)}
                className="font-body mt-4 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
              >
                Skip to next question
              </button>
            </div>
          )}

          {phase.kind === "graded" && (
            <Feedback
              grade={phase.grade}
              outcome={phase.outcome}
              item={phase.item}
              onNext={() => nextItem(state, recentIds)}
            />
          )}

          {user && (
            <QuestionFeedback
              // A new question (or a fresh draw of a template) starts a fresh form.
              key={`${phase.item.id}:${phase.item.stem}`}
              item={phase.item}
              answer={phase.kind === "answering" ? undefined : text || selected.join(",") || undefined}
              score={phase.kind === "graded" ? phase.grade.score : undefined}
              isDeveloper={isDeveloper}
            />
          )}
        </PanelShell>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-6">
          <div className="my-8 w-full max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-xl">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-display text-lg text-[var(--ink)]">
                Edit {editing.id}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[var(--ink-soft)] hover:text-[var(--ink)]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="font-body mb-4 text-xs text-[var(--ink-soft)]">
              Saved in this browser.{" "}
              <Link
                to="/dev/questions"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                Publish from the question bank
              </Link>{" "}
              to open a pull request.
            </p>
            <ItemEditorForm
              item={editing}
              concepts={concepts}
              existingIds={new Set(sourceItems.map((i) => i.id))}
              onSave={saveEdit}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * A second chance is for answers that got most of the way: the judge asked a
 * follow-up, the answer isn't already full marks, and the uncapped weighted
 * credit shows the bulk of the rubric was met (a missed *required* element
 * caps the score at 59 even when everything else is there — exactly the case
 * worth a follow-up).
 */
function offersFollowUp(grade: Grade): grade is Grade & { followUp: string } {
  if (!grade.followUp || grade.score >= 0.95) return false;
  // Any real piece of the idea earns the one second chance.
  return explainScore(grade.breakdown ?? []).weighted >= 0.3;
}

function ItemHeader({
  item,
  showDifficulty,
}: {
  item: Item;
  /** Developers see the live difficulty and how far it has drifted. */
  showDifficulty?: boolean;
}) {
  const levelLabel: Record<string, string> = {
    recall: "Recall",
    apply: "Apply",
    explain: "Explain",
    transfer: "Transfer",
  };
  return (
    <div className="font-body flex flex-wrap items-center gap-2 text-xs">
      <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 font-medium text-[var(--ink-soft)]">
        {levelLabel[item.cognitive] ?? item.cognitive}
      </span>
      {showDifficulty && (
        <span
          className="rounded-full border border-dashed border-[var(--line)] px-2.5 py-0.5 text-[var(--ink-soft)]"
          title="Live difficulty, moved by learners' answers"
        >
          Level {formatDifficultyLevel(item.difficulty)}
          {item.calibration
            ? ` · authored ${formatDifficultyLevel(item.calibration.authoredDifficulty)} · ${item.calibration.exposures} answer${item.calibration.exposures === 1 ? "" : "s"}`
            : " · uncalibrated"}
          {` · ~${Math.round(item.expectedSeconds / 15) * 15 || 15}s expected`}
        </span>
      )}
      {item.status === "shadow" && (
        <span className="rounded-full bg-[var(--paper)] px-2.5 py-0.5 text-[var(--ink-soft)]">
          Calibration — won't affect your score
        </span>
      )}
    </div>
  );
}

function RubricList({ item }: { item: Item }) {
  return (
    <ul className="font-body mt-3 space-y-1.5 text-sm text-[var(--ink-soft)]">
      {(item.rubric?.elements ?? []).map((element) => (
        <li key={element.id} className="flex gap-2">
          <span aria-hidden="true">·</span>
          <span>
            <CodeText text={element.description} />
            {element.required && (
              <span className="ml-1 text-xs font-medium text-[var(--ink-soft)]">
                (required)
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Names the band rather than pass/fail. A written answer at 0.55 and one at 0.95
 * both "pass", and telling the learner only that wastes the grader's resolution.
 */
function scoreBand(score: number): string {
  if (score >= 0.95) return "Complete";
  if (score >= 0.8) return "Strong";
  if (score >= 0.6) return "Solid";
  if (score >= 0.4) return "Partial";
  if (score > 0) return "Thin";
  return "Not yet";
}

function Feedback({
  grade,
  outcome,
  item,
  onNext,
}: {
  grade: Grade;
  outcome: ReviewOutcome;
  item: Item;
  onNext: () => void;
}) {
  const delta = proficiencyDelta(outcome.expBefore.value, outcome.expAfter.value);
  const debits = outcome.propagation.filter((p) => p.direction === "debit");

  return (
    <div className="mt-5 border-t border-[var(--line)] pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`font-body rounded-full px-3 py-1 text-sm font-semibold ${
            outcome.passed
              ? "bg-[var(--teal)]/15 text-[var(--teal)]"
              : "bg-red-50 text-red-700"
          }`}
        >
          {scoreBand(grade.score)} · {Math.round(grade.score * 100)}
          <span className="font-normal opacity-70">/100</span>
        </span>
        {item.status === "live" && (
          <span className="font-body text-sm text-[var(--ink-soft)]">
            {outcome.firstAnswer
              ? `Starting proficiency: ${formatProficiency(outcome.expAfter.value)}`
              : `${formatDelta(delta)} proficiency`}
          </span>
        )}
      </div>

      {grade.feedback && (
        <p className="font-body mt-3 text-sm text-[var(--ink)]">
          <CodeText text={grade.feedback} />
        </p>
      )}

      {/* For handwritten and spoken answers, what we read is what was graded —
          so it has to be visible, or a misread subscript makes the mark
          inexplicable. */}
      {grade.transcript && (
        <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3">
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-[var(--ink-soft)]">
            {grade.channel === "spoken" ? "What we heard" : "What we read"}
            {grade.transcriptConfidence !== undefined &&
              grade.transcriptConfidence < 0.6 &&
              " · low confidence"}
          </p>
          <p className="font-body mt-1.5 whitespace-pre-wrap text-sm text-[var(--ink)]">
            {grade.transcript}
          </p>
          {grade.transcriptConfidence !== undefined &&
            grade.transcriptConfidence < 0.6 && (
              <p className="font-body mt-2 text-xs text-[var(--ink-soft)]">
                If that isn't what you meant, this reading was the problem
                rather than your reasoning — it counted for less because of
                that.
              </p>
            )}
        </div>
      )}

      {grade.breakdown && grade.breakdown.length > 0 && (
        <RubricBreakdown breakdown={grade.breakdown} />
      )}

      {grade.adjudicator === "model-judge" && grade.confidence < 0.6 && (
        <p className="font-body mt-3 rounded-xl bg-[var(--paper)] px-3 py-2 text-xs text-[var(--ink-soft)]">
          The grader wasn't confident about this one — possibly because your
          approach differs from the one the rubric anticipated. It's been
          flagged for review, and it counts for less toward your proficiency.
        </p>
      )}

      {debits.length > 0 && (
        <div className="mt-3 rounded-xl bg-[var(--paper)] p-3">
          <p className="font-body text-xs text-[var(--ink-soft)]">
            This also suggests a gap further back. Worth revisiting:{" "}
            {debits.map((p, i) => (
              <span key={p.conceptId}>
                {i > 0 && ", "}
                <Link
                  to={`/concepts/${p.conceptId}`}
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  {conceptById.get(p.conceptId)?.title ?? p.conceptId}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={onNext}
        className="font-body mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Next question
      </button>
    </div>
  );
}

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 shadow-sm">
      {children}
    </div>
  );
}

function Skeleton() {
  return (
    <div className="space-y-3">
      <div className="h-3 w-1/3 rounded bg-[var(--line)]" />
      <div className="h-3 w-2/3 rounded bg-[var(--line)]" />
    </div>
  );
}
