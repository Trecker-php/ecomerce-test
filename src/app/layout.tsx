import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Recaptcha from "./components/recaptcha/page";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "E-commerce de Pinturas Acuario del Norte S.A. de C.V.",
  description: "E-commerce de Pinturas Acuario del Norte S.A. de C.V.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased app bg-gray-20`}

      >
        <Recaptcha>
        {children}

        </Recaptcha>
      </body>
    </html>
  );
}
