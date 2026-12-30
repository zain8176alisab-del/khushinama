
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khushinama.vercel.app"),

  title: {
    default: "KhushiNama | Free Personalized Digital Greeting Cards",
    template: "%s | KhushiNama",
  },

  description:
    "Create beautiful personalized digital greeting cards for birthdays, weddings, Eid, anniversaries and special occasions. Customize your greeting and share happiness with everyone.",

  applicationName: "KhushiNama",

  keywords: [
    "KhushiNama",
    "free online greeting cards",
    "personalized digital greeting cards",
    "birthday cards online",
    "wedding greeting cards",
    "Eid Mubarak cards",
    "anniversary greeting cards",
    "digital wishes",
    "online celebration cards",
    "custom greeting cards",
  ],

  authors: [{ name: "KhushiNama" }],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title: "KhushiNama | Create Beautiful Digital Greetings",
    description:
      "Make every celebration special with personalized digital greeting cards. Create, customize and share happiness online.",
    url: "https://khushinama.vercel.app",
    siteName: "KhushiNama",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://khushinama.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "KhushiNama - Every Celebration Deserves a Surprise",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KhushiNama | Digital Greeting Cards",
    description:
      "Create personalized greeting cards for every special occasion.",
    images: ["https://khushinama.vercel.app/opengraph-image.png"],
  },

  verification: {
    google: "mpkSpFQKT-mQ5l8PspRPfoS_Kz42wwQob8_fcIY3tNE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
