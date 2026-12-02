import type { Metadata } from "next";
import {
  getDefaultSeoDescription,
  getDefaultSocialImage,
} from "@/app/lib/settings-server";
import localFont from "next/font/local";
import { Figtree, Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteNavbar from "./components/SiteNavbar";
import SplashScreen from "./components/SplashScreen";
import OfflineDetector from "@/app/components/OfflineDetector";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const bricolageGrotesque = localFont({
  src: "../public/fonts/BricolageGrotesque.woff2",
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSans = localFont({
  src: "../public/fonts/InstrumentSans.woff2",
  variable: "--font-instrument-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  let defaultDescription = "";
  let socialImage = "";

  try {
    const results = await Promise.all([
      getDefaultSeoDescription(),
      getDefaultSocialImage(),
    ]);
    defaultDescription = results[0] || "";
    socialImage = results[1] || "";
  } catch {
    // Graceful fallback to default SEO metadata
  }

  const title = "GrowthEnzyme | Engineered for Growth";

  const description =
    defaultDescription ||
    "We combine strategy, creativity and technology to accelerate business growth.";

  return {
    title,
    description,

    openGraph: {
      title,
      description,
      type: "website",
      images: socialImage ? [{ url: socialImage }] : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },

    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        {
          url: "/images/logo-tab-32.png",
          type: "image/png",
          sizes: "32x32",
        },
        {
          url: "/images/logo-tab.png",
          type: "image/png",
          sizes: "512x512",
        },
      ],
      apple: "/images/logo-tab.png",
    },
  };
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${instrumentSans.variable} ${fredoka.variable} ${figtree.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/logo-tab-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/logo-tab-16.png" />
        <link rel="apple-touch-icon" href="/images/logo-tab.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Fredoka:wght@500;600&family=Instrument+Sans:wght@400..700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
         <OfflineDetector />
        <SplashScreen />
        <SiteNavbar />
        {children}
      </body>
    </html>
  );
}
