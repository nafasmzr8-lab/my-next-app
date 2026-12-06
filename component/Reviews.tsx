 "use client";

import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

const reviews = [
  { name: "Sarah M.", text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
  { name: "Alex K.", text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable." },
  { name: "James L.", text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point." },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <h2 className="text-3xl font-black md:text-5xl">OUR HAPPY CUSTOMERS</h2>
        <div className="flex gap-4">
          <button onClick={prev} aria-label="Previous">
            <ArrowLeftIcon />
          </button>
          <button onClick={next} aria-label="Next">
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((r, i) => (
          <div
            key={r.name}
            className={`rounded-2xl border border-gray-200 p-6 ${
              i === index ? "block" : "hidden"
            } md:block`}
          >
            <p className="text-yellow-400">★★★★★</p>
            <p className="mt-3 font-bold">
              {r.name} <span className="text-green-500">●</span>
            </p>
            <p className="mt-2 text-sm text-gray-600">&ldquo;{r.text}&rdquo;</p>
          </div>
        ))}
      </div>
    </section>
  );
}