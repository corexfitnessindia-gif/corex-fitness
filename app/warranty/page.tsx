import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Warranty() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-12">
        <p className="eyebrow">Protect your equipment</p>
        <h1 className="mt-3 font-display text-5xl">WARRANTY SUPPORT.</h1>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-white/60">
          Warranty coordination is handled directly by the CoreX team to make sure product details, order information,
          and service coverage are confirmed correctly.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Register or verify warranty coverage"
            message="Send your order number, product name, purchase date, and contact details. CoreX will confirm the next step with you directly."
            subject="CoreX warranty request"
            bodyLines={["Full name:", "Phone number:", "Order number:", "Product name:", "Purchase date:", "", "How can CoreX help?"]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
