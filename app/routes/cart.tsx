import { Trash2 } from "lucide-react";
import { Link } from "react-router";

import Container from "~/components/layout/Container";
import QuantitySelect from "~/components/product/QuantitySelect/QuantitySelect";
import { useCartContext } from "~/context/CartContext";

export default function Cart() {
  const { cart, subtotal, removeFromCart, updateQuantity } = useCartContext();

  const shipping = cart.length > 0 ? 20 : 0;
  const total = subtotal + shipping;

  return (
    <Container className="py-10">
      <div className="grid gap-14 lg:grid-cols-[1fr_430px]">
        <section>
          {cart.length === 0 ? (
            <p className="text-base text-gray-500">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <article key={item.id} className="border-b border-[#1F3044] py-6">
                <div className="flex items-start gap-8">
                  <Link
                    to={`/products/${item.id}`}
                    className="flex h-[120px] w-[120px] shrink-0 items-center justify-center bg-slate-100"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="flex min-h-[120px] flex-1 flex-col justify-between">
                    <div>
                      <h2 className="text-base font-normal leading-none text-[#1F3044]">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-base font-normal leading-none text-[#1F3044]">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-5">
                      <QuantitySelect
                        quantity={item.quantity}
                        onQuantityChange={(newQuantity) =>
                          updateQuantity(item.id, newQuantity)
                        }
                        onRemove={() => removeFromCart(item.id)}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        <aside className="sticky top-8 h-fit rounded-[20px] border border-[#1F3044] p-8">
          <h2 className="mb-8 text-[24px] font-bold text-[#1F3044]">
            Cart Summary
          </h2>

          <div className="space-y-5 text-base text-[#1F3044]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>

              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between">
              <span>Shipping</span>

              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between text-[18px] font-medium">
              <span>Total</span>

              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button className="mt-8 h-12 w-full rounded-md bg-[#1F3044] text-lg font-normal text-white transition hover:opacity-90">
            Check out
          </button>

          <p className="my-6 text-center text-base text-[#1F3044]">
            Or pay with PayPal
          </p>

          <hr className="border-[#1F3044]" />

          <div className="mt-6">
            <label className="mb-2 block text-base text-[#1F3044]">
              Promo code
            </label>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter code"
                className="h-12 flex-1 rounded-xl border border-[#1F3044] px-4 text-base text-[#1F3044] outline-none placeholder:text-[#1F3044]/60 focus:border-[#1F3044]"
              />

              <button className="h-12 rounded-xl bg-[#1F3044] px-6 text-base text-white transition hover:opacity-90">
                Apply
              </button>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
