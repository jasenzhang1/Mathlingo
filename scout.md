# Question scout

Finds quant interview question sites, lets a developer certify them, and imports the questions
of certified sites into the [interview databank](interview.md).

1. **Scout, weekly.** A scheduled Claude Code session searches the web and social media, opens
   what it finds, and describes each new site: what it holds, how much is open to read, what
   its terms say, and whether it looks valid.
2. **Certify.** A developer goes through the list at `/dev/scout` and certifies or rejects each
   site, with an optional note for the importer (“probability only”). A verdict can be undone.
   A rejected site is never proposed again.
3. **Import, daily.** A second scheduled session takes the oldest certified site and works
   through up to 15 new questions a run, using the `add-interview-question` skill: check for
   duplicates, solve, check the answer a second way, tag, and write the solution. It stops at
   once when no site is waiting.
4. **Build around them.** Where a scenario lacks a lead-in or a follow-up, the importer writes
   one as a draft and arranges a mock-interview chain.
5. **Review.** Imports collect on the `scout/import` branch. `/dev/scout` links to the
   comparison with `main`, where a developer opens the pull request and merges it.

The instructions both agents follow are in
[`.claude/skills/scout-question-sites`](.claude/skills/scout-question-sites/SKILL.md).

## What it will not do

- **Import without a verdict.** The ledger script refuses sites that are not certified.
- **Go behind a login or paywall.** It reads only what a signed-out visitor sees.
- **Copy.** It takes the mathematical problem, then writes its own wording, solution and hints,
  and names the site in `source`.
- **Import against a site's terms.** If the terms forbid copying or automated access, or
  robots.txt closes the site to Claude, a certified site is marked *Blocked*, unless the
  developer's note says the owner gave permission.

## Limits

- **Instagram and TikTok** show little without signing in, so the scout works from search
  results: it picks up the account, then looks for the website behind it.
- **Network access.** The agents can open only hosts on their environment's allowlist. A site on
  a new host is described from search results and marked as not opened, until the host is added.

## State

Plain JSON in `scout/`, on the `question-scout` branch, so that a new find or a verdict needs no
merge or deploy. The copy on `main` is the starting point and is used only until that branch
exists. The repo is public, so these files are too.

| File | Written by | Holds |
|---|---|---|
| `scout/sources.json` | the agents | sites found, scouting runs, import progress |
| `scout/verdicts.json` | `/dev/scout` | what was certified or rejected, and notes |
| `scout/imports/<site>.json` | the importer | every question checked: added, duplicate or skipped |

`/dev/scout` reads and writes through the `question-scout` Edge Function
(`supabase/functions/question-scout`), which checks that the caller is a developer. It uses the
same GitHub secrets as `publish-item-edits`.
