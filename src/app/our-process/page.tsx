// app/our-process/page.tsx - Enhanced Our Process Page with Metadata
import HeroSection from '@/components/Sections/HeroSection/HeroSection';
import { ourprocesspageHero } from '@/data/heroSections';
import StackedScroll from '@/components/UI/StackedScroll/StackedScroll';
import InfiniteCarousel from '@/components/Sections/InfiniteCarousel/InfiniteCarousel';
import EndCta from '@/components/Sections/EndCta/EndCta';
import styles from './page.module.scss';

// Enable SSG with ISR (revalidate every 1 hour)
export const revalidate = 3600;

export const metadata = {
  title: "Our Security Deployment Process | Crown Security Agencies",
  description: "See how Crown deploys guards in 9 steps: site survey, proposal, PSARA-compliant contracts, training, deployment, monitoring and audits.",
  keywords: ["security process", "security services", "risk assessment", "security deployment", "security compliance", "professional security"],
  alternates: {
    canonical: "/our-process",
  },
  openGraph: {
    title: "Our Security Deployment Process | Crown Security Agencies",
    description: "See how Crown deploys guards in 9 steps: site survey, proposal, PSARA-compliant contracts, training, deployment, monitoring and audits.",
    url: "/our-process",
    images: [
      {
        url: "/images/our-process-hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Our Security Process - How Crown Security Agencies Works",
      },
    ],
  },
  twitter: {
    title: "Our Security Deployment Process | Crown Security Agencies",
    description: "See how Crown deploys guards in 9 steps: site survey, proposal, PSARA-compliant contracts, training, deployment, monitoring and audits.",
    images: ["/images/our-process-hero-bg.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function OurProcessPage() {
  return (
    <>
      <HeroSection {...ourprocesspageHero} />
      <div className={styles.pageLayout}>
        <StackedScroll showHeader={false} />
        <InfiniteCarousel
          speed={400}
          direction="left"
          gap={32}
        />
        <EndCta />
      </div>
    </>
  );
}
