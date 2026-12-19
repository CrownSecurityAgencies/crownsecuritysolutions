import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";

const siteUrl = "https://crownsecuritysolutions.com";
const canonicalPath = "/blog/industrial-security-checklist-factories/";
const heroImage = "/images/services/Industrial Security/1.webp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Stop Factory Theft: 15 Checks | Crown Security Agencies",
  description:
    "Protect stock, people and production. Use Crown Security Agencies’ 15-point industrial security checklist for gate checks, patrols, theft prevention and fire safety.",
  keywords: [
    "industrial security checklist",
    "factory security checklist",
    "industrial security services",
    "factory security guards",
    "manufacturing plant security",
    "factory theft prevention",
    "gate pass verification",
    "industrial perimeter security",
  ],
  alternates: { canonical: canonicalPath },
  openGraph: {
    type: "article",
    url: canonicalPath,
    title: "Stop Factory Theft: 15 Checks | Crown Security Agencies",
    description:
      "A practical 15-point factory security checklist covering perimeter protection, access control, gate-pass checks, theft prevention, night patrols and fire safety.",
    siteName: "Crown Security Agencies",
    images: [{ url: heroImage, alt: "Industrial security personnel monitoring a factory facility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stop Factory Theft: 15 Checks | Crown Security Agencies",
    description:
      "Protect your factory from avoidable losses. Explore 15 practical security checks from Crown Security Agencies.",
    images: [heroImage],
  },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Industrial Security Checklist for Factories: 15 Essential Measures to Prevent Theft and Safety Risks",
  description:
    "A practical checklist for factory managers covering perimeter security, access control, material movement, theft prevention, night patrols and fire safety.",
  image: `${siteUrl}${heroImage}`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${canonicalPath}` },
  publisher: { "@type": "Organization", name: "Crown Security Agencies", url: siteUrl },
};

const faqItems = [
  {
    question: "What should an industrial security checklist include?",
    answer:
      "It should cover the site boundary, gate checks, employee and visitor verification, goods movement, theft controls, night patrols, fire safety and PPE compliance.",
  },
  {
    question: "How often should a factory review its security?",
    answer:
      "Carry out routine checks throughout the month, complete a documented review at least monthly, and conduct a broader risk review annually and after any significant incident.",
  },
  {
    question: "How can a factory prevent theft and pilferage?",
    answer:
      "Match gate passes to goods, verify vehicles at entry and exit, monitor stores and loading areas with CCTV, reconcile stock regularly and use fair, documented exit checks.",
  },
  {
    question: "How many security guards does a factory need?",
    answer:
      "The number depends on the facility layout, number of gates, operating shifts, vehicle movement and risk areas. A site survey helps determine suitable coverage.",
  },
  {
    question: "Why hire industrial security services instead of managing security in-house?",
    answer:
      "A professional industrial security team can provide trained personnel, supervision, documented patrols and incident reporting. The scope should be matched to the site's actual risks and responsibilities.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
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

export default function IndustrialSecurityChecklistFactoriesPage() {
  return (
    <main style={{ background: "#fff", color: "#17212b" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header style={{ background: "#101820", color: "#fff" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(54px, 8vw, 92px) 24px 42px" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>
            Industrial Security Guide
          </p>
          <h1 style={{ fontSize: "clamp(2.15rem, 5vw, 3.7rem)", lineHeight: 1.12, maxWidth: 1000, margin: "0 0 22px" }}>
            Industrial Security Checklist for Factories: 15 Essential Measures to Prevent Theft and Safety Risks
          </h1>
          <p style={{ color: "#e5e7eb", fontSize: "1.12rem", lineHeight: 1.8, maxWidth: 780, margin: 0 }}>
            Fifteen practical checks to help factory and facility managers spot security gaps before they lead to losses or incidents.
          </p>
        </div>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7", minHeight: 220, overflow: "hidden", borderRadius: "14px 14px 0 0" }}>
            <Image src={heroImage} alt="Industrial security personnel supporting factory operations" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "42px 24px 84px" }}>
        <nav aria-label="Breadcrumb" style={{ color: "#68727c", fontSize: ".92rem", marginBottom: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>{" / "}
          <Link href="/blog/" style={linkStyle}>Blog</Link>{" / "}
          <span>Industrial Security Checklist for Factories</span>
        </nav>

        <p style={pStyle}>Most losses do not come from large burglaries. They come from small gaps: an unchecked gate pass, an unlit corner or stock that slowly goes missing.</p>
        <p style={pStyle}>A good <strong>industrial security checklist</strong> helps you find these gaps early. Use the 15 checks below to review your factory's boundary, gates, people, goods, patrols and safety arrangements.</p>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What Is an Industrial Security Checklist?</h2>
          <p style={pStyle}>An industrial security checklist is a short list of routine checks for a plant. It covers the boundary, entry points, people, material movement, night patrols and fire safety. Record each check, assign an owner to fix any issue and repeat the review regularly.</p>
          <p style={pStyle}>For a wider view of site protection, see our guide to <Link href="/services/industrial-security" style={linkStyle}>industrial security services for factories and plants</Link>.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Perimeter Security and Restricted Area Access: Start at the Boundary</h2>\n          <ArticleImage src="/images/services/Perimeter_Patrolling/1.webp" alt="Security guard conducting a perimeter patrol around an industrial facility" />
          <p style={pStyle}>Your first line of defence is the edge of your plant. Regular <Link href="/services/perimeter-patrolling-ppe-compliance-industrial-security" style={linkStyle}>perimeter patrolling and PPE compliance</Link> helps keep boundary checks consistent.</p>
          <ol style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Check walls, fences and boundary lights every week. Arrange prompt repairs when you find damage or failed lighting.</li>
            <li>Keep the number of active gates manageable. Every open entry point needs suitable monitoring.</li>
            <li>Secure restricted areas such as stores, control rooms and chemical zones. Allow access only to authorised people and keep a record of approvals.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Who Is Walking In? Verify Employees, Contractors and Visitors</h2>
          <p style={pStyle}>Clear <Link href="/services/access-control-management" style={linkStyle}>access control management</Link> helps staff identify who is authorised to enter and where they may go.</p>
          <ol start={4} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Issue each employee a photo ID card and ask gate staff to follow a consistent identity-check process.</li>
            <li>Collect contractor worker details before work begins. Verify each person against the approved list and site requirements.</li>
            <li>Give visitors a pass, record whom they are meeting and collect the pass when they leave.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Material Movement and Gate Pass Verification</h2>\n          <ArticleImage src="/images/services/Industrial Security/2.webp" alt="Industrial security team overseeing factory entry and material movement" />
          <p style={pStyle}>Goods move throughout the day, so dispatch and receipt checks need a clear process. Use documented <Link href="/services/gate-pass-and-vehicle-movement-verification-logistics-industrial" style={linkStyle}>gate-pass and vehicle movement verification</Link> to help prevent errors and unauthorised movement.</p>
          <ol start={7} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Match each gate pass with the goods, quantity and vehicle details before release.</li>
            <li>Verify vehicles at entry and exit, including vehicles reported as empty, in line with site policy.</li>
            <li>Record seal numbers, vehicle registration numbers and relevant dispatch or receipt references.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>A Factory Security Checklist for Theft and Pilferage</h2>\n          <ArticleImage src="/images/services/CCTV_Monitoring/2.webp" alt="CCTV surveillance equipment supporting factory theft prevention and monitoring" />
          <p style={pStyle}>Pilferage means small losses that can add up over time. A practical <strong>factory security checklist</strong> should include routine stock and exit controls.</p>
          <ol start={10} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Use documented, consistently applied exit checks in line with company policy and applicable law. Communicate the process clearly to employees.</li>
            <li>Place and maintain CCTV coverage in appropriate areas such as stores, scrap yards and loading bays. Review camera coverage and access to recordings.</li>
            <li>Reconcile stock regularly and investigate discrepancies promptly rather than waiting until year-end.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Night Shift Security and Patrolling</h2>
          <p style={pStyle}>Risks can be harder to spot after dark, when fewer people are on site. A documented patrol routine helps supervisors confirm that important areas are being checked.</p>
          <ol start={13} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Set patrol routes and checkpoints. Ask guards to record each round, note exceptions and report hazards or suspicious activity.</li>
          </ol>
          <p style={pStyle}>Keep lighting operational around stores and loading bays. Give lone workers a clear way to contact a supervisor or request assistance. Review the patrol plan when site operations or risk areas change.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Fire Safety and PPE Compliance at the Gate</h2>\n          <ArticleImage src="/images/services/Fire_Safety/1.webp" alt="Fire safety equipment and emergency preparedness at an industrial site" />
          <p style={pStyle}>Security and safety work best together. Make sure guards understand their role in raising alarms and supporting the site's emergency plan.</p>
          <ol start={14} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Check that fire extinguishers, alarms and emergency routes are inspected and maintained by the responsible safety team. Brief guards on assembly points and evacuation procedures, and practise drills as required by your site plan.</li>
            <li>Check required PPE at the entry to production areas. Remind workers about helmets, safety shoes, gloves and other equipment specified for the task.</li>
          </ol>
          <p style={pStyle}>Where additional planning is needed, review <Link href="/services/fire-safety-emergency-drill-support" style={linkStyle}>fire safety and emergency drill support</Link> for your premises.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>How Industrial Security Services Make Your Plant Safer</h2>
          <p style={pStyle}>A checklist works only when someone follows it and records what needs attention. Many plants use <strong>industrial security services</strong> to establish a consistent routine for gate checks, vehicle logs, patrols and incident reporting.</p>
          <p style={pStyle}>A trained <strong>factory security guard</strong> should understand the site's entry rules, escalation process and safety procedures. The deployment plan should reflect actual risks, operating hours and the layout of the plant.</p>
          <p style={pStyle}>Crown Security Agencies has its head office in Thane and has served industrial and corporate sites since 1997. The agency states that its guards are police-verified and trained for their assigned duties. Discuss your site requirements and verify the scope, supervision and compliance documents during the assessment.</p>
          <p style={pStyle}>For another perspective on evaluating a provider, read <Link href="/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/" style={linkStyle}>how to choose the best security agency for your factory or industrial facility</Link>.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Transparent Pricing That Fits Your Plant</h2>
          <p style={pStyle}>Costs depend on site size, number of guards, shift hours, supervision and any technology or specialist support required. Ask for a written proposal after a site visit. It should explain the recommended deployment and what is included, so you can compare options clearly.</p>
        </section>

        <section style={{ ...sectionStyle, padding: 28, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={h2Style}>See Where Your Plant Stands</h2>
          <p style={pStyle}>Every plant has gaps. The goal is to find them before they lead to a loss or incident. Book a site security review with Crown Security Agencies to walk through your requirements and discuss a practical plan.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Request a Site Security Review</Link>
          {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginLeft: 12, marginTop: 10, background: "#168b52", color: "#fff", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Chat on WhatsApp</a>}
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          <div style={{ borderTop: "1px solid #e5e7eb" }}>
            {faqItems.map((item) => (
              <div key={item.question} style={{ borderBottom: "1px solid #e5e7eb", padding: "18px 0 4px" }}>
                <h3 style={{ fontSize: "1.12rem", margin: "0 0 8px" }}>{item.question}</h3>
                <p style={pStyle}>{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ marginTop: 54, paddingTop: 24, borderTop: "1px solid #e5e7eb", color: "#68727c" }}>
          <Link href="/blog/" style={linkStyle}>← Back to all security articles</Link>
        </div>
      </div>
    </main>
  );
}
