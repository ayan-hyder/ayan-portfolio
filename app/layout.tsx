import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const title = "Syed Ayan Hyder | Data Science & Machine Learning Enthusiast";
const description =
  "Portfolio of Syed Ayan Hyder, a final year Computer Science Engineering student specializing in Data Science, Machine Learning, AI, analytics, recommendation systems and predictive modelling.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ayan-hyder.dev"),
  title,
  description,
  keywords: [
    "Syed Ayan Hyder",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Analytics",
    "Recommendation Systems",
    "Predictive Modelling",
    "Bangalore",
  ],
  authors: [{ name: "Syed Ayan Hyder" }],
  creator: "Syed Ayan Hyder",
  openGraph: {
    title,
    description,
    url: "https://ayan-hyder.dev",
    siteName: "Syed Ayan Hyder Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: {
    icon: "/icon",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-black font-sans text-slate-100 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}