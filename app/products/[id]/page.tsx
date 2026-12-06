import { Product, ProductDetails } from "@/types/product";
import ProductDetailsClient from "@/component/ProductDetailsClient";
import AnnouncementBar from "@/component/announcementbar";
import Header from "@/component/header";
import Newsletter from "@/component/Newsletter";
import Footer from "@/component/Footer";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://dummyjson.com/products/${id}`,
    { next: { revalidate: 3600 } }
  );

  if (!response.ok) notFound();

  const product: ProductDetails = await response.json();

  const relatedResponse = await fetch(
    `https://dummyjson.com/products/category/${encodeURIComponent(product.category)}?limit=5`,
    { next: { revalidate: 3600 } }
  );

  const relatedData = relatedResponse.ok
    ? await relatedResponse.json()
    : { products: [] };

  const relatedProducts: Product[] = (
    relatedData.products as Product[]
  )
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <AnnouncementBar />
      <Header />
      <ProductDetailsClient
        product={product}
        relatedProducts={relatedProducts}
      />
      <Newsletter />
      <Footer />
    </>
  );
}
