import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Returns() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-12">
        <p className="eyebrow">Easy support</p>
        <h1 className="mt-3 font-display text-5xl">RETURNS & CANCELLATIONS.</h1>
        <p className="mt-5 text-sm leading-6 text-white/60">
          Returns and cancellations are reviewed directly by CoreX so product condition, shipping status, and eligibility
          can be confirmed accurately before we advise the next step.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Start a return or cancellation request"
            message="Send your order number, contact email, and the reason for the request. Our team will review the case and reply directly."
            subject="CoreX return or cancellation request"
            bodyLines={["Order number:", "Email used for order:", "Request type: Return / Cancellation / Damaged product", "", "Please share the details:"]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
