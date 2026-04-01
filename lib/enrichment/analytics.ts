type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

export function trackScannerEvent(event: string, payload: AnalyticsPayload = {}) {
  if (process.env.NODE_ENV === "development") {
    console.info(`[analytics-placeholder] ${event}`, payload);
  }
}
