import type { Item, SourceRef } from "../../lib/assessment/types";
import { makeBuilders } from "./authoring";

/**
 * Questions written for the Statistics lessons during the second, conversational
 * review (reports/statistics-discussion.md): one harder question per lesson. Two
 * simulated students answered each one blind and could send it back to its writer. The
 * level is the median of the writer's label and the two students' ratings.
 *
 * They enter as "shadow": served and calibrated, but not counted towards the
 * learner's bar until enough people have answered them (see itemCalibration.ts).
 */
const AUTHORED: SourceRef = {
  id: "mathlingo-authored-stats-round2-panel",
  tier: "generated",
  title: "Mathlingo authored item (Statistics, panel review)",
};

const { mcq, short, num } = makeBuilders(AUTHORED);

const choice: Item[] = [
  mcq({ concept: "chi-square-goodness-of-fit-test", slug: "pw-two-geneticists", cognitive: "transfer", level: 7, seconds: 180,
    stem: "In $100$ plants, the genotype counts are AA $30$, Aa $40$ and aa $30$. Anna estimates the frequency of allele A from these counts. Ben uses the value $0.5$, which was fixed before the study. Each tests Hardy–Weinberg proportions ($p^2$, $2p(1 - p)$, $(1 - p)^2$) at $\\alpha = 0.05$. The critical values are $3.841$, $5.991$ and $7.815$ for $1$, $2$ and $3$ degrees of freedom. Who rejects?" }, "Only Anna, because estimating the frequency lowers her critical value", [
    ["Both, because they get the same $\\chi^2$ and so the same decision", "pw-two-geneticists-m1", "The statistic is the same, but the reference distribution depends on whether the frequency was estimated.", "chi-square-goodness-of-fit-test"],
    ["Only Ben, because a value fixed before the study gives a stronger test", "pw-two-geneticists-m2", "A fixed value costs no degree of freedom, so his critical value is higher, not lower.", "chi-square-goodness-of-fit-test"],
    ["Neither, because three genotypes give a critical value of $5.991$", "pw-two-geneticists-m3", "Uses $k - 1$ for both and forgets Anna’s estimated parameter.", "chi-square-goodness-of-fit-test"],
  ]),
  mcq({ concept: "data-types", slug: "pw-no-best-treatment", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Pain relief is rated on an ordinal scale from $1$ to $9$, where higher is better. Treatment A scored $2, 4, 9$, treatment B scored $1, 6, 8$ and treatment C scored $3, 5, 7$. Say that X beats Y if a random score from X is higher than a random score from Y with probability above $\\frac{1}{2}$. Which conclusion is right?" }, "A beats B, B beats C and C beats A, and no increasing recoding of the scale changes this.", [
    ["A beats B, B beats C and C beats A, but a suitable increasing recoding would break the cycle.", "pw-no-best-treatment-m1", "Forgets that each comparison uses only order, which every increasing recoding preserves.", "data-types"],
    ["A beats B and B beats C, so A also beats C and is the best treatment on any recoding.", "pw-no-best-treatment-m2", "Assumes that “beats” must be transitive instead of checking A against C.", "data-types"],
    ["B beats both A and C, because it has the highest median and medians respect the order.", "pw-no-best-treatment-m3", "Confuses a higher median with winning most of the random pairings.", "data-types"],
  ]),
  mcq({ concept: "double-sampling-mnar", slug: "pw-unreached-bounds", cognitive: "transfer", level: 6, seconds: 180,
    stem: "A study records a yes/no outcome for $700$ of $1{,}000$ patients. Of the $300$ missing, $100$ are picked at random for follow-up, and $80$ of these are reached. You make no assumption about the $20$ who are not reached. Ignoring sampling error, how wide is the range of possible values for the overall share of “yes”?" }, "$0.06$: the unreached stand for a fifth of all missing patients", [
    ["$0.02$: only $20$ of the $1{,}000$ patients are still unknown", "pw-unreached-bounds-m1", "Counts the unreached patients only as themselves, although each follow-up patient represents three missing ones.", "double-sampling-mnar"],
    ["$0.20$: a fifth of the patients picked for follow-up are unknown", "pw-unreached-bounds-m2", "Gives the width for the missing patients alone and forgets that they are $30\\%$ of the study.", "double-sampling-mnar"],
    ["$0$: random follow-up identifies the mean of the missing patients", "pw-unreached-bounds-m3", "Assumes the design guarantee still holds when some of the selected patients are never reached.", "double-sampling-mnar"],
  ]),
  mcq({ concept: "effect-size", slug: "pw-chosen-patients", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Researchers choose $100$ people with a rare disease and $100$ people without it. Then they ask who worked with a certain chemical: $60$ of the sick people did, and $30$ of the healthy people did. Which number is a fair estimate of the chemical’s effect size in the whole population?" }, "The odds ratio $3.5$, from $(60 \\cdot 70)/(40 \\cdot 30)$", [
    ["The risk ratio $1.83$, from risks of $60/90$ and $40/110$", "pw-chosen-patients-m1", "These are not real risks: the researchers chose that half of the people would be sick.", "effect-size"],
    ["The risk difference $0.30$, from risks of $60/90$ and $40/110$", "pw-chosen-patients-m2", "The same false risks; choosing $1{,}000$ healthy people would change the answer.", "effect-size"],
    ["One extra case per $3.3$ exposed people, from $1/0.30$", "pw-chosen-patients-m3", "Needs the real risk of a rare disease, which this design cannot give.", "effect-size"],
  ]),
  mcq({ concept: "family-wise-error-rate", slug: "pw-three-diets", cognitive: "transfer", level: 8, seconds: 210,
    stem: "You compare the mean weight loss of three diets A, B and C in pairs. The p-values are $0.012$ for A and B, $0.030$ for A and C, and $0.040$ for B and C. At $\\alpha = 0.05$, Bonferroni and Holm each reject only the first. A colleague wants to use logic: if A and B differ, then C cannot equal both of them. Can more pairs be rejected, with the family-wise error rate still at most $0.05$?" }, "Yes, both: at most one of the two nulls left can be true, so each is compared with $0.05$", [
    ["No: Holm is already the limit, and any rule that rejects more breaks the FWER bound", "pw-three-diets-m1", "Holm is best only when any combination of true nulls is possible; here some combinations are impossible.", "family-wise-error-rate"],
    ["Yes, one more: two nulls are left, so each is compared with $0.05/2$, and $0.030$ passes", "pw-three-diets-m2", "$0.030$ is above $0.025$; this is the Holm step that already failed.", "family-wise-error-rate"],
    ["No: the three comparisons share data, so nothing beyond Bonferroni is valid here", "pw-three-diets-m3", "Bonferroni and Holm hold under any dependence, and the logical step needs no independence either.", "multiple-testing"],
  ]),
  mcq({ concept: "hypothesis-test", slug: "pw-two-failures", cognitive: "transfer", level: 4, seconds: 120,
    stem: "Two independent trials have the same design and size, and both test $H_0$: no effect. Each gives $z = 1.5$ in the same direction, so neither rejects at the two-sided $5\\%$ level. The protocol, written in advance, also planned one test on the pooled data, with $\\sigma$ known. What does the pooled test say?" }, "$z \\approx 2.12$, so it rejects $H_0$ although neither trial did", [
    ["$z = 1.5$, because the average effect is the same in both trials", "pw-two-failures-m1", "Forgets that pooling doubles the sample and shrinks the standard error.", "sampling-distribution"],
    ["$z = 3$, because two independent $z$ statistics simply add up", "pw-two-failures-m2", "Adds the statistics without rescaling, although their sum has variance $2$ under the null.", "test-statistic"],
    ["$z \\approx 1.06$, because two non-rejections support $H_0$ together", "pw-two-failures-m3", "Treats each failure to reject as evidence for the null.", "hypothesis-test"],
  ]),
  mcq({ concept: "permutation-test", slug: "pw-swap-what", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Two models each label the same $600$ scans, $50$ from each of $12$ patients. Errors on scans of the same patient tend to go together. You want to test whether the models have equal accuracy on new patients. What should each permutation do?" }, "For each patient, flip a coin and swap the two models’ results on all scans", [
    ["For each scan, flip a coin and swap the two models’ results on that scan", "pw-swap-what-m1", "Respects the pairing but treats scans of one patient as independent, so the p-value is too small.", "permutation-test"],
    ["Pool all $1{,}200$ results and deal them out at random to the two models", "pw-swap-what-m2", "Ignores that both models saw the same scans and that scans are grouped by patient.", "permutation-test"],
    ["Shuffle the true labels among the scans and score both models again", "pw-swap-what-m3", "Tests whether the models beat chance, not whether their accuracies are equal.", "hypothesis-test"],
  ]),
  mcq({ concept: "potential-outcomes", slug: "pw-priority-tickets", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A concert has $500$ tickets for $1{,}000$ customers, and always sells out. Half of the customers are picked at random to get early access. In this group $80\\%$ get a ticket, against $20\\%$ of the others. If all customers had early access instead of none, how would the share who get a ticket change?" }, "By $0$ points: early access only moves tickets between customers", [
    ["By $60$ points: random assignment makes the two groups comparable", "pw-priority-tickets-m1", "Trusts randomisation but overlooks interference: treated customers take tickets from control customers.", "potential-outcomes"],
    ["By $30$ points: early access raises the share from $50\\%$ to $80\\%$", "pw-priority-tickets-m2", "Compares with the right baseline but assumes that $80\\%$ would still hold when everyone is treated.", "potential-outcomes"],
    ["By $48$ points: $80\\%$ of the customers gain the $60$-point effect", "pw-priority-tickets-m3", "Multiplies the reported effect by the success rate, and still assumes that customers do not affect each other.", "potential-outcomes"],
  ]),
  mcq({ concept: "prediction-interval", slug: "pw-skewed-misses", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Repair times are exponential with mean $10$ hours, so the SD is also $10$ hours and $\\mathbb{P}(T > t) = e^{-t/10}$. From a very large sample, an analyst builds the usual normal $95\\%$ prediction interval, $10 \\pm 19.6$. What happens with new repair times?" }, "About $5\\%$ fall outside, and all of them are above the upper end", [
    ["About $5\\%$ fall outside, with half of them on each side", "pw-skewed-misses-m1", "Assumes that correct overall coverage means the misses are balanced, as for a symmetric distribution.", "prediction-interval"],
    ["About $15\\%$ fall outside, and all of them are above the upper end", "pw-skewed-misses-m2", "Assumes that skewness must ruin the overall coverage instead of computing the tail probability.", "prediction-interval"],
    ["About $2.5\\%$ fall outside, and all of them are above the upper end", "pw-skewed-misses-m3", "Keeps the normal upper tail of $2.5\\%$ and only removes the impossible lower tail.", "prediction-interval"],
  ]),
  mcq({ concept: "qq-plots", slug: "pw-two-problems-at-once", cognitive: "transfer", level: 6, seconds: 150,
    stem: "On a normal Q-Q plot of a large sample (sample quantiles vertical), the points are flat at height $8$ for theoretical quantiles below $-1$. They follow the line $y = 10 + 2z$ from $z = -1$ to $z = 1.5$, and then climb far above it. Which description of the data fits best?" }, "Values below $8$ were recorded as $8$, and about $7\\%$ of values are unusually large", [
    ["Values below $8$ were deleted, and about $7\\%$ of values are unusually large", "pw-two-problems-at-once-m1", "Confuses deletion with recording at a limit: deletion leaves no flat run of equal values.", "qq-plots"],
    ["Values below $8$ were recorded as $8$, and the largest $7\\%$ were cut to a limit", "pw-two-problems-at-once-m2", "Reads points above the line as a cap, which would make the upper end flat as well.", "qq-plots"],
    ["Values below $8$ were recorded as $8$, and about $43\\%$ of values are unusually large", "pw-two-problems-at-once-m3", "Uses the area between $0$ and $1.5$ under the normal curve instead of the area above $1.5$.", "normal-distribution"],
  ]),
  mcq({ concept: "rejection-region", slug: "pw-huge-value-no-evidence", cognitive: "transfer", level: 8, seconds: 210,
    stem: "One observation $x$ comes from a Cauchy distribution with density $\\frac{1}{\\pi(1 + (x - \\theta)^2)}$. You test $H_0: \\theta = 0$ against $H_1: \\theta = 1$ at $\\alpha = 0.05$. The most powerful test rejects when the density under $H_1$ divided by the density under $H_0$ is large. What does its rejection region look like?" }, "A bounded interval to the right of $1$, so a huge $x$ does not reject $H_0$", [
    ["Every $x$ above a single cutoff, because $H_1$ puts the centre further right", "pw-huge-value-no-evidence-m1", "Assumes that the likelihood ratio keeps rising with $x$, as it does for normal data.", "rejection-region"],
    ["Every $x$ far from $0$ in either direction, because $H_0$ makes these rare", "pw-huge-value-no-evidence-m2", "Looks only at which values are rare under the null, not at which ones favour the alternative.", "rejection-region"],
    ["An interval with its centre at $1$, because $H_1$ makes values near $1$ likeliest", "pw-huge-value-no-evidence-m3", "Maximises the density under the alternative instead of the ratio of the two densities.", "rejection-region"],
  ]),
  mcq({ concept: "sampling-distribution", slug: "pw-shared-volatility", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Each morning a fair coin sets the day's volatility $R$ to $1$ or $3$. All $n$ trades that day have profit $X_i = RZ_i$, where the $Z_i$ are independent $N(0, 1)$ and independent of $R$. Any two trades are uncorrelated, and each has variance $5$. Over many days with very large $n$, what is the distribution of $\\sqrt{n}\\,\\bar{X}$?" }, "An equal mixture of $N(0, 1)$ and $N(0, 9)$, however large $n$ is", [
    ["Approximately $N(0, 5)$, because the variance of each trade is finite", "pw-shared-volatility-m1", "Applies the CLT to trades that are uncorrelated but not independent.", "central-limit-theorem"],
    ["Approximately $N(0, 4)$, because the average volatility over days is $2$", "pw-shared-volatility-m2", "Averages the SDs of the two kinds of day and still assumes a normal shape.", "variance"],
    ["A spread that grows with $n$, because all the trades share the same $R$", "pw-shared-volatility-m3", "Thinks a shared scale makes the trades positively correlated.", "variance"],
  ]),
  mcq({ concept: "two-sample-z-test", slug: "pw-two-cities", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A shop changes its web page in city A only. City B keeps the old page. Mean spending goes from $50$ to $55$ in city A and from $50$ to $52$ in city B. Each of the four means comes from a separate sample of $144$ visitors, with known $\\sigma = 12$. Test at $\\alpha = 0.05$ (two-sided) whether spending changed by the same amount in both cities." }, "$z = 1.50$, so no difference in the changes is shown", [
    ["$z = 3.54$, so the new page changed spending", "pw-two-cities-m1", "Tests city A alone, $5/\\sqrt{2}$, and ignores that spending also rose in city B.", "two-sample-z-test"],
    ["$z = 2.12$, so the changes are different", "pw-two-cities-m2", "Uses $3/\\sqrt{2}$, as if the two changes were two single means; four means add four variances.", "variance"],
    ["$z = 0.75$, so no difference in the changes is shown", "pw-two-cities-m3", "Adds the four standard errors to get $4$ instead of adding the variances.", "standard-error"],
  ]),
  mcq({ concept: "type-i-ii-error", slug: "pw-two-trials-or-one", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A rule approves a drug only if two independent, equal-sized trials both reject $H_0$, each with a one-sided $z$-test at $\\alpha = 0.05$ and power $0.8$. A company proposes one $z$-test on the pooled data of both trials, with $\\alpha$ set to match the rule's overall false approval rate. What are the chances of approving a drug that has the assumed effect?" }, "$0.64$ under the rule and about $0.76$ with the pooled test", [
    ["$0.64$ under both, since the data and the false approval rate are the same", "pw-two-trials-or-one-m1", "Assumes that equal size and equal data force equal power, whatever the rejection region.", "rejection-region"],
    ["$0.80$ under the rule and about $0.76$ with the pooled test", "pw-two-trials-or-one-m2", "Forgets that both trials must succeed, so their powers multiply.", "type-i-ii-error"],
    ["$0.64$ under the rule and about $0.96$ with the pooled test", "pw-two-trials-or-one-m3", "Uses the chance that at least one trial succeeds, which ignores the stricter pooled cutoff.", "type-i-ii-error"],
  ]),
  mcq({ concept: "wilcoxon-rank-sum-test", slug: "pw-eight-values", cognitive: "apply", level: 7, seconds: 240,
    stem: "Group A is $12, 15, 18, 95$ and group B is $3, 6, 9, 13$. Test whether the groups differ, two-sided at $\\alpha = 0.05$. Do it twice. First use the normal approximation for the rank sum, without a continuity correction. Then compute the exact p-value by doubling the upper tail over all $70$ equally likely choices of ranks for group A. What do you find?" }, "$z = 2.02$ and exact $p = 0.057$: only the approximation rejects", [
    ["$z = 2.02$ and exact $p = 0.029$: both reject", "pw-eight-values-m1", "Counts only one arrangement in the upper tail; rank sums $25$ and $26$ both belong there.", "order-statistics"],
    ["$z = 1.43$ and exact $p = 0.057$: neither rejects", "pw-eight-values-m2", "Doubles the null variance to $24$, once for each group; the formula already covers both groups.", "wilcoxon-rank-sum-test"],
    ["$z = 1.43$ and exact $p = 0.029$: only the exact test rejects", "pw-eight-values-m3", "Doubles the null variance and misses one of the two arrangements in the upper tail.", "wilcoxon-rank-sum-test"],
  ]),
];

const numeric: Item[] = [
  num({ concept: "active-statistical-inference", slug: "pw-labels-with-prices", cognitive: "transfer", level: 7, seconds: 240,
    stem: "Two equally large groups of images are labeled at random with probabilities $\\pi_1$ and $\\pi_2$. The model’s mean squared error is $0.04$ in group $1$ and $0.16$ in group $2$. A label costs $1$ dollar in group $1$ and $16$ dollars in group $2$. The total expected cost is fixed. Which ratio $\\frac{\\pi_2}{\\pi_1}$ gives the active estimator the smallest variance? (Both probabilities stay below $1$.)" }, 0.5, 0.01),
  num({ concept: "bootstrapping", slug: "pw-median-of-three", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A sample is $1, 2, 9$. You bootstrap its median with so many resamples that simulation error is negligible. What standard error does the bootstrap report? Give $2$ decimal places." }, 3.25, 0.005),
  num({ concept: "confidence-interval", slug: "pw-lucky-interval", cognitive: "transfer", level: 8, seconds: 240,
    stem: "Two independent readings are each uniformly distributed within $0.5$ of the true value $\\theta$. The interval from the smaller to the larger reading contains $\\theta$ in exactly $50\\%$ of repeated samples. Now look only at the samples in which the two readings are $0.2$ apart. In what fraction of these does the interval contain $\\theta$?" }, 0.25, 0.01),
  num({ concept: "doubly-robust-estimation", slug: "pw-price-of-rare-treatment", cognitive: "transfer", level: 6, seconds: 180,
    stem: "AIPW estimates $\\mathbb{E}[Y(1)]$ with both models exactly right. Given $X$, every patient has the same mean and the same variance of $Y(1)$. In study A, everyone is treated with probability $0.5$. In study B, $90\\%$ of patients are treated with probability $0.5$ and $10\\%$ with probability $0.02$. How many times as many patients does study B need to reach the same standard error?" }, 3.4, 0.01),
  num({ concept: "equivalence-testing", slug: "pw-non-inferiority-half-benefit", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A standard drug raises the cure rate over placebo by between $12$ and $20$ percentage points ($95\\%$ confidence interval). A new drug is compared with the standard drug. It is called non-inferior if it keeps at least half of the smallest benefit in that interval. The estimated difference in cure rate (new minus standard) has standard error $2$ points, and the test is one-sided at level $0.025$ ($z = 1.96$). What estimated difference, in points, is exactly on the border of non-inferiority?" }, -2.08, 0.01),
  num({ concept: "fischers-exact-test", slug: "pw-one-mistake-tea", cognitive: "transfer", level: 7, seconds: 210,
    stem: "A taster gets an even number of cups. Half had milk first, and she knows this. She must name exactly half of the cups as milk-first. You expect one mistake: she calls one tea-first cup milk-first, and so she misses one milk-first cup. What is the smallest total number of cups for which this result still has a one-sided Fisher p-value of at most $0.05$?" }, 12, 0.001),
  num({ concept: "kolmogorov-smirnov-test", slug: "pw-unit-error-share", cognitive: "transfer", level: 7, seconds: 240,
    stem: "In the training data a feature is uniform on $[0, 1]$. In production, a unit error multiplies a random share $p$ of the values by $4$, and the rest are unchanged. On very large samples, the two-sample KS statistic settles at $0.3$. Find $p$." }, 0.4, 0.01),
  num({ concept: "neyman-pearson-lemma", slug: "pw-two-thermometers", cognitive: "transfer", level: 8, seconds: 240,
    stem: "You test whether a room’s true temperature is $0$ or $2$ degrees above normal. Thermometer A gives one reading, with standard deviation $1$. Thermometer B gives four readings, each with standard deviation $2$. All errors are normal and independent, with mean $0$. Find the power of the most powerful size-$0.05$ test that uses all five readings. Give $2$ decimal places." }, 0.88, 0.01),
  num({ concept: "one-sample-t-test", slug: "pw-outlier-caps-t", cognitive: "transfer", level: 7, seconds: 240,
    stem: "The values $1, 2, 3$ give $t \\approx 3.46$ for testing $\\mu = 0$. You add a fourth value $x$, recompute the one-sample $t$ statistic for $\\mu = 0$, and let $x$ grow without limit. What value does $t$ approach?" }, 1, 0.01),
  num({ concept: "paired-t-test", slug: "pw-claimed-significance", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A paper reports pain scores for the same $16$ patients before and after treatment. The mean falls from $50$ to $46$. The standard deviation is $10$ both times. The paper says that a paired $t$-test is significant at $\\alpha = 0.05$ (two-sided, critical value $2.131$). It does not report the correlation between the two scores. What is the smallest correlation that makes the claim possible? Give $2$ decimal places." }, 0.72, 0.01),
  num({ concept: "parameter-vs-statistic", slug: "pw-shrink-the-average", cognitive: "transfer", level: 7, seconds: 180,
    stem: "An instrument gives independent, unbiased readings of a quantity $\\mu > 0$. The standard deviation of a single reading equals $\\mu$ itself. You average $4$ readings to get $\\bar{X}$ and report $c\\bar{X}$. Which value of $c$ makes the mean squared error smallest?" }, 0.8, 0.01),
  num({ concept: "population-vs-sample", slug: "pw-tonights-patients", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A hospital is always full, and the mix of patients never changes. Every stay lasts either $2$ nights or $32$ nights. On a randomly chosen night, $80\\%$ of the patients in the beds are on $32$-night stays. What fraction of all admissions are $32$-night stays?" }, 0.2, 0.01),
  num({ concept: "prediction-powered-inference", slug: "pw-interval-from-counts", cognitive: "transfer", level: 7, seconds: 300,
    stem: "You estimate the share of spam in a large mailbox. A classifier marks $40\\%$ of $1{,}000$ random unlabeled emails as spam. In a separate random set of $400$ hand-labeled emails, it wrongly marks $40$ normal emails as spam and misses $20$ spam emails. Find the lower end of the $95\\%$ interval from prediction-powered inference ($z = 1.96$). Give $3$ decimal places." }, 0.302, 0.004),
  num({ concept: "sample-mean", slug: "pw-stop-at-first-yes", cognitive: "transfer", level: 7, seconds: 240,
    stem: "Each visitor says yes with probability $\\frac{1}{2}$, independently of the others. An analyst asks visitors one at a time, stops at the first yes, and reports the share of yes answers among the visitors asked. What is the expected value of the reported share? Give $2$ decimal places." }, 0.69, 0.01),
  num({ concept: "sequential-testing", slug: "pw-chance-from-here", cognitive: "transfer", level: 7, seconds: 120,
    stem: "Under $H_0$, a likelihood ratio starts at $1$, is never negative, and its expected next value always equals its current value. Ville’s inequality says that such a process ever reaches $c$ times its starting value with probability at most $1/c$. A test rejects $H_0$ when the ratio reaches $20$. So far the ratio has climbed to $5$. If $H_0$ is true, what upper bound does Ville’s inequality now give for the probability that the test will ever reject?" }, 0.25, 0.01),
  num({ concept: "standard-error", slug: "pw-how-many-readings", cognitive: "transfer", level: 8, seconds: 240,
    stem: "You estimate a temperature with several thermometers. Each thermometer has its own random offset with mean $0$ and SD $1$, shared by all its readings. Each reading also has independent noise with SD $2$. A thermometer costs $9$ dollars and each reading costs $1$ dollar. For a large fixed budget, how many readings per thermometer give the smallest standard error of the overall mean?" }, 6, 0.01),
  num({ concept: "uniformly-most-powerful-test", slug: "pw-shots-until-goal", cognitive: "transfer", level: 8, seconds: 240,
    stem: "A coach says that new players score with probability $p \\ge 0.5$ on each shot. You think $p$ is lower. Two players each shoot until their first goal, and all shots are independent. Let $T$ be the total number of shots, including the two goals. The UMP test of $H_0: p \\ge 0.5$ against $H_1: p < 0.5$ rejects when $T \\ge c$. What is the smallest $c$ that keeps the size at or below $0.05$?" }, 9, 0.001),
  num({ concept: "wilcoxon-signed-rank-test", slug: "pw-how-large-negative", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Six paired differences have no ties or zeros. Five are positive and one is negative. The signed-rank test is exact and one-sided, with the alternative that differences tend to be positive. What is the largest rank that the negative difference can have for the p-value to be at most $0.05$?" }, 2, 0.01),
];

const written: Item[] = [
  short({ concept: "chi-square-test-of-independence", slug: "pw-merged-columns", cognitive: "transfer", level: 7, seconds: 270,
    stem: "You ask $50$ students and $50$ teachers for their favourite drink. Students: $20$ tea, $15$ juice, $15$ coffee. Teachers: $10$ tea, $15$ juice, $25$ coffee. Test independence at $\\alpha = 0.05$: give the expected counts, the statistic, the degrees of freedom and your decision. Critical values are $3.841$ ($1$ degree of freedom) and $5.991$ ($2$ degrees of freedom). After seeing the table, a colleague merges juice and coffee into “not tea”, gets $\\chi^2 = 4.76$ and rejects. Should you trust that result? Explain." }, [
    ["test", "Expected counts are $15, 15, 20$ in each row. $\\chi^2 \\approx 5.83$ with $2$ degrees of freedom.", 4, true],
    ["decision", "$5.83 < 5.991$, so do not reject independence.", 2, true],
    ["merging", "Do not trust it: the merge was chosen after looking at the data. Picking the grouping that shows the biggest gap makes false positives more likely than $5\\%$. The merge would be fine if it had been planned before.", 4, true],
  ]),
  short({ concept: "conformal-prediction", slug: "pw-choose-score-on-calibration", cognitive: "transfer", level: 7, seconds: 240,
    stem: "An analyst has $20$ conformal score functions. For each one she computes $\\hat{q}$ and the average interval width on the same calibration set, and keeps the score with the narrowest intervals. She then reports these intervals with their usual $90\\%$ guarantee. Does the guarantee still hold? Explain why, and give a fix." }, [
    ["no", "No: the score was chosen because its calibration scores came out small, so the new point’s score tends to be larger than the calibration scores and coverage can fall below the stated level.", 3, true],
    ["exchangeability", "Links this to exchangeability: the choice used the calibration points but not the new point, so they are no longer treated alike.", 2, true],
    ["fix", "Gives a valid fix, such as choosing the score on separate data and computing the threshold on untouched calibration data, or a correction for the selection.", 3, true],
  ]),
  short({ concept: "false-discovery-rate", slug: "pw-one-sensor", cognitive: "transfer", level: 8, seconds: 300,
    stem: "A factory runs $25$ tests. Five machines really changed, and their p-values are almost $0$. The other $20$ nulls are true, but all $20$ tests read the same sensor, so they share one p-value, which is uniform on $[0, 1]$. You use Benjamini–Hochberg at $q = 0.05$. How often does it make false discoveries, and how many at a time? Compute the false discovery rate. What does this show about trusting the list from a single study?" }, [
    ["all-or-none", "The shared p-value is compared with $25 \\cdot 0.05/25 = 0.05$. So $5\\%$ of the time all $20$ true nulls are rejected together; otherwise none is.", 4, true],
    ["rate", "In the bad case $20$ of $25$ discoveries are false. So the FDR is $0.05 \\cdot 20/25 = 0.04$, below $q$.", 3, true],
    ["meaning", "The FDR is an average over many studies. With strongly dependent tests, one study’s list can be mostly false even though the FDR is controlled.", 3, true],
  ]),
  short({ concept: "kruskal-wallis-test", slug: "pw-third-group-changes-pair", cognitive: "transfer", level: 8, seconds: 240,
    stem: "After a Kruskal–Wallis test, Dunn’s method compares two groups by their mean ranks in the ranking of all groups together. Suppose the values in groups A and B stay fixed, but the values in group C change. Can the difference in mean rank between A and B change? Support your answer with a tiny example, and name a follow-up test for A and B that does not have this property." }, [
    ["yes-example", "Says yes, with a correct example. For A $= 1$ and B $= 2$, the rank difference is $1$ if C $= 3$ but $2$ if C $= 1.5$.", 4, true],
    ["reason", "Explains that values of C lying between those of A and B push their pooled ranks further apart. A correct example that makes this visible is enough.", 2],
    ["alternative", "Names a test that ranks only A and B, such as the rank-sum (Mann–Whitney) test, with a multiplicity adjustment if several pairs are tested.", 3, true],
  ]),
  short({ concept: "mcnemar-test", slug: "pw-ratio-evidence-or-size", cognitive: "transfer", level: 7, seconds: 240,
    stem: "Each of two campaigns asks $1{,}000$ people a yes/no question before and after. In campaign X, $b = 30$ people switch to yes and $c = 10$ switch to no. In campaign Y, $b = 220$ and $c = 180$. A manager says X raised support more, because $b/c$ is $3$ against $1.2$ and McNemar’s statistic is $10$ against $4$. Is the manager right? Say what the ratio and the statistic each measure." }, [
    ["share", "No: the yes share rose by $(b - c)/N$, which is $2$ points for X and $4$ points for Y.", 4, true],
    ["ratio", "The ratio $b/c$ describes only the people who switched: how lopsided the switches are. It ignores how many people switched.", 3, true],
    ["statistic", "McNemar’s statistic measures evidence against equal switching in both directions, not the size of the change.", 3, true],
  ]),
  short({ concept: "missing-data-mechanisms", slug: "pw-predict-or-draw", cognitive: "explain", level: 7, seconds: 240,
    stem: "Some values of $Y$ are missing at random given $X$. An analyst replaces each missing $Y$ with its prediction from a correct regression on $X$, then analyses the completed data as if nothing had been missing. Explain why the estimated mean of $Y$ is fine, but the estimated SD of $Y$ and the standard error of the mean are too small. How does multiple imputation repair these two problems?" }, [
    ["mean-ok", "Under MAR with a correct model, the predictions have the right average given $X$, so the mean is estimated without systematic error.", 2, true],
    ["too-small", "Predictions lie on the regression line without the residual scatter of real values, so the SD is too small. The standard error is too small because guesses are counted as observed data.", 3, true],
    ["repair", "Multiple imputation draws random values around the prediction, which restores the scatter, and repeats this several times, so that the variation between the completed datasets is added to the standard error.", 3, true],
  ]),
  short({ concept: "multiple-testing", slug: "pw-padded-claims", cognitive: "transfer", level: 8, seconds: 240,
    stem: "A company tests four claims for a pill. “It stops headaches” has $p = 0.03$. The other three have $p = 0.40$, $0.60$ and $0.80$. Benjamini–Hochberg at $0.05$ rejects nothing. The company then adds six claims that are certain to succeed, such as “it contains iron”, each with $p = 0.0001$. With all $10$ tests, what do Bonferroni and Benjamini–Hochberg at $0.05$ decide about the headache claim? Which decision would you trust for that claim, and why?" }, [
    ["decisions", "Bonferroni does not reject: $0.03 > 0.005$. Benjamini–Hochberg does: the headache claim has rank $7$, and $0.03 \\le 7 \\cdot 0.05/10 = 0.035$.", 4, true],
    ["why", "The added true effects raise the rank and loosen the cutoff, though the headache evidence is the same. FDR limits the average false share of the whole list, not the error for one chosen claim.", 4, true],
    ["trust", "Trust Bonferroni (or the original four tests) for this single claim: it is not shown.", 2, true],
  ]),
  short({ concept: "one-sample-proportions-z-test", slug: "pw-seed-promise", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A seed company promises that at least $90\\%$ of its seeds sprout. You plant $120$ seeds and $101$ sprout. You want to show that the promise is false, with $\\alpha = 0.05$. The critical values are $1.645$ (one-sided) and $1.96$ (two-sided). State the hypotheses, check the expected counts, compute $z$ and conclude. The company answers: “We get $z = -1.75$, and $1.75 < 1.96$, so there is no evidence against us.” What two things did the company do differently, and why is each one wrong here?" }, [
    ["test", "$H_0: p \\ge 0.9$ (or $p = 0.9$) against $H_1: p < 0.9$. Expected counts $108$ and $12$ are large enough. $z \\approx -2.13 < -1.645$, so reject: the promise looks false.", 4, true],
    ["se", "The company put $\\hat{p}$ in the standard error. The test asks what happens if $p = 0.9$, so $p_0$ belongs there.", 3, true],
    ["direction", "The company used the two-sided cutoff $1.96$. The question was only whether fewer than $90\\%$ sprout, so the one-sided cutoff applies.", 3, true],
  ]),
  short({ concept: "one-sample-z-test", slug: "pw-vanishing-bottles", cognitive: "transfer", level: 7, seconds: 210,
    stem: "A machine fills bottles with a normal volume of mean exactly $500$ ml and known $\\sigma = 4$ ml. A sensor removes every bottle below $492$ ml before the inspector takes a random sample of the rest. She runs a two-sided $z$-test of $\\mu = 500$ for the machine, using $\\sigma = 4$. A colleague says: “Take a larger sample and the central limit theorem will protect you.” What happens to the false alarm rate as $n$ grows, and why?" }, [
    ["limit", "The false alarm rate climbs towards $1$ as $n$ grows, instead of settling at $5\\%$.", 4, true],
    ["why", "The remaining bottles average slightly more than $500$ ml, and this fixed bias is divided by a standard error that shrinks like $1/\\sqrt{n}$.", 4, true],
    ["assumption", "Notes that the sample is not random from the machine's whole output; the CLT repairs shape, not a shifted centre.", 2],
  ]),
  short({ concept: "p-value", slug: "pw-too-dull-to-be-true", cognitive: "transfer", level: 6, seconds: 180,
    stem: "A lab reports two-sided p-values from $200$ independent tests with continuous statistics. Every one of them lies between $0.3$ and $0.7$. An auditor says: “No small p-values, so all the nulls look true and nothing is wrong.” Is the auditor right? Explain what you would expect to see and what you would suspect." }, [
    ["uniform", "If every null were true, the p-values would be uniform on $[0, 1]$, so only about $40\\%$ would fall between $0.3$ and $0.7$. All $200$ doing so is practically impossible.", 5, true],
    ["suspect", "Concludes that the auditor is wrong and that something is off with the report, e.g. invented or selected values, wrongly computed p-values, or tests that are not really independent.", 3, true],
    ["effects", "Notes that real effects would not explain it either, because they push p-values towards $0$.", 1],
  ]),
  short({ concept: "sample-variance", slug: "pw-divide-by-n-wins", cognitive: "transfer", level: 7.5, seconds: 300,
    stem: "For $n \\ge 2$ independent normal observations, $s^2$ (divisor $n - 1$) is unbiased with $\\operatorname{Var}(s^2) = 2\\sigma^4/(n - 1)$. Let $v$ be the same sum of squares divided by $n$. Which of $s^2$ and $v$ has the smaller mean squared error as an estimate of $\\sigma^2$? Prove it, and explain how this fits with $s^2$ being unbiased." }, [
    ["mse", "Shows that $v$ has the smaller mean squared error for every $n \\ge 2$: $(2n - 1)\\sigma^4/n^2$ against $2\\sigma^4/(n - 1)$. Any valid proof of the inequality is fine.", 5, true],
    ["tradeoff", "Explains that mean squared error is variance plus squared bias, and $v$ accepts a small bias for a larger fall in variance.", 3, true],
  ]),
  short({ concept: "sampling-methods", slug: "pw-fewer-interviews-win", cognitive: "transfer", level: 6, seconds: 240,
    stem: "You must estimate the share of pupils in a country who skip breakfast. All schools are about the same size. Two plans cost the same: plan A interviews $40$ random pupils in each of $25$ random schools, and plan B interviews $5$ random pupils in each of $120$ random schools. Pupils in the same school have intraclass correlation $0.1$. Choose a plan and defend it with numbers." }, [
    ["numbers", "Compares precision correctly, e.g. design effects $4.9$ and $1.4$, giving effective sample sizes of about $204$ for A and $429$ for B. An equivalent comparison of variances is fine.", 5, true],
    ["choice", "Chooses plan B, although it has fewer interviews.", 3, true],
    ["reason", "Explains that pupils in one school resemble each other, so extra pupils there add less information than extra schools.", 2],
  ]),
  short({ concept: "selection-bias", slug: "pw-ipw-fails-quietly", cognitive: "transfer", level: 7, seconds: 240,
    stem: "In every age group, half of the customers are satisfied, and satisfied customers are twice as likely to answer a survey as unsatisfied ones. An analyst knows the exact response rate of each age group and weights each answer by its inverse. The weighted sample matches the population’s age mix, and no weight is large. What proportion of customers will the weighted estimate report as satisfied in a large sample? Explain why the two checks gave no warning." }, [
    ["share", "Finds $2/3$ (about $67\\%$) instead of the true $50\\%$: within each age group, satisfied customers are two thirds of the respondents, and age weights do not change that.", 4, true],
    ["checks", "Explains that the checks concern only age and the size of the weights, while response also depends on satisfaction itself, which is not seen for people who did not answer.", 4, true],
    ["remedy", "Suggests extra information, such as following up a random sample of non-respondents.", 1],
  ]),
  short({ concept: "test-statistic", slug: "pw-sticky-wheel", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A wheel lands on red or black. In $1000$ spins it gives exactly $500$ reds, so the usual $z$ statistic for “red has probability $\\frac{1}{2}$” is $0$. A player claims that the wheel is sticky: a colour tends to be followed by the same colour. Explain why $z$ cannot settle this, propose a statistic that can, and give its distribution for a fair wheel with independent spins." }, [
    ["blind", "The $z$ statistic uses only the number of reds, so it ignores the order of the spins.", 3, true],
    ["statistic", "Proposes a statistic that depends on order and responds to stickiness, e.g. the number of neighbouring pairs with equal colours, the number of runs, or the longest run.", 4, true],
    ["null", "Gives a workable null distribution, e.g. $\\mathrm{Bin}(999, \\frac{1}{2})$ for the number of matching neighbours, a normal approximation to it, or random shuffles or simulation of the spins.", 3, true],
  ]),
  short({ concept: "two-sample-proportions-z-test", slug: "pw-worth-switching", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A checkout page converts $1{,}000$ of $10{,}000$ users. A new page converts $1{,}100$ of $10{,}000$. Switching costs money, and it pays only if conversion rises by more than $0.5$ percentage points. Test for a difference at $\\alpha = 0.05$ (two-sided) and find the $95\\%$ confidence interval for the lift. The manager says: “It is significant, so switching pays.” Is the manager right? Use your interval." }, [
    ["test", "The pooled $z \\approx 2.31 > 1.96$, so the new page converts better.", 3, true],
    ["interval", "The interval for the lift is about $0.15$ to $1.85$ percentage points.", 3, true],
    ["decision", "Not shown: the interval includes lifts below $0.5$ points, so the gain may be too small to pay. Significant only means different from zero. Collect more data, or accept the risk knowingly.", 4, true],
  ]),
  short({ concept: "two-sample-t-test", slug: "pw-colleague-pooled", cognitive: "transfer", level: 7, seconds: 240,
    stem: "Ward A has $6$ patients, mean stay $16$ days and $s = 9$. Ward B has $24$ patients, mean stay $10$ days and $s = 3$. A colleague runs the pooled test, gets $t = 2.81$ on $28$ degrees of freedom, and rejects equal means at $\\alpha = 0.05$ because the critical value is $2.048$. Explain what is wrong with that test here. Then run Welch’s test and state your conclusion. Welch’s degrees of freedom are about $5$, with two-sided critical value $2.571$." }, [
    ["why", "The small group has the large spread. Pooling is dominated by the large, steady ward, so the pooled standard error is far too small and $t$ is too big.", 3, true],
    ["welch", "Welch’s standard error is $\\sqrt{81/6 + 9/24} \\approx 3.72$, so $t = 6/3.72 \\approx 1.61$.", 4, true],
    ["conclude", "$1.61 < 2.571$, so do not reject: these data do not show a difference in mean stay.", 2, true],
  ]),
];

export const statsRound2PanelItems: Item[] = [...choice, ...numeric, ...written].map((item) => ({
  ...item,
  status: "shadow",
}));
