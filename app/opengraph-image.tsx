import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0A0A0F, #13131F)",
          color: "#F8FAFC",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -2,
            maxWidth: 900,
          }}
        >
          Stop working for free.
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            color: "#A5B4FC",
            maxWidth: 900,
          }}
        >
          ScopeGuard AI — instant scope creep detection for freelancers.
        </div>
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#94A3B8",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            }}
          />
          scopeguard.ai
        </div>
      </div>
    ),
    size
  );
}
