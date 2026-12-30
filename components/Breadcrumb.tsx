import Link from "next/link";

interface BreadcrumbProps {
  current: string;
  tone?: "light" | "dark";
}

export function Breadcrumb({ current, tone = "light" }: BreadcrumbProps) {
  const isDark = tone === "dark";

  const containerClass = isDark
    ? "bg-[#242424]/90 border border-[#363636] text-[#D0D3D6]"
    : "bg-white border border-[#DFE1E4] text-[#5F6367]";

  const linkClass = isDark
    ? "inline-flex items-center gap-1.5 text-[#FFAD2B] hover:text-white transition-colors font-semibold whitespace-nowrap py-0.5"
    : "inline-flex items-center gap-1.5 text-[#191919] hover:text-[#5F6367] transition-colors font-semibold whitespace-nowrap py-0.5";

  const sepClass = isDark ? "text-[#74787C] shrink-0" : "text-[#9CA0A5] shrink-0";

  const currentClass = isDark
    ? "text-white font-medium break-words min-w-0"
    : "text-[#5F6367] font-medium break-words min-w-0";

  return (
    <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
      <ol
        className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full px-3 py-1.5 text-[13px] sm:text-sm leading-snug ${containerClass}`}
      >
        <li className="inline-flex items-center shrink-0">
          <Link href="/" className={linkClass}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              strokeLinejoin="miter"
              aria-hidden="true"
              className="w-3.5 h-3.5 shrink-0"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
            </svg>
            <span>Home</span>
          </Link>
        </li>
        <li aria-hidden="true" className={`inline-flex items-center ${sepClass}`}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
            className="w-3.5 h-3.5"
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
        </li>
        <li aria-current="page" className={currentClass}>
          {current}
        </li>
      </ol>
    </nav>
  );
}
