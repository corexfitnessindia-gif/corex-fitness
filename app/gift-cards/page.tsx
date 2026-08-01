import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function GiftCards() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="eyebrow">Gift progress</p>
        <h1 className="mt-3 font-display text-5xl">COREX GIFT SUPPORT.</h1>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
          Digital gift card checkout is not public yet. If you want to arrange a gift purchase, CoreX can help you directly with value, recipient coordination, and the best equipment recommendation.
        </p>
        <div className="mt-10">
          <ContactPanel
            title="Arrange a gift purchase"
            message="Tell us the occasion, budget range, and recipient city. CoreX will help you choose the right gift option."
            subject="CoreX gift purchase enquiry"
            bodyLines={["Gift budget:", "Recipient city:", "Occasion:", "", "Please help me arrange a gift purchase."]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
