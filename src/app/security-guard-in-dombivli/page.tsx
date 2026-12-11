import type { Metadata } from "next";
import LocationLandingPage from "@/components/Sections/LocationLandingPage/LocationLandingPage";

export const revalidate = 3600;
export const metadata: Metadata = {
 title: "Security Guard in Dombivli | Crown Security Agencies",
 description: "Hire trained, police-verified security guards in Dombivli for societies, offices and factories. PSARA-licensed agency with 24×7 support. Get a quote.",
 alternates: { canonical: "/security-guard-in-dombivli/" },
 openGraph: { title: "Security Guard in Dombivli | Crown Security Agencies", description: "Hire trained, police-verified security guards in Dombivli for societies, offices and factories. PSARA-licensed agency with 24×7 support. Get a quote.", url: "/security-guard-in-dombivli/", type: "website", images: [{ url: "/images/home/home-hero-bg.webp", width: 1200, height: 630, alt: "Crown Security Agencies" }] },
 twitter: { card: "summary_large_image", title: "Security Guard in Dombivli | Crown Security Agencies", description: "Hire trained, police-verified security guards in Dombivli for societies, offices and factories. PSARA-licensed agency with 24×7 support. Get a quote.", images: ["/images/home/home-hero-bg.webp"] },
 robots: { index: true, follow: true }
};

const data = {
  "title": "Security Guard in Dombivli",
  "description": "Learn how to select a reliable security guard and security agency in Dombivli for residential, commercial, industrial and event requirements.",
  "intro": "A security guard does more than stand at an entrance. Guards manage entry and exit, check visitors, maintain records, patrol, observe unusual activity and report incidents. The supplied Dombivli guide focuses on choosing a suitable guard and agency, confirming training and supervision, and setting clear duties for the property.",
  "services": [
    {
      "title": "Housing societies",
      "detail": "Visitor management, parking oversight, access control and night patrols."
    },
    {
      "title": "Offices and companies",
      "detail": "Reception support, identity checks and night-time monitoring."
    },
    {
      "title": "Factories and warehouses",
      "detail": "Goods checks, walking rounds, stock protection and gate control."
    },
    {
      "title": "Retail and shopping centres",
      "detail": "Crowd management, crime prevention and support around customer-facing areas."
    },
    {
      "title": "Hospitals and schools",
      "detail": "Controlled access, incident management and attention to patient or child safety."
    },
    {
      "title": "Functions and events",
      "detail": "Crowd, VIP and parking management for temporary events."
    }
  ],
  "steps": [
    {
      "title": "Establish the security requirement",
      "detail": "Count entry points, assess day and night risks, estimate visitor numbers and decide whether the site needs armed or unarmed guards. Match the requirement to the property type."
    },
    {
      "title": "Check the agency’s licence",
      "detail": "Ask for a current PSARA licence and verify the agency’s identity and operating area. Also request relevant statutory registration details."
    },
    {
      "title": "Investigate guard selection and training",
      "detail": "Check identity and address verification, police checks, fire awareness, first aid, access control, reporting and communication training."
    },
    {
      "title": "Evaluate supervision and replacement",
      "detail": "Ask how often supervisors inspect the site, how attendance is checked and how quickly a replacement guard can be supplied."
    },
    {
      "title": "Compare the full cost",
      "detail": "Consider the number of guards, shift length, experience, statutory pay, PF, ESI, bonus, uniform and supervision. Request a detailed written quotation."
    },
    {
      "title": "Set written post instructions",
      "detail": "Specify working hours, equipment, who may enter, visitor and vehicle records, key and stock handling, emergency actions and contact numbers."
    },
    {
      "title": "Plan working hours and relief",
      "detail": "Avoid fatigue by agreeing sensible shifts, rest periods, weekly days off and substitute arrangements."
    },
    {
      "title": "Add suitable security features",
      "detail": "Consider cameras, electronic visitor or vehicle access, adequate lighting, alarms and intercoms to support—not replace—on-site personnel."
    },
    {
      "title": "Review performance monthly",
      "detail": "Meet the supervisor to review attendance, incident response, registers, feedback and whether staffing still matches the site."
    }
  ],
  "reasons": [
    {
      "title": "Vetted and trained guards",
      "detail": "The supplied brief emphasises background checks and practical training."
    },
    {
      "title": "Supervisor inspections",
      "detail": "Unannounced visits help check that guards remain attentive and follow post instructions."
    },
    {
      "title": "Tailored planning",
      "detail": "A property assessment informs the number of guards, positions and duties."
    },
    {
      "title": "Replacement personnel",
      "detail": "A substitute arrangement helps keep posts occupied during absence."
    },
    {
      "title": "Transparent charges",
      "detail": "A clear quotation explains the service and its cost."
    },
    {
      "title": "Accessible communication",
      "detail": "Clients should have a direct contact for queries and emergencies."
    }
  ],
  "errors": [
    "Hiring through an informal recommendation without checking documents.",
    "Expecting one guard to secure an extensive site alone.",
    "Not providing written post instructions.",
    "Failing to confirm substitute cover.",
    "Ignoring minor performance issues until they become serious."
  ],
  "faqs": [
    {
      "question": "What does a security guard do?",
      "answer": "A guard manages entry and exit, checks visitors, maintains records, patrols, observes unusual activity and reports or responds according to site instructions."
    },
    {
      "question": "How many guards does my property need?",
      "answer": "It depends on the number of entry points, property size, operating hours, visitor traffic and patrol requirements. A site assessment is the best way to plan posts."
    },
    {
      "question": "Should I hire a guard directly or through an agency?",
      "answer": "The supplied guide notes that agencies can provide backup, supervision, training and statutory administration; direct hiring may not include these supports."
    },
    {
      "question": "What are common guard shift lengths?",
      "answer": "The source brief discusses eight- or twelve-hour working days. Agree suitable shifts, rest and weekly days off for the site."
    },
    {
      "question": "Can I hire a guard only at night?",
      "answer": "Yes. Night guarding may suit retail outlets, godowns, offices and building sites that are unoccupied outside business hours."
    },
    {
      "question": "What documents should I ask an agency for?",
      "answer": "Request the PSARA licence, GST, PF and ESIC details, sample contract, client references and information about personnel checks."
    },
    {
      "question": "How do I assess guard performance?",
      "answer": "Review timekeeping, uniform, vigilance, visitor records, incident handling and feedback, with regular supervisor meetings."
    },
    {
      "question": "How quickly can service start?",
      "answer": "Timing depends on site evaluation, agreed terms and staff availability. Ask for a written mobilisation date."
    }
  ],
  "formIntro": "Tell us whether you need a guard for a society, office, factory, warehouse, shop, school or event, and share the shifts and entry points. We can then assess the requirement."
} as const;

export default function Page() { return <LocationLandingPage data={data} slug="security-guard-in-dombivli" />; }
