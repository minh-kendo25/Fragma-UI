// The origin of each letter is its final typeset position, not the viewport center.
export function tossLetter(
  index: number,
  count: number,
  homeX: number,
  width: number,
  height: number,
) {
  const random = (low: number, high: number) => low + Math.random() * (high - low)
  const lane = (2 * index) / (count - 1) - 1
  const side = lane === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(lane)
  const launchX = (lane * random(0.14, 0.48) + random(-0.17, 0.17)) * width - homeX
  const drift = side * random(0.08, 0.24) * Math.min(width, height)
  const depth = random(230, 390)
  const rise = random(1.08, 1.23)
  const fall = random(1.02, 1.72)
  const turns = [360, random(130, 230), random(55, 120)]
  const spin = turns.map((_, axis) => turns[(axis + index) % 3] * (Math.random() < 0.5 ? -1 : 1))
  const frames: Keyframe[] = []
  // A quadratic arc gives constant downward acceleration. Sample it once and let
  // the compositor interpolate transforms. The short final rebound catches the type.
  for (let i = 0; i <= 32; i++) {
    const t = i / 32
    const arc = 4 * t * (1 - t)
    const x = launchX * (1 - t) + drift * arc
    const y = height * (1 - t) * (rise - (rise + fall) * t)
    const z = -depth * (1 - t) + 65 * arc
    const remaining = (1 - t) * (1 + 0.45 * t)
    const [rx, ry, rz] = spin.map((angle) => angle * remaining)
    frames.push({
      offset: t * 0.84,
      transform: `translate3d(${x}px,${y}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
    })
  }
  frames.push(
    { offset: 0.89, transform: `translate3d(0, .036em, 18px) rotateZ(${side * 2}deg)` },
    { offset: 0.95, transform: "translate3d(0,-.012em,0)" },
    { offset: 1, transform: "none" },
  )
  return { frames, delay: index * 36 + random(0, 14), duration: random(650, 735) }
}
