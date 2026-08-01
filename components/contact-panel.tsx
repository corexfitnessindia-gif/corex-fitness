import Link from "next/link";
import { createMailto, site } from "@/lib/site";

export function ContactPanel({
  title = "Talk to CoreX",
  message = "Speak with our team for pricing, delivery timelines, installation support, and product guidance.",
  subject = "CoreX enquiry",
  bodyLines = [],
}: {
  title?: string;
  message?: string;
  subject?: string;
  bodyLines?: string[];
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <h2 className="font-display text-3xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">{message}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={createMailto(subject, bodyLines)} className="button-primary">
          Email CoreX
        </Link>
        <Link href={site.phoneHref} className="button-ghost">
          Call {site.phoneDisplay}
        </Link>
        <Link href={site.whatsappHref} className="button-ghost" target="_blank" rel="noreferrer">
          WhatsApp us
        </Link>
      </div>
    </section>
  );
}
