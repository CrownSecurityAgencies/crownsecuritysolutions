import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Security Industry Blog & Safety Tips | Crown Security Agencies",
  description:
    "Read security insights, guard management tips and safety guidance from Crown Security Agencies, India's PSARA-licensed partner since 1997.",
  keywords: ["security blog", "office security guides", "corporate security", "security risk assessment"],
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    title: "Security Industry Blog & Safety Tips | Crown Security Agencies",
    description:
      "Read security insights, guard management tips and safety guidance from Crown Security Agencies, India's PSARA-licensed partner since 1997.",
    url: "/blog/",
    images: [{ url: "/images/landing/corporate.webp", alt: "Corporate office security" }],
  },
  robots: { index: true, follow: true },
};

export default function BlogPage() {
  return (
    <main style={{ color: "#17212b", background: "#fff" }}>
      <header style={{ background: "linear-gradient(115deg, #101820 0%, #263746 100%)", color: "#fff", padding: "clamp(72px, 10vw, 124px) 24px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 14px" }}>Crown Security Agencies</p>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)", lineHeight: 1.08, maxWidth: 850, margin: "0 0 20px" }}>Security Insights, Articles & Practical Guides</h1>
          <p style={{ fontSize: "1.15rem", lineHeight: 1.8, maxWidth: 760, color: "#e5e7eb", margin: 0 }}>
            Explore useful guidance to help facility managers and businesses assess risks, strengthen security processes and make informed decisions.
          </p>
        </div>
      </header>

      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "64px 24px 82px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 18, flexWrap: "wrap", marginBottom: 28 }}>
          <div>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.2, margin: "0 0 8px" }}>Featured article</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", margin: 0 }}>Latest security guide</h2>
          </div>
          <span style={{ color: "#68727c" }}>Facility Management</span>
        </div>

        <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 34px rgba(16,24,32,.07)" }}>
          <Link href="/blog/corporate-office-security-risk-assessment/" aria-label="Read Corporate Office Security Risk Assessment guide" style={{ display: "block", position: "relative", minHeight: 280 }}>
            <Image src="/images/landing/corporate.webp" alt="Corporate office security and facility management" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </Link>
          <div style={{ padding: "clamp(24px, 4vw, 42px)", alignSelf: "center" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: ".82rem", margin: "0 0 12px" }}>Office Security • Risk Assessment</p>
            <h3 style={{ fontSize: "clamp(1.45rem, 3vw, 2rem)", lineHeight: 1.25, margin: "0 0 14px" }}>
              <Link href="/blog/corporate-office-security-risk-assessment/" style={{ color: "#17212b", textDecoration: "none" }}>
                Corporate Office Security Risk Assessment: A Complete Guide for Facility Managers
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.8, margin: "0 0 22px" }}>
              Learn how to identify office security vulnerabilities, improve visitor management and employee access control, review CCTV, plan guard deployment and use a practical office security audit checklist.
            </p>
            <Link href="/blog/corporate-office-security-risk-assessment/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>
              Read the full guide →
            </Link>
          </div>
        </article>

        <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 34px rgba(16,24,32,.07)", marginTop: 24 }}>
          <Link href="/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/" aria-label="Read guide to choosing a factory security agency" style={{ display: "block", position: "relative", minHeight: 280 }}>
            <Image src="/images/services/updated/service-02.jpg" alt="Industrial security services for a factory facility" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </Link>
          <div style={{ padding: "clamp(24px, 4vw, 42px)", alignSelf: "center" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: ".82rem", margin: "0 0 12px" }}>Industrial Security • Factory Management</p>
            <h3 style={{ fontSize: "clamp(1.45rem, 3vw, 2rem)", lineHeight: 1.25, margin: "0 0 14px" }}>
              <Link href="/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/" style={{ color: "#17212b", textDecoration: "none" }}>
                How to Choose the Best Security Agency for Your Factory or Industrial Facility
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.8, margin: "0 0 22px" }}>
              Learn what to check before appointing an industrial security agency, from PSARA compliance and guard training to site surveys, shift planning and incident reporting.
            </p>
            <Link href="/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>
              Read the full guide →
            </Link>
          </div>
        </article>


        <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 34px rgba(16,24,32,.07)", marginTop: 24 }}>
          <Link href="/blog/industrial-security-checklist-factories/" aria-label="Read the industrial security checklist for factories" style={{ display: "block", position: "relative", minHeight: 280 }}>
            <Image src="/images/services/Industrial Security/1.webp" alt="Industrial security personnel monitoring a factory facility" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </Link>
          <div style={{ padding: "clamp(24px, 4vw, 42px)", alignSelf: "center" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: ".82rem", margin: "0 0 12px" }}>Industrial Security • Theft Prevention</p>
            <h3 style={{ fontSize: "clamp(1.45rem, 3vw, 2rem)", lineHeight: 1.25, margin: "0 0 14px" }}>
              <Link href="/blog/industrial-security-checklist-factories/" style={{ color: "#17212b", textDecoration: "none" }}>
                Industrial Security Checklist for Factories: 15 Essential Measures to Prevent Theft and Safety Risks
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.8, margin: "0 0 22px" }}>
              Use 15 practical checks for perimeter security, employee and visitor access, gate-pass verification, theft prevention, night patrols and fire safety.
            </p>
            <Link href="/blog/industrial-security-checklist-factories/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>
              Read the full guide →
            </Link>
          </div>
        </article>

        <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 34px rgba(16,24,32,.07)", marginTop: 24 }}>
          <Link href="/blog/warehouse-security-checklist-cargo-theft-inventory-loss/" aria-label="Read the warehouse security checklist" style={{ display: "block", position: "relative", minHeight: 280 }}>
            <Image src="/images/landing/warehouse.webp" alt="Warehouse storage area supporting secure cargo and inventory operations" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </Link>
          <div style={{ padding: "clamp(24px, 4vw, 42px)", alignSelf: "center" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: ".82rem", margin: "0 0 12px" }}>Warehouse Security • Cargo Theft Prevention</p>
            <h3 style={{ fontSize: "clamp(1.45rem, 3vw, 2rem)", lineHeight: 1.25, margin: "0 0 14px" }}>
              <Link href="/blog/warehouse-security-checklist-cargo-theft-inventory-loss/" style={{ color: "#17212b", textDecoration: "none" }}>
                Warehouse Security Checklist: How to Prevent Cargo Theft, Pilferage and Inventory Loss
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.8, margin: "0 0 22px" }}>
              Use 17 practical checks for receiving, driver verification, cargo seals, CCTV, stock control and secure dispatch.
            </p>
            <Link href="/blog/warehouse-security-checklist-cargo-theft-inventory-loss/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>
              Read the full guide →
            </Link>
          </div>
        </article>

        <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 12px 34px rgba(16,24,32,.07)", marginTop: 24 }}>
          <Link href="/blog/logistics-security-sop-warehouse-transport-cargo-protection/" aria-label="Read the logistics security SOP guide" style={{ display: "block", position: "relative", minHeight: 280 }}>
            <Image src="/images/home/services/Logistics Security.webp" alt="Logistics security operations for warehouse dispatch and cargo transport" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </Link>
          <div style={{ padding: "clamp(24px, 4vw, 42px)", alignSelf: "center" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: ".82rem", margin: "0 0 12px" }}>Logistics Security • Cargo Protection</p>
            <h3 style={{ fontSize: "clamp(1.45rem, 3vw, 2rem)", lineHeight: 1.25, margin: "0 0 14px" }}>
              <Link href="/blog/logistics-security-sop-warehouse-transport-cargo-protection/" style={{ color: "#17212b", textDecoration: "none" }}>
                Logistics Security SOP: Best Practices for Warehouse, Transport and Cargo Protection
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.8, margin: "0 0 22px" }}>
              Set clear shipment approvals, document checks, truck tracking, shortage response, shift handovers and monthly security KPIs.
            </p>
            <Link href="/blog/logistics-security-sop-warehouse-transport-cargo-protection/" style={{ display: "inline-block", background: "#c5a12e", color: "#111827", padding: "12px 20px", borderRadius: 6, fontWeight: 700, textDecoration: "none" }}>Read the full guide →</Link>
          </div>
        </article>

        <section style={{ marginTop: 56 }}>
          <h2 style={{ fontSize: "1.8rem", margin: "0 0 12px" }}>Explore security topics</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.8, maxWidth: 760, margin: "0 0 24px" }}>
            Our guides focus on practical security planning for offices, industrial premises and business facilities.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
            {[
              { title: "Office & Corporate Security", text: "Risk assessments, visitor management, access control and office security audits." },
              { title: "Industrial Security", text: "Gate-pass checks, vehicle movement, perimeter patrols and site protection." },
              { title: "Guard Management", text: "Guard deployment, supervision, training, shift planning and incident reporting." },
            ].map((item) => (
              <div key={item.title} style={{ padding: 24, border: "1px solid #e5e7eb", borderRadius: 12, background: "#fafafa" }}>
                <h3 style={{ margin: "0 0 10px", fontSize: "1.15rem" }}>{item.title}</h3>
                <p style={{ color: "#4b5563", lineHeight: 1.7, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: 56, padding: 30, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={{ fontSize: "1.55rem", margin: "0 0 10px" }}>Need help planning security for your premises?</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.7, margin: "0 0 18px" }}>
            Speak with Crown Security Agencies about your site, people and operational requirements.
          </p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#e5282f", color: "#fff", padding: "12px 20px", borderRadius: 6, textDecoration: "none", fontWeight: 700 }}>
            Contact our team
          </Link>
        </section>
      </section>
    </main>
  );
}
