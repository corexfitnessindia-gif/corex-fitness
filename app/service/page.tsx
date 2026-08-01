import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Service() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="eyebrow">After-sales care</p>
        <h1 className="mt-3 font-display text-5xl">SERVICE & AMC.</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="grid gap-4">
            {[
              ["Installation", "Professional setup for large equipment."],
              ["Maintenance", "Keep cables, bearings, bolts and electronics performing."],
              ["Spare parts", "Request genuine CoreX replacement components."],
            ].map(([title, description]) => (
              <div className="rounded-2xl bg-white/5 p-6" key={title}>
                <h2 className="font-display text-2xl">{title}</h2>
                <p className="mt-2 text-sm text-white/60">{description}</p>
              </div>
            ))}
          </div>
          <ContactPanel
            title="Request service support"
            message="Share your product, order number or serial number, and the issue you are facing. CoreX will coordinate the next step directly."
            subject="CoreX service request"
            bodyLines={["Name:", "Phone number:", "Order / serial number:", "", "Describe the issue:"]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
