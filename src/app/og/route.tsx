import { ImageResponse } from "next/og";
import { site } from "@/content/site";

const size = { width: 1200, height: 630 };

/**
 * A monochrome Open Graph card. Satori only supports flexbox, so the layout
 * uses simple rows and a single 1px divider.
 */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f7f6f3",
          color: "#111111",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#6f6e6b",
          }}
        >
          <span>Portfolio</span>
          <span>{site.location}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
          }}
        >
          <span
            style={{
              fontSize: 104,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            {site.name}
          </span>
          <span
            style={{
              marginTop: 22,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#2f3437",
              maxWidth: 820,
            }}
          >
            {site.description}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #dcdbd6",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#6f6e6b",
          }}
        >
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
          <span>
            {site.github.status === "live"
              ? site.github.href.replace(/^https?:\/\//, "")
              : ""}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
