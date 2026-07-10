import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fatin Afifah | Aspiring Halal Executive & Portfolio",
  description: "Professional portfolio of Fatin Nur Afifah binti Yusof, Bachelor in Halal Industry Management (Honours) student. Specializing in halal assurance, food safety, and quality compliance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#2B2440] font-sans">
        {children}
      </body>
    </html>
  );
}

