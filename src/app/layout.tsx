import "@/styles/globals.scss";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import StickyContactCTA from "@/components/layout/StickyContactCTA/StickyContactCTA";
import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import MarketingPixels from "@/components/Analytics/MarketingPixels";
import EnquiryScroll from "@/components/Analytics/EnquiryScroll";
import WhatsAppButton from "@/components/layout/WhatsAppButton/WhatsAppButton";
import SiteChrome from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/JsonLd/JsonLd";

// ============================================
// ROOT LAYOUT - Enhanced with Metadata
// ============================================

export const metadata = {
  title: {
    default: "Security Services in India | Crown Security Agencies",
    template: "%s | Crown Security Agencies"
  },
  icons: {
    icon: [
      { url: '/images/css_logo.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/images/css_logo.svg', type: 'image/svg+xml' },
    ],
  },
  description: "Crown Security Agencies provides reliable corporate, industrial, residential, and event security services with trained professionals and 24/7 support.",
  keywords: ["security services", "corporate security", "industrial security", "residential security", "event security", "security solutions India"],
  authors: [{ name: "Crown Security Agencies" }],
  creator: "Crown Security Agencies",
  publisher: "Crown Security Agencies",
  formatDetection: {
    email: false,
    address: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://crownsecuritysolutions.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Security Services in India | Crown Security Agencies",
    description: "Crown Security Agencies provides reliable corporate, industrial, residential, and event security services with trained professionals and 24/7 support.",
    siteName: "Crown Security Agencies",
    images: [
      {
        url: "/images/home/home-hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Crown Security Agencies - Professional Security Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Services in India | Crown Security Agencies",
    description: "Crown Security Agencies provides reliable corporate, industrial, residential, and event security services with trained professionals and 24/7 support.",
    images: ["/images/home/home-hero-bg.webp"],
    creator: "@crownsecurity",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code", 
    yahoo: "your-yahoo-verification-code",
  },
  category: "business",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Save ad UTM tags and where the visitor came from (referrer) as soon as the page starts loading. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var p=new URLSearchParams(location.search),k=["utm_source","utm_medium","utm_campaign","utm_content","utm_id"];if(k.some(function(x){return p.get(x)})){var d={savedAt:Date.now()};k.forEach(function(x){d[x]=(p.get(x)||"").slice(0,120)});localStorage.setItem("crown_utm",JSON.stringify(d))}}catch(e){}try{var r=document.referrer,h="";try{h=r?new URL(r).host.replace(/^www\\./,""):""}catch(e){}var own=h&&h===location.host.replace(/^www\\./,""),q=new URLSearchParams(location.search),c="";["gclid","gbraid","wbraid","fbclid","li_fat_id","msclkid","ttclid"].forEach(function(x){if(!c&&q.get(x))c=x});var v=null;try{v=JSON.parse(localStorage.getItem("crown_visit")||"null")}catch(e){}if((r&&!own)||c||q.get("utm_source")||!v||!v.savedAt||Date.now()-v.savedAt>2592e6){localStorage.setItem("crown_visit",JSON.stringify({ref:own?"":r.slice(0,300),landing:location.pathname.slice(0,200),click:c,savedAt:Date.now()}))}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abel:wght@400&family=Inter:wght@100;200;300;400;500;600;700&family=Montserrat:wght@100;200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning={true}>
        <JsonLd />
        {/* Header */}
        <SiteChrome>
          <Header />
        </SiteChrome>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <SiteChrome>
          <Footer />
          <StickyContactCTA />
          <WhatsAppButton />
        </SiteChrome>
        <GoogleAnalytics />
        <MarketingPixels />
        <EnquiryScroll />
      </body>
    </html>
  );
}
