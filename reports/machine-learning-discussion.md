# Machine Learning: students and writers in conversation

A second review of all 85 Machine Learning lessons, after the first one in `other-courses-panel.md`. Twelve simulated
students worked in six pairs, each pair with its own question writer.

1. **Students** answered all 4,461 current questions blind, one student per question, rated them, and told the writer what they thought of every lesson.
2. **Writers** answered all 170 messages, changed or defended their questions, and wrote one harder question per lesson.
3. **Students** tried every change and settled 147 threads and pushed back on 23.
4. **Writers** answered every pushback.

**No real person took part.** All the agents run on one model family, and the students’ blind answers matched every key,
so they cannot show which questions real beginners get wrong. Their opinions are the useful part.

| | Count |
|---|---|
| Questions repaired | 163 |
| Difficulty levels changed | 53 |
| Questions retired, mostly repeats | 532 |
| New harder questions (not counted until 30 people answer) | 85 |
| Fewest counted questions left in a lesson | 37 |

A new question’s level is the median of the writer’s label and both students’ ratings. The students found them about a level
easier than the writers did.

Question numbers below are the panel’s own. The list at the end gives the id of each one that is mentioned.

## The conversations


### ml-introduction

- **Anxious beginner:** Mostly gentle, and 19 and 53 taught me that leaking labels or inputs fakes good scores. But 7 and 15 scared me: VC dimension and a PAC bound in an introduction felt like a trap. 41 wants an example it never asks for. Please fix those.
- **Applied statistician:** The shortcut-marker (40) and causal (42) questions are the good ones; they made me think about what accuracy does not tell you. But 10 hides its assumption: that bound needs a zero-training-error hypothesis and holds with probability 1-delta. 4 is realizable-only. 14, 38, 18 and 36 are filler.
- **Writer to anxious beginner:** I removed 7 and 15: one is recall, the other only fills in a formula from a later topic. I kept 10 because its formula is given, and it now says what every symbol assumes. 41 now asks for the hybrid example it was marking you on.
- **Writer to applied statistician:** 10 now states both assumptions: zero training error, and a guarantee that holds with probability $1 - \delta$. 4 accepts “within $\epsilon$ of the best in the class”. 18 and 38 are gone; 14 stays, because statisticians use “inference” differently. The new question asks what a perfect training score proves when you searched $1{,}024$ rules.
- **Anxious beginner (settled):** The two scary recall questions are gone, and the hybrid example is now asked for, not hidden. Thank you.
- **Applied statistician (settled):** 10 now states its assumptions and the new 1,024-rules question is exactly what a perfect training score needs. 36 stays trivial; tolerable.

### types-of-machine-learning

- **Anxious beginner:** 104 was my favourite: I finally saw why only approved loans having outcomes misleads. But 96 is 62 again, and 60, 74, 80, 84 are very easy definitions in a row. I would swap some for small scenarios. 58 felt long and hard after them.
- **Applied statistician:** 65 taught me something: loyal customers saw banner A far more often, so pooled click rates mislead. I want more like it, and like 85. The definition MCQs (55, 71, 81, 103) are too easy to tell me anything. 99 and 83 are plain arithmetic dressed in ML words.
- **Writer to anxious beginner:** 96 is deleted. So are 74, 80 and 81: each is one line of 62 again. 60 stays, because 85 needs the word “reward”. 58 stays too, near the end, where you now reach it after scenarios. The new question is a small scenario, in the spirit of 104.
- **Writer to applied statistician:** I removed 74, 80, 81 and 99. 55, 71 and 103 stay as vocabulary for beginners; they are not meant to inform you. The new question takes the assumption hiding in 65, that both groups saw both banners, and breaks it. Would more data help then?
- **Anxious beginner (settled):** Repeats are gone, and question 6 is the small scenario I wanted, clearly worded.
- **Applied statistician (settled):** The never-shown-offer question breaks the overlap assumption cleanly, and more data cannot rescue it. That is what I wanted.

### supervised-vs-unsupervised-learning

- **Anxious beginner:** 131 was a good, calm step-by-step calculation and showed k-means can stop at a worse split. 143, 155 and 157 repeat the same definition. 113 and 159 felt like arithmetic from elsewhere, not about supervision. More 129-style questions, please, with clear wording.
- **Applied statistician:** 150 is excellent, because it shows more unlabelled data cannot fix a wrong cluster assumption. 154 bothers me: pure noise does not produce clean, well-separated groups, so its rubric contradicts the stem. 148 should accept a justified supervised baseline. 124 repeats 120; 112 repeats 134.
- **Writer to anxious beginner:** I removed 157 and also 113, which was indeed just counting pairs. 143 and 155 stay: one asks you to justify, the other to recognise. 159 stays because BIC is how you choose the number of clusters without labels. The new question uses four points, so you can draw it.
- **Writer to applied statistician:** You are right about 154: noise need not give clean gaps. It now says only that $k$-means with $k = 4$ returned four groups, and asks what would count as evidence. 148 gives the number of labels and accepts a justified supervised baseline. 112 and 124 are removed.
- **Anxious beginner (settled):** Question 9 is something I can draw and check. Keeping 143 and 155 for different skills is fine.
- **Applied statistician (settled):** 154 no longer contradicts itself, 148 accepts a baseline, and the rescaling question is a good one.

### classification-vs-regression

- **Anxious beginner:** 173 was hard but fair and taught me that review has its own probability range. 161 confused me, since thresholded accuracy can compare two models downstream. 183 and 201 are the same exercise, as are 177 and several one-line definitions. Fewer of those, please.
- **Applied statistician:** 210 is the best question here: equal means, different tail risk. Please write more on that theme. 186 and 190 are the same question twice, so keep neither as is. 184 never lets me say that thresholding throws information away, which is the first thing a statistician would say.
- **Writer to anxious beginner:** You are right about 161: thresholded accuracy does compare decisions. It now asks why equal accuracy does not mean equally good numbers. I removed 201, 177 and 190, all repeats. 183 stays as the single “label each one” exercise.
- **Writer to applied statistician:** 184 now asks what the yes/no framing loses, and the discarded information is required for full marks. 190 is gone, and 186 is rebuilt around length of stay. The new question continues 210: same predicted mean, and you find how much spread makes rebooking worthwhile.
- **Anxious beginner (pushes back):** In question 11 (Q184), the starred reason accepts only "the action is yes/no". A student saying the yes/no target is easier to learn, or less disturbed by noisy extreme readings, would fail. Please accept any sensible reason.
- **Applied statistician (pushes back):** 184 (number 11): discarded information is now there, good. But the first starred point only credits 'the action is yes/no'. Also accept a sound modelling reason, such as directly estimating the probability of danger without distributional assumptions about pressure.
- **Writer’s last word to anxious beginner:** You are right: the question asks why, so any sound reason should count. The first point of 184 now accepts an easier target or less sway from extreme readings, as well as the yes/no action.
- **Writer’s last word to applied statistician:** Agreed. The first point of 184 now takes any sound reason, including your modelling one: estimating the probability of danger directly, with no assumption about how blood pressure errors are distributed.

### loss-functions

- **Anxious beginner:** I liked 226 and 232 together: unequal costs move the best prediction, and 226 showed me it with numbers. 238, 244 and 240 are tiny repeats of 234 and 246. 252 and 214 use NP-hard and strictly proper, which frightened me; a plain gloss would help.
- **Applied statistician:** 221 and 265 ask what the loss asserts about costs, which I enjoyed. Then I computed squared or absolute loss on one point three times (231, 259, 261). Cut two. 255 repeats 225. I would trade the trivia (233, 237, 253) for one skewed-data mean-versus-median calculation.
- **Writer to anxious beginner:** I removed 238, 244, 231 and 239 as repeats; 240 stays because it is the only $0$–$1$ loss calculation. 252 no longer needs the phrase NP-hard, and 214 says what a scoring rule is before asking about it. In both, a plain explanation earns full marks.
- **Writer to applied statistician:** I cut 231, 238 and 244 and kept 259 and 261 as one warm-up each. 255, 233 and 237 are also gone. 267 now says “on average”. The new question is your skewed-data trade, with a log transform hiding the choice: what does the model report once you undo the log?
- **Anxious beginner (settled):** Repeats are cut, and the plain wording in 15 and 16 no longer frightens me.
- **Applied statistician (pushes back):** 214 (number 16): as defined, accuracy is also proper, since reporting the true probability maximises expected accuracy. Ask for 'strictly proper' (the truth is the only optimum), and let the rubric say accuracy is proper but not strictly.
- **Writer’s last word to applied statistician:** You are right: with a cut-off at one half, reporting the truth also maximises expected accuracy, but so do many other reports. 214 now asks for “strictly proper”, and the rubric says accuracy is proper but not strictly.

### cross-entropy-loss

- **Anxious beginner:** Too many twins: 286 and 290, 304 and 314, 272 and 284 and 316. After the fourth log of a probability I stopped learning. 288 was lovely, showing accuracy can rise while loss worsens. I would keep one of each and add one more scenario like it.
- **Applied statistician:** 311 is a nice trap and 303 is the right kind of interpretation question. The ordering feels fine. The weak spot is repetition: 281, 283 and 313 are near-free, and 301 repeats 287. I would ask for a calibration question where two models share accuracy but differ in expected decision cost.
- **Writer to anxious beginner:** I removed 290, 316, 280, 281 and 304. But 314 stays: it is the only one where the label is $0$, so taking the log of the given number is wrong. 284 stays beside 272, because it asks you to compare the gradients yourself. The new question is a scenario like 288: same accuracy, different cost.
- **Writer to applied statistician:** 301, 295 and 281 are gone. 283 stays as the only nats-to-bits conversion, and 313 as a warm-up. You asked for equal accuracy but different decision cost: that is the new question. Ask yourself which cost each model never sees.
- **Anxious beginner (settled):** Twins are mostly gone, your reason for keeping 314 makes sense, and question 19 is the scenario I wanted.
- **Applied statistician (pushes back):** Number 19 is the decision-cost question I wanted, but 'checking always finds a positive' suggests every checked case is positive, contradicting the 20 in 100. Write 'a check costs 1 and always reveals whether the case is positive'.
- **Writer’s last word to applied statistician:** Fixed. A check now “always reveals whether the case is positive”, which agrees with $20$ positives in $100$. The costs stay the same: $100$ with model A and $200$ with model B.

### argmax-vs-softmax

- **Anxious beginner:** 335 made me slow down and check expected value instead of picking the argmax; good. In 339 I worried whether class 2 meant the second or the third, because 367 counts from zero. 355, 359 are very easy. 375 is a big jump at the end.
- **Applied statistician:** 364 taught me the most: identifiability gives 909 parameters, not 1010. The rest is shift invariance and two-class softmax over and over (356, 358; 338, 348; 366, 362). 330 and 354 hand me the formula and ask for substitution, so they test nothing about sparsemax or the bound.
- **Writer to anxious beginner:** 339 now says “the second class, whose logit is $1$”, so there is nothing to guess about counting from zero. 355 is removed and 359 stays as the first step. Before 375 you now have 354, which measures the gap that 375 proves disappears, and the new question.
- **Writer to applied statistician:** 330 now gives only the meaning of sparsemax, the closest point on the simplex, and you find the output. 354 asks for the largest overestimate without the formula. 348 and 358 are gone. 338, 356, 362 and 366 stay: one each for shift, rule, temperature and log-odds.
- **Anxious beginner (settled):** "The second class, whose logit is 1" removes my worry, and 22 gives a step before the proof.
- **Applied statistician (settled):** 330 and 354 now require the idea rather than substitution, and the rescaled-weights question is a real calibration lesson.

### gradient-descent

- **Anxious beginner:** 420 was the best: a small step stops the zig-zag but makes x crawl. 378 and 396 are the same calculation, and 400 and 404 ask the same thing. 376 jumps to epsilon-stationary points and felt far harder than everything before it. Please ease up to it.
- **Applied statistician:** 407 and 401 are good: one checks an assumption, the other a real consequence of conditioning. Far too many one-step updates on little quadratics (385, 403, 409, 415, 465-style). Keep two. 411 and 429 are identical. I would like a question where a diverging loss curve must be diagnosed.
- **Writer to anxious beginner:** 396, 404 and five other repeats are removed. 376 now says in the stem what $\epsilon$ measures, so you no longer need to know the term. It is still a hard question and stays at the end. The new question, where you read a loss curve, comes before it.
- **Writer to applied statistician:** 393, 403, 409, 411 and 415 are removed; 381, 385 and 389 stay, for two variables, one variable and real data. I keep 428 because its factor leads to 420. The new question is your diverging curve. It falls first, which is the part people misread.
- **Anxious beginner (settled):** 376 now explains epsilon and says how hard it is; the loss-curve question before it is clear.
- **Applied statistician (settled):** The repeats are gone, and the falling-then-diverging curve is exactly the diagnosis I asked for.

### stochastic-gradient-descent

- **Anxious beginner:** 484 taught me that averaging and small steps give the same noise, though I almost fell for option B. 446 was clear and fair. 462 and 476 are identical work, and 452 repeats gradient descent 428. 464 feels too advanced for me.
- **Applied statistician:** 455 is excellent; the fixed-order limit made me compute and then explain. 459 asks for the smallest a that does not exist, so reword it. 437 states a contested empirical claim as required evidence; accept other evidence. 445 and 457 are the same variance calculation.
- **Writer to anxious beginner:** 452, 476 and 457 are removed. 464 is meant for the end of the lesson and is labelled level 8, so you can leave it until the rest feels easy. In 484, what made B tempting was noticing one effect and not the other; that is the question's purpose.
- **Writer to applied statistician:** 459 now asks for the value that $a$ must exceed. 437 accepts any relevant observation, and credit for knowing that the claim is disputed is optional. 457 is gone and 445 stays. The new question asks where SGD settles once you clip each gradient, which quietly changes the problem being solved.
- **Anxious beginner (settled):** Twins are gone. I can live with 464 at the end since it is marked hard.
- **Applied statistician (settled):** 459 and 437 are fixed, and the clipping question shows neatly that the estimator, and so the target, changes.

### mini-batch-sgd

- **Anxious beginner:** 518 was a good detective question and the wording was clear. 494 and 508 ask for the same two explanations, so answering twice felt pointless. 500 expects me to remember a paper and an estimation trick; that is a lot. Many easy counting items are fine as warm-up.
- **Applied statistician:** 505 is a satisfying two-update calculation. Much of the rest is counting batches (489, 511, 529, 539, 501, 523) and scaling rules repeated three ways. Batch norm with two examples appears three times (487, 497, 533). I would ask when the linear scaling rule breaks down.
- **Writer to anxious beginner:** 508 is removed, so you explain that only once, in 494. 500 no longer expects a paper or an estimation trick: the stem defines every symbol, and you reason about batches that are too small or too large. I kept a few counting questions as warm-up and removed three.
- **Writer to applied statistician:** 523, 529, 539, 509, 531, 487 and 533 are removed: one counting question per idea, one per scaling rule, and 497 for batch norm. The new question asks why the linear rule should work at all. Once you have stated the assumption, you can see where it fails.
- **Anxious beginner (settled):** I explain large batches only once now, and 500 defines its symbols, so no paper needed.
- **Applied statistician (settled):** Asking for the assumption behind linear scaling gets at breakdown properly, and the counting repeats are gone.

### sgd-step-sizes

- **Anxious beginner:** 573 and 557 were hard but honest, because everything needed was in the stem. 575 (edge of stability) felt like pure memory of a research paper and I would drop it. 553 and 571 are the same cosine calculation. Order the easy schedules before 541.
- **Applied statistician:** 584 is good interpretation. Otherwise this felt like plugging numbers into one schedule after another (554, 568, 574, 590, 596), which is too easy and dull. 558 jumps to research-level schedule-free methods, badly out of step. Give me a loss curve and ask what is wrong with the schedule.
- **Writer to anxious beginner:** 575 no longer asks you to remember a paper: it gives you the observation and the numbers, and you explain why $100$ is special. 571 is removed. 541 moves to level 4, so the easy schedules come first. I left 573 and 557 alone.
- **Writer to applied statistician:** 568, 578, 571 and 590 are removed; 554, 574 and 596 stay, one per schedule shape. 558 drops the schedule-free paper and asks why averaging acts like decay. The new question is the curve you asked for, with two extra runs so that you can rule explanations out.
- **Anxious beginner (settled):** 575 now gives the facts to reason from, the cosine twin is gone, and easy schedules come first.
- **Applied statistician (settled):** The flat-loss question with two control runs is good diagnosis; each alternative is ruled out by evidence in the stem.

### momentum

- **Anxious beginner:** 599 was challenging and taught me that raising the learning rate does not damp oscillations, while lowering beta does. 627 (Nesterov ODE) was far beyond me and feels like recall of a paper. 623 is almost a freebie. More worked-number questions like 597, please.
- **Applied statistician:** 598 is the standout: accumulating versus cancelling gradients, with a number that surprised me (19). 644 depends on which momentum form is meant; state it, since the EMA form needs no rescaling. 610 and 624, 614 and 620, 618 and 626 are twins.
- **Writer to anxious beginner:** 623 stays as the one freebie, an image to hold on to. 627 no longer asks about a paper: it gives you the equation as a rolling ball with friction, and you read it. The new question is a worked-number one like 597, though harder: two versions of momentum, one learning rate drop.
- **Writer to applied statistician:** 644 now states $\mathbf{v} \leftarrow \beta\mathbf{v} + \mathbf{g}$, and you are right that the averaged form needs no rescaling. 620, 624, 626 and 636 are removed. The new question pursues your point: two forms that agree while $\eta$ is constant, and disagree on the step after it drops.
- **Anxious beginner (settled):** 627 can now be read from the equation, and question 36 is a fair worked-number problem.
- **Applied statistician (settled):** The form is now stated, and the learning-rate drop separating the two versions (9.1 times) makes my point well.

### bias-variance-tradeoff

- **Anxious beginner:** 672 helped me most: data only fixes variance, so know which problem you have. 670 confused me because it hints at an identity without naming it. 696 wants an explanation of why that the question does not ask. 676, 700 and 698 are very alike.
- **Applied statistician:** 703 is what I want: noise floor, bias and variance from real error figures. The rest over-drills the definitions (655, 673, 675; 653, 659) and derives the decomposition twice (687, 693). 653's rubric mentions 'R1's decomposition', which no learner knows about.
- **Writer to anxious beginner:** 670 now writes out the law of total variance instead of hinting at it. 696 asks for the “why” that it was marking. I removed 676 and kept 700 (compute the error) and 698 (find the best $c$), since one leads to the other.
- **Writer to applied statistician:** 653, 673, 675, 679 and 693 are removed, so each idea and the derivation now appear once. The new question goes one step beyond 703: nobody hands you the noise, variance or bias. You get repeated measurements and repeated trainings. What does each disagreement measure?
- **Anxious beginner (settled):** 670 names the identity, 696 asks why, and question 39 taught me to halve the disagreements.
- **Applied statistician (settled):** Estimating noise and variance from repeated measurements and retrainings is the best question of this set.

### rademacher-complexity

- **Anxious beginner:** 727 and 729 are the same work, keep one. 719 is long but clearly stated, including what to point out. 717 moves suddenly into financial data, which I had not expected and did not feel ready for. A gentle worked example before the bounds would calm me.
- **Applied statistician:** 736 and 744 rewarded actually enumerating the signs, and felt fair and hard. 720 needs care: financial returns are dependent and unbounded, so the haircut is not automatic; make the learner state the i.i.d. assumption. 726 is plain Hoeffding substitution and could go.
- **Writer to anxious beginner:** 729 is removed; 727 stays. The gentle worked example you want is already on the wiki page: “Two points, a few classes”, just under the definition, so read it before 727. 717 now gives you the three facts about market data, so you need no finance background.
- **Writer to applied statistician:** Agreed on 720: bounded and i.i.d. days are now something the learner must state. 726 is removed. The new question makes dependence visible in its simplest form: copy every example once. The complexity formula improves. Has anything been learnt?
- **Anxious beginner (settled):** The wiki worked example and the market facts in 717 calm me; I no longer need finance knowledge.
- **Applied statistician (settled):** 720 now demands the i.i.d. and boundedness assumptions, and the duplicated-sample question exposes exactly where independence is used.

### overfitting-underfitting

- **Poker player:** 748 and 794 were my favourites: 794 made me price in the luck of picking a winner, 748 the spike when examples equal coefficients. But 786, 768 and 778 are free chips, 788 hands me its own answer, and 762/796 plus 750/754 ask me the same thing twice. More odds-style questions like 746, please.
- **English learner:** 753 and 793 taught me something: the model really stores rows, even random labels. But 749 and 767 are the same, 751 and 777 too, and 747, 779 are easy twins. 765 is too hard for me after this lesson; long symbols. Please give one VC question and more learning-curve ones like 789.
- **Writer to poker player:** You were right about the repeats: 754, 758, 762, 786 and 788 go. I keep 768 and 778, because a beginner needs a first step. The new question is about odds: labels are wrong $10\%$ of the time, a tree stores every row, and you price its error on new data.
- **Writer to English learner:** The copies 767, 777 and 779 are gone, so one interpolation question and one main VC question (751) remain. I keep 765, because it is meant as a last, hard one. My new question continues 753: what does a tree that stores rows pay later, and do more rows help?
- **Poker player (pushes back):** The new noise question (43) is my kind of odds, but 18% assumes two classes and the stem never says so. Add "There are two classes" to 43.
- **English learner (settled):** Copies are gone and the new tree question continues what I learned. 765 last and hard is fine for me.
- **Writer’s last word to poker player:** Good catch. With more classes, two wrong labels could still disagree, so $18\%$ would not follow. The stem now says there are two classes. I also lowered the level from $8$ to $7$.

### curse-of-dimensionality

- **Poker player:** Too repetitive: 803, 811 and 843 are one question, so are 823/837 and 815/839. The arithmetic (807, 809, 821, 829) is all one-step powers. 815 is unfair: it asks for one reason, then fails me without two. I'd like one question where I compute how nearest-neighbour distances actually concentrate.
- **English learner:** 802 was the best idea (pictures are not really 1,000 dimensions), but the sentences are long and I read it three times. Please make it shorter. 828 already shows 100^10, so I only copy. 830 asks the same. 838, 840, 842 are one multiplication again and again.
- **Writer to poker player:** Agreed on 815: it asked for one reason and marked two, so I retire it, and 839 now asks for both openly. 803, 811 and 823 go too. Question 846 already computes how distances concentrate, so my new one asks when useless columns drown out a useful one.
- **Writer to English learner:** I rewrote 802 in short sentences with the same numbers. Question 828 no longer shows the power, so you must find it yourself. 830 and 842 are gone. I keep 838 and 840: one is cells in space, the other is tuning, and both are quick.
- **Poker player (settled):** 815 is gone, and 48 makes me compute when noise columns match the signal. Good.
- **English learner (settled):** Short sentences in 802 help me. Now I must find the power myself in 828. Good.

### training-validation-test-set

- **Poker player:** Fair and mostly readable. 856 taught me the multiple-testing odds nicely, and 882 is a good start on noise between two models. Then ask whether a 0.02 gap is real. 854 and 862 are the same plug-in. In 864, splitting each user's own data by time should also earn credit.
- **English learner:** 867 and 893 are good: short steps, and I must think where labels go. But 857, 881, 895 and 851 ask me the same three roles; 857 and 881 are nearly copy. I was bored writing it again. Keep one, and give another small story like 867 about time or duplicates.
- **Writer to poker player:** Fair point on 864: a split by time inside each device now earns full credit. 862 is gone, since 854 does the same sum. For “is the gap real?” I wrote two cases with the same accuracies but different disagreements. Treat each disagreement as a coin flip.
- **Writer to English learner:** You write the three roles once now: 857 stays, 881 and 895 go. I keep 851, because it asks why two sets are not enough, not what each set does. The new question is a small story with two cases and short sentences.
- **Poker player (settled):** 50 is exactly the coin-flip test on a small gap I wanted.
- **English learner (settled):** Three roles only once now. I wanted time or duplicates, but the two-case story is clear and useful.

### k-fold-cross-validation

- **Poker player:** 933 is a good count that catches the refit. Too much definition recall otherwise: 901, 919, 929 and 931 are nearly one question, and 923 reappears as 951. 909 is much harder than everything around it. Give me one where I compare two models' fold scores and decide whether the edge is real.
- **English learner:** 922 with patients helped me understand why folds matter. 940 is nice but hard to read, many numbers in one paragraph; a small table would help. There are too many count-the-fits questions: 908, 920, 928, 952, 954. After 920 I know it. 902 and 926 are same.
- **Writer to poker player:** 919 and 929 go, and so does 923: 951 asks the same with one number. I keep 901 as the first step and 931 as the written version. 940 already compares fold scores, so my new question asks whether repeating cross-validation $100$ times makes an edge more real.
- **Writer to English learner:** Question 940 now has a small table with one row per model. 908 and 926 are gone. I keep 920, 928, 952 and 954, because each adds something: the refit, time in hours or a nested loop. If one still feels like a copy, tell me which.
- **Poker player (settled):** 52 catches the repeat-until-significant trick. The recall duplicates are mostly gone.
- **English learner (settled):** The small table in 940 is much easier to read. I can live with the counting questions.

### hyperparameters

- **Poker player:** I liked 961 and 999, real odds. But grid versus random shows up in 969, 983 and 993, and 961/1005 are the same bet with different numbers. 955 and 989 are twins. Swap the repeats for something like: how many random trials to be 95% sure of hitting the top 1%?
- **English learner:** 984 is very good, I wanted to pick lambda 0.01 and then saw the edge. 998 is hard only because of long text; please write the steps as a list. 964 and 972 are same, 976 and 978 also. 1004 parabola feels like school algebra, not hyperparameters.
- **Writer to poker player:** 983, 989, 993 and 1005 are gone. Your $95\%$ question already exists as 992, with the top $5\%$. So I made you find the chance first: five hyperparameters, two of them matter, and each has a good window. Watch what the other three do to your odds.
- **Writer to English learner:** In 998 I split the work into step one and step two with short sentences; the answer is still $222$. 972, 978, 979 and 987 are gone. I keep 1004: the parabola is school algebra, but predicting the best learning rate from three trials is a real tuning trick.
- **Poker player (settled):** 54 is real odds, with three useless parameters as a nice trap. Duplicates are cut.
- **English learner (settled):** Steps in 998 are clear now. I still think 1004 is school algebra, but I can live with it.

### multiclass-classification

- **Poker player:** 1040 was great: 0.94 micro against 0.55 macro really showed how a class with zero hits drags you down. 1016 and 1052 are freebies. In 1034 I answered multilabel and would fail for not guessing 'open-set', which nothing prompts. More questions with an actual table to compute from.
- **English learner:** Mostly too easy and repeated: 1025 and 1053 same, 1033 and 1055 are word for word same, 1029, 1041 only names. 1037 is the one where I learned macro-F1, clear table in words. 1027 marks me down for not counting classifiers, but the question does not ask it.
- **Writer to poker player:** In 1034 your multilabel answer now earns full credit; “none of the above” is only a bonus. 1016 and 1052 are gone. Tables are well covered by 1037 and 1040, so I made the hard one a puzzle: can one-vs-rest pick the class in the middle?
- **Writer to English learner:** You found a real fault in 1027. The question now asks for the number of classifiers, so you know what to write. 1053 and 1055 are gone. The new question is about short, medium and long fish, so a picture with three lines is enough.
- **Poker player (settled):** 1034 now accepts multilabel, and 57 is a much better hard one than another table.
- **English learner (pushes back):** In 1027 (number 55) the star for 'one probability distribution' is not clearly asked. I would say: one model instead of 1,000 or 500,000. Please accept this for that point, or ask about the probabilities in the question.
- **Writer’s last word to English learner:** Agreed, the question never asks about probabilities. The first point of 1027 now accepts “one model instead of $1{,}000$ or about $500{,}000$”. A single probability distribution is also accepted, but nobody needs to mention it.

### confusion-matrices

- **Poker player:** 1065 was the good one, rebuilding the table from precision and recall. Too many others reuse the same 70/30/20/180 table for one division (1061, 1075, 1079, 1101, 1103). 1069 hands me the formula. Let me pick between two thresholds by total cost, numbers included, like a bet.
- **English learner:** 1094 taught me that precision changes with how many are ill, not with the model. Very good. Same matrix TP 70 comes in 1068, 1084, 1088, 1104, feels like copy. In 1062 I must write a long formula, but you only ask why. 1070 asks it better.
- **Writer to poker player:** 1069 goes, because it hands you the formula. I also retire 1103 and 1104, which only add cells of that same table. My new question is your bet: two thresholds, a trade of misses against false alarms, and then the same model at a site with half as many ill people.
- **Writer to English learner:** You are right about 1062: it asked why and marked a formula, so I retire it and keep 1070. 1103 and 1104 are gone as well. The table with TP $= 70$ still appears a few times, each time for a different measure; that saves you reading a new table.
- **Poker player (settled):** 58 is the cost bet I asked for, and the clinic B twist makes it better.
- **English learner (settled):** Long formula question is gone. The clinic bet counts people, so I can follow it.

### sensitivity-and-specificity

- **Poker player:** 1116 is the best in the set: the cut-off flips with prevalence, which is exactly how I think about pot odds. The rest is lighter, with plenty of one-step divisions (1124, 1132, 1144) and 1128/1160, 1110/1154 doubled. 1108 requires a specificity point it never asks about.
- **English learner:** 1135 is good, two groups, I had to find mild sensitivity first. But 1109 starts with 'Continuing' and I do not know what continues; I was confused. 1125 and 1143 ask same definition, 1139 and 1159 same sum. 1141 is very hard for me to explain in English.
- **Writer to poker player:** In 1108 the specificity point is now a bonus, and any sound correction counts, such as checking a random sample of the negatives. 1154 and 1160 are gone. The new question has a trap I think you will like: a perfect test that looks worse than perfect.
- **Writer to English learner:** “Continuing” was a mistake. I retire 1109, because 1126 gives the whole story and asks the same calculation. 1125, 1157 and 1159 are gone. For 1141, try my new question first: it puts the same idea into numbers, and you only choose an answer.
- **Poker player (settled):** The 1108 bonus fixes my complaint, and 60 has a nice trap.
- **English learner (settled):** 'Continuing' is gone, and the perfect-test question is short and surprised me.

### predictive-values

- **Poker player:** My home turf and I enjoyed 1214: repeating errors stop the second test being worth what independence suggests. More like that. 1162/1202 and 1164/1186 are duplicate calculations, 1168 and 1210 duplicate explanations, and 1210 wants specific 1% and 90/90 figures I was never given.
- **English learner:** 1203 was hard but fair, I understood why same test gives different action. Please shorter sentences there. 1191 and 1209 are only one minus number, not useful. 1171 and 1195 same. 1169 with 10,000 people helped me a lot; more counting with people, less odds.
- **Writer to poker player:** 1210 is gone: you were right that it marked figures it never gave, and 1168 gives its numbers. 1162 and 1164 go too. More like 1214, as you asked: after a first positive, do you repeat the same kit or switch to one that looks worse on paper?
- **Writer to English learner:** I cut 1203 into short sentences with the same numbers. 1191 and 1171 are gone. I keep 1209, because you must know what the false discovery rate is. The new question counts people, like 1169: $200$ ill and $800$ healthy, with no odds needed.
- **Poker player (settled):** 62 is the follow-up to 1214 I wanted: repeated mistakes against an independent kit.
- **English learner (settled):** 1203 has short sentences now, and the two-kit question counts people. Good for me.

### precision-recall-f1

- **Poker player:** 1258 is excellent, the winner changes between F1 and F2. 1246 states the rule and asks me to halve 0.6, which teaches nothing. 1244, 1254 and 1262 are too soft, and 1250 repeats 1228. I'd like a question where the best threshold depends on what each error costs me.
- **English learner:** 1233 looks scary but it is only try five k; the word 'approximate' and the formula confused me first. 1237 wants a paper result (half of best F1) that the question does not ask, unfair. 1225 and 1247 same, 1223 and 1255 same. 1229 is clear and good.
- **Writer to poker player:** 1244, 1246 and 1250 are gone. I keep 1254 and 1262 as warm-ups. Your threshold request became a bet on one parcel with a $35\%$ chance of damage: flag it or pass? The best $F_1$ and the lowest cost may not agree, so check both.
- **Writer to English learner:** In 1237 the paper result is now only a bonus; any good reason earns the marks. I rewrote 1233 with plainer words and explained where $2.45$ comes from. 1223 and 1247 are gone, and 1229 stays exactly as it is.
- **Poker player (settled):** 65 has F1 and cost disagreeing at 0.35. Lovely bet.
- **English learner (settled):** 1233 now says where 2.45 comes from, and 1237 does not need the paper result.

### roc-curves

- **Poker player:** 1314 was properly satisfying and 1278 made me think. But 1298, 1300 and 1296 are the same definition, 1276 and 1308 too, and 1284 gives away 1282 using identical scores. The jump from these to the 1314 proof is huge; add a middle step on ties or on choosing an operating point.
- **English learner:** 1281 is my favourite: same AUC but different winner for each clinic, now I understand AUC hides things. 1279 and 1297 ask the same, also 1267 and 1301. 1267 with DeLong is too hard for beginner. 1285 and 1309 are twins.
- **Writer to poker player:** All the pairs you named are cut; 1282, 1276 and 1296 stay. For the middle step I chose the operating point. A clinic may flag at most $20\%$ of healthy people, and neither cut-off fits that limit exactly. Think mixed strategy, as in poker.
- **Writer to English learner:** 1285, 1297 and 1267 are gone. The idea of 1267 stays in 1301, where the name DeLong is not needed: a paired bootstrap is enough. My new question is a clinic story like 1281, with only two cut-offs and one limit.
- **Poker player (settled):** 66 is a proper middle step, and mixing cut-offs is pure poker.
- **English learner (settled):** Twins and DeLong are gone. The two cut-off clinic story is like 1281, I like it.

### data-leakage

- **Poker player:** Good stories, especially 1356 (bad labels that no split fixes) and 1330. The marking on written ones felt fair. 1324 and 1366 are word for word the same collections flag, so keep one. The numeric ones (1318, 1364, 1334) are too thin; ask how much a duplicated share inflates accuracy.
- **English learner:** 1321 bank story and 1335 postcode are very good, I was surprised by 100 percent and 50 percent. But 1321 needs careful dates; a short table is easier than paragraph. 1357 wants a rule about standard deviation that is not written. 1337 and 1367 same, 1351 and 1355 same.
- **Writer to poker player:** 1324 is gone, and 1334 goes because 1357 now contains it. I keep 1318 and 1364 as warm-ups. You wanted to know what duplicates do to accuracy: in the new question every row has a twin and the labels are coin flips, so you can price the illusion exactly.
- **Writer to English learner:** 1357 now tells you the rule for the standard deviation. I cut 1321 into short sentences, one date at a time; our pages cannot show a wide text table well on a phone. 1351 and 1367 are gone. 1335 stays, and the new question is a cousin of it.
- **Poker player (settled):** 69 prices the duplicate illusion exactly: 90% on coin flips.
- **English learner (settled):** Dates one by one are easy to follow, and the rule in 1357 is written, although it is easy now.

### sensitivity-analysis

- **Poker player:** 1376 and 1410 are a lovely pair: zero first-order effect but total index one. They are much harder than their neighbours, so put a worked step between. 1378 is just a subtraction. 1384 felt unfair, since I argued noise and still needed to mention drift. 1408 repeats 1384.
- **English learner:** The small number questions (1373, 1387, 1409, 1417) are very easy, then 1383 suddenly very hard, nothing between. Please one step question with variance of a product before it. 1397: do I write minus? 1401 and 1421 same formula twice, I only press calculator.
- **Writer to poker player:** In 1384 your noise argument now earns full marks, and drift is a bonus. 1408 is gone. I turned the subtraction in 1378 into the step you missed: the variance of a product, with the rule given. The new question is about two studies that disagree and are both right.
- **Writer to English learner:** 1378 is now one step with the variance of a product, and the rule is in the question; do it before 1383. In 1397: yes, write the minus, and the question now says so. 1403, 1417 and 1421 are gone.
- **Poker player (settled):** The product variance step helps, and 73 is good. 1384 now accepts my noise argument.
- **English learner (settled):** The product variance step fills the gap before 1383, and 1397 now says to write the minus.

### generative-vs-discriminative-models

- **Poker player:** 1436 was fun, real Bayes odds with evidence from a missing word, and 1458 is a worthy derivation. 1448 and 1462 are the same sum, 1424 repeats 1464, 1430 repeats 1466. After 1436 I wanted a follow-up showing how two correlated words make naive Bayes overconfident, with numbers.
- **English learner:** 1445 is hard but I learned that only the prior changes; 1459 with numbers should come before it. The set felt good from easy to hard. 1471 and 1447 are nice practice of Bayes. 1455 asks me to remember a paper with O(log p); I prefer to explain why.
- **Writer to poker player:** 1424, 1430 and 1462 are gone. Your follow-up to 1436 is here: four words that always appear together, so naive Bayes counts one clue four times. You get its odds and must work back to the true probability. Mind the prior; it is counted only once.
- **Writer to English learner:** I retire 1455, the one that needs the paper; 1463 asks you to explain why instead. 1459 is already marked easier than 1445, so it should reach you first. 1447 and 1471 stay. The new question is Bayes again, with one clue counted four times.
- **Poker player (settled):** 74 is the counted-four-times follow-up I asked for, with the prior trap included.
- **English learner (settled):** Paper question is gone, 1459 comes first, and the four words question is a good follow-up.

### knn

- **Career changer:** Mostly friendly, and 1509 was great: P wins on raw income, Q wins after standardising, so I finally saw why scaling matters. 1493 asks what 1477 asks. 1525 is just counting and 1515 repeats 1503. I'd swap those for one where changing k flips the prediction.
- **Assessment researcher:** 1512, 1508 and 1520 taught me something; 1520's option B is a distractor students really believe. The rest repeats: 1478/1494, 1482/1510, 1498/1518, 1514/1524/1502. 1506 and 1482 give themselves away. I'd swap the duplicates for one item on a tie or curse-of-dimensionality surprise.
- **Writer to career changer:** 1525 now does what you asked: neighbours A, B, B, A, A in order of distance, and you find which $k$ predicts B. I retired 1493 and 1515 as repeats, and kept 1477 and 1503.
- **Writer to assessment researcher:** The duplicates are gone: 1478, 1482, 1498, 1514, 1524, plus the trivia in 1522. I rewrote 1506 so each wrong option is a belief, such as standardised codes losing their order. The new item is your curse surprise. 1475 already tests a tie.
- **Career changer (settled):** 1525 now flips with k, just what I asked for. The repeats I named are gone.
- **Assessment researcher (settled):** Duplicates gone, and the noise-feature item is a real surprise with an honest answer of about 0.59.

### lda

- **Career changer:** 1543 helped: I saw the boundary move from 5 to 3.35 because of priors. But 1557, 1559, 1561, 1563 and 1551 all say shared covariance makes it linear. 1541 and 1565 felt like a cliff for me. Please add a worked small-numbers step before them.
- **Assessment researcher:** 1556 is the only numeric that makes me assemble LDA; 1538 has a good trap. 1540, 1554, 1570 and 1542 are recall or naming filler, and 1568/1572 twin. I'd like one item where the prior moves the boundary past a class mean, asking what gets predicted there.
- **Writer to career changer:** 1557 and 1563 are retired. I also dropped 1554, so 1551 asks the quick version and 1559 the argument. 1570 is now a small-numbers step towards 1541: one feature has the variance, the other separates the classes. 1565 stays hard on purpose.
- **Writer to assessment researcher:** Your prior item is in: the boundary lands at $-1.77$, past the mean of class $1$, and students say what is predicted at that mean. One distractor reverses the prior’s sign. 1540, 1542, 1554 and 1572 are retired, and 1570 is rewritten as a concept item.
- **Career changer (settled):** The small-variance warm-up helps me towards 1541. 1565 still looks steep, but I can live with it.
- **Assessment researcher (settled):** The prior item does what I asked; the reversed-sign distractor diagnoses a real slip.

### qda

- **Career changer:** 1617 was hard but the best: with unequal priors the narrow class can vanish. 1605 left me guessing which variance alpha multiplies, so print the formula. 1613 asks 'which is denser' then wants a ratio. Too many parameter counts (1571, 1597, 1603, 1625); keep fewer.
- **Assessment researcher:** Too much parameter counting: 1578/1620, 1584, 1602/1618, 1604, 1610. Keep 1610 and 1602. 1582 is well built because each distractor is a plausible slip. 1624 marks a second shrinkage parameter its stem never asks for. Add a 1-D case with two boundary points.
- **Writer to career changer:** 1605 now prints the formula, so you can see $\alpha$ multiplies the class variance. 1613 asks only for the ratio. I cut the counting: 1597, 1603 and 1625 are retired. 1571 stays because it belongs to the LDA lesson.
- **Writer to assessment researcher:** I kept 1602 and 1610 and retired 1578’s twin 1620, plus 1604, 1618 and 1624. 1584 pointed to another question, so it now stands alone. Your two-boundary case is new, with unequal means: far left of both means, the wider class wins.
- **Career changer (pushes back):** Printing the formula fixed 1605, thanks. But in 1579 (number 83) option B says '(the wider distribution)', which gives the answer's reason away. Please make the options just Class 1 and Class 2, without the hint.
- **Assessment researcher (pushes back):** 1579 still gives itself away: option B says “(the wider distribution)”. Delete that parenthetical, or retire 1579, since your new two-boundary item already tests that the wider class wins far out, and does it much better.
- **Writer’s last word to career changer:** Done. The options in 1579 no longer say which distribution is wider. Besides Class $1$ and Class $2$, I kept one more wrong option, an even split, so it is not a coin flip.
- **Writer’s last word to assessment researcher:** The parenthetical is gone. I kept 1579 rather than retiring it, because it is a quick first step with equal means before the harder two-boundary item, where the means differ.

### naive-bayes

- **Career changer:** This set felt fair and concrete. 1640 taught me how smoothing changes a ratio, and 1650 showed the double-counting with a number before 1668 asked me to explain it. 1652 and 1654 are very easy. I'd like one full tiny spam example from counts to posterior.
- **Assessment researcher:** The best set here. 1649 and 1641 measure real understanding, with distractors in 1649 that diagnose the error. But 1639 and 1661 are the same question, likewise 1635/1655. Cut 1661 and 1655; 1671, 1643 and 1631 are too thin to tell students apart.
- **Writer to career changer:** You already have that example: 1641 goes from five tiny emails to a posterior for “win cash”. So I built the new question on smoothing instead, since 1640 helped you: a word nobody has seen still favours one class. 1652 and 1654 stay as warm-ups.
- **Writer to assessment researcher:** 1655, 1661 and 1669 are retired, and so is 1631, which only multiplies. I kept 1643 and 1671 as first steps towards 1641. In the new item the tempting wrong answer is that equal smoothed counts cancel, although the denominators differ.
- **Career changer (settled):** Fair, 1641 is the full example I asked for. The zebra question builds nicely on smoothing.
- **Assessment researcher (settled):** The unseen-word item is sharp: equal smoothed counts really do tempt students to cancel.

### pca

- **Career changer:** 1702 and 1714 were useful because I could check the arithmetic. 1676 lost me completely: random matrix theory and BBP are nothing I could learn here, so drop it. 1688 and 1698 ask the same proof. Please add a tiny 2-D example computing PC1, scores and reconstruction.
- **Assessment researcher:** 1715 taught most: the 99 percent variance distractor is exactly the misconception. 1707 is a fair full computation. 1677 and 1705 are twins, 1683/1685 too. 1711 is solvable from the word 'guaranteeing'; 1721 is substitution. 1697 needs its 1/n convention stated.
- **Writer to career changer:** 1676 is retired: it needed theory this course never taught. The new question is your 2-D example, with PC1, projection and reconstruction on four easy points. 1698 no longer repeats 1688. It now asks only why the error equals the discarded eigenvalues.
- **Writer to assessment researcher:** 1697 now states the divisor $n$. I retired 1677, 1685, 1711 and 1721, and removed the formula from 1682, which had given its answer away. In the new item, forgetting to add the mean back or skipping centring both give visibly different answers.
- **Career changer (settled):** The 2-D example with reconstruction is exactly what I wanted, and the random matrix question is gone.
- **Assessment researcher (settled):** Convention stated, twins gone, and the 2-D example has distinct failure answers.

### multidimensional-scaling

- **Career changer:** 1770 was a nice concrete picture of why some dissimilarities cannot be mapped. 1756 and 1740 are heavy matrix algebra for me, with no small numeric warm-up; give a three-point double-centring first. 1766 prints its own answer. 1746 repeats 1732, and 1764 repeats 1722.
- **Assessment researcher:** 1749 is excellent and much harder than everything else; 1767 is good. Otherwise repetitive: 1723/1741/1769 ask one fact three times, 1729/1765 twin, 1739/1757 twin, and 1753 is just division. 1729 and 1765 require remedies the stem never requests. Add middle-difficulty double-centring items.
- **Writer to career changer:** 1755 is now your three-point double-centring warm-up: the objects sit on a line, so you can check the entry by hand before 1767 and 1756. 1766 no longer prints its answer. 1746 and 1764 are retired. The new question extends the picture from 1770.
- **Writer to assessment researcher:** 1765 now asks for the remedy it marks, and 1729 is retired, as are 1731, 1741, 1753, 1757 and 1769. 1755 becomes the middle step in double centring. The new item attacks a belief I see often: that the triangle inequality guarantees a Euclidean map.
- **Career changer (settled):** The three-point line in 1755 is a warm-up I can check by hand.
- **Assessment researcher (settled):** The triangle-inequality counterexample is excellent, and double centring now has a middle step.

### kernel

- **Career changer:** The small calculations (1772, 1796) were reassuring, but then 1802, 1780 and 1812 jumped to proofs and function spaces. One question showing that (x·z+1)^2 equals an explicit feature dot product, with numbers, would have helped me. 1808 and 1812 are near twins.
- **Assessment researcher:** 1791 and 1811 are lovely: real discrimination, not recall. 1799 is unfair, since a correct definition loses for omitting that phi is never formed. Definitions pile up (1783, 1799, 1815) and so do one-line evaluations (1785/1787, 1817, 1825). Ask more like 1791.
- **Writer to career changer:** The new question does this with numbers: you check $(xz+1)^2$ against an explicit feature dot product at $x = 1$, $z = 2$, and then see why the $\sqrt{2}$ matters. 1808 is retired in favour of 1812. 1802 and 1780 stay hard.
- **Writer to assessment researcher:** 1799 now gives full marks for a correct definition, and never forming $\phi$ is a bonus. I retired 1785, 1815 and 1825. 1783 stays because it asks about the trick, not the definition. The new item tests whether “only a rescaling” is harmless under a penalty.
- **Career changer (settled):** The x=1, z=2 numbers show the feature map concretely. The penalty part is hard but I can follow it.
- **Assessment researcher (settled):** 1799 is fair now, and the square-root-of-two item measures real understanding.

### mercers-theorem

- **Career changer:** 1863 was excellent: trying c=[1,-1] and getting -1 finally made PSD concrete. 1851 and 1857 are the same matrix and question, so drop 1857. 1865's marking forgets symmetry, although 1861 includes it. 1837 is a good challenge if a smaller string example comes first.
- **Assessment researcher:** 1836 and 1828 are the ones I learned from. 1856 is broken: it leans on 1854 and posits an RBF matrix with a negative eigenvalue, which is impossible. 1868 marks me for not rejecting a framing; 1848's second point is opinion. 1838/1840 and 1846/1870 duplicate.
- **Writer to career changer:** 1857 is retired. 1865 now asks which properties the Gram matrix needs, and marks symmetry as well as positive semidefiniteness. 1860 has become your smaller string example, counting matches between “abab” and “abb”, so 1837 no longer comes from nowhere.
- **Writer to assessment researcher:** You are right about 1856: an RBF Gram matrix cannot have a negative eigenvalue, so it is retired. I made the disputed points in 1848 and 1868 bonuses or removed them. 1838 and 1846 go too. The new item asks how much you can subtract from a kernel.
- **Career changer (settled):** Counting matches in "abab" and "abb" makes the string kernel concrete, and the twin matrix question is gone.
- **Assessment researcher (settled):** The broken item is gone, and subtracting a constant is a proper discrimination question.

### rbf

- **Career changer:** 1886 made me think: one near neighbour against two farther ones, tied at a particular gamma. 1876 was confusing at first but I learned which way gamma widens. Switching between sigma and gamma tripped me, so 1916 and 1918 should restate the link each time.
- **Assessment researcher:** 1889 and 1897 are fine explain-why items, and 1877 stretches. The numerics are nearly all one exponential: 1879, 1885, 1893, 1911, 1917. 1913 and 1915 are the same question. 1919 should accept random search. Give me a numeric comparing two gammas' effect on a prediction.
- **Writer to career changer:** 1916 and 1918 now show both forms of the kernel, so the link between $\sigma$ and $\gamma$ is always on the page. If you liked 1886, try the new one: the same weights and two values of $\gamma$, used in a sum and in an average.
- **Writer to assessment researcher:** 1919 now accepts random search or any other workable tuner. 1885 and 1915 are retired. Your two-gamma comparison is the new item, but as multiple choice, because each wrong option exposes a belief: a reversed $\gamma$, or tiny weights shrinking an average to zero.
- **Career changer (settled):** Both kernel forms are now on the page, so I stop mixing up sigma and gamma.
- **Assessment researcher (pushes back):** Printing both forms turned 1916 and 1918 into the same substitution, γ = 1/(2σ²). Keep 1916, which also says what the median heuristic is, and retire 1918. The two-gamma item is very good as multiple choice.
- **Writer’s last word to assessment researcher:** You are right: with both forms printed, they are one substitution. 1918 is retired, and 1916 stays because it also teaches the median heuristic. The two-gamma item stays multiple choice.

### svm

- **Career changer:** 1928 was my favourite: two points, and I had to build w and b myself. I'd like more like that before 1942, which asks me to write the whole dual from memory. 1964 repeats 1926, 1946 repeats 1944, and 1948 repeats 1930.
- **Assessment researcher:** 1947 is the standout: every distractor is a belief someone holds about hinge loss and alpha. 1939 and 1953 are good traps. 1921/1941 and 1951/1965 are duplicates, and 1925 and 1931 are too easy. I'd like one hard-margin computation finding w and b from two or three points.
- **Writer to career changer:** The new question follows 1928 with a third point, so you again build $\mathbf{w}$ and $b$ yourself. 1956 then gives practice with $\alpha$ before the dual in 1942. 1964, 1946 and 1948 are retired as repeats.
- **Writer to assessment researcher:** Your hard-margin computation is in, with three points. The trap is taking the closest opposite pair, $2$ apart, as the margin; the true width is $1.79$ because all three points are support vectors. 1925, 1931, 1941 and 1965 are retired.
- **Career changer (settled):** Building w and b from three points is the practice I wanted before the dual.
- **Assessment researcher (settled):** The three-point margin is what I wanted; the 2-apart trap is well chosen.

### svms-for-regression

- **Career changer:** 2007 taught me a lot: a wide tube gives a flat constant line. 1995 and 2003 on the same residuals build nicely. Repeats bother me: 1973 and 1977 are identical, 2001 and 2015 overlap, and 1971 and 2013 ask the same thing.
- **Assessment researcher:** Four questions make one point about units of y: 1970, 1974, 1980, 2014. Keep 1974. 1968/1990 and 2002/2018 twin. 1972 is a good applied judgement and 2006 makes me think. 2012 should define 'spread'. Numerics are one step; try fitting a flattest tube to three points.
- **Writer to career changer:** The repeats are gone: 1977, 2013 and 2015 are retired, and 1973, 1971 and 2001 stay. After 2007’s flat line, try the new question: the targets no longer fit a flat tube, so you find the least slope that still keeps every point inside.
- **Writer to assessment researcher:** 1974 is now the only question on units. 1990 and 2018 are retired, and 2012 gives the exact condition instead of “spread”. Your flattest tube is in: the end points alone suggest $1.33$ and least squares $1.61$, but the answer is $1.5$.
- **Career changer (pushes back):** The repeats are gone and the three-point tube is great. But in number 106 (2012), option B includes its whole justification, so I can pick it for being the long explained one. Shorten B to 'A flat function (w = 0)'.
- **Assessment researcher (pushes back):** In 2012 only option B explains itself, so it can be picked without knowing SVR. Shorten it to “A flat function (w = 0)” and keep the reason for the feedback. The three-point tube item, 107, is excellent.
- **Writer’s last word to career changer:** Shortened: the option in 2012 is now just “A flat function ($\mathbf{w} = \mathbf{0}$)”. The reason appears only in the feedback on wrong answers, so you have to work out the flat line yourself.
- **Writer’s last word to assessment researcher:** Agreed. In 2012 the key is now just “A flat function ($\mathbf{w} = \mathbf{0}$)”, about as short as the others. The reason has moved to the feedback on the wrong options.

### decision-tree

- **Career changer:** Very approachable. 2037 about intensive care was memorable, and 2035 let me walk the tree with numbers. 2047 repeats 2021's mansion, 2065 repeats 2045, 2055 reverses 2025. I'd ask for one question where I choose a first split on a small table.
- **Assessment researcher:** 2054 was the one item I had to think about: fit the split, then extrapolate. 2028 is a good contrast but 2058 repeats it. 2038, 2044 and 2050 are vocabulary, and 2032/2052 twin. I'd ask for a hand-built XOR tree or a best-split choice instead.
- **Writer to career changer:** 2044 is now the question you asked for: eight patients, two possible first splits, and you count the errors each one makes. I kept 2021, 2045 and 2025, and retired their repeats 2047, 2065 and 2055.
- **Writer to assessment researcher:** The new item is your XOR tree with a decoy: a third feature agrees with the label six times out of eight, so greedy takes it and loses. 2044 is now a split choice instead of vocabulary. 2052 and 2058 are retired. 2038 and 2050 stay as entry questions.
- **Career changer (settled):** The fever versus cough split is the small-table choice I asked for.
- **Assessment researcher (settled):** The XOR decoy holds for every placement of the two mismatches; exactly the item I wanted.

### splitting-criteria

- **Career changer:** 2086 was the best question for me: comparing thresholds by hand showed what the tree really does. 2080 and 2088 are good too. 2090 and 2102 are the same sum, and 2118 repeats 2092. I'd like one comparing Gini with misclassification error on actual counts, before 2114.
- **Assessment researcher:** 2075 is superb: the Gini versus misclassification tie separates those who understand from those who count errors. 2089 and 2107 are solid. Too many single substitutions (2081, 2097, 2101, 2103/2105) and 2071/2085 twin. More comparisons like 2075, fewer plug-ins.
- **Writer to career changer:** 2075 already compares Gini with misclassification error on counts. The new question goes one step further: P is the majority in both children, and you work out what must happen to each measure. That leads into 2114. 2102 and 2118 are retired, and 2106 moves to level $6$.
- **Writer to assessment researcher:** The new item generalises 2075: when both children keep the parent’s majority, the error cannot move but Gini can. One distractor says a near-even child can raise weighted Gini. 2071, 2097 and 2105 are retired. I kept 2081 and 2101 as single first steps.
- **Career changer (settled):** The new Gini versus error question gets me ready for 2114.
- **Assessment researcher (settled):** The new comparison generalises 2075 properly, and the plug-in pile is much smaller.

### pruning-trees

- **Career changer:** 2127 made alpha click: the smaller tree wins once leaves cost something. 2139 confused me, since the 25 candidates do not seem to matter. 2147 needs boosting, which I have not studied yet. 2141 and 2155 are the same MCQ.
- **Assessment researcher:** 2138 and 2164 are the best items I saw: they make me run pruning, not recite it, and 2164's distractors are well aimed. 2136 and 2152 are the same XOR idea; drop 2152. 2122, 2148 and 2160 are nearly free. The difficulty jump to 2138 is steep.
- **Writer to career changer:** You grow one tree per fold, and its pruning sequence covers all $25$ values. 2139 now says so, and the answer stays $11$. 2147 explains boosting in its own stem, so you need nothing from the next lesson. 2155 is retired, and 2141 stays.
- **Writer to assessment researcher:** I retired 2122, 2148, 2152 and 2160. For the climb to 2138 there is already 2166, which computes one weakest link on its own. The new item asks what a fixed $\alpha$ means when $R$ counts errors and the data grow tenfold.
- **Career changer (settled):** 2139 now explains why 25 does not add trees, and 2147 tells me what boosting is.
- **Assessment researcher (pushes back):** 113's rubric accepts “use the error rate for R(T)” as a remedy by itself. With α = 3 kept, that prunes essentially to the root. Credit it only if α is also rescaled (about 0.0015) or re-chosen by validation.
- **Writer’s last word to assessment researcher:** Correct: an error rate cannot fall by more than $1$, so at $\alpha = 3$ no split survives. The rubric now credits the error rate only with $\alpha$ rescaled to about $0.0015$ or chosen again by validation.

### ensemble-methods

- **Career changer:** 2184 surprised me: two identical classifiers make the third useless. 2190 and 2216 also showed voting can make things worse, which I liked. 2206 repeats 2192 and 2222 repeats 2214. 2202 felt far harder than the rest; give a tiny numeric version first.
- **Assessment researcher:** 2219 with 2221 is a nice pair, and 2207 rewards thought. But there is much filler: 2171, 2175, 2179, 2185, 2217 are near free, and 2173/2177/2203 are one binomial thrice. Try a majority-vote item with correlated classifiers, where voting does worse than the best member.
- **Writer to career changer:** 2202 now starts from two models predicting $4$ and $8$ for a target of $5$. You compute three numbers and see how they fit together, with no theorem to remember. 2206 and 2222 are retired. The new question continues from 2184: a vote can be worse than every member.
- **Writer to assessment researcher:** Your correlated vote is in: three members at $80\%$, and how low can the majority go? I retired 2171, 2177, 2179, 2185 and 2217. 2220 had a real flaw: two models that only vote cannot beat their average accuracy, so it now averages probabilities.
- **Career changer (settled):** The 4 and 8 example lets me see the relation with numbers before generalising.
- **Assessment researcher (pushes back):** In 2220, “certain to gain nothing” has another correct answer: one classifier is always the more confident, so the average copies it. The second rubric point should accept that too. The correlated-vote item is just right.
- **Writer’s last word to assessment researcher:** You are right: if the same classifier is more confident at every disagreement, the average just copies it. 2220 now accepts that, and the stem says “no more accurate than the better one” instead of “gain nothing”.

### bagging

- **Peer tutor:** 2249 and 2267 taught me something: correlation sets the floor, and rare in-bag-everywhere points still add up. But 2235, 2239, 2257, 2263 are the same e^-1 exercise four ways. Cut 2263 and 2259, and give me one that catches 'bagging reduces bias' with numbers.
- **ML engineer:** 2236 was the one that taught me something: working out who is out-of-bag per row is the real skill. 2258 and 2246 are good too. But 2226/2268 and 2228/2252 are the same question twice. Replace them with a simulation-style item: given rho, decide whether 500 more trees or less correlation helps.
- **Writer to peer tutor:** 2263 and 2259 are gone, and so is 2235, the complement of 2256. I kept 2239 and 2257: one approximates, the other is exact for small n. The new question has numbers for your bias trap: halving the correlation still loses to deeper trees, because the bias of 3 survives averaging.
- **Writer to ML engineer:** Both twins, 2268 and 2252, are retired. The new item is your simulation: you get only the variance of one tree and of 25, so you must recover rho yourself. Then 500 more trees gain about 0.5, because the floor is 7.5.
- **Peer tutor (settled):** The bias trap with numbers is what I wanted; deeper trees beating halved correlation will expose it.
- **ML engineer (pushes back):** The simulation idea works, but 117 is ambiguous: A and B give a bare 'variance', while the stem used variance for both one tree and 25. Write 'each tree has variance' in both; otherwise D beats B.
- **Writer’s last word to ML engineer:** You're right. Read as ensemble variances, halving the correlation wins with $13.4$ against $25$. Both options now say “each tree has bias … and variance …”, so the deeper trees win with $10.6$.

### random-forests

- **Peer tutor:** 2281 is the best one: my classmates all pick smallest tree variance, and the numbers expose it. 2277 does the same for extrapolation. The m-heuristics (2283, 2287, 2303) and 2275 are plug-ins, and 2269/2285 and 2289/2297 repeat. More situations like 2315, please.
- **ML engineer:** 2270 is excellent, a real diagnostic. 2290 also makes me think. 2286 has a fault: with one or two relevant features among hundreds, a larger candidate set helps, so the rubric's "smaller candidate-set default" is backwards. 2272, 2284 and 2292 are three near-identical vote fractions; keep one.
- **Writer to peer tutor:** I retired 2275, 2303, 2285 and 2297. 2287 stays as the one classification default, and 2283 since it is a different rule. The new situation has 50 near-identical scans per patient, with a lovely out-of-bag error that collapses on new patients. Would your classmates see why?
- **Writer to ML engineer:** You are right about 2286: the rubric pointed the wrong way. Averaging cannot restore unused signal, and a larger candidate set is now a bonus remedy. 2284 is retired as a copy of 2272. I kept 2292, because it is a vote fraction and 2272 is a proximity.
- **Peer tutor (settled):** My classmates would trust that 2% error, so the patient-scan situation is exactly right.
- **ML engineer (settled):** The 2286 rubric now points the right way, and the patient-leakage scans are exactly what bites at work.

### adaboost

- **Peer tutor:** 2346 and 2354 made me actually follow the reweighting; I'd never noticed the old learner drops to exactly one half. 2320 is odd: it hands me the expression and never shows the alpha formula. 2342 repeats 2324, and 2358 repeats 2322.
- **ML engineer:** 2323 marks the wrong thing. Piling up terms guarantees nothing; the edge gamma in every round does, through the product bound you already use in 2325 and 2349. Ask for that. Too many one-line exponentials (2333, 2337, 2359). I would like one full reweighting round on five points.
- **Writer to peer tutor:** 2320 now states the alpha formula and no longer hands over the expression, so you have to invert it. 2342 and 2358 are retired, and so is 2324, which was 2327 with the same error rate. 2346 and 2354 are untouched.
- **Writer to ML engineer:** Agreed on 2323: it now asks what must hold in every round and why the product then decays. 2337 is retired, but 2359 stays as the noise example. Your five-point reweighting round already exists as 2346, so the new question asks when the bound forces exactly zero errors.
- **Peer tutor (settled):** Inverting the alpha formula fixes 2320, and the zero-errors bound is a good step up.
- **ML engineer (settled):** 2323 now asks for the fixed edge, and the zero-error round count is a good use of the bound.

### gradient-boosting

- **Peer tutor:** 2366 is great, one full round end to end. After it, 2374, 2376, 2384, 2386 and 2402 feel like warm-ups that never stop. I'd keep two. Add one where a classmate thinks trees fit the targets, not residuals, in round two, and shows the wrong number as a distractor.
- **ML engineer:** 2399 is the best item: deriving that any nu below 2 lowers leaf error surprised me. 2393 is a fair calculation, but 2395 cancels to zero and teaches little. 2391, 2397, 2403 are single subtractions. 2377 and 2385 are the same essay. More like 2399, please.
- **Writer to peer tutor:** I retired 2386 and 2402, and kept 2374, 2376 and 2384 because they test different steps. Your classmate's mistake is a distractor in the new bug hunt: fitting the targets leaves every point 20 too high, while residuals that are never updated give exactly the error curve described.
- **Writer to ML engineer:** 2395, 2385, 2397 and 2411 are gone. 2391 stays as the single basic residual, and 2403 because the sign gradient is a different idea. The new item is closer to 2399: you work out how each coding bug changes the error over the rounds, without long arithmetic.
- **Peer tutor (settled):** The bug hunt catches my classmate's mistake; I can live with the three warm-ups kept.
- **ML engineer (settled):** The bug hunt is what I wanted: reasoning about error over rounds, with no long arithmetic.

### xgboost

- **Peer tutor:** 2414 and 2454 are excellent; 2414 caught my belief that a weak root kills the whole subtree. 2440 says 'the same formula... now' but I never saw an earlier one. 2430 pre-substitutes everything, so it's calculator work. 2434 marks a single tuning order, which feels unfair.
- **ML engineer:** 2459, 2453 and 2427 felt right: numbers that force me to use lambda, gamma and Hessians together. 2415 is hard but fair. 2417 and 2443 are duplicates. 2441 compares gamma with AdaBoost's chance condition, which felt contrived; ask how gamma and lambda each change 2459 instead.
- **Writer to peer tutor:** 2440 and 2430 are retired: repaired, they would only repeat 2449 and 2459. 2434 now accepts any justified order that handles the number of trees and tree complexity before fine adjustments, and lowering the learning rate at the end is only a bonus.
- **Writer to ML engineer:** 2441 and 2443 are retired, and 2459 moves to level 4. Gamma just subtracts a constant, so I put the work on lambda: the new split has a positive gain at first, then lambda alone makes it negative with gamma at zero. Most people think only gamma can reject.
- **Peer tutor (settled):** Both unfair items are fixed, and the lambda-only rejection in 125 beats what we had.
- **ML engineer (settled):** Lambda alone rejecting a split is a better question than the one I asked for.

### clustering-methods

- **Peer tutor:** 2479 is the one I'd use when tutoring: same four points, two linkages, different answers. Then there's a lot of one-line distance arithmetic (2481, 2483, 2485, 2497) and two near-identical definition MCQs (2465, 2491). I'd like a DBSCAN border-point question, not two core-point counts (2467, 2507).
- **ML engineer:** 2464 is great: a metric misleading you on rings is exactly what happens at work. But the easy items (2486, 2494, 2512) feel like filler, and 2478, 2484 and 2502 repeat "no ground truth" three times. Swap one for a small silhouette calculation from actual distances.
- **Writer to peer tutor:** 2491, 2485 and 2482 are retired, along with 2507. The border point is the new question: it lies within reach of two core points, one on each side. The tempting answers are that it joins the clusters or that it is noise, and both are wrong.
- **Writer to ML engineer:** 2472 used to average four given silhouettes; now you compute one from actual distances. 2486, 2494 and 2502 are retired. I kept 2478 and 2484: one is about different assumptions, the other about choosing the number of clusters. 2512 stays as the only basic dendrogram question.
- **Peer tutor (settled):** The border-point question is the one I asked for, and both tempting answers are there.
- **ML engineer (settled):** The silhouette from real distances does it; I can live with 2478 and 2484.

### k-means-clustering

- **Peer tutor:** 2553 surprised me: true-group means aren't a fixed point, and it breaks exactly the misconception I see. Keep more like that. 2531, 2543, 2555, 2557 are too easy. 2519 shows a raw id, `law-of-total-variance`, in the stem. 2559 is counting, not clustering.
- **ML engineer:** 2550 taught me the most: Lloyd stops at a solution 100 times worse than optimal, and it is checkable by hand. Do more of that. 2524, 2526, 2554 and 2556 are trivial arithmetic, and 2518 and 2558 are the same step twice. 2520 sits far above the rest in difficulty.
- **Writer to peer tutor:** 2519 now says “the law of total variance” and asks for the consequence directly. 2559 is retired, as is 2543, which repeats 2536. 2531 and 2557 stay as quick starters. The new question attacks another belief: one outlier can take a centroid and force two real groups together.
- **Writer to ML engineer:** The new question is in the spirit of 2550: two balanced groups and one outlier, and you find where the best solution itself goes wrong, so restarts cannot help. 2524, 2554, 2556 and 2558 are retired. 2520 stays; a derivation should sit above the rest.
- **Peer tutor (settled):** The outlier question breaks the restarts-fix-everything belief; the quick starters are tolerable.
- **ML engineer (settled):** The outlier threshold checks out numerically at 30 and is as good as 2550.

### svd-for-clustering

- **Peer tutor:** Lots of one-step arithmetic (2568, 2582, 2584, 2592, 2602) that never touches clustering. 2594, 2596 and 2588 are where I learned things. 2598's rubric says leading singular vectors, but the first pair is trivial. A small matrix where truncation hides the cluster direction would be better.
- **ML engineer:** 2597 and 2603 are the highlights, because they show truncation destroying the groups and collapsing a distance from about 5 to 1. The surrounding items say "SVD removes noise, then cluster" too often (2567, 2581, 2587, 2601). Keep one or two and ask when centring changes the top direction.
- **Writer to peer tutor:** 2598 now uses the singular vectors from the second onward and does not punish a missing remark about the first. 2592 is retired as a twin of 2602. Your small matrix exists in 2597, so the new one shows a second way to lose the groups: skipping the centring.
- **Writer to ML engineer:** Your centring question is the new one: the same four rows split by different coordinates with and without it, and a colleague claims that a shift cannot matter. I retired 2581 and 2601. 2567 stays as the basic step, and 2587 asks why it works.
- **Peer tutor (pushes back):** Question 131 still marks down plain truncated SVD with rows and columns clustered together, which works. Either ask in the stem for the bipartite-graph normalisation, or make normalisation a bonus and require only the shared row and column embedding.
- **ML engineer (pushes back):** The centring question is excellent. But edited 2598 (131) still requires bipartite normalisation, which the stem never asks; accept SVD of the raw matrix with row and column factors clustered together, normalisation as bonus.
- **Writer’s last word to peer tutor:** Done. Only the shared row and column embedding, clustered together, is required now. Plain truncated SVD passes, and the bipartite normalisation is a bonus. The stem stays as it was.
- **Writer’s last word to ML engineer:** Accepted. The rubric now takes the SVD of the raw or the normalised matrix, as long as row and column factors are clustered together. Normalisation earns one bonus point and is never required.

### probabilistic-pca

- **Peer tutor:** 2618 is very good: I wanted to choose the longer vector, and the covariance said otherwise. 2646 is a real step up in difficulty with little before it; a scalar posterior-variance question next to 2648 would bridge it. 2620, 2630 and 2644 are too thin.
- **ML engineer:** The set leans hard on recall and repeats itself: 2619/2629 on rotation, 2611/2641 on missing data. 2633, 2647 and 2643 are the same matrix written three ways. I would love one item computing the posterior mean of z for a point and seeing it shrink compared with PCA.
- **Writer to peer tutor:** 2644 was a square root. It is now the scalar posterior variance you asked for, next to 2648 and ahead of 2646. 2630 is retired. I kept 2620, since generating one observation by hand is the quickest check that the model is understood.
- **Writer to ML engineer:** The new item does your shrinkage comparison: PCA keeps the coordinate 4, and PPCA pulls it back by a factor that depends on the eigenvalue and the noise. 2633, 2629 and 2641 are retired. 2647 and 2643 stay, because an off-diagonal entry and a determinant are different steps.
- **Peer tutor (settled):** The scalar posterior variance gives the bridge to the harder matrix item.
- **ML engineer (settled):** The shrinkage item is exactly the comparison with PCA I asked for.

### kernel-pca

- **Peer tutor:** 2686 is the highlight, because 'flexible kernel explains everything' is exactly what people assume. The memory and size questions (2670, 2696, 2706, 2704, 2702) repeat one idea; two is plenty. I'd like a tiny 3x3 Gram centring computation, since 2692 asks the formula but nobody practises it.
- **ML engineer:** 2693 and 2679 were satisfying: build, centre, read the eigenvalue. Please fix 2689, since Nystrom is approximate and does not keep the top eigenvalues exactly. 2663's spiral unrolling is optimistic with ordinary kernels. 2675, 2677 and 2691 are filler; ask how RBF gamma extremes change the spectrum.
- **Writer to peer tutor:** 2670, 2704 and 2706 are retired, so 2696 and 2702 carry the size argument. The 3 by 3 centring you want is already in 2693: build the Gram matrix, centre it, then read off the eigenvalue. A second one would repeat it, so I spent the new question elsewhere.
- **Writer to ML engineer:** 2689 now puts the exact eigenvalues on the best approximation and says Nyström can only match or exceed its error. 2663 is retired, and 2690 no longer promises unrolling. 2675 and 2677 are gone. The new item takes gamma towards zero, the opposite limit to 2686.
- **Peer tutor (settled):** 2693 does give the centring practice, and the small-gamma question is a better use of the slot.
- **ML engineer (settled):** Nystrom wording is now correct, and the small-gamma limit completes the spectrum picture.

### t-sne

- **Peer tutor:** 2731 exposes the spread misconception really well. 2709 confused me: 'these particular points' with no plot, so I couldn't tell whether D was meant as safe. 2717 and 2737 are twins. 2749 asks only the goal but requires KL, which would cost me marks unfairly.
- **ML engineer:** 2718 is good because q actually has to be normalised, and 2722 makes the KL asymmetry matter. 2726 is ambiguous: "below" 30 excludes 30, so write "at most". 2734/2748 and 2738/2750 are pairs of twins. I want one run-comparison judgement item like UMAP's 2755.
- **Writer to peer tutor:** In 2709, option D now speaks of two adjacent points inside one blob, which is the supported reading without needing a plot. 2737 is retired. You are right about 2749: KL is now a bonus, because the stem asks only for the goal.
- **Writer to ML engineer:** 2726 now says “at most”, so 30 is allowed. 2748 and 2750 are retired. The new judgement item gives nine runs: clumps whose members change, two islands that never change and a gap that varies. You must say what to report and what to check outside the map.
- **Peer tutor (settled):** The blob wording and the KL bonus fix both of my complaints.
- **ML engineer (settled):** The nine-run judgement item is what I asked for, and 'at most' removes the ambiguity.

### umap

- **Peer tutor:** 2772 is my favourite; I guessed 'both must agree' at first. The fuzzy union gets three drills (2764, 2766, 2794), so one is enough. 2788 and 2790 are free points. Please add something on how n_neighbors changes a concrete picture, with a wrong reading to reject.
- **ML engineer:** 2755 is the best question in the lesson: it makes me decide what survives reseeding. 2753, 2783, 2769 and 2773 are plug-ins in pairs; keep two. 2789 demands "fuzzy intersection", which the stem never asks for, and 2781 requires a global-structure claim that mostly reflects initialisation.
- **Writer to peer tutor:** 2764 is now the only fuzzy-union drill apart from 2772; 2788 and 2790 are gone. The new question has 12 unusual rows that form an island with 5 neighbours and vanish with 100. The wrong reading to reject is that more neighbours means a more reliable map.
- **Writer to ML engineer:** I retired 2783 and 2773 and kept 2753 and 2769. 2789 now accepts any statement that labels change the neighbour graph, and fuzzy intersection is not required. In 2781 the global-structure claim is a bonus, and crediting the initialisation earns it too.
- **Peer tutor (settled):** The 12-row island is a concrete picture, and rejecting more-means-reliable is the right trap.
- **ML engineer (settled):** Both rubrics are fair now, and the n_neighbors item rejects the tempting reading.

### ica

- **Peer tutor:** 2816 is a lovely test of scale and permutation, better than just listing them as 2818 does. 2806 and 2810 overlap, and 2808, 2836, 2838 say the same thing. A question where two variables look uncorrelated and I must compute that they're dependent would help 2822.
- **ML engineer:** 2811 is lovely: a non-Gaussian mixture with zero kurtosis, so kurtosis alone can fool you. 2845 is hard but fair. The arithmetic items 2805, 2809, 2829 and 2847 are too easy and feel like padding. Replace some with whitening a 2x2 covariance or spotting which rotation is independent.
- **Writer to peer tutor:** The new question does what 2822 only describes: two whitened variables have zero correlation, and you compute the covariance of their squares to show that they are dependent. 2836, 2838 and 2810 are retired. 2818 stays as the easy list before 2816.
- **Writer to ML engineer:** 2829 now whitens a point using a correlated 2 by 2 covariance instead of counting entries. 2809 and 2847 are retired; 2805 stays as the single mixing drill. The new question is your rotation point: whitening accepts the wrong rotation, and the squares expose it.
- **Peer tutor (settled):** Computing the covariance of the squares finally makes uncorrelated-but-dependent concrete.
- **ML engineer (settled):** Seeing uncorrelated rotated sources fail the squares test is just the rotation point I wanted.

### feature-scaling

- **Peer tutor:** 2848 and 2850 were the ones that changed my mind: scaling can hurt, and it can flip the nearest neighbour. The z-score and min-max plug-ins (2852, 2866, 2898) are fine once each but easy. Difficulty jumps nicely elsewhere. No fairness complaints.
- **ML engineer:** Mostly too easy for me, and repetitive: 2887 and 2897 are one question, 2855 and 2861 another, and 2853, 2871 and 2875 all say fit on train only. 2879 made me think about skew. Add one where an unscaled feature flips which neighbour k-NN picks.
- **Writer to peer tutor:** I left 2848, 2850 and the plug-ins 2852, 2866 and 2898 alone, since each runs a different formula or direction. The new question extends your “scaling can hurt” idea to deployment: a batch scaled with its own statistics can hide an extreme reading completely.
- **Writer to ML engineer:** 2850 already flips the nearest neighbour when you scale, so I did not add a second. I retired 2897, 2861 and 2875; 2853 and 2871 differ enough to stay. The new one is for you: a monitor that cannot raise an alarm in small batches.
- **Peer tutor (settled):** The batch monitor is a surprising, real failure, and the plug-ins are fine once each.
- **ML engineer (settled):** The small-batch alarm limit is new and surprising; checked that n = 11 is the first.

### feature-selection

- **Peer tutor:** 2939 and 2913 are excellent; both show a greedy habit failing, which my classmates wouldn't predict. 2921, 2923, 2933 and 2911 ask nothing. 2923 is a written question with a single list answer. More traced examples like 2939, perhaps selection done before cross-validation leaking.
- **ML engineer:** 2900 and 2948 are the two I would show a colleague; both are about noise looking like signal. 2928's rubric overclaims: ridge can be estimated with p far above n, so selection is not what makes estimation possible. 2904, 2912 and 2940 are pure recall and could go.
- **Writer to peer tutor:** 2911, 2921 and 2933 are retired. 2923 now asks for one number and includes negative correlations, so the absolute value matters. Selection before cross-validation is already 2900, so the new question goes one step further: every fold is clean and the reported error is still too low.
- **Writer to ML engineer:** You are right about 2928. The stem now blames an unregularised fit, and the rubric treats selection as one remedy, not the only one. 2912 and 2940 are retired. I kept 2904, because a variance filter never looks at the target and no other question says that.
- **Peer tutor (settled):** Clean folds with an optimistic minimum is a subtle leak my classmates would not predict.
- **ML engineer (settled):** The ridge overclaim is fixed, and the winner's-curse question is realistic and hard enough.

### class-imbalance

- **Literal beginner:** I liked 2961: a good recall still gave about 0.17 precision, and that taught me something. But 3003 marks me on the ratio problems when it only asked why one dataset is hard. Definitions 2963 and 2977 are very easy. 2969 choice C says the threshold gets pulled, which confused me.
- **Minimalist:** 2974 was the gem: undersampling correction and cost threshold in one step, answer 0.2. Too much padding elsewhere: 2954/2958, 2976/2990, 2980/3002 are twins, 2972 answers itself. 2988 demands a costs-versus-base-rates point nobody asked for. Cut to one recall item each.
- **Writer to literal beginner:** You are right about 3003: the shared ratio problems are now a bonus. In 2969, choice C now says the predicted probabilities are pulled toward the majority, because 0.5 never moves. I retired definitions 2963 and 2977, since 3002 covers both.
- **Writer to minimalist:** I retired 2954, 2976, 2980 and 2972, but kept 2958 as the one definition. 2988 now asks directly whether rarity changes the threshold; it does not, once probabilities are calibrated. My new question builds on 2974: what happens when a team corrects for the same cost twice?
- **Literal beginner (settled):** 3003's ratio part is only a bonus now, and the two definitions I found too easy are gone. The 2969 wording is clearer.
- **Minimalist (settled):** Twins are gone, 2988 now asks what it marks, and the double-correction question builds nicely on 2974.

### precision-recall-curves

- **Literal beginner:** 3020 then 3036 was a nice chain, but 3036 says "each view" without naming ROC or PR, so I only computed. 3012 tells me recall is unaffected and then wants me to explain it anyway. 3040 and 3056 are the same question. 3024 was a fair, satisfying one.
- **Minimalist:** Mostly easy and repetitive: 3015/3023, 3021/3057, 3019/3037, 3013/3029. 3007 taught me something, since ties force whole-block thresholds. I would drop the definition copies and keep 3007, 3017, 3045. More work from a small score table, please.
- **Writer to literal beginner:** 3036 now names the ROC and precision–recall views. Checking it, I also found a wrong count: 999,000 is all genuine payments, not the true negatives. 3012 no longer gives away the recall half; it asks for recall and precision. 3056 is retired in favour of 3040.
- **Writer to minimalist:** I retired 3013, 3023, 3037 and 3057, and kept 3007, 3017 and 3045. I also kept 3043: 3041 is about crossing curves, while 3043 is about acting on top cases. The new question uses a four-row ranking, and the only change is how common negatives are.
- **Literal beginner (settled):** 3036 names both views, 3012 asks for what it marks, and the duplicate of 3040 is gone.
- **Minimalist (settled):** The copies are cut, and the four-row tie question is the small score-table work I wanted.

### probability-calibration

- **Literal beginner:** 3101 was my favourite: I had to notice the 0.5 bin cannot move. 3085 and 3103 are the same overconfidence check twice, so drop one. Several one-step sums (3073, 3075, 3097) felt too easy together. 3113 was a sudden jump because it needs log loss, which felt unfamiliar.
- **Minimalist:** Good core. 3062 made me compute standard errors before trusting a gap, and 3094 separates ranking from calibration in one move. But Platt versus isotonic appears four times (3068, 3074, 3076, 3104). Keep 3076. Also 3090 and 3098 are the same sum.
- **Writer to literal beginner:** You found a real gap in 3115: Platt scaling can fit a negative slope, so the stem now says the slope is positive. I retired 3103 and the one-step sum 3097. I kept 3113, because log loss comes from a prerequisite lesson, and overconfidence is what it punishes.
- **Writer to minimalist:** 3076 stays as the only Platt versus isotonic question; 3068, 3074 and 3104 are retired, and so is 3090. The new question goes one step past 3094: a perfectly calibrated model can still cost money, because calibration says nothing about what the model fails to separate.
- **Literal beginner (settled):** The repeated overconfidence check is gone. The other one-step sums are tolerable, and the new treatment question makes me think.
- **Minimalist (settled):** One Platt-versus-isotonic question is enough. The new cost question adds a real idea beyond 3094.

### nested-cross-validation

- **Literal beginner:** Too many questions ask the same thing: 3132, 3144 and 3156 are all "inner loop uses outer training data", and 3140 and 3142 are identical. 3148 made me think, since nested CV can still be optimistic after picking a winner. 3134 marks me on sample size, which it never asked.
- **Minimalist:** 3121 is excellent: one table, one idea, and the distractor data tempts you. 3143 too. The written set feels long and overlapping (3125, 3155/3163, 3147/3153). 3141 is naming trivia, and 3151 is just dividing by root five. Trim those.
- **Writer to literal beginner:** I retired 3144, 3156 and 3140, leaving 3132 and 3142. On 3134, sample size sat in an optional point, so it was never required, but you could not see that. The stem now asks what happens as more configurations are tried, and the rubric wants only that.
- **Writer to minimalist:** I retired 3125, 3141, 3147, 3151 and 3157. I kept 3163 at a lower level: 3155 covers only the large-data case, so nothing else asks when nesting is worth its cost. The new question shows nested CV reporting a great score on labels that are pure chance.
- **Literal beginner (settled):** The repeated inner-loop questions are cut, and 3134 now asks about more configurations, so the marking is fair.
- **Minimalist (settled):** Trivia and overlaps are gone. The leaky feature selection question is excellent, and 3163 can stay.

### learning-curves

- **Literal beginner:** 3201 was good because the floor made me solve for two things. 3187 and 3205 are the same high-bias story with different numbers; keep one. 3169 asks why more data might disappoint, then requires a fix I was not asked for. 3167 and 3207 are just subtraction.
- **Minimalist:** 3196 was the best: noise versus a real drop. 3166 marks me on how more data shrinks the gap, which the stem never asks. 3170, 3184 are trivia, 3174 is plain percentages, and 3166, 3192, 3204 feel like one question three times.
- **Writer to literal beginner:** 3169 now asks what you would do instead, so the remedy is no longer a surprise. 3205 is retired and 3187 stays. I also retired 3167 but left 3207 as the one quick gap-reading question, since later diagnoses depend on that subtraction.
- **Writer to minimalist:** 3166 now asks what more data does to the gap. I retired 3192, 3170, 3184 and 3174. I kept 3204, because it asks what the curves converge to, not what the gap means. The new question is a flat curve where the usual high-bias reading is wrong.
- **Literal beginner (settled):** 3169 asks for the remedy now, and the repeated high-bias story is gone. One gap subtraction is fine.
- **Minimalist (settled):** 3166 now asks what it marks, and 3204 is distinct enough. The 50-patient flat curve is very good.

### distribution-shift

- **Literal beginner:** 3258 was hard but fair and I learned to undo the prior; 3266 also helped me tell covariate shift from drift. 3246 I could not follow at all: "three named kinds" are not named. 3234 asks how the shifts are the same, then also requires why it matters.
- **Minimalist:** 3235 is great, solving for the new prevalence from flag rate alone. But 3215 and 3221 are school arithmetic with no shift in them, and 3225/3257 are twins. 3219 requires a fix the stem never requests. 3247 option D needs sharper wording.
- **Writer to literal beginner:** 3246 is rewritten: a cat-or-dog classifier receives a truck. You no longer need to guess the “three named kinds”. 3234 now names the three shifts and asks why knowing the factor is useful, so that point is fair to mark.
- **Writer to minimalist:** 3215, 3221 and 3225 are gone. The fix in 3219 is now a bonus. Option D of 3247 now says old spam words appear mostly in genuine messages, so the meaning of an input has changed. The new question combines 3266 with drift: how much of a rise does the mix explain?
- **Literal beginner (settled):** The truck question is something I can follow, and 3234 now asks for why it matters.
- **Minimalist (settled):** The arithmetic and twins are gone, and option D is clearer. The urban-rural split is one clean idea.

### performative-prediction

- **Literal beginner:** This felt much harder than the other lessons. 3296, 3310 and 3314 are steep for a beginner, and 3296 says "sharp" without explaining it. The shared setup in 3284, 3318, 3328 helped me, but 3326 is only plugging in 1. Please add one easy worked number before the derivations.
- **Minimalist:** 3313 taught me that full retraining can diverge while a small gradient step settles. That is the model. 3291, 3293, 3295 and 3327 just substitute into formulas you hand me, so cut them. Ask me to derive one of those instead; 3319 does it well.
- **Writer to literal beginner:** 3326 is now your easy worked number: no formula is given, and you work out the risk of deploying 1 yourself. 3296 explains “sharp”. In 3278, control and responsibility are only a bonus. I left 3310 and 3314 alone, because the lesson needs a few steep questions.
- **Writer to minimalist:** I retired 3291, 3293, 3295, 3327 and 3315. On 3317 I disagree: it makes you find the fixed point, while 3305 hands over the formula, so 3305 goes. The new question asks you to derive both retraining and the risk, and finds them disagreeing completely.
- **Literal beginner (settled):** The worked number in 3326 is what I wanted, and 3296 explains sharp. Steep ones remain, but I can live with them.
- **Minimalist (settled):** Substitution items are gone, and I accept keeping 3317 over 3305. The new retraining-versus-risk derivation is strong.

### model-interpretability

- **Literal beginner:** 3352 was the best: two copied features sharing credit finally made Shapley values click. 3360 and 3358 were clear too. The easy end is very easy (3334, 3364, 3366 are close to giveaways). I'd swap some of those for one more small calculation with SHAP values.
- **Minimalist:** 3333 was the standout: asthma looks protective only because of intensive care. 3381 too. Drop 3351 and 3359, which are bare arithmetic. 3385 claims an interpretable model cannot be confidently wrong, which is false. 3349 should credit other reasonable goals.
- **Writer to literal beginner:** I retired 3366 and kept 3334 and 3364 as the two warm-ups. You asked for another small SHAP calculation, so the new one has an alarm that needs two sensors. They play the same role in the rule, yet they do not get equal credit.
- **Writer to minimalist:** You are right about 3385: a simple model can be confidently wrong. The rubric now says only that its explanation cannot misrepresent it. 3349 accepts any three distinct goals, including scientific discovery. 3351, 3359, 3379, 3383 and 3389 are retired.
- **Literal beginner (settled):** I got my extra SHAP calculation, with two sensors that do not get equal credit. Two warm-ups are enough.
- **Minimalist (settled):** 3385 is now true, 3349 accepts other goals, and the alarm Shapley question is a good small calculation.

### anomaly-detection

- **Literal beginner:** 3432 and 3436 were good: I had to work out which rule fires and which threshold is cheapest. 3416 would mark me wrong for saying anomaly labels are rare, which seems right to me. 3444 requires a remedy it did not ask for. 3398 and 3446 are the same.
- **Minimalist:** Fair, mostly easy. 3405 is the memorable one, precision under 1 percent despite 99 percent specificity, but option C of 3393 hands over the numbers first; keep that option vaguer. 3415/3423, 3399/3437 and 3419/3443 are twins. Cut one of each.
- **Writer to literal beginner:** You were right about 3416: too few or too costly labels is a valid reason, and it now earns full marks. The remedy in 3444 is only a bonus. 3446 is retired, and 3398 stays. My new question asks which error a fixed alert rate forces on you.
- **Writer to minimalist:** Option C of 3393 now gives the reason without the numbers, so 3405 keeps its surprise. I retired 3423, 3437 and 3419. I kept 3411 at a lower level: 3407 combines two features, while 3411 is about the same amount meaning different things for different customers.
- **Literal beginner (settled):** Saying labels are rare now earns full marks, the 3444 remedy is only a bonus, and the repeat is gone.
- **Minimalist (settled):** Twins are cut and 3393 no longer leaks the numbers. Keeping 3411 at a lower level is fine.

### reinforcement-learning

- **Literal beginner:** 3482 was the only one that really stretched me, and I enjoyed it. There are too many discounted-return sums: 3454, 3460, 3474, 3478, 3496. Keep two and use the room for another question like 3482 or 3450. 3468 and 3472 are giveaways.
- **Minimalist:** Heavy on one-line definitions. 3467 and 3471 need no reinforcement learning at all, and 3487 duplicates 3491. 3465 and 3495 made me think. I would ask for one small two-state problem where discounting changes which action wins; nothing here makes me choose.
- **Writer to literal beginner:** I retired 3454, 3460 and 3474, and the giveaways 3468 and 3472. 3478 and 3496 stay, as you suggested. In their place is a question close to 3482: two states, no end, and you find the discount at which waiting becomes worthwhile.
- **Writer to minimalist:** 3467, 3471 and 3487 are retired, and so are 3461 and 3499. The new question is the two-state problem you asked for: work for a small reward now, or move and collect more later. Comparing a single trip gives the wrong discount, so the learner must value the whole loop.
- **Literal beginner (settled):** Fewer return sums, no giveaways, and the two-state question stretches me like 3482 did.
- **Minimalist (settled):** The new state question makes me choose. Comparing two steps each also gives 0.5, which is valid reasoning.

### multi-armed-bandits

- **Literal beginner:** Lots of definitions: 3509, 3521, 3523, 3549, 3561 felt like the same easy quiz. 3539 and 3541 ask the same greedy flaw. 3543 was a nice real calculation, and 3537 taught me why a significance test breaks. I'd ask for one question where I run a UCB choice myself.
- **Minimalist:** Best mix so far: 3536 really made me simulate UCB, and 3558 is a proper derivation, hard but guided. Remove 3548 trivia, 3512 (same as 3514), 3546 (inside 3540) and 3522 (same as 3550). 3510 drags in Bayesian optimisation; one idea, please.
- **Writer to literal beginner:** I retired 3509, 3523, 3549 and 3541. For running UCB yourself, 3536 already does it over four pulls, so I did not copy it. The new question follows a UCB learner that gives up on an unlucky arm, and asks what that does to its average.
- **Writer to minimalist:** I agree on 3510: Bayesian optimisation is not a prerequisite, so it is retired with 3512, 3522, 3546 and 3548. The new question has one idea, linked to 3537: when results decide whether you keep sampling, the sample mean itself becomes biased. The arithmetic takes one line.
- **Literal beginner (settled):** The definitions are trimmed. Since 3536 already has me run UCB, I do not need a copy.
- **Minimalist (settled):** Bayesian optimisation and the duplicates are gone. The biased sample mean is one clean, surprising idea.

### stacking

- **Literal beginner:** 3573 and 3615 taught me how leaks hide, even if 3615 was hard. 3581 is just a name from a 1992 paper, please drop it. 3567 and 3609 are the same question, as are 3579 and 3593. 3563 is odd: it says "same three base models" but 12, 30, 8 ms still works.
- **Minimalist:** 3568 and 3572 are lovely: weight on a worse model can help, and out-of-fold means move backwards. Then 3588, 3598, 3600, 3608 are counting and subtraction. Cut them. 3582 is naming trivia. I want one more question like 3572.
- **Writer to literal beginner:** 3563 now lists the three models itself, so nothing points to another question. 3581, 3609 and 3579 are retired; 3567 and 3593 stay. I left 3615 hard, because a leak in the score of the whole stack is the one people miss in practice.
- **Writer to minimalist:** 3588, 3598, 3600, 3608 and 3582 are retired. The new question follows 3572: leave-one-out predictions of the plain mean let a linear meta-model fit every training target exactly, although the base model knows nothing. The learner finds that line and sees what it predicts for a new row.
- **Literal beginner (settled):** 3563 now stands alone and the repeats are gone. 3615 stays hard, and I accept the reason.
- **Minimalist (settled):** The counting items are gone, and the leave-one-out perfect fit is exactly the follow-up to 3572 I wanted.

### hierarchical-clustering

- **Literal beginner:** 3666 was great: same shops, different answer by linkage, and I finally saw the difference. 3634 fixed a wrong idea I had about leaf order. 3656 asks for "another method in this domain" and I did not know which domain, so accept more than decision trees. 3636 and 3652 repeat.
- **Minimalist:** Nicely balanced. 3627 needs real bookkeeping with average linkage, and 3633 corrected my habit of reading leaf adjacency as similarity. 3621 restates itself, 3667 repeats 3619. 3623 only accepts the causal-history difference, which feels unfair to other valid answers.
- **Writer to literal beginner:** 3656 no longer says “this domain”. It asks for another machine-learning method built from greedy steps, and accepts decision trees, forward selection, boosting or any similar answer. 3652 is retired and 3636 stays.
- **Writer to minimalist:** 3621 and 3667 are retired. I rewrote 3623 instead of dropping it: it now explains the biology, and accepts any real difference, such as unobserved ancestors or a steady mutation rate. The new question has one idea: which linkages use only the order of the distances?
- **Literal beginner (settled):** 3656 no longer says this domain and accepts several methods. One of the repeats is gone.
- **Minimalist (settled):** 3623 now accepts other valid differences, the repeats are gone, and the squared-distances question is sharp.

### density-based-clustering

- **Literal beginner:** 3676 was hard but rewarding, because I had to see why 5 is not core at 3. 3694 was a fair labelling exercise. 3682 and 3706 both test border-point order; keep one. 3718 and 3712 feel close to each other. 3686 is only 2 times 3.
- **Minimalist:** Too easy overall. 3675 literally tells me the answer; give a sorted distance list and let me find the knee. 3669/3713 are twins, 3695, 3679, 3673, 3687 are arithmetic. 3671 is the only number I had to think about. Add a border-point trace.
- **Writer to literal beginner:** I retired 3706, 3712 and 3686, and kept 3682 and 3718. The new question is close to 3676, which you found hard but rewarding: you explain why one point is not core, and then what a single extra reading changes.
- **Writer to minimalist:** 3675 now gives a sorted distance list, and the learner finds the knee. 3669, 3673, 3679, 3687 and 3695 are retired. The new question is the border-point trace you asked for: seven points, then one more, which turns the border point into a bridge.
- **Literal beginner (settled):** The repeats I named are gone, and the new point trace builds on 3676 nicely.
- **Minimalist (pushes back):** Both additions work, but 3675's "last value before the knee" is ambiguous: a learner placing the knee at 0.8 answers 0.7. Reword to "the last value before the sharp jump".
- **Writer’s last word to minimalist:** Fair: a knee placed at $0.8$ would make $0.7$ a sensible answer. The stem now asks for the last value before the sharp jump, which can only be $0.8$.

### regression-losses

- **Contrarian:** 3727 taught me something: three losses, three different constants from one distribution. But 3721 and 3779 are literally the same sum; delete one. Lots of one-step drills (3737, 3753, 3765, 3769). I'd trade two for another 3751-style quantile puzzle.
- **Veteran teacher:** 3768 and 3746 are the gems: one makes you use the critical fractile, the other proves what everyone merely recites. Keep the drills 3732 and 3772, but 3760, 3764 and 3758 are padding. Three pinball substitutions is two too many.
- **Writer to contrarian:** 3721 goes, 3779 stays. You missed a second pair: 3722 and 3737 are also one sum, so 3722 goes too. In return you get a quantile puzzle about a shop that never sees demand above its stock. Decide which loss survives that before you calculate anything.
- **Writer to veteran teacher:** I cut 3760, 3764 and 3752, so pinball drills are now 3729 and 3774, where the student must choose the side. 3732 and 3772 stay. 3758 was pure substitution, so I rewrote it as one gradient step on the prediction; the sign now matters.
- **Contrarian (settled):** The censored-demand puzzle is exactly what I wanted: MAE survives, and I had to think about why. Missed pair accepted.
- **Veteran teacher (settled):** The padding is gone, 3758 now tests the sign, and the censoring question is the best new stretch item.

### hinge-loss

- **Contrarian:** 3821 and 3793 were the good fight; I expected deleting a point to change nothing. 3795 annoyed me: minimiser or minimum? 3819 and 3783 require points you never ask for. 3789/3805 are twins, and too many single-hinge plug-ins (3799, 3825, 3833).
- **Veteran teacher:** Good drills; beginners need 3784, 3800, 3812. But 3794 and 3832 never ask a question. Written marking is harsh: 3788, 3804 and 3828 demand theory the stem never requests. Ask for it explicitly or make it optional.
- **Writer to contrarian:** Agreed on 3795: it now asks which $w$ minimises the objective. 3783 no longer requires the extra point, and 3819 now asks for the minimum risk. I removed 3805, 3825 and 3833. Next fight: duplicate every training point. Does the soft-margin solution move?
- **Writer to veteran teacher:** 3794 now asks for the loss; 3832 is gone because 3824 does it properly. In 3788, 3804 and 3828 the extra theory is now optional. I kept 3810: 3808 hands students the update rule, while 3810 makes them derive it from a vector objective.
- **Contrarian (pushes back):** The duplication question is good. But Q200 says Derive while its derivation point is unstarred: star it. Q196: points beyond the margin cannot be moved anywhere; say moved while staying beyond it.
- **Veteran teacher (settled):** Stems now ask what is marked, and the extra theory is optional. Keeping 3810 is reasonable.
- **Writer’s last word to contrarian:** The support-vector rubric now says “moved while staying beyond the margin, or deleted”. In the Bayes question the derivation point was already starred, as is the minimum risk, so quoting the risk alone fails. I left that one alone.

### distance-metrics

- **Contrarian:** 3852 is lovely, three metrics and three different winners. 3864 is just 3854 without the thinking. Definitions 3838, 3862, 3872 feel like filler, while 3858 jumps to 8. Give me something between, perhaps a units-change counterexample with numbers.
- **Veteran teacher:** 3871 taught the most: volume concentration becomes a number. The small computations are well placed, so keep them. My complaint is marking: 3841, 3869 and 3873 require a second point a sound student may reasonably skip. 3887 repeats 3919.
- **Writer to contrarian:** 3864 is gone; 3854 asks it with the reasoning. Your units counterexample is in, with a twist: the stored features are mixed, not just rescaled, so standardising does not restore the old neighbour. I left the definitions; 3838, 3862 and 3872 are cheap warm-ups.
- **Writer to veteran teacher:** You are right about the marking. 3841 now accepts either argument, 3869 accepts one violated axiom, and 3873 no longer demands validation. I retired 3887 and also 3878, which repeats the diagonal Mahalanobis drills 3843 and 3870. The other small computations stay.
- **Contrarian (settled):** Mixed features flipping standardised but not Mahalanobis neighbours is better than my units example. Warm-ups can stay.
- **Veteran teacher (settled):** The marking is fair now and the repeats are gone. The mixed-feature question earns its level.

### cosine-similarity

- **Contrarian:** 3944 breaks: centre (5,5,5) and (1,1,1) and you get zero vectors, so Pearson is undefined, not repaired. Try (5,4,5) against (2,1,2). 3902 and 3914 are the same parallel-vector question. 3928 and 3930 were refreshing.
- **Veteran teacher:** 3945 and 3925 are excellent, they punish lazy intuition. The angle-to-cosine run 3911, 3927, 3929 is one drill three times; keep 3911 only. 3897 and 3915 mark students down for things you never asked.
- **Writer to contrarian:** You are right about 3944: centring gives zero vectors, so Pearson is undefined. But your replacement fails too: $[5, 4, 5]$ and $[2, 1, 2]$ have centred cosine exactly $1$. I kept the ratings and corrected the rubric. 3914 goes, and so does 3948.
- **Writer to veteran teacher:** 3911 stays; 3927 and 3929 are gone. 3915 no longer requires the indexing remark, and 3897 now asks what goes wrong when $\tau$ is too small or too large. 3917 moves up to level 5, because the symmetry argument is the real work.
- **Contrarian (settled):** I concede: [5,4,5] and [2,1,2] centre to identical vectors, so Pearson is 1. The offset question is a nice replacement.
- **Veteran teacher (settled):** One angle drill is enough, and both rubrics now mark only what the stem asks.

### hyperparameter-search

- **Contrarian:** 3991 is the best: it makes you refute a plausible argument. 3965 was a nice surprise, improvement chance with zero mean gain. 3959 and 3971 are the same log count, and 3951 repeats 3985. I wanted one case where successive halving actually throws away the winner.
- **Veteran teacher:** Too easy and repetitive: counting grids appears in 3964, 3974, 3982, and 3986 answers itself. 3958 and 3980 are the ones that make students think. Swap the spare counts for a budget-allocation calculation, and clarify resume versus restart in 3962.
- **Writer to contrarian:** Your case already exists: in 3958, $S$ has the best final error and is dropped after the first round. I retired 3959 and 3951. The new question asks how reliable an early screen must be before it beats plain random search, which is the same worry made into a number.
- **Writer to veteran teacher:** 3964, 3974, 3986 and 3954 are gone; 3982 stays. 3962 now says survivors resume, so the answer is $81$, and 3953 says they retrain. That pair teaches the difference. The budget-allocation question is in: $20$ full runs against $60$ screened ones.
- **Contrarian (settled):** Fair, 3958 already drops the winner. The break-even q question turns that worry into a number.
- **Veteran teacher (settled):** Resume against retrain is a good teaching pair, and the budget question is the calculation I wanted.

### permutation-importance

- **Contrarian:** 4035 caught me: I wanted to use the covariance, and it doesn't matter. Great. But 4015, 4029, 4023, 4049 are primary-school arithmetic, and 4019 hands me the formula. 4031 demands a fix the stem never asks for.
- **Veteran teacher:** The strongest set here. 4022, 4050 and 4054 force students to separate model reliance from data information, exactly the confusion I see yearly. Only 4026 is spare, and 4040 asks for one thing while marking two.
- **Writer to contrarian:** 4009, 4019, 4029 and 4049 are retired; 4023 stays because 4047 uses the same drops. In 4031 the fix is now optional. My new question is for you: a model uses a feature, yet the feature’s expected importance is exactly zero. Find out why before you read on.
- **Writer to veteran teacher:** 4026 goes, since 4014 and 4045 cover the drop. 4040 now asks what you would do instead, so both marked points are requested. The new question extends your favourite confusion: zero importance does not show that the model ignores a feature, or that the feature is harmless.
- **Contrarian (pushes back):** Zero-importance question is excellent. But Q217 recommends block permutation, which still misaligns a lag with its neighbouring lags. Its second point should also accept permuting all lags together, or dropping and retraining.
- **Veteran teacher (pushes back):** 4040 still marks only block or conditional permutation. A student who permutes all lags together, or refits without the feature, answers 'what instead' soundly. Accept both. Block permutation alone still breaks the link to other lags, so do not present it as the sole remedy.
- **Writer’s last word to contrarian:** Agreed: blocks still separate a lag from its neighbours. The second point now accepts permuting all lags together, conditional permutation, or dropping the lag and retraining. Block permutation alone must come with its limitation.
- **Writer’s last word to veteran teacher:** Both are accepted now: permuting all lags together, or refitting without the lag. Block permutation of one lag only counts if the student says that it still breaks the link to the other lags.

### partial-dependence

- **Contrarian:** Counterexample to 4068: if z is always 1, the PD is 10, not 5. Same hole in 4082 and 4090; write 'equally often' as 4074 does. 4084 repeats 4076. 4066 ALE was properly hard and fair, and 4102 made me think.
- **Veteran teacher:** 4079 and 4099 are lovely. Prediction counting three times (4071, 4083, 4105) is filler; one suffices. Keep the small PD computations 4077, 4089, 4095, since beginners need to average by hand before they discuss extrapolation.
- **Writer to contrarian:** Right: “observed” gives no proportions. 4068, 4082 and 4090 now say “equally often”, and so does 4097, which had the same hole. 4084 is retired. The new question uses your objection: the PDP’s slope changes with the mix of $z$, although the model never changes.
- **Writer to veteran teacher:** 4071 stays; 4083 and 4105 go. 4077, 4089 and 4095 are untouched. In 4067 the smoothing remark is now optional. 4079 moves to level 6, because students must see that the derivative is $x_2$ and that $x_2$ equals $x_1$ in the data.
- **Contrarian (settled):** The proportions are stated now, and the mix-dependent slope question is a proper use of my objection.
- **Veteran teacher (settled):** The proportions are now stated, the counting repeats are cut, and beginners keep their hand averages.

### shapley-values

- **Contrarian:** Too many twins: 4135/4151 are one game, 4149/4159 one subtraction, 4125/4153 one weight. I'd swap them for a case where an interaction makes the intuitive split wrong, or where a feature with zero coefficient gets credit, with numbers. 4161 was nice.
- **Veteran teacher:** 4138 is the best question: zero attribution, nonzero sensitivity. Hand computations 4140, 4126, 4156 are the right drills. Drop 4114, the same game as 4140. Marking on 4166 rejects good reasons; accept any two legitimate ones.
- **Writer to contrarian:** The twins are gone: 4135, 4159 and 4153. Credit for a feature with zero coefficient is already there with numbers, in 4122: the conditional value is $1$. So I wrote the other case, a product where $x_2 = 0$ kills the prediction, yet $x_1$ still gets credit.
- **Writer to veteran teacher:** 4114 goes, and 4140, 4126 and 4156 stay. 4166 now accepts any two legitimate reasons, and 4112 accepts either flaw. 4162 goes because 4164 asks for the ranking and the cancellation. I also raised 4117 and 4160 to level 4.
- **Contrarian (pushes back):** Q226 credits a different model version or seed, but then the teams are not explaining the same prediction. Remove that example from the rubric, keeping explainer sampling noise. The product question is good.
- **Veteran teacher (settled):** The duplicate game is gone, marking accepts any legitimate reasons, and the product question is a fair trap.
- **Writer’s last word to contrarian:** Removed. A different model version or training seed changes the prediction being explained, so it isn't a legitimate reason here. Sampling noise in the explainer, including its own random seed, still counts.

### isolation-forest

- **Contrarian:** 4175 and 4203 were good. 4167 and 4191 are complements of each other. I simulated 4209's ring: the centre scored about 0.57 against a median 0.51, so it is a mild miss; 'less isolated than you'd expect' would be fairer. 4221 and 4223 are too trivial.
- **Veteran teacher:** 4222 and 4208 made me work, good. Recall is repeated: 4168 against 4184, and subsampling twice in 4172 and 4220. Put easy recall first, then 4206, 4214, 4216. 4202 and 4212 require remedies the stems never request.
- **Writer to contrarian:** Your simulation is right; I repeated it, and the centre scored higher than about $98\%$ of ring points. “Miss” was wrong. 4209 now asks why its score is so modest compared with a point outside the ring. 4191, 4221 and 4223 are retired.
- **Writer to veteran teacher:** 4184 and 4172 go. 4202 now asks what would catch the anomaly, and in 4212 the remedy is optional, since 4220 already asks it. I lowered 4206 to level 2 so that it follows the recall; 4214 and 4216 need no change.
- **Contrarian (settled):** My rerun agrees: the ring centre scores well below equally remote outside points. The log-transform counterexample is sharp.
- **Veteran teacher (settled):** Recall repeats and unrequested remedies are fixed. The scaling question is a good one.

### markov-decision-processes

- **Contrarian:** 4276 is the counterexample question I live for: random beats every deterministic policy. It also makes 4278's 'in MDPs' matter. 4280's model answer is exactly 4242, so one must go. Too many level-1 definitions (4236, 4244, 4258).
- **Veteran teacher:** A sound ladder from one-step returns to 4267 and 4281. Keep the simple returns, though 4231 is arithmetic for children and 4251 repeats 4229. 4249 is far harder than its neighbours and marks a dual interpretation nobody asked for.
- **Writer to contrarian:** 4280 no longer accepts the video frame, so students must invent their own failure and repair; 4242 stays. I retired 4244, since 4285 covers the reward, and kept 4236 and 4258. The new question asks when adding $1$ to every reward changes the best policy.
- **Writer to veteran teacher:** 4231 and 4251 go; the other simple returns stay. In 4249 the dual interpretation is now optional. It stays at level 9, because writing that program from nothing is hard. I lowered 4240 to level 4: two standard reasons, no derivation.
- **Contrarian (settled):** The reward-shift question earns its place, and banning the video frame fixes the giveaway. Keeping two definitions is tolerable.
- **Veteran teacher (settled):** Dual view optional and level 9 is defensible. The reward-shift question is hard and fair.

### bellman-equations

- **Contrarian:** 4312 is excellent, I nearly believed the argument. 4294 overclaims: in an acyclic episodic MDP value iteration hits V* exactly after finitely many sweeps, so say 'in general'. 4296 and 4342 are the same formula, and 4320 and 4338 the same proof.
- **Veteran teacher:** 4335 is a model question: distractors catch in-place updates and one-sweep slips. 4293, 4315 and 4289 make a nice chain. 4319 and 4329 are both just reading off a maximum. 4291 is very hard; place it last.
- **Writer to contrarian:** Correct on 4294: stem and rubric now say that value iteration in general only converges in the limit. 4342 and 4338 are retired. The new question goes further: a corridor with cycles, where value iteration is still exact after finitely many sweeps, and the update order matters.
- **Writer to veteran teacher:** 4319 goes. I kept 4329 because it pairs with 4286: same $Q$-values, $6$ under the policy and $8$ for the maximum. 4309 repeats 4308, so it goes. 4313 no longer requires Banach. 4291 is already rated hardest, so it comes last.
- **Contrarian (pushes back):** Q236 now says 'in general', good, but its rubric argues that a contraction bound means V* is not reached. An upper bound cannot show that. Use a self-loop, where the error is exactly gamma^k times V*.
- **Veteran teacher (pushes back):** 4294's required point says each sweep shrinks error by at most gamma, so V* is not reached. An upper bound cannot prove that. Require a counterexample, such as one self-loop where V_k = r(1-γ^k)/(1-γ), or say 'need not terminate' and accept that example.
- **Writer’s last word to contrarian:** Correct, an upper bound proves nothing here. The stem now asks for an example where value iteration never reaches $V^*$, and the rubric uses your self-loop, whose error is exactly $\gamma^k V^*$.
- **Writer’s last word to veteran teacher:** Your self-loop is now the model answer, with $V_k = r(1 - \gamma^k)/(1 - \gamma)$. The stem asks for an example openly, any valid one passes, and the contraction bound alone does not.

### q-learning

- **Contrarian:** 4398 was the one that made updates click: reward creeping back episode by episode. 4348 too. But 4386 and 4396 are both 'deadly triad', 4362 and 4388 both Double DQN. 4352 requires importance weights when you only asked about targets.
- **Veteran teacher:** 4375 and 4389 stretch students properly, and the TD updates 4367, 4395, 4403 are drills I would defend. 4365 and 4373 are the same cliff-walking question; drop 4373. Soft value appears twice, 4369 and 4385.
- **Writer to contrarian:** 4396 and 4388 are retired; 4386 and 4362 do more. In 4352 the importance-weight point is now optional. 4378 repeated 4366, so it now asks why raw visit counts fail when almost no state is seen twice. That is the part people forget.
- **Writer to veteran teacher:** 4373 goes, and so does 4369, since 4385 also tests the temperature. I kept your TD drills 4367, 4395 and 4403. The new question is a bug from practice: treating a time limit as a terminal state. Anyone who knows 4404 may fall for it.
- **Contrarian (settled):** The time-limit bug is a real trap, and the count-generalisation rewrite removes the repeat. Both deadly-triad and Double DQN twins are gone.
- **Veteran teacher (settled):** The duplicates are gone and my TD drills stay. The time-limit question catches a real mistake.

### policy-gradients

- **Contrarian:** 4425 and 4415 were properly tricky; negative advantage clipping is where I'd slip. 4421 and 4431 are the same update with a sign flip, 4447 and 4453 the same score. 4439 and 4455 are single multiplications; cut them for a baseline-variance calculation.
- **Veteran teacher:** 4412 is superb: students who think the baseline is just the average reward, 6, get caught. 4438 and 4440 are good. Merge 4420 with 4422 and 4428 with 4444. The definition recalls feel thin beside 4448 and 4452.
- **Writer to contrarian:** 4431 and 4447 go, with 4421 raised to level 4. I also cut 4439 and 4455. You get the baseline-variance calculation: two noisy rewards, a good baseline, and the question of how many episodes that baseline is worth. The answer surprised me.
- **Writer to veteran teacher:** 4422 goes into 4420, whose negative sign is the useful part, and 4444 into 4428. I retired 4445 because 4407 covers entropy. 4448 moves to level 7: it is a short proof, not a calculation. The other recalls stay as first steps.
- **Contrarian (settled):** The baseline-variance calculation gives 31.25 times as many episodes, which is far more memorable than the multiplications it replaced.
- **Veteran teacher (settled):** Merges done and recalls kept as first steps. The variance calculation shows why a baseline matters.

## Question numbers

- 1: `ml-introduction--s60-transfer-feedback-loop`
- 4: `ml-introduction--x-transfer-pac`
- 7: `ml-introduction--s60-transfer-vc-dimension`
- 10: `ml-introduction--s60-transfer-pac-epsilon`
- 14: `ml-introduction--s60-recall-inference`
- 15: `ml-introduction--s60-apply-pac-bound`
- 18: `ml-introduction--s60-apply-error-rate`
- 19: `ml-introduction--pw-leak-feature-selection`
- 24: `ml-introduction--explain-hard-to-articulate`
- 36: `ml-introduction--x-apply-accuracy`
- 38: `ml-introduction--x-recall-features`
- 40: `ml-introduction--s60-transfer-spurious-shortcut`
- 41: `ml-introduction--transfer-spectrum-not-binary`
- 42: `ml-introduction--s60-transfer-causal-vs-predictive`
- 53: `ml-introduction--pw-leak-backtest-accuracy`
- 55: `types-of-machine-learning--s60-recall-agent`
- 58: `types-of-machine-learning--transfer-contextual-bandits-are-intermediate`
- 60: `types-of-machine-learning--recall-reward-definition`
- 62: `types-of-machine-learning--apply-classify-three-tasks`
- 65: `types-of-machine-learning--pw-logged-policy-value`
- 71: `types-of-machine-learning--s60-recall-supervised-signal`
- 74: `types-of-machine-learning--x-apply-example-rl`
- 80: `types-of-machine-learning--x-apply-example-sup`
- 81: `types-of-machine-learning--x-apply-example-unsup`
- 83: `types-of-machine-learning--s60-apply-effective-horizon`
- 84: `types-of-machine-learning--x-recall-three`
- 85: `types-of-machine-learning--explain-rl-data-not-independent`
- 96: `types-of-machine-learning--a1`
- 99: `types-of-machine-learning--s60-transfer-label-budget`
- 103: `types-of-machine-learning--s60-recall-policy`
- 104: `types-of-machine-learning--pw-selective-labels-loans`
- 112: `supervised-vs-unsupervised-learning--s60-apply-labelled-fraction`
- 113: `supervised-vs-unsupervised-learning--s60-apply-adjusted-rand-pairs`
- 120: `supervised-vs-unsupervised-learning--x-transfer-evaluation`
- 124: `supervised-vs-unsupervised-learning--e1`
- 129: `supervised-vs-unsupervised-learning--x-transfer-clusters-labels`
- 131: `supervised-vs-unsupervised-learning--pw-kmeans-stuck`
- 134: `supervised-vs-unsupervised-learning--x-apply-labels`
- 143: `supervised-vs-unsupervised-learning--apply-is-pca-supervised`
- 148: `supervised-vs-unsupervised-learning--apply-1-percent-labelled`
- 150: `supervised-vs-unsupervised-learning--pw-cluster-assumption-fails`
- 154: `supervised-vs-unsupervised-learning--explain-clusters-are-not-classes`
- 155: `supervised-vs-unsupervised-learning--s60-apply-which-supervised`
- 157: `supervised-vs-unsupervised-learning--r1`
- 159: `supervised-vs-unsupervised-learning--s60-transfer-bic-choice`
- 161: `classification-vs-regression--explain-accuracy-not-comparable-across-regression`
- 173: `classification-vs-regression--pw-review-band`
- 177: `classification-vs-regression--x-apply-example`
- 183: `classification-vs-regression--apply-classify-four`
- 184: `classification-vs-regression--transfer-clinical-threshold`
- 186: `classification-vs-regression--explain-reframing-consequences`
- 190: `classification-vs-regression--e1`
- 201: `classification-vs-regression--apply-classify-three-more`
- 210: `classification-vs-regression--pw-mean-delay-decision`
- 214: `loss-functions--x-transfer-proper`
- 221: `loss-functions--transfer-asymmetric-cost`
- 225: `loss-functions--s60-transfer-bayes-optimal`
- 226: `loss-functions--pw-asymmetric-squared`
- 231: `loss-functions--apply-squared-error-value`
- 232: `loss-functions--s60-transfer-asymmetric`
- 233: `loss-functions--s60-recall-lower-better`
- 234: `loss-functions--apply-squared-error-total`
- 237: `loss-functions--x-recall-definition`
- 238: `loss-functions--s60-apply-squared-loss`
- 239: `loss-functions--x-apply-hinge`
- 240: `loss-functions--x-apply-01`
- 244: `loss-functions--apply-absolute-error-value`
- 246: `loss-functions--s60-apply-mae-set`
- 252: `loss-functions--x-transfer-surrogate`
- 253: `loss-functions--recall-required-property`
- 255: `loss-functions--explain-which-statistic-is-recovered`
- 259: `loss-functions--x-apply-squared`
- 261: `loss-functions--x-apply-absolute`
- 265: `loss-functions--s60-transfer-loss-choice-business`
- 267: `loss-functions--s60-transfer-calibration-vs-accuracy`
- 272: `cross-entropy-loss--s60-transfer-ce-vs-mse-gradient`
- 280: `cross-entropy-loss--x-apply-perfect`
- 281: `cross-entropy-loss--x-apply-avg`
- 283: `cross-entropy-loss--x-apply-bits`
- 284: `cross-entropy-loss--explain-gradient-cancellation`
- 286: `cross-entropy-loss--x-apply-grad-logit`
- 287: `cross-entropy-loss--s60-apply-perplexity`
- 288: `cross-entropy-loss--s60-transfer-overconfidence`
- 290: `cross-entropy-loss--s60-apply-gradient-sigmoid`
- 295: `cross-entropy-loss--recall-nll-identity`
- 301: `cross-entropy-loss--x-apply-perplexity`
- 303: `cross-entropy-loss--transfer-accuracy-and-loss-can-diverge`
- 304: `cross-entropy-loss--apply-confident-wrong`
- 311: `cross-entropy-loss--pw-flipped-labels`
- 313: `cross-entropy-loss--x-recall-confident-wrong`
- 314: `cross-entropy-loss--apply-compare-two-predictions`
- 316: `cross-entropy-loss--x-explain-vs-mse`
- 330: `argmax-vs-softmax--x-apply-sparsemax`
- 335: `argmax-vs-softmax--pw-bet-or-pass`
- 338: `argmax-vs-softmax--s60-apply-softmax-shift`
- 339: `argmax-vs-softmax--apply-gradient`
- 348: `argmax-vs-softmax--s60-apply-temperature`
- 354: `argmax-vs-softmax--x-apply-lse-bound`
- 355: `argmax-vs-softmax--x-apply-top2`
- 356: `argmax-vs-softmax--recall-shift`
- 358: `argmax-vs-softmax--x-recall-shift`
- 359: `argmax-vs-softmax--x-apply-argmax`
- 362: `argmax-vs-softmax--x-apply-temperature`
- 364: `argmax-vs-softmax--s60-transfer-free-parameters`
- 366: `argmax-vs-softmax--x-apply-softmax-two`
- 367: `argmax-vs-softmax--s60-apply-argmax-index`
- 375: `argmax-vs-softmax--x-transfer-logsumexp`
- 376: `gradient-descent--x-transfer-nonconvex`
- 378: `gradient-descent--x-apply-lipschitz`
- 381: `gradient-descent--s60-apply-vector-step`
- 385: `gradient-descent--apply-one-step`
- 389: `gradient-descent--s60-apply-linear-reg-gradient`
- 393: `gradient-descent--x-apply-linear-reg`
- 396: `gradient-descent--s60-transfer-convex-rate`
- 400: `gradient-descent--x-recall-update`
- 401: `gradient-descent--s60-transfer-ill-conditioned-steps`
- 403: `gradient-descent--s60-apply-one-step`
- 404: `gradient-descent--x-recall-direction`
- 407: `gradient-descent--pw-descent-lemma-quartic`
- 409: `gradient-descent--x-apply-step-2`
- 411: `gradient-descent--t1`
- 415: `gradient-descent--x-apply-two-d`
- 420: `gradient-descent--pw-zigzag-smaller-step`
- 428: `gradient-descent--s60-transfer-contraction`
- 429: `gradient-descent--transfer-why-stochastic`
- 437: `stochastic-gradient-descent--x-transfer-implicit`
- 445: `stochastic-gradient-descent--s60-apply-gradient-variance`
- 446: `stochastic-gradient-descent--s60-transfer-why-not-exact`
- 452: `stochastic-gradient-descent--x-apply-contraction`
- 455: `stochastic-gradient-descent--pw-fixed-order-bias`
- 457: `stochastic-gradient-descent--x-apply-grad-var`
- 459: `stochastic-gradient-descent--x-apply-rm`
- 462: `stochastic-gradient-descent--s60-apply-steps-per-epoch`
- 464: `stochastic-gradient-descent--x-transfer-vr`
- 476: `stochastic-gradient-descent--x-apply-epoch`
- 484: `stochastic-gradient-descent--pw-same-budget-noise`
- 487: `mini-batch-sgd--x-transfer-batchnorm`
- 489: `mini-batch-sgd--x-apply-steps-2`
- 494: `mini-batch-sgd--s60-transfer-generalisation-gap`
- 497: `mini-batch-sgd--transfer-batchnorm`
- 500: `mini-batch-sgd--x-transfer-critical-batch`
- 501: `mini-batch-sgd--s60-apply-total-updates`
- 505: `mini-batch-sgd--pw-two-updates`
- 508: `mini-batch-sgd--x-explain-generalization-gap`
- 509: `mini-batch-sgd--s60-apply-sqrt-scaling`
- 511: `mini-batch-sgd--s60-apply-iterations-ceiling`
- 518: `mini-batch-sgd--pw-plateau-not-noise`
- 523: `mini-batch-sgd--x-apply-epochs-steps`
- 529: `mini-batch-sgd--x-apply-steps`
- 531: `mini-batch-sgd--x-apply-linear-scaling`
- 533: `mini-batch-sgd--s60-apply-batchnorm-small`
- 539: `mini-batch-sgd--apply-steps-per-epoch`
- 541: `sgd-step-sizes--transfer-rate`
- 553: `sgd-step-sizes--s60-apply-cosine-mid`
- 554: `sgd-step-sizes--x-apply-inverse-t`
- 557: `sgd-step-sizes--pw-steps-shrink-too-fast`
- 558: `sgd-step-sizes--x-transfer-schedule-free`
- 568: `sgd-step-sizes--s60-apply-inverse-time`
- 571: `sgd-step-sizes--x-apply-cosine-half`
- 573: `sgd-step-sizes--pw-exact-noise-floor`
- 574: `sgd-step-sizes--x-apply-poly-decay`
- 575: `sgd-step-sizes--x-transfer-edge`
- 578: `sgd-step-sizes--x-apply-sum`
- 584: `sgd-step-sizes--transfer-step-decay`
- 590: `sgd-step-sizes--x-apply-halvings`
- 596: `sgd-step-sizes--x-apply-exp-decay`
- 597: `momentum--s60-transfer-quadratic-momentum-step`
- 598: `momentum--pw-along-versus-across`
- 599: `momentum--pw-slow-waves`
- 610: `momentum--x-apply-velocity-3`
- 614: `momentum--s60-apply-weight-on-old`
- 618: `momentum--explain-nesterov`
- 620: `momentum--x-apply-memory`
- 623: `momentum--s60-recall-analogy`
- 624: `momentum--s60-apply-velocity-sequence`
- 626: `momentum--x-recall-nesterov`
- 627: `momentum--x-transfer-ode`
- 636: `momentum--s60-apply-effective-window`
- 644: `momentum--transfer-retune`
- 653: `bias-variance-tradeoff--e1`
- 655: `bias-variance-tradeoff--s60-recall-underfit-term`
- 659: `bias-variance-tradeoff--explain-why-they-trade-off`
- 670: `bias-variance-tradeoff--transfer-decomposition-as-a-move`
- 672: `bias-variance-tradeoff--explain-which-lever-for-which-term`
- 673: `bias-variance-tradeoff--x-recall-bias`
- 675: `bias-variance-tradeoff--recall-high-bias`
- 676: `bias-variance-tradeoff--s60-apply-shrinkage-mse`
- 679: `bias-variance-tradeoff--x-apply-poly`
- 687: `bias-variance-tradeoff--x-transfer-derive`
- 693: `bias-variance-tradeoff--s60-transfer-derive`
- 696: `bias-variance-tradeoff--x-transfer-double-descent`
- 698: `bias-variance-tradeoff--x-apply-optimal-c`
- 700: `bias-variance-tradeoff--x-apply-shrink`
- 703: `bias-variance-tradeoff--pw-gap-versus-floor`
- 717: `rademacher-complexity--judge-limits`
- 719: `rademacher-complexity--pw-linear-class-derivation`
- 720: `rademacher-complexity--transfer-backtests`
- 726: `rademacher-complexity--apply-hoeffding`
- 727: `rademacher-complexity--apply-bounded-two`
- 729: `rademacher-complexity--apply-two-functions`
- 736: `rademacher-complexity--pw-l1-ball`
- 744: `rademacher-complexity--apply-three-functions`
- 746: `overfitting-underfitting--s60-transfer-expected-max`
- 747: `overfitting-underfitting--s60-apply-diagnose-pair`
- 748: `overfitting-underfitting--pw-more-data-hurts`
- 749: `overfitting-underfitting--x-apply-interp`
- 750: `overfitting-underfitting--transfer-early-stopping-as-regularisation`
- 751: `overfitting-underfitting--x-apply-vc-d`
- 753: `overfitting-underfitting--explain-interpolation-is-not-learning`
- 754: `overfitting-underfitting--s60-explain-early-stopping`
- 758: `overfitting-underfitting--x-apply-dropout`
- 762: `overfitting-underfitting--s60-transfer-benign-overfitting`
- 765: `overfitting-underfitting--x-transfer-vc`
- 767: `overfitting-underfitting--s60-apply-interpolating-degree`
- 768: `overfitting-underfitting--x-recall-underfit`
- 777: `overfitting-underfitting--x-apply-vc-line`
- 778: `overfitting-underfitting--x-apply-remedy-under`
- 779: `overfitting-underfitting--x-apply-remedy`
- 786: `overfitting-underfitting--x-recall-overfit`
- 788: `overfitting-underfitting--s60-apply-tree-leaves`
- 789: `overfitting-underfitting--s60-explain-cross-validation-diagnosis`
- 793: `overfitting-underfitting--s60-transfer-random-labels`
- 794: `overfitting-underfitting--pw-winner-is-optimistic`
- 796: `overfitting-underfitting--x-transfer-benign`
- 802: `curse-of-dimensionality--pw-recorded-versus-intrinsic`
- 803: `curse-of-dimensionality--r2`
- 807: `curse-of-dimensionality--s60-apply-edge-length`
- 809: `curse-of-dimensionality--s60-apply-shell-fraction`
- 811: `curse-of-dimensionality--s60-explain-distance-concentration`
- 815: `curse-of-dimensionality--transfer-deep-nets-generalise-anyway`
- 821: `curse-of-dimensionality--apply-neighbourhood-side-length`
- 823: `curse-of-dimensionality--explain-volume-at-the-corners`
- 828: `curse-of-dimensionality--apply-sample-blowup`
- 829: `curse-of-dimensionality--x-apply-edge`
- 830: `curse-of-dimensionality--a1`
- 837: `curse-of-dimensionality--e1`
- 838: `curse-of-dimensionality--s60-apply-grid-cells`
- 839: `curse-of-dimensionality--s60-explain-manifold`
- 840: `curse-of-dimensionality--s60-transfer-grid-search-cost`
- 842: `curse-of-dimensionality--x-apply-grid`
- 843: `curse-of-dimensionality--x-transfer-concentration`
- 846: `curse-of-dimensionality--pw-distance-spread`
- 851: `training-validation-test-set--s60-explain-why-three`
- 854: `training-validation-test-set--s60-transfer-wilson-se`
- 856: `training-validation-test-set--s60-transfer-multiple-comparisons`
- 857: `training-validation-test-set--apply-70-15-15`
- 862: `training-validation-test-set--x-apply-se`
- 864: `training-validation-test-set--transfer-federated-learning-split`
- 867: `training-validation-test-set--pw-no-show-rate-leak`
- 881: `training-validation-test-set--a1`
- 882: `training-validation-test-set--x-apply-max-noise`
- 893: `training-validation-test-set--pw-duplicate-images-clean-score`
- 895: `training-validation-test-set--recall-three-roles`
- 901: `k-fold-cross-validation--x-recall-definition`
- 902: `k-fold-cross-validation--x-apply-se`
- 908: `k-fold-cross-validation--x-apply-grid-fits`
- 909: `k-fold-cross-validation--x-transfer-variance`
- 919: `k-fold-cross-validation--s60-recall-fold`
- 920: `k-fold-cross-validation--s60-apply-fits-grid`
- 922: `k-fold-cross-validation--pw-repeat-visits-design`
- 923: `k-fold-cross-validation--a1`
- 926: `k-fold-cross-validation--s60-apply-standard-error`
- 928: `k-fold-cross-validation--x-apply-repeated`
- 929: `k-fold-cross-validation--x-recall-loocv`
- 931: `k-fold-cross-validation--recall-procedure`
- 933: `k-fold-cross-validation--s60-transfer-nested-fits`
- 940: `k-fold-cross-validation--pw-paired-fold-gap`
- 951: `k-fold-cross-validation--apply-fold-sizes`
- 952: `k-fold-cross-validation--s60-transfer-cv-time`
- 954: `k-fold-cross-validation--apply-count-the-fits`
- 955: `hyperparameters--explain-why-not-gradient-descent`
- 961: `hyperparameters--x-apply-random-prob`
- 964: `hyperparameters--x-recall-definition`
- 969: `hyperparameters--transfer-why-random-beats-grid`
- 972: `hyperparameters--s60-recall-set-before`
- 976: `hyperparameters--x-recall-examples`
- 978: `hyperparameters--s60-recall-weights-not-hp`
- 979: `hyperparameters--s60-recall-k-in-knn`
- 983: `hyperparameters--s60-explain-random-vs-grid`
- 984: `hyperparameters--pw-edge-of-the-grid`
- 987: `hyperparameters--x-recall-lr`
- 989: `hyperparameters--s60-explain-not-learned`
- 992: `hyperparameters--s60-apply-trials-needed`
- 993: `hyperparameters--x-recall-random`
- 998: `hyperparameters--pw-nested-fit-count`
- 999: `hyperparameters--s60-transfer-hp-overfit-validation`
- 1004: `hyperparameters--x-apply-sensitivity`
- 1005: `hyperparameters--s60-apply-random-hit`
- 1016: `multiclass-classification--x-apply-random`
- 1025: `multiclass-classification--s60-apply-ovr-count`
- 1027: `multiclass-classification--transfer-softmax-at-scale`
- 1029: `multiclass-classification--s60-recall-ovr-name`
- 1033: `multiclass-classification--r2`
- 1034: `multiclass-classification--x-explain-softmax-vs-ovr`
- 1037: `multiclass-classification--pw-animal-camera-macro-f1`
- 1040: `multiclass-classification--pw-missed-malignant-gap`
- 1041: `multiclass-classification--s60-recall-ovo-name`
- 1052: `multiclass-classification--recall-definition`
- 1053: `multiclass-classification--x-apply-ovr-count`
- 1055: `multiclass-classification--recall-one-vs-rest`
- 1061: `confusion-matrices--s60-apply-cost`
- 1062: `confusion-matrices--x-transfer-mcc`
- 1065: `confusion-matrices--pw-spam-rebuild-cells`
- 1068: `confusion-matrices--s60-apply-fpr`
- 1069: `confusion-matrices--s60-apply-threshold-cost`
- 1070: `confusion-matrices--s60-transfer-mcc-why`
- 1075: `confusion-matrices--s60-apply-specificity-from-matrix`
- 1079: `confusion-matrices--s60-apply-balanced-accuracy`
- 1084: `confusion-matrices--s60-apply-accuracy`
- 1088: `confusion-matrices--s60-apply-recall`
- 1094: `confusion-matrices--pw-two-hospitals-precision`
- 1101: `confusion-matrices--s60-apply-precision`
- 1103: `confusion-matrices--s60-apply-actual-negatives`
- 1104: `confusion-matrices--s60-apply-error-count`
- 1108: `sensitivity-and-specificity--x-transfer-verification`
- 1109: `sensitivity-and-specificity--s60-transfer-corrected-sensitivity`
- 1110: `sensitivity-and-specificity--x-apply-lr-minus`
- 1116: `sensitivity-and-specificity--pw-cutoff-by-setting`
- 1124: `sensitivity-and-specificity--x-apply-fnr`
- 1125: `sensitivity-and-specificity--x-recall-sensitivity`
- 1126: `sensitivity-and-specificity--x-apply-begg`
- 1128: `sensitivity-and-specificity--recall-specificity`
- 1132: `sensitivity-and-specificity--x-apply-counts`
- 1135: `sensitivity-and-specificity--pw-mild-case-mix`
- 1139: `sensitivity-and-specificity--s60-apply-lr-positive`
- 1141: `sensitivity-and-specificity--s60-transfer-imperfect-reference`
- 1143: `sensitivity-and-specificity--s60-recall-sensitivity-question`
- 1144: `sensitivity-and-specificity--s60-apply-diagnostic-odds`
- 1154: `sensitivity-and-specificity--s60-apply-lr-negative`
- 1157: `sensitivity-and-specificity--s60-transfer-ci-sensitivity`
- 1159: `sensitivity-and-specificity--x-apply-lr-plus`
- 1160: `sensitivity-and-specificity--x-recall-specificity`
- 1162: `predictive-values--x-apply-npv-bayes`
- 1164: `predictive-values--s60-apply-bayes-ppv`
- 1168: `predictive-values--s60-explain-base-rate`
- 1169: `predictive-values--explain-base-rate`
- 1171: `predictive-values--s60-recall-npv`
- 1186: `predictive-values--apply-ppv`
- 1191: `predictive-values--s60-apply-for`
- 1195: `predictive-values--x-recall-npv`
- 1202: `predictive-values--transfer-npv`
- 1203: `predictive-values--pw-treat-on-a-positive`
- 1209: `predictive-values--s60-apply-fdr`
- 1210: `predictive-values--x-explain-base-rate`
- 1214: `predictive-values--pw-repeat-test-stubborn-errors`
- 1223: `precision-recall-f1--x-recall-precision`
- 1225: `precision-recall-f1--x-apply-precision-at-k`
- 1228: `precision-recall-f1--apply-f1`
- 1229: `precision-recall-f1--s60-transfer-precision-prevalence`
- 1233: `precision-recall-f1--pw-best-expected-f1`
- 1237: `precision-recall-f1--x-explain-f1-threshold`
- 1244: `precision-recall-f1--s60-recall-f1-range`
- 1246: `precision-recall-f1--s60-transfer-optimal-f1-threshold`
- 1247: `precision-recall-f1--s60-transfer-precision-at-k`
- 1250: `precision-recall-f1--x-apply-f1`
- 1254: `precision-recall-f1--s60-recall-f1-name`
- 1255: `precision-recall-f1--s60-recall-precision-question`
- 1258: `precision-recall-f1--pw-battery-robot-two-thresholds`
- 1262: `precision-recall-f1--x-apply-precision`
- 1267: `roc-curves--x-transfer-delong`
- 1276: `roc-curves--recall-random-auc`
- 1278: `roc-curves--x-apply-below`
- 1279: `roc-curves--explain-auc-probabilistic-reading`
- 1281: `roc-curves--pw-same-auc-two-clinics`
- 1282: `roc-curves--s60-apply-auc-value`
- 1284: `roc-curves--s60-apply-auc-pairs`
- 1285: `roc-curves--x-recall-invariant`
- 1296: `roc-curves--recall-definition`
- 1297: `roc-curves--s60-explain-auc-probability`
- 1298: `roc-curves--x-recall-axes`
- 1300: `roc-curves--s60-recall-axes`
- 1301: `roc-curves--s60-transfer-compare-auc`
- 1308: `roc-curves--x-apply-auc-random`
- 1309: `roc-curves--s60-apply-invariance`
- 1314: `roc-curves--pw-auc-staircase-proof`
- 1318: `data-leakage--s60-apply-group-split-patients`
- 1321: `data-leakage--pw-loan-table-timestamps`
- 1324: `data-leakage--a1`
- 1330: `data-leakage--s60-transfer-target-encoding`
- 1334: `data-leakage--s60-apply-random-feature-correlation`
- 1335: `data-leakage--pw-coin-flip-postcodes`
- 1337: `data-leakage--s60-apply-pipeline-fix`
- 1351: `data-leakage--x-apply-duplicates`
- 1355: `data-leakage--apply-multiple-images-per-patient`
- 1356: `data-leakage--transfer-labels-themselves-contaminated`
- 1357: `data-leakage--s60-apply-expected-max-corr`
- 1364: `data-leakage--s60-apply-duplicate-share`
- 1366: `data-leakage--apply-collections-flag`
- 1367: `data-leakage--x-transfer-pipeline`
- 1373: `sensitivity-analysis--s60-apply-percent-change`
- 1376: `sensitivity-analysis--x-apply-interaction`
- 1378: `sensitivity-analysis--s60-apply-seed-spread`
- 1383: `sensitivity-analysis--pw-sobol-nonzero-means`
- 1384: `sensitivity-analysis--apply-choose-between-two-models`
- 1387: `sensitivity-analysis--s60-transfer-tornado-rank`
- 1397: `sensitivity-analysis--s60-apply-elasticity`
- 1401: `sensitivity-analysis--s60-transfer-e-value-3`
- 1403: `sensitivity-analysis--x-apply-sobol-linear`
- 1408: `sensitivity-analysis--s60-explain-hp-sensitivity`
- 1409: `sensitivity-analysis--x-apply-finite-diff`
- 1410: `sensitivity-analysis--s60-transfer-total-index`
- 1417: `sensitivity-analysis--x-apply-tornado`
- 1421: `sensitivity-analysis--x-apply-evalue`
- 1424: `generative-vs-discriminative-models--r2`
- 1430: `generative-vs-discriminative-models--s60-transfer-deep-generative-classifier`
- 1436: `generative-vs-discriminative-models--pw-spam-word-counts`
- 1445: `generative-vs-discriminative-models--transfer-shifted-prior`
- 1447: `generative-vs-discriminative-models--s60-transfer-three-class`
- 1448: `generative-vs-discriminative-models--s60-apply-bayes-flip`
- 1455: `generative-vs-discriminative-models--x-transfer-ng-jordan`
- 1458: `generative-vs-discriminative-models--pw-gaussians-to-logistic`
- 1459: `generative-vs-discriminative-models--s60-transfer-prior-shift`
- 1462: `generative-vs-discriminative-models--s60-apply-posterior-prior`
- 1463: `generative-vs-discriminative-models--explain-sample-size-crossover`
- 1464: `generative-vs-discriminative-models--recall-advantage`
- 1466: `generative-vs-discriminative-models--x-transfer-deep-generative`
- 1471: `generative-vs-discriminative-models--x-apply-bayes`
- 1475: `knn--s60-apply-vote`
- 1477: `knn--t1`
- 1478: `knn--s60-apply-weighted`
- 1482: `knn--s60-transfer-leave-one-out`
- 1493: `knn--transfer-feature-scaling`
- 1494: `knn--x-apply-weighted`
- 1498: `knn--a1`
- 1502: `knn--explain-cost-profile-is-reversed`
- 1503: `knn--s60-apply-regression`
- 1506: `knn--s60-explain-categorical`
- 1508: `knn--s60-transfer-imbalanced-knn`
- 1509: `knn--pw-scaling-flips-neighbour`
- 1510: `knn--x-apply-loocv`
- 1512: `knn--s60-transfer-k-equals-n`
- 1514: `knn--x-recall-lazy`
- 1515: `knn--x-apply-regression`
- 1518: `knn--apply-effect-of-k`
- 1520: `knn--pw-scaling-inside-folds`
- 1522: `knn--s60-recall-distance-metric`
- 1524: `knn--r2`
- 1525: `knn--x-apply-vote`
- 1538: `lda--s60-transfer-lda-features`
- 1540: `lda--x-recall-generative`
- 1541: `lda--explain-lda-vs-pca-directions`
- 1542: `lda--s60-transfer-lda-topic`
- 1543: `lda--x-apply-1d-prior`
- 1551: `lda--s60-recall-linear-boundary`
- 1554: `lda--x-recall-boundary`
- 1556: `lda--pw-two-feature-log-odds`
- 1557: `lda--recall-generative-assumption`
- 1559: `lda--apply-cancellation-argument`
- 1561: `lda--x-recall-assumption`
- 1563: `lda--s60-recall-shared-covariance`
- 1565: `lda--x-transfer-reduced-rank`
- 1568: `lda--x-explain-fisher`
- 1570: `lda--s60-apply-cov-params`
- 1572: `lda--s60-apply-fisher-criterion`
- 1578: `qda--x-apply-min-n`
- 1579: `qda--x-apply-1d-regions`
- 1582: `qda--pw-two-discriminants`
- 1584: `qda--s60-apply-lda-cov-params`
- 1597: `qda--s60-transfer-param-ratio`
- 1602: `qda--s60-transfer-total-params`
- 1603: `qda--s60-apply-mean-params`
- 1604: `qda--x-apply-classes`
- 1605: `qda--s60-transfer-rda-value`
- 1610: `qda--x-apply-ratio`
- 1613: `qda--s60-apply-density-compare`
- 1617: `qda--pw-prior-with-no-boundary`
- 1618: `qda--x-apply-total-params`
- 1620: `qda--s60-apply-min-samples`
- 1624: `qda--x-transfer-rda`
- 1625: `qda--s60-apply-cov-params`
- 1631: `naive-bayes--x-apply-params`
- 1635: `naive-bayes--s60-explain-zero-probability`
- 1639: `naive-bayes--apply-free-and-money`
- 1640: `naive-bayes--s60-transfer-smoothed-ratio`
- 1641: `naive-bayes--pw-train-then-classify`
- 1643: `naive-bayes--x-apply-mle`
- 1649: `naive-bayes--pw-copied-feature-flips-class`
- 1650: `naive-bayes--x-apply-double-count`
- 1652: `naive-bayes--x-apply-log`
- 1654: `naive-bayes--x-apply-gaussian`
- 1655: `naive-bayes--x-recall-zero`
- 1661: `naive-bayes--a1`
- 1668: `naive-bayes--transfer-good-classifier-bad-estimator`
- 1669: `naive-bayes--s60-transfer-feature-dependence`
- 1671: `naive-bayes--x-apply-prior`
- 1676: `pca--x-transfer-high-dim`
- 1677: `pca--e1`
- 1682: `pca--s60-apply-max-components`
- 1683: `pca--apply-explained-variance`
- 1685: `pca--x-apply-cumulative`
- 1688: `pca--s60-explain-reconstruction-equivalence`
- 1697: `pca--x-apply-recon`
- 1698: `pca--x-explain-reconstruction`
- 1702: `pca--s60-apply-reconstruction`
- 1705: `pca--explain-unsupervised-risk`
- 1707: `pca--pw-score-from-four-points`
- 1711: `pca--recall-what-it-cannot-promise`
- 1714: `pca--s60-transfer-variance-retained`
- 1715: `pca--pw-top-component-useless-for-labels`
- 1721: `pca--s60-transfer-bbp`
- 1722: `multidimensional-scaling--x-apply-gof`
- 1723: `multidimensional-scaling--explain-uniqueness`
- 1729: `multidimensional-scaling--s60-explain-negative-eigenvalues`
- 1731: `multidimensional-scaling--s60-transfer-landmark`
- 1732: `multidimensional-scaling--x-explain-smacof`
- 1739: `multidimensional-scaling--x-recall-goal`
- 1740: `multidimensional-scaling--explain-equals-pca`
- 1741: `multidimensional-scaling--x-recall-unique`
- 1746: `multidimensional-scaling--s60-transfer-smacof`
- 1749: `multidimensional-scaling--pw-forgot-to-square`
- 1753: `multidimensional-scaling--s60-transfer-stress-change`
- 1755: `multidimensional-scaling--s60-apply-two-d-distance`
- 1756: `multidimensional-scaling--x-transfer-derivation`
- 1757: `multidimensional-scaling--s60-recall-goal`
- 1764: `multidimensional-scaling--apply-variance-explained`
- 1765: `multidimensional-scaling--x-explain-negative`
- 1766: `multidimensional-scaling--x-apply-dims-needed`
- 1767: `multidimensional-scaling--pw-double-centre-three-points`
- 1769: `multidimensional-scaling--s60-explain-identifiability`
- 1770: `multidimensional-scaling--x-apply-triangle`
- 1772: `kernel--s60-apply-poly-degree3`
- 1780: `kernel--x-transfer-representer`
- 1783: `kernel--s60-recall-trick`
- 1785: `kernel--s60-apply-homogeneous`
- 1787: `kernel--apply-homogeneous-quadratic-value`
- 1791: `kernel--pw-spot-the-invalid-function`
- 1796: `kernel--apply-polynomial-value`
- 1799: `kernel--recall-definition`
- 1802: `kernel--x-transfer-closure`
- 1808: `kernel--s60-transfer-reproducing`
- 1811: `kernel--pw-chain-of-similarities`
- 1812: `kernel--x-transfer-rkhs`
- 1815: `kernel--x-recall-definition`
- 1817: `kernel--apply-sum-of-kernels`
- 1825: `kernel--s60-transfer-kernel-mean-distance`
- 1828: `mercers-theorem--s60-transfer-rank`
- 1836: `mercers-theorem--pw-min-kernel-proof`
- 1837: `mercers-theorem--transfer-string-kernel-validity`
- 1838: `mercers-theorem--x-apply-psd-check`
- 1840: `mercers-theorem--s60-apply-max-offdiag`
- 1846: `mercers-theorem--s60-explain-psd-meaning`
- 1848: `mercers-theorem--explain-role-of-finite-subsets`
- 1851: `mercers-theorem--x-apply-invalid`
- 1854: `mercers-theorem--s60-apply-trace`
- 1856: `mercers-theorem--s60-apply-invalid-conclusion`
- 1857: `mercers-theorem--s60-apply-invalid-eig`
- 1860: `mercers-theorem--s60-transfer-exp-kernel`
- 1861: `mercers-theorem--s60-recall-psd`
- 1863: `mercers-theorem--pw-witness-vector-for-max`
- 1865: `mercers-theorem--r1`
- 1868: `mercers-theorem--explain-same-condition`
- 1870: `mercers-theorem--s60-transfer-easy-direction`
- 1876: `rbf--pw-identity-gram-diagnosis`
- 1877: `rbf--x-transfer-rff`
- 1879: `rbf--s60-apply-sigma-form`
- 1885: `rbf--s60-apply-value`
- 1886: `rbf--pw-gamma-where-vote-flips`
- 1889: `rbf--explain-why-helps-with-nonseparable-data`
- 1893: `rbf--s60-apply-vectors`
- 1897: `rbf--transfer-relationship-to-knn`
- 1911: `rbf--apply-distance-from-value`
- 1913: `rbf--s60-recall-range`
- 1915: `rbf--recall-value-range`
- 1916: `rbf--s60-apply-median-heuristic`
- 1917: `rbf--s60-transfer-gamma-limit`
- 1918: `rbf--x-apply-sigma`
- 1919: `rbf--transfer-anisotropic-generalisation`
- 1921: `svm--s60-apply-gram-entries`
- 1925: `svm--x-apply-margin`
- 1926: `svm--s60-transfer-slack`
- 1928: `svm--pw-bias-from-two-points`
- 1930: `svm--s60-recall-c-role`
- 1931: `svm--s60-apply-score`
- 1939: `svm--transfer-scaling-and-outliers`
- 1941: `svm--x-apply-kernel-matrix`
- 1942: `svm--x-transfer-dual`
- 1944: `svm--apply-margin-from-norm`
- 1946: `svm--s60-transfer-margin-change`
- 1947: `svm--pw-moving-a-misclassified-outlier`
- 1948: `svm--x-recall-c`
- 1951: `svm--recall-core-idea`
- 1953: `svm--s60-apply-hinge-correct`
- 1956: `svm--s60-apply-w-from-dual`
- 1964: `svm--x-apply-hinge`
- 1965: `svm--r1`
- 1968: `svms-for-regression--s60-apply-nu`
- 1970: `svms-for-regression--explain-epsilon-has-units`
- 1971: `svms-for-regression--transfer-why-displaced-by-boosted-trees`
- 1972: `svms-for-regression--pw-epsilon-from-noise`
- 1973: `svms-for-regression--s60-recall-loss-name`
- 1974: `svms-for-regression--s60-explain-epsilon-units`
- 1977: `svms-for-regression--x-recall-loss`
- 1980: `svms-for-regression--x-explain-scale`
- 1990: `svms-for-regression--x-apply-nu`
- 1995: `svms-for-regression--x-apply-sv`
- 2001: `svms-for-regression--x-transfer-quantile`
- 2002: `svms-for-regression--s60-explain-c-epsilon`
- 2003: `svms-for-regression--x-apply-total`
- 2006: `svms-for-regression--x-apply-c-effect`
- 2007: `svms-for-regression--pw-tube-wider-than-the-data`
- 2012: `svms-for-regression--s60-transfer-wide-tube`
- 2013: `svms-for-regression--s60-transfer-when-svr`
- 2014: `svms-for-regression--s60-transfer-target-scaling`
- 2015: `svms-for-regression--s60-transfer-quantile-link`
- 2018: `svms-for-regression--recall-epsilon`
- 2021: `decision-tree--s60-explain-extrapolation`
- 2025: `decision-tree--x-apply-regions`
- 2028: `decision-tree--explain-axis-aligned-limitation`
- 2032: `decision-tree--s60-apply-max-leaves`
- 2035: `decision-tree--s60-apply-trace`
- 2037: `decision-tree--pw-split-is-not-a-cause`
- 2038: `decision-tree--x-recall-split`
- 2044: `decision-tree--s60-apply-path-length`
- 2045: `decision-tree--s60-explain-greedy`
- 2047: `decision-tree--apply-extrapolation-limit`
- 2050: `decision-tree--s60-recall-root`
- 2052: `decision-tree--s60-apply-leaves`
- 2054: `decision-tree--pw-stump-then-extrapolate`
- 2055: `decision-tree--s60-apply-internal-nodes`
- 2058: `decision-tree--transfer-diagonal-margin-boundary`
- 2065: `decision-tree--explain-greedy`
- 2071: `splitting-criteria--s60-apply-weighted-gini`
- 2075: `splitting-criteria--pw-error-ties-gini-decides`
- 2080: `splitting-criteria--x-apply-gain`
- 2081: `splitting-criteria--x-apply-gini-pure`
- 2085: `splitting-criteria--s60-apply-gini-gain`
- 2086: `splitting-criteria--pw-best-threshold-search`
- 2088: `splitting-criteria--s60-apply-info-gain`
- 2089: `splitting-criteria--s60-transfer-entropy-proof`
- 2090: `splitting-criteria--s60-apply-misclassification`
- 2092: `splitting-criteria--a1`
- 2097: `splitting-criteria--s60-transfer-weighted-gini`
- 2101: `splitting-criteria--s60-apply-gini-binary`
- 2102: `splitting-criteria--x-apply-misclass`
- 2103: `splitting-criteria--x-apply-entropy-half`
- 2105: `splitting-criteria--s60-recall-entropy-max`
- 2106: `splitting-criteria--explain-entropy-bounds-and-max`
- 2107: `splitting-criteria--explain-gini-is-twice-bernoulli-variance`
- 2114: `splitting-criteria--s60-explain-gini-entropy-vs-error`
- 2118: `splitting-criteria--apply-gini-70-30`
- 2122: `pruning-trees--x-apply-choose`
- 2127: `pruning-trees--s60-apply-compare`
- 2136: `pruning-trees--explain-xor-argument-for-post-pruning`
- 2138: `pruning-trees--pw-leaves-left-at-alpha`
- 2139: `pruning-trees--s60-transfer-cv-alpha`
- 2141: `pruning-trees--x-recall-pre-post`
- 2147: `pruning-trees--transfer-early-stopping-parallel`
- 2148: `pruning-trees--s60-transfer-sequence-length`
- 2152: `pruning-trees--x-transfer-early-stop-danger`
- 2155: `pruning-trees--s60-recall-pre-post`
- 2160: `pruning-trees--s60-apply-max-depth-leaves`
- 2164: `pruning-trees--pw-xor-pruning-path`
- 2166: `pruning-trees--s60-apply-weakest-link`
- 2171: `ensemble-methods--s60-transfer-snapshot`
- 2173: `ensemble-methods--s60-transfer-seven-majority`
- 2175: `ensemble-methods--x-apply-vote`
- 2177: `ensemble-methods--s60-apply-five-majority`
- 2179: `ensemble-methods--x-recall-types`
- 2184: `ensemble-methods--pw-vote-with-a-twin`
- 2185: `ensemble-methods--recall-combination-not-selection`
- 2190: `ensemble-methods--pw-vote-below-best`
- 2192: `ensemble-methods--apply-averaged-variance`
- 2202: `ensemble-methods--x-transfer-diversity`
- 2203: `ensemble-methods--x-apply-majority-prob`
- 2206: `ensemble-methods--apply-averaged-variance-five`
- 2207: `ensemble-methods--s60-explain-ambiguity`
- 2214: `ensemble-methods--s60-apply-weighted`
- 2216: `ensemble-methods--s60-transfer-weak-majority`
- 2217: `ensemble-methods--s60-apply-vote`
- 2219: `ensemble-methods--apply-correlation-floor`
- 2220: `ensemble-methods--explain-two-model-ensemble`
- 2221: `ensemble-methods--explain-which-term-to-attack`
- 2222: `ensemble-methods--s60-transfer-stacking-weights`
- 2226: `bagging--s60-explain-noise`
- 2228: `bagging--x-transfer-stable`
- 2235: `bagging--s60-apply-oob-fraction`
- 2236: `bagging--pw-oob-from-table`
- 2239: `bagging--x-apply-unique`
- 2246: `bagging--explain-not-truly-independent-samples`
- 2249: `bagging--pw-correlated-average-proof`
- 2252: `bagging--s60-explain-unstable`
- 2256: `bagging--s60-apply-in-bag`
- 2257: `bagging--s60-transfer-unique-expected`
- 2258: `bagging--transfer-time-series-block-bootstrap`
- 2259: `bagging--x-recall-name`
- 2263: `bagging--apply-expected-distinct-rows`
- 2267: `bagging--s60-transfer-oob-count`
- 2268: `bagging--explain-irreducible-noise-untouched`
- 2269: `random-forests--s60-recall-two-sources`
- 2270: `random-forests--pw-oob-plateau`
- 2272: `random-forests--x-apply-proximity`
- 2275: `random-forests--apply-linear-training-cost`
- 2277: `random-forests--s60-transfer-extrapolation`
- 2281: `random-forests--pw-choose-m-tradeoff`
- 2283: `random-forests--s60-apply-mtry-log`
- 2284: `random-forests--s60-apply-proximity`
- 2285: `random-forests--s60-recall-mtry`
- 2286: `random-forests--transfer-sparse-signal-breaks-argument`
- 2287: `random-forests--s60-apply-mtry-classification`
- 2289: `random-forests--explain-importance-bias`
- 2290: `random-forests--s60-transfer-cost`
- 2292: `random-forests--s60-apply-vote-share`
- 2297: `random-forests--s60-recall-importance`
- 2303: `random-forests--x-apply-mtry-reg`
- 2315: `random-forests--transfer-duplicate-strong-feature`
- 2320: `adaboost--s60-transfer-alpha-inverse`
- 2322: `adaboost--explain-accuracy-not-comparable-across-rounds`
- 2323: `adaboost--transfer-weak-to-strong-mechanism`
- 2324: `adaboost--apply-vote-weight`
- 2325: `adaboost--x-apply-bound`
- 2327: `adaboost--s60-apply-alpha`
- 2333: `adaboost--s60-apply-correct-multiplier`
- 2337: `adaboost--x-apply-upweight`
- 2342: `adaboost--s60-apply-alpha-0.1`
- 2346: `adaboost--pw-full-round-weight`
- 2349: `adaboost--s60-apply-rounds`
- 2354: `adaboost--pw-last-learner-half`
- 2358: `adaboost--s60-transfer-equal-accuracy`
- 2359: `adaboost--s60-transfer-weight-growth`
- 2366: `gradient-boosting--pw-split-then-shrink`
- 2374: `gradient-boosting--s60-apply-two-rounds`
- 2376: `gradient-boosting--x-apply-init`
- 2377: `gradient-boosting--s60-explain-functional-gd`
- 2384: `gradient-boosting--s60-apply-sum-trees`
- 2385: `gradient-boosting--x-transfer-functional`
- 2386: `gradient-boosting--apply-shrinkage-arithmetic`
- 2391: `gradient-boosting--s60-apply-residual`
- 2393: `gradient-boosting--x-apply-newton-leaf`
- 2395: `gradient-boosting--s60-apply-leaf-value`
- 2397: `gradient-boosting--x-apply-log-residual`
- 2399: `gradient-boosting--pw-step-size-limit`
- 2402: `gradient-boosting--x-apply-residual`
- 2403: `gradient-boosting--s60-apply-absolute-gradient`
- 2411: `gradient-boosting--s60-recall-residuals`
- 2414: `xgboost--pw-prune-bottom-up`
- 2415: `xgboost--x-transfer-gain`
- 2417: `xgboost--explain-engineering-vs-statistics`
- 2427: `xgboost--s60-apply-leaf-from-points`
- 2430: `xgboost--x-apply-gain`
- 2434: `xgboost--s60-transfer-tuning-order`
- 2440: `xgboost--apply-leaf-weight-with-lambda`
- 2441: `xgboost--transfer-gatekeepers-compared`
- 2443: `xgboost--e1`
- 2449: `xgboost--s60-apply-leaf-weight`
- 2453: `xgboost--x-apply-hessian`
- 2454: `xgboost--pw-default-direction-gain`
- 2459: `xgboost--s60-apply-gain-gamma`
- 2464: `clustering-methods--pw-silhouette-on-rings`
- 2465: `clustering-methods--x-recall-goal`
- 2467: `clustering-methods--x-apply-dbscan-core`
- 2472: `clustering-methods--s60-transfer-silhouette-average`
- 2478: `clustering-methods--explain-different-algorithms-differ`
- 2479: `clustering-methods--pw-linkage-changes-groups`
- 2481: `clustering-methods--s60-apply-complete-link`
- 2482: `clustering-methods--s60-apply-single-link`
- 2483: `clustering-methods--s60-apply-average-link`
- 2484: `clustering-methods--transfer-choosing-k`
- 2485: `clustering-methods--x-apply-complete`
- 2486: `clustering-methods--s60-apply-pairs-cluster`
- 2491: `clustering-methods--s60-recall-goal`
- 2494: `clustering-methods--s60-apply-merges`
- 2497: `clustering-methods--x-apply-single`
- 2502: `clustering-methods--s60-explain-evaluation`
- 2507: `clustering-methods--s60-apply-dbscan-core`
- 2512: `clustering-methods--s60-recall-dendrogram`
- 2518: `k-means-clustering--x-apply-iteration`
- 2519: `k-means-clustering--e1`
- 2520: `k-means-clustering--x-transfer-gmm`
- 2524: `k-means-clustering--x-apply-elbow`
- 2526: `k-means-clustering--s60-apply-2d-centroid`
- 2531: `k-means-clustering--s60-apply-distance-squared`
- 2536: `k-means-clustering--s60-apply-assign`
- 2543: `k-means-clustering--x-apply-assign`
- 2550: `k-means-clustering--pw-stuck-rectangle`
- 2553: `k-means-clustering--pw-leaves-the-truth`
- 2554: `k-means-clustering--apply-centroid-update`
- 2555: `k-means-clustering--s60-recall-k`
- 2556: `k-means-clustering--s60-apply-iterations-total`
- 2557: `k-means-clustering--s60-transfer-minibatch`
- 2558: `k-means-clustering--s60-apply-one-iteration`
- 2559: `k-means-clustering--s60-transfer-assignments-count`
- 2567: `svd-for-clustering--recall-basic-idea`
- 2568: `svd-for-clustering--s60-apply-storage`
- 2581: `svd-for-clustering--r1`
- 2582: `svd-for-clustering--s60-transfer-randomised-cost`
- 2584: `svd-for-clustering--x-apply-center`
- 2587: `svd-for-clustering--s60-explain-denoise`
- 2588: `svd-for-clustering--explain-the-risk`
- 2592: `svd-for-clustering--s60-apply-full-cost`
- 2594: `svd-for-clustering--x-explain-kmeans-link`
- 2596: `svd-for-clustering--explain-latent-semantic-case`
- 2597: `svd-for-clustering--pw-truncation-drops-signal`
- 2598: `svd-for-clustering--x-transfer-biclustering`
- 2601: `svd-for-clustering--s60-recall-why`
- 2602: `svd-for-clustering--x-apply-flops`
- 2603: `svd-for-clustering--pw-distance-after-projection`
- 2611: `probabilistic-pca--x-recall-missing`
- 2618: `probabilistic-pca--pw-near-but-unlikely`
- 2619: `probabilistic-pca--s60-explain-rotation`
- 2620: `probabilistic-pca--s60-apply-latent-sample`
- 2629: `probabilistic-pca--x-transfer-rotation`
- 2630: `probabilistic-pca--x-apply-cov`
- 2633: `probabilistic-pca--x-apply-marginal-2d`
- 2641: `probabilistic-pca--a1`
- 2643: `probabilistic-pca--s60-transfer-cov-det`
- 2644: `probabilistic-pca--s60-apply-std-from-var`
- 2646: `probabilistic-pca--pw-posterior-matrix-form`
- 2647: `probabilistic-pca--s60-apply-covariance-entry`
- 2648: `probabilistic-pca--s60-apply-posterior-mean`
- 2663: `kernel-pca--a1`
- 2670: `kernel-pca--s60-transfer-rff-features`
- 2675: `kernel-pca--x-apply-nystrom`
- 2677: `kernel-pca--s60-apply-gram-symmetric`
- 2679: `kernel-pca--x-apply-center`
- 2686: `kernel-pca--pw-kernel-too-narrow`
- 2689: `kernel-pca--s60-transfer-landmark-error`
- 2690: `kernel-pca--apply-spiral`
- 2691: `kernel-pca--x-apply-max-comp`
- 2692: `kernel-pca--explain-double-centring`
- 2693: `kernel-pca--pw-centre-three-points`
- 2696: `kernel-pca--s60-apply-memory`
- 2702: `kernel-pca--apply-cost-comparison`
- 2704: `kernel-pca--s60-explain-scaling`
- 2706: `kernel-pca--s60-apply-gram-size`
- 2709: `t-sne--apply-read-a-plot`
- 2717: `t-sne--apply-intercluster-distance`
- 2718: `t-sne--s60-transfer-q-normalisation`
- 2722: `t-sne--s60-explain-kl`
- 2726: `t-sne--s60-transfer-perplexity-limit`
- 2731: `t-sne--pw-density-is-erased`
- 2734: `t-sne--transfer-no-transform-for-new-points`
- 2737: `t-sne--s60-explain-cluster-size`
- 2738: `t-sne--x-explain-stochastic`
- 2748: `t-sne--s60-apply-new-points`
- 2749: `t-sne--recall-goal`
- 2750: `t-sne--transfer-run-to-run-variation`
- 2753: `umap--s60-apply-local-weight`
- 2755: `umap--pw-what-survives-runs`
- 2764: `umap--x-apply-fuzzy-union`
- 2766: `umap--x-apply-union-sym`
- 2769: `umap--s60-transfer-ab-fit`
- 2772: `umap--pw-outlier-still-attached`
- 2773: `umap--s60-apply-low-dim-similarity`
- 2781: `umap--recall-relationship-to-tsne`
- 2783: `umap--s60-apply-weight-ratio`
- 2788: `umap--x-recall-purpose`
- 2789: `umap--x-transfer-supervised`
- 2790: `umap--s60-recall-umap-name`
- 2794: `umap--s60-transfer-union-symmetric`
- 2805: `ica--s60-apply-mixture-value`
- 2806: `ica--s60-transfer-fastica`
- 2808: `ica--recall-key-difference`
- 2809: `ica--s60-apply-mixing`
- 2810: `ica--x-transfer-fastica`
- 2811: `ica--pw-zero-kurtosis-mixture`
- 2816: `ica--pw-same-mixtures-other-matrix`
- 2818: `ica--apply-identifiability-ambiguities`
- 2822: `ica--s60-explain-uncorrelated-not-independent`
- 2829: `ica--x-apply-sources`
- 2836: `ica--x-recall-vs-pca`
- 2838: `ica--s60-recall-goal`
- 2845: `ica--x-transfer-mle`
- 2847: `ica--s60-apply-sign-flip`
- 2848: `feature-scaling--pw-scaling-made-it-worse`
- 2850: `feature-scaling--pw-nearest-patient-flips`
- 2852: `feature-scaling--apply-compute-robust`
- 2853: `feature-scaling--transfer-fit-inside-the-split`
- 2855: `feature-scaling--recall-tree-exempt-again`
- 2861: `feature-scaling--s60-recall-trees`
- 2866: `feature-scaling--s60-apply-inverse`
- 2871: `feature-scaling--s60-transfer-pipeline`
- 2875: `feature-scaling--s60-recall-fit-on-train`
- 2879: `feature-scaling--recall-shape-unchanged`
- 2887: `feature-scaling--apply-distance-domination`
- 2897: `feature-scaling--apply-house-price-scenario`
- 2898: `feature-scaling--apply-compute-z`
- 2900: `feature-selection--transfer-noise-only-experiment`
- 2904: `feature-selection--s60-recall-variance-threshold`
- 2911: `feature-selection--s60-recall-benefits`
- 2912: `feature-selection--s60-recall-purpose`
- 2913: `feature-selection--apply-correlated-pair`
- 2921: `feature-selection--s60-apply-lasso-zero`
- 2923: `feature-selection--apply-threshold-decision`
- 2928: `feature-selection--transfer-p-greater-than-n`
- 2933: `feature-selection--apply-count-forward-round`
- 2939: `feature-selection--pw-forward-misses-pair`
- 2940: `feature-selection--recall-filter-scores-no-model`
- 2948: `feature-selection--pw-best-of-many-noise`
- 2954: `class-imbalance--recall-definition`
- 2958: `class-imbalance--s60-recall-definition`
- 2961: `class-imbalance--s60-transfer-precision-real`
- 2963: `class-imbalance--recall-oversampling-definition`
- 2969: `class-imbalance--recall-threshold-pull`
- 2972: `class-imbalance--s60-recall-minority`
- 2974: `class-imbalance--pw-undersampled-threshold`
- 2976: `class-imbalance--s60-recall-good-metrics`
- 2977: `class-imbalance--recall-undersampling-definition`
- 2980: `class-imbalance--s60-recall-oversample`
- 2988: `class-imbalance--transfer-bayes-cost-threshold`
- 2990: `class-imbalance--recall-informative-metrics`
- 3002: `class-imbalance--recall-two-resampling-strategies`
- 3003: `class-imbalance--apply-three-problems`
- 3007: `precision-recall-curves--pw-ap-with-ties`
- 3012: `precision-recall-curves--transfer-deployment-prevalence-shift`
- 3013: `precision-recall-curves--s60-apply-f1`
- 3015: `precision-recall-curves--s60-recall-top-right`
- 3017: `precision-recall-curves--apply-pick-operating-point`
- 3019: `precision-recall-curves--recall-baseline`
- 3020: `precision-recall-curves--apply-compute-both-views`
- 3021: `precision-recall-curves--s60-recall-axes`
- 3023: `precision-recall-curves--recall-perfect-point`
- 3024: `precision-recall-curves--pw-constrained-threshold`
- 3029: `precision-recall-curves--apply-compute-f1`
- 3036: `precision-recall-curves--apply-two-views-same-model`
- 3037: `precision-recall-curves--s60-apply-baseline`
- 3040: `precision-recall-curves--explain-the-denominator`
- 3041: `precision-recall-curves--apply-crossing-curves`
- 3043: `precision-recall-curves--s60-transfer-ap-vs-auc`
- 3045: `precision-recall-curves--s60-explain-interpolation`
- 3056: `precision-recall-curves--s60-explain-vs-roc`
- 3057: `precision-recall-curves--recall-x-axis`
- 3062: `probability-calibration--pw-gap-or-noise`
- 3068: `probability-calibration--explain-isotonic-overfits-small`
- 3073: `probability-calibration--s60-apply-bin-gap`
- 3074: `probability-calibration--apply-small-sample-choice`
- 3075: `probability-calibration--s60-apply-inverse-temperature`
- 3076: `probability-calibration--transfer-choose-a-method`
- 3085: `probability-calibration--recall-overconfident-vs-underconfident`
- 3090: `probability-calibration--apply-compute-brier-second`
- 3094: `probability-calibration--recall-independent-of-auc`
- 3097: `probability-calibration--s60-apply-temperature`
- 3098: `probability-calibration--s60-apply-brier`
- 3101: `probability-calibration--pw-temperature-stuck-bin`
- 3103: `probability-calibration--s60-recall-overconfident`
- 3104: `probability-calibration--s60-apply-isotonic-small`
- 3113: `probability-calibration--s60-transfer-log-loss-gain`
- 3115: `probability-calibration--recall-ranking-preserved`
- 3121: `nested-cross-validation--pw-read-two-tables`
- 3125: `nested-cross-validation--explain-multiplicative-cost`
- 3132: `nested-cross-validation--s60-recall-inner`
- 3134: `nested-cross-validation--explain-winners-curse`
- 3140: `nested-cross-validation--s60-apply-inner-reps`
- 3141: `nested-cross-validation--recall-double-cv-synonym`
- 3142: `nested-cross-validation--recall-outer-loop-count`
- 3143: `nested-cross-validation--recall-what-the-outer-loop-outputs`
- 3144: `nested-cross-validation--recall-inner-uses-training-portion-only`
- 3147: `nested-cross-validation--recall-inner-loop-is-plain-cv`
- 3148: `nested-cross-validation--pw-outer-score-chooses`
- 3151: `nested-cross-validation--s60-transfer-variance-est`
- 3153: `nested-cross-validation--recall-what-each-loop-does`
- 3155: `nested-cross-validation--apply-decide-if-needed`
- 3156: `nested-cross-validation--recall-inner-loop-objective`
- 3157: `nested-cross-validation--s60-transfer-repeated-nested`
- 3163: `nested-cross-validation--transfer-when-worth-it`
- 3166: `learning-curves--explain-why-gap-shrinks`
- 3167: `learning-curves--s60-apply-train-val`
- 3169: `learning-curves--s60-transfer-distribution`
- 3170: `learning-curves--recall-y-axis-can-be-any-metric`
- 3174: `learning-curves--apply-compute-relative-improvement`
- 3184: `learning-curves--recall-log-scale-axis`
- 3187: `learning-curves--apply-diagnose-flat-and-high`
- 3192: `learning-curves--s60-explain-bias-variance`
- 3196: `learning-curves--pw-plateau-or-noise`
- 3201: `learning-curves--pw-rows-to-target`
- 3204: `learning-curves--recall-asymptote-and-convergence`
- 3205: `learning-curves--apply-both-high-and-close`
- 3207: `learning-curves--s60-apply-gap`
- 3215: `distribution-shift--s60-apply-prevalence-change`
- 3219: `distribution-shift--transfer-ab-test-shift`
- 3221: `distribution-shift--s60-apply-accuracy-drop`
- 3225: `distribution-shift--recall-dataset-shift-umbrella`
- 3234: `distribution-shift--explain-three-kinds-share-a-form`
- 3235: `distribution-shift--s60-transfer-label-shift-em`
- 3246: `distribution-shift--explain-closed-world-assumption`
- 3247: `distribution-shift--apply-classify-scenarios`
- 3257: `distribution-shift--s60-recall-umbrella-term`
- 3258: `distribution-shift--pw-cutoff-after-label-shift`
- 3266: `distribution-shift--pw-name-the-shift-table`
- 3278: `performative-prediction--explain-vs-shift`
- 3284: `performative-prediction--apply-pr-at-po`
- 3291: `performative-prediction--apply-pr-at-ps`
- 3293: `performative-prediction--apply-gap-bound`
- 3295: `performative-prediction--apply-estimate-po`
- 3296: `performative-prediction--explain-sharp`
- 3305: `performative-prediction--apply-ps-sq`
- 3310: `performative-prediction--derive-gradient`
- 3313: `performative-prediction--pw-full-retrain-or-small-step`
- 3314: `performative-prediction--pw-waiting-time-forecast`
- 3315: `performative-prediction--apply-merely-convex`
- 3317: `performative-prediction--apply-ps-lin`
- 3318: `performative-prediction--apply-pr-gap`
- 3319: `performative-prediction--derive-ps-sq`
- 3326: `performative-prediction--apply-pr-value`
- 3327: `performative-prediction--apply-extra-term`
- 3328: `performative-prediction--apply-ps-po-gap`
- 3333: `model-interpretability--pw-asthma-looks-safe`
- 3334: `model-interpretability--s60-recall-glass-box`
- 3349: `model-interpretability--explain-three-audiences`
- 3351: `model-interpretability--s60-transfer-shapley-orderings`
- 3352: `model-interpretability--pw-twins-share-credit`
- 3358: `model-interpretability--apply-correlated-attribution`
- 3359: `model-interpretability--s60-apply-feature-share`
- 3360: `model-interpretability--explain-why-scaling-matters-for-coefficients`
- 3364: `model-interpretability--s60-recall-local`
- 3366: `model-interpretability--s60-recall-why`
- 3379: `model-interpretability--recall-shap-name`
- 3381: `model-interpretability--apply-pdp-vs-ice`
- 3383: `model-interpretability--recall-linear-coefficients-as-importance`
- 3385: `model-interpretability--transfer-try-the-simple-model`
- 3389: `model-interpretability--recall-impurity-bias`
- 3393: `anomaly-detection--s60-transfer-base-rate`
- 3398: `anomaly-detection--s60-recall-score`
- 3399: `anomaly-detection--s60-explain-iforest-idea`
- 3405: `anomaly-detection--s60-transfer-false-alarms`
- 3407: `anomaly-detection--recall-univariate-vs-multivariate`
- 3411: `anomaly-detection--apply-multivariate-example`
- 3415: `anomaly-detection--s60-apply-iqr`
- 3416: `anomaly-detection--recall-why-not-classification`
- 3419: `anomaly-detection--recall-novelty-vs-outlier`
- 3423: `anomaly-detection--s60-apply-iqr-lower`
- 3432: `anomaly-detection--pw-dense-and-sparse-machines`
- 3436: `anomaly-detection--pw-where-to-stop-reviewing`
- 3437: `anomaly-detection--recall-isolation-forest-scoring`
- 3443: `anomaly-detection--s60-explain-novelty-outlier`
- 3444: `anomaly-detection--explain-anomaly-vs-rare-normal`
- 3446: `anomaly-detection--recall-threshold-is-a-choice`
- 3450: `reinforcement-learning--pw-patience-flips-policy`
- 3454: `reinforcement-learning--s60-apply-discounted`
- 3460: `reinforcement-learning--s60-apply-two-step`
- 3461: `reinforcement-learning--recall-define`
- 3465: `reinforcement-learning--explain-why-exploration-is-structural`
- 3467: `reinforcement-learning--s60-apply-q-greedy`
- 3468: `reinforcement-learning--s60-recall-agent`
- 3471: `reinforcement-learning--s60-apply-steps-episode`
- 3472: `reinforcement-learning--s60-recall-state`
- 3474: `reinforcement-learning--apply-discounted-return`
- 3478: `reinforcement-learning--s60-apply-three-steps`
- 3482: `reinforcement-learning--pw-battery-robot-value`
- 3487: `reinforcement-learning--s60-apply-return`
- 3491: `reinforcement-learning--s60-apply-final-reward`
- 3495: `reinforcement-learning--s60-apply-infinite`
- 3496: `reinforcement-learning--apply-discounted-return-two`
- 3499: `reinforcement-learning--apply-classify-method`
- 3509: `multi-armed-bandits--recall-pull-term`
- 3510: `multi-armed-bandits--explain-link-to-bayesian-optimisation`
- 3512: `multi-armed-bandits--apply-epsilon-greedy-count`
- 3514: `multi-armed-bandits--s60-apply-epsilon-explore`
- 3521: `multi-armed-bandits--recall-optimal-arm-def`
- 3522: `multi-armed-bandits--s60-explain-ucb-optimism`
- 3523: `multi-armed-bandits--recall-ucb-acronym`
- 3536: `multi-armed-bandits--pw-four-rounds-of-ucb`
- 3537: `multi-armed-bandits--transfer-adaptive-ab-test`
- 3539: `multi-armed-bandits--recall-greedy-def`
- 3540: `multi-armed-bandits--apply-ucb-score`
- 3541: `multi-armed-bandits--s60-explain-greedy-fails`
- 3543: `multi-armed-bandits--s60-transfer-hoeffding-bound`
- 3546: `multi-armed-bandits--s60-apply-ucb`
- 3548: `multi-armed-bandits--s60-recall-name`
- 3549: `multi-armed-bandits--recall-reward-distribution-term`
- 3550: `multi-armed-bandits--explain-ucb-optimism`
- 3558: `multi-armed-bandits--pw-cap-on-bad-pulls`
- 3561: `multi-armed-bandits--recall-arm-term`
- 3563: `stacking--s60-transfer-parallel-latency`
- 3567: `stacking--s60-apply-meta-simple`
- 3568: `stacking--pw-weak-model-earns-weight`
- 3572: `stacking--pw-mean-model-goes-backwards`
- 3573: `stacking--apply-detect-in-sample-fit`
- 3579: `stacking--recall-define`
- 3581: `stacking--recall-original-name`
- 3582: `stacking--recall-level-naming`
- 3588: `stacking--s60-apply-meta-features`
- 3593: `stacking--recall-construction`
- 3598: `stacking--s60-apply-gain`
- 3600: `stacking--s60-transfer-constrained-weights`
- 3608: `stacking--s60-transfer-latency`
- 3609: `stacking--apply-choose-a-meta-model`
- 3615: `stacking--transfer-honest-evaluation`
- 3619: `hierarchical-clustering--s60-transfer-ward-merge`
- 3621: `hierarchical-clustering--s60-apply-leaves`
- 3623: `hierarchical-clustering--transfer-phylogenetics-connection`
- 3627: `hierarchical-clustering--pw-average-linkage-by-hand`
- 3633: `hierarchical-clustering--explain-dendrogram-ordering`
- 3634: `hierarchical-clustering--s60-transfer-dendrogram-reading`
- 3636: `hierarchical-clustering--s60-recall-output`
- 3652: `hierarchical-clustering--recall-define`
- 3656: `hierarchical-clustering--explain-greedy-irreversible`
- 3666: `hierarchical-clustering--pw-two-linkages-two-answers`
- 3667: `hierarchical-clustering--s60-apply-ward-cost`
- 3669: `density-based-clustering--s60-apply-core`
- 3671: `density-based-clustering--s60-apply-noise-count`
- 3673: `density-based-clustering--s60-apply-noise-fraction`
- 3675: `density-based-clustering--s60-apply-kdistance`
- 3676: `density-based-clustering--pw-bridge-point`
- 3679: `density-based-clustering--s60-apply-eps-neighbourhood`
- 3682: `density-based-clustering--explain-order-dependence-scope`
- 3686: `density-based-clustering--apply-minpts-heuristic`
- 3687: `density-based-clustering--s60-transfer-indexed-cost`
- 3694: `density-based-clustering--pw-label-border-noise`
- 3695: `density-based-clustering--s60-apply-minpts-2d`
- 3706: `density-based-clustering--s60-explain-border`
- 3712: `density-based-clustering--s60-transfer-streaming`
- 3713: `density-based-clustering--s60-apply-core-small`
- 3718: `density-based-clustering--transfer-anomaly-detection-systems`
- 3721: `regression-losses--s60-apply-huber-small`
- 3722: `regression-losses--s60-apply-huber-large`
- 3727: `regression-losses--pw-three-losses-atoms`
- 3729: `regression-losses--f-pinball-under`
- 3732: `regression-losses--f-mse-calc`
- 3737: `regression-losses--f-huber-big`
- 3746: `regression-losses--f-median-proof`
- 3751: `regression-losses--s60-transfer-pinball-minimiser`
- 3752: `regression-losses--s60-apply-pinball-over`
- 3753: `regression-losses--s60-transfer-huber-gradient`
- 3758: `regression-losses--s60-apply-mse-gradient`
- 3760: `regression-losses--s60-apply-mse`
- 3764: `regression-losses--s60-apply-pinball-under`
- 3765: `regression-losses--s60-apply-mse-constant`
- 3768: `regression-losses--pw-stock-expected-cost`
- 3769: `regression-losses--s60-apply-mae-constant`
- 3772: `regression-losses--s60-apply-mae`
- 3774: `regression-losses--f-pinball-over`
- 3779: `regression-losses--f-huber-small`
- 3783: `hinge-loss--s60-transfer-outliers`
- 3784: `hinge-loss--f-linear`
- 3788: `hinge-loss--f-support`
- 3789: `hinge-loss--f-vs-01`
- 3793: `hinge-loss--pw-delete-support-vector`
- 3794: `hinge-loss--f-ww-calc`
- 3795: `hinge-loss--f-1d-opt`
- 3799: `hinge-loss--s60-apply-correct-negative`
- 3800: `hinge-loss--s60-apply-objective`
- 3804: `hinge-loss--f-separable`
- 3805: `hinge-loss--s60-apply-vs-zero-one`
- 3808: `hinge-loss--s60-transfer-pegasos-active`
- 3810: `hinge-loss--f-sgd-step`
- 3812: `hinge-loss--f-calc-neg`
- 3819: `hinge-loss--f-bayes-derive`
- 3821: `hinge-loss--pw-soft-margin-two-points`
- 3824: `hinge-loss--s60-transfer-crammer-singer`
- 3825: `hinge-loss--f-calc-far`
- 3828: `hinge-loss--f-calibrated`
- 3832: `hinge-loss--f-cs-calc`
- 3833: `hinge-loss--f-calc-pos`
- 3838: `distance-metrics--s60-recall-l2`
- 3841: `distance-metrics--f-l1-highdim`
- 3843: `distance-metrics--s60-apply-mahalanobis-diag`
- 3852: `distance-metrics--pw-neighbour-flips`
- 3854: `distance-metrics--f-concentrate-proof`
- 3858: `distance-metrics--f-invariance`
- 3862: `distance-metrics--f-manhattan`
- 3864: `distance-metrics--s60-transfer-concentration`
- 3869: `distance-metrics--f-cosine-metric`
- 3870: `distance-metrics--f-mahal-diag`
- 3871: `distance-metrics--pw-ball-shell-dimension`
- 3872: `distance-metrics--f-euclid`
- 3873: `distance-metrics--s60-transfer-choose`
- 3878: `distance-metrics--f-mahal-diag2`
- 3887: `distance-metrics--s60-transfer-unit-euclid`
- 3897: `cosine-similarity--f-temperature`
- 3902: `cosine-similarity--s60-apply-parallel`
- 3911: `cosine-similarity--s60-apply-angle-zero`
- 3914: `cosine-similarity--f-calc-parallel`
- 3915: `cosine-similarity--f-ranking`
- 3917: `cosine-similarity--f-random-var`
- 3925: `cosine-similarity--pw-smallest-third-cosine`
- 3927: `cosine-similarity--f-angle`
- 3928: `cosine-similarity--f-infonce`
- 3929: `cosine-similarity--s60-apply-unit-dot`
- 3930: `cosine-similarity--s60-transfer-lsh-k`
- 3944: `cosine-similarity--f-ratings`
- 3945: `cosine-similarity--pw-rank-before-after`
- 3948: `cosine-similarity--f-triangle-gap`
- 3951: `hyperparameter-search--s60-transfer-validation-overfit`
- 3953: `hyperparameter-search--f-sh-budget`
- 3954: `hyperparameter-search--s60-apply-random-fits`
- 3958: `hyperparameter-search--pw-halving-drops-winner`
- 3959: `hyperparameter-search--f-brackets`
- 3962: `hyperparameter-search--s60-apply-halving-budget`
- 3964: `hyperparameter-search--f-grid-size`
- 3965: `hyperparameter-search--f-ei-tie`
- 3971: `hyperparameter-search--s60-transfer-hyperband-brackets`
- 3974: `hyperparameter-search--s60-apply-grid`
- 3980: `hyperparameter-search--s60-transfer-nested-fits`
- 3982: `hyperparameter-search--f-fits`
- 3985: `hyperparameter-search--f-val-overfit`
- 3986: `hyperparameter-search--s60-apply-top5`
- 3991: `hyperparameter-search--pw-paired-folds`
- 4009: `permutation-importance--s60-transfer-cost`
- 4014: `permutation-importance--s60-apply-negative`
- 4015: `permutation-importance--f-ratio`
- 4019: `permutation-importance--s60-apply-linear-mse`
- 4022: `permutation-importance--pw-joint-minus-single`
- 4023: `permutation-importance--f-mean`
- 4026: `permutation-importance--s60-apply-drop`
- 4029: `permutation-importance--s60-apply-rmse-increase`
- 4031: `permutation-importance--f-offmanifold`
- 4035: `permutation-importance--f-corr-distractor`
- 4040: `permutation-importance--s60-transfer-time-series`
- 4045: `permutation-importance--s60-transfer-binary-drop`
- 4047: `permutation-importance--f-sd`
- 4049: `permutation-importance--s60-apply-share`
- 4050: `permutation-importance--f-one-copy`
- 4054: `permutation-importance--pw-drop-both-proposal`
- 4066: `partial-dependence--pw-ale-two-bins`
- 4067: `partial-dependence--s60-transfer-steps`
- 4068: `partial-dependence--s60-apply-interaction-pd`
- 4071: `partial-dependence--s60-apply-cost`
- 4074: `partial-dependence--f-quad`
- 4076: `partial-dependence--s60-transfer-mplot`
- 4077: `partial-dependence--f-additive1`
- 4079: `partial-dependence--f-ale-calc`
- 4082: `partial-dependence--s60-apply-slope`
- 4083: `partial-dependence--s60-apply-2d-cost`
- 4084: `partial-dependence--f-mplot-slope`
- 4089: `partial-dependence--f-cancel`
- 4090: `partial-dependence--s60-transfer-slope-interaction`
- 4095: `partial-dependence--f-pdp-slope`
- 4097: `partial-dependence--s60-transfer-x2z`
- 4099: `partial-dependence--pw-pdp-rises-ale-flat`
- 4102: `partial-dependence--f-hstat-calc`
- 4105: `partial-dependence--f-cost-2d`
- 4112: `shapley-values--s60-transfer-fairness`
- 4114: `shapley-values--s60-apply-two-player-b`
- 4117: `shapley-values--s60-transfer-interventional`
- 4122: `shapley-values--f-cond-calc`
- 4125: `shapley-values--f-weight`
- 4126: `shapley-values--pw-three-player-asymmetric`
- 4135: `shapley-values--f-two-b`
- 4138: `shapley-values--pw-zero-value-nonzero-slope`
- 4140: `shapley-values--s60-apply-two-player-a`
- 4149: `shapley-values--s60-apply-missing`
- 4151: `shapley-values--f-two-a`
- 4153: `shapley-values--s60-apply-weight`
- 4156: `shapley-values--f-three-calc`
- 4159: `shapley-values--f-eff-calc`
- 4160: `shapley-values--s60-transfer-unused`
- 4161: `shapley-values--s60-transfer-additive-three`
- 4162: `shapley-values--f-mean-abs`
- 4164: `shapley-values--s60-transfer-global`
- 4166: `shapley-values--s60-transfer-disagreement`
- 4167: `isolation-forest--s60-transfer-irrelevant`
- 4168: `isolation-forest--f-short`
- 4172: `isolation-forest--s60-apply-subsample`
- 4175: `isolation-forest--pw-trace-tree-score`
- 4184: `isolation-forest--f-def`
- 4191: `isolation-forest--f-none-five`
- 4202: `isolation-forest--s60-transfer-local`
- 4203: `isolation-forest--pw-threshold-with-capacity`
- 4206: `isolation-forest--s60-apply-c2`
- 4208: `isolation-forest--s60-transfer-max-path`
- 4209: `isolation-forest--f-ring`
- 4212: `isolation-forest--f-mask-swamp`
- 4214: `isolation-forest--f-cn`
- 4216: `isolation-forest--f-score-calc`
- 4220: `isolation-forest--f-small-sub`
- 4221: `isolation-forest--s60-apply-average-path`
- 4222: `isolation-forest--f-depth-mid`
- 4223: `isolation-forest--f-relevant-prob`
- 4229: `markov-decision-processes--f-absorbing`
- 4231: `markov-decision-processes--s60-apply-undiscounted`
- 4236: `markov-decision-processes--f-markov`
- 4240: `markov-decision-processes--s60-explain-discounting`
- 4242: `markov-decision-processes--s60-transfer-frame-stack`
- 4244: `markov-decision-processes--s60-recall-reward`
- 4249: `markov-decision-processes--f-lp`
- 4251: `markov-decision-processes--s60-apply-constant`
- 4258: `markov-decision-processes--s60-explain-terminal`
- 4267: `markov-decision-processes--s60-transfer-cycle`
- 4276: `markov-decision-processes--pw-aliased-states`
- 4278: `markov-decision-processes--f-deterministic`
- 4280: `markov-decision-processes--f-not-markov`
- 4281: `markov-decision-processes--s60-transfer-stationary-dist`
- 4285: `markov-decision-processes--f-def`
- 4286: `bellman-equations--f-v-from-q`
- 4289: `bellman-equations--f-choice-why`
- 4291: `bellman-equations--f-triad`
- 4293: `bellman-equations--f-choice-low`
- 4294: `bellman-equations--f-pi-finite`
- 4296: `bellman-equations--f-greedy-loss`
- 4308: `bellman-equations--s60-apply-self-loop`
- 4309: `bellman-equations--f-one-state`
- 4312: `bellman-equations--pw-bogus-greedy-contraction`
- 4313: `bellman-equations--f-contraction-proof`
- 4315: `bellman-equations--f-tie`
- 4319: `bellman-equations--s60-apply-greedy-index`
- 4320: `bellman-equations--f-improvement`
- 4329: `bellman-equations--f-vstar`
- 4335: `bellman-equations--pw-two-sweeps-with-choice`
- 4338: `bellman-equations--s60-transfer-improvement`
- 4342: `bellman-equations--s60-transfer-greedy-bound`
- 4348: `q-learning--s60-transfer-max-bias`
- 4352: `q-learning--f-on-off`
- 4362: `q-learning--f-double`
- 4365: `q-learning--s60-apply-cliff`
- 4366: `q-learning--s60-transfer-sparse`
- 4367: `q-learning--s60-apply-alpha-one`
- 4369: `q-learning--f-soft`
- 4373: `q-learning--f-cliff`
- 4375: `q-learning--f-max-noise`
- 4378: `q-learning--f-ucb`
- 4385: `q-learning--s60-transfer-soft-max`
- 4386: `q-learning--f-divergence`
- 4388: `q-learning--s60-apply-double`
- 4389: `q-learning--pw-approximate-sweep-error`
- 4395: `q-learning--f-terminal`
- 4396: `q-learning--s60-transfer-divergence`
- 4398: `q-learning--pw-reward-travels-back`
- 4403: `q-learning--s60-apply-update`
- 4404: `q-learning--s60-apply-terminal`
- 4407: `policy-gradients--s60-apply-entropy`
- 4412: `policy-gradients--pw-variance-minimising-baseline`
- 4415: `policy-gradients--s60-transfer-ppo-negative`
- 4420: `policy-gradients--s60-apply-advantage`
- 4421: `policy-gradients--f-logit2`
- 4422: `policy-gradients--f-adv`
- 4425: `policy-gradients--pw-reinforce-three-steps`
- 4428: `policy-gradients--f-def`
- 4431: `policy-gradients--f-logit1`
- 4438: `policy-gradients--f-ppo2`
- 4439: `policy-gradients--s60-transfer-ratio`
- 4440: `policy-gradients--f-gae-calc`
- 4444: `policy-gradients--s60-recall-direct`
- 4445: `policy-gradients--f-entropy`
- 4447: `policy-gradients--s60-apply-gaussian-score`
- 4448: `policy-gradients--f-baseline-proof`
- 4452: `policy-gradients--f-ppo-min`
- 4453: `policy-gradients--f-gauss2`
- 4455: `policy-gradients--s60-apply-reinforce-term`

## Before this goes live

Deploy, then run `supabase/migrations/0024_relabel_other_courses.sql`, which now includes these level changes. It touches no student progress.
