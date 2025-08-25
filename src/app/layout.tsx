import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nike Product Catalog",
  description: "Browse Nike products in our modern catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}