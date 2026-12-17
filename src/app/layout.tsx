import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.meethani.com"),
  title: {
    default: "Salman Methani, Senior Product Designer",
    template: "%s | Salman Methani",
  },
  description:
    "Senior Product Designer at DigitalOcean (Cloudways) in Karachi, Pakistan. 13 years designing brands, campaigns and SaaS products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
