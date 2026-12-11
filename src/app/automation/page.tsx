import type { Metadata } from "next";
import Nav from "../../components/Nav";
import SiteFooter from "../../components/SiteFooter";
import Reveal from "../../components/Reveal";
import { Icon } from "../../components/icons";
import { getPosts } from "../../lib/writing";
import { STUDIO_URL, links } from "../../data";

const description =
  "Fixed-price AI automations for small businesses: lead qualification, support chatbots, document extraction and data feeds, built in n8n, Make, Zapier or Python, tested on your own examples and handed over in your accounts.";

export const metadata: Metadata = {
  title: "AI automation for small businesses",
  description,
  // served as the home page of studio.jaypokale.me (next.config.ts)
  metadataBase: new URL(STUDIO_URL),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Jay Pokale",
    title: "AI automation for small businesses · Jay Pokale",
    description,
    locale: "en_US",
  },
};

const mail = `${links.email}?subject=${encodeURIComponent("Automation idea")}`;
const repo = (name: string) => `${links.github}/${name}`;

/** Each demo is a public repo with its tests and results; `proof` is the measured number from its README. */
const demos = [
  {
    tag: "n8n · AI",
    title: "Lead qualifier",
    fact: "Scores every new enquiry hot, warm, cold or spam, saves it to a sheet or CRM, and posts hot leads to your sales channel with a suggested reply.",
    proof: "11 of 11 test leads labelled correctly, in two clean runs",
    href: repo("n8n-ai-lead-qualifier"),
  },
  {
    tag: "n8n · RAG",
    title: "Support chatbot",
    fact: "Answers customers from your help articles only, shows the article it used, says \"I don't know\" instead of guessing, and hands billing or delivery problems to a person.",
    proof: "21 of 21 test questions passed: answers, hand-offs, unknowns and refusals",
    href: repo("n8n-ai-support-assistant"),
  },
  {
    tag: "n8n · AI agent",
    title: "Booking agent",
    fact: "A website chat that checks which appointments are really free, confirms the details, books only on a clear yes, and hands complaints or health questions to your team.",
    proof: "10 of 10 scripted chats in 3 runs, two customers racing for one slot included",
    href: repo("n8n-ai-booking-agent"),
  },
  {
    tag: "n8n · AI",
    title: "Inbox triage",
    fact: "Reads every email to a shared inbox, labels it by category, urgency and team, and writes a draft reply for a person to send. Urgent mail (safety, legal, chargebacks) reaches the right person in seconds.",
    proof: "20 of 20 test emails handled correctly, in 3 runs, phishing and prompt injection included",
    href: repo("n8n-ai-inbox-triage"),
  },
  {
    tag: "n8n · AI",
    title: "Invoice extraction in n8n",
    fact: "The same invoice job inside n8n: PDF in, every field and line item out, the maths checked by code, and invoices that don't add up flagged to accounts.",
    proof: "362–364 of 364 fields across 5 runs; both problem invoices flagged every time",
    href: repo("n8n-ai-invoice-extractor"),
  },
  {
    tag: "Python · AI",
    title: "Invoice extractor",
    fact: "Turns PDF invoices into checked rows: supplier, dates, totals and line items, with sums verified and anything doubtful flagged for review.",
    proof: "364 of 364 fields correct on the test invoices",
    href: repo("ai-invoice-extractor"),
  },
  {
    tag: "Data feed",
    title: "New-companies feed",
    fact: "A daily list of newly registered UK companies by sector and region, from the official register, de-duplicated and health-checked on every run.",
    proof: "694 new IT companies found in one run, all health checks passed",
    href: repo("uk-new-companies-feed"),
  },
];

const steps = [
  ["Tell me the task", "A few lines by email, or a 15-minute call: what happens today, by hand, and what should happen instead."],
  ["Fixed price, one-page scope", "What it does, what it connects to, how we'll test it, and the price. No hourly meter."],
  ["Built and tested on your examples", "You send 10–20 real examples. You see the results, right and wrong, before you pay for the handover."],
  ["Handed over in your accounts", "It runs in your n8n, Make, Zapier or Google account, with your AI key. You get a one-page guide and an alert if a run ever fails."],
] as const;

const prices = [
  ["Workflow automation", "from $150", "One trigger, a few steps, an AI step and an alert, e.g. lead qualifying or inbox triage."],
  ["AI support chatbot", "from $180", "Trained on your help pages; hands off to a person; every chat logged."],
  ["Document or data extraction", "from $100", "PDFs, emails, forms or web pages into clean rows in a sheet, Airtable or your CRM."],
  ["n8n fix + failure alerts", "from $50", "A broken workflow found, fixed and re-tested, plus an instant alert whenever any workflow fails."],
  ["Run & monitor", "from $50/month", "Daily health check, fixes within 48 hours, small monthly changes and a short report."],
] as const;

const monitors = [
  ["Instant alert", "When any run fails: which workflow, which step, the error, and a link to the run, in Slack or Teams within seconds."],
  ["Daily summary", "Every morning, each workflow's runs from the last 24 hours. It notices silence too: a workflow that stopped running shows up even though nothing failed."],
  ["Weekly check", "Every workflow read for what will break or leak: references to renamed steps, keys typed into nodes, webhooks anyone can call. The same checks as the free n8n workflow checker."],
] as const;

const notes = [
  "Your keys stay in your accounts. You pay the AI and tool usage directly, usually cents per run.",
  "Every build ships with its test results, so you can see what it gets right before relying on it.",
  "I don't scrape behind logins or CAPTCHAs, or collect personal data.",
  "Based in India; available UK afternoons and evenings, and US mornings.",
];

export default function Automation() {
  return (
    <>
      <Nav writing={getPosts().length > 0} studio />
      <main className="wrap pt-32 pb-8">
        {/* hero */}
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mono-label !text-ember mb-3">Problem J. · for hire</p>
            <h1 className="display text-[clamp(2.6rem,7vw,5.5rem)] text-bone">
              AI automation for small businesses.
            </h1>
            <p className="prose-serif text-lg sm:text-xl text-dim mt-6 max-w-[58ch]">
              I build AI workflows in n8n, Make or Zapier, and data pipelines in Python, for the jobs
              your team does by hand every week. Each one is tested on your own examples before you pay
              for it, and it runs in your accounts, not mine.
            </p>
            <p className="quip text-xl sm:text-2xl mt-4">
              Fixed price. Your data, your keys. Tests included.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a href={mail} className="btn btn-primary justify-center !py-3.5 !text-base">
              Email me what you'd automate
            </a>
            <a href="#demos" className="btn btn-ghost justify-center !py-3">
              See what I've built
            </a>
          </div>
        </Reveal>

        {/* demos */}
        <section id="demos" className="pt-24 sm:pt-32">
          <Reveal className="mb-10 sm:mb-12">
            <p className="mono-label mb-4">
              <span className="text-ember">01</span> · what I build
            </p>
            <h2 className="display text-[clamp(2.1rem,5vw,3.6rem)] text-bone">Seven working examples.</h2>
            <p className="prose-serif text-dim mt-4 max-w-[60ch]">
              Each is a public repo with the workflow, the test data and the results, so you can check the
              numbers instead of trusting them.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {demos.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card group h-full flex flex-col gap-4 p-6 sm:p-7"
                >
                  <span className="mono-label">
                    <span className="text-ember">{d.tag}</span>
                  </span>
                  <h3 className="display text-[clamp(1.4rem,2.2vw,1.8rem)] text-bone group-hover:text-ember transition-colors">
                    {d.title}
                  </h3>
                  <p className="text-sm text-dim leading-relaxed">{d.fact}</p>
                  <p className="font-mono text-xs text-bone mt-auto pt-2 flex items-center gap-2">
                    <span className="text-ember">✓</span> {d.proof}
                  </p>
                  <span className="font-mono text-xs text-dim flex items-center gap-1.5">
                    <Icon name="github" className="w-3.5 h-3.5" /> code, tests and results
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* how it works */}
        <section className="pt-24 sm:pt-32">
          <Reveal className="mb-10 sm:mb-12">
            <p className="mono-label mb-4">
              <span className="text-ember">02</span> · how it works
            </p>
            <h2 className="display text-[clamp(2.1rem,5vw,3.6rem)] text-bone">Four steps, no surprises.</h2>
          </Reveal>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.05}>
                <li className="card h-full flex flex-col gap-3 p-6">
                  <span className="font-mono text-sm text-ember">0{i + 1}</span>
                  <h3 className="text-bone font-semibold text-lg">{title}</h3>
                  <p className="text-sm text-dim leading-relaxed">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* prices */}
        <section className="pt-24 sm:pt-32">
          <Reveal className="mb-10 sm:mb-12">
            <p className="mono-label mb-4">
              <span className="text-ember">03</span> · prices
            </p>
            <h2 className="display text-[clamp(2.1rem,5vw,3.6rem)] text-bone">Starting points.</h2>
            <p className="prose-serif text-dim mt-4 max-w-[60ch]">
              The exact price is in the scope, before any work starts. Bigger jobs are split into milestones.
            </p>
            <p className="prose-serif text-dim mt-3 max-w-[60ch]">
              Workflow already built but failing? Try the free{" "}
              <a href="/n8n-workflow-checker" className="link-sweep text-ember hover:text-bone">
                n8n workflow checker
              </a>{" "}
              first.
            </p>
          </Reveal>
          <Reveal>
            <ul className="border-t rule">
              {prices.map(([name, price, text]) => (
                <li key={name} className="border-b rule grid gap-2 sm:grid-cols-12 py-6 sm:items-baseline">
                  <span className="sm:col-span-4 text-bone font-semibold text-lg">{name}</span>
                  <span className="sm:col-span-2 font-mono text-ember">{price}</span>
                  <span className="sm:col-span-6 text-sm text-dim leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {notes.map((n) => (
                <li key={n} className="text-sm text-dim leading-relaxed flex gap-3">
                  <span className="text-ember font-mono">·</span>
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* run & monitor */}
        <section className="pt-24 sm:pt-32">
          <Reveal className="mb-10 sm:mb-12">
            <p className="mono-label mb-4">
              <span className="text-ember">04</span> · after hand-over
            </p>
            <h2 className="display text-[clamp(2.1rem,5vw,3.6rem)] text-bone">Kept running.</h2>
            <p className="prose-serif text-dim mt-4 max-w-[60ch]">
              Automations break quietly: an app changes its API, a schedule stops, a key expires. Run &amp; monitor
              (from $50/month) adds three checks to your n8n, and I fix what they find within 48 hours.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {monitors.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.05}>
                <article className="card h-full flex flex-col gap-3 p-6">
                  <h3 className="text-bone font-semibold text-lg">{title}</h3>
                  <p className="text-sm text-dim leading-relaxed">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* contact */}
        <section className="pt-24 sm:pt-32 pb-16">
          <Reveal>
            <div className="card relative overflow-hidden p-6 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="glow w-[520px] h-[300px] -left-40 -bottom-40" aria-hidden />
              <div className="relative lg:col-span-8 flex flex-col gap-4">
                <p className="mono-label">
                  <span className="text-ember">AC</span> · next step
                </p>
                <p className="display text-[clamp(1.6rem,3vw,2.3rem)] text-bone">
                  Got a task someone does by hand every week?
                </p>
                <p className="prose-serif text-dim">
                  Send me two or three lines about it. I'll reply within a day with whether it can be
                  automated, roughly how, and a price.
                </p>
              </div>
              <div className="relative lg:col-span-4 flex flex-col gap-3">
                <a href={mail} className="btn btn-primary justify-center !py-3.5 !text-base">
                  Email me
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost justify-center !py-3">
                  Or message me on LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
