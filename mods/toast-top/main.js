// Takes every notification Herdr hands to the layout's toast mod, passes it
// to toast-stack (a floating block at the top right) through shared state,
// and closes its own bottom-right overlay at once.

import { View, div } from "gpui-kit";
import { props, closeOverlay, shared, setShared } from "herdr";

const KEY = "toast-stack.items"; // also read by mods/toast-stack
const DEFAULT_TIMEOUT = 6000;

export default class ToastTop extends View {
  init() {
    const p = props() ?? {};
    const now = Date.now();
    const items = (shared(KEY) ?? []).filter((n) => n.expires === null || n.expires > now);
    items.push({
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      title: p.title ?? "",
      body: p.body ?? "",
      level: p.level ?? "info",
      icon: p.icon ?? null,
      action: p.action ?? null,
      expires: p.timeout === null ? null : now + (p.timeout ?? DEFAULT_TIMEOUT),
    });
    setShared(KEY, items);
    closeOverlay(p.overlay);
  }

  render() {
    return div();
  }
}
