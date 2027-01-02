import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;

const title = "Security Services in Kalyan | Crown Security Agencies";
const description = "Security for Kalyan housing societies, offices, shops and industrial premises. Plan visitor control, guarding and patrols with a site survey.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/security-services-in-kalyan/" },
  openGraph: { title, description, url: "/security-services-in-kalyan/", type: "website", images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/home/home-hero-bg.webp"] },
  robots: { index: true, follow: true },
};

const data = {
  "title": "Security Services in Kalyan",
  "description": "Security for Kalyan housing societies, offices, shops and industrial premises. Plan visitor control, guarding and patrols with a site survey.",
  "intro": "Properties in Kalyan need security arrangements that fit their daily movement. Housing societies manage residents, visitors, delivery partners and vehicles; shops and offices handle customers and staff; warehouses and factories manage stock, contractors and shift changes. A useful security plan defines who may enter, what gets recorded, which areas need patrols and how incidents are escalated.",
  "services": [
    {
      "title": "Fixed officers",
      "detail": "Personnel assigned to specific positions such as the main gate, godown door or reception."
    },
    {
      "title": "Roving officers",
      "detail": "Officers who follow planned patrol routes, especially across large compounds and open spaces."
    },
    {
      "title": "Night officers",
      "detail": "Personnel who secure premises during off-peak hours when fewer people are present."
    },
    {
      "title": "Event officers",
      "detail": "Temporary officers who manage admission, parking and crowd movement."
    },
    {
      "title": "Industrial and warehouse security",
      "detail": "Gate, stock, vehicle and perimeter checks for factories, stores and godowns."
    },
    {
      "title": "Technology support",
      "detail": "Cameras, electronic visitor or vehicle access, lighting, alarms and intercoms can strengthen guarding."
    },
    {
      "title": "Armed personnel",
      "detail": "Armed guarding should only be considered after a documented risk assessment and confirmation of all required authorisations."
    }
  ],
  "steps": [
    {
      "title": "Recognise warning signs",
      "detail": "Look for stock discrepancies, unidentified visitors, an unmanned gate, reports of poorly lit or insecure areas, or concerns raised by an insurer."
    },
    {
      "title": "Conduct a basic site assessment",
      "detail": "Inspect the premises by day and evening. Note gates, doors, shutters, perimeter walls, dark areas, valuable assets, busy delivery periods and previous incidents."
    },
    {
      "title": "Choose the officer type",
      "detail": "Decide whether fixed, roving, night or event officers are needed. A site may require a combination of roles."
    },
    {
      "title": "Confirm agency suitability",
      "detail": "Check the current PSARA licence, PF, ESIC and GST registration, police verification process and client references. Meet the supervisor responsible for the site."
    },
    {
      "title": "Evaluate quotations fairly",
      "detail": "Compare minimum-wage provision, PF, ESIC, uniform costs, agency fees, training and statutory registration. Request itemised quotations."
    },
    {
      "title": "Prepare post orders",
      "detail": "Write down hours, uniform and equipment, access permissions, visitor and vehicle records, key and stock procedures, emergency actions and contact numbers."
    },
    {
      "title": "Set sensible working hours",
      "detail": "Plan rest periods, weekly days off and substitute cover to reduce fatigue and maintain vigilance."
    },
    {
      "title": "Add supporting security features",
      "detail": "Consider cameras, electronic access, lighting, alarms and intercoms to support officers."
    },
    {
      "title": "Monitor performance monthly",
      "detail": "Review attendance, timekeeping, incident response, visitor and patrol logs, feedback and whether staffing remains adequate."
    }
  ],
  "reasons": [
    {
      "title": "Vetted officers",
      "detail": "Ask how personnel are screened, inducted and trained for the duties and risks at your property."
    },
    {
      "title": "Supervisor attendance",
      "detail": "Surprise inspections at different times help maintain discipline and alertness."
    },
    {
      "title": "Tailored planning",
      "detail": "A site analysis helps determine what is actually required."
    },
    {
      "title": "Substitute officers",
      "detail": "A trained replacement pool helps avoid leaving a post unoccupied."
    },
    {
      "title": "Transparent charges",
      "detail": "Clear quotations help clients understand what is included."
    },
    {
      "title": "Approachable service",
      "detail": "Clients can raise concerns and receive support from the agency."
    }
  ],
  "errors": [
    "Hiring through a friend or contractor without documentation.",
    "Expecting one officer to secure a large property all day.",
    "Not issuing written post orders.",
    "Failing to confirm substitute officers.",
    "Ignoring small issues until a serious incident occurs."
  ],
  "faqs": [
    {
      "question": "What do security services in Kalyan include?",
      "answer": "They may include fixed and roving officers, night guarding, admission and vehicle control, supervision and emergency response. CCTV or alarms may also support the service."
    },
    {
      "question": "How do I identify a trustworthy agency?",
      "answer": "Check its current PSARA licence and statutory registrations, investigate police verification and training, contact clients and meet the site supervisor."
    },
    {
      "question": "How many officers do I need?",
      "answer": "This depends on the number of access points, property size, coverage hours and patrol requirements. A site assessment provides a more accurate plan."
    },
    {
      "question": "Should I employ a guard directly or use an agency?",
      "answer": "A professional agency can provide an agency can provide backup, supervision, training and statutory compliance support."
    },
    {
      "question": "What are typical working hours?",
      "answer": "Available documentation should include eight- or twelve-hour working days. Agree shifts, rest and weekly days off to maintain alertness."
    },
    {
      "question": "Can I hire a night officer only?",
      "answer": "Yes. Night guarding is often used for retail premises, godowns, offices and building sites that are unoccupied outside business hours."
    },
    {
      "question": "What should post orders contain?",
      "answer": "They should specify hours, equipment, access permissions, records, emergency procedures and contact numbers."
    },
    {
      "question": "How should performance be reviewed?",
      "answer": "Meet the supervisor monthly to review timekeeping, incidents, logs, feedback and staffing levels."
    }
  ],
  "formIntro": "Describe your premises, gates and doors, operating hours, valuable assets and any recent security concerns. Crown Security Agencies can help assess the required officer roles and shifts.",
  "localContext": "A security company in Kalyan should be able to explain how it will manage the actual entrances, visitor flow, deliveries, patrols and shift handovers at your property. Ask for these duties in the site post orders and review them with the supervisor."
} as const;

export default function Page() { return <LocationLandingPage data={data} slug="security-services-in-kalyan" />; }
