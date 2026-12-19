import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/drizzl/ProductCard";
import EmailCapture from "@/components/drizzl/EmailCapture";
import { FEATURED, PRODUCTS, REVIEWS, REVIEW_AVERAGE, REVIEW_TOTAL } from "@/lib/drizzl/products";

const TICKER = [
  "12 oz heavyweight fleece",
  "100% cotton face",
  "One honest price",
  "Made for grey days",
  "Double-needle seams",
  "No fake sales",
];

const REASONS = [
  {
    title: "Fabric",
    lead: "Up to 12 oz of brushed fleece.",
    body: "Heavy enough that you notice it when you pull it on. Cotton on the outside, where your hands land. Soft and brushed on the inside, where you live.",
  },
  {
    title: "Fit",
    lead: "Room without the tent.",
    body: "A relaxed cut that sits easy over a tee and still has a shape. Like it bigger? Size up once. The size range runs XS to 3XL.",
  },
  {
    title: "Construction",
    lead: "Built at the seams.",
    body: "Double-needle stitching, rib cuffs and hems that hold their shape, pocket openings that are reinforced, and metal zippers on anything that zips.",
  },
];

const heaviest = Math.max(...PRODUCTS.map((p) => p.weightOz));
// One row per fabric weight, named after the first piece listed at that weight.
const WEIGHTS = [...new Map([...PRODUCTS].reverse().map((p) => [p.weightOz, p])).values()].sort(
  (a, b) => a.weightOz - b.weightOz
);
const WEIGHT_NAMES = { 7.8: "Light", 8.8: "Everyday", 12: "Heavy" };

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-asphalt text-paper">
        <div aria-hidden="true" className="rain animate-rain absolute inset-0 text-storm-300/20" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slicker">
              Heavyweight fleece
            </p>
            <h1 className="mt-4 font-display text-[clamp(3.2rem,13vw,6.5rem)] font-extrabold leading-[0.9] tracking-tight">
              Made for
              <br />
              grey days.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-fog-200">
              Heavyweight fleece for the days you would rather stay in. Twelve ounces of it,
              cut roomy, sold at one honest price.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/drizzl/products"
                className="rounded-full bg-slicker px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper"
              >
                Shop hoodies
              </Link>
              <a href="#why" className="text-sm font-medium underline decoration-slicker underline-offset-4 hover:text-slicker">
                Why heavy?
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
            {/* TODO_CONTENT: AI-generated stand-in photo. Replace with a real campaign image or video. */}
            <Image
              src="/drizzl/images/home-hero-mockneck-v2.jpg"
              alt="Woman in an oversized yellow mock neck fleece, holding a mug beside a rain-streaked window at home"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden bg-slicker py-3 text-ink" aria-hidden="true">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((n) => (
            <ul key={n} className="flex shrink-0">
              {TICKER.map((t) => (
                <li key={t} className="flex items-center whitespace-nowrap font-display text-sm font-semibold uppercase tracking-wider">
                  <span className="px-6">{t}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Brand statement */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:order-2">
          {/* TODO_CONTENT: AI-generated stand-in photo. */}
          <Image
            src="/drizzl/images/home-quarterzip-windowseat.jpg"
            alt="Woman in a moss green quarter-zip fleece and sweatpants on a window seat, holding a mug and watching the rain"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <p className="font-display text-[clamp(1.6rem,4.2vw,2.6rem)] font-semibold leading-tight tracking-tight">
          Some days are for getting things done. Others are for the couch, the window, and the
          sound of rain. <span className="text-storm-500">We make clothes for the second kind.</span>
        </p>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Best sellers
          </h2>
          <Link href="/drizzl/products" className="shrink-0 text-sm font-semibold underline decoration-slicker-deep decoration-2 underline-offset-4">
            See all {PRODUCTS.length}
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
          {FEATURED.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Reasons to buy */}
      <section id="why" className="scroll-mt-24 bg-storm-900 text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slicker">Why heavy</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
            You should feel it when you put it on.
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {REASONS.map((r, i) => (
              <div key={r.title} className="border-t border-paper/20 pt-5">
                <p className="text-sm font-semibold tabular-nums text-storm-300">
                  0{i + 1} / {r.title}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{r.lead}</h3>
                <p className="mt-3 leading-relaxed text-fog-300">{r.body}</p>
              </div>
            ))}
          </div>

          {/* Weight scale: our own three fabric weights, drawn to scale */}
          <div className="mt-16 rounded-3xl bg-asphalt p-6 sm:p-10">
            <h3 className="font-display text-xl font-semibold">Three weights, drawn to scale</h3>
            <dl className="mt-6 space-y-5">
              {WEIGHTS.map((p) => (
                <div key={p.weightOz}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <dt className="font-semibold">
                      {WEIGHT_NAMES[p.weightOz]}{" "}
                      <span className="font-normal text-storm-300">as in {p.name}</span>
                    </dt>
                    <dd className="tabular-nums text-fog-200">
                      {p.weightOz} oz / {p.gsm} GSM
                    </dd>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-paper/10">
                    <div
                      className={`h-full rounded-full ${p.weightOz === heaviest ? "bg-slicker" : "bg-storm-300"}`}
                      style={{ width: `${(p.weightOz / heaviest) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Price stance */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:items-center">
        <h2 className="font-display text-[clamp(2.6rem,9vw,5rem)] font-extrabold leading-[0.92] tracking-tight">
          One price.
          <br />
          <span className="text-storm-500">That is the price.</span>
        </h2>
        <div className="space-y-4 text-lg leading-relaxed text-storm-700">
          <p>
            No crossed-out number beside it. No sale that never ends. No clock counting down to
            nothing.
          </p>
          <p>
            We price each piece once, as low as we can make it work, and leave it there. What you
            see on the tag is what it costs on a Tuesday in March and on the last Friday of
            November.
          </p>
        </div>
      </section>

      {/* Social proof. MADE-UP sample reviews and numbers for the mockup (see lib/products.js). */}
      <section className="bg-fog-100">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              What people say
            </h2>
            <p className="text-sm text-storm-700">
              <span aria-hidden="true" className="text-lg tracking-tight text-slicker-deep">★★★★★</span>{" "}
              <span className="font-semibold">{REVIEW_AVERAGE} out of 5</span> from{" "}
              {REVIEW_TOTAL.toLocaleString("en-US")} reviews
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-2xl bg-paper p-6">
                <p aria-hidden="true" className="tracking-tight text-slicker-deep">★★★★★</p>
                <blockquote className="mt-3 text-lg leading-relaxed">“{r.quote}”</blockquote>
                <figcaption className="mt-auto pt-5 text-sm text-storm-500">
                  <span className="font-semibold text-ink">{r.name}</span>, {r.place}
                  <br />
                  Bought {r.product}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Email capture */}
      <section id="list" className="scroll-mt-24 bg-slicker text-ink">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
              Get the forecast.
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              First word on new colours and restocks. A couple of emails a month, nothing else.
            </p>
          </div>
          <EmailCapture />
        </div>
      </section>
    </>
  );
}
