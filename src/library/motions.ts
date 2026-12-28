export type Motion = {
  name: string
  group: string
  duration: number
  frames: string
  interaction?: "tilt" | "magnet"
}
const m =
  (group: string) =>
  (
    name: string,
    duration: number,
    frames: string,
    interaction?: Motion["interaction"],
  ): Motion => ({ group, name, duration, frames, interaction })
const rise = m("Entrance"),
  physics = m("Physics"),
  fx = m("Effects"),
  scroll = m("Scroll"),
  hover = m("Hover")
export const motions = [
  rise(
    "Curtain",
    820,
    "0%{clip-path:inset(0 100% 0 0);transform:translateX(-12%)}100%{clip-path:inset(0)}",
  ),
  physics(
    "Rubber",
    770,
    "0%,100%{transform:none}30%{transform:scale(1.2,.78)}43%{transform:scale(.86,1.15)}60%{transform:scale(1.09,.93)}78%{transform:scale(.96,1.04)}",
  ),
  fx(
    "Prism",
    930,
    "0%,100%{filter:none}33%{filter:drop-shadow(8px 0 #ff3277) drop-shadow(-8px 0 #3fe9ed);transform:skew(-8deg)}48%{transform:skew(4deg)}70%{filter:drop-shadow(-3px 0 #ff3277) drop-shadow(3px 0 #3fe9ed)}",
  ),
  hover("Magnetic", 600, "45%{transform:translate(8%,-6%)}", "magnet"),
  scroll(
    "Horizon",
    960,
    "from{transform:perspective(850px) rotateX(-65deg) translateY(24%);opacity:0}",
  ),
  rise(
    "Aperture",
    940,
    "0%{clip-path:circle(0% at 65% 40%)}100%{clip-path:circle(102% at 65% 40%)}",
  ),
  physics(
    "Floor bounce",
    1050,
    "0%{transform:translateY(-55%)}33%{transform:scale(1.12,.86) translateY(8%)}51%{transform:translateY(-22%)}68%{transform:scale(1.05,.93)}81%{transform:translateY(-8%)}93%{transform:scale(1.02,.98)}",
  ),
  fx("Light sweep", 1100, "0%{mask-position:100% 0}100%{mask-position:0 0}"),
  hover(
    "Parallax",
    780,
    "45%{transform:perspective(650px) rotateY(20deg) rotateX(-10deg)}",
    "tilt",
  ),
  scroll(
    "Diagonal",
    840,
    "from{clip-path:polygon(0 0,0 0,-30% 100%,0 100%)}to{clip-path:polygon(0 0,130% 0,100% 100%,0 100%)}",
  ),
  rise(
    "Page hinge",
    880,
    "from{transform:perspective(900px) rotateY(-88deg);opacity:.2}to{transform:perspective(900px) rotateY(0)}",
  ),
  physics(
    "Pendulum",
    1250,
    "0%{transform:rotate(-32deg)}26%{transform:rotate(20deg)}48%{transform:rotate(-12deg)}68%{transform:rotate(7deg)}84%{transform:rotate(-3deg)}",
  ),
  fx(
    "Signal cut",
    670,
    "20%,44%{transform:translateX(5%) skew(-6deg);clip-path:inset(0 0 45% 0)}22%,50%{transform:translateX(-3%);clip-path:inset(55% 0 0 0)}60%{clip-path:inset(0)}",
  ),
  hover(
    "Lift",
    390,
    "to{transform:translateY(-7px) scale(1.035);filter:drop-shadow(0 14px 9px #0003)}",
  ),
  scroll("Close up", 1100, "from{transform:scale(.65) rotate(-9deg);opacity:0}"),
  rise("Focus pull", 720, "from{filter:blur(10px);opacity:0;transform:scale(1.13)}"),
  physics(
    "Slingshot",
    980,
    "0%{transform:translateX(-48%) scaleX(.7)}47%{transform:translateX(8%) scaleX(1.16)}68%{transform:translateX(-5%) scaleX(.94)}85%{transform:translateX(1%)}",
  ),
  fx(
    "Solarize",
    1120,
    "0%,100%{filter:none}45%{filter:hue-rotate(160deg) saturate(2.6) contrast(1.4)}",
  ),
  hover(
    "Paper tilt",
    430,
    "to{transform:perspective(700px) rotate(-5deg) rotateY(-16deg) scale(1.05)}",
  ),
  scroll("Letterbox", 1150, "0%{clip-path:inset(49.5% 0)}100%{clip-path:inset(0)}"),
  rise("Spiral", 900, "from{opacity:0;transform:scale(.2) rotate(-190deg)}"),
  physics(
    "Tremor",
    580,
    "10%,42%{transform:translateX(5px)}25%,57%{transform:translateX(-5px)}70%{transform:translateX(3px)}85%{transform:translateX(-2px)}",
  ),
  fx(
    "Iris bloom",
    900,
    "0%,100%{filter:none}48%{filter:brightness(1.32) drop-shadow(0 0 15px var(--fr-accent,currentColor));transform:scale(.94)}",
  ),
  hover("Squeeze", 340, "to{transform:scale(.92,.98);filter:contrast(1.22)}"),
  scroll("Slide track", 880, "from{opacity:0;transform:translateX(24%) skewX(-12deg)}"),
]
export const easings = {
  Silk: "cubic-bezier(.22,.74,.2,1)",
  Snap: "cubic-bezier(.8,0,.2,1)",
  Linear: "linear",
  Soft: "ease-in-out",
}
export const motionClass = (motion: Motion) => "frFx" + motion.name.replaceAll(" ", "")
export function motionCSS(motion: Motion, time: number, ease: string, id = motionClass(motion)) {
  const s = "." + id,
    hover = motion.group === "Hover",
    scroll = motion.group === "Scroll"
  const prop =
    (motion.name === "Light sweep"
      ? "mask-image:linear-gradient(115deg,#000 36%,#0003 50%,#000 64%);mask-size:320% 100%;"
      : "") +
    (motion.name === "Page hinge"
      ? "transform-origin:left center;"
      : motion.name === "Pendulum"
        ? "transform-origin:50% 0;"
        : "")
  const anim = time + "ms " + ease + " " + (hover && !motion.interaction ? "forwards" : "backwards")
  const on = s + ":is(:hover,:focus-within)"
  return (
    '/* <div class="' +
    id +
    (scroll ? " fr-in" : "") +
    '"><div class="fr-actor">…</div></div>' +
    (scroll
      ? " Toggle fr-in on viewport entry."
      : motion.interaction
        ? " Set --fx and --fy from -1 to 1 on pointer move."
        : "") +
    " */\n@keyframes " +
    id +
    "{" +
    motion.frames +
    "}\n@media(prefers-reduced-motion:no-preference){\n" +
    s +
    " > .fr-actor{" +
    prop +
    "}\n" +
    (hover
      ? ""
      : s + (scroll ? ".fr-in" : "") + " > .fr-actor{animation:" + id + " " + anim + "}\n") +
    (motion.interaction
      ? s +
        " > .fr-actor{transition:transform " +
        Math.round(time * 0.24) +
        "ms " +
        ease +
        "}\n" +
        on +
        " > .fr-actor{transform:" +
        (motion.interaction === "tilt"
          ? "perspective(850px) rotateX(calc(var(--fy,-.35) * -15deg)) rotateY(calc(var(--fx,.4) * 15deg))"
          : "translate(calc(var(--fx,.35) * 16px),calc(var(--fy,-.35) * 16px))") +
        "}"
      : hover
        ? on + " > .fr-actor{animation:" + id + " " + anim + "}"
        : "") +
    "\n}"
  )
}
