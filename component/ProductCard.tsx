import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/product";
import StarRating from "./StarRating";

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.discountPercentage > 0;
  const oldPrice = Math.round(
    product.price / (1 - product.discountPercentage / 100)
  );

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block min-w-0 max-w-full overflow-hidden"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F0EEED]">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 260px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-2 truncate text-xs font-bold sm:mt-3 sm:text-sm">
        {product.title}
      </h3>

      <div className="mt-1 max-w-full overflow-hidden">
        <StarRating rating={product.rating} />
      </div>

      <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-sm font-bold sm:text-base">
          ${Math.round(product.price)}
        </span>

        {hasDiscount && (
          <>
            <span className="text-xs text-gray-400 line-through sm:text-sm">
              ${oldPrice}
            </span>
            <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] text-red-500 sm:text-xs">
              -{Math.round(product.discountPercentage)}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}
