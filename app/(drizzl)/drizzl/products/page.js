import Image from "next/image";
import ProductGrid from "@/components/drizzl/ProductGrid";
import { COLORS, PRODUCTS, SIZE_RANGE } from "@/lib/drizzl/products";

export const metadata = {
  title: "Hoodies and sweats",
  description: "Heavyweight and everyday fleece hoodies, zips, crews and sweatpants. One price each.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Banner */}
      <section className="relative overflow-hidden bg-asphalt text-paper">
        {/* TODO_CONTENT: AI-generated stand-in photo. Replace with a real campaign image. */}
        <Image
          src="/drizzl/images/collection-banner.jpg"
          alt="A couple in yellow and blue hoodies laughing on a sofa under a blanket, rain on the window behind them"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_22%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10 md:bg-gradient-to-r md:from-ink/85 md:via-ink/40 md:to-transparent" />
        <div className="relative mx-auto flex min-h-[300px] max-w-6xl flex-col justify-end px-5 py-8 sm:px-8 md:min-h-[400px] md:py-12">
          <h1 className="font-display text-[clamp(2.6rem,9vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight">
            Hoodies &amp; sweats
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-fog-100 sm:text-lg">
            {PRODUCTS.length} pieces in {Object.keys(COLORS).length} colours named after the
            weather, sizes {SIZE_RANGE}. One price each, and it stays put.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <ProductGrid />
      </section>
    </>
  );
}
