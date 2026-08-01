import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Account() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="eyebrow">Customer support</p>
        <h1 className="mt-3 font-display text-5xl">ACCOUNT ACCESS IS HANDLED DIRECTLY.</h1>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
          A self-serve account portal is not public yet. For current orders, invoices, saved addresses, and support history,
          contact CoreX directly and our team will help you manually.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Need help with an order or account?"
            message="Use email, phone, or WhatsApp for order updates, invoice copies, address changes, and support coordination."
            subject="CoreX account support"
            bodyLines={["Order number:", "Registered email:", "", "How can we help you today?"]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
