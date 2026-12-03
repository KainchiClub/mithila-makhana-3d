import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mithila Heritage Makhana | Farm to Pack 3D Experience",
  description: "Authentic Bihar Phool Makhana - Retail & Wholesale Bulk Orders with Live 3D Journey",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F5F0E6] text-[#262322] antialiased selection:bg-[#B85032] selection:text-white">
        {children}
      </body>
    </html>
  );
}
