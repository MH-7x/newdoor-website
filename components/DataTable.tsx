import type { ReactNode } from "react";

interface DataTableProps {
  children: ReactNode;
  className?: string;
}

export function DataTable({ children, className = "" }: DataTableProps) {
  return (
    <div
      className={`w-full overflow-x-auto border border-[#DFE1E4] bg-white ${className}`}
    >
      <table className="w-full text-left border-collapse text-[15px] sm:text-base">
        {children}
      </table>
    </div>
  );
}
