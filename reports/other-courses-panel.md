# Other courses: simulated panel review

The same review as `probability-panel.md`, course by course. AI students answered every question blind, three per
question; AI writers repaired what they flagged and wrote two new questions per lesson; new voters answered and
voted on every change.

**No real person took part**, and the agents share a model family. Treat the new levels as better starting points,
not measurements. Nothing was posted to the live site.

| Course | Lessons | Questions | Average level, before → after | Levels corrected | Repaired | Retired | New | Wiki fixes |
|---|---|---|---|---|---|---|---|---|
| Statistics | 49 | 2,370 | 5.7 → 3.9 | 1,279 | 167 | 275 | 98 | 29 |
| Quantitative Finance | 73 | 2,920 | 5.6 → 3.4 | 1,755 | 161 | 172 | 143 | 44 |
| Bayesian Statistics, Graphical Models and Information Theory | 75 | 2,820 | 5.5 → 3.6 | 1,593 | 168 | 332 | 149 | 44 |
| Stochastic Processes, Stochastic Calculus and Time Series | 66 | 2,470 | 5.5 → 3.3 | 1,575 | 148 | 211 | 132 | 45 |
| Calculus, Discrete Mathematics and Optimization | 91 | 3,640 | 5.6 → 3.6 | 1,980 | 105 | 320 | 182 | 52 |
| Regression (first half) | 51 | 2,186 | 5.6 → 3.7 | 1,169 | 95 | 230 | 101 | 46 |
| Regression (second half) | 52 | 2,125 | 5.3 → 3.3 | 1,158 | 70 | 311 | 104 | 26 |
| Deep Learning and Functional Data | 74 | 3,791 | 5.6 → 3.3 | 2,198 | 128 | 438 | 146 | 57 |
| Machine Learning (first half) | 42 | 2,500 | 5.4 → 3.3 | 1,322 | 66 | 414 | 83 | 42 |
| Machine Learning (second half) | 43 | 2,580 | 5.6 → 3.2 | 1,430 | 107 | 374 | 86 | 36 |
| Python | 63 | 3,780 | 5.4 → 3.2 | 2,434 | 102 | 308 | 125 | 44 |
| **Total** | 679 | 31,182 | | 17,893 | 1,317 | 3,385 | 1,349 | 465 |

“Repaired” includes 126 numeric questions whose tolerance was above 5%. Tolerance is relative, and most of these
looked like absolute tolerances entered by mistake; they were converted and capped at 2% (5% where the question asks for an estimate).

Every lesson keeps at least 27 counted questions. In each course the three raters were within one level of each other
on 89–98% of questions.

The rules:

- **Levels** moved when all three raters were on the same side of the label and their median was at least 1.5 away.
- **Retired** means that all three raters voted to drop it and a named twin stays (or the stem was broken), that a writer
  found it beyond repair, or that at least two of three voters rejected the repaired version.
- **New questions** needed two of three votes and no agreed fault. They don’t count towards a student’s bar until 30 people
  have answered them.

- **Statistics:** the pooled t-test's direction was reversed in two questions and the wiki. A TOST sample-size key was $275$ and should be $347$. A median key was $48$ and should be $50$.
- **Finance:** a put price keyed as $3.76$ broke put–call parity; it is $3.24$.
- **Bayesian:** a key of $0.5714$ ignored the priors; it is $0.5$. One rubric used the wrong distribution's CDF.
- **Stochastic:** a key of $9$ should have been $18$. One rubric said investors with different views get different risk-neutral measures; they share one.
- **Foundations:** the wiki said one squeeze argument proves both trigonometric limits; it proves only the sine limit.
- **Regression:** a quantile-regression key and the wiki table were reversed; at $\tau = 0.1$, predicting too high costs more. Two survival questions counted fewer earlier events than was possible.
- **Deep Learning:** a graph question counted $10000$ nodes four hops away; it is $7290$. The wiki said temperature scaling keeps the ratios between class probabilities; it changes them.
- **Machine Learning:** a DBSCAN rubric and the wiki said a larger $\epsilon$ breaks up dense clusters; it can only merge them. A dendrogram rubric gave five clusters instead of two. Two small answers were keyed to one significant figure, so the accurate value was marked wrong.
- **Python:** one coding question failed every correct answer, because its tests only worked outside the app. `verify:items` now runs code the way the app does, so it catches this. Two pandas questions described errors as silent results.
- **Everywhere:** questions that opened with “Same setting” or “the previous result” and could not be answered on their own.

## Before this goes live

Deploy, then run `supabase/migrations/0024_relabel_other_courses.sql`. It covers every course in the table and is safe to
run again when more are added. It touches no student progress.
