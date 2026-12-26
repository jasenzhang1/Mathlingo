# Probability: simulated panel review

35 AI agents reviewed the 75 lessons and 3,450 questions of Probability and Multivariate Probability: 24
students, 5 question writers and 6 second-round voters, each with its own personality. The method follows
`linear-algebra-panel.md`, at about 16% of its token cost.

**No real person took part.** The agents share a model family, so they share blind spots. Treat the new
levels as better starting points, not measurements. Nothing was posted to the live site.

## What was different this time

| Last time | This time |
|---|---|
| 100 agents, about 19 turns each | 35 agents, about 9 turns each, whole lessons in one batch |
| Weak students acted out wrong answers, and were still too good | Every student answered blind as well as they could, and rated difficulty on a fixed scale |
| Developers proposed rating engines, and all 100 agents voted | Not repeated: that vote settled the engine for every course |
| Faults in new questions were found late | A script checked every writer's work before the vote |

Students still scored 97% at every level, so there is no evidence here of how real beginners would do.

## What was wrong

- **Difficulty labels were too high here too.** Average level, before and after: numeric 5.6 and 3.1;
  multiple choice 3.6 and 2.2; short answer 7.0 and 4.9; derivations 6.4 and 4.9. The three raters were within
  one level of each other on 95% of questions.
- **Many questions could not be answered alone.** “With the same table, find…”, with no table. Almost every
  student named this as the one rule they would impose.
- **Fifteen stems printed their own answer**, most in a leftover `[check: …]` note.
- **Some marking was false.** `law-of-large-numbers--t3` denied something the strong law proves;
  `cramer-rao-lower-bound--t4` left out the second arm's variance; `f-distribution--t3` said a median was below 1
  when it is exactly 1; the Cochran wiki page and two rubrics said sequential sums of squares are dependent.
- **Some tolerances accepted almost anything.** `power--t2` accepted any answer from 0 to 50 for a key of 25.

## What changed

| | Count |
|---|---|
| Questions with a corrected level | 2,083 (2,074 down) |
| Questions reworded, or with a corrected key or rubric | 170 |
| Questions retired | 453 |
| New questions, on probation until 30 people have answered | 150 (two per lesson) |
| Wiki corrections | 64 |

Every lesson keeps at least 28 counted questions.

- **Levels** moved when all three raters were on the same side of the label and their median was at least 1.5
  away. In the second round, a median 1.5 or more from the writer's level replaced it.
- **Retirements** needed all three raters to vote to drop, plus a named twin that stays or a broken stem. The
  raters alone would have dropped 770. Eighteen more were repaired but then rejected by at least two of three
  voters as too trivial, and the writers retired the rest.
- **New and repaired questions** were answered blind by three voters each. All three matched every numeric and
  multiple-choice key. 149 of 150 new questions passed; the last had wrong figures in its rubric and was
  corrected by hand after the vote, as were nine repaired questions.

The students also wrote 48 forum posts, 24 analogies, 2,019 notes on questions, 66 wiki reports and 225 requests
for missing kinds of question. The writers used those requests for the new questions.

## Before this goes live

Deploy, then run `supabase/migrations/0023_relabel_probability.sql`, for the same reason as 0022: without it,
questions that have been answered keep their old saved difficulty. It touches no student progress.

## Still open

- **About 100 numeric questions in other courses have a tolerance above 10%**, mostly in Financial Instruments
  (37) and Statistics (34). Tolerance is relative, so 0.5 on a bond price of 1,000 accepts 500 to 1,500. They look
  like absolute tolerances entered by mistake. Not changed, because those courses were not part of this review.
- The other courses' difficulty labels are probably inflated in the same way.
- Twelve lessons have fewer than five counted questions at level 6 or above.
