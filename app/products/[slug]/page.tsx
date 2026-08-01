"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Footer, Header } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";
import { ContactPanel } from "@/components/contact-panel";
import { money, products } from "@/lib/catalog";
import { site } from "@/lib/site";

type GalleryItem = {
  src: string;
  alt: string;
  label: string;
};

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((item) => item.slug === slug);

  const gallery: GalleryItem[] = product
    ? [
        { src: product.image, alt: `${product.name} hero view`, label: "Main view" },
        { src: product.image, alt: `${product.name} detail view`, label: "Detail view" },
      ]
    : [];

  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setLightboxOpen(false);
  }, [slug]);

  if (!product) {
    return (
      <>
        <Header />
        <main className="p-20 text-center">
          <h1 className="font-display text-5xl">NOT FOUND</h1>
          <Link className="mt-5 inline-block text-red" href="/shop">
            Return to shop
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const activeImage = gallery[selectedImage] || gallery[0];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-8 md:px-10">
        <div className="text-xs text-white/45">
          <Link href="/shop">Shop</Link> / {product.category} / {product.name}
        </div>

        <section className="mt-6 grid gap-10 lg:grid-cols-2">
          <div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block w-full overflow-hidden rounded-2xl bg-[#111] text-left"
            >
              <img src={activeImage.src} alt={activeImage.alt} className="aspect-square w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-red px-3 py-1 text-[10px] font-bold uppercase">
                {product.tag}
              </span>
              <span className="absolute bottom-4 right-4 rounded-full bg-black/65 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                Click to enlarge
              </span>
            </button>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {gallery.map((item, index) => (
                <button
                  key={`${item.label}-${index}`}
                  type="button"
                  onClick={() => {
                    setSelectedImage(index);
                    setLightboxOpen(true);
                  }}
                  className={`overflow-hidden rounded-lg border text-left transition ${
                    selectedImage === index ? "border-red" : "border-white/10"
                  }`}
                >
                  <img src={item.src} alt={item.alt} className="aspect-square w-full object-cover" />
                  <span className="block bg-white/5 px-3 py-2 text-[10px] uppercase tracking-wider text-white/70">
                    {item.label}
                  </span>
                </button>
              ))}
              <div className="grid aspect-square place-items-center rounded-lg bg-white/5 px-3 text-center text-xs text-white/55">
                More product visuals available on request
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-3 font-display text-4xl tracking-[-.06em] md:text-6xl">{product.name}</h1>
            <p className="mt-3 text-sm text-white/65">
              ★ {product.rating} / 5 · {product.reviews} customer reviews
            </p>

            <div className="mt-6 border-y border-white/10 py-5">
              <span className="text-2xl font-bold">{money(product.price)}</span>
              {product.oldPrice && (
                <>
                  <del className="ml-3 text-white/40">{money(product.oldPrice)}</del>
                  <span className="ml-3 rounded-full bg-red/20 px-2 py-1 text-xs text-red">
                    Save {money(product.oldPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 leading-7 text-white/70">{product.description}</p>
            <p className="mt-4 text-sm text-red">Stock guidance: {product.stock} units currently available.</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/support?product=${encodeURIComponent(product.name)}`}
                className="button-primary"
              >
                Request pricing →
              </Link>
              <Link href={site.phoneHref} className="button-ghost">
                Call for delivery advice
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] uppercase tracking-wider text-white/55">
              <div className="rounded-lg border border-white/10 p-3">Delivery guidance</div>
              <div className="rounded-lg border border-white/10 p-3">Installation support</div>
              <Link href="/tools" className="rounded-lg border border-white/10 p-3">
                EMI planner
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">DESIGNED FOR THE WORK.</h2>
            <ul className="mt-5 grid gap-3 text-sm text-white/70">
              {product.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl">SPECIFICATIONS</h2>
            <div className="mt-5">
              {Object.entries(product.specs).map(([key, value]) => (
                <div className="flex justify-between border-b border-white/10 py-3 text-sm" key={key}>
                  <span className="text-white/50">{key}</span>
                  <b>{value}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-12">
          <ContactPanel
            title="Need a formal quotation?"
            message="Our team can confirm pricing, shipping coverage, installation requirements, and the right setup for your space."
            subject={`Quote request: ${product.name}`}
            bodyLines={[
              `Product: ${product.name}`,
              `Category: ${product.category}`,
              "",
              "Please share pricing, delivery timeline, and installation details.",
            ]}
          />
        </section>

        <section className="mt-16">
          <h2 className="font-display text-3xl">COMPLETE THE SETUP</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((item) => item.id !== product.id)
              .slice(0, 3)
              .map((item) => (
                <ProductCard key={item.id} p={item} />
              ))}
          </div>
        </section>
      </main>

      {lightboxOpen && activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-3 py-2 text-sm font-bold text-white"
            >
              Close
            </button>
            <img src={activeImage.src} alt={activeImage.alt} className="max-h-[85vh] w-full rounded-2xl object-contain" />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
