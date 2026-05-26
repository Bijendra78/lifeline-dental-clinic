import type { Metadata } from "next";
import { siteConfig } from "@/lib/seo";
import "../styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.fullName} | Kakrola Dwarka Delhi`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: `${siteConfig.fullName} | Kakrola Dwarka Delhi`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.fullName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/hero-section-final.png",
        width: 1536,
        height: 1024,
        alt: "Lifeline Dental Clinic dentist smiling"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} | Kakrola Dwarka Delhi`,
    description: siteConfig.description,
    images: ["/assets/hero-section-final.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
