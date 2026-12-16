import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Security Services in Mumbai | Crown Security Agencies",
  description: "Security services in Mumbai for offices, commercial buildings, industrial units and warehouses. Request a site survey from Crown Security Agencies.",
  alternates: { canonical: "/security-services-in-mumbai/" },
  openGraph: { title: "Security Services in Mumbai | Crown Security Agencies", description: "Security services in Mumbai for offices, commercial buildings, industrial units and warehouses. Request a site survey from Crown Security Agencies.", url: "/security-services-in-mumbai/", type: "website", images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies security services in Mumbai" }] },
  twitter: { card: "summary_large_image", title: "Security Services in Mumbai | Crown Security Agencies", description: "Security services in Mumbai for offices, commercial buildings, industrial units and warehouses. Request a site survey.", images: ["/images/home/home-hero-bg.webp"] },
  robots: { index: true, follow: true }
};

const data = {
  title: "Security Services in Mumbai",
  description: "Security planning and guarding for Mumbai offices, commercial properties, industrial estates and logistics facilities.",
  intro: "Mumbai's security requirements vary sharply by property type and business district. Bandra-Kurla Complex is a major commercial and financial centre, while Andheri East includes the MIDC and SEEPZ business and industrial area. Lower Parel, Worli, Powai, Saki Naka and the traditional Fort–Nariman Point business district each have different building layouts, visitor patterns and operating hours. A useful security plan starts with the actual premises: entrances, loading areas, visitor flow, parking, restricted rooms, shift timings and emergency routes.",
  services: [
    { title: "Corporate offices and business districts", detail: "Reception security, visitor registration, employee access control, contractor entry checks and after-hours monitoring for offices in areas such as BKC, Lower Parel, Worli, Powai and the Fort business district." },
    { title: "Industrial and engineering premises", detail: "Gate-pass checks, contractor verification, goods movement records, PPE compliance and perimeter patrol planning for industrial premises including the Andheri East MIDC and SEEPZ area." },
    { title: "Warehouses and logistics sites", detail: "Vehicle entry and exit checks, driver and visitor records, loading-bay oversight, dispatch documentation and shift handover procedures." },
    { title: "Residential and mixed-use properties", detail: "Visitor screening, delivery management, parking access, resident assistance and night-shift coverage based on the building's access points." },
    { title: "Retail, hotels and public-facing venues", detail: "Entry management, crowd-flow support, incident escalation and coordination with property management." },
    { title: "Electronic security coordination", detail: "CCTV monitoring procedures, access-control processes, alarm escalation and coordination with on-site security personnel." }
  ],
  steps: [
    { title: "Map the site's daily movement", detail: "Record employee arrival peaks, visitor appointments, delivery windows, contractor access and night operations. In dense commercial locations, plan for separate visitor, staff and service-entry processes where the building allows." },
    { title: "Inspect entrances and loading areas", detail: "Review lobby doors, basement parking, loading bays, service lifts, boundary access and emergency exits. Industrial and warehouse sites need clear vehicle and material movement checks." },
    { title: "Confirm licensing and employment compliance", detail: "Ask for the current PSARA licence applicable to the deployment state and review relevant staff verification, training and statutory compliance documents before appointment." },
    { title: "Set guard posts and patrol routes", detail: "Define each post, shift, relief arrangement, patrol frequency, escalation contact and handover record. The deployment should reflect the site's actual risk assessment." },
    { title: "Agree reporting and review", detail: "Specify attendance records, visitor logs, vehicle registers, incident reports, supervisor inspections and review meetings in the service proposal." }
  ],
  reasons: [
    { title: "Site-specific planning", detail: "A written site survey helps match guard numbers, duties and patrols to the building rather than relying on a generic package." },
    { title: "Documented compliance", detail: "Request current licence and statutory documents and verify that they cover the proposed deployment." },
    { title: "Clear supervision", detail: "Agree who supervises each shift, how absence cover works and how urgent incidents reach the client." },
    { title: "Operational reporting", detail: "Daily records and periodic reviews help property teams identify recurring access, attendance and safety issues." }
  ],
  errors: [
    "Choosing a provider on price without a site visit.",
    "Using the same guard deployment for a corporate lobby and an industrial gate.",
    "Leaving contractor, delivery and vehicle checks undefined.",
    "Failing to document night-shift supervision and absence cover.",
    "Not agreeing how incidents and visitor exceptions are escalated."
  ],
  faqs: [
    { question: "What types of premises can use security services in Mumbai?", answer: "Offices, commercial buildings, industrial premises, warehouses, residential properties, retail sites and public-facing venues can all require security. The staffing plan should be based on a site survey." },
    { question: "Can security be arranged for BKC and Andheri MIDC?", answer: "Security requirements can be assessed for business and industrial premises in Mumbai. Share the exact site address, operating hours and scope so the team can review the requirement." },
    { question: "What should an industrial security plan include?", answer: "It should consider gate-pass checks, contractor and driver verification, vehicle and goods movement, PPE requirements, perimeter patrols, emergency escalation and shift handovers." },
    { question: "How do I compare security agency quotations?", answer: "Compare guard numbers, shift hours, duties, relief cover, supervision, statutory components, equipment, reporting and incident response—not only the total price." },
    { question: "How can I request a security site survey in Mumbai?", answer: "Share the property type, location, operating hours, number of entry points and the security concerns you want assessed. A site survey can help define the deployment and proposal." }
  ],
  formIntro: "Tell us your Mumbai site location, property type, operating hours, entry points and security requirements. The team can review the scope and discuss a site survey."
} as const;

export default function Page() {
  return <LocationLandingPage data={data} slug="security-services-in-mumbai" />;
}
