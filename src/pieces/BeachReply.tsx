import { useState } from "react"
import { ArrowUp, MessageCircle } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function BeachReply({ bend }: { bend?: number } = {}) {
  const [text, write] = useState("See you there"),
    [reply, send] = useState("")
  return (
    <div className="fg-beachreply">
      <div className="world">
        <div className="chat">
          <div className="row">
            <MessageCircle />
            Sunset at six?
          </div>
          <output key={reply}>{reply}</output>
          <form
            className="pane row"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim()) {
                send(text.trim())
                write("")
              }
            }}
          >
            <Optic liquid power={bend} blur={5} tint="#10172755" />
            <input
              aria-label="Local reply"
              maxLength={52}
              value={text}
              onChange={(e) => write(e.target.value)}
              placeholder="Reply…"
            />
            <button type="submit" aria-label="Send reply" disabled={!text.trim()}>
              <ArrowUp />
            </button>
          </form>
        </div>
      </div>
      <style>{`
.fg-beachreply{position:relative;width:100%;height:100%;isolation:isolate;container-type:size;overflow:hidden;color:white;background:linear-gradient(0deg,#1f113099,#ee754344),url(/images/1470252649378-9c29740c9fa8.webp) center/cover;
& *{box-sizing:border-box}
& .world{position:absolute;inset:0;display:grid;place-items:center;font:550 min(3.45cqw,5.1cqh,28px)/1.24 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em}
& button,& input{font:inherit;color:inherit;margin:0;cursor:pointer;touch-action:manipulation}
& button{border:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;padding:0;background:none;position:relative;border-radius:99px;transition:scale calc(120ms / var(--fg-rate,1)),background-color calc(220ms / var(--fg-rate,1))}
& button:hover:not(:disabled):not([aria-pressed=true]){background-color:#ffffff21}& button:active{scale:.93}
& :focus-visible{outline:2px solid white;outline-offset:2px;box-shadow:0 0 0 5px #091731}
& svg.lucide{width:1.48em;height:1.48em;flex:none;stroke-width:1.85}
& .pane{position:relative;isolation:isolate;text-shadow:0 1px 4px #09173355}
& .row{display:flex;align-items:center;gap:.65em}
& .chat{width:24em;display:flex;flex-direction:column;gap:.9em}& .chat>div{align-self:flex-start;background:#18132399;padding:1em;border-radius:1.6em 1.6em 1.6em .2em}& output{align-self:flex-end;background:#fff3d7;color:#452637;max-width:85%;overflow-wrap:anywhere;padding:.8em 1.2em;border-radius:1.7em 1.7em .2em 1.7em;animation:BeachReplyMotion calc(340ms / var(--fg-rate,1)) ease-out}& output:empty{visibility:hidden}& form{padding:.45em .45em .45em 1.4em;border-radius:4em;background:#1c132655}& input{flex:1;min-width:0;border:0;background:none;cursor:text}& input::placeholder{color:white}& button{width:3.6em;height:3.6em;background:#fff;color:#612847}& button:disabled{opacity:.5}
}
@keyframes BeachReplyMotion{from{translate:1em 3em;scale:.65;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-beachreply *,.fg-beachreply *::before,.fg-beachreply *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
