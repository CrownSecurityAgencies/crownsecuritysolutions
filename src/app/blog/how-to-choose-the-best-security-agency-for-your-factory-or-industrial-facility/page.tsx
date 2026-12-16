import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";

const siteUrl = "https://crownsecuritysolutions.com";
const canonicalPath = "/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/";
const heroImage = "/images/services/updated/service-02.jpg";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "How to Choose the Best Security Agency for Your Factory",
  description:
    "Learn how to choose a factory security agency. Check industrial experience, PSARA licence, guard training, site surveys, shift planning and reporting.",
  keywords: [
    "best security agency for factory",
    "factory security services",
    "industrial security agency",
    "security agency for manufacturing units",
    "industrial security services",
    "factory security guards",
  ],
  alternates: { canonical: canonicalPath },
  openGraph: {
    type: "article",
    url: canonicalPath,
    title: "How to Choose the Best Security Agency for Your Factory",
    description:
      "A practical guide to checking industrial experience, PSARA compliance, guard training, site surveys, shift planning and reporting before choosing a factory security agency.",
    siteName: "Crown Security Agencies",
    images: [{ url: heroImage, alt: "Industrial security at a factory facility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Choose the Best Security Agency for Your Factory",
    description:
      "What to check before choosing a security agency for your factory or industrial facility.",
    images: [heroImage],
  },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Choose the Best Security Agency for Your Factory or Industrial Facility",
  description:
    "A practical guide for factory and facility managers to evaluate industrial security agencies, compliance, guard training, site surveys and deployment plans.",
  image: `${siteUrl}${heroImage}`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${canonicalPath}` },
  publisher: { "@type": "Organization", name: "Crown Security Agencies", url: siteUrl },
};

const sectionStyle = { marginTop: 40 } as const;
const h2Style = {
  fontSize: "clamp(1.5rem, 3vw, 2rem)",
  lineHeight: 1.25,
  color: "#17212b",
  margin: "0 0 16px",
} as const;
const pStyle = {
  color: "#46515b",
  fontSize: "1.05rem",
  lineHeight: 1.85,
  margin: "0 0 16px",
} as const;
const linkStyle = {
  color: "#9a7412",
  fontWeight: 700,
  textDecoration: "underline",
  textUnderlineOffset: 3,
} as const;

function ArticleImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure style={{ margin: "26px 0 32px" }}>
      <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 14 }}>
        <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 850px" style={{ objectFit: "cover" }} />
      </div>
      <figcaption style={{ color: "#68727c", fontSize: ".9rem", marginTop: 9 }}>{alt}</figcaption>
    </figure>
  );
}

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"@type":"Question","name":"How do I choose the best security agency for my factory?","acceptedAnswer":{"@type":"Answer","text":"Check the PSARA licence, industrial experience, guard training, supervision method and reporting. Then ask for a site survey before you decide."}},{"@type":"Question","name":"What licence should a security agency have in India?","acceptedAnswer":{"@type":"Answer","text":"A private security agency must hold a valid PSARA licence for the relevant state or states in which it operates. Also review applicable PF, ESIC and state labour compliance records."}},{"@type":"Question","name":"How many guards does a factory need?","acceptedAnswer":{"@type":"Answer","text":"It depends on your facility size, gates, shifts and risk areas. A site survey helps determine the right deployment."}},{"@type":"Question","name":"What is the difference between factory security and normal security?","acceptedAnswer":{"@type":"Answer","text":"Factory security covers vehicle checks, gate passes, fire safety, PPE rules and night patrols. The plan must account for industrial processes and site-specific risks."}},{"@type":"Question","name":"Can one agency manage security at several plants?","acceptedAnswer":{"@type":"Answer","text":"Yes, if it has the operational capacity, supervisors and regional coverage to manage each site consistently. Ask for details of its service locations and supervision structure."}}] };
export default function BestFactorySecurityAgencyPage() {
  return (
    <main style={{ background: "#fff", color: "#17212b" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <header style={{ background: "#101820", color: "#fff" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(54px, 8vw, 92px) 24px 42px" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>
            Industrial Security Guide
          </p>
          <h1 style={{ fontSize: "clamp(2.15rem, 5vw, 3.7rem)", lineHeight: 1.12, maxWidth: 980, margin: "0 0 22px" }}>
            How to Choose the Best Security Agency for Your Factory or Industrial Facility
          </h1>
          <p style={{ color: "#e5e7eb", fontSize: "1.12rem", lineHeight: 1.8, maxWidth: 780, margin: 0 }}>
            A practical checklist for protecting your people, stock and production schedule.
          </p>
        </div>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7", minHeight: 220, overflow: "hidden", borderRadius: "14px 14px 0 0" }}>
            <Image src={heroImage} alt="Industrial security services for a factory facility" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "42px 24px 84px" }}>
        <nav aria-label="Breadcrumb" style={{ color: "#68727c", fontSize: ".92rem", marginBottom: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>{" / "}
          <Link href="/blog/" style={linkStyle}>Blog</Link>{" / "}
          <span>Choosing a Factory Security Agency</span>
        </nav>

        <p style={pStyle}>A factory never really sleeps. Machines run, trucks come and go, and shifts change at odd hours. Choosing the right security agency for factory sites protects more than your gate. It protects your stock, your people and your production schedule.</p>
        <p style={pStyle}>This guide shows you what to check before you sign anything. Use these points to compare agencies and find a security partner that understands industrial operations.</p>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What Makes a Good Security Agency for Factory Sites?</h2>
          <p style={pStyle}>Good industrial security agencies should have relevant industry experience, a valid PSARA licence, and personnel who are police-verified and trained. They should also follow clear monitoring, supervision and reporting procedures.</p>
          <p style={pStyle}>Crucially, a good agency will carry out a site survey rather than simply trying to sell you a standard package. Avoid agencies that cannot demonstrate these basics.</p>
          <p style={pStyle}>Start by reviewing the agency's <Link href="/services/industrial-security" style={linkStyle}>industrial security services</Link> and the types of facilities it supports.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Why Industrial Experience Matters More Than a Big Name</h2>
          <ArticleImage src="/images/services/updated/service-02.jpg" alt="Security personnel supporting industrial and factory operations" />
          <p style={pStyle}>Guarding a mall is very different from guarding a plant. Factories have heavy vehicles, hazardous areas, night shifts and strict safety rules.</p>
          <p style={pStyle}>An experienced industrial security company understands this environment. Its guards should know gate-pass checks, fire risks and PPE rules. They should also know how to deal with contractors and drivers who come and go throughout the day. Ask for proof of similar assignments.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Licence and Statutory Compliance You Must Verify</h2>
          <p style={pStyle}>Legal gaps can become your problem. Ask to see the agency's PSARA licence first. Then check the applicable PF and ESIC records for the guards deployed at your site.</p>
          <p style={pStyle}>Some agencies cut corners to quote a lower price. However, unpaid dues and missing records can create compliance risks for you as the principal employer. Compliance is not just paperwork; it is part of protecting your business.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Guard Training, Verification and Supervision: Who Really Watches Your Gate?</h2>
          <p style={pStyle}>A guard is only as effective as his training. Ask how the agency screens people before deployment. The basics include police verification, medical fitness and training appropriate to the role and applicable PSARA requirements.</p>
          <p style={pStyle}>Supervision matters just as much. Guards perform better when someone checks on them. Look for field officers, surprise night visits, digital attendance and a clear escalation process. Ask how supervisors record visits and report issues to your facility team.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Site Survey and Risk Assessment: The Step Good Agencies Never Skip</h2>
          <ArticleImage src="/images/services/Perimeter_Patrolling/1.webp" alt="Security patrol and perimeter review at an industrial facility" />
          <p style={pStyle}>Every plant is different. A proper survey looks at your boundary wall, gates, loading bays, store rooms and blind spots. It also reviews CCTV coverage and emergency exits.</p>
          <p style={pStyle}>Agencies that quote without visiting your site are guessing. The best <strong>factory security services</strong> begin with a walk-through and a written risk list. You then get a plan that fits your actual needs.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Manpower Deployment and Shift Planning That Fits Your Plant</h2>
          <p style={pStyle}>Too few guards leave gaps. Too many guards waste money. The answer is smart planning.</p>
          <p style={pStyle}>A <strong>security agency for manufacturing units</strong> should match guards to your shifts, truck timings and high-risk zones. For example, your main gate may need two guards during dispatch hours, while the perimeter may need only one patrol at night.</p>
          <p style={pStyle}>Ask how the agency handles leave, absent guards and shift handovers. Good planning means your gate is never left without the required coverage.</p>
          <p style={pStyle}>For boundary checks and industrial safety monitoring, review the scope of <Link href="/services/perimeter-patrolling-ppe-compliance-industrial-security" style={linkStyle}>perimeter patrolling and PPE compliance</Link>.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Gate-Pass Checks, Vehicle Movement and Fire Safety</h2>
          <p style={pStyle}>Factories handle a steady flow of raw materials, finished goods, contractors and transport vehicles. A documented <Link href="/services/gate-pass-and-vehicle-movement-verification-logistics-industrial" style={linkStyle}>gate-pass and vehicle movement verification process</Link> helps teams check entries, exits and shipment details consistently.</p>
          <p style={pStyle}>Your security plan should also clarify how guards raise fire alarms, support evacuation procedures and coordinate with the site's safety team. Explore <Link href="/services/fire-safety-emergency-drill-support" style={linkStyle}>fire safety and emergency drill support</Link> as part of your site's preparedness plan.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Reporting, Audits and Incident Management</h2>
          <p style={pStyle}>You should never have to chase your security team for news. Ask what reports you will receive and how often. Daily logs, monthly summaries and quick incident alerts are a good starting point.</p>
          <p style={pStyle}>Audits keep standards high. Ask whether the agency runs regular site inspections and surprise checks. Also ask how it handles an incident, from the first response to the final report. A clear process shows operational maturity.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Questions to Ask Before Signing a Contract</h2>
          <p style={pStyle}>Use these questions in your next meeting:</p>
          <ul style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Do you hold a valid PSARA licence, and can I see it?</li>
            <li>Have you guarded a similar plant before?</li>
            <li>How do you verify and train your guards?</li>
            <li>Who supervises the guards, and how often?</li>
            <li>How do you replace an absent guard?</li>
            <li>What reports will I receive?</li>
            <li>What is included in the price, and what costs extra?</li>
            <li>Can I speak to a current client?</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Transparent Price, No Hidden Costs</h2>
          <p style={pStyle}>Price depends on your site size, guard count, shift hours and technology. Ask for a written proposal after the site survey. It should list manpower, supervision and tools, so you can see what you are paying for.</p>
          <p style={pStyle}>Choosing a professional security agency in India becomes easier when the answers are clear and honest. A good partner should welcome tough questions.</p>
          <p style={pStyle}>The best security agency for factory operations is the one that keeps your plant safe on every shift, not only on the first day.</p>
        </section>

        <section style={{ ...sectionStyle, padding: 28, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={h2Style}>Talk to Crown Security Agencies About Your Plant</h2>
          <p style={pStyle}>Every factory has its own risks. A short conversation can show you where yours are. Book a site security review with <Link href="/contact-us/" style={linkStyle}>Crown Security Agencies</Link> and get clear answers about your gates, guards and shifts.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Discuss Your Factory Security Requirements</Link>
          {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginLeft: 12, marginTop: 10, background: "#168b52", color: "#fff", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Chat on WhatsApp</a>}
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          <div style={{ borderTop: "1px solid #e5e7eb" }}>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>How do I choose the best security agency for my factory?</h3>
            <p style={pStyle}>Check the PSARA licence, industrial experience, guard training, supervision method and reporting. Then ask for a site survey before you decide.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>What licence should a security agency have in India?</h3>
            <p style={pStyle}>A private security agency must hold a valid PSARA licence for the relevant state or states in which it operates. Also review applicable PF, ESIC and state labour compliance records.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>How many guards does a factory need?</h3>
            <p style={pStyle}>It depends on your facility size, gates, shifts and risk areas. A site survey helps determine the right deployment.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>What is the difference between factory security and normal security?</h3>
            <p style={pStyle}>Factory security covers vehicle checks, gate passes, fire safety, PPE rules and night patrols. The plan must account for industrial processes and site-specific risks.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>Can one agency manage security at several plants?</h3>
            <p style={pStyle}>Yes, if it has the operational capacity, supervisors and regional coverage to manage each site consistently. Ask for details of its service locations and supervision structure.</p>
          </div>
        </section>

        <div style={{ marginTop: 54, paddingTop: 24, borderTop: "1px solid #e5e7eb", color: "#68727c" }}>
          <Link href="/blog/" style={linkStyle}>← Back to all security articles</Link>
        </div>
      </div>
    </main>
  );
}
