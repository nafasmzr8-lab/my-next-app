 "use client";

import { useState } from "react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

export default function ProductSection({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleProducts = showAll ? products : products.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h2 className="mb-8 text-center text-3xl font-black md:text-5xl">{title}</h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length > 4 && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full rounded-full border border-gray-300 px-14 py-3 text-sm md:w-auto"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        </div>
      )}
    </section>
  );
}