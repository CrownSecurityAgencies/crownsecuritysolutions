import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";

const siteUrl = "https://crownsecuritysolutions.com";
const path = "/blog/corporate-office-security-risk-assessment/";
const heroImage = "/images/landing/corporate.webp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Corporate Office Security Risk Assessment: Complete Guide",
  description:
    "Learn how to assess office security risks, improve visitor management and access control, review CCTV, plan guard deployment and strengthen emergency readiness.",
  keywords: [
    "corporate office security risk assessment",
    "office security audit",
    "corporate security services",
    "visitor management security",
    "employee access control",
    "office security checklist",
  ],
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    url: path,
    title: "Corporate Office Security Risk Assessment: Complete Guide",
    description:
      "A practical guide for facility managers to identify office security gaps, review access control, plan guard deployment and prepare for emergencies.",
    siteName: "Crown Security Agencies",
    images: [{ url: heroImage, alt: "Corporate office security and facility management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate Office Security Risk Assessment: Complete Guide",
    description:
      "A practical guide for facility managers to identify office security gaps, review access control, plan guard deployment and prepare for emergencies.",
    images: [heroImage],
  },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Corporate Office Security Risk Assessment: A Complete Guide for Facility Managers",
  description:
    "A practical guide to identifying corporate office security vulnerabilities, improving access control, planning guard deployment and reviewing emergency readiness.",
  image: `${siteUrl}${heroImage}`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${path}` },
  publisher: { "@type": "Organization", name: "Crown Security Agencies", url: siteUrl },
};

const sectionStyle = { marginTop: 42 } as const;
const h2Style = {
  fontSize: "clamp(1.55rem, 3vw, 2rem)",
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
    <figure style={{ margin: "28px 0 34px" }}>
      <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 14 }}>
        <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 850px" style={{ objectFit: "cover" }} />
      </div>
      <figcaption style={{ color: "#68727c", fontSize: ".9rem", marginTop: 9 }}>{alt}</figcaption>
    </figure>
  );
}

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{"@type":"Question","name":"What is a corporate office security risk assessment?","acceptedAnswer":{"@type":"Answer","text":"It is a review of your office to find security gaps in people, property and processes. It ends with a prioritised list of recommended actions."}},{"@type":"Question","name":"How often should an office do a security audit?","acceptedAnswer":{"@type":"Answer","text":"Do a full review once a year. Run a quick checklist every quarter, and again after an incident or office move."}},{"@type":"Question","name":"How long does a site assessment take?","acceptedAnswer":{"@type":"Answer","text":"A medium office may take one to two days to review. Large business parks may need more time, depending on their size and complexity."}},{"@type":"Question","name":"What should a security risk report include?","acceptedAnswer":{"@type":"Answer","text":"It should cover entry points, access control, CCTV, guard deployment, emergency plans and a prioritised action list."}},{"@type":"Question","name":"Can small offices benefit from a risk assessment?","acceptedAnswer":{"@type":"Answer","text":"Yes. Smaller offices can also have gaps in access control, visitor handling and emergency readiness. An assessment can identify practical improvements that fit the premises and available budget."}}] };
export default function CorporateOfficeSecurityRiskAssessmentPage() {
  return (
    <main style={{ background: "#fff", color: "#17212b" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <header style={{ background: "#101820", color: "#fff" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(54px, 8vw, 92px) 24px 42px" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>
            Facility Management Guide
          </p>
          <h1 style={{ fontSize: "clamp(2.15rem, 5vw, 3.7rem)", lineHeight: 1.12, maxWidth: 950, margin: "0 0 22px" }}>
            Corporate Office Security Risk Assessment: A Complete Guide for Facility Managers
          </h1>
          <p style={{ color: "#e5e7eb", fontSize: "1.12rem", lineHeight: 1.8, maxWidth: 780, margin: 0 }}>
            Find weak spots in your building, people and daily processes before they become security incidents.
          </p>
        </div>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px 0" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7", minHeight: 220, overflow: "hidden", borderRadius: "14px 14px 0 0" }}>
            <Image src={heroImage} alt="Corporate office premises and security planning" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "42px 24px 84px" }}>
        <nav aria-label="Breadcrumb" style={{ color: "#68727c", fontSize: ".92rem", marginBottom: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>{" / "}
          <Link href="/blog/" style={linkStyle}>Blog</Link>{" / "}
          <span>Corporate Office Security Risk Assessment</span>
        </nav>

        <p style={pStyle}>
          If you manage an office, you already know one thing: security problems rarely arrive with a warning. A <strong>corporate office security risk assessment</strong> helps you find weak spots before theft, a failed fire drill or an unwanted visitor exposes them.
        </p>
        <p style={pStyle}>This guide gives you clear steps you can follow today. Read on to learn how to review your premises, people and security processes.</p>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What Is a Corporate Office Security Risk Assessment?</h2>
          <p style={pStyle}>A corporate office security risk assessment is a practical review of your building, your people and the way your team works.</p>
          <p style={pStyle}>It shows where someone could enter without permission, steal property or cause harm. It also helps you understand how well your team would respond in an emergency.</p>
          <p style={pStyle}>The outcome should be a clear report. It records the risks, ranks their importance and recommends where to begin. This gives facility managers a practical action plan and a more realistic basis for budgeting.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>How to Identify Security Vulnerabilities Before They Become Problems</h2>
          <ArticleImage src="/images/landing/corporate.webp" alt="Corporate premises being reviewed for security vulnerabilities" />
          <p style={pStyle}>Start with a careful walk around your site. Look at it as a stranger who has never been inside would. Begin at the main gate and move towards reception, work areas, parking and restricted rooms. Note every unsecured door, blind corner and poorly lit area.</p>
          <p style={pStyle}>After that, talk to your staff. Ask where they feel unsafe. Receptionists, maintenance teams and night supervisors may notice problems that formal reports miss.</p>
          <p style={pStyle}>Finally, compare their feedback with your incident records. Patterns often become clear when you review both together. If your premises include warehouses, loading bays or plant areas, review the specific requirements of <Link href="/services/industrial-security" style={linkStyle}>industrial security</Link> as well.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Visitor Management Security and Employee Access Control</h2>
          <ArticleImage src="/images/home/services/Access Control Management.webp" alt="Access control systems for employee and visitor entry management" />
          <p style={pStyle}>Many offices lose control at the front desk. A visitor signs a register, receives a pass and then moves around without clear limits. Strong <strong>visitor management security</strong> uses identity checks, visible passes and host confirmation for every guest.</p>
          <p style={pStyle}><strong>Employee access control</strong> is just as important. Each person should enter only the floors and areas required for their role. When someone leaves the company or changes responsibilities, their access permissions should be updated promptly.</p>
          <p style={pStyle}>For vendors, contractors and deliveries, use a documented <Link href="/services/gate-pass-and-vehicle-movement-verification-logistics-industrial" style={linkStyle}>gate-pass and vehicle movement verification process</Link>. You can also explore Crown Security Agencies' <Link href="/services/access-control-management" style={linkStyle}>access control management service</Link>.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Parking, Reception and Entry Point Security: Check the Places People Forget</h2>
          <p style={pStyle}>Parking areas often hide security gaps. Poor lighting and unmonitored basements can invite trouble. Check vehicle entry records and make sure guards know how to handle unknown vehicles.</p>
          <p style={pStyle}>The reception area is your first line of defence. A trained guard there helps maintain a consistent visitor process and sets the tone for the whole building.</p>
          <p style={pStyle}>Every side door and fire exit also needs suitable access controls, alarms or regular checks. A planned <Link href="/services/perimeter-patrolling-ppe-compliance-industrial-security" style={linkStyle}>perimeter patrolling service</Link> can help monitor boundary areas and less-used access points.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>CCTV Surveillance and Emergency Response: Watching Is Not Enough</h2>
          <ArticleImage src="/images/home/services/CCTV_Monitoring.webp" alt="CCTV surveillance used to monitor office entrances and common areas" />
          <p style={pStyle}>Cameras alone do not stop incidents. Check whether cameras cover entrances, parking areas and corridors without blind spots. Confirm who reviews the footage, especially outside normal office hours, and how incidents are escalated.</p>
          <p style={pStyle}>Emergency response needs the same attention. Ask how your team reacts to an alarm. Review evacuation routes and test your fire drill. Record the results and make sure follow-up actions are completed.</p>
          <p style={pStyle}>Where required, <Link href="/services/fire-safety-emergency-drill-support" style={linkStyle}>fire safety and emergency drill support</Link> can help strengthen preparedness and clarify responsibilities.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Guard Deployment Planning That Matches Your Real Risks</h2>
          <ArticleImage src="/images/home/services/Perimeter_Patrolling.webp" alt="Security personnel carrying out a planned perimeter patrol" />
          <p style={pStyle}>Many offices keep guards at the same posts year after year. This may waste resources if the site's risks or operating hours have changed. Good <strong>guard deployment planning</strong> places people where risks are highest and when coverage is most important.</p>
          <p style={pStyle}>Some sites need additional support at the gate during the morning rush. Others may need a roving patrol after midnight. Review shifts against incident records, operating hours and site activity, then adjust the deployment plan.</p>
          <p style={pStyle}>Well-trained <strong>office security guards</strong> make a difference. Ask your provider about background checks, medical fitness, role-specific training, supervision and compliance with applicable licensing and regulatory requirements.</p>
          <p style={pStyle}>For larger campuses, <Link href="/services/corporate-park-security" style={linkStyle}>corporate park security</Link> may need additional planning for multiple tenants, shared parking and high visitor movement.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>A Simple Office Security Audit Checklist</h2>
          <p style={pStyle}>A regular <strong>office security audit</strong> keeps your plan up to date. Use these checks every quarter:</p>
          <ul style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Are all entry and exit points covered and logged?</li>
            <li>Do visitors carry photo passes and return them on exit?</li>
            <li>Are staff access permissions reviewed regularly?</li>
            <li>Do cameras record clearly, day and night?</li>
            <li>Is your latest fire drill documented?</li>
            <li>Do guards know the escalation steps for different incidents?</li>
            <li>Are parking and perimeter lights working?</li>
          </ul>
          <p style={pStyle}>Score each answer honestly. Add every “no” to your priority list, assign an owner and set a completion date.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>How to Select a Corporate Security Partner You Can Trust</h2>
          <p style={pStyle}>Choosing a partner is an important part of your <strong>corporate office security risk assessment</strong>. Start with legal and compliance requirements. Ask the agency to provide relevant licence and registration documents and explain its staff verification, training and supervision processes.</p>
          <p style={pStyle}>Then look at service quality. Ask about surprise site inspections, attendance records, incident reporting and client references. Larger campuses and multi-tenant properties may need a more detailed operating plan.</p>
          <p style={pStyle}>Crown Security Agencies works across seven states and has experience supporting more than 200 operational sites. Discuss your premises and review the relevant <Link href="/services/" style={linkStyle}>corporate security services</Link> before deciding on the scope.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Transparent Pricing, No Hidden Costs</h2>
          <p style={pStyle}>Security costs depend on your site size, number of guards, shift hours, supervision needs and technology requirements. A clear proposal should explain the recommended manpower, duties and services.</p>
          <p style={pStyle}>After a site survey, ask for a written proposal that lists manpower, supervision and tools separately. Compare the scope and service commitments, not only the headline price. This helps you understand what is included and plan your budget.</p>
        </section>

        <section style={{ ...sectionStyle, padding: 28, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={h2Style}>Are You Ready to Find Your Office Security Gaps?</h2>
          <p style={pStyle}>Every office has weak spots. The question is whether you find them first. A structured review can help you understand your building, your people and your risks.</p>
          <p style={pStyle}>Book a site security review with <Link href="/contact-us/" style={linkStyle}>Crown Security Agencies</Link> to discuss your premises and operational requirements.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Discuss Your Security Requirements</Link>
          {WHATSAPP_NUMBER && <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginLeft: 12, marginTop: 10, background: "#168b52", color: "#fff", padding: "13px 22px", borderRadius: 7, fontWeight: 700, textDecoration: "none" }}>Chat on WhatsApp</a>}
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          <div style={{ borderTop: "1px solid #e5e7eb" }}>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>What is a corporate office security risk assessment?</h3>
            <p style={pStyle}>It is a review of your office to find security gaps in people, property and processes. It ends with a prioritised list of recommended actions.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>How often should an office do a security audit?</h3>
            <p style={pStyle}>Do a full review once a year. Run a quick checklist every quarter, and again after an incident or office move.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>How long does a site assessment take?</h3>
            <p style={pStyle}>A medium office may take one to two days to review. Large business parks may need more time, depending on their size and complexity.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>What should a security risk report include?</h3>
            <p style={pStyle}>It should cover entry points, access control, CCTV, guard deployment, emergency plans and a prioritised action list.</p>
            <h3 style={{ fontSize: "1.12rem", margin: "22px 0 8px" }}>Can small offices benefit from a risk assessment?</h3>
            <p style={pStyle}>Yes. Smaller offices can also have gaps in access control, visitor handling and emergency readiness. An assessment can identify practical improvements that fit the premises and available budget.</p>
          </div>
        </section>

        <div style={{ marginTop: 54, paddingTop: 24, borderTop: "1px solid #e5e7eb", color: "#68727c" }}>
          <Link href="/blog/" style={linkStyle}>← Back to all security articles</Link>
        </div>
      </div>
    </main>
  );
}
