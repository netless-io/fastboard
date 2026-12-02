import { WindowManager } from "@netless/window-manager";
import SlideApp, { apps, addHooks, previewSlide, type AppOptions } from "@netless/app-slide";

export type {
  AppOptions as SlideOptions,
  AppResult as SlideController,
  PreviewParams,
  SlidePreviewer,
} from "@netless/app-slide";
export { previewSlide, SlideApp, addHooks as addSlideHooks, apps as slideApps };

/** Configure Slide for this WindowManager runtime before creating or joining a board. */
export function registerSlide(appOptions: Partial<AppOptions> = {}): Promise<void> {
  return WindowManager.register({
    kind: "Slide",
    appOptions: { debug: false, ...appOptions },
    src: SlideApp as any,
    addHooks,
  });
}

void registerSlide();
