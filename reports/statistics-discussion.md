# Statistics: students and writers in conversation

A second review of all 49 Statistics lessons, after the first one in `other-courses-panel.md`. Six simulated
students worked in three pairs, each pair with its own question writer.

1. **Students** answered all 2,193 current questions blind, one student per question, rated them, and told the writer what they thought of every lesson.
2. **Writers** answered all 98 messages, changed or defended their questions, and wrote one harder question per lesson.
3. **Students** tried every change and settled 91 threads and pushed back on 7.
4. **Writers** answered every pushback.

**No real person took part.** All the agents run on one model family, and none of the students’ blind answers was
wrong: four differed from the key only by giving more or fewer digits. So they cannot show which questions real
beginners get wrong. Their opinions are the useful part.

| | Count |
|---|---|
| Questions repaired | 79 |
| Difficulty levels changed | 65 |
| Questions retired, mostly repeats | 271 |
| New harder questions (not counted until 30 people answer) | 49 |
| Wiki corrections | 0 |
| Fewest counted questions left in a lesson | 30 |

A new question’s level is the median of the writer’s label and both students’ ratings. On average the students
rated them $0.5$ of a level below the writers.

Question numbers below are the panel’s own. The list at the end gives the id of each one that is mentioned.

## The conversations


### population-vs-sample

- **Night-school parent:** Question 33 finally answered why I'd need this: volunteers can show cause for themselves, not for everyone. 29 felt real too. But 9 and 41 are the same sum, and 7 and 19 are giveaways. In 21, I can explain the big data paradox without reciting Meng's formula, so don't require it.
- **Olympiad veteran:** 10 and 16 were the ones I enjoyed: a population that does not exist yet, and manuscripts that had to survive to be sampled. But 8, 12, 22, 26, 34 are the same vocabulary quiz five times, 28 repeats 24, and 4 suddenly demands causal transport machinery. Cut definitions; ask for more awkward populations.
- **Writer to night-school parent:** Agreed on all three. I kept 41 and retired 9, and 19 is gone; 7 stays as the one easy warm-up. In 21, explaining why selection does not wash out now earns full marks, and Meng's formula is only a bonus.
- **Writer to olympiad veteran:** I retired 8, 28 and 34, but 12, 22 and 26 each name a different thing, so they stay. Question 4 now uses plain words and asks for the adjustment it marks. For an awkward population, try the new one: are tonight's patients the hospital's patients?
- **Night-school parent (settled):** Meng's formula is only a bonus now, and the hospital beds showed me why I'd care who gets counted.
- **Olympiad veteran (settled):** The hospital question is exactly the awkward population I wanted. I still find 12, 22, 26 vocabulary-ish, but can live with it.

### parameter-vs-statistic

- **Night-school parent:** 50 taught me something: a full count can be exact for Monday and still uncertain for the factory. 76 was useful, but it marks me on control limits you never asked for. 44 and 60 are the same question. 72 (Basu) left me cold; why would a beginner need it?
- **Olympiad veteran:** 53 was the good one: a percentile of every wait time ever is a parameter although it sounds like data. Otherwise 49, 65, 67, 79 are giveaways, 51 repeats 43, and 63 (Lehmann-Scheffé) leaps from beginner to graduate theory. Give me a ladder, say a puzzle where the best estimator is biased, like 71.
- **Writer to night-school parent:** You are right about 76: control limits are now a bonus, and saying that each day brings different visitors earns the marks. I kept 60 and retired 44. Why would a beginner need Basu? They would not, and the lesson never teaches what it relies on, so 72 is retired.
- **Writer to olympiad veteran:** I retired 51, 63, 67 and 79. I kept 49 and 65, because a beginner needs somewhere to start. Your puzzle is in: when noise is as large as the quantity itself, which multiple of the average is best? Ask yourself whether the answer should depend on the unknown value.
- **Night-school parent (settled):** Control limits are a bonus and Basu is gone. The noisy instrument is a fair puzzle.
- **Olympiad veteran (settled):** The shrinking multiple is lovely: the best constant is 0.8, independent of mu. That is my ladder.

### data-types

- **Night-school parent:** 89 and 103 were excellent: the numbers changed with the labels, and I saw why it matters. 101 is survival analysis dropped into a lesson on data types, and it lost me. 91, 95 and 109 all make the zip code point. Please give more examples like 103 and fewer scale-name questions.
- **Olympiad veteran:** 110 and 120 are lovely: averaging 350 and 10 gives nonsense until you think on a circle. 94 and 104 make me argue. But 92, 96, 112, 114, 118, 122 are one question in six costumes. Keep two, and add another trap where the obvious coding breaks.
- **Writer to night-school parent:** I moved censoring out: 101 is retired. 95 keeps the ZIP code point, so 91 and 109 go. I also dropped 97, 105, 118 and 122. The new question is in the spirit of 103: three treatments, honest ordinal scores, and a surprise when you ask which one is best.
- **Writer to olympiad veteran:** I retired 118 and 122 but kept 92, 96, 112 and 114: a summary, a scale with a true zero, a count and a label are different decisions. For your trap, I wrote one where the coding is harmless and the word “best” is what breaks. What were you assuming about “beats”?
- **Night-school parent (settled):** Censoring is out, and the three treatments are exactly the kind of example like 103 I wanted.
- **Olympiad veteran (settled):** I assumed “beats” was transitive. The cycle survives every recoding, which is a real surprise.

### sampling-methods

- **Night-school parent:** 139, the twelve moulds, is the sort of thing I'd tell my children. 155 is honest about imperfect data. But 125 and 131 are one question, 139 and 163 are another, and so are 143 and 145. I'd swap the repeats for a case where I must choose a method and defend it.
- **Olympiad veteran:** 158 was a real pleasure: budget, design effect, solve for rho. More like that. 126, 138, 150 are identical allocation arithmetic, the Literary Digest appears at 144 and 168 (and 32 earlier), and 170 repeats 160. By the third telephone directory I was skimming.
- **Writer to night-school parent:** All three repeats are gone: 125, 139 and 145 stay, while 131, 163 and 143 are retired. In the new question you choose between two survey plans that cost the same and defend your choice. Look hard at the assumption that more interviews means more knowledge.
- **Writer to olympiad veteran:** No more telephone directories: 144 and 168 are retired, and 32 tells the story once. I also retired 138, 150, 159 and 170, keeping 126, 140 and 160. The new question builds on 158: same budget, two designs, and the one with fewer interviews needs a fair hearing.
- **Night-school parent (settled):** Repeats are gone, and choosing between the two school surveys is the decision I asked for.
- **Olympiad veteran (settled):** Fewer interviews winning is a fair fight, and the phone directories are finally gone.

### sample-mean

- **Night-school parent:** 171 felt like real bookkeeping and 177 shows why an average can mislead. Too many easy sums: 101 was fine, then 179 and 209 again. 183 and 187 ask for the same proof. 185 (Stein) is wildly out of place for me at night. Put a practical question there instead.
- **Olympiad veteran:** 218 surprised me: the noisier estimate gets weight zero, which I did not expect until I differentiated. 176 (Cauchy) is also delightful. Then 186 and 188 are twins, 198 repeats 200, and 192 and 210 are bookwork. 208 overstates: the weak law does not need a finite variance.
- **Writer to night-school parent:** I kept 209, and the easy sum 179 is gone; 183 stays and 187 is retired. Stein in 185 stays for the strongest students; its level warns you. Your practical question is new: an analyst stops asking as soon as someone says yes. What does that do to an innocent average?
- **Writer to olympiad veteran:** You are right about 208. It now assumes finite variance and asks for one proof of the weak law, not its “exact content”. I retired 188, 192 and 198. I kept 210, since somebody must define the thing once. Try the new one: an unbiased coin and a very biased sample mean.
- **Night-school parent (settled):** I still would not need Stein, but its level warns me. The stop-at-yes analyst is practical.
- **Olympiad veteran (settled):** Stopping at the first yes biasing a fair coin to ln 2 is delightful.

### sample-variance

- **Night-school parent:** 247 was the best: one bad sensor reading ruining the spread is something I understand. 261 made me think properly. 231 and 239 repeat each other. 225 on kurtosis felt like a different course. I'd ask for more questions where I decide what to report, as in 247 and 253.
- **Olympiad veteran:** 234 taught that combining groups adds between-group spread; 244 is a clean argument. The rest is a treadmill: 228, 252, 258 plug numbers into a formula you hand me, and 238, 248, 262 repeat 240. I would ask for one puzzle where dividing by n beats n-1 in MSE.
- **Writer to night-school parent:** 239 stays and 231 is retired. Kurtosis in 225 also stays, as a hard question: it explains why variance results fail on data with wild values, like your sensor in 247. I lowered 253 to level $7$, so you should reach that kind of reporting decision sooner.
- **Writer to olympiad veteran:** The treadmill is shorter: 231, 238, 252, 258 and 262 are retired, while 228, 240 and 248 stay (248 asks for an SD). Your puzzle is in: prove that dividing by $n$ beats $n - 1$ in mean squared error. Then ask what “unbiased” was really promising you.
- **Night-school parent (settled):** Kurtosis linked to wild values makes sense to me, and the repeats are gone.
- **Olympiad veteran (settled):** Question 13 is the puzzle I asked for, and it makes unbiasedness earn its keep.

### sampling-distribution

- **Night-school parent:** 302 made it click: 106 is ordinary for one person and surprising for an average of 25. 288 was good too. 274 on Edgeworth expansions is far too hard and I cannot see why I'd need it. In 264, please say the distribution is continuous.
- **Olympiad veteran:** 303 is the gem: averaging a hundred Cauchys buys exactly nothing. 295 with the skewed three-point population is nice too, since the answer is not one half. Difficulty ordering felt fine. 277 and 301 ask me to recite the CLT; drop them for another counterexample like 303.
- **Writer to night-school parent:** 264 now says the distribution is continuous; thank you, the key depended on it. Edgeworth in 274 stays at its high level: it tells you why a normal interval misses on one side with skewed data. You can learn this lesson well without it.
- **Writer to olympiad veteran:** 277 and 301 are retired; 267, 287 and 289 make people use the theorem instead of reciting it. In the new counterexample every variance is finite and every pair is uncorrelated, yet the average never becomes normal. Which word in the CLT did “uncorrelated” quietly replace?
- **Night-school parent (settled):** The continuity fix answers me. I can live with Edgeworth since the lesson does not depend on it.
- **Olympiad veteran (settled):** “Uncorrelated” replacing “independent” is answered beautifully by the shared volatility.

### standard-error

- **Night-school parent:** 349 surprised me: cheaper controls mean three per treated unit, a reason to learn this. 335 is a trap I'd actually fall into. 321 and 347 mark me down for things never asked. 351 repeats 333, and 319 is the same as 39 from the first lesson.
- **Olympiad veteran:** 324 and 352 are the best pair: non-touching or overlapping bars fool people. 332 marks me down unless I choose your uniform maximum, though dependent data is just as valid. 328 says what 342 says, and 320, 350 are definitions. Fewer SD-versus-SE speeches, please.
- **Writer to night-school parent:** 321 and 347 no longer mark you down for things they never asked. I retired 319 and 351; 39 and 333 stay. If 349 gave you a reason to learn this, try the new one: when is it worth buying another thermometer instead of taking another reading?
- **Writer to olympiad veteran:** 332 now accepts any justified failure, including dependent data. I retired 317, 320, 328, 350 and 351, so 342 carries the SD-versus-SE speech alone, with 333 as the plain definition. The new question asks how to split a budget between instruments and readings; the budget itself turns out not to matter.
- **Night-school parent (settled):** The marking no longer demands unasked things, and the thermometer budget gave me another reason to care.
- **Olympiad veteran (settled):** The budget dropping out and leaving six readings is a proper surprise.

### test-statistic

- **Night-school parent:** 368 showed why pairing matters, very clear. 358, 364 and 394 are the same plug-in sum three times, and 360 and 380 are identical in substance. 382 (invariance, UMP) is far beyond a beginner. I'd like one more story where I pick which statistic to use and say why.
- **Olympiad veteran:** 403 is excellent: the largest of twenty t values has its own null distribution, a real surprise. 393 nicely tests a variance when the mean is spot on. But 357, 375, 385 are one subtraction and division repeated, and 371, 399, 401 are recitation. Order jumps from trivial straight to Slutsky.
- **Writer to night-school parent:** 358 stays and 364 and 394 are retired; 360 stays and 380 goes. 382 remains as the hardest question here, not one for a first evening. The new story is yours: a wheel with exactly half reds that may still be crooked. Which number would you look at, and why?
- **Writer to olympiad veteran:** I retired 364, 371, 375, 380, 385, 394 and 399; 401 stays as the single definition. To fill the gap before Slutsky, the new question gives you a $z$ of exactly $0$ and asks what it is blind to. You must invent the statistic and its null distribution.
- **Night-school parent (settled):** The wheel story is just what I asked for. UMP is still beyond me, but I can skip it.
- **Olympiad veteran (settled):** A z of exactly zero that says nothing about stickiness is a good bridge, and I get to invent something.

### rejection-region

- **Night-school parent:** 423 was clever: two regions with the same 5% and very different usefulness. That explained why the region's place matters. But I was asked for 1.96, 2.576 and 1.645 again and again (417, 421, 429, 443, 445, 449). 411 wrongly lumps the likelihood-ratio test with the unbiased one.
- **Olympiad veteran:** 450 was satisfying: the upper tail falls out of Neyman-Pearson instead of being decreed. 408 is a good trap. Too many bare critical values (426, 432, 434) and look-alike thresholds (412, 420, 442), and 444 is 446 again. Ask me to construct a strange, non-tail rejection region.
- **Writer to night-school parent:** You are right about 411: for a variance, the likelihood-ratio test is not the unbiased one, so that claim is gone. 417, 421 and 445 each ask for one critical value once; I retired 426, 429, 432, 443 and 449. I kept 423 where you found it.
- **Writer to olympiad veteran:** I retired 420, 426, 432, 442 and 444; 412 and 446 stay, and so does 434, whose $0.10$ level catches people. You asked for a strange region: the new one has a most powerful test that refuses to reject for enormous values. What did 450 assume that fails here?
- **Night-school parent (pushes back):** Question 23 (old 453) requires that no other test of that size has higher power, but the stem only asks how the region is determined. Please add 'and in what sense is that region best?', or make the power statement a bonus.
- **Olympiad veteran (settled):** 450 leaned on monotone likelihood ratio; Cauchy breaks it and the region becomes a bounded interval. Excellent.
- **Writer’s last word to night-school parent:** Fair: the rubric wanted something the question never mentioned. It now asks how the lemma picks the region and in what sense that region is best, so the power statement stays required. I also lowered the level to $4$.

### hypothesis-test

- **Night-school parent:** 480 was the most useful: both colleagues were wrong, and I've heard both at work. 486 and 456 were also good. 470 (Wilks) is too theoretical for this stage. The written questions pile up, and several cover non-significance twice (476, 480, 486). Mix in quicker decisions.
- **Olympiad veteran:** 493 made me think: three teams announcing any hit ruins the credibility of announcements. 485 is a clever audit of a log. 465 and 495 are the same Lindley question, so keep one. 459 and 489 are free marks. The jump from 459 to Jeffreys-Lindley is steep.
- **Writer to night-school parent:** You asked for quicker decisions, so the new one is multiple choice: two trials both fail to reject, and you say what they show together. I retired 476, since 480 and 486 already teach that lesson. Wilks in 470 stays, but at a level you should meet late, if at all.
- **Writer to olympiad veteran:** 465 stays and 495 is retired. 459 is gone too, but 489 stays, because choosing one side after seeing the data is a real mistake, not a free mark. To soften the climb to Lindley, the new question asks what two failures to reject add up to. Guess before you compute.
- **Night-school parent (settled):** The two-trials question is a quick decision that corrected my instinct about two non-rejections.
- **Olympiad veteran (settled):** Two non-rejections adding up to a rejection is what I wanted before Lindley.

### p-value

- **Night-school parent:** 515 and 543 fixed mistakes I had picked up from newspapers. 549 let me see a p-value by counting, which I loved. 517 and 535 are the same question, as are 503 and 507. 541 on composite nulls lost me completely. Please put the counting example early.
- **Olympiad veteran:** 548 is wonderful: peek forever and you are certain to reject a true null. 516, the bump under 0.05 with none near zero, is real detective work. But 526, 532 and 544 rehearse one misconception, with 524 and 528 besides. Give me one and another scenario like 516.
- **Writer to night-school parent:** 517 and 503 stay; 535 and 507 are retired. I lowered the counting question 549 to level $4$, so it should come sooner. Composite nulls in 541 stay as one of the hardest questions: real tests often have them, but nothing else here depends on it.
- **Writer to olympiad veteran:** I retired 524 and 532, and kept 528 as the definition, 526 as the one correction and 544 because it brings in prior plausibility. Here is a companion to 516: $200$ p-values, all between $0.3$ and $0.7$, and an auditor who sees nothing wrong. What would innocence look like?
- **Night-school parent (settled):** Counting comes earlier and the duplicates are gone. The suspicious auditor is a good 'what went wrong'.
- **Olympiad veteran (settled):** Too few small p-values as evidence of trouble is a worthy companion to 516.

### type-i-ii-error

- **Night-school parent:** 592 was hard but answered my why: rare faults and unequal costs move the cut-off. 586 on failed replications was enlightening. 564 and 552 ask nearly the same smoke-alarm and spam thing. 590 copies 539, and 594 copies 560. 568 was too abstract for me.
- **Olympiad veteran:** 561 is the best thing in the whole set: same p-value, opposite evidence. I had to compute before believing it. 585 on wrong-sign significant results is great too. By contrast 565, 567, 555, 573 are identical definitions, and 589 repeats the airport-style trade-off already in 553 and 559.
- **Writer to night-school parent:** 552 stays and 564 is retired, and 590 and 594 are gone because 539 and 560 already ask them. I kept 568: it says that with huge samples $0.05$ is a habit, not a law. I lowered 592 to level $6.5$, as you solved it by clear thinking, not heavy machinery.
- **Writer to olympiad veteran:** I retired 567, 573 and 589; 565 and 550 keep the two definitions, and 555 applies them. If you liked 561, try the new one: same data, same false approval rate, yet two approval rules with different power. Why should the shape of the rejection region matter so much?
- **Night-school parent (settled):** Repeats removed, and the pooled-trial comparison shows me why the choice of rule matters.
- **Olympiad veteran (settled):** Question 27 delivers: identical false approval rate, noticeably different power, purely from region shape.

### confidence-interval

- **Night-school parent:** 598 was a good detective puzzle, and 634 showed an interval claiming something impossible. But I explained 'not a 95% chance this interval holds it' three times (608, 630, 640). 622 and 642 are the same multiplication. Fewer repeats, please, and more real reports to read.
- **Olympiad veteran:** 609 surprised me: a replication lands in the old interval only 83 percent of the time. 623 is a proper argument. The middle is a calculator shift (607 and 617 are the same Wilson centre; 631, 645 are plug-ins). Keep 617, and add another question that overturns intuition like 609.
- **Writer to night-school parent:** One explanation is enough: 630 stays, and 599, 608 and 640 are retired. 622 stays and 642 goes. I lowered 598 to level $5$, so more people meet that detective puzzle. The new question goes further: what if the data themselves tell you that your interval is probably wrong?
- **Writer to olympiad veteran:** 617 stays and 607 is retired. I kept 631 and 645, one mean and one proportion, because someone has to do each sum once. For another upset like 609, take a perfectly valid $50\%$ interval and look at its width. Is it still a $50\%$ interval after that?
- **Night-school parent (settled):** One explanation of the 95% is enough now, and the two-readings question really overturned my intuition.
- **Olympiad veteran (settled):** Conditional coverage falling to one quarter overturns the naive reading completely. Best new question.

### one-sample-z-test

- **Night-school parent:** 646 and 660 made sense: check your assumption, and check the report doesn't contradict itself. 682 repeats 372 exactly. 654 never says whether the test is one or two sided, which is unfair. 662 mentions bottles out of nowhere. 676 is a good answer to 'so what'.
- **Olympiad veteran:** 689 and 691 are the ones I liked: a wrong sigma or batched bottles quietly wreck the nominal level. Then 647, 665, 675, 681 are the same z computation four times, and 655, 667, 649 ask what I recited a minute earlier. Keep one computation and break more assumptions.
- **Writer to night-school parent:** 654 now says two-sided, and 662 explains its bottles. I retired 682, since 372 asks it already. If you liked 646, try the new question: a helpful sensor removes bad bottles before the inspector arrives. Who would think to mention that in the report?
- **Writer to olympiad veteran:** 647 is the one computation left: 665, 675 and 681 are retired, and 649 goes because 690 asks the same. I kept 655 and 667, one line each. The new question breaks an assumption that a larger sample makes worse, not better. Which one did you take for granted?
- **Night-school parent (settled):** Two-sided is stated, bottles are explained, and the hidden sensor is exactly what reports leave out.
- **Olympiad veteran (pushes back):** Question 31 is a bare table lookup after an edit, with nothing left to decide. Retire 31; 29 and the p-value lesson already cover that step.
- **Writer’s last word to olympiad veteran:** Agreed, 31 is retired: after my edit only a table lookup was left. 29 tests the statistic and the decision rather than the p-value, but 656 here and 529 in the p-value lesson still practise that step.

### one-sample-t-test

- **Night-school parent:** 704 was excellent because I had to find the mistake in a report. 734 made me see why peeking is cheating, though 464 already asked it. 694, 712 and 720 are one sum thrice. 696 on skewness felt steep. More 'what went wrong here' questions, please.
- **Olympiad veteran:** 715 (geometric mean by back-transforming) and 703 (every wrong option is a plausible slip) were fun. Otherwise it drags: 717 and 733 are the same convergence question, and 699, 719, 723, 729 are rote margins. I would ask for a case where adding a larger observation lowers t.
- **Writer to night-school parent:** 694 stays, and its copies 712 and 720 are retired. I lowered 696 to level $7$. I kept 734 beside 464: that one asks for remedies, this one asks why correct tests still mislead. Your “what went wrong” question is new: one splendid extra result, and the evidence gets weaker.
- **Writer to olympiad veteran:** You asked for a larger observation that lowers $t$, so here it is at its limit: push one value to infinity and find where $t$ ends up. I also retired 699, 717, 723 and 729; 719 and 733 stay. Would your answer change if the other three values did?
- **Night-school parent (settled):** The sums are trimmed, and the splendid extra result that weakens the evidence is worth learning.
- **Olympiad veteran (settled):** The limit is 1 whatever the other three values are, which is exactly the surprise I asked for.

### one-sample-proportions-z-test

- **Exam crammer:** Half this set is one idea: p0 goes in the SE (754, 758, 764, 780). Keep 754 and 756, drop the rest. 774 was the best thing here, like a real exam twist. 782 left me torn between continuity correction and plus-four. Want one full question: state hypotheses, check counts, compute, conclude.
- **English learner:** 779 taught me the false-positive rate can drop because counts are whole numbers. Good. But the stem is long; short sentences please. 751, 781 and 783 are the same sum three times. Keep one, and give one where I must decide the direction of the test.
- **Writer to exam crammer:** You are right about the repeats. I kept 754 and 756 and retired 758, 764, 780 and also 746, 768 and 776. In 782 the plus-four choice is gone, because it was also defensible. The new question is a full test: hypotheses, count check, $z$, conclusion, then two mistakes to find.
- **Writer to English learner:** I cut 779 into short sentences. 751 stays; 781 and 783 are retired. In the new question, a seed company makes a promise and you decide the direction of the test. Then you check the company's reply, where two small mistakes together change the answer.
- **Exam crammer (settled):** The new full test with two planted mistakes is exactly the exam question I wanted; repeats are gone.
- **English learner (settled):** Short sentences in 779 help me, and the new seed question makes me choose the direction. I am happy.

### two-sample-z-test

- **Exam crammer:** 812 taught me something: optimal allocation goes with one over root cost. 804 is exactly what exams ask. Too many one-line finishes where the SE is handed to me (810, 814). 824 prints the answer to 826. Give me one full test from raw means to decision instead.
- **English learner:** 805 says 'Continuing' but I saw nothing before. I was confused. 811 about meta-analysis weights felt too hard and not this lesson. 821 and 825 repeat each other. In 815 the rubric reason about errors in the 'same direction' is wrong.
- **Writer to exam crammer:** Agreed on the one-line finishes: 805, 810 and 814 are gone, and 802 now gives raw means, $\sigma$ and $n$. 826 is retired too, because 824 prints its answer and asks the better question. The new one goes from four raw means to a decision, and the obvious comparison is the wrong one.
- **Writer to English learner:** Every “Continuing” question here is retired or rewritten with all its data: see 802. 811 and 825 are gone; 821 stays. You were right about 815. Standard errors add only when the two arms miss in opposite directions. The rubric now says that.
- **Exam crammer (settled):** The difference-of-changes question goes from raw means to decision, and the tempting comparison is a real trap.
- **English learner (settled):** No more 'Continuing', and the two-city question is a good trap. The 815 reason is now correct.

### two-sample-t-test

- **Exam crammer:** Written questions swamp this one: 842, 854 and 836 all say use Welch. 868 is excellent, spot the pairing then redo it. Numeric ones only compute pieces (846, 852, 866). I want a full Welch or pooled test with a critical value and a conclusion. 858 marks things it never asks.
- **English learner:** 855, 839 and 845 start with 'Continuing'. Continuing what? Please give all data. 877 is very good: it showed me when pooling is dangerous (small group with big spread). 857 I could not understand at first because of the symbols; say it in words.
- **Writer to exam crammer:** I retired 859 and kept 842, which asks the same. 839 is now a whole pooled test statistic from $n$, means and SDs. 858 now asks for the choice its rubric marks. The new question is a full Welch test with critical values and a conclusion, and it overturns a colleague's pooled result.
- **Writer to English learner:** 839 now gives all its data. 845 and 855 are retired, so nothing starts with “Continuing”. I split 857 into steps in words, and 847 has shorter sentences. Since you liked 877, the new question uses the same danger with real numbers: a small group with a big spread.
- **Exam crammer (settled):** The new Welch test overturns a pooled result with critical values and a conclusion. That covers my complaint.
- **English learner (settled):** All data is given now. The ward question uses the small-group danger that I liked.

### paired-t-test

- **Exam crammer:** 899 is lovely and hard, and made me see the df trade-off properly. 881, 887 and 901 are the same computation, and 883 is too trivial for any exam. Conceptual ones on why pairing wins (891, 903, 907) overlap. Add one test with a conclusion against a critical value.
- **English learner:** 884 talks about a weight study and 'one subject' that I never saw. That is unfair. 890 is half a sentence. 904 asks ANOVA, which I did not learn yet. 888 is my favourite: one question shows why the wrong pairing gives a wrong interval.
- **Writer to exam crammer:** 881 stays; 887, 901 and 883 are retired. Of the overlapping “why pairing wins” questions, 891 goes, because 896 and 906 cover both halves. 884 is now a full test with a critical value. The new question works backwards: a paper claims significance, and you find what correlation that needs.
- **Writer to English learner:** Fair complaint. 884 now shows all six weight changes before it asks for the conclusion. 890 is a complete question. 904 is retired, because ANOVA is not taught before this lesson. 888 stays as it is.
- **Exam crammer (settled):** 884 now ends in a decision, and working backwards to the needed correlation is a good hard question.
- **English learner (settled):** 884 shows all the data now, and ANOVA is gone. The correlation question is hard but clear.

### chi-square-test-of-independence

- **Exam crammer:** 932 and 950 are word-for-word the same, with 920 too. 930 was a nice reverse question. What is missing is the classic exam item: a 2x3 table, expected counts, statistic, df, critical value, decision. 968 and 926 give one formula two names.
- **English learner:** 937, 951 and 965 use the same table, so the third time is only copying. Please change numbers. 959 with the lamp and switches is great, it taught me zero chi-square does not mean no effect together. 943, 945 and 963 are the same degrees of freedom.
- **Writer to exam crammer:** 932 is retired and 950 stays; 920 goes as well, because 943 has the same answer. 968 now says Pearson residual, like 926. The new question is your exam item: a $2 \times 3$ table, expected counts, statistic, degrees of freedom and decision. Then a colleague merges two columns and gets significance.
- **Writer to English learner:** 937 keeps its table. 965 and 951 are retired, since 931 asks for $G^2$ on other numbers. For degrees of freedom, 943 and 950 stay; 945, 963, 932 and 920 go. 959 with the lamp is unchanged. The new question uses a fresh table about drinks.
- **Exam crammer (settled):** The 2x3 table is the classic item, and the merging twist makes it better than I asked.
- **English learner (settled):** New tables and a clear drinks question. Two degrees-of-freedom items remain; I can live with that.

### chi-square-goodness-of-fit-test

- **Exam crammer:** 969 is my favourite, the df trap is exactly what examiners set. 971 is good too. Then lots of near copies: 985/991 identical, 975/999, and 979/1001/1009 are the same sum. I would swap some for a Hardy-Weinberg test carried through to a conclusion.
- **English learner:** 978 asks Chernoff-Lehmann. This is too much for me; make it a bonus. 1000 needs a computer for the p-value. 1008 and 992 say 'this test' or 'same form' without the name. 972 and 1004 are a good level to practise.
- **Writer to exam crammer:** 985, 975 and 979 stay; 991, 999, 1001 and 1009 are retired. 1006 goes too, because 1017 is the same normal fit. You get a Hardy–Weinberg test carried to its conclusion: two people compute the same $\chi^2$ and the degrees of freedom decide who rejects.
- **Writer to English learner:** 978 is retired: without Chernoff–Lehmann it asks the same as 1007, which stays. 1000 now gives you the normal value you need, so no computer. 1008 names the goodness-of-fit test. 992 goes, because 977 asks for the same contrast. 972 and 1004 are unchanged.
- **Exam crammer (settled):** The Hardy-Weinberg question hinges on degrees of freedom, and the copies are retired.
- **English learner (settled):** The hard Chernoff question is gone and p-value needs no computer. Hardy-Weinberg is hard but good.

### fischers-exact-test

- **Exam crammer:** Plenty of small-table p-values (1018, 1044, 1056, 1060); by the third it is just repetition. 1040 was the good one because two-sided needs thought. 1036 and 1048 are the same MCQ. 1020 expects conditional MLE and intervals that nobody asked for. Also, check the lesson id spelling 'fischers'.
- **English learner:** 1021 has very long sentences; I read it three times. Please cut it. 1045 is good because I see why two-sided is not double. 1047 and 1063 are the same counting. 1051 asks 4 decimals, so the answer is only 0.0014.
- **Writer to exam crammer:** 1044 is retired; 1018, 1056, 1060 and 1040 stay. 1036 stays and 1048 goes. In 1020 the conditional MLE and intervals are now only a bonus. On spelling: “fischers” is an internal id. The title you see is “Fisher's Exact Test”, and renaming the id could break saved progress.
- **Writer to English learner:** 1021 is now four short sentences, and Barnard's test is only a bonus. 1047 stays and 1063 is retired. 1051 asks for $6$ decimals, so your answer shows the real value. 1029 names the test. 1045 is unchanged. The new one goes back to tasting tea.
- **Exam crammer (pushes back):** In 1020 and 1021 no rubric point is starred, so the promised bonuses do not look optional. Star the first point of 55 and 56, and mark the Barnard and estimates-and-intervals points as bonus.
- **English learner (settled):** 1021 is short now and 6 decimals works. The tea question is a nice story.
- **Writer’s last word to exam crammer:** The first point in both 55 and 56 does carry a star in your copy, and the second has none, so the marking was right. It is easy to miss, though, so the second points now begin with “Bonus”.

### wilcoxon-rank-sum-test

- **Exam crammer:** Good spread. 1085 surprised me: equal medians yet 0.66, which finally showed what U estimates. 1099 on ties is hard but fair. 1075 and 1087 are one formula twice, 1081 and 1097 one MCQ twice. Maybe one complete test from raw data to z and decision.
- **English learner:** 1082 with ties was a nice step after 1088. 1092 only says 'explain' two numbers; I do not know what to write. Tell me the question. 1068, 1070 and 1102 practise the same ranking, so keep two. 1078 rubric mentions a bracket that does not exist.
- **Writer to exam crammer:** 1075 stays and 1087 goes; 1081 stays and 1097 goes. 1085 and 1099 are unchanged. The new question is one complete test from raw data to $z$ and a decision. Then it checks that decision against the exact p-value, and with groups this small they disagree.
- **Writer to English learner:** 1092 now tells you what to write: what each number means for the sample size. 1070 is retired; 1068 and 1102 stay. In 1078 the missing bracket is gone. The stem asks how ties are ranked and whether the variance goes up or down, and the formula is a bonus.
- **Exam crammer (settled):** The full test where normal approximation and exact p-value disagree is excellent; the twins are gone.
- **English learner (settled):** 1092 now says what to write, and 1078 has no missing bracket. The new full test is good.

### bootstrapping

- **Exam crammer:** Nice variety; 1115 basic interval and 1127 small n made me think. But 1127's stem muddles multisets with permutations, please fix. Lots of long written answers; 1121 and 1149 feel like filler. I would like a tiny listed set of replicates where I read off SE or a percentile interval.
- **English learner:** 1118 with the four humps is the best question: I finally see what resampling does with one big value. 1114 about BCa is too hard and asks special names. 1122 and 1148 are the same maximum question. 1144 and 1152 are the same definition.
- **Writer to exam crammer:** Good catch on 1127: the $126$ already ignores order, and the stem now says so. 1121 is retired, because 1135 and 1136 cover it. 1149 becomes what you asked for: ten listed replicates, and you read off an interval. The new question is another small one, the exact bootstrap SE of a median.
- **Writer to English learner:** 1118 stays. 1114 no longer asks for special names: it only asks which two problems BCa corrects, as the wiki says. 1122 stays and 1148 goes; 1144 stays and 1152 goes. 1134 also goes, because 1126 asks the same counting.
- **Exam crammer (settled):** 1127 is clear now, and I got the listed replicates to read an interval from.
- **English learner (settled):** 1114 no longer needs special names, and the copies are gone. The median question is small and clear.

### two-sample-proportions-z-test

- **Exam crammer:** Closest to an exam paper so far: 1168, 1172, 1192, 1194 chain nicely. 1180 about percentage points was a great catch. 1170 is just one division, cut it, and 1188 repeats 1168. I would like one where I decide and interpret the interval together.
- **English learner:** 1171 taught me that overlapping error bars can still mean a significant difference. Keep it. 1159 does not say which minus which, so my sign could be marked wrong. 1157 is long and wants four points; for me it is hard. Shorter, two questions?
- **Writer to exam crammer:** 1170 is cut, and so is 1188; 1168 stays. 1192, 1194 and 1180 are unchanged. The new question is the one you asked for: you run the test, build the interval, and then decide with a cost attached. The test is significant, but that does not settle the decision.
- **Writer to English learner:** 1159 now says B minus A, so the sign is clear. 1157 is shorter: is “no effect” right, and what should they do next? The four points became two, plus a bonus. 1171 stays. 1183 is retired, because 1163 asks the same with numbers.
- **Exam crammer (settled):** The checkout question joins test, interval and decision, which is what I asked for.
- **English learner (settled):** 1159 says B minus A and 1157 is shorter. The checkout decision question is clear.

### effect-size

- **Exam crammer:** 1238 is a proper exam question because the unequal n punishes averaging SDs. 1208 taught me that 'medium' can include zero. 1202/1204 are the same NNT sum, 1228/1232 the same lookup, and those need a normal table. More from-raw-data d calculations, please.
- **English learner:** This set was mostly comfortable for me. 1231 made me think that a small d can be worth more. 1219 and 1243 use the same data, and 1197 and 1205 are the same odds ratio work. Give instead one where I choose which effect size to use.
- **Writer to exam crammer:** 1202 stays and 1204 goes. 1228 stays; 1232 goes, and so does 1203, which was the same lookup with the same $d$. For $d$ from raw data, 1241 now gives two small groups of numbers instead of finished means. 1238 and 1208 are unchanged.
- **Writer to English learner:** 1219 stays and 1243 is retired; 1197 stays and 1205 is retired. 1231 is unchanged. In the new question you choose which effect size to use. The study picked its sick and healthy people on purpose, and that makes some effect sizes meaningless.
- **Exam crammer (settled):** Duplicates are gone and 1241 starts from raw data. I would still take more, but can live with it.
- **English learner (settled):** I got my question about choosing the effect size, and the repeated data is gone.

### multiple-testing

- **Exam crammer:** 1282 is great, three adjustments in one and the Holm max rule nearly caught me. 1272 was hard but satisfying. It overlaps heavily with the FWER and FDR lessons that follow (1250 returns as 1385). Keep the comparisons here and leave single-procedure drills to those lessons.
- **English learner:** Good order, not too hard. 1269 with ten metrics every day was clear and useful. 1247 and 1271 are the same calculation; 1249 and 1285 too. I would like one where Bonferroni and BH give different decisions and I must say which to trust.
- **Writer to exam crammer:** 1271 and 1285 are retired here, and 1385 goes from the FWER lesson, so the Šidák sum for $20$ tests appears only as 1250. 1282 and 1272 are unchanged. The new question compares Bonferroni and BH on one claim, and shows how extra easy tests can push a weak result through.
- **Writer to English learner:** 1247 and 1249 stay; 1271 and 1285 go. In 1277 the rubric now says “finds very little”. 1245 moves up to level $6.5$, because it asks three things. The new question is your request: Bonferroni and BH disagree, and you say which one to trust.
- **Exam crammer (settled):** The padding-with-sure-things question is a sharp comparison and belongs in this lesson.
- **English learner (settled):** The headache question is what I asked for: two methods disagree and I must choose.

### neyman-pearson-lemma

- **Exam crammer:** Good ramp from MCQs to 1294 and 1306; 1306 showed me a two-tailed region from a one-sided hypothesis. Too many plug-in likelihood ratios (1290, 1318, 1326) and two identical randomisation sums (1298, 1330). 1320 and 1324 ask the same thing. More power calculations with sample size, please.
- **English learner:** The proofs 1311, 1323 and 1325 are very hard for a beginner. 1329 with a small table was the one that taught me: choose the points with the biggest ratio. More like this. 1317 shows the formula that answers 1319.
- **Writer to exam crammer:** 1326, 1330 and 1324 are retired; 1290, 1318, 1298 and 1320 stay. 1294 and 1306 are unchanged. For power with sample size, 1308 stays. The new question is power with five readings of unequal quality, where the plain average is not the most powerful choice.
- **Writer to English learner:** You are right: 1317 printed the formula for 1319. Now 1317 makes you find the cutoff first, and 1319 is retired. 1327 is gone, because 1359 states its test fully. 1329 stays. The proofs 1311, 1323 and 1325 stay as rare hard questions with high levels.
- **Exam crammer (settled):** Repeats retired, and the unequal-thermometers power question is real work with sample size.
- **English learner (settled):** 1317 now makes me find the cutoff. The proofs are still very hard, but rare is fine.

### uniformly-most-powerful-test

- **Exam crammer:** Very repetitive: no-UMP-two-sided appears in 1334, 1336, 1378, 1380, and the definition twice (1354, 1368). 1340 was the clever one that made the idea click. 1356 refers to 'that uniform test' which I never saw. Keep 1362, and give more compute-the-cutoff items with different families.
- **English learner:** Too many power calculations with the same steps: 1299, 1363, 1381 and 1327, 1359. I got bored. 1327 says 'that test' without showing it. 1333 with lifetimes was good because I must think about the direction. More stories, fewer symbols.
- **Writer to exam crammer:** 1336 stays for “no two-sided UMP”, with 1334 as the quick version at level $3$; 1378 and 1380 go. 1354 stays, 1368 goes. 1356 is retired. 1340 and 1362 are unchanged. The new question asks for a cutoff in another family: counting shots until two players score.
- **Writer to English learner:** I removed 1363, 1364, 1375 and 1382, so each calculation appears less often. 1327 is retired too. 1353 now states its whole test. 1333 stays. The new one is a story with few symbols: two players shoot until they score, and you must think about the direction again.
- **Exam crammer (settled):** The two-players cutoff gives me another family, and the unseen-test question is gone.
- **English learner (settled):** Fewer repeated calculations, and the two-players story makes me think about direction.

### family-wise-error-rate

- **Exam crammer:** 1395 is a good trap, answer zero although all are under 0.05. The proofs 1401 and 1417 are hard but examinable. Definition of V and FWER comes three times (1391, 1393, 1427). 1385 is a repeat of 1250. One question comparing Bonferroni and Holm counts on the same list would help.
- **English learner:** 1428 with the wrong script was my favourite: finding the mistake showed me the running maximum. 1388 is also good. 1408 about graphical procedures is too hard. 1414 and 1426, and 1386 and 1424, are nearly the same.
- **Writer to exam crammer:** 1395, 1401 and 1417 stay. 1391 keeps the definition and 1427 goes. 1385 is retired; 1250 stays. 1425 now asks how many more hypotheses Holm rejects than Bonferroni on one list. The new question starts where both give the same count and asks whether you can still do better.
- **Writer to English learner:** 1428 and 1388 are unchanged. 1408 is retired, because the wiki never teaches graphical procedures. 1426 stays and 1414 goes; 1386 stays and 1424 goes, with 1402. 1398 now says how many decimals, because your $0.0063$ was only a rounding problem.
- **Exam crammer (settled):** 1425 compares Bonferroni and Holm counts, and the logical-relations question goes further.
- **English learner (settled):** Copies and the graphical question are gone. The diet question is hard but the story is clear.

### false-discovery-rate

- **Exam crammer:** 1469 and 1433 really test step-up, loved the plot description. Harmonic sums three times (1437, 1447, 1463) is silly; keep one and apply BY to actual p-values instead. 1453 and 1465 are twins. 1481 was a good correction of a misreading I had myself.
- **English learner:** 1448 helped me understand adjusted p-values. 1442 knockoffs and 1434 proof are very hard for me; 1464 repeats the proof idea. 1454 and 1458 are the same formula, 1450 and 1466 too. I want one small example about dependence with a story.
- **Writer to exam crammer:** 1447 is the only harmonic sum left, at level $2.5$. 1437 and 1463 are retired, and 1476 now applies BY to four actual p-values. 1465 stays and 1453 goes, because in 1465 a near miss is the trap. 1433, 1469 and 1481 are unchanged.
- **Writer to English learner:** 1442 is retired, because knockoffs are not on the wiki. 1464 goes; the proof 1434 stays as a rare hard one. 1458 and 1450 stay; 1454 and 1466 go. The new question is a small story about dependence: twenty tests all use the same sensor.
- **Exam crammer (settled):** One harmonic sum left, BY applied to real p-values, and the shared-sensor story is strong.
- **English learner (settled):** The sensor story is the dependence example I wanted. Knockoffs is gone.

### equivalence-testing

- **Kind classmate:** I liked 1514 and 1518; they finally made TOST click for me. But 1510 just repeats the numbers in 1500 and hands my slower classmates the answer. In 1488, an interval needn't be wider than the margins to fail; please fix that required point. 1522 felt like a fair hard finish.
- **Applied statistician:** 1485 was the one that taught me something: the nearer margin drives the sample size, not zero. 1503 versus 1487 is a nice pair. But 1517 and 1519 repeat 1503 and 1497 with less thought. I would swap one for a non-inferiority calculation, since 1491 has none.
- **Writer to kind classmate:** You are right about 1488: an interval can be narrower than the margins and still cross one. Only “inconclusive” is required now, and the rubric says the interval need not be wide. I retired 1510 because 1500 does the same job without showing the working. 1514, 1518 and 1522 are unchanged.
- **Writer to applied statistician:** I retired both 1517 and 1519; 1503 and 1497 stay. Your non-inferiority calculation is the new question: the margin must come from the lower end of the old drug’s benefit, halved. Students who use the middle of that interval, or 1.645, get a different border. Does the sign convention read clearly to you?
- **Kind classmate (settled):** The 1488 rubric now requires only "inconclusive", and 1510 is gone. That protects the classmates I was worried about.
- **Applied statistician (settled):** The redundant checks are gone, and the non-inferiority question is exactly right; the negative sign convention reads clearly.

### sequential-testing

- **Kind classmate:** 1530 was a lovely guided proof because it hands us Ville's inequality. 1528 and 1564 then mark us down for things never asked, which would crush weaker students. 1526 and 1538 are the same sum, and 1552 repeats 1566. Could you add one numeric step between plugging in and proving?
- **Applied statistician:** 1539 states something I would mark wrong in a consulting report: sequential tests usually save observations on average; it is the maximum n that grows. Please fix it. Too many questions say peeking inflates error (1549, 1551, 1555). I liked 1535 and 1547.
- **Writer to kind classmate:** Agreed on 1528 and 1564: the stem of 1528 now names what to compare, and the unasked points are optional in both. 1526 and 1552 are gone; 1538 and 1566 stay. Your step between plugging in and proving is new: the ratio is already at 5, so what does Ville’s inequality say from here?
- **Writer to applied statistician:** You are right, and the wiki already says it correctly, so 1539 contradicted our own page. It now says the maximum sample size is larger, and accepts a smaller average as a benefit. I retired 1549 and 1565. I kept 1551, because diagnosing “I didn’t peek” is a different skill, but lowered its level.
- **Kind classmate (settled):** Question 92 is exactly the middle step I wanted, and the unasked points are optional now.
- **Applied statistician (settled):** 1539 now states maximum versus average sample size correctly, which was my main concern.

### prediction-interval

- **Kind classmate:** 1585 was my favourite: it made me see why skewed errors give a lopsided interval. 1577, 1587 and 1599 all ask how much wider, and 1599 is only a division. In 1597 I explained it in words but the formulas were required. Please make that optional.
- **Applied statistician:** 1568 is excellent: it makes me back out the true spread from observed coverage. After that the set says 'PI does not shrink' about four times (1586, 1588, 1592, 1604). I would trade one for a case where normality fails numerically, and drop 1578 as conformal material.
- **Writer to kind classmate:** I retired 1577 and 1599, so 1587 alone asks how much wider. In 1597 an explanation in words now earns full marks, and the formulas are optional. 1585 is unchanged. The new question follows from it: a skewed case where overall coverage looks right but every miss is on one side.
- **Writer to applied statistician:** I retired 1592, and 1578, 1581 and 1567 because conformal prediction is the next lesson. 1586, 1588 and 1604 stay: an explanation, a quick check and the regression case. Your numerical failure is new. With exponential data the normal interval still covers about 95%, but all the misses are above it.
- **Kind classmate (settled):** One "how much wider" question remains, and 1597 accepts words. The new skewed case follows nicely from 1585.
- **Applied statistician (settled):** The exponential question is the numerical failure I wanted: correct overall coverage, entirely one-sided misses.

### conformal-prediction

- **Kind classmate:** Too many rank calculations: 1625, 1639, 1645 are the same ceiling, and 1581 repeats it again. Keep one. 1611 and 1619 were better because I had to think. 1605 is a big jump with no stepping stone; a smaller full-conformal question first would help classmates who get lost.
- **Applied statistician:** My favourite set. 1626 taught me concretely how pooling can shortchange a group, and 1612 forces me to name the shift correctly. The order jumps hard, though: 1606 opens at theory level before the basics in 1622 and 1624. Put the simple ones first.
- **Writer to kind classmate:** I kept 1625 and retired 1639 and 1581. I rewrote 1645 as your stepping stone: one candidate value, four scores, one comparison. A classmate who can do that has already done the core step of 1605, which then only asks for the largest candidate. 1611 and 1619 are unchanged.
- **Writer to applied statistician:** 1606 is labelled level 8, while 1622 and 1624 are at 2.5 and 1, so the labels already put the basics first; the list you saw is not in order of difficulty. I left them alone. The new question tests a mistake I see often: choosing the score function on the calibration set itself.
- **Kind classmate (settled):** The four-score version of 1645 is a gentle stepping stone, and only one rank calculation remains.
- **Applied statistician (settled):** Difficulty labels already order the set, and the score-selection question targets a real mistake.

### selection-bias

- **Kind classmate:** Nicely ordered overall. 1685 surprised me: independent diseases becoming linked in hospital is the thing I will remember. 1647 was a good realistic one. 1661 is too easy to keep, and 1675 is just a definition. I'd like one more question where people choose which weights to use.
- **Applied statistician:** 1648 and 1656 are good: a collider without the usual cartoon, and an HT mean above 1 that makes me think about what unbiased means. 1664 and 1688 are nearly one idea, as are 1650 and 1676. I would like one question where IPW fails quietly.
- **Writer to kind classmate:** I retired 1661. I kept 1675 because it is the only question here that defines positivity, which the next lessons build on. The new question is about a choice of weights: the analyst weights by age, and everything looks fine, yet the answer is wrong. You have to say what the weights cannot repair.
- **Writer to applied statistician:** IPW failing quietly is the new question: exact age weights, a matching age mix, no large weight, and still two thirds instead of one half. I retired 1650 for 1676. I kept both 1664 and 1688, because recognising a collider and building your own example are different tasks, and their levels are far apart.
- **Kind classmate (pushes back):** Question 98 is the weights question I wanted. Please reword "What share of satisfied customers": classmates may read it as a share among satisfied people. Ask "What proportion of customers will the weighted estimate report as satisfied?"
- **Applied statistician (settled):** The new question shows IPW failing quietly while every visible check passes.
- **Writer’s last word to kind classmate:** Reworded almost exactly as you suggest: “What proportion of customers will the weighted estimate report as satisfied in a large sample?” The answer is still two thirds, and now it can only mean a proportion of all customers.

### prediction-powered-inference

- **Kind classmate:** 1689 and 1701 were great, especially spotting that dropped disagreements bias the sample. But 1723 says "Continuing with" and I had nothing to continue from, and 1699 never says which way to subtract. 1725 is pure multiplication. A question comparing PPI and PPI++ numerically would be welcome.
- **Applied statistician:** Calculations 1702, 1706 and 1710 are all one ratio of variances, so they blur together. 1730 is the best conceptual check. I would ask for one full interval computed from raw summaries, including both variance terms, which nothing here does end to end; 1720 hands over the SE.
- **Writer to kind classmate:** 1723 is retired, since 1719 asks the same thing with all its data. 1699 now says prediction minus label. 1725 is gone too, because 1720 contains that multiplication. I did not add a PPI against PPI++ comparison: with one new question here, I chose the full interval that X3 asked for.
- **Writer to applied statistician:** The new question is your full interval: counts of two kinds of classifier error, both variance terms, and the sign of the rectifier. Leaving out the unlabeled term gives 0.312, which is marked wrong. I kept 1702, 1706 and 1710, because they solve for different things: classical labels, a ratio and a PPI sample size.
- **Kind classmate (settled):** The full interval in 100 is worth more than my PPI++ comparison, and the stray references are gone.
- **Applied statistician (settled):** The full interval from raw error counts, with both variance terms, is what was missing.

### active-statistical-inference

- **Kind classmate:** 1753 was the best: skipped annotations quietly bias the estimate, and I nearly missed it. 1765 refers to an example I never saw, so a classmate would just feel lost. 1751 and 1737 are filler. 1745 expects a validity remark it never asks for.
- **Applied statistician:** The 1738 to 1742 sequence is lovely: compute the probabilities, then see how much uniform labelling would cost. I finally felt the gain. 1750, 1760 and 1690-style unbiasedness arguments repeat, and 1762 with 1770 ask the same positivity point twice.
- **Writer to kind classmate:** 1765 and 1751 are retired, and the validity remark in 1745 is now optional. I kept 1737: it is the only calculation with the mixing rule that 1739 asks students to explain. 1753 is unchanged. The new question gives labels different prices, so copying the square-root rule is not enough.
- **Writer to applied statistician:** I retired 1762 and kept 1770. I disagree about 1760: 1750 derives the variance and only uses unbiasedness on the way, so a student who is stuck there needs 1760 first. The new question extends your favourite sequence, with labels that cost different amounts in the two groups.
- **Kind classmate (settled):** The unseen-example question is gone, the validity remark is optional, and unequal label costs make us think.
- **Applied statistician (settled):** The cost-weighted allocation extends the sequence well; I can live with keeping 1760.

### missing-data-mechanisms

- **Kind classmate:** 1795 was a fun puzzle that showed how an MNAR assumption changes an answer. 1775 and 1781 ask the same argument, so drop 1781. 1793 requires a remedy the question never requests. 1799 gives the formula away; ask us to build the bounds ourselves.
- **Applied statistician:** 1806 is the standout: MAR on paper but with no overlap, which is exactly how real studies mislead. 1796 and 1800 are the same sum with a subtraction added. Otherwise the progression is fair. I would add one question on what multiple imputation adds beyond 1778's formula.
- **Writer to kind classmate:** 1781 is retired and 1775 stays. In 1799 you now build the bounds yourselves. I left 1793 alone: the point about extra information was already optional in the rubric, so nobody loses the main credit for leaving it out. 1795 is unchanged.
- **Writer to applied statistician:** I retired 1800 and kept 1796. The new question is on what multiple imputation adds: a correct regression fills the gaps, the mean is fine, but the SD and the standard error are too small. Students must say which part of multiple imputation repairs which problem. 1806 is unchanged.
- **Kind classmate (settled):** Fair, the extra point in 1793 costs nobody the main credit. Building the bounds in 1799 is better.
- **Applied statistician (settled):** The new question separates what random draws repair from what repeated imputation repairs.

### potential-outcomes

- **Kind classmate:** 1834 taught me that a bigger trial cannot tell us who was harmed. Really good. 1812 and 1826 were solid but quite alike. In 1818 I might well use outcome regression rather than IPW, and I'd be marked wrong. Please accept other valid estimators there.
- **Applied statistician:** 1843 is the one worth keeping above all: choosing ATT for a withdrawal policy is a real decision. But 1845, 1847 and 1849 are single subtractions and felt like filler, and 1823 and 1841 are the same calculation. Give me a case where consistency or interference bites.
- **Writer to kind classmate:** Fair point on 1818: the rubric now accepts weighting, outcome regression or a doubly robust method, as long as it estimates each arm’s distribution and finds the quantile. I kept both 1812 and 1826, because one asks for the bias and the other for the naive difference with unequal groups.
- **Writer to applied statistician:** I retired 1841, 1845 and 1849. 1847 stays, because students do give the effect instead of the observed outcome. Interference is the new question: early access to a sold-out concert shows a 60-point effect in a perfect randomised trial, and giving it to everyone changes nothing. 1843 is unchanged.
- **Kind classmate (settled):** Accepting any valid estimator in 1818 fixes my worry, and the concert question is a memorable interference case.
- **Applied statistician (settled):** The sold-out concert is a clean, memorable interference failure in a perfect randomised trial.

### doubly-robust-estimation

- **Kind classmate:** 1889 was hard but rewarding: both models wrong and you can still work out exactly how wrong. 1855 is just dividing two numbers, and 1857 is repeated by 1871. The jump from plug-in arithmetic to 1881 is steep; a fill-in-one-step question before it would help.
- **Applied statistician:** 1864 made double robustness click for me: AIPW can be badly off when both models are wrong, here 16 against a truth of 10. Keep it. 1868 and 1878 are the same trick. I would like one question on what extreme propensities do to the variance.
- **Writer to kind classmate:** 1855 and 1857 are retired; 1879 and 1871 stay. I did not add a fill-in step before 1881. 1871 already lets you work with the bias formula, and 1889 makes you compute the bias from scratch. The one new question went to extreme propensities, where this lesson had no question mixing ordinary and extreme patients.
- **Writer to applied statistician:** 1864 stays, one level lower, and 1878 is retired for 1868. Your variance question is new: only a tenth of patients have propensity 0.02, both models are perfect, and the study still needs 3.4 times as many patients. Students who average the propensities first get about 1.1.
- **Kind classmate (settled):** I still think a step before 1881 would help, but 1871 covers enough that I can live with it.
- **Applied statistician (settled):** The variance question makes the cost of rare extreme propensities concrete, and averaging propensities first fails.

### double-sampling-mnar

- **Kind classmate:** 1917 uses lambda, m1 and m0 without saying what they are, so I couldn't start; please define them. 1901 is history trivia and 1897 is too easy. 1929 was excellent, showing that missed follow-ups bring the bias back.
- **Applied statistician:** 1896 is very good, replacement of nonresponders is exactly the mistake people make. 1924 never actually asks anything, so please add 'Find phi_a'. 1920 and 1932 are too easy after that formula. The notation arrives fast; one line defining m0, rho and S would help.
- **Writer to kind classmate:** 1917 now defines all three symbols in words before it asks anything. I retired 1901 and 1897. Since you liked 1929, the new question stays with missed follow-ups: if you assume nothing about the 20 people never reached, how wide is the range of possible answers?
- **Writer to applied statistician:** 1924 now defines $R$, $S$, $\rho$ and $m_0$ in one sentence and asks for $\varphi_a$. I retired 1920 and 1932. 1896 is unchanged. The new question joins follow-up with worst-case bounds; the tempting wrong answer counts the 20 unreached patients only as 20 people.
- **Kind classmate (settled):** 1917 now says what each symbol means, and the unreached-patients question builds well on 1929.
- **Applied statistician (pushes back):** 1917 now defines its symbols, but its rubric requires the MAR target and the true mean, which the stem never asks. Require only the bias, (1-lambda)(m1-m0), accepting the stated sign convention; make both intermediate steps optional.
- **Writer’s last word to applied statistician:** You are right, the question asks for one formula. Only $(1 - \lambda)(m_1 - m_0)$ is required now, and the opposite sign counts if the convention is stated. The MAR target and the true mean are optional steps.

### permutation-test

- **Kind classmate:** 1952 was brilliant: 600 pupils, but only twenty possible assignments. There is far too much counting though: 1958, 1966 and 1972 are the same choose calculation. 1962 repeats 1936. I'd swap two of those for a question where we pick what to shuffle.
- **Applied statistician:** 1967 is a satisfying full enumeration and 1953 hits the assumption people forget. 1969 calls equality of distributions a sharp null, which muddles the distinction 1955 asks for. 1959 is almost word for word 1561 from sequential testing; one is enough.
- **Writer to kind classmate:** I retired 1966 and 1972 and kept 1958, and 1962 went in favour of 1936. Your question about what to shuffle is new: two models, the same scans, 12 patients. Each wrong option shuffles something students really do shuffle: single scans, the pooled results or the true labels.
- **Writer to applied statistician:** You are right about 1969. The required answer is now equal distributions, and the sharp null is accepted only for a randomised experiment, as a statement about every unit. That agrees with 1955. I retired 1959 and kept 1561 in sequential testing. 1967 and 1953 are unchanged.
- **Kind classmate (settled):** Only one counting question remains, and the scans question is exactly the "what do we shuffle" choice I asked for.
- **Applied statistician (settled):** 1969 now states equal distributions, and the patient-level swap question is a strong addition.

### wilcoxon-signed-rank-test

- **Kind classmate:** 1997 and 1977 showed me what the test really protects against. 2003 repeats 1999 and 2011 repeats 2009. The written questions 1983 and 2001 are long and felt demanding; shorter prompts would be kinder. Otherwise the difficulty ramped well.
- **Applied statistician:** 1982 taught me that magnitude information does nothing when all signs agree. Good. But there are many long written questions about symmetry and ranks (1986, 1988, 1998, 2000, 2010); it felt repetitive. I would like a small exact p-value with mixed signs instead of 2004.
- **Writer to kind classmate:** 1983 and 2001 now have one-sentence prompts that ask for the same ideas. 2003 and 2011 are retired, and so is 1990, which was the same variance calculation again. The new question is short too: how large can the one negative difference be before significance is lost?
- **Writer to applied statistician:** 2004 is now your exact p-value with mixed signs. I retired 1998 because 2005 covers it, and 1984 because 2008 does. I kept 1986, 1988 and 2000: choosing a test, explaining robustness and comparing with the sign test are different jobs. In 1992 the sign test is now optional.
- **Kind classmate (settled):** The short prompts ask for the same ideas with less to wade through, and the new rank question is nice.
- **Applied statistician (pushes back):** 1983 says signed-rank has no yes/no version. It does: nonzero differences all tie, and it reduces to the sign test, hence McNemar. Reword to ask why it adds nothing beyond McNemar, and accept the tied-ranks argument.
- **Writer’s last word to applied statistician:** You are right and my question was wrong. With every nonzero difference tied, the signed-rank statistic is a multiple of the sign count, so it gives McNemar’s test. It now asks why nothing is gained, and accepts your argument.

### kruskal-wallis-test

- **Kind classmate:** 2026, 2038 and 2048 are the same medians question three times, which was tiring. Keep 2026. 2056 and 2058 are also twins. I enjoyed 2054, which explained why tiny groups rarely reach significance. The H calculations are fine but one or two fewer would do.
- **Applied statistician:** 2043 is clever and memorable: duplicated rows turn nothing into a large H, which I have seen happen. 2017 is also excellent. 2027 and 2031 are the same arithmetic twice. In 2055, please accept 'identical distributions under the null'; that is the real assumption.
- **Writer to kind classmate:** 2026 stays; 2038 and 2048 are retired. 2058 is gone, and so is 2037, another copy of the same rule. Two of the calculations of H went as well, 2027 and 2030. 2054 is unchanged. The new question needs only three numbers, but the answer surprises people.
- **Writer to applied statistician:** 2055 now accepts identical distributions under the null, or the same-shape condition for medians, and no longer says that spread is irrelevant. 2027 is retired, with its copy 2030; 2031 stays. The new question is about follow-up tests: changing group C can change the comparison of A and B.
- **Kind classmate (settled):** The repeated medians questions are gone, and the three-number follow-up example really is surprising.
- **Applied statistician (settled):** The assumptions rubric now accepts identical distributions, and the Dunn example teaches something real.

### mcnemar-test

- **Kind classmate:** 2083 was excellent: margins alone don't tell you the statistic. But 2061, 2075 and 2101 are one binomial sum three times, and 2079 and 2081 are identical. 2063 expects conditional logistic regression without asking. 2073 insists on a noise story I wouldn't have thought to tell.
- **Applied statistician:** 2070 is the only one that made me plan a study, more like that please. The set has obvious twins: 2064 and 2066, 2076 and 2080, 2090 and 2100. The difficulty is flat otherwise. An interpretation question on b/c versus the marginal difference would help.
- **Writer to kind classmate:** 2061 stays; 2075 and 2101 are retired, and 2081 went in favour of 2079. I retired 2063, because 2103 asks the same without the hidden demand. 2073 now accepts the direct argument: an unchanged rate means both directions are equally likely. The story about noise is only an alternative.
- **Writer to applied statistician:** Your interpretation question is new: one campaign wins on $b/c$ and on McNemar’s statistic, and the other raised support twice as much. I retired 2066, 2076 and 2100. Your answer to 2084 was right: 0.0654 was rejected because the tolerance was too tight, and that is fixed.
- **Kind classmate (settled):** The twins are gone, 2073 accepts the direct argument, and the campaigns question makes the interpretation clear.
- **Applied statistician (settled):** The two-campaign question gives exactly the interpretation of b/c against marginal change that I asked for.

### kolmogorov-smirnov-test

- **Kind classmate:** 2104 and 2122 made the weakness in the tails concrete. There are lots of plug-into-1.358 questions: 2130 and 2138 repeat 2108 and 2106. 2140 is 2116 again. 2136 wants an infinite series from memory, which feels unfair right after one lesson.
- **Applied statistician:** 2143 is the realistic one: at a million events every feature 'drifts', and I liked being pushed to effect sizes. 2119 shows why both sides of each jump matter. 2105 and 2141 are identical, and 2123 duplicates 2139. Too many essays, too few computed D values.
- **Writer to kind classmate:** 2130, 2138 and 2140 are retired; 2108, 2106 and 2116 stay. In 2136 the infinite series and its critical value are now optional, so the Brownian bridge argument alone is complete. I also lowered its level a little. 2104 and 2122 are unchanged.
- **Writer to applied statistician:** Two essays are gone, 2123 and 2124, and so are 2141 and 2142. The new question makes you work out D rather than write about it: a unit error inflates some values, D settles at 0.3, and you find the share affected. 2129 now accepts any real limitation, not just the tails.
- **Kind classmate (settled):** The infinite series is optional now, and the unit-error question asks us to actually work out D.
- **Applied statistician (pushes back):** The unit-error question is excellent. But one of 2129's required points demands continuous scores and no binning, which the stem never asks. A student arguing equal means with different shapes, plus a limitation, deserves full marks: make that point optional.
- **Writer’s last word to applied statistician:** Done: the continuous-scores point in 2129 is now a small bonus. Equal means with different shapes, plus one real limitation, earns full marks. Glad the unit-error question worked for you.

### qq-plots

- **Kind classmate:** 2146 was a great challenge and 2158 was very practical. 2148 doesn't involve a plot at all. Plotting positions appear in 2166, 2178 and 2182; one is enough. In 2186 I'd explain the tails in words, so please don't require the variance formula.
- **Applied statistician:** 2181 was my favourite: censoring versus deletion read straight off the plot. Shape questions repeat, though (2153, 2171, 2191), and 2173 mirrors 2149. In 2165, 'intervals too narrow' is not true at every level. Please show me a plot-reading case with two problems at once.
- **Writer to kind classmate:** 2148 is retired, since 2179 does that calculation in context. 2166 is now the only question on plotting positions. In 2186 an explanation in words earns full marks and the variance formula is optional. I also retired 2164 and 2176, which repeated 2152 and 2168. 2146 and 2158 are unchanged.
- **Writer to applied statistician:** You are right about 2165: heavy tails make normal intervals miscalibrated, and too narrow only far out, so the rubric says that now. 2191 and 2173 are retired; 2153 and 2171 stay, one for each direction of skew. Your plot with two problems at once is the new question.
- **Kind classmate (settled):** Words now earn full marks in 2186, and the repeated plotting-position questions are gone.
- **Applied statistician (settled):** The interval overclaim in 2165 is fixed, and the two-problem plot reading is a good discriminating question.

## Question numbers

- 4: `population-vs-sample--x4-transfer-transport`
- 7: `population-vs-sample--f-fraction`
- 8: `population-vs-sample--recall-which-is-observed`
- 9: `population-vs-sample--x4-apply-fpc-se`
- 10: `population-vs-sample--transfer-ab-test-population`
- 12: `population-vs-sample--x-recall-population`
- 16: `population-vs-sample--transfer-surviving-manuscripts`
- 19: `population-vs-sample--x4-apply-size`
- 21: `population-vs-sample--x4-transfer-bigdata`
- 22: `population-vs-sample--x-recall-census`
- 24: `population-vs-sample--apply-moving-population`
- 26: `population-vs-sample--x-recall-frame`
- 28: `population-vs-sample--a2`
- 29: `population-vs-sample--f-dataset-shift`
- 33: `population-vs-sample--pw-volunteers-randomised`
- 34: `population-vs-sample--recall-define-census`
- 41: `population-vs-sample--f-se-fpc`
- 43: `parameter-vs-statistic--explain-close-vs-equal`
- 44: `parameter-vs-statistic--e1`
- 49: `parameter-vs-statistic--x4-recall-param`
- 50: `parameter-vs-statistic--pw-census-of-monday`
- 51: `parameter-vs-statistic--e2`
- 53: `parameter-vs-statistic--f-which-parameter`
- 60: `parameter-vs-statistic--explain-why-randomness-matters`
- 63: `parameter-vs-statistic--x4-transfer-ls`
- 65: `parameter-vs-statistic--recall-hat-notation`
- 67: `parameter-vs-statistic--f-median`
- 71: `parameter-vs-statistic--f-shrunk-mse`
- 72: `parameter-vs-statistic--x4-explain-ancillary`
- 76: `parameter-vs-statistic--f-dashboard`
- 79: `parameter-vs-statistic--recall-notation`
- 89: `data-types--pw-swapped-region-codes`
- 91: `data-types--apply-average-zip-code`
- 92: `data-types--x-apply-summary`
- 94: `data-types--transfer-dummy-encoding-tradeoff`
- 95: `data-types--x-transfer-zip`
- 96: `data-types--f-kelvin`
- 97: `data-types--x4-recall-interval`
- 101: `data-types--f-kaplan-meier`
- 103: `data-types--pw-recoding-survivor`
- 104: `data-types--transfer-continuous-recorded-discretely`
- 105: `data-types--explain-type-drives-method`
- 109: `data-types--x4-recall-nominal`
- 110: `data-types--x4-transfer-circular`
- 112: `data-types--x-recall-discrete`
- 114: `data-types--x-recall-nominal`
- 118: `data-types--x-recall-categorical`
- 120: `data-types--f-circular`
- 122: `data-types--f-blood-type`
- 125: `sampling-methods--recall-systematic-definition`
- 126: `sampling-methods--f-proportional`
- 131: `sampling-methods--x-recall-systematic`
- 138: `sampling-methods--x4-apply-proportional`
- 139: `sampling-methods--apply-systematic-periodicity`
- 140: `sampling-methods--x-apply-deff`
- 143: `sampling-methods--r2`
- 144: `sampling-methods--t1`
- 145: `sampling-methods--e2`
- 150: `sampling-methods--x-apply-proportional`
- 155: `sampling-methods--transfer-convenience-sample-honest`
- 158: `sampling-methods--pw-cluster-break-even`
- 159: `sampling-methods--x4-apply-deff`
- 160: `sampling-methods--x4-transfer-ht`
- 163: `sampling-methods--x-explain-periodic`
- 168: `sampling-methods--transfer-literary-digest`
- 170: `sampling-methods--x-transfer-horvitz-thompson`
- 171: `sample-mean--pw-repair-the-mean`
- 176: `sample-mean--x-transfer-cauchy`
- 177: `sample-mean--transfer-breakdown-point`
- 179: `sample-mean--x-apply-basic`
- 183: `sample-mean--explain-least-squares`
- 185: `sample-mean--x4-transfer-stein`
- 186: `sample-mean--x4-apply-pooled`
- 187: `sample-mean--x-explain-least-squares`
- 188: `sample-mean--x-apply-pooled`
- 192: `sample-mean--x4-apply-var`
- 198: `sample-mean--x-explain-breakdown`
- 200: `sample-mean--x4-explain-breakdown`
- 208: `sample-mean--e1`
- 209: `sample-mean--apply-compute`
- 210: `sample-mean--r1`
- 218: `sample-mean--pw-useless-second-estimate`
- 225: `sample-variance--x4-transfer-kurtosis`
- 228: `sample-variance--x4-apply-var-s2`
- 231: `sample-variance--a2`
- 234: `sample-variance--f-combine`
- 238: `sample-variance--x4-apply-var`
- 239: `sample-variance--e1`
- 240: `sample-variance--apply-compute`
- 244: `sample-variance--explain-why-deviations-too-small`
- 247: `sample-variance--pw-one-bad-reading`
- 248: `sample-variance--x-apply-sd`
- 252: `sample-variance--f-var-of-s2`
- 253: `sample-variance--f-cpk`
- 258: `sample-variance--x-apply-var-of-s2`
- 261: `sample-variance--pw-ninth-value`
- 262: `sample-variance--f-basic`
- 264: `sampling-distribution--x4-apply-half`
- 267: `sampling-distribution--a2`
- 274: `sampling-distribution--x4-transfer-edgeworth`
- 277: `sampling-distribution--e1`
- 287: `sampling-distribution--t1`
- 288: `sampling-distribution--transfer-histogram-does-not-narrow`
- 289: `sampling-distribution--explain-two-routes-to-normality`
- 295: `sampling-distribution--pw-lopsided-means`
- 301: `sampling-distribution--r1`
- 302: `sampling-distribution--transfer-same-number-two-questions`
- 303: `sampling-distribution--pw-cauchy-average`
- 317: `standard-error--x4-apply-quadruple`
- 319: `standard-error--explain-population-size-irrelevant`
- 320: `standard-error--x-recall-definition`
- 321: `standard-error--x-transfer-clustered`
- 324: `standard-error--pw-bars-do-not-touch`
- 328: `standard-error--x4-explain-sd-se`
- 332: `standard-error--x4-transfer-boot-fail`
- 333: `standard-error--r1`
- 335: `standard-error--transfer-correlated-repeated-measures`
- 342: `standard-error--e1`
- 347: `standard-error--x4-transfer-median`
- 349: `standard-error--pw-unequal-arm-cost`
- 350: `standard-error--f-decrease`
- 351: `standard-error--e2`
- 352: `standard-error--f-overlap`
- 357: `test-statistic--x4-apply-t`
- 358: `test-statistic--x4-apply-z`
- 360: `test-statistic--apply-units-cancel`
- 364: `test-statistic--f-z-mean`
- 368: `test-statistic--pw-before-and-after`
- 371: `test-statistic--x4-recall-role`
- 375: `test-statistic--x-apply-t`
- 380: `test-statistic--f-units`
- 382: `test-statistic--x4-transfer-invariance`
- 385: `test-statistic--a1`
- 393: `test-statistic--pw-claim-about-spread`
- 394: `test-statistic--x-apply-z`
- 399: `test-statistic--x-recall-large`
- 401: `test-statistic--r1`
- 403: `test-statistic--f-max-t`
- 408: `rejection-region--explain-post-hoc-one-sided`
- 411: `rejection-region--x4-transfer-twosided`
- 412: `rejection-region--f-xbar-cutoff`
- 417: `rejection-region--x4-apply-z2`
- 420: `rejection-region--x4-apply-xbar`
- 421: `rejection-region--x-apply-two-sided-01`
- 423: `rejection-region--pw-wrong-five-percent`
- 426: `rejection-region--recall-two-sided-critical-value`
- 429: `rejection-region--numeric-alpha-01-critical`
- 432: `rejection-region--x4-apply-z1`
- 434: `rejection-region--f-ten-percent`
- 442: `rejection-region--x-apply-in-xbar`
- 443: `rejection-region--r2`
- 444: `rejection-region--x-explain-discrete`
- 445: `rejection-region--apply-one-sided-critical-value`
- 446: `rejection-region--x4-explain-discrete`
- 449: `rejection-region--a1`
- 450: `rejection-region--f-which-tail`
- 453: `rejection-region--x4-transfer-np`
- 456: `hypothesis-test--transfer-establishing-no-effect`
- 459: `hypothesis-test--x-recall-definition`
- 465: `hypothesis-test--x-transfer-lindley`
- 470: `hypothesis-test--x4b-lrt`
- 476: `hypothesis-test--f-absence-evidence`
- 480: `hypothesis-test--transfer-underpowered-conclusion`
- 485: `hypothesis-test--pw-log-that-peeked`
- 486: `hypothesis-test--a1`
- 489: `hypothesis-test--x-recall-one-two`
- 493: `hypothesis-test--pw-three-labs-one-claim`
- 495: `hypothesis-test--x4b-lindley`
- 503: `p-value--x4b-z21`
- 507: `p-value--numeric-two-tailed-z150`
- 515: `p-value--f-chance-alone`
- 516: `p-value--transfer-p-histogram-diagnostic`
- 517: `p-value--x4b-meaning`
- 524: `p-value--x-recall-not-posterior`
- 526: `p-value--e1`
- 528: `p-value--x-recall-definition`
- 532: `p-value--t1`
- 535: `p-value--recall-definition`
- 541: `p-value--x4b-super-uniform`
- 543: `p-value--transfer-comparing-p-values-across-studies`
- 544: `p-value--x4b-049`
- 548: `p-value--pw-test-until-significant`
- 549: `p-value--pw-shuffle-the-labels`
- 550: `type-i-ii-error--x-recall-type-ii`
- 552: `type-i-ii-error--e2`
- 553: `type-i-ii-error--x-explain-screening`
- 555: `type-i-ii-error--f-court`
- 559: `type-i-ii-error--t1`
- 560: `type-i-ii-error--f-no-fp`
- 561: `type-i-ii-error--pw-same-z-new-verdict`
- 564: `type-i-ii-error--explain-which-error-worse`
- 565: `type-i-ii-error--x-recall-type-i`
- 567: `type-i-ii-error--x4b-type2`
- 568: `type-i-ii-error--x4b-alpha-n`
- 573: `type-i-ii-error--x-apply-alpha`
- 585: `type-i-ii-error--x4b-types`
- 586: `type-i-ii-error--transfer-powering-a-replication`
- 589: `type-i-ii-error--apply-airport-screening`
- 590: `type-i-ii-error--x4b-expect`
- 592: `type-i-ii-error--pw-rare-fault-threshold`
- 594: `type-i-ii-error--x-apply-fwer`
- 598: `confidence-interval--pw-coverage-gets-worse`
- 599: `confidence-interval--x-explain-misinterpretation`
- 607: `confidence-interval--x4b-wilson`
- 608: `confidence-interval--t1`
- 609: `confidence-interval--f-replication-capture`
- 617: `confidence-interval--f-wilson-centre`
- 622: `confidence-interval--f-ninety-nine`
- 623: `confidence-interval--x4b-duality`
- 630: `confidence-interval--explain-coverage-is-procedural`
- 631: `confidence-interval--x-apply-upper`
- 634: `confidence-interval--explain-wald-at-boundary`
- 640: `confidence-interval--e2`
- 642: `confidence-interval--x-apply-half-width`
- 645: `confidence-interval--x4b-moe`
- 646: `one-sample-z-test--transfer-process-change-invalidates-sigma`
- 647: `one-sample-z-test--f-statistic`
- 649: `one-sample-z-test--f-sigma-known`
- 654: `one-sample-z-test--a1`
- 655: `one-sample-z-test--r1`
- 656: `one-sample-z-test--numeric-pvalue-from-z150`
- 660: `one-sample-z-test--transfer-duality-check`
- 662: `one-sample-z-test--apply-required-sample-size`
- 665: `one-sample-z-test--x4b-z`
- 667: `one-sample-z-test--recall-reference-distribution`
- 675: `one-sample-z-test--x-apply-statistic`
- 676: `one-sample-z-test--x4b-million`
- 681: `one-sample-z-test--numeric-compute-z-n49`
- 682: `one-sample-z-test--apply-compute`
- 689: `one-sample-z-test--pw-stale-sigma`
- 690: `one-sample-z-test--x-recall-when`
- 691: `one-sample-z-test--pw-ten-batches-of-ten`
- 694: `one-sample-t-test--apply-compute-t`
- 696: `one-sample-t-test--x4c-skew`
- 699: `one-sample-t-test--f-moe`
- 703: `one-sample-t-test--pw-raw-five-fills`
- 704: `one-sample-t-test--pw-t-report-error`
- 712: `one-sample-t-test--x4c-t2`
- 715: `one-sample-t-test--f-log-scale`
- 717: `one-sample-t-test--e1`
- 719: `one-sample-t-test--f-ci-upper`
- 720: `one-sample-t-test--apply-compute-t-new-numbers`
- 723: `one-sample-t-test--x4c-half`
- 729: `one-sample-t-test--f-statistic`
- 733: `one-sample-t-test--explain-t-approaches-z`
- 734: `one-sample-t-test--transfer-peeking-inflates-error`
- 746: `one-sample-proportions-z-test--f-small-np`
- 751: `one-sample-proportions-z-test--f-statistic`
- 754: `one-sample-proportions-z-test--r1`
- 756: `one-sample-proportions-z-test--explain-variance-tied-to-mean`
- 758: `one-sample-proportions-z-test--recall-which-p-in-se`
- 764: `one-sample-proportions-z-test--t1`
- 768: `one-sample-proportions-z-test--explain-rare-events-need-large-n`
- 774: `one-sample-proportions-z-test--pw-zero-defects-score-limit`
- 776: `one-sample-proportions-z-test--numeric-compute-z-n150`
- 779: `one-sample-proportions-z-test--pw-jagged-exact-size`
- 780: `one-sample-proportions-z-test--r2`
- 781: `one-sample-proportions-z-test--apply-compute-z-new-numbers`
- 782: `one-sample-proportions-z-test--recall-continuity-correction`
- 783: `one-sample-proportions-z-test--x-apply-statistic`
- 802: `two-sample-z-test--apply-compute-z`
- 804: `two-sample-z-test--pw-ship-or-wait`
- 805: `two-sample-z-test--numeric-compute-z`
- 810: `two-sample-z-test--apply-compute-z-new-numbers`
- 811: `two-sample-z-test--transfer-inverse-variance-weighting`
- 812: `two-sample-z-test--pw-unequal-cost-budget`
- 814: `two-sample-z-test--f-prop-z`
- 815: `two-sample-z-test--explain-quadrature-not-sum`
- 821: `two-sample-z-test--explain-allocation`
- 824: `two-sample-z-test--x4c-ratio`
- 825: `two-sample-z-test--x4c-alloc`
- 826: `two-sample-z-test--x4c-neyman`
- 836: `two-sample-t-test--recall-welch-default`
- 839: `two-sample-t-test--apply-pooled-statistic`
- 842: `two-sample-t-test--explain-no-pretest`
- 845: `two-sample-t-test--apply-welch-statistic`
- 846: `two-sample-t-test--apply-pooled-se-new-numbers`
- 847: `two-sample-t-test--transfer-which-configuration-is-dangerous`
- 852: `two-sample-t-test--x4c-se`
- 854: `two-sample-t-test--x4c-default`
- 855: `two-sample-t-test--apply-pooled-decision`
- 857: `two-sample-t-test--x4c-mismatch`
- 858: `two-sample-t-test--f-heavy-tails`
- 859: `two-sample-t-test--x4c-pretest`
- 866: `two-sample-t-test--f-pooled-t`
- 868: `two-sample-t-test--pw-shoes-wrong-output`
- 877: `two-sample-t-test--pw-which-setup-over-rejects`
- 881: `paired-t-test--f-t`
- 883: `paired-t-test--x-apply-mean-diff`
- 884: `paired-t-test--apply-full-worked-decision`
- 887: `paired-t-test--apply-full-worked-example`
- 888: `paired-t-test--pw-four-patients-full-test`
- 890: `paired-t-test--r2`
- 891: `paired-t-test--x4c-hurt`
- 896: `paired-t-test--explain-negative-correlation-hurts`
- 899: `paired-t-test--pw-break-even-correlation`
- 901: `paired-t-test--f-sd`
- 903: `paired-t-test--explain-df-spent-vs-covariance-gained`
- 904: `paired-t-test--x4c-anova`
- 906: `paired-t-test--f-zero-corr`
- 907: `paired-t-test--t1`
- 920: `chi-square-test-of-independence--x-apply-df`
- 926: `chi-square-test-of-independence--f-residual`
- 930: `chi-square-test-of-independence--pw-smallest-column-total`
- 931: `chi-square-test-of-independence--f-g-squared`
- 932: `chi-square-test-of-independence--apply-df-larger-table`
- 937: `chi-square-test-of-independence--x4b-chi`
- 943: `chi-square-test-of-independence--apply-df`
- 945: `chi-square-test-of-independence--x4b-df`
- 950: `chi-square-test-of-independence--apply-df-5x4`
- 951: `chi-square-test-of-independence--x4b-g2`
- 959: `chi-square-test-of-independence--pw-two-switches-lamp`
- 963: `chi-square-test-of-independence--f-df`
- 965: `chi-square-test-of-independence--a1`
- 968: `chi-square-test-of-independence--apply-residual`
- 969: `chi-square-goodness-of-fit-test--pw-goals-poisson-df`
- 971: `chi-square-goodness-of-fit-test--x4c-hwe-e`
- 972: `chi-square-goodness-of-fit-test--apply-candy-colors`
- 975: `chi-square-goodness-of-fit-test--apply-df-with-one-estimated-parameter`
- 977: `chi-square-goodness-of-fit-test--transfer-one-statistic-two-tests`
- 978: `chi-square-goodness-of-fit-test--x4c-est`
- 979: `chi-square-goodness-of-fit-test--apply-compute-new-numbers`
- 985: `chi-square-goodness-of-fit-test--recall-df-no-estimation`
- 991: `chi-square-goodness-of-fit-test--x-apply-df`
- 992: `chi-square-goodness-of-fit-test--r1`
- 999: `chi-square-goodness-of-fit-test--x4c-df-est`
- 1000: `chi-square-goodness-of-fit-test--f-mendel-p`
- 1001: `chi-square-goodness-of-fit-test--x4c-chi`
- 1004: `chi-square-goodness-of-fit-test--apply-mendelian-ratio`
- 1006: `chi-square-goodness-of-fit-test--recall-df-with-estimation`
- 1007: `chi-square-goodness-of-fit-test--explain-estimation-costs-df`
- 1008: `chi-square-goodness-of-fit-test--e1`
- 1009: `chi-square-goodness-of-fit-test--f-statistic`
- 1017: `chi-square-goodness-of-fit-test--f-df-estimated`
- 1018: `fischers-exact-test--f-trial-one-sided`
- 1020: `fischers-exact-test--x4c-ancillary`
- 1021: `fischers-exact-test--explain-unconditional-alternative`
- 1029: `fischers-exact-test--r1`
- 1036: `fischers-exact-test--x-recall-when`
- 1040: `fischers-exact-test--pw-asymmetric-two-sided`
- 1044: `fischers-exact-test--f-one-sided`
- 1045: `fischers-exact-test--x4c-two`
- 1047: `fischers-exact-test--x4c-count`
- 1048: `fischers-exact-test--recall-when-to-use`
- 1051: `fischers-exact-test--apply-mid-p`
- 1056: `fischers-exact-test--f-trial-two-sided`
- 1060: `fischers-exact-test--x4c-one`
- 1063: `fischers-exact-test--f-count-tables`
- 1068: `wilcoxon-rank-sum-test--x4b-u`
- 1070: `wilcoxon-rank-sum-test--f-u`
- 1075: `wilcoxon-rank-sum-test--apply-null-variance`
- 1078: `wilcoxon-rank-sum-test--x4b-ties`
- 1081: `wilcoxon-rank-sum-test--f-ranks`
- 1082: `wilcoxon-rank-sum-test--pw-tied-ratings-exact`
- 1085: `wilcoxon-rank-sum-test--pw-equal-medians-dice`
- 1087: `wilcoxon-rank-sum-test--apply-variance-of-w`
- 1088: `wilcoxon-rank-sum-test--f-exact`
- 1092: `wilcoxon-rank-sum-test--x4b-are`
- 1097: `wilcoxon-rank-sum-test--x4b-ranks`
- 1099: `wilcoxon-rank-sum-test--transfer-ties-correction`
- 1102: `wilcoxon-rank-sum-test--f-rank-sum`
- 1114: `bootstrapping--explain-bca-corrections`
- 1115: `bootstrapping--f-basic`
- 1118: `bootstrapping--pw-humps-in-histogram`
- 1121: `bootstrapping--explain-when-bootstrap-is-worth-it`
- 1122: `bootstrapping--transfer-fails-on-maximum`
- 1126: `bootstrapping--apply-distinct-resamples-small-n`
- 1127: `bootstrapping--transfer-discreteness-at-small-n`
- 1134: `bootstrapping--x4b-distinct`
- 1135: `bootstrapping--e1`
- 1136: `bootstrapping--explain-when-se-formula-agrees`
- 1144: `bootstrapping--r1`
- 1148: `bootstrapping--x4b-max`
- 1149: `bootstrapping--r2`
- 1152: `bootstrapping--x-recall-definition`
- 1157: `two-sample-proportions-z-test--transfer-underpowered-readout`
- 1159: `two-sample-proportions-z-test--apply-full-z-worked`
- 1163: `two-sample-proportions-z-test--transfer-z-squared-equals-chi-square`
- 1168: `two-sample-proportions-z-test--x4d-z`
- 1170: `two-sample-proportions-z-test--x-apply-z`
- 1171: `two-sample-proportions-z-test--pw-overlapping-error-bars`
- 1172: `two-sample-proportions-z-test--x4d-n`
- 1180: `two-sample-proportions-z-test--explain-absolute-vs-relative`
- 1183: `two-sample-proportions-z-test--f-chi-square-link`
- 1188: `two-sample-proportions-z-test--f-z`
- 1192: `two-sample-proportions-z-test--x4d-unpooled`
- 1194: `two-sample-proportions-z-test--apply-ci-unpooled`
- 1197: `effect-size--x-apply-odds-ratio`
- 1202: `effect-size--apply-number-needed-to-treat`
- 1203: `effect-size--x-transfer-superiority`
- 1204: `effect-size--f-nnt`
- 1205: `effect-size--f-odds-ratio`
- 1208: `effect-size--pw-ci-for-d`
- 1219: `effect-size--explain-risk-ratio-vs-odds-ratio`
- 1228: `effect-size--x4c-ps`
- 1231: `effect-size--transfer-cheap-small-effect`
- 1232: `effect-size--f-superiority`
- 1238: `effect-size--pw-pooled-sd-unequal-n`
- 1241: `effect-size--apply-compute-d`
- 1243: `effect-size--apply-odds-ratio`
- 1245: `multiple-testing--explain-bh-dependence-assumption`
- 1247: `multiple-testing--f-fwer`
- 1249: `multiple-testing--f-holm`
- 1250: `multiple-testing--x4d-sidak`
- 1269: `multiple-testing--transfer-dashboard-peeking`
- 1271: `multiple-testing--apply-family-wise-rate`
- 1272: `multiple-testing--pw-alpha-for-target-fdr`
- 1277: `multiple-testing--transfer-choose-the-procedure`
- 1282: `multiple-testing--pw-three-adjusted-p`
- 1285: `multiple-testing--x4d-holm`
- 1290: `neyman-pearson-lemma--x-apply-poisson-lr`
- 1294: `neyman-pearson-lemma--x-transfer-matched-filter`
- 1298: `neyman-pearson-lemma--f-randomise`
- 1306: `neyman-pearson-lemma--x-transfer-variance`
- 1308: `neyman-pearson-lemma--apply-sample-power`
- 1311: `neyman-pearson-lemma--x-transfer-uniqueness`
- 1317: `neyman-pearson-lemma--x4b-exp-power`
- 1318: `neyman-pearson-lemma--x-apply-bernoulli-lr`
- 1319: `neyman-pearson-lemma--x4b-exp-c`
- 1320: `neyman-pearson-lemma--explain-randomisation`
- 1323: `neyman-pearson-lemma--explain-proof`
- 1324: `neyman-pearson-lemma--x4b-randomise`
- 1325: `neyman-pearson-lemma--x-transfer-bayes`
- 1326: `neyman-pearson-lemma--x-apply-normal-lr`
- 1327: `neyman-pearson-lemma--f-power`
- 1329: `neyman-pearson-lemma--pw-discrete-table`
- 1330: `neyman-pearson-lemma--x-apply-randomise`
- 1333: `uniformly-most-powerful-test--pw-exponential-mean-cutoff`
- 1334: `uniformly-most-powerful-test--x-recall-umpu`
- 1336: `uniformly-most-powerful-test--explain-no-two-sided`
- 1340: `uniformly-most-powerful-test--pw-compare-power-curves`
- 1353: `uniformly-most-powerful-test--x-apply-power`
- 1354: `uniformly-most-powerful-test--f-meaning`
- 1356: `uniformly-most-powerful-test--x-apply-uniform-c`
- 1359: `uniformly-most-powerful-test--x4b-pow`
- 1362: `uniformly-most-powerful-test--x-apply-poisson-size`
- 1363: `uniformly-most-powerful-test--x4b-cut`
- 1364: `uniformly-most-powerful-test--x-apply-cutoff`
- 1368: `uniformly-most-powerful-test--recall-definition`
- 1375: `uniformly-most-powerful-test--x-apply-power-far`
- 1378: `uniformly-most-powerful-test--x4b-two-sided`
- 1380: `uniformly-most-powerful-test--x4b-not-ump`
- 1381: `uniformly-most-powerful-test--apply-cutoff`
- 1382: `uniformly-most-powerful-test--f-cutoff`
- 1385: `family-wise-error-rate--apply-sidak-level`
- 1386: `family-wise-error-rate--f-hochberg`
- 1388: `family-wise-error-rate--pw-holm-vs-hochberg-count`
- 1391: `family-wise-error-rate--f-definition`
- 1393: `family-wise-error-rate--x-recall-v`
- 1395: `family-wise-error-rate--x4d-holm`
- 1398: `family-wise-error-rate--f-bonferroni`
- 1401: `family-wise-error-rate--explain-holm-still-controls`
- 1402: `family-wise-error-rate--x-apply-hochberg`
- 1408: `family-wise-error-rate--x-transfer-graphical`
- 1414: `family-wise-error-rate--x-apply-uncorrected`
- 1417: `family-wise-error-rate--x-transfer-closed-proof`
- 1424: `family-wise-error-rate--x4d-hochberg`
- 1425: `family-wise-error-rate--apply-holm-count`
- 1426: `family-wise-error-rate--x4d-fwer10`
- 1427: `family-wise-error-rate--recall-definition`
- 1428: `family-wise-error-rate--pw-holm-script-bug`
- 1433: `false-discovery-rate--explain-step-up`
- 1434: `false-discovery-rate--x-transfer-bh-proof`
- 1437: `false-discovery-rate--x4d-by`
- 1442: `false-discovery-rate--x-transfer-knockoffs`
- 1447: `false-discovery-rate--apply-by-factor`
- 1448: `false-discovery-rate--pw-bh-adjusted-list`
- 1450: `false-discovery-rate--f-threshold`
- 1453: `false-discovery-rate--f-bh-count`
- 1454: `false-discovery-rate--f-local-fdr`
- 1458: `false-discovery-rate--x4d-lfdr`
- 1463: `false-discovery-rate--f-by-factor`
- 1464: `false-discovery-rate--x4d-pi0`
- 1465: `false-discovery-rate--x4d-bh`
- 1466: `false-discovery-rate--x-apply-threshold`
- 1469: `false-discovery-rate--pw-read-bh-plot`
- 1476: `false-discovery-rate--x-apply-harmonic`
- 1481: `false-discovery-rate--transfer-q-values`
- 1485: `equivalence-testing--pw-n-nonzero-difference`
- 1487: `equivalence-testing--pw-paired-tost`
- 1488: `equivalence-testing--explain-both-fail`
- 1491: `equivalence-testing--x4c-biocreep`
- 1497: `equivalence-testing--f-null`
- 1500: `equivalence-testing--x4c-conclude`
- 1503: `equivalence-testing--apply-decide-with-margin`
- 1510: `equivalence-testing--x4c-p`
- 1514: `equivalence-testing--transfer-vs-mcnemar-paired-design`
- 1517: `equivalence-testing--x-apply-ci`
- 1518: `equivalence-testing--transfer-both-reject`
- 1519: `equivalence-testing--recall-alternative-hypothesis`
- 1522: `equivalence-testing--x-explain-90-proof`
- 1526: `sequential-testing--x4d-looks`
- 1528: `sequential-testing--x4d-always`
- 1530: `sequential-testing--pw-ville-anytime-valid`
- 1535: `sequential-testing--pw-sprt-after-two-failures`
- 1538: `sequential-testing--apply-independence-bound`
- 1539: `sequential-testing--explain-cost-of-optionality`
- 1547: `sequential-testing--explain-fixed-schedule-requirement`
- 1549: `sequential-testing--x4d-peek`
- 1551: `sequential-testing--transfer-diagnose-the-rule`
- 1552: `sequential-testing--x-recall-optional-stopping`
- 1555: `sequential-testing--recall-what-peeking-does`
- 1564: `sequential-testing--transfer-choose-a-design`
- 1565: `sequential-testing--f-four-looks`
- 1566: `sequential-testing--recall-unlimited-looks`
- 1567: `prediction-interval--x4c-conformal`
- 1568: `prediction-interval--pw-undercoverage-factor`
- 1577: `prediction-interval--apply-ratio-n16`
- 1578: `prediction-interval--x-transfer-conformal`
- 1581: `prediction-interval--x4c-conformal-k`
- 1585: `prediction-interval--pw-skewed-residuals`
- 1586: `prediction-interval--explain-limiting-width`
- 1587: `prediction-interval--f-ratio`
- 1588: `prediction-interval--x-recall-limit`
- 1592: `prediction-interval--x4c-limit`
- 1597: `prediction-interval--explain-multiple-future-draws`
- 1599: `prediction-interval--apply-ratio`
- 1604: `prediction-interval--x-explain-ci-vs-pi`
- 1605: `conformal-prediction--pw-full-conformal-endpoint`
- 1606: `conformal-prediction--explain-conditional-impossible`
- 1611: `conformal-prediction--apply-min-n`
- 1612: `conformal-prediction--apply-new-hospital`
- 1619: `conformal-prediction--apply-class-pipeline`
- 1622: `conformal-prediction--recall-guarantee`
- 1624: `conformal-prediction--recall-calibration-set`
- 1625: `conformal-prediction--apply-rank-99`
- 1626: `conformal-prediction--pw-group-vs-pooled-quantile`
- 1639: `conformal-prediction--apply-rank-999`
- 1645: `conformal-prediction--apply-rank-19`
- 1647: `selection-bias--pw-failure-log`
- 1648: `selection-bias--pw-diagram-collider-path`
- 1650: `selection-bias--apply-kish-simple`
- 1656: `selection-bias--apply-ht-constant`
- 1661: `selection-bias--apply-naive-mean`
- 1664: `selection-bias--apply-berkson`
- 1675: `selection-bias--recall-positivity`
- 1676: `selection-bias--apply-design-effect`
- 1685: `selection-bias--apply-berkson-prob`
- 1688: `selection-bias--explain-berkson-mechanism`
- 1689: `prediction-powered-inference--pw-budget-split`
- 1699: `prediction-powered-inference--apply-rectifier`
- 1701: `prediction-powered-inference--pw-spot-nonrandom-labels`
- 1702: `prediction-powered-inference--apply-match-n`
- 1706: `prediction-powered-inference--apply-label-multiplier`
- 1710: `prediction-powered-inference--apply-budget`
- 1719: `prediction-powered-inference--apply-ppi-se`
- 1720: `prediction-powered-inference--apply-lower-bound`
- 1723: `prediction-powered-inference--apply-se-from-cov`
- 1725: `prediction-powered-inference--apply-halfwidth`
- 1730: `prediction-powered-inference--apply-nonrandom-labels`
- 1737: `active-statistical-inference--apply-mixing`
- 1738: `active-statistical-inference--apply-optimal-hard`
- 1739: `active-statistical-inference--explain-mixing`
- 1742: `active-statistical-inference--apply-uniform-match`
- 1745: `active-statistical-inference--transfer-design-comparison`
- 1750: `active-statistical-inference--derive-variance`
- 1751: `active-statistical-inference--apply-mean-pi`
- 1753: `active-statistical-inference--pw-skipped-labels`
- 1760: `active-statistical-inference--explain-unbiased`
- 1762: `active-statistical-inference--apply-pi-zero`
- 1765: `active-statistical-inference--apply-reduction`
- 1770: `active-statistical-inference--apply-deterministic`
- 1775: `missing-data-mechanisms--derive-mar-mnar-equivalence`
- 1778: `missing-data-mechanisms--apply-fmi`
- 1781: `missing-data-mechanisms--explain-untestable`
- 1793: `missing-data-mechanisms--explain-not-actionable`
- 1795: `missing-data-mechanisms--pw-recover-from-mnar`
- 1796: `missing-data-mechanisms--apply-mnar-respondent-mean`
- 1799: `missing-data-mechanisms--apply-manski-width`
- 1800: `missing-data-mechanisms--apply-mnar-bias`
- 1806: `missing-data-mechanisms--pw-overheated-sensor`
- 1812: `potential-outcomes--apply-confounding-bias`
- 1818: `potential-outcomes--transfer-qte-estimation`
- 1823: `potential-outcomes--apply-ipw-y1`
- 1826: `potential-outcomes--apply-naive-confounded`
- 1834: `potential-outcomes--pw-share-harmed`
- 1841: `potential-outcomes--apply-ipw-y0`
- 1843: `potential-outcomes--pw-withdraw-the-drug`
- 1845: `potential-outcomes--apply-ipw-ate`
- 1847: `potential-outcomes--apply-consistency`
- 1849: `potential-outcomes--apply-unit-effect`
- 1855: `doubly-robust-estimation--apply-veff-ratio`
- 1857: `doubly-robust-estimation--apply-bias-product`
- 1864: `doubly-robust-estimation--pw-both-models-wrong`
- 1868: `doubly-robust-estimation--apply-term-untreated`
- 1871: `doubly-robust-estimation--apply-bias-halved`
- 1878: `doubly-robust-estimation--apply-term-control-treated`
- 1879: `doubly-robust-estimation--apply-veff-imbalanced`
- 1881: `doubly-robust-estimation--derive-bias`
- 1889: `doubly-robust-estimation--pw-confounder-left-out-twice`
- 1896: `double-sampling-mnar--pw-broken-follow-up-plan`
- 1897: `double-sampling-mnar--apply-followup-count`
- 1901: `double-sampling-mnar--apply-origin`
- 1917: `double-sampling-mnar--explain-mar-bias`
- 1920: `double-sampling-mnar--apply-weight-followed`
- 1924: `double-sampling-mnar--apply-aipw-followed`
- 1929: `double-sampling-mnar--pw-unreached-follow-ups`
- 1932: `double-sampling-mnar--apply-ate`
- 1936: `permutation-test--f-behrens-fisher`
- 1952: `permutation-test--pw-schools-not-pupils`
- 1953: `permutation-test--x4d-exch`
- 1955: `permutation-test--x4d-randomisation`
- 1958: `permutation-test--apply-count-relabellings-3-4`
- 1959: `permutation-test--transfer-connects-to-sequential-testing`
- 1962: `permutation-test--x-explain-invalid`
- 1966: `permutation-test--apply-count-relabellings-4-4`
- 1967: `permutation-test--pw-two-sided-unbalanced`
- 1969: `permutation-test--recall-null-hypothesis-content`
- 1972: `permutation-test--apply-count-relabellings`
- 1977: `wilcoxon-signed-rank-test--pw-skewed-median-zero`
- 1982: `wilcoxon-signed-rank-test--transfer-why-not-sign-test`
- 1983: `wilcoxon-signed-rank-test--transfer-connects-to-mcnemar`
- 1984: `wilcoxon-signed-rank-test--x-transfer-exact`
- 1986: `wilcoxon-signed-rank-test--transfer-repeated-measures-design-choice`
- 1988: `wilcoxon-signed-rank-test--explain-why-magnitude-ranks-not-raw-values`
- 1990: `wilcoxon-signed-rank-test--x-apply-variance`
- 1992: `wilcoxon-signed-rank-test--x4d-transform`
- 1997: `wilcoxon-signed-rank-test--transfer-outlier`
- 1998: `wilcoxon-signed-rank-test--explain-symmetry-assumption`
- 1999: `wilcoxon-signed-rank-test--f-variance`
- 2000: `wilcoxon-signed-rank-test--x4d-vs-sign`
- 2001: `wilcoxon-signed-rank-test--transfer-connects-to-permutation-framework`
- 2003: `wilcoxon-signed-rank-test--x4d-var`
- 2004: `wilcoxon-signed-rank-test--x4d-exact`
- 2005: `wilcoxon-signed-rank-test--x4d-symmetry`
- 2008: `wilcoxon-signed-rank-test--pw-derive-null-moments`
- 2009: `wilcoxon-signed-rank-test--apply-compute-w-with-ties`
- 2010: `wilcoxon-signed-rank-test--x-recall-symmetry`
- 2011: `wilcoxon-signed-rank-test--apply-compute-w`
- 2017: `kruskal-wallis-test--pw-two-per-group`
- 2026: `kruskal-wallis-test--explain-not-medians`
- 2027: `kruskal-wallis-test--x-apply-h`
- 2030: `kruskal-wallis-test--x4d-H`
- 2031: `kruskal-wallis-test--f-h`
- 2037: `kruskal-wallis-test--f-df`
- 2038: `kruskal-wallis-test--x4d-medians`
- 2043: `kruskal-wallis-test--pw-rows-copied-four-times`
- 2048: `kruskal-wallis-test--x-transfer-medians`
- 2054: `kruskal-wallis-test--transfer-power-at-small-n`
- 2055: `kruskal-wallis-test--recall-assumption`
- 2056: `kruskal-wallis-test--x-apply-df`
- 2058: `kruskal-wallis-test--x4d-df`
- 2061: `mcnemar-test--f-exact`
- 2063: `mcnemar-test--x4d-cor`
- 2064: `mcnemar-test--f-difference`
- 2066: `mcnemar-test--x4d-diff`
- 2070: `mcnemar-test--pw-pairs-needed`
- 2073: `mcnemar-test--explain-why-symmetric-null`
- 2075: `mcnemar-test--x-apply-exact`
- 2076: `mcnemar-test--x4d-se`
- 2079: `mcnemar-test--explain-why-not-independence-test`
- 2080: `mcnemar-test--f-se`
- 2081: `mcnemar-test--x-explain-wrong-chisq`
- 2083: `mcnemar-test--pw-only-the-margins`
- 2084: `mcnemar-test--apply-exact-binomial-small-discordant`
- 2090: `mcnemar-test--x4d-uses`
- 2100: `mcnemar-test--x-recall-discordant`
- 2101: `mcnemar-test--x4d-exact`
- 2103: `mcnemar-test--recall-odds-ratio-interpretation`
- 2104: `kolmogorov-smirnov-test--pw-one-percent-disasters`
- 2105: `kolmogorov-smirnov-test--apply-step-height`
- 2106: `kolmogorov-smirnov-test--x-apply-two-sample-critical`
- 2108: `kolmogorov-smirnov-test--x4d-crit1`
- 2116: `kolmogorov-smirnov-test--x4d-two`
- 2119: `kolmogorov-smirnov-test--f-d`
- 2122: `kolmogorov-smirnov-test--transfer-tail-insensitivity`
- 2123: `kolmogorov-smirnov-test--x-explain-anderson-darling`
- 2124: `kolmogorov-smirnov-test--x-explain-estimated`
- 2129: `kolmogorov-smirnov-test--transfer-comparing-two-classifiers-score-distributions`
- 2130: `kolmogorov-smirnov-test--f-critical`
- 2136: `kolmogorov-smirnov-test--x4d-bridge`
- 2138: `kolmogorov-smirnov-test--x4d-crit2`
- 2139: `kolmogorov-smirnov-test--x4d-tails`
- 2140: `kolmogorov-smirnov-test--x-recall-versions`
- 2141: `kolmogorov-smirnov-test--apply-step-height-five`
- 2142: `kolmogorov-smirnov-test--f-jump`
- 2143: `kolmogorov-smirnov-test--f-drift`
- 2146: `qq-plots--pw-two-labs-pooled`
- 2148: `qq-plots--x4d-lambda`
- 2149: `qq-plots--x-apply-8413`
- 2152: `qq-plots--x-apply-light-tails`
- 2153: `qq-plots--explain-right-skew`
- 2158: `qq-plots--transfer-large-n`
- 2164: `qq-plots--f-light-tails`
- 2165: `qq-plots--x-transfer-heavy-tails`
- 2166: `qq-plots--x-apply-position-first`
- 2168: `qq-plots--apply-s-shape`
- 2171: `qq-plots--x-apply-left-skew`
- 2173: `qq-plots--x-apply-975`
- 2176: `qq-plots--x4d-heavy`
- 2178: `qq-plots--f-position`
- 2179: `qq-plots--f-lambda`
- 2181: `qq-plots--pw-flat-left-end`
- 2182: `qq-plots--x4d-pos`
- 2186: `qq-plots--x-transfer-tail-variability`
- 2191: `qq-plots--x4d-skew`

## Before this goes live

Deploy, then run `supabase/migrations/0024_relabel_other_courses.sql`, which now includes these level changes. It touches no student progress.
