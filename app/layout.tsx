
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AiL Mobile Bank | Your Money. Your World.",
  description:
    "A smarter way to manage your money, everyday payments and global opportunities. AiL Mobile Bank by Ayanfe Innovation Labs Limited.",
  applicationName: "AiL Mobile Bank",
  keywords: [
    "AiL Mobile Bank",
    "Digital Banking",
    "Payments",
    "Financial Technology",
    "Ayanfe Innovation Labs"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
