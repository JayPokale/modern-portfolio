import Image from "next/image";
import { links, prLinks } from "../data";
import { getContributions, getProfile, getUpstream, type Calendar } from "../lib/github";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { Icon } from "./icons";

const fmt = (n: number) => n.toLocaleString("en-US");
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "short", timeZone: "UTC" });

const Heatmap = ({ cal }: { cal: Calendar }) => {
  const weeks = Math.max(...cal.days.map((d) => d.week)) + 1;
  // a month label over the first week that starts in it
  const months: { week: number; name: string }[] = [];
  for (const d of cal.days.filter((d) => d.weekday === 0).sort((a, b) => a.week - b.week)) {
    const name = new Date(d.date).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
    if (months.at(-1)?.name !== name) months.push({ week: d.week, name });
  }
  const grid = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    // rtl scroller: on narrow screens it opens on the latest weeks
    <div className="overflow-x-auto [direction:rtl] -mx-1 px-1">
      <div className="[direction:ltr] min-w-[620px]">
        <div className="grid gap-[3px] mb-1.5 text-[0.65rem] text-faint font-mono" style={grid}>
          {months.filter((m, i) => (months[i + 1]?.week ?? weeks) - m.week >= 2).map((m) => (
            <span key={m.week} style={{ gridColumn: `${m.week + 1} / span 3` }}>
              {m.name}
            </span>
          ))}
        </div>
        <div className="grid gap-[3px]" style={{ ...grid, gridTemplateRows: "repeat(7, auto)" }}>
          {cal.days.map((d) => (
            <span
              key={d.date}
              data-l={d.level}
              title={`${d.count || "No"} contribution${d.count === 1 ? "" : "s"} on ${day(d.date)}`}
              className="heat aspect-square"
              style={{ gridColumn: d.week + 1, gridRow: d.weekday + 1 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const GitHub = async () => {
  const [profile, up, cal] = await Promise.all([getProfile(), getUpstream(), getContributions()]);

  const spec = [
    ["followers", fmt(profile.followers)],
    ["following", fmt(profile.following)],
    ["public repos", fmt(profile.publicRepos)],
    ["merged upstream", `${fmt(up.merged)} PRs`],
    ["in review", `${fmt(up.open)} PRs`],
    ...(cal ? [["contributions, 1y", fmt(cal.total)]] : []),
    ["based at", "IIT Hyderabad"],
    ["on GitHub since", String(profile.since)],
  ];

  return (
    <section id="github" className="wrap pt-24 sm:pt-32">
      <SectionHead
        numeral="01"
        kicker="GitHub"
        title="The GitHub, unabridged."
        lead="Pulled from GitHub when this page builds and re-checked every hour: the profile, the contribution graph and the latest pull requests merged into other people's code. No screenshots, no rounding up."
        note="The section recruiters scroll to first. Hi. Screenshots are allowed."
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-4 min-w-0">
          <div className="card h-full p-6 sm:p-7 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <Image
                src="https://github.com/JayPokale.png?size=160"
                alt="Jay Pokale's GitHub avatar"
                width={72}
                height={72}
                className="rounded-full ring-2 ring-ember/70 ring-offset-4 ring-offset-ink-2"
              />
              <div>
                <p className="display text-2xl text-bone">Jay Pokale</p>
                <p className="font-mono text-sm text-dim">@JayPokale</p>
              </div>
            </div>
            <p className="text-sm text-dim leading-relaxed">{profile.bio}</p>
            <dl className="border-t rule">
              {spec.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b rule py-2.5">
                  <dt className="mono-label !text-[0.65rem]">{k}</dt>
                  <dd className="text-sm text-bone tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2.5 mt-auto">
              <a href={links.github} target="_blank" rel="me noreferrer" className="btn btn-primary justify-center">
                <Icon name="github" />
                Follow on GitHub
              </a>
              <a href={links.github} target="_blank" rel="me noreferrer" className="btn btn-ghost justify-center">
                github.com/JayPokale ↗
              </a>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-8 min-w-0 flex flex-col gap-5">
          <Reveal delay={0.08} className="min-w-0">
            <div className="card p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                <p className="text-bone">
                  {cal ? (
                    <>
                      <span className="display text-3xl text-ember tabular-nums">{fmt(cal.total)}</span>{" "}
                      <span className="font-semibold">contributions in the last year</span>
                    </>
                  ) : (
                    <span className="font-semibold">Contribution graph</span>
                  )}
                </p>
                <span className="flex items-center gap-1.5 text-[0.7rem] text-faint font-mono">
                  less
                  {[0, 1, 2, 3, 4].map((l) => (
                    <span key={l} data-l={l} className="heat w-2.5 h-2.5" />
                  ))}
                  more
                </span>
              </div>
              {cal ? (
                <Heatmap cal={cal} />
              ) : (
                <a href={links.github} target="_blank" rel="noreferrer" className="text-sm text-dim hover:text-bone">
                  GitHub didn&apos;t answer this hour. The squares are on github.com/JayPokale ↗
                </a>
              )}
              <p className="quip text-base mt-5">
                Every square is a day I chose a merge conflict over sleep.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="flex-1 min-w-0">
            <div className="card h-full p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <p className="mono-label">latest merged upstream</p>
                <a href={prLinks.merged} target="_blank" rel="noreferrer" className="text-xs text-dim hover:text-bone transition-colors">
                  all {fmt(up.merged)} ↗
                </a>
              </div>
              {up.latest.length ? (
                <ul>
                  {up.latest.map((p) => (
                    <li key={p.url} className="border-b rule last:border-0">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 py-3"
                      >
                        <Icon name="merged" className="w-4 h-4 text-merged translate-y-0.5" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm text-bone group-hover:text-ember transition-colors">
                            {p.title}
                          </span>
                          <span className="block font-mono text-[0.7rem] text-faint truncate">{p.repo}</span>
                        </span>
                        <span className="font-mono text-[0.7rem] text-dim whitespace-nowrap">{day(p.date)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <a href={prLinks.merged} target="_blank" rel="noreferrer" className="text-sm text-dim hover:text-bone">
                  The live feed is resting. Every merged pull request is on GitHub ↗
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default GitHub;
