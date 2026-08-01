export const site = {
  name: "CoreX Fitness",
  description: "Premium commercial-grade fitness equipment, built in India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "hello@corex.fitness",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref: "https://wa.me/919876543210",
};

export function createMailto(subject: string, lines: string[] = []) {
  const params = new URLSearchParams();
  params.set("subject", subject);

  if (lines.length) {
    params.set("body", lines.join("\n"));
  }

  return `mailto:${site.email}?${params.toString()}`;
}
