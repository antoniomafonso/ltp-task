import { Link } from "react-router";
import type { Product } from "~/types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="aspect-square overflow-hidden bg-[#F5F5F5]">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-3">
        <h3 className="text-base text-[#1F3044]">{product.title}</h3>

        <p className="mt-1 text-base text-[#1F3044]">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
