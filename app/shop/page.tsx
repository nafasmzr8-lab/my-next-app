import { Product } from "@/types/product";
import ShopPageClient from "@/component/ShopPageClient";
import AnnouncementBar from "@/component/announcementbar";
import Header from "@/component/header";
import Newsletter from "@/component/Newsletter";
import Footer from "@/component/Footer";

export default async function ShopPage() {
  const response = await fetch("https://dummyjson.com/products?limit=0", {
    next: { revalidate: 3600 },
  });
  if (!response.ok) throw new Error("Could not load products");
  const data: { products: Product[] } = await response.json();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <ShopPageClient products={data.products} />
      <Newsletter />
      <Footer />
    </>
  );
}
