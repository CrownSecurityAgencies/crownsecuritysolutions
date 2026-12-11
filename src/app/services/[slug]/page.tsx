import { notFound } from 'next/navigation';
import HeroSection from '@/components/Sections/HeroSection/HeroSection';
import InfoSplitSection from '@/components/Sections/InfoSplitSection/InfoSplitSection';
import ServiceSection from '@/components/Sections/ServiceSection/ServiceSection';
import CoreValuesSection from '@/components/Sections/CoreValuesSection/CoreValuesSection';
import { getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import ServiceJsonLd from '@/components/JsonLd/ServiceJsonLd';
import StatsValueSection from '@/components/Sections/StatsValueSection/StatsValueSection';
import BrandsSlider from '@/components/Sections/BrandsSlider/BrandsSlider';
import Testimonials from '@/components/Sections/Testimonials/Testimonials';
import InfiniteCarousel from '@/components/Sections/InfiniteCarousel/InfiniteCarousel';
import styles from './page.module.scss';
import EndCta from '@/components/Sections/EndCta/EndCta';
import LeadForm from '@/components/Sections/LeadForm/LeadForm';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Enable SSG with ISR (revalidate every 1 hour)
export const revalidate = 3600;

// Service metadata mapping for all 17 services
const serviceMetadata = {
  'corporate-park-security': {
    title: "Corporate Park Security Services | Crown Security Agencies",
    description: "PSARA-licensed corporate park security services in India: trained guards, access control, visitor checks and 24×7 monitoring. Get a free site review.",
    canonical: "/services/corporate-park-security",
    keywords: ["corporate park security", "office security", "business park security", "corporate security services", "professional security"],
  },
  'security-escort-services': {
    title: "Security Escort Services in India | Crown Security Agencies",
    description: "Armed and unarmed security escort services for high-value assets, staff and consignments, with route planning and GPS tracking. Request a quote.",
    canonical: "/services/security-escort-services/",
    keywords: ["escort security", "security escort", "valuable transportation", "high-risk cargo", "professional security services"],
  },
  'hospitality-services': {
    title: "Hospitality Security Services | Crown Security Agencies",
    description: "Discreet, guest-friendly security for hotels, resorts and event venues. Trained, police-verified guards that balance safety with hospitality.",
    canonical: "/services/hospitality-services",
    keywords: ["hospitality security", "hotel security", "resort security", "venue security", "guest safety"],
  },
  'industrial-security': {
    title: "Industrial Security Services in India | Crown Security Agencies",
    description: "Industrial security services for factories and plants: perimeter patrols, fire prevention, safety compliance and asset protection across India.",
    canonical: "/services/industrial-security",
    keywords: ["industrial security", "factory security", "plant security", "warehouse security", "industrial protection"],
  },
  'logistics-security': {
    title: "Logistics Security Services in India | Crown Security Agencies",
    description: "Logistics security services for warehouses and cargo: access checks, GPS tracking and real-time inventory monitoring. Book a free site review.",
    canonical: "/services/logistics-security",
    keywords: ["logistics security", "cargo security", "supply chain security", "transportation security", "cargo protection"],
  },
  'mall-security': {
    title: "Mall Security Services in India | Crown Security Agencies",
    description: "Trained mall security guards for crowd management, visitor safety and retail operations support, with 24×7 vigilance. Talk to Crown Security Agencies today.",
    canonical: "/services/mall-security",
    keywords: ["mall security", "retail security", "shopping mall security", "crowd control", "theft prevention"],
  },
  'high-end-residential-security': {
    title: "High-End Residential Security Services | Crown Security Agencies",
    description: "Discreet, reliable security for gated communities and luxury residences, with visitor verification and night patrols. Request a free site review.",
    canonical: "/services/high-end-residential-security",
    keywords: ["residential security", "luxury home security", "gated community security", "high-end security", "discreet protection"],
  },
  'school-security': {
    title: "School Security Services in India | Crown Security Agencies",
    description: "Child-sensitive school security services with trained guards for access control, patrols and emergency readiness. Keep your campus safe with Crown.",
    canonical: "/services/school-security",
    keywords: ["school security", "campus security", "student safety", "school protection", "educational security"],
  },
  'event-security': {
    title: "Event Security Services in India | Crown Security Agencies",
    description: "Tailored event security for concerts and exhibitions: entry control, crowd management and VIP protection. Get a quote from Crown today.",
    canonical: "/services/event-security",
    keywords: ["event security", "crowd management", "venue security", "concert security", "corporate event security"],
  },
  'security-convoy-services': {
    title: "Security Convoy Services in India | Crown Security Agencies",
    description: "Armed, GPS-tracked security convoy services for safe transport of personnel and valuables along secure routes. Request a convoy plan today.",
    canonical: "/services/security-convoy-services",
    keywords: ["security convoy", "armored transport", "high-value transport", "secure transportation", "convoy protection"],
  },
  'vip-protection-personal-escort-security': {
    title: "VIP Protection Services in India | Crown Security Agencies",
    description: "Discreet close protection and personal escort security for executives and high-profile individuals, delivered by trained, professional officers.",
    canonical: "/services/vip-protection-personal-escort-security",
    keywords: ["VIP protection", "personal security", "executive protection", "celebrity security", "personal escort"],
  },
  'cctv-monitoring-alarm-response-services': {
    title: "CCTV Monitoring Services in India | Crown Security Agencies",
    description: "Real-time CCTV monitoring and quick on-ground alarm response using integrated technology and our 24×7 control room in Thane. Secure your site today.",
    canonical: "/services/cctv-monitoring-alarm-response-services",
    keywords: ["CCTV monitoring", "alarm response", "surveillance services", "24/7 monitoring", "security monitoring"],
  },
  'access-control-management': {
    title: "Access Control Management Services | Crown Security Agencies",
    description: "Access control management with identity verification and controlled entry to prevent unauthorised access and strengthen your site security.",
    canonical: "/services/access-control-management",
    keywords: ["access control", "secure entry", "visitor management", "access management", "security systems"],
  },
  'fire-safety-emergency-drill-support': {
    title: "Fire Safety & Emergency Drill Support | Crown Security Agencies",
    description: "Fire prevention, evacuation training and emergency drill support to keep your premises ready and compliant. Talk to Crown Security Agencies today.",
    canonical: "/services/fire-safety-emergency-drill-support",
    keywords: ["fire safety", "emergency drill", "safety training", "emergency preparedness", "fire prevention"],
  },
  'gate-pass-and-vehicle-movement-verification-logistics-industrial': {
    title: "Gate-Pass & Vehicle Movement Verification | Crown Security Agencies",
    description: "Strict gate-pass checks and vehicle entry-exit monitoring with shipment validation for logistics and industrial sites. Enquire with Crown Security Agencies.",
    canonical: "/services/gate-pass-and-vehicle-movement-verification-logistics-industrial",
    keywords: ["gate-pass", "vehicle verification", "access control", "logistics security", "industrial security"],
  },
  'cargo-integrity-audits-logistics-security': {
    title: "Cargo Integrity Audits for Logistics | Crown Security Agencies",
    description: "Cargo integrity audits covering seal inspection and manifest documentation, so every shipment stays safe and accountable. Request an audit today.",
    canonical: "/services/cargo-integrity-audits-logistics-security",
    keywords: ["cargo integrity", "shipment audit", "logistics audit", "cargo security", "supply chain security"],
  },
  'perimeter-patrolling-ppe-compliance-industrial-security': {
    title: "Perimeter Patrolling & PPE Compliance | Crown Security Agencies",
    description: "Regular perimeter patrols and safety checks that enforce PPE standards and strengthen industrial site security. Speak to Crown Security Agencies today.",
    canonical: "/services/perimeter-patrolling-ppe-compliance-industrial-security",
    keywords: ["perimeter security", "PPE compliance", "industrial patrolling", "safety compliance", "perimeter protection"],
  },
};

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // Get metadata for this specific service
  const metadata = serviceMetadata[slug as keyof typeof serviceMetadata] || {
    title: "Security Services",
    description: service.description,
    canonical: `/services/${slug}`,
    keywords: ["security services", "professional security", "security solutions"],
  };

  return (
    <>
      <ServiceJsonLd name={service.title} description={service.description} url={metadata.canonical} />
      <HeroSection {...service.heroData} />
      <div className="bodySectionLayout">
        <InfoSplitSection content={service.infoSplitData} showImage={false} />
        <LeadForm service={service.title} />
        <CoreValuesSection
          values={service.coreValuesData}
          title={service.coreValuesTitle || "Our Expertise"}
          subtitle={service.coreValuesSubtitle}
        />
        <BrandsSlider />
        <div className={styles.pageLayout}>
          <ServiceSection service={service.serviceSectionData[0]} showScopeTitle={false} frameIndex={0} />
          <ServiceSection service={service.serviceSectionData[1]} variant="right" showScopeTitle={false} frameIndex={1} />
          <ServiceSection service={service.serviceSectionData[2]} showScopeTitle={false} frameIndex={2} />
          <ServiceSection service={service.serviceSectionData[3]} variant="right" showScopeTitle={false} frameIndex={3} />
          <ServiceSection service={service.serviceSectionData[4]} showScopeTitle={false} frameIndex={4} />
        </div>
        <StatsValueSection />
        <Testimonials />
        <InfiniteCarousel
          speed={200}
          direction="left"
          gap={32}
        />
        <EndCta />
      </div>

    </>
  );
}

// Generate static params for all services
export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    slug,
  }));
}

// Generate metadata for each service page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service page was not found.",
    };
  }

  const metadata = serviceMetadata[slug as keyof typeof serviceMetadata] || {
    title: "Security Services",
    description: service.description,
    canonical: `/services/${slug}`,
    keywords: ["security services", "professional security", "security solutions"],
  };

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    alternates: {
      canonical: metadata.canonical,
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      url: metadata.canonical,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      title: metadata.title,
      description: metadata.description,
      images: [service.image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
