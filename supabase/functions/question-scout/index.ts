import { createClient } from "npm:@supabase/supabase-js@2";
import { json, preflight } from "../_shared/cors.ts";

/**
 * Backs `/dev/scout`: lists the question sites the weekly scout found, and
 * records a developer's verdict on each.
 *
 * The state is plain JSON on the `question-scout` branch, so the scout (a
 * scheduled Claude Code session with git access) and this function share it
 * without a merge or a site deploy per verdict. Each side owns its own file, so
 * they never overwrite each other:
 *
 *   scout/sources.json   written by the agent: sites found, import progress
 *   scout/verdicts.json  written here: what the developer certified or rejected
 *
 * Until that branch exists, both are read from the base branch, and the first
 * verdict creates it.
 *
 * Uses the GITHUB_* secrets already set for `publish-item-edits`.
 */

const GITHUB_API = "https://api.github.com";
const SCOUT_BRANCH = "question-scout";
const IMPORT_BRANCH = "scout/import";
const SOURCES_PATH = "scout/sources.json";
const VERDICTS_PATH = "scout/verdicts.json";

/** Same list as DEV_EMAILS in web/src/lib/dev/devAuth.ts and publish-item-edits. */
const DEFAULT_DEV_EMAILS = "jasenzhang@g.ucla.edu,jasen.zhang.2008@gmail.com";

function allowedEmails(): Set<string> {
  const raw = Deno.env.get("DEV_EMAILS") ?? DEFAULT_DEV_EMAILS;
  return new Set(raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean));
}

interface Verdict {
  status: "certified" | "rejected";
  note: string;
  at: string;
}
interface VerdictsFile {
  verdicts: Record<string, Verdict>;
}
interface SourcesFile {
  runs: unknown[];
  sources: { id: string; [key: string]: unknown }[];
}

const encode = (text: string) => btoa(unescape(encodeURIComponent(text)));
const decode = (text: string) => decodeURIComponent(escape(atob(text.replace(/\n/g, ""))));

Deno.serve(async (req) => {
  const pre = preflight(req);
  if (pre) return pre;
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Not signed in." }, 401);
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceKey) return json({ error: "Server is missing Supabase credentials." }, 500);
  const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data: userData, error: userError } = await admin.auth.getUser(token);
  if (userError || !userData?.user?.email) return json({ error: "Your session has expired. Sign in again." }, 401);
  if (!allowedEmails().has(userData.user.email.toLowerCase())) {
    return json({ error: "Only developers can use the question scout." }, 403);
  }

  let body: { action?: unknown; id?: unknown; status?: unknown; note?: unknown };
  try {
    body = (await req.json()) ?? {};
  } catch {
    return json({ error: "Request body must be valid JSON." }, 400);
  }

  const githubToken = Deno.env.get("GITHUB_TOKEN");
  const owner = Deno.env.get("GITHUB_OWNER");
  const repo = Deno.env.get("GITHUB_REPO");
  if (!githubToken || !owner || !repo) {
    return json({ error: "The scout isn't configured yet: GITHUB_TOKEN, GITHUB_OWNER and GITHUB_REPO must be set." }, 500);
  }
  const baseBranch = Deno.env.get("GITHUB_BASE_BRANCH") || "main";

  const github = (path: string, init: RequestInit = {}) =>
    fetch(`${GITHUB_API}/repos/${owner}/${repo}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
      },
    });

  async function branchExists(branch: string): Promise<boolean> {
    const res = await github(`/git/ref/heads/${branch}`);
    if (res.status === 404) return false;
    if (!res.ok) throw new Error(`Could not read branch "${branch}" (${res.status}).`);
    return true;
  }

  async function readJson<T>(path: string, branch: string, empty: T): Promise<{ value: T; sha?: string }> {
    const res = await github(`/contents/${path}?ref=${branch}`);
    if (res.status === 404) return { value: empty };
    if (!res.ok) throw new Error(`Could not read ${path} (${res.status}).`);
    const data = await res.json();
    return { value: JSON.parse(decode(data.content)) as T, sha: data.sha };
  }

  const noSources: SourcesFile = { runs: [], sources: [] };
  const noVerdicts: VerdictsFile = { verdicts: {} };

  try {
    const hasScoutBranch = await branchExists(SCOUT_BRANCH);
    const branch = hasScoutBranch ? SCOUT_BRANCH : baseBranch;

    if (body.action === "list") {
      const [sources, verdicts, compare] = await Promise.all([
        readJson(SOURCES_PATH, branch, noSources),
        readJson(VERDICTS_PATH, branch, noVerdicts),
        // 404 when nothing has been imported yet; then there is nothing to review.
        github(`/compare/${baseBranch}...${encodeURIComponent(IMPORT_BRANCH)}`),
      ]);
      const ahead = compare.ok ? (((await compare.json()).ahead_by as number) ?? 0) : 0;
      return json({
        runs: sources.value.runs ?? [],
        sources: sources.value.sources ?? [],
        verdicts: verdicts.value.verdicts ?? {},
        importUrl: ahead > 0 ? `https://github.com/${owner}/${repo}/compare/${baseBranch}...${IMPORT_BRANCH}?expand=1` : null,
      });
    }

    if (body.action === "verdict") {
      const { id, status } = body;
      const note = typeof body.note === "string" ? body.note.trim().slice(0, 1000) : "";
      if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id)) return json({ error: "Invalid source id." }, 400);
      if (status !== "certified" && status !== "rejected" && status !== null) {
        return json({ error: "Verdict must be certified, rejected, or null to undo." }, 400);
      }
      const { value: known } = await readJson(SOURCES_PATH, branch, noSources);
      if (!known.sources.some((s) => s.id === id)) return json({ error: `No scouted source "${id}".` }, 404);

      if (!hasScoutBranch) {
        const base = await github(`/git/ref/heads/${baseBranch}`);
        if (!base.ok) throw new Error(`Could not read base branch "${baseBranch}" (${base.status}).`);
        const created = await github("/git/refs", {
          method: "POST",
          body: JSON.stringify({ ref: `refs/heads/${SCOUT_BRANCH}`, sha: (await base.json()).object.sha }),
        });
        // 422: another request created it first, which is just as good.
        if (!created.ok && created.status !== 422) throw new Error(`Could not create ${SCOUT_BRANCH} (${created.status}).`);
      }

      // A push by the agent, or a second click, can move the branch between the
      // read and the write. GitHub answers 409, and re-reading resolves it.
      for (let attempt = 0; attempt < 4; attempt++) {
        const { value, sha } = await readJson(VERDICTS_PATH, SCOUT_BRANCH, noVerdicts);
        const verdicts = { ...(value.verdicts ?? {}) };
        if (status === null) delete verdicts[id];
        else verdicts[id] = { status, note, at: new Date().toISOString() };
        const put = await github(`/contents/${VERDICTS_PATH}`, {
          method: "PUT",
          body: JSON.stringify({
            message: `Scout: ${status ?? "undo verdict on"} ${id}`,
            content: encode(JSON.stringify({ verdicts }, null, 1) + "\n"),
            branch: SCOUT_BRANCH,
            ...(sha ? { sha } : {}),
          }),
        });
        if (put.ok) return json({ verdicts });
        if (put.status !== 409) throw new Error(`Could not save the verdict (${put.status}).`);
      }
      throw new Error("Could not save the verdict: the branch kept changing. Try again.");
    }

    return json({ error: "Unknown action." }, 400);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "The scout request failed." }, 500);
  }
});
