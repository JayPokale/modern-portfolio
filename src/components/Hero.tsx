import { flagship, links, prLinks } from "../data";
import { getContributions, getProfile, getRepos, getUpstream } from "../lib/github";
import ParticlePortrait from "./ParticlePortrait";
import CopyButton from "./CopyButton";
import Counter from "./Counter";
import { Icon } from "./icons";

const FOLLOW_CMD = "gh api -X PUT user/following/JayPokale";
const fmt = (n: number) => n.toLocaleString("en-US");
const delay = (s: number) => ({ animationDelay: `${s}s` });

const Hero = async () => {
  const [profile, repos, up, cal] = await Promise.all([
    getProfile(),
    getRepos(),
    getUpstream(),
    getContributions(),
  ]);
  const chisle = repos.Chisle ?? { stars: flagship.stars, forks: 84 };

  const stats = [
    {
      value: up.merged,
      label: "PRs merged upstream",
      fact: `into ${up.repos} repositories, from ClickHouse to three.js`,
      quip: "Other people's houses. I wiped my feet.",
      href: "#upstream",
    },
    {
      value: chisle.stars,
      label: "GitHub stars on Chisle",
      fact: `${fmt(chisle.forks)} forks · npx chisle`,
      quip: "None purchased, all emotionally earned.",
      href: "#open-source",
    },
    cal
      ? {
          value: cal.total,
          label: "contributions this year",
          fact: "commits, pull requests, issues, reviews",
          quip: "The green squares are load-bearing.",
          href: "#github",
        }
      : {
          value: profile.publicRepos,
          label: "public repositories",
          fact: "on github.com/JayPokale",
          quip: "Not all of them are good. All of them are public.",
          href: "#github",
        },
    {
      value: up.open,
      label: "PRs in review right now",
      fact: "upstream, waiting on maintainers",
      quip: "Maintainers, I can see you typing.",
      href: prLinks.open,
    },
  ];

  return (
    <header className="relative overflow-hidden pt-14">
      <div className="dots absolute inset-0" aria-hidden />
      <div className="glow w-[640px] h-[420px] -left-48 top-24" aria-hidden />

      {/* the author, in roughly sixteen thousand pieces */}
      <div
        className="absolute right-0 top-14 bottom-0 w-full lg:w-[50%] opacity-20 lg:opacity-95 pointer-events-none lg:[mask-image:linear-gradient(to_right,transparent_0%,black_30%)] rise"
        style={delay(0.6)}
        aria-hidden
      >
        <ParticlePortrait src="/Jay.png" className="w-full h-full" />
      </div>

      <div className="wrap relative z-10 pt-12 sm:pt-16 pb-12 sm:pb-14">
        <div className="max-w-[640px] flex flex-col gap-7">
          <a href="#github" className="chip w-fit rise hover:text-bone transition-colors">
            <span className="font-mono text-ember">Problem J.</span>
            <span className="hidden sm:inline">time limit: one lifetime · sleep: segfaulted</span>
            <span className="sm:hidden">sleep: segfaulted</span>
          </a>

          <h1 className="display text-[clamp(3.2rem,10vw,7rem)] text-bone rise" style={delay(0.08)}>
            Jay
            <br />
            Pokale<span className="text-ember">.</span>
          </h1>

          <p className="prose-serif text-lg sm:text-xl text-dim max-w-[44ch] rise" style={delay(0.16)}>
            Researcher at <span className="text-bone">IIT Hyderabad</span>, top&nbsp;1% competitive
            programmer, powerlifter, and author of AI tooling people actually star.{" "}
            <span className="quip">Modesty was cut in code review.</span>
          </p>

          <div className="flex flex-wrap gap-3 rise" style={delay(0.24)}>
            <a href={links.github} target="_blank" rel="me noreferrer" className="btn btn-primary">
              <Icon name="github" />
              Follow @JayPokale
              <span className="font-mono text-xs opacity-70 tabular-nums">{fmt(profile.followers)}</span>
            </a>
            <a href="#github" className="btn btn-ghost">
              See the work ↓
            </a>
          </div>

          <div className="term max-w-xl rise shadow-2xl shadow-black/40" style={delay(0.32)}>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#22252f]">
              <span className="flex items-center gap-2 text-xs text-[#8b8fa3]">
                <Icon name="github" className="w-3.5 h-3.5" />
                github.com/JayPokale
              </span>
              <CopyButton text={FOLLOW_CMD} />
            </div>
            <p className="px-4 py-4 text-[0.8rem] leading-relaxed break-words">
              <span className="text-ember select-none">$ </span>
              {FOLLOW_CMD}
              <br />
              <span className="text-[#8b8fa3]">
                # {up.merged} PRs merged upstream · {fmt(chisle.stars)} stars on Chisle
                {cal && ` · ${fmt(cal.total)} contributions this year`}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y rule bg-ink/80 backdrop-blur-sm">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("#") ? undefined : "_blank"}
              rel="noreferrer"
              className={`group flex flex-col gap-1.5 py-7 sm:py-9 px-4 sm:px-6 rule hover:bg-ink-2 transition-colors
                ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <span className="display text-[clamp(2rem,4vw,2.9rem)] text-ember">
                <Counter value={s.value} className="tabular-nums" />
              </span>
              <span className="text-sm font-semibold text-bone">{s.label}</span>
              <span className="text-xs text-dim">{s.fact}</span>
              <span className="quip text-[0.95rem] mt-1">{s.quip}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Hero;
