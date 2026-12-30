interface IconProps {
  className?: string;
}

/* ==========================================================================
   1. UI & Utility Icons (24x24, consistent 1.9 stroke, crisp square geometry)
   ========================================================================== */

export function PhoneIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.82 14.01c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.36-5.16-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.51.23.58.35.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

export function MailIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="4" width="20" height="16" fill="currentColor" fillOpacity="0.12" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

export function MapPinIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ClockIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function MenuIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 12H5M11 19l-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function QuoteMarkIcon({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 13.2C0 5.9 4.5 1.4 11.4 0l1.1 2.7C8.4 3.9 6.3 6.5 6 10.2h5.2V22H0v-8.8Zm15.6 0C15.6 5.9 20.1 1.4 27 0l1 2.7c-4 1.2-6.1 3.8-6.4 7.5h5.2V22H15.6v-8.8Z" />
    </svg>
  );
}

export function CheckIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function AlertIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 8v5" />
      <path d="M12 16.5h.01" />
      <rect x="3" y="3" width="18" height="18" />
    </svg>
  );
}

export function StarIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

/* ==========================================================================
   2. Upgraded Architectural Domain Icons (sitewide across all 54 pages)
   Layered duotone fills + sharp NewDoor roof/door geometry that adapt cleanly
   to orange, charcoal, and light badge surfaces.
   ========================================================================== */

export function TruckIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M1 5h14v11H1z" fill="currentColor" fillOpacity="0.16" />
      <path d="M1 10.5h14" />
      <path d="M15 9h4.5L23 13v3h-8V9z" />
      <circle cx="6" cy="18" r="2.1" fill="currentColor" fillOpacity="0.22" />
      <circle cx="18" cy="18" r="2.1" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function BoxIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" />
      <path d="M3 7.5 12 12l9-4.5M12 12v9M7.5 5.25l9 4.5" />
    </svg>
  );
}

export function VillaIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 10.5 12 3l9 7.5H3Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M5 10.5V21h14V10.5" />
      <path d="M9.5 21v-6h5v6" fill="currentColor" fillOpacity="0.16" />
      <path d="M8.5 12h2v1.8h-2zM13.5 12h2v1.8h-2z" />
    </svg>
  );
}

export function ApartmentIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 21V3h11v18H4Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M15 9h5v12H4" />
      <path d="M7.5 6.5h2M11.5 6.5h1M7.5 10.5h2M11.5 10.5h1M7.5 14.5h2M11.5 14.5h1M17.5 13h1M17.5 17h1" />
    </svg>
  );
}

export function OfficeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4" width="18" height="12" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 20h8M12 16v4M7 8h6" />
    </svg>
  );
}

export function SofaIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 11V7h16v4H4Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M2 11h3v6h14v-6h3v8H2v-8Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M5 19v2M19 19v2" />
    </svg>
  );
}

export function PianoIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="5" width="20" height="14" />
      <rect x="2" y="5" width="20" height="7" fill="currentColor" fillOpacity="0.18" />
      <path d="M6 5v7.5M10 5v7.5M14 5v7.5M18 5v7.5M8 12.5V19M12 12.5V19M16 12.5V19" />
    </svg>
  );
}

export function SafeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4" width="18" height="16" fill="currentColor" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="3.8" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 8.2V12l2.6 1.5M6 20v1.5M18 20v1.5" />
    </svg>
  );
}

export function StorageIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 9 12 4l10 5H2Z" fill="currentColor" fillOpacity="0.24" />
      <path d="M2 9 12 4l10 5v11H2V9Z" />
      <path d="M6 20v-7h12v7M6 16.5h12" />
    </svg>
  );
}

export function ClipboardIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 3h6v3H9z" fill="currentColor" fillOpacity="0.24" />
      <path d="M15 4.5h4V21H5V4.5h4" fill="currentColor" fillOpacity="0.12" />
      <path d="M8.5 11h7M8.5 15h5" />
    </svg>
  );
}

export function ShieldIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2 4 5.5v6.5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5.5L12 2Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function WrenchIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L3 18l3 3 5.8-5.8a4.5 4.5 0 0 0 5.9-5.9l-2.7 2.7-3-3 2.7-2.7Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function CalendarIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="5" width="18" height="5" fill="currentColor" fillOpacity="0.24" />
      <rect x="3" y="5" width="18" height="16" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function CompassIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.12" />
      <polygon
        points="15.8 8.2 13.6 13.6 8.2 15.8 10.4 10.4 15.8 8.2"
        fill="currentColor"
        fillOpacity="0.26"
      />
    </svg>
  );
}

export function TagIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 12V3h9l9 9-9 9-9-9Z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

/* ==========================================================================
   3. Custom NewDoor Branded Duotone Icons (32x32 architectural cube/roof DNA)
   Built exclusively in NewDoor's brand palette (#FFAD2B orange + currentColor
   charcoal/white) for high-visibility reuse across pages, cards & sections.
   ========================================================================== */

export function BrandTruckIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="7" width="18" height="15" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="13" width="16" height="4" fill="#FFAD2B" />
      <path d="M20 12h5.5L30 17v5H20V12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M22.5 14.5h3l2 2.5h-5v-2.5Z" fill="#FFAD2B" />
      <circle cx="8" cy="24" r="3" fill="currentColor" />
      <circle cx="8" cy="24" r="1.1" fill="#FFAD2B" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
      <circle cx="24" cy="24" r="1.1" fill="#FFAD2B" />
    </svg>
  );
}

export function BrandBoxIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <polygon points="16,3 29,9.5 16,16 3,9.5" fill="#FFAD2B" />
      <path d="M3 9.5 16 3l13 6.5v13L16 29 3 22.5v-13Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M3 9.5 16 16l13-6.5M16 16v13" stroke="currentColor" strokeWidth="2" />
      <path d="M9.5 6.25 22.5 12.75" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function BrandVillaIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <polygon points="16,4 30,14 2,14" fill="#FFAD2B" />
      <path d="M3 14 16 4l13 10" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M6 14v14h20V14" stroke="currentColor" strokeWidth="2" />
      <rect x="13" y="19" width="6" height="9" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <rect x="9" y="16" width="2.5" height="2.5" fill="currentColor" />
      <rect x="20.5" y="16" width="2.5" height="2.5" fill="currentColor" />
    </svg>
  );
}

export function BrandApartmentIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="5" y="4" width="14" height="24" stroke="currentColor" strokeWidth="2" />
      <rect x="19" y="11" width="8" height="17" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <path d="M9 9h2.5M13.5 9H16M9 13.5h2.5M13.5 13.5H16M9 18h2.5M13.5 18H16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <rect x="10.5" y="22.5" width="3" height="5.5" fill="#FFAD2B" stroke="currentColor" strokeWidth="1.6" />
      <path d="M22.5 15.5h1M22.5 19.5h1M22.5 23.5h1" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandOfficeIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="5" width="24" height="15" stroke="currentColor" strokeWidth="2" />
      <rect x="7" y="8" width="10" height="9" fill="#FFAD2B" />
      <path d="M19.5 9.5h5M19.5 13.5h5M19.5 17h3" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path d="M16 20v6M10 26h12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandSofaIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M6 15V9h20v6" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <path d="M3 15h4v5h18v-5h4v9H3v-9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M11 9v15M21 9v15" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
      <path d="M7 24v3M25 24v3" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandPianoIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="6" width="26" height="20" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="7" width="24" height="6" fill="#FFAD2B" />
      <path d="M3 13h26" stroke="currentColor" strokeWidth="2" />
      <rect x="8.5" y="13" width="2.5" height="7" fill="currentColor" />
      <rect x="14.75" y="13" width="2.5" height="7" fill="currentColor" />
      <rect x="21" y="13" width="2.5" height="7" fill="currentColor" />
      <path d="M11 20v6M16 20v6M21 20v6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function BrandSafeIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="5" width="24" height="21" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="15.5" r="5.5" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <path d="M16 12v3.5l2.8 1.6" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path d="M8 26v2.5M24 26v2.5M4 11h2.5M4 20h2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandStorageIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <polygon points="16,4 29,11 3,11" fill="#FFAD2B" />
      <path d="M3 11 16 4l13 7v17H3V11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <rect x="8" y="16" width="16" height="12" stroke="currentColor" strokeWidth="2" />
      <path d="M8 20h16M8 24h16" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function BrandShieldIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 3 5 7.5v8.5c0 6.8 4.6 11.4 11 13.5 6.4-2.1 11-6.7 11-13.5V7.5L16 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <path
        d="M16 6.5 8.5 9.6v6.2c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V9.6L16 6.5Z"
        fill="#FFAD2B"
      />
      <path d="m11.5 16 3 3 6-6.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

export function BrandToolsIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20.5 6a6 6 0 0 0-7.6 7.6L4.5 22l5.5 5.5 8.4-8.4a6 6 0 0 0 7.6-7.6l-3.6 3.6-4.5-4.5L20.5 6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <polygon points="7,22 10,25 15,20 12,17" fill="#FFAD2B" />
    </svg>
  );
}

export function BrandCalendarIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="7" width="24" height="6" fill="#FFAD2B" />
      <rect x="4" y="7" width="24" height="21" stroke="currentColor" strokeWidth="2" />
      <path d="M4 13h24M10 4v5M22 4v5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <rect x="9" y="17" width="3.5" height="3.5" fill="currentColor" />
      <rect x="14.25" y="17" width="3.5" height="3.5" fill="currentColor" />
      <rect x="19.5" y="17" width="3.5" height="3.5" fill="#FFAD2B" />
      <rect x="9" y="22.5" width="3.5" height="3.5" fill="currentColor" />
    </svg>
  );
}

export function BrandCompassIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
      <polygon points="22,10 18.2,18.2 10,22 13.8,13.8" fill="#FFAD2B" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function BrandTagIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M4 16V4h12l12 12-12 12L4 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <polygon points="12,16 18,10 24,16 18,22" fill="#FFAD2B" />
      <circle cx="9.5" cy="9.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function BrandClockIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
      <path d="M16 4a12 12 0 0 1 12 12h-12V4Z" fill="#FFAD2B" />
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
      <path d="M16 9v7l5 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandClipboardIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="20" height="22" stroke="currentColor" strokeWidth="2" />
      <rect x="11" y="3" width="10" height="5" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <path d="M10.5 14.5h11M10.5 19h11M10.5 23.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandKeyIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="11" cy="16" r="6" fill="#FFAD2B" stroke="currentColor" strokeWidth="2" />
      <circle cx="11" cy="16" r="2" fill="currentColor" />
      <path d="M17 16h11v4M23 16v3.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

export function BrandCrateIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="4" width="24" height="24" stroke="currentColor" strokeWidth="2" />
      <polygon points="8,24 24,8 24,13 13,24" fill="#FFAD2B" />
      <rect x="8" y="8" width="16" height="16" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
