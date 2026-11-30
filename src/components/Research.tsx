import { theses } from "../data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const Research = () => (
  <section id="lab" className="wrap pt-24 sm:pt-32">
    <SectionHead
      numeral="06"
      kicker="The lab"
      title="Now, the lab."
      lead="Then one of his systems retrieved a poisoned answer. He took it personally. IIT Hyderabad is now funding the grudge, times three."
      note="Three theses, one sleep schedule. Anything titled 'X is all you need' is read with suspicion — mine included."
    />

    <div className="grid gap-5 lg:grid-cols-3">
      {theses.map((t, i) => (
        <Reveal key={t.title} delay={i * 0.06}>
          <article className="card h-full flex flex-col gap-4 p-6 sm:p-7">
            <span className="mono-label">
              <span className="text-ember">thesis {i + 1}</span> · {t.field}
            </span>
            <h3 className="display text-[clamp(1.3rem,1.9vw,1.6rem)] text-bone">{t.title}</h3>
            <p className="text-sm text-dim leading-relaxed">{t.fact}</p>
            <p className="quip text-xl mt-auto pt-2">{t.quip}</p>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Research;
