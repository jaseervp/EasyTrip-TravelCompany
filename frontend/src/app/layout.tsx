import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "EasyTrip | Premium Travel Agency",
  description: "Uncover the World's Natural Wonders with EasyTrip Travel Company.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} font-sans antialiased scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
