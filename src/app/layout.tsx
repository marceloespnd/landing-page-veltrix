import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { Analytics } from "@/components/layout/analytics";
import { site } from "@/content/site";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${figtree.variable} ${gabarito.variable} antialiased`}
    >
      <body>
        {children}
        {site.gaId && <Analytics gaId={site.gaId} />}
      </body>
    </html>
  );
}
