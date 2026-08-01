import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Checkout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="eyebrow">Launch-safe checkout</p>
        <h1 className="mt-3 font-display text-5xl">ORDER WITH A COREX SPECIALIST.</h1>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
          Online payment and order processing are being finalized. For launch, our team handles quotations,
          delivery planning, and payment coordination directly so every order is confirmed accurately.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Ready to place an order?"
            message="Share the products you want, your city, and installation requirements. CoreX will confirm pricing, lead time, and payment steps directly."
            subject="CoreX order enquiry"
            bodyLines={["Products of interest:", "City:", "Installation required: Yes / No", "", "Please share the next steps to place this order."]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
