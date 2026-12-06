 import Image from "next/image";

const brands = [
  { name: "VERSACE", image: "/brands/versace.png" },
  { name: "ZARA", image: "/brands/zara.png" },
  { name: "GUCCI", image: "/brands/gucci.png" },
  { name: "PRADA", image: "/brands/prada.png" },
  { name: "Calvin Klein", image: "/brands/calvin-klein.png" },
];

export default function BrandsBar() {
  return (
    <div className="bg-black py-6 md:py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="relative h-9 w-24 sm:h-11 sm:w-32"
          >
            <Image
              src={brand.image}
              alt={brand.name}
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}