import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyBox from "@/components/drizzl/BuyBox";
import ProductCard from "@/components/drizzl/ProductCard";
import { PRODUCTS } from "@/lib/drizzl/products";
import { DETAILS, DETAIL_SLUGS } from "@/lib/drizzl/detail";

// One template for every product. A product gets a page once it has an entry
// in lib/detail.js; for the mockup only the Downpour Hoodie does.
export const dynamicParams = false;

export function generateStaticParams() {
  return DETAIL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  return product ? { title: product.name, description: product.blurb } : {};
}

function Stars({ className = "" }) {
  return (
    <span aria-hidden="true" className={`tracking-tight text-slicker-deep ${className}`}>
      ★★★★★
    </span>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  const detail = DETAILS[slug];
  if (!product || !detail) notFound();

  const pairs = detail.pairsWith.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);
  const most = Math.max(...detail.breakdown.map((b) => b.count));
  const count = product.reviews.toLocaleString("en-US");

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-5 sm:px-8 lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pt-8">
        {/* Gallery: swipeable strip on phones, two-column grid on desktop */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible lg:px-0">
          {detail.gallery.map((g, i) => (
            <figure
              key={g.file}
              className="relative aspect-[4/5] w-[82%] shrink-0 snap-center overflow-hidden rounded-xl bg-fog-200 lg:w-auto"
            >
              {/* TODO_CONTENT: AI-generated stand-in photo. */}
              <Image
                src={`/drizzl/images/${g.file}.jpg`}
                alt={g.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 30vw, 82vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-2 right-2 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] text-storm-700">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Buy panel */}
        <div className="mt-6 lg:mt-0">
          <div className="lg:sticky lg:top-28">
            <nav aria-label="Breadcrumb" className="text-xs text-storm-500">
              <Link href="/drizzl" className="hover:text-ink">Home</Link> /{" "}
              <Link href="/drizzl/products" className="hover:text-ink">Hoodies</Link> / {product.name}
            </nav>
            <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm">
              <Stars />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-storm-500 underline underline-offset-4">{count} reviews</span>
            </a>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <BuyBox product={product} detail={detail} />

            <p className="mt-8 leading-relaxed text-storm-700">{detail.intro}</p>

            <div className="mt-6 border-t border-ink/10">
              {detail.sections.map((sec, i) => (
                <details
                  key={sec.title}
                  id={sec.title === "Fit" ? "fit" : undefined}
                  open={i === 0}
                  className="group scroll-mt-28 border-b border-ink/10"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {sec.title}
                    <span aria-hidden="true" className="text-xl leading-none text-storm-500 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <ul className="space-y-1.5 pb-5 text-sm text-storm-700">
                    {sec.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slicker-deep" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pairs well with */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Pairs well with
          </h2>
          <Link href="/drizzl/products" className="text-sm font-semibold underline decoration-slicker-deep decoration-2 underline-offset-4">
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {pairs.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Reviews. MADE-UP numbers and quotes for the mockup (see lib/detail.js). */}
      <section id="reviews" className="scroll-mt-24 bg-fog-100">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12">
            <div>
              <p className="font-display text-6xl font-extrabold leading-none tabular-nums">
                {product.rating.toFixed(1)}
              </p>
              <Stars className="mt-2 block text-xl" />
              <p className="mt-1 text-sm text-storm-500">Based on {count} reviews</p>
            </div>
            <dl className="max-w-md space-y-1.5">
              {detail.breakdown.map((b) => (
                <div key={b.stars} className="flex items-center gap-3 text-sm">
                  <dt className="w-8 shrink-0 tabular-nums">{b.stars} ★</dt>
                  <div className="h-2 flex-1 rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${Math.max(1.5, (b.count / most) * 100)}%` }} />
                  </div>
                  <dd className="w-12 shrink-0 text-right tabular-nums text-storm-500">
                    {b.count.toLocaleString("en-US")}
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="rounded-xl bg-paper px-5 py-4 text-sm">
                <span className="font-semibold">{detail.recommend}%</span> would recommend this
              </p>
              <p className="mt-4 text-xs text-storm-500">Most mentioned</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {detail.mentioned.map((m) => (
                  <li key={m} className="rounded-full bg-paper px-3 py-1 text-xs">{m}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-paper p-6">
            <h3 className="font-display text-base font-semibold">What reviewers say</h3>
            <p className="mt-2 text-sm leading-relaxed text-storm-700">{detail.summary}</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {detail.reviews.map((r) => (
              <article key={r.name} className="flex flex-col rounded-2xl bg-paper p-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-storm-700 text-xs font-semibold text-paper">
                    {r.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <div className="text-sm">
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-xs text-storm-500">Verified buyer · {r.when}</p>
                  </div>
                </div>
                <Stars className="mt-4" />
                <h3 className="mt-1 font-display font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-storm-700">{r.body}</p>
                <p className="mt-auto pt-4 text-xs text-storm-500">
                  Size bought: {r.size} · {r.helpful} found this helpful
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
