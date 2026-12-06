 import Image from "next/image";

export default function DressStyle() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="rounded-3xl bg-[#F0F0F0] p-5 md:p-16">
        <h2 className="mb-6 text-center text-3xl font-black md:mb-8 md:text-5xl">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="grid gap-4 md:grid-cols-5">
           {/* Casual */}
<div className="relative h-40 overflow-hidden rounded-2xl bg-white md:col-span-2 md:h-72">
  <span className="absolute left-6 top-5 z-10 text-2xl font-bold md:text-3xl">
    Casual
  </span>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img
    src="/casual.png"
    alt="Casual"
    className="absolute left-[25%] top-[-58%] h-auto w-[130%] max-w-none md:left-[30%] md:top-[-35%] md:w-[140%]"
  />
</div>

          {/* Formal */}
<div className="relative h-40 overflow-hidden rounded-2xl bg-white md:col-span-3 md:h-72">
  <span className="absolute left-6 top-5 z-10 text-2xl font-bold md:text-3xl">
    Formal
  </span>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img
    src="/formal.png"
    alt="Formal"
    className="absolute left-[18%] top-[-50%] h-auto w-[150%] max-w-none md:left-[22%] md:top-[-40%] md:w-[150%]"
  />
</div>

           <div className="relative h-40 overflow-hidden rounded-2xl bg-white md:col-span-3 md:h-72">
            <span className="absolute left-6 top-5 z-10 text-2xl font-bold md:text-3xl">
              Party
            </span>
            <Image
              src="/party.png"
              alt="Party"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-right"
            />
          </div>

           <div className="relative h-40 overflow-hidden rounded-2xl bg-white md:col-span-2 md:h-72">
            <span className="absolute left-6 top-5 z-10 text-2xl font-bold md:text-3xl">
              Gym
            </span>
            <Image
              src="/gym.png"
              alt="Gym"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}