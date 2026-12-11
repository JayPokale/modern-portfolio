// Tells IndexNow search engines (Bing, and through it DuckDuckGo, Yahoo, Copilot and
// ChatGPT search; also Yandex, Seznam, Naver) about every URL in the live sitemap.
// Run after a deploy that adds or changes pages: npm run indexnow
// Both hosts are this one Vercel project, so both serve the key file
const HOSTS = ["jaypokale.me", "studio.jaypokale.me"];
const KEY = "c0ead650217df4358d184a45cb0999c0"; // must match public/<KEY>.txt

const sitemap = await fetch(`https://${HOSTS[0]}/sitemap.xml`).then((r) => r.text());
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// IndexNow only accepts URLs on the host that serves the key, so the sister
// sites in the sitemap (chisle., dare2solve.) are left for crawlers to follow
let failed = false;
for (const host of HOSTS) {
  const urlList = urls.filter((url) => new URL(url).host === host);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow ${host}: HTTP ${res.status} for ${urlList.length} URLs`);
  failed ||= !res.ok;
}
if (failed) process.exit(1);
