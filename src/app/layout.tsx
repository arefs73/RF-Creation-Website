import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ModalProvider } from "@/context/ModalContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://rfcraft.example.com'), // replace with actual domain if known
  title: {
    default: "RF Craft - Web & Mobile Development Agency",
    template: "%s | RF Craft"
  },
  description: "Crafting digital experiences that perform. Netherlands-based technology business and professional services.",
  openGraph: {
    title: "RF Craft - Web & Mobile Development Agency",
    description: "Crafting digital experiences that perform. Netherlands-based technology business.",
    url: '/',
    siteName: 'RF Craft',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "RF Craft - Web & Mobile Development Agency",
    description: "Crafting digital experiences that perform.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ModalProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </ModalProvider>
      </body>
    </html>
  );
}
