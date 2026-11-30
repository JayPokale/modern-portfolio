import Image from "next/image";
import { alsoMergedInto, graveyard, prLinks, upstream, upstreamStars } from "../data";
import { getUpstream } from "../lib/github";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { Icon } from "./icons";

const fmt = (n: number) => n.toLocaleString("en-US");
const short = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n);

const Avatar = ({ owner, size }: { owner: string; size: number }) => (
  <Image
    src={`https://github.com/${owner}.png?size=${size * 2}`}
    alt=""
    width={size}
    height={size}
    className="rounded-lg bg-ink-3 shrink-0"
  />
);

const Upstream = async () => {
  const up = await getUpstream();

  // featured projects, ordered by live merged count; the rest go in the footnote
  const featured = upstream
    .filter((u) => u.owners)
    .map((u) => ({
      ...u,
      count: u.owners!.reduce((s, o) => s + (up.byOwner[o] ?? 0), 0) || Number.parseInt(u.tag ?? "0", 10),
    }))
    .sort((a, b) => b.count - a.count);
  const max = Math.max(...featured.map((f) => f.count));
  const footnotes = upstream.filter((u) => !u.owners);

  return (
    <section id="upstream" className="wrap pt-24 sm:pt-32">
      <SectionHead
        numeral="03"
        kicker="Upstream"
        title="Merged upstream."
        lead={
          <>
            <span className="text-bone font-semibold">{fmt(up.merged)} pull requests</span> merged into{" "}
            {up.repos} repositories that hold{" "}
            <span className="text-bone font-semibold">{short(upstreamStars)} stars</span> between them, and{" "}
            {up.open} more in review. Parquet readers, payment specs, rerankers, shell plugins.
          </>
        }
        note="Code I left in other people's houses."
      />

      <Reveal>
        <ul className="card overflow-hidden">
          {featured.map((u) => (
            <li key={u.title} className="border-b rule last:border-0">
              <a
                href={u.href}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-x-6 gap-y-3 p-5 sm:p-6 lg:grid-cols-12 hover:bg-ink-3/50 transition-colors"
              >
                <span className="lg:col-span-3 flex items-center gap-3">
                  <Avatar owner={u.owners![0]} size={36} />
                  <span className="text-lg font-semibold text-bone group-hover:text-ember transition-colors">
                    {u.title}
                  </span>
                </span>
                <span className="lg:col-span-6 flex flex-col gap-1">
                  <span className="text-sm text-dim leading-relaxed">{u.fact}</span>
                  <span className="quip text-lg">{u.quip}</span>
                </span>
                <span className="lg:col-span-3 flex flex-col gap-2 lg:items-end">
                  <span className="flex items-center gap-1.5 text-sm text-bone">
                    <Icon name="merged" className="w-4 h-4 text-merged" />
                    <span className="tabular-nums font-semibold">{u.count}</span>
                    <span className="text-dim">merged</span>
                    <span className="text-dim opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </span>
                  <span className="h-1.5 w-full max-w-[200px] rounded-full bg-ink-3 overflow-hidden">
                    <span
                      className="block h-full rounded-full bg-merged"
                      style={{ width: `${Math.max(4, (u.count / max) * 100)}%` }}
                    />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
          <p className="mono-label">also merged into</p>
          <p className="quip text-lg">Drive-by fixes. In and out before their CI finished.</p>
        </div>
        <ul className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {alsoMergedInto.map(({ repo, stars }) => (
            <li key={repo}>
              <a
                href={`https://github.com/${repo}/pulls?q=${encodeURIComponent("is:pr is:merged author:JayPokale")}`}
                target="_blank"
                rel="noreferrer"
                className="card group flex items-center gap-3 px-4 py-3 hover:border-faint transition-colors"
              >
                <Avatar owner={repo.split("/")[0]} size={24} />
                <span className="min-w-0 flex-1 truncate font-mono text-[0.8rem] text-dim">
                  {repo.split("/")[0]}/<span className="text-bone group-hover:text-ember transition-colors">{repo.split("/")[1]}</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-dim tabular-nums">
                  <Icon name="star" className="w-3 h-3" />
                  {short(stars)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8 flex flex-col gap-4 text-sm text-dim">
          {footnotes.map((u) => (
            <p key={u.title}>
              {u.href ? (
                <a href={u.href} target="_blank" rel="noreferrer" className="text-bone hover:text-ember transition-colors">
                  {u.title}
                </a>
              ) : (
                <span className="text-bone">{u.title}</span>
              )}{" "}
              <span className="font-mono text-xs">({u.tag})</span>: {u.fact}.{" "}
              <span className="quip">{u.quip}</span>
            </p>
          ))}
          <p>
            Closed without merging: {graveyard.join(", ")}.{" "}
            <span className="quip">Deeply character-building. We don&apos;t talk about it.</span>
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
          <a href={prLinks.merged} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Icon name="merged" className="w-4 h-4 text-merged" />
            All {fmt(up.merged)} merged ↗
          </a>
          <a href={prLinks.open} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Icon name="pr" className="w-4 h-4 text-ac" />
            {up.open} in review ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
};

export default Upstream;
