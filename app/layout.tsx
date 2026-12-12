import type React from "react";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {metadataBase: new URL("https://www.chemspirit.com"),

  title: {
    absolute: "ChemSpirit 2027 - International Chemistry Conference",
  },

  description:
    "Join us at ChemSpirit 2027, an international chemistry conference at IIT Hyderabad featuring cutting-edge research, renowned speakers, and networking opportunities.",

  alternates: {
    canonical: "/",
  },
  // title: "ChemSpirit 2027 - International Chemistry Conference",
  // description:
  //   "Join us at ChemSpirit 2027, an international chemistry conference at IIT Hyderabad featuring cutting-edge research, renowned speakers, and networking opportunities.",
  keywords:
    "chemistry conference, international conference, IIT Hyderabad, chemical research, academic conference",
  authors: [{ name: "Department of Chemistry, IIT Hyderabad" }],
  creator: "IIT Hyderabad",
  publisher: "IIT Hyderabad",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "ChemSpirit 2027 - International Chemistry Conference",
    description:
      "Join us at ChemSpirit 2027, an international chemistry conference at IIT Hyderabad",
    type: "website",
    locale: "en_US",
    siteName: "ChemSpirit 2027",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChemSpirit 2027 - International Chemistry Conference",
    description:
      "Join us at ChemSpirit 2027, an international chemistry conference at IIT Hyderabad",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Sansation:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <meta name="theme-color" content="#85bd58" />
      </head>
      <body className="font-roboto antialiased">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-V5EFND5SFJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-V5EFND5SFJ');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
