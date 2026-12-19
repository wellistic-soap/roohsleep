"use client";

import Image from "next/image";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { CATEGORIES, PRODUCTS, SORTS } from "@/lib/drizzl/products";

const SORTERS = {
  featured: () => 0,
  heavy: (a, b) => b.weightOz - a.weightOz || b.price - a.price,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

export default function ProductGrid() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
  const shown = [...filtered].sort(SORTERS[sort]);

  return (
    <div>
      {/* Category tiles */}
      <div
        role="group"
        aria-label="Shop by category"
        className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-6 sm:overflow-visible sm:px-0"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            aria-pressed={c.id === category}
            className={`group relative aspect-[5/4] w-36 shrink-0 overflow-hidden rounded-xl text-left sm:w-auto ${
              c.id === category ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""
            }`}
          >
            <Image
              src={`/drizzl/images/${c.image}.jpg`}
              alt=""
              fill
              sizes="(min-width: 640px) 16vw, 144px"
              className="object-cover object-[center_30%] transition-transform duration-500 ease-settle group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
            <span className="absolute bottom-2 left-3 font-display text-sm font-semibold text-paper">
              {c.label}
            </span>
          </button>
        ))}
      </div>

      {/* Count and sort */}
      <div className="mt-8 flex items-center justify-between gap-4 border-y border-ink/10 py-3 text-sm">
        <p aria-live="polite" className="text-storm-700">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>
        <label className="flex items-center gap-2 text-storm-700">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-ink/20 bg-paper px-3 py-1.5 font-medium text-ink"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
        {shown.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}
