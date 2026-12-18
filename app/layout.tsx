import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { SplashScreen } from "@/components/SplashScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/lib/scroll";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF9F6",
  colorScheme: "light",
};

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  ...(isPreviewDeployment
    ? {}
    : {
        alternates: {
          canonical: "/",
        },
      }),
  keywords: [
    "MotionMyth Studios",
    "Creative Visual Studio",
    "Motion Graphics Ahmedabad",
    "3D Visualisation Studio India",
    "Video Editing Ahmedabad",
    "Cinematic VFX Studio",
    "Social Media Visual Production",
    "Graphic Design Ahmedabad",
  ],
  authors: siteConfig.founders.map((f) => ({
    name: `${f.name} (${f.role})`,
  })),
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MotionMyth Studios — Where Creativity Never Sleeps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: [
      { url: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: isPreviewDeployment
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
        },
        image: `${siteConfig.url}/opengraph-image`,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phones.map((p) => `+91${p}`),
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.state,
          addressCountry: siteConfig.location.country,
        },
        sameAs: [siteConfig.contact.instagram, siteConfig.contact.linkedin],
        founder: siteConfig.founders.map((f) => ({
          "@type": "Person",
          name: f.name,
          jobTitle: f.role,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Visual Production Services",
          itemListElement: siteConfig.services.map((s, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.description,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en" className={sans.variable}>
      <head>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#171717] font-sans antialiased selection:bg-[#E8D7A7] selection:text-[#171717]">
        {/* Skip to Main Content Link for Keyboard Users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#171717] focus:text-[#FAF9F6] focus:border focus:border-[#C7A55A] focus:rounded-full focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C7A55A] text-xs font-bold uppercase tracking-wider"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider nonce={nonce}>
          <CustomCursor />
          <SplashScreen />
          <Navbar />
          <div className="pt-24 sm:pt-28 flex flex-col min-h-screen justify-between">
            {children}
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

