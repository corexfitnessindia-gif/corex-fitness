"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const equipment = ["Strength", "Cardio", "Functional", "Free weights"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-red px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[.16em] text-white">
        Built-to-order support across India · Pricing and delivery guidance available
      </div>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080909]/95 px-4 backdrop-blur md:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3">
          <button
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center rounded border border-white/15 text-lg lg:hidden"
            aria-label="Open menu"
          >
            {open ? "×" : "☰"}
          </button>

          <Link href="/" className="shrink-0">
            <img src="/corex-logo.png" alt="CoreX Fitness" className="h-12 w-auto" />
          </Link>

          <nav className="hidden items-center gap-5 text-[10px] font-bold uppercase tracking-wider text-white/70 lg:flex">
            <div className="group relative py-6">
              <Link href="/shop" className="hover:text-red">
                Equipment
              </Link>
              <div className="invisible absolute left-0 top-full w-64 rounded-b-xl border border-white/10 bg-[#111] p-4 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100">
                {equipment.map((item) => (
                  <Link
                    href={`/shop?category=${encodeURIComponent(item)}`}
                    className="block rounded px-3 py-2 text-xs hover:bg-white/5 hover:text-red"
                    key={item}
                  >
                    {item}
                  </Link>
                ))}
                <Link href="/shop" className="mt-2 block border-t border-white/10 px-3 pt-3 text-red">
                  Shop all equipment →
                </Link>
              </div>
            </div>
            <Link href="/offers" className="hover:text-red">
              Offers
            </Link>
            <Link href="/commercial" className="hover:text-red">
              Commercial gyms
            </Link>
            <Link href="/tools" className="hover:text-red">
              Tools
            </Link>
            <Link href="/blog" className="hover:text-red">
              Journal
            </Link>
            <Link href="/support" className="hover:text-red">
              Support
            </Link>
          </nav>

          <div className="flex items-center gap-2 text-[10px] font-bold uppercase">
            <Link href={site.phoneHref} className="hidden hover:text-red sm:block">
              Call us
            </Link>
            <Link href="/support" className="rounded-full bg-white px-3 py-2 text-black">
              Get quote
            </Link>
          </div>
        </div>

        {open && (
          <div className="mx-auto max-w-7xl border-t border-white/10 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-1 text-xs font-bold uppercase tracking-wider">
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/shop">
                Shop all
              </Link>
              {equipment.map((item) => (
                <Link
                  onClick={() => setOpen(false)}
                  className="rounded p-3 text-white/70 hover:bg-white/5"
                  href={`/shop?category=${encodeURIComponent(item)}`}
                  key={item}
                >
                  {item}
                </Link>
              ))}
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/offers">
                Offers
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/commercial">
                Commercial gyms
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/tools">
                Fitness tools
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/warranty">
                Warranty
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/service">
                Service & AMC
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/returns">
                Returns
              </Link>
              <Link onClick={() => setOpen(false)} className="rounded p-3 hover:bg-white/5" href="/support">
                Support
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080909] px-5 py-10 text-xs text-white/55">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <img src="/corex-logo.png" alt="CoreX Fitness" className="h-20 w-auto" />
          <p className="mt-2">Premium gym equipment, engineered for progress.</p>
          <p className="mt-4">
            <Link href={site.phoneHref} className="text-white hover:text-red">
              {site.phoneDisplay}
            </Link>
            <br />
            <Link href={`mailto:${site.email}`} className="text-white hover:text-red">
              {site.email}
            </Link>
          </p>
        </div>

        <div>
          <b className="text-white">Shop</b>
          <div className="mt-3 grid gap-2">
            <Link href="/shop">All equipment</Link>
            <Link href="/shop?category=Strength">Strength</Link>
            <Link href="/shop?category=Cardio">Cardio</Link>
            <Link href="/offers">Offers</Link>
          </div>
        </div>

        <div>
          <b className="text-white">Services</b>
          <div className="mt-3 grid gap-2">
            <Link href="/commercial">Commercial gyms</Link>
            <Link href="/service">Service & AMC</Link>
            <Link href="/warranty">Warranty help</Link>
            <Link href="/support">Contact & support</Link>
          </div>
        </div>

        <div>
          <b className="text-white">CoreX</b>
          <div className="mt-3 grid gap-2">
            <Link href="/blog">Training journal</Link>
            <Link href="/tools">Fitness tools</Link>
            <Link href="/legal/terms">Terms</Link>
            <p>
              © 2026 CoreX Fitness
              <br />
              Made for the relentless.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
