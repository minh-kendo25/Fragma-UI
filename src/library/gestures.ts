const frames: Record<string, string> = {
  Draw: "from{stroke-dasharray:90;stroke-dashoffset:90}to{stroke-dasharray:90;stroke-dashoffset:0}",
  Burst:
    "0%{transform:scale(.72)}36%{transform:scale(1.26);fill:currentColor}62%{transform:scale(.9)}82%{transform:scale(1.06)}",
  Ring: "15%,55%{transform:rotate(-26deg)}35%{transform:rotate(28deg)}70%{transform:rotate(15deg)}86%{transform:rotate(-7deg)}",
  Turn: "to{transform:rotate(360deg)}",
  Drop: "0%,100%{transform:none}34%{transform:translateY(-20%)}60%{transform:translateY(6%) scale(1.12,.84)}80%{transform:translateY(-5%)}",
  Send: "0%,100%{transform:none}35%{transform:translate(45%,-28%);opacity:0}36%{transform:translate(-40%,20%);opacity:0}",
  Pulse: "45%{filter:drop-shadow(0 0 2px currentColor);transform:scale(1.12)}",
  Jump: "20%{transform:scale(1.1,.8)}50%{transform:translateY(-22%) rotate(10deg)}75%{transform:scale(1.06,.92)}",
  Unlock: "45%,75%{transform:translateX(9px) scaleX(-1)}",
  Top: "45%,70%{transform:translateY(7px) rotate(45deg)}",
  Bottom: "45%,70%{transform:translateY(-7px) rotate(-45deg)}",
  Middle: "45%,70%{opacity:0;transform:scaleX(.1)}",
  Rays: "0%,26%{opacity:0;transform:scale(.4)}44%{opacity:1}88%,100%{opacity:0;transform:scale(1.24)}",
  Parcel:
    "0%,5%{opacity:0;transform:translateY(-9px)}24%{opacity:1}52%{transform:translateY(6px);opacity:1}66%,100%{transform:translateY(8px);opacity:0}",
}
export function glyphCSS(effect: string) {
  if (effect === "Static") return ""
  const rules: Record<string, string> =
    effect === "Menu"
      ? {
          " path:nth-of-type(1)": "Top",
          " path:nth-of-type(2)": "Middle",
          " path:nth-of-type(3)": "Bottom",
        }
      : effect === "Unlock"
        ? { " path": "Unlock" }
        : effect === "Draw"
          ? { " > :is(path,line,circle,polyline,rect,ellipse,polygon)": "Draw" }
          : { "": effect }
  if (effect === "Burst") rules[" .fr-rays"] = "Rays"
  if (effect === "Drop") rules[" .fr-dot"] = "Parcel"
  const selector = ".fr-glyph.fr-g" + effect
  return Object.entries(rules)
    .map(([suffix, key]) => {
      const animate =
        "animation:frG" + key + " var(--g-time,640ms) cubic-bezier(.23,.72,.22,1) both;"
      return (
        "@keyframes frG" +
        key +
        "{" +
        frames[key] +
        "}\n" +
        selector +
        suffix +
        "{transform-box:fill-box;transform-origin:" +
        (key === "Ring" ? "50% 5%" : "center") +
        "}\n@media(prefers-reduced-motion:no-preference){" +
        selector +
        ".fr-play" +
        suffix +
        "{" +
        animate +
        "}\n:is(button,a):is(:hover,:focus-visible) " +
        selector +
        suffix +
        ", " +
        selector +
        ":hover" +
        suffix +
        "{" +
        animate.replace("frG", "frH") +
        "}}\n@keyframes frH" +
        key +
        "{" +
        frames[key] +
        "}"
      )
    })
    .join("\n")
}
