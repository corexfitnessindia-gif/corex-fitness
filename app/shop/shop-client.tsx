"use client";

import { useEffect, useMemo, useState } from "react";
import { Footer, Header } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";
import { money, products } from "@/lib/catalog";

const categories = ["All", "Strength", "Cardio", "Functional", "Free weights"];

export default function ShopClient({ initialCategory }: { initialCategory?: string }) {
  const normalizedInitialCategory =
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(normalizedInitialCategory);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [minimumRating, setMinimumRating] = useState(0);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("Featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setCategory(normalizedInitialCategory);
  }, [normalizedInitialCategory]);

  const results = useMemo(
    () =>
      products
        .filter(
          (product) =>
            (category === "All" || product.category === category) &&
            product.name.toLowerCase().includes(query.toLowerCase()) &&
            product.price <= maxPrice &&
            product.rating >= minimumRating &&
            (!inStock || product.stock > 0),
        )
        .sort((a, b) =>
          sort === "Price: low to high"
            ? a.price - b.price
            : sort === "Price: high to low"
              ? b.price - a.price
              : sort === "Top rated"
                ? b.rating - a.rating
                : sort === "Newest"
                  ? b.id - a.id
                  : 0,
        ),
    [query, category, maxPrice, minimumRating, inStock, sort],
  );

  const clear = () => {
    setQuery("");
    setCategory(normalizedInitialCategory);
    setMaxPrice(150000);
    setMinimumRating(0);
    setInStock(false);
    setSort("Featured");
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <div className="border-b border-white/10 pb-8">
          <p className="eyebrow">Precision-selected equipment</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-.06em] md:text-7xl">SHOP ALL</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60">
            Choose commercial-grade equipment for every goal, space and training style.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4">
            <span className="text-white/45">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent py-3 text-sm outline-none"
              placeholder="Search racks, benches, barbells and more"
            />
          </label>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="rounded-xl border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider md:hidden"
          >
            Filters {filtersOpen ? "−" : "+"}
          </button>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-xl border border-white/15 bg-[#111] px-4 py-3 text-sm"
          >
            <option>Featured</option>
            <option>Top rated</option>
            <option>Newest</option>
            <option>Price: low to high</option>
            <option>Price: high to low</option>
          </select>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-[245px_1fr]">
          <aside className={`${filtersOpen ? "block" : "hidden"} h-fit rounded-2xl border border-white/10 bg-[#10110f] p-5 lg:block`}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl">FILTERS</h2>
              <button onClick={clear} className="text-[10px] font-bold uppercase tracking-wider text-red">
                Clear all
              </button>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider">Equipment type</p>
              <div className="mt-3 grid gap-2">
                {categories.map((item) => (
                  <label key={item} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
                    <input
                      type="radio"
                      checked={category === item}
                      onChange={() => setCategory(item)}
                      className="accent-[#e30613]"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Price</span>
                <span className="text-red">Up to {money(maxPrice)}</span>
              </div>
              <input
                aria-label="Maximum price"
                type="range"
                min="15000"
                max="150000"
                step="5000"
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="mt-4 w-full accent-[#e30613]"
              />
              <div className="flex justify-between text-[10px] text-white/45">
                <span>₹15,000</span>
                <span>₹1,50,000</span>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider">Customer rating</p>
              <div className="mt-3 grid gap-2">
                {[4.5, 4, 0].map((rating) => (
                  <label key={rating} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
                    <input
                      type="radio"
                      checked={minimumRating === rating}
                      onChange={() => setMinimumRating(rating)}
                      className="accent-[#e30613]"
                    />
                    {rating ? `★ ${rating} & above` : "All ratings"}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <label className="flex cursor-pointer items-center justify-between text-sm text-white/70">
                <span>In stock only</span>
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) => setInStock(event.target.checked)}
                  className="h-4 w-4 accent-[#e30613]"
                />
              </label>
            </div>
          </aside>

          <section>
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/55">
                <b className="text-white">{results.length}</b> products found
              </p>
              <p className="hidden text-xs text-white/45 sm:block">Talk to CoreX for delivery and installation guidance</p>
            </div>
            {results.length ? (
              <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((product) => (
                  <ProductCard p={product} key={product.id} />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-white/15 py-20 text-center">
                <p className="text-white/60">No equipment matches these filters.</p>
                <button onClick={clear} className="mt-4 text-sm font-bold text-red">
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
