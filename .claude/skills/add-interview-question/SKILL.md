---
name: add-interview-question
description: Add a user-written quant interview question to the Interview Prep databank. Tag its technique (section), scenario (family), difficulty and lessons, solve it and check the answer a second way, write the worked solution, hints and auto-gradable key, then connect it to adjacent questions already in the bank through family, bundles and other techniques. Use when the user gives an interview question, brainteaser or "add this to the bank" problem, or asks to tag, solve or slot in an interview question.
---

# Adding an interview question

The user supplies the **question**. You supply everything else, then add it to
`web/src/data/interview/questions.json`. Read `interview.md` (repo root) once per
session if you have not: it defines sections, families, bundles, answer keys and
difficulty.

Run every command from `web/`. The scripts are in
`../.claude/skills/add-interview-question/scripts/`. Below, `$S` stands for that path.

## 1. Pin down the question

- Keep the user's problem. Fix wording only for clarity and for the formatting
  standard in step 6, and never change what is asked. If it is ambiguous (fair coin?
  with replacement? "at least" or "exactly"?), pick the standard reading and say so in
  your reply. If two readings give different answers, **ask** before going on.
- If the user gave several parts, they are usually several questions (a chain). Add
  each as its own question and put them in a bundle together (step 5).

## 2. Find its neighbours

Write the draft question to a scratch file and run:

```bash
npx tsx $S/find-adjacent.ts --text "<question text>" --top 15
```

This lists the nearest questions in the bank, with their technique, scenario and
bundles. It also shows which sections, families and lessons those neighbours vote
for, and warns about likely duplicates (cosine ≥ 0.60). **Read the near ones.** If
one is the same problem with only a different number, tell the user and stop unless
they still want it, as a variant. To browse further:

```bash
npx tsx $S/find-adjacent.ts --sections <filter>        # all techniques, e.g. "combinatorics"
npx tsx $S/find-adjacent.ts --families <filter>        # all scenarios, with group numbers
npx tsx $S/find-adjacent.ts --section 234-reflection-principle
npx tsx $S/find-adjacent.ts --family lattice-walk      # questions easiest first, plus its bundles
```

## 3. Solve it, then check the answer

- Solve it the way an interviewer wants: the shortest clean argument.
- **Check the answer by an independent route.** Use brute-force enumeration, a
  Monte Carlo run (≥ 10⁶ trials), or a second derivation, and run it as a Node script
  in the scratchpad. Python here is a Store stub; see the `verify-items-python3`
  memory if you need it. If the two routes disagree, find out why before writing
  anything.
- If you cannot settle the answer with confidence, add the question with
  `"status": "draft"` and a `reviewNote` saying what is unsure. Never ship a guessed key.

## 4. Tag it

| Field | Rule |
|---|---|
| `section` | The **main technique**: the most efficient solution, the one the interviewer is looking for. Pick from the existing sections. Use the neighbours' vote as a hint, not as the answer. |
| `otherSections` | Other techniques that genuinely also solve it (a Markov chain where symmetry is the trick). Leave it out if there are none. |
| `family` | The **scenario** a candidate would recognize ("Frog Jump", "Dice Rolls Till Criteria"). Use an existing one if the setup matches. Otherwise create one with `newFamily` (step 7), choosing the `group` of related families or the next unused number. `null` only for a one-off that fits nothing. |
| `difficulty` | 0–10 (11–12 = "they are going to murder you"). Calibrate against neighbours in the same section and family: a variant that adds one twist sits 1–2 above its base. |
| `tags` | 1–4 short Title Case tags in the style of existing ones ("Bayes Rule", "Recursion", "Linearity of Expectation"). |
| `lessons` | Concept ids of lessons that teach what it needs (`web/src/data/concepts.ts`). Start from the neighbours' lesson vote. The script rejects unknown ids. Leave it out if no lesson fits. |
| `title` | Short and plain text (no LaTeX), naming the setup and its twist: "Frog Climbs 10 Stairs, Skipping Stair 5". |
| `source` | `"Mathlingo"` for the user's own questions (the default). |

**Ask the user first** if the right technique does not exist. A new section creates a
new skill bar on the site, so do not invent one.

## 5. Connect it to adjacent questions

The bank links questions only through **family**, **bundles** (mock-interview
chains), **otherSections** and **lessons**. There is no "related questions" field.
Make the connection through these:

1. **Family:** set in step 4, so it trains and is filtered with its scenario.
2. **Bundle:** put it into a chain of its family where it fits as a step. Each step
   should build on the one before and be harder (`--family <id>` shows the chains with
   difficulties).
   - Fits an existing uncurated chain: use `--bundle <id>`. It is placed by difficulty,
     or at the position given by `--at n`.
   - Better as a new chain with specific neighbours (its natural lead-in and
     follow-up): use `--new-bundle "<title>" --with iq-…,iq-…`.
   - **Curated** bundles (`curated: true`) are hand-designed. Change one only if the
     user says so (`--allow-curated`).
   - No sensible chain: leave it unbundled and say so.
3. **In your reply, list the adjacent questions** in three groups. **Lead-ins** are
   easier ones whose idea this builds on. **Follow-ups** are harder ones that build on
   this. **Same idea, different scenario** are other families that need the same
   technique. Give each as `iq-NNNN Title (difficulty, section)` with one clause on how
   it relates. These come from step 2's output, after reading the questions themselves.

## 6. Write the content

All text fields follow the course formatting standard (CLAUDE.md and the
`question-formatting-standard` memory):

- **LaTeX:** every number and variable in `$…$`, `\mathbb{E}`, `\text{Var}`, `\text{Cov}`,
  `\sim`, `\mathcal{N}`, `\text{Uniform}[a, b]`, `\tfrac` for inline fractions, and
  `\left( … \right)` around tall expressions.
- **Vectors:** bold, with square brackets.
- **Text conventions:** curly quotes “ ”, `$\textbf{NOT}$` for negation, a literal
  dollar sign as `\$`, and no markdown. In JSON every backslash is doubled (`\\frac`).

| Field | What to write |
|---|---|
| `question` | The problem as the interviewer says it. If the key is numeric and an exact value is awkward, state the precision ("Give $4$ decimal places") and set `numericPrecision`. |
| `answer` | The final answer only, in LaTeX: `$\tfrac{2}{11}$`. For several parts, use (a) … (b) …. |
| `notes` | The worked solution, in LaTeX, a few short paragraphs separated by `\n\n`. Give the key insight first, then the computation, then (if useful) the alternative technique from `otherSections` or a common trap. If it builds on another question in the bank, link it with `[[iq-xxxx]]` (rendered as “Problem N: Title”; never write the list number, which moves) **and** spell out that question’s full proof inline, so the reader never has to leave. |
| `hints` | Three hints, weakest first. (1) Point at the technique without naming the answer. (2) Set up the key quantity. (3) Give the expression that only needs evaluating. Each reveals a little more. |
| Answer key | One number: `numericAnswer` as an **exact-form string** (`"C(10,5)/2^10"`, `"1/14"`, `"ln(2)/2"`). The script evaluates it, so the key is never a rounded copy. One formula in variables: `expressionAnswer` in plain text (`"n*(n-1)/2"`, `"p*(1-p)"`, with explicit `*` before `(`). Anything else (proofs, multi-part answers, "Alice"): neither, and the candidate self-grades. |

### Pitfall follow-up

Most questions should come with a **pitfall follow-up**: a second question that shows a
plausible but wrong argument and asks the candidate to say why it fails. Write one
whenever there is a tempting mistake: the user's own wrong attempt (always), a step that
treats dependent events as independent, a symmetry that doesn't hold, a double count, a
missed case, or a shortcut that only works in a special case. Skip it only when no
believable wrong route exists.

- **Question:** state the wrong argument in full, as a candidate would say it, with its
  wrong result. Give the true value, and ask what is wrong and why the error points the
  way it does (too big or too small). If each step is individually correct, say so, so
  the flaw has to be in how the steps combine.
- **Answer:** the flaw in one or two sentences. **Notes:** the precise reason, a
  computation that shows it (for example the conditional version of each step), the
  clean correct route, and the general lesson. **Hints:** three, as usual.
- **Key:** none, so the candidate self-grades against the explanation.
- **Tags:** include `Common Pitfall`. Use the section of the idea that is misused (for
  example `360-independent-rv` for false independence) and the same family as the
  main question.
- **Placement:** add it right after the main question in the main question's chain
  (`--bundle <id> --at <position after it>`), so it follows directly in a mock
  interview. The main question's notes end with a one-line trap pointing to it.

## 7. Add it

Write the draft JSON to the scratchpad (an InterviewQuestion without `id`). To create
a scenario, add `"newFamily": {"id": "...", "name": "...", "group": N, "meaning": "..."}`
and set `family` to the same id. Then:

```bash
npx tsx $S/add-question.ts <draft.json> --dry-run [--bundle <id> | --new-bundle "<title>" --with ids]
npx tsx $S/add-question.ts <draft.json>          [same placement flags]
```

The script checks the following, and writes nothing if anything fails:

- **Labels:** the section, other sections, family and lessons all exist.
- **Keys:** the answer keys grade with the site's own grader.
- **Duplicates:** the question is not a near-duplicate (≥ 60% word overlap).
- **Bundles:** a curated bundle is not changed without `--allow-curated`.

It then assigns the next `iq-NNNN` and writes the JSON in the repo's one-space format.
`order.json` is left alone, so new questions list at the end of the problem list.

Then:

```bash
npm run verify:interview
npx tsx scripts/audit-interview-keys.ts | grep <new id>     # should print nothing
git diff --stat                                             # only the interview JSON files
```

Do not commit unless the user asks.

## 8. Report

Reply with:

- **Question:** the id and title, plus any wording you changed or reading you chose.
- **Tags:** section, other sections, family (and whether it is new), difficulty, tags
  and lessons.
- **Answer:** the answer, and how it was checked (e.g. "brute force over all $2^{10}$
  sequences agrees").
- **Solution:** the worked solution, rendered readably.
- **Bundle:** where the question was placed, and the chain shown with difficulties.
- **Pitfall follow-up:** its id, the wrong argument, and the one-line reason it fails
  (or why no follow-up was written).
- **Adjacent questions:** the three groups from step 5.
- **Open questions:** anything that needs the user's decision (a new section, a curated
  bundle, a draft left for review).
