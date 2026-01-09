// app/layout.tsx
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "The Leaf & Stone | Heritage Dining & Boutique Stay",
  description: "Experience authentic banana leaf meals with boutique stay in Mysore",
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