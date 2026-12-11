import ContactUs from '@/components/Sections/ContactUs/ContactUs';
import styles from './page.module.scss';

// Enable SSG with ISR (revalidate every 1 hour)
export const revalidate = 3600;

export const metadata = {
  title: "Contact Crown Security Agencies | Free Site Review",
  description: "Contact Crown Security Agencies in Thane for a customised proposal and free site review. Call +91 8108107824 today. Visit our Thane offices.",
  keywords: ["contact us", "security consultation", "security services", "contact security company", "professional security", "security solutions"],
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact Crown Security Agencies | Free Site Review",
    description: "Contact Crown Security Agencies in Thane for a customised proposal and free site review. Call +91 8108107824 today. Visit our Thane offices.",
    url: "/contact-us",
    images: [
      {
        url: "/images/home/home-hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Contact Crown Security Agencies - Get in Touch Today",
      },
    ],
  },
  twitter: {
    title: "Contact Crown Security Agencies | Free Site Review",
    description: "Contact Crown Security Agencies in Thane for a customised proposal and free site review. Call +91 8108107824 today. Visit our Thane offices.",
    images: ["/images/home/home-hero-bg.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactUsPage() {
  return (
    <>
      <div className={styles.pageLayout}>
        <ContactUs />
      </div>
    </>
  );
}
