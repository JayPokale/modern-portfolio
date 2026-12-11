import type { Metadata } from "next";
import Nav from "../../components/Nav";
import SiteFooter from "../../components/SiteFooter";
import WorkflowChecker from "../../components/WorkflowChecker";
import { getPosts } from "../../lib/writing";
import { STUDIO_URL, links } from "../../data";

const description =
  "Free n8n workflow checker: paste or drop an exported workflow and find broken node references, API keys typed into nodes, unauthenticated webhooks, steps that never run and silent failures, and make a copy that's safe to share. Runs in your browser; nothing is uploaded.";

export const metadata: Metadata = {
  title: "n8n workflow checker",
  description,
  metadataBase: new URL(STUDIO_URL),
  alternates: { canonical: "/n8n-workflow-checker" },
  openGraph: {
    type: "website",
    url: "/n8n-workflow-checker",
    siteName: "Jay Pokale",
    title: "n8n workflow checker · Jay Pokale",
    description,
    locale: "en_US",
  },
};

const fixHref = `${links.email}?subject=${encodeURIComponent("n8n workflow fix")}`;

const checks = [
  ["Broken references and expressions", "An expression like $('Get customer') still points at a node you renamed or deleted, the most common break after an edit. Also a {{ with no closing }}, or an unclosed bracket or quote inside one."],
  ["Keys typed into nodes", "API keys, bearer tokens and Slack or Discord webhook URLs pasted into a node instead of a credential. They travel with every export and screenshot."],
  ["Webhooks anyone can call", "A Webhook node with no authentication accepts requests from anyone who finds the URL."],
  ["Steps that never run", "Nodes nothing leads into, triggers wired to nothing, and connections to nodes that no longer exist."],
  ["Silent failures", "No error workflow set, so a failed run tells nobody. Also: HTTP calls with no retry, disabled nodes, pinned test data, schedules on the server's time zone."],
  ["Code worth reading", "Code nodes that load modules, read environment variables, run shell commands or make their own network calls. Worth a look before you import someone else's workflow."],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "n8n workflow checker",
  url: `${STUDIO_URL}/n8n-workflow-checker`,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any (runs in the browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description,
};

export default function N8nWorkflowChecker() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav writing={getPosts().length > 0} studio />
      <main className="wrap pt-32 pb-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="mono-label !text-ember">Problem J. · free tool</p>
            <h1 className="display text-[clamp(2.4rem,6vw,4.6rem)] text-bone">n8n workflow checker.</h1>
            <p className="prose-serif text-lg text-dim max-w-[48ch]">
              Paste an exported n8n workflow and get a list of what will break, leak or fail silently, plus a cleaned
              copy that&apos;s safe to share. It reads the JSON only: nothing runs, and nothing leaves your browser.
            </p>
            <p className="quip text-xl">A linter for the workflow you built at 2 a.m.</p>
            <ol className="text-sm text-dim leading-relaxed flex flex-col gap-2 mt-2">
              <li>
                <span className="text-ember font-mono">1</span> In n8n, open the workflow, then ⋯ → <b className="text-bone">Download</b>.
                Or select all nodes (Ctrl+A) and copy them (Ctrl+C).
              </li>
              <li>
                <span className="text-ember font-mono">2</span> Paste or drop it here, then press <b className="text-bone">Check workflow</b>.
              </li>
            </ol>
          </div>
          <div className="lg:col-span-7">
            <WorkflowChecker fixHref={fixHref} />
          </div>
        </div>

        <section className="pt-24">
          <p className="mono-label mb-4">
            <span className="text-ember">01</span> · what it checks
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {checks.map(([title, text]) => (
              <article key={title} className="card p-6 flex flex-col gap-3">
                <h2 className="text-bone font-semibold text-lg">{title}</h2>
                <p className="text-sm text-dim leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <p className="text-sm text-dim mt-8 max-w-[70ch]">
            A static check can&apos;t see what happens at run time, such as an API that changed its response or an
            expired credential. For those, the failed execution&apos;s error message is the clue. The checker&apos;s
            source is in this site&apos;s{" "}
            <a href={`${links.github}/modern-portfolio`} className="link-sweep text-bone hover:text-ember">
              repository
            </a>
            .
          </p>
        </section>

        <section className="pt-20">
          <div className="card p-6 sm:p-10 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <p className="mono-label">
                <span className="text-ember">AC</span> · still failing?
              </p>
              <p className="display text-[clamp(1.5rem,2.6vw,2.1rem)] text-bone">
                I fix n8n workflows, then add an alert so the next failure reaches you.
              </p>
              <p className="prose-serif text-dim">
                Send me the error message and the workflow (keys removed). I&apos;ll reply with the cause and a fixed price.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a href={fixHref} className="btn btn-primary justify-center !py-3.5">
                Email me the error
              </a>
              <a href="/" className="btn btn-ghost justify-center !py-3">
                What else I build
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
