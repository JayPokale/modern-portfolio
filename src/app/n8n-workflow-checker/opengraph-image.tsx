import { ogSize, pageCard } from "../../lib/og-page-card";

export const alt = "n8n workflow checker: find broken node references, keys typed into nodes and silent failures. Runs in your browser.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({
    host: "studio.jaypokale.me",
    kicker: "Problem J. · Free tool",
    title: "n8n workflow checker.",
    detail: "Broken $('Node') references · typed-in keys · open webhooks · silent failures. Runs in your browser; nothing uploaded.",
    quip: "Paste. Check. Fix.",
  });
}
