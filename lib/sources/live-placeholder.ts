import type { LeadSourceAdapter } from "@/lib/sources/types";

export const placeholderLiveSource: LeadSourceAdapter = {
  key: "placeholder-live-source",
  label: "Placeholder Live Source",
  async scan() {
    return [];
  },
};
