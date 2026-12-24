# Designing for Fragma UI

A visitor should be able to tell what a sample does, try it, and take the same behavior into their app. Start with [the review of the first 270 pieces](design-review.md). Keep the collection size stable during this pass.

## Before opening an editor

Write down the user's verb, the visible result and one reason the interaction belongs to this object. Pick two neighboring samples in the same category. Sketch all three at thumbnail size in grayscale. If the only difference is the tint, change the hierarchy, silhouette or interaction.

For a record sleeve the verb is **pull**. A disc emerging explains why tracks are revealed. For a music loop the verb is **play**. Its eight accents follow the notes. For a copy key the verb is **copy**. The check appears only after the clipboard accepts the text.

## Composition

- Give the action the clearest contrast. Reserve secondary type for information that helps someone decide or recover. Use real labels and plausible data.
- Design a distinct silhouette per family. A harbor needs a waterline and reflections. A mountain needs overlapping ridges. A utility such as an OTP form benefits from familiar alignment and predictable focus.
- Treat material as a constraint. Glass needs visible detail behind it and a legible surface without blur. Paper has an edge, grain and a fold. Keep one consistent light direction.
- Check the preview with the longest available Vietnamese and CJK labels. Preserve accents and font fallback, avoid truncating the action, and keep hit targets usable when the display is narrow.

## Interaction and motion

| Phase | Design question | Check |
| --- | --- | --- |
| Rest | What can I do here? | Hide the caption and try the demo. |
| Input | Does it follow my hand? | During drag, follow the pointer directly. Allow vertical page scroll where possible. |
| Release | What changed? | Pick an endpoint from intent, settle once, and support cancellation. |
| Waiting | What is actually happening? | Use the real progress or audio clock where one exists. Distinguish timed simulations. |
| Error | How do I recover? | Handle denial and retry. Announce success only after it happens. |
| Exit | Can I resume? | Restore keyboard focus. Stop timers, animation work and audio when appropriate. |

Use 80–160 ms for a press and 180–350 ms for a small reveal as starting points. A heavier object may travel longer. Explain longer delays by distance or sequencing. Keep copy timeouts, data updates and assistive announcements independent of animation events. Avoid a permanent loop on every decoration. When motion is reduced, keep state changes visible and skip decorative travel.

## Review before shipping

1. Compare the gallery, expanded demo and exported source. Try a 320 × 205 tile, a 390px phone viewport and a desktop viewport. Check both light and dark artwork where supported.
2. Exercise pointer, touch, keyboard, rapid repeats, cancellation, loss of focus and reduced motion. Preserve native keyboard behavior. Never require dragging alone.
3. Check CPU work at rest and after leaving the viewport. Prefer transforms and opacity. Use one clock for related changes. Avoid a render loop per decoration.
4. Keep each sample copyable, styles scoped and asset licenses documented. Synchronize registry descriptions, AI prompt data, tuning options and regression tests. Follow [CONTRIBUTING](../CONTRIBUTING.md).

## Reference questions

Use [Dribbble](https://dribbble.com/) for gestures, [Behance](https://www.behance.net/) for flows, [Pinterest](https://www.pinterest.com/) for materials and [Awwwards](https://www.awwwards.com/) for pacing. Study how [affectUI](https://www.affectui.com/) communicates work, how [HorizonX](https://horizonx.so/) stages texture, how [Libraries.dev](https://libraries.dev/) maps input to feedback and how [Transitions](https://transitions.dev/) connects states. Record the principle and create original assets and code.
