import { ChevronDown } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SortSelect({ value, onChange }: Props) {
  return (
    <div className="relative inline-flex w-fit">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
    h-10
    min-w-[140px]
    w-auto
    appearance-none
    rounded-xl
    border
    border-[#1F3044]
    bg-white
    py-2
    pl-4
    pr-10
    text-sm
    text-[#1F3044]
    outline-none
    cursor-pointer
  "
      >
        <option value="default">Sort by</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A-Z</option>
        <option value="name-desc">Name: Z-A</option>
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1F3044]"
      />
    </div>
  );
}
