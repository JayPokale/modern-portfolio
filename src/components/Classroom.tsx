import { links, toolbox } from "../data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const Classroom = () => (
  <section id="origin" className="wrap pt-24 sm:pt-32">
    <SectionHead
      numeral="07"
      kicker="Origin"
      title="Where it all began."
      lead="Every villain has an origin story. His has a math page and twenty thousand accomplices."
      note="The origin story. 20,000 witnesses, none of them paid."
    />

    <div className="grid gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        <div className="card h-full p-6 sm:p-8">
          <p className="prose-serif text-xl sm:text-2xl text-dim">
            Before the ratings and the retrieval pipelines, there was a math page.{" "}
            <a
              href={links.dare2solve}
              target="_blank"
              rel="noreferrer"
              className="link-sweep text-bone hover:text-ember transition-colors"
            >
              Dare2Solve
            </a>{" "}
            grew into a community of more than{" "}
            <em className="display-italic text-bone">20,000 people</em> solving
            problems they were told were too hard for them. I founded it, I still
            run it, and it is still the best proof I have that{" "}
            <span className="quip">difficulty is mostly a rumor.</span>
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-5">
        <div className="card h-full p-6 sm:p-8 flex flex-col gap-6">
          <p className="prose-serif text-lg text-dim">
            The classroom cuts both ways — five years of collecting tools and the
            scars that teach you how to hold them.
          </p>
          <p className="prose-serif text-lg text-dim">
            Off the keyboard, I&apos;m a powerlifter.{" "}
            <span className="quip">The only PRs I set without a code review.</span>
          </p>
        </div>
      </Reveal>
    </div>

    <Reveal className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <p className="mono-label">toolbox — used in anger, sorted by era</p>
        <p className="quip text-lg">Proficiency claims audited by the same guy who wrote them.</p>
      </div>
      <div className="card divide-y divide-rule">
        {toolbox.map((g) => (
          <div key={g.group} className="grid gap-3 lg:grid-cols-12 p-5 sm:p-6">
            <p className="font-mono text-xs text-dim lg:col-span-4 pt-1.5">{g.group}</p>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {g.items.map((t) => (
                <li
                  key={t}
                  className="chip !text-[0.8rem] hover:!text-ember hover:!border-ember transition-colors cursor-default"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  </section>
);

export default Classroom;
