import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit, Karla } from "next/font/google";

import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import LiquidCanvas from "./components/LiquidCanvas/LiquidCanvas";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "React Now Dev",
    template: "%s | React Now Dev",
  },

  description:
    "Digital solutions for businesses, refugee-led organisations and enterprises across East Africa.",

  keywords: [
    "React Now Dev",
    "web development",
    "website development",
    "SEO",
    "branding",
    "digital strategy",
    "digital solutions",
    "Kenya",
    "Nairobi",
    "East Africa",
    "NGOs",
    "refugee-led organisations",
    "startups",
  ],

  authors: [
    {
      name: "React Now Dev",
    },
  ],

  creator: "React Now Dev",

  openGraph: {
    title: "React Now Dev",
    description:
      "Digital solutions for businesses, refugee-led organisations and enterprises across East Africa.",
    siteName: "React Now Dev",
    locale: "en_KE",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-white text-ink overflow-x-hidden">
        <LiquidCanvas />
        <div className="relative z-10 flex min-h-full flex-1 flex-col isolate">
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
