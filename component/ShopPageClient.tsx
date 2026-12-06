"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import ProductCard from "@/component/ProductCard";
import { Product } from "@/types/product";

const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const colors = [
  ["Green", "#16B84E"], ["Red", "#EF2028"], ["Yellow", "#F4D20B"],
  ["Orange", "#F28A16"], ["Cyan", "#19B9D2"], ["Blue", "#214BEA"],
  ["Purple", "#7C20D8"], ["Pink", "#E51A9B"], ["White", "#FFFFFF"],
  ["Black", "#111111"],
];
const sizes = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const styles = ["Casual", "Formal", "Party", "Gym"];

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="border-b border-gray-200 py-5">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between font-bold">
        {title}<span className="text-xl">{open ? "⌃" : "⌄"}</span>
      </button>
      {open && <div className="mt-4">{children}</div>}
    </section>
  );
}

export default function ShopPageClient({ products }: { products: Product[] }) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [categoriesSelected, setCategoriesSelected] = useState<string[]>([]);
  const [colorsSelected, setColorsSelected] = useState<string[]>([]);
  const [sizesSelected, setSizesSelected] = useState<string[]>([]);
  const [styleSelected, setStyleSelected] = useState("");
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoriesSelected.length) {
      list = list.filter((p) => categoriesSelected.some((c) => {
        const word = c.toLowerCase().replace(/s$/, "").replace("-", "");
        return p.title.toLowerCase().replace(/-/g, " ").includes(word);
      }));
    }
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, categoriesSelected, maxPrice, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const shown = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function toggle(value: string, values: string[], setter: (v: string[]) => void) {
    setter(values.includes(value) ? values.filter((x) => x !== value) : [...values, value]);
    setPage(1);
  }

  const filterContent = (
    <div className="px-5">
      <div className="flex items-center justify-between border-b border-gray-200 py-5">
        <h2 className="text-xl font-bold">Filters</h2>
        <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="text-3xl leading-none text-gray-500 md:hidden">×</button>
        <span className="hidden text-xl text-gray-500 md:inline">☷</span>
      </div>

      <div className="border-b border-gray-200 py-3">
        {categories.map((c) => (
          <label key={c} className="flex cursor-pointer items-center justify-between py-2 text-sm text-gray-500">
            {c}
            <input type="checkbox" checked={categoriesSelected.includes(c)} onChange={() => toggle(c, categoriesSelected, setCategoriesSelected)} className="h-4 w-4 accent-black" />
          </label>
        ))}
      </div>

      <FilterGroup title="Price">
        <input type="range" min="10" max="500" step="5" value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }} className="w-full accent-black" />
        <div className="mt-2 flex justify-between text-xs font-medium"><span>$10</span><span>${maxPrice}</span></div>
      </FilterGroup>

      <FilterGroup title="Colors">
        <div className="grid grid-cols-5 gap-4">
          {colors.map(([name, value]) => (
            <button key={name} type="button" title={name} aria-label={`Select ${name}`} aria-pressed={colorsSelected.includes(name)} onClick={() => toggle(name, colorsSelected, setColorsSelected)} style={{ backgroundColor: value }} className={`h-8 w-8 rounded-full border border-black/10 ${colorsSelected.includes(name) ? "ring-2 ring-black ring-offset-2" : ""}`}>
              {colorsSelected.includes(name) && <span className={name === "White" ? "text-black" : "text-white"}>✓</span>}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => <button key={s} type="button" aria-pressed={sizesSelected.includes(s)} onClick={() => toggle(s, sizesSelected, setSizesSelected)} className={`rounded-full px-3 py-2 text-xs ${sizesSelected.includes(s) ? "bg-black text-white" : "bg-[#F0F0F0] text-gray-500"}`}>{s}</button>)}
        </div>
      </FilterGroup>

      <FilterGroup title="Dress Style">
        {styles.map((s) => <button key={s} type="button" onClick={() => { setStyleSelected(styleSelected === s ? "" : s); setPage(1); }} className={`flex w-full items-center justify-between py-2 text-sm ${styleSelected === s ? "font-bold text-black" : "text-gray-500"}`}>{s}<span>›</span></button>)}
      </FilterGroup>

      <button type="button" onClick={() => setFiltersOpen(false)} className="mb-5 mt-5 w-full rounded-full bg-black py-4 text-sm font-semibold text-white">Apply Filter</button>
    </div>
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 md:py-10">
      <div className="mb-6 text-sm text-gray-400">Home <span className="mx-2">›</span> Casual</div>

      <div className="flex items-center justify-between gap-3 md:hidden">
        <div><h1 className="text-2xl font-black">Casual</h1><p className="mt-1 text-[11px] text-gray-500">Showing {filtered.length} Products</p></div>
        <button type="button" onClick={() => setFiltersOpen(true)} aria-label="Open filters" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0F0F0] text-xl">☷</button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-[250px_minmax(0,1fr)] md:gap-8">
        <aside className="hidden h-fit rounded-2xl border border-gray-200 md:block">{filterContent}</aside>
        <section className="min-w-0">
          <div className="mb-6 hidden items-center justify-between gap-4 md:flex">
            <h1 className="text-3xl font-black">Casual</h1>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span>Showing {filtered.length} Products</span>
              <label className="flex items-center gap-2">Sort by:
                <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className="rounded-lg border border-gray-200 bg-white px-2 py-2 text-black">
                  <option value="popular">Most Popular</option><option value="rating">Top Rated</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 md:gap-x-5">
            {shown.map((p) => <div key={p.id} className="min-w-0"><ProductCard product={p} /></div>)}
          </div>
          {shown.length === 0 && <p className="py-16 text-center text-gray-500">No products match these filters.</p>}
          <div className="mt-10 flex items-center justify-between border-t border-gray-200 pt-5">
            <button type="button" disabled={currentPage === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded-full border border-gray-200 px-3 py-2 text-xs disabled:opacity-40 sm:px-5">← Previous</button>
            <div className="flex items-center gap-1 sm:gap-2">
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map((n) => <button key={n} type="button" onClick={() => setPage(n)} className={`h-8 w-8 rounded-lg text-xs ${currentPage === n ? "bg-gray-100 font-bold" : "text-gray-500"}`}>{n}</button>)}
              {pages > 5 && <span className="px-1 text-gray-400">…</span>}
            </div>
            <button type="button" disabled={currentPage === pages} onClick={() => setPage((p) => Math.min(pages, p + 1))} className="rounded-full border border-gray-200 px-3 py-2 text-xs disabled:opacity-40 sm:px-5">Next →</button>
          </div>
        </section>
      </div>

      {filtersOpen && <div className="fixed inset-0 z-[100] overflow-y-auto bg-white md:hidden"><div className="min-h-full">{filterContent}</div></div>}
    </main>
  );
}
