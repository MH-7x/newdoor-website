import type { Metadata } from "next";

function resolveSiteUrl(): string {
  const raw = process.env.APP_URL?.trim().replace(/^["']|["']$/g, "").trim();
  if (!raw) {
    return "https://newdoormoversandpackers.com";
  }
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "NewDoor Movers and Packers";
export const PHONE_DISPLAY = "054 707 0472";
export const PHONE_HREF = "tel:+971547070472";
export const WHATSAPP_HREF = "https://wa.me/971547070472";
export const EMAIL_ADDRESS = "newdoormoversandpackers@gmail.com";
export const EMAIL_HREF = "mailto:newdoormoversandpackers@gmail.com";
export const COMPANY_ADDRESS =
  "15 17A St - Al Qouz Ind.second - Al Quoz - Dubai - United Arab Emirates";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/newdoor-social-share.webp`;
export const DEFAULT_OG_IMAGE_ALT =
  "Orange and charcoal graphic with the NewDoor Movers and Packers logo";

interface PageMetadataInput {
  title: string;
  description: string;
  canonical: string;
  ogType?: "website" | "article";
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
}

export function buildPageMetadata({
  title,
  description,
  canonical,
  ogType = "article",
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  ogImageWidth,
  ogImageHeight,
}: PageMetadataInput): Metadata {
  const isDefaultSocialImage = ogImage === DEFAULT_OG_IMAGE;
  const resolvedWidth = ogImageWidth ?? (isDefaultSocialImage ? 1200 : 1600);
  const resolvedHeight = ogImageHeight ?? (isDefaultSocialImage ? 630 : 900);

  return {
    title: { absolute: title },
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: canonical,
      locale: "en_AE",
      type: ogType,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: resolvedWidth,
          height: resolvedHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [
        {
          url: ogImage,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export const SITEWIDE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MovingCompany",
      "@id": `${SITE_URL}/#business`,
      name: "NewDoor Movers and Packers",
      url: `${SITE_URL}/`,
      description:
        "NewDoor Movers and Packers is a moving company in Al Quoz, Dubai. It moves homes, villas, apartments and offices in Dubai and to other emirates, with packing, furniture assembly and storage through a partner facility.",
      foundingDate: "2012",
      logo: `${SITE_URL}/images/logo-square.png`,
      image: `${SITE_URL}/images/newdoor-social-share.webp`,
      telephone: "+971547070472",
      email: "newdoormoversandpackers@gmail.com",
      priceRange: "From AED 683",
      currenciesAccepted: "AED",
      paymentAccepted: "Cash, company bank cheque",
      address: {
        "@type": "PostalAddress",
        streetAddress: "15 17A St, Al Qouz Ind.second, Al Quoz",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Place", name: "Al Barari, Dubai" },
        { "@type": "Place", name: "Al Barsha, Dubai" },
        { "@type": "Place", name: "Al Furjan, Dubai" },
        { "@type": "Place", name: "Al Khawaneej, Dubai" },
        { "@type": "Place", name: "Al Sufouh, Dubai" },
        { "@type": "Place", name: "Al Warqa, Dubai" },
        { "@type": "Place", name: "Arabian Ranches, Dubai" },
        { "@type": "Place", name: "Arjan, Dubai" },
        { "@type": "Place", name: "Burj Khalifa, Dubai" },
        { "@type": "Place", name: "Business Bay, Dubai" },
        { "@type": "Place", name: "Damac Hills, Dubai" },
        { "@type": "Place", name: "Damac Hills 2, Dubai" },
        { "@type": "Place", name: "Dubai Production City, Dubai" },
        { "@type": "Place", name: "Dubai Silicon Oasis, Dubai" },
        { "@type": "Place", name: "Dubai Sports City, Dubai" },
        { "@type": "Place", name: "Dubailand, Dubai" },
        { "@type": "Place", name: "Emirates Hills, Dubai" },
        { "@type": "Place", name: "Jumeirah 1, Dubai" },
        { "@type": "Place", name: "Jumeirah 2, Dubai" },
        { "@type": "Place", name: "Jumeirah 3, Dubai" },
        { "@type": "Place", name: "Jumeirah Golf Estates, Dubai" },
        { "@type": "Place", name: "Jumeirah Lake Towers, Dubai" },
        { "@type": "Place", name: "Jumeirah Park, Dubai" },
        { "@type": "Place", name: "Jumeirah Village Circle, Dubai" },
        { "@type": "Place", name: "La Mer, Dubai" },
        { "@type": "Place", name: "Majan, Dubai" },
        { "@type": "Place", name: "Mira, Dubai" },
        { "@type": "Place", name: "Motor City, Dubai" },
        { "@type": "Place", name: "Nad Al Hamar, Dubai" },
        { "@type": "Place", name: "Nad Al Sheba, Dubai" },
        { "@type": "Place", name: "Palm Jumeirah, Dubai" },
        { "@type": "Place", name: "Remraam, Dubai" },
        { "@type": "Place", name: "The Greens, Dubai" },
        { "@type": "Place", name: "Tilal Al Ghaf, Dubai" },
        { "@type": "Place", name: "Villanova, Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+971547070472",
        email: "newdoormoversandpackers@gmail.com",
        contactType: "customer service",
        areaServed: "AE",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "NewDoor Movers and Packers",
      inLanguage: "en-AE",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};
