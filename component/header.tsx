 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CartIcon, UserIcon, SearchIcon, MenuIcon } from "./Icons";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "On Sale", href: "/shop" },
  { label: "New Arrivals", href: "/shop" },
  { label: "Brands", href: "/shop" },
];

type CartEntry = { quantity?: number };

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("shopco-cart") || "[]") as CartEntry[];
        setCartCount(Array.isArray(cart) ? cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0) : 0);
      } catch {
        setCartCount(0);
      }
    };
    updateCount();
    window.addEventListener("storage", updateCount);
    window.addEventListener("shopco-cart-updated", updateCount);
    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("shopco-cart-updated", updateCount);
    };
  }, []);

  return (
    <header className="mx-auto w-full max-w-7xl px-4 py-4 md:px-6">
      <div className="flex items-center gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <MenuIcon />
        </button>

        <Link href="/" className="shrink-0 text-2xl font-black tracking-tight">
          SHOP.CO
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((item) => (
            <Link key={item.label} href={item.href} className="hover:text-gray-500">
              {item.label}
            </Link>
          ))}
        </nav>

        <input
          type="search"
          placeholder="Search for products..."
          aria-label="Search products"
          className="hidden min-w-0 flex-1 rounded-full bg-gray-100 px-5 py-3 text-sm outline-none md:block"
        />

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <SearchIcon className="h-6 w-6 md:hidden" />
          <Link href="/cart" aria-label="Shopping cart" className="relative">
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <UserIcon />
        </div>
      </div>

      {menuOpen && (
        <nav className="mt-4 flex flex-col gap-1 rounded-2xl border border-gray-200 p-3 md:hidden">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-sm hover:bg-gray-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <input
        type="search"
        placeholder="Search for products..."
        aria-label="Search products"
        className="mt-4 w-full rounded-full bg-gray-100 px-5 py-3 text-sm outline-none md:hidden"
      />
    </header>
  );
}