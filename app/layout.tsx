import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Exitly — Buy & Sell Revenue-Verified Startups",
    template: "%s | Exitly",
  },
  description:
    "Exitly connects founders with verified investors, acquirers, and indie hackers. List in minutes, share financials privately, and close with escrow-backed confidence.",
};

export default function RootLayout({ children }: {children: ReactNode}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-[#4338CA]">
        {children}
      </body>
    </html>
  );
}