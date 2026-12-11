// TypeScript port of n8n_lint.py: the same checks and messages, with no I/O, so the
// identical file runs in a browser (studio.jaypokale.me/n8n-workflow-checker) and in Node
// (cli.ts). test_port.py requires identical findings from both versions.

export type Severity = "error" | "warn" | "info";
export type Finding = { code: string; severity: Severity; node: string; message: string };
type Obj = Record<string, unknown>;
type Connection = { node?: string };
export type N8nNode = {
  name?: string;
  type?: string;
  parameters?: Obj | null;
  disabled?: boolean;
  retryOnFail?: boolean;
  onError?: string;
};
export type Workflow = {
  name?: string;
  nodes?: N8nNode[];
  connections?: Record<string, Record<string, (Connection[] | null)[] | null> | null> | null;
  settings?: Obj | null;
  pinData?: Obj | null;
};

const SEVERITY_ORDER: Record<Severity, number> = { error: 0, warn: 1, info: 2 };

const SECRET_PATTERNS: [string, RegExp][] = [
  ["OpenAI/Anthropic key", /\bsk-[A-Za-z0-9_-]{20,}/g],
  ["Slack token", /\bxox[abpr]-[A-Za-z0-9-]{10,}/g],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}/g],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/g],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/g],
  ["bearer token", /\bBearer\s+[A-Za-z0-9._~+/-]{20,}=*/g],
  ["Slack webhook URL", /https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9/]+/g],
  ["Discord webhook URL", /https:\/\/(?:discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+/g],
];
const SECRET_FIELD = /(authorization|api[-_]?key|token|secret|password)/i;
// node references: the dollar-paren, $items and $node forms, with the name in quotes; a name may contain
// an escaped quote. (Examples are kept out of this comment: compiled into a Code node, they'd look like references.)
const NODE_REF = /\$(?:\(\s*|items\(\s*|node\[\s*)(['"])((?:\\.|(?!\1)[^\\])*)\1/g;
const OLD_REF = /\$node\[\s*['"]/;
const RISKY_CODE: Record<string, string> = {
  "require(": "loads Node modules",
  child_process: "can run shell commands",
  "process.env": "reads environment variables (may hold n8n secrets)",
  "eval(": "evaluates strings as code",
  "new Function": "evaluates strings as code",
  "fetch(": "makes network requests",
  XMLHttpRequest: "makes network requests",
  subprocess: "can run shell commands",
  __import__: "loads Python modules dynamically",
  "os.system": "can run shell commands",
};
const CODE_TYPES = new Set(["n8n-nodes-base.code", "n8n-nodes-base.function", "n8n-nodes-base.functionItem"]);

const isObj = (o: unknown): o is Obj => o !== null && typeof o === "object" && !Array.isArray(o);

/** [key, value] for every string inside a JSON value, in the same order as the Python version. */
function strings(obj: unknown, out: [string | null, string][] = []): [string | null, string][] {
  if (isObj(obj)) {
    for (const [k, v] of Object.entries(obj)) {
      strings(v, out);
      if (typeof v === "string") out.push([k, v]);
    }
  } else if (Array.isArray(obj)) {
    for (const v of obj) {
      strings(v, out);
      if (typeof v === "string") out.push([null, v]);
    }
  }
  return out;
}

const PAIRS: Record<string, string> = { "(": ")", "[": "]", "{": "}" };

/** What's wrong with an n8n expression ("=..." with {{ }}), or null. Conservative: an expression
 * containing "/" outside quotes (regex or division) is not judged. */
function expressionProblem(value: string): string | null {
  let i = 1, inExpr = false, quote: string | null = null, stack: string[] = [];
  const n = value.length;
  while (i < n) {
    const c = value[i];
    if (!inExpr) {
      if (value.startsWith("{{", i)) {
        inExpr = true; quote = null; stack = [];
        i += 2;
      } else i += 1;
      continue;
    }
    if (quote) {
      if (c === "\\") { i += 2; continue; }
      if (c === quote) quote = null;
      i += 1;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") quote = c;
    else if (c === "/") return null;
    else if (!stack.length && value.startsWith("}}", i)) { inExpr = false; i += 2; continue; }
    else if (c in PAIRS) stack.push(c);
    else if (c === ")" || c === "]" || c === "}") {
      if (!stack.length) return `an unexpected "${c}"`;
      if (PAIRS[stack[stack.length - 1]] !== c) return `an unclosed "${stack[stack.length - 1]}"`;
      stack.pop();
    }
    i += 1;
  }
  if (inExpr) return quote ? "an unclosed quote" : stack.length ? `an unclosed "${stack[stack.length - 1]}"` : "no closing }}";
  return null;
}

const isLiteralSecret = (v: unknown, minLen = 16): v is string =>
  typeof v === "string" && v.length >= minLen && !v.startsWith("=") && !v.includes("{{") &&
  !["none", "genericcredentialtype", "predefinedcredentialtype"].includes(v.toLowerCase());

function literalSecretPairs(params: unknown): [string, string][] {
  const found: [string, string][] = [];
  const walk = (o: unknown): void => {
    if (isObj(o)) {
      const { name, value } = o;
      if (typeof name === "string" && SECRET_FIELD.test(name) && isLiteralSecret(value, 12)) found.push([name, value]);
      Object.values(o).forEach(walk);
    } else if (Array.isArray(o)) o.forEach(walk);
  };
  walk(params);
  return found;
}

const mask = (s: string) => ([...s].length > 6 ? [...s].slice(0, 6).join("") + "…" : "…");
const isTrigger = (n: N8nNode) => {
  const t = (n.type || "").toLowerCase();
  return t.includes("trigger") || t.endsWith(".webhook");
};

// Python compares str by code point; localeCompare would not
const cmp = (a: string, b: string) => {
  const x = [...a].map((c) => c.codePointAt(0)!), y = [...b].map((c) => c.codePointAt(0)!);
  for (let k = 0; k < Math.min(x.length, y.length); k++) if (x[k] !== y[k]) return x[k] - y[k];
  return x.length - y.length;
};

export function lint(wf: Workflow): Finding[] {
  const nodes = wf.nodes || [];
  const names = new Set(nodes.map((n) => n.name));
  const conns = wf.connections || {};
  const settings = wf.settings || {};
  const out: Finding[] = [];
  const add = (code: string, severity: Severity, node: string, message: string) => out.push({ code, severity, node, message });

  const incomingMain = new Set<string>(), outgoingAny = new Set<string>(), incomingAny = new Set<string>();
  const outTypes = new Map<string, Set<string>>();
  for (const [src, byType] of Object.entries(conns)) {
    if (!names.has(src)) add("dangling-connection", "error", src, "Connection from a node that doesn't exist (renamed or deleted?).");
    for (const [ctype, outputs] of Object.entries(byType || {})) {
      for (const branch of outputs || []) {
        for (const c of branch || []) {
          const dst = String(c.node);
          outgoingAny.add(src);
          if (!outTypes.has(src)) outTypes.set(src, new Set());
          outTypes.get(src)!.add(ctype);
          incomingAny.add(dst);
          if (ctype === "main") incomingMain.add(dst);
          if (!names.has(dst)) add("dangling-connection", "error", src, `Connects to "${dst}", which doesn't exist.`);
        }
      }
    }
  }

  const real = nodes.filter((n) => n.type !== "n8n-nodes-base.stickyNote");
  if (real.length && !real.some(isTrigger))
    add("no-trigger", "warn", "-", "No trigger node, so this workflow only runs by hand or as a sub-workflow without a trigger.");

  for (const n of real) {
    const name = n.name ?? "?", ntype = n.type || "", params: Obj = n.parameters || {};
    const all = strings(params);

    let oldSyntax = false;
    for (const [, s] of all) {
      for (const m of s.matchAll(NODE_REF)) {
        const ref = m[2].replace(/\\(.)/g, "$1");
        if (!names.has(ref)) add("missing-node-ref", "error", name, `Expression refers to node "${ref}", which doesn't exist (renamed?).`);
      }
      oldSyntax = oldSyntax || OLD_REF.test(s);
    }
    if (oldSyntax) add("old-node-syntax", "info", name, "Uses the old $node[…] syntax; the current one is $(…) with the node's name.");

    for (const [, s] of all) {
      if (s.startsWith("=")) {
        const problem = expressionProblem(s);
        if (problem) {
          const cps = [...s];
          const snippet = cps.slice(1, 41).join("") + (cps.length > 41 ? "…" : "");
          add("broken-expression", "error", name, `Expression with ${problem}: ${snippet}`);
        }
      }
    }

    const seen = new Set<string>();
    for (const [, s] of all) {
      for (const [label, pat] of SECRET_PATTERNS) {
        for (const m of s.matchAll(pat)) {
          if (!seen.has(m[0])) {
            seen.add(m[0]);
            add("hardcoded-secret", "warn", name, `Possible ${label} typed into the node (${mask(m[0])}). Move it into a credential.`);
          }
        }
      }
    }
    for (const [key, value] of all) {
      if (key && SECRET_FIELD.test(key) && isLiteralSecret(value) && !seen.has(value)) {
        seen.add(value);
        add("hardcoded-secret", "warn", name, `"${key}" has a literal value (${mask(value)}). Move it into a credential.`);
      }
    }
    for (const [field, value] of literalSecretPairs(params)) {
      if (!seen.has(value)) {
        seen.add(value);
        add("hardcoded-secret", "warn", name, `"${field}" has a literal value (${mask(value)}). Move it into a credential.`);
      }
    }

    if (CODE_TYPES.has(ntype)) {
      const code = Object.values(params).filter((v): v is string => typeof v === "string").join(" ");
      const hits = Object.entries(RISKY_CODE).filter(([k]) => code.includes(k)).map(([k, why]) => `\`${k}\` (${why})`);
      if (hits.length) add("code-review", "warn", name, "Read this code before running the workflow anywhere: " + hits.join("; ") + ".");
    }

    if (ntype === "n8n-nodes-base.webhook" && (params.authentication ?? "none") === "none")
      add("webhook-no-auth", "warn", name, "Webhook accepts calls from anyone who knows the URL. Add header auth or check a shared secret.");
    if (ntype === "n8n-nodes-base.httpRequest" && !n.retryOnFail && !n.onError)
      add("http-no-retry", "info", name, "One timeout or 5xx stops the run. Consider Retry On Fail, or an error output.");
    if (n.disabled) add("disabled-node", "info", name, "Disabled node left in the workflow.");

    const types = outTypes.get(name) || new Set<string>();
    const isSubnode = types.size > 0 && !types.has("main");
    if (isTrigger(n)) {
      if (!outgoingAny.has(name)) add("orphan-node", "warn", name, "Trigger isn't connected to anything, so its runs do nothing.");
    } else if (isSubnode) {
      // an AI model, embedding or memory feeding a root node
    } else if (!incomingAny.has(name) && !outgoingAny.has(name)) {
      add("orphan-node", "warn", name, "Not connected to anything, so it never runs.");
    } else if (!incomingMain.has(name)) {
      add("orphan-node", "warn", name, "Nothing leads into this node, so it never runs.");
    }
  }

  if (wf.pinData && Object.keys(wf.pinData).length)
    add("pinned-data", "info", Object.keys(wf.pinData).join(", "), "Pinned test data: manual runs use it instead of live data.");
  const hasErrorTrigger = nodes.some((n) => n.type === "n8n-nodes-base.errorTrigger");
  if (!hasErrorTrigger && !settings.errorWorkflow)
    add("no-error-workflow", "warn", "-", "No error workflow set, so failures are silent. Set one in Settings → Error workflow, so a failed run alerts you.");
  if (nodes.some((n) => n.type === "n8n-nodes-base.scheduleTrigger") && !settings.timezone)
    add("no-timezone", "info", "-", "Schedule uses the instance's default time zone. Set Settings → Timezone to the client's.");

  // stable sort, like Python's sorted()
  return out
    .map((f, i) => [f, i] as const)
    .sort(([a, i], [b, j]) =>
      SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || cmp(a.node, b.node) || cmp(a.code, b.code) || i - j)
    .map(([f]) => f);
}

const EMAIL = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Copy for sharing (or for agents): secrets, emails, webhook ids, credential ids, pinned data and
 * instance ids removed; optional extra text replacements (e.g. a company name). Mirrors sanitize() in n8n_lint.py. */
export function sanitize(input: Workflow, replacements: [string, string][] = []): Workflow {
  const wf = JSON.parse(JSON.stringify(input)) as Workflow & Obj;
  for (const k of ["pinData", "meta", "id", "shared", "versionId", "tags", "owner"]) delete wf[k];
  const secrets = new Set<string>();
  for (const n of (wf.nodes || []) as (N8nNode & Obj)[]) {
    const params = n.parameters || {};
    for (const [, v] of literalSecretPairs(params)) secrets.add(v);
    for (const [key, v] of strings(params)) if (key && SECRET_FIELD.test(key) && isLiteralSecret(v)) secrets.add(v);
    if ("webhookId" in n) n.webhookId = "redacted-" + (n.name || "hook").replace(/[^A-Za-z0-9_]/g, "").toLowerCase().slice(0, 20);
    for (const cred of Object.values((n.credentials as Obj) || {})) if (isObj(cred)) cred.id = "";
  }
  // longest first, so a secret inside another goes too; ties in code-point order, like Python's sorted()
  const ordered = [...secrets].sort((a, b) => [...b].length - [...a].length || cmp(a, b));
  const clean = (s: string) => {
    for (const v of ordered) s = s.split(v).join("REDACTED");
    for (const [, pat] of SECRET_PATTERNS) s = s.replace(pat, "REDACTED");
    s = s.replace(EMAIL, "user@example.com");
    for (const [from, to] of replacements) if (from) s = s.replace(new RegExp(escapeRegExp(from), "gi"), () => to);
    return s;
  };
  const walk = (o: unknown): unknown =>
    isObj(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, walk(v)]))
    : Array.isArray(o) ? o.map(walk)
    : typeof o === "string" ? clean(o) : o;
  const out = walk(wf) as Workflow & Obj;
  out.connections = Object.fromEntries(Object.entries(out.connections || {}).map(([k, v]) => [clean(k), v])) as Workflow["connections"];
  return out;
}
