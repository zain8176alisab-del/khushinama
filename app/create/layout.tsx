
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Free Online Greeting Cards | KhushiNama",
  description:
    "Create beautiful personalized digital greeting cards for birthdays, weddings, Eid, Ramadan, anniversaries and special occasions. Choose a design, add your own message and share a password-protected surprise.",
  keywords: [
    "KhushiNama",
    "free online greeting cards",
    "greeting card maker",
    "personalized digital greeting cards",
    "birthday cards online",
    "wedding greeting cards",
    "Eid Mubarak cards",
    "anniversary greeting cards",
    "custom digital greetings",
  ],
  openGraph: {
    title: "Create Free Personalized Greeting Cards | KhushiNama",
    description:
      "Choose a beautiful design, add your personal message and create a special digital greeting to share.",
    url: "https://khushinama.vercel.app/create",
    siteName: "KhushiNama",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CreateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
