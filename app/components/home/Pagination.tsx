import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-14 flex items-center justify-center gap-3">
      {page > 1 && (
        <button
          onClick={() => onPageChange(page - 1)}
          className="rounded p-2 text-slate-600 transition hover:bg-slate-100"
        >
          <ChevronLeft size={18} />
        </button>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-base transition ${
            number === page
              ? "bg-slate-800 text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          {number}
        </button>
      ))}

      {page < totalPages && (
        <button
          onClick={() => onPageChange(page + 1)}
          className="rounded p-2 text-slate-600 transition hover:bg-slate-100"
        >
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
