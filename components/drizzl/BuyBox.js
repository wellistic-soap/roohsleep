"use client";

import { useState } from "react";
import { COLORS, formatPrice } from "@/lib/drizzl/products";

export default function BuyBox({ product, detail }) {
  const [colorId, setColorId] = useState(product.colors[0]);
  const [size, setSize] = useState("M");
  const [asked, setAsked] = useState(false);

  return (
    <div>
      <p className="mt-3 text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</p>
      <p className="mt-1 text-sm text-storm-500">One price. No sale to wait for.</p>

      <fieldset className="mt-6">
        <legend className="text-sm">
          Colour: <span className="font-semibold">{COLORS[colorId].name}</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {product.colors.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setColorId(id)}
              aria-label={COLORS[id].name}
              aria-pressed={id === colorId}
              className={`h-9 w-9 rounded-full border border-ink/15 ring-offset-2 ring-offset-paper transition-shadow ${
                id === colorId ? "ring-2 ring-ink" : "hover:ring-2 hover:ring-storm-300"
              }`}
              style={{ backgroundColor: COLORS[id].hex }}
            />
          ))}
        </div>
        {colorId !== product.colors[0] && (
          <p className="mt-2 text-xs text-storm-500">Photos show {COLORS[product.colors[0]].name}.</p>
        )}
      </fieldset>

      <fieldset className="mt-6">
        <div className="flex items-baseline justify-between">
          <legend className="float-left text-sm">
            Size: <span className="font-semibold">{size}</span>
          </legend>
          {/* Stub link: no size guide page in the mockup. */}
          <a href="#fit" className="text-sm underline underline-offset-4">
            Size guide
          </a>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {detail.sizes.map((s) => {
            const out = detail.soldOut.includes(s);
            return (
              <button
                key={s}
                type="button"
                disabled={out}
                onClick={() => setSize(s)}
                aria-pressed={s === size}
                className={`h-11 min-w-11 rounded-lg border px-3 text-sm font-medium transition-colors ${
                  out
                    ? "cursor-not-allowed border-ink/10 text-storm-300 line-through"
                    : s === size
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/20 hover:border-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Buy button is a stub: no cart or checkout in this mockup. */}
      <button
        type="button"
        onClick={() => setAsked(true)}
        className="mt-7 w-full rounded-full bg-slicker px-6 py-4 text-base font-semibold text-ink transition-colors hover:bg-slicker-deep"
      >
        {asked ? "Checkout is not live in this mockup" : `Add to bag · ${formatPrice(product.price)}`}
      </button>
      <p className="mt-3 text-center text-xs text-storm-500">
        Free shipping over $75. Free returns for 30 days.
      </p>
    </div>
  );
}
