# Deep Learning: students and writers in conversation

A second review of all 53 Deep Learning lessons, after the first one in `other-courses-panel.md`. Eight simulated
students worked in four pairs, each pair with its own question writer.

1. **Students** answered all 2,780 current questions blind, one student per question, rated them, and told the writer what they thought of every lesson.
2. **Writers** answered all 106 messages, changed or defended their questions, and wrote one harder question per lesson.
3. **Students** tried every change and settled 93 threads and pushed back on 13.
4. **Writers** answered every pushback.

**No real person took part.** All the agents run on one model family. Only two of the students’ blind answers
differed from the key, and in one of those the key was wrong: the number of nodes exactly three steps away in a graph
where every node has six neighbours and there are no short cycles is $6 \cdot 5 \cdot 5 = 150$, not $6^3 = 216$. So
they cannot show which questions real beginners get wrong. Their opinions are the useful part.

| | Count |
|---|---|
| Questions repaired | 128 |
| Difficulty levels changed | 29 |
| Questions retired, mostly repeats | 400 |
| New harder questions (not counted until 30 people answer) | 53 |
| Wiki corrections | 5 |
| Fewest counted questions left in a lesson | 34 |

A new question’s level is the median of the writer’s label and both students’ ratings. On average the students
rated them $0.4$ of a level below the writers.

Question numbers below are the panel’s own. The list at the end gives the id of each one that is mentioned.

## The conversations


### perceptron

- **Visual beginner:** Loved 41: I could draw the three points and watch the line move. But 15, 39 and 51 are the same Novikoff plug-in, and 9, 25, 29 are the same update. Swap two for a picture: which point does this line get wrong, then where it swings.
- **Pure mathematician:** 32 is lovely: doubling eta changes nothing from zero initialisation, and it made me see the invariance. But 46 asks for a bound without stating margin, radius or initialisation, and 30's rubric claims bounded corrections alone give finiteness. They do not. Also 22 repeats 16, and 48 repeats 28.
- **Writer to visual beginner:** Done. 29 and 51 go, and 25 is now your picture: three points, one line, one on the wrong side, then the swing. What did you assume about the other two points? I kept 9 as the plain update, 15 for the bound and 39 for its scaling.
- **Writer to pure mathematician:** Agreed on all three. 46 now states margin, radius, zero start and absorbed bias. 30 now needs steady progress along a separator, not just bounded corrections. 22 and 48 go; 16 and 28 stay. The new question asks what really happens to the margin when the bias is learned.
- **Visual beginner (settled):** The picture in 3 works. I had assumed the other two were already right; now checking all three is the point.
- **Pure mathematician (settled):** 46 and 30 now carry the hypotheses the proof needs. The centring question is a real surprise; state the zero-score convention.

### neural-networks

- **Visual beginner:** 61 and 77 taught me why XOR needs a bend; I could picture the two hidden lines. 63, 65, 73, 97 are parameter counting four times over. 79 jumps to matrix gradients out of nowhere. Give 79-style sums a little network diagram in words, layer by layer.
- **Pure mathematician:** 88 taught me something: |x1| arises from two ReLUs, and the region is not the diamond one guesses. The rest is light on hypotheses: 94 needs a non-polynomial activation, 60 needs c>0. 96, 100 and 90 repeat 56, 98 and 76; 92 hands over its own answer.
- **Writer to visual beginner:** 73 and 76 stay for counting parameters, with 63 as the warm-up; 65, 90 and 97 go. I left 79 alone, because its sums are the point. The new question uses a story instead: what happens to a network’s certainty when you dim the photo by half?
- **Writer to pure mathematician:** All taken: 94 now says non-polynomial, and 60 needs a positive factor with the bias scaled as well. 90, 92, 96 and 100 go. The new question is for you: no biases anywhere is an innocent-looking hypothesis, so what does it force?
- **Visual beginner (settled):** The dimmed-photo question in 10 is the story I wanted, and dropping the repeated counting helps.
- **Pure mathematician (settled):** Non-polynomial and positive rescaling are fixed, and the no-bias question turns an innocent hypothesis into a genuine consequence.

### backpropagation

- **Visual beginner:** Too much 'why reverse mode': 115, 125, 129, 145, 153 felt like one question five times. 105 and 139 are twins too. 143 (JVPs, Hessians) scared me completely. I'd love one traced graph with actual numbers flowing forward then back, like 79 but smaller.
- **Pure mathematician:** 154 is the best item: a stale error against a new weight, with a clean follow-up. Around it, too many one-line gates and four definitions of backpropagation (110, 124, 126, 132). 150 duplicates 140 and bounds the gradient by 0.25^10 while forgetting the weights. 148 is not backpropagation.
- **Writer to visual beginner:** 125, 129 and 153 go, and 139 goes with 105 kept. 149 is now a small traced graph: numbers run forward through three boxes, then back. I kept 143 as it is; it is meant for experts, so skip it without guilt. What does each box need to remember?
- **Writer to pure mathematician:** 124 and 132 go, and so do 150 and 148. 110 stays as the open definition and 126 as the misconception check. The new question asks what the chain rule assumes: a program that computes the identity, yet whose backward pass returns zero.
- **Visual beginner (settled):** The three boxes in 12 are just what I asked for. I can happily skip 143.
- **Pure mathematician (settled):** The ReLU identity question is exactly the hypothesis check I wanted, and the redundant definitions are gone.

### activation-functions

- **Visual beginner:** 184 was great: plugging 3 and -5 let me see the kink. 156 and 164 are the same power of 0.25, and 141 in backprop again. 196 about sine networks is a stretch for a beginner. Please ask me to match a curve's description to its name.
- **Pure mathematician:** I object to 179 and 209: tanh'(0)=1, so 'at most 0.25' is false for tanh. 207 says a dead ReLU cannot recover, but upstream updates or weight decay can move its inputs. 177 is excellent, separating a per-unit quantifier from a pooled frequency. 169 is good too.
- **Writer to visual beginner:** 199 is now your matching question: I describe a curve in words and you name it. 164 goes and 156 stays; 141 goes in the backpropagation lesson. I kept 196, because its two ideas need no formulas, but leave it for a second visit.
- **Writer to pure mathematician:** You are right about tanh: 179 and 209 now give the two derivatives separately. 207, 174 and the wiki no longer say that a dead ReLU can never recover. The new question makes you check which weight decay can revive one, and which cannot.
- **Visual beginner (settled):** The curve-matching in 18 is what I asked for; I can live with 196 as a second visit.
- **Pure mathematician (settled):** tanh is now stated correctly, and the weight-decay question forces one to compare signs rather than recite that dead units stay dead.

### sgd-and-adaptive-optimizers

- **Visual beginner:** 260's narrow valley is my favourite: I can see the zig-zag. 230 then surprised me, very hard but fun. 250, 258, 266 are all AdaGrad's growing sum. In 256 the rubric says there's no friction, but beta looks exactly like friction to me.
- **Pure mathematician:** Theorems without hypotheses. 261: step sizes alone guarantee nothing; where are the noise and convexity assumptions? 219 quotes O(1/t^2) without smoothness or exact gradients. 227 equates diagonal rescaling with standardisation, which ignores correlations and centring. The easy arithmetic (231 to 257) is plentiful and rather flat.
- **Writer to visual beginner:** You were right about 256: old speed kept at rate beta is exactly friction. I rewrote it, and the rubric now wants that. 258 and 266 go, 250 stays. The new question looks at steps again: can rescaling a gradient make you walk uphill?
- **Writer to pure mathematician:** 261 now states strong convexity, smoothness and unbiased bounded-variance noise, and asks what each condition does, since square-summability is sufficient, not necessary. 219’s rate is a bonus with its hypotheses. 227 and the wiki claim only a diagonal rescaling. The easy drills stay as warm-ups.
- **Visual beginner (settled):** Calling the lost fraction friction in 26 matches how I saw it, and the comparison's limits are clear.
- **Pure mathematician (pushes back):** In 23 (Q227), a feature scaled by c needs weight changes scaled by 1/c, yet Adam's step stays near eta. Replace "largely cancels" with "reduces", and accept answers saying step size is insensitive to gradient scale.
- **Writer’s last word to pure mathematician:** Agreed. Scaling a feature by $c$ calls for weight changes scaled by $1/c$, and Adam does not supply that. The rubric for 227 now says “reduces”, and it accepts answers about a step size that is insensitive to gradient scale.

### dropout

- **Visual beginner:** 285 was a lovely surprise: the average stayed but the ReLU broke it. Otherwise 'when is dropout on' comes up in 287, 299, 301, 319, 323, and 297 equals 305. 291 needs Fisher information, which I have never seen. Cut it or explain it.
- **Pure mathematician:** 278 was pleasing: one must trace the mode flag through epochs. 316 and 270 are also good. Otherwise it is repetitive: 286 is 272, 292 is 284 with another q, 310 is 288, and 312 is 294. Replace the twins with one variance derivation over random masks.
- **Writer to visual beginner:** 299, 319 and 305 go; 301, 287 and 297 stay. In 291 Fisher information is gone: it now asks you to average a small squared error over the masks. The new question is a picture: four copies of one input, each of which may vanish.
- **Writer to pure mathematician:** The twins 286, 292, 310 and 312 go. 291 is now your derivation: average the squared loss over random masks and find the penalty. The new question then tests “the mean is preserved, so the fit is unbiased”. Which of those two claims survives?
- **Visual beginner (settled):** Fisher information is gone, and the four vanishing inputs in 30 give me something to picture.
- **Pure mathematician (settled):** 291 is now a proper derivation over masks, and the new question separates an unbiased prediction from an unchanged fit.

### batch-normalization

- **Visual beginner:** 356 taught me most: with two examples only the order survives, and I could picture two dots landing on -1 and +1. 344 says 'those 128 channels' but I never saw them. 352 is just dividing. A picture of which cells get averaged would beat 358 plus 362.
- **Pure mathematician:** Fair and mostly clean, but gentle. 375 was the one that stretched me. 373 and 365 are the same eval-mode diagnosis, and 357 asks order of operations in a formula printed in front of me. 347's rubric fixes one 'genuine problem'; train/inference mismatch is equally genuine.
- **Writer to visual beginner:** 362 is now your grid: rows are examples, columns are features, and you must find which cells get averaged. 358 stays for the reason behind gamma and beta. 344 now names its layer, and 352 goes. The new story is about day and night photos; what does the layer see?
- **Writer to pure mathematician:** 347 now credits the train/inference mismatch, small-batch noise or coupling equally. 373 and 357 go; 365 stays. For something less gentle, the new question breaks an assumption nobody states: that a minibatch looks like the whole dataset.
- **Visual beginner (settled):** The table in 34 shows which cells are averaged, and the night and day story is very visual.
- **Pure mathematician (settled):** The day-and-night question breaks the unstated minibatch assumption cleanly. Only 32 (Q344) needs "running statistics" named in the final sentence.

### convolutional-neural-networks

- **Visual beginner:** 400 was nice because I could slide the window by hand. 398's bottleneck and 384 are wordy walls; tell me a story about a photo first. 408 and 414 are the same count. I'd like one question where a kernel finds an edge in a tiny picture.
- **Pure mathematician:** 401 is what I want more of: a proof, then the quantifier 'for every signal and kernel' decides that only even shifts survive. 435 overclaims: receptive-field growth permits a hierarchy, it does not force edges first; noise-label training shows geometry alone is not enough. 405 merely repeats 385.
- **Writer to visual beginner:** 414 is now your edge question: a row of dark and bright pixels, and a two-pixel kernel sliding over it. 408 stays for counting. I kept 384 and 398, because shortening them removes the comparison. The new question hides one bright dot in a dark photo.
- **Writer to pure mathematician:** 435 is rewritten: receptive-field growth allows the hierarchy, and the student must say why it does not force it. 405 goes, 385 stays. The new question follows 401: take equivariance, add global pooling, and ask what the network can no longer know.
- **Visual beginner (settled):** The edge row in 37 is great. 384 and 398 still feel wordy, but I can live with that.
- **Pure mathematician (pushes back):** In 39, zero padding only reveals position within a receptive field of an edge; interior left and right dots still give identical outputs. Remove it from the accepted fixes, or require receptive fields wide enough to reach the edges from anywhere.
- **Writer’s last word to pure mathematician:** You are right: two interior dots far from every edge still give the same average. Zero padding now counts only if the answer says that receptive fields must reach the edges from anywhere in the image.

### cnn-stride-and-padding

- **Visual beginner:** 437 is a fun puzzle, best in the set. Then 380, 461, 463, 416 are the same formula, and 443, 475, 483 the same dilation one. 445 about transposed convolution is just letters; show me where the pixels go.
- **Pure mathematician:** 450 is a good question: two input widths force one choice, so the floor matters. 442 and 480 are fair. 458 and 476 ask the same checkerboard story. 444 asks for two methods but only requires upsampling, and grades an unasked padding remark. More inverse problems like 450, please.
- **Writer to visual beginner:** 461, 463 and 475, 483 go; 380, 416 and 443 stay. 445 no longer hands you letters: each input stamps a copy of the kernel, and you add up the overlaps by hand. Where the stamps overlap is also where checkerboards come from, in 458.
- **Writer to pure mathematician:** 476 goes and 458 stays. 444 now wants any two different ways, each with its trade-off, and the padding remark is gone. The new question is an inverse problem: choose the dilations yourself so that one output sees the widest stretch without holes.
- **Visual beginner (settled):** The stamping picture in 41 finally shows me where the pixels go.
- **Pure mathematician (settled):** 444 now grades what it asks, and the dilation question is a good inverse problem with a clean answer of 27.

### cnn-pooling

- **Visual beginner:** 497 and 517 are excellent: real little grids where I can see the answer change. More like that. 499 is dense-layer multiplication, not pooling. 489 and 493 are twins, and 441-style pooling versus strides shows up again in 529.
- **Pure mathematician:** 526 made me think about which axis the quantifier 'anywhere' ranges over, which is nice. Much of the rest is counting: 500, 502, 528, 520, 530. GeM (486, 514) should say the inputs are non-negative, otherwise the limit as p grows is not the maximum.
- **Writer to visual beginner:** More grids, as you asked: the new question shows four pooled rows, and one of them is impossible. Try to rebuild the input by hand. 499 goes. 489 goes and 493 stays. 529 goes, since 441 already compares pooling with strides.
- **Writer to pure mathematician:** 514 now says the values are non-negative; 486 uses only positive numbers, so it stands. I kept the counting questions 500 to 530 as easy warm-ups. The new one reverses the quantifier: which output can no input produce at all?
- **Visual beginner (settled):** Rebuilding the input by hand in 44 is exactly the kind of grid puzzle I wanted.
- **Pure mathematician (settled):** The impossible-output question reverses the quantifier nicely. I can live with the counting warm-ups.

### cnn-design-choices

- **Visual beginner:** 555 is a good story: the picture shrinks to 8x8 before anything happens, and I got it. Much of the rest is counting weights (537, 551, 561, 565, 571, 577) and it blurred together. 571 and 577 give the formula away. 575 repeats 529.
- **Pure mathematician:** 574 and 540 are good: nearly equal or shrinking weights, yet the cost moves the other way, so one must actually compute. 538 states 18C^2/25C^2 and asks me to divide, and 560 is three times three. Drop those, and 582, which mirrors 562.
- **Writer to visual beginner:** 538, 560, 571 and 577 go: you were only multiplying. 537, 551, 561 and 565 stay, as each counts a different kind of layer. 575 goes, with 441 kept. The new question doubts a slogan: are two small kernels always cheaper than one big one?
- **Writer to pure mathematician:** 538, 560 and 582 go; 562 stays, and resolution returns in 583. I also made the phone question, 579, accept any sound list. The new question is in the spirit of 574: test “two small kernels are cheaper” on the first layer. What does it silently assume?
- **Visual beginner (settled):** Fewer give-away multiplications, and 46 makes me question the slogan instead of just counting.
- **Pure mathematician (settled):** The first-layer test exposes the silent assumption of equal channel widths, which is what I hoped for.

### recurrent-neural-networks

- **Visual beginner:** 635 was a satisfying multi-step walk through an LSTM. 605 and 631 are the same decay, 597 and 623 the same count, and 619 is all zeros so I learned nothing. A short story (remembering the subject of a sentence) would help 611.
- **Pure mathematician:** 594 is the finest in the set: sigma_max 1.2 times tanh' at most 0.64 gives a real proof of vanishing. Then 628 says spectral radius above 1 makes gradients explode, ignoring exactly those activation Jacobians. 598 treats spectral radius below 1 as the echo state property; it is neither necessary nor sufficient.
- **Writer to visual beginner:** 611 now starts with a sentence about keys and a cabinet: the network must remember that the subject was plural. 619, 623 and 631 go, while 597 and 605 stay. The new question is a two-unit story: one leaks, the other listens.
- **Writer to pure mathematician:** 628 now asks for repeated stretching by the whole Jacobian; spectral radius above $1$ is not enough. 598 treats rescaling as a heuristic for the echo state property. The wiki sentence is fixed too. The new question separates eigenvalues from norms, with a matrix that is not normal.
- **Visual beginner (settled):** The keys sentence in 48 helps, and the two-unit story in 50 is easy to trace.
- **Pure mathematician (pushes back):** The non-normal question is excellent, but 48 (Q611) still credits "power of its singular values, so vanishes or explodes", contradicting it. Say products can shrink or grow exponentially, and that the additive path preserves gradient only while the forget gate stays near 1.
- **Writer’s last word to pure mathematician:** Yes, 611 contradicted the new question. Its rubric now says that the product can shrink or grow exponentially. The stem also asks what the forget gate must do, so staying near $1$ is a required point.

### attention-mechanism

- **Visual beginner:** 666 about the attention sink finally made 'must sum to 1' click. 660 and 680 are the same square root, as are 664 and 678. Mostly it is symbols: please give me three words in a sentence and ask who looks at whom before the QKV formulas.
- **Pure mathematician:** 649 is elegant, and 645 is honest work. But 647 and 691 derive variance d_k without zero mean: with mean mu the claim fails. 691 duplicates 647. 687 says no learning signal anywhere, yet the value projections still receive gradient when the softmax saturates.
- **Writer to visual beginner:** 664 is now your sentence: a tired cat, the word “it”, and who looks at whom, before any formula. 680 goes while 660 and 678 stay. The new question asks whether attention can tell “dog bites man” from “man bites dog”. What do you expect?
- **Writer to pure mathematician:** 647 now states independence, mean $0$ and variance $1$; with a non-zero mean the claim does fail. 691 goes. 687 now says that the scores lose their gradient while the values still get one. The new question tests permutation symmetry, and which hypothesis a causal mask breaks.
- **Visual beginner (settled):** Asking who looks at whom in 52, then dog and man in 54, gives me words before symbols.
- **Pure mathematician (settled):** Independence and zero mean are stated, the saturation claim is now correct, and the causal-mask question breaks symmetry precisely.

### transformers

- **Engineer:** I mostly got definitions and one-liners. 736 and 738 repeat 698 and 704, and 700 is trivia. 734 (pre-norm) taught me most. Please add a memory or FLOPs estimate for a real config, for instance the KV cache in 706 computed as a number.
- **Impatient commuter:** 727 and 735 were great on the bus: quick, and 727 showed me renormalising equals the -inf mask. But 697, 721 are walls of text for a phone. 719 confused me, 733 repeats it. Give me more short traps like 727, fewer essays.
- **Writer to engineer:** I retired 700, 736 and 738, and 698 now asks for the nearest million. For a real config, the new question sizes the cache per user and asks what caps total tokens per second when many users share one server. The weights are read once per step for everybody; the caches are not.
- **Writer to impatient commuter:** 697 and 721 are now two or three short sentences. 719 was unclear, so I rewrote it as a trap in the style of 727: twelve blocks share one set of weights, so what happens to parameters and to compute? 733 is gone.
- **Engineer (settled):** The KV cache question is the real-config estimate I wanted, and the repeats and trivia are gone.
- **Impatient commuter (settled):** 719 is a proper trap now and 697 is short. 60 is still long for my phone, but I can live with it.

### embeddings

- **Engineer:** Good practical core: 786 made me actually count gradient rows and 782/768 are things I compute at work. 750, 766, 790 are too thin. 756 and 800 mark me on points the stem never asks for. I'd swap a cosine drill for a retrieval-memory estimate.
- **Impatient commuter:** 789 was my favourite, both dot products zero so I did it in my head. 771 annoyed me: 751 says queen is a cheat unless inputs are excluded, so which is it? 757, 783, 793, 781 feel like repeats. Swap them for tiny number puzzles like 785.
- **Writer to engineer:** 756 no longer needs the count-based link, and 800 now asks for the remedy it marks. I dropped 750 and 766; 763 and 777 drill the same skill. The new question is a retrieval-memory estimate: how much an index grows when more documents also force longer vectors.
- **Writer to impatient commuter:** 771 and 751 now agree: queen wins once the three input words are excluded, and 771 says so. 757, 783, 793 and 781 are gone. But 785 is right at $5$: king minus man is $3 - 1 = 2$, then plus woman’s $3$. Your $4$ looks like a slip.
- **Engineer (settled):** The index memory estimate is exactly the retrieval calculation I asked for; 756 and 800 now match their stems.
- **Impatient commuter (settled):** You're right, 785 is 5; my slip. 771 now matches 751, and the repeats are gone.

### autoencoders

- **Engineer:** 821 is the best one: picking a threshold from costs is real engineering. 817 was fine. Too many MCQ freebies (827, 837, 845, 851) and 861/863 repeat 843/831. 835 requires a caveat about weights that the stem never asks for.
- **Impatient commuter:** 848 is good: a small table, clear question, I learned overfitting from the gap. But this set is mostly type-a-paragraph, and 836, 846, 822 all say 'it can copy the input'. Keep 846, it's short. More quick ones like 820 please.
- **Writer to engineer:** 835 now asks directly whether the weights must be the principal components. I retired 861, 863, 827 and 837; 845 and 851 stay as warm-ups. Next to 821’s threshold there is now a pump-alarm question: which wild reading does a linear autoencoder fail to notice?
- **Writer to impatient commuter:** 836 is out and 846 stays. 822 stays too, because it asks what denoising learns instead of copying, which 846 does not. The new one is multiple choice with two sensor readings and almost no arithmetic: one reading looks extreme and still raises no alarm.
- **Engineer (settled):** 835 now asks what it marks, and the pump alarm is a real engineering decision. The two warm-ups are fine.
- **Impatient commuter (settled):** The pump-reading pick is quick and caught my instinct about extreme values. Keeping 822 is fine.

### architecture-families

- **Engineer:** 870 was great, I had to set up both costs and solve for n. 868 and 904 also felt useful. The bottom is padded: 874, 892, 906, 898 are vocabulary checks, and 908 repeats 890. Ask more compute or parameter trade-offs like 870.
- **Impatient commuter:** 919 got me: I said 4 first, then remembered attention is squared. Nice. 893 asks me to diagnose but marks me on a fix it never asked for. 895 is off, the patch layer is a convolution. 869 and 897 are the same multiply.
- **Writer to engineer:** I retired 908, 898 and 906; 874 and 892 stay as quick openers. For another trade-off like 870, the new question stacks dilated convolutions until the last output sees the whole sequence, then asks when attention costs the same. You have to work out the number of layers yourself.
- **Writer to impatient commuter:** 893 now asks for one fix, so you know what is marked. You are right about 895: cutting patches is itself a convolution, so it now compares self-attention over patches with a convolution. 897 is gone and 869 stays. 919 is unchanged.
- **Engineer (pushes back):** 69 is the trade-off I wanted, but the attention count depends on key and value width, which is never given. In 69, state that queries, keys and values each have width 32.
- **Impatient commuter (settled):** 893 now says what is marked, and 895 no longer pretends patching is not a convolution.
- **Writer’s last word to engineer:** Fair point: without the width, the count is not determined. The stem now says that queries, keys and values each have width $32$. The answer is still $256$, where $32\log_2 n = n$.

### residual-networks

- **Engineer:** 923 taught me something: one dead ReLU on the skip kills the whole gradient. 939 is solid. 963 is a steep jump, Fixup scaling feels beyond a lesson. Drop 951 (competition trivia) and 955, which repeats 953.
- **Impatient commuter:** 958 is a lovely quick one, two chain-rule steps and it feels like a win. 964, 968, 926 are the same thing three times. 962 and 944 are heavy typing for a phone, so put them last or make one multiple choice.
- **Writer to engineer:** 951 and 955 are gone. 963 stays as it is: its rubric already treats the exact Fixup scaling as optional, so you only need to say why activations grow and how branches start small. The new question puts a number on “short paths dominate” for $50$ blocks.
- **Writer to impatient commuter:** 964 and 968 are gone and 926 stays. 962 is now multiple choice: one story, one pick. 944 stays as writing because its reasons are hard to offer as options without giving them away. 958 is untouched.
- **Engineer (settled):** 71 makes the short-paths claim concrete. I can live with 963 since the exact scaling is optional.
- **Impatient commuter (settled):** 962 as one pick is far easier on a phone, and the repeats are gone.

### lstm-and-gru

- **Engineer:** 985 is the only question where I ran a cell, and I liked it. I want another like it for a GRU with reset gate. Too many gate-naming MCQs (1003, 1007, 1009, 1015). 981 and 1027 are the same power calculation. 1023 marking is too narrow.
- **Impatient commuter:** 994 was the best question here: it made me see a GRU averages so it cannot count past 1. More like that. 988 and 1024 are name trivia, drop them. 996 and 1000 have long stems; trim the setup.
- **Writer to engineer:** 1023 now accepts any real structural difference, and the muddled phrase is gone. 1003, 1007, 1009, 1015 and 1027 are out. For your GRU, the new question has you run a cell with a reset gate on three commands: keep, flip, and set to $+1$.
- **Writer to impatient commuter:** 988 and 1024 are gone, and 996 and 1000 are about half as long. The new one follows 994: one GRU unit must remember, flip or reset a sign, and you pick the gate settings. Try the tempting option with a start value of $+1$.
- **Engineer (settled):** 75 has me run a GRU with its reset gate, and the tempting option fails for a good reason.
- **Impatient commuter (settled):** The sign-storing GRU is just what I wanted after 994, and the tempting option really does fail.

### autoregressive-models

- **Engineer:** Nice mix. 1079 (speculative decoding expectation) is useful and 1069 explains why it works. 1031 and 1051 are the same definition; 1045 and 1049 the same argument. 1065 says perplexity V means uniform, which is not right. Add a temperature calculation with numbers.
- **Impatient commuter:** 1036 was a real two-step win. 1064 is long to read on a phone and I nearly forgot the drafting cost; a shorter stem would help. 1030 and 1038 both come out e squared, so the second felt like a glitch. 1058 repeats 1080.
- **Writer to engineer:** You are right about 1065: perplexity $V$ means no better on average than uniform guessing, and the rubric now says so. 1045 and 1051 are gone. The new temperature question has numbers and a surprise: lowering $T$ makes the most likely sentence less likely.
- **Writer to impatient commuter:** 1064 is now shorter and states the drafting cost up front, in the same units as the answer. 1038 is gone, so $e^{2}$ appears only in 1030; 1081 uses a different number. 1058 is out and 1080 stays.
- **Engineer (settled):** The perplexity wording is fixed, and 78 gives a numeric temperature surprise.
- **Impatient commuter (settled):** 1064 reads cleanly now with the drafting cost up front, and the twin e squared is gone.

### state-space-models

- **Engineer:** 1095 with irregular timestamps was the most enjoyable: it made decay concrete. But fixed-state memory is asked about four times (1101, 1105, 1125, 1113). 1085 is just 3 times 2. 1133 repeats 1107. Give me a small two-mode filter to run instead.
- **Impatient commuter:** 1110 taught me something: the third row 1.2 breaks superposition, and it's multiple choice so quick. But after that it's essay after essay (1102, 1128, 1138). 1096 and 1098 are the same tiny recall. Start with numbers like 1108, 1116.
- **Writer to engineer:** 1105, 1125, 1085 and 1133 are gone; 1101 and 1113 stay because one states the fact and the other explains it. Your two-mode filter is in: a two-number state that rotates and shrinks. You run it for five steps, then choose inputs that push the output as high as possible.
- **Writer to impatient commuter:** 1098 is gone, and so is 1096, because 1141 asks the same as multiple choice. 1138 is now a quick pick too: which change breaks the parallel scan? 1102 and 1128 stay written, but they sit late in the set, well after 1108 and 1116.
- **Engineer (settled):** 80 is the two-mode filter I asked for; choosing input signs makes me use the rotation.
- **Impatient commuter (settled):** Name-free quick picks and 1138 as a choice help. Essays sitting late is fine by me.

### structured-state-spaces-s4

- **Engineer:** 1160 is excellent, choosing step sizes from retention targets is how I'd actually tune it. 1162 to 1166 are fine. 1142 and 1184 ask the same DPLR thing, and 1148 is benchmark trivia. A resampling calculation beside 1154 and 1186 already works well.
- **Impatient commuter:** 1157 was satisfying, actually convolving by hand. 1169 and 1177 are trivia. 1175 and 1179 ask the identical thing back to back, as do 1183 and 1185. Fewer names and repeats, one more small kernel sum instead.
- **Writer to engineer:** 1184 is gone and 1142 stays, and the benchmark question 1148 is out. Beside 1154 and 1186 there is now the part that bites in practice: you change the sampling rate and fix $\bar{A}$, but what must happen to $\bar{B}$ so the output level does not shift?
- **Writer to impatient commuter:** 1169, 1177, 1175 and 1185 are gone; 1179 and 1183 stay. Your extra kernel sum is in the new question: an input that stays at $1$ forever, a quick sum, four numbers to pick from. The obvious pick is wrong.
- **Engineer (settled):** 81 is the practical resampling step: fixing B so the DC gain stays put.
- **Impatient commuter (settled):** Names and back-to-back repeats are gone. The new one is quick and 0.09 nearly got me.

### mamba-selective-ssm

- **Engineer:** 1227 was hard but satisfying. The numerics are mostly one ratio: 1193 is bare multiplication, 1189 and 1221 are identical, 1205 and 1213 both give 8. I'd like one calculation where input-dependent step size keeps or skips tokens, with numbers.
- **Impatient commuter:** 1206 is excellent: short options, and I had to think which step to remember. 1194 too, though long. 1190 is way too hard for me (HBM, kernel fusion?). 1228 repeats 1212. 1238 is trivia. More puzzles like 1206.
- **Writer to engineer:** 1193, 1221 and 1213 are gone; 1189 and 1205 stay. In the new question you choose step sizes token by token and work out how much of each token survives to the end. The last token’s step decides how much of all the earlier ones is kept.
- **Writer to impatient commuter:** 1190 now explains itself in plain words: no HBM, no kernel fusion, no tensor shapes. 1228 and 1238 are gone. The new puzzle is a harder cousin of 1206: short options, but now the state must end as a fair average of three inputs, not just remember one.
- **Engineer (settled):** 83 makes me pick keep and skip step sizes with numbers, and the duplicate ratios are gone.
- **Impatient commuter (settled):** The averaging puzzle is exactly the 1206 style, and 1190 now reads in plain words.

### graph-neural-networks

- **Engineer:** 1251 (two rounds by hand) and 1245 (which graphs collide) were what made message passing click. Definitions 1261, 1281, 1293 are filler. 1269 duplicates 1257. The written ones are fair but long; one neighbourhood-explosion estimate richer than 1267 would help.
- **Impatient commuter:** 1276 is broken: it tells me to count 6^3, but with no cycles you can't walk back, so it's 150. 1292 does it properly, and I liked it. 1242, 1268, 1282 are too easy to bother with. 1254 is a huge jump after those.
- **Writer to engineer:** 1261, 1281, 1269 and 1289 are retired; 1250 covers the first two. 1241 drops to level 5, since you found it easy. The new estimate goes beyond 1267: a few hubs make the two-hop neighbourhood far larger than average degree squared suggests. 1293 stays as a short warm-up.
- **Writer to impatient commuter:** You were right on 1276: one of the six neighbours is where you came from, so it is $6 \cdot 5 \cdot 5 = 150$. Stem and key are fixed. 1242 and 1282 are gone; 1268 stays as the one warm-up. 1254 is level 9, so it should come last.
- **Engineer (settled):** 85 shows hubs giving 48 two-hop neighbours, far more than average degree suggests.
- **Impatient commuter (settled):** 150 is fixed, the acronym and repeat warm-ups are gone, and 1254 going last works.

### message-passing-neural-networks

- **Engineer:** Too many one-line aggregations: 1322, 1324, 1332, and the degree weights 1302 and 1344 repeat each other. 1318 and 1320 were better because I had to picture the graph. 1308 is a big jump. Ask for one full layer with weights and a nonlinearity.
- **Impatient commuter:** 1303 was a fun quick puzzle, F splitting off from A and E surprised me. 1301, 1305, 1307 are one idea three times; keep 1307 or 1301 only, honestly just one. 1319 and 1323 repeat too. 1313 is a long proof for a phone.
- **Writer to engineer:** 1324, 1332, 1302 and 1346 are gone, and 1314 is now level 2. Your full layer is in, but the other way round: you choose the two weights and the bias so that a ReLU layer detects a pattern, then say whether any choice survives unlimited neighbours.
- **Writer to impatient commuter:** Of 1301, 1305 and 1307 only 1301 stays. 1323 and 1298 are gone; 1319 now asks for exactly two ways, so you know when to stop typing. 1313 stays: it is the one place the limit is explained. 1303 is unchanged.
- **Engineer (settled):** 87 is a full layer with weights and ReLU, and the impossibility part is a good stretch.
- **Impatient commuter (settled):** One aggregation question instead of three is what I asked for. 1313 staying is tolerable.

### gnn-pitfalls

- **Engineer:** 1376 is the standout: it is the leakage mistake I could really make. 1380 fraud case is also practical. 1352 is just an average, 1388 and 1372 count the same labels, and 1279/1368/1392 repeat over-squashing. More evaluation-protocol questions, fewer definitions.
- **Impatient commuter:** 1383 and 1325-style puzzles are what I want: short story, one number, aha. 1393 is clear and good. Too many written ones in a row (1359 to 1369) and I'd quit on the train. Mix them between the quick numbers like 1377 and 1397.
- **Writer to engineer:** 1352, 1388, 1368 and 1392 are gone; 1372 stays, and 1279 and 1359 keep over-squashing. The new question is evaluation protocol: a link predictor looks excellent on a test set with equal numbers of links and non-links, and you work out what users will actually see.
- **Writer to impatient commuter:** 1356 and 1368 are gone, so the written run from 1359 to 1369 is shorter. The quick numbers you liked, 1377 and 1397, have much lower levels than those essays and both stay. The new one is a short story with one surprising number; its second part needs only a sentence.
- **Engineer (settled):** 88 is the evaluation-protocol trap I would actually hit with a link predictor.
- **Impatient commuter (settled):** The friend-suggestion story has the one surprising number I like, and the essay run is shorter.

### generative-adversarial-networks

- **Points-chasing gamer:** 1398 was great: reading the table actually taught me to tell the failures apart. But 1432 and 1452 are free points, and 1424/1440, 1426/1446, 1406/1430/1434 are the same move twice. Cut those and give me another table-reading one.
- **Quant interviewer:** Bored. Definitions everywhere (1403, 1423, 1433, 1441) and three rounds of saturating discriminator (1411, 1435, 1439). 1437, the DDPG comparison, was the one that made me think. More of that: give me a loss trace or a sample grid and make me diagnose it. 1411 must accept the logit argument.
- **Writer to points-chasing gamer:** All cut: 1432, 1452, 1440, 1446, 1406, 1434. I also dropped 1438, because it told you the answer to 1420. Your new table question has two GANs with losses and FID, and the run whose losses look perfect is not the one you want.
- **Writer to quant interviewer:** 1411 now accepts the logit argument. 1439 is gone; 1435 keeps the saturating discriminator and its fix, and 1411 adds Wasserstein. I cut 1423, 1433 and 1441 but kept 1403 as the entry point. The new question is a diagnosis: equilibrium losses, terrible FID.
- **Points-chasing gamer (settled):** All my freebies and doubles are gone, and the two-run table punishes reading losses alone. Exactly what I wanted.
- **Quant interviewer (pushes back):** Q1425 (92) stem is false: with an optimal discriminator, JSD penalises missing modes. Ask why the generator's per-sample loss and the training curves can miss it. The new table question is good.
- **Writer’s last word to quant interviewer:** Correct: against an optimal discriminator the objective is a Jensen-Shannon divergence, which does penalise missing digits. 1425 now asks why the generator’s loss can fail to penalise this and why the curves may hide it.

### normalizing-flows

- **Points-chasing gamer:** 1464 was a good trap, I had to see that x1 comes straight from y1. Then I farmed 1486, 1488 and 1492, the same triangular-Jacobian question three times. 1478 and 1468 are only arithmetic. Swap them for another invert-the-coupling-layer problem.
- **Quant interviewer:** 1463 is the only real problem: invert, Jacobian, density. The rest is one-line plug-ins (1461, 1469, 1481) and MAF versus IAF three times (1477, 1483, 1505). Give me a coupling stack where order matters, or a flow that cannot represent a target and ask why. 1507 needs zero-mean probes.
- **Writer to points-chasing gamer:** 1488 and 1492 are out and 1486 stays. 1468 and 1478 are gone too. Instead of another inversion I wrote a question on twenty stacked coupling layers that never swap coordinates: which target can they match? The trap punishes anyone who thinks more layers always help.
- **Writer to quant interviewer:** You asked for a flow that cannot represent its target, and the new question is that: twenty coupling layers, no swaps, four candidate targets. 1461, 1483 and 1505 are gone, and 1477 keeps MAF versus IAF. 1507 now requires zero-mean probes or an identity second moment.
- **Points-chasing gamer (settled):** No extra inversion, but the no-swap stack makes me check every target. Triples and arithmetic are gone.
- **Quant interviewer (settled):** The twenty-layer question is exactly the cannot-represent problem I wanted, and depth is a real trap.

### score-matching

- **Points-chasing gamer:** Too many freebies: 1530, 1542 and 1524 hand me the formula or the answer. 1516, 1518 and 1536 are one Langevin step three times. The jump from those to 1550 is brutal. I want a middle step, like deriving the Gaussian score fit in two lines.
- **Quant interviewer:** 1513 is excellent: the boundary term fails and you see it happen. 1549 is a good companion. Then six evaluate-the-score items (1523, 1525, 1539, 1545, 1547, 1561); keep two. Fix 1509, the Langevin step convention is not stated and two answers are defensible. 1559 is far too hard here.
- **Writer to points-chasing gamer:** Your middle step now exists. In 1524 you minimise the objective to find the mean, and in 1530 you do the same for the precision, with no formula handed over. Both lead to 1549. 1542, 1516 and 1536 are gone; 1518 keeps the Langevin step.
- **Writer to quant interviewer:** 1509 now states its update rule. From your six I kept 1525 and 1545; 1552 also stays because it gives no formula. I disagree on 1559: it is hard, but it is labelled hard. The new question is a companion to 1513: a Laplace fit that runs away because of the kink.
- **Points-chasing gamer (settled):** 1524 then 1530 then 1549 is a real ladder. Freebies and repeated Langevin steps are gone.
- **Quant interviewer (settled):** The Laplace runaway is an excellent companion to 1513. I still find 1559 steep, but can live with it.

### denoising-score-matching

- **Points-chasing gamer:** 1570 is my favourite: I nearly answered negative from the target, then learned the ideal output is the average over clean points. 1568 too. But 1578, 1588, 1590 and 1592 are calculator taps. Give me more two-point-dataset puzzles at medium difficulty.
- **Quant interviewer:** The derivations (1585, 1593) and memorisation (1583) are good. The arithmetic is insulting: 1597 counts subscripts, 1567 repeats 1587 with the formula supplied. I want one Tweedie computation with a two-point data distribution, where the posterior mean actually takes work. Check 1603's low-noise claim.
- **Writer to points-chasing gamer:** 1578, 1588 and 1590 are cut. I kept 1592, because you need one place to practise the sign and the scale. The new two-point puzzle runs backwards: you see the ideal score at one input and work out how the dataset was split. It is harder than medium, at 7.5.
- **Writer to quant interviewer:** You are right about 1603: predicting noise is fine at low noise, so the rubric now blames only high noise. 1597 and 1567 are gone. The new question is two-point Tweedie in reverse: from one score, recover the posterior mean, then the odds, then the share of the data.
- **Points-chasing gamer (settled):** The reverse two-point puzzle is harder than I asked, but solvable and worth the points.
- **Quant interviewer (settled):** Reverse two-point Tweedie takes real work: posterior mean, likelihood ratio, then prior. Excellent.

### diffusion-models

- **Points-chasing gamer:** 1611 was worth the points, estimate x0 then jump. After that 1623, 1651 and 1635 felt like free coins. Guidance shows up at 1627, 1629, 1657 and again at 1602 last lesson. I would trade a repeat for a second multi-step sampler question.
- **Quant interviewer:** Written questions are decent; 1636 on partial noising was nicest. Too many throwaways (1642, 1654, 1656, 1660, 1662) and no hard number: every calculation is one step. Ask me to derive a posterior mean or compare DDIM with DDPM on a toy. 1630's training-cost claim is false.
- **Writer to points-chasing gamer:** 1623, 1651 and 1635 are gone. For guidance, 1629 and 1602 went; 1627 defines it and 1657 diagnoses a team's problem, so both earn their place. The new question is a DDIM step that you work through fully, in the same spirit as 1611.
- **Writer to quant interviewer:** 1630 no longer claims a training cost. I cut 1642, 1656, 1660 and 1662, but kept 1654 as the entry point. The new numeric question is your toy: Gaussian data, a perfect network, one DDIM jump. You derive the posterior mean and find out how much variance the jump loses.
- **Points-chasing gamer (settled):** Free coins are gone, and the DDIM variance question is the multi-step sampler problem I wanted.
- **Quant interviewer (settled):** The Gaussian DDIM jump is my toy, and the lost variance is a real insight.

### mixture-of-experts

- **Points-chasing gamer:** 1683 is the good one, top-2 before softmax matters. But load balancing is asked at 1679, 1685, 1699 and 1715; I wrote one answer four times. 1675 and 1697 are free. Make a number question where dropped tokens depend on an uneven routing table.
- **Quant interviewer:** 1714 is what an interview question should be: capacity factor, dropping and latency at once. 1678 is also sharp. But routing and definitions repeat (1676/1696, 1690/1706, 1688/1694). Give me another quantitative one: all-to-all bytes, or expected overflow under a skewed router.
- **Writer to points-chasing gamer:** Load balancing now has one written answer, 1679; 1685, 1699 and 1715 are gone. 1697 is cut. 1675 became what you asked for: an uneven routing table with a buffer limit, where spare room at one expert does not save tokens at another.
- **Writer to quant interviewer:** The repeats 1690, 1694 and 1696 are gone. I chose expected overflow over bytes, but with a balanced router instead of a skewed one: it still drops tokens at capacity factor one, which surprises more people. 1675 now covers a skewed table.
- **Points-chasing gamer (settled):** One load-balancing essay instead of four, and the uneven table makes spare capacity a real trap.
- **Quant interviewer (settled):** Balanced routing still dropping tokens is sharper than what I asked for. The repeats are gone.

### weight-initialization

- **Points-chasing gamer:** 1748 and 1756 made me compute layer by layer, which is where it clicked. Symmetry is farmable: 1730, 1734, 1750, 1760 are one answer. 1732 tells me Xavier is 1/n, then 1758 asks for it. Keep one symmetry question and add another variance puzzle.
- **Quant interviewer:** 1725 and 1757 are good. 1755 has a real error: a random network cannot use a leaked label before any update, so 0.4 means a broken loss. 1737 needs symmetry. 1769 must say the net is linear, otherwise 2/n is right. Drop 1735.
- **Writer to points-chasing gamer:** 1750 is now the main symmetry question; 1730, 1734 and 1760 are cut, and only the quick check 1771 remains beside it. 1758 is gone because 1732 gives it away. The new variance puzzle is a residual network: decide whether a hundred small additions add up or compound.
- **Writer to quant interviewer:** You are right about 1755: an untrained network cannot use a leaked label. The rubric now points to the loss code, and I corrected the same claim on the wiki page. 1737 is now Gaussian, 1769 says the network is linear, and 1735 is gone.
- **Points-chasing gamer (settled):** Symmetry is no longer farmable, and the residual question makes me choose between adding and compounding.
- **Quant interviewer (settled):** Loss-of-0.4 claim fixed, linearity stated, Gaussian assumption added. The residual variance question is a nice add.

### layer-normalization

- **Points-chasing gamer:** Check 1778 and 1816: literally the same calculation. 1772, 1776, 1808 and 1822 are one fact. 1812 is the best because it makes me pick the axis twice. 1798 marks me down for naming only one lost thing when you asked for one.
- **Quant interviewer:** 1825 is the best item in my whole packet: invariance under shift and scale, found rather than recited. 1821 is fine. Then 1797, 1801, 1819 are the same free point. Ask for the Jacobian, its rank, or what happens at d=1. 1773 requires things it never asks.
- **Writer to points-chasing gamer:** 1816 is gone and 1778 stays. For the one fact, 1772 stays while 1776, 1808 and 1822 are cut; 1794 still asks about the axis, which is where people really slip. 1798 now gives full marks for one lost thing, the scale or the mean.
- **Writer to quant interviewer:** The new question is your request: find the rank of the Jacobian from the directions that change nothing, then say what happens at $d = 2$. At $d = 1$ the variance is zero, so that case is undefined. 1797, 1801 and 1819 are gone, and 1773 requires only what it asks.
- **Points-chasing gamer (settled):** The duplicate RMS sum and repeated fact are gone, and 1798 no longer docks me unfairly.
- **Quant interviewer (settled):** Jacobian rank with the d = 2 collapse is exactly right.

### learning-rate-schedules

- **Points-chasing gamer:** 1851 gives the answer away: the format example says 1.25, which is the answer. I would grab that instantly. 1847 prints the formula 1867 asks for. Three linear warmups and several tiny decays blur together. Ask me to compare two schedules at one step instead.
- **Quant interviewer:** Liked 1856 (stationary variance, real derivation) and 1840 (diagnose a plateau). The rest is mostly reading formulas off the stem: 1860, 1854, 1834, 1862. More like 1856: when does a step size diverge on a quadratic? 1828 should accept clipping.
- **Writer to points-chasing gamer:** 1851 is gone, and you led me to 1870, which printed its own answer in the same way; that is fixed. 1879 and 1839 are cut. 1847 is now your comparison: linear against cosine, same peak, a quarter of the way through the decay.
- **Writer to quant interviewer:** 1828 now accepts clipping as one of the two changes. 1860 is gone; I kept 1834, 1854 and 1862 as a short warm-up for beginners. The new question is about divergence on a quadratic: one rate is fifty times over the stability limit, yet the schedule works.
- **Points-chasing gamer (settled):** 1851 is gone, 1870 no longer prints its answer, and 1847 is the comparison I asked for.
- **Quant interviewer (settled):** The above-the-limit step that still works is the best divergence question I could ask for.

### data-augmentation

- **Points-chasing gamer:** 1893 and 1913 are the identical question, free double points. 1889 and 1931 are barely maths. 1933 is excellent: crop then flip, and the wrong boxes are exactly my likely mistakes. More like that, maybe a CutMix label where the patch hangs off the edge.
- **Quant interviewer:** Easy. 1904 with Jensen is the only thing requiring proof, and I enjoyed it. 1902, 1912, 1914, 1884 and 1918 give the answer away. Ask what mixup does to the optimal prediction, or how much test-time augmentation reduces variance when crops are correlated. 1898 should ask for the fix.
- **Writer to points-chasing gamer:** 1913, 1889 and 1931 are gone. 1893 survives in a new form: you now compute the loss against the mixed label. 1883 is your CutMix patch hanging off the edge, and the trap is using the full patch area when half of it is not visible.
- **Writer to quant interviewer:** 1902, 1914 and 1918 are cut, and 1898 now asks for the fix. I kept 1884 and 1912 for beginners. The new question is your mixup one: two class A points with a class B point between them, and what the best prediction becomes there.
- **Points-chasing gamer (pushes back):** 1898 now asks for a fix, but its rubric still accepts only class-dependent augmentation. Also credit crops that remove the object, or artefacts like padding borders that mislead at test time, each with a matching prevention.
- **Quant interviewer (settled):** The 0-1-2 mixup question delivers the optimal-prediction idea. Correlated test-time augmentation can wait.
- **Writer’s last word to points-chasing gamer:** Done. 1898 now credits any real cue with a matching prevention: augmentation that differs by class, crops that remove the object, or borders and other artefacts that are absent at test time.

### mixed-precision-training

- **Points-chasing gamer:** 1964 and 1954 are the best: I had to trace what the scaler really does. The format trivia repeats too much: 1940, 1942, 1988 are one fact, 1970/1982 one answer. 1950, 1958 and 1974 are freebies. More debugging logs, fewer byte definitions.
- **Quant interviewer:** Too much trivia about bits (1949, 1957, 1963, 1965, 1973) and the same multiplication three times (1947, 1969, 1979). 1939 and 1945 are good. I'd like one where a sum stalls in fp16 and I find the point. Fix bf16 digits in 1959 and the exact-arithmetic caveat in 1981.
- **Writer to points-chasing gamer:** 1942 and 1988 are gone and 1940 stays; 1982 is gone and 1970 stays. The freebies 1950, 1958 and 1974 are cut. The new one is a debugging case like those you enjoyed: every loss is the same, yet the reported average is badly wrong.
- **Writer to quant interviewer:** Your stalled sum is the new question: find where a bf16 total stops growing and what average the script then reports. 1959 has the right digits, and 1981 now assumes exact arithmetic. 1969 and 1979 are gone. I kept 1963, because 1977 builds on that layout.
- **Points-chasing gamer (pushes back):** The stalled sum is great. But 1981 is now free: option C explains why it is right, and exact arithmetic settles it anyway. Retire it, since 1951 tests the same idea, or at least remove the reason from C.
- **Quant interviewer (settled):** The stalled bf16 sum is what I asked for, and the tie at 128 makes it bite.
- **Writer’s last word to points-chasing gamer:** Agreed, 1981 is retired. My exact-arithmetic wording made it true but gave it away, and 1951 already asks you to explain the same idea in your own words.

### distributed-training

- **Points-chasing gamer:** 2033 was a proper puzzle, memory first then links, I enjoyed eliminating options. But 2003, 2025 and 2043 are single divisions, and 2007/2041 say the same thing. 2037 requires a fourth point you never ask for. Give me another layout puzzle with pipeline winning.
- **Quant interviewer:** Best quantitative set: 2032 is a lovely optimisation and I want two more like it, say Young's rule derived, or ring all-reduce time versus N. 2028 and 2040 duplicate. 1992's unexplained ring factor makes it a blind multiply. 2026 should allow communication overhead with evidence.
- **Writer to points-chasing gamer:** 2003 and 2025 are gone; 2043 stays as the one entry-level division. 2041 is cut for 2007. In 2037 the fourth point was already a bonus, but the stem now asks for all three limits clearly. Only one new slot, so the pipeline layout puzzle has to wait.
- **Writer to quant interviewer:** The new question is Young's rule derived, with a twist: what happens to the interval and the waste with four times the devices? 2040 is gone. I cut 1992 instead of repairing it, because 2023 already gives the device count. 2026 accepts communication overhead, with a measurement to support it.
- **Points-chasing gamer (settled):** Divisions and the duplicate are gone. I still want the pipeline layout puzzle, but it can wait.
- **Quant interviewer (pushes back):** Q2037 (133) now demands all three limits, but the data-parallel one accepts only memory. Large-batch degradation or all-reduce cost equally stops data parallelism; the rubric must credit them. Young's question is great.
- **Writer’s last word to quant interviewer:** Yes, those limits count too. In 2037 the data-parallel point now accepts any one of three: the model must fit on each device, very large batches stop helping, or all-reduce costs too much.

### transfer-learning

- **Points-chasing gamer:** 2094 and 2046 taught me to read train versus validation before picking a fix. 2066, 2082 and 2074 are free points with no transfer in them. 2084 refers to an earlier question I might not have seen. 2076 wants exactly my guessing your phrase.
- **Quant interviewer:** Too soft. Almost nothing needs more than one idea; 2045, 2087 and 2083 are one question, as are 2057, 2079 and 2051. 2071 was the only surprise. Give me numbers: probe versus fine-tune results on a shifted set, and make me choose. 2075 should accept other justified fixes.
- **Writer to points-chasing gamer:** 2066, 2074 and 2082 are gone. 2084 now carries its own story, so you need no earlier question. I cut 2076: accepting more phrases would still leave a guess. The new question is a table like 2094, where the obvious column leads you to the wrong model.
- **Writer to quant interviewer:** 2087 and 2079 are gone. I kept 2045 as a quick check and 2083 as recall, and likewise 2057 and 2051. 2075 accepts any justified fix. The new question is your numbers: probe against fine-tuning on a shifted hospital, and you must choose one to deploy.
- **Points-chasing gamer (settled):** Free arithmetic is gone, 2084 stands alone, and the hospital table makes the obvious column lose.
- **Quant interviewer (settled):** The shifted-hospital choice is a real decision with a tempting 90% column. Good.

### self-supervised-learning

- **Pre-med statistician:** The sensor-trace one (2126) is the best: real problem, real scarcity of labels. But 2104 and 2154 are the same count, and 2104's wording gave me 511 before 510. Drop the percent-of-tokens sums (2120, 2140). 2116 and 2138 are twins.
- **Theorem prover:** 2149 and 2119 were the best: I had to diagnose a shortcut. 2133 annoyed me, since MAE still reconstructs pixels, yet your rubric demands a move away from that. 2111, 2115, 2121 ask one definition three times. More diagnosis like 2149, please.
- **Writer to pre-med statistician:** 2104 goes and 2154 stays, since your 511 reading was fair. 2120, 2140 and 2138 go too. The new question is an ECG task where the electrode drift gives the answer away, so label scarcity is real but the pretext task is the problem.
- **Writer to theorem prover:** You are right about 2133: masked autoencoders do reconstruct pixels, so any real change now earns the mark. 2115 goes. I kept 2121 because it applies the definition in 2111. The new ECG question is a diagnosis where removing the shortcut is not enough.
- **Pre-med statistician (settled):** The ECG drift question is exactly the realistic diagnosis I wanted, and the percentage sums are gone.
- **Theorem prover (settled):** 2133 now accepts that masked autoencoders reconstruct pixels, and the ECG item is the diagnosis I wanted.

### scaling-laws

- **Pre-med statistician:** 2177 taught me something: the smaller model wins once inference is counted. More like that. But 'compute-optimal' is asked twice (2167, 2199) and metric artefacts twice (2173, 2175). 2179 and 2195 are plug-ins; swap one for fitting a law from noisy runs.
- **Theorem prover:** Too much recall: 2194 and 2200, 2206 and 2210, 2168 and 2202 are twins, and 2166 returns as 2192. 2188 taught me how brutally slow exponent 0.076 is. Give me a compute-budget split where I must actually trade N against D.
- **Writer to pre-med statistician:** 2179 is now about two noisy runs and whether you may extrapolate from them; the exact fit is already in 2169. 2195 goes. 2199 and 2173 go as well, with 2167 and 2175 staying. I added a budget question on top of your favourite, 2177.
- **Writer to theorem prover:** All four twins are gone: 2200, 2210, 2202 and 2192 leave, and 2194, 2206, 2168 and 2166 stay. Your trade-off is the new question: two different exponents, fixed $6ND$, and you find each term’s share of the loss. An equal split is the wrong answer.
- **Pre-med statistician (settled):** The noisy-run question and the budget split, where equal shares is the trap, are what I asked for.
- **Theorem prover (settled):** The twins are gone, and the budget split is a real trade: an equal split is properly wrong.

### tokenization

- **Pre-med statistician:** 2252, the API bill surprise, felt real. 2232 confused me: which stored embeddings? Please rewrite it. Fix 2258's claim that embedding parameters don't depend on width, and let 2266 accept any two failures. Too many one-line ratios (2246, 2248).
- **Theorem prover:** 2259 is properly fun. Marking is rigid: 2251 asks for a tokenizer reason then requires a pretraining one, 2269 rejects latency as a consequence, and 2237 forgets that byte coverage alone is not lossless. Fix those, and drop 2245, a twin of 2265.
- **Writer to pre-med statistician:** 2232 is rewritten: it now asks what a 250,000-token vocabulary costs a deployed model. 2258 says vocabulary times width, and 2266 accepts any two real failures. 2246 goes; I kept 2248 because it leads into your API bill question, 2252.
- **Writer to theorem prover:** All three rubrics are fixed: 2251 takes any tokenizer-level reason, 2269 accepts latency, and 2237 accepts either coverage or unaltered text, with a bonus for needing both. 2245 goes, 2265 stays. Try the new one, where a single trailing space breaks a working prompt.
- **Pre-med statistician (settled):** 2232 now reads clearly, 2258 is fixed, and the trailing-space question is a lovely practical bug.
- **Theorem prover (pushes back):** The trailing-space item is fun. But #144 (2237) still passes byte coverage alone, which guarantees nothing after lowercasing. Ask for the two properties that make decoding exact, and require both.
- **Writer’s last word to theorem prover:** You are right: bytes cannot bring back capitals that were removed before splitting. 2237 now asks for two properties, full coverage and no lossy change to the text, and both are required.

### contrastive-learning

- **Pre-med statistician:** Good ladder up to 2286, where the gradient showed me why one false negative hurts. The bottom is padded: 2300, 2304, 2306, 2312 are free marks. Could you give one medical example of false negatives, such as two scans from the same patient?
- **Theorem prover:** 2279 was excellent; I had to count false negatives to explain ln 4. But 2305 demands 'self-supervised' while 2297 teaches supervised contrastive learning. 2307 marks me on causes you never asked for. Replace 2315 with a loss involving several negatives.
- **Writer to pre-med statistician:** 2304, 2306 and 2312 go; I kept 2300 as the one easy opener. Your medical example is already here: 2279 has four scans per patient, and the other three are false negatives. The new question is another practical one, a loss that stops falling because of a bug.
- **Writer to theorem prover:** 2305 no longer requires “self-supervised”, and in 2307 the causes are optional. 2315 stays but now has five negatives, so the sum matters. The new question asks you for a lower bound on the loss when someone forgets the temperature. Tell me if it is too easy.
- **Pre-med statistician (settled):** Fair, 2279 does give the patient example; the missing-temperature question is a good practical addition.
- **Theorem prover (settled):** Not too easy: It needs the cosine bounds. The other fixes are right.

### jepa-world-models

- **Pre-med statistician:** The arithmetic felt like toy vectors (2335, 2343, 2345, 2347): four versions of subtract and square. 2325, the patient-timeline design, was the highlight, though a big jump from those. Add a middle step that interprets collapse or energy numbers, like 2339.
- **Theorem prover:** 2328 is the gem: healthy standard deviation, collapsed rank. 2362 says the two sides 'cannot' shrink to a constant, which is false; a constant remains a fixed point. 2340, 2358 and 2360 are one idea three times. I want a proof-style collapse question.
- **Writer to pre-med statistician:** Agreed on the vectors. 2345 is now your middle step: two planner energies of 0.0011 and 0.0012, and you judge what they mean once you know how far apart unrelated scenes are. I kept 2335, 2343 and 2347 because each uses a different quantity. 2325 is unchanged.
- **Writer to theorem prover:** You are right about 2362, and the wiki had the same overstatement, so both change. Your proof question is the new one: show that a linear JEPA at zero stays there despite stop-gradient and EMA. 2358 and 2360 go; 2340 stays.
- **Pre-med statistician (settled):** The planner-energy question makes me compare against unrelated scenes, which is the middle step I wanted.
- **Theorem prover (pushes back):** The zero fixed-point proof is correct, if short. In #154 (2350), only option D explains itself, so it can be picked without knowing anything. Cut everything after "Zero".
- **Writer’s last word to theorem prover:** Done: the correct option in 2350 is now just “Zero”. None of the four options explains itself any more, so you have to work the loss out.

### parameter-efficient-fine-tuning

- **Pre-med statistician:** Clear but too easy: many one-sentence recalls (2375, 2379, 2403) and repeated compression ratios (2363, 2393). 2387, merging two customers' adapters, made me think. Ask one where I choose rank or method from a validation table with limited labels.
- **Theorem prover:** 2384 was a satisfying budget puzzle; 2406 was neat. 2402 fails me unless I recite double quantisation and paged optimisers, which the question never needs. 2398 counts QLoRA as 'not LoRA'. 2376 and 2386 are the same question. More rank-versus-budget reasoning.
- **Writer to pre-med statistician:** Your table question is in: 24 LoRA settings, 100 notes each, and a winner at 91%. What should you expect on new notes? Of the recalls, 2379 goes; 2375 and 2403 stay because nothing else defines those methods. 2393 goes and 2363 now stands alone.
- **Writer to theorem prover:** 2402 now needs only the 4-bit frozen base, and QLoRA no longer counts in 2398. 2386 goes, 2376 stays. I did not add another budget puzzle because 2384 already does that well; the new question is about trusting a chosen rank. Check its noise argument.
- **Pre-med statistician (settled):** The 24-settings question is excellent selection-bias statistics; the noise argument checks out.
- **Theorem prover (settled):** The noise argument holds: binomial spread is about 3.7 points, and the best of 24 lands near 91%.

### instruction-tuning-and-rlhf

- **Pre-med statistician:** The sycophancy and length-bias items (2415, 2431) are vivid, but 2441 repeats 2415, 2417 repeats 2419, and 2421 repeats 2427. 2457 was a satisfying calculation. I would like one on annotator disagreement with actual numbers, to go with 2449.
- **Theorem prover:** 2446 is the best item here: loss falls while both log-probabilities sink. Then 2460 asks me to subtract 0.5 from 2, and 2438 asks what RLHF stands for. Too easy at the bottom. Give me the derivation of DPO's implicit reward instead.
- **Writer to pre-med statistician:** The new question is yours: 80% of raters prefer one answer, and you work out how far DPO moves the policy. The split itself sets a finite optimum, which goes well with 2449. 2441, 2417 and 2421 go; 2415, 2419 and 2427 stay.
- **Writer to theorem prover:** 2460 and 2438 go. The implicit-reward derivation is already 2427, so I will not ask it twice. The new question makes you use it instead: with split raters the loss has a finite minimum, and you find the policy there. 2442 now admits that the implicit reward can rank.
- **Pre-med statistician (settled):** The 80% rater question gives me real disagreement numbers and a finite optimum. Very satisfying.
- **Theorem prover (pushes back):** The split-rater item is excellent. In #162 (2442) the stem asks what is given up, yet that rubric point is optional, so half the question can be skipped. Star it.
- **Writer’s last word to theorem prover:** Starred. 2442 asks what is given up, so that point is now required. Losing feedback on fresh outputs earns it, and so does losing a separately trained reward model.

### knowledge-distillation

- **Pre-med statistician:** 2495 was the one worth doing; it made me keep T squared straight. Four temperature-softmax sums (2461, 2467, 2499, 2503) is drill. 2483 marks me down unless I guess your two reasons. 2513 just repeats 2475.
- **Theorem prover:** 2478 is careful and good. 2480 insists soft-label smoothing is the sole remaining explanation, and 2500 stars a remark I was never asked to make. 2464, 2466, 2490 are the same softmax. Drop the authorship trivia 2512. Ask me to derive the T squared factor.
- **Writer to pre-med statistician:** You noticed a real problem: 2478 even prints the answers to 2461 and 2467, so both go, and 2503 with them. 2499 stays as the three-class sum. 2483 now accepts any two valid reasons, and 2513 goes. 2495 is untouched.
- **Writer to theorem prover:** You get the $T^2$ derivation, with a consequence at the end: a team forgets the factor and raises $T$. 2480 no longer insists on one remaining explanation, and the 2500 remark is unstarred. 2490 and 2512 go. I kept 2466 because $T$ below $1$ sharpens instead.
- **Pre-med statistician (pushes back):** 2480 still asks only what is ruled out, yet two of its three credit points are about other explanations and label smoothing. Add to the stem: 'and what could explain the benefit instead?'
- **Theorem prover (pushes back):** The T squared derivation is exactly right. In #166 (2500) the required explanation is capacity only; also accept that rare hard inputs barely count in the distillation loss, which is why extra hard-case data helps.
- **Writer’s last word to pre-med statistician:** Added. 2480 now also asks what could explain the benefit instead, and one plausible explanation is required. The label smoothing link is only a bonus, so you do not have to guess it.
- **Writer’s last word to theorem prover:** Accepted. If hard inputs are rare, the average loss barely counts them, and that explains why extra hard cases help. 2500 now takes either this or limited capacity as the reason.

### quantization

- **Pre-med statistician:** The explain questions are strong, especially 2554 on errors cancelling, which is basically statistics. Easy sums drag it down: 2532 and 2542 are answered by reading the stem. 2524's zero-point recipe is fiddly; say why z is there.
- **Theorem prover:** 2557 and 2551 were solid: range first, resolution second. The set is comfortable, perhaps too much so; 2517 and 2533 are identical, and 2545 and 2563 overlap heavily. I would like an error-bound calculation, for example per-tensor versus per-channel with an outlier.
- **Writer to pre-med statistician:** 2532 and 2542 go. 2524 now says why $z$ is there: the range is not symmetric, so some integer has to stand for zero. The explain questions, including 2554, are unchanged. The new question shows the opposite of cancelling, where one outlier damages a whole other row.
- **Writer to theorem prover:** Your error bound is the new question: one outlier sets the scale, and you bound the output error of an ordinary row. Be careful, the textbook half-step bound is not tight here. 2533 and 2563 go; 2517 and 2545 stay.
- **Pre-med statistician (settled):** The outlier bound is a sharp counterpoint to error cancelling, and 2524 is clearer; I can live with it.
- **Theorem prover (settled):** The outlier item is what I asked for: every small weight rounds to zero, giving 2.56, below the half-step 3.2.

### bespoke-vs-foundation-models

- **Pre-med statistician:** My favourite set. 2592, the paired bootstrap, is exactly what trips up clinical papers, and 2584's strict inequality is a fair trap. Only 2600 repeats 2602. Please keep the health-system contexts and add one on subgroup calibration.
- **Theorem prover:** 2575 made me work: interpolate in log labels and solve. 2585 against 2589 is a lovely contrast, 19 versus 0.95, so keep both together. 2583, 2593 and 2591 are arithmetic filler after 2573. 2577 marks remedies that the stem never requests.
- **Writer to pre-med statistician:** Your subgroup question is in: a probe is well calibrated overall, but urban patients run at 16% and rural patients at 32%. You choose the change that can close the gap. 2600 goes and 2602 stays. 2592 and 2584 are unchanged.
- **Writer to theorem prover:** 2583, 2591 and 2593 go, and 2585 and 2589 both stay as your contrast. 2577 now asks only for reasons, and remedies are a small bonus. The new question turns on what a frozen embedding does not contain, which no number of labels can repair.
- **Pre-med statistician (settled):** The urban and rural calibration question is exactly the subgroup problem I meant.
- **Theorem prover (settled):** 2577 no longer demands remedies, both contrast items stay, and the missing-clinic item is sound.

### masked-code-prediction

- **Pre-med statistician:** Realistic and mostly well paced. 2613 is a great leakage question, but option A also looks optimistic to me, since 2023 labels aren't available on 1 January 2023. Make A use 2022 labels. 2635 and 2631 overlap.
- **Theorem prover:** 2608 is a good multi-step shortcut calculation. But the BERT 80/10/10 scheme is drilled in 2616, 2620, 2638 and 2644, which is tiresome. 2636 claims masked pretraining did not model order, which position embeddings contradict. More on copy-forward leakage, please.
- **Writer to pre-med statistician:** Good catch on 2613. Choice A now uses 2022 labels with inputs that end before 2022, so only the pretraining step leaks. 2635 goes and 2631 stays. The new question compares two encoders when diagnoses are copied forward, and scores come apart for new patients.
- **Writer to theorem prover:** 2616 and 2638 go, which leaves 2620 for the scheme and 2644 for using it. 2636 no longer says order is not modelled; it asks for the missing timing and censoring. Your copy-forward question compares two masking schemes whose scores disagree on new-onset patients.
- **Pre-med statistician (settled):** 2613 now leaks only through pretraining, and the copy-forward comparison on new patients is convincing.
- **Theorem prover (settled):** The copy-forward item is a good diagnosis, and 2636 no longer denies that order is modelled.

### next-event-prediction

- **Pre-med statistician:** 2683 and 2685 are excellent: calibration versus Monte Carlo error is a distinction people really miss. 2651 is broken on its own, 'same mix' as what, and which codes are outcomes? The cache-size sum (2677) feels bolted on.
- **Theorem prover:** 2650, 2660 and 2676 felt right. 2670 punishes anyone who embeds values or times continuously, a perfectly good design. 2684 is just 2688 divided by three. Ask me why the chain-rule factorisation 2662 needs no independence assumption; I would enjoy that.
- **Writer to pre-med statistician:** 2651 now stands alone: outcome codes are rare codes such as a stroke, 10% of positions at loss 4. 2677 goes, since cache size belongs elsewhere. 2683 and 2685 are unchanged. The new question ends with a clinical example: what does a short history window miss?
- **Writer to theorem prover:** 2670 now accepts continuous value and time embeddings when you justify them. 2684 goes, 2688 stays. Your chain-rule question is the new one: prove that it needs no assumption, then find the assumption that a 50-event window does make. Any valid proof passes.
- **Pre-med statistician (settled):** 2651 now stands alone, and the history-window question ends in a clinically believable failure.
- **Theorem prover (settled):** My chain-rule proof is there, any valid route passes, and continuous embeddings are now accepted.

### time-to-event-pretraining

- **Pre-med statistician:** Survival sums felt fair and useful, and 2728's censoring labels caught the right mistake. 2714, 2716, 2724 are all exponentiate-a-number; drop one. 2718's parameter count has nothing to do with survival. Ask me to interpret two crossing survival curves instead.
- **Theorem prover:** The strongest set: 2723 made me compute the bias and then explain it, and 2711 tests censoring properly. 2695 requires 'pretraining cannot fix this' unprompted. 2699 is trivial, and 2701 duplicates 2709. A derivation of the piecewise likelihood would complete it.
- **Writer to pre-med statistician:** 2716 is now your question on crossing survival curves: what must have happened to the hazards before the curves meet? 2718 goes, since it only counted layer parameters. 2714 and 2724 stay, one for survival and one for the hazard.
- **Writer to theorem prover:** The piecewise derivation is the new question, and it ends with a piece that has no events. In 2695 the pretraining remark is optional, and the healthy-leavers direction now passes if it fits your example. 2699 and 2701 go; 2709 stays.
- **Pre-med statistician (settled):** The crossing-curves question makes me reason about hazards, which is far better than another exponential.
- **Theorem prover (settled):** The piecewise derivation, including the zero-event piece, is correct and completes the set. Crossing curves is properly hard.

### variational-inference-vaes

- **Pre-med statistician:** 2748, the per-dimension KL, is lovely statistics. 2764 is hard but fair. 2762 is an unfinished sentence and duplicates 2780. 2734's rubric is muddy: I'd say extra dimensions simply collapse and I'd be marked wrong. 2754 and 2770 are twins.
- **Theorem prover:** Far too much recognition, and twins: 2751 with 2761, 2753 with 2763, 2745 with 2767. 2751 says the trick is 'required', but score-function estimators exist. Where is the ELBO derivation via Jensen or the exact KL gap? I want to prove something.
- **Writer to pre-med statistician:** 2734 now accepts your answer: extra dimensions match the prior at zero KL cost, so they collapse. Overfitting is no longer needed. 2762 and 2754 go, but 2770 stays: it gives you symptoms to diagnose, while 2753 asks for the definition.
- **Writer to theorem prover:** You are right that “require” is false in 2751, and it goes; 2761 stays. 2763 and 2767 go too. The new question is your proof: the exact KL gap, and then whether a better ELBO means a better likelihood. Any valid proof earns full marks.
- **Pre-med statistician (settled):** 2734 accepts my collapse answer, and the ELBO gap proof ends in a real model-comparison judgement.
- **Theorem prover (settled):** The KL-gap proof with the model comparison is exactly right, and the false "require" item is gone.

## Question numbers

- 3: `perceptron--s60-transfer-dimension-free`
- 9: `perceptron--apply-update-step`
- 15: `perceptron--s60-apply-bound`
- 16: `perceptron--explain-xor`
- 22: `perceptron--x-transfer-minsky`
- 25: `perceptron--x-apply-update`
- 28: `perceptron--x-apply-or`
- 29: `perceptron--s60-apply-update`
- 30: `perceptron--explain-mistake-driven-geometry`
- 32: `perceptron--pw-learning-rate-from-zero`
- 39: `perceptron--s60-transfer-scaling`
- 41: `perceptron--pw-count-updates-to-convergence`
- 46: `perceptron--x-transfer-proof`
- 48: `perceptron--x4-apply-and`
- 51: `perceptron--x4-apply-margin`
- 56: `neural-networks--x-apply-softmax-out`
- 60: `neural-networks--x4-transfer-symmetry`
- 61: `neural-networks--transfer-hidden-layer-solves-xor`
- 63: `neural-networks--s60-apply-dense-params`
- 65: `neural-networks--x4-apply-params`
- 73: `neural-networks--s60-apply-mlp-params`
- 76: `neural-networks--x-apply-total-params`
- 77: `neural-networks--x-transfer-xor`
- 79: `neural-networks--pw-hand-gradient-first-layer`
- 88: `neural-networks--pw-relu-decision-region`
- 90: `neural-networks--s60-transfer-three-layer`
- 92: `neural-networks--x-apply-flops`
- 94: `neural-networks--x-recall-uat`
- 96: `neural-networks--s60-apply-softmax`
- 97: `neural-networks--apply-parameter-count`
- 98: `neural-networks--recall-linear-collapse`
- 100: `neural-networks--x-recall-why-nonlinear`
- 105: `backpropagation--s60-apply-outer`
- 110: `backpropagation--recall-describe`
- 115: `backpropagation--transfer-why-reverse-mode`
- 124: `backpropagation--r1`
- 125: `backpropagation--x-recall-reverse`
- 126: `backpropagation--recall-what-it-is-not`
- 129: `backpropagation--x4-transfer-reverse`
- 132: `backpropagation--x-recall-what`
- 139: `backpropagation--x-apply-outer`
- 140: `backpropagation--x-explain-vanishing`
- 143: `backpropagation--x4-transfer-jvp`
- 145: `backpropagation--explain-efficiency`
- 148: `backpropagation--s60-apply-square`
- 149: `backpropagation--s60-apply-chain`
- 150: `backpropagation--transfer-vanishing-gradients`
- 153: `backpropagation--e1`
- 154: `backpropagation--pw-update-before-backward-finishes`
- 156: `activation-functions--apply-compute-shrinkage-three-layers`
- 164: `activation-functions--apply-sigmoid-shrinkage`
- 169: `activation-functions--pw-bias-that-kills-a-relu`
- 174: `activation-functions--x4-explain-dying`
- 177: `activation-functions--pw-zeros-are-not-dead-units`
- 179: `activation-functions--apply-choose-hidden-activation`
- 184: `activation-functions--apply-relu-not-linear`
- 196: `activation-functions--s60-transfer-siren`
- 199: `activation-functions--recall-sigmoid-range`
- 207: `activation-functions--explain-saturation-vs-dying`
- 209: `activation-functions--transfer-relu-and-depth`
- 219: `sgd-and-adaptive-optimizers--x4-explain-nesterov`
- 227: `sgd-and-adaptive-optimizers--explain-adaptive-as-scaling`
- 230: `sgd-and-adaptive-optimizers--pw-momentum-stability-limit`
- 231: `sgd-and-adaptive-optimizers--apply-compute-effective-window-95`
- 250: `sgd-and-adaptive-optimizers--explain-adagrad-flaw`
- 256: `sgd-and-adaptive-optimizers--explain-momentum-as-physical-analogy`
- 257: `sgd-and-adaptive-optimizers--x4-apply-step`
- 258: `sgd-and-adaptive-optimizers--apply-adagrad-stall-scenario`
- 260: `sgd-and-adaptive-optimizers--apply-momentum-in-a-valley`
- 261: `sgd-and-adaptive-optimizers--x4-transfer-robbins`
- 266: `sgd-and-adaptive-optimizers--recall-adagrad-name`
- 270: `dropout--apply-why-correction-needed`
- 272: `dropout--s60-apply-masks`
- 278: `dropout--pw-missing-train-call`
- 284: `dropout--x4-apply-variance`
- 285: `dropout--pw-dropout-through-relu`
- 286: `dropout--recall-subnetwork-count`
- 287: `dropout--x4-recall-test`
- 288: `dropout--transfer-mc-dropout`
- 291: `dropout--x4-transfer-l2`
- 292: `dropout--s60-apply-variance`
- 294: `dropout--explain-less-needed-at-large-data-scale`
- 297: `dropout--x4-apply-scale`
- 299: `dropout--x4-recall-what`
- 301: `dropout--recall-what-it-does`
- 305: `dropout--apply-inverted-scaling`
- 310: `dropout--s60-explain-mc-dropout`
- 312: `dropout--x4-transfer-large`
- 316: `dropout--transfer-training-loss-above-validation`
- 319: `dropout--s60-recall-when`
- 323: `dropout--s60-apply-eval-mode`
- 344: `batch-normalization--s60-apply-buffers`
- 347: `batch-normalization--transfer-batch-dependence`
- 352: `batch-normalization--s60-apply-fold-scale`
- 356: `batch-normalization--pw-batch-of-two`
- 357: `batch-normalization--recall-affine-transform-order`
- 358: `batch-normalization--apply-why-gamma-and-beta`
- 362: `batch-normalization--recall-gamma-beta-names`
- 365: `batch-normalization--apply-diagnose-inference-mismatch`
- 373: `batch-normalization--s60-explain-train-eval`
- 375: `batch-normalization--x4-transfer-leak`
- 384: `convolutional-neural-networks--explain-why-1x1-preserves-most-information`
- 385: `convolutional-neural-networks--s60-recall-slide`
- 398: `convolutional-neural-networks--apply-bottleneck-design`
- 400: `convolutional-neural-networks--pw-small-convolution-by-hand`
- 401: `convolutional-neural-networks--pw-prove-translation-equivariance`
- 405: `convolutional-neural-networks--x4-recall-sharing`
- 408: `convolutional-neural-networks--apply-second-parameter-count`
- 414: `convolutional-neural-networks--s60-apply-params`
- 435: `convolutional-neural-networks--explain-hierarchy-follows-receptive-field`
- 437: `cnn-stride-and-padding--pw-how-many-input-widths`
- 442: `cnn-stride-and-padding--s60-transfer-five-stride2`
- 443: `cnn-stride-and-padding--x-apply-dilated`
- 444: `cnn-stride-and-padding--transfer-segmentation-resolution`
- 445: `cnn-stride-and-padding--s60-transfer-transposed`
- 450: `cnn-stride-and-padding--pw-halve-even-and-odd-widths`
- 458: `cnn-stride-and-padding--x-transfer-transposed`
- 461: `cnn-stride-and-padding--s60-apply-same-5`
- 463: `cnn-stride-and-padding--x4-apply-out1`
- 475: `cnn-stride-and-padding--s60-transfer-dilation`
- 476: `cnn-stride-and-padding--x4-transfer-checkerboard`
- 480: `cnn-stride-and-padding--x4-apply-rf-stride`
- 483: `cnn-stride-and-padding--transfer-dilation`
- 486: `cnn-pooling--s60-transfer-gem-one`
- 489: `cnn-pooling--x-apply-gem`
- 493: `cnn-pooling--s60-transfer-gem-two`
- 497: `cnn-pooling--pw-overlapping-max-pool-gradient`
- 499: `cnn-pooling--x-apply-fc-params`
- 500: `cnn-pooling--s60-apply-comparisons`
- 502: `cnn-pooling--x-apply-size`
- 514: `cnn-pooling--s60-transfer-gem-limit`
- 517: `cnn-pooling--pw-max-pool-one-step-shift`
- 520: `cnn-pooling--x-apply-gap`
- 526: `cnn-pooling--transfer-keyword-spotting`
- 528: `cnn-pooling--x4-apply-five`
- 529: `cnn-pooling--x4-explain-strided`
- 530: `cnn-pooling--s60-apply-output-values`
- 537: `cnn-design-choices--x-apply-params`
- 538: `cnn-design-choices--x4-apply-two33`
- 540: `cnn-design-choices--pw-fewer-weights-more-memory`
- 551: `cnn-design-choices--s60-apply-grouped`
- 555: `cnn-design-choices--transfer-imagenet-stem-on-cifar`
- 560: `cnn-design-choices--x-apply-conv-count`
- 561: `cnn-design-choices--apply-stacked-parameter-count`
- 562: `cnn-design-choices--x-apply-width-cost`
- 565: `cnn-design-choices--s60-transfer-depthwise7`
- 571: `cnn-design-choices--x-apply-two-vs-one`
- 574: `cnn-design-choices--pw-where-to-put-the-stride`
- 575: `cnn-design-choices--explain-strided-conv-vs-pool`
- 577: `cnn-design-choices--x-apply-depthwise`
- 579: `cnn-design-choices--s60-transfer-mobile`
- 582: `cnn-design-choices--x-apply-resolution-cost`
- 583: `cnn-design-choices--s60-apply-compound`
- 594: `recurrent-neural-networks--pw-largest-singular-value-above-one`
- 597: `recurrent-neural-networks--x4-apply-params`
- 598: `recurrent-neural-networks--x4-transfer-reservoir`
- 605: `recurrent-neural-networks--s60-apply-vanish`
- 611: `recurrent-neural-networks--explain-why-gating-helps`
- 619: `recurrent-neural-networks--x4-apply-zero`
- 623: `recurrent-neural-networks--apply-compute-param-count`
- 628: `recurrent-neural-networks--x4-explain-clipping`
- 631: `recurrent-neural-networks--x4-apply-decay`
- 635: `recurrent-neural-networks--pw-lstm-cell-update`
- 645: `attention-mechanism--pw-two-token-attention`
- 647: `attention-mechanism--explain-why-sqrt-dk-specifically`
- 649: `attention-mechanism--pw-append-a-duplicate-token`
- 660: `attention-mechanism--apply-compute-sqrt-dk-16`
- 664: `attention-mechanism--s60-apply-sqrt`
- 666: `attention-mechanism--s60-transfer-sink`
- 678: `attention-mechanism--s60-apply-scaled`
- 680: `attention-mechanism--apply-score-variance`
- 687: `attention-mechanism--apply-diagnose-unscaled-scores`
- 691: `attention-mechanism--x4-explain-scale`
- 697: `transformers--apply-why-decoder-only-insufficient-for-translation`
- 698: `transformers--s60-apply-model-params`
- 700: `transformers--s60-recall-paper`
- 704: `transformers--apply-head-dimension`
- 706: `transformers--x4-transfer-kv`
- 719: `transformers--recall-block-repeated-n-times`
- 721: `transformers--transfer-residual-stream-as-shared-backbone`
- 727: `transformers--pw-mask-after-softmax`
- 733: `transformers--s60-recall-stack`
- 734: `transformers--explain-pre-norm-vs-post-norm`
- 735: `transformers--s60-transfer-decode-speed`
- 736: `transformers--s60-apply-layer-params`
- 738: `transformers--s60-apply-head-dim`
- 750: `embeddings--s60-apply-dot`
- 751: `embeddings--transfer-analogy-caveat`
- 756: `embeddings--x4-transfer-pmi`
- 757: `embeddings--s60-recall-learned`
- 763: `embeddings--apply-compute-cosine-similarity`
- 766: `embeddings--x4-apply-cos0`
- 768: `embeddings--s60-transfer-pq`
- 771: `embeddings--x4-apply-analogy`
- 777: `embeddings--s60-apply-cos`
- 781: `embeddings--recall-rare-item-row-barely-updates`
- 782: `embeddings--s60-apply-memory`
- 783: `embeddings--recall-jointly-trainable`
- 785: `embeddings--s60-apply-analogy`
- 786: `embeddings--pw-which-rows-move`
- 789: `embeddings--pw-skip-gram-update`
- 790: `embeddings--s60-apply-cos-parallel`
- 793: `embeddings--recall-lookup-is-a-matmul`
- 800: `embeddings--x4-transfer-anisotropy`
- 817: `autoencoders--s60-transfer-sparsity-kl`
- 820: `autoencoders--s60-transfer-vq-bytes`
- 821: `autoencoders--pw-fault-threshold`
- 822: `autoencoders--x4-transfer-identity`
- 827: `autoencoders--s60-recall-use`
- 831: `autoencoders--x4-recall-bottleneck`
- 835: `autoencoders--x4-explain-pca`
- 836: `autoencoders--explain-why-loss-stops-being-useful-near-identity`
- 837: `autoencoders--recall-decoder-mirrors-encoder`
- 843: `autoencoders--recall-objective`
- 845: `autoencoders--x4-recall-parts`
- 846: `autoencoders--apply-identity-trap`
- 848: `autoencoders--pw-bottleneck-curves`
- 851: `autoencoders--recall-unsupervised-training`
- 861: `autoencoders--recall-overcomplete-needs-constraint`
- 863: `autoencoders--recall-bottleneck-definition`
- 868: `architecture-families--apply-dense-vs-conv`
- 869: `architecture-families--s60-apply-dense`
- 870: `architecture-families--pw-attention-conv-crossover`
- 874: `architecture-families--s60-recall-rnn`
- 890: `architecture-families--apply-conv-weight-count-small`
- 892: `architecture-families--s60-recall-gnn`
- 893: `architecture-families--transfer-prior-mismatch-diagnosis`
- 895: `architecture-families--recall-transformer-vs-cnn`
- 897: `architecture-families--apply-dense-param-count`
- 898: `architecture-families--recall-inductive-bias-term`
- 904: `architecture-families--transfer-wrong-prior`
- 906: `architecture-families--recall-what-architecture-means`
- 908: `architecture-families--apply-conv-weight-count`
- 919: `architecture-families--s60-transfer-patch-size`
- 923: `residual-networks--pw-relu-on-stream`
- 926: `residual-networks--recall-block-form`
- 939: `residual-networks--apply-jacobian`
- 944: `residual-networks--explain-easier-optimization-landscape`
- 951: `residual-networks--s60-recall-imagenet`
- 953: `residual-networks--recall-degradation-problem-term`
- 955: `residual-networks--recall-what-problem-motivated-it`
- 958: `residual-networks--pw-negative-branch`
- 962: `residual-networks--explain-effective-depth`
- 963: `residual-networks--s60-transfer-init-scaling`
- 964: `residual-networks--s60-recall-adds`
- 968: `residual-networks--recall-what-f-represents`
- 981: `lstm-and-gru--apply-forget-gate-product-two`
- 985: `lstm-and-gru--pw-two-step-trace`
- 988: `lstm-and-gru--recall-full-names`
- 994: `lstm-and-gru--pw-bracket-counter`
- 996: `lstm-and-gru--explain-additive-path`
- 1000: `lstm-and-gru--transfer-why-attention-won`
- 1003: `lstm-and-gru--recall-output-gate-purpose`
- 1007: `lstm-and-gru--recall-gru-gate-count`
- 1009: `lstm-and-gru--recall-no-separate-cell-state`
- 1015: `lstm-and-gru--recall-input-gate-purpose`
- 1023: `lstm-and-gru--transfer-eigenvalue-connection`
- 1024: `lstm-and-gru--s60-recall-inventors`
- 1027: `lstm-and-gru--apply-forget-gate-product`
- 1030: `autoregressive-models--s60-transfer-perplexity-mean`
- 1031: `autoregressive-models--recall-teacher-forcing-def`
- 1036: `autoregressive-models--pw-temperature-then-top-p`
- 1038: `autoregressive-models--apply-perplexity`
- 1045: `autoregressive-models--s60-transfer-beam-open-ended`
- 1049: `autoregressive-models--explain-mode-not-best`
- 1051: `autoregressive-models--recall-what-is-teacher-forcing`
- 1058: `autoregressive-models--recall-top-p-def`
- 1064: `autoregressive-models--pw-speculative-speedup`
- 1065: `autoregressive-models--explain-perplexity-improves-with-model`
- 1069: `autoregressive-models--transfer-speculative-decoding`
- 1079: `autoregressive-models--s60-transfer-speculative`
- 1080: `autoregressive-models--apply-nucleus-sampling-mechanics`
- 1081: `autoregressive-models--apply-perplexity-alt`
- 1085: `state-space-models--s60-apply-readout`
- 1095: `state-space-models--pw-irregular-readings`
- 1096: `state-space-models--recall-transition-matrix-def`
- 1098: `state-space-models--recall-input-matrix-def`
- 1101: `state-space-models--apply-state-size-independent-of-length`
- 1102: `state-space-models--explain-discretization-matters`
- 1105: `state-space-models--s60-recall-fixed-state`
- 1107: `state-space-models--apply-memory-half-life-two`
- 1108: `state-space-models--s60-apply-decay`
- 1110: `state-space-models--pw-black-box-layer`
- 1113: `state-space-models--explain-recurrent-form-constant-memory`
- 1116: `state-space-models--s60-apply-step`
- 1125: `state-space-models--recall-why-fixed-size-state`
- 1128: `state-space-models--transfer-huge-context-linear-scaling`
- 1133: `state-space-models--s60-apply-half-life`
- 1138: `state-space-models--explain-parallel-scan-enables-speed`
- 1141: `state-space-models--recall-what-is-a-and-b`
- 1142: `structured-state-spaces-s4--s60-transfer-dplr`
- 1148: `structured-state-spaces-s4--x-transfer-lra`
- 1154: `structured-state-spaces-s4--s60-transfer-rate-change`
- 1157: `structured-state-spaces-s4--x-apply-lti`
- 1160: `structured-state-spaces-s4--pw-two-timescales`
- 1162: `structured-state-spaces-s4--apply-convolution-output`
- 1166: `structured-state-spaces-s4--apply-kernel-entry`
- 1169: `structured-state-spaces-s4--x-recall-name`
- 1175: `structured-state-spaces-s4--s60-transfer-stable`
- 1177: `structured-state-spaces-s4--s60-recall-authors`
- 1179: `structured-state-spaces-s4--x-explain-stability`
- 1183: `structured-state-spaces-s4--recall-hippo`
- 1184: `structured-state-spaces-s4--x4-explain-diagonal`
- 1185: `structured-state-spaces-s4--x-recall-hippo`
- 1186: `structured-state-spaces-s4--transfer-sampling-rate`
- 1189: `mamba-selective-ssm--x4-apply-state`
- 1190: `mamba-selective-ssm--x-explain-memory`
- 1193: `mamba-selective-ssm--x-apply-gate`
- 1194: `mamba-selective-ssm--transfer-phonebook-lookup`
- 1205: `mamba-selective-ssm--x-apply-throughput`
- 1206: `mamba-selective-ssm--pw-hold-second-token`
- 1212: `mamba-selective-ssm--s60-transfer-product`
- 1213: `mamba-selective-ssm--s60-transfer-attention-per-token`
- 1221: `mamba-selective-ssm--apply-state-size`
- 1227: `mamba-selective-ssm--pw-softplus-gate`
- 1228: `mamba-selective-ssm--x-apply-decay`
- 1238: `mamba-selective-ssm--s60-recall-authors`
- 1241: `graph-neural-networks--explain-inductive-transductive-consequence`
- 1242: `graph-neural-networks--recall-gcn-acronym`
- 1245: `graph-neural-networks--pw-inseparable-pair`
- 1250: `graph-neural-networks--recall-message-passing`
- 1251: `graph-neural-networks--pw-two-rounds-by-hand`
- 1254: `graph-neural-networks--transfer-positional-encoding-choice`
- 1257: `graph-neural-networks--apply-gcn-edge-weight-two`
- 1261: `graph-neural-networks--recall-message-passing-oneliner`
- 1267: `graph-neural-networks--s60-transfer-fanout`
- 1268: `graph-neural-networks--s60-recall-nodes-edges`
- 1269: `graph-neural-networks--s60-apply-gcn-coefficient`
- 1276: `graph-neural-networks--apply-receptive-field-branching`
- 1281: `graph-neural-networks--recall-aggregation-function-def`
- 1282: `graph-neural-networks--x4-recall-input`
- 1289: `graph-neural-networks--x4-transfer-wl`
- 1292: `graph-neural-networks--apply-receptive-field`
- 1293: `graph-neural-networks--recall-node-embedding-def`
- 1298: `message-passing-neural-networks--x-explain-edge-features`
- 1301: `message-passing-neural-networks--x4-apply-sum-agg`
- 1302: `message-passing-neural-networks--x4-apply-gcn-norm`
- 1303: `message-passing-neural-networks--pw-wl-two-rounds`
- 1305: `message-passing-neural-networks--x-explain-sum-vs-mean`
- 1307: `message-passing-neural-networks--apply-which-aggregator`
- 1308: `message-passing-neural-networks--s60-transfer-polynomial`
- 1313: `message-passing-neural-networks--explain-wl-bound`
- 1314: `message-passing-neural-networks--x-apply-self-loop`
- 1318: `message-passing-neural-networks--s60-transfer-grid`
- 1319: `message-passing-neural-networks--s60-explain-edge-features`
- 1320: `message-passing-neural-networks--x-apply-rf`
- 1322: `message-passing-neural-networks--s60-apply-sum`
- 1323: `message-passing-neural-networks--x4-apply-edges`
- 1324: `message-passing-neural-networks--x4-apply-mean`
- 1332: `message-passing-neural-networks--x4-apply-gin`
- 1344: `message-passing-neural-networks--s60-apply-gcn-weight`
- 1346: `message-passing-neural-networks--x-apply-attention`
- 1352: `gnn-pitfalls--x-apply-std`
- 1356: `gnn-pitfalls--x4-transfer-pe`
- 1359: `gnn-pitfalls--recall-over-squashing`
- 1368: `gnn-pitfalls--x4-explain-squash`
- 1369: `gnn-pitfalls--s60-transfer-link-leakage`
- 1372: `gnn-pitfalls--s60-transfer-label-rate`
- 1376: `gnn-pitfalls--pw-citation-protocols`
- 1377: `gnn-pitfalls--s60-apply-node-homophily`
- 1380: `gnn-pitfalls--transfer-fraud-heterophily`
- 1383: `gnn-pitfalls--pw-alternating-ring`
- 1388: `gnn-pitfalls--x-apply-split`
- 1392: `gnn-pitfalls--x-recall-oversquashing`
- 1393: `gnn-pitfalls--explain-link-prediction-leak`
- 1397: `gnn-pitfalls--s60-apply-tree-hops`
- 1398: `generative-adversarial-networks--pw-three-run-logs`
- 1403: `generative-adversarial-networks--x4-recall-players`
- 1406: `generative-adversarial-networks--s60-recall-discriminator`
- 1411: `generative-adversarial-networks--x4-transfer-wgan`
- 1420: `generative-adversarial-networks--apply-diagnose-mode-collapse`
- 1423: `generative-adversarial-networks--recall-generator-def`
- 1424: `generative-adversarial-networks--s60-apply-optimal-d`
- 1425: `generative-adversarial-networks--explain-mode-collapse`
- 1426: `generative-adversarial-networks--s60-apply-d-loss`
- 1430: `generative-adversarial-networks--recall-discriminator-def`
- 1432: `generative-adversarial-networks--s60-transfer-ttur`
- 1433: `generative-adversarial-networks--recall-full-name`
- 1434: `generative-adversarial-networks--recall-real-fake-labels`
- 1435: `generative-adversarial-networks--explain-non-saturating-loss`
- 1437: `generative-adversarial-networks--transfer-actor-critic-analogy`
- 1438: `generative-adversarial-networks--s60-recall-mode-collapse`
- 1439: `generative-adversarial-networks--transfer-perfect-discriminator`
- 1440: `generative-adversarial-networks--apply-optimal-discriminator-alt`
- 1441: `generative-adversarial-networks--recall-adversarial-training-def`
- 1446: `generative-adversarial-networks--s60-apply-ns-loss`
- 1452: `generative-adversarial-networks--s60-apply-wgan`
- 1461: `normalizing-flows--s60-apply-log-density`
- 1463: `normalizing-flows--pw-coupling-density-2d`
- 1464: `normalizing-flows--pw-noninvertible-networks`
- 1468: `normalizing-flows--x-apply-cost`
- 1469: `normalizing-flows--x-apply-compose`
- 1477: `normalizing-flows--explain-maf-vs-iaf`
- 1478: `normalizing-flows--s60-transfer-det-cost`
- 1481: `normalizing-flows--x-apply-inverse`
- 1483: `normalizing-flows--x4-apply-maf`
- 1486: `normalizing-flows--s60-apply-coupling`
- 1488: `normalizing-flows--recall-coupling-layer`
- 1492: `normalizing-flows--x-recall-coupling`
- 1505: `normalizing-flows--x-explain-autoregressive`
- 1507: `normalizing-flows--s60-transfer-hutchinson`
- 1509: `score-matching--x-apply-langevin`
- 1513: `score-matching--pw-exponential-boundary`
- 1516: `score-matching--x-apply-langevin-noise`
- 1518: `score-matching--apply-langevin-step`
- 1523: `score-matching--s60-transfer-score-norm`
- 1524: `score-matching--s60-transfer-location`
- 1525: `score-matching--s60-apply-quartic`
- 1530: `score-matching--x-apply-exp-family`
- 1536: `score-matching--s60-apply-langevin-drift`
- 1539: `score-matching--s60-apply-laplace`
- 1542: `score-matching--x-apply-gaussian`
- 1545: `score-matching--s60-apply-gaussian-shifted`
- 1547: `score-matching--s60-apply-narrow`
- 1549: `score-matching--pw-quartic-theta-hat`
- 1550: `score-matching--explain-hyvarinen`
- 1552: `score-matching--apply-gaussian-score`
- 1559: `score-matching--x4-transfer-stein`
- 1561: `score-matching--x4-apply-shifted`
- 1567: `denoising-score-matching--s60-transfer-gaussian-posterior`
- 1568: `denoising-score-matching--pw-two-point-score`
- 1570: `denoising-score-matching--pw-target-versus-output`
- 1578: `denoising-score-matching--s60-apply-weight`
- 1583: `denoising-score-matching--x-transfer-memorization`
- 1585: `denoising-score-matching--x-transfer-tweedie`
- 1587: `denoising-score-matching--apply-tweedie`
- 1588: `denoising-score-matching--s60-apply-geometric`
- 1590: `denoising-score-matching--x4-apply-eps`
- 1592: `denoising-score-matching--x-apply-eps-relation`
- 1593: `denoising-score-matching--explain-why-noisy-target-works`
- 1597: `denoising-score-matching--x-apply-count`
- 1603: `denoising-score-matching--s60-transfer-v-prediction`
- 1611: `diffusion-models--pw-deterministic-jump`
- 1623: `diffusion-models--s60-apply-ddim`
- 1627: `diffusion-models--x4-transfer-cfg`
- 1629: `diffusion-models--recall-classifier-free-guidance-idea`
- 1630: `diffusion-models--explain-noise-schedule-tradeoff`
- 1635: `diffusion-models--s60-apply-alpha-bar`
- 1636: `diffusion-models--transfer-editing-via-partial-noising`
- 1642: `diffusion-models--recall-ddpm-acronym`
- 1651: `diffusion-models--s60-apply-alpha`
- 1654: `diffusion-models--recall-reverse-process-def`
- 1656: `diffusion-models--recall-denoising-def`
- 1657: `diffusion-models--transfer-guidance-tradeoff`
- 1660: `diffusion-models--s60-recall-example`
- 1662: `diffusion-models--recall-many-steps-typical`
- 1675: `mixture-of-experts--s60-apply-dropped`
- 1676: `mixture-of-experts--x4-recall-router`
- 1678: `mixture-of-experts--transfer-serving-constraint`
- 1679: `mixture-of-experts--explain-routing-collapse`
- 1683: `mixture-of-experts--pw-route-and-combine`
- 1685: `mixture-of-experts--x4-transfer-balance`
- 1688: `mixture-of-experts--recall-what-is-not-saved`
- 1690: `mixture-of-experts--s60-recall-expert`
- 1694: `mixture-of-experts--recall-dense-comparison`
- 1696: `mixture-of-experts--s60-recall-router`
- 1697: `mixture-of-experts--recall-full-name`
- 1699: `mixture-of-experts--recall-load-balancing-purpose`
- 1706: `mixture-of-experts--recall-which-layer-replaced`
- 1714: `mixture-of-experts--pw-raise-capacity-factor`
- 1715: `mixture-of-experts--apply-diagnose-imbalance`
- 1725: `weight-initialization--apply-initial-loss-1000`
- 1730: `weight-initialization--recall-symmetry-breaking-term`
- 1732: `weight-initialization--recall-lecun`
- 1734: `weight-initialization--recall-same-nonzero-value`
- 1735: `weight-initialization--s60-apply-xavier-var`
- 1737: `weight-initialization--s60-apply-relu-halves`
- 1748: `weight-initialization--pw-which-initialiser-table`
- 1750: `weight-initialization--recall-why-not-zero`
- 1755: `weight-initialization--transfer-first-loss-diagnostic`
- 1756: `weight-initialization--pw-relu-variance-three-layers`
- 1757: `weight-initialization--transfer-activation-swap`
- 1758: `weight-initialization--recall-xavier-formula`
- 1760: `weight-initialization--x4-recall-zeros`
- 1769: `weight-initialization--explain-variance-argument`
- 1771: `weight-initialization--s60-recall-symmetry`
- 1772: `layer-normalization--recall-batch-independence`
- 1773: `layer-normalization--transfer-rmsnorm`
- 1776: `layer-normalization--recall-same-at-test-time`
- 1778: `layer-normalization--x4-apply-rms`
- 1794: `layer-normalization--recall-which-axis`
- 1797: `layer-normalization--x4-recall-batch`
- 1798: `layer-normalization--x4-transfer-geometry`
- 1801: `layer-normalization--s60-recall-transformers`
- 1808: `layer-normalization--recall-not-batch-reduction`
- 1812: `layer-normalization--pw-batch-versus-layer-table`
- 1816: `layer-normalization--s60-apply-rmsnorm`
- 1819: `layer-normalization--s60-recall-inference`
- 1821: `layer-normalization--apply-token-5-5-9-13`
- 1822: `layer-normalization--x4-recall-axis`
- 1825: `layer-normalization--pw-zero-gradient-direction`
- 1828: `learning-rate-schedules--transfer-nan-at-step-80`
- 1834: `learning-rate-schedules--recall-decay-definition`
- 1839: `learning-rate-schedules--apply-cosine-p-half`
- 1840: `learning-rate-schedules--pw-plateau-branches`
- 1847: `learning-rate-schedules--apply-cosine-value`
- 1851: `learning-rate-schedules--apply-warmup-4000-steps`
- 1854: `learning-rate-schedules--s60-transfer-warmup-steps`
- 1856: `learning-rate-schedules--pw-noise-floor-ratio`
- 1860: `learning-rate-schedules--x4-apply-cos-half`
- 1862: `learning-rate-schedules--recall-what-lr-controls`
- 1867: `learning-rate-schedules--recall-cosine-formula`
- 1870: `learning-rate-schedules--apply-warmup-value`
- 1879: `learning-rate-schedules--apply-warmup-1500-steps`
- 1883: `data-augmentation--s60-apply-cutmix`
- 1884: `data-augmentation--recall-sampled-fresh`
- 1889: `data-augmentation--apply-crop-count-with-flip`
- 1893: `data-augmentation--s60-apply-mixup-label`
- 1898: `data-augmentation--s60-transfer-class-bias`
- 1902: `data-augmentation--s60-apply-flip-views`
- 1904: `data-augmentation--pw-flip-average-jensen`
- 1912: `data-augmentation--recall-purpose`
- 1913: `data-augmentation--x4-apply-mixup`
- 1914: `data-augmentation--s60-recall-flip`
- 1918: `data-augmentation--recall-no-new-information`
- 1931: `data-augmentation--s60-transfer-specaugment`
- 1933: `data-augmentation--pw-box-crop-then-flip`
- 1939: `mixed-precision-training--recall-master-weights`
- 1940: `mixed-precision-training--x4-recall-bf16`
- 1942: `mixed-precision-training--recall-bf16-vs-fp16-range`
- 1945: `mixed-precision-training--apply-optimizer-memory-1b`
- 1947: `mixed-precision-training--apply-loss-scale-5e8-32768`
- 1949: `mixed-precision-training--s60-recall-fp32`
- 1950: `mixed-precision-training--recall-bytes-per-master-weight`
- 1951: `mixed-precision-training--explain-loss-scaling-valid`
- 1954: `mixed-precision-training--pw-scale-falls-to-one`
- 1957: `mixed-precision-training--recall-fp16-bits`
- 1958: `mixed-precision-training--x4-recall-bits`
- 1959: `mixed-precision-training--explain-why-bf16-no-scaling`
- 1963: `mixed-precision-training--recall-bf16-bits`
- 1964: `mixed-precision-training--pw-clip-before-unscale`
- 1965: `mixed-precision-training--s60-transfer-bf16-mantissa`
- 1969: `mixed-precision-training--apply-loss-scale`
- 1970: `mixed-precision-training--s60-transfer-fp32-accumulate`
- 1973: `mixed-precision-training--s60-apply-loss-scale`
- 1974: `mixed-precision-training--x4-apply-scale`
- 1977: `mixed-precision-training--recall-fp16-vs-bf16`
- 1979: `mixed-precision-training--s60-apply-scaled-gradient`
- 1981: `mixed-precision-training--recall-what-loss-scale-changes`
- 1982: `mixed-precision-training--explain-why-reductions-stay-fp32`
- 1988: `mixed-precision-training--s60-recall-bf16-range`
- 1992: `distributed-training--s60-apply-traffic`
- 2003: `distributed-training--x4-apply-global`
- 2007: `distributed-training--x4-recall-allreduce`
- 2023: `distributed-training--x4-apply-ring`
- 2025: `distributed-training--s60-apply-steps`
- 2026: `distributed-training--transfer-straggler`
- 2028: `distributed-training--apply-pipeline-bubble-p16-m8`
- 2032: `distributed-training--pw-best-pipeline-depth`
- 2033: `distributed-training--pw-layout-from-budget`
- 2037: `distributed-training--explain-why-layered-parallelism`
- 2040: `distributed-training--x4-apply-bubble`
- 2041: `distributed-training--recall-synchronous-vs-async`
- 2043: `distributed-training--s60-apply-per-gpu`
- 2045: `transfer-learning--s60-recall-feature-extraction`
- 2046: `transfer-learning--pw-frozen-versus-full`
- 2051: `transfer-learning--transfer-negative-transfer`
- 2057: `transfer-learning--recall-negative-transfer-term`
- 2066: `transfer-learning--apply-lr-arithmetic`
- 2071: `transfer-learning--transfer-cross-modality-limits`
- 2074: `transfer-learning--s60-apply-steps`
- 2075: `transfer-learning--apply-freeze-decision`
- 2076: `transfer-learning--recall-warm-start-term`
- 2079: `transfer-learning--x4-explain-negative`
- 2082: `transfer-learning--s60-apply-total-params`
- 2083: `transfer-learning--recall-two-modes`
- 2084: `transfer-learning--apply-dataset-size-decision`
- 2087: `transfer-learning--x4-recall-probe`
- 2094: `transfer-learning--pw-learning-curve-crossover`
- 2104: `self-supervised-learning--apply-negatives-per-anchor`
- 2111: `self-supervised-learning--recall-define`
- 2115: `self-supervised-learning--x4-recall-what`
- 2116: `self-supervised-learning--x4-recall-linear-eval`
- 2119: `self-supervised-learning--explain-augmentation-tradeoff`
- 2120: `self-supervised-learning--x4-apply-bert-mask`
- 2121: `self-supervised-learning--recall-next-token-example`
- 2126: `self-supervised-learning--apply-design-a-pretext-task`
- 2133: `self-supervised-learning--transfer-denoising-autoencoder-link`
- 2138: `self-supervised-learning--s60-apply-evaluation`
- 2140: `self-supervised-learning--s60-apply-bert-mask`
- 2149: `self-supervised-learning--pw-recording-hum-shortcut`
- 2154: `self-supervised-learning--s60-apply-negatives`
- 2166: `scaling-laws--apply-compute-budget-7b`
- 2167: `scaling-laws--recall-compute-optimal-definition`
- 2168: `scaling-laws--explain-why-log-log`
- 2169: `scaling-laws--pw-fit-floor-three-points`
- 2173: `scaling-laws--s60-transfer-emergence`
- 2175: `scaling-laws--explain-loss-vs-capability`
- 2177: `scaling-laws--pw-lifetime-compute-plans`
- 2179: `scaling-laws--s60-apply-law`
- 2188: `scaling-laws--apply-halving-factor`
- 2192: `scaling-laws--apply-compute-budget-13b`
- 2194: `scaling-laws--recall-form`
- 2195: `scaling-laws--apply-tokens-per-parameter`
- 2199: `scaling-laws--recall-compute-optimal-definition-alt`
- 2200: `scaling-laws--recall-definition`
- 2202: `scaling-laws--recall-plotting-axes`
- 2206: `scaling-laws--s60-recall-chinchilla`
- 2210: `scaling-laws--recall-chinchilla-ratio`
- 2232: `tokenization--transfer-serving-memory-tax`
- 2237: `tokenization--recall-lossless-property`
- 2245: `tokenization--s60-transfer-perplexity`
- 2246: `tokenization--s60-apply-chars`
- 2248: `tokenization--s60-apply-cost-ratio`
- 2251: `tokenization--transfer-new-script-embedding-gap`
- 2252: `tokenization--transfer-cost-estimate-mismatch`
- 2258: `tokenization--explain-vocab-size-vs-model-capacity`
- 2259: `tokenization--pw-second-bpe-merge`
- 2265: `tokenization--explain-perplexity-incomparable`
- 2266: `tokenization--x4-transfer-artifacts`
- 2269: `tokenization--transfer-multilingual-cost`
- 2279: `contrastive-learning--pw-repeat-scans`
- 2286: `contrastive-learning--pw-anchor-gradient`
- 2297: `contrastive-learning--recall-supcon`
- 2300: `contrastive-learning--s60-recall-negatives`
- 2304: `contrastive-learning--recall-embedding-normalisation`
- 2305: `contrastive-learning--recall-definition`
- 2306: `contrastive-learning--s60-apply-self-similarity`
- 2307: `contrastive-learning--s60-transfer-modality-gap`
- 2312: `contrastive-learning--recall-siamese-encoder`
- 2315: `contrastive-learning--apply-temperature`
- 2325: `jepa-world-models--transfer-ehr-jepa`
- 2328: `jepa-world-models--pw-variance-looks-fine`
- 2335: `jepa-world-models--apply-l2-loss`
- 2339: `jepa-world-models--apply-diagnose-collapse`
- 2340: `jepa-world-models--explain-why-latent`
- 2343: `jepa-world-models--apply-lowest-energy`
- 2345: `jepa-world-models--apply-energy`
- 2347: `jepa-world-models--apply-l1-loss`
- 2350: `jepa-world-models--apply-constant-encoder`
- 2358: `jepa-world-models--explain-vs-mae`
- 2360: `jepa-world-models--explain-lecun-argument`
- 2362: `jepa-world-models--explain-ema-asymmetry`
- 2363: `parameter-efficient-fine-tuning--apply-ratio`
- 2375: `parameter-efficient-fine-tuning--recall-qlora`
- 2376: `parameter-efficient-fine-tuning--x4-recall-lora`
- 2379: `parameter-efficient-fine-tuning--recall-merging-definition`
- 2384: `parameter-efficient-fine-tuning--pw-adapter-budget`
- 2386: `parameter-efficient-fine-tuning--s60-recall-low-rank`
- 2387: `parameter-efficient-fine-tuning--transfer-averaging-adapters`
- 2393: `parameter-efficient-fine-tuning--apply-ratio-4096-r8`
- 2398: `parameter-efficient-fine-tuning--recall-adapter-modules`
- 2402: `parameter-efficient-fine-tuning--x4-transfer-merge`
- 2403: `parameter-efficient-fine-tuning--recall-prompt-tuning`
- 2406: `parameter-efficient-fine-tuning--pw-rank-break-even`
- 2415: `instruction-tuning-and-rlhf--transfer-length-bias`
- 2417: `instruction-tuning-and-rlhf--recall-reward-hacking-definition`
- 2419: `instruction-tuning-and-rlhf--explain-reward-hacking-defined`
- 2421: `instruction-tuning-and-rlhf--explain-dpo-derivation-sketch`
- 2427: `instruction-tuning-and-rlhf--x4-transfer-dpo`
- 2431: `instruction-tuning-and-rlhf--transfer-sycophancy`
- 2438: `instruction-tuning-and-rlhf--s60-recall-acronym`
- 2441: `instruction-tuning-and-rlhf--s60-transfer-length-bias`
- 2442: `instruction-tuning-and-rlhf--explain-dpo`
- 2446: `instruction-tuning-and-rlhf--pw-both-log-probs-fall`
- 2449: `instruction-tuning-and-rlhf--explain-annotator-disagreement`
- 2457: `instruction-tuning-and-rlhf--pw-dpo-from-probs`
- 2460: `instruction-tuning-and-rlhf--s60-apply-penalised`
- 2461: `knowledge-distillation--apply-softmax-temperature`
- 2464: `knowledge-distillation--apply-softmax-t1-alt`
- 2466: `knowledge-distillation--s60-apply-sharpen`
- 2467: `knowledge-distillation--apply-softmax-t1`
- 2475: `knowledge-distillation--recall-soft-targets`
- 2478: `knowledge-distillation--apply-temperature-comparison`
- 2480: `knowledge-distillation--explain-self-distillation`
- 2483: `knowledge-distillation--explain-teacher-quality-ceiling`
- 2490: `knowledge-distillation--s60-apply-t1`
- 2495: `knowledge-distillation--pw-full-loss`
- 2499: `knowledge-distillation--apply-softmax-t4`
- 2500: `knowledge-distillation--transfer-capacity-gap`
- 2503: `knowledge-distillation--apply-softmax-t4-alt`
- 2512: `knowledge-distillation--s60-recall-hinton`
- 2513: `knowledge-distillation--recall-hard-label-limitation`
- 2517: `quantization--recall-int4-levels`
- 2524: `quantization--pw-asymmetric-round-trip`
- 2532: `quantization--s60-apply-clip`
- 2533: `quantization--recall-int8-levels`
- 2542: `quantization--s60-apply-scale`
- 2545: `quantization--transfer-outliers`
- 2551: `quantization--apply-dequantise-negative-weight`
- 2554: `quantization--explain-why-error-tolerable`
- 2557: `quantization--pw-calibration-shift`
- 2563: `quantization--s60-transfer-outliers`
- 2573: `bespoke-vs-foundation-models--apply-break-even-full`
- 2575: `bespoke-vs-foundation-models--pw-crossover-labels`
- 2577: `bespoke-vs-foundation-models--transfer-public-model`
- 2583: `bespoke-vs-foundation-models--apply-break-even`
- 2584: `bespoke-vs-foundation-models--apply-break-even-upkeep`
- 2585: `bespoke-vs-foundation-models--apply-shared-variance`
- 2589: `bespoke-vs-foundation-models--apply-independent-variance`
- 2591: `bespoke-vs-foundation-models--apply-label-ratio`
- 2592: `bespoke-vs-foundation-models--pw-paired-interval`
- 2593: `bespoke-vs-foundation-models--apply-total-cost`
- 2600: `bespoke-vs-foundation-models--transfer-base-update`
- 2602: `bespoke-vs-foundation-models--explain-homogenisation-risk`
- 2608: `masked-code-prediction--pw-copied-codes`
- 2613: `masked-code-prediction--pw-unlabelled-leak`
- 2616: `masked-code-prediction--apply-selected-count`
- 2620: `masked-code-prediction--recall-801010`
- 2631: `masked-code-prediction--transfer-design-masking`
- 2635: `masked-code-prediction--explain-span-masking`
- 2636: `masked-code-prediction--transfer-fit-to-question`
- 2638: `masked-code-prediction--apply-mask-fraction`
- 2644: `masked-code-prediction--apply-random-count`
- 2650: `next-event-prediction--apply-multilabel-bce`
- 2651: `next-event-prediction--apply-outcome-share`
- 2660: `next-event-prediction--apply-mask-bug`
- 2662: `next-event-prediction--recall-chain-rule`
- 2670: `next-event-prediction--transfer-tokenisation-design`
- 2676: `next-event-prediction--apply-rollouts-needed`
- 2677: `next-event-prediction--apply-kv-cache`
- 2683: `next-event-prediction--pw-precise-but-biased`
- 2684: `next-event-prediction--apply-per-token-nll`
- 2685: `next-event-prediction--pw-odds-recalibration`
- 2688: `next-event-prediction--apply-seq-nll`
- 2695: `time-to-event-pretraining--explain-informative-censoring`
- 2699: `time-to-event-pretraining--apply-param-ratio`
- 2701: `time-to-event-pretraining--apply-pwe-event-loglik`
- 2709: `time-to-event-pretraining--apply-three-piece-loglik`
- 2711: `time-to-event-pretraining--apply-c-index`
- 2714: `time-to-event-pretraining--apply-const-survival`
- 2716: `time-to-event-pretraining--apply-hazard-exp`
- 2718: `time-to-event-pretraining--apply-projection-params`
- 2723: `time-to-event-pretraining--pw-hospice-censoring`
- 2724: `time-to-event-pretraining--apply-hazard-dot`
- 2728: `time-to-event-pretraining--pw-labels-from-record`
- 2734: `vae--apply-latent-dim-choice`
- 2745: `variational-inference-vaes--x4-apply-elbo`
- 2748: `variational-inference-vaes--pw-mean-kl-hides`
- 2751: `variational-inference-vaes--a1`
- 2753: `variational-inference-vaes--x4-explain-collapse`
- 2754: `variational-inference-vaes--x-transfer-posterior-collapse`
- 2761: `vae--apply-reparameterization`
- 2762: `variational-inference-vaes--r2`
- 2763: `variational-inference-vaes--s60-transfer-collapse`
- 2764: `variational-inference-vaes--pw-linear-vae-posterior`
- 2767: `variational-inference-vaes--s60-apply-elbo`
- 2770: `vae--explain-posterior-collapse`
- 2780: `vae--recall-generalisation`

## Before this goes live

Deploy, then run `supabase/migrations/0024_relabel_other_courses.sql`, which now includes these level changes. It touches no student progress.
