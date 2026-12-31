"use client";

import { useEffect } from "react";

/** Tells Google Tag Manager that a quote request was sent, once per request. */
export function QuoteTracker({ id }: { id: string }) {
  useEffect(() => {
    // The success popup returns on a page refresh, so remember what was counted.
    const key = `nd_lead_${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    const w = window as Window & { dataLayer?: object[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "quote_submit_success" });
  }, [id]);

  return null;
}
