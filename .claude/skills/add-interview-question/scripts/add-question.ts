/**
 * Validates a drafted interview question and adds it to the bank. Run from `web/`:
 *
 *   npx tsx ../.claude/skills/add-interview-question/scripts/add-question.ts draft.json [options]
 *
 * Options:
 *   --dry-run               validate and print what would change; write nothing
 *   --bundle <id>           also put the question into this bundle
 *   --at <n>                1-based position in that bundle (default: by difficulty)
 *   --new-bundle "<title>"  start a new (uncurated) bundle for the question's family,
 *                           holding it plus any ids passed with --with
 *   --with id1,id2,…        existing questions for --new-bundle (sorted by difficulty with the new one)
 *   --allow-curated         permit changing a bundle marked curated (only when the user said so)
 *   --force                 add even if a near-duplicate exists
 *
 * The draft is an InterviewQuestion without `id`, plus two conveniences:
 *   - `numericAnswer` may be a string exact form ("C(10,5)/2^10", "1/14",
 *     "ln(2)/2"): it is evaluated with the site's own grader, so the key is the
 *     exact value and never a rounded copy.
 *   - `newFamily: { id, name, group, meaning }` creates a scenario in
 *     families.json; set `family` to the same id.
 *
 * Files are written in the repo's one-space JSON, so the diff shows only the
 * real change. order.json is left alone: new questions list at the end.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { tokenize } from "../../../../web/src/lib/interview/duplicates";
import { evaluate } from "../../../../web/src/lib/interview/evaluate";
import { expressionMatches, numericMatches } from "../../../../web/src/lib/interview/scoring";
import type { Bundle, InterviewFamily, InterviewQuestion, InterviewSection } from "../../../../web/src/lib/interview/types";
import { conceptById } from "../../../../web/src/data/concepts";

const DATA = "src/data/interview/";
const read = <T>(f: string): T => JSON.parse(readFileSync(DATA + f, "utf8"));
const write = (f: string, x: unknown) => writeFileSync(DATA + f, JSON.stringify(x, null, 1) + "\n");

const questions = read<InterviewQuestion[]>("questions.json");
const sections = read<InterviewSection[]>("sections.json");
const families = read<InterviewFamily[]>("families.json");
const bundles = read<Bundle[]>("bundles.json");

const args = process.argv.slice(2);
const has = (f: string) => args.includes(f);
const flag = (f: string) => (args.indexOf(f) >= 0 ? args[args.indexOf(f) + 1] : undefined);
if (!args[0] || args[0].startsWith("--")) {
  console.log("usage: add-question.ts <draft.json> [--dry-run] [--bundle <id> [--at n] | --new-bundle \"title\" [--with ids]] [--allow-curated] [--force]");
  process.exit(1);
}

const raw = JSON.parse(readFileSync(args[0], "utf8"));
const errors: string[] = [];
const warnings: string[] = [];

// New family.
const newFamily: InterviewFamily | undefined = raw.newFamily;
delete raw.newFamily;
if (newFamily) {
  if (!newFamily.id || !newFamily.name) errors.push("newFamily needs id and name");
  if (families.some((f) => f.id === newFamily.id)) errors.push(`newFamily ${newFamily.id} already exists: just set family`);
  if (raw.family !== newFamily.id) errors.push(`family should be "${newFamily.id}" when newFamily is given`);
  newFamily.meaning ??= "";
  newFamily.group ??= null;
}

// Required fields and labels.
for (const k of ["title", "question", "answer", "notes", "section", "tags"]) if (!raw[k] || (Array.isArray(raw[k]) && !raw[k].length)) errors.push(`missing ${k}`);
if (typeof raw.difficulty !== "number" || raw.difficulty < 0 || raw.difficulty > 12) errors.push("difficulty must be a number 0–12");
const sectionIds = new Set(sections.map((s) => s.id));
if (raw.section && !sectionIds.has(raw.section)) errors.push(`unknown section ${raw.section}`);
for (const s of raw.otherSections ?? []) {
  if (!sectionIds.has(s)) errors.push(`unknown otherSection ${s}`);
  if (s === raw.section) errors.push(`otherSections repeats the main section ${s}`);
}
if (raw.otherSections && !raw.otherSections.length) delete raw.otherSections;
raw.family ??= null;
if (raw.family && !newFamily && !families.some((f) => f.id === raw.family)) errors.push(`unknown family ${raw.family} (add newFamily to create it)`);
for (const l of raw.lessons ?? []) if (!conceptById.has(l)) errors.push(`unknown lesson (concept id) ${l}`);
if (raw.lessons && !raw.lessons.length) delete raw.lessons;
if (raw.hints && (!Array.isArray(raw.hints) || raw.hints.some((h: unknown) => typeof h !== "string" || !h))) errors.push("hints must be non-empty strings");
raw.source ??= "Mathlingo";
if (/\$[^$]*\$/.test(raw.title ?? "")) warnings.push("title contains LaTeX: titles stay plain text");

// Answer keys.
const fromExact = typeof raw.numericAnswer === "string";
if (fromExact) {
  const v = evaluate(raw.numericAnswer);
  if (v === null || !Number.isFinite(v)) errors.push(`numericAnswer "${raw.numericAnswer}" does not evaluate`);
  else {
    console.log(`numericAnswer ${raw.numericAnswer} = ${v}`);
    raw.numericAnswer = v;
  }
}
if (typeof raw.numericAnswer === "number") {
  const decimals = (String(raw.numericAnswer).split(".")[1] ?? "").length;
  if (!fromExact && decimals > 0 && decimals < 5 && raw.numericPrecision === undefined)
    warnings.push(`numericAnswer ${raw.numericAnswer} has only ${decimals} decimals: if it is a rounded copy, give the exact form as a string`);
  if (!numericMatches(raw.numericAnswer, raw.numericAnswer, raw.numericPrecision)) errors.push("numericAnswer does not match itself (bad precision?)");
}
if (raw.expressionAnswer !== undefined) {
  const ok = expressionMatches(raw.expressionAnswer, raw.expressionAnswer);
  if (ok !== true) errors.push(`expressionAnswer "${raw.expressionAnswer}" cannot be graded (needs variables that evaluate at ≥ 3 sample points)`);
}
if (raw.numericAnswer !== undefined && raw.expressionAnswer !== undefined) errors.push("give numericAnswer or expressionAnswer, not both");

// Near-duplicates (same rule as the dev view's Find duplicates).
const mine = new Set(tokenize(raw.question ?? ""));
for (const q of questions) {
  const theirs = new Set(tokenize(q.question));
  let inter = 0;
  for (const w of mine) if (theirs.has(w)) inter++;
  const j = inter / (mine.size + theirs.size - inter || 1);
  if (j >= 0.6) (has("--force") ? warnings : errors).push(`near-duplicate of ${q.id} (${Math.round(j * 100)}% word overlap): ${q.title ?? ""}${has("--force") ? "" : ". Pass --force if it is truly different"}`);
}

// Id.
const next = Math.max(...questions.map((q) => Number(q.id.slice(3)))) + 1;
const id = `iq-${String(next).padStart(4, "0")}`;

// Key order matching the bank's.
const ORDER = ["title", "section", "otherSections", "family", "difficulty", "question", "answer", "notes", "hints", "tags", "lessons", "source", "numericAnswer", "numericPrecision", "expressionAnswer", "status", "free", "reviewNote", "instructional"];
const unknown = Object.keys(raw).filter((k) => !ORDER.includes(k));
if (unknown.length) errors.push(`unknown fields: ${unknown.join(", ")}`);
const q: Record<string, unknown> = { id };
for (const k of ORDER) if (raw[k] !== undefined) q[k] = raw[k];
const question = q as unknown as InterviewQuestion;

// Bundle placement.
const diff = (qid: string) => (qid === id ? question.difficulty : questions.find((x) => x.id === qid)?.difficulty) ?? 4;
let bundleNote = "";
const bundleId = flag("--bundle");
const newBundleTitle = flag("--new-bundle");
if (bundleId) {
  const b = bundles.find((x) => x.id === bundleId);
  if (!b) errors.push(`unknown bundle ${bundleId}`);
  else {
    if (b.curated && !has("--allow-curated")) errors.push(`bundle ${bundleId} is curated: ask the user, then pass --allow-curated`);
    if (b.family !== question.family) warnings.push(`bundle ${bundleId} is for family ${b.family}, the question is ${question.family}`);
    const at = flag("--at") ? Number(flag("--at")) - 1 : (() => {
      const i = b.questions.findIndex((x) => diff(x) > (question.difficulty ?? 4));
      return i < 0 ? b.questions.length : i;
    })();
    b.questions.splice(Math.max(0, Math.min(at, b.questions.length)), 0, id);
    if (b.questions.length > 6) warnings.push(`bundle ${bundleId} now has ${b.questions.length} questions (chains are usually ≤ 5)`);
    bundleNote = `${bundleId}: ${b.questions.map((x) => `${x} d${diff(x)}`).join(" → ")}`;
  }
} else if (newBundleTitle) {
  if (!question.family) errors.push("--new-bundle needs the question to have a family");
  const ids = [id, ...(flag("--with")?.split(",").filter(Boolean) ?? [])];
  for (const x of ids) if (x !== id && !questions.some((y) => y.id === x)) errors.push(`--with: unknown question ${x}`);
  ids.sort((a, b) => diff(a) - diff(b));
  let n = 1;
  while (bundles.some((b) => b.id === `${question.family}-${n}`)) n++;
  const b: Bundle = { id: `${question.family}-${n}`, title: newBundleTitle, family: question.family, questions: ids, curated: false };
  bundles.push(b);
  bundleNote = `new ${b.id}: ${ids.map((x) => `${x} d${diff(x)}`).join(" → ")}`;
  if (ids.length < 2) warnings.push("new bundle has a single question");
}

for (const w of warnings) console.log(`WARNING: ${w}`);
if (errors.length) {
  for (const e of errors) console.log(`ERROR: ${e}`);
  console.log("\nnothing written");
  process.exit(1);
}

console.log(JSON.stringify(question, null, 1));
if (newFamily) console.log(`new family: ${JSON.stringify(newFamily)}`);
if (bundleNote) console.log(`bundle: ${bundleNote}`);
if (has("--dry-run")) {
  console.log(`\ndry run: would add ${id}`);
  process.exit(0);
}
questions.push(question);
write("questions.json", questions);
if (newFamily) write("families.json", [...families, newFamily]);
if (bundleNote) write("bundles.json", bundles);
console.log(`\nadded ${id}`);
