/**
 * Finds the interview questions nearest to a new one, and the labels its
 * neighbours suggest. Run from `web/`:
 *
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts draft.json [--top 15]
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts --text "question text" [--top 15]
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts --section 234-reflection-principle
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts --family lattice-walk
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts --sections [filter]   # list techniques
 *   npx tsx ../.claude/skills/add-interview-question/scripts/find-adjacent.ts --families [filter]   # list scenarios
 *
 * Similarity is TF-IDF cosine over question + title + tags + answer, so rare
 * shared words ("reflection", "ballot", "Fibonacci") count for far more than
 * common ones ("probability", "random"). It is a shortlist, not a verdict:
 * read the neighbours before deciding what is adjacent.
 */
import { readFileSync } from "node:fs";
import { tokenize } from "../../../../web/src/lib/interview/duplicates";
import type { Bundle, InterviewFamily, InterviewQuestion, InterviewSection } from "../../../../web/src/lib/interview/types";

const DATA = "src/data/interview/";
const read = <T>(f: string): T => JSON.parse(readFileSync(DATA + f, "utf8"));
const questions = read<InterviewQuestion[]>("questions.json");
const sections = read<InterviewSection[]>("sections.json");
const families = read<InterviewFamily[]>("families.json");
const bundles = read<Bundle[]>("bundles.json");

const sectionById = new Map(sections.map((s) => [s.id, s]));
const familyById = new Map(families.map((f) => [f.id, f]));
const bundlesOf = new Map<string, string[]>();
for (const b of bundles)
  b.questions.forEach((id, i) => bundlesOf.set(id, [...(bundlesOf.get(id) ?? []), `${b.id}#${i + 1}${b.curated ? "*" : ""}`]));

const secLabel = (id: string | null | undefined) => {
  const s = id ? sectionById.get(id) : undefined;
  return s ? `${s.number} ${s.topic} › ${s.subtopic}` : id ?? "—";
};
const famLabel = (id: string | null | undefined) => (id ? familyById.get(id)?.name ?? `${id} (UNKNOWN)` : "—");
const short = (s: string, n = 110) => {
  const t = s.replace(/\s+/g, " ");
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
};
const line = (q: InterviewQuestion) =>
  `${q.id}  d${q.difficulty ?? "?"}${q.status === "draft" ? " DRAFT" : ""}  ${q.title ?? ""}\n` +
  `        ${secLabel(q.section)}${q.otherSections?.length ? ` (+${q.otherSections.join(", ")})` : ""} | ${famLabel(q.family)}` +
  `${bundlesOf.has(q.id) ? ` | bundles: ${bundlesOf.get(q.id)!.join(", ")}` : ""}\n        ${short(q.question)}`;

const docText = (q: Partial<InterviewQuestion>) =>
  [q.question, q.title, (q.tags ?? []).join(" "), q.answer].filter(Boolean).join(" ");

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const top = Number(flag("--top") ?? 15);

if (args[0] === "--sections" || args[0] === "--families") {
  const filter = (args[1] ?? "").toLowerCase();
  const count = new Map<string, number>();
  for (const q of questions) {
    const k = args[0] === "--sections" ? q.section : q.family;
    if (k) count.set(k, (count.get(k) ?? 0) + 1);
  }
  if (args[0] === "--sections") {
    for (const s of sections)
      if (!filter || `${s.id} ${s.topic} ${s.subtopic}`.toLowerCase().includes(filter))
        console.log(`${s.id.padEnd(40)} ${secLabel(s.id)}  [${count.get(s.id) ?? 0}]`);
  } else {
    for (const f of families)
      if (!filter || `${f.id} ${f.name} ${f.meaning}`.toLowerCase().includes(filter))
        console.log(`${f.id.padEnd(40)} group ${String(f.group ?? "—").padEnd(4)} ${f.name}${f.meaning ? ` (${f.meaning})` : ""}  [${count.get(f.id) ?? 0}]`);
    console.log(`\nhighest group number in use: ${Math.max(...families.map((f) => f.group ?? 0))}`);
  }
  process.exit(0);
}

if (flag("--section") || flag("--family")) {
  const sec = flag("--section");
  const fam = flag("--family");
  if (sec && !sectionById.has(sec)) console.log(`section ${sec} NOT FOUND`);
  if (fam && !familyById.has(fam)) console.log(`family ${fam} NOT FOUND`);
  const hits = questions
    .filter((q) => (!sec || q.section === sec || q.otherSections?.includes(sec)) && (!fam || q.family === fam))
    .sort((a, b) => (a.difficulty ?? 4) - (b.difficulty ?? 4));
  console.log(`${hits.length} questions${sec ? ` in ${secLabel(sec)}` : ""}${fam ? ` in ${famLabel(fam)}` : ""}, easiest first\n`);
  for (const q of hits) console.log(line(q));
  if (fam) {
    console.log(`\nbundles for ${famLabel(fam)}:`);
    for (const b of bundles.filter((b) => b.family === fam))
      console.log(`  ${b.id}${b.curated ? " (curated)" : ""}: ${b.questions.map((id) => `${id} d${questions.find((q) => q.id === id)?.difficulty ?? "?"}`).join(" → ")}`);
  }
  process.exit(0);
}

let draft: Partial<InterviewQuestion>;
if (flag("--text")) draft = { question: flag("--text")! };
else if (args[0] && !args[0].startsWith("--")) draft = JSON.parse(readFileSync(args[0], "utf8"));
else {
  console.log("usage: find-adjacent.ts <draft.json> | --text \"…\" | --section <id> | --family <id> | --sections [filter] | --families [filter]");
  process.exit(1);
}

// TF-IDF cosine.
const docs = questions.map((q) => tokenize(docText(q)));
const df = new Map<string, number>();
for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);
const N = docs.length;
const vec = (toks: string[]) => {
  const tf = new Map<string, number>();
  for (const w of toks) tf.set(w, (tf.get(w) ?? 0) + 1);
  const v = new Map<string, number>();
  let norm = 0;
  for (const [w, c] of tf) {
    const x = (1 + Math.log(c)) * Math.log((N + 1) / ((df.get(w) ?? 0) + 1));
    v.set(w, x);
    norm += x * x;
  }
  return { v, norm: Math.sqrt(norm) || 1 };
};
const target = vec(tokenize(docText(draft)));
const scored = questions
  .map((q, i) => {
    const d = vec(docs[i]);
    let dot = 0;
    for (const [w, x] of target.v) dot += x * (d.v.get(w) ?? 0);
    return { q, score: dot / (target.norm * d.norm) };
  })
  .sort((a, b) => b.score - a.score)
  .slice(0, top);

console.log(`nearest ${top} questions (cosine, 0–1):\n`);
for (const { q, score } of scored) console.log(`${score.toFixed(2)}  ${line(q)}`);

const vote = (key: (q: InterviewQuestion) => (string | null | undefined)[]) => {
  const m = new Map<string, number>();
  for (const { q, score } of scored) for (const k of key(q)) if (k) m.set(k, (m.get(k) ?? 0) + score);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 6);
};
console.log("\nsections the neighbours vote for:");
for (const [k, v] of vote((q) => [q.section, ...(q.otherSections ?? [])])) console.log(`  ${v.toFixed(2)}  ${k}  (${secLabel(k)})`);
console.log("families:");
for (const [k, v] of vote((q) => [q.family])) console.log(`  ${v.toFixed(2)}  ${k}  (${famLabel(k)})`);
console.log("lessons:");
for (const [k, v] of vote((q) => q.lessons ?? [])) console.log(`  ${v.toFixed(2)}  ${k}`);
const dup = scored.filter((s) => s.score >= 0.6);
if (dup.length) console.log(`\nWARNING: possible duplicates (≥ 0.60): ${dup.map((s) => s.q.id).join(", ")}. Read them before adding.`);
