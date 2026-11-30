import { formatDate, getPosts } from "../lib/writing";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

/** Homepage appendix: the newest articles. Renders nothing until one is published. */
const LatestWriting = () => {
  const posts = getPosts().slice(0, 3);
  if (!posts.length) return null;

  return (
    <section id="writing" className="wrap pt-24 sm:pt-32">
      <SectionHead
        numeral="08"
        kicker="Appendix"
        title="In writing, too."
        lead="Long-form notes on the projects above: what they do, what they cost and where they lose."
        note="For when a commit message won't cover it."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <a
              href={`/writing/${p.slug}`}
              className="card group h-full p-6 flex flex-col gap-3 hover:border-faint transition-colors"
            >
              <span className="mono-label">
                {formatDate(p.date)} · {p.readingMinutes} min
              </span>
              <span className="font-semibold text-lg leading-snug text-bone group-hover:text-ember transition-colors">
                {p.title}
              </span>
              <span className="text-sm text-dim leading-relaxed">{p.description}</span>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <a href="/writing" className="text-sm text-dim hover:text-bone transition-colors">
          All writing →
        </a>
      </Reveal>
    </section>
  );
};

export default LatestWriting;
