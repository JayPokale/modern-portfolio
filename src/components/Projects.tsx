import { projects } from "../data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const Projects = () => (
  <section id="projects" className="wrap pt-24 sm:pt-32">
    <SectionHead
      numeral="05"
      kicker="Off the record"
      title="Not everything gets a README."
      lead="Some things just quietly run in production and never call home."
      note="62 repos were audited. These survived. The snake game knows what it did."
    />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => {
        const body = (
          <>
            <span className="flex items-center justify-between gap-3">
              <span className="font-semibold text-lg text-bone group-hover:text-ember transition-colors">
                {p.title}
              </span>
              {p.tag && <span className="chip !py-0.5 !text-[0.65rem]">{p.tag}</span>}
            </span>
            <span className="text-sm text-dim">{p.fact}</span>
            <span className="quip text-lg mt-auto pt-2">{p.quip}</span>
          </>
        );
        const cls = "card group h-full p-6 flex flex-col gap-2";
        return (
          <Reveal key={p.title} delay={(i % 3) * 0.06}>
            {p.href ? (
              <a href={p.href} target="_blank" rel="noreferrer" className={`${cls} hover:border-faint transition-colors`}>
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Projects;
