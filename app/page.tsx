 import AnnouncementBar from "@/component/announcementbar";
import Header from "@/component/header";
import Hero from "@/component/hero";
import BrandsBar from "@/component/brandsbar";
import ProductSection from "@/component/ProductSection";
import DressStyle from "@/component/DressStyle";
import Reviews from "@/component/Reviews";
import Newsletter from "@/component/Newsletter";
import Footer from "@/component/Footer";
import { Product } from "@/types/product";

export default async function Home() {
  const [shirtsRes, topsRes] = await Promise.all([
  fetch("https://dummyjson.com/products?limit=0", {
    next: { revalidate: 3600 },
  }),
  fetch("https://dummyjson.com/products?limit=0&sortBy=rating&order=desc", {
    next: { revalidate: 3600 },
  }),
]);
  const shirts: { products: Product[] } = await shirtsRes.json();
  const tops: { products: Product[] } = await topsRes.json();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <Hero />
      <BrandsBar />
      <ProductSection title="NEW ARRIVALS" products={shirts.products} />
            <div className="mx-auto max-w-7xl border-t border-gray-200 px-6" />

...
<ProductSection title="TOP SELLING" products={tops.products} />

      <DressStyle />
      <Reviews />
      <Newsletter />
      <Footer />
    </>
  );
}