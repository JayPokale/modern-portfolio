import { flagship, links } from "../data";
import { getProfile, getRepos } from "../lib/github";
import Reveal from "./Reveal";
import CopyButton from "./CopyButton";
import { Icon } from "./icons";

const FOLLOW_CMD = "gh api -X PUT user/following/JayPokale";

const social = [
  ["GitHub", links.github],
  ["LinkedIn", links.linkedin],
  ["LeetCode", links.leetcode],
  ["Codeforces", links.codeforces],
  ["X / Twitter", links.twitter],
  ["dev.to", links.devto],
] as const;

const Verdict = async () => {
  const [{ followers }, repos] = await Promise.all([getProfile(), getRepos()]);
  const stars = repos.Chisle?.stars ?? flagship.stars;

  return (
    <footer id="verdict" className="wrap pt-28 sm:pt-40 pb-10">
      {/* follow the work */}
      <Reveal>
        <div id="follow" className="card relative overflow-hidden p-6 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="glow w-[520px] h-[300px] -left-40 -bottom-40" aria-hidden />
          <div className="relative lg:col-span-7 flex flex-col gap-4">
            <p className="mono-label">
              <span className="text-ember">AC</span> · follow the work
            </p>
            <p className="display text-[clamp(1.6rem,3vw,2.3rem)] text-bone">
              New repos, merged PRs and the benchmarks Chisle loses, as they ship.
            </p>
            <p className="quip text-xl sm:text-2xl">
              {followers < stars
                ? "Fewer followers than Chisle has stars. The code is more popular than me, which is the correct order."
                : "More followers than Chisle has stars. Somebody check on the code."}
            </p>
          </div>
          <div className="relative lg:col-span-5 flex flex-col gap-4">
            <div className="term">
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#22252f]">
                <span className="text-xs text-[#8b8fa3]">or, from a terminal</span>
                <CopyButton text={FOLLOW_CMD} />
              </div>
              <p className="px-4 py-4 text-[0.8rem] break-all">
                <span className="text-ember select-none">$ </span>
                {FOLLOW_CMD}
              </p>
            </div>
            <a href={links.github} target="_blank" rel="me noreferrer" className="btn btn-primary justify-center !py-3.5 !text-base">
              <Icon name="github" className="w-5 h-5" />
              Follow @JayPokale on GitHub
              <span className="font-mono text-xs opacity-70 tabular-nums">{followers.toLocaleString("en-US")}</span>
            </a>
          </div>
        </div>
      </Reveal>

      {/* the verdict */}
      <div className="flex flex-col items-center text-center gap-10 pt-24 sm:pt-32">
        <Reveal>
          <p className="quip text-lg sm:text-xl text-dim mb-8">Which brings us to the verdict. Spoiler: it&apos;s green.</p>
          <div className="stamp -rotate-6 px-8 sm:px-12 py-4 sm:py-5 text-xl sm:text-3xl w-fit mx-auto">
            Verdict: Accepted
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="prose-serif text-xl sm:text-2xl text-bone max-w-[40ch]">
            Every problem here started unsolved. If yours is{" "}
            <em className="display-italic">interesting enough</em>, it won&apos;t stay that way.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <a
            href={links.email}
            className="display text-[clamp(1.5rem,5vw,3.2rem)] text-bone hover:text-ember transition-colors duration-300 break-all"
          >
            jay.pokale.35@gmail.com
          </a>
          <p className="quip text-lg sm:text-xl mt-5 max-w-[40ch] mx-auto">
            Write fast — my inbox is the only queue I keep at O(1).
          </p>
        </Reveal>

        <Reveal delay={0.3} className="w-full">
          <p className="mono-label mb-4">
            the usual witnesses · <span className="quip normal-case tracking-normal text-base">No paywall. OnlyCommits.</span>
          </p>
          <nav className="flex flex-wrap justify-center gap-2.5" aria-label="Social links">
            {social.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="me noreferrer"
                className="chip hover:!text-bone hover:!border-faint transition-colors"
              >
                {name === "GitHub" && <Icon name="github" className="w-3.5 h-3.5" />}
                {name}
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="w-full border-t rule pt-6 mt-6 flex flex-col sm:flex-row justify-between gap-3 text-left">
          <p className="text-xs text-dim">
            © {new Date().getFullYear()} Jay Pokale ·{" "}
            <span className="quip text-sm">commit, committed, institutionalized.</span>
          </p>
          <p className="text-xs text-dim">
            no trackers · no cookies · no contact form{" "}
            <span className="quip text-sm">(it never worked). Site status: “trust me bro”.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Verdict;
