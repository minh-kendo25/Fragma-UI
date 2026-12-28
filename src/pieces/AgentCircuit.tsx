import { useState, useEffect, useId } from "react"
import {
  Network,
  ScanText,
  Brain,
  Files,
  ShieldCheck,
  Send,
  Play,
  Pause,
  RotateCcw,
  Check,
} from "lucide-react"
const nodes = [
  { name: "Intake", Icon: ScanText, x: 10, y: 52, tokens: 120, result: "Brief received" },
  { name: "Retrieve", Icon: Files, x: 30, y: 31, tokens: 380, result: "3 documents matched" },
  { name: "Reason", Icon: Brain, x: 50, y: 64, tokens: 920, result: "Draft assembled" },
  { name: "Review", Icon: ShieldCheck, x: 70, y: 31, tokens: 316, result: "3 references checked" },
  { name: "Send", Icon: Send, x: 90, y: 52, tokens: 80, result: "Sample reply ready" },
]
const paths = [
  "M60 95 C140 95 100 52 180 52",
  "M180 52 C260 52 220 118 300 118",
  "M300 118 C380 118 340 52 420 52",
  "M420 52 C490 52 460 95 540 95",
]
export default function AgentCircuit({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const uid = useId()
  const [step, move] = useState(2),
    [playing, run] = useState(false),
    [fast, mode] = useState(false)
  const ticks = nodes.map((n) => Math.round(n.tokens * (fast ? 0.55 : 1)))
  const total = ticks.slice(0, step + 1).reduce((a, b) => a + b, 0)
  const done = step === nodes.length - 1
  useEffect(() => {
    if (!playing || paused) return
    if (done) {
      run(false)
      return
    }
    const id = window.setTimeout(
      () => move((n) => Math.min(n + 1, nodes.length - 1)),
      (fast ? 680 : 1080) / speed,
    )
    return () => window.clearTimeout(id)
  }, [playing, done, step, fast, paused, speed])
  return (
    <div className="fg-agentcircuit">
      <div className="db" lang="en">
        <div className="ac-top">
          <b>
            <Network /> Relay <span>/ Agents</span>
          </b>
          <button
            type="button"
            aria-pressed={fast}
            onClick={() => {
              mode(!fast)
              move(0)
              run(false)
            }}
          >
            {fast ? "Lite" : "Pro"} model ⇄
          </button>
          <button
            type="button"
            className="ac-run"
            onClick={() => {
              if (done) move(0)
              run(done || !playing)
            }}
          >
            {done ? <RotateCcw /> : playing ? <Pause /> : <Play />}{" "}
            {done ? "Replay" : playing ? "Pause" : "Run flow"}
          </button>
        </div>
        <div className="ac-map">
          <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id={uid} width="11" height="11" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="1" fill="#fff" opacity=".14" />
              </pattern>
            </defs>
            <rect width="600" height="200" fill={"url(#" + uid + ")"} />
            {paths.map((d, i) => (
              <g key={d}>
                <path d={d} stroke="#40395b" fill="none" strokeWidth="2" />
                <path
                  d={d}
                  stroke={i < step ? "#bca0ff" : "#68568c"}
                  strokeWidth="3"
                  fill="none"
                  pathLength="100"
                  className={i < step ? "ac-lit" : ""}
                />
                {i === step - 1 && (
                  <path
                    d={d}
                    pathLength="100"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="5 95"
                    className="ac-pulse"
                    key={step}
                  />
                )}
              </g>
            ))}
          </svg>
          {nodes.map(({ name, x, y, Icon }, i) => (
            <button
              type="button"
              key={name}
              className="ac-node"
              aria-pressed={i === step}
              data-past={i < step}
              style={{ left: x + "%", top: y + "%" }}
              onClick={() => {
                move(i)
                run(false)
              }}
            >
              <i>
                <Icon />
                {i < step && <Check />}
              </i>
              <b>{name}</b>
            </button>
          ))}
        </div>
        <div className="ac-log" aria-live="polite">
          <div>
            <div className="code">
              0{step + 1} / 05 · {done ? "COMPLETE" : playing ? "RUNNING" : "TRACE"}
            </div>
            <b>{nodes[step].result}</b>
          </div>
          <div>
            <div className="code">TOKENS</div>
            <strong>{total}</strong>
          </div>
          <div>
            <div className="code">SIM. COST</div>
            <strong>${((total * (fast ? 0.01 : 0.04)) / 1000).toFixed(3)}</strong>
          </div>
        </div>
      </div>
      <style>{`.fg-agentcircuit{
position:relative;width:100%;height:100%;container-type:size;contain-intrinsic-height:440px;isolation:isolate;overflow:hidden;text-align:left;font-variant-numeric:tabular-nums;
& *{box-sizing:border-box}
& .db{position:relative;height:100%;display:flex;flex-direction:column;font:520 min(3.5cqw,6.15cqh,32px)/1.22 var(--fg-sans,Inter,Arial,sans-serif);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
& button{font:inherit;letter-spacing:inherit;border:0;padding:0;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
& button:disabled{opacity:.45;cursor:default}
& button:active:enabled{scale:.97}
& :focus-visible{outline:2px solid currentColor;outline-offset:-2px;box-shadow:0 0 0 2px #808080}
& .lucide{width:1.15em;height:1.15em;flex:none;vertical-align:middle}
& .code{font:600 .76em/1.35 var(--fg-mono,ui-monospace,monospace);letter-spacing:.04em}
@container (aspect-ratio < 1){& .db{font-size:min(4cqw,3.72cqh,27px)}}
background:#100e1b;color:#faf7ff;
& .ac-top,& .ac-top b,& .ac-top button,& .ac-log{display:flex;align-items:center;gap:.55em}
& .ac-top{padding:.85em 1em;border-bottom:1px solid #39334e}
& .ac-top b{margin-right:auto;font-size:1.1em}
& .ac-top b svg,& .code{color:#c4afff}
& .ac-top b span{color:#aea3c2;font-size:.8em}
& .ac-top button{font-size:.85em;padding:.6em .8em;border:1px solid #544667;border-radius:.6em}
& .ac-top .ac-run{color:#221240;background:var(--fg-accent,#c8b0ff);font-weight:750}
& .ac-map{position:relative;flex:1;background:radial-gradient(ellipse at center,#271a45,transparent 72%)}
& .ac-map>svg{width:100%;height:100%;position:absolute}
& .ac-lit{filter:drop-shadow(0 0 4px #9f75ff)}
& .ac-pulse{animation:relaySignal calc(.8s / var(--fg-rate,1)) ease-out both}
@keyframes relaySignal{from{stroke-dashoffset:5}to{stroke-dashoffset:-91}}
& .ac-node{position:absolute;translate:-50% -50%;display:grid;justify-items:center;gap:.32em;width:17%;border-radius:.55em}
& .ac-node i{border:1px solid #5e526e;background:#1a1729;display:grid;place-items:center;border-radius:.76em;width:2.65em;height:2.65em;color:#c4b7da;position:relative;transition:box-shadow .25s,background .25s}
& .ac-node i svg:first-child{width:1.45em;height:1.45em}
& .ac-node i svg+svg{position:absolute;top:-.35em;right:-.35em;background:#b9f1de;color:#163632;border-radius:50%;padding:.15em}
& .ac-node b{font-size:.8em;background:#171226;border-radius:.4em;padding:.13em .3em}
& .ac-node[aria-pressed=true] i{background:#d7c4ff;color:#22113d;box-shadow:0 0 0 .26em #8856ff42,0 0 2em #8856ffb3}
& .ac-node[data-past=true] i,& .ac-node:hover:not([aria-pressed=true]) i{border-color:#bb98ff;color:#c2aaff}
& .ac-log{gap:1.1em;padding:.9em 1.1em;border-top:1px solid #39334e;background:#1c172c}
& .ac-log>div:first-child{flex:1}
& .ac-log b{font-size:.9em}
& .ac-log strong{font-size:1.15em}
@container (aspect-ratio < 1){& .ac-top b span{display:none}& .ac-node i{width:3.3em;height:3.3em}& .ac-log{display:grid;grid-template-columns:1fr 1fr;gap:.45em}& .ac-log>div:first-child{grid-column:1/-1}}
}
@media(prefers-reduced-motion:reduce){.fg-agentcircuit *,.fg-agentcircuit *::before,.fg-agentcircuit *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
