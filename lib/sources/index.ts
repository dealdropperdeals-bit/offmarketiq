import { demoLeadSource } from "@/lib/sources/demo-source";
import { placeholderLiveSource } from "@/lib/sources/live-placeholder";

export function getActiveSourceAdapter() {
  const liveEnabled = process.env.SCANNER_ENABLE_LIVE_SOURCES === "true";
  return liveEnabled ? placeholderLiveSource : demoLeadSource;
}
