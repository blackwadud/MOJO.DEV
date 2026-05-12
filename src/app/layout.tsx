import "./globals.css";
import Script from "next/script";
import { Inter } from "next/font/google";

import InitialLoader from "../components/InitialLoader";
import CustomCursor from "../components/CustomCursor";

import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Set theme BEFORE first paint: default DARK, allow saved light */}
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function () {
            try {
              var saved = localStorage.getItem('theme'); // 'dark' | 'light' | null
              var isDark = (saved === 'light') ? false : true; // DEFAULT DARK
              if (isDark) document.documentElement.classList.add('dark');
              else document.documentElement.classList.remove('dark');
            } catch (e) {
              document.documentElement.classList.add('dark'); // fallback DARK
            }
          })();
        `}</Script>
      </head>

      <body className={spaceGrotesk.className}>
        <InitialLoader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
