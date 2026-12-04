import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;
export const metadata: Metadata = {
 title: "Security Services in Navi Mumbai | Crown Security Agencies",
 description: "Security services in Navi Mumbai for business, industry, education, hotels, leisure, high-value property, events and VIP protection.",
 alternates: { canonical: "/security-services-in-navi-mumbai/" },
 openGraph: { title: "Security Services in Navi Mumbai | Crown Security Agencies", description: "Security services in Navi Mumbai for business, industry, education, hotels, leisure, high-value property, events and VIP protection.", url: "/security-services-in-navi-mumbai/", type: "website", images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies" }] },
 twitter: { card: "summary_large_image", title: "Security Services in Navi Mumbai | Crown Security Agencies", description: "Security services in Navi Mumbai for business, industry, education, hotels, leisure, high-value property, events and VIP protection.", images: ["/images/home/home-hero-bg.webp"] },
 robots: { index: true, follow: true }
};

const data = {
  "title": "Security Services in Navi Mumbai",
  "description": "Security services in Navi Mumbai for business, industry, education, hotels, leisure, high-value property, events and VIP protection.",
  "intro": "Security requirements vary by location, opening hours and the people using a property. The supplied Navi Mumbai brief covers corporate parks, industry, logistics, high-value property, education, leisure, events, technology support and VIP protection. It also explains how to assess licensing, screening, site surveys, quotations and ongoing monitoring. The brief states Crown Security Agencies was founded in 1997 and operates across multiple states; confirm current company figures and documents before publishing any updated claims.",
  "services": [
    {
      "title": "Business and corporate parks",
      "detail": "Entry control, guest screening and round-the-clock monitoring."
    },
    {
      "title": "Industry and logistics",
      "detail": "Property guarding, fire safety, boundary patrol, PPE checks, goods protection, gate screening and vehicle validation."
    },
    {
      "title": "High-value property",
      "detail": "Guest screening and night guarding within gated and high-value properties."
    },
    {
      "title": "Education",
      "detail": "Child-aware guarding, entry control and emergency preparedness."
    },
    {
      "title": "Hotels, leisure and shopping centres",
      "detail": "Guest-facing guarding and crowd control."
    },
    {
      "title": "Events",
      "detail": "Entry and crowd control for music, exhibitions and functions."
    },
    {
      "title": "Technology and support",
      "detail": "CCTV, alarm call-out, access control, fire-safety and emergency-procedure support."
    },
    {
      "title": "VIP and personal escort",
      "detail": "Close protection for meetings, public engagements, airport, hotel and general transport, based on assessed risks."
    }
  ],
  "steps": [
    {
      "title": "Analyse site risks",
      "detail": "Review gates, opening times, guest levels, areas needing attention, valuable property, CCTV and lighting. Define the role required at each location."
    },
    {
      "title": "Confirm licence and legal compliance",
      "detail": "Check a current state PSARA licence for the correct operating area. The brief also discusses Maharashtra’s Private Security Guards legislation and relevant board registration or exemption requirements for applicable deployments; seek specialist advice where needed."
    },
    {
      "title": "Check screening and training",
      "detail": "Ask about police and medical checks, PSARA-compliant training, behaviour, fire safety and first aid. For close protection, ask about threat recognition, interpersonal skills, dispute resolution and emergency procedures."
    },
    {
      "title": "Require an on-site survey",
      "detail": "A site visit should assess entrances, CCTV, emergency exits and vulnerable areas before the agency prepares a proposal."
    },
    {
      "title": "Compare quotations consistently",
      "detail": "Compare staffing, personnel type, hours, pay, statutory payments, taxes, leave, overtime, relief, technology, support, oversight, replacements and escalation."
    },
    {
      "title": "Define oversight and monitoring",
      "detail": "Agree attendance checks, patrol monitoring, incident reporting, contact points and inspection frequency. The supplied brief describes digital attendance, GPS movement tracking, a 24-hour central control room and unannounced night inspections."
    },
    {
      "title": "Assess VIP requirements where relevant",
      "detail": "Share who needs protection, dates and duration, routes, locations, public exposure, previous concerns and other personnel involved. Threat and route planning should precede deployment."
    }
  ],
  "reasons": [
    {
      "title": "Experience",
      "detail": "The source brief states that Crown Security Agencies has offered security services since 1997."
    },
    {
      "title": "Compliance evidence",
      "detail": "The brief refers to PSARA licences, including a Navi Mumbai state licence, and ISO certification; request current copies for verification."
    },
    {
      "title": "Range of services",
      "detail": "The brief covers security, VIP and escorted services, CCTV and fire-exercise support."
    },
    {
      "title": "Structured process",
      "detail": "Risk analysis and a site survey inform the proposal, documentation, training, deployment and ongoing oversight."
    },
    {
      "title": "Customised service",
      "detail": "Warehouses, hotels, property and other sites receive roles designed around their specific requirements."
    },
    {
      "title": "Monitoring and control",
      "detail": "The brief describes digital attendance, GPS tracking, central control-room oversight and night inspections."
    }
  ],
  "errors": [
    "Accepting a quotation without a site survey.",
    "Assuming a licence for one state automatically covers another state.",
    "Comparing quotations that include different staffing or statutory costs.",
    "Not defining replacement and escalation procedures.",
    "Failing to specify monitoring and reporting expectations."
  ],
  "faqs": [
    {
      "question": "What types of security services are available in Navi Mumbai?",
      "answer": "The brief covers business, industrial, logistics, residential, education, leisure, event, technology-support and VIP protection requirements."
    },
    {
      "question": "Does a PSARA licence cover every state?",
      "answer": "The source brief notes that a licence for one state does not automatically extend to other states. Check the licence for the deployment area."
    },
    {
      "question": "What additional Maharashtra compliance may apply?",
      "answer": "The brief discusses the Maharashtra Private Security Guards (Regulation of Employment and Welfare) Act and relevant Security Guards Board registration or exemptions for applicable sites. Confirm current applicability with a qualified compliance adviser."
    },
    {
      "question": "Can you provide VIP security?",
      "answer": "The brief describes close protection for meetings, public engagements, airport, hotel and transport. Share the person’s schedule, routes, exposure and specific concerns for assessment."
    },
    {
      "question": "Do you provide CCTV and alarm support?",
      "answer": "The source brief lists CCTV, alarm call-out, access control, fire safety and emergency-procedure support."
    },
    {
      "question": "How is guard attendance monitored?",
      "answer": "The brief describes digital attendance, GPS movement tracking, central control-room oversight and unannounced night inspections."
    },
    {
      "question": "What should a security quotation include?",
      "answer": "It should specify staff numbers and types, working hours, pay, statutory payments, leave and relief, technology, oversight, replacement and escalation."
    },
    {
      "question": "Why is an on-site survey important?",
      "answer": "It helps identify vulnerable entrances, CCTV gaps, emergency exits and site-specific risks that cannot be assessed accurately by phone alone."
    }
  ],
  "formIntro": "Tell us the property type, operating hours, site location, entry points and whether you need guarding, technology support, event or VIP protection. We can assess the scope and prepare a proposal."
} as const;

export default function Page() { return <LocationLandingPage data={data} slug="security-services-in-navi-mumbai" />; }
