"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Ad and analytics tags: Google Tag Manager (or GA4) and the Meta Pixel.
 *
 * Each renders nothing until its ID is set in Vercel, so the site is safe to
 * ship without them. NEXT_PUBLIC_* values are inlined at build time, so a new
 * or changed ID needs a redeploy before the live site sees it. Set them for
 * Production only, or every preview deploy reports test traffic to the
 * client's ad accounts.
 *
 *   NEXT_PUBLIC_GTM_ID         GTM-XXXX container (carries their Google Ads tag)
 *   NEXT_PUBLIC_GA_ID          G-XXXX, only if GA4 is ever used without GTM
 *   NEXT_PUBLIC_META_PIXEL_ID  numeric Meta Pixel ID
 *
 * The GTM branch mirrors the install snippet Google gives for a container
 * that carries a Google tag: load gtm.js AND define the gtag() stub. The stub
 * matters. The container's Ads destination listens for gtag('event', …)
 * commands, so without it the `booking_submitted` / `whatsapp_click` events
 * from app/lib/track.ts would land in the dataLayer and never reach Google Ads.
 *
 * The Meta snippet fires one PageView on load. It does not need a route-change
 * hook, because fbevents.js already fires PageView on history.pushState, and
 * adding one would double-count every client-side navigation.
 *
 * Privacy: this is a clinic, and treatment interest is readable from the URL
 * (/lp/hair-restoration). The tags are kept off the patient CRM, the intake
 * form and the auth callback, which hold names, phone numbers and treatment
 * details. Both Google's and Meta's automatic email/phone matching would
 * otherwise be free to scrape them. Do not add tags that forward form fields.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

const UNTRACKED_PREFIXES = ["/admin", "/intake", "/auth"];

const GTAG_STUB = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

function GoogleTag() {
  if (GTM_ID) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {GTAG_STUB}
        </Script>
      </>
    );
  }

  if (GA_ID) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`${GTAG_STUB}
gtag('config', '${GA_ID}');`}
        </Script>
      </>
    );
  }

  return null;
}

function MetaPixel() {
  if (!META_PIXEL_ID) return null;

  // Meta's stock snippet, minus the <noscript> image: only browsers with
  // JavaScript off would load it, and they can't book through Cal.com anyway.
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
    </Script>
  );
}

export default function Analytics() {
  const pathname = usePathname() ?? "";

  // Only guards the first page load. Once the tags are in, client-side
  // navigation keeps them. That's fine because no public page links into
  // these routes. They are reached by direct URL, login redirect or a
  // WhatsApp link.
  if (UNTRACKED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  return (
    <>
      <GoogleTag />
      <MetaPixel />
    </>
  );
}
