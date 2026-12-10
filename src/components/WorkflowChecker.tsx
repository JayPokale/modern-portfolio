"use client";

import { useState } from "react";
import { lint, sanitize, type Finding, type Workflow } from "../lib/n8n-lint";

type Result = { name: string; nodes: number; findings: Finding[]; skippedSettings: boolean };

// Checks that need the workflow's settings, which nodes copied from the editor don't carry
const SETTINGS_CHECKS = new Set(["no-error-workflow", "no-timezone"]);

// A small broken workflow: a renamed node, a typed-in token, a webhook without auth, a stray node
const EXAMPLE = {
  name: "Example: orders to Slack",
  settings: {},
  nodes: [
    { name: "New order", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [0, 0], parameters: { path: "orders", httpMethod: "POST" } },
    {
      name: "Get customer", type: "n8n-nodes-base.httpRequest", typeVersion: 4.2, position: [220, 0],
      parameters: {
        url: "={{ 'https://api.example.com/customers/' + $json.body.customer_id }}",
        sendHeaders: true,
        headerParameters: { parameters: [{ name: "Authorization", value: "Bearer EXAMPLE-not-a-real-token-0000" }] },
      },
    },
    {
      name: "Format message", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [440, 0],
      parameters: { assignments: { assignments: [{ name: "text", type: "string", value: "=New order from {{ $('Get customers').item.json.name }}" }] } },
    },
    { name: "Post to Slack", type: "n8n-nodes-base.slack", typeVersion: 2.3, position: [660, 0], parameters: { text: "={{ $json.text }}" } },
    { name: "Old test step", type: "n8n-nodes-base.noOp", typeVersion: 1, position: [440, 200], parameters: {} },
  ],
  connections: {
    "New order": { main: [[{ node: "Get customer", type: "main", index: 0 }]] },
    "Get customer": { main: [[{ node: "Format message", type: "main", index: 0 }]] },
    "Format message": { main: [[{ node: "Post to Slack", type: "main", index: 0 }]] },
  },
};

const tone: Record<Finding["severity"], string> = {
  error: "text-ember border-ember",
  warn: "text-bone border-faint",
  info: "text-dim border-faint",
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function check(data: unknown): Result[] {
  const list = (Array.isArray(data) ? data : [data]) as Workflow[];
  if (!list.length || !list.every((w) => w && Array.isArray(w.nodes)))
    throw new Error("That JSON isn't an n8n workflow: there's no \"nodes\" list.");
  return list.map((wf) => {
    const skippedSettings = wf.settings === undefined;
    const findings = lint(wf).filter((f) => !(skippedSettings && SETTINGS_CHECKS.has(f.code)));
    return { name: wf.name || "Pasted nodes", nodes: wf.nodes!.length, findings, skippedSettings };
  });
}

const WorkflowChecker = ({ fixHref }: { fixHref: string }) => {
  const [text, setText] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<unknown>(null);
  const [copied, setCopied] = useState(false);

  const run = (t: string) => {
    setText(t);
    try {
      const data: unknown = JSON.parse(t);
      setResults(check(data));
      setParsed(data);
      setCopied(false);
      setError(null);
    } catch (e) {
      setResults(null);
      setParsed(null);
      setError(e instanceof SyntaxError ? "That isn't valid JSON. Paste the whole workflow file, or the copied nodes." : (e as Error).message);
    }
  };
  const readFile = (f?: File) => f && f.text().then(run);
  // Editing after a check clears the results, so the cleaned copy always matches what was checked
  const edit = (t: string) => {
    setText(t);
    if (results || error) {
      setResults(null);
      setParsed(null);
      setError(null);
    }
  };

  // The cleaned copy is made here in the browser, like the check itself
  const cleanedJson = () => {
    const list = (Array.isArray(parsed) ? parsed : [parsed]) as Workflow[];
    const cleaned = list.map((w) => sanitize(w));
    return JSON.stringify(Array.isArray(parsed) ? cleaned : cleaned[0], null, 2);
  };
  const copyCleaned = () =>
    (navigator.clipboard?.writeText(cleanedJson()) ?? Promise.reject()).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      },
      () => setError("Your browser blocked copying here. Use \"Download cleaned copy\" instead."),
    );
  const downloadCleaned = () => {
    const name = (results?.[0]?.name || "workflow").replace(/[^A-Za-z0-9_-]+/g, "-").toLowerCase();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([cleanedJson()], { type: "application/json" }));
    a.download = `${name}-cleaned.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000); // revoking at once can cancel the download in some browsers
  };

  return (
    <div className="flex flex-col gap-6">
      <label className="flex flex-col gap-3">
        <span className="mono-label">Workflow JSON</span>
        <textarea
          value={text}
          onChange={(e) => edit(e.target.value)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) readFile(file);
            else run(e.dataTransfer.getData("text"));
          }}
          spellCheck={false}
          placeholder="Paste here, or drop the .json file you downloaded from n8n"
          className="card w-full h-56 p-4 font-mono text-xs text-bone bg-transparent resize-y focus:outline-none focus:border-ember"
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => run(text)} disabled={!text.trim()} className="btn btn-primary disabled:opacity-50">
          Check workflow
        </button>
        <label className="btn btn-ghost cursor-pointer">
          Open a .json file
          <input type="file" accept=".json,application/json" className="sr-only" onChange={(e) => {
              readFile(e.target.files?.[0]);
              e.target.value = ""; // so choosing the same file again still triggers a check
            }} />
        </label>
        <button type="button" onClick={() => run(JSON.stringify(EXAMPLE, null, 2))} className="link-sweep text-sm text-dim hover:text-bone">
          Try a broken example
        </button>
      </div>

      {error && <p className="text-ember text-sm">{error}</p>}

      {results?.map((r, i) => {
        const count = (s: Finding["severity"]) => r.findings.filter((f) => f.severity === s).length;
        return (
          <section key={i} aria-live="polite" className="flex flex-col gap-4 pt-4">
            <p className="text-bone">
              <span className="font-semibold">{r.name}</span>
              <span className="text-dim">
                {" "}· {plural(r.nodes, "node")} · {plural(count("error"), "error")}, {plural(count("warn"), "warning")},{" "}
                {plural(count("info"), "note")}
              </span>
            </p>
            {r.findings.length === 0 ? (
              <p className="text-dim text-sm">
                No problems found. A static check can&apos;t see what happens at run time (API responses, expired
                credentials), so if it still fails, the failed run&apos;s error message is the next clue.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {r.findings.map((f, j) => (
                  <li key={j} className="card p-4 flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <span className={`font-mono text-[0.7rem] uppercase tracking-wider border rounded-md px-2 py-0.5 self-start ${tone[f.severity]}`}>
                      {f.severity}
                    </span>
                    <span className="flex flex-col gap-1 min-w-0">
                      <span className="text-sm text-bone break-words">
                        {f.node !== "-" && <span className="font-semibold">{f.node}: </span>}
                        {f.message}
                      </span>
                      <span className="font-mono text-[0.7rem] text-dim">{f.code}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {r.skippedSettings && (
              <p className="text-dim text-xs">
                Copied nodes don&apos;t include the workflow&apos;s settings, so the error-workflow and time-zone checks were
                skipped. Download the workflow (⋯ → Download) to include them.
              </p>
            )}
          </section>
        );
      })}

      {results && (
        <div className="card p-5 flex flex-col gap-3">
          <p className="text-sm text-bone font-semibold">Sharing this workflow in a forum or with a freelancer?</p>
          <p className="text-sm text-dim leading-relaxed">
            Get a copy with typed-in keys, webhook URLs, email addresses, webhook and credential IDs and pinned data removed.
            Business and people&apos;s names can&apos;t be spotted automatically, so check those yourself.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={copyCleaned} className="btn btn-ghost !py-2 !text-sm">
              {copied ? "Copied" : "Copy cleaned JSON"}
            </button>
            <button type="button" onClick={downloadCleaned} className="btn btn-ghost !py-2 !text-sm">
              Download cleaned copy
            </button>
          </div>
        </div>
      )}

      {results && (
        <p className="text-sm text-dim">
          Want it fixed, with an alert the next time it fails?{" "}
          <a href={fixHref} className="link-sweep text-ember hover:text-bone">
            Send me the error
          </a>
          .
        </p>
      )}
    </div>
  );
};

export default WorkflowChecker;
