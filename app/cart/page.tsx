"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/component/header";
import { useCart } from "@/context/CartContext";
import Newsletter from "@/component/Newsletter";
import Footer from "@/component/Footer";
import { TrashIcon } from "@/component/Icons";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = useMemo(
    () => promoApplied ? subtotal * 0.2 : subtotal * 0.2,
    [subtotal, promoApplied]
  );
  const delivery = items.length ? 15 : 0;
  const total = Math.max(0, subtotal - discount + delivery);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-7 md:px-6 md:py-10">
        <div className="mb-5 text-sm text-gray-500">
          <Link href="/">Home</Link> <span className="mx-2">›</span> <span className="text-black">Cart</span>
        </div>
        <h1 className="mb-7 text-3xl font-black md:text-4xl">YOUR CART</h1>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 px-5 py-14 text-center">
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="mt-2 text-sm text-gray-500">Add some products and they will appear here.</p>
            <Link href="/" className="mt-6 inline-block rounded-full bg-black px-8 py-3 text-sm text-white">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_0.85fr]">
            <section className="rounded-3xl border border-gray-200 p-4 md:p-5">
              {items.map((item, index) => (
                <article key={`${item.id}-${item.size}-${item.color}`} className={`relative flex gap-3 py-4 first:pt-0 md:gap-5 ${index !== items.length - 1 ? "border-b border-gray-100" : ""}`}>
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F0F0F0] md:h-28 md:w-28">
                    <Image src={item.thumbnail} alt={item.title} fill unoptimized className="object-contain p-2" />
                  </div>
                  <div className="min-w-0 flex-1 pr-5">
                    <h2 className="line-clamp-2 font-semibold md:text-lg">{item.title}</h2>
                    <p className="mt-1 text-xs text-gray-500">Size: {item.size}</p>
                    <p className="mt-1 text-xs text-gray-500">Color: {item.color}</p>
                    <p className="mt-2 text-xl font-bold">${Math.round(item.price)}</p>
                  </div>
                  <button
  aria-label="Remove item"
  onClick={() => removeFromCart(item.id, item.size, item.color)}
  className="absolute right-0 top-4 text-red-500"
>
  <TrashIcon className="h-5 w-5" />
</button>
                  <div className="absolute bottom-4 right-0 flex items-center gap-4 rounded-full bg-[#F0F0F0] px-3 py-2 text-sm md:static md:self-end">
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)} aria-label="Increase quantity">＋</button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="rounded-3xl border border-gray-200 p-5 md:p-6">
              <h2 className="mb-5 text-xl font-bold">Order Summary</h2>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><strong>${Math.round(subtotal)}</strong></div>
                <div className="flex justify-between"><span className="text-gray-500">Discount (-20%)</span><strong className="text-red-500">-${Math.round(discount)}</strong></div>
                <div className="flex justify-between"><span className="text-gray-500">Delivery Fee</span><strong>${delivery}</strong></div>
              </div>
              <div className="my-5 border-t border-gray-200" />
              <div className="flex justify-between text-lg"><strong>Total</strong><strong>${Math.round(total)}</strong></div>
              <div className="mt-5 flex gap-2">
                <input
                  value={promo}
                  onChange={(event) => { setPromo(event.target.value); setPromoApplied(false); }}
                  placeholder="◇  Add promo code"
                  className="min-w-0 flex-1 rounded-full bg-[#F0F0F0] px-4 py-3 text-sm outline-none"
                />
                <button onClick={() => setPromoApplied(Boolean(promo.trim()))} className="rounded-full bg-black px-6 text-sm text-white">Apply</button>
              </div>
              {promoApplied && <p className="mt-2 text-xs text-green-600">Promo code applied.</p>}
              <button className="mt-5 w-full rounded-full bg-black py-4 text-sm font-medium text-white">
                Go to Checkout <span className="ml-2">→</span>
              </button>
            </aside>
          </div>
        )}
      </main>
      <div className="mt-16 bg-[#F0F0F0]">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Newsletter />
          <Footer />
        </div>
      </div>
    </>
  );
}
