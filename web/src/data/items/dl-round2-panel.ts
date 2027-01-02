import type { Item, SourceRef } from "../../lib/assessment/types";
import { makeBuilders } from "./authoring";

/**
 * Questions written for the Deep Learning lessons during the second, conversational
 * review (reports/deep-learning-discussion.md): one harder question per lesson. Two
 * simulated students answered each one blind and could send it back to its writer. The
 * level is the median of the writer's label and the two students' ratings.
 *
 * They enter as "shadow": served and calibrated, but not counted towards the
 * learner's bar until enough people have answered them (see itemCalibration.ts).
 */
const AUTHORED: SourceRef = {
  id: "mathlingo-authored-dl-round2-panel",
  tier: "generated",
  title: "Mathlingo authored item (Deep Learning, panel review)",
};

const { mcq, short, num } = makeBuilders(AUTHORED);

const choice: Item[] = [
  mcq({ concept: "activation-functions", slug: "pw-weight-decay-revives-relu", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A unit computes $\\operatorname{ReLU}(wx + b)$ with $w = -3$, $b = 1$ and inputs $x$ between $0.5$ and $1$, so it is dead. Training continues with weight decay, which multiplies the decayed weights by $0.9$ at every step. Earlier layers do not change. Team P decays both $w$ and $b$. Team Q decays only $w$. Does the unit come back to life?" }, "Only for Team Q, where it first becomes active after $4$ steps", [
    ["For neither team, as a dead ReLU receives no gradient", "pw-weight-decay-revives-relu-m1", "The loss gives no gradient, but weight decay moves the weights without it.", "activation-functions"],
    ["For both teams, as weight decay works without any gradient", "pw-weight-decay-revives-relu-m2", "Shrinking $w$ and $b$ together only scales the pre-activation, so its sign never changes.", "activation-functions"],
    ["Only for Team P, as both $w$ and $b$ must move towards $0$", "pw-weight-decay-revives-relu-m3", "Shrinking the positive bias as well keeps the pre-activation negative for ever.", "activation-functions"],
  ]),
  mcq({ concept: "autoencoders", slug: "pw-blind-alarm", cognitive: "transfer", level: 6, seconds: 120,
    stem: "Three uncorrelated pump sensors have mean $0$ and standard deviations $3$, $2$ and $0.1$. A linear autoencoder with a code of size $2$ is trained to its optimum on this data with squared error. An alarm sounds when the squared reconstruction error is above $0.09$. Reading P is $[30, 0, 0]$ and reading Q is $[0, 0, 0.5]$. Which readings sound the alarm?" }, "Only Q: P lies in the directions the code keeps, so it is rebuilt exactly", [
    ["Only P: it is ten standard deviations out, while Q is only five", "pw-blind-alarm-m1", "Error measures distance from the learned plane, not distance from the mean.", "autoencoders"],
    ["Both: each reading is far outside the range seen in training", "pw-blind-alarm-m2", "A linear autoencoder rebuilds any point in its plane, however far out it lies.", "autoencoders"],
    ["Neither: an optimal autoencoder rebuilds both readings with no error", "pw-blind-alarm-m3", "The code keeps only the two directions of largest variance, so the third sensor is lost.", "pca"],
  ]),
  mcq({ concept: "bespoke-vs-foundation-models", slug: "pw-rural-calibration-gap", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A health system puts a probe on a frozen foundation model. Among patients given a risk of $20\\%$, exactly $20\\%$ have the event. Split by clinic, the rate is $16\\%$ for urban patients (three quarters of this group) and $32\\%$ for rural patients. The clinic is recorded, but even a flexible classifier cannot tell from the embedding which clinic a patient attends. Which change can close the gap?" }, "Give the probe the clinic as an extra input, and refit it on patients from both", [
    ["Recalibrate the probe’s risks on a large sample of patients from both clinics", "pw-rural-calibration-gap-m1", "The risks are already calibrated overall; one curve for everyone maps both clinics’ patients to the same number.", "bespoke-vs-foundation-models"],
    ["Refit the probe on the same embedding with many more labelled rural patients", "pw-rural-calibration-gap-m2", "The embedding gives the probe no way to separate the clinics, so more rural labels only move everyone’s risk.", "transfer-learning"],
    ["Replace the linear probe with a deep network on top of the same embedding", "pw-rural-calibration-gap-m3", "A flexible classifier already fails to find the clinic in the embedding, so a deeper one has nothing to use.", "transfer-learning"],
  ]),
  mcq({ concept: "cnn-pooling", slug: "pw-impossible-max-pool-output", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Max pooling with window $2$ and stride $1$ is applied to a row of five numbers, without padding. Which of these outputs is impossible, whatever the five numbers are?" }, "$[1, 4, 1, 4]$", [
    ["$[4, 1, 1, 4]$", "pw-impossible-max-pool-output-m1", "Possible: $[4, 1, 1, 1, 4]$ gives it. A low stretch in the middle is no problem.", "cnn-pooling"],
    ["$[1, 4, 4, 1]$", "pw-impossible-max-pool-output-m2", "Possible: $[1, 1, 4, 1, 1]$ gives it. One large input fills two neighbouring windows.", "cnn-pooling"],
    ["$[4, 1, 4, 4]$", "pw-impossible-max-pool-output-m3", "Possible: $[4, 1, 1, 4, 0]$ gives it. At the border, a large value can show up only once.", "cnn-pooling"],
  ]),
  mcq({ concept: "generative-adversarial-networks", slug: "pw-gan-equilibrium-losses", cognitive: "transfer", level: 6, seconds: 150,
    stem: "Two GANs share the same architecture and use the non-saturating generator loss $-\\ln D(G(\\mathbf{z}))$. The discriminator loss is the sum of its average cross-entropies on real and on generated images. After the same number of steps:\n\n| Run | Discriminator loss | Generator loss | FID (lower is better) |\n|---|---|---|---|\n| $1$ | $1.38$ | $0.70$ | $140$ |\n| $2$ | $0.40$ | $2.60$ | $12$ |\n\nWhat is the best reading?" }, "Run $1$'s discriminator cannot tell poor images from real ones. Run $2$'s losses are no cause for alarm.", [
    ["Run $1$ has reached the equilibrium, so its FID will catch up. Run $2$ is still far from converging.", "pw-gan-equilibrium-losses-m1", "Reads losses at their equilibrium values as proof that the generator matches the data; a weak discriminator gives the same values.", "generative-adversarial-networks"],
    ["Run $1$ is healthy but slow. Run $2$'s generator gets almost no gradient, since its discriminator is winning.", "pw-gan-equilibrium-losses-m2", "Applies the vanishing gradient of the saturating loss to the non-saturating loss, which is steep when D(G(z)) is small.", "generative-adversarial-networks"],
    ["Run $1$ shows mode collapse, since its discriminator outputs about $\\frac{1}{2}$. Run $2$ covers the data better.", "pw-gan-equilibrium-losses-m3", "Thinks that outputs near one half are a sign of mode collapse; they only show that the discriminator cannot separate the two sets.", "generative-adversarial-networks"],
  ]),
  mcq({ concept: "learning-rate-schedules", slug: "pw-two-rates-beat-one", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Gradient descent minimises $f(a, b) = \\frac{1}{2}\\left(100a^2 + b^2\\right)$ from $[a, b] = [1, 1]$. Step $1$ uses learning rate $\\frac{1}{100}$ and step $2$ uses learning rate $1$. With a constant learning rate, this problem diverges for any rate above $\\frac{2}{100}$. Where is $[a, b]$ after the two steps (in exact arithmetic)?" }, "$[0, 0]$: each step removes one coordinate's error, and the large step has nothing left to amplify in $a$.", [
    ["$[-99, 0]$: the second rate is far above the limit, so it multiplies the error in $a$ by $1 - 100$.", "pw-two-rates-beat-one-m1", "Applies the large step to the starting value of a and forgets that step 1 already made it zero.", "gradient-descent"],
    ["$[0, 0.99]$: the first step solves $a$, but the second is above the limit and cannot reduce the error.", "pw-two-rates-beat-one-m2", "Treats the stability limit as global; it comes from the steep direction only, and a rate of 1 is ideal for b.", "learning-rate-schedules"],
    ["$[0, -0.01]$: the first step solves $a$, and the second overshoots slightly because its rate is so large.", "pw-two-rates-beat-one-m3", "Subtracts the original gradient of b (1) from 0.99 instead of recomputing the gradient after step 1.", "gradient-descent"],
  ]),
  mcq({ concept: "lstm-and-gru", slug: "pw-keep-flip-set", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A one-unit GRU stores a sign, $h = 1$ or $h = -1$. It computes $\\tilde{h}_t = \\tanh(5u_t - 5r_th_{t-1})$ and $h_t = (1 - z_t)h_{t-1} + z_t\\tilde{h}_t$. The input is $u_t = 1$ for the command “set to $+1$” and $u_t = 0$ for “keep” and “flip the sign”. Which update gate $z$ and reset gate $r$ carry out all three commands, whatever sign is stored?" }, "Keep: $z = 0$. Flip: $z = 1$, $r = 1$. Set: $z = 1$, $r = 0$", [
    ["Keep: $z = 0$. Flip: $z = 1$, $r = 0$. Set: $z = 1$, $r = 1$", "pw-keep-flip-set-m1", "With $r = 0$ the candidate cannot see the stored sign, so flipping gives $0$.", "lstm-and-gru"],
    ["Keep: $z = 0$. Flip: $z = 1$, $r = 1$. Set: $z = 1$, $r = 1$", "pw-keep-flip-set-m2", "Setting with $r = 1$ and $h = 1$ gives $\\tanh(0) = 0$; the old value must be hidden.", "lstm-and-gru"],
    ["Keep: $z = 1$, $r = 1$. Flip: $z = 0$, $r = 1$. Set: $z = 1$, $r = 0$", "pw-keep-flip-set-m3", "This swaps the role of the update gate: $z = 0$ copies the old state.", "lstm-and-gru"],
  ]),
  mcq({ concept: "mamba-selective-ssm", slug: "pw-steps-for-a-fair-average", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A one-number selective state follows $x_t = e^{-\\Delta_t}x_{t-1} + (1 - e^{-\\Delta_t})u_t$, starting from $x_0 = 0$. Which step sizes $[\\Delta_1, \\Delta_2, \\Delta_3]$ make the final state almost exactly the plain average of $u_1$, $u_2$ and $u_3$, whatever the inputs are?" }, "$[10, \\ln 2, \\ln 1.5]$", [
    ["$[\\ln 1.5, \\ln 2, 10]$", "pw-steps-for-a-fair-average-m1", "A large last step wipes out everything stored before it.", "mamba-selective-ssm"],
    ["$[\\ln 3, \\ln 3, \\ln 3]$", "pw-steps-for-a-fair-average-m2", "Equal steps favour recent tokens, because older ones decay more times.", "mamba-selective-ssm"],
    ["$[10, \\ln 1.5, \\ln 3]$", "pw-steps-for-a-fair-average-m3", "The last token gets weight $1 - 1/3 = 2/3$: $e^{-\\Delta}$ is the share kept, not the share written.", "mamba-selective-ssm"],
  ]),
  mcq({ concept: "masked-code-prediction", slug: "pw-copy-forward-two-encoders", cognitive: "transfer", level: 7, seconds: 150,
    stem: "Diagnoses are copied forward from visit to visit. Encoder $P$ was pretrained by masking single codes, and encoder $Q$ by masking a code together with all its copies. Each encoder is tested with its own masking, and masked accuracy is $82\\%$ for $P$ and $41\\%$ for $Q$. Probes that predict whether heart failure is coded at the next visit reach AUROC $0.94$ with $P$ and $0.93$ with $Q$. Among patients with no earlier heart failure code, the AUROC is $0.66$ with $P$ and $0.74$ with $Q$. What is the best reading?" }, "$P$’s higher scores mostly reflect copied codes, and $Q$ is better at finding new disease", [
    ["$P$ learned more about disease, and $Q$’s gain in new patients comes from leaked future codes", "pw-copy-forward-two-encoders-m1", "The two masked accuracies come from tasks of different difficulty, and hiding copies removes information rather than leaking it.", "masked-code-prediction"],
    ["The encoders are equally good, because the AUROC over all patients is the fairest comparison", "pw-copy-forward-two-encoders-m2", "The AUROC over all patients mostly rewards spotting those who already carry the code.", "bespoke-vs-foundation-models"],
    ["$Q$ is undertrained, and training it until it reaches $82\\%$ would also raise its AUROC of $0.74$", "pw-copy-forward-two-encoders-m3", "With all copies hidden the task is harder, so $82\\%$ may be out of reach and is not a sign of completed training.", "masked-code-prediction"],
  ]),
  mcq({ concept: "normalizing-flows", slug: "pw-flow-fixed-coordinate", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A two-dimensional flow starts from $\\mathbf{z} \\sim \\mathcal{N}(\\mathbf{0}, I)$ and stacks $20$ affine coupling layers. Every layer keeps the first coordinate and maps the second to $z_2e^{s(z_1)} + t(z_1)$, each layer with its own functions $s$ and $t$, which may be any functions. The coordinates are never swapped. Which target distribution can this flow match exactly?" }, "$x_1 \\sim \\mathcal{N}(0, 1)$, and given $x_1$, $x_2 \\sim \\mathcal{N}(x_1^2, e^{2x_1})$", [
    ["$x_2 \\sim \\mathcal{N}(0, 1)$, and given $x_2$, $x_1 \\sim \\mathcal{N}(x_2^2, 1)$", "pw-flow-fixed-coordinate-m1", "Ignores which coordinate is kept: here the first coordinate would be skewed, but the flow leaves it standard normal.", "normalizing-flows"],
    ["$x_1 \\sim \\mathcal{N}(0, 1)$, and given $x_1$, $x_2$ is $x_1 - 3$ or $x_1 + 3$ plus $\\mathcal{N}(0, 1)$ noise", "pw-flow-fixed-coordinate-m2", "Believes that depth adds expressive power here; a composition of affine maps is still affine, so the second coordinate stays Gaussian given the first.", "normalizing-flows"],
    ["$x_1$ uniform on $[0, 1]$, and given $x_1$, $x_2 \\sim \\mathcal{N}(x_1, 1)$", "pw-flow-fixed-coordinate-m3", "Believes that flexible functions in the layers can reshape any coordinate; no layer ever changes the first one.", "normalizing-flows"],
  ]),
  mcq({ concept: "parameter-efficient-fine-tuning", slug: "pw-best-of-many-configs", cognitive: "transfer", level: 7, seconds: 150,
    stem: "With few labelled notes, a clinic tries $24$ LoRA settings (rank, target matrices, learning rate). Each is scored on its own fresh sample of $100$ labelled notes. The $24$ accuracies average $84\\%$ with a standard deviation of $3.7$ points, and the best, a rank-$32$ setting, scores $91\\%$. About what accuracy should the clinic expect from that setting on new notes?" }, "Close to $84\\%$, because chance alone would produce a spread and a best score like these", [
    ["Close to $91\\%$, because its notes were not used for training, so the score is unbiased", "pw-best-of-many-configs-m1", "Each score is unbiased on its own, but picking the highest of 24 selects for good luck.", "overfitting-underfitting"],
    ["Well below $84\\%$, because a setting as large as rank $32$ must have memorised its notes", "pw-best-of-many-configs-m2", "The scored notes were fresh, so nothing was memorised from them, and nothing here shows rank 32 is worse than average.", "parameter-efficient-fine-tuning"],
    ["Close to $88\\%$, because averaging the best score and the mean removes the effect of luck", "pw-best-of-many-configs-m3", "How far to shrink depends on the noise; here noise explains all of the spread, so the shrinkage is nearly complete.", "overfitting-underfitting"],
  ]),
  mcq({ concept: "perceptron", slug: "pw-centre-before-training", cognitive: "transfer", level: 8, seconds: 150,
    stem: "A perceptron learns $w$ and $b$ from $0$. After each mistake on a point $x$ with label $y$, it sets $w \\leftarrow w + yx$ and $b \\leftarrow b + y$. A score of exactly $0$ counts as a mistake. The data are two points: $x = 100$ with label $+1$ and $x = 102$ with label $-1$. A colleague first subtracts $101$ from both, giving $-1$ and $1$. What does this do to the number of updates before both points are right?" }, "It falls from about twenty thousand to $2$, as the bias is learned too", [
    ["It does not change, as the gap between the points is still $2$", "pw-centre-before-training-m1", "Ignores that the bias is a learned weight, so the margin and radius are measured with the constant input included.", "perceptron"],
    ["It falls by a factor of about $100$, like the inputs", "pw-centre-before-training-m2", "Treats shifting as scaling; scaling all inputs of a bias-free perceptron would change nothing, and the real drop is about ten thousand times.", "perceptron"],
    ["It rises, as the two points now have opposite signs", "pw-centre-before-training-m3", "Opposite signs help: a boundary at $0$ needs almost no bias.", "perceptron"],
  ]),
  mcq({ concept: "recurrent-neural-networks", slug: "pw-leak-and-listen", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Two hidden units are updated together at every step: $a \\leftarrow 0.5a + 4b$ and $b \\leftarrow 0.5b$. The recurrent matrix is $\\begin{bmatrix} 0.5 & 4 \\\\ 0 & 0.5 \\end{bmatrix}$, and both its eigenvalues are $0.5$. At step $0$ you increase $b$ by $1$. How does the resulting change in $a$ develop over the next steps?" }, "It is larger than $1$ for five steps, and then fades to $0$", [
    ["It is halved at every step, as both eigenvalues are $0.5$", "pw-leak-and-listen-m1", "Eigenvalues fix the long-run decay only; before that, this matrix can stretch a vector.", "recurrent-neural-networks"],
    ["It grows without limit, as the weight $4$ is larger than $1$", "pw-leak-and-listen-m2", "The $4$ is not part of a loop: $b$ never receives anything back from $a$.", "recurrent-neural-networks"],
    ["It jumps to $4$ and stays there, as $b$ keeps feeding $a$", "pw-leak-and-listen-m3", "$b$ itself halves at every step, and so does the part of $a$ already stored.", "recurrent-neural-networks"],
  ]),
  mcq({ concept: "self-supervised-learning", slug: "pw-ecg-drift-order", cognitive: "transfer", level: 6, seconds: 150,
    stem: "An encoder sees two ECG segments from one patient and predicts which was recorded first. It is right $97\\%$ of the time, but a linear probe for arrhythmia is at chance. The electrodes drift slowly during recording. A new encoder trained on segments with the drift filtered out gets the order right $51\\%$ of the time, and its probe is still at chance. What should the team do next?" }, "Keep the drift filter, and train the encoder to fill in hidden stretches of the ECG instead", [
    ["Keep the drift filter, and train on the order task for longer until its accuracy recovers", "pw-ecg-drift-order-m1", "Without drift the order is close to unpredictable, so there is almost nothing for longer training to learn.", "self-supervised-learning"],
    ["Remove the drift filter, and freeze the encoder that predicted the order so accurately", "pw-ecg-drift-order-m2", "Takes high pretext accuracy as proof of useful features, although it came from electrode drift.", "self-supervised-learning"],
    ["Keep the drift filter, and fit the arrhythmia probe on many more labelled segments", "pw-ecg-drift-order-m3", "More labels cannot recover information that the frozen encoder never had a reason to represent.", "transfer-learning"],
  ]),
  mcq({ concept: "sgd-and-adaptive-optimizers", slug: "pw-rare-large-gradients", cognitive: "transfer", level: 8, seconds: 180,
    stem: "At every step a weight’s minibatch gradient $g$ is $4$ with probability $\\frac{1}{4}$ and $-1$ with probability $\\frac{3}{4}$, wherever the weight is. RMSProp sets $v \\leftarrow \\beta v + (1 - \\beta)g^2$ and then moves the weight by $-\\eta\\, g/\\sqrt{v}$. Compare $\\beta = 0$ with $\\beta = 0.999$ after many steps. Which version moves the weight, on average, in the direction that lowers the average loss?" }, "Only $\\beta = 0.999$, as $\\beta = 0$ keeps just the sign of each $g$", [
    ["Both, as dividing by a positive number cannot flip a direction", "pw-rare-large-gradients-m1", "Each step keeps its sign, but dividing by a number that depends on $g$ changes the average of the steps.", "sgd-and-adaptive-optimizers"],
    ["Only $\\beta = 0$, as it reacts to the rare large gradients at once", "pw-rare-large-gradients-m2", "Reacting at once shrinks exactly the rare large gradients that carry the average.", "sgd-and-adaptive-optimizers"],
    ["Neither, as the gradient is negative in most of the steps", "pw-rare-large-gradients-m3", "The average gradient is $+0.25$, and a nearly constant $v$ preserves its sign.", "sgd-and-adaptive-optimizers"],
  ]),
  mcq({ concept: "structured-state-spaces-s4", slug: "pw-resample-input-weight", cognitive: "transfer", level: 4, seconds: 120,
    stem: "An S4 channel runs $x_k = 0.9x_{k-1} + 0.1u_k$ and outputs $x_k$, so a constant input of $1$ settles at output $1$. You now feed it the same signals at half the sampling rate and correctly change $0.9$ to $0.81$. What should the input weight $0.1$ become, so that constant inputs still settle at the same output?" }, "$0.19$", [
    ["$0.2$", "pw-resample-input-weight-m1", "Doubling the weight ignores that the first of the two old steps decays; the output would settle at about $1.05$.", "structured-state-spaces-s4"],
    ["$0.1$", "pw-resample-input-weight-m2", "Leaving the weight alone makes the output settle at $0.1/0.19$, about half of what it was.", "structured-state-spaces-s4"],
    ["$0.09$", "pw-resample-input-weight-m3", "Scaling the weight by the decay counts only one of the two old steps.", "state-space-models"],
  ]),
  mcq({ concept: "tokenization", slug: "pw-trailing-space-prompt", cognitive: "transfer", level: 6, seconds: 120,
    stem: "A subword tokenizer joins each space to the word after it, so “dose is high” becomes “dose”, “ is”, “ high”. A space with no word after it becomes a token of its own. A hospital’s prompts end in “The dose is” and a base language model completes them well. A clerk edits the template so that it ends in “The dose is ” with a trailing space, and accuracy drops sharply. What is the best explanation?" }, "The model must now continue with a word piece that has no leading space, a split it rarely saw in training", [
    ["The space becomes an unknown token, so the model loses track of the words that came just before it", "pw-trailing-space-prompt-m1", "The space is in the vocabulary as its own token; nothing becomes unknown and the earlier tokens are unchanged.", "tokenization"],
    ["The space changes how every earlier word is split, so the model reads the whole prompt differently", "pw-trailing-space-prompt-m2", "Here the earlier words are split exactly as before; only one token is added at the end.", "tokenization"],
    ["The space carries no meaning, so its embedding is zero and the last position has nothing to predict from", "pw-trailing-space-prompt-m3", "Every token has a learned embedding, and the last position also attends to all earlier tokens.", "embeddings"],
  ]),
  mcq({ concept: "transfer-learning", slug: "pw-probe-or-finetune-shift", cognitive: "transfer", level: 5, seconds: 150,
    stem: "A pretrained scan classifier is adapted in two ways on data from hospital X. Both are tested on new scans from X and on a large labelled sample from hospital Y, whose scanner differs:\n\n| Method | Accuracy at X | Accuracy at Y |\n|---|---|---|\n| Linear probe | $82\\%$ | $78\\%$ |\n| Full fine-tuning | $90\\%$ | $70\\%$ |\n\nIn use, $75\\%$ of scans will come from Y and $25\\%$ from X. One model must serve both, and no further training is possible. What is the best decision?" }, "Use the probe: it should score about $79\\%$ in use against $75\\%$. Fine-tuning probably bent features towards X.", [
    ["Use the fine-tuned model: its $90\\%$ on new scans from X shows that it learned the task better and did not overfit.", "pw-probe-or-finetune-shift-m1", "Selects on data from the training hospital only, although most scans in use come from a shifted distribution.", "overfitting-underfitting"],
    ["Use either: both average $80\\%$ over the two hospitals, so the gain at X exactly pays for the loss at Y.", "pw-probe-or-finetune-shift-m2", "Weights the two hospitals equally instead of by their share of the scans in use.", "transfer-learning"],
    ["Use neither: the probe also loses accuracy at Y, which proves negative transfer from the pretrained weights.", "pw-probe-or-finetune-shift-m3", "Confuses a drop under distribution shift with negative transfer, which is a comparison with training without the pretrained weights.", "transfer-learning"],
  ]),
];

const numeric: Item[] = [
  num({ concept: "architecture-families", slug: "pw-dilated-stack-vs-attention", cognitive: "transfer", level: 7, seconds: 180,
    stem: "The last output must depend on all $n$ inputs of a sequence, where $n$ is a power of two and each input has $32$ channels. Design $1$ stacks $1$-D convolutions of kernel width $2$ with dilations $1, 2, 4, \\ldots$, using as few layers as possible, each with $32$ input and output channels and $n$ outputs. Design $2$ is one head of self-attention whose queries, keys and values each have width $32$, counting only the $n \\times n$ dot products and the $n$ weighted sums of $n$ value vectors. For which $n$ do the two need the same number of multiplications?" }, 256, 0.001),
  num({ concept: "cnn-design-choices", slug: "pw-small-kernels-at-the-stem", cognitive: "transfer", level: 5, seconds: 180,
    stem: "“Two $3 \\times 3$ convolutions always need fewer weights than one $5 \\times 5$ convolution.” Test this on a first layer that maps $3$ colour channels to $64$ channels. The replacement is a $3 \\times 3$ convolution from $3$ to $m$ channels, then a $3 \\times 3$ convolution from $m$ to $64$ channels. Ignore biases. What is the largest $m$ for which the replacement needs fewer weights?" }, 7, 0.001),
  num({ concept: "cnn-stride-and-padding", slug: "pw-widest-view-without-holes", cognitive: "transfer", level: 7, seconds: 180,
    stem: "Three 1-D convolutions are stacked. Each has kernel size $3$ and stride $1$, and you may choose a different dilation for each. One output must depend on an unbroken stretch of inputs, with no position skipped. How many inputs wide can this stretch be at most?" }, 27, 0.001),
  num({ concept: "contrastive-learning", slug: "pw-loss-floor-no-temperature", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A team trains an image encoder with the InfoNCE loss on unit-length embeddings. By mistake, the cosine similarities go into the softmax without being divided by a temperature. Each anchor is compared with $1$ positive and $255$ negatives. The loss stops falling early, and the team suspects the data. What is the smallest loss, in nats, that any encoder could give for one anchor? Give $2$ decimal places." }, 3.57, 0.01),
  num({ concept: "denoising-score-matching", slug: "pw-score-reveals-share", cognitive: "transfer", level: 8, seconds: 210,
    stem: "A dataset contains only the values $x = 1$ and $x = -1$. Gaussian noise of variance $1$ is added to give $\\tilde{x}$, and a perfect denoising score matching model is trained on the result. At $\\tilde{x} = 0.5$ it outputs a score of exactly $0$. What fraction of the dataset has the value $1$? Give $4$ decimal places." }, 0.5246, 0.002),
  num({ concept: "diffusion-models", slug: "pw-ddim-loses-variance", cognitive: "transfer", level: 8, seconds: 240,
    stem: "The data are one-dimensional, $x_0 \\sim \\mathcal{N}(0, 1)$, and the network is perfect: it outputs $\\hat{\\epsilon} = \\mathbb{E}[\\epsilon \\mid x_t]$. At $\\bar{\\alpha}_t = 0.36$, $x_t$ has exactly the right distribution. One DDIM step computes $\\hat{x}_0 = \\frac{x_t - \\sqrt{1 - \\bar{\\alpha}_t}\\,\\hat{\\epsilon}}{\\sqrt{\\bar{\\alpha}_t}}$ and then $x_s = \\sqrt{\\bar{\\alpha}_s}\\,\\hat{x}_0 + \\sqrt{1 - \\bar{\\alpha}_s}\\,\\hat{\\epsilon}$, with $\\bar{\\alpha}_s = 0.64$. The correct variance of $x_s$ is $1$. What variance does this step produce? Give $4$ decimal places." }, 0.9216, 0.002),
  num({ concept: "dropout", slug: "pw-four-copies-of-one-input", cognitive: "transfer", level: 8, seconds: 240,
    stem: "A linear model without bias receives $4$ inputs that are always equal to $1$, and its target is always $1$. Inverted dropout with $p = 0.5$ acts independently on each input. The weights minimise the squared loss averaged over all masks. What does the model predict at test time, when dropout is off?" }, 0.8, 0.01),
  num({ concept: "embeddings", slug: "pw-index-growth-noise", cognitive: "transfer", level: 7, seconds: 120,
    stem: "A search index stores one unit vector with $d$ numbers per document. For a given query, the largest cosine among $N$ irrelevant documents is about $\\sqrt{2\\ln N / d}$. The index grows from $10^{4}$ to $10^{8}$ documents, and you raise $d$ just enough to keep this largest irrelevant cosine where it was. By what factor does the memory of the index grow?" }, 20000, 0.01),
  num({ concept: "graph-neural-networks", slug: "pw-hubs-explode", cognitive: "transfer", level: 7, seconds: 180,
    stem: "In a large graph, $90\\%$ of the nodes have degree $2$ and $10\\%$ have degree $22$, so the average degree is $4$. There are no cycles of length $3$ or $4$. For each node, count the nodes exactly $2$ hops away. What is the average of this count over all nodes?" }, 48, 0.01),
  num({ concept: "instruction-tuning-and-rlhf", slug: "pw-split-raters-dpo-optimum", cognitive: "transfer", level: 8, seconds: 200,
    stem: "Many raters compare responses $A$ and $B$ to one prompt, and $80\\%$ prefer $A$. The reference model gives $A$ probability $0.1$ and $B$ probability $0.4$. DPO uses the loss $-\\ln\\sigma(\\Delta)$ for each comparison, where $\\Delta$ is $\\beta$ times the difference between the log-ratios of policy to reference for the preferred and the rejected response. With $\\beta = 0.5$, the policy is trained on these comparisons until the average loss is as small as possible. What is the ratio $\\frac{\\pi(A)}{\\pi(B)}$ then?" }, 4, 0.01),
  num({ concept: "mixed-precision-training", slug: "pw-stalled-loss-average", cognitive: "transfer", level: 7.5, seconds: 180,
    stem: "A script averages the losses of $1{,}000$ tokens. It adds them one at a time to a running sum kept in bf16, which stores $8$ significant bits (the leading $1$ and $7$ mantissa bits) and rounds ties to the even neighbour. It then divides by $1{,}000$ in fp32. Every loss is exactly $0.5$. What average does it report? Give $3$ decimal places." }, 0.128, 0.002),
  num({ concept: "mixture-of-experts", slug: "pw-balanced-still-drops", cognitive: "transfer", level: 6, seconds: 150,
    stem: "A perfectly balanced router sends each token to one of $2$ experts with probability $\\frac{1}{2}$ each, independently. A batch has $4$ tokens and the capacity factor is $1$, so each expert has room for $2$ tokens; any further tokens it receives are dropped. What fraction of tokens is dropped on average? Give $4$ decimal places." }, 0.1875, 0.002),
  num({ concept: "neural-networks", slug: "pw-half-brightness", cognitive: "transfer", level: 8, seconds: 150,
    stem: "A network has several ReLU layers, no biases anywhere, and two output logits followed by softmax. It gives a photo probability $0.9$ of being a cat. You make the photo darker by multiplying every input pixel by $\\frac{1}{2}$. What probability of a cat does the network give now?" }, 0.75, 0.01),
  num({ concept: "quantization", slug: "pw-outlier-row-error-bound", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A weight matrix is quantised to signed int8 (integers $-127$ to $127$) with one symmetric scale for the whole matrix, set by its largest weight, $12.7$. In another row, all $64$ weights lie in $[-0.04, 0.04]$. That row is multiplied by an input whose entries lie in $[-1, 1]$. What is the largest error, in absolute value, that quantising the weights can cause in this row’s output?" }, 2.56, 0.01),
  num({ concept: "residual-networks", slug: "pw-average-path-length", cognitive: "transfer", level: 8, seconds: 180,
    stem: "In a residual network of $50$ blocks acting on a single number, each branch $F$ has slope $0.1$ at its input, so $\\frac{dy}{dx} = (1 + 0.1)^{50}$. Expanding this product gives one term for each path, and a path is a choice of going through or skipping each branch. Pick a path at random with probability proportional to its term. On average, how many branches does it go through? Give $2$ decimal places." }, 4.55, 0.01),
  num({ concept: "scaling-laws", slug: "pw-budget-split-share", cognitive: "transfer", level: 8, seconds: 210,
    stem: "A lab fits the loss of its models as $L(N, D) = L_\\infty + aN^{-0.5} + bD^{-0.25}$, where $N$ is the number of parameters and $D$ the number of training tokens. Training compute is $6ND$. For a fixed compute budget, the lab picks the $N$ and $D$ that minimise $L$. At that point, what fraction of the reducible loss $L - L_\\infty$ comes from the parameter term $aN^{-0.5}$? Give $4$ decimal places." }, 0.3333, 0.01),
  num({ concept: "state-space-models", slug: "pw-rotating-filter-max", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A state space layer starts from $\\mathbf{h} = [0, 0]$. At each step it computes $\\mathbf{h}_k = \\bar{\\mathbf{A}}\\mathbf{h}_{k-1} + [1, 0]^{\\top}u_k$ with $\\bar{\\mathbf{A}} = \\begin{bmatrix} 0 & -0.9 \\\\ 0.9 & 0 \\end{bmatrix}$, and outputs the first entry of $\\mathbf{h}_k$. You may choose five inputs, each between $-1$ and $1$. What is the largest possible output at the fifth step? Give $2$ decimal places." }, 2.47, 0.005),
  num({ concept: "weight-initialization", slug: "pw-residual-variance-compounds", cognitive: "transfer", level: 7, seconds: 150,
    stem: "A network has $100$ residual blocks and no normalisation layers: $\\mathbf{x}_{l+1} = \\mathbf{x}_l + 0.1\\,F_l(\\mathbf{x}_l)$. At initialisation each branch $F_l$ has fresh zero-mean random weights, and its output has the same variance as its input. By what factor does the variance of $\\mathbf{x}$ grow from the first block to the output of the last? Give $2$ decimal places." }, 2.7, 0.004),
];

const written: Item[] = [
  short({ concept: "attention-mechanism", slug: "pw-dog-bites-man", cognitive: "transfer", level: 7, seconds: 210,
    stem: "One self-attention layer receives word embeddings without any position information. Compare its output at the word “bites” in “dog bites man” and in “man bites dog”. Is it the same in the two sentences if there is no mask? And if there is a causal mask? Explain both answers." }, [
    ["no-mask", "Without a mask the output is the same. The query of “bites” meets the same three keys and values in both sentences, and a weighted sum does not depend on their order.", 4, true],
    ["causal", "With a causal mask the output is in general different. “bites” can use only itself and the word before it, which is “dog” in one sentence and “man” in the other. So the mask itself brings in some information about order.", 5, true],
  ]),
  short({ concept: "autoregressive-models", slug: "pw-temperature-demotes-best", cognitive: "transfer", level: 7, seconds: 200,
    stem: "A model’s first token is A with probability $0.6$ or B with probability $0.4$. After A, two continuations are equally likely. After B, only one is possible. So there are three possible texts. You sample every token at temperature $T = 0.5$. Find the probability of each text before and after applying the temperature. Why does lowering $T$ make the most likely text less likely here?" }, [
    ["numbers", "At $T = 1$ the texts have probabilities $0.3$, $0.3$ and $0.4$. At $T = 0.5$ the first token is squared and renormalised to about $0.69$ and $0.31$, and the even split stays even, so the texts get about $0.35$, $0.35$ and $0.31$.", 5, true],
    ["why", "Temperature sharpens each step separately, not the distribution over whole texts. The first step favours A without seeing that A’s probability is later split between two texts.", 4, true],
  ]),
  short({ concept: "backpropagation", slug: "pw-identity-with-zero-gradient", cognitive: "transfer", level: 7.5, seconds: 210,
    stem: "A program computes $f(x) = \\operatorname{ReLU}(x) - \\operatorname{ReLU}(-x)$. Its automatic differentiation uses the value $0$ for the derivative of ReLU at $0$. What does backpropagation return for $f'(0)$, what is the true derivative, and which assumption of the chain rule failed?" }, [
    ["two-values", "Backpropagation returns $0$, because both branches contribute $0$. The true derivative is $1$, because $f(x) = x$ for every $x$.", 5, true],
    ["assumption", "The chain rule needs each step to be differentiable at the point where it is evaluated, and ReLU is not differentiable at $0$. The value $0$ there is only a convention.", 4, true],
    ["measure-zero", "Bonus: this rarely matters in training, as inputs to a ReLU are seldom exactly $0$.", 1],
  ]),
  short({ concept: "batch-normalization", slug: "pw-one-class-per-batch", cognitive: "transfer", level: 7, seconds: 180,
    stem: "A network must tell night photos from day photos. Its only input is the photo’s brightness, and its first layer is batch normalisation. Night brightness varies around $20$ and day brightness around $80$, with the same bell shape and spread. By accident, every training batch contains only night photos or only day photos. Why can the network not learn the task during training, and what change to the batches fixes it?" }, [
    ["signal-removed", "Each batch is normalised with its own mean and variance. In a one-class batch this subtracts the brightness level that tells the classes apart, so normalised night and day photos look the same to the later layers.", 5, true],
    ["fix", "Mix both classes in every batch, for example by shuffling. The batch mean then lies between the classes, and night and day photos get different normalised values.", 3, true],
  ]),
  short({ concept: "convolutional-neural-networks", slug: "pw-left-or-right-dot", cognitive: "transfer", level: 8, seconds: 210,
    stem: "Every image is black except for one white dot. A network must say whether the dot is in the left or the right half. It has convolutional layers with stride $1$, whose padding wraps around at the edges (the left edge continues at the right edge). Then come global average pooling and a dense layer. Why can it do no better than guessing, however long it trains? Name one change to the network that makes the task learnable." }, [
    ["same-output", "Moving the dot only moves the feature maps, because the convolutions are translation equivariant. The global average ignores where values are, so every image gives exactly the same output.", 5, true],
    ["change", "One change that lets position matter. Examples: flatten into a dense layer instead of global pooling, pool the left and right halves separately, or add a coordinate channel. Accept zero padding only if the answer adds that receptive fields must be wide enough to reach the edges from anywhere in the image; otherwise interior dots still give identical outputs.", 3, true],
  ]),
  short({ concept: "data-augmentation", slug: "pw-mixup-intrusion", cognitive: "transfer", level: 7.5, seconds: 210,
    stem: "Inputs are single numbers. Class A has examples at $x = 0$ and $x = 2$, and class B has examples at $x = 1$. A flexible classifier that can fit this data perfectly is now trained with mixup instead, which mixes random pairs using random weights $\\lambda \\in (0, 1)$. What does mixup teach the model for inputs very close to $x = 1$? Explain why, and say which assumption behind mixup fails here." }, [
    ["conflict", "Mixing the two class A examples ($0$ and $2$) produces inputs near $1$ with a pure class A label, while pairs that include $x = 1$ give labels close to B there. So the training labels conflict, and the model learns a blend of A and B near a genuine class B point.", 5, true],
    ["assumption", "The failed assumption is that labels vary linearly between examples, that is, a point between two examples has the matching blend of their labels. Here the path between two A examples passes through class B.", 4, true],
  ]),
  short({ concept: "distributed-training", slug: "pw-checkpoint-rule-derived", cognitive: "transfer", level: 8, seconds: 270,
    stem: "Writing a checkpoint takes $C$ minutes, and a run fails on average once every $M$ minutes, with $M$ much larger than $C$. After a failure it restarts from the last checkpoint. Derive the checkpoint interval $T$ that wastes the least time. The run then moves to $4$ times as many devices, each with the same failure rate as before, and $C$ does not change. What happens to the best $T$ and to the fraction of time wasted?" }, [
    ["derive", "Writes the wasted fraction as about $\\frac{C}{T} + \\frac{T}{2M}$ (checkpoint cost, plus on average half an interval lost per failure) and minimises it to get $T = \\sqrt{2CM}$.", 5, true],
    ["scale", "Four times the devices fail four times as often, so $M$ becomes $\\frac{M}{4}$. The best $T$ halves and the wasted fraction, $\\sqrt{\\frac{2C}{M}}$, doubles.", 4, true],
  ]),
  short({ concept: "gnn-pitfalls", slug: "pw-balanced-test-set", cognitive: "transfer", level: 6, seconds: 180,
    stem: "A GNN suggests new friends. In testing, half the pairs were real links and half were randomly chosen pairs with no link. The GNN accepted $90\\%$ of the real links and $5\\%$ of the others, so about $95\\%$ of its suggestions were right. In the app, only $1$ in $1{,}000$ candidate pairs is a real link. If both acceptance rates stay the same, what share of its suggestions is right? In the app, most candidates are friends of friends. Why might the $5\\%$ rate be higher for them?" }, [
    ["share", "About $1.8\\%$: $\\frac{0.9 \\cdot 0.001}{0.9 \\cdot 0.001 + 0.05 \\cdot 0.999} \\approx 0.018$. Accept any answer close to $2\\%$.", 5, true],
    ["hard-negatives", "Friends of friends share neighbours, so message passing gives them similar embeddings and they look like real links. Random pairs are usually far apart and easy to reject. Either half of this contrast is enough.", 4, true],
  ]),
  short({ concept: "jepa-world-models", slug: "pw-zero-stays-zero", cognitive: "explain", level: 6, seconds: 300,
    stem: "In a linear JEPA, the context encoder is $\\mathbf{W}$, the predictor is $\\mathbf{P}$ and the target encoder is $\\mathbf{V}$. The loss is $\\mathbb{E}\\,\\lVert \\mathbf{P}\\mathbf{W}\\mathbf{x} - \\mathbf{V}\\mathbf{y} \\rVert^2$. Gradient steps update $\\mathbf{W}$ and $\\mathbf{P}$, with a stop-gradient on $\\mathbf{V}$, and then $\\mathbf{V} \\leftarrow m\\mathbf{V} + (1 - m)\\mathbf{W}$. Show that if $\\mathbf{W} = \\mathbf{V} = \\mathbf{0}$, training never changes any of the three matrices. What does this say about the claim “stop-gradient and EMA make collapse impossible”?" }, [
    ["fixed-point", "Shows that nothing moves: with $\\mathbf{W} = \\mathbf{V} = \\mathbf{0}$ the error is zero for every input, so the gradients for $\\mathbf{W}$ and $\\mathbf{P}$ are zero, and the EMA of two zero matrices is zero. Accept any valid argument, e.g. that the loss is already at its minimum $0$.", 4, true],
    ["claim", "Concludes that the claim is false: collapse remains a zero-loss state that training would not leave. Stop-gradient and EMA can only make it less likely that training gets there.", 4, true],
    ["practice", "Adds a practical step, e.g. monitoring the variance or rank of the embeddings, or adding a variance penalty.", 1],
  ]),
  short({ concept: "knowledge-distillation", slug: "pw-forgotten-t-squared", cognitive: "explain", level: 8, seconds: 360,
    stem: "A teacher has logits $\\mathbf{v}$ and a student has logits $\\mathbf{z}$, over $K$ classes. The distillation loss is the cross-entropy between their softmax outputs at temperature $T$. Assume that each logit vector sums to $0$. Show that for large $T$ the gradient with respect to $z_i$ is approximately $\\frac{z_i - v_i}{KT^2}$. A team adds this loss to a hard-label loss, forgets the factor $T^2$, and raises $T$ from $5$ to $20$. What happens to the student’s training?" }, [
    ["derivation", "Obtains the gradient $\\frac{1}{T}(q_i - p_i)$, with $q_i$ and $p_i$ the softened student and teacher probabilities, and expands the softmax to first order, $q_i \\approx \\frac{1}{K}(1 + \\frac{z_i}{T})$, to reach the result. Accept any valid route.", 5, true],
    ["consequence", "Says that the distillation gradient shrinks by a factor of about $16$, so the hard-label loss dominates and the student learns much less from the teacher.", 4, true],
  ]),
  short({ concept: "layer-normalization", slug: "pw-ln-jacobian-rank", cognitive: "transfer", level: 8, seconds: 240,
    stem: "Layer normalisation with $\\epsilon = 0$ and no learned scale or shift maps $\\mathbf{x} \\in \\mathbb{R}^d$, whose entries are not all equal, to $\\mathbf{y}$. What is the rank of the Jacobian $\\frac{\\partial\\mathbf{y}}{\\partial\\mathbf{x}}$? Justify it by finding the input directions that do not change $\\mathbf{y}$, and say what your answer means for $d = 2$." }, [
    ["rank", "The rank is $d - 2$: moving $\\mathbf{x}$ along $[1, \\ldots, 1]$ (a shift) or along $\\mathbf{x}$ itself (a rescaling) does not change $\\mathbf{y}$, and these two directions are independent because the entries are not all equal. Counting the two constraints on the output (mean $0$, variance $1$) is equally valid.", 5, true],
    ["two", "For $d = 2$ the rank is $0$: the output is always $[1, -1]$ or $[-1, 1]$, so it shows only which entry is larger and passes back no gradient. Either consequence is enough.", 4, true],
  ]),
  short({ concept: "message-passing-neural-networks", slug: "pw-design-a-detector-layer", cognitive: "transfer", level: 8, seconds: 240,
    stem: "Every node has feature $0$ or $1$. One message passing layer computes $h_v' = \\text{ReLU}(ah_v + cs_v + b)$, where $s_v$ is the sum of the neighbours’ features. The output should be positive exactly when $h_v = 1$ and at least two neighbours have feature $1$. Every node has at most three neighbours. Find numbers $a$, $c$ and $b$ that work. Then explain why no choice works if nodes can have any number of neighbours." }, [
    ["weights", "Gives values that work, for example $a = 3$, $c = 1$, $b = -4$. Any choice with $a + 2c + b > 0$, $a + c + b \\le 0$ and $3c + b \\le 0$ is right.", 5, true],
    ["limit", "Going from one to two active neighbours must raise the sum, so $c > 0$. Then a node with $h_v = 0$ and enough active neighbours has $cs_v + b > 0$ and wrongly gives a positive output.", 4, true],
  ]),
  short({ concept: "next-event-prediction", slug: "pw-chain-rule-short-window", cognitive: "explain", level: 7, seconds: 300,
    stem: "A colleague says: “Writing $p(e_1, \\dots, e_n) = \\prod_i p(e_i \\mid e_1, \\dots, e_{i-1})$ assumes that events depend only on the past, so it is wrong for patients, where later events also tell us about earlier ones.” Show that the formula needs no assumption. Then say what is assumed when the model sees only the last $50$ events, and give a clinical example where that assumption fails." }, [
    ["exact", "Proves the formula from the definition of conditional probability: $p(e_i \\mid e_1, \\dots, e_{i-1}) = \\frac{p(e_1, \\dots, e_i)}{p(e_1, \\dots, e_{i-1})}$, so the product telescopes to the joint probability. Accept induction or any valid proof.", 4, true],
    ["window", "States the assumption made by the window: given the last $50$ events, the next event does not depend on anything older.", 3, true],
    ["example", "Gives a plausible example where an older event still matters, e.g. a drug allergy or a cancer recorded long before the window.", 2, true],
  ]),
  short({ concept: "score-matching", slug: "pw-laplace-kink", cognitive: "explain", level: 8, seconds: 240,
    stem: "A student fits the Laplace model $p_b(x) = \\frac{1}{2b}e^{-|x|/b}$ by minimising the sample mean of $s_b'(x) + \\frac{1}{2}s_b(x)^2$ over $b > 0$, where $s_b(x)$ is the derivative of $\\ln p_b(x)$ with respect to $x$. No data point is exactly $0$. Whatever the data, the optimiser makes $b$ larger and larger. Explain why, and say which step in deriving this objective fails for this model." }, [
    ["objective", "Away from $0$ the score is $\\pm\\frac{1}{b}$, so $s_b' = 0$ and the objective is $\\frac{1}{2b^2}$ for every data set. It keeps falling as $b$ grows, so there is no minimum.", 4, true],
    ["step", "The integration by parts fails: it needs a differentiable (or at least continuous) score, but this score jumps at $x = 0$. Saying that the objective misses the contribution of the kink at $0$ also earns the point.", 4, true],
    ["missing-term", "Bonus: the missing term is $-\\frac{2}{b}p(0)$, where $p$ is the data density; including it gives a finite $b$.", 2],
  ]),
  short({ concept: "time-to-event-pretraining", slug: "pw-piecewise-mle-empty-piece", cognitive: "explain", level: 8, seconds: 360,
    stem: "A hazard is constant on each time piece, with value $\\lambda_j$ on piece $j$. Patient $i$ is observed for $u_{ij}$ years within piece $j$, and $d_{ij} = 1$ if the patient’s event happens in that piece ($0$ otherwise). Starting from $S(t) = \\exp\\left(-\\int_0^t \\lambda(s)\\,ds\\right)$, derive the log-likelihood of all patients, including censored ones, and find the $\\lambda_j$ that maximise it. The last piece has $40$ patient-years and no events. What does your result give there, and why should you not trust it as a forecast?" }, [
    ["likelihood", "Derives $\\sum_{i,j} \\left( d_{ij} \\ln \\lambda_j - \\lambda_j u_{ij} \\right)$: an event contributes $\\ln \\lambda(t) + \\ln S(t)$ and a censored patient only $\\ln S(t)$. Censoring is taken to be unrelated to risk; the answer need not say so.", 4, true],
    ["maximiser", "Finds $\\lambda_j$ as events divided by patient-years in piece $j$.", 3, true],
    ["empty-piece", "Says the estimate for the last piece is $0$, which would mean no risk at all, although few patient-years with no events are also likely under a positive hazard (e.g. $0.05$ per year gives about a $14\\%$ chance of none).", 3, true],
  ]),
  short({ concept: "transformers", slug: "pw-shared-weights-private-caches", cognitive: "transfer", level: 7, seconds: 200,
    stem: "A server generates text for many users in one batch. Each step gives every user one token and must read the $14$ GB of weights once for the whole batch, plus each user’s own KV cache. The model has $32$ layers, each with $8$ key–value heads of width $128$, and stores $2$ bytes per number. Every user has $8{,}192$ tokens of context, and memory bandwidth is $10^{12}$ bytes per second. Even with room for any batch size, total tokens per second cannot pass a certain limit. Roughly what is it, and why does the size of the weights not matter there?" }, [
    ["limit", "One user’s cache is $2 \\cdot 32 \\cdot 8 \\cdot 128 \\cdot 2 \\cdot 8{,}192 \\approx 1.07 \\times 10^{9}$ bytes, so the limit is about $930$ tokens per second. Accept $900$ to $1{,}000$.", 5, true],
    ["why", "The one read of the weights is shared by the whole batch, so its cost per token goes to zero as the batch grows. Each user’s cache must be read separately, so its cost per token stays.", 4, true],
  ]),
  short({ concept: "variational-inference-vaes", slug: "pw-compare-two-elbos", cognitive: "explain", level: 7, seconds: 300,
    stem: "Show that for any encoder distribution $q(\\mathbf{z} \\mid \\mathbf{x})$, $\\ln p(\\mathbf{x})$ equals the ELBO plus $\\text{KL}\\left(q(\\mathbf{z} \\mid \\mathbf{x}) \\,\\|\\, p(\\mathbf{z} \\mid \\mathbf{x})\\right)$. Two different VAEs are then compared on one test set: $A$ has an average ELBO of $-90$ nats and $B$ has $-92$. A colleague concludes that $A$ gives the test data a higher likelihood. Is that justified?" }, [
    ["identity", "Proves the identity, e.g. by writing $\\ln p(\\mathbf{x}) = \\mathbb{E}_q\\left[\\ln \\frac{p(\\mathbf{x}, \\mathbf{z})}{p(\\mathbf{z} \\mid \\mathbf{x})}\\right]$ and multiplying and dividing by $q(\\mathbf{z} \\mid \\mathbf{x})$. Accept any valid proof.", 5, true],
    ["not-justified", "Says no: each ELBO is only a lower bound, and the KL gaps of the two models can differ. If $B$’s average gap is more than $2$ nats larger than $A$’s, $B$ has the higher likelihood.", 4, true],
    ["remedy", "Suggests a better comparison, e.g. estimating $\\ln p(\\mathbf{x})$ with many importance samples.", 1],
  ]),
];

export const dlRound2PanelItems: Item[] = [...choice, ...numeric, ...written].map((item) => ({
  ...item,
  status: "shadow",
}));
