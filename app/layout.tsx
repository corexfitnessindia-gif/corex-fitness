import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} | Built for the relentless`,
  description: site.description,
  metadataBase: new URL(site.url),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
