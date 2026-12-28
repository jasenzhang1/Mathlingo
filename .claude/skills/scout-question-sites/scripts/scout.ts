/**
 * Reads and writes the scout's state (`scout/` on the `question-scout` branch).
 * Run from `web/`, with --dir pointing at the `scout` folder of that branch's
 * worktree:
 *
 *   npx tsx ../.claude/skills/scout-question-sites/scripts/scout.ts --dir <scout dir> <command>
 *
 *   known                      every site already listed, with its verdict
 *   add <file.json>            add or refresh sites (an array of sources)
 *   run "<note>" [id,id,…]     record a scouting run and the ids it found
 *   queue                      certified sites still to import, oldest verdict first
 *   log <id> <file.json>       record what became of questions (an array of entries)
 *   status <id> <running|done|blocked> ["<note>"]
 *   seen <id>                  the questions already recorded for a site
 *   check                      validate everything
 *
 * A ledger entry is { ref, title, outcome, iq?, why? }: `ref` identifies the
 * question on its site (URL or number), `outcome` is added | duplicate |
 * skipped, and `iq` is the question in our bank (required unless skipped).
 * Never writes verdicts.json: only the developer does, through /dev/scout.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { ScoutImport, ScoutRun, ScoutSource, ScoutVerdict } from "../../../../web/src/lib/dev/questionScout";

interface Entry {
  ref: string;
  title: string;
  outcome: "added" | "duplicate" | "skipped";
  iq?: string;
  why?: string;
}

const argv = process.argv.slice(2);
const at = argv.indexOf("--dir");
if (at < 0 || !argv[at + 1]) fail("--dir <scout dir> is required");
const dir = argv[at + 1];
argv.splice(at, 2);
const [command, ...args] = argv;

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}
const read = <T>(path: string, empty: T): T => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : empty);
const write = (path: string, x: unknown) => writeFileSync(path, JSON.stringify(x, null, 1) + "\n");

const sourcesPath = join(dir, "sources.json");
const file = read<{ runs: ScoutRun[]; sources: ScoutSource[] }>(sourcesPath, { runs: [], sources: [] });
const { verdicts } = read<{ verdicts: Record<string, ScoutVerdict> }>(join(dir, "verdicts.json"), { verdicts: {} });
const ledgerPath = (id: string) => join(dir, "imports", `${id}.json`);
const ledger = (id: string) => read<Entry[]>(ledgerPath(id), []);
const save = () => write(sourcesPath, file);

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "").toLowerCase();
const today = () => new Date().toISOString().slice(0, 10);
const find = (id: string | undefined): ScoutSource => file.sources.find((s) => s.id === id) ?? fail(`no source "${id}"`);

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const isTexts = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);
const isWeb = (v: unknown) => isText(v) && /^https?:\/\/[^\s]+$/.test(v) && URL.canParse(v);

function problems(s: ScoutSource): string[] {
  const bad: string[] = [];
  const need = (ok: boolean, what: string) => ok || bad.push(`${s.id ?? "?"}: ${what}`);
  need(isText(s.id) && /^[a-z0-9-]+$/.test(s.id), "id must be a lowercase slug");
  for (const k of ["name", "summary", "reason", "firstSeen", "lastChecked"] as const) need(isText(s[k]), `${k} is missing`);
  need(isWeb(s.url), "url must be http(s)");
  need(Array.isArray(s.foundVia) && s.foundVia.length > 0 && s.foundVia.every((f) => isText(f.platform) && isText(f.label) && (f.url === null || isWeb(f.url))), "foundVia needs {platform, label, url}");
  need(["open", "partial", "account", "paid", "unknown"].includes(s.access), "unknown access value");
  need(s.questionCount === null || (Number.isInteger(s.questionCount) && s.questionCount >= 0), "questionCount must be a whole number or null");
  need(isTexts(s.topics) && isTexts(s.concerns), "topics and concerns must be lists of text");
  need(!!s.terms && isText(s.terms.note) && (s.terms.url === null || isWeb(s.terms.url)), "terms needs {url, note}");
  need(["certify", "reject", "unsure"].includes(s.recommendation), "unknown recommendation");
  need(typeof s.visited === "boolean", "visited must be true or false");
  return bad;
}

function entryProblems(id: string, entries: Entry[]): string[] {
  const bad: string[] = [];
  const refs = new Set<string>();
  for (const e of entries) {
    const where = `${id} ${e.ref}`;
    if (!isText(e.ref) || !isText(e.title)) bad.push(`${where}: ref and title are required`);
    if (!["added", "duplicate", "skipped"].includes(e.outcome)) bad.push(`${where}: unknown outcome ${e.outcome}`);
    if (e.outcome === "skipped" ? !isText(e.why) : !/^iq-\d+$/.test(e.iq ?? "")) bad.push(`${where}: ${e.outcome} needs ${e.outcome === "skipped" ? "why" : "iq"}`);
    if (refs.has(e.ref)) bad.push(`${where}: listed twice`);
    refs.add(e.ref);
  }
  return bad;
}

function setImport(s: ScoutSource, status: ScoutImport["status"], note?: string) {
  const entries = ledger(s.id);
  const n = (o: Entry["outcome"]) => entries.filter((e) => e.outcome === o).length;
  s.import = { status, found: entries.length, added: n("added"), duplicate: n("duplicate"), skipped: n("skipped"), ...(note ? { note } : {}) };
}

const requireCertified = (id: string) => {
  if (verdicts[id]?.status !== "certified") fail(`"${id}" is not certified, so nothing may be imported from it`);
};
const stopOn = (bad: string[]) => {
  if (bad.length) fail(`nothing written\n  ${bad.join("\n  ")}`);
};

switch (command) {
  case "known":
    for (const s of file.sources) console.log(`${s.id}\t${s.url}\t${verdicts[s.id]?.status ?? "to review"}\t${s.import?.status ?? "-"}`);
    break;

  case "add": {
    const incoming = JSON.parse(readFileSync(args[0], "utf8")) as ScoutSource[];
    const lines: string[] = [];
    for (const raw of incoming) {
      const s = { ...raw, lastChecked: today() };
      if (!isWeb(s.url)) fail(`${s.id}: url must be http(s)`);
      // Match on id or host, so a renamed find can't bring back a rejected site.
      const i = file.sources.findIndex((x) => x.id === s.id || host(x.url) === host(s.url));
      const old = file.sources[i];
      s.firstSeen = old?.firstSeen ?? today();
      if (old) {
        s.id = old.id;
        s.import = old.import;
        s.foundVia = [...old.foundVia, ...s.foundVia.filter((f) => !old.foundVia.some((o) => o.platform === f.platform && o.url === f.url))];
        file.sources[i] = s;
      } else {
        delete s.import;
        file.sources.push(s);
      }
      stopOn(problems(s));
      lines.push(`${old ? "refreshed" : "new"}\t${s.id}`);
    }
    save();
    console.log(lines.join("\n"));
    break;
  }

  case "run": {
    if (!isText(args[0])) fail("a note is required");
    const found = (args[1] ?? "").split(",").filter(Boolean);
    found.forEach(find);
    file.runs.push({ at: new Date().toISOString(), found, note: args[0] });
    save();
    break;
  }

  case "queue": {
    const waiting = file.sources
      .filter((s) => verdicts[s.id]?.status === "certified" && (s.import?.status ?? "running") === "running")
      .sort((a, b) => verdicts[a.id].at.localeCompare(verdicts[b.id].at));
    if (!waiting.length) console.log("nothing to import");
    for (const s of waiting) console.log(`${s.id}\t${s.url}\t${s.import?.found ?? 0} checked\tnote: ${verdicts[s.id].note || "none"}`);
    break;
  }

  case "seen":
    find(args[0]);
    for (const e of ledger(args[0])) console.log(`${e.ref}\t${e.outcome}\t${e.iq ?? e.why}\t${e.title}`);
    break;

  case "log": {
    const s = find(args[0]);
    requireCertified(s.id);
    const incoming = JSON.parse(readFileSync(args[1], "utf8")) as Entry[];
    const merged = [...ledger(s.id), ...incoming];
    stopOn(entryProblems(s.id, merged));
    mkdirSync(join(dir, "imports"), { recursive: true });
    write(ledgerPath(s.id), merged);
    setImport(s, "running", s.import?.note);
    save();
    console.log(`${s.id}: ${JSON.stringify(s.import)}`);
    break;
  }

  case "status": {
    const s = find(args[0]);
    requireCertified(s.id);
    if (!["running", "done", "blocked"].includes(args[1])) fail("status must be running, done or blocked");
    if (args[1] === "blocked" && !isText(args[2])) fail("say why it is blocked");
    setImport(s, args[1] as ScoutImport["status"], args[2]);
    save();
    break;
  }

  case "check": {
    const bad = file.sources.flatMap((s) => [...problems(s), ...entryProblems(s.id, ledger(s.id))]);
    const hosts = file.sources.map((s) => host(s.url));
    hosts.forEach((h, i) => hosts.indexOf(h) !== i && bad.push(`${h} is listed twice`));
    if (bad.length) fail(bad.join("\n  "));
    console.log(`ok: ${file.sources.length} sites, ${file.runs.length} runs`);
    break;
  }

  default:
    fail(`unknown command "${command ?? ""}"; see the top of this file`);
}
