"use client";

import Link from "next/link";
import { Product, money } from "@/lib/catalog";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#111]">
        <Link href={`/products/${p.slug}`}>
          <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2 py-1 text-[9px] font-bold uppercase tracking-wider">
          {p.tag}
        </span>
        <Link
          href={`/products/${p.slug}`}
          className="absolute bottom-3 left-3 right-3 translate-y-14 rounded-full bg-red py-3 text-center text-[10px] font-bold uppercase tracking-widest text-white transition group-hover:translate-y-0"
        >
          View details
        </Link>
      </div>

      <div className="mt-4 flex justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[.16em] text-white/45">{p.category}</p>
          <Link href={`/products/${p.slug}`} className="mt-1 block font-bold hover:text-red">
            {p.name}
          </Link>
          <p className="mt-1 text-xs text-white/55">★ {p.rating} · {p.reviews} reviews</p>
        </div>
        <div className="text-right text-sm font-bold">
          {money(p.price)}
          {p.oldPrice && <del className="block text-xs font-normal text-white/35">{money(p.oldPrice)}</del>}
        </div>
      </div>
    </article>
  );
}
