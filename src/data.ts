import type { CodeforcesStats, LeetCodeStats } from "./lib/stats";

export const SITE_URL = "https://jaypokale.me";
// the services side (automation page + free n8n checker): same Vercel project, routed by host in next.config.ts
export const STUDIO_URL = "https://studio.jaypokale.me";

export const links = {
  github: "https://github.com/JayPokale",
  linkedin: "https://www.linkedin.com/in/JayPokale",
  twitter: "https://x.com/JayPokale35",
  leetcode: "https://leetcode.com/u/jaypokale",
  codeforces: "https://codeforces.com/profile/rdx_panther",
  instagram: "https://www.instagram.com/jaypokale.dev/",
  facebook: "https://www.facebook.com/jay.pokale.35",
  devto: "https://dev.to/jaypokale",
  email: "mailto:jay.pokale.35@gmail.com",
  dare2solve: "https://dare2solve.jaypokale.me",
};

const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

/** The four stat cards. The numbers arrive live (see lib/stats); the jokes don't. */
export const observations = (lc: LeetCodeStats, cf: CodeforcesStats) => [
  {
    id: "01",
    figure: lc.peak,
    suffix: "",
    label: "LeetCode peak",
    fact: `${lc.badge} · top ${lc.topPercent}% worldwide`,
    quip: "The Easy ones were for morale.",
    href: links.leetcode,
  },
  {
    id: "02",
    figure: cf.rating,
    suffix: "",
    label: "Codeforces",
    fact: `${titleCase(cf.rank)} · rdx_panther`,
    quip:
      cf.rating === 1799
        ? "One point short of 1800. Too specific to be made up."
        : "The account is new. The grudge against hard problems is not.",
    href: links.codeforces,
  },
  {
    id: "03",
    figure: 20,
    suffix: "k+",
    label: "Dare2Solve members",
    fact: "the math community I founded",
    quip: "Told math was scary. Showed up anyway.",
    href: links.dare2solve,
  },
  {
    id: "04",
    figure: 3,
    suffix: "",
    label: "Theses in progress",
    fact: "IIT Hyderabad",
    quip: "Most people write one. Sleep has filed a complaint.",
    href: "#lab",
  },
];

/** The one with the stars. Count is fetched live; this is the fallback. */
export const flagship = {
  repo: "JayPokale/Chisle",
  title: "Chisle",
  stars: 1162,
  href: "https://github.com/JayPokale/Chisle",
  site: "https://chisle.jaypokale.me",
  install: "npx chisle",
  fact: "Makes AI coding agents talk less, build less, read less and say more: answers 45% shorter, oversized tool output cut 48%, and 156 of 156 graded answers still correct. Thirteen agents, zero dependencies.",
  quip: "Like a senior dev who bills by the syllable.",
  roast:
    "The only tool in its class that publishes the benchmarks it loses. Terrible growth strategy. Weirdly effective.",
};

/** `fact` is the plain claim, set small; `quip` is the punchline, set loudest. */
export type Item = {
  title: string;
  tag?: string;
  fact?: string;
  quip: string;
  href?: string;
  /** my GitHub repository name, for live stars */
  repo?: string;
  lang?: string;
  /** upstream: GitHub owners whose merged PRs count toward this entry */
  owners?: string[];
};

/** The second flagship: younger, fewer stars, same attitude. */
export const farmout = {
  repo: "farmout",
  title: "farmout",
  href: "https://github.com/JayPokale/farmout",
  site: "https://farmout.jaypokale.me",
  install: "pipx install git+https://github.com/JayPokale/farmout",
  lang: "Python",
  fact: "Hands long reads and reviews to the other AI subscriptions you already pay for (Codex, Gemini, GitHub Copilot, a second Claude), and moves the task on when one hits its limit. CLI, MCP server and Claude Code plugin; standard-library Python, zero dependencies.",
  quip: "I pay for five AI subscriptions. Now they all report to Claude.",
};

export const ownRepos: Item[] = [
  {
    title: "git séance",
    tag: "GraphRAG",
    lang: "Python",
    repo: "git-seance",
    fact: "ask a dead repo why it did what it did; every claim cites an issue or commit",
    quip: "Necromancy, but with citations. The code deletes any the model makes up.",
    href: "https://github.com/JayPokale/git-seance",
  },
  {
    title: "typed-numarray",
    tag: "npm",
    lang: "JavaScript",
    repo: "typed-numarray",
    fact: "dynamic typed arrays for JavaScript",
    quip: "Published in 2023, still working. In npm years, that's retirement age.",
    href: "https://www.npmjs.com/package/typed-numarray",
  },
  {
    title: "competitive",
    tag: "JS",
    lang: "JavaScript",
    repo: "competitive",
    fact: "the STL JavaScript never shipped",
    quip: "Competitive programming in JavaScript was a choice. My rating stands by it.",
    href: "https://github.com/JayPokale/competitive",
  },
];

/** GitHub search for my merged pull requests in these organisations. */
const prSearch = (...owners: string[]) =>
  `https://github.com/search?type=pullrequests&q=${encodeURIComponent(
    `is:pr is:merged author:JayPokale ${owners.map((o) => `org:${o}`).join(" ")}`,
  )}`;

/** Every merged / open pull request of mine outside my own repositories. */
export const prLinks = {
  merged: `https://github.com/search?type=pullrequests&q=${encodeURIComponent("is:pr is:merged author:JayPokale -user:JayPokale")}`,
  open: `https://github.com/search?type=pullrequests&q=${encodeURIComponent("is:pr is:open author:JayPokale -user:JayPokale")}`,
};

export const upstream: Item[] = [
  {
    title: "ClickHouse",
    tag: "30 merged",
    owners: ["ClickHouse"],
    fact: "Parquet, Arrow and GeoParquet readers, format detection, a Geometry crash, docs examples that now run; plus a keyboard-accessible SplitButton in click-ui",
    quip: "A database that does a billion rows a second. I fixed the ones it misread.",
    href: prSearch("ClickHouse"),
  },
  {
    title: "roadmap.sh",
    tag: "10 merged",
    owners: ["nilbuild"],
    fact: "168 dead links and 24 vanished YouTube videos removed across 40-odd roadmaps; first resources for 51 DSA and C++ topics",
    quip: "The most-starred repo I've improved, mostly by deleting things. Senior engineer behaviour.",
    href: prSearch("nilbuild"),
  },
  {
    title: "LanceDB",
    tag: "4 merged",
    owners: ["lancedb", "lance-format"],
    fact: "pydantic Literal/time/timedelta fields, FTS scores kept through RRF and MRR rerankers",
    quip: "Retrieval is my thesis. Fixing someone else's reranker was field work.",
    href: prSearch("lancedb", "lance-format"),
  },
  {
    title: "Interledger",
    tag: "11 merged",
    owners: ["interledger", "WICG"],
    fact: "Rhyza Admin API endpoints, Open Payments grant spec, Web Monetization extension and standard",
    quip: "Contributed to the future of payments. Still paid nothing. Very on brand.",
    href: prSearch("interledger", "WICG"),
  },
  {
    title: "Pydantic Logfire",
    tag: "1 merged",
    owners: ["pydantic"],
    fact: "logging handler reports bad log calls instead of raising, with arguments scrubbed",
    quip: "Your logger no longer crashes your app. It also no longer prints your password.",
    href: prSearch("pydantic"),
  },
  {
    title: "Temporal",
    tag: "1 merged",
    owners: ["temporalio"],
    fact: "Python SDK: unset retry delay deserializes to None",
    quip: "Durable execution, now durably correct about nothing.",
    href: prSearch("temporalio"),
  },
  {
    title: "Ballerina",
    tag: "4 merged",
    owners: ["ballerina-platform"],
    fact: "layout shifts fixed, a 404ing certificate link revived",
    quip: "My React, their standards. Everyone survived review.",
    href: prSearch("ballerina-platform"),
  },
  {
    title: "token-harness leaderboard",
    tag: "open",
    fact: "entered Chisle into someone else's benchmark",
    quip: "Zero dependencies. Infinite confidence.",
    href: "https://github.com/pi-infected/token-harness-optimizer-leaderboard/pull/1",
  },
  {
    title: "Hacktoberfest ’22",
    tag: "6 merged",
    fact: "burger menus, overflow bugs, a digital clock",
    quip: "The motive was the T-shirt. The fixes were real.",
  },
];

/** Upstream PRs that were closed without merging. */
export const graveyard = ["stdlib-js", "p5.js", "open-sauced", "appwrite", "ballerina-lang"];

/** One-off merges into big projects. Stars are a snapshot (2026-11-30), not live. */
export const alsoMergedInto: { repo: string; stars: number }[] = [
  { repo: "openclaw/openclaw", stars: 395_450 },
  { repo: "avelino/awesome-go", stars: 196_778 },
  { repo: "ultraworkers/claw-code", stars: 194_699 },
  { repo: "ohmyzsh/ohmyzsh", stars: 190_914 },
  { repo: "nextlevelbuilder/ui-ux-pro-max-skill", stars: 156_022 },
  { repo: "harry0703/MoneyPrinterTurbo", stars: 146_635 },
  { repo: "thedotmack/claude-mem", stars: 120_699 },
  { repo: "mrdoob/three.js", stars: 119_808 },
  { repo: "rtk-ai/rtk", stars: 88_240 },
  { repo: "career-ops-hq/career-ops", stars: 85_572 },
  { repo: "VoltAgent/awesome-agent-skills", stars: 37_654 },
  { repo: "davila7/claude-code-templates", stars: 34_348 },
  { repo: "nesquena/hermes-webui", stars: 19_672 },
  { repo: "awesome-opencode/awesome-opencode", stars: 11_154 },
  { repo: "jupyterlab/lumino", stars: 768 },
];

/** Combined stars of every repository with a merged PR of mine (snapshot, 2026-11-30). */
export const upstreamStars = 2_247_662;

export const projects: Item[] = [
  {
    title: "n8n workflow checker",
    tag: "free tool",
    fact: "finds broken node references, leaked keys and silent failures in n8n workflows, in your browser",
    quip: "Rename one node, break three others. Now something tells you which three.",
    href: `${STUDIO_URL}/n8n-workflow-checker`,
  },
  {
    title: "GST Legal RAG",
    tag: "in production",
    fact: "retrieval over Indian GST law",
    quip: "Abstains instead of inventing citations. Some professionals bill hourly for the opposite.",
  },
  {
    title: "Case-law Knowledge Graph",
    tag: "private",
    fact: "tax judgments, linked by who cites whom",
    quip: "LinkedIn for judgments, except the endorsements are binding.",
  },
  {
    title: "Forge",
    tag: "private",
    fact: "durable task orchestration on Next.js and Cloudflare Workers",
    quip: "Tasks survive crashes. I mostly do too.",
  },
  {
    title: "Office Management",
    tag: "4 platforms",
    fact: "web, backend, Android and iOS",
    quip: "One developer. Four platforms. Zero mercy.",
    href: "https://github.com/JayPokale/Office-management",
  },
  {
    title: "AuthorsLog",
    tag: "archive",
    fact: "multi-user blogging platform",
    quip: "From the era when I said yes to everything.",
  },
];

export const theses = [
  {
    title: "Corroboration Is All You Can Certify",
    field: "GraphRAG security",
    fact: "Poison a knowledge graph; I prove how much of the answer is still true.",
    quip: "Usually less than the answer thinks.",
  },
  {
    title: "Cache Me If You Can",
    field: "semantic-cache integrity",
    fact: "Semantic caches can serve an attacker's answer to your question. Found the law behind it, then the loophole: attack success 63% → 0.",
    quip: "Condolences to the attackers.",
  },
  {
    title: "Some Memories Take Time",
    field: "continual learning",
    fact: "Zipf's law already fixes how many learning timescales a model needs: about nine.",
    quip: "Every deployed system has two. Nobody asked Zipf.",
  },
];

export const toolbox: { group: string; items: string[] }[] = [
  {
    group: "languages — fluent in semicolons",
    items: ["C++", "TypeScript", "JavaScript", "Python", "Go", "LaTeX"],
  },
  {
    group: "algorithms — the DSA years",
    items: [
      "data structures",
      "graph theory",
      "dynamic programming",
      "number theory",
      "computational geometry",
    ],
  },
  {
    group: "AI / retrieval — the thesis arc",
    items: [
      "RAG pipelines",
      "hybrid retrieval (BM25 ⊕ dense)",
      "cross-encoder reranking",
      "LLM evals & judges",
      "multi-agent systems",
      "MCP",
      "PyTorch",
      "NLP",
    ],
  },
  {
    group: "web — the rent payers",
    items: [
      "React / Next",
      "SolidJS",
      "Node / NestJS",
      "tRPC",
      "GraphQL",
      "Tailwind",
      "three.js",
      "GSAP / Motion",
    ],
  },
  {
    group: "infra & security — trust issues, professionally applied",
    items: [
      "MongoDB",
      "MySQL",
      "Docker",
      "GitHub Actions",
      "Cloudflare Workers",
      "Vercel",
      "web security / CTFs",
      "network security",
      "Arch Linux (btw)",
    ],
  },
];
