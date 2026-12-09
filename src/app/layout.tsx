import type { Metadata } from "next";
import { company } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: company.title,
  description: company.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: company.name,
    title: company.title,
    description: company.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
