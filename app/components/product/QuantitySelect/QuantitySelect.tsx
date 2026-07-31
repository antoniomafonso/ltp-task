import { Trash2 } from "lucide-react";

interface Props {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  onRemove: () => void;
}

export default function QuantitySelect({
  quantity,
  onQuantityChange,
  onRemove,
}: Props) {
  return (
    <>
      <div className="flex h-10 items-center rounded-lg border border-[#1F3044]">
        <button
          className="flex h-full w-10 items-center justify-center text-xl text-[#1F3044] transition hover:bg-slate-100"
          onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        >
          −
        </button>

        <span className="w-10 text-center text-base text-[#1F3044]">
          {quantity}
        </span>

        <button
          className="flex h-full w-10 items-center justify-center text-xl text-[#1F3044] transition hover:bg-slate-100"
          onClick={() => onQuantityChange(quantity + 1)}
        >
          +
        </button>
      </div>

      <button
        onClick={onRemove}
        className="text-[#1F3044] transition hover:opacity-70"
        aria-label="Remove item"
      >
        <Trash2 size={20} strokeWidth={1.7} />
      </button>
    </>
  );
}
