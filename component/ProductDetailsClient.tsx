 "use client";

import { useState } from "react";
import Image from "next/image";
import { Product, ProductDetails } from "@/types/product";
import ProductCard from "./ProductCard";

export default function ProductDetailsClient({
  product,
  relatedProducts,
}: {
  product: ProductDetails;
  relatedProducts: Product[];
}) {
  const images =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("Large");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const hasDiscount = product.discountPercentage > 0;
  const oldPrice = Math.round(
    product.price / (1 - product.discountPercentage / 100)
  );

  const colors = [
    { name: "Olive", value: "#44452D" },
    { name: "Green", value: "#244D43" },
    { name: "Navy", value: "#252E4A" },
    { name: "Black", value: "#171717" },
  ];
  const sizes = ["Small", "Medium", "Large", "X-Large"];
  const reviews = product.reviews ?? [];
  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 6);

  return (
    <main className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-5 sm:px-6 sm:py-8">
      {/* Breadcrumb */}
      <div className="mb-5 overflow-hidden text-ellipsis whitespace-nowrap text-xs text-gray-400 sm:mb-8 sm:text-sm">
        Home <span className="mx-1 sm:mx-2">›</span>
        Shop <span className="mx-1 sm:mx-2">›</span>
        {product.category} <span className="mx-1 sm:mx-2">›</span>
        <span className="text-black">{product.title}</span>
      </div>

      {/* Product and gallery */}
      <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-[80px_minmax(0,1fr)]">
          {/* Main image appears first on mobile */}
          <div className="order-1 relative aspect-square w-full min-w-0 overflow-hidden rounded-2xl bg-[#F0EEED] md:col-start-2 md:row-start-1">
            <Image
              src={images[selectedImage] ?? product.thumbnail}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-contain p-5 sm:p-6"
            />
          </div>

          {/* Horizontal thumbnails on mobile */}
          <div className="order-2 flex w-full min-w-0 gap-3 overflow-x-auto pb-1 md:col-start-1 md:row-start-1 md:flex-col md:overflow-visible">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={selectedImage === index}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F0EEED] sm:h-20 sm:w-20 ${
                  selectedImage === index
                    ? "border-2 border-black"
                    : "border-2 border-transparent"
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.title} image ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product details */}
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-black uppercase leading-tight sm:text-3xl md:text-4xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-lg tracking-wider text-yellow-400">★★★★★</span>
            <span className="text-sm text-gray-600">{product.rating}/5</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold sm:text-3xl">
              ${Math.round(product.price)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through sm:text-xl">
                  ${oldPrice}
                </span>
                <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-500">
                  -{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-500">
            {product.description}
          </p>

          <div className="my-5 border-t sm:my-6" />

          <h3 className="mb-4 text-sm text-gray-500">Select Colors</h3>
          <div className="flex gap-3">
            {colors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Select ${color.name} color`}
                aria-pressed={selectedColor === index}
                onClick={() => setSelectedColor(index)}
                style={{ backgroundColor: color.value }}
                className="flex h-9 w-9 items-center justify-center rounded-full"
              >
                {selectedColor === index && (
                  <span className="text-white">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="my-5 border-t sm:my-6" />

          <h3 className="mb-4 text-sm text-gray-500">Choose Size</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
                className={`rounded-full px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-[#F0F0F0] text-gray-500"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="my-5 border-t sm:my-6" />

          <p className="mb-4 text-sm text-gray-500">
            Availability:{" "}
            <span className="font-semibold text-black">
              {product.availabilityStatus} ({product.stock})
            </span>
          </p>

          <div className="flex w-full flex-wrap gap-3">
            <div className="flex items-center justify-between gap-5 rounded-full bg-[#F0F0F0] px-5 py-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= product.stock}
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => {
                type CartItem = {
                  id: number;
                  title: string;
                  price: number;
                  thumbnail: string;
                  quantity: number;
                  size?: string;
                  color?: string;
                };

                let cart: CartItem[] = [];
                try {
                  cart = JSON.parse(localStorage.getItem("shopco-cart") || "[]");
                  if (!Array.isArray(cart)) cart = [];
                } catch {
                  cart = [];
                }

                const color = colors[selectedColor].name;
                const existing = cart.find(
                  (item) => item.id === product.id && item.size === selectedSize && item.color === color
                );

                if (existing) {
                  existing.quantity += quantity;
                } else {
                  cart.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail,
                    quantity,
                    size: selectedSize,
                    color,
                  });
                }

                localStorage.setItem("shopco-cart", JSON.stringify(cart));
                window.dispatchEvent(new Event("shopco-cart-updated"));
              }}
              className="min-w-0 flex-1 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-14 border-t pt-9 sm:mt-20 sm:pt-12">
        <h2 className="mb-7 text-center text-2xl font-bold sm:mb-8 sm:text-3xl">
          Rating &amp; Reviews
        </h2>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <h3 className="text-lg font-bold sm:text-xl">
            All Reviews
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({reviews.length})
            </span>
          </h3>
        </div>

        {reviews.length > 0 ? (
          <>
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {visibleReviews.map((review, index) => (
                <article
                  key={`${review.reviewerEmail}-${index}`}
                  className="min-w-0 rounded-2xl border border-gray-200 p-4 sm:p-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-lg tracking-wider text-yellow-400">
                      {"★".repeat(review.rating)}
                      <span className="text-gray-200">
                        {"★".repeat(Math.max(0, 5 - review.rating))}
                      </span>
                    </span>
                    <span className="text-gray-400">•••</span>
                  </div>

                  <div className="mb-3 flex items-center gap-2">
                    <h4 className="break-words font-bold">
                      {review.reviewerName}
                    </h4>
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-600 text-xs text-white">
                      ✓
                    </span>
                  </div>

                  <p className="break-words text-sm leading-7 text-gray-500">
                    {review.comment}
                  </p>

                  <p className="mt-5 text-xs text-gray-400">
                    Posted on{" "}
                    {new Date(review.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </article>
              ))}
            </div>

            {reviews.length > 6 && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllReviews(!showAllReviews)}
                  className="rounded-full border border-gray-300 px-8 py-3 text-sm font-medium hover:bg-gray-100"
                >
                  {showAllReviews ? "Show Less" : "Load More Reviews"}
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="py-10 text-center text-sm text-gray-500">
            No reviews available for this product yet.
          </p>
        )}
      </section>

      {/* Related products: two equal-width cards on phones */}
      <section className="min-w-0 py-14 sm:py-20">
        <h2 className="mb-8 text-center text-2xl font-black sm:mb-10 sm:text-3xl md:text-4xl">
          YOU MIGHT ALSO LIKE
        </h2>

        {relatedProducts.length > 0 ? (
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 md:gap-6">
            {relatedProducts.map((item) => (
              <div key={item.id} className="min-w-0">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            No related products available.
          </p>
        )}
      </section>
    </main>
  );
}
