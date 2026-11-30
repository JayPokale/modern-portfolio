import { farmout, flagship, links, ownRepos } from "../data";
import { getRepos } from "../lib/github";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import CopyButton from "./CopyButton";
import { Icon, langColor } from "./icons";

const fmt = (n: number) => n.toLocaleString("en-US");

const Lang = ({ name }: { name: string }) => (
  <span className="flex items-center gap-1.5">
    <span className="w-2.5 h-2.5 rounded-full" style={{ background: langColor[name] ?? "var(--t-faint)" }} />
    {name}
  </span>
);

const Terminal = ({ cmd, title, note }: { cmd: string; title: string; note?: string }) => (
  <div className="term">
    <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#22252f]">
      <span className="text-xs text-[#8b8fa3]">{title}</span>
      <CopyButton text={cmd} />
    </div>
    <p className="px-4 py-4 text-[0.8rem] leading-relaxed break-all">
      <span className="text-ember select-none">$ </span>
      {cmd}
      {note && (
        <>
          <br />
          <span className="text-[#8b8fa3] break-words"># {note}</span>
        </>
      )}
    </p>
  </div>
);

const OpenSource = async () => {
  const repos = await getRepos();
  const chisle = repos.Chisle ?? { stars: flagship.stars, forks: 84 };
  const fo = repos[farmout.repo];

  const chisleNumbers = [
    [fmt(chisle.stars), "GitHub stars, live"],
    ["−45%", "answer length"],
    ["−48%", "oversized tool output"],
    ["156/156", "graded answers still correct"],
  ];

  return (
    <section id="open-source" className="wrap pt-24 sm:pt-32">
      <SectionHead
        numeral="02"
        kicker="Open source"
        title="Shipped in public."
        lead="Ratings prove he solves other people's problems. So he started shipping his own, in public, where strangers can file issues."
        note="Code strangers can read. Some of them even starred it."
      />

      {/* the flagship */}
      <Reveal>
        <article className="card relative overflow-hidden p-6 sm:p-10 border-ember/40">
          <div className="glow w-[520px] h-[320px] -right-40 -top-32" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-dim">
                <span className="flex items-center gap-1.5 font-mono mr-2">
                  <Icon name="repo" className="w-3.5 h-3.5" />
                  JayPokale/Chisle
                </span>
                <span className="chip"><Lang name="JavaScript" /></span>
                <span className="chip">13 agents</span>
                <span className="chip">zero dependencies</span>
              </div>
              <h3 className="display text-[clamp(2.6rem,6vw,4.4rem)] text-bone">{flagship.title}</h3>
              <p className="prose-serif text-dim max-w-[58ch]">{flagship.fact}</p>
              <p className="quip text-2xl sm:text-3xl">{flagship.quip}</p>
              <p className="quip text-lg text-dim max-w-[52ch]">{flagship.roast}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={flagship.href} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <Icon name="star" />
                  Star on GitHub
                  <span className="font-mono text-xs opacity-70 tabular-nums">{fmt(chisle.stars)}</span>
                </a>
                <a href={flagship.site} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  chisle.jaypokale.me ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <Terminal cmd={flagship.install} title="Run this. Done." note="auto-detects all 13 agents · zero deps" />
              <dl className="grid grid-cols-2 border-t border-l rule rounded-xl overflow-hidden">
                {chisleNumbers.map(([v, k]) => (
                  <div key={k} className="border-r border-b rule p-4 bg-ink/40">
                    <dd className="display text-2xl text-ember tabular-nums">{v}</dd>
                    <dt className="text-xs text-dim mt-1">{k}</dt>
                  </div>
                ))}
              </dl>
              <p className="flex items-center gap-4 text-xs text-dim font-mono">
                <span className="flex items-center gap-1.5"><Icon name="fork" className="w-3.5 h-3.5" />{fmt(chisle.forks)} forks</span>
                <span>MIT</span>
                <span>npm: chisle</span>
              </p>
            </div>
          </div>
        </article>
      </Reveal>

      {/* the second one */}
      <Reveal className="mt-5">
        <article className="card p-6 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-dim">
              <span className="flex items-center gap-1.5 font-mono mr-2">
                <Icon name="repo" className="w-3.5 h-3.5" />
                JayPokale/farmout
              </span>
              <span className="chip"><Lang name={farmout.lang} /></span>
              <span className="chip">CLI · MCP · plugin</span>
              {fo && (
                <span className="chip"><Icon name="star" className="w-3 h-3" />{fmt(fo.stars)}</span>
              )}
            </div>
            <h3 className="display text-[clamp(2rem,4vw,3rem)] text-bone">{farmout.title}</h3>
            <p className="prose-serif text-dim max-w-[60ch]">{farmout.fact}</p>
            <p className="quip text-xl sm:text-2xl">{farmout.quip}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={farmout.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="github" />
                Repository
              </a>
              <a href={farmout.site} target="_blank" rel="noreferrer" className="btn btn-ghost">
                farmout.jaypokale.me ↗
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Terminal cmd={farmout.install} title="One install. Every subscription you have." note="then: farmout doctor --live" />
          </div>
        </article>
      </Reveal>

      {/* pinned-style repo cards */}
      <div className="grid gap-5 md:grid-cols-3 mt-5">
        {ownRepos.map((r, i) => {
          const live = r.repo ? repos[r.repo] : undefined;
          return (
            <Reveal key={r.title} delay={i * 0.06}>
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="card group h-full p-6 flex flex-col gap-3 hover:border-faint transition-colors"
              >
                <span className="flex items-center gap-2 text-bone font-semibold">
                  <Icon name="repo" className="w-4 h-4 text-dim" />
                  <span className="group-hover:text-ember transition-colors">{r.title}</span>
                  {r.tag && <span className="chip !py-0.5 !text-[0.65rem] ml-auto">{r.tag}</span>}
                </span>
                <span className="text-sm text-dim leading-relaxed">{r.fact}</span>
                <span className="quip text-lg">{r.quip}</span>
                <span className="mt-auto pt-3 flex items-center gap-4 text-xs text-dim">
                  {r.lang && <Lang name={r.lang} />}
                  {live && (
                    <span className="flex items-center gap-1">
                      <Icon name="star" className="w-3.5 h-3.5" />
                      {fmt(live.stars)}
                    </span>
                  )}
                </span>
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-6">
        <a
          href={`${links.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-dim hover:text-bone transition-colors"
        >
          Every public repository, including the ones I&apos;m less proud of ↗
        </a>
      </Reveal>
    </section>
  );
};

export default OpenSource;
