# Supabase setup

Two things live here: SQL migrations (run in the dashboard) and Edge Functions
(deployed from your machine).

## 1. Migrations

Run these **in order**, in the Supabase dashboard → SQL Editor → New query →
paste → Run. "Success. No rows returned" is what success looks like.

| File | What it creates |
| --- | --- |
| `migrations/0001_discussion.sql` | `profiles`, `posts`, `comments`, `post_votes` — the forum tab |
| `migrations/0002_proficiency.sql` | `concept_states`, `assessment_responses` — the assessment tab |
| `migrations/0003_response_detail.sql` | rubric breakdown, transcripts, and grader confidence on the review log |
| `migrations/0008_interview.sql` | `interview_subscriptions`, `interview_skills`, `interview_attempts` — the interview prep tab (after `0004`) |
| `migrations/0009_lifetime.sql` | `lifetime_purchases`, and `effective_tier` / `has_interview_access` taught to honour them — the "for life" plans (after `0008`) |
| `migrations/0010_onboarding_avatars.sql` | First-run username choice, profile pictures (`avatars` bucket), and locking the profile columns a user may edit (after `0006`) |
| `migrations/0011_forums.sql` | The Forums tab: interview boards locked to Interview Prep members, comments and votes following their post, `posts_with_stats` respecting RLS (after `0008`) |
| `migrations/0012_enrollments.sql` | `course_enrollments` and the public `course_enrollment_counts()` — the Courses tab (after `0001`) |
| `migrations/0013_item_calibration.sql` | `item_calibration` and `calibrate_item()` — question difficulty that moves with every learner's answers, for lessons and interview prep (after `0001`) |
| `migrations/0014_item_feedback.sql` | `item_feedback` and `is_developer()` — feedback on questions from learners and developers, read at `/dev/questions` (after `0001`) |
| `migrations/0015_social_leaderboards.sql` | Leaderboards (`leaderboard()`), follows, chat requests and direct messages, stored leaderboard achievements, and the `show_on_leaderboards` opt-out (after `0007` and `0014`) |
| `migrations/0016_stored_proficiency.sql` | `concept_states.proficiency`: the number learners see is stored and only answers move it, so engine changes never reset anyone; backfilled from each learner's last logged value; course leaderboard reads it (after `0015`) |
| `migrations/0017_interview_problem_list.sql` | `interview_question_stats()` — the share of students who get each interview question right, the difficulty on the `/interview/problems` list; adds the `problems` attempt mode (after `0008`) |
| `migrations/0018_site_feedback.sql` | `site_feedback` and the private `feedback-screenshots` bucket — the feedback bubble on every page, read at `/dev/feedback` (after `0014`) |

`0002` depends on `0001` (it references `public.profiles`), so don't skip it.

Every table has row-level security on. Forum content is world-readable and
author-writable; proficiency data is readable and writable only by the user it
belongs to.

## 2. Edge Functions

The tutor and the open-response grader both call the Anthropic API. **That API
key must never be in the web app** — anything in `web/src/` ships to the browser
and can be read by anyone who opens devtools. These functions exist so the key
stays server-side.

Until they're deployed, the app degrades honestly rather than silently: the
Tutor tab says the tutor isn't deployed, and written-answer questions in the
Assessment tab report that they can't be scored and record nothing. Numeric and
multiple-choice questions are graded in the browser and work without any of
this.

### Deploy

Supabase does **not** support installing the CLI as a global npm package, so use
`npx` (nothing to install) or a platform package manager:

```bash
npx supabase --version               # any platform
scoop install supabase               # Windows, if you use scoop
brew install supabase/tap/supabase   # macOS / Linux
```

Check the API key before deploying anything that depends on it:

```bash
ANTHROPIC_API_KEY=sk-ant-... ./supabase/test-key.sh
```

That validates the key for free (`GET /v1/models`), then sends one real message
as the exact model the functions use — which is what distinguishes "bad key"
from "valid key, no credit on the account".

Log in once, then deploy from the repo root:

```bash
npx supabase login
ANTHROPIC_API_KEY=sk-ant-... ./supabase/deploy.sh YOUR_PROJECT_REF
```

Your project ref is the subdomain in your project URL: for
`https://abcdefgh.supabase.co`, the ref is `abcdefgh`. Get an API key at
<https://console.anthropic.com/settings/keys>.

Run the deploy script from Git Bash, not PowerShell — `VAR=value cmd` is not
PowerShell syntax. Or do it by hand, which works in any shell:

```bash
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
npx supabase functions deploy tutor
npx supabase functions deploy grade
```

### Optional settings

```bash
# Restrict CORS to your deployed site (defaults to "*")
supabase secrets set ALLOWED_ORIGIN=https://your-site.example

# Override the model (defaults to claude-sonnet-5)
supabase secrets set ANTHROPIC_MODEL=claude-sonnet-5
```

### Checking it worked

```bash
supabase functions list          # both should appear as ACTIVE
supabase functions logs tutor    # errors from the function show up here
```

If the Tutor tab still reports "not deployed", the usual causes are a project
ref pointing at a different project than `web/.env`, or a deploy that failed
partway — `supabase functions list` distinguishes them.

## How the grader scores

The judge does not return a mark. It returns per-rubric-element credit on fixed
anchors — 1.0 fully present and justified, 0.75 correct but thinly justified, 0.5
right idea with the mechanism missing, 0.25 vocabulary without substance, 0
absent — plus one sentence per element saying what earned that credit and what
full credit needed.

The score is computed **in the function, not by the model**: a weighted sum over
elements, then two caps. A `required` element below 0.5 caps the total at 0.5; a
forbidden move committed at 0.5 or more caps it at 0.3. Keeping the arithmetic in
code means models aren't asked to do weighted sums, and a rubric change can be
replayed over the stored response log instead of re-billing every past response.

`web/tools/verifyGrading.ts` (`npm run verify:grading` in `web/`) tests that
arithmetic — including that a strictly better answer can never score lower, which
is the property that makes a spectrum meaningful.

## Billing (Stripe)

Payments use **Stripe Checkout** and the **Customer Portal** — both hosted by
Stripe. Card details are entered on Stripe's domain and never reach this app or
its database, which is what keeps us out of PCI-DSS scope. Nothing here stores a
card number.

### One-time Stripe setup

1. Create an account at <https://dashboard.stripe.com>. Stay in **Test mode**
   (toggle, top right) until you're ready to charge real money.
2. **Products → Add product**, three times:
   Each product gets two prices, a monthly one and a one-time "for life" one:

   | Product | Monthly (recurring) | For life (one-time) |
   |---|---|---|
   | *Graded* | $10 → `STRIPE_PRICE_GRADED` | $100 → `STRIPE_PRICE_GRADED_LIFETIME` |
   | *Tutored* | $20 → `STRIPE_PRICE_TUTORED` | $150 → `STRIPE_PRICE_TUTORED_LIFETIME` |
   | *Interview Prep* | $20 → `STRIPE_PRICE_INTERVIEW` | $100 → `STRIPE_PRICE_INTERVIEW_LIFETIME` |

   - Copy each **price id** (`price_...`).
   - The display prices are `monthly` and `lifetime` in `web/src/lib/billing/tiers.ts`. Keep
     them in step with these prices.
   - Interview Prep is a separate product, not a tier. A customer can hold it alongside a
     learning plan, as a second subscription on the same Stripe customer. The webhook routes it
     to `interview_subscriptions` by price id and never lets it touch `subscriptions.tier`.
   - Lifetime purchases are one-time Checkout payments. The webhook records them in
     `lifetime_purchases` (migration `0009`), and effective access is the better of a lifetime
     purchase and an active subscription.
2b. **Student discount:** create a **Coupon** for **20% off**, with duration **Forever**, so it
   keeps applying to every monthly renewal. Put its id in `STRIPE_STUDENT_COUPON_ID`. Checkout
   applies it automatically for verified students, on both monthly and lifetime purchases. The
   site shows the struck-through price from `STUDENT_DISCOUNT` in `tiers.ts`, so keep it at
   `0.2`.
3. **Developers → API keys** → copy the **Secret key** (`sk_test_...`).
4. **Developers → Webhooks** (Stripe now labels this area *Event destinations*,
   and the button *Add destination* — same feature, renamed). Note the order:
   events are chosen **before** the URL.
   - **Events**: `checkout.session.completed`, `checkout.session.async_payment_succeeded`
     (lifetime purchases paid by a delayed method), `customer.subscription.created`,
     `customer.subscription.updated`, `customer.subscription.deleted`
   - **Events from**: *Your account* (not Connected accounts)
   - **Destination type**: *Webhook endpoint* (not Amazon EventBridge)
   - **URL**: `https://YOUR_PROJECT_REF.supabase.co/functions/v1/stripe-webhook`
   - Create, then reveal and copy the **signing secret** (`whsec_...`).
5. **Settings → Billing → Customer portal** → activate it.

### Deploy with billing

```bash
ANTHROPIC_API_KEY=sk-ant-... \
STRIPE_SECRET_KEY=sk_test_... \
STRIPE_WEBHOOK_SECRET=whsec_... \
STRIPE_PRICE_GRADED=price_... \
STRIPE_PRICE_TUTORED=price_... \
STRIPE_PRICE_INTERVIEW=price_... \
STRIPE_PRICE_GRADED_LIFETIME=price_... \
STRIPE_PRICE_TUTORED_LIFETIME=price_... \
STRIPE_PRICE_INTERVIEW_LIFETIME=price_... \
STRIPE_STUDENT_COUPON_ID=... \
./supabase/deploy.sh YOUR_PROJECT_REF
```

The interview and lifetime prices and the student coupon are optional. Without a price, its
buy button reports that no price is configured. Without the coupon, students pay full price at
checkout even though the site shows them the discount.

Omit the Stripe variables and everything else still deploys; the pricing page
then reports that billing isn't configured.

### Testing without real money

In test mode use card `4242 4242 4242 4242`, any future expiry, any CVC. Card
`4000 0000 0000 9995` is declined, which is worth trying once to see the
`past_due` path. Watch webhook deliveries under **Developers → Webhooks**; a
red delivery there is why a subscription didn't apply.

### Why the webhook is the only writer

`subscriptions` has a read policy for the owning user and **no write policy at
all**. Entitlement is money, so the sole writer is the webhook, running with the
service role. If users could write that table, a single PostgREST call would
grant a paid tier. The tier is re-checked server-side inside `grade`, `tutor`,
and `transcribe` before any paid work happens — the UI gate is only courtesy.

## Cost note

Both functions bill per call to your Anthropic account. The grader runs once per
written answer; the tutor once per message. Neither is called for numeric or
multiple-choice questions.

## Publishing question edits from `/dev/questions`

The developer view at `/dev/questions` (restricted to the emails in
`web/src/lib/dev/devAuth.ts`) lets you edit or author assessment items in the
browser and open a pull request with those changes, without touching a
terminal. It works by writing to `web/src/data/devOverrides.json`, which
`loadItemBank` merges on top of the hand-authored item banks — so a merged PR
takes effect for every visitor on the next deploy.

It's a PR, not a direct push to `main`, on purpose: a bad edit here ships
wrong questions to every learner, and a review click is cheap insurance.

### One-time setup

1. Create a **fine-grained GitHub personal access token**
   (<https://github.com/settings/personal-access-tokens/new>) scoped to just
   this repository, with **Contents: Read and write** and **Pull requests:
   Read and write** permissions. Nothing else.
2. Deploy the function with that token:

   ```bash
   GITHUB_TOKEN=github_pat_... GITHUB_OWNER=your-github-username GITHUB_REPO=Mathlingo \
     ./supabase/deploy.sh YOUR_PROJECT_REF publish-item-edits
   ```

   Optionally set `DEV_EMAILS=alice@example.com,bob@example.com` in the same
   command to allow more editors than the single address the client-side page
   defaults to — add those same emails to `DEV_EMAILS` in
   `web/src/lib/dev/devAuth.ts` too, or they'll be blocked by the page itself
   before ever reaching the function.

3. If your default branch isn't `main`, also set
   `supabase secrets set GITHUB_BASE_BRANCH=your-branch`.

### Using it

Open `/dev/questions`, edit or add items as usual, then click **Publish to
GitHub**. That opens a PR titled "Question bank: N item(s) from the dev
editor" — review the diff on GitHub like any other PR, and merge it once it
looks right. The edited items keep showing in your own browser immediately
(from local storage) whether or not the PR has merged yet; everyone else sees
the change once it's merged and the site is redeployed.

The server re-checks the caller's email against `DEV_EMAILS` before touching
GitHub — the page's own allowlist only hides the button, so this is the real
gate.

## Certifying question sites at `/dev/scout`

The `question-scout` function reads and writes the scout's state on the repo's
`question-scout` branch. It uses the `GITHUB_*` secrets set above and needs no migration:

```bash
./supabase/deploy.sh YOUR_PROJECT_REF question-scout
```

See `scout.md` for how the scout works.
