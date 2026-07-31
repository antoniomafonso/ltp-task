import { Trash2 } from "lucide-react";
import { data } from "react-router";
import type { Route } from "./+types/product";

import Container from "~/components/layout/Container";
import Button from "~/components/ui/Button";
import { getProduct } from "~/lib/api";
import { useCartContext } from "~/context/CartContext";
import QuantitySelect from "~/components/product/QuantitySelect/QuantitySelect";

export async function loader({ params }: Route.LoaderArgs) {
  const product = await getProduct(Number(params.id));

  return data(product);
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const product = loaderData;

  const { addToCart, cart, updateQuantity, removeFromCart } = useCartContext();

  const quantityInBag =
    cart.find((item) => item.id === product.id)?.quantity ?? 0;

  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="flex h-56 items-center justify-center bg-[#F7F7F7] sm:h-72 lg:h-80">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-[180px] w-auto object-contain sm:max-h-[240px] lg:max-h-[280px]"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-[#1F3044]">{product.title}</h1>

          <p className="mt-1 text-3xl font-bold text-[#1F3044]">
            ${product.price.toFixed(2)}
          </p>

          {quantityInBag === 0 ? (
            <Button
              className="mt-8 w-full rounded-none"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </Button>
          ) : (
            <div className="mt-8 flex items-center gap-5">
              <QuantitySelect
                quantity={quantityInBag}
                onQuantityChange={(newQuantity) =>
                  updateQuantity(product.id, newQuantity)
                }
                onRemove={() => removeFromCart(product.id)}
              />
            </div>
          )}

          <hr className="my-8 border-slate-300" />

          <h2 className="text-lg font-medium text-[#1F3044]">
            Product Details
          </h2>

          <p className="mt-4 leading-8 text-slate-600">{product.description}</p>
        </div>
      </div>
    </Container>
  );
}
