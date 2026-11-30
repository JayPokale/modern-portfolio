import { observations } from "../data";
import { getCodeforces, getLeetCode } from "../lib/stats";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Counter from "./Counter";

const Observations = async () => {
  const [lc, cf] = await Promise.all([getLeetCode(), getCodeforces()]);

  return (
    <section id="observations" className="wrap pt-24 sm:pt-32">
      <SectionHead
        numeral="04"
        kicker="Ratings"
        title="Off GitHub, the evidence."
        lead="Before the repositories there were contests. The judges demanded proof. He brought receipts."
        note="Screenshots are allowed. Encouraged, even."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {observations(lc, cf).map((o, i) => (
          <Reveal key={o.id} delay={i * 0.06}>
            <a
              href={o.href}
              target={o.href.startsWith("#") ? undefined : "_blank"}
              rel="noreferrer"
              className="card group flex flex-col gap-5 p-6 h-full justify-between hover:border-faint transition-colors"
            >
              <span className="flex items-baseline justify-between">
                <span className="mono-label">obs. {o.id}</span>
                <span className="text-ember opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </span>
              <span className="display text-[clamp(2.4rem,4.5vw,3.4rem)] text-ember">
                <Counter value={o.figure} suffix={o.suffix} className="tabular-nums" />
              </span>
              <span>
                <span className="block font-semibold text-bone">{o.label}</span>
                <span className="block text-xs text-dim mt-1">{o.fact}</span>
                <span className="block quip text-lg mt-3">{o.quip}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Observations;
