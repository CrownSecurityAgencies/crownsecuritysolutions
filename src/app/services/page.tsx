// app/services/page.tsx - Enhanced Services Page with Metadata
import HeroSection from '@/components/Sections/HeroSection/HeroSection';
import ServiceSection from '@/components/Sections/ServiceSection/ServiceSection';
import { servicespageHero } from '@/data/heroSections';
import { serviceData } from '@/data/serviceSectionData';
import styles from './page.module.scss';
import InfiniteCarousel from '@/components/Sections/InfiniteCarousel/InfiniteCarousel';
import EndCta from '@/components/Sections/EndCta/EndCta';

// Enable SSG with ISR (revalidate every 1 hour)
export const revalidate = 3600;

export const metadata = {
  title: "Security Services in India | Crown Security Agencies",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Security Services in India | Crown Security Agencies",
    description: "Explore Crown Security Agencies's range of security services: corporate, industrial, logistics, residential, event, VIP, CCTV and more. PSARA licensed.",
    url: "/services",
    images: [
      {
        url: "/images/services/Corporate Park Security Services/1.webp",
        width: 1200,
        height: 630,
        alt: "Security Services - Corporate, Industrial & Residential",
      },
    ],
  },
  twitter: {
    title: "Security Services in India | Crown Security Agencies",
    description: "Explore Crown Security Agencies's range of security services: corporate, industrial, logistics, residential, event, VIP, CCTV and more. PSARA licensed.",
    images: ["/images/services/Corporate Park Security Services/1.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesPage() {
    return (
        <>
            <HeroSection {...servicespageHero} />
            <div className={styles.pageLayout}>
                {serviceData.map((service, index) => (
                    <ServiceSection 
                        key={index}
                        variant={index % 2 === 1 ? 'right' : undefined} 
                        service={service}
                        showScopeTitle={true}
                        showFullImage
                        frameIndex={index}
                    />
                ))}
                <InfiniteCarousel
                    speed={400}
                    direction="left"
                    gap={32}
                />
                <EndCta/>
            </div>
            
        </>
    );
}
