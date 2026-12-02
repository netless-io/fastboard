import type { FastboardApp } from "@netless/fastboard-core";
import { readable } from "svelte/store";

const toolbarKinds = new Set(["DocsViewer", "Slide", "PDFjs", "Quill", "Presentation"]);

export function observeFocusedToolbar(app: FastboardApp | null | undefined) {
  return readable(false, set => {
    if (!app) return;
    const { manager } = app;
    let focusedId: string | undefined;
    const update = () => {
      const focused = focusedId ? manager.queryOne?.(focusedId) : undefined;
      // A focus event can reach the UI before WindowManager creates the AppProxy.
      const metadata = focusedId ? manager.apps?.[focusedId] : undefined;
      const kind = focused?.kind ?? metadata?.kind;
      const hasView = Boolean(focused?.view ?? metadata?.options?.scenePath);
      set(kind !== undefined && toolbarKinds.has(kind) && (kind !== "Quill" || hasView));
    };
    const unsubscribe = app.focusedApp?.subscribe(id => {
      focusedId = id;
      update();
    });
    const emitter = manager.emitter;
    emitter?.on("appsChange", update);
    return () => {
      unsubscribe?.();
      emitter?.off("appsChange", update);
    };
  });
}
