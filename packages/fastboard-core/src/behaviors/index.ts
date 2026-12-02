import { WindowManager } from "@netless/window-manager";
import SlideApp, { apps, addHooks, previewSlide, type AppOptions } from "@netless/app-slide";

export type {
  AppOptions as SlideOptions,
  AppResult as SlideController,
  PreviewParams,
  SlidePreviewer,
} from "@netless/app-slide";
export { previewSlide, SlideApp, addHooks as addSlideHooks, apps as slideApps };

const hookedEmitters = new WeakSet<Parameters<typeof addHooks>[0]>();

/** Replace the Slide options for this WindowManager runtime before creating or joining a board. */
export function registerSlide(appOptions: Partial<AppOptions> = {}): Promise<void> {
  return WindowManager.register({
    kind: "Slide",
    appOptions: { ...appOptions, debug: appOptions.debug ?? false },
    src: SlideApp as any,
    addHooks(emitter) {
      if (hookedEmitters.has(emitter)) return;
      addHooks(emitter);
      hookedEmitters.add(emitter);
    },
  });
}

void registerSlide();
