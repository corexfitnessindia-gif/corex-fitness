import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";
import { site } from "@/lib/site";

export default function Support() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-12">
        <p className="eyebrow">We are here to help</p>
        <h1 className="mt-3 font-display text-5xl">TALK TO COREX.</h1>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="grid gap-4">
            {[
              ["Sales & equipment advice", site.email],
              ["Call us", site.phoneDisplay],
              ["Support hours", "Mon-Sat, 9am-6pm IST"],
            ].map(([title, value]) => (
              <div className="rounded-2xl bg-white/5 p-6" key={title}>
                <h2 className="font-bold">{title}</h2>
                <p className="mt-2 text-sm text-red">{value}</p>
              </div>
            ))}
          </div>
          <ContactPanel
            title="Get pricing or support"
            message="Reach CoreX by email, phone, or WhatsApp for product recommendations, quotations, installation guidance, warranty help, and order coordination."
            subject="CoreX support enquiry"
            bodyLines={["Name:", "City:", "Products or issue:", "", "How can CoreX help?"]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
