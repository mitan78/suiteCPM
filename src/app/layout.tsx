import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavbarDemo } from "../components/Navbar";
import StoreProvider from "../redux/StoreProvider";
import { ThemeProvider } from "../components/theme-provider";
import { PreloaderWrapper } from "../components/PreloaderWrapper";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PublicLayoutWrapper } from "@/components/PublicLayoutWrapper";
import { Toaster } from "@/components/ui/sonner";
import { ConfirmProvider } from "@/hooks/use-confirm";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | SuiteCPM',
    default: 'SuiteCPM | Financial Planning & NetSuite Optimization',
  },
  description: "A comprehensive business management platform and NetSuite optimization service.",
  openGraph: {
    title: 'SuiteCPM',
    description: 'A comprehensive business management platform and NetSuite optimization service.',
    url: 'https://suitecpm.com',
    siteName: 'SuiteCPM',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SuiteCPM',
    description: 'A comprehensive business management platform and NetSuite optimization service.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange
        >
          <StoreProvider>
            <SmoothScroll>
              <PreloaderWrapper>
              <div className="relative w-full flex-1 flex flex-col min-h-screen">
                <ConfirmProvider>
                  <PublicLayoutWrapper>
                    {children}
                  </PublicLayoutWrapper>
                </ConfirmProvider>
              </div>
              </PreloaderWrapper>
            </SmoothScroll>
            <Toaster position="top-right" richColors closeButton />
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
