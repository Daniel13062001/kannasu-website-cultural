import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KANNASU | Furnishing + Furniture Studio",
  description: "At KANNASU, we believe a space is a living field of feeling, of movement, of becoming. Our work sits at the intersection of beauty and utility, form and function, and ritual and reinvention.",
  keywords: "furniture, furnishing, interior design, curtains, blinds, upholstery, Bangalore, Bengaluru",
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
