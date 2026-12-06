 import Image from "next/image";
import { SparkleIcon } from "./Icons";
const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F2F0F1] text-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch px-4 md:grid-cols-2 md:gap-8 md:px-6">
        <div className="min-w-0 py-8 md:py-20">
          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h2>
          <p className="mt-4 max-w-md text-sm text-gray-600">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className="mt-5 w-full rounded-full bg-black px-12 py-3 text-sm text-white md:w-auto">
            Shop Now
          </button>

          <div className="mt-6 grid grid-cols-2 gap-4 text-center md:mt-10 md:flex md:gap-8 md:text-left">
            {stats.map((stat, i) => (
              <div key={stat.label} className={i === 2 ? "col-span-2 md:col-span-1" : ""}>
                <p className="text-2xl font-bold md:text-3xl">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative -mx-4 h-[420px] md:mx-0 md:h-auto md:min-h-[550px]">
  <Image
    src="/hero.jpg"
    alt="Models"
    fill
    priority
    sizes="(max-width: 768px) 100vw, 50vw"
    className="origin-top scale-110 object-cover object-top md:scale-100 md:object-contain md:object-bottom"
  />
  <SparkleIcon className="absolute right-4 top-10 h-14 w-14 text-black md:right-0 md:top-16 md:h-24 md:w-24" />
<SparkleIcon className="absolute left-6 top-32 h-8 w-8 text-black md:left-4 md:top-48 md:h-14 md:w-14" />
</div>
      </div>
    </section>
  );
}