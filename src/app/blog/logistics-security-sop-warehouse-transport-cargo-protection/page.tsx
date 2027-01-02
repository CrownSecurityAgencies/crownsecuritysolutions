import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://crownsecuritysolutions.com";
const canonicalPath = "/blog/logistics-security-sop-warehouse-transport-cargo-protection/";
const heroImage = "/images/home/services/Logistics Security.webp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Logistics Security SOP: Cargo & Transport Guide | Crown",
  description: "Build a practical logistics security SOP for warehouse dispatch, driver checks, cargo tracking, delivery shortages and monthly security KPIs.",
  keywords: [
    "logistics security SOP",
    "warehouse security SOP",
    "transport security procedures",
    "cargo security checklist",
    "logistics security services",
    "cargo theft prevention",
    "shipment tracking procedure",
  ],
  alternates: { canonical: canonicalPath },
  openGraph: {
    type: "article",
    url: canonicalPath,
    title: "Logistics Security SOP: Cargo & Transport Guide | Crown",
    description: "A practical SOP for shipment approvals, Indian transport documents, truck tracking, shortage response and logistics security KPIs.",
    siteName: "Crown Security Agencies",
    images: [{ url: heroImage, alt: "Logistics security operations for warehouse dispatch and cargo transport" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Logistics Security SOP: Cargo & Transport Guide | Crown",
    description: "A practical SOP for shipment approvals, truck tracking, shortage response and cargo protection.",
    images: [heroImage],
  },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Logistics Security SOP: Best Practices for Warehouse, Transport and Cargo Protection",
  description: "A practical logistics security standard operating procedure covering shipment approvals, Indian transport documents, tracking, shortages, handovers and KPIs.",
  image: `${siteUrl}${heroImage}`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${canonicalPath}` },
  publisher: { "@type": "Organization", name: "Crown Security Agencies", url: siteUrl },
};

const faqItems = [
  { question: "How can a warehouse spot stock losses before a customer complains?", answer: "Carry out rotating cycle counts, including selected high-value products, and compare physical quantities with stock records. Check recent receipts, returns and dispatches before classifying a mismatch as a loss." },
  { question: "Where does warehouse security end and transport security begin?", answer: "Define the transfer point in the contract and operating procedure. A signed handover to the transporter is a useful control, but the parties should also agree who is responsible when a loaded vehicle waits overnight inside the warehouse yard." },
  { question: "Can one control room monitor trips from several warehouses?", answer: "Yes, if each site uses a unique trip prefix, a shared active-trip register and a clear escalation list. Test whether the central operator can reach each site's on-duty supervisor, including at night." },
  { question: "When should a business review its logistics security SOP?", answer: "Review it after a shortage, route or transporter change, new warehouse opening, process change or incident. Also schedule a periodic review so contact details, roles and escalation steps remain current." },
  { question: "When can an external logistics security team help?", answer: "Consider external support when your operation needs additional site coverage, documented checks, supervision or coordinated monitoring for busy routes and overnight trips. Match the scope to the route, site and shift requirements." },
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
const h2Style = { fontSize: "clamp(1.5rem, 3vw, 2rem)", lineHeight: 1.25, color: "#17212b", margin: "0 0 16px" } as const;
const pStyle = { color: "#46515b", fontSize: "1.05rem", lineHeight: 1.85, margin: "0 0 16px" } as const;
const linkStyle = { color: "#9a7412", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 } as const;
const listStyle = { color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24, margin: "12px 0 18px" } as const;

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

export default function LogisticsSecuritySopPage() {
  return (
    <main style={{ background: "#fff", color: "#17212b" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header style={{ background: "#101820", color: "#fff" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(54px, 8vw, 92px) 24px 42px" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>Logistics Security Guide</p>
          <h1 style={{ fontSize: "clamp(2.15rem, 5vw, 3.7rem)", lineHeight: 1.12, maxWidth: 1000, margin: "0 0 22px" }}>Logistics Security SOP: Best Practices for Warehouse, Transport and Cargo Protection</h1>
          <p style={{ color: "#e5e7eb", fontSize: "1.12rem", lineHeight: 1.8, maxWidth: 780, margin: "0 0 22px" }}>A practical procedure for shipment approvals, document checks, truck tracking, delivery shortages and shift handovers.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#e5282f", color: "#fff", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>Discuss logistics security requirements</Link>
        </div>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7", minHeight: 220, overflow: "hidden", borderRadius: "14px 14px 0 0" }}>
            <Image src={heroImage} alt="Logistics security operations supporting warehouse dispatch and cargo transport" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "42px 24px 84px" }}>
        <nav aria-label="Breadcrumb" style={{ color: "#68727c", fontSize: ".92rem", marginBottom: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>{" / "}<Link href="/blog/" style={linkStyle}>Blog</Link>{" / "}<span>Logistics Security SOP</span>
        </nav>

        <p style={pStyle}>Your truck leaves with 100 cartons. At 6 pm, the customer reports that only 98 arrived. Who orders a recount, preserves the GPS record and signs the shortage note?</p>
        <p style={pStyle}>A written <strong>logistics security SOP</strong> gives warehouse, dispatch, transport and security teams a clear answer. Keep the current SOP at the dispatch desk and in the control room. Put shift-wise decision-makers, backups and contact numbers on its first page.</p>
        <p style={pStyle}>Use this procedure alongside our <Link href="/blog/warehouse-security-checklist-cargo-theft-inventory-loss/" style={linkStyle}>warehouse security checklist</Link> for gate checks, driver verification, seals, loading, dispatch and gate passes.</p>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Who approves each stage of a shipment?</h2>
          <p style={pStyle}>Assign one accountable person and one backup to every stage, including night and weekend movements. Record each approval against the trip number, with the date, time, approver's name and reason.</p>
          <ul style={listStyle}>
            <li><strong>Before pickup:</strong> The transport coordinator confirms the booking and checks any proposed driver or vehicle change with the transporter.</li>
            <li><strong>At dispatch:</strong> The warehouse supervisor verifies the physical quantity. The dispatch supervisor checks the documents and authorises release.</li>
            <li><strong>During transit:</strong> The transport coordinator approves routine route deviations. A delivery-address change goes to the operations manager for confirmation with the customer.</li>
            <li><strong>At delivery:</strong> The customer's authorised receiver records the quantity actually received. The operations manager coordinates closure of any shortage or damage case.</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Which shipment documents should the team check in India?</h2>
          <p style={pStyle}>Check the booking, tax document, transport record and packing list together. Ask your accounts team to confirm which GST documents apply to the specific movement; requirements can vary by transaction and circumstances.</p>
          <ArticleImage src="/images/home/services/Gate-Pass and Vehicle Movement Verification (Logistics_Industrial).webp" alt="Gate pass and vehicle movement verification for logistics security" />
          <ul style={listStyle}>
            <li><strong>Tax invoice or delivery challan:</strong> Match the document number and date, customer, delivery address, goods description and quantity. A delivery challan may apply to movements such as goods sent for job work.</li>
            <li><strong>Lorry receipt (LR) or consignment note:</strong> Match the transporter, pickup point, destination and package count with the booking. Keep the LR number available for escalation.</li>
            <li><strong>E-way bill, where required:</strong> Check the relevant invoice or challan reference, vehicle details in Part B and validity. If the vehicle changes, confirm that the required update is completed before movement continues.</li>
            <li><strong>Packing list:</strong> Check the units per carton and identify which cartons belong to each customer. For multi-drop loads, separate the documents for each delivery.</li>
          </ul>
          <p style={pStyle}>For example, an invoice for 1,200 units and an LR for 100 cartons may both be correct when the packing list shows 12 units per carton. If the figures do not reconcile, pause release and ask the responsible accounts or transport contact to correct the relevant record. Retain the original and corrected versions with an audit trail.</p>
          <p style={pStyle}>For current e-way bill guidance, refer to the <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" style={linkStyle}>official e-Way Bill portal</a>.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>How should the control room track a truck in transit?</h2>
          <p style={pStyle}>Give the monitoring operator the trip number, approved route, planned stops, delivery window, transporter duty number and agreed check-in schedule. Define in advance how long the team waits before following up.</p>
          <ArticleImage src="/images/home/services/Cargo Integrity Audits (Logistics Security).webp" alt="Cargo integrity checks supporting secure transport and shipment monitoring" />
          <p style={pStyle}>For example, if a check-in is due at 2 pm and your route-specific grace period is 15 minutes, set the follow-up for 2:15 pm. Check the timestamp of the last GPS update: an old map position is not proof of the truck's current location.</p>
          <p style={pStyle}>If the driver cannot be reached safely, contact the transporter's duty desk. Ask when they last spoke to the driver and whether a breakdown or diversion has been reported. If the transporter cannot account for the vehicle, alert the security manager and transport coordinator immediately and follow the site's escalation plan.</p>
          <p style={pStyle}>At every shift change, hand over each open trip with its last confirmed location, last contact, outstanding concern and next action due. The incoming operator should acknowledge responsibility for the follow-up.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What should the team do when the delivery count is short?</h2>
          <p style={pStyle}>Recount before treating a mismatch as a confirmed loss. Keep the delivery separate from other stock and compare carton numbers with the packing list while the driver and authorised receiver are present. If the vehicle made an earlier stop, ask that receiver to check for a possible delivery mix-up.</p>
          <ol style={listStyle}>
            <li><strong>Record the shortage on the proof of delivery (POD).</strong> Ask the receiver to write the expected and received quantities before signing. Share the signed record with dispatch and the transporter.</li>
            <li><strong>Escalate promptly.</strong> Give the dispatch supervisor and security manager the trip number, LR number, delivery time and missing carton identifiers. Ask the transporter to preserve the relevant GPS history.</li>
            <li><strong>Preserve evidence.</strong> Keep the signed POD, packing list, loading tally, photographs and call log together. Ask the authorised security or IT contact to preserve relevant CCTV footage before routine overwriting. Restrict access to people handling the case.</li>
            <li><strong>Assign an owner and update the customer.</strong> The operations manager should nominate someone to trace the cartons, set the next customer update time and record the resolution or recovery.</li>
          </ol>
          <p style={pStyle}>Do not alter the original POD or overwrite the first record. Add corrections as dated, attributable entries under your document-control process.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What should a logistics security handover include?</h2>
          <p style={pStyle}>A handover should let the next shift continue without repeating calls or losing context. Use one shared trip register and make the status of every active shipment clear.</p>
          <p style={pStyle}>Include the trip number, vehicle and transporter details, last verified location and time, last driver or transporter contact, next expected check-in, open alerts, approvals pending and the name of the person taking over. For example: “Trip 24-118; last GPS update 18:10; transporter contacted 18:15; next follow-up 18:30; operator A handed to operator B.”</p>
          <p style={pStyle}>Keep personal and driver information only in approved systems, with access and retention controlled by company policy.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Which logistics security KPIs should you review monthly?</h2>
          <p style={pStyle}>Review the numbers with dispatch, transport and security together. Compare like-for-like periods and split results by route, transporter, site and shift where the data allows.</p>
          <ul style={listStyle}>
            <li><strong>Documentation compliance:</strong> Deliveries with complete dispatch paperwork and a signed POD, as a percentage of completed deliveries.</li>
            <li><strong>Shortage and damage rate:</strong> Reports per 100 deliveries, separated by route and transporter.</li>
            <li><strong>Check-in reliability:</strong> Missed scheduled check-ins and average time to first follow-up.</li>
            <li><strong>Case management:</strong> Open cases, age of the oldest case and overdue corrective actions.</li>
            <li><strong>Handover quality:</strong> Open trips with a named receiving operator and a recorded next action.</li>
          </ul>
          <p style={pStyle}>If missed calls cluster around shift changes, review the handover register. Assign one supervisor to close the gap and set a date to measure whether the rate improves.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Frequently asked questions</h2>
          {faqItems.map((item) => (
            <div key={item.question} style={{ marginBottom: 22 }}>
              <h3 style={{ color: "#17212b", fontSize: "1.18rem", lineHeight: 1.4, margin: "0 0 8px" }}>{item.question}</h3>
              <p style={pStyle}>{item.answer}</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: 48, padding: 28, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={{ ...h2Style, fontSize: "1.55rem" }}>Need support with logistics security?</h2>
          <p style={pStyle}>Discuss site coverage, documented checks, supervision and monitoring arrangements with <Link href="/services/logistics-security/" style={linkStyle}>Crown Security Agencies' logistics security team</Link>.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#e5282f", color: "#fff", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>Contact Crown Security Agencies</Link>
        </section>
      </div>
    </main>
  );
}
