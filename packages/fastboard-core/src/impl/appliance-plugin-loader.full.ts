import {
  InvisiblePlugin,
  RoomPhase,
  autorun,
  isPlayer,
  isRoom,
  reportRoomInitializationProgress,
  toJS,
} from "white-web-sdk";
import type { ApplianceMultiPlugin } from "@netless/appliance-plugin";

export async function loadApplianceMultiPluginModule(): Promise<{
  ApplianceMultiPlugin: typeof ApplianceMultiPlugin;
}> {
  const { loadAppliancePluginBridge } = await import("@netless/appliance-plugin/bridge");
  const runtime = {
    toJS,
    autorun,
    isRoom,
    isPlayer,
    InvisiblePlugin,
    RoomPhase,
    reportRoomInitializationProgress,
  };
  return loadAppliancePluginBridge(runtime) as Promise<{ ApplianceMultiPlugin: typeof ApplianceMultiPlugin }>;
}
