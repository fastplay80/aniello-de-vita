import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aniello De Vita",
  description: "Portfolio and personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
