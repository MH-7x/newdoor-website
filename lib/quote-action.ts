"use server";

import { cookies, headers } from "next/headers";
import { Resend } from "resend";
import { SITE_URL } from "@/lib/site";

const QUOTE_STATUS_COOKIE = "nd_quote_status";

const ALLOWED_EMIRATES = new Set([
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
]);

const ALLOWED_MOVING_TYPES = new Set([
  "Apartment",
  "Villa",
  "House or townhouse",
  "Office",
  "Furniture only",
  "Piano",
  "Safe or lockers",
  "Storage",
  "Not sure yet",
]);

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function normalizeFromAddress(raw: string | undefined): string {
  const fallback = "NewDoor Website <onboarding@resend.dev>";
  if (!raw) return fallback;

  const trimmed = raw.trim().replace(/^["']|["']$/g, "").trim();
  if (!trimmed) return fallback;

  // Fix accidental "<Display Name> email@domain.com" -> "Display Name <email@domain.com>"
  const swapped = trimmed.match(
    /^<([^<>@]+)>\s+([^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)$/
  );
  if (swapped) {
    return `${swapped[1].trim()} <${swapped[2].trim()}>`;
  }

  return trimmed;
}

function isValidPhone(raw: string): boolean {
  if (raw.length < 7 || raw.length > 25) return false;
  if (!/^[+\d][\d\s\-()]{5,24}$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return false;
  if (/^0+$/.test(digits)) return false;
  return true;
}

function normalizePhoneLinks(
  raw: string,
  customerName: string,
  movingType: string
): { telHref: string; waHref: string } {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  let digits = raw.replace(/\D/g, "");

  let telHref = `tel:${digits}`;
  let waNumber = digits;

  if (cleaned.startsWith("+")) {
    telHref = `tel:+${digits}`;
    waNumber = digits;
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
    telHref = `tel:+${digits}`;
    waNumber = digits;
  } else if (
    digits.startsWith("0") &&
    (digits.length === 9 || digits.length === 10)
  ) {
    const intl = `971${digits.slice(1)}`;
    telHref = `tel:+${intl}`;
    waNumber = intl;
  } else if (digits.startsWith("971")) {
    telHref = `tel:+${digits}`;
    waNumber = digits;
  }

  const greeting = `Hi ${customerName}, this is NewDoor Movers and Packers following up on your ${movingType.toLowerCase()} moving quote request.`;
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(greeting)}`;

  return { telHref, waHref };
}

function isValidFutureOrTodayDubaiDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [yStr, mStr, dStr] = dateStr.split("-");
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return false;
  }

  const dubaiToday = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return dateStr >= dubaiToday;
}

function formatMoveDateForEmail(dateStr: string): string {
  if (!dateStr) return "Flexible / not specified";
  const [yStr, mStr, dStr] = dateStr.split("-");
  const parsed = new Date(
    Date.UTC(Number(yStr), Number(mStr) - 1, Number(dStr))
  );
  if (Number.isNaN(parsed.getTime())) return dateStr;

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function formatDubaiTimestamp(): string {
  return (
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dubai",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date()) + " GST"
  );
}

function extractSourcePagePath(referer: string | null): string {
  if (!referer) return "/";
  try {
    const parsed = new URL(referer);
    return parsed.pathname || "/";
  } catch {
    return "/";
  }
}

async function setQuoteStatusCookie(value: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(QUOTE_STATUS_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60,
  });
}

export async function dismissQuoteStatus(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(QUOTE_STATUS_COOKIE);
}

export async function submitQuote(formData: FormData): Promise<void> {
  // Honeypot anti-spam field
  const honeypot = String(formData.get("company_website") ?? "").trim();
  if (honeypot.length > 0) {
    await setQuoteStatusCookie("sent");
    return;
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const movingFrom = String(formData.get("movingFrom") ?? "").trim();
  const movingTo = String(formData.get("movingTo") ?? "").trim();
  const movingType = String(formData.get("movingType") ?? "").trim();
  const moveDate = String(formData.get("date") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Strict server-side validation
  if (!name || name.length > 120) {
    await setQuoteStatusCookie("error:name");
    return;
  }
  if (!isValidPhone(phone)) {
    await setQuoteStatusCookie("error:phone");
    return;
  }
  if (!ALLOWED_EMIRATES.has(movingFrom) || !ALLOWED_EMIRATES.has(movingTo)) {
    await setQuoteStatusCookie("error:location");
    return;
  }
  if (!ALLOWED_MOVING_TYPES.has(movingType)) {
    await setQuoteStatusCookie("error:type");
    return;
  }
  if (moveDate.length > 0 && !isValidFutureOrTodayDubaiDate(moveDate)) {
    await setQuoteStatusCookie("error:date");
    return;
  }
  if (message.length > 2000) {
    await setQuoteStatusCookie("error:message");
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("RESEND_API_KEY is missing");
    await setQuoteStatusCookie("error:send");
    return;
  }

  const toEmail =
    process.env.QUOTE_TO_EMAIL?.trim() || "newdoormoversandpackers@gmail.com";
  const fromEmail = normalizeFromAddress(process.env.QUOTE_FROM_EMAIL);

  const reqHeaders = await headers();
  const sourcePage = extractSourcePagePath(reqHeaders.get("referer"));
  const submittedAt = formatDubaiTimestamp();
  const formattedDate = formatMoveDateForEmail(moveDate);

  const { telHref, waHref } = normalizePhoneLinks(phone, name, movingType);

  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeFrom = escapeHtml(movingFrom);
  const safeTo = escapeHtml(movingTo);
  const safeType = escapeHtml(movingType);
  const safeDate = escapeHtml(formattedDate);
  const safeSourcePage = escapeHtml(sourcePage);
  const safeSubmittedAt = escapeHtml(submittedAt);
  const safeTelHref = escapeHtml(telHref);
  const safeWaHref = escapeHtml(waHref);
  const safeSiteHost = escapeHtml(SITE_URL.replace(/^https?:\/\//, ""));
  const safeMessageHtml = message
    ? escapeHtml(message).replaceAll("\n", "<br />")
    : "";

  const subject = sanitizeHeaderLine(
    `New Quote: ${name} — ${movingType} (${movingFrom} to ${movingTo})`
  );

  const preheaderText = escapeHtml(
    `${phone} · ${movingType} · ${movingFrom} to ${movingTo} · Date: ${formattedDate}${
      message ? ` · ${message.slice(0, 90)}` : ""
    }`
  );

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F2F2F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#191919;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
    <!-- Hidden inbox preview text -->
    <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#F2F2F2;">
      ${preheaderText}
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2F2F2;width:100%;">
      <tr>
        <td align="center" style="padding:16px 12px 28px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background-color:#FFFFFF;border:1px solid #DFE1E4;">
            <!-- Dark Brand Header -->
            <tr>
              <td style="background-color:#191919;padding:20px 22px;border-bottom:4px solid #FFAD2B;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#FFAD2B;padding-bottom:6px;">
                      NewDoor Movers &amp; Packers
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size:21px;font-weight:700;line-height:1.25;color:#FFFFFF;">
                      New Moving Quote Request
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size:12px;color:#B5B8BB;padding-top:6px;">
                      Received ${safeSubmittedAt}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Above-the-fold Lead Summary + Fast Tap Actions -->
            <tr>
              <td style="padding:22px 22px 18px 22px;border-bottom:1px solid #E5E7EB;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="padding-bottom:8px;">
                      <span style="display:inline-block;background-color:#FFF4DF;color:#8A5200;border:1px solid #FFAD2B;font-size:12px;font-weight:700;padding:3px 9px;letter-spacing:0.3px;">
                        ${safeType}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size:22px;font-weight:700;line-height:1.25;color:#191919;padding-bottom:4px;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size:16px;font-weight:600;color:#4B4F54;padding-bottom:16px;">
                      ${safeFrom} &rarr; ${safeTo}
                    </td>
                  </tr>

                  <!-- Primary Mobile-Friendly Tap Buttons -->
                  <tr>
                    <td>
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="padding-bottom:10px;">
                            <a href="${safeTelHref}" style="display:block;background-color:#FFAD2B;color:#191919;text-decoration:none;font-size:16px;font-weight:700;text-align:center;padding:14px 16px;line-height:1.2;">
                              Call ${safePhone}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <a href="${safeWaHref}" style="display:block;background-color:#0F766B;color:#FFFFFF;text-decoration:none;font-size:16px;font-weight:700;text-align:center;padding:14px 16px;line-height:1.2;">
                              WhatsApp ${safeName}
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Move Details Table (Easy to Scan on Mobile) -->
            <tr>
              <td style="padding:20px 22px;">
                <div style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#5F6367;padding-bottom:10px;">
                  Move Details
                </div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8F9FA;border:1px solid #E5E7EB;">
                  <tr>
                    <td style="padding:12px 14px;border-bottom:1px solid #E5E7EB;">
                      <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#5F6367;margin-bottom:3px;">
                        Phone Number
                      </div>
                      <div style="font-size:16px;font-weight:700;color:#191919;">
                        <a href="${safeTelHref}" style="color:#191919;text-decoration:none;">${safePhone}</a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;border-bottom:1px solid #E5E7EB;">
                      <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#5F6367;margin-bottom:3px;">
                        Route
                      </div>
                      <div style="font-size:15px;font-weight:600;color:#191919;">
                        From: ${safeFrom}<br />
                        To: ${safeTo}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;border-bottom:1px solid #E5E7EB;">
                      <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#5F6367;margin-bottom:3px;">
                        Moving Type
                      </div>
                      <div style="font-size:15px;font-weight:600;color:#191919;">
                        ${safeType}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;border-bottom:1px solid #E5E7EB;">
                      <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#5F6367;margin-bottom:3px;">
                        Preferred Date
                      </div>
                      <div style="font-size:15px;font-weight:600;color:#191919;">
                        ${safeDate}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;">
                      <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#5F6367;margin-bottom:3px;">
                        Submitted From Page
                      </div>
                      <div style="font-size:14px;color:#191919;font-family:Consolas,Monaco,'Courier New',monospace;">
                        ${safeSourcePage}
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Customer Message Box -->
                <div style="margin-top:18px;">
                  <div style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#5F6367;padding-bottom:8px;">
                    Customer Message
                  </div>
                  <div style="background-color:#FFFFFF;border:1px solid #E5E7EB;border-left:4px solid #FFAD2B;padding:14px 16px;font-size:15px;line-height:1.65;color:#191919;">
                    ${
                      safeMessageHtml ||
                      '<span style="color:#74787C;">No additional notes provided.</span>'
                    }
                  </div>
                </div>
              </td>
            </tr>

            <!-- Quiet Footer -->
            <tr>
              <td style="background-color:#F8F9FA;border-top:1px solid #E5E7EB;padding:14px 22px;font-size:12px;line-height:1.5;color:#5F6367;">
                Sent automatically from <strong>${safeSiteHost}</strong>. Tap Call or WhatsApp above to reply directly to the customer.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "NEW MOVING QUOTE REQUEST — NEWDOOR MOVERS & PACKERS",
    `Received: ${submittedAt}`,
    "--------------------------------------------------",
    `Name:           ${name}`,
    `Phone:          ${phone}`,
    `Moving Type:    ${movingType}`,
    `Moving From:    ${movingFrom}`,
    `Moving To:      ${movingTo}`,
    `Preferred Date: ${formattedDate}`,
    `Page:           ${sourcePage}`,
    "",
    "Customer Message:",
    message || "No additional notes provided.",
    "",
    "Quick Actions:",
    `Call:     ${telHref}`,
    `WhatsApp: ${waHref}`,
  ].join("\n");

  let sentOk = false;
  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
      text,
    });
    if (error || !data?.id) {
      console.error(
        "Resend delivery failed:",
        error?.name ?? "unknown_error",
        error?.message ?? "No email id returned"
      );
    } else {
      sentOk = true;
    }
  } catch (err) {
    console.error(
      "Resend request threw an unexpected error:",
      err instanceof Error ? err.message : "unknown"
    );
  }

  // The ID lets QuoteTracker count each real request once. The honeypot path
  // above sets plain "sent", so spam bots are never counted.
  await setQuoteStatusCookie(
    sentOk ? `sent:${crypto.randomUUID()}` : "error:send"
  );
}
