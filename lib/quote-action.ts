"use server";

import { redirect } from "next/navigation";
import { Resend } from "resend";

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

function isValidPhone(raw: string): boolean {
  if (raw.length < 7 || raw.length > 25) return false;
  if (!/^[+\d][\d\s\-()]{5,24}$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return false;
  // Reject obvious dummy sequences like all zeros
  if (/^0+$/.test(digits)) return false;
  return true;
}

function normalizePhoneLinks(raw: string): { telHref: string; waHref: string } {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  let digits = raw.replace(/\D/g, "");

  if (cleaned.startsWith("+")) {
    return {
      telHref: `tel:+${digits}`,
      waHref: `https://wa.me/${digits}`,
    };
  }

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
    return {
      telHref: `tel:+${digits}`,
      waHref: `https://wa.me/${digits}`,
    };
  }

  // Local UAE format (e.g. 054 707 0472 or 04 xxx xxxx)
  if (digits.startsWith("0") && (digits.length === 9 || digits.length === 10)) {
    const intl = `971${digits.slice(1)}`;
    return {
      telHref: `tel:+${intl}`,
      waHref: `https://wa.me/${intl}`,
    };
  }

  if (digits.startsWith("971")) {
    return {
      telHref: `tel:+${digits}`,
      waHref: `https://wa.me/${digits}`,
    };
  }

  return {
    telHref: `tel:${digits}`,
    waHref: `https://wa.me/${digits}`,
  };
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

export async function submitQuote(formData: FormData): Promise<void> {
  // Honeypot anti-spam field
  const honeypot = String(formData.get("company_website") ?? "").trim();
  if (honeypot.length > 0) {
    redirect("/quote-sent");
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
    redirect("/quote-error");
  }
  if (!isValidPhone(phone)) {
    redirect("/quote-error");
  }
  if (!ALLOWED_EMIRATES.has(movingFrom) || !ALLOWED_EMIRATES.has(movingTo)) {
    redirect("/quote-error");
  }
  if (!ALLOWED_MOVING_TYPES.has(movingType)) {
    redirect("/quote-error");
  }
  if (moveDate.length > 0 && !isValidFutureOrTodayDubaiDate(moveDate)) {
    redirect("/quote-error");
  }
  if (message.length > 2000) {
    redirect("/quote-error");
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("RESEND_API_KEY is missing");
    redirect("/quote-error");
  }

  const toEmail =
    process.env.QUOTE_TO_EMAIL?.trim() || "newdoormoversandpackers@gmail.com";
  const fromEmail =
    process.env.QUOTE_FROM_EMAIL?.trim() ||
    "NewDoor Website <onboarding@resend.dev>";

  const { telHref, waHref } = normalizePhoneLinks(phone);
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeFrom = escapeHtml(movingFrom);
  const safeTo = escapeHtml(movingTo);
  const safeType = escapeHtml(movingType);
  const safeDate = moveDate ? escapeHtml(moveDate) : "Not specified";
  const safeMessage = message
    ? escapeHtml(message).replaceAll("\n", "<br />")
    : "None provided";

  const subject = sanitizeHeaderLine(
    `Quote request: ${name} — ${movingType} (${movingFrom} to ${movingTo})`
  );

  const html = `
    <div style="font-family: Arial, sans-serif; color: #191919; max-width: 600px; line-height: 1.5;">
      <div style="background: #191919; color: #ffffff; padding: 16px 20px; border-bottom: 4px solid #FFAD2B;">
        <h1 style="margin: 0; font-size: 20px;">New Moving Quote Request</h1>
      </div>
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; width: 35%; background: #f2f2f2;">Name</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeName}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2;">Phone No</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;"><a href="${escapeHtml(telHref)}" style="color: #191919; font-weight: bold;">${safePhone}</a></td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2;">Moving From</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeFrom}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2;">Moving To</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeTo}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2;">Moving Type</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeType}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2;">Preferred Date</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeDate}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #dfe1e4; font-weight: bold; background: #f2f2f2; vertical-align: top;">Message</td><td style="padding: 8px 12px; border: 1px solid #dfe1e4;">${safeMessage}</td></tr>
      </table>
      <div style="margin-top: 20px;">
        <a href="${escapeHtml(telHref)}" style="display: inline-block; background: #FFAD2B; color: #191919; text-decoration: none; font-weight: bold; padding: 12px 18px; margin-right: 10px;">Call ${safePhone}</a>
        <a href="${escapeHtml(waHref)}" style="display: inline-block; background: #0F766B; color: #ffffff; text-decoration: none; font-weight: bold; padding: 12px 18px;">WhatsApp Customer</a>
      </div>
    </div>
  `;

  const text = [
    "New Moving Quote Request",
    "",
    `Name: ${name}`,
    `Phone No: ${phone}`,
    `Call link: ${telHref}`,
    `WhatsApp link: ${waHref}`,
    `Moving From: ${movingFrom}`,
    `Moving To: ${movingTo}`,
    `Moving Type: ${movingType}`,
    `Date: ${moveDate || "Not specified"}`,
    `Message: ${message || "None provided"}`,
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
      console.error("Resend delivery failed");
    } else {
      sentOk = true;
    }
  } catch {
    console.error("Resend request threw an unexpected error");
  }

  if (sentOk) {
    redirect("/quote-sent");
  }
  redirect("/quote-error");
}
