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
 * Google receives every event by name, plus a conversion for the events in
 * GOOGLE_ADS_CONVERSIONS. Meta receives only the mapped ones, as its standard
 * events.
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

/**
 * Our event names → Google Ads conversion actions, using the event snippets
 * the client creates in Google Ads.
 *
 * Google's instructions say to put the snippet on "the booking confirmation
 * page". This site has none. Patients book inside the Cal.com embed on
 * /booking and the /lp pages, and Cal shows its confirmation in place.
 * `booking_submitted` fires at exactly that moment, so it stands in for the
 * page.
 */
const GOOGLE_ADS_CONVERSIONS: Record<string, TrackParams> = {
  // "Book appointment (1)", sent by the client 2026-12-08.
  booking_submitted: {
    send_to: "AW-18593342755/8RmKCM7du8QdEKPK_6FF",
    value: 1.0,
    currency: "USD",
  },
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
    if (w.gtag) {
      w.gtag("event", event, params);
      const conversion = GOOGLE_ADS_CONVERSIONS[event];
      if (conversion) w.gtag("event", "conversion", conversion);
    } else {
      w.dataLayer?.push({ event, ...params });
    }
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
