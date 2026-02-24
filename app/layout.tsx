import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const poppinsFont = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sinh Le",
  description: "Sinh Le's personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppinsFont.className} min-h-screen bg-background text-text-secondary transition-colors duration-300`}
      >
        <Header />
        <main className="mx-auto px-12 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
