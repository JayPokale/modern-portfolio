import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Numbered eyebrow and headline on the left; the lead and its punchline on the right. */
const SectionHead = ({
  numeral,
  kicker,
  title,
  lead,
  note,
}: {
  numeral: string;
  kicker: string;
  title: string;
  lead?: ReactNode;
  note?: string;
}) => (
  <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12 sm:mb-16">
    <div className="lg:col-span-7">
      <p className="mono-label mb-4">
        <span className="text-ember">{numeral}</span> · {kicker}
      </p>
      <h2 className="display text-[clamp(2.1rem,5vw,3.6rem)] text-bone">{title}</h2>
    </div>
    {(lead || note) && (
      <div className="lg:col-span-5 flex flex-col gap-3">
        {lead && <p className="prose-serif text-dim">{lead}</p>}
        {note && <p className="quip text-lg">{note}</p>}
      </div>
    )}
  </Reveal>
);

export default SectionHead;
