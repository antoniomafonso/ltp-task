import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function Button({ children, className = "", ...props }: Props) {
  return (
    <button
      {...props}
      className={`bg-slate-900 text-white px-6 py-3 hover:bg-slate-700 transition ${className}`}
    >
      {children}
    </button>
  );
}
