import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;
export const metadata: Metadata = {
 title: "Security Services in Palghar | Crown Security Agencies",
 description: "Security services and trained security guards in Palghar for residential, commercial, industrial, event and patrol requirements.",
 alternates: { canonical: "/palghar/" },
 openGraph: { title: "Security Services in Palghar | Crown Security Agencies", description: "Security services and trained security guards in Palghar for residential, commercial, industrial, event and patrol requirements.", url: "/palghar/", type: "website", images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies" }] },
 twitter: { card: "summary_large_image", title: "Security Services in Palghar | Crown Security Agencies", description: "Security services and trained security guards in Palghar for residential, commercial, industrial, event and patrol requirements.", images: ["/images/home/home-hero-bg.webp"] },
 robots: { index: true, follow: true }
};

const data = {
  "title": "Security Services in Palghar",
  "description": "Security services and trained security guards in Palghar for residential, commercial, industrial, event and patrol requirements.",
  "intro": "A security guard’s role goes beyond standing at a gate. Personnel control access, check people, record information, patrol, watch for unusual behaviour and respond according to site procedures. They may also support fire safety, health-related matters and crowd control. The supplied Palghar guide explains why professional guarding matters and how to select an agency, define duties and review performance.",
  "services": [
    {
      "title": "Residential security",
      "detail": "Guards for societies, flats, villas and gated communities, including access, deliveries and night patrols."
    },
    {
      "title": "Commercial security",
      "detail": "Guarding for offices, exhibition spaces, retail premises, financial institutions, healthcare facilities and other businesses."
    },
    {
      "title": "Industrial security",
      "detail": "Factory, store and godown guarding, stock oversight, gate entry and staff handovers."
    },
    {
      "title": "Event security",
      "detail": "Personnel for weddings, exhibitions, business and public events, including crowd, parking and VIP management."
    },
    {
      "title": "Night and patrol security",
      "detail": "Patrols for empty land, building sites and non-operational properties."
    },
    {
      "title": "Supervisors and escorts",
      "detail": "Experienced personnel who inspect sites, support guards and help maintain procedures."
    }
  ],
  "steps": [
    {
      "title": "Define your needs",
      "detail": "Decide the number of guards, day/evening/24-hour coverage, armed or unarmed requirements, property type and whether a supervisor is needed."
    },
    {
      "title": "Confirm licensing and registration",
      "detail": "Request evidence of the agency’s PSARA licence and check PF, ESI and GST registration. Do not proceed if the provider is unwilling to show relevant documents."
    },
    {
      "title": "Check guard selection and training",
      "detail": "Ask about police and background checks, access control, fire procedures, first aid and appropriate responses to incidents. Find out how often refresher training occurs."
    },
    {
      "title": "Confirm supervision and reporting",
      "detail": "Ask how supervisors inspect sites, how attendance is checked and whether the agency supplies daily and incident reports with a direct contact number."
    },
    {
      "title": "Obtain references and observe operations",
      "detail": "Request references from existing clients and, where possible, observe guards at a comparable site. Ask about punctuality, behaviour and effectiveness."
    },
    {
      "title": "Finalise a written contract",
      "detail": "Specify guard numbers, working hours, role expectations, replacement procedures, payment and notice periods."
    },
    {
      "title": "Review service quality",
      "detail": "Monitor attendance, patrols, visitor records, incidents and feedback from residents, staff or customers. Raise issues promptly."
    }
  ],
  "reasons": [
    {
      "title": "Vetted and trained guards",
      "detail": "The supplied brief emphasises background checks, practical training and professional conduct."
    },
    {
      "title": "Supervision",
      "detail": "Routine site inspections help ensure guards remain alert and follow instructions."
    },
    {
      "title": "Tailored planning",
      "detail": "An assessment of the premises informs the recommended service."
    },
    {
      "title": "Substitute cover",
      "detail": "A trained reserve helps maintain coverage when assigned personnel are unavailable."
    },
    {
      "title": "Transparent charges",
      "detail": "Clear quotations help clients understand the service and its cost."
    },
    {
      "title": "Open communication",
      "detail": "Clients should have a direct contact for questions and reporting issues."
    }
  ],
  "errors": [
    "Making a decision solely on cost.",
    "Engaging personnel without checking the agency licence.",
    "Not investigating guard checks and training.",
    "Failing to define roles and responsibilities.",
    "Not checking reporting, supervision and replacement arrangements.",
    "Never evaluating the service after deployment."
  ],
  "faqs": [
    {
      "question": "Why is professional security important?",
      "answer": "The supplied guide explains that poor security can create unease in housing societies, loss of goods and equipment for businesses, and safety or legal concerns for industrial units."
    },
    {
      "question": "What should a security guard do?",
      "answer": "Guards may control access, check visitors, keep records, patrol, observe unusual behaviour and assist with fire, health or crowd-related matters."
    },
    {
      "question": "How do I verify a security agency in Palghar?",
      "answer": "Ask for its PSARA licence and PF, ESI and GST details, and review staff checks, training and client references."
    },
    {
      "question": "What types of properties can be guarded?",
      "answer": "The brief covers housing societies, flats, villas, offices, retail, healthcare, factories, stores, godowns, events and building sites."
    },
    {
      "question": "Can I arrange night patrols?",
      "answer": "The guide includes night and patrol security for empty land, building sites and properties that are not operational."
    },
    {
      "question": "How do I check guard training?",
      "answer": "Ask about police and background checks, access control, fire procedures, first aid and refresher training."
    },
    {
      "question": "What should a contract include?",
      "answer": "Specify the number of guards, hours, roles, replacement procedures, payment and notice periods."
    },
    {
      "question": "How can I assess service quality?",
      "answer": "Review punctuality, vigilance, visitor records, patrols, incident reports, supervisor visits and feedback."
    },
    {
      "question": "Can you provide event security?",
      "answer": "The brief includes weddings, exhibitions, business and public events, with crowd, parking and VIP management."
    },
    {
      "question": "How do I request a quotation?",
      "answer": "Share your property type and requirements, arrange a site evaluation and request a written proposal and quotation."
    }
  ],
  "formIntro": "Share your property type, required guard numbers and shifts, entry points and main concerns. Crown Security Agencies can assess the premises and prepare a tailored quotation."
} as const;

export default function Page() { return <LocationLandingPage data={data} slug="palghar" />; }
