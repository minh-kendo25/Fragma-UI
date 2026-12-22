// Lift the whole word from below. Only the timing and tilt vary by letter,
// so each glyph stays above its own place in the finished word.
export function tossLetter(index: number, count: number) {
  const lane = (2 * index) / (count - 1) - 1
  const frames: Keyframe[] = [
    {
      offset: 0,
      transform: `translateY(calc(50dvh + 0.65em)) rotateX(-12deg) rotateZ(${lane * 3}deg)`,
      // Quadratic ease-out: vertical speed falls steadily to zero at the apex.
      easing: "cubic-bezier(0.3333, 0.6667, 0.6667, 1)",
    },
    {
      offset: 0.71,
      transform: `translateY(max(-0.18em, -4dvh)) rotateX(3deg) rotateZ(${-lane}deg)`,
      easing: "cubic-bezier(0.42, 0, 0.58, 1)",
    },
    { offset: 1, transform: "translateY(0) rotateX(0deg) rotateZ(0deg)" },
  ]
  // The palm lifts the middle first; the outer letters follow a beat later.
  return { frames, delay: 24 + Math.abs(lane) * 28 + index * 7, duration: 780 }
}
