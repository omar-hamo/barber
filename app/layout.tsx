import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import MotionProvider from "@/components/MotionProvider";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import MobileBookFab from "@/components/MobileBookFab";
import { LocaleProvider } from "@/contexts/LocaleContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blade & Co. | Premium Barbershop",
  description:
    "Where every cut tells a story of craftsmanship and style. Book your premium grooming experience today.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="text-warm-white antialiased">
        <LocaleProvider>
          <LenisProvider>
            <MotionProvider>
              <CustomCursor />
              <Header />
              {children}
              <MobileBookFab />
              <LanguageSwitcher />
            </MotionProvider>
          </LenisProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
