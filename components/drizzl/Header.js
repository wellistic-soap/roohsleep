import Link from "next/link";
import Wordmark from "./Wordmark";
import { NAV } from "@/lib/drizzl/brand";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <p className="bg-slicker px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-ink">
        Free shipping on orders over $75. Free returns for 30 days.
      </p>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/drizzl" aria-label="Drizzl home" className="text-2xl sm:text-3xl">
          <Wordmark />
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-4 text-sm font-medium sm:gap-7">
            {NAV.map((item, i) => (
              <li key={item.href} className={i === 1 ? "hidden sm:block" : ""}>
                <Link
                  href={item.href}
                  className={
                    i === NAV.length - 1
                      ? "rounded-full border border-paper/30 px-3.5 py-1.5 transition-colors hover:border-slicker hover:text-slicker"
                      : "transition-colors hover:text-slicker"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
