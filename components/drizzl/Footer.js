import Link from "next/link";
import Wordmark from "./Wordmark";
import { BRAND } from "@/lib/drizzl/brand";

export default function Footer() {
  return (
    <footer className="bg-ink text-fog-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8">
        <div>
          <Wordmark className="text-4xl text-paper" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{BRAND.description}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-storm-300">Shop</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-slicker" href="/drizzl/products">Shop all</Link></li>
            <li><Link className="hover:text-slicker" href="/drizzl#why">Why heavy</Link></li>
            <li><Link className="hover:text-slicker" href="/drizzl#list">Join the list</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-storm-300">Say hello</h2>
          {/* TODO_CONTENT: real links */}
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="hover:text-slicker" href={BRAND.instagram}>Instagram</a></li>
            <li><a className="hover:text-slicker" href={BRAND.tiktok}>TikTok</a></li>
            <li><a className="hover:text-slicker" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-storm-300 sm:px-8">
          Design mockup. Nothing here is for sale. Products, prices, reviews and ratings are placeholders, and the photos are AI-generated.
        </p>
      </div>
    </footer>
  );
}
