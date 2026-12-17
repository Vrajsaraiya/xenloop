
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "XenLoop | SaaS Subscription Management",
    template: "%s | XenLoop",
  },
  description:
    "Manage software subscriptions, monitor recurring expenses, and stay informed about upcoming renewals with XenLoop.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-slate-950">
        {children}
      </body>
    </html>
  );
}
