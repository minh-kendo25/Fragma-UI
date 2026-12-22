import * as React from "react"
import { Surface } from "../fx/Surface"

const defaultLabels = { word: "flow", invert: "Invert ink" }

function inkFont(root: HTMLElement | null, word: string) {
  const family = root && getComputedStyle(root).getPropertyValue("--fg-sans").trim()
  const latin = /^[\p{Script=Latin}\s]+$/u.test(word)
  return {
    font: (latin ? "italic " : "") + "900 420px " + (family || "Arial, sans-serif"),
    tracking: latin ? "-23px" : "-7px",
    lang: root?.closest("[lang]")?.getAttribute("lang") || "en",
  }
}

// The undistorted word and the refracted samples share this one texture.
// Fit the actual ink bounds, including Vietnamese accents and italic overhang.
function printInk(root: HTMLElement | null, word: string) {
  const canvas = document.createElement("canvas")
  const { font, tracking, lang } = inkFont(root, word)
  canvas.lang = lang
  canvas.width = 2048
  canvas.height = 1024
  const c = canvas.getContext("2d")!
  c.fillStyle = "#000"
  c.fillRect(0, 0, canvas.width, canvas.height)
  c.fillStyle = "#fff"
  c.font = font
  c.letterSpacing = tracking
  c.textAlign = "left"
  const m = c.measureText(word)
  const width = m.actualBoundingBoxRight + m.actualBoundingBoxLeft
  const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
  const scale = Math.min(1000 / Math.max(width, 1), 358 / Math.max(height, 1))
  c.translate(canvas.width / 2, canvas.height / 2)
  c.scale(scale, scale)
  c.fillText(
    word,
    (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
    (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
  )
  return canvas
}

const mercury = {
  grid: [1, 1] as [number, number],
  vertex: `attribute vec2 uv;void main(){gl_Position=vec4(uv*2.-1.,0.,1.);}`,
  fragment: `
precision highp float;
uniform vec2 size;
uniform vec4 state;
uniform sampler2D poster;
float fuse(float a,float b){
 float r=mix(.083,.16,state.w);
 float h=max(r-abs(a-b),0.)/r;
 return min(a,b)-h*h*r*.25;
}
float field(vec2 p){
 float t=state.x*.69;
 float a=length(p-.165*vec2(sin(t),cos(1.4*t))-state.yz*.34)-.223;
 float b=length(p-.4*vec2(cos(t+.43),.63*sin(t+.43)))-.138;
 float c=length(p+.39*vec2(cos(t-.43),.62*sin(t-.43)))-.122;
 float d=length(p-vec2(.48*sin(1.7*t+.65),.336*cos(t*1.22+.85)))-.067;
 float e=length(p+.43*vec2(sin(1.4*t+.9),.67*cos(1.1*t+.2)))-.053;
 return fuse(fuse(a,b),fuse(c,fuse(d,e)));
}
vec3 art(vec2 p){
 vec2 grid=abs(fract(p*10.+.5)-.5);
 float line=1.-smoothstep(.003,.021,min(grid.x,grid.y));
 float word=texture2D(poster,clamp(.5+p*vec2(.5,-1.),.001,.999)).r;
 vec3 blue=vec3(.042,.185,.86)+p.y*.09;
 vec3 lime=vec3(.87,1.,.35);
 vec3 base=mix(blue,lime,state.w);
 return mix(base+line*mix(.26,-.19,state.w),mix(lime,blue,state.w),word);
}
void main(){
 vec2 p=(gl_FragCoord.xy-size*.5)/min(size.y,size.x*.72);
 float d=field(p);
 vec3 color=art(p);
 float shade=field(p+vec2(-.02,.043));
 color*=1.-.55*exp(-max(0.,shade)*21.);
 color+=.23*exp(-abs(shade+.016)*75.);
 if(d<.003){
   vec2 h=vec2(.002,0.);
   vec2 grad=vec2(field(p+h)-field(p-h),field(p+h.yx)-field(p-h.yx))/.004;
   vec3 n=normalize(vec3(grad*exp(d*7.),sqrt(max(.001,-d*6.))));
   vec2 offset=n.xy*(.072+.11*length(n.xy));
   vec3 drop=vec3(art(p-1.06*offset).r,art(p-offset).g,art(p-.94*offset).b);
   vec3 r=reflect(vec3(0.,0.,-1.),n);
   float rim=pow(1.-n.z,2.);
   float bright=smoothstep(.89,.995,dot(r,normalize(vec3(-.45,.86,.36))));
   float glint=smoothstep(.965,.997,abs(dot(r,normalize(vec3(-.55,.83,-.3)))));
   drop=mix(drop,vec3(.75,.92,1.),rim*.79+.10);
   drop*=1.-.56*exp(-abs(d+.014)*152.);
   drop+=.94*bright+glint+.8*exp(-abs(d+.004)*430.)+.27*pow(max(0.,-r.y),8.);
   color=mix(color,drop,1.-smoothstep(-.002,.002,d));
 }
 gl_FragColor=vec4(color,1.);
}`,
}
export default function MercuryType({
  labels = defaultLabels,
  paused = false,
  speed = 1,
  intensity = 1,
}: { labels?: typeof defaultLabels; paused?: boolean; speed?: number; intensity?: number } = {}) {
  const root = React.useRef<HTMLDivElement>(null)
  const word = labels.word.normalize("NFC")
  const [revision, redraw] = React.useReducer((n: number) => n + 1, 0)
  React.useEffect(() => {
    if (!document.fonts || !word) return
    const { font } = inkFont(root.current, word)
    if (document.fonts.check(font, word)) return
    let active = true
    document.fonts.load(font, word).then(
      () => {
        if (active) redraw()
      },
      () => {
        /* Keep the system font on network failure. */
      },
    )
    return () => {
      active = false
    }
  }, [word])
  const scene = React.useMemo(
    () => ({ ...mercury, texture: () => printInk(root.current, word) }),
    [word, revision],
  )
  return (
    <div className="fg-mercurytype" ref={root}>
      <Surface
        scene={scene}
        label={labels.invert + " · " + word}
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <span className="fallback">{word}</span>
      </Surface>
      <style>{`
.fg-mercurytype{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 var(--fg-sans, "Inter Variable",system-ui,sans-serif);color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#173de4;& .fallback{font:italic 900 min(36cqw,46cqh)/1.15 var(--fg-sans, Arial);letter-spacing:-.065em;color:#d9ff57}
& .fallback:is(:lang(ja),:lang(ko),:lang(zh)){font-style:normal;letter-spacing:-.02em}
& .fallback:before{content:"";position:absolute;inset:21% 32%;border-radius:100%;box-shadow:inset 3px 5px 7px white,0 12px 20px #0007;backdrop-filter:blur(4px)}
& [aria-pressed=true] .fallback{filter:hue-rotate(180deg)}

}

@media(prefers-reduced-motion:reduce){.fg-mercurytype *,.fg-mercurytype *::before,.fg-mercurytype *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
