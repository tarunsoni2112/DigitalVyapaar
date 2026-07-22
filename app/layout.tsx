import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'DigitalVyapaar — Website & Social Media for Local Businesses in Bhopal',
  description: 'I help cafes, restaurants, salons, and clinics in Bhopal build a professional website, get found on Google, and stay active on social media — without you lifting a finger.',
  keywords: 'website design Bhopal, social media management Bhopal, Google Business Profile setup, local business website India',
  openGraph: {
    title: 'DigitalVyapaar — Website & Social Media for Local Businesses',
    description: 'Website design, Google Business Profile setup, and social media management for cafes, salons, clinics, and restaurants in Bhopal.',
    url: 'https://digitalvyapaar.online',
    siteName: 'DigitalVyapaar',
    locale: 'en_IN',
    type: 'website',
  },
  verification: {
    google: '3iKN-3iY6PKYoO-l2GcfOkQzcYxLCzdk427DXUbXV78',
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Business structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "DigitalVyapaar",
              "description": "Website design, Google Business Profile setup, and social media management for local businesses including cafes, restaurants, salons, and clinics in Bhopal, India.",
              "url": "https://digitalvyapaar.online",
              "areaServed": {
                "@type": "City",
                "name": "Bhopal"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bhopal",
                "addressRegion": "Madhya Pradesh",
                "addressCountry": "IN"
              },
              "priceRange": "₹₹",
              "serviceType": ["Website Design", "Google Business Profile Setup", "Social Media Management"],
              "telephone": "+918878245635",
              "founder": [
                {
                  "@type": "Person",
                  "name": "Tarun Soni",
                  "jobTitle": "Founder",
                  "url": "https://digitalvyapaar.online",
                  "sameAs": [
                    "https://www.linkedin.com/in/tarun-soni-a61642247/"
                  ]
                },
                {
                  "@type": "Person",
                  "name": "Pooja Shukla",
                  "jobTitle": "Co-Founder",
                  "url": "https://digitalvyapaar.online",
                  "sameAs": [
                    "https://www.linkedin.com/in/pooja-shukla-561514277/"
                  ]
                }
              ]
            })
          }}
        />
        {/* Founder 1 — standalone Person schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Tarun Soni",
              "jobTitle": "Founder, DigitalVyapaar",
              "image": "https://digitalvyapaar.online/Tarun.jpeg",
              "url": "https://digitalvyapaar.online",
              "worksFor": {
                "@type": "Organization",
                "name": "DigitalVyapaar",
                "url": "https://digitalvyapaar.online"
              },
              "sameAs": [
                "https://www.linkedin.com/in/tarun-soni-a61642247/"
              ]
            })
          }}
        />
        {/* Founder 2 — standalone Person schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Pooja Shukla",
              "jobTitle": "Co-Founder, DigitalVyapaar",
              "image": "https://digitalvyapaar.online/Pooja.jpeg",
              "url": "https://digitalvyapaar.online",
              "worksFor": {
                "@type": "Organization",
                "name": "DigitalVyapaar",
                "url": "https://digitalvyapaar.online"
              },
              "sameAs": [
                "https://www.linkedin.com/in/pooja-shukla-561514277/"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
