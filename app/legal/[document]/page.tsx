import Link from "next/link";
import { Footer, Header } from "@/components/site-header";

const data: Record<string, [string, string[]]> = {
  privacy: [
    "Privacy Policy",
    [
      "We use customer information to respond to enquiries, coordinate orders, provide support, and improve CoreX services.",
      "Payment coordination is handled directly with approved partners when applicable, and CoreX does not claim to store card details on this website.",
    ],
  ],
  terms: [
    "Terms of Service",
    [
      "Product specifications, pricing, and availability may change without notice.",
      "Orders are confirmed only after CoreX reviews product availability, delivery serviceability, and the final commercial terms with the customer.",
    ],
  ],
  shipping: [
    "Shipping Policy",
    [
      "Delivery estimates vary by product, pincode, and installation requirements.",
      "Large equipment may require a scheduled delivery appointment and site-readiness confirmation.",
    ],
  ],
  refunds: [
    "Returns & Refund Policy",
    [
      "Return eligibility depends on product condition, packaging, and the applicable product policy.",
      "Approved refunds are coordinated through the original payment route or the agreed commercial process.",
    ],
  ],
};

export default async function Legal({ params }: { params: Promise<{ document: string }> }) {
  const { document } = await params;
  const item = data[document] || data.terms;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <p className="eyebrow">CoreX policies</p>
        <h1 className="mt-3 font-display text-5xl">{item[0].toUpperCase()}</h1>
        {item[1].map((paragraph) => (
          <p className="mt-6 leading-7 text-white/65" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <Link href="/support" className="mt-8 inline-block text-red">
          Contact support →
        </Link>
      </main>
      <Footer />
    </>
  );
}
