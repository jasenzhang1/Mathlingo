import type { Item, SourceRef } from "../../lib/assessment/types";
import { makeBuilders } from "./authoring";

/**
 * Questions written for the Machine Learning (first half) lessons during the simulated panel
 * review (reports/other-courses-panel.md): two per lesson, each filling a gap
 * that the panel's answers, tickets and forum posts exposed, and each accepted
 * by at least two of three simulated students who answered it blind.
 *
 * They enter as "shadow": served and calibrated, but not counted towards the
 * learner's bar until enough people have answered them (see itemCalibration.ts).
 */
const AUTHORED: SourceRef = {
  id: "mathlingo-authored-machine-learning-1-panel",
  tier: "generated",
  title: "Mathlingo authored item (Machine Learning (first half), panel review)",
};

const { mcq, short, num } = makeBuilders(AUTHORED);

const choice: Item[] = [
  mcq({ concept: "argmax-vs-softmax", slug: "pw-bet-or-pass", cognitive: "transfer", level: 4, seconds: 100,
    stem: "A softmax gives well-calibrated probabilities $0.5$, $0.3$ and $0.2$ for three outcomes. A bet of $1$ unit on them returns $1.8$, $3.2$ and $4.5$ units in total if it wins, and nothing if it loses. You may also not bet. Which choice has the highest expected value?" }, "Make no bet, since every option returns less than its stake on average", [
    ["Bet on outcome $1$, since it is the argmax of the softmax output", "pw-bet-or-pass-m1", "The most probable outcome returns 0.90 on average for each unit staked.", "argmax-vs-softmax"],
    ["Bet on outcome $2$, since it has the largest probability times payout", "pw-bet-or-pass-m2", "It is the best of the three bets, but 0.96 is still less than the 1 unit staked.", "argmax-vs-softmax"],
    ["Bet on outcome $3$, since its payout is largest for the same stake", "pw-bet-or-pass-m3", "Ignores that it wins only one time in five.", "argmax-vs-softmax"],
  ]),
  mcq({ concept: "bias-variance-tradeoff", slug: "pw-gap-versus-floor", cognitive: "transfer", level: 4, seconds: 90,
    stem: "A model has $18\\%$ training error and $25\\%$ validation error. The labels are so noisy that the best achievable error is $17\\%$. Which next step targets the larger problem?" }, "Collect more training data, since the gap of $7$ points is the larger problem", [
    ["Use a bigger model, since an $18\\%$ training error shows strong underfitting", "pw-gap-versus-floor-m1", "Training error is only 1 point above the best achievable error, so little bias is left to remove.", "bias-variance-tradeoff"],
    ["Use a bigger model, since validation error is $8$ points above the best possible", "pw-gap-versus-floor-m2", "Seven of those eight points come from the gap, which a bigger model would tend to widen.", "bias-variance-tradeoff"],
    ["Stop here, since most of the $25\\%$ validation error is noise that cannot be removed", "pw-gap-versus-floor-m3", "Eight points are still above the noise level, so there is room to improve.", "bias-variance-tradeoff"],
  ]),
  mcq({ concept: "classification-vs-regression", slug: "pw-mean-delay-decision", cognitive: "transfer", level: 5.5, seconds: 110,
    stem: "You miss a connection if your flight is more than $30$ minutes late, which costs $500$; rebooking in advance costs $20$. Flight A is always $10$ minutes late. Flight B is on time with probability $0.9$ and $100$ minutes late with probability $0.1$. A regression model correctly predicts a mean delay of $10$ minutes for both. What is the cheapest plan?" }, "Keep A and rebook B, because only B can be more than $30$ minutes late", [
    ["Keep both, because both predicted delays are well under $30$ minutes", "pw-mean-delay-decision-m1", "Thresholding the mean ignores the chance of crossing the limit, which is what the cost depends on.", "classification-vs-regression"],
    ["Rebook both, because missing a connection costs far more than rebooking", "pw-mean-delay-decision-m2", "Compares the raw costs without multiplying by the probability of missing.", "classification-vs-regression"],
    ["Rebook A and keep B, because B is the one that is usually on time", "pw-mean-delay-decision-m3", "Looks at the most likely outcome and ignores the costly one.", "classification-vs-regression"],
  ]),
  mcq({ concept: "confusion-matrices", slug: "pw-two-hospitals-precision", cognitive: "transfer", level: 6, seconds: 130,
    stem: "One model runs at two hospitals, each with $1{,}000$ patients. Hospital A has TP $= 90$, FN $= 10$, FP $= 90$, TN $= 810$. Hospital B has TP $= 360$, FN $= 40$, FP $= 60$, TN $= 540$. Precision is $0.50$ at A and about $0.86$ at B. Does the model separate ill from healthy patients better at B?" }, "No: recall and false positive rate match, and B simply has more ill patients", [
    ["Yes: a higher precision means that the model makes fewer mistakes per patient at B", "pw-two-hospitals-precision-m1", "Both hospitals have $100$ errors per $1{,}000$ patients; precision counts only the flagged ones.", "confusion-matrices"],
    ["Yes: the model finds $360$ ill patients at B but only $90$ at A, so recall is higher", "pw-two-hospitals-precision-m2", "Recall divides by the number of ill patients, and it is the same at both hospitals.", "confusion-matrices"],
    ["No: it does better at A, where there are $810$ true negatives and only $10$ misses", "pw-two-hospitals-precision-m3", "Raw counts reflect how many ill and healthy patients there are; the rates are identical.", "confusion-matrices"],
  ]),
  mcq({ concept: "cross-entropy-loss", slug: "pw-flipped-labels", cognitive: "transfer", level: 5, seconds: 110,
    stem: "For some input the true probability of class $1$ is $0.95$. Before training, every label was flipped independently with probability $0.1$. A fully flexible model is trained to minimise expected cross-entropy on these noisy labels. What probability of class $1$ does it report for this input?" }, "$0.86$, the chance that the recorded label is $1$", [
    ["$0.95$, because random flips cancel out on average", "pw-flipped-labels-m1", "Flips do not cancel: they pull the recorded frequency towards one half.", "cross-entropy-loss"],
    ["$0.855$, the chance that a true $1$ survives the flip", "pw-flipped-labels-m2", "Forgets true zeros that are flipped into ones.", "cross-entropy-loss"],
    ["$1$, because the most common recorded label is $1$", "pw-flipped-labels-m3", "Cross-entropy is minimised by the probability, not by the most likely label.", "cross-entropy-loss"],
  ]),
  mcq({ concept: "curse-of-dimensionality", slug: "pw-recorded-versus-intrinsic", cognitive: "transfer", level: 6, seconds: 120,
    stem: "Dataset P has $10{,}000$ images of $1{,}000$ pixels, all of one object, evenly covering two camera angles that change the image smoothly. Dataset Q has $10{,}000$ points spread uniformly over a cube with $20$ independent features. The target varies smoothly in both. Where are the $10$ nearest neighbours of a point more local, and why?" }, "In P: they span about $3\\%$ of each angle's range, against $70\\%$ of each axis in Q", [
    ["In Q: it has $20$ dimensions while P has $1{,}000$, and fewer dimensions are always better", "pw-recorded-versus-intrinsic-m1", "Counts recorded pixels, although the images vary in only two directions.", "curse-of-dimensionality"],
    ["In neither: both have $10{,}000$ points, so $10$ neighbours cover $0.1\\%$ of each range", "pw-recorded-versus-intrinsic-m2", "A share 0.001 of the volume needs side 0.001 to the power 1/d, not 0.001.", "curse-of-dimensionality"],
    ["In Q: its features are independent, so each of them narrows the neighbourhood further", "pw-recorded-versus-intrinsic-m3", "Independent features make the space larger, so neighbours lie further apart.", "curse-of-dimensionality"],
  ]),
  mcq({ concept: "data-leakage", slug: "pw-loan-table-timestamps", cognitive: "apply", level: 6, seconds: 140,
    stem: "A bank decides on $3$ May whether to grant a loan, and predicts whether it will default. The training table has four columns for this loan. “Score” is a credit score pulled on $2$ May. “Income” was typed in on $3$ May and overwritten on $20$ May with a verified figure if the loan was granted. “Branch rate” is the default rate of the branch’s loans that finished before $1$ May. “Calls” counts calls to the customer in the $90$ days after the loan. Which columns are safe to use as stored?" }, "Score and branch rate only", [
    ["Score only, without branch rate", "pw-loan-table-timestamps-m1", "The branch rate uses outcomes of other loans that were already known before the decision, so it is legitimate.", "data-leakage"],
    ["Score, income and branch rate", "pw-loan-table-timestamps-m2", "The stored income may be the figure verified after the decision, which did not exist at prediction time.", "data-leakage"],
    ["Score and income only", "pw-loan-table-timestamps-m3", "Income was overwritten after the decision, while the branch rate uses only outcomes known beforehand.", "data-leakage"],
  ]),
  mcq({ concept: "decision-tree", slug: "pw-split-is-not-a-cause", cognitive: "transfer", level: 3, seconds: 110,
    stem: "A tree predicting hospital deaths splits first on “treated in intensive care”, and the intensive-care branch has the higher death rate. A manager concludes that closing intensive care would save lives. Which reply is right?" }, "The conclusion fails: sicker patients are sent there, so the split shows association, not effect.", [
    ["The conclusion holds if the tree also predicts deaths accurately on patients it has not seen.", "pw-split-is-not-a-cause-m1", "Thinks predictive accuracy on new data proves a causal effect.", "classification-vs-regression"],
    ["The conclusion fails only if refitting on resampled patients gives a different root split.", "pw-split-is-not-a-cause-m2", "Treats stability of a split as evidence that it is causal.", "decision-tree"],
    ["The conclusion holds: the root split is always the feature with the largest effect on the outcome.", "pw-split-is-not-a-cause-m3", "Reads the most useful predictor as the strongest cause.", "decision-tree"],
  ]),
  mcq({ concept: "gradient-descent", slug: "pw-descent-lemma-quartic", cognitive: "transfer", level: 7, seconds: 130,
    stem: "If the gradient of $f$ is $L$-Lipschitz, any step $0 < \\eta < \\frac{2}{L}$ lowers $f$ (unless the gradient is already zero). A student minimises $f(x) = x^4$ from $x = 3$ with $\\eta = 0.1$, and the loss goes up. Which explanation is right?" }, "The slope of the gradient, $12x^2$, has no upper bound, so no single $L$ covers all $x$", [
    ["The function $x^4$ is not convex near $0$, so the promised decrease does not apply", "pw-descent-lemma-quartic-m1", "x^4 is convex, and the decrease result does not need convexity anyway.", "gradient-descent"],
    ["The second derivative at the minimum is $0$, so gradient descent cannot approach it", "pw-descent-lemma-quartic-m2", "Zero curvature at the minimum makes convergence slow; it does not make the first step raise the loss.", "gradient-descent"],
    ["The result holds only on average over many steps, so one increase is allowed", "pw-descent-lemma-quartic-m3", "With a valid L the decrease holds at every single step.", "gradient-descent"],
  ]),
  mcq({ concept: "hyperparameters", slug: "pw-edge-of-the-grid", cognitive: "apply", level: 6, seconds: 110,
    stem: "A ridge classifier is tried at penalties $\\lambda = 0.01, 0.1, 1, 10$. Training accuracies are $0.80, 0.78, 0.74, 0.70$, and validation accuracies are $0.79, 0.77, 0.73, 0.70$. What is the most sensible next step?" }, "Try penalties below $0.01$, as accuracy is still rising at the edge of the grid", [
    ["Ship $\\lambda = 10$, as its training and validation accuracies are the closest together", "pw-edge-of-the-grid-m1", "A small gap alone is not the goal; this model is the worst on validation data because it underfits.", "overfitting-underfitting"],
    ["Ship $\\lambda = 0.01$, as the highest validation accuracy marks the best penalty", "pw-edge-of-the-grid-m2", "The best value tried sits at the edge of the grid, so the true optimum may lie beyond it.", "hyperparameters"],
    ["Collect more data at $\\lambda = 0.01$, as training accuracy exceeds validation accuracy", "pw-edge-of-the-grid-m3", "A gap of only $0.01$ is not the sign of overfitting that more data would cure; both scores are low.", "overfitting-underfitting"],
  ]),
  mcq({ concept: "k-fold-cross-validation", slug: "pw-paired-fold-gap", cognitive: "transfer", level: 6.5, seconds: 150,
    stem: "Models A and B are scored on the same $5$ folds. A gets $0.82, 0.85, 0.79, 0.88, 0.81$ and B gets $0.80, 0.84, 0.78, 0.86, 0.80$. The means are $0.830$ and $0.816$, and each model’s scores have a standard deviation of about $0.03$. What is the best reading of the gap?" }, "It looks real: fold by fold, A leads by $0.01$ to $0.02$, a spread far smaller than $0.03$", [
    ["It looks like noise: the gap of $0.014$ is less than half of the $0.03$ spread across folds", "pw-paired-fold-gap-m1", "The spread across folds is mostly shared fold difficulty, which cancels when the models are compared fold by fold.", "variance"],
    ["It looks like noise: with only $5$ folds, no difference between two models can be detected", "pw-paired-fold-gap-m2", "A small number of folds limits precision, but a consistent paired difference is still evidence.", "k-fold-cross-validation"],
    ["It is exactly $0.014$: averaging over all the folds removes the randomness in both the scores", "pw-paired-fold-gap-m3", "Averaging over folds reduces the noise but does not remove it, because the data are still one finite sample.", "expectation"],
  ]),
  mcq({ concept: "kernel", slug: "pw-spot-the-invalid-function", cognitive: "transfer", level: 6, seconds: 130,
    stem: "For real numbers $x$ and $z$, which of these functions is not a valid kernel?" }, "$k(x, z) = (xz - 1)^2$", [
    ["$k(x, z) = \\cos(x - z)$", "pw-spot-the-invalid-function-m1", "Thinks a repeating similarity cannot be an inner product, but $\\phi(x) = [\\cos x, \\sin x]$ works.", "kernel"],
    ["$k(x, z) = x^3z^3$", "pw-spot-the-invalid-function-m2", "Thinks a kernel cannot take negative values, but this is an inner product with $\\phi(x) = x^3$.", "kernel"],
    ["$k(x, z) = 5$", "pw-spot-the-invalid-function-m3", "Thinks a kernel must depend on its inputs, but the constant feature $\\phi(x) = \\sqrt{5}$ works.", "kernel"],
  ]),
  mcq({ concept: "knn", slug: "pw-scaling-flips-neighbour", cognitive: "apply", level: 4.5, seconds: 100,
    stem: "A query has income $50{,}000$ and age $30$. Training point P (class P) has income $50{,}500$ and age $60$. Training point Q (class Q) has income $58{,}000$ and age $32$. The standard deviations are $20{,}000$ for income and $10$ for age. What does $1$-NN with Euclidean distance predict on the raw features, and then on the standardised features?" }, "P on the raw features, then Q after standardising", [
    ["Q on the raw features, and still Q after standardising", "pw-scaling-flips-neighbour-m1", "Judges closeness by eye in relative terms, instead of computing raw distances where income dominates.", "knn"],
    ["Q on the raw features, then P after standardising", "pw-scaling-flips-neighbour-m2", "Reverses the effect: thinks the age gap dominates raw distances and that scaling removes it.", "knn"],
    ["P on the raw features, and still P after standardising", "pw-scaling-flips-neighbour-m3", "Thinks scaling shrinks all distances alike and keeps their order.", "knn"],
  ]),
  mcq({ concept: "knn", slug: "pw-scaling-inside-folds", cognitive: "transfer", level: 4, seconds: 90,
    stem: "A student standardises all $500$ rows using the overall means and standard deviations, then runs $5$-fold cross-validation to choose $k$ for $k$-NN. What should change?" }, "In each round, compute the means and SDs from the training folds and apply them to the held-out fold.", [
    ["Nothing: standardising never looks at the labels, so no information about the held-out fold can leak.", "pw-scaling-inside-folds-m1", "Thinks only labels can leak, though the held-out features shift the means and SDs.", "knn"],
    ["Run the cross-validation on the raw features, then standardise once the best $k$ has been chosen.", "pw-scaling-inside-folds-m2", "Thinks the best $k$ does not depend on scaling, though scaling changes who the neighbours are.", "knn"],
    ["In each round, standardise the held-out fold with its own means and SDs, separately from the training folds.", "pw-scaling-inside-folds-m3", "Scales the two parts differently, so equal raw values no longer match and distances are distorted.", "knn"],
  ]),
  mcq({ concept: "lda", slug: "pw-fisher-correlated-direction", cognitive: "transfer", level: 5.5, seconds: 110,
    stem: "Two classes have means $[0, 0]$ and $[1, 0]$ and the same covariance $\\begin{bmatrix} 5 & 4 \\\\ 4 & 5 \\end{bmatrix}$. Points are projected onto one direction. Which direction separates the two classes best, in the sense of Fisher’s criterion?" }, "$[5, -4]$", [
    ["$[1, 0]$", "pw-fisher-correlated-direction-m1", "Uses the line joining the means and ignores the within-class correlation.", "lda"],
    ["$[5, 4]$", "pw-fisher-correlated-direction-m2", "Multiplies the mean difference by the covariance instead of by its inverse.", "lda"],
    ["$[1, 1]$", "pw-fisher-correlated-direction-m3", "Picks the direction of largest variance, as PCA would, though that is where the classes overlap most.", "lda"],
  ]),
  mcq({ concept: "mercers-theorem", slug: "pw-witness-vector-for-max", cognitive: "apply", level: 4, seconds: 120,
    stem: "Someone proposes $k(x, z) = \\max(x, z)$ as a kernel on the positive numbers. Using the points $1$ and $2$, can the Gram matrix $\\mathbf{K}$ show that it is invalid?" }, "Yes: $\\mathbf{c} = [1, -1]$ gives $\\mathbf{c}^\\top\\mathbf{K}\\mathbf{c} = -1$, and one such vector is enough.", [
    ["No: every entry of $\\mathbf{K}$ is positive, so $\\mathbf{c}^\\top\\mathbf{K}\\mathbf{c}$ can never be negative.", "pw-witness-vector-for-max-m1", "Confuses positive entries with positive semidefinite; $\\mathbf{c}$ may have negative entries.", "positive-definite-matrices"],
    ["No: $\\mathbf{K}$ is symmetric with a positive diagonal, which is all that a valid kernel needs.", "pw-witness-vector-for-max-m2", "Treats two necessary conditions as sufficient.", "mercers-theorem"],
    ["No: $\\mathbf{c} = [1, 1]$ gives $\\mathbf{c}^\\top\\mathbf{K}\\mathbf{c} = 7$, so not every vector gives a negative value.", "pw-witness-vector-for-max-m3", "Reverses the quantifier: one negative value is enough to fail, and a positive value proves nothing.", "mercers-theorem"],
  ]),
  mcq({ concept: "mini-batch-sgd", slug: "pw-plateau-not-noise", cognitive: "transfer", level: 6, seconds: 100,
    stem: "The loss over the full training set stops falling at $0.40$. Raising the batch size from $32$ to $512$ at the same learning rate leaves it at $0.40$, and so does dividing the learning rate by $10$. Which explanation fits both results best?" }, "The floor is not gradient noise; the model may be unable to fit the data better", [
    ["Gradient noise sets the floor; an even larger batch is needed to lower it", "pw-plateau-not-noise-m1", "A noise floor scales with learning rate over batch size, so both changes would already have lowered it.", "mini-batch-sgd"],
    ["The learning rate is too large; the updates jump back and forth over the minimum", "pw-plateau-not-noise-m2", "Dividing the learning rate by 10 would then have lowered the loss.", "stochastic-gradient-descent"],
    ["The batch is too large; there is too little noise for the loss to keep falling", "pw-plateau-not-noise-m3", "The plateau was already there at batch size 32.", "mini-batch-sgd"],
  ]),
  mcq({ concept: "ml-introduction", slug: "pw-leak-feature-selection", cognitive: "transfer", level: 6, seconds: 100,
    stem: "There are $50$ patients with coin-flip labels and $10{,}000$ measurements each, all pure noise. A team keeps the $20$ measurements that correlate best with the labels over all $50$ patients, then runs $5$-fold cross-validation on those $20$ and reports about $2\\%$ error. What error should they expect on new patients?" }, "About $50\\%$, because the held-out labels already helped to choose the measurements", [
    ["About $2\\%$, because every fold was scored on patients left out of training", "pw-leak-feature-selection-m1", "The folds were held out from fitting but not from the selection step, so their labels leaked.", "ml-introduction"],
    ["About $10\\%$, because each fold trains on only $40$ of the $50$ patients", "pw-leak-feature-selection-m2", "Slightly smaller training folds cannot explain a signal that does not exist.", "ml-introduction"],
    ["About $20\\%$, because one patient in five is held out in every fold", "pw-leak-feature-selection-m3", "Confuses the held-out share of the data with an error rate.", "ml-introduction"],
  ]),
  mcq({ concept: "momentum", slug: "pw-slow-waves", cognitive: "transfer", level: 7.5, seconds: 170,
    stem: "On a loss $\\frac{h}{2}w^2$ with $\\eta h = 0.01$, momentum updates $v \\leftarrow \\beta v + hw$ and $w \\leftarrow w - \\eta v$. With $\\beta = 0.99$ the loss falls in long, slow waves. When $w$ oscillates like this, the height of its waves shrinks by a factor $\\sqrt{\\beta}$ per step. Which change makes them die out fastest?" }, "Lower $\\beta$ to $0.9$ and keep $\\eta$", [
    ["Divide $\\eta$ by $10$ and keep $\\beta$", "pw-slow-waves-m1", "The waves become longer, but their height still shrinks by only 0.995 per step.", "momentum"],
    ["Multiply $\\eta$ by $10$ and keep $\\beta$", "pw-slow-waves-m2", "The waves become shorter, but their decay per step does not depend on the learning rate.", "momentum"],
    ["Raise $\\beta$ to $0.999$ and keep $\\eta$", "pw-slow-waves-m3", "More memory makes the decay slower: about 0.9995 per step.", "momentum"],
  ]),
  mcq({ concept: "multiclass-classification", slug: "pw-missed-malignant-gap", cognitive: "transfer", level: 6.5, seconds: 170,
    stem: "A model sorts $1{,}000$ scans. Of $900$ healthy, it calls $890$ healthy and $10$ benign. Of $80$ benign, it calls $50$ benign and $30$ healthy. Of $20$ malignant, it calls $10$ healthy and $10$ benign. Take $F_1$ as $0$ for a class with no correct calls. Which reading of micro-$F_1$ and macro-$F_1$ is right?" }, "Micro $0.94$, macro $0.55$: macro is pulled down by a class the model never finds", [
    ["Micro $0.94$, macro $0.82$: macro averages only the classes the model has predicted", "pw-missed-malignant-gap-m1", "Macro-$F_1$ averages over every class, so the malignant score of $0$ must be included.", "multiclass-classification"],
    ["Micro $0.94$, macro $0.94$: the two agree when each scan belongs to just one class", "pw-missed-malignant-gap-m2", "With one label per scan, micro-$F_1$ equals accuracy, but macro-$F_1$ still weights classes equally and can differ.", "multiclass-classification"],
    ["Micro $0.55$, macro $0.94$: macro follows the healthy scans, which are the majority", "pw-missed-malignant-gap-m3", "The names are swapped: micro pools all scans and follows the majority class.", "multiclass-classification"],
  ]),
  mcq({ concept: "naive-bayes", slug: "pw-copied-feature-flips-class", cognitive: "transfer", level: 6, seconds: 120,
    stem: "Classes A and B have equal priors. Binary features $x_1$ and $x_2$ are always equal, and $x_1 = 1$ is twice as likely under A as under B. Feature $x_3$ is independent of the others given the class, and $x_3 = 1$ is three times as likely under B as under A. All three features equal $1$. What odds of A to B does naive Bayes compute, and what are the exact odds?" }, "Naive Bayes $\\frac{4}{3}$, exact $\\frac{2}{3}$", [
    ["Naive Bayes $\\frac{2}{3}$, exact $\\frac{2}{3}$", "pw-copied-feature-flips-class-m1", "Thinks naive Bayes ignores a repeated feature.", "naive-bayes"],
    ["Naive Bayes $\\frac{4}{3}$, exact $\\frac{4}{3}$", "pw-copied-feature-flips-class-m2", "Treats the copy as fresh evidence, so sees no error in the naive calculation.", "naive-bayes"],
    ["Naive Bayes $\\frac{2}{3}$, exact $\\frac{4}{3}$", "pw-copied-feature-flips-class-m3", "Swaps the two: thinks the exact rule counts both copies and naive Bayes simplifies them away.", "naive-bayes"],
  ]),
  mcq({ concept: "overfitting-underfitting", slug: "pw-more-data-hurts", cognitive: "transfer", level: 7, seconds: 140,
    stem: "A linear model with $40$ coefficients is fitted by least squares to noisy data, taking the solution with the smallest coefficients whenever several fit perfectly. Its test error is lower with $20$ examples than with $40$. What explains this?" }, "At $40$ examples only one perfect fit is left, and matching the noise forces huge coefficients", [
    ["At $40$ examples the model starts to underfit, because it has too few coefficients", "pw-more-data-hurts-m1", "With 40 coefficients it still fits 40 generic examples perfectly, so it is not underfitting.", "overfitting-underfitting"],
    ["At $20$ examples the model cannot fit the training noise, so it has less variance", "pw-more-data-hurts-m2", "With 40 coefficients and 20 examples it fits the training set, noise included, perfectly.", "overfitting-underfitting"],
    ["At $20$ examples there are fewer noisy labels, and test error grows with their number", "pw-more-data-hurts-m3", "If that were the reason, error would keep rising beyond 40 examples; instead it falls again.", "variance"],
  ]),
  mcq({ concept: "overfitting-underfitting", slug: "pw-winner-is-optimistic", cognitive: "transfer", level: 5.5, seconds: 100,
    stem: "Polynomials of degree $1, 3, 5, 9$ have training errors of $20, 12, 7, 1$ percent and errors of $21, 14, 13, 19$ percent on one small validation set. You choose degree $5$. What is the best statement about its error on new data?" }, "Probably a little above $13\\%$, because it was picked for having the lowest score", [
    ["Exactly $13\\%$ on average, because the validation points were not used for fitting", "pw-winner-is-optimistic-m1", "The validation set was used to choose the degree, so the winning score tends to be too low.", "overfitting-underfitting"],
    ["About $10\\%$, because the truth lies midway between training and validation error", "pw-winner-is-optimistic-m2", "Training error is optimistic and gives no reason to lower the validation estimate.", "overfitting-underfitting"],
    ["Probably a little below $13\\%$, because degree $9$ shows that more flexibility helps", "pw-winner-is-optimistic-m3", "Degree 9 has lower training error but higher validation error, a sign of overfitting.", "overfitting-underfitting"],
  ]),
  mcq({ concept: "pca", slug: "pw-top-component-useless-for-labels", cognitive: "transfer", level: 6, seconds: 110,
    stem: "Feature $1$ has the same distribution in both of two equally common classes, with variance $100$. Feature $2$ is near $+1$ in one class and near $-1$ in the other. The features are independent within each class. You run PCA without scaling, keep only PC1 and train a classifier on it. What accuracy should you expect on new data?" }, "About $50\\%$: PC1 is essentially feature $1$, which looks the same in both classes.", [
    ["About $50\\%$: principal components are uncorrelated, so no single one can predict a label.", "pw-top-component-useless-for-labels-m1", "Thinks being uncorrelated with each other makes components uninformative, though PC2 alone separates the classes.", "pca"],
    ["Near $100\\%$: PC1 points along the line joining the two class means, where they differ most.", "pw-top-component-useless-for-labels-m2", "Confuses PCA with a supervised method such as LDA; PCA never sees the labels.", "pca"],
    ["Near $100\\%$: PC1 keeps about $99\\%$ of the variance, so it keeps nearly all the class information.", "pw-top-component-useless-for-labels-m3", "Equates variance retained with information about the label.", "pca"],
  ]),
  mcq({ concept: "precision-recall-f1", slug: "pw-battery-robot-two-thresholds", cognitive: "apply", level: 6, seconds: 170,
    stem: "A recycling line carries $200$ items, of which $40$ are batteries. At a strict threshold a robot pulls out $50$ items, $30$ of them batteries. At a loose threshold it pulls out $90$ items, $36$ of them batteries. With $F_\\beta = \\frac{(1 + \\beta^{2})PR}{\\beta^{2}P + R}$, which threshold wins on $F_1$ and which on $F_2$?" }, "Strict wins on $F_1$, and loose wins on $F_2$", [
    ["Loose wins on $F_1$, and strict wins on $F_2$", "pw-battery-robot-two-thresholds-m1", "This reverses the role of $\\beta$: $\\beta = 2$ favours recall, which is higher at the loose threshold.", "precision-recall-f1"],
    ["Strict wins on both $F_1$ and $F_2$", "pw-battery-robot-two-thresholds-m2", "Precision drops from $0.6$ to $0.4$, but $F_2$ gives enough weight to the recall gain from $0.75$ to $0.9$ to offset it.", "precision-recall-f1"],
    ["Loose wins on both $F_1$ and $F_2$", "pw-battery-robot-two-thresholds-m3", "The extra $6$ batteries come with $34$ extra false alarms, which lowers $F_1$ from about $0.67$ to $0.55$.", "precision-recall-f1"],
  ]),
  mcq({ concept: "predictive-values", slug: "pw-treat-on-a-positive", cognitive: "transfer", level: 6.5, seconds: 190,
    stem: "Treating an ill person gains $8$ health points, and treating a healthy person loses $2$. Not treating scores $0$. A test has sensitivity $0.90$ and specificity $0.85$. It is used in a village where $3\\%$ are ill and in a clinic where $10\\%$ are ill. Where should a positive result lead to treatment?" }, "Only in the clinic, because its PPV is above $0.2$ and the village’s is below $0.2$", [
    ["In neither place, because the PPV is below $0.5$ in the village and in the clinic", "pw-treat-on-a-positive-m1", "The break-even probability is $0.5$ only if the gain and the loss are equal; here it is $0.2$.", "predictive-values"],
    ["In both places, because the test finds $90\\%$ of ill people wherever it is used", "pw-treat-on-a-positive-m2", "Sensitivity is the chance of a positive given illness, not the chance of illness given a positive.", "bayes-rule"],
    ["In both places, because a positive result raises the chance of illness above $0.2$", "pw-treat-on-a-positive-m3", "In the village the PPV is only about $0.16$, because false positives from the many healthy people dominate.", "predictive-values"],
  ]),
  mcq({ concept: "pruning-trees", slug: "pw-xor-pruning-path", cognitive: "transfer", level: 7, seconds: 170,
    stem: "On balanced XOR data, a tree splits on $x_1$ and then splits both children on $x_2$, giving $4$ pure leaves. The first split alone leaves the training error at $0.5$. As $\\alpha$ rises from $0$, which tree sizes (numbers of leaves) does cost-complexity pruning pass through?" }, "$4$, then $1$", [
    ["$1$ for every $\\alpha > 0$", "pw-xor-pruning-path-m1", "Judges the root split by its own zero gain, as early stopping does, instead of judging the whole subtree.", "pruning-trees"],
    ["$4$, then $2$, then $1$", "pw-xor-pruning-path-m2", "Collapses the two identical children together, but the root has a lower error increase per leaf removed.", "pruning-trees"],
    ["$4$, then $3$, then $2$, then $1$", "pw-xor-pruning-path-m3", "Assumes pruning always removes one leaf at a time from the bottom, without comparing the root’s cost per leaf.", "pruning-trees"],
  ]),
  mcq({ concept: "qda", slug: "pw-two-discriminants", cognitive: "apply", level: 5, seconds: 150,
    stem: "QDA with equal priors has class $1$ with mean $[0, 0]$ and covariance $\\mathbf{I}$, and class $2$ with mean $[4, 0]$ and covariance $\\operatorname{diag}(4, 9)$. Leaving out constants shared by both classes, what are the discriminants at $\\mathbf{x} = [2, 0]$, and which class is predicted?" }, "$\\delta_1 = -2.00$ and $\\delta_2 = -2.29$, so class $1$", [
    ["$\\delta_1 = -2.00$ and $\\delta_2 = -4.08$, so class $1$", "pw-two-discriminants-m1", "Leaves out the factor $\\frac{1}{2}$ on the log-determinant.", "qda"],
    ["$\\delta_1 = -2.00$ and $\\delta_2 = -0.50$, so class $2$", "pw-two-discriminants-m2", "Compares Mahalanobis distances only and forgets the log-determinant term.", "qda"],
    ["$\\delta_1 = -2.00$ and $\\delta_2 = 1.29$, so class $2$", "pw-two-discriminants-m3", "Adds half the log-determinant instead of subtracting it.", "qda"],
  ]),
  mcq({ concept: "rbf", slug: "pw-identity-gram-diagnosis", cognitive: "transfer", level: 6, seconds: 120,
    stem: "An RBF SVM on two balanced classes gets $100\\%$ training accuracy and $50\\%$ validation accuracy. All $1000$ training points are support vectors, and every off-diagonal kernel value is below $10^{-6}$. Which change is most likely to help?" }, "Lower $\\gamma$: each point is similar only to itself, so nothing carries over to new points.", [
    ["Raise $C$: validation errors show that margin violations are not penalised enough.", "pw-identity-gram-diagnosis-m1", "Confuses validation errors with training violations; the training set is already fitted perfectly.", "rbf"],
    ["Lower $C$: this is overfitting, and allowing more slack is enough to cure it here.", "pw-identity-gram-diagnosis-m2", "Treats $C$ as the cure for all overfitting, but new points still have almost no similarity to any training point.", "rbf"],
    ["Raise $\\gamma$: wider bumps would let neighbouring training points share information.", "pw-identity-gram-diagnosis-m3", "Reads $\\gamma$ as a width; a larger $\\gamma$ makes the bumps narrower.", "rbf"],
  ]),
  mcq({ concept: "roc-curves", slug: "pw-same-auc-two-clinics", cognitive: "transfer", level: 6, seconds: 160,
    stem: "Two models rank the same $4$ ill and $4$ healthy patients from highest to lowest score. Model A’s order is ill, ill, ill, healthy, healthy, healthy, healthy, ill. Model B’s order is healthy, ill, ill, ill, ill, healthy, healthy, healthy. Clinic one accepts no false alarms. Clinic two accepts one false alarm among the $4$ healthy patients. Which model finds more ill patients for each clinic?" }, "Model A for clinic one, and model B for clinic two", [
    ["Model B for clinic one, and model A for clinic two", "pw-same-auc-two-clinics-m1", "Model B’s top score is a healthy patient, so with no false alarms allowed it finds nobody.", "roc-curves"],
    ["Model A for both clinics, as its top three are all ill", "pw-same-auc-two-clinics-m2", "With one false alarm allowed, model A still finds $3$ ill patients but model B finds all $4$.", "roc-curves"],
    ["Either model for both clinics, as their AUCs are equal", "pw-same-auc-two-clinics-m3", "Both AUCs are $0.75$, but equal areas can hide different sensitivities at a given false positive rate.", "roc-curves"],
  ]),
  mcq({ concept: "sensitivity-and-specificity", slug: "pw-cutoff-by-setting", cognitive: "transfer", level: 6.5, seconds: 200,
    stem: "A blood test can be read at three cut-offs. The low one has sensitivity $0.95$ and specificity $0.70$, the middle one $0.85$ and $0.90$, and the high one $0.60$ and $0.98$. A missed case costs $10$ times as much as a false alarm. Which cut-offs give the lowest expected cost in a town screening where $2\\%$ are ill, and in a specialist clinic where $40\\%$ are ill?" }, "High for the town and low for the clinic, as false alarms add up where illness is rare", [
    ["Low for the town and high for the clinic, as rare cases are the ones easiest to miss", "pw-cutoff-by-setting-m1", "With $2\\%$ ill there are few cases to miss, while false alarms among the healthy dominate the cost.", "sensitivity-and-specificity"],
    ["Low for both, as a miss costs $10$ times more than a false alarm in either setting", "pw-cutoff-by-setting-m2", "The cost per error must be multiplied by how many ill and healthy people there are.", "sensitivity-and-specificity"],
    ["Middle for both, as it has the highest sum of sensitivity and specificity of the three", "pw-cutoff-by-setting-m3", "That sum ignores both prevalence and the unequal costs.", "sensitivity-and-specificity"],
  ]),
  mcq({ concept: "splitting-criteria", slug: "pw-error-ties-gini-decides", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "A node has $40$ examples of class P and $40$ of class Q. Split $1$ gives children with (P, Q) counts $(30, 10)$ and $(10, 30)$. Split $2$ gives $(20, 40)$ and $(20, 0)$. How do misclassification error and Gini impurity, each weighted by child size, compare the two splits?" }, "Misclassification error ties, and Gini prefers split $2$.", [
    ["Both criteria tie, because each split leaves $20$ errors.", "pw-error-ties-gini-decides-m1", "Assumes that equal error counts mean equal Gini.", "splitting-criteria"],
    ["Both criteria prefer split $2$, because it creates a pure child.", "pw-error-ties-gini-decides-m2", "Thinks every criterion rewards purity, but the other child makes $20$ errors.", "splitting-criteria"],
    ["Misclassification error ties, and Gini prefers split $1$.", "pw-error-ties-gini-decides-m3", "Thinks two moderately improved children beat one pure child, without weighting the impurities.", "splitting-criteria"],
  ]),
  mcq({ concept: "stochastic-gradient-descent", slug: "pw-same-budget-noise", cognitive: "transfer", level: 6.5, seconds: 130,
    stem: "Per-example gradients have independent noise with standard deviation $\\sigma$. Plan 1 takes $100$ single-example steps of size $\\eta$. Plan 2 takes one step of size $100\\eta$ using the average gradient of $100$ examples. The true gradient hardly changes along the way. How does the noise in the total movement compare?" }, "Both plans have standard deviation $10\\eta\\sigma$", [
    ["Plan 2 has $10$ times less, since averaging divides the noise by $10$", "pw-same-budget-noise-m1", "Forgets that the averaged gradient is then multiplied by a step 100 times larger.", "stochastic-gradient-descent"],
    ["Plan 1 has $10$ times more, since the noise of $100$ steps adds up", "pw-same-budget-noise-m2", "Independent noise adds in variance, so 100 small steps give 10, not 100, times one step.", "variance"],
    ["Plan 2 has $10$ times more, since its step is $100$ times larger", "pw-same-budget-noise-m3", "Compares with a sum of 100 steps wrongly, ignoring that their noise also accumulates.", "stochastic-gradient-descent"],
  ]),
  mcq({ concept: "supervised-vs-unsupervised-learning", slug: "pw-cluster-assumption-fails", cognitive: "transfer", level: 6, seconds: 90,
    stem: "Unlabelled points form two dense round blobs, one on the left and one on the right. The true class depends only on height: points above the horizontal line through both centres are class $1$, the rest class $0$. A method clusters all the points and gives each blob the majority label of its few labelled points. As unlabelled data grows, its accuracy tends to" }, "$50\\%$, because the gap between the blobs is not the class boundary", [
    ["$100\\%$, because more data locates the two blobs exactly", "pw-cluster-assumption-fails-m1", "Finding the blobs exactly does not help when blobs do not match classes.", "supervised-vs-unsupervised-learning"],
    ["$75\\%$, because one blob will be labelled correctly and one by chance", "pw-cluster-assumption-fails-m2", "No single label is right for more than half of either blob.", "supervised-vs-unsupervised-learning"],
    ["$0\\%$, because the clusters are at right angles to the classes", "pw-cluster-assumption-fails-m3", "Unrelated clusters give chance accuracy, not systematically reversed labels.", "supervised-vs-unsupervised-learning"],
  ]),
  mcq({ concept: "svm", slug: "pw-moving-a-misclassified-outlier", cognitive: "transfer", level: 6.5, seconds: 130,
    stem: "In a trained linear soft-margin SVM, one training point is badly misclassified, with $y_if(\\mathbf{x}_i) = -5$. It is moved even further into the wrong side and the SVM is refitted. What can happen to the boundary?" }, "It can move: the point has $\\alpha_i = C$, so its position still enters $\\mathbf{w} = \\sum_i \\alpha_iy_i\\mathbf{x}_i$.", [
    ["It can move: the point’s loss grows with the square of its distance, so $\\alpha_i$ rises above $C$.", "pw-moving-a-misclassified-outlier-m1", "Confuses hinge loss, which is linear, with squared loss, and ignores the cap $\\alpha_i \\le C$.", "svm"],
    ["It cannot move: $\\alpha_i$ is already capped at $C$, so the point’s pull on $\\mathbf{w}$ is fixed.", "pw-moving-a-misclassified-outlier-m2", "Overlooks that the contribution to $\\mathbf{w}$ is $\\alpha_iy_i\\mathbf{x}_i$, which changes when $\\mathbf{x}_i$ does.", "svm"],
    ["It cannot move: the point is far from the boundary, so it has $\\alpha_i = 0$ and no influence.", "pw-moving-a-misclassified-outlier-m3", "Applies to all distant points what holds only for correctly classified ones beyond the margin.", "svm"],
  ]),
  mcq({ concept: "svms-for-regression", slug: "pw-epsilon-from-noise", cognitive: "transfer", level: 4, seconds: 100,
    stem: "A sensor’s readings are known to be off by up to about $\\pm 0.5$, spread evenly over that range. An SVR with $\\epsilon = 0.01$ makes $97\\%$ of the training points support vectors. Which $\\epsilon$ is the most sensible to try next?" }, "About $0.5$, so that errors the sensor makes anyway cost nothing", [
    ["About $0.001$, since a narrower tube always gives more accurate predictions", "pw-epsilon-from-noise-m1", "Confuses fitting the training readings closely with predicting well, and fits the noise.", "svms-for-regression"],
    ["About $5$, since the best tube is one that leaves no support vectors", "pw-epsilon-from-noise-m2", "Treats sparsity as the goal; so wide a tube also ignores real changes in the signal.", "svms-for-regression"],
    ["Exactly $0$, since the loss is then squared error, which suits sensor noise", "pw-epsilon-from-noise-m3", "Thinks $\\epsilon = 0$ gives least squares, but it gives absolute error.", "svms-for-regression"],
  ]),
  mcq({ concept: "training-validation-test-set", slug: "pw-no-show-rate-leak", cognitive: "transfer", level: 6, seconds: 100,
    stem: "A clinic predicts missed appointments. Its pipeline runs in this order. Step one drops rows with no appointment date. Step two replaces each doctor’s name with the share of that doctor’s appointments that were missed, computed over all remaining rows. Step three splits the rows by patient into training, validation and test sets. Step four picks a tree depth by validation accuracy. Step five refits on training plus validation data and scores the test set once. Which step makes the test score untrustworthy?" }, "Step two, because each rate is partly computed from the labels of test appointments", [
    ["Step three, because splitting by patient leaves the three sets with different patients", "pw-no-show-rate-leak-m1", "Splitting by patient prevents overlap; it does not cause leakage.", "training-validation-test-set"],
    ["Step four, because the depth was picked using labels that are outside the training set", "pw-no-show-rate-leak-m2", "Choosing settings on validation labels is what the validation set is for.", "training-validation-test-set"],
    ["Step five, because the final model has been trained on the validation appointments", "pw-no-show-rate-leak-m3", "Refitting on training plus validation data is fine once the settings are fixed, as the test set stays unseen.", "training-validation-test-set"],
  ]),
  mcq({ concept: "types-of-machine-learning", slug: "pw-selective-labels-loans", cognitive: "transfer", level: 6.5, seconds: 110,
    stem: "A bank trains a default model on past loans. Officers had approved low-score applicants only when an interview, which was never recorded, went very well. In the data, low-score borrowers repay as often as high-score ones. The bank now wants to score every applicant with the model. What is the main problem?" }, "Repayment is known only for approved applicants, so low scores look safer than they are", [
    ["The labels are missing for rejected applicants, so the task has become unsupervised", "pw-selective-labels-loans-m1", "Labels exist for approved loans, so it is supervised; the trouble is which cases got labels.", "types-of-machine-learning"],
    ["The score does not predict repayment in the data, so it is safe to drop it as an input", "pw-selective-labels-loans-m2", "The flat pattern was created by the approval rule, not by the score being uninformative.", "types-of-machine-learning"],
    ["The two groups repay equally often, so the model needs more loans of the same kind", "pw-selective-labels-loans-m3", "More data selected in the same way repeats the same bias.", "types-of-machine-learning"],
  ]),
];

const numeric: Item[] = [
  num({ concept: "argmax-vs-softmax", slug: "pw-one-logit-step", cognitive: "apply", level: 5.5, seconds: 150,
    stem: "The logits are $[\\ln 2, 0, 0]$ and the true class is the second. Take one gradient descent step on the cross-entropy loss, directly on the logits, with learning rate $1$. What probability does softmax now give the true class? Give $2$ decimal places." }, 0.52, 0.01),
  num({ concept: "classification-vs-regression", slug: "pw-review-band", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A fraud model gives a reliable probability $p$ of fraud. Approving a fraud costs $250$, blocking a genuine payment costs $20$, and sending any payment to manual review costs $5$ and always gives the right decision. For which length of interval of $p$ is review the cheapest choice in expectation?" }, 0.73, 0.01),
  num({ concept: "confusion-matrices", slug: "pw-spam-rebuild-cells", cognitive: "apply", level: 5, seconds: 110,
    stem: "Of $1{,}000$ emails, $20\\%$ are spam. A filter has precision $0.75$ and recall $0.6$. What is its specificity, the share of genuine emails it lets through?" }, 0.95, 0.005),
  num({ concept: "cross-entropy-loss", slug: "pw-large-logit-loss", cognitive: "apply", level: 5.5, seconds: 110,
    stem: "A classifier outputs the logits $[1002, 1000, 1000]$, and the first class is the true one. Computing $e^{1002}$ directly overflows. What is the exact cross-entropy loss in nats? Give $2$ decimal places." }, 0.24, 0.02),
  num({ concept: "curse-of-dimensionality", slug: "pw-distance-spread", cognitive: "transfer", level: 7, seconds: 170,
    stem: "Two points are drawn uniformly and independently from $[0, 1]^{d}$. In each coordinate the squared difference has mean $\\frac{1}{6}$ and variance $\\frac{7}{180}$. For which $d$ is the standard deviation of the squared distance equal to $10\\%$ of its mean?" }, 140, 0.005),
  num({ concept: "decision-tree", slug: "pw-stump-then-extrapolate", cognitive: "apply", level: 5, seconds: 170,
    stem: "A regression tree with a single split is fitted by least squares to five points $(x, y)$: $(1, 1)$, $(2, 2)$, $(3, 6)$, $(4, 7)$ and $(5, 8)$. What does it predict at $x = 10$?" }, 7, 0.01),
  num({ concept: "generative-vs-discriminative-models", slug: "pw-spam-word-counts", cognitive: "apply", level: 5, seconds: 130,
    stem: "Of $100$ emails, $40$ are spam. The word “free” appears in $30$ of the spam emails and in $6$ of the $60$ genuine ones. The word “meeting” appears in $4$ of the spam emails and in $30$ of the genuine ones. A new email contains “free” but not “meeting”. Treat the two words as independent within each class and use the raw proportions. What is the probability that the email is spam?" }, 0.9, 0.005),
  num({ concept: "hyperparameters", slug: "pw-nested-fit-count", cognitive: "apply", level: 5, seconds: 110,
    stem: "A team tunes a tree model over $4$ depths and $3$ leaf sizes. It uses nested cross-validation with $5$ outer folds and $3$ inner folds, and refits the winning setting on each outer training set. Afterwards it runs the same $3$-fold search once on all the data and refits the winner to get the model it ships. How many models are fitted in total?" }, 222, 0.001),
  num({ concept: "kernel", slug: "pw-chain-of-similarities", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A valid kernel gives $k(\\mathbf{x}, \\mathbf{x}) = 1$ for each of three points. It also gives $k(\\mathbf{x}_1, \\mathbf{x}_3) = 0$ and $k(\\mathbf{x}_1, \\mathbf{x}_2) = k(\\mathbf{x}_2, \\mathbf{x}_3) = c$. What is the largest possible value of $c$? Give $4$ decimal places." }, 0.7071, 0.005),
  num({ concept: "lda", slug: "pw-two-feature-log-odds", cognitive: "apply", level: 5, seconds: 180,
    stem: "LDA with two features has class means $\\boldsymbol{\\mu}_1 = [0, 0]$ and $\\boldsymbol{\\mu}_2 = [3, 0]$, shared covariance $\\boldsymbol{\\Sigma} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and priors $\\pi_1 = 0.2$ and $\\pi_2 = 0.8$. For $\\mathbf{x} = [2, 2]$, what is the log-odds $\\ln\\frac{p(2 \\mid \\mathbf{x})}{p(1 \\mid \\mathbf{x})}$? Give $4$ decimal places." }, 0.3863, 0.01),
  num({ concept: "loss-functions", slug: "pw-asymmetric-squared", cognitive: "transfer", level: 6, seconds: 120,
    stem: "A target $y$ is $0$ or $10$ with equal probability. Predicting $\\hat{y}$ costs $4(y - \\hat{y})^2$ when the prediction is too low and $(y - \\hat{y})^2$ when it is too high. Which single prediction minimises the expected cost?" }, 8, 0.01),
  num({ concept: "mini-batch-sgd", slug: "pw-two-updates", cognitive: "apply", level: 4.5, seconds: 130,
    stem: "The model is $\\hat{y} = wx$ with loss $\\frac{1}{2}(y - \\hat{y})^2$ averaged over the batch. Start at $w = 0$ with $\\eta = 0.2$. The first mini-batch holds the points $(x, y) = (1, 2)$ and $(2, 4)$; the second holds $(1, 3)$ and $(3, 3)$. What is $w$ after both updates?" }, 1.2, 0.01),
  num({ concept: "ml-introduction", slug: "pw-leak-backtest-accuracy", cognitive: "apply", level: 5, seconds: 90,
    stem: "A trading backtest predicts whether each day ends up or down, and reports $62\\%$ accuracy. On $20\\%$ of the days the inputs accidentally included that day's closing price, and all of those predictions were correct. What accuracy, in percent, did the model reach on the other days?" }, 52.5, 0.01),
  num({ concept: "momentum", slug: "pw-along-versus-across", cognitive: "transfer", level: 6, seconds: 130,
    stem: "Momentum updates $v \\leftarrow 0.9v + g$. Along a valley the gradient is always $1$; across it the gradient alternates $+1, -1, +1, \\ldots$ After many steps, how many times larger is the size of $v$ along the valley than across it?" }, 19, 0.01),
  num({ concept: "multiclass-classification", slug: "pw-animal-camera-macro-f1", cognitive: "apply", level: 5, seconds: 170,
    stem: "A wildlife camera sorts $100$ photos. Of $50$ cats, it calls $40$ cat, $8$ dog and $2$ fox. Of $40$ dogs, it calls $6$ cat, $30$ dog and $4$ fox. Of $10$ foxes, it calls $4$ cat, $2$ dog and $4$ fox. What is the macro-averaged $F_1$, the plain mean of the three per-class $F_1$ scores?" }, 0.65, 0.005),
  num({ concept: "multidimensional-scaling", slug: "pw-double-centre-three-points", cognitive: "apply", level: 5, seconds: 180,
    stem: "Three objects have distances $d_{12} = 1$, $d_{13} = 5$ and $d_{23} = 4$. Classical MDS forms $\\mathbf{B} = -\\frac{1}{2}\\mathbf{J}\\mathbf{D}^{(2)}\\mathbf{J}$, where $\\mathbf{D}^{(2)}$ holds the squared distances and $\\mathbf{J}$ is the centring matrix. What is the entry $B_{23}$?" }, -3, 0.01),
  num({ concept: "naive-bayes", slug: "pw-train-then-classify", cognitive: "apply", level: 5, seconds: 200,
    stem: "A multinomial naive Bayes model is trained on $2$ spam emails, “win cash” and “win win prize”, and $3$ ham emails, “cash report”, “report notes” and “notes today report”. The vocabulary is the $6$ distinct words. Priors are the class proportions, and word probabilities use add-one smoothing. What is $p(\\text{spam} \\mid \\text{“win cash”})$? Give $3$ decimal places." }, 0.788, 0.01),
  num({ concept: "pca", slug: "pw-score-from-four-points", cognitive: "apply", level: 5, seconds: 200,
    stem: "Four data points are $[9, 5]$, $[1, 1]$, $[4, 5]$ and $[6, 1]$. PCA is run on them without rescaling the features. What is the absolute value of the PC1 score of $[9, 5]$? Give $4$ decimal places." }, 4.4721, 0.01),
  num({ concept: "precision-recall-f1", slug: "pw-best-expected-f1", cognitive: "transfer", level: 5.5, seconds: 170,
    stem: "Five parcels have calibrated probabilities $0.9, 0.7, 0.4, 0.35, 0.1$ of being damaged. If you flag the top $k$, approximate the expected $F_1$ by $\\frac{2S_k}{k + 2.45}$, where $S_k$ is the sum of the $k$ flagged probabilities and $2.45$ is the expected number of damaged parcels. What is the largest value over all $k$? Give $3$ decimal places." }, 0.734, 0.003),
  num({ concept: "predictive-values", slug: "pw-repeat-test-stubborn-errors", cognitive: "transfer", level: 5.5, seconds: 170,
    stem: "Of $10{,}000$ people, $100$ are ill. A test flags $90$ of the ill and $495$ of the healthy, and everyone flagged is tested again. Errors tend to repeat: $95\\%$ of the flagged ill and $60\\%$ of the flagged healthy are flagged a second time. What is the PPV of two positive results? Give $3$ decimal places." }, 0.224, 0.01),
  num({ concept: "pruning-trees", slug: "pw-leaves-left-at-alpha", cognitive: "transfer", level: 6, seconds: 240,
    stem: "A tree’s root has children S and T. S has two leaves, with errors $0.04$ and $0.03$. T has a leaf with error $0.02$ and a child U, and U has two leaves with errors $0.02$ and $0.01$. If collapsed to a leaf, the errors would be $0.40$ for the root, $0.12$ for S, $0.16$ for T and $0.05$ for U. All errors are fractions of the whole training set. How many leaves has the subtree that minimises total leaf error plus $\\alpha$ times the number of leaves, at $\\alpha = 0.07$?" }, 3, 0.001),
  num({ concept: "qda", slug: "pw-prior-with-no-boundary", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "In one dimension, class $1$ is $\\mathcal{N}(0, 1)$ and class $2$ is $\\mathcal{N}(0, 4)$, with priors $\\pi_1$ and $1 - \\pi_1$. If $\\pi_1$ is below some value, QDA predicts class $2$ at every $x$. What is that value? Give $4$ decimal places." }, 0.3333, 0.005),
  num({ concept: "rademacher-complexity", slug: "pw-l1-ball", cognitive: "apply", level: 6.5, seconds: 200,
    stem: "$\\mathcal{F}$ contains all functions $\\mathbf{x} \\mapsto \\mathbf{w}^{\\top}\\mathbf{x}$ with $|w_1| + |w_2| \\le 2$. The sample is $\\mathbf{x}_1 = [3, 1]$ and $\\mathbf{x}_2 = [1, 2]$. Compute $\\hat{R} = \\mathbb{E}_{\\boldsymbol{\\sigma}}\\left[\\sup_{f \\in \\mathcal{F}} \\frac{1}{2}\\sum_{i=1}^{2} \\sigma_i f(\\mathbf{x}_i)\\right]$ exactly, where the signs $\\sigma_i$ are independent and $\\pm 1$ with equal probability." }, 3, 0.01),
  num({ concept: "rbf", slug: "pw-gamma-where-vote-flips", cognitive: "transfer", level: 4, seconds: 150,
    stem: "A classifier gives each training point a vote of weight $e^{-\\gamma d^2}$, where $d$ is its distance from the query, and predicts the class with the larger total. One point of class A is at distance $1$, and two points of class B are each at distance $2$. At what $\\gamma$ do the two classes tie? Give $4$ decimal places." }, 0.231, 0.005),
  num({ concept: "sensitivity-analysis", slug: "pw-sobol-nonzero-means", cognitive: "transfer", level: 7, seconds: 220,
    stem: "A shop’s revenue is $y = x_1 x_2$, where $x_1$ (customers, in hundreds) and $x_2$ (spend per customer) are independent. $x_1$ has mean $2$ and variance $1$, and $x_2$ has mean $1$ and variance $1$. What is the total Sobol index of $x_1$, which includes its interaction with $x_2$? Give $3$ decimal places." }, 0.333, 0.01),
  num({ concept: "sensitivity-and-specificity", slug: "pw-mild-case-mix", cognitive: "transfer", level: 5, seconds: 120,
    stem: "A test detects $95\\%$ of severe cases. In a hospital study where $80\\%$ of the ill patients were severe and the rest mild, its overall sensitivity was $0.88$. In community screening only $20\\%$ of ill people are severe. What overall sensitivity should you expect there?" }, 0.67, 0.005),
  num({ concept: "sgd-step-sizes", slug: "pw-exact-noise-floor", cognitive: "transfer", level: 7, seconds: 170,
    stem: "SGD on $L(w) = \\frac{1}{2}w^2$ uses the noisy gradient $w + \\xi$, where $\\xi$ is independent at each step with mean $0$ and variance $4$. The constant step is $\\eta = 0.4$, which is not small. What value does the variance of $w$ settle at?" }, 1, 0.01),
  num({ concept: "splitting-criteria", slug: "pw-best-threshold-search", cognitive: "apply", level: 5, seconds: 220,
    stem: "A node holds seven examples with feature values $1, 2, 4, 5, 8, 9, 12$ and classes A, A, B, A, B, B, B, in that order. Candidate thresholds are the midpoints between neighbouring values. Which threshold gives the lowest weighted Gini impurity?" }, 6.5, 0.001),
  num({ concept: "supervised-vs-unsupervised-learning", slug: "pw-kmeans-stuck", cognitive: "apply", level: 6, seconds: 180,
    stem: "Run $k$-means with $k = 2$ on the points $0, 1, 5, 6, 12$, starting from centres $0$ and $1$, until the groups stop changing. By how much does its total within-cluster sum of squares exceed that of the split $\\lbrace 0, 1, 5, 6 \\rbrace$ and $\\lbrace 12 \\rbrace$? Give $2$ decimal places." }, 3.17, 0.01),
  num({ concept: "svm", slug: "pw-bias-from-two-points", cognitive: "apply", level: 5, seconds: 170,
    stem: "A hard-margin SVM is trained on two points: $[4, 5]$ with $y = +1$ and $[1, 1]$ with $y = -1$. The boundary is $\\mathbf{w}^\\top\\mathbf{x} + b = 0$, scaled so that both points have $y(\\mathbf{w}^\\top\\mathbf{x} + b) = 1$. What is $b$? Give $2$ decimal places." }, -1.56, 0.005),
  num({ concept: "training-validation-test-set", slug: "pw-duplicate-images-clean-score", cognitive: "apply", level: 3, seconds: 90,
    stem: "A test set has $1{,}000$ photos, and a model labels $870$ of them correctly. Later, $200$ of the photos turn out to be exact copies of training photos, and the model got $198$ of those right. What is its accuracy on the photos it had never seen?" }, 0.84, 0.005),
  num({ concept: "types-of-machine-learning", slug: "pw-logged-policy-value", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A shop logs which of two banners it showed. Of $100$ loyal customers, $80$ saw banner A ($40$ clicks) and $20$ saw banner B ($12$ clicks). Of $100$ new customers, $20$ saw A ($2$ clicks) and $80$ saw B ($12$ clicks). Within each group the banner was picked at random. If B were shown to everyone in the same mix of customers, what percentage would click?" }, 37.5, 0.01),
];

const written: Item[] = [
  short({ concept: "bias-variance-tradeoff", slug: "pw-some-bias-always-helps", cognitive: "explain", level: 7.5, seconds: 220,
    stem: "$X$ is an unbiased estimate of a finite unknown $\\theta$, with variance $\\sigma^2 > 0$. Consider the estimate $cX$. Show that for every $\\theta$ some $c < 1$ has a smaller mean squared error than $c = 1$. Then explain why this does not directly give a usable estimator." }, [
    ["mse", "Writes the error as variance plus squared bias: $c^2\\sigma^2 + (1 - c)^2\\theta^2$.", 2, true],
    ["better-c", "Shows that a $c < 1$ does better, for example because the derivative at $c = 1$ is $2\\sigma^2 > 0$, or because the minimiser is $\\frac{\\theta^2}{\\theta^2 + \\sigma^2} < 1$.", 3, true],
    ["depends-on-theta", "The best $c$, and the range of $c$ that helps, depend on the unknown $\\theta$; no fixed $c < 1$ is better for every $\\theta$.", 2, true],
  ]),
  short({ concept: "data-leakage", slug: "pw-coin-flip-postcodes", cognitive: "transfer", level: 6.5, seconds: 180,
    stem: "Each of $500$ customers lives in a different postcode, and whether each one leaves is decided by a fair coin. An analyst replaces every postcode by the average leaving rate of its customers, then runs $5$-fold cross-validation of a decision tree on this one column. About what accuracy will the cross-validation report, about what accuracy will the model get on new customers, and why?" }, [
    ["perfect-cv", "Cross-validation reports about $100\\%$, because with one customer per postcode the encoded value is that customer’s own label, including in the validation folds.", 5, true],
    ["chance-on-new", "New customers are predicted at about $50\\%$, because the outcome is a coin flip and a new customer’s label is not available to encode.", 3, true],
    ["fix", "Bonus: says the averages must be computed from the training folds only.", 1],
  ]),
  short({ concept: "generative-vs-discriminative-models", slug: "pw-gaussians-to-logistic", cognitive: "explain", level: 7.5, seconds: 260,
    stem: "Two classes have priors $\\pi_1$ and $\\pi_0$ and Gaussian densities $\\mathcal{N}(\\boldsymbol{\\mu}_1, \\boldsymbol{\\Sigma})$ and $\\mathcal{N}(\\boldsymbol{\\mu}_0, \\boldsymbol{\\Sigma})$ with the same covariance matrix. Show that $p(y = 1 \\mid \\mathbf{x})$ has the form used by logistic regression. Which step fails if the two covariance matrices differ?" }, [
    ["log-odds", "Uses Bayes’ rule to write the log-odds as $\\log\\frac{\\pi_1}{\\pi_0}$ plus the difference of the two Gaussian log-densities.", 3, true],
    ["linear-and-sigmoid", "With equal covariances the terms $\\mathbf{x}^\\top\\boldsymbol{\\Sigma}^{-1}\\mathbf{x}$ cancel, so the log-odds are linear, $\\mathbf{w}^\\top\\mathbf{x} + b$ with $\\mathbf{w} = \\boldsymbol{\\Sigma}^{-1}(\\boldsymbol{\\mu}_1 - \\boldsymbol{\\mu}_0)$, and the posterior is the sigmoid of this. An explicit formula for $b$ is not needed.", 4, true],
    ["unequal", "If the covariances differ, the quadratic terms do not cancel, so the log-odds are quadratic rather than linear.", 3, true],
  ]),
  short({ concept: "gradient-descent", slug: "pw-zigzag-smaller-step", cognitive: "explain", level: 6, seconds: 170,
    stem: "Gradient descent runs on $f(x, y) = \\frac{1}{2}(x^2 + 25y^2)$ from $(1, 1)$, and $y$ changes sign at every step. A student says: “Just use a step small enough to stop the zig-zag.” For which steps $\\eta$ does $y$ stop changing sign, and what does this cost in the $x$ direction?" }, [
    ["threshold", "Each step multiplies $y$ by $1 - 25\\eta$, so the sign stops changing when $\\eta \\le \\frac{1}{25} = 0.04$.", 3, true],
    ["cost", "Each step multiplies $x$ by $1 - \\eta$, which is then at least $0.96$, so $x$ shrinks by at most $4\\%$ per step and progress is slow.", 3, true],
  ]),
  short({ concept: "k-fold-cross-validation", slug: "pw-repeat-visits-design", cognitive: "transfer", level: 5, seconds: 180,
    stem: "A study has $60$ patients with $8$ visits each. A model will predict, for patients it has never met, whether a visit is followed by a relapse. How would you assign the $480$ visits to $5$ folds, and what would go wrong if you assigned visits to folds at random?" }, [
    ["group-by-patient", "Assigns whole patients to folds, so that all $8$ visits of a patient are in the same fold (about $12$ patients per fold).", 4, true],
    ["why-random-fails", "With random assignment, visits of the same patient fall in both training and validation folds, so the model can exploit patient-specific patterns and the score is too optimistic for new patients.", 4, true],
    ["balance", "Bonus: balances relapses across folds, or fits all preprocessing inside the training folds.", 1],
  ]),
  short({ concept: "loss-functions", slug: "pw-median-by-counting", cognitive: "explain", level: 6, seconds: 150,
    stem: "The targets are $2$, $3$ and $10$, and one constant is predicted for all of them under absolute loss. Without computing any totals, explain by counting why moving the prediction up from $3$ to $4$ must raise the loss. Then say what happens to the best prediction if $10$ is replaced by $1000$, and why." }, [
    ["count-argument", "Moving up takes the prediction further from two targets (2 and 3) and closer to only one (10), by the same amount each, so the total rises.", 3, true],
    ["outlier-no-effect", "The best prediction stays at 3, because only how many targets lie on each side matters, not how far away they are.", 3, true],
  ]),
  short({ concept: "mercers-theorem", slug: "pw-min-kernel-proof", cognitive: "transfer", level: 9, seconds: 260,
    stem: "Show that $k(x, z) = \\min(x, z)$ is a valid kernel on the non-negative real numbers." }, [
    ["representation", "Finds a representation that proves it, for example $\\min(x, z) = \\int_0^\\infty \\mathbf{1}[t \\le x]\\,\\mathbf{1}[t \\le z]\\,dt$, so $\\phi(x)$ is the indicator function of $[0, x]$. Also valid: sorting the points and writing the Gram matrix as a sum of non-negative increments times rank-one matrices of ones, positive determinants of the leading minors with ties and zero handled, or the covariance of Brownian motion.", 6, true],
    ["conclusion", "Concludes that every Gram matrix is positive semidefinite, for example $\\mathbf{c}^\\top\\mathbf{K}\\mathbf{c} = \\int_0^\\infty \\left(\\sum_i c_i \\mathbf{1}[t \\le x_i]\\right)^2 dt \\ge 0$, or that $k$ is an inner product of features.", 3, true],
  ]),
  short({ concept: "multidimensional-scaling", slug: "pw-forgot-to-square", cognitive: "transfer", level: 7, seconds: 240,
    stem: "A student runs classical MDS on points that lie on a line, but forgets to square the distances: they eigendecompose $-\\frac{1}{2}\\mathbf{J}\\mathbf{D}\\mathbf{J}$, where $\\mathbf{D}$ holds the plain distances. No eigenvalue is negative, and they keep every dimension. Two objects were at distance $9$. How far apart are they in the student’s embedding, and why?" }, [
    ["mechanism", "Double centring treats its input as squared distances: the embedding satisfies $\\|\\mathbf{y}_i - \\mathbf{y}_j\\|^2 = B_{ii} + B_{jj} - 2B_{ij}$, which equals the entry that was put in, here $d_{ij}$. Any valid argument that the embedded squared distance equals the plain distance counts.", 5, true],
    ["distance-three", "Concludes that they are $\\sqrt{9} = 3$ apart.", 3, true],
  ]),
  short({ concept: "rademacher-complexity", slug: "pw-linear-class-derivation", cognitive: "explain", level: 9, seconds: 260,
    stem: "Let $\\hat{R} = \\mathbb{E}_{\\boldsymbol{\\sigma}}\\left[\\sup_{\\|\\mathbf{w}\\| \\le B} \\frac{1}{n}\\sum_{i=1}^{n} \\sigma_i \\mathbf{w}^{\\top}\\mathbf{x}_i\\right]$ with $\\|\\mathbf{x}_i\\| \\le X$ and independent random signs $\\sigma_i$. Derive $\\hat{R} \\le \\frac{BX}{\\sqrt{n}}$, and point out the step that would fail if all the signs were equal ($\\sigma_1 = \\cdots = \\sigma_n$)." }, [
    ["cauchy-schwarz", "Turns the supremum into a norm: $\\frac{B}{n}\\,\\mathbb{E}\\left\\|\\sum_i \\sigma_i\\mathbf{x}_i\\right\\|$, by Cauchy–Schwarz.", 3, true],
    ["second-moment", "Bounds the expected norm by the root of the expected squared norm (Jensen), which is at most $\\sqrt{nX^2}$, and concludes $\\frac{BX}{\\sqrt{n}}$.", 3, true],
    ["cross-terms", "The step that fails is that cross terms vanish, $\\mathbb{E}[\\sigma_i\\sigma_j] = 0$ for $i \\ne j$; with equal signs this expectation is $1$.", 2, true],
  ]),
  short({ concept: "roc-curves", slug: "pw-auc-staircase-proof", cognitive: "explain", level: 7.5, seconds: 260,
    stem: "A test set has $n_+$ positives and $n_-$ negatives, and all scores are different. As the threshold falls past one example at a time, the ROC curve moves up or right in steps. Use these steps to prove that the area under the curve equals the fraction of positive–negative pairs in which the positive scores higher." }, [
    ["steps", "Passing a positive moves the curve up by $\\frac{1}{n_+}$, and passing a negative moves it right by $\\frac{1}{n_-}$.", 3, true],
    ["strips", "Each negative adds a strip whose height is the TPR at that moment, which is the fraction of positives that score above that negative.", 4, true],
    ["sum", "Summing the strips gives the number of pairs with the positive ranked higher, divided by $n_+ n_-$. Accept an equivalent argument that slices the area by positives.", 3, true],
  ]),
  short({ concept: "sgd-step-sizes", slug: "pw-steps-shrink-too-fast", cognitive: "explain", level: 7, seconds: 180,
    stem: "Gradient descent with exact gradients (no noise) runs on $f(w) = \\frac{1}{2}w^2$ from $w_0 = 1$ with steps $\\eta_t = \\frac{1}{(t + 1)^2}$ for $t = 1, 2, 3, \\ldots$ Does $w$ reach the minimum in the limit? Justify your answer, and name the Robbins–Monro condition that fails." }, [
    ["does-not-reach", "No, with a valid argument: $w$ is multiplied by $1 - \\frac{1}{(t+1)^2}$ at each step and the infinite product is positive (it equals $\\frac{1}{2}$), or the total movement is at most $\\sum \\eta_t = \\frac{\\pi^2}{6} - 1 \\approx 0.645 < 1$ because $|w| \\le 1$.", 4, true],
    ["condition", "The condition that fails is $\\sum \\eta_t = \\infty$: the steps add up to a finite total.", 2, true],
  ]),
  short({ concept: "stochastic-gradient-descent", slug: "pw-fixed-order-bias", cognitive: "explain", level: 6.5, seconds: 170,
    stem: "SGD with $\\eta = 0.25$ visits the losses $(w - 4)^2$ and $w^2$ in that fixed order, over and over. The average loss is minimised at $w = 2$, yet $w$ at the end of each pass settles at $\\frac{4}{3}$. Explain why it ends below $2$, what happens if the order is swapped, and why more passes do not help." }, [
    ["last-example-wins", "Each step moves $w$ halfway to that example’s own minimiser, so the last example visited, with minimiser $0$, has the most influence and pulls the end value below $2$.", 3, true],
    ["swap", "With the order swapped the end value lies above $2$ (it is $\\frac{8}{3}$).", 2, true],
    ["fixed-point", "More passes do not help because $\\frac{4}{3}$ is a fixed point: a whole pass brings $w$ back to it.", 2, true],
  ]),
  short({ concept: "svms-for-regression", slug: "pw-tube-wider-than-the-data", cognitive: "explain", level: 6, seconds: 180,
    stem: "The training targets range from $3$ to $11$. A linear SVR is fitted with $\\epsilon = 5$ by minimising $\\frac{1}{2}\\|\\mathbf{w}\\|^2$ plus $C$ times the total $\\epsilon$-insensitive loss. What kind of function does it return, whatever the value of $C > 0$, and why?" }, [
    ["flat", "The function is constant ($\\mathbf{w} = \\mathbf{0}$), ignoring the inputs.", 3, true],
    ["why", "Explains that some constant, such as $7$ (any value from $6$ to $8$), is within $5$ of every target, so its loss is zero. With $\\mathbf{w} = \\mathbf{0}$ the whole objective is $0$, which no function with $\\mathbf{w} \\ne \\mathbf{0}$ can match, so $C$ is irrelevant.", 5, true],
  ]),
];

export const machineLearning1PanelItems: Item[] = [...choice, ...numeric, ...written].map((item) => ({
  ...item,
  status: "shadow",
}));
