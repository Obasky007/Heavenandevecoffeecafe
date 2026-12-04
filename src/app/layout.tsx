import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";


const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Heaven & Eve Coffee Café — Lagos",
  description:
    "An intimate coffee and lifestyle destination on the Lagos mainland. Slow mornings, good conversations, and coffee worth staying for. Ketu, Alapere, Lagos.",
  keywords: [
    "Heaven & Eve",
    "Heaven and Eve Coffee Café",
    "coffee Lagos",
    "café Ketu",
    "café Alapere",
    "Lagos mainland café",
    "coffee shop Lagos",
  ],
  authors: [{ name: "Heaven & Eve Coffee Café" }],
  icons: {
    icon: "/heaven-eve-logo.png",
    apple: "/heaven-eve-logo.png",
  },
  openGraph: {
    title: "Heaven & Eve Coffee Café — Lagos",
    description:
      "Coffee, food & a little escape. An intimate café on the Lagos mainland.",
    siteName: "Heaven & Eve Coffee Café",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heaven & Eve Coffee Café — Lagos",
    description:
      "Coffee, food & a little escape. An intimate café on the Lagos mainland.",
    site: "@heavenandeveCC",
    creator: "@heavenandeveCC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${dmSans.variable} antialiased bg-bone text-espresso`}
      >
        {children}
      </body>
    </html>
  );
}
