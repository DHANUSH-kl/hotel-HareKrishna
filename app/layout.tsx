// app/layout.tsx
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import type { Metadata } from "next";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* ================= SEO METADATA ================= */

export const metadata: Metadata = {
  title: "Hotel Hare Krishna Mysore | Banana Leaf Meals & Comfortable Stay",
  description:
    "Hotel Hare Krishna Mysore offers authentic South Indian banana leaf meals and comfortable budget stay. Ideal for families, pilgrims & food lovers visiting Mysore.",

  keywords: [
    "Hotel Hare Krishna Mysore",
    "banana leaf meals in Mysore",
    "pure veg hotel Mysore",
    "budget hotel in Mysore",
    "hotel with food in Mysore",
    "South Indian meals Mysore",
    "stay near Mysore Palace",
  ],

  openGraph: {
    title: "Hotel Hare Krishna Mysore | Authentic Banana Leaf Meals & Stay",
    description:
      "Enjoy traditional banana leaf meals and peaceful stay at Hotel Hare Krishna Mysore. Trusted for food, comfort & hospitality.",
    url: "https://hotelharekrishnamysore.com",
    siteName: "Hotel Hare Krishna Mysore",
    images: [
      {
        url: "/food-candid3.PNG",
        width: 1200,
        height: 630,
        alt: "Hotel Hare Krishna Mysore Banana Leaf Meals",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://hotelharekrishnamysore.com",
  },
};

/* ================= ROOT LAYOUT ================= */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Iconify Icons */}
        <Script
          src="https://code.iconify.design/3/3.1.0/iconify.min.js"
          strategy="afterInteractive"
        />

        {/* Structured Data for Google (Hotel + Restaurant) */}
        <Script
          id="ld-json-hotel"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Hotel",
              name: "Hotel Hare Krishna",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mysore",
                addressRegion: "Karnataka",
                addressCountry: "IN",
              },
              servesCuisine: "South Indian Vegetarian",
              priceRange: "₹₹",
              url: "https://hotelharekrishnamysore.com",
            }),
          }}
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
