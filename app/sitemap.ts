import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-31",
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/movers-packers-dubai-apartment-loading.webp`,
      ],
    },

    // Services Overview
    {
      url: `${SITE_URL}/services`,
      lastModified: "2026-12-31",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${SITE_URL}/images/moving-services-dubai-crew-truck-ramp.webp`],
    },

    // Core Dubai Moving Services
    {
      url: `${SITE_URL}/local-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/local-movers-dubai-street-truck-boxes.webp`],
    },
    {
      url: `${SITE_URL}/house-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/house-movers-dubai-family-living-room.webp`],
    },
    {
      url: `${SITE_URL}/villa-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${SITE_URL}/images/villa-movers-dubai-wrapped-sofa-driveway.webp`,
      ],
    },
    {
      url: `${SITE_URL}/apartment-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/apartment-movers-dubai-service-lift.webp`],
    },
    {
      url: `${SITE_URL}/furniture-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${SITE_URL}/images/furniture-movers-dubai-wrapped-dining-table.webp`,
      ],
    },
    {
      url: `${SITE_URL}/office-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${SITE_URL}/images/office-movers-dubai-workstation-packing.webp`,
      ],
    },
    {
      url: `${SITE_URL}/cheap-movers-and-packers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/cheap-movers-dubai-studio-boxes-van.webp`],
    },

    // Specialist Moving & Storage Services
    {
      url: `${SITE_URL}/safe-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/safe-movers-dubai-steel-safe-trolley.webp`],
    },
    {
      url: `${SITE_URL}/piano-movers-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/images/piano-movers-dubai-grand-piano-skid-board.webp`,
      ],
    },
    {
      url: `${SITE_URL}/furniture-storage-in-dubai`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/images/furniture-storage-dubai-wrapped-sofa-unit.webp`,
      ],
    },

    // UAE Emirates & Cities
    {
      url: `${SITE_URL}/movers-and-packers-in-sharjah`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/images/movers-packers-sharjah-apartment-street.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-ain`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/movers-packers-al-ain-villa-courtyard.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-ras-al-khaimah`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/images/movers-packers-ras-al-khaimah-coast-villa.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-fujairah`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/movers-packers-fujairah-mountain-road.webp`],
    },

    // Major Dubai Communities
    {
      url: `${SITE_URL}/movers-and-packers-in-palm-jumeirah`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/palm-jumeirah-villa-movers-frond.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-jvc`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/jvc-townhouse-movers-carport.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-business-bay`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/business-bay-movers-canal-tower.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-jlt`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/jlt-movers-lakeside-tower-podium.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-barsha`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/al-barsha-movers-villa-street.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-arabian-ranches`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/arabian-ranches-movers-spanish-villa.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-emirates-hills`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/emirates-hills-movers-villa-artwork.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-damac-hills`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/damac-hills-movers-golf-townhouse.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-burj-khalifa`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/images/burj-khalifa-downtown-movers-apartment.webp`,
      ],
    },

    // Additional Dubai Communities
    {
      url: `${SITE_URL}/movers-and-packers-in-al-khawaneej`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-khawaneej-movers-majlis-villa.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-warqa`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-warqa-movers-low-rise-street.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-mira`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/mira-reem-townhouse-movers-garage.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-the-greens`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/the-greens-movers-courtyard-low-rise.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-ghadeer`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-ghadeer-movers-low-rise-village.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-damac-hills-2`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/damac-hills-2-townhouse-cluster-movers.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-villanova`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/villanova-dubai-townhouse-movers-street.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-tilal-al-ghaf`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/tilal-al-ghaf-villa-movers-new-home.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-arjan`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/arjan-dubai-apartment-movers-entrance.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-furjan`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-furjan-villa-movers-driveway.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-majan`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/majan-dubailand-apartment-movers-ramp.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-dubai-production-city`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/dubai-production-city-office-movers-crates.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-dubailand`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/dubailand-movers-truck-community-road.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-dubai-silicon-oasis`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/dubai-silicon-oasis-office-movers-screens.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-jumeirah`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/jumeirah-villa-movers-white-wall-gate.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-la-mer`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/la-mer-dubai-townhouse-movers-coast.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-sufouh`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-sufouh-compound-villa-movers.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-al-barari`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/al-barari-villa-movers-green-garden.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-nad-al-sheba`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/nad-al-sheba-villa-movers-courtyard.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-nad-al-hamar`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/nad-al-hamar-villa-movers-boundary-wall.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-jumeirah-park`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/images/jumeirah-park-villa-movers-portico.webp`],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-jumeirah-golf-estates`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/jumeirah-golf-estates-villa-movers-fairway.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-dubai-sports-city`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/dubai-sports-city-apartment-movers-canal.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-motor-city`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/motor-city-uptown-apartment-movers-street.webp`,
      ],
    },
    {
      url: `${SITE_URL}/movers-and-packers-in-remraam`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/remraam-apartment-movers-courtyard-path.webp`,
      ],
    },

    // Company & Legal Pages
    {
      url: `${SITE_URL}/contact-us`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/contact-newdoor-phone-moving-list.webp`],
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.6,
      images: [`${SITE_URL}/images/about-newdoor-crew-planning-move.webp`],
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: "2026-12-31",
      changeFrequency: "yearly",
      priority: 0.3,
      images: [`${SITE_URL}/images/newdoor-social-share.webp`],
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      lastModified: "2026-12-31",
      changeFrequency: "yearly",
      priority: 0.3,
      images: [`${SITE_URL}/images/newdoor-social-share.webp`],
    },
  ];
}
