# Quote Form Email Setup (Resend)

The quote form sends each submitted inquiry to NewDoor using [Resend](https://resend.com). Until you configure the three environment variables below, the site builds and runs normally, and submitting the form displays an in-page error popup while logging `RESEND_API_KEY is missing` on the server.

## 1. Create a Resend API key

1. Sign in to [resend.com](https://resend.com) and open **API Keys**.
2. Click **Create API Key**, give it a name (for example `newdoor-website-prod`), choose **Sending access**, and copy the key (`re_...`).

## 2. Verify `newdoormoversandpackers.com` in Resend

1. In Resend, go to **Domains** → **Add Domain** and enter `newdoormoversandpackers.com` (or a sending subdomain such as `mail.newdoormoversandpackers.com`).
2. Add the **DKIM**, **SPF (MX/TXT)**, and optional **DMARC** DNS records Resend gives you at your domain registrar / DNS host.
3. Click **Verify DNS Records** in Resend and wait until the domain status shows **Verified**.

> **Important note about Resend's test sender (`onboarding@resend.dev`):**
> Before your domain is verified, Resend lets you test with `QUOTE_FROM_EMAIL="Quote Request - Website <onboarding@resend.dev>"`, **but `onboarding@resend.dev` can only send to the email address of your own Resend account**. Make sure the angle brackets surround the email address (`Name <email@domain>`), not the display name. To deliver quotes reliably to `newdoormoversandpackers@gmail.com` from any production host, verify `newdoormoversandpackers.com` and use an address on that domain (for example `NewDoor Website <quotes@newdoormoversandpackers.com>`).

## 3. Set the three environment variables

Copy `.env.example` to `.env` or `.env.local` for local testing (or set them in your Node.js hosting provider's environment variables):

```env
RESEND_API_KEY=re_your_real_api_key_here
QUOTE_TO_EMAIL=newdoormoversandpackers@gmail.com
QUOTE_FROM_EMAIL="NewDoor Website <quotes@newdoormoversandpackers.com>"
```

## 4. Send a test quote

1. Start the app (`pnpm build && pnpm start` or `pnpm dev`).
2. Open `/contact-us` (or any service/area page), fill in your test details, and submit the form.
3. Confirm the in-page **Quote request sent** popup appears without leaving the page, and that the email arrives at `QUOTE_TO_EMAIL` with working tap-to-call and WhatsApp links.
