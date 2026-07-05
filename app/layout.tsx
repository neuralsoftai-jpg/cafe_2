import type { Metadata } from "next";
import { Playfair_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beyond Roofhaus | Above it All. Beyond the Ordinary.",
  description:
    "Jaipur's premier rooftop sanctuary. Experience panoramic views, artisanal hearth cuisine, and skyline spirits in the heart of the Pink City.",
  keywords: ["rooftop restaurant", "Jaipur", "premium dining", "cocktails", "pizza", "café"],
  openGraph: {
    title: "Beyond Roofhaus",
    description: "Jaipur's premier rooftop sanctuary — above it all, beyond the ordinary.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${hanken.variable} scroll-smooth`}
    >
      <body className="bg-background text-on-surface font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
