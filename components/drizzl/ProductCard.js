"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COLORS, formatPrice } from "@/lib/drizzl/products";
import { DETAIL_SLUGS } from "@/lib/drizzl/detail";

const MAX_SWATCHES = 5;

export default function ProductCard({ product, priority = false }) {
  const [asked, setAsked] = useState(false);
  const lead = COLORS[product.colors[0]];
  const shown = product.colors.slice(0, MAX_SWATCHES);
  const extra = product.colors.length - shown.length;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-fog-200">
        {/* TODO_CONTENT: AI-generated stand-in photo. Replace with real product photography. */}
        <Image
          src={`/drizzl/images/${product.image ?? product.slug}.jpg`}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 ease-settle group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-paper sm:left-3 sm:top-3 sm:text-[11px]">
            {product.badge}
          </span>
        )}
        {/* Buy button is a stub: no cart or checkout in this mockup. */}
        <button
          type="button"
          onClick={() => setAsked(true)}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 z-10 rounded-full bg-paper/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-slicker sm:bottom-3 sm:right-3"
        >
          {asked ? "Soon" : "+ Add"}
        </button>
      </div>

      <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug sm:text-base">
        {DETAIL_SLUGS.includes(product.slug) ? (
          // Stretched link: the whole card opens the product page.
          <Link href={`/drizzl/products/${product.slug}`} className="after:absolute after:inset-0 hover:underline">
            {product.name}
          </Link>
        ) : (
          product.name
        )}
      </h3>
      <p className="mt-0.5 text-sm">
        <span className="font-semibold tabular-nums">{formatPrice(product.price)}</span>
        <span className="text-storm-500"> · {product.weightOz} oz fleece</span>
      </p>

      <p className="mt-1 flex items-center gap-1 text-xs text-storm-700">
        <span aria-hidden="true" className="text-slicker-deep">★</span>
        <span className="font-semibold tabular-nums">{product.rating.toFixed(1)}</span>
        <span className="tabular-nums text-storm-500">
          ({product.reviews.toLocaleString("en-US")})
        </span>
        <span className="sr-only">star rating from reviews</span>
      </p>

      <ul className="mt-2 flex items-center gap-1.5" aria-label={`Colours: ${product.colors.map((c) => COLORS[c].name).join(", ")}`}>
        {shown.map((id, i) => (
          <li
            key={id}
            title={COLORS[id].name}
            className={`h-4 w-4 rounded-full border border-ink/15 ${i === 0 ? "ring-1 ring-ink ring-offset-1 ring-offset-paper" : ""}`}
            style={{ backgroundColor: COLORS[id].hex }}
          />
        ))}
        {extra > 0 && <li className="text-xs text-storm-500">+{extra}</li>}
        <li className="ml-1 text-xs text-storm-500">{lead.name}</li>
      </ul>
    </article>
  );
}
