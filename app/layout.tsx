import "./globals.css";
import "leaflet/dist/leaflet.css";

import Navbar from "@/components/layout/Navbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

export const metadata = {
  title: "TripMeet",
  description: "AI-powered travel planning platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-gray-900 dark:bg-gray-950 dark:text-white transition">

        {/* 💳 RAZORPAY (OPTIMIZED) */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />

        {/* 🔝 MAIN NAVBAR */}
        <Navbar />

        {/* 📌 SUB NAVBAR */}
        <SubNavbar />

        {/* 📄 MAIN CONTENT */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* 🔻 FOOTER */}
        <Footer />

      </body>
    </html>
  );
}