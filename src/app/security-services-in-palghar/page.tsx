import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;

const title = "Security Services in Palghar | Crown Security Agencies";
const description =
  "Security services in Palghar for factories, warehouses and industrial estates. PSARA-licensed, police-verified guards with 24×7 support. Enquire now.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/security-services-in-palghar/" },
  openGraph: {
    title,
    description,
    url: "/security-services-in-palghar/",
    type: "website",
    images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/home/home-hero-bg.webp"],
  },
  robots: { index: true, follow: true },
};

const data = {
  title: "Security Services in Palghar",
  description,
  intro:
    "Security personnel do more than guard a gate. They control access, check visitors, maintain records, patrol premises, watch for unusual activity and respond appropriately to incidents. For homes, businesses and industrial properties in Palghar, the right service should reflect the type of site, its operating hours and its specific risks.",
  services: [
    { title: "Residential security", detail: "Guards for housing societies, flats, villas and gated communities, including access control, delivery management and night-time patrols." },
    { title: "Commercial security", detail: "Access control and safety support for offices, exhibition spaces, retail premises, financial institutions and healthcare facilities." },
    { title: "Industrial security", detail: "Gate entry management, stock oversight, staff handovers and protection for factories, stores and godowns." },
    { title: "Event security", detail: "Personnel to support weddings, exhibitions, business events and public events through crowd management, parking direction and VIP movement support." },
    { title: "Night and patrol security", detail: "Patrols for empty land, building sites and non-operational properties, especially when no other personnel are present." },
    { title: "Supervisors and escorts", detail: "Experienced supervisors who inspect sites, advise guards and help ensure that site procedures are followed." }
  ],
  steps: [
    { title: "Define your security needs", detail: "Decide the number of guards, required hours (daytime, evening or 24-hour), property type, level of protection and whether a supervisor is needed. This helps a provider propose suitable coverage and a clear quotation." },
    { title: "Confirm licensing and registration", detail: "Ask the agency for evidence of its PSARA licence. Also request relevant PF, ESI and GST registration details and check that the documentation is current." },
    { title: "Check guard selection and training", detail: "Ask about police and background checks, access-control training, fire procedures, first aid, incident response and refresher training." },
    { title: "Evaluate the services provided", detail: "Compare supervision, leave cover, patrols, CCTV monitoring and event security as well as the quoted price. Consider whether supervision is included." },
    { title: "Understand the cost elements", detail: "Costs can depend on working hours, number and expertise of personnel, armed or unarmed duties, minimum wages and statutory contributions. Request a detailed written quotation." },
    { title: "Confirm supervision and reporting", detail: "Agree who supervises the site, how often inspections take place, how daily and incident reports are shared and whom to contact when an issue arises." },
    { title: "Check references and finalise the contract", detail: "Where possible, speak with existing clients or observe another site. Ensure the contract specifies guard numbers, hours, duties, replacement procedures, payment and notice periods." }
  ],
  reasons: [
    { title: "Thoroughly checked personnel", detail: "The company brief describes background checks before staff are employed." },
    { title: "Well-trained personnel", detail: "Training described in the brief includes access control, fire procedures, effective responses and polite behaviour." },
    { title: "Effective supervision", detail: "Supervisors inspect sites and advise personnel to support consistent service standards." },
    { title: "Tailored service", detail: "The property is assessed so that the proposed number of guards and working hours suit the site." },
    { title: "Clear costing", detail: "A detailed quotation helps clients understand the proposed service and its cost." },
    { title: "Prompt replacement and open dialogue", detail: "The brief describes arranging a trained replacement when a guard is unavailable and providing a direct channel for client communication." }
  ],
  errors: [
    "Choosing a provider based only on the lowest price.",
    "Engaging personnel without checking their background and training.",
    "Failing to define guard duties and responsibilities.",
    "Not checking how absent personnel will be replaced.",
    "Failing to monitor service delivery after deployment."
  ],
  faqs: [
    { question: "How do I identify the best security service in Palghar?", answer: "Check that the company has the relevant PSARA licence, investigate personnel checks and training, assess supervision and replacement procedures, obtain references and review the proposed contract." },
    { question: "How much does it cost to employ security personnel in Palghar?", answer: "Charges depend on the number of guards, working hours, personnel expertise and whether duties are armed or unarmed. Minimum wages and statutory contributions such as PF and ESI may also affect the quotation. Request a detailed written estimate." },
    { question: "How is a security service different from an individual security guard?", answer: "A security service can provide recruitment checks, training, supervision and structured responsibility. An individually hired guard may not provide the same supporting systems." },
    { question: "Do security personnel undergo checking and training?", answer: "The company brief states that staff backgrounds are checked and personnel are trained in access control, fire procedures and effective responses to situations." },
    { question: "Can I engage personnel for a temporary event or evening only?", answer: "The brief states that guards may be supplied for events, specific days and evenings, as well as longer-term requirements." },
    { question: "What happens if a security guard is on leave?", answer: "The brief describes arranging another suitably trained guard so that a post is not left unattended. Replacement arrangements should also be written into the contract." },
    { question: "Do you offer armed personnel?", answer: "The source brief says unarmed personnel are generally suitable for most residential and commercial properties. Armed personnel may only be considered where legally permissible and after discussing the requirements." },
    { question: "How many security personnel do I require?", answer: "This depends on property size, entry points, operating hours and perceived risk. A property assessment can help determine appropriate staffing." },
    { question: "How quickly can personnel be sourced?", answer: "The timeframe depends on the requirements and agreed contract. Urgent requirements should be discussed directly with the team." },
    { question: "Why use a security service instead of inexpensive locally sourced personnel?", answer: "A structured security service can provide supervision, training and processes intended to support compliance with applicable security and labour requirements." }
  ],
  formIntro:
    "Tell us about your property in Palghar, its operating hours, entry points and security concerns. Crown Security Agencies can review your requirements and discuss a suitable security proposal."
} as const;

export default function Page() {
  return <LocationLandingPage data={data} slug="security-services-in-palghar" />;
}
