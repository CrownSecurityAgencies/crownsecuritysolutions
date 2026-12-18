import type { CSSProperties } from "react";
import HeroSection from "@/components/Sections/HeroSection/HeroSection";
import LeadForm from "@/components/Sections/LeadForm/LeadForm";
import EndCta from "@/components/Sections/EndCta/EndCta";

export const revalidate = 3600;

const pageUrl = "/security-services-in-thane/";

export const metadata = {
  title: "Security Services in Thane",
  description:
    "PSARA-licensed security services in Thane from Crown Security Agencies. Police-verified guards, 24×7 control room and free site review. Call today.",
  keywords: [
    "security services in Thane",
    "security agency in Thane",
    "security companies in Thane",
    "security guard agency in Thane",
    "best security services in Thane",
    "Crown Security Thane",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Security Services in Thane | Crown Security Agencies",
    description:
      "PSARA-licensed security services in Thane from Crown Security Agencies. Police-verified guards, 24×7 control room and free site review. Call today.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: "/images/home/home-hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Crown Security Agencies security services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Services in Thane | Crown Security Agencies",
    description:
      "PSARA-licensed security services in Thane from Crown Security Agencies. Police-verified guards, 24×7 control room and free site review. Call today.",
    images: ["/images/home/home-hero-bg.webp"],
  },
  robots: { index: true, follow: true },
};

const sectionStyle: CSSProperties = {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "64px 24px",
};

const headingStyle: CSSProperties = {
  fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
  lineHeight: 1.2,
  marginBottom: "18px",
  color: "#171717",
};

const paragraphStyle: CSSProperties = {
  fontSize: "1rem",
  lineHeight: 1.8,
  color: "#4b5563",
  marginBottom: "16px",
};

const cardGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
};

const cardStyle: CSSProperties = {
  border: "1px solid #e5e7eb",
  borderRadius: "12px",
  padding: "22px",
  background: "#fff",
};

const serviceTypes = [
  {
    title: "Offices and commercial estates",
    detail: "Access control and day- and night-time surveillance.",
  },
  {
    title: "Factories",
    detail: "Boundary inspection, access control, PPE checks and fire management.",
  },
  {
    title: "Warehouses",
    detail: "Vehicle and consignment inspection, with escort provision where required.",
  },
  {
    title: "Housing societies",
    detail: "Access control and night-time surveillance.",
  },
  {
    title: "Schools, shopping centres and leisure",
    detail: "Access control, flow management and professional service.",
  },
  {
    title: "Events and individuals",
    detail: "Event security and escort services.",
  },
  {
    title: "Electronic security",
    detail: "Surveillance, alarm support and fire-drill provision.",
  },
];

const selectionSteps = [
  {
    title: "Define the security issues",
    detail:
      "Walk the site during the day and evening. Note doors, blind spots, parking and stock areas, peak periods and previous issues such as unregistered visitors or stock loss. This helps define each post clearly.",
  },
  {
    title: "Confirm licensing and regulatory compliance",
    detail:
      "Check that the agency holds a current PSARA licence for the state and region where the site operates. Review the licence holder, duration and area of operation, along with PF, ESIC, staff-pay compliance and relevant accreditations.",
  },
  {
    title: "Investigate staff selection and training",
    detail:
      "Ask about identity checks, police verification and medical screening. The source brief states that Crown personnel undergo police and medical screening and standard PSARA training in behaviour, fire safety and first aid. It lists minimum qualifications of Class 10 for staff and Class 12 or equivalent for managers.",
  },
  {
    title: "Request a site survey and proposal",
    detail:
      "A site survey should review access points, electronic surveillance, emergency exits and areas needing attention. The written proposal should set out post locations, staffing and rotas, duties and patrol routes, absence cover, manager attendance, emergency contacts, equipment and reporting methods.",
  },
  {
    title: "Compare quotations carefully",
    detail:
      "Compare staff pay, statutory contributions, working hours, relief cover, uniforms, equipment, management, service provision and taxes. An unusually low quote may leave out essential costs.",
  },
  {
    title: "Orient staff and assess performance",
    detail:
      "Give staff written instructions for access control, stock handling, prohibited areas and escalation. Nominate a site representative and review attendance, patrol and incident data monthly. Update instructions when the site, hours or risks change.",
  },
];

const evaluationQuestions = [
  "How often is night-time staff attendance monitored?",
  "What happens if a staff member does not report for duty?",
  "How are patrols and incidents recorded?",
  "How are customer grievances escalated and resolved?",
  "What are the notice, relief-cover and liability provisions?",
];

const faqs = [
  {
    question: "Which security agency is suitable for my property in Thane?",
    answer:
      "Look for a properly licensed agency with suitably trained staff, capable management and a proposal matched to your site requirements. Compare documentation, references and contract terms rather than relying only on rankings.",
  },
  {
    question: "What is the cost of security staff in Thane?",
    answer:
      "Cost depends on the number of staff, working hours, job requirements, equipment, management, statutory contributions and taxes. Request a detailed quotation after a site survey.",
  },
  {
    question: "How can I verify a PSARA licence?",
    answer:
      "Ask for the licence document and check the agency name, licence number, validity period and region of operation. The source brief recommends checking with the official PSARA website or the relevant state regulatory body.",
  },
  {
    question: "How many guards does a housing society need?",
    answer:
      "The number depends on gates, building wings, parking, visitor volume, perimeter size and operating hours. A site survey can help determine the required posts.",
  },
  {
    question: "Can you provide security staff around the clock?",
    answer:
      "The source brief says staff rotations can be arranged for round-the-clock coverage. Confirm shift lengths, handovers, relief cover and night-time management in the proposal.",
  },
  {
    question: "Can electronic surveillance replace security guards?",
    answer:
      "The brief recommends combining both where appropriate. Electronic surveillance can help observe and document situations, while on-site staff control access, patrol and respond in person.",
  },
  {
    question: "Do you provide event security in Thane?",
    answer:
      "The brief describes access control, crowd-flow management and VIP security for events, concerts and exhibitions. Share the venue, date, time and expected attendance so the requirement can be assessed.",
  },
  {
    question: "How quickly can security staff be deployed?",
    answer:
      "Mobilisation depends on the survey, required staff numbers and skills, documentation and orientation. Ask for a firm written mobilisation commitment.",
  },
  {
    question: "What should a security services contract include?",
    answer:
      "Set out posts, staff duties, working hours, costs, statutory contributions, management, relief cover, incident records, liability, notice and termination provisions.",
  },
  {
    question: "How should staff performance be assessed?",
    answer:
      "Review attendance, patrols, access records, incidents and grievance resolution monthly, with additional checks across different shifts where useful.",
  },
];

export default function SecurityServicesInThanePage() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HeroSection
        media={{
          type: "image",
          src: "/images/home/home-hero-bg.webp",
          alt: "Professional security services by Crown Security Agencies",
        }}
        content={{
          title: "Security Services in Thane",
          description:
            "Crown Security Agencies provides security staffing, management and technology for offices, factories, warehouses, housing societies, schools, shopping centres and events in Thane. Start with a site review, define the risks and build a security plan around your property.",
          buttons: [
            { text: "Request a Site Survey", href: "#thane-site-survey", variant: "primary" },
            { text: "Contact Us", href: "/contact-us/", variant: "secondary" },
          ],
        }}
        overlay={{ enabled: true, color: "#101820", opacity: 0.62 }}
        contentPosition="left"
      />

      <section style={sectionStyle}>
        <p style={{ ...paragraphStyle, maxWidth: "900px" }}>
          Choosing a security provider starts with understanding the risks at your
          premises. As a Thane-based company, Crown Security Agencies provides
          staffing together with management and technology. The right arrangement
          should reflect your site layout, operating hours, people movement and
          assets that need protection.
        </p>
        <h2 style={headingStyle}>Security services available in Thane</h2>
        <div style={cardGrid}>
          {serviceTypes.map((item) => (
            <article key={item.title} style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "10px", color: "#171717" }}>
                {item.title}
              </h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ background: "#f7f8fa" }}>
        <div style={sectionStyle}>
          <h2 style={headingStyle}>How to employ a security service in Thane</h2>
          <p style={paragraphStyle}>
            Use these steps to define the requirement, check the agency and agree
            how service quality will be monitored.
          </p>
          <div style={{ display: "grid", gap: "22px" }}>
            {selectionSteps.map((step, index) => (
              <article key={step.title} style={{ display: "grid", gridTemplateColumns: "54px 1fr", gap: "16px" }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "50%",
                    background: "#e5282f",
                    color: "#fff",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 700,
                  }}
                >
                  {index + 1}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.2rem", marginBottom: "8px", color: "#171717" }}>
                    {step.title}
                  </h3>
                  <p style={{ ...paragraphStyle, marginBottom: 0 }}>{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>How to assess a security agency in Thane</h2>
        <p style={paragraphStyle}>
          The most suitable service is one that fits your site and can demonstrate
          its effectiveness. Before appointing an agency, ask:
        </p>
        <ul style={{ paddingLeft: "22px", color: "#4b5563", lineHeight: 1.9 }}>
          {evaluationQuestions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
        <p style={paragraphStyle}>
          Request clear written answers and references from clients with sites
          comparable to yours. This makes it easier to assess the proposed service
          and its contractual terms.
        </p>
      </section>

      <section style={{ background: "#f7f8fa" }}>
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Why work with Crown Security Agencies?</h2>
          <p style={paragraphStyle}>
            The Thane content brief describes the following aspects of Crown
            Security Agencies’ service:
          </p>
          <div style={cardGrid}>
            <article style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>Experience since 1997</h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>
                Crown Security Agencies has been offering security services since 1997.
              </p>
            </article>
            <article style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>PSARA and ISO</h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>
                The brief states that the company is PSARA and ISO accredited and can
                supply current versions of these accreditations.
              </p>
            </article>
            <article style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>Staff deployment</h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>
                Site surveying is followed by a proposal and staff orientation.
              </p>
            </article>
            <article style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>24-hour monitoring</h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>
                The brief describes a 24-hour central control unit using GPS and
                cloud technology to monitor attendance, patrols and incidents.
              </p>
            </article>
            <article style={cardStyle}>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "8px" }}>On-site management</h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>
                Scheduled and ad-hoc night-time surveys and electronic performance
                analysis help identify areas for improvement.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Frequently asked questions</h2>
        <div style={{ display: "grid", gap: "18px" }}>
          {faqs.map((faq) => (
            <article key={faq.question} style={{ borderBottom: "1px solid #e5e7eb", paddingBottom: "16px" }}>
              <h3 style={{ fontSize: "1.08rem", marginBottom: "8px", color: "#171717" }}>
                {faq.question}
              </h3>
              <p style={{ ...paragraphStyle, marginBottom: 0 }}>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <div id="thane-site-survey">
        <LeadForm
          service="Security Services in Thane"
          title="Request a security site survey in Thane"
          intro="Share your property type, number of entry points, working hours and key security concerns. Crown Security Agencies can then assess the site and prepare a proposal."
          idPrefix="thane-security"
        />
      </div>
      <EndCta />
    </>
  );
}
