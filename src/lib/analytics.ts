export const GOOGLE_ANALYTICS_ID = "G-ED32Z2R4RM";

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

/**
 * Safe Google Analytics wrapper that no-ops when gtag hasn't loaded
 * (e.g. blocked by an ad blocker) so analytics never breaks the UI.
 *
 * Events go to Google Analytics only. Without `send_to`, gtag also sends them
 * to the Google Ads phone conversion configured in GoogleTag, which records
 * a false conversion. Pass `send_to` to target an Ads conversion instead.
 */
export function capture(
    event: string,
    properties?: Record<string, unknown>
): void {
    try {
        window.gtag?.("event", event, {
            send_to: GOOGLE_ANALYTICS_ID,
            ...properties,
        });
    } catch {
        // Silently ignore — analytics should never break the UI
    }
}

export function captureException(err: unknown): void {
    try {
        window.gtag?.("event", "exception", {
            send_to: GOOGLE_ANALYTICS_ID,
            description: err instanceof Error ? err.message : String(err),
            fatal: false,
        });
    } catch {
        // Silently ignore
    }
}
