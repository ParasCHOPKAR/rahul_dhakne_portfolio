import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rahuldhakne.com"),
  title: "Rahul Sharad Dhakne | Entrepreneur, Founder & Business Leader",
  description:
    "Official website & executive profile of Rahul Sharad Dhakne — Founder of Shreya Loans & Finance and Lambodar LightCrafters India. Building businesses, creating opportunities, and shaping sustainable institutions across India.",
  keywords: [
    "Rahul Sharad Dhakne",
    "Rahul Dhakne",
    "Entrepreneur",
    "Founder",
    "Business Leader",
    "Shreya Loans & Finance",
    "Lambodar LightCrafters India",
    "Chhatrapati Sambhajinagar",
    "BBA Finance MGM University",
    "Financial Services India",
    "LED Manufacturing India",
  ],
  authors: [{ name: "Rahul Sharad Dhakne" }],
  openGraph: {
    title: "Rahul Sharad Dhakne | Entrepreneur, Founder & Business Leader",
    description:
      "Building Businesses. Creating Opportunities. Shaping the Future. Founder of Shreya Loans & Finance and Lambodar LightCrafters India.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/rahul-dhakne-portrait.jpg",
        width: 1024,
        height: 576,
        alt: "Rahul Sharad Dhakne — Entrepreneur, Founder & Business Leader",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${plusJakarta.variable} font-sans bg-luxury-950 text-luxury-light antialiased selection:bg-gold-500/20 selection:text-gold-200 min-h-screen`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
