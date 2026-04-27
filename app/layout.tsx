import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "DataLens – End-to-End Data Analysis Services",
  description:
    "Professional Python, SQL & Power BI data analysis services. We help businesses turn raw data into clear, actionable decisions.",
  keywords: ["data analysis", "Python", "SQL", "Power BI", "dashboards", "data analytics India"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="noise">
      <body className="bg-[#060810] text-gray-100 font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
