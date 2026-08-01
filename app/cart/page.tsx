import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Cart() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="eyebrow">Order planning</p>
        <h1 className="mt-3 font-display text-5xl">BUILD YOUR ORDER WITH COREX.</h1>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
          The self-serve bag is not public at launch. To avoid order mismatches on large equipment, CoreX confirms
          product selection, shipping, installation, and payment directly with each customer.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Need a quotation or order confirmation?"
            message="Share the equipment you are interested in and your city. CoreX will guide you through the order process directly."
            subject="CoreX order planning request"
            bodyLines={["Products of interest:", "Quantity:", "City:", "", "Please help me plan this order."]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
