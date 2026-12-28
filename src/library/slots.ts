// Only expose Mix where the preview and portable source share an icon slot.
export const slotIcons: Record<string, string> = {
  LaunchButton: "ArrowUpRight",
  PulseLike: "Heart",
  ShopHeader: "Flower",
  NoteComposer: "Send",
  PostFooter: "ArrowRight",
  PaceShift: "ShoppingBag",
  CounterClub: "ShoppingBag",
  RackSignal: "Server",
}
export const slots = Object.keys(slotIcons)
