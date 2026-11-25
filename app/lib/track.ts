/**
 * Lightweight conversion-tracking shim.
 *
 * Safe no-op until the tags in app/components/Analytics.tsx are switched on.
 * Events and where they should be mapped:
 *   - "booking_submitted"  → a completed Cal.com booking (primary conversion)
 *   - "whatsapp_click"     → WhatsApp lead (fired site-wide by the click
 *                            listener in Analytics.tsx, not per button)
 *   - "book_click"         → intent (scrolled to the booking widget)
 *
 * Google receives every event by name; conversions are configured on their
 * side. Meta receives only the mapped ones, as its standard events.
 */
type TrackParams = Record<string, unknown>;

/**
 * Our event names → Meta standard events. Schedule and Contact are what Meta's
 * optimisation recognises for an appointment and a message lead.
 *
 * Only the bare event goes to Meta, never `service`/`clinic`. Meta screens
 * health-related data on its own, and a treatment name riding along as a
 * parameter is the kind of thing that gets events restricted.
 */
const META_EVENTS: Record<string, string> = {
  booking_submitted: "Schedule",
  whatsapp_click: "Contact",
};

export function track(event: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: TrackParams[];
    fbq?: (...args: unknown[]) => void;
  };

  try {
    // One channel only. Under GTM both calls land in the same dataLayer, and
    // GTM treats a gtag('event', …) command as an event too, so firing both
    // would count every booking twice. gtag exists whenever Analytics.tsx has
    // loaded a tag; the bare push is for a hand-installed classic GTM snippet.
    if (w.gtag) w.gtag("event", event, params);
    else w.dataLayer?.push({ event, ...params });
  } catch {
    /* tracking must never break the page */
  }

  // Separate try, so a failure in one ad network can't swallow the other's
  // conversion.
  try {
    const metaEvent = META_EVENTS[event];
    if (metaEvent) w.fbq?.("track", metaEvent);
  } catch {
    /* tracking must never break the page */
  }
}
