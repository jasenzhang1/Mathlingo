## 1 Lesson Page

The fundamental building block of Mathlingo is the lesson. Once the customer gets proficient at the lesson, they are allowed to move onto the next lesson(s).

#### 1.1 Slides

Each lesson page has a quick slidedeck that is created in canva. This serves as the starting point of one's learning on the topic. These slides are man-made.

#### 1.2 Wiki

This page is most similar to a textbook. It gives the formal definitions and has some basic examples to build familiarity with using the concept.

#### 1.3 Conversational Learning

This serves as a "discussion section" for the user. They engage in dialog with their AI instructor, where the student may ask for practice questions, ask for analogies or more nuanced ways to enrich their understanding, or engage in other back-and-forth methods of learning. 

The user may choose to highlight and keep certain output from their interaction here so that they can come back and remember about the notes they took.


#### 1.4 Assessment

This final step checks for understanding. The student will be assessed in multiple ways. First, typical definitions and exact answer questions. Then, open-ended questions about a method and why it works. And finally, a multidisciplinary question that may allude to previous concepts that they should remember. 

Depending on the speed and accuracy of their responses, the AI grader will give them a grade and grades from previous units may also be affected.

See `assessment.md` for the full framework — where problems come from, how open-ended answers are adjudicated, how the EXP bar rises and decays, and how blame flows back to prerequisites. The engine is in `web/src/lib/assessment/`.

## 2 Interview Prep

A separate tab (`/interview`), sold as its own monthly subscription, and not part of the learning path. It is a databank of quant interview questions, labelled by **section** (technique) and **family** (scenario). Candidates take **mock interviews**: chains of questions on one scenario that get harder as they go, timed and graded. They can also **train** one technique. Speed and accuracy move per-technique interview skill bars, which are completely separate from lesson proficiency.

The questions live in `web/src/data/interview/`, and developers curate the mock-interview chains at `/dev/bundles`. See `interview.md`.

## 3 Feedback bubble

Signed-in students see a feedback bubble in the bottom-right corner of every page. When they open it, it records where they are and what they see: the route, the text in the viewport, what they have typed or selected, any open dialog, recent errors, the pages they came from, and a screenshot, which they can leave out. Developers read and resolve reports at `/dev/feedback`. The code is in `web/src/components/FeedbackBubble.tsx` and `web/src/lib/feedback/siteFeedback.ts`, and the table is in migration 0018. A page with a fixed bottom bar marks it `data-bottom-bar` so the bubble sits above it.

## 4 Question scout

A weekly agent looks for quant interview question sites on the web and social media. Developers certify or reject each one at `/dev/scout`, and a daily agent imports certified sites into the interview databank through the `add-interview-question` skill. See `scout.md`.
