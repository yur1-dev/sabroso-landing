import type { Metadata, Viewport } from "next";
import { Archivo, Barlow_Condensed, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--display" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--cond" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--wide" });
const body = Inter({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Sabroso Cafe & Restaurant · Food, Coffee, KTV · Tarlac City",
  description: "Dine-in, takeout, reservations and private VIP KTV rooms in Tarlac City.",
  openGraph: { title: "Sabroso Cafe & Restaurant", description: "Food · Coffee · KTV in Tarlac City", images: ["/img/cover.jpg"] },
};
export const viewport: Viewport = { themeColor: "#120a07", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${cond.variable} ${wide.variable}`}>
      <body>{children}</body>
    </html>
  );
}
