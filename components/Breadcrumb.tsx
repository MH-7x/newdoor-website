import Link from "next/link";

interface BreadcrumbProps {
  current: string;
  tone?: "light" | "dark";
}

export function Breadcrumb({ current, tone = "light" }: BreadcrumbProps) {
  const linkClass =
    tone === "dark"
      ? "text-[#FFAD2B] hover:text-white underline-offset-4 hover:underline"
      : "text-[#191919] hover:underline underline-offset-4";
  const sepClass = tone === "dark" ? "text-[#74787C]" : "text-[#74787C]";
  const currentClass = tone === "dark" ? "text-[#E5E7E9]" : "text-[#5F6367]";

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm font-medium">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className={linkClass}>
            Home
          </Link>
        </li>
        <li aria-hidden="true" className={sepClass}>
          /
        </li>
        <li aria-current="page" className={currentClass}>
          {current}
        </li>
      </ol>
    </nav>
  );
}
