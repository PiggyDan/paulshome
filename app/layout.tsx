import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Poppins } from "next/font/google";
import { PrefsProvider } from "@/components/Prefs";
import MotionProvider from "@/components/motion/MotionProvider";
import { getLang, getTheme } from "@/lib/prefs";
import "./globals.css";

// cyrillic-ext carries the Mongolian letters Ө and Ү.
const sans = Inter({ subsets: ["latin", "cyrillic", "cyrillic-ext"], display: "swap", variable: "--font-sans" });
// Poppins has no Cyrillic, so Montserrat covers Mongolian headings. Poppins' automatic Arial fallback is off,
// otherwise it would catch the Cyrillic letters before Montserrat does.
const display = Poppins({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-display", adjustFontFallback: false });
const displayCyrillic = Montserrat({ subsets: ["cyrillic", "cyrillic-ext"], display: "swap", variable: "--font-display-cyrillic" });

export const metadata: Metadata = {
  title: "Paul's Home Repair | Ulaanbaatar",
  description:
    "Home repairs, renovation, carpentry and maintenance in Ulaanbaatar, Mongolia. Free quotes. Serving homeowners since 2014.",
  applicationName: "Paul's Home Repair",
  appleWebApp: { capable: true, title: "Paul's Repair", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0f0f0f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = getLang();
  return (
    <html lang={lang} data-theme={getTheme()} className={`${sans.variable} ${display.variable} ${displayCyrillic.variable}`}>
      <body>
        <PrefsProvider lang={lang}>
          <MotionProvider>{children}</MotionProvider>
        </PrefsProvider>
      </body>
    </html>
  );
}
