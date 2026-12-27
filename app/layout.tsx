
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
    default: "Khushi Nama – Create Free Online Greeting Cards",
    template: "%s | Khushi Nama",
  },
  description:
    "Create personalized digital greeting cards for birthdays, anniversaries, Eid, weddings and special occasions. Add your own message, choose beautiful designs and share greetings online.",
  applicationName: "Khushi Nama",
  keywords: [
    "Khushi Nama",
    "online greeting cards",
    "free digital greeting cards",
    "birthday greeting cards",
    "anniversary greetings",
    "Eid greeting cards",
    "personalized greetings",
    "online wishes",
  ],
  openGraph: {
    title: "Khushi Nama – Create Beautiful Digital Greetings",
    description:
      "Create and share personalized digital greetings for every special occasion.",
    url: "https://khushinama.vercel.app",
    siteName: "Khushi Nama",
    type: "website",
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
