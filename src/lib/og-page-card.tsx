import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ogFonts } from "./og-fonts";

export const ogSize = { width: 1200, height: 630 };

// the site's tokens (globals.css), dark paper; same card as the articles' previews
const INK = "#0b0a08";
const BONE = "#e8e2d4";
const DIM = "#8f887a";
const ACCENT = "#ff4d00";
const RULE = "rgba(232, 226, 212, 0.14)";

/** A link-preview card for a standalone page: kicker, title, one line of detail, byline. */
export async function pageCard({ kicker, title, detail, quip, host = "jaypokale.me" }: { kicker: string; title: string; detail: string; quip: string; host?: string }) {
  const avatar = await readFile(path.join(process.cwd(), "src/assets/og-avatar.jpg"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: INK, color: BONE, padding: "56px 72px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: 22,
            borderBottom: `1px solid ${RULE}`,
            fontFamily: "Plex Mono",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: DIM,
          }}
        >
          <span style={{ color: ACCENT }}>{kicker}</span>
          <span>{host}</span>
        </div>

        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              borderLeft: `5px solid ${ACCENT}`,
              paddingLeft: 40,
              fontFamily: "Fraunces",
              fontWeight: 600,
              fontSize: 84,
              lineHeight: 1.04,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", paddingLeft: 45, marginTop: 26, fontFamily: "Plex Mono", fontSize: 24, color: DIM, lineHeight: 1.4 }}>
            {detail}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={`data:image/jpeg;base64,${avatar.toString("base64")}`} width={72} height={72} style={{ borderRadius: 36 }} alt="" />
          <span style={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: 30, marginLeft: 22 }}>Jay Pokale</span>
          <span style={{ marginLeft: "auto", fontFamily: "Fraunces", fontStyle: "italic", fontSize: 28, color: BONE }}>{quip}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() },
  );
}
