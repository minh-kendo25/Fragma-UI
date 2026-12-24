import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

const defaultLabels = {
  title: "Find us.",
  lisbon: "Lisbon",
  hanoi: "Hà Nội",
  lima: "Lima",
}

export default function AtlasFooter({
  labels = defaultLabels,
  domain = "studio.example",
}: { labels?: typeof defaultLabels; domain?: string } = {}) {
  const cities = [
    [labels.lisbon, "lis", 0.44, 0.34],
    [labels.hanoi, "han", 0.78, 0.49],
    [labels.lima, "lim", 0.26, 0.68],
  ] as const
  const [i, visit] = useState(1)
  const land = [
    [0.2, 0.3, 0.15, 0.15],
    [0.28, 0.61, 0.065, 0.25],
    [0.54, 0.54, 0.09, 0.22],
    [0.65, 0.28, 0.21, 0.15],
    [0.78, 0.4, 0.08, 0.13],
    [0.84, 0.73, 0.085, 0.09],
  ]

  return (
    <div className="fg-atlasfooter">
      <section>
        <footer>
          <strong>{labels.title}</strong>
          <div className="map">
            <svg viewBox="0 0 300 140" aria-hidden="true">
              {land.map(([x, y, w, h], n) => (
                <ellipse
                  key={n}
                  cx={x * 300}
                  cy={y * 140}
                  rx={w * 300}
                  ry={h * 140}
                  transform={"rotate(" + (n % 2 ? -13 : 15) + " " + x * 300 + " " + y * 140 + ")"}
                />
              ))}
            </svg>
            {cities.map(([name, , x, y], j) => (
              <button
                type="button"
                key={j}
                aria-label={name}
                aria-pressed={i === j}
                style={{ left: x * 100 + "%", top: y * 100 + "%" }}
                onClick={() => visit(j)}
              >
                <i />
              </button>
            ))}
          </div>
          <div className="link">
            <b>{cities[i][0]}</b>
            <a href={"mailto:" + cities[i][1] + "@" + domain}>
              {cities[i][1]}@{domain}
              <ArrowUpRight />
            </a>
          </div>
        </footer>
      </section>
      <style>{`
.fg-atlasfooter {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 var(--fg-sans, "Inter Variable",
    system-ui,
    sans-serif);
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: #f1efdf;
  color: #163b32;
  & section {
    width: 24em;
  }
  & strong:lang(vi) { font-size: 1.94em; line-height: 1.2; }
  & strong {
    position: absolute;
    font: italic 2.4em/1 var(--fg-serif, Georgia);
    letter-spacing: -0.07em;
    z-index: 1;
  }
  & .map {
    position: relative;
    width: 100%;
    aspect-ratio: 300/140;
    margin-top: 2.55em;
  }
  & .map svg {
    fill: #70937d;
    mask-image: radial-gradient(#000 38%, transparent 44%);
    mask-size: 0.45em 0.45em;
  }
  & button {
    position: absolute;
    translate: -50% -50%;
    width: 3em;
    height: 3em;
    border-radius: 50%;
  }
  & i {
    width: 0.95em;
    height: 0.95em;
    border-radius: 50%;
    background: #1a4c3d;
    box-shadow: 0 0 0 0.2em #f1efdf;
  }
  & button[aria-pressed="true"] i {
    background: var(--fg-accent,#f4572d);
    animation: cityPing calc(2s / var(--fg-rate,1)) infinite;
  }
  & .link,
  & a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #264234;
    padding-top: 1em;
  }
  & a {
    border: none;
    padding: 0;
    gap: 0.6em;
    color: inherit;
  }
  & b {
    font-size: 1.6em;
    letter-spacing: -0.055em;
  }
}
@keyframes cityPing {
  to {
    box-shadow: 0 0 0 1.1em transparent;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-atlasfooter *,
  .fg-atlasfooter *::before,
  .fg-atlasfooter *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

.fg-atlasfooter .link{flex-wrap:wrap;gap:.4em .8em}
.fg-atlasfooter .link b{white-space:nowrap;font-size:1.35em}
.fg-atlasfooter .link a{overflow-wrap:anywhere;min-width:0;font-weight:600}
.fg-atlasfooter .map button:focus-visible{outline:3px solid #172d27;outline-offset:3px}
`}</style>
    </div>
  )
}
