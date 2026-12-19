import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { SyncAgent } from "./components/SyncAgent";
import { IvyLauncher } from "./components/IvyLauncher";

const GA_ID = "G-D3TJDXQZBD";

// Inter, self-hosted (app/fonts, SIL Open Font License), so builds don't depend on Google Fonts.
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.growdaily.ai"),
  // Fallbacks; each page sets its own title, description, canonical and preview (lib/seo.ts).
  title: "GrowDaily · Fractional AI & Agile Delivery Leadership",
  description: "Embed executive SAFe and AI delivery leadership without the full-time overhead.",
  applicationName: "GrowDaily",
  openGraph: { siteName: "GrowDaily", type: "website", locale: "en_US", images: ["/og?title=GrowDaily&subtitle=Fractional+AI+and+agile+delivery+leadership"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#f3f6f9" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <IvyLauncher />
        <SyncAgent />
        {/* Vercel Web Analytics: cookieless visitor and page counts */}
        <Analytics />
        {/* Google Analytics (GA4) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
