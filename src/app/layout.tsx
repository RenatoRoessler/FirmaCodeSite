import type { Metadata } from "next";
import { company } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: company.title,
  description: company.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
