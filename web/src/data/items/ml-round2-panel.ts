import type { Item, SourceRef } from "../../lib/assessment/types";
import { makeBuilders } from "./authoring";

/**
 * Questions written for the Machine Learning lessons during the second, conversational
 * review (reports/machine-learning-discussion.md): one harder question per lesson. Two
 * simulated students answered each one blind and could send it back to its writer. The
 * level is the median of the writer's label and the two students' ratings.
 *
 * They enter as "shadow": served and calibrated, but not counted towards the
 * learner's bar until enough people have answered them (see itemCalibration.ts).
 */
const AUTHORED: SourceRef = {
  id: "mathlingo-authored-ml-round2-panel",
  tier: "generated",
  title: "Mathlingo authored item (Machine Learning, panel review)",
};

const { mcq, short, num } = makeBuilders(AUTHORED);

const choice: Item[] = [
  mcq({ concept: "anomaly-detection", slug: "pw-fixed-alert-rate", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A detector scores every faulty reading above every normal one. It always flags the top $1\\%$ of a day’s readings. On Monday $0.2\\%$ of readings are faulty, and on Tuesday $4\\%$ are. What goes wrong?" }, "Monday: $80\\%$ of flags are false. Tuesday: $75\\%$ of faults are missed", [
    ["Monday: $80\\%$ of faults are missed. Tuesday: $75\\%$ of flags are false", "pw-fixed-alert-rate-m1", "This swaps the days: with few faults the extra flags are false, and with many faults the flags run out.", "anomaly-detection"],
    ["Nothing on either day, because every fault scores above every normal reading", "pw-fixed-alert-rate-m2", "A perfect ranking still needs a cut-off that fits the number of faults.", "anomaly-detection"],
    ["Monday: $99.8\\%$ of flags are false. Tuesday: $96\\%$ of flags are false", "pw-fixed-alert-rate-m3", "This uses the share of normal readings overall, as if flags were picked at random instead of from the top scores.", "class-imbalance"],
  ]),
  mcq({ concept: "bagging", slug: "pw-more-trees-or-less-bias", cognitive: "transfer", level: 7, seconds: 240,
    stem: "At one noise-free test point the true value is $10$. In a simulation over many training sets, one tree has mean prediction $13$ and variance $20$. An average of $25$ bagged trees has mean $13$ and variance $8$. Which change gives the lowest expected squared error there?" }, "Use $25$ deeper trees: each tree has bias $1$ and variance $24$, same correlation", [
    ["Use $500$ more trees and keep everything else the same", "pw-more-trees-or-less-bias-m1", "The correlation between trees leaves a variance floor of $7.5$, so this gains only about $0.5$.", "bagging"],
    ["Halve the correlation between the trees and keep $25$ trees", "pw-more-trees-or-less-bias-m2", "This cuts the variance to $4.4$, but bagging leaves the squared bias of $9$ in place.", "bagging"],
    ["Use $25$ shallower trees: each tree has bias $3.5$ and variance $10$, same correlation", "pw-more-trees-or-less-bias-m3", "Averaging already handles much of the variance, so paying for less of it with more bias is the wrong trade.", "ensemble-methods"],
  ]),
  mcq({ concept: "bellman-equations", slug: "pw-corridor-sweep-order", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A corridor has cells $1$ to $5$, with a goal to the right of cell $5$. In each cell the agent moves one cell left or right (moving left in cell $1$ leaves it there). Entering the goal earns $10$ and ends the episode; all other rewards are $0$, and $\\gamma = 0.9$. Value iteration starts at $V_0 = 0$. How many sweeps make every value exactly $V^*$: with synchronous updates, and with in-place updates from cell $5$ down to cell $1$?" }, "Synchronous: $5$; in place: $1$", [
    ["Synchronous: never; in place: never", "pw-corridor-sweep-order-m1", "The contraction bound allows a remaining error, but here each cell is exact once the goal’s value has reached it.", "bellman-equations"],
    ["Synchronous: $5$; in place: $5$", "pw-corridor-sweep-order-m2", "In this order each in-place update already uses the new value of the cell to the right.", "bellman-equations"],
    ["Synchronous: never; in place: $1$", "pw-corridor-sweep-order-m3", "Synchronous sweeps carry the exact value one cell further each time, and the optimal path never uses a cycle.", "bellman-equations"],
  ]),
  mcq({ concept: "class-imbalance", slug: "pw-double-correction", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Missing a fraud costs $9$ times as much as a false alarm. A team puts $9$ copies of every fraud in the training set, and the model is then well calibrated for that enlarged set. The team also lowers the flagging threshold from $0.5$ to $0.1$. Which cases does it flag, in terms of the true probability of fraud?" }, "Those above about $1.2\\%$, as if a miss cost $81$ false alarms", [
    ["Those above $10\\%$, which is the right cut-off for a cost ratio of $9$", "pw-double-correction-m1", "This ignores that the copies had already multiplied the odds by 9.", "class-imbalance"],
    ["Those above $50\\%$, because the two corrections cancel each other out", "pw-double-correction-m2", "Both corrections push toward flagging more cases, so they add up instead of cancelling.", "class-imbalance"],
    ["Those above about $5\\%$, as if a miss cost about $18$ false alarms", "pw-double-correction-m3", "The two factors of 9 multiply the odds; they do not add.", "loss-functions"],
  ]),
  mcq({ concept: "clustering-methods", slug: "pw-dbscan-shared-border", cognitive: "apply", level: 6, seconds: 180,
    stem: "DBSCAN runs on the $1$-D points $0$, $0.5$, $1$, $2$, $3$, $3.5$ and $4$ with $\\varepsilon = 1$ and `minPts` $= 4$. A point counts itself, and a distance of exactly $1$ counts as within $\\varepsilon$. What is the result?" }, "Two clusters; the point $2$ joins whichever is built first", [
    ["One cluster, since the point $2$ links the left and right sides", "pw-dbscan-shared-border-m1", "The point $2$ has only $3$ points within $\\varepsilon$, so it is a border point and cannot extend a cluster.", "clustering-methods"],
    ["Two clusters, with the point $2$ marked as noise between them", "pw-dbscan-shared-border-m2", "A point that is not core is still a border point, not noise, when it lies within reach of a core point.", "clustering-methods"],
    ["No clusters, since most of the points are not core points", "pw-dbscan-shared-border-m3", "One core point is enough to start a cluster, and both $1$ and $3$ are core points.", "clustering-methods"],
  ]),
  mcq({ concept: "cross-entropy-loss", slug: "pw-same-accuracy-different-cost", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Two models label the same $100$ cases negative; $20$ of these are really positive. For each of these cases model A reports a probability of $0.2$ and model B reports $0.02$. On all other cases they agree. Checking a case costs $1$ and always reveals whether it is positive; missing a positive costs $10$. For each model, a case is checked whenever that is cheaper according to its probability. What happens on these $100$ cases?" }, "Only A's cases are checked, and using B costs $100$ more", [
    ["Only A's cases are checked, and using A costs $100$ more", "pw-same-accuracy-different-cost-m1", "Counts the cost of checking but forgets the positives that B misses.", "loss-functions"],
    ["No case is checked with either model, so the costs are equal", "pw-same-accuracy-different-cost-m2", "Uses the label “negative” (a cut-off of one half) instead of comparing expected costs.", "loss-functions"],
    ["Every case is checked with both models, so the costs are equal", "pw-same-accuracy-different-cost-m3", "Assumes high miss costs always justify a check; at a reported 0.02 the expected miss cost is only 0.2.", "cross-entropy-loss"],
  ]),
  mcq({ concept: "distance-metrics", slug: "pw-mixed-features-neighbour", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Two uncorrelated features $x_1$ and $x_2$ each have variance $1$. A query is at $[0, 0]$, with candidates $P = [2, 2]$ and $Q = [3, -3]$, so $P$ is nearer. A new system stores $[x_1, x_1 + x_2]$ instead. All variances and covariances are recomputed for the stored features. Which candidate is nearer now under Euclidean distance on standardised features, and which under Mahalanobis distance?" }, "Standardised: $Q$; Mahalanobis: $P$", [
    ["Standardised: $P$; Mahalanobis: $P$", "pw-mixed-features-neighbour-m1", "Dividing by standard deviations undoes a change of units, but not the mixing of two features.", "distance-metrics"],
    ["Standardised: $Q$; Mahalanobis: $Q$", "pw-mixed-features-neighbour-m2", "Mahalanobis distance uses the new covariance, so an invertible linear map leaves it unchanged.", "covariance-matrix"],
    ["Standardised: $P$; Mahalanobis: $Q$", "pw-mixed-features-neighbour-m3", "This swaps the two: Mahalanobis distance is the one that corrects for the correlation between the stored features.", "distance-metrics"],
  ]),
  mcq({ concept: "gradient-boosting", slug: "pw-falls-then-rises-bug", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A team codes gradient boosting with squared loss. It starts from the mean of the targets, $20$, uses learning rate $0.1$, and every tree fits the values it is given exactly. The training error falls to exactly $0$ at round $10$ and then rises without limit. Which bug explains this?" }, "The residuals are computed once at the start and never updated", [
    ["Each tree is fitted to the original targets, not to the residuals", "pw-falls-then-rises-bug-m1", "The model would then predict $20 + y$ at round $10$, so every point would be $20$ too high.", "gradient-boosting"],
    ["The learning rate is left out, so each tree is added at full size", "pw-falls-then-rises-bug-m2", "With residuals updated, the error would reach $0$ at round $1$ and stay there.", "gradient-boosting"],
    ["The trees are subtracted from the model instead of being added", "pw-falls-then-rises-bug-m3", "This steps up the loss, so the error would rise from the first round.", "gradient-descent"],
  ]),
  mcq({ concept: "gradient-descent", slug: "pw-falls-then-explodes", cognitive: "transfer", level: 7, seconds: 120,
    stem: "Gradient descent with a fixed step and exact gradients runs on a convex quadratic loss in many variables. The loss falls smoothly for $25$ steps. Then it rises, faster and faster, without limit. What is the best explanation?" }, "The step was too large from the start, but only for one direction whose error began tiny", [
    ["The step was small enough at first, but the curvature grew as the parameters moved", "pw-falls-then-explodes-m1", "On a quadratic the curvature is the same everywhere.", "matrix-calculus"],
    ["The step was fine, but the run passed the minimum and is now climbing the other side", "pw-falls-then-explodes-m2", "With a stable step the iterates turn back after passing the minimum; they do not climb without limit.", "gradient-descent"],
    ["The step was too small, so the run never left a flat region before the loss went up", "pw-falls-then-explodes-m3", "A smaller step cannot make the loss grow; on a convex quadratic it only slows progress.", "gradient-descent"],
  ]),
  mcq({ concept: "hierarchical-clustering", slug: "pw-squared-distances", cognitive: "transfer", level: 6, seconds: 150,
    stem: "You run agglomerative clustering on a table of distances in which no two distances are equal. Then you square every distance and run it again. Which linkages are guaranteed to make the same merges in the same order?" }, "Single and complete, but not average linkage", [
    ["Single, complete and average linkage", "pw-squared-distances-m1", "Squaring keeps the order of single distances, but not the order of their averages.", "hierarchical-clustering"],
    ["Average, but not single or complete linkage", "pw-squared-distances-m2", "Averages mix sizes, so they are the ones that change; minimum and maximum depend only on order.", "hierarchical-clustering"],
    ["None of single, complete and average linkage", "pw-squared-distances-m3", "The smallest and largest distance between two clusters stay the same pairs after squaring, so their order is kept.", "clustering-methods"],
  ]),
  mcq({ concept: "isolation-forest", slug: "pw-log-changes-isolation", cognitive: "transfer", level: 5, seconds: 120,
    stem: "A feature takes the values $1$, $10$, $100$ and $1000$. A colleague says: “Like a decision tree, an isolation forest does not care if we standardise this feature or take its logarithm.” What happens to the probability that the first random cut isolates $1000$?" }, "Standardising keeps it at about $0.90$; the logarithm lowers it to about $0.33$", [
    ["Both keep it at about $0.90$, because both preserve the order of the values", "pw-log-changes-isolation-m1", "Order is all that matters for a greedy decision tree, but isolation cuts are uniform on the range, so the gaps matter.", "decision-tree"],
    ["Both lower it to about $0.33$, because both shrink the gap to the other points", "pw-log-changes-isolation-m2", "Standardising shrinks the gap and the range by the same factor, so their ratio is unchanged.", "isolation-forest"],
    ["Both keep it at about $0.33$, because there are three gaps to choose from", "pw-log-changes-isolation-m3", "The cut is uniform on the range, not over the gaps, so wide gaps are cut more often.", "isolation-forest"],
  ]),
  mcq({ concept: "k-fold-cross-validation", slug: "pw-repeated-cv-fake-evidence", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A team has $300$ labelled rows. It compares two models by $10$-fold cross-validation, repeated $100$ times with new random folds. The $1{,}000$ fold differences have mean $0.004$ and standard deviation $0.04$. The team divides by $\\sqrt{1{,}000}$, gets a standard error of $0.0013$, and says that the gap is three standard errors and therefore real. What is the best reply?" }, "Not shown: all runs reuse the same $300$ rows, so more repeats shrink this error but add no new data", [
    ["Shown: new random folds make each run a fresh sample, so the $1{,}000$ differences are independent", "pw-repeated-cv-fake-evidence-m1", "Reshuffling the same rows does not give new data, so the differences are correlated.", "k-fold-cross-validation"],
    ["Not shown: dividing by $\\sqrt{1{,}000}$ is right, but a gap needs five standard errors to count as real", "pw-repeated-cv-fake-evidence-m2", "The fault is the assumed independence, not the cut-off for the number of standard errors.", "k-fold-cross-validation"],
    ["Not shown yet: the team should raise the repeats to $1{,}000$, so that the standard error is reliable", "pw-repeated-cv-fake-evidence-m3", "More repeats only remove the randomness of the folds; the naive error would look even better without new evidence.", "k-fold-cross-validation"],
  ]),
  mcq({ concept: "kernel-pca", slug: "pw-tiny-gamma-limit", cognitive: "transfer", level: 7, seconds: 210,
    stem: "Kernel PCA uses $k(\\mathbf{x}, \\mathbf{y}) = e^{-\\gamma\\|\\mathbf{x} - \\mathbf{y}\\|^2}$ with an extremely small $\\gamma$, so every Gram entry is almost $1$. The matrix is centred, and the component scores are rescaled to unit variance before plotting. What does the plot of the top two components show?" }, "Almost the same picture as linear PCA, up to axis scaling", [
    ["Only random noise, since the centred matrix is practically zero", "pw-tiny-gamma-limit-m1", "The entries are tiny but not random: to first order they are $2\\gamma$ times the centred linear kernel.", "kernel-pca"],
    ["Each point on its own axis, since no two points look similar", "pw-tiny-gamma-limit-m2", "That is the limit of a huge $\\gamma$, where the Gram matrix approaches the identity.", "kernel"],
    ["One dominant constant component, since all entries are equal", "pw-tiny-gamma-limit-m3", "The constant direction is exactly what centring removes.", "kernel-pca"],
  ]),
  mcq({ concept: "knn", slug: "pw-noise-features-hide-neighbour", cognitive: "transfer", level: 7, seconds: 120,
    stem: "On the only informative feature, training point P is at distance $1$ from a query and training point Q is at distance $3$. Now $100$ irrelevant features are added. In every point, including the query, their values are independent draws from $\\mathcal{N}(0, 1)$. What is the probability that P is still the nearer point in Euclidean distance?" }, "Only a little above $\\frac{1}{2}$: chance differences in the noise swamp the gap between P and Q.", [
    ["Close to $1$: on average, the noise adds the same amount to both distances, so the order holds.", "pw-noise-features-hide-neighbour-m1", "Equal averages do not stop chance differences, whose SD is far larger than the informative gap.", "curse-of-dimensionality"],
    ["Exactly $\\frac{1}{2}$: with this many noise features, the informative feature has no effect at all.", "pw-noise-features-hide-neighbour-m2", "The informative gap still shifts the odds towards P, though only slightly.", "knn"],
    ["Well below $\\frac{1}{2}$: noise adds more to the distance of a point that starts out near.", "pw-noise-features-hide-neighbour-m3", "The noise added to each squared distance has the same distribution for both points.", "curse-of-dimensionality"],
  ]),
  mcq({ concept: "lda", slug: "pw-predicted-at-own-mean", cognitive: "transfer", level: 7, seconds: 120,
    stem: "One-dimensional LDA has class means $\\mu_1 = 0$ and $\\mu_2 = 2$, shared variance $\\sigma^2 = 4$, and priors $\\pi_1 = 0.2$ and $\\pi_2 = 0.8$. What does it predict at $x = 0$, the mean of class $1$?" }, "Class $2$, because the boundary lies at $x = -1.77$, below both class means.", [
    ["Class $1$, because the priors move the boundary from $x = 1$ up to $x = 3.77$.", "pw-predicted-at-own-mean-m1", "Reverses the sign of the prior term: the boundary moves away from the more common class.", "lda"],
    ["Class $1$, because $x = 0$ is at distance $0$ from that class’s own mean.", "pw-predicted-at-own-mean-m2", "Compares distances alone and forgets that the priors also enter the discriminant.", "lda"],
    ["Class $2$, because with these priors LDA predicts it at every value of $x$.", "pw-predicted-at-own-mean-m3", "Below x = -1.77 the likelihood ratio outweighs the priors and class 1 is predicted.", "lda"],
  ]),
  mcq({ concept: "learning-curves", slug: "pw-same-patients", cognitive: "transfer", level: 5, seconds: 150,
    stem: "A model that detects a disease in scans is trained on images from $50$ patients. Its learning curve adds more images of those $50$ patients and is flat from $4{,}000$ to $10{,}000$ images. Training error is $1\\%$. Validation error, measured on other patients, is $20\\%$. Which step is most likely to lower the validation error?" }, "Collect images from many new patients, even if only a few each", [
    ["Collect many more images of the $50$ patients, since the gap is large", "pw-same-patients-m1", "The curve shows directly that more images of these patients no longer help; the model already fits them.", "learning-curves"],
    ["Switch to a more flexible model, since a flat curve means high bias", "pw-same-patients-m2", "High bias would show a high training error, and here it is only $1\\%$.", "bias-variance-tradeoff"],
    ["Stop, since a flat curve means only unavoidable noise is left", "pw-same-patients-m3", "The curve is flat only for more images of the same patients; it says nothing about adding new patients.", "learning-curves"],
  ]),
  mcq({ concept: "naive-bayes", slug: "pw-unseen-word-takes-sides", cognitive: "transfer", level: 5, seconds: 120,
    stem: "A multinomial naive Bayes filter uses a fixed vocabulary of $1{,}000$ words and add-one smoothing. Its training data has $9{,}000$ spam words and $19{,}000$ ham words. The vocabulary word “zebra” appears in neither. A new email contains “zebra” once. How does that word change the odds of spam to ham?" }, "It doubles them, because the same smoothed count of $1$ is divided by a smaller total for spam.", [
    ["It leaves them unchanged, because the word has the same smoothed count of $1$ in both classes.", "pw-unseen-word-takes-sides-m1", "Compares counts, not probabilities: the denominators are 10,000 and 20,000.", "naive-bayes"],
    ["It halves them, because ham has more training words and so a larger share of the evidence.", "pw-unseen-word-takes-sides-m2", "More ham words make the smoothed probability in ham smaller, which favours spam.", "conditional-probability"],
    ["It makes them undefined, because a word never seen in training has probability $0$ in both classes.", "pw-unseen-word-takes-sides-m3", "That is the unsmoothed model; add-one smoothing gives both classes a positive probability.", "naive-bayes"],
  ]),
  mcq({ concept: "precision-recall-f1", slug: "pw-one-more-parcel", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A robot has flagged $50$ parcels and expects $30$ of them to be damaged. It expects $50$ damaged parcels in the whole lorry, so its $F_1$ is about $\\frac{2 \\times 30}{50 + 50} = 0.60$. The next parcel is damaged with calibrated probability $0.35$. Missing a damaged parcel costs $3$ euros, and flagging a sound one costs $2$ euros. Should the robot flag it to raise the estimated $F_1$, and should it flag it to lower the expected cost?" }, "Flag it for $F_1$, but leave it for cost", [
    ["Leave it for $F_1$, but flag it for cost", "pw-one-more-parcel-m1", "This compares the probability with the whole F1 rather than half of it, and looks only at the larger cost of a miss.", "precision-recall-f1"],
    ["Flag it for $F_1$, and flag it for cost", "pw-one-more-parcel-m2", "A miss costs more, but it is less likely: leaving the parcel costs 1.05 on average and flagging it costs 1.30.", "precision-recall-f1"],
    ["Leave it for $F_1$, and leave it for cost", "pw-one-more-parcel-m3", "A probability below 0.5 or below the current precision can still raise F1, because the gain in recall counts too.", "precision-recall-f1"],
  ]),
  mcq({ concept: "predictive-values", slug: "pw-retest-same-or-other-kit", cognitive: "transfer", level: 5, seconds: 150,
    stem: "Kit A flagged $200$ ill and $800$ healthy people. All of them get a second test. If kit A is used again, it repeats most of its mistakes: it flags $95\\%$ of these ill people and $60\\%$ of these healthy people. Kit B has sensitivity $0.80$ and specificity $0.80$, and its errors are unrelated to those of kit A. Which second test gives the higher PPV after two positives?" }, "Kit B: the PPV is about $0.50$, against $0.28$ with kit A", [
    ["Kit A: the PPV is about $0.95$, against $0.80$ with kit B", "pw-retest-same-or-other-kit-m1", "This reads the share of ill people flagged as the PPV and ignores the healthy people flagged.", "sensitivity-and-specificity"],
    ["Kit B: the PPV is about $0.80$, against $0.61$ with kit A", "pw-retest-same-or-other-kit-m2", "This compares the two rates as if there were equally many ill and healthy people in the second round.", "bayes-rule"],
    ["Neither: the PPV stays at $0.20$, as the same people are tested", "pw-retest-same-or-other-kit-m3", "A second positive is new evidence whenever it is more likely for ill people than for healthy ones.", "predictive-values"],
  ]),
  mcq({ concept: "rbf", slug: "pw-far-query-sum-or-average", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Training point $1$ has target $5$ and training point $2$ has target $-3$. A query is at distance $10$ from point $1$ and $11$ from point $2$. With weights $w_i = e^{-\\gamma d_i^2}$, model S predicts $\\sum_i w_iy_i$ and model A predicts $\\frac{\\sum_i w_iy_i}{\\sum_i w_i}$. How do the predictions change when $\\gamma$ goes from $1$ to $0.0001$?" }, "S goes from about $0$ to about $2$, and A goes from about $5$ to about $1$.", [
    ["S goes from about $0$ to about $2$, and A goes from about $0$ to about $1$.", "pw-far-query-sum-or-average-m1", "Thinks tiny weights make an average vanish, but only their ratio matters, so the nearest point decides.", "rbf"],
    ["S goes from about $5$ to about $2$, and A goes from about $5$ to about $1$.", "pw-far-query-sum-or-average-m2", "Thinks the nearest point always has weight near 1, but at distance 10 its weight is e^(-100).", "rbf"],
    ["S goes from about $2$ to about $0$, and A goes from about $1$ to about $5$.", "pw-far-query-sum-or-average-m3", "Reverses the role of gamma: a large gamma makes the kernel narrow, not wide.", "rbf"],
  ]),
  mcq({ concept: "regression-losses", slug: "pw-censored-demand-loss", cognitive: "transfer", level: 7, seconds: 120,
    stem: "Daily demand has a continuous distribution and exceeds $80$ units on $30\\%$ of days. A shop stocks $80$ units every day and records only its sales, which are the smaller of demand and $80$. Constant forecasts are trained on the sales records. Which loss still gives the constant that is best for true demand?" }, "MAE only", [
    ["MSE only", "pw-censored-demand-loss-m1", "The mean of sales is below the mean of demand, because every large value is cut to $80$.", "regression-losses"],
    ["Pinball loss with $\\tau = 0.9$ only", "pw-censored-demand-loss-m2", "The $0.9$ quantile of sales is $80$, while that of demand is above $80$; the cut hides exactly this part.", "regression-losses"],
    ["Both MAE and pinball loss with $\\tau = 0.9$", "pw-censored-demand-loss-m3", "Quantiles survive the cut only below the $0.7$ level, so the median survives but the $0.9$ quantile does not.", "regression-losses"],
  ]),
  mcq({ concept: "sensitivity-and-specificity", slug: "pw-perfect-test-imperfect-standard", cognitive: "transfer", level: 5, seconds: 150,
    stem: "Of $1{,}000$ people, $200$ are ill. The reference test finds $90\\%$ of the ill and never flags a healthy person. A new test is perfect: it is positive for every ill person and for nobody else. A study treats the reference result as the truth. What sensitivity and specificity will it report for the new test?" }, "Sensitivity $100\\%$ and specificity about $97.6\\%$", [
    ["Sensitivity $90\\%$ and specificity $100\\%$", "pw-perfect-test-imperfect-standard-m1", "This moves the misses of the reference test to the new test, which in fact flags every reference-positive person.", "sensitivity-and-specificity"],
    ["Sensitivity $100\\%$ and specificity $100\\%$", "pw-perfect-test-imperfect-standard-m2", "The new test is perfect against the truth, but the study compares it with flawed reference labels.", "confusion-matrices"],
    ["Sensitivity about $90\\%$ and specificity about $97.6\\%$", "pw-perfect-test-imperfect-standard-m3", "The specificity is right, but all the reference-positive people test positive, so the sensitivity is not reduced.", "sensitivity-and-specificity"],
  ]),
  mcq({ concept: "sgd-step-sizes", slug: "pw-flat-curve-which-fix", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A run divides the learning rate by $10$ every $5$ epochs. From epoch $15$ its training loss stays flat at $0.60$. A second run, identical but with batches $16$ times larger, goes flat at $0.60$ too. A third run keeps the first learning rate throughout; it passes $0.60$ at epoch $12$ and is still falling at epoch $40$. Which change to the first run is most likely to lower its final loss?" }, "Decay later, because the steps became too small to cover the remaining distance", [
    ["Decay more often, because the steps are still too large to settle any lower", "pw-flat-curve-which-fix-m1", "Reads the plateau as a noise floor, but the larger batch did not lower it.", "sgd-step-sizes"],
    ["Use larger batches still, because gradient noise is holding the loss up", "pw-flat-curve-which-fix-m2", "A noise floor would have dropped with 16 times larger batches.", "stochastic-gradient-descent"],
    ["Use a larger model, because this one cannot fit the training data any better", "pw-flat-curve-which-fix-m3", "The third run uses the same model and goes below 0.60.", "stochastic-gradient-descent"],
  ]),
  mcq({ concept: "shapley-values", slug: "pw-product-zero-factor", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Model $f(x_1, x_2) = x_1x_2$ with independent features, $\\mathbb{E}[x_1] = 1$ and $\\mathbb{E}[x_2] = 2$. The prediction at $\\mathbf{x} = [3, 0]$ is explained with interventional SHAP. What are $\\phi_1$ and $\\phi_2$?" }, "$\\phi_1 = 2$ and $\\phi_2 = -4$", [
    ["$\\phi_1 = 0$ and $\\phi_2 = -2$", "pw-product-zero-factor-m1", "This looks only at the order in which $x_2 = 0$ is revealed first; $x_1$ raises the prediction when it is revealed before $x_2$.", "shapley-values"],
    ["$\\phi_1 = 4$ and $\\phi_2 = -6$", "pw-product-zero-factor-m2", "This uses only the order in which $x_1$ is revealed first; Shapley values average both orders.", "shapley-values"],
    ["$\\phi_1 = -1$ and $\\phi_2 = -1$", "pw-product-zero-factor-m3", "The total change of $-2$ is split equally only if the two features play symmetric roles, which they do not here.", "shapley-values"],
  ]),
  mcq({ concept: "splitting-criteria", slug: "pw-same-majority-both-sides", cognitive: "transfer", level: 6, seconds: 120,
    stem: "A node has $70$ examples of class P and $30$ of class Q. A split gives two children, and P is the majority class in both. You are not told the other counts. Compared with the parent, what can you say about the misclassification error and the Gini impurity, each weighted by child size?" }, "The error is unchanged, and the Gini impurity is lower unless both children are $70/30$.", [
    ["Both are unchanged, because the predicted class is P everywhere before and after.", "pw-same-majority-both-sides-m1", "Gini depends on the proportions, not only on which class is the majority.", "splitting-criteria"],
    ["Both are lower unless the children are $70/30$, because any other split adds information.", "pw-same-majority-both-sides-m2", "The errors are still the 30 Q examples, however they are divided between the children.", "splitting-criteria"],
    ["The error is unchanged, and the Gini impurity may rise if one child is close to $50/50$.", "pw-same-majority-both-sides-m3", "One child may be less pure than the parent, but the weighted average of Gini can never exceed it.", "splitting-criteria"],
  ]),
  mcq({ concept: "training-validation-test-set", slug: "pw-same-gap-different-evidence", cognitive: "transfer", level: 6, seconds: 180,
    stem: "Model B scores $81\\%$ and model A scores $80\\%$ on the same $2{,}500$ test examples, so B leads by $25$. In case one, they disagree on $35$ examples: B is right on $30$ and A on $5$. In case two, they disagree on $625$: B is right on $325$ and A on $300$. If the models were equally good, each disagreement would be a fair coin flip, and the lead over $m$ flips would have standard deviation $\\sqrt{m}$. Where is there strong evidence that B is better?" }, "Only in case one: the lead is over $4$ standard deviations there, and just $1$ in case two", [
    ["Only in case two: $625$ disagreements are far more data about the two models than $35$ are", "pw-same-gap-different-evidence-m1", "More disagreements with the same lead mean more noise, not more evidence.", "training-validation-test-set"],
    ["In both cases: the accuracies, the lead and the size of the test set are all the same", "pw-same-gap-different-evidence-m2", "The same gap can come with very different noise, which depends on how often the models disagree.", "training-validation-test-set"],
    ["In neither case: a gap of $1$ point is too small to be real with $2{,}500$ test examples", "pw-same-gap-different-evidence-m3", "A small gap can be clear when the models are scored on the same examples and rarely disagree.", "training-validation-test-set"],
  ]),
  mcq({ concept: "types-of-machine-learning", slug: "pw-offer-never-shown", cognitive: "transfer", level: 6, seconds: 120,
    stem: "An app has always shown offer A to students and offer B to everyone else. Its log of $2$ million visits records who saw which offer and whether they clicked. The team wants the overall click rate if offer B were shown to everybody. What can the log tell them?" }, "Not that rate: no student ever saw B, so their response to it is unknown at any log size", [
    ["That rate directly: it is the share of clicks among the many visits where B was shown", "pw-offer-never-shown-m1", "Treats the response of non-students as if it were the response of everyone.", "types-of-machine-learning"],
    ["That rate after reweighting: count each B visit more, to make up for the missing students", "pw-offer-never-shown-m2", "Reweighting needs some students who saw B; there are none to weight.", "types-of-machine-learning"],
    ["Not yet, but it will: the estimate settles on that rate once the log has grown enough", "pw-offer-never-shown-m3", "More data from the same rule still contains no student who saw B.", "types-of-machine-learning"],
  ]),
  mcq({ concept: "umap", slug: "pw-rare-group-absorbed", cognitive: "transfer", level: 7, seconds: 180,
    stem: "UMAP with `n_neighbors` $= 5$ shows $12$ unusual rows as a small separate island. With `n_neighbors` $= 100$ the same rows sit inside a large island. Each setting gives the same picture for every seed. What is the best reading?" }, "The maps do not settle it, since $100$ neighbours must link the rows to others", [
    ["The island is an artefact, since the map using more neighbours is more reliable", "pw-rare-group-absorbed-m1", "A larger neighbourhood favours broad structure; it does not make the map more correct about small groups.", "umap"],
    ["The island is a real group, since using fewer neighbours shows the true detail", "pw-rare-group-absorbed-m2", "Small neighbourhoods can also create islands by chance, so the map alone does not prove a group.", "umap"],
    ["The maps contradict each other, so at least one run has failed to converge", "pw-rare-group-absorbed-m3", "Each picture is stable across seeds; the two settings simply build different neighbour graphs.", "umap"],
  ]),
];

const numeric: Item[] = [
  num({ concept: "adaboost", slug: "pw-rounds-to-zero-error", cognitive: "transfer", level: 6, seconds: 180,
    stem: "AdaBoost is trained on $100$ points, and the weak learner's weighted error is at most $0.4$ in every round. The fraction of training points misclassified is at most $\\prod_m 2\\sqrt{\\varepsilon_m(1 - \\varepsilon_m)}$. After how many rounds does this bound first guarantee that no training point is misclassified?" }, 226, 0.001),
  num({ concept: "classification-vs-regression", slug: "pw-spread-not-mean", cognitive: "transfer", level: 6, seconds: 180,
    stem: "You miss a connection if your flight is more than $30$ minutes late, which costs $400$. Rebooking in advance costs $100$ and removes the risk. A regression model correctly predicts a mean delay of $22$ minutes. The actual delay is equally likely to be anywhere between $22 - w$ and $22 + w$ minutes. Above which value of $w$ is rebooking cheaper on average?" }, 16, 0.01),
  num({ concept: "cosine-similarity", slug: "pw-shared-offset-cosine", cognitive: "transfer", level: 7, seconds: 120,
    stem: "Each embedding is $\\mathbf{x}_i = \\mathbf{c} + \\mathbf{z}_i$. The offset $\\mathbf{c}$ is the same for all items and has $\\|\\mathbf{c}\\|^2 = 3$. The vectors $\\mathbf{z}_i$ are drawn independently and uniformly from the unit sphere in $\\mathbb{R}^{10000}$. The cosine similarity of almost every pair of embeddings is close to one number. Which number?" }, 0.75, 0.01),
  num({ concept: "curse-of-dimensionality", slug: "pw-noise-columns-swamp", cognitive: "transfer", level: 5, seconds: 150,
    stem: "The distance between two rows is the number of places where they differ, plus $10$ if they belong to different groups. Each row also has $d$ noise columns, filled by independent fair coin flips. For two random rows, each noise column adds $0$ or $1$ with equal chance. For which $d$ is the standard deviation of the total noise part equal to the $10$ that the group adds?" }, 400, 0.01),
  num({ concept: "data-leakage", slug: "pw-twin-rows-coin-labels", cognitive: "transfer", level: 6, seconds: 150,
    stem: "In a very large table, every row appears exactly twice. The two copies share one label, which was decided by a fair coin. The rows are split at random into $80\\%$ training and $20\\%$ test, without looking for copies. The model gives each test row the label of its nearest training row. About what test accuracy will it report?" }, 0.9, 0.01),
  num({ concept: "distribution-shift", slug: "pw-split-the-rise", cognitive: "apply", level: 6, seconds: 150,
    stem: "In training, $80\\%$ of customers were urban and defaulted at $10\\%$, and $20\\%$ were rural and defaulted at $30\\%$. Now half are urban and half are rural, and the overall default rate has risen from $14\\%$ to $24\\%$. Region is the model’s only input. How many of the $10$ percentage points cannot be explained by covariate shift alone?" }, 4, 0.01),
  num({ concept: "ensemble-methods", slug: "pw-worst-case-majority", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Three classifiers are each correct on $80\\%$ of the examples, but their errors need not be independent. What is the lowest accuracy that their equal-weight majority vote could have?" }, 0.7, 0.01),
  num({ concept: "feature-scaling", slug: "pw-batch-hides-the-outlier", cognitive: "transfer", level: 8, seconds: 240,
    stem: "A deployed monitor standardises each batch of $n$ readings with that batch's own mean and standard deviation (dividing by $n$), instead of the training values. It raises an alarm when a standardised reading is above $3$. In one batch, all readings are equal except a single higher one. What is the smallest $n$ for which an alarm is possible, however extreme that reading is?" }, 11, 0.001),
  num({ concept: "generative-vs-discriminative-models", slug: "pw-one-clue-counted-four-times", cognitive: "transfer", level: 7, seconds: 180,
    stem: "In an inbox, $20\\%$ of emails are spam. Four words always appear together: an email has all four or none. Each word alone is equally strong evidence. Naive Bayes, which treats the words as independent within each class, sees all four and gives odds of $64$ to $1$ for spam. It uses the correct prior and the correct rate for each word. What is the true probability that the email is spam?" }, 0.5, 0.01),
  num({ concept: "hyperparameter-search", slug: "pw-screen-break-even", cognitive: "transfer", level: 7, seconds: 210,
    stem: "A configuration is “good” with probability $0.05$, independently of the others. Full training takes $12$ epochs, and the budget is $240$ epochs. Plan A fully trains $20$ random configurations. Plan B trains $60$ for $2$ epochs each, then resumes the best $12$ to the full $12$ epochs. Suppose each good configuration survives the first stage of plan B independently with probability $q$. For which $q$ are the two plans equally likely to fully train at least one good configuration? Give $3$ decimal places." }, 0.339, 0.01),
  num({ concept: "hyperparameters", slug: "pw-random-search-two-matter", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A model has $5$ hyperparameters, each searched over its own range. Only $2$ of them affect the score. A configuration is good when each of these $2$ lies in the best fifth of its range. Random search draws every hyperparameter uniformly and independently. What is the smallest number of trials that gives at least a $95\\%$ chance of trying a good configuration?" }, 74, 0.001),
  num({ concept: "ica", slug: "pw-uncorrelated-but-dependent", cognitive: "transfer", level: 6, seconds: 180,
    stem: "The sources $s_1$ and $s_2$ are independent, and each is $1$ or $-1$ with probability $\\frac{1}{2}$. Let $y_1 = \\frac{s_1 + s_2}{\\sqrt{2}}$ and $y_2 = \\frac{s_1 - s_2}{\\sqrt{2}}$. These are uncorrelated with variance $1$, so whitening cannot tell them from the sources. What is $\\operatorname{Cov}(y_1^2, y_2^2)$, which would be $0$ if $y_1$ and $y_2$ were independent?" }, -1, 0.01),
  num({ concept: "k-means-clustering", slug: "pw-outlier-takes-a-centroid", cognitive: "transfer", level: 7, seconds: 240,
    stem: "On a line, seven points sit at $0$, seven at $10$ and one outlier at $x > 10$. You want the $k = 2$ clustering with the lowest within-cluster sum of squares. Once $x$ is large enough, it gives the outlier a cluster of its own and merges the two real groups. Beyond which $x$ does this happen?" }, 30, 0.01),
  num({ concept: "loss-functions", slug: "pw-undo-the-log", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Repair bills are $1$, $10$ or $100$, each equally likely, and no input helps to tell which. A model is trained with squared loss on $\\log_{10}$ of the bill, and is flexible enough to reach the minimum. Its output $\\hat{z}$ is turned back into a bill as $10^{\\hat{z}}$. Over very many bills, how many times larger is the true total than the total of the predictions?" }, 3.7, 0.01),
  num({ concept: "mercers-theorem", slug: "pw-largest-subtracted-constant", cognitive: "transfer", level: 7, seconds: 150,
    stem: "For real numbers $x$ and $z$, let $k(x, z) = (xz + 2)^2 - c$. What is the largest $c$ for which $k$ is a valid kernel?" }, 4, 0.01),
  num({ concept: "ml-introduction", slug: "pw-perfect-rule-by-luck", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A team writes $1{,}024$ yes/no rules for predicting match winners and checks each rule on the same $10$ past matches. In truth every rule is a coin flip: each prediction is right with probability $\\frac{1}{2}$, independently of all the others. What is the probability that at least one rule gets all $10$ matches right? Give $2$ decimal places." }, 0.63, 0.01),
  num({ concept: "model-interpretability", slug: "pw-rare-sensor-credit", cognitive: "transfer", level: 6, seconds: 180,
    stem: "An alarm outputs $1$ only when sensors $A$ and $B$ both read $1$, and $0$ otherwise. The sensors are independent: $A$ reads $1$ half of the time and $B$ reads $1$ in $20\\%$ of cases. Right now both read $1$. The value of a set of known sensors is the alarm’s average output with the unknown sensors drawn at random. What is the Shapley value of $B$?" }, 0.6, 0.01),
  num({ concept: "momentum", slug: "pw-two-forms-one-drop", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Two versions of momentum with $\\beta = 0.9$ both start with $v = 0$. Version 1 updates $v \\leftarrow \\beta v + g$, then $w \\leftarrow w - \\eta v$. Version 2 updates $v \\leftarrow \\beta v + \\eta g$, then $w \\leftarrow w - v$. The gradient is always $g = 1$. After very many steps with $\\eta = 1$ the two move identically. Then $\\eta$ drops to $0.1$. How many times larger is the very next step of version 2 than that of version 1?" }, 9.1, 0.01),
  num({ concept: "multi-armed-bandits", slug: "pw-unlucky-arm-bias", cognitive: "transfer", level: 6, seconds: 180,
    stem: "Arm $B$ pays $1$ with probability $0.5$ and $0$ otherwise. A UCB learner pulls $B$ once. If it pays $0$, $B$’s upper bound falls below the other arm’s, and $B$ is not pulled again during the experiment. If it pays $1$, $B$ is pulled exactly once more. What is the expected value of $B$’s final sample mean? Give $3$ decimal places." }, 0.375, 0.01),
  num({ concept: "partial-dependence", slug: "pw-pdp-slope-from-mix", cognitive: "transfer", level: 7, seconds: 150,
    stem: "For a fixed model, every ICE curve in $x$ is a straight line whose slope depends only on a binary feature $z$. On a dataset where $50\\%$ of rows have $z = 1$, the PDP of $x$ has slope $1$. On a dataset where $25\\%$ of rows have $z = 1$, the PDP of $x$ is flat. What is the slope of the ICE curves of rows with $z = 0$?" }, -1, 0.01),
  num({ concept: "policy-gradients", slug: "pw-baseline-worth-episodes", cognitive: "apply", level: 7, seconds: 210,
    stem: "A one-step policy picks action $1$ with probability $\\sigma(\\theta) = 0.5$ and action $2$ otherwise, where $\\sigma$ is the logistic function. Action $1$ has mean reward $10$ and action $2$ has mean reward $12$; each reward also has independent noise with variance $4$. The gradient is estimated by the average of $(R - b)\\frac{d}{d\\theta}\\ln\\pi(a)$ over episodes. How many times as many episodes does $b = 0$ need as $b = 11$ to reach the same variance?" }, 31.25, 0.01),
  num({ concept: "precision-recall-curves", slug: "pw-more-negatives", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A test set ranks four cases, from highest score to lowest, as positive, negative, positive, negative. In real use there are three times as many negatives with the same scores, so replace each negative by three negatives tied at its score. ROC AUC does not change. What is the average precision now? (Average precision is the mean, over the positives, of the precision when each positive is reached.)" }, 0.7, 0.01),
  num({ concept: "probabilistic-pca", slug: "pw-shrunk-reconstruction", cognitive: "transfer", level: 6, seconds: 240,
    stem: "A sample covariance has eigenvalues $5$, $2$, $1.5$ and $0.5$. PPCA with $q = 2$ is fitted by maximum likelihood, giving $\\mathbf{W} = \\mathbf{U}_q(\\boldsymbol{\\Lambda}_q - \\sigma^2\\mathbf{I})^{1/2}$. A centred point $\\mathbf{x}$ has coordinate $4$ along the second eigenvector. Its posterior mean is $\\mathbf{m} = (\\mathbf{W}^\\top\\mathbf{W} + \\sigma^2\\mathbf{I})^{-1}\\mathbf{W}^\\top\\mathbf{x}$. PCA's reconstruction keeps the coordinate $4$. What coordinate does $\\mathbf{W}\\mathbf{m}$ have along that eigenvector?" }, 2, 0.01),
  num({ concept: "probability-calibration", slug: "pw-calibrated-but-costly", cognitive: "transfer", level: 6, seconds: 180,
    stem: "A model gives every patient in a clinic a risk of $0.3$, and it is perfectly calibrated: $30\\%$ of them are ill. Treating a patient costs $1$ and an untreated illness costs $5$. A second calibrated model splits the same patients into two equal halves, with risks $0.1$ and $0.5$. If the clinic always makes the cheaper choice, how much does the second model save per patient on average?" }, 0.25, 0.01),
  num({ concept: "qda", slug: "pw-far-side-boundary", cognitive: "transfer", level: 7, seconds: 180,
    stem: "One-dimensional QDA with equal priors has class $1$ as $\\mathcal{N}(0, 1)$ and class $2$ as $\\mathcal{N}(3, 4)$, where the second number is the variance. There are two boundary points, so values far to the left are assigned to class $2$ although its mean is on the right. What is the left boundary point? Give $2$ decimal places." }, -3.42, 0.01),
  num({ concept: "reinforcement-learning", slug: "pw-work-or-invest", cognitive: "transfer", level: 6, seconds: 210,
    stem: "In state $A$ an agent can work, which pays $3$ and leaves it in $A$, or invest, which pays $0$ and moves it to $B$. In $B$ the only action pays $9$ and returns it to $A$. The process never ends, and future rewards are discounted by $\\gamma$ per step. Starting in $A$, always investing beats always working only when $\\gamma$ is above what value?" }, 0.5, 0.01),
  num({ concept: "roc-curves", slug: "pw-mix-two-cutoffs", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A clinic may flag at most $20\\%$ of healthy people. At its high cut-off, a test flags $60\\%$ of the ill and $10\\%$ of the healthy. At its low cut-off, it flags $90\\%$ of the ill and $50\\%$ of the healthy. No other cut-off is available, but the clinic may choose the cut-off at random for each patient. What is the largest share of ill people it can flag on average? Give $3$ decimal places." }, 0.675, 0.005),
  num({ concept: "stochastic-gradient-descent", slug: "pw-clipping-moves-the-target", cognitive: "transfer", level: 8, seconds: 180,
    stem: "The losses are $\\frac{1}{2}(w - a_i)^2$ with $a_i = 1, 2, 3, 14$, so the average loss is smallest at $w = 5$. SGD picks one $i$ at random per step. To tame outliers, each gradient $w - a_i$ is clipped to the range $[-3, 3]$ before the step. With a very small step size, near which value does $w$ settle?" }, 3, 0.02),
  num({ concept: "supervised-vs-unsupervised-learning", slug: "pw-clusters-change-units", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Four customers, described by (visits, spend), sit at $(0, 0)$, $(0, 2)$, $(3, 0)$ and $(3, 2)$. The best split into $2$ clusters, by total within-cluster sum of squares, separates low visits from high visits. Nobody gave labels, so nothing says this is “the” answer. Now spend is rewritten in another unit, which multiplies every spend value by $c > 1$. Above which value of $c$ does the best split separate low spend from high spend instead?" }, 1.5, 0.01),
  num({ concept: "svm", slug: "pw-nearest-pair-trap", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A hard-margin linear SVM is trained on three points: $[4, 0]$ and $[0, 2]$ with $y = +1$, and $[0, 0]$ with $y = -1$. What is the full width of the margin, $\\frac{2}{\\|\\mathbf{w}\\|}$? Give $2$ decimal places." }, 1.79, 0.01),
  num({ concept: "svms-for-regression", slug: "pw-flattest-line-in-tube", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Linear SVR $f(x) = wx + b$ with $\\epsilon = 1$ is fitted to the points $(x, y) = (0, 0)$, $(2, 5)$ and $(6, 10)$. $C$ is so large that no point may lie outside the tube. What is $w$?" }, 1.5, 0.01),
  num({ concept: "xgboost", slug: "pw-lambda-rejects-split", cognitive: "transfer", level: 5, seconds: 210,
    stem: "XGBoost's split gain is $\\frac{1}{2}\\left[\\frac{G_L^{2}}{H_L + \\lambda} + \\frac{G_R^{2}}{H_R + \\lambda} - \\frac{(G_L + G_R)^{2}}{H_L + H_R + \\lambda}\\right] - \\gamma$. A split has $G_L = -6$, $G_R = -2$ and $H_L = H_R = 3$. Even with $\\gamma = 0$, a large $\\lambda$ makes its gain negative. Above which value of $\\lambda$ does this happen?" }, 2, 0.01),
];

const written: Item[] = [
  short({ concept: "argmax-vs-softmax", slug: "pw-scale-up-the-weights", cognitive: "explain", level: 8, seconds: 240,
    stem: "A linear softmax classifier gets every training example right: the true class always has the strictly largest score. You multiply all its weights and biases by $c > 1$. Show that its predictions do not change but its training cross-entropy falls. What does this suggest about reading a softmax output of $0.99$ as “$99\\%$ sure”?" }, [
    ["argmax", "All scores are multiplied by the same positive $c$, so their order, and the argmax, stay the same.", 2, true],
    ["loss", "Shows the loss falls: for example it is $\\ln\\left(1 + \\sum_j e^{-c m_j}\\right)$ with every gap $m_j > 0$, so each term shrinks as $c$ grows. Any valid argument that the true class gains probability counts.", 4, true],
    ["confidence", "Training rewards larger scores even when no prediction improves, so a high softmax value can reflect the size of the weights and need not match how often the model is right (it should be checked on held-out data).", 3, true],
  ]),
  short({ concept: "bias-variance-tradeoff", slug: "pw-measure-the-three-parts", cognitive: "transfer", level: 8, seconds: 240,
    stem: "A model has a mean squared error of $10$ on new cases. The measured target contains independent noise: when the same case is measured twice, the two values differ by a mean squared difference of $8$. When the model is trained on two separate training sets of the same size, its two predictions for a case differ by a mean squared difference of $10$. Estimate the noise, the variance and the squared bias. Would you spend money on more data of this kind or on a more flexible model?" }, [
    ["halve", "The difference of two independent copies has twice the variance, so the noise is $4$ and the variance is $5$.", 4, true],
    ["bias", "Squared bias is what remains: $10 - 4 - 5 = 1$.", 2, true],
    ["choice", "More training data, because variance is the largest part that can be reduced, while a more flexible model attacks only the small bias.", 3, true],
  ]),
  short({ concept: "confusion-matrices", slug: "pw-break-even-threshold-move", cognitive: "transfer", level: 6, seconds: 210,
    stem: "Clinic A has $100$ ill and $1{,}000$ healthy people. Moving from a strict to a loose threshold lowers the missed cases from $40$ to $10$ and raises the false alarms from $20$ to $140$. How many times more costly than a false alarm must a miss be for the move to pay? Clinic B has $50$ ill and $1{,}000$ healthy people, and the model has the same true and false positive rates there. What is the answer for B, and why does it differ?" }, [
    ["clinic-a", "At A the move saves $30$ misses and adds $120$ false alarms, so a miss must cost more than $4$ times as much.", 4, true],
    ["clinic-b", "At B it saves $15$ misses and still adds $120$ false alarms, so the ratio must exceed $8$.", 3, true],
    ["why", "Explains that the rates are the same but there are fewer ill people to find, so each case found costs more false alarms. Accept an argument with counts or with prevalence.", 3, true],
  ]),
  short({ concept: "decision-tree", slug: "pw-greedy-takes-the-decoy", cognitive: "transfer", level: 7, seconds: 210,
    stem: "Eight training examples contain each combination of the binary features $x_1$ and $x_2$ twice. The label is $y = 1$ exactly when $x_1 \\ne x_2$. A third binary feature $x_3$ equals $y$ in $6$ of the $8$ examples. A tree of depth at most $2$ is grown greedily, choosing at each node the split with the fewest training errors. Which feature does it split on first, and can it reach zero training errors? Could any tree of depth $2$?" }, [
    ["greedy-choice", "Greedy splits on $x_3$ first, because that leaves $2$ errors while $x_1$ or $x_2$ alone leaves $4$.", 3, true],
    ["greedy-fails", "The greedy tree cannot reach zero: after $x_3$, one more split in each branch uses only one of $x_1$ and $x_2$, and the label depends on both.", 3, true],
    ["better-tree", "A depth-$2$ tree with zero errors exists: split on $x_1$, then on $x_2$ in both branches (or the reverse).", 3, true],
  ]),
  short({ concept: "density-based-clustering", slug: "pw-border-becomes-bridge", cognitive: "transfer", level: 6, seconds: 210,
    stem: "DBSCAN runs with $\\varepsilon = 1$ and `minPts` $= 4$ (counting the point itself) on the $1$-D points $0, 0.5, 1, 2, 3, 3.5, 4$. Is the point at $2$ core, border or noise, and how many clusters are there? Then a second point arrives, also at $2$. What is the new number of clusters, and why?" }, [
    ["before", "The point at $2$ is a border point: only $1$, $2$ and $3$ lie within $\\varepsilon$, but $1$ and $3$ are core. There are two clusters.", 4, true],
    ["after", "There is now one cluster: the points at $2$ have $4$ points within $\\varepsilon$, so they are core and connect the core points $1$ and $3$. A border point cannot link clusters, but a core point can.", 5, true],
  ]),
  short({ concept: "feature-selection", slug: "pw-best-of-sixty-pipelines", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A team compares $60$ selection methods and feature-set sizes. Selection is correctly refitted inside every cross-validation fold. The lowest cross-validated error is $21\\%$, and the team reports it as the expected error. On a large fresh sample from the same population the error is $27\\%$. There is no bug. What went wrong, and how should the team have estimated the error?" }, [
    ["winner", "The $21\\%$ is the smallest of $60$ noisy estimates. Choosing the pipeline by that number favours the one that got lucky on these folds, so the minimum is optimistic even though each selection step was done correctly.", 4, true],
    ["outer", "Evaluate the whole procedure, including the choice among the $60$, on data that did not take part in the choice: nested cross-validation or an untouched test set.", 4, true],
  ]),
  short({ concept: "hinge-loss", slug: "pw-duplicate-every-point", cognitive: "explain", level: 7, seconds: 240,
    stem: "A soft-margin SVM minimises $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum_i\\max(0, 1 - y_i(\\mathbf{w}^\\top\\mathbf{x}_i + b))$. Every training point is now duplicated and $C$ stays the same. Which change of $C$ on the original data would have the same effect? Show that a solution with zero total hinge loss stays optimal after the duplication." }, [
    ["double", "Each loss term appears twice, so the effect is the same as replacing $C$ by $2C$", 3, true],
    ["zero", "With zero hinge loss at the old solution, its objective is $\\frac{1}{2}\\|\\mathbf{w}^*\\|^2$ both before and after. Any other $(\\mathbf{w}, b)$ has a new objective at least as large as its old one, which was already at least $\\frac{1}{2}\\|\\mathbf{w}^*\\|^2$. Accept any valid argument, e.g. via the dual variables", 5, true],
  ]),
  short({ concept: "kernel", slug: "pw-dropped-root-two", cognitive: "transfer", level: 7, seconds: 240,
    stem: "For real numbers, $k(x, z) = (xz + 1)^2$ equals $\\phi(x) \\cdot \\phi(z)$ with $\\phi(x) = [1, \\sqrt{2}x, x^2]$. A student uses $\\psi(x) = [1, x, x^2]$ instead, saying that $\\sqrt{2}$ only rescales one feature. Compare $\\psi(1) \\cdot \\psi(2)$ with $k(1, 2)$. Then explain whether fitting $f(x) = \\mathbf{w} \\cdot \\psi(x)$ with a penalty on $\\|\\mathbf{w}\\|^2$ gives the same $f$ as using $\\phi$." }, [
    ["numbers", "Finds $\\psi(1) \\cdot \\psi(2) = 7$ and $k(1, 2) = 9$, so the two maps give different kernels.", 3, true],
    ["penalty", "Says the fitted $f$ is generally different, because the same coefficient of $x$ costs a different penalty: a slope $b$ needs weight $b$ under $\\psi$ but only $\\frac{b}{\\sqrt{2}}$ under $\\phi$. Arguing that penalised fits depend on the kernel, which has changed, also counts.", 5, true],
    ["same-functions", "Bonus: notes that both maps can represent the same functions, all quadratics, so without a penalty the choice would not matter.", 2],
  ]),
  short({ concept: "markov-decision-processes", slug: "pw-add-constant-reward", cognitive: "explain", level: 7, seconds: 240,
    stem: "Every reward in a finite MDP with $\\gamma < 1$ is increased by $1$. Show that the optimal policy stays optimal if the task continues forever. Then explain, with an example, why it can change if episodes end at a goal state, after which all rewards are $0$." }, [
    ["continuing", "In the continuing task every policy’s value rises by the same constant $\\sum_t\\gamma^t = \\frac{1}{1 - \\gamma}$, so the ranking of policies is unchanged", 4, true],
    ["episodic", "With termination after $T$ steps the gain is $\\frac{1 - \\gamma^T}{1 - \\gamma}$, which grows with $T$, so longer episodes gain more", 4, true],
    ["example", "Gives a valid example, e.g. reward $-0.5$ per step until the goal becomes $+0.5$, so the agent now avoids the goal", 3, true],
  ]),
  short({ concept: "mini-batch-sgd", slug: "pw-when-linear-scaling-fails", cognitive: "explain", level: 7, seconds: 210,
    stem: "The linear scaling rule says: if the batch is $k$ times larger, make the learning rate $k$ times larger. Compare $k$ small-batch SGD steps with one large-batch step on the same examples. What must be true for the two to end in nearly the same place? Describe one situation in which the rule breaks down." }, [
    ["assumption", "The gradients must hardly change during the $k$ small steps: then the small steps add up to $\\eta$ times the sum of $k$ batch gradients, which equals one step of size $k\\eta$ along their average.", 4, true],
    ["breaks", "Gives one valid failure, for example $k\\eta$ exceeding the stability limit set by the curvature, the start of training when gradients change quickly (hence warm-up), or a batch so large that the noise is already negligible.", 3, true],
  ]),
  short({ concept: "multiclass-classification", slug: "pw-middle-class-on-a-line", cognitive: "transfer", level: 7, seconds: 240,
    stem: "Fish are sorted into short, medium and long by length $x$ in cm. Medium means $10 < x < 20$. Every score must be a straight line in $x$. One-vs-rest trains a medium-vs-rest classifier that says “medium” when its score is positive. Why can this classifier not work well? Then give three straight-line scores for which a softmax model predicts medium exactly when $10 < x < 20$." }, [
    ["one-cut", "A straight line crosses zero at most once, so it is positive on one side of a single cut. Medium has other fish on both sides, so one cut cannot isolate it.", 4, true],
    ["scores", "Gives three linear scores where medium is the largest exactly on $10 < x < 20$, for example short $10 - x$, medium $0$, long $x - 20$. Accept any valid triple, such as one with a common line added to all three.", 5, true],
    ["compare", "Bonus: explains that softmax compares scores with each other, so medium can win in the middle although its own score never peaks there.", 2],
  ]),
  short({ concept: "multidimensional-scaling", slug: "pw-triangle-rule-not-enough", cognitive: "transfer", level: 8, seconds: 210,
    stem: "Object C is at distance $1$ from each of three objects P, Q and R. The distances between P, Q and R are all $2$. A student says: “Every triangle inequality holds, so classical MDS will reproduce all six distances exactly if I keep enough dimensions.” Is the student right? Justify your answer." }, [
    ["verdict", "Says the student is wrong: no set of points in any number of dimensions has these distances, although every triangle inequality holds.", 3, true],
    ["argument", "Gives a valid reason. For example, $1 + 1 = 2$ forces C to be the midpoint of PQ and of PR, so Q and R would coincide, but they are $2$ apart. Showing that $\\mathbf{B}$ has a negative eigenvalue also counts.", 5, true],
  ]),
  short({ concept: "nested-cross-validation", slug: "pw-random-labels", cognitive: "transfer", level: 7, seconds: 210,
    stem: "A dataset has $60$ rows, $5{,}000$ features and labels that are fair coin flips. A team first keeps the $20$ features most correlated with the label across all $60$ rows. It then runs a correct nested cross-validation on those $20$ features and reports $85\\%$ accuracy. What accuracy should it expect on new data, why did nested cross-validation not reveal this, and how should the procedure change?" }, [
    ["true-accuracy", "About $50\\%$, because the labels are random.", 2, true],
    ["leak-outside-the-loops", "The features were chosen using every row, including each outer test fold’s labels, so chance correlations also hold in the test folds. Nesting protects only steps inside the loops.", 4, true],
    ["fix", "Repeat the feature selection inside the training part of each fold, without the held-out rows.", 3, true],
  ]),
  short({ concept: "overfitting-underfitting", slug: "pw-memorised-label-noise", cognitive: "transfer", level: 7, seconds: 240,
    stem: "There are two classes. Every label in a data set, in training and in testing, is wrong with probability $0.1$, independently. The true class depends smoothly on the features. A tree stores every training row and gives a new point the label of a very close row, which has the same true class. What error rate do you expect on test labels? Will ten times more rows lower it much? What change to the tree would help, and why?" }, [
    ["error", "About $18\\%$: the prediction misses when exactly one of the two labels (stored row, test point) is wrong, $2 \\times 0.1 \\times 0.9$.", 4, true],
    ["more-rows", "More rows barely help, because each prediction still copies one noisy label, however close the row is.", 3, true],
    ["averaging", "Averaging or voting over several rows helps, for example larger leaves, pruning or many averaged trees: wrong labels are outvoted, and the error can fall towards $10\\%$. Accept any change that stops single labels being copied.", 3, true],
  ]),
  short({ concept: "pca", slug: "pw-reconstruction-fills-in", cognitive: "transfer", level: 6, seconds: 240,
    stem: "PCA is fitted to the four points $[12, 21]$, $[11, 22]$, $[8, 19]$ and $[9, 18]$, and only the first component is kept. The new point $[14, 20]$ is projected and reconstructed. What is the reconstruction, and why does its second coordinate differ from $20$ even though $20$ is exactly the training mean of that feature?" }, [
    ["reconstruction", "Reaches $[12, 22]$: the mean is $[10, 20]$, PC1 is along $[1, 1]$, and the centred point $[4, 0]$ projects to $[2, 2]$ before the mean is added back.", 4, true],
    ["why", "Explains that the reconstruction must lie on the PC1 line, along which both features rise together, so a high first feature brings an above-average second one.", 4, true],
  ]),
  short({ concept: "performative-prediction", slug: "pw-stable-no-optimum", cognitive: "transfer", level: 8, seconds: 240,
    stem: "Deploying $\\theta$ makes $Z$ have mean $1 + 0.6\\theta$. The loss is $\\ell(z; \\theta) = -\\theta z + \\frac{\\theta^{2}}{2}$. Show that repeated retraining from $\\theta = 0$ converges, and find its limit. Then derive the performative risk $\\text{PR}(\\theta)$ and show that it has no minimum. Why does retraining not notice this?" }, [
    ["retraining-converges", "Retraining gives $\\theta_{t+1} = 1 + 0.6\\theta_t$. Since $0.6 < 1$ it converges, and its limit is $\\theta = 2.5$.", 3, true],
    ["risk-has-no-minimum", "$\\text{PR}(\\theta) = -\\theta(1 + 0.6\\theta) + \\frac{\\theta^{2}}{2} = -\\theta - 0.1\\theta^{2}$, which falls without limit as $\\theta$ grows.", 4, true],
    ["why-not-noticed", "Each retraining step treats the current data as fixed, so it ignores how changing the model would change the data.", 3, true],
  ]),
  short({ concept: "permutation-importance", slug: "pw-used-but-zero-importance", cognitive: "transfer", level: 7, seconds: 240,
    stem: "In the data, $y = 2x_1 + \\varepsilon$, where $x_1$, $x_2$ and $\\varepsilon$ are independent with mean $0$ and variance $1$. An overfitted model predicts $\\hat{y} = 2x_1 + x_2$. What is the expected permutation importance of $x_2$, measured as the rise in test MSE? A colleague concludes that the model ignores $x_2$ and that $x_2$ does no harm. Is either conclusion right?" }, [
    ["zero", "The importance is $0$: the MSE is $1 + 1 = 2$ both before and after shuffling, because $x_2$ is independent of $y$ and $x_1$ either way", 4, true],
    ["uses", "The model does use $x_2$: its coefficient is $1$, so predictions change with $x_2$", 3, true],
    ["harm", "$x_2$ does harm: it adds its variance to the error, and without it (e.g. fixed at its mean) the MSE would be $1$", 3, true],
  ]),
  short({ concept: "pruning-trees", slug: "pw-alpha-and-counted-errors", cognitive: "transfer", level: 7, seconds: 210,
    stem: "A team prunes a tree by minimising $R(T) + \\alpha|T|$, where $R(T)$ is the number of misclassified training examples, not the error rate. With $2{,}000$ examples they chose $\\alpha = 3$. They now have $20{,}000$ examples from the same source and keep $\\alpha = 3$. How does this change the strength of the pruning, and what would you do?" }, [
    ["weaker", "The pruning becomes weaker and tends to leave a larger tree: error counts grow about tenfold while the cost per leaf stays at $3$, so a leaf now has to remove a much smaller share of the errors.", 5, true],
    ["remedy", "Gives a remedy that works. Any one is enough: choose $\\alpha$ again by cross-validation or on validation data; multiply $\\alpha$ by about $10$; or use the error rate for $R(T)$ with $\\alpha$ rescaled to about $\\frac{3}{2000} = 0.0015$ or chosen again. Using the error rate while keeping $\\alpha = 3$ earns no credit, because it prunes to the root.", 3, true],
  ]),
  short({ concept: "q-learning", slug: "pw-time-limit-not-terminal", cognitive: "transfer", level: 6, seconds: 210,
    stem: "A task never ends by itself: every step earns $1$, and $\\gamma = 0.99$. To save time, training episodes are cut off after $200$ steps and the environment is reset. The code treats the last transition as terminal and uses the target $r$. What does this do to the learned $Q$-values, and what should the target be?" }, [
    ["bias", "The values are too low: the target $r = 1$ ignores all future reward (the true value is $100$), and bootstrapping spreads this error to earlier states", 4, true],
    ["target", "Use the usual target $r + \\gamma\\max_{a^{\\prime}}Q(s^{\\prime}, a^{\\prime})$ at the cut-off, because the next state is not terminal", 4, true],
  ]),
  short({ concept: "rademacher-complexity", slug: "pw-copy-every-example", cognitive: "transfer", level: 8, seconds: 240,
    stem: "For linear functions with $\\|\\mathbf{w}\\| \\le B$ on a sample with $\\|\\mathbf{x}_i\\| \\le X$, the empirical Rademacher complexity satisfies $\\hat{R} \\le \\frac{BX}{\\sqrt{n}}$. A team has $n$ independent examples, adds an exact copy of each, and now computes $\\frac{BX}{\\sqrt{2n}}$. Is this inequality true for the enlarged sample? Can the team claim a tighter bound on true performance? Explain both answers." }, [
    ["true", "Yes: the sample is held fixed and only the random signs must be independent, so the inequality holds for any $2n$ points, repeated or not.", 4, true],
    ["no", "No: going from $\\hat{R}$ to true performance (symmetrization and concentration) needs independent examples, and copies are not independent. The copies carry no new information, so the honest bound still uses $n$.", 4, true],
  ]),
  short({ concept: "random-forests", slug: "pw-oob-repeated-patients", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A random forest classifies tumours from $10{,}000$ scans: $200$ patients with $50$ near-identical scans each. Each tree bootstraps the scans. The out-of-bag error is $2\\%$, but the error on new patients is $30\\%$. Explain why the out-of-bag error is so low, and how you would change the procedure to get an honest estimate." }, [
    ["siblings-in-bag", "A scan that is out-of-bag for a tree almost surely has near-copies from the same patient in that tree's bootstrap sample, so the tree can recognise the patient. The out-of-bag scans are not independent of the training data.", 4, true],
    ["patient-level", "Resample or hold out whole patients: bootstrap by patient and count a patient as out-of-bag only when none of their scans was drawn, or use grouped cross-validation or a test set of new patients.", 4, true],
  ]),
  short({ concept: "sensitivity-analysis", slug: "pw-two-studies-two-rankings", cognitive: "transfer", level: 6, seconds: 210,
    stem: "A cost model is $y = 2x_1 + x_2$ with independent inputs. Study one gives both inputs a standard deviation of $1$ and finds that $x_1$ causes $80\\%$ of the variance of $y$. Study two keeps this formula but gives $x_2$ a standard deviation of $4$. What share does $x_1$ cause there? How can both studies be right? You can pay to measure one input more precisely. How should you decide which one?" }, [
    ["share", "In study two the share is $\\frac{4}{4 + 16} = 20\\%$.", 3, true],
    ["both-right", "Variance shares depend on the spread assumed for the inputs as well as on the coefficients. The model is the same, but the assumed uncertainty is different.", 4, true],
    ["decision", "Use the spread that the inputs really have in your own situation, and measure the input with the larger contribution: $x_2$ if its spread is really $4$, or $x_1$ if both spreads are $1$. Accept equivalent reasoning that also weighs measuring costs.", 3, true],
  ]),
  short({ concept: "stacking", slug: "pw-leave-one-out-mean", cognitive: "transfer", level: 8, seconds: 240,
    stem: "Three training rows have targets $1$, $2$ and $6$. The only base model ignores the features and predicts the mean target of its training rows. Its out-of-fold predictions are made by leaving out one row at a time. Show that a linear meta-model can fit all three targets exactly from these predictions. The base model is then refitted on all three rows. What does the stack predict for a new row, and what does this say about the perfect fit?" }, [
    ["exact-fit", "The out-of-fold predictions $p$ are $4$, $3.5$ and $1.5$, and $y = 9 - 2p$ gives $1$, $2$ and $6$ exactly.", 4, true],
    ["new-row", "The refitted base model always predicts $3$, so the stack predicts $9 - 2 \\cdot 3 = 3$, the plain mean, for every new row.", 3, true],
    ["no-skill", "The perfect fit shows no real skill: each left-out mean reveals its own row’s target, and that information does not exist for a new row.", 3, true],
  ]),
  short({ concept: "svd-for-clustering", slug: "pw-centring-changes-groups", cognitive: "explain", level: 7, seconds: 240,
    stem: "A data matrix has rows $[5, 2]$, $[5, -2]$, $[7, 2]$ and $[7, -2]$. You keep only the top right singular vector and run $k$-means with $k = 2$. A colleague skips centring, saying that “a shift cannot change the clusters”. Which groups do you get with and without centring, and what is wrong with the colleague's argument?" }, [
    ["groups", "Without centring the top direction is $[1, 0]$ and the rows split by the first coordinate ($5$ against $7$). With centring it is $[0, 1]$ and they split by the sign of the second coordinate.", 4, true],
    ["argument", "A shift leaves the distances between rows unchanged, but it changes the singular vectors: without centring, the top one mainly points towards the mean. So truncation discards a different direction.", 4, true],
  ]),
  short({ concept: "t-sne", slug: "pw-clumps-across-runs", cognitive: "transfer", level: 7, seconds: 240,
    stem: "You run t-SNE on $300$ rows with three seeds at each of the perplexities $5$, $30$ and $100$. At $5$ you see about $20$ small clumps, but different rows share a clump in each run. At $30$ and $100$ you always see the same two islands with the same members, and the gap between them varies a lot. What would you report about the clumps, the islands and the gap, and what would you check before calling the islands real groups?" }, [
    ["clumps-gap", "The clumps are not supported, since their membership does not repeat and low perplexity can break up data without structure. The size of the gap is not meaningful either.", 4, true],
    ["islands", "The islands are the stable finding, because the same rows stay together across seeds and perplexities. This is evidence to test, not proof.", 3, true],
    ["check", "Names a check outside the map, such as clustering or comparing distances in the original space, known labels or variables, or repeating it on new or resampled data.", 3, true],
  ]),
];

export const mlRound2PanelItems: Item[] = [...choice, ...numeric, ...written].map((item) => ({
  ...item,
  status: "shadow",
}));
