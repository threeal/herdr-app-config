// Shows the notifications toast-top forwards, as a floating block (placed at
// the top right by the layout). Looks like the shipped toast: click one to run
// its action (e.g. go to the agent) and dismiss it. Draws nothing when empty.

import { View, div, image } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { run, shared, setShared, theme } from "herdr";

const KEY = "toast-stack.items"; // written by mods/toast-top
const DOT = { error: "blocked", warning: "working", success: "done", info: "accent" };

export default class ToastStack extends View {
  init() {
    this.scheduled = new Set();
  }

  items() {
    const now = Date.now();
    return (shared(KEY) ?? []).filter((n) => n.expires === null || n.expires > now);
  }

  dismiss(id) {
    setShared(KEY, this.items().filter((n) => n.id !== id));
  }

  render(cx) {
    const t = theme();
    const items = this.items();
    if (items.length !== (shared(KEY) ?? []).length) setShared(KEY, items);

    for (const n of items) {
      if (n.expires === null || this.scheduled.has(n.id)) continue;
      this.scheduled.add(n.id);
      cx.timer.after(Math.max(0, n.expires - Date.now()), () => {
        this.scheduled.delete(n.id);
        this.dismiss(n.id);
      });
    }

    if (items.length === 0) return div();

    return v_flex()
      .w(360)
      .gap(6)
      .children(items.slice().reverse().map((n) =>
        h_flex()
          .id(`toast-${n.id}`)
          .w_full()
          .px(14)
          .py(10)
          .gap(12)
          .items_center()
          .rounded(6)
          .cursor_pointer()
          .hover((s) => s.bg(t.hover))
          .on_click((_e, cx) => {
            cx.stop_propagation();
            if (n.action?.name) run(n.action.name, n.action.args ?? {});
            this.dismiss(n.id);
          })
          .child(n.icon
            ? image(n.icon).w(18).h(18).flex_none()
            : div().size(8).rounded(4).flex_none().bg(t[DOT[n.level] ?? "accent"]))
          .child(
            v_flex()
              .flex_1()
              .overflow_hidden()
              .child(div().truncate().font_semibold().text_size(13).text_color(t.foreground).child(n.title))
              .when(Boolean(n.body), (el) =>
                el.child(div().truncate().text_size(12).text_color(t.muted).child(n.body.split("\n", 1)[0]))),
          )));
  }
}
