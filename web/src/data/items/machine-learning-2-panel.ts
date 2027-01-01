import type { Item, SourceRef } from "../../lib/assessment/types";
import { makeBuilders } from "./authoring";

/**
 * Questions written for the Machine Learning (second half) lessons during the simulated panel
 * review (reports/other-courses-panel.md): two per lesson, each filling a gap
 * that the panel's answers, tickets and forum posts exposed, and each accepted
 * by at least two of three simulated students who answered it blind.
 *
 * They enter as "shadow": served and calibrated, but not counted towards the
 * learner's bar until enough people have answered them (see itemCalibration.ts).
 */
const AUTHORED: SourceRef = {
  id: "mathlingo-authored-machine-learning-2-panel",
  tier: "generated",
  title: "Mathlingo authored item (Machine Learning (second half), panel review)",
};

const { mcq, short, num } = makeBuilders(AUTHORED);

const choice: Item[] = [
  mcq({ concept: "anomaly-detection", slug: "pw-dense-and-sparse-machines", cognitive: "apply", level: 6, seconds: 120,
    stem: "Machine $1$ gives $50$ readings spaced $0.1$ apart, from $0$ to $4.9$. Machine $2$ gives $50$ readings spaced $2$ apart, from $20$ to $118$. One more reading sits at $6$. Rule $1$ flags a point whose nearest neighbour is more than $3$ away. Rule $2$, like LOF, flags a point whose average distance to its $3$ nearest neighbours is over $3$ times the average of that same quantity for those neighbours. Who flags the reading at $6$?" }, "Rule $2$ only: $1.1$ is a small gap overall but large next to machine $1$’s spacing", [
    ["Rule $1$ only: the reading at $6$ lies outside the range of both machines", "pw-dense-and-sparse-machines-m1", "Its nearest neighbour is at 4.9, only 1.1 away, so a cut-off of 3 misses it.", "anomaly-detection"],
    ["Both rules: a point that is far from its local group is far from everything", "pw-dense-and-sparse-machines-m2", "Far relative to a dense group can still be close in absolute terms; 1.1 is under 3.", "clustering-methods"],
    ["Neither rule: machine $2$’s normal readings are further apart than $1.1$", "pw-dense-and-sparse-machines-m3", "Rule 2 compares the point with its own neighbours, which belong to machine 1, not machine 2.", "anomaly-detection"],
  ]),
  mcq({ concept: "anomaly-detection", slug: "pw-where-to-stop-reviewing", cognitive: "apply", level: 5.5, seconds: 120,
    stem: "A detector’s daily alerts fall into score bands: $10$ alerts at $0.9$ or above ($8$ real faults), $30$ from $0.8$ to $0.9$ ($6$ real), $100$ from $0.7$ to $0.8$ ($5$ real) and $400$ from $0.6$ to $0.7$ ($4$ real). Checking an alert costs $\\$10$ and a missed fault costs $\\$300$. Which threshold gives the lowest total cost?" }, "$0.7$", [
    ["$0.9$", "pw-where-to-stop-reviewing-m1", "Keeps the threshold with the highest precision and ignores the cost of missed faults.", "class-imbalance"],
    ["$0.8$", "pw-where-to-stop-reviewing-m2", "Stops because only 5% of the next band is real, yet that band costs 1,000 and saves 1,500.", "anomaly-detection"],
    ["$0.6$", "pw-where-to-stop-reviewing-m3", "Sees that all alerts together save more than they cost, but the last band alone costs 4,000 to save 1,200.", "anomaly-detection"],
  ]),
  mcq({ concept: "bellman-equations", slug: "pw-bogus-greedy-contraction", cognitive: "transfer", level: 6, seconds: 210,
    stem: "For any $V$, let $\\pi_V$ be its greedy policy and $G(V) = V^{\\pi_V}$ the exact value of that policy. Someone argues: “Since $\\pi_V$ is greedy, $G(V) = TV$, where $T$ is the Bellman optimality operator. $T$ is a $\\gamma$-contraction in the sup norm, so $G$ is too.” Where is the flaw?" }, "$TV$ is one backup of $V$ under $\\pi_V$, not the full value of $\\pi_V$", [
    ["$T$ is a $\\gamma$-contraction only when the transitions are deterministic", "pw-bogus-greedy-contraction-m1", "The contraction proof averages over next states, so it holds for any transition probabilities.", "bellman-equations"],
    ["$T$ contains a maximum, so it is not a contraction in the sup norm", "pw-bogus-greedy-contraction-m2", "The maximum is non-expansive in the sup norm, so $T$ is still a $\\gamma$-contraction.", "bellman-equations"],
    ["$\\pi_V$ is greedy only if $V = V^*$, so $TV$ is not defined for other $V$", "pw-bogus-greedy-contraction-m3", "Every $V$ has a greedy policy, and $TV$ is defined for every $V$; only its optimality needs $V^*$.", "bellman-equations"],
  ]),
  mcq({ concept: "bellman-equations", slug: "pw-two-sweeps-with-choice", cognitive: "apply", level: 5, seconds: 150,
    stem: "In state $s_1$ you can stay (reward $1$) or move to $s_2$ (reward $0$). In $s_2$ you can stay (reward $2$) or move to $s_1$ (reward $3$). With $\\gamma = 0.9$ and $V_0 = 0$, run two sweeps of value iteration, where each sweep uses only values from the previous one. What are $V_2(s_1)$ and $V_2(s_2)$?" }, "$2.7$ and $4.7$", [
    ["$1.9$ and $3.9$", "pw-two-sweeps-with-choice-m1", "Keeps the actions that were best in the first sweep instead of maximising again.", "bellman-equations"],
    ["$3.51$ and $6.16$", "pw-two-sweeps-with-choice-m2", "Updates in place, using $V(s_1)$ from the same sweep when computing $V(s_2)$.", "bellman-equations"],
    ["$3$ and $5$", "pw-two-sweeps-with-choice-m3", "Forgets to discount the next state's value.", "bellman-equations"],
  ]),
  mcq({ concept: "class-imbalance", slug: "pw-break-even-cost", cognitive: "apply", level: 5, seconds: 90,
    stem: "On the same test data, threshold $A$ misses $30$ frauds and raises $200$ false alarms. Threshold $B$ misses $12$ frauds and raises $900$ false alarms. Each false alarm costs $1$. Roughly how much must a missed fraud cost before $B$ becomes the cheaper choice?" }, "More than about $39$", [
    ["More than about $7$", "pw-break-even-cost-m1", "Uses only threshold A’s ratio of false alarms to misses, 200/30.", "class-imbalance"],
    ["More than about $23$", "pw-break-even-cost-m2", "Divides the 700 extra false alarms by A’s 30 misses, although B still misses 12 of them.", "confusion-matrices"],
    ["More than about $75$", "pw-break-even-cost-m3", "Divides B’s own false alarms by its own misses instead of comparing the changes between thresholds.", "class-imbalance"],
  ]),
  mcq({ concept: "clustering-methods", slug: "pw-linkage-changes-groups", cognitive: "apply", level: 5, seconds: 120,
    stem: "The $1$-D points $0$, $2$, $5$ and $9$ are clustered agglomeratively, and the dendrogram is cut to leave two clusters. What do single linkage and complete linkage give?" }, "Single gives $\\lbrace 0, 2, 5 \\rbrace$ and $\\lbrace 9 \\rbrace$; complete gives $\\lbrace 0, 2 \\rbrace$ and $\\lbrace 5, 9 \\rbrace$", [
    ["Both give $\\lbrace 0, 2, 5 \\rbrace$ and $\\lbrace 9 \\rbrace$", "pw-linkage-changes-groups-m1", "Under complete linkage, joining $5$ to the first pair costs $5$, more than the $4$ for joining $5$ and $9$.", "clustering-methods"],
    ["Both give $\\lbrace 0, 2 \\rbrace$ and $\\lbrace 5, 9 \\rbrace$", "pw-linkage-changes-groups-m2", "Under single linkage, $5$ is only $3$ from the first pair, closer than its distance of $4$ to $9$.", "clustering-methods"],
    ["Single gives $\\lbrace 0, 2 \\rbrace$ and $\\lbrace 5, 9 \\rbrace$; complete gives $\\lbrace 0, 2, 5 \\rbrace$ and $\\lbrace 9 \\rbrace$", "pw-linkage-changes-groups-m3", "This swaps the rules: single linkage uses the closest pair and complete linkage the farthest.", "clustering-methods"],
  ]),
  mcq({ concept: "cosine-similarity", slug: "pw-rank-before-after", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "A query is $[2, 1]$ and three documents are $A = [8, 4]$, $B = [2, 2]$ and $C = [1, 2]$. They are ranked from nearest to farthest by Euclidean distance, first on the raw vectors, then after scaling every vector to unit length. What are the two rankings?" }, "Raw $B, C, A$; then $A, B, C$, since only the angle is left", [
    ["Raw $B, C, A$; then $B, C, A$, since scaling keeps the order", "pw-rank-before-after-m1", "Treats normalising as one common scale factor, but each vector is divided by its own length.", "cosine-similarity"],
    ["Raw $A, B, C$; then $A, B, C$, since $A$ is parallel to the query", "pw-rank-before-after-m2", "Ranks the raw vectors by angle, but raw Euclidean distance also depends on length.", "cosine-similarity"],
    ["Raw $B, C, A$; then $C, B, A$, since larger cosines go last", "pw-rank-before-after-m3", "Reads cosine as a distance: a larger cosine means a smaller distance.", "cosine-similarity"],
  ]),
  mcq({ concept: "density-based-clustering", slug: "pw-label-border-noise", cognitive: "apply", level: 4, seconds: 150,
    stem: "DBSCAN runs with $\\varepsilon = 1.5$ and `minPts` $= 4$ (counting the point itself) on $A = [0, 0]$, $B = [1, 0]$, $C = [0, 1]$, $D = [1, 1]$, $E = [2, 1]$, $F = [3, 1]$, $G = [4, 1]$ and $H = [8, 8]$. Which labelling is right?" }, "$F$ is border, $G$ and $H$ are noise, the rest are core", [
    ["$F$ and $G$ are border, $H$ is noise, the rest are core", "pw-label-border-noise-m1", "Lets a border point pass membership on: $G$ is near $F$, but $F$ is not core.", "density-based-clustering"],
    ["$A$, $C$, $E$ are border, $F$, $G$, $H$ are noise, $B$, $D$ are core", "pw-label-border-noise-m2", "Leaves the point itself out of its own neighbour count.", "density-based-clustering"],
    ["$F$, $G$ and $H$ are noise, the rest are core", "pw-label-border-noise-m3", "Calls every non-core point noise, forgetting that $F$ lies within $\\varepsilon$ of a core point.", "density-based-clustering"],
  ]),
  mcq({ concept: "distance-metrics", slug: "pw-neighbour-flips", cognitive: "apply", level: 5, seconds: 120,
    stem: "A query sits at the origin. The candidates are $P = [3, 3]$, $Q = [0, 4.5]$ and $R = [4, 1]$. Which is the nearest neighbour under Manhattan, Euclidean and Chebyshev distance, in that order?" }, "$Q$, $R$, $P$", [
    ["$P$, $R$, $Q$", "pw-neighbour-flips-m1", "Swaps Manhattan (sum of differences) with Chebyshev (largest difference).", "distance-metrics"],
    ["$Q$, $R$, $Q$", "pw-neighbour-flips-m2", "Takes the smallest coordinate difference for Chebyshev instead of the largest.", "distance-metrics"],
    ["$Q$, $Q$, $P$", "pw-neighbour-flips-m3", "Assumes Euclidean distance must rank points as Manhattan distance does.", "distance-metrics"],
  ]),
  mcq({ concept: "distribution-shift", slug: "pw-name-the-shift-table", cognitive: "transfer", level: 6, seconds: 120,
    stem: "In a loan model’s training data, $800$ urban customers defaulted at $10\\%$ and $200$ rural customers at $30\\%$. In deployment there are $500$ urban customers defaulting at $10\\%$ and $500$ rural customers at $30\\%$. The overall default rate rose from $14\\%$ to $20\\%$. Region is the model’s only input. Which shift is this?" }, "Covariate shift: the mix of regions changed, but each region’s rate did not", [
    ["Concept drift: customers now default more often than the model learned", "pw-name-the-shift-table-m1", "Within each region the default rate is unchanged, so the link from input to label is the same.", "distribution-shift"],
    ["Label shift: the overall default rate changed, so the class prior moved", "pw-name-the-shift-table-m2", "Label shift also needs the regions among defaulters to stay the same, but the rural share goes from 43% to 75%.", "distribution-shift"],
    ["No shift: both regions keep the default rates seen in the training data", "pw-name-the-shift-table-m3", "The inputs are distributed differently, which is a shift even when each region’s rate is fixed.", "distribution-shift"],
  ]),
  mcq({ concept: "ensemble-methods", slug: "pw-vote-with-a-twin", cognitive: "transfer", level: 3, seconds: 90,
    stem: "Three binary classifiers are each correct $80\\%$ of the time. The first two always make exactly the same predictions, and the third errs independently of them. What is the accuracy of their majority vote?" }, "$0.8$, because the identical pair always decides the vote", [
    ["$0.896$, because at least two of the three must be correct", "pw-vote-with-a-twin-m1", "This binomial value needs all three errors to be independent, but two of them are identical.", "ensemble-methods"],
    ["$0.64$, because the pair and the third must both be correct", "pw-vote-with-a-twin-m2", "A majority needs only two votes, and the identical pair already supplies them.", "ensemble-methods"],
    ["$0.96$, because the pair or the third must be correct", "pw-vote-with-a-twin-m3", "When the pair is wrong, the third classifier is outvoted even if it is correct.", "ensemble-methods"],
  ]),
  mcq({ concept: "feature-scaling", slug: "pw-nearest-patient-flips", cognitive: "apply", level: 4.5, seconds: 120,
    stem: "A new patient has age $50$ and creatinine $1.0$. Patient P has age $52$ and creatinine $3.0$; patient Q has age $60$ and creatinine $1.1$. In the training data the standard deviations are $10$ for age and $0.5$ for creatinine. Using Euclidean distance, who is nearest before and after standardising?" }, "P before and Q after", [
    ["P before and P after", "pw-nearest-patient-flips-m1", "After scaling, the creatinine gap to P is $4$ standard deviations, which outweighs everything else.", "feature-scaling"],
    ["Q before and P after", "pw-nearest-patient-flips-m2", "This reverses the effect: in raw units the $10$-year age gap makes Q the farther one.", "feature-scaling"],
    ["Q before and Q after", "pw-nearest-patient-flips-m3", "In raw units the age gap of $10$ to Q is much larger than either gap to P.", "feature-scaling"],
  ]),
  mcq({ concept: "feature-selection", slug: "pw-best-of-many-noise", cognitive: "transfer", level: 5, seconds: 120,
    stem: "If $p$ features are pure noise, the largest sample correlation with the target among $n$ rows is typically about $\\sqrt{\\frac{2\\ln p}{n - 1}}$. Study $1$ tests $5{,}000$ features on $50$ rows and its best correlation is $0.50$. Study $2$ tests $20$ features on $401$ rows and its best is $0.25$. Which result is evidence of a real signal?" }, "Only study $2$: its best beats its noise level, and study $1$’s does not", [
    ["Only study $1$: a correlation of $0.50$ is twice as strong as $0.25$", "pw-best-of-many-noise-m1", "Compares raw sizes and ignores that the best of 5,000 noise features on 50 rows reaches about 0.59.", "feature-selection"],
    ["Neither study: the best of many features is always just noise", "pw-best-of-many-noise-m2", "Selection inflates the maximum but 0.25 is about twice the noise level of 0.12 in study 2.", "feature-selection"],
    ["Both studies: each best correlation is well above its noise level", "pw-best-of-many-noise-m3", "Assumes noise stays near zero, without computing the maximum for study 1.", "feature-selection"],
  ]),
  mcq({ concept: "gradient-boosting", slug: "pw-step-size-limit", cognitive: "transfer", level: 5, seconds: 120,
    stem: "In gradient boosting with squared loss, a leaf holds $n$ points whose residuals have mean $\\bar{r} \\neq 0$. The tree predicts $\\bar{r}$ there, and we add $\\nu\\bar{r}$ to the current predictions. For which learning rates $\\nu > 0$ does the leaf's training squared error go down?" }, "Exactly $\\nu < 2$, since the error changes by $n\\bar{r}^2(\\nu^2 - 2\\nu)$", [
    ["Every $\\nu > 0$, since the tree is fitted to the residuals", "pw-step-size-limit-m1", "A good direction is not enough: a step that is too long overshoots and raises the loss.", "gradient-descent"],
    ["Only $\\nu \\leq 1$, since any larger step passes the minimum", "pw-step-size-limit-m2", "Past the minimum at $\\nu = 1$ the error rises, but stays below its starting value until $\\nu = 2$.", "gradient-boosting"],
    ["Only $\\nu < |\\bar{r}|$, since the step must not exceed the residual", "pw-step-size-limit-m3", "The step is already proportional to $\\bar{r}$, so the limit on $\\nu$ does not depend on its size.", "gradient-boosting"],
  ]),
  mcq({ concept: "hierarchical-clustering", slug: "pw-two-linkages-two-answers", cognitive: "apply", level: 5, seconds: 120,
    stem: "Four shops stand along a road at $0$, $2$, $4.5$ and $8$ km. You cluster them by distance, merging until two clusters remain, once with single linkage and once with complete linkage. Which shop does the one at $4.5$ km end up with?" }, "Single: with $0$ and $2$. Complete: with $8$.", [
    ["Both: with $8$.", "pw-two-linkages-two-answers-m1", "Under single linkage the gap to the shop at 2 is 2.5, smaller than 3.5 to the shop at 8.", "hierarchical-clustering"],
    ["Both: with $0$ and $2$.", "pw-two-linkages-two-answers-m2", "Uses the nearest shop for both rules, but complete linkage measures to the furthest member, 4.5 against 3.5.", "hierarchical-clustering"],
    ["Single: with $8$. Complete: with $0$ and $2$.", "pw-two-linkages-two-answers-m3", "Swaps the rules: single linkage uses the closest pair (2.5 to the shop at 2), complete the furthest (4.5 to the shop at 0).", "hierarchical-clustering"],
  ]),
  mcq({ concept: "hinge-loss", slug: "pw-delete-support-vector", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A hard-margin linear SVM is trained on positives $[2, 0]$, $[3, 1]$, $[5, 0]$ and negatives $[0, 0]$, $[-1, 2]$. Its margin width is $2$. The point $[2, 0]$ is deleted and the SVM is retrained. What is the new margin width?" }, "$\\sqrt{10}$", [
    ["$2$", "pw-delete-support-vector-m1", "Assumes one deleted point cannot matter, but $[2, 0]$ was a support vector.", "hinge-loss"],
    ["$3$", "pw-delete-support-vector-m2", "Keeps the old vertical boundary direction and measures only the horizontal gap to $[3, 1]$.", "hinge-loss"],
    ["$5$", "pw-delete-support-vector-m3", "Uses the next point on the same axis, $[5, 0]$, although $[3, 1]$ is closer.", "hinge-loss"],
  ]),
  mcq({ concept: "hinge-loss", slug: "pw-soft-margin-two-points", cognitive: "apply", level: 7.5, seconds: 240,
    stem: "Minimise $\\frac{1}{2}w^2 + C\\sum_i\\max(0, 1 - y_iwx_i)$ with no bias, $C = 0.2$ and two positive points $x_1 = 2$ and $x_2 = 1$. Which describes the solution and its dual variables $\\alpha_i$?" }, "$w = 0.5$, with $0 < \\alpha_1 < C$ and $\\alpha_2 = C$", [
    ["$w = 0.6$, with $\\alpha_1 = \\alpha_2 = C$", "pw-soft-margin-two-points-m1", "Uses both subgradients throughout, but the loss at $x_1$ vanishes once $w > 0.5$.", "hinge-loss"],
    ["$w = 0.2$, with $\\alpha_1 = 0$ and $\\alpha_2 = C$", "pw-soft-margin-two-points-m2", "Assumes $x_1$ is beyond the margin, but at $w = 0.2$ its margin is only $0.4$.", "hinge-loss"],
    ["$w = 1$, with $\\alpha_1 = 0$ and $0 < \\alpha_2 < C$", "pw-soft-margin-two-points-m3", "Solves the hard-margin problem, which would need $\\alpha_2 = 1 > C$.", "hinge-loss"],
  ]),
  mcq({ concept: "hyperparameter-search", slug: "pw-halving-drops-winner", cognitive: "apply", level: 5, seconds: 120,
    stem: "Successive halving keeps the better half of the configurations after $1$ epoch and again after $2$ epochs; the survivor trains to $4$. Validation errors after $1$, $2$ and $4$ epochs would be: $P$: $0.30, 0.25, 0.22$; $Q$: $0.40, 0.28, 0.15$; $R$: $0.35, 0.24, 0.20$; $S$: $0.50, 0.30, 0.12$. Which configuration is returned, and how much higher is its final error than the best possible?" }, "$R$, higher by $0.08$", [
    ["$P$, higher by $0.10$", "pw-halving-drops-winner-m1", "Keeps the leader of the first round and skips the second comparison, which $R$ wins.", "hyperparameter-search"],
    ["$S$, higher by $0$", "pw-halving-drops-winner-m2", "Assumes halving finds the best final configuration, but $S$ is dropped after $1$ epoch.", "hyperparameter-search"],
    ["$Q$, higher by $0.03$", "pw-halving-drops-winner-m3", "Drops only the worst configuration, $S$, then compares final errors; $Q$ also goes in round one.", "hyperparameter-search"],
  ]),
  mcq({ concept: "ica", slug: "pw-same-mixtures-other-matrix", cognitive: "apply", level: 6, seconds: 120,
    stem: "Independent sources are mixed as $\\mathbf{x} = \\mathbf{A}\\mathbf{s}$ with $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$. The scale of the sources is unknown. Which other mixing matrix explains the same $\\mathbf{x}$ equally well with independent sources?" }, "$\\begin{bmatrix} 1 & -4 \\\\ 3 & -10 \\end{bmatrix}$", [
    ["$\\begin{bmatrix} 5 & 3 \\\\ 2 & 1 \\end{bmatrix}$", "pw-same-mixtures-other-matrix-m1", "Swapping rows reorders the measured signals, which are known; only the order of the columns is free.", "ica"],
    ["$\\begin{bmatrix} 4 & 2 \\\\ 5 & 3 \\end{bmatrix}$", "pw-same-mixtures-other-matrix-m2", "Scaling a row changes a measured signal; only the columns can be rescaled.", "ica"],
    ["$\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$", "pw-same-mixtures-other-matrix-m3", "Transposing changes the columns to new directions, so the implied sources are mixtures.", "ica"],
  ]),
  mcq({ concept: "isolation-forest", slug: "pw-threshold-with-capacity", cognitive: "apply", level: 5, seconds: 120,
    stem: "Your team can review $60$ alerts a day, and $10{,}000$ points arrive daily. In a representative labelled sample of $1{,}000$ points with $8$ anomalies, flagging scores of at least $0.70$ gives $3$ alerts ($3$ real); $0.65$ gives $5$ ($4$ real); $0.60$ gives $12$ ($6$ real); $0.50$ gives $90$ ($8$ real). Which threshold catches the most anomalies within capacity?" }, "$0.65$", [
    ["$0.70$", "pw-threshold-with-capacity-m1", "Picks the highest precision, although the team has capacity to catch more.", "anomaly-detection"],
    ["$0.60$", "pw-threshold-with-capacity-m2", "Compares the sample's $12$ alerts with $60$ and forgets to scale up to $120$ a day.", "anomaly-detection"],
    ["$0.50$", "pw-threshold-with-capacity-m3", "Treats $0.5$ as the natural cut-off and ignores the $900$ alerts a day it would bring.", "isolation-forest"],
  ]),
  mcq({ concept: "k-means-clustering", slug: "pw-leaves-the-truth", cognitive: "transfer", level: 5, seconds: 150,
    stem: "The true groups are $\\lbrace 0, 2, 4, 6, 8, 10 \\rbrace$ and $\\lbrace 12, 13 \\rbrace$. You start $k$-means at the means of these true groups and run it until it stops. Where does it finish?" }, "At $\\lbrace 0, 2, 4, 6 \\rbrace$ and $\\lbrace 8, 10, 12, 13 \\rbrace$, which has a lower sum of squares", [
    ["At the true groups, since their own means are always a fixed point", "pw-leaves-the-truth-m1", "A grouping is a fixed point only if every point is nearest to its own mean, and $10$ is closer to $12.5$ than to $5$.", "k-means-clustering"],
    ["At $\\lbrace 0, 2, 4, 6, 8 \\rbrace$ and $\\lbrace 10, 12, 13 \\rbrace$, since only $10$ is misplaced", "pw-leaves-the-truth-m2", "This is the state after one step; the means then move to $4$ and about $11.67$, and $8$ changes group too.", "k-means-clustering"],
    ["At the true groups, since any other grouping has a higher sum of squares", "pw-leaves-the-truth-m3", "The true grouping has sum of squares $70.5$, and $k$-means can lower it to $34.75$.", "k-means-clustering"],
  ]),
  mcq({ concept: "kernel-pca", slug: "pw-kernel-too-narrow", cognitive: "transfer", level: 6.5, seconds: 120,
    stem: "Kernel PCA uses $k(\\mathbf{x}, \\mathbf{y}) = e^{-\\gamma\\|\\mathbf{x} - \\mathbf{y}\\|^2}$ on $101$ distinct points. With a huge $\\gamma$, the Gram matrix is almost the identity. What do the top two components then show?" }, "About $2\\%$ of the variance, since $100$ eigenvalues are nearly equal", [
    ["Almost all the variance, since a flexible kernel fits any shape", "pw-kernel-too-narrow-m1", "Flexibility here means every point gets its own direction, so no pair of components captures much.", "kernel"],
    ["The same picture as linear PCA, since the identity changes nothing", "pw-kernel-too-narrow-m2", "Linear PCA uses the matrix of inner products of the data, not the identity.", "pca"],
    ["Nothing at all, since centring turns the identity matrix into zero", "pw-kernel-too-narrow-m3", "Centring removes one direction only, leaving $100$ eigenvalues equal to $1$.", "kernel-pca"],
  ]),
  mcq({ concept: "learning-curves", slug: "pw-plateau-or-noise", cognitive: "transfer", level: 6.5, seconds: 120,
    stem: "A learning curve shows validation error $15.0\\%$ at $4{,}000$ examples and $14.2\\%$ at $8{,}000$. Each point is the mean of $4$ runs on different random subsamples, and single runs at each size vary with a standard deviation of $1.6$ points. Treat the runs as independent. What does this last step of the curve tell you?" }, "It cannot separate a real fall from noise; more runs per size are needed", [
    ["The fall is real, because it equals one standard error of each mean", "pw-plateau-or-noise-m1", "The difference of two means is noisier than either one, and one standard error is weak evidence anyway.", "k-fold-cross-validation"],
    ["The curve has reached its plateau, so more data will not help", "pw-plateau-or-noise-m2", "Failing to detect a fall is not evidence that there is none; the points are too noisy to say.", "learning-curves"],
    ["Error is still falling, so collecting more data will clearly help", "pw-plateau-or-noise-m3", "The fall of 0.8 is smaller than its standard error of about 1.1, so it may be noise.", "learning-curves"],
  ]),
  mcq({ concept: "markov-decision-processes", slug: "pw-aliased-states", cognitive: "transfer", level: 7.5, seconds: 240,
    stem: "A robot starts with equal chance in the room left or right of a goal room. The two rooms look identical to it, and it has no memory. Each step it moves left or right; moving away from the goal hits a wall and it stays put. The step that reaches the goal earns $1$ and ends the episode; $\\gamma = 0.8$. What are the expected returns of the best deterministic policy and of moving left or right with probability $\\frac{1}{2}$ each?" }, "Deterministic $0.5$, random about $0.83$", [
    ["Deterministic $1$, random about $0.83$", "pw-aliased-states-m1", "Assumes a deterministic policy can be optimal in each room, but that needs the state to be observed.", "markov-decision-processes"],
    ["Deterministic $0.5$, random $0.5$", "pw-aliased-states-m2", "Counts only the first step of the random policy and ignores later successes.", "markov-decision-processes"],
    ["Deterministic $0.5$, random $1$", "pw-aliased-states-m3", "The random policy does reach the goal eventually, but the delay is discounted.", "markov-decision-processes"],
  ]),
  mcq({ concept: "model-interpretability", slug: "pw-asthma-looks-safe", cognitive: "transfer", level: 6.5, seconds: 120,
    stem: "A model predicts pneumonia deaths from admission data, and its attributions say that having asthma lowers a patient’s risk. In the records, $90\\%$ of asthma patients went to intensive care, where $4\\%$ of them died; of those on the ordinary ward, $16\\%$ died. Only $10\\%$ of other patients went to intensive care, where $3\\%$ died; on the ward, $12\\%$ died. What should the hospital conclude?" }, "The model reflects the extra care given; asthma patients still need it", [
    ["The model is ignoring asthma, since its effect cancels across the units", "pw-asthma-looks-safe-m1", "Asthma has a clear negative attribution, and its effect has the same sign in both units.", "model-interpretability"],
    ["The attribution is a computing error, as asthma patients die more overall", "pw-asthma-looks-safe-m2", "Asthma patients do die less overall, 5.2% against 11.1%, so the attribution describes the data correctly.", "model-interpretability"],
    ["Asthma protects against pneumonia, so these patients need less care", "pw-asthma-looks-safe-m3", "Within each unit asthma patients die more often; the low overall rate comes from intensive care.", "model-interpretability"],
  ]),
  mcq({ concept: "multi-armed-bandits", slug: "pw-four-rounds-of-ucb", cognitive: "apply", level: 6, seconds: 210,
    stem: "Arm $A$ always pays $0.9$ and arm $B$ always pays $0.3$, but the learner does not know this. Each arm has been pulled once. From now on the learner pulls the arm with the larger $\\bar{x} + \\sqrt{\\frac{2\\ln t}{n}}$, where $t$ is the total number of pulls so far and $n$ is that arm’s own count. Which arms are pulled in the next four rounds, in order?" }, "$A, A, B, A$", [
    ["$A, A, A, A$", "pw-four-rounds-of-ucb-m1", "Follows the sample mean only; after two more pulls of A, B’s bonus is large enough to win a round.", "multi-armed-bandits"],
    ["$A, A, B, B$", "pw-four-rounds-of-ucb-m2", "Forgets that pulling B raises its count, which shrinks its bonus straight away.", "multi-armed-bandits"],
    ["$A, B, A, B$", "pw-four-rounds-of-ucb-m3", "Assumes the arms alternate, as if the bonus always outweighed the gap of 0.6 in the means.", "multi-armed-bandits"],
  ]),
  mcq({ concept: "nested-cross-validation", slug: "pw-outer-score-chooses", cognitive: "transfer", level: 6.5, seconds: 120,
    stem: "A team runs nested cross-validation separately for a random forest, a boosted tree model and a neural network, using the same outer folds. All scaling and tuning stay inside the inner loops. The mean outer scores are $0.81$, $0.84$ and $0.82$. They pick the boosted trees and report $0.84$ as its expected accuracy on new data. What is wrong?" }, "The outer scores were used to choose the winner, so $0.84$ is likely too high", [
    ["Nothing: each score came from nested cross-validation, so $0.84$ is unbiased", "pw-outer-score-chooses-m1", "Each score is fair on its own, but the best of three noisy scores is biased upward.", "nested-cross-validation"],
    ["The inner loops leaked, because tuning was repeated for every outer fold", "pw-outer-score-chooses-m2", "Repeating the tuning inside each outer fold is exactly what nested cross-validation requires.", "nested-cross-validation"],
    ["The same outer folds were reused, so the three models cannot be compared", "pw-outer-score-chooses-m3", "Shared folds make the comparison fairer, because every model meets the same test rows.", "k-fold-cross-validation"],
  ]),
  mcq({ concept: "partial-dependence", slug: "pw-pdp-rises-ale-flat", cognitive: "transfer", level: 6, seconds: 120,
    stem: "Age and years of employment are strongly correlated in a dataset. For ages above $60$, the PDP of age rises steeply while its ALE curve is flat. Both were computed correctly. What is the most likely explanation?" }, "The PDP averages over unrealistic rows, such as age $65$ with $1$ year of work, where the model extrapolates", [
    ["The ALE curve is centred to have mean zero, and this flattens any trend that the PDP would show", "pw-pdp-rises-ale-flat-m1", "Centring shifts the whole curve by a constant and does not change its slope.", "partial-dependence"],
    ["The ALE curve mixes in the effect of years of employment, which cancels the real effect of age", "pw-pdp-rises-ale-flat-m2", "Describes the M-plot; ALE uses differences within a bin precisely to avoid mixing in correlated features.", "partial-dependence"],
    ["The PDP holds years of employment at its mean, so it isolates the true causal effect of age", "pw-pdp-rises-ale-flat-m3", "A PDP averages over the observed values of other features, and it describes the model, not causes.", "model-interpretability"],
  ]),
  mcq({ concept: "performative-prediction", slug: "pw-full-retrain-or-small-step", cognitive: "transfer", level: 6.5, seconds: 150,
    stem: "Deploying $\\theta$ makes $Z$ have mean $1 - 1.5\\theta$, and the loss is $\\frac{1}{2}(z - \\theta)^{2}$. Method $1$ retrains fully each round: $\\theta_{t+1} = 1 - 1.5\\theta_t$. Method $2$ takes one gradient step each round: $\\theta_{t+1} = \\theta_t - 0.2\\left(\\theta_t - (1 - 1.5\\theta_t)\\right)$. Both start at $\\theta_0 = 0$. What happens in the long run?" }, "Method $1$ swings ever further away; method $2$ settles at $0.4$", [
    ["Both methods settle at $0.4$; method $1$ just gets there sooner", "pw-full-retrain-or-small-step-m1", "Full retraining multiplies the distance to 0.4 by -1.5 each round, so it grows.", "performative-prediction"],
    ["Both methods swing ever further away from the stable point $0.4$", "pw-full-retrain-or-small-step-m2", "The small step multiplies the distance by 1 - 0.2 * 2.5 = 0.5, so it shrinks.", "gradient-descent"],
    ["Method $1$ settles at $0.4$; method $2$ settles somewhere below it", "pw-full-retrain-or-small-step-m3", "Both updates have the same fixed point, 0.4, and method 1 moves away from it.", "performative-prediction"],
  ]),
  mcq({ concept: "policy-gradients", slug: "pw-variance-minimising-baseline", cognitive: "transfer", level: 7.5, seconds: 240,
    stem: "A one-step policy picks action $1$ with probability $p = \\sigma(\\theta) = 0.25$ and action $2$ otherwise, where $\\sigma$ is the logistic function. The rewards are always $8$ for action $1$ and $4$ for action $2$. Which constant baseline $b$ minimises the variance of the estimate $(R - b)\\,\\partial\\log\\pi/\\partial\\theta$?" }, "$7$", [
    ["$5$", "pw-variance-minimising-baseline-m1", "Uses the expected reward; that is a good baseline but not in general the variance-minimising one.", "policy-gradients"],
    ["$6$", "pw-variance-minimising-baseline-m2", "Averages the two rewards equally, ignoring the action probabilities and the score sizes.", "policy-gradients"],
    ["$8$", "pw-variance-minimising-baseline-m3", "Uses the best action's reward, which zeroes one term but leaves the other large.", "policy-gradients"],
  ]),
  mcq({ concept: "precision-recall-curves", slug: "pw-constrained-threshold", cognitive: "apply", level: 4, seconds: 120,
    stem: "Eight cases, ranked by score, have scores $0.95$, $0.90$, $0.85$, $0.80$, $0.70$, $0.60$, $0.50$, $0.40$ and true labels $1, 0, 0, 1, 0, 1, 1, 0$. A case is flagged if its score is at least the threshold. You need recall of at least $0.75$ and, subject to that, the best precision. Which threshold do you choose?" }, "$0.50$", [
    ["$0.60$", "pw-constrained-threshold-m1", "Takes the highest threshold that meets the recall target, assuming precision always falls as the threshold drops; here it rises from 3/6 to 4/7.", "precision-recall-curves"],
    ["$0.95$", "pw-constrained-threshold-m2", "Maximises precision and ignores the recall requirement; recall there is only 0.25.", "precision-recall-curves"],
    ["$0.80$", "pw-constrained-threshold-m3", "Counts two of the four positives as enough; recall there is 0.5.", "confusion-matrices"],
  ]),
  mcq({ concept: "probabilistic-pca", slug: "pw-near-but-unlikely", cognitive: "apply", level: 6, seconds: 150,
    stem: "A PPCA model has mean $\\mathbf{0}$, $\\mathbf{W} = [2, 2]^\\top$ and $\\sigma^2 = 1$. Compare $\\mathbf{a} = [3, 3]$ and $\\mathbf{b} = [2, -2]$. Which point has the lower density, and so looks more like an outlier?" }, "$\\mathbf{b}$, since $\\mathbf{b}^\\top\\mathbf{C}^{-1}\\mathbf{b} = 8$ is larger than $\\mathbf{a}^\\top\\mathbf{C}^{-1}\\mathbf{a} = 2$", [
    ["$\\mathbf{a}$, since $\\|\\mathbf{a}\\|^2 = 18$ is larger than $\\|\\mathbf{b}\\|^2 = 8$", "pw-near-but-unlikely-m1", "Distance from the mean must be measured relative to $\\mathbf{C}$, which allows large spread along $[1, 1]$.", "covariance-matrix"],
    ["$\\mathbf{a}$, since $\\mathbf{a}^\\top\\mathbf{C}\\mathbf{a} = 162$ is larger than $\\mathbf{b}^\\top\\mathbf{C}\\mathbf{b} = 8$", "pw-near-but-unlikely-m2", "The Gaussian exponent uses $\\mathbf{C}^{-1}$, not $\\mathbf{C}$.", "covariance-matrix"],
    ["Neither, since both have the same $\\mathbf{C}$ and so the same density", "pw-near-but-unlikely-m3", "A shared covariance gives a shared constant factor, but the exponent still depends on the point.", "probabilistic-pca"],
  ]),
  mcq({ concept: "probability-calibration", slug: "pw-gap-or-noise", cognitive: "transfer", level: 5, seconds: 120,
    stem: "In a reliability diagram, bin $1$ holds $25$ predictions near $0.80$, of which $68\\%$ were positive. Bin $2$ holds $900$ predictions near $0.30$, of which $36\\%$ were positive. If a bin with stated probability $p$ and $n$ predictions is calibrated, its observed rate has standard error $\\sqrt{\\frac{p(1 - p)}{n}}$. Which bin gives strong evidence of miscalibration?" }, "Bin $2$ only: its gap is about $4$ standard errors, and bin $1$’s is $1.5$", [
    ["Neither bin: both gaps are within about $2$ standard errors of zero", "pw-gap-or-noise-m1", "Does not use the large count in bin 2, where the standard error is only about 0.015.", "probability-calibration"],
    ["Bin $1$ only: its gap of $0.12$ is twice as large as bin $2$’s gap", "pw-gap-or-noise-m2", "Compares raw gaps and ignores that 25 predictions give a very noisy rate.", "probability-calibration"],
    ["Both bins: any point off the diagonal shows that the model is miscalibrated", "pw-gap-or-noise-m3", "Ignores sampling noise, which moves even a calibrated model’s points off the diagonal.", "probability-calibration"],
  ]),
  mcq({ concept: "random-forests", slug: "pw-choose-m-tradeoff", cognitive: "apply", level: 6, seconds: 100,
    stem: "Three forests differ only in $m$, the number of features tried per split. Each tree's variance $\\sigma^2$ and the correlation $\\rho$ between trees are: $m = 2$: $\\sigma^2 = 6$, $\\rho = 0.2$; $m = 5$: $\\sigma^2 = 3.5$, $\\rho = 0.3$; $m = 10$: $\\sigma^2 = 3$, $\\rho = 0.5$. Bias is the same for all. With a very large number of trees, which forest has the lowest variance?" }, "$m = 5$, because it balances tree variance and correlation", [
    ["$m = 2$, because its trees are the least correlated", "pw-choose-m-tradeoff-m1", "Low correlation helps, but these trees are so noisy that the product $\\rho\\sigma^2$ is larger.", "random-forests"],
    ["$m = 10$, because its individual trees vary the least", "pw-choose-m-tradeoff-m2", "The best single trees do not make the best forest when their errors are strongly correlated.", "ensemble-methods"],
    ["All three, because averaging enough trees removes variance", "pw-choose-m-tradeoff-m3", "Averaging removes only the uncorrelated part; $\\rho\\sigma^2$ remains.", "bagging"],
  ]),
  mcq({ concept: "random-forests", slug: "pw-oob-plateau", cognitive: "transfer", level: 5.5, seconds: 90,
    stem: "A random forest's out-of-bag error is $0.210$, $0.160$, $0.142$, $0.137$, $0.136$ and $0.136$ with $10$, $50$, $100$, $200$, $400$ and $800$ trees. Its training error is $0$. The team needs an error of $0.10$. Which next step is best supported?" }, "Keep about $400$ trees and change the features tried per split, or add better features", [
    ["Grow $5{,}000$ trees, since the error has never gone up", "pw-oob-plateau-m1", "The curve has levelled off, so the part of the error that averaging removes is already gone.", "random-forests"],
    ["Return to $100$ trees, since zero training error shows that too many trees overfit", "pw-oob-plateau-m2", "Fully grown trees give near-zero training error at any forest size, and the out-of-bag error is lower with more trees.", "random-forests"],
    ["Replace the out-of-bag error by the training error, which already meets the target", "pw-oob-plateau-m3", "Training error is measured on rows the trees have seen, so it says nothing about new data.", "bagging"],
  ]),
  mcq({ concept: "regression-losses", slug: "pw-three-losses-atoms", cognitive: "apply", level: 6, seconds: 120,
    stem: "Daily demand is $0$ with probability $0.6$, $5$ with probability $0.3$ and $20$ with probability $0.1$. Which constant forecasts minimise the expected MSE, the expected MAE and the expected pinball loss with $\\tau = 0.85$, in that order?" }, "$3.5$, $0$, $5$", [
    ["$3.5$, $5$, $5$", "pw-three-losses-atoms-m1", "Takes the middle listed value as the median and ignores the probabilities.", "regression-losses"],
    ["$0$, $3.5$, $5$", "pw-three-losses-atoms-m2", "Swaps the two: MSE is minimised by the mean and MAE by the median.", "regression-losses"],
    ["$3.5$, $0$, $0$", "pw-three-losses-atoms-m3", "Uses the $1 - \\tau = 0.15$ quantile, reversing the direction of the pinball loss.", "regression-losses"],
  ]),
  mcq({ concept: "reinforcement-learning", slug: "pw-patience-flips-policy", cognitive: "transfer", level: 4, seconds: 90,
    stem: "From the start, going left gives reward $4$ at once and ends the episode. Going right gives $0$, then $0$, then $9$ on the third step, and ends. The first reward is not discounted. For which discounts $\\gamma$ between $0$ and $1$ is going right the better policy?" }, "$\\gamma > \\frac{2}{3}$", [
    ["$\\gamma > \\sqrt[3]{\\frac{4}{9}}$", "pw-patience-flips-policy-m1", "Discounts by three factors because it is the third reward; the first step has no discount, so there are two.", "reinforcement-learning"],
    ["$\\gamma < \\frac{2}{3}$", "pw-patience-flips-policy-m2", "Reverses the effect: a smaller discount factor shrinks the delayed 9 more.", "reinforcement-learning"],
    ["$\\gamma > \\frac{4}{9}$", "pw-patience-flips-policy-m3", "Discounts the 9 by only one factor of gamma, but it arrives two steps after the start.", "reinforcement-learning"],
  ]),
  mcq({ concept: "shapley-values", slug: "pw-zero-value-nonzero-slope", cognitive: "transfer", level: 6.5, seconds: 150,
    stem: "Model $f(x_1, x_2) = x_1^2 + x_2$ with independent features, where $x_1$ is $-2$ or $2$ with equal probability. For a row with $x_1 = 2$, what is the Shapley value $\\phi_1$, and what happens to the prediction if $x_1$ increases slightly?" }, "$\\phi_1 = 0$, yet the prediction rises", [
    ["$\\phi_1 = 0$, so the prediction does not change", "pw-zero-value-nonzero-slope-m1", "Reads a Shapley value as a local slope; it compares the prediction with the average.", "shapley-values"],
    ["$\\phi_1 = 4$, and the prediction rises", "pw-zero-value-nonzero-slope-m2", "Plugs in the mean $x_1 = 0$ as the baseline instead of averaging $x_1^2$, which is $4$.", "shapley-values"],
    ["$\\phi_1 = 8$, and the prediction rises", "pw-zero-value-nonzero-slope-m3", "Uses the linear-model rule, slope $4$ times deviation $2$, on a non-linear model.", "shapley-values"],
  ]),
  mcq({ concept: "svd-for-clustering", slug: "pw-truncation-drops-signal", cognitive: "transfer", level: 6, seconds: 120,
    stem: "A centred data matrix has rows $[10, 1]$, $[-10, 1]$, $[10, -1]$ and $[-10, -1]$. The groups you want differ in the sign of the second coordinate. You keep only the top right singular vector and run $k$-means with $k = 2$. What happens?" }, "It splits on the first coordinate, and the wanted groups are lost", [
    ["It recovers the groups, since $99\\%$ of the energy is kept", "pw-truncation-drops-signal-m1", "Energy measures variance, not group separation; the lost $1\\%$ holds all the information about the groups.", "svd-for-clustering"],
    ["It recovers the groups, since truncation removes only noise", "pw-truncation-drops-signal-m2", "Truncation removes low-variance directions, which are noise only if the signal has high variance.", "svd"],
    ["It cannot split the data, since all four rows become one point", "pw-truncation-drops-signal-m3", "The first coordinate survives, so the rows become two distinct points.", "svd"],
  ]),
  mcq({ concept: "t-sne", slug: "pw-density-is-erased", cognitive: "transfer", level: 7, seconds: 120,
    stem: "Two well-separated clusters have the same number of points. The second is an exact copy of the first with every distance multiplied by $10$. t-SNE sets each $\\sigma_i$ to reach the same perplexity. Ignoring affinities between the clusters, how do the affinities $p_{j \\mid i}$ inside them compare?" }, "They are equal, as $\\sigma_i$ also grows by $10$, so the map cannot show the spread", [
    ["They are about $100$ times smaller in the wide cluster, as squared distances grow", "pw-density-is-erased-m1", "This holds only for a fixed bandwidth, but each $\\sigma_i$ is chosen to fit its own neighbourhood.", "t-sne"],
    ["They are more even in the wide cluster, so its points have more neighbours", "pw-density-is-erased-m2", "Perplexity fixes the effective number of neighbours to be the same for every point.", "t-sne"],
    ["They are more even in the tight cluster, since its points are almost equidistant", "pw-density-is-erased-m3", "Only ratios of distances matter once $\\sigma_i$ adapts, and the ratios are the same in both clusters.", "t-sne"],
  ]),
  mcq({ concept: "umap", slug: "pw-outlier-still-attached", cognitive: "transfer", level: 5, seconds: 150,
    stem: "UMAP gives the directed weight $e^{-(d - \\rho)/\\sigma}$, where $\\rho$ is the distance to a point's own nearest neighbour, and merges the two directions by $a + b - ab$. An outlier's nearest neighbour is a point $50$ away. That point's other neighbours are about $1$ away, so its weight towards the outlier is practically $0$. What is the merged weight of this edge?" }, "About $1$, since the outlier itself gives its nearest neighbour weight $1$", [
    ["About $0$, since a distance of $50$ is huge on the scale of the data", "pw-outlier-still-attached-m1", "Each point measures distance from its own nearest neighbour, so $50$ counts as zero distance for the outlier.", "umap"],
    ["About $0.5$, since the two directed weights are averaged into one", "pw-outlier-still-attached-m2", "The merge is $a + b - ab$, not the mean.", "umap"],
    ["About $0$, since both points must agree before an edge is kept", "pw-outlier-still-attached-m3", "That would be the product $ab$; the union keeps an edge if either side supports it.", "umap"],
  ]),
  mcq({ concept: "umap", slug: "pw-what-survives-runs", cognitive: "transfer", level: 5.5, seconds: 100,
    stem: "You run UMAP $20$ times, changing the seed and `n_neighbors`. Group P is a separate island in all $20$ runs. Group Q splits in two in $4$ runs, all with `n_neighbors` $= 5$. Group P is beside Q in $9$ runs and far from it in $11$. Which conclusion is best supported?" }, "P is distinct from the rest, though this should be checked in the original data", [
    ["Q has two subtypes, since small neighbourhoods reveal detail that others miss", "pw-what-survives-runs-m1", "A very small neighbourhood can break one group into pieces, so a split seen only there is weak evidence.", "umap"],
    ["P and Q are unrelated, since they are far apart in most of the runs", "pw-what-survives-runs-m2", "Distances between islands are not reliable and here change from run to run.", "t-sne"],
    ["Nothing can be concluded, since the runs do not agree with one another", "pw-what-survives-runs-m3", "The runs disagree on position and on Q, but they all agree that P is separate.", "umap"],
  ]),
  mcq({ concept: "xgboost", slug: "pw-prune-bottom-up", cognitive: "transfer", level: 5, seconds: 120,
    stem: "XGBoost grows a tree to depth $2$ and then prunes from the bottom up: a split whose two children are both leaves is removed if its gain before subtracting $\\gamma$ is less than $\\gamma$. The root split has gain $2$, the split of its left child $7$ and the split of its right child $1$. With $\\gamma = 3$, how many leaves remain?" }, "$3$, because the strong left split stays and protects the weak root split", [
    ["$1$, because the root's gain is below $\\gamma$, so nothing below it is kept", "pw-prune-bottom-up-m1", "This is pruning from the top down; here the root is examined only if both of its children are leaves.", "xgboost"],
    ["$2$, because both lower splits are removed but the root split is kept", "pw-prune-bottom-up-m2", "The left child's gain of $7$ is above $\\gamma = 3$, so that split stays.", "xgboost"],
    ["$4$, because splits are only tested for pruning while the tree is growing", "pw-prune-bottom-up-m3", "The stated rule prunes after growth, and the right child's gain of $1$ fails it.", "xgboost"],
  ]),
];

const numeric: Item[] = [
  num({ concept: "adaboost", slug: "pw-full-round-weight", cognitive: "apply", level: 5, seconds: 150,
    stem: "Five points $x = 1, 2, 3, 4, 5$ have labels $+, +, -, +, -$ and current AdaBoost weights $0.1, 0.2, 0.1, 0.2, 0.4$. A stump predicts $+$ when $x < 2.5$ and $-$ otherwise. Mistakes are multiplied by $e^{\\alpha}$ and correct points by $e^{-\\alpha}$, with $\\alpha = \\frac{1}{2}\\ln\\frac{1 - \\varepsilon}{\\varepsilon}$, and the weights are then normalised to sum to $1$. What is the new weight of the point $x = 5$?" }, 0.25, 0.01),
  num({ concept: "bagging", slug: "pw-oob-from-table", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "Three regression trees are bagged on rows $1$ to $5$. The first tree's bootstrap sample is rows $1, 1, 2, 4, 5$; the second's is $2, 2, 3, 3, 5$; the third's is $1, 3, 4, 4, 5$. Every tree predicts every row:\n\n| Row | Target | First tree | Second tree | Third tree |\n|---|---|---|---|---|\n| $1$ | $4$ | $4$ | $5$ | $4$ |\n| $2$ | $6$ | $6$ | $6$ | $9$ |\n| $3$ | $5$ | $7$ | $5$ | $5$ |\n| $4$ | $9$ | $9$ | $6$ | $9$ |\n| $5$ | $8$ | $8$ | $8$ | $8$ |\n\nWhat is the out-of-bag mean squared error, averaged over the rows that have an out-of-bag prediction?" }, 5.75, 0.005),
  num({ concept: "class-imbalance", slug: "pw-undersampled-threshold", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A fraud model is trained on all the frauds but only $1$ in $10$ of the genuine payments, chosen at random. Its probabilities are well calibrated for that undersampled data. In real use, missing a fraud costs $40$ and a false alarm costs $1$. At what model output should you start flagging payments to minimise the expected cost?" }, 0.2, 0.01),
  num({ concept: "cosine-similarity", slug: "pw-smallest-third-cosine", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Three vectors satisfy $\\cos(\\mathbf{a}, \\mathbf{b}) = 0.8$ and $\\cos(\\mathbf{b}, \\mathbf{c}) = 0.8$. What is the smallest possible value of $\\cos(\\mathbf{a}, \\mathbf{c})$?" }, 0.28, 0.01),
  num({ concept: "distance-metrics", slug: "pw-ball-shell-dimension", cognitive: "transfer", level: 6.5, seconds: 150,
    stem: "Points are drawn uniformly from the unit ball in $\\mathbb{R}^d$. What is the smallest $d$ for which at least half of them, on average, lie within $0.01$ of the surface?" }, 69, 0.001),
  num({ concept: "distribution-shift", slug: "pw-cutoff-after-label-shift", cognitive: "transfer", level: 6.5, seconds: 150,
    stem: "A disease model was trained where $10\\%$ of patients were ill and gives calibrated probabilities there. It moves to a clinic where $25\\%$ are ill, and only this share has changed. Doctors want to treat anyone whose true probability at the clinic is at least $0.6$. What uncorrected model output corresponds to $0.6$? Give $2$ decimal places." }, 0.33, 0.02),
  num({ concept: "ensemble-methods", slug: "pw-vote-below-best", cognitive: "apply", level: 5, seconds: 120,
    stem: "Three classifiers make independent errors and are correct with probability $0.9$, $0.6$ and $0.6$. Someone replaces the best model by an equal-weight majority vote of all three. What is the accuracy of the vote? Give $3$ decimal places." }, 0.792, 0.005),
  num({ concept: "gradient-boosting", slug: "pw-split-then-shrink", cognitive: "apply", level: 5.5, seconds: 180,
    stem: "Points $x = 1, 2, 3, 4$ have targets $y = 2, 4, 9, 13$. Gradient boosting with squared loss starts from the mean of $y$, fits one stump to the residuals (choosing the split with the lowest squared error) and adds it with learning rate $0.5$. What is the sum of squared errors of the updated model on these four points?" }, 26, 0.005),
  num({ concept: "hierarchical-clustering", slug: "pw-average-linkage-by-hand", cognitive: "apply", level: 4, seconds: 150,
    stem: "Four items have distances $AB = 2$, $AC = 6$, $BC = 8$, $AD = 10$, $BD = 12$ and $CD = 14$. Run agglomerative clustering with average linkage, where the distance between two clusters is the mean of all distances between their members. At what height does the last merge happen?" }, 12, 0.01),
  num({ concept: "ica", slug: "pw-zero-kurtosis-mixture", cognitive: "transfer", level: 5, seconds: 150,
    stem: "Independent sources $s_1$ and $s_2$ have variance $1$ and excess kurtosis $-1$ and $4$. For $y = c_1s_1 + c_2s_2$ with $c_1^2 + c_2^2 = 1$, the excess kurtosis of $y$ is $c_1^4\\kappa_1 + c_2^4\\kappa_2$, where $\\kappa_i$ belongs to $s_i$. Some mixtures have excess kurtosis $0$, like a Gaussian, although they are not Gaussian. What is $c_1^2$ for such a mixture? Give $2$ decimal places." }, 0.67, 0.01),
  num({ concept: "isolation-forest", slug: "pw-trace-tree-score", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "An isolation tree built on $4$ points first splits on $x < 6$. The side $x \\ge 6$ is a leaf with $1$ point. The side $x < 6$ splits on $y < 2$: the leaf $y < 2$ holds $1$ point and the leaf $y \\ge 2$ holds $2$ points, because the height limit was reached. Using this tree alone, with $c(2) = 1$ and $c(4) = 2.17$, what is the anomaly score of $[3, 5]$? Give $2$ decimal places." }, 0.38, 0.02),
  num({ concept: "k-means-clustering", slug: "pw-stuck-rectangle", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Four points sit at the corners of a rectangle: $[0, 0]$, $[0, 1]$, $[10, 0]$ and $[10, 1]$. Lloyd's algorithm with $k = 2$ starts from centroids $[5, 0]$ and $[5, 1]$ and runs until it stops. How many times larger is its final within-cluster sum of squares than the best possible one?" }, 100, 0.005),
  num({ concept: "kernel-pca", slug: "pw-centre-three-points", cognitive: "apply", level: 6, seconds: 210,
    stem: "Kernel PCA with $k(x, y) = (xy)^2$ is applied to the points $-1$, $0$ and $1$. Build the $3 \\times 3$ Gram matrix and centre it in feature space. What is the largest eigenvalue of the centred matrix? Give $2$ decimal places." }, 0.67, 0.01),
  num({ concept: "learning-curves", slug: "pw-rows-to-target", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Validation error is $22\\%$ at $1{,}000$ training examples and $17\\%$ at $4{,}000$. Assume it follows $E(n) = a + \\frac{b}{\\sqrt{n}}$, where $a$ is the floor. How many training examples in total are needed to reach $13\\%$?" }, 100000, 0.01),
  num({ concept: "markov-decision-processes", slug: "pw-gamma-tie-three-steps", cognitive: "apply", level: 5, seconds: 120,
    stem: "From the start state, policy $A$ earns $2.5$ immediately and the episode ends. Policy $B$ earns $1$, then $1$, then $4$ on three successive steps, and then the episode ends. For which discount factor $\\gamma$ are the two policies equally good?" }, 0.5, 0.01),
  num({ concept: "nested-cross-validation", slug: "pw-read-two-tables", cognitive: "apply", level: 5, seconds: 120,
    stem: "Nested cross-validation with $3$ outer folds tunes over settings $A$, $B$ and $C$. The inner-loop errors, listed as $[A, B, C]$, are $[10, 12, 14]$ in fold $1$, $[13, 9, 11]$ in fold $2$ and $[12, 11, 8]$ in fold $3$. For reference, the errors each setting would get on the outer test folds are $[15, 13, 12]$, $[12, 16, 14]$ and $[13, 12, 11]$. What error does the nested procedure report?" }, 14, 0.01),
  num({ concept: "partial-dependence", slug: "pw-ale-two-bins", cognitive: "apply", level: 6, seconds: 180,
    stem: "Model $f(x_1, x_2) = x_1x_2$. The data $[x_1, x_2]$ are $[1, 1]$, $[1.5, 1]$, $[2, 4]$ and $[3, 9]$. Compute the uncentred ALE of $x_1$ at $x_1 = 4$, using the bins $[0, 2]$ and $(2, 4]$ and starting from $0$ at $x_1 = 0$." }, 22, 0.01),
  num({ concept: "performative-prediction", slug: "pw-waiting-time-forecast", cognitive: "transfer", level: 7.5, seconds: 210,
    stem: "A clinic publishes a forecast $\\theta$ of the waiting time. Staff relax when the forecast is long, so the actual wait $Z$ has mean $10 + 0.5\\theta$ minutes and a fixed variance. The loss is $\\ell(z; \\theta) = \\frac{1}{2}(z - \\theta)^{2} + z$, which penalises both forecast errors and long waits. By how many minutes is the performatively optimal forecast below the performatively stable one?" }, 2, 0.01),
  num({ concept: "permutation-importance", slug: "pw-joint-minus-single", cognitive: "apply", level: 6, seconds: 150,
    stem: "A correct model is $\\hat{y} = x_1 + x_2$, where both features have variance $1$ and covariance $0.5$. Importance is the rise in expected MSE. Permuting $x_1$ and $x_2$ together as a block (the same shuffle for both) gives a joint importance. By how much does it exceed the sum of the two single-feature importances?" }, 2, 0.01),
  num({ concept: "policy-gradients", slug: "pw-reinforce-three-steps", cognitive: "apply", level: 6, seconds: 210,
    stem: "A softmax policy with two actions and one state has logits $[0, 0]$. One episode takes actions $1, 2, 1$ with rewards $1, 4, 2$, and $\\gamma = 0.5$. REINFORCE sums $G_t\\nabla\\log\\pi(a_t)$ over the three steps, where $G_t$ is the discounted return from step $t$ onward, with no baseline and no extra $\\gamma^t$ factor. It then makes one update with step size $0.4$. By how much does logit $1$ change?" }, 0.1, 0.01),
  num({ concept: "precision-recall-curves", slug: "pw-ap-with-ties", cognitive: "apply", level: 6, seconds: 180,
    stem: "Eight cases have scores $0.9$, $0.8$, $0.8$, $0.8$, $0.6$, $0.5$, $0.3$, $0.2$. The positives are the case at $0.9$, two of the three cases at $0.8$, and the case at $0.5$. Tied cases are flagged together. Average precision adds up, over the distinct thresholds from high to low, the rise in recall times the precision at that threshold. What is it? Give $3$ decimal places." }, 0.792, 0.002),
  num({ concept: "q-learning", slug: "pw-reward-travels-back", cognitive: "apply", level: 5, seconds: 180,
    stem: "A corridor has cells $1$, $2$, $3$ and then a goal. Only the step from cell $3$ into the goal gives a reward, $10$, and it ends the episode. All $Q$-values start at $0$, with $\\alpha = 0.5$ and $\\gamma = 0.9$. An agent walks $1 \\to 2 \\to 3 \\to$ goal in three episodes, updating after every step with Q-learning. What is $Q(2, \\text{right})$ after the third episode?" }, 4.5, 0.01),
  num({ concept: "regression-losses", slug: "pw-stock-expected-cost", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "Demand is $10$, $20$, $30$ or $40$ units with probabilities $0.1$, $0.3$, $0.4$ and $0.2$. Each unit of unmet demand costs $3$ and each unsold unit costs $1$. What is the expected cost at the best stock level?" }, 11, 0.01),
  num({ concept: "reinforcement-learning", slug: "pw-battery-robot-value", cognitive: "apply", level: 6, seconds: 150,
    stem: "A robot’s battery is High or Low. In High it earns reward $4$ each step, and then stays High with probability $0.5$ or drops to Low. In Low it earns $0$ while charging and always returns to High. With discount $\\gamma = 0.5$ and no end to the process, what is the value of High?" }, 6.4, 0.01),
  num({ concept: "shapley-values", slug: "pw-three-player-asymmetric", cognitive: "apply", level: 4, seconds: 180,
    stem: "Three players: $v(\\varnothing) = 0$, $v(A) = 4$, $v(B) = 2$, $v(C) = 0$, $v(AB) = 10$, $v(AC) = 4$, $v(BC) = 10$ and $v(ABC) = 18$. Compute the Shapley value $\\phi_B$." }, 8, 0.01),
  num({ concept: "stacking", slug: "pw-weak-model-earns-weight", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "On four rows, model $A$’s out-of-fold errors are $1, 1, -1, -1$ and model $B$’s are $-3, -1, 1, 3$. The stack predicts $(1 - w)$ times $A$’s prediction plus $w$ times $B$’s. Which weight $w$ on the weaker model $B$ minimises the mean squared out-of-fold error?" }, 0.3, 0.01),
  num({ concept: "svd-for-clustering", slug: "pw-distance-after-projection", cognitive: "apply", level: 4.5, seconds: 100,
    stem: "Rows are embedded by projecting onto two right singular vectors, $\\mathbf{v}_1 = [0.6, 0.8, 0]$ and $\\mathbf{v}_2 = [0, 0, 1]$. Two rows, $[5, 10, 2]$ and $[9, 7, 1]$, are $\\sqrt{26}$ apart in the original space. How far apart are their embeddings?" }, 1, 0.01),
  num({ concept: "t-sne", slug: "pw-affinity-row", cognitive: "apply", level: 5, seconds: 120,
    stem: "In t-SNE, $p_{j \\mid i} \\propto e^{-\\|\\mathbf{x}_i - \\mathbf{x}_j\\|^2 / (2\\sigma_i^2)}$, normalised over all $j \\neq i$. Point $i$ has squared distances $2$, $4$ and $6$ to the only three other points, and $\\sigma_i = 1$. What is $p_{j \\mid i}$ for the nearest one? Give $3$ decimal places." }, 0.665, 0.005),
  num({ concept: "xgboost", slug: "pw-default-direction-gain", cognitive: "apply", level: 5.5, seconds: 180,
    stem: "At a candidate split, rows with the feature present give $G = -6$, $H = 3$ on the left and $G = 4$, $H = 3$ on the right. Rows where the feature is missing have $G = 3$, $H = 2$ in total. XGBoost tries sending the missing rows each way and keeps the better direction. The gain is $\\frac{1}{2}\\left[\\frac{G_L^{2}}{H_L + \\lambda} + \\frac{G_R^{2}}{H_R + \\lambda} - \\frac{(G_L + G_R)^{2}}{H_L + H_R + \\lambda}\\right] - \\gamma$ with $\\lambda = 1$ and $\\gamma = 1$. What gain does it record? Give $2$ decimal places." }, 7.53, 0.005),
];

const written: Item[] = [
  short({ concept: "adaboost", slug: "pw-last-learner-half", cognitive: "explain", level: 7.5, seconds: 240,
    stem: "AdaBoost picks a weak learner with weighted error $\\varepsilon$, where $0 < \\varepsilon < \\frac{1}{2}$, sets $\\alpha = \\frac{1}{2}\\ln\\frac{1 - \\varepsilon}{\\varepsilon}$, multiplies the weights of its mistakes by $e^{\\alpha}$ and of its correct examples by $e^{-\\alpha}$, and renormalises. Show what this same learner's weighted error is under the new weights, and explain what that means for the next round." }, [
    ["equal-mass", "Shows that the mistakes now have total weight $\\varepsilon e^{\\alpha} = \\sqrt{\\varepsilon(1 - \\varepsilon)}$ and the correct examples $(1 - \\varepsilon)e^{-\\alpha} = \\sqrt{\\varepsilon(1 - \\varepsilon)}$, so the new weighted error is exactly $\\frac{1}{2}$.", 4, true],
    ["meaning", "The same learner is now no better than chance, so choosing it again would add nothing and the next round must find a different learner.", 3, true],
  ]),
  short({ concept: "bagging", slug: "pw-correlated-average-proof", cognitive: "explain", level: 8, seconds: 240,
    stem: "Each of $B$ bagged trees has prediction variance $\\sigma^2$, and every pair has correlation $\\rho > 0$. Derive the variance of their average, and use it to explain why adding trees cannot remove all the variance." }, [
    ["derivation", "Adds $B$ variances $\\sigma^2$ and $B(B - 1)$ covariances $\\rho\\sigma^2$ and divides by $B^2$, giving $\\rho\\sigma^2 + \\frac{(1 - \\rho)\\sigma^2}{B}$ or an equal expression. Any valid derivation counts.", 4, true],
    ["floor", "As $B \\to \\infty$ the variance tends to $\\rho\\sigma^2$, not $0$, because the shared part of the errors does not average out.", 3, true],
  ]),
  short({ concept: "clustering-methods", slug: "pw-silhouette-on-rings", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "Points lie on two concentric rings of radius $1$ and $4$. DBSCAN returns the two rings, with mean silhouette $0.24$. $k$-means cuts the picture into a left half and a right half, with mean silhouette $0.27$. A colleague picks $k$-means because its silhouette is higher. What does the silhouette assume, and why does that make this comparison unfair?" }, [
    ["assumption", "The silhouette compares a point's mean distance to its own cluster with its mean distance to the nearest other cluster, so it assumes good clusters are compact and far apart.", 4, true],
    ["consequence", "Points on opposite sides of a ring are far apart although they are connected, so the true rings score badly, while the measure rewards the same compactness that $k$-means seeks. The higher score does not show that $k$-means found better groups.", 4, true],
  ]),
  short({ concept: "density-based-clustering", slug: "pw-bridge-point", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "DBSCAN runs with `minPts` $= 4$ (counting the point itself) on the $1$-D points $0, 1, 2, 5, 8, 9, 10$. The largest gap between neighbouring points is $3$. Find the smallest $\\varepsilon$ that puts all seven points in one cluster, and explain why $\\varepsilon = 3$ is not enough." }, [
    ["value", "The smallest value is $\\varepsilon = 4$.", 3, true],
    ["bridge", "At $\\varepsilon = 3$ the point $5$ has only $3$ points in its neighbourhood ($2$, $5$, $8$), so it is not core and cannot join the two groups, even though it is within reach of both.", 5, true],
  ]),
  short({ concept: "feature-scaling", slug: "pw-scaling-made-it-worse", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "A team standardises the features for a $k$-nearest-neighbours model, fitting the scaler on the training set only. There is no bug, yet validation accuracy falls clearly. What does standardising assume about the features, and how could it have made this model worse?" }, [
    ["assumption", "Standardising gives every feature the same spread, and so about equal weight in the distance. It therefore assumes, in effect, that all features are about equally relevant.", 3, true],
    ["mechanism", "The original scales happened to give informative features more weight; after scaling, irrelevant or noisy features count as much and change which neighbours are nearest. Another valid mechanism also counts, such as an outlier inflating one feature's standard deviation and shrinking a useful feature.", 4, true],
  ]),
  short({ concept: "feature-selection", slug: "pw-forward-misses-pair", cognitive: "explain", level: 6, seconds: 150,
    stem: "Validation errors for a model using each set of features are: none $20$; $A$ $12$; $B$ $13$; $C$ $15$; $A$ and $B$ $11.5$; $A$ and $C$ $10$; $B$ and $C$ $7$; all three $10.5$. Forward selection adds the best feature at each step and stops when no addition lowers the error. Which set does it return, and why does it miss the best set?" }, [
    ["returns", "It picks $A$ ($12$), then adds $C$ ($10$), and stops because all three give $10.5$; it returns $A$ and $C$.", 4, true],
    ["why", "The best set is $B$ and $C$ ($7$). Forward selection takes $A$ first because $A$ is best alone, and it never removes a feature, so it can never reach a set without $A$.", 5, true],
  ]),
  short({ concept: "hyperparameter-search", slug: "pw-paired-folds", cognitive: "transfer", level: 6.5, seconds: 210,
    stem: "Two configurations are scored on the same $5$ folds. $X$: $0.80, 0.85, 0.90, 0.75, 0.95$. $Y$: $0.79, 0.83, 0.89, 0.73, 0.94$. A colleague says: “The means differ by $0.014$ but the folds vary by about $0.08$, so there is no evidence for either.” Say which configuration you would choose and what is wrong with the argument." }, [
    ["choose", "Choose $X$: it scores higher on every fold, by $0.01$ to $0.02$.", 3, true],
    ["paired", "The folds are shared, so compare fold by fold. Most of the $0.08$ spread is fold difficulty, which affects both equally and cancels in the differences; those vary by only about $0.005$.", 5, true],
    ["caution", "Five folds with overlapping training sets are limited evidence, and a gap this small may not matter in practice.", 1],
  ]),
  short({ concept: "model-interpretability", slug: "pw-twins-share-credit", cognitive: "transfer", level: 7, seconds: 210,
    stem: "Features $A$ and $B$ are exact copies. Knowing $A$, $B$ or both raises a prediction by $12$ from the baseline; knowing $C$ raises it by a further $6$, whatever else is known. Find the Shapley value of each feature, and explain why concluding “$A$ matters no more than $C$” would be misleading." }, [
    ["values", "All three Shapley values are $6$: $A$ and $B$ each add $12$ in the half of orderings where they come before their copy and $0$ otherwise, and $C$ always adds $6$.", 5, true],
    ["misleading", "$A$ and $B$ split the credit for one piece of information worth $12$, twice what $C$ carries; $A$ looks equal to $C$ only because a copy of it is present.", 4, true],
  ]),
  short({ concept: "multi-armed-bandits", slug: "pw-cap-on-bad-pulls", cognitive: "explain", level: 8, seconds: 300,
    stem: "UCB1 pulls the arm with the largest $\\bar{x}_i + b_i$, where $b_i = \\sqrt{\\frac{2\\ln t}{n_i}}$ and $n_i$ is the arm’s count. Suppose that at every round, each sample mean lies within $b_i$ of the arm’s true mean. One arm’s true mean is $\\Delta$ below the best. Show that it can be pulled at round $t$ only if $n_i \\le \\frac{8\\ln t}{\\Delta^{2}}$." }, [
    ["chain", "If the worse arm is pulled, its index is at least the best arm’s index, which is at least the best true mean; and its own index is at most its true mean plus $2b_i$.", 5, true],
    ["solve", "So $\\Delta \\le 2b_i = 2\\sqrt{\\frac{2\\ln t}{n_i}}$, and squaring and rearranging gives $n_i \\le \\frac{8\\ln t}{\\Delta^{2}}$.", 4, true],
  ]),
  short({ concept: "permutation-importance", slug: "pw-drop-both-proposal", cognitive: "transfer", level: 6.5, seconds: 210,
    stem: "A loan model has a test AUC of $0.82$. Permuting one feature at a time lowers it by $0.005$ for income, $0.004$ for salary and $0.030$ for age. Permuting income and salary together lowers it by $0.090$. A colleague wants to drop both income and salary because “neither matters”. Explain what the numbers show, and say what you would do instead." }, [
    ["redundant", "Income and salary carry largely the same information: when one is permuted the model still has the other, so each looks unimportant alone. The joint drop of $0.090$ shows that together they matter more than age.", 5, true],
    ["action", "Do not drop both. Drop at most one, retrain and compare held-out performance, or treat the pair as one group. Any sound check by retraining or grouping counts.", 3, true],
  ]),
  short({ concept: "probabilistic-pca", slug: "pw-posterior-matrix-form", cognitive: "apply", level: 8, seconds: 300,
    stem: "In PPCA, $\\mathbf{z} \\sim \\mathcal{N}(\\mathbf{0}, \\mathbf{I})$ and $\\mathbf{x} \\mid \\mathbf{z} \\sim \\mathcal{N}(\\mathbf{W}\\mathbf{z} + \\boldsymbol{\\mu}, \\sigma^2\\mathbf{I})$. Derive the mean and covariance of $\\mathbf{z}$ given $\\mathbf{x}$." }, [
    ["method", "Uses a valid route: completes the square in $\\mathbf{z}$ in $\\|\\mathbf{z}\\|^2 + \\frac{1}{\\sigma^2}\\|\\mathbf{x} - \\boldsymbol{\\mu} - \\mathbf{W}\\mathbf{z}\\|^2$, or conditions the joint Gaussian of $\\mathbf{z}$ and $\\mathbf{x}$.", 4, true],
    ["result", "With $\\mathbf{M} = \\mathbf{W}^\\top\\mathbf{W} + \\sigma^2\\mathbf{I}$, the mean is $\\mathbf{M}^{-1}\\mathbf{W}^\\top(\\mathbf{x} - \\boldsymbol{\\mu})$ and the covariance $\\sigma^2\\mathbf{M}^{-1}$, or equivalent expressions such as $\\mathbf{W}^\\top(\\mathbf{W}\\mathbf{W}^\\top + \\sigma^2\\mathbf{I})^{-1}(\\mathbf{x} - \\boldsymbol{\\mu})$.", 4, true],
  ]),
  short({ concept: "probability-calibration", slug: "pw-temperature-stuck-bin", cognitive: "explain", level: 7, seconds: 180,
    stem: "A classifier’s reliability table has three bins. Predictions of $0.1$ come true $25\\%$ of the time, predictions of $0.5$ come true $40\\%$ of the time, and predictions of $0.9$ come true $75\\%$ of the time. Temperature scaling replaces each probability by $\\text{sigmoid}(\\text{logit}/T)$. Should $T$ be above or below $1$, and which bin can no value of $T$ fix? Explain both." }, [
    ["direction", "$T$ above $1$: the outer predictions are too extreme, and a larger $T$ pulls them towards $0.5$ ($T = 2$ fixes both exactly, but the value is not required).", 4, true],
    ["stuck", "The $0.5$ bin: its logit is $0$, and $0$ divided by any $T$ is still $0$, so the prediction stays at $0.5$ while the true rate is $0.4$.", 5, true],
  ]),
  short({ concept: "q-learning", slug: "pw-approximate-sweep-error", cognitive: "transfer", level: 8, seconds: 300,
    stem: "Let $T$ be the Bellman optimality operator for $Q$-values, a $\\gamma$-contraction in the sup norm with $\\gamma < 1$ and fixed point $Q^*$. A learner can only apply it approximately: $\\|Q_{k+1} - TQ_k\\|_\\infty \\le \\varepsilon$ for every $k$. Show that in the limit $\\|Q_k - Q^*\\|_\\infty$ is at most $\\frac{\\varepsilon}{1 - \\gamma}$." }, [
    ["recursion", "The triangle inequality, $TQ^* = Q^*$ and the contraction give $\\|Q_{k+1} - Q^*\\|_\\infty \\le \\varepsilon + \\gamma\\|Q_k - Q^*\\|_\\infty$.", 5, true],
    ["limit", "Unrolling gives $\\gamma^k\\|Q_0 - Q^*\\|_\\infty + \\varepsilon(1 + \\gamma + \\gamma^2 + \\cdots)$; the first term vanishes and the series is at most $\\frac{\\varepsilon}{1 - \\gamma}$. Any valid way to solve the recursion counts.", 4, true],
  ]),
  short({ concept: "stacking", slug: "pw-mean-model-goes-backwards", cognitive: "explain", level: 7, seconds: 210,
    stem: "Six rows have targets $2, 4, 6, 8, 10, 12$. The folds are rows $1$–$2$, rows $3$–$4$ and rows $5$–$6$. One base model ignores the features and always predicts the mean target of the rows it was trained on. Work out its out-of-fold prediction for each row. Do these predictions rise or fall as the targets rise, and why?" }, [
    ["table", "The out-of-fold predictions are $9, 9, 7, 7, 5, 5$.", 4, true],
    ["why", "They fall as the targets rise, because holding out a fold with low targets leaves higher targets in the training rows, and the reverse for a high fold.", 5, true],
    ["lesson", "Bonus: a meta-model could read this as a useful negative signal although the base model knows nothing; shuffled folds reduce the effect.", 2],
  ]),
];

export const machineLearning2PanelItems: Item[] = [...choice, ...numeric, ...written].map((item) => ({
  ...item,
  status: "shadow",
}));
