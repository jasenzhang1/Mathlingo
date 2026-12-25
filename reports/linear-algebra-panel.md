# Linear algebra: simulated panel review

100 AI agents played students, question writers and developers across all 55 linear algebra lessons.
They answered questions, filed complaints, rewrote the bank, and voted on the result.

**No real person took part.** Every agent ran on the same language model, so they share its blind spots
and agree with each other more than 100 people would. Beginners in particular were too good: they got 65%
right, not the 35–50% intended. Use the difficulty levels here as better starting points, not
measurements. Real answers will move them (`calibrate_item`). Everything ran in a local sandbox: nothing
was posted to the live forum, ticket inbox or database.

## Who took part

| Group | Agents | What they did |
|---|---|---|
| Students | 60 (20 beginner, 20 intermediate, 20 expert) | 6,657 answers in 330 lesson sittings, 593 question tickets, 209 forum posts, 500 comments, 57 analogies, 67 site-feedback reports |
| Question writers | 25 | Handled the tickets for 2 or 3 lessons each: repairs, retirements, wiki fixes, 3 new questions per lesson |
| Developers | 15 | Each proposed rating settings after testing them in a simulator |

Each agent had its own personality, so priorities differed: some wanted no sudden drops, others wanted a
gate nobody could slip through. In a second round, students answered the new and repaired questions blind,
then voted on them. All 100 agents voted on the rating engine and eight rules.

## What was wrong

- **Difficulty labels were far too high.** One-step calculations were labelled 7–9. Average level of
  numeric questions: 5.9 labelled, 3.3 after the review; written questions: 6.8 and 4.7.
- **So nearly everyone unlocked everything.** 324 of 325 finished sittings passed the gate, after a median
  of 4–5 answers, by students who left proofs blank. No rating setting fixes this while the labels are wrong.
- **Rubrics marked things the question never asked for**, or accepted only one of several valid proofs.
- **Some keys were wrong.** `vector-operations--a3` had the wrong sign, `uniqueness-of-svd--e2` asked for a
  proof of a false statement, and `matrix-stability--x4l-halflife` rejected the right whole number.
- **Some questions could not be answered**, because they referred to a matrix that was not shown.

## What changed

| | Count |
|---|---|
| Questions with a corrected level | 1,410 (1,397 down, 13 up) |
| Questions reworded, or with a corrected key or rubric | 374 |
| Questions retired (mostly duplicates) | 194 |
| New questions, on probation | 164 of 165 proposed |
| Wiki corrections | 180 |

Every lesson keeps at least 20 counted questions. Corrections are in `web/src/data/panelRevisions.json`,
new questions in `web/src/data/items/la-panel.ts`.

- **Levels:** a level changed when all three raters were on the same side of the label and their median was
  at least 1.5 away. Reworded questions use the writer's level or the second-round median.
- **New questions** needed two of three votes to include. `svd/sw-svd-of-square` failed: its answer could be
  picked just by reading.
- **Retirements** needed both voters to agree. Five were split and stayed.
- **Mathematics was not put to a vote.** Disputed keys were settled by working them out. After the vote, about
  20 questions got a final wording or rubric correction that voters had asked for; those last edits were not
  voted on again.

## The rating engine

| Engine | Approvals (of 100) | First choice |
|---|---|---|
| **C. No free points, smaller steps** (adopted) | **94** | 23 |
| B. No free points | 87 | 41 |
| I. Fast honest start | 74 | 5 |
| E. Every right answer pays | 45 | 10 |
| D. No gut punches | 33 | 10 |
| H. Room to recover | 25 | 5 |
| G. Provisional, then steady | 14 | 4 |
| F. Prove it first | 6 | 2 |
| A. The previous engine | 2 | 0 |

The rule was approval voting, so C wins although B had more first choices. They differ only in the size of
one step. In the simulator, with corrected labels:

| | Before | Now |
|---|---|---|
| Average error of the bar after 10 answers | 14.6 | 15.8 |
| Average error of the bar after 20 answers | 9.9 | 9.9 |
| Average error of the bar after 40 answers | 14.3 | 9.7 |
| Time a weak student (true level 38) spends above the gate | 14.4% | 6.6% |
| Ready students (true level 71) who unlock within 40 answers | 99.5% | 97.8% |
| Answers a strong student needs to unlock | 9 | 11 |
| Answers to recover after missing the first four | 23 | 32 |
| Most one answer can move the bar | about 29 | about 15 |

The price: comebacks are slower, strong students wait about two more answers, and the bar is slightly less
accurate in the first 10.

The version the panel saw in the numbers still had one small guaranteed move, although the ballot said there
would be none. The table shows the shipped version, which has none; the two differ by less than the noise.

**This engine applies to every course, but only linear algebra has had its labels reviewed.** Other courses
probably have the same inflated labels. Existing bars do not move; only future answers are affected.
Interview Prep keeps its old step size.

## The eight rules

| Rule | For | Status |
|---|---|---|
| M1 Correct the difficulty labels | 99 | Done |
| M2 An opened lesson never locks again | 99 | Done for any lesson with at least one answer. A lesson that opened but was never started can still lock, because opening is not recorded |
| M3 Unlocking also needs a passed "explain why" answer | 59 | **Not done; your decision.** Eight of 15 developers and 11 of 20 beginners were against. It would lock students out on the word of the AI marker, and free accounts have no AI marking at all |
| M4 Give points back when a ticket about a broken question is accepted | 100 | **Not done.** It needs server work: replaying a student's answers with the corrected grade |
| M5 Less credit to prerequisites | 15 | Rejected |
| M6 New questions do not count until about 30 people have answered them | 98 | Done; they start counting automatically |
| M7 Rubrics mark only what is asked, and accept any correct proof | 100 | Added to the authoring guide |
| M8 Remove internal file references from the wiki pages | 100 | Done |

## Before this goes live

1. Deploy the app.
2. Run `supabase/migrations/0022_relabel_linear_algebra.sql`. Without it, any question that has already been
   answered keeps its old saved difficulty. It touches no student progress.

A loader fault was fixed along the way: questions edited on `/dev/questions` were ignored if they came from
the imported bank. Three published edits now take effect: `vectors--a5`, `vectors--r2` and
`law-of-total-expectation--r2`. They win over the panel's changes.

## Still open

- Two layout reports, not checked: on a phone the header shows no menu for Courses, Map and Forums, and the
  lesson tabs wrap so that the underline floats between the rows.
- Shadow questions start counting on answer count alone, without the quality flags in `assessment.md` §4.
