import { ogSize, pageCard } from "../../lib/og-page-card";

export const alt = "AI automation for small businesses: fixed-price n8n, Make and Zapier workflows, tested on your own examples.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({
    host: "studio.jaypokale.me",
    kicker: "Problem J. · For hire",
    title: "AI automation for small businesses.",
    detail: "Lead qualifying · support chatbots · invoice extraction · n8n fixes. Fixed price, tested on your examples, in your accounts.",
    quip: "Tests included.",
  });
}
