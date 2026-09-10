import type { Metadata } from "next";
import { Bebas_Neue, Geist_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "@/components/ui/toast";
import WhatsAppFloatButton from "@/components/layout/WhatsAppFloatButton";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://v12automobil.co.uk";
const SITE_TITLE = "V12 Automobil | Specialist Classic & Prestige Cars";
const SITE_DESCRIPTION =
  "Specialist classic and prestige cars. Carefully selected, personally assessed & passionately sold.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/images/new_icon.png",
    shortcut: "/images/new_icon.png",
    apple: "/images/new_icon.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "V12 Automobil",
    images: [
      {
        url: "/images/logo_square_social.png",
        width: 1250,
        height: 1250,
        alt: "V12 Automobil",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/logo_square_social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={cn(
        bebasNeue.variable,
        geistMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body
        className="overflow-x-hidden bg-night text-bianco antialiased"
        suppressHydrationWarning
      >
        <NextTopLoader color="#CE2B37" showSpinner={false} />
        <main>
          <TooltipProvider>{children}</TooltipProvider>
        </main>
        <WhatsAppFloatButton />
        <Toaster />
      </body>
    </html>
  );
}
