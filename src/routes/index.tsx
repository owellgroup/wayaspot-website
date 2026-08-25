import { createFileRoute } from "@tanstack/react-router";
import africaSvgRaw from "@/assets/africa.svg?raw";
import logoUrl from "@/assets/logo.png?url";
import { Countdown } from "@/components/countdown";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WayaSpot - Africa" },
      {
        name: "description",
        content:
          "WayaSpot is launching across Africa in 2027. Something big is coming.",
      },
      { property: "og:title", content: "WayaSpot - Africa" },
      {
        property: "og:description",
        content: "WayaSpot is launching across Africa in 2027.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Spot = {
  id: string;
  name: string;
  /** Exact country centroid (% of map) */
  x: number;
  y: number;
  /** Label parking position in clear space (% of map) */
  lx: number;
  ly: number;
  order: number;
  dur: number;
};

/**
 * Points = path centroids from africa.svg.
 * Labels = fanned callout positions so names never collide.
 */
const SPOTS: Spot[] = [
  { id: "ZA", name: "South Africa", x: 58.68, y: 91.0, lx: 42, ly: 97.2, order: 0, dur: 3.6 },
  { id: "NA", name: "Namibia", x: 51.8, y: 83.46, lx: 24, ly: 86.5, order: 1, dur: 3.9 },
  { id: "BW", name: "Botswana", x: 59.05, y: 82.43, lx: 78, ly: 88.5, order: 2, dur: 4.2 },
  { id: "ZW", name: "Zimbabwe", x: 64.66, y: 77.79, lx: 84, ly: 76.5, order: 3, dur: 3.8 },
  { id: "ZM", name: "Zambia", x: 63.2, y: 69.79, lx: 28, ly: 73.8, order: 4, dur: 4.4 },
  { id: "AO", name: "Angola", x: 51.25, y: 67.14, lx: 18, ly: 61.5, order: 5, dur: 3.5 },
  { id: "TZ", name: "Tanzania", x: 72.19, y: 60.48, lx: 91, ly: 66, order: 6, dur: 4.1 },
  { id: "KE", name: "Kenya", x: 75.88, y: 51.1, lx: 93, ly: 46, order: 7, dur: 3.7 },
];

const africaMarkup = africaSvgRaw
  .replace(/<\?xml[\s\S]*?\?>/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/\s(width|height)="[^"]*"/g, "")
  .replace(/style="stroke-linejoin: round; stroke:#000; fill: none;"/, "");

function Index() {
  return (
    <main className="waya-stage">
      <div className="waya-content">
        <section className="waya-copy">
          <div className="waya-brand">
            <div className="waya-logo-frame">
              <img src={logoUrl} alt="WayaSpot" className="waya-logo" />
            </div>
            <p className="waya-tagline">Africa&apos;s Next Digital Ecosystem</p>
          </div>

          <h1 className="waya-title">Something Big Is Coming</h1>

          <p className="waya-subtitle">Coming Soon 2027</p>

          <Countdown />

          <a
            className="waya-cta"
            href="https://calendly.com/joel-wayaspot/30min"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="waya-cta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 11h18" />
              </svg>
            </span>
            <span className="waya-cta-copy">
              <span className="waya-cta-title">Find out what we are building</span>
              <span className="waya-cta-sub">Support our project · Click to book a presentation</span>
            </span>
            <span className="waya-cta-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </a>

          <div className="waya-story">
            <h2 className="waya-story-title">Expanding Across Africa</h2>
            <p className="waya-story-body">
              Launching first in Namibia, Angola, Zambia, Zimbabwe, South Africa,
              Botswana, Kenya, and Tanzania bringing businesses, services, and
              communities together on one powerful platform. This is only the
              beginning.
            </p>
          </div>
        </section>

        <section className="waya-map-wrap" aria-label="Africa launch map">
          <div className="waya-map">
            <div
              className="waya-map-svg"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: africaMarkup }}
            />

            <svg
              className="waya-callouts"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {SPOTS.map((spot) => {
                const appear = 0.35 + spot.order * 0.2;
                return (
                  <line
                    key={`line-${spot.id}`}
                    className="waya-callout-line"
                    x1={spot.x}
                    y1={spot.y}
                    x2={spot.lx}
                    y2={spot.ly}
                    style={{ animationDelay: `${appear + 0.05}s` }}
                  />
                );
              })}
            </svg>

            {SPOTS.map((spot) => {
              const appear = 0.35 + spot.order * 0.2;
              return (
                <span key={spot.id} className="waya-pin">
                  <span
                    className="waya-spot"
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      animationDelay: `${appear}s`,
                    }}
                    title={spot.name}
                  >
                    <span
                      className="waya-spot-ring"
                      style={{
                        animationDelay: `${appear}s`,
                        animationDuration: `${spot.dur}s`,
                      }}
                    />
                    <span
                      className="waya-spot-ring waya-spot-ring--late"
                      style={{
                        animationDelay: `${appear + spot.dur * 0.35}s`,
                        animationDuration: `${spot.dur}s`,
                      }}
                    />
                    <span
                      className="waya-spot-core"
                      style={{
                        animationDelay: `${spot.order * 0.12}s`,
                        animationDuration: `${spot.dur}s`,
                      }}
                    />
                  </span>

                  <span
                    className="waya-spot-label"
                    style={{
                      left: `${spot.lx}%`,
                      top: `${spot.ly}%`,
                      animationDelay: `${appear + 0.12}s`,
                    }}
                  >
                    {spot.name}
                  </span>
                </span>
              );
            })}
          </div>
        </section>
      </div>

      <footer className="waya-footer">
        <p className="waya-footer-copy">© 2026 WayaSpot</p>
        <p className="waya-footer-note">Built in Africa for Africa.</p>
      </footer>
    </main>
  );
}
