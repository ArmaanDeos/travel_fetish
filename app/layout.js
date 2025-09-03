import Script from "next/script";
import "./global.css";

import {
  Bodoni_Moda,
  Poppins,
  Libre_Baskerville,
  Raleway,
  DM_Serif_Display,
} from "next/font/google";
import CookieBanner from "@/components/CookiesBanner";

// Premium font imports
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const libre = Libre_Baskerville({
  variable: "--font-libre",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  title: "TravelFetish - Book Airline Tickets | Call Now",
  description:
    "Book airline tickets at TravelFetish.online. Call +1-866-750-4501 for quick, reliable flight reservations. 24/7 support. USA-based travel service.",
  metadataBase: new URL("https://www.travelfetish.online"),
  keywords: [
    "Airline Reservation",
    "Flight Reservation",
    "cheap flight tickets",
    "airline phone number",
    "flight booking",
    "airlines tickets",
    "airline tickets booking",
    "cheap flights tickets",
    "flight ticket",
    "plane tickets Deals",
    "flight ticket booking",
    "cheap airline tickets",
    "air ticket booking",
    "booking com flights",
    "cheap plane tickets",
    "flight ticket booking online",
    "airline Customer Care Number",
    "international flights tickets",
  ],
  openGraph: {
    title: "TravelFetish - Hassle-Free Airline Booking",
    description:
      "Call now at +1-866-750-4501 to book your flights fast with TravelFetish. Best deals, 24/7 support.",
    url: "https://www.travelfetish.online",
    siteName: "TravelFetish",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.travelfetish.online/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TravelFetish - Book Your Dream Vacation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TravelFetish - Book Flights Now",
    description:
      "Fast airline reservations. +1-866-750-4501 | TravelFetish.online",
    images: {
      url: "https://www.travelfetish.online/images/twitter-card.jpg",
      alt: "TravelFetish - Best Flight Deals",
    },
  },
};

export const viewport = {
  themeColor: "#0a4e6d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon and App Icons */}
        <link rel="icon" href="/images/favicon.png" sizes="any" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/images/favicon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/images/favicon.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/favicon.png"
        />
        <meta name="theme-color" content="#0a4e6d" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://www.travelfetish.online" />

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WGW7S8LV');`}
        </Script>

        {/* Google Ads Conversion Tracking */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17099377733"
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17099377733');
            gtag('config', 'AW-17099377733/FITeCKqivssaEMWYz9k_', {
              'phone_conversion_number': '(866) 750-4501'
            });
          `}
        </Script>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZR238K7Y6R"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZR238K7Y6R');
          `}
        </Script>

        {/* JSON-LD for SEO */}
        <Script
          id="ld-json"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "TravelFetish",
              url: "https://www.travelfetish.online",
              telephone: "+1-866-750-4501",
              address: {
                "@type": "PostalAddress",
                streetAddress: "55 Birdsong Dr",
                addressLocality: "League City",
                addressRegion: "TX",
                postalCode: "77573",
                addressCountry: "USA",
              },
              openingHours: "Mo-Su 00:00-23:59",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-866-750-4501",
                contactType: "Customer Service",
                areaServed: "US",
                availableLanguage: ["English"],
              },
              sameAs: [
                "https://www.facebook.com/travelfetish",
                "https://www.twitter.com/travelfetish",
                "https://www.instagram.com/travelfetish",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`
          ${bodoni.variable}
          ${poppins.variable}
          ${libre.variable}
          ${raleway.variable}
          ${dmSerif.variable}
          antialiased
        `}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WGW7S8LV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Hidden call tracking link */}
        <a
          href="tel:+18667504501"
          style={{ display: "none" }}
          itemProp="telephone"
        >
          +1-866-750-4501
        </a>

        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
