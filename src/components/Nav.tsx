import ThemeControl from "./ThemeControl";
import { Icon } from "./icons";
import { SITE_URL, STUDIO_URL, links } from "../data";
import { getProfile } from "../lib/github";

const items = [
  ["github", "GitHub"],
  ["open-source", "Open source"],
  ["upstream", "Upstream"],
  ["observations", "Ratings"],
  ["lab", "Lab"],
] as const;

// `writing` adds the link once at least one article is published.
// `studio`: the services pages on studio.jaypokale.me, where links back to the personal site are absolute.
const Nav = async ({ writing = false, studio = false }: { writing?: boolean; studio?: boolean }) => {
  const { followers } = await getProfile();
  const me = studio ? SITE_URL : "";
  const menu: [string, string][] = studio
    ? [["/#demos", "Demos"], ["/n8n-workflow-checker", "Free n8n checker"], [SITE_URL, "About me"]]
    : items.map(([id, name]) => [`/#${id}`, name]);
  const cta = studio
    ? { href: `${links.email}?subject=${encodeURIComponent("Automation idea")}`, label: "Email me" }
    : { href: STUDIO_URL, label: "Hire me" };

  return (
    <nav className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-ink/75 border-b rule">
      <div className="wrap h-14 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2.5 text-bone font-semibold">
          <span className="grid place-items-center w-7 h-7 rounded-lg bg-ember text-[#0b0c10] text-[0.7rem] font-bold font-mono">
            JP
          </span>
          <span className="hidden sm:inline">
            Jay Pokale{studio && <span className="text-dim font-normal"> · Studio</span>}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm text-dim">
          {menu.map(([href, name]) => (
            <a key={href} href={href} className="hover:text-bone transition-colors">
              {name}
            </a>
          ))}
          {writing && (
            <a href={`${me}/writing`} className="hover:text-bone transition-colors">
              Writing
            </a>
          )}
          <a href={cta.href} className="text-ember hover:text-bone transition-colors">
            {cta.label}
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a href={cta.href} className="lg:hidden text-sm text-ember hover:text-bone transition-colors px-1">
            {cta.label}
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="me noreferrer"
            aria-label={`GitHub profile, ${followers} followers`}
            className="flex items-center gap-1.5 h-8 px-2.5 rounded-lg border rule text-xs text-dim hover:text-bone hover:border-faint transition-colors"
          >
            <Icon name="github" className="w-4 h-4" />
            <span className="font-mono tabular-nums">{followers.toLocaleString("en-US")}</span>
          </a>
          <ThemeControl />
          <a
            href={links.github}
            target="_blank"
            rel="me noreferrer"
            className="btn btn-primary !py-1.5 !px-3 !text-sm"
          >
            Follow
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
