import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function TrackOrder() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-20">
        <p className="eyebrow">Delivery updates</p>
        <h1 className="mt-3 font-display text-5xl">TRACKING IS CONFIRMED BY THE COREX TEAM.</h1>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
          Real-time self-serve tracking is not public yet. To avoid inaccurate status messages, CoreX shares live dispatch and delivery updates directly by phone, WhatsApp, or email.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Request a delivery update"
            message="Send your order number and delivery city, and our team will confirm the latest status."
            subject="CoreX delivery update request"
            bodyLines={["Order number:", "Delivery city:", "", "Please share the latest delivery status for this order."]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
