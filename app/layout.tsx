import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hotelharekrishna.in"),

  title: {
    default: "Hotel Hare Krishna Mysore | Authentic Banana Leaf Meals & Stay",
    template: "%s | Hotel Hare Krishna Mysore",
  },

  description:
    "Enjoy traditional banana leaf meals and peaceful stay at Hotel Hare Krishna Mysore. Trusted for pure vegetarian food, comfort & hospitality.",

  keywords: [
    "Hotel Hare Krishna Mysore",
    "banana leaf meals Mysore",
    "pure veg hotel Mysore",
    "budget stay in Mysore",
    "hotel and stay in Mysore",
    "South Indian meals Mysore",
  ],

  openGraph: {
    title: "Hotel Hare Krishna Mysore | Authentic Banana Leaf Meals & Stay",
    description:
      "Traditional South Indian banana leaf meals and comfortable stay in Mysore. Ideal for families, pilgrims, and food lovers.",
    url: "https://www.hotelharekrishna.in",
    siteName: "Hotel Hare Krishna Mysore",
    images: [
      {
        url: "/outside.png",
        width: 1200,
        height: 630,
        alt: "Hotel Hare Krishna Mysore – Authentic Banana Leaf Meals & Stay",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hotel Hare Krishna Mysore | Authentic Banana Leaf Meals & Stay",
    description:
      "Famous for banana leaf meals & peaceful stay in Mysore. Trusted by families and pilgrims.",
    images: ["/outside.png"],
  },

  alternates: {
    canonical: "https://www.hotelharekrishna.in",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script
          src="https://code.iconify.design/3/3.1.0/iconify.min.js"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${jakarta.className} bg-stone-50 text-stone-900 selection:bg-emerald-200 selection:text-emerald-950`}
      >
        {children}
      </body>
    </html>
  );
}
