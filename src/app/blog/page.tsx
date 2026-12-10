import Link from "next/link";

export const metadata = {
  title: "Security Insights & Guides",
  description:
    "Explore practical security insights from Crown Security Agencies, including security planning, guard management, risk awareness and choosing a security partner.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    title: "Security Insights & Guides | Crown Security Agencies",
    description:
      "Practical guidance on security planning, guard management, risk awareness and choosing a security partner.",
    url: "/blog/",
  },
  robots: { index: true, follow: true },
};

const topics = [
  {
    title: "Security planning",
    description:
      "Understand site surveys, risk awareness, access control and practical ways to plan protection for your premises.",
  },
  {
    title: "People and guard management",
    description:
      "Guidance on guard selection, verification, training, supervision, shift planning and reporting.",
  },
  {
    title: "Choosing a security partner",
    description:
      "Learn what to check when reviewing agency credentials, service proposals, contracts and ongoing support.",
  },
];

export default function BlogPage() {
  return (
    <div style={{ color: "#171717" }}>
      <section
        style={{
          background: "linear-gradient(115deg, #101820 0%, #263746 100%)",
          color: "#fff",
          padding: "clamp(76px, 10vw, 132px) 24px",
        }}
      >
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <p style={{ color: "#f05a60", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>
            Crown Security Agencies
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.08, maxWidth: 850, margin: "0 0 22px" }}>
            Security insights and practical guides
          </h1>
          <p style={{ fontSize: "clamp(1.05rem, 2vw, 1.25rem)", lineHeight: 1.75, maxWidth: 760, color: "#e5e7eb", margin: 0 }}>
            Clear, useful guidance to help businesses, property managers and
            communities make informed security decisions.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "68px 24px 76px" }}>
        <div style={{ maxWidth: 780, marginBottom: 34 }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", lineHeight: 1.2, margin: "0 0 14px" }}>
            Explore our security topics
          </h2>
          <p style={{ color: "#4b5563", lineHeight: 1.8, margin: 0 }}>
            Our articles are being organised into practical topics. Check back
            for new guidance and updates from our team.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          <article style={{ border: "1px solid #e5e7eb", borderRadius: 14, padding: 26, background: "#fff" }}>
            <p style={{ color: "#9a7412", fontWeight: 700, fontSize: ".82rem", letterSpacing: 1, textTransform: "uppercase", margin: "0 0 12px" }}>Facility Management</p>
            <h3 style={{ fontSize: "1.35rem", lineHeight: 1.35, margin: "0 0 12px" }}>
              <Link href="/blog/corporate-office-security-risk-assessment/" style={{ color: "#17212b", textDecoration: "none" }}>
                Corporate Office Security Risk Assessment: A Complete Guide for Facility Managers
              </Link>
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.75, margin: "0 0 18px" }}>
              Learn how to identify office security vulnerabilities, improve visitor and employee access control, review CCTV and plan guard deployment.
            </p>
            <Link href="/blog/corporate-office-security-risk-assessment/" style={{ color: "#9a7412", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>
              Read the guide →
            </Link>
          </article>
          {topics.map((topic) => (
            <article key={topic.title} style={{ border: "1px solid #e5e7eb", borderRadius: 14, padding: 26, background: "#fff" }}>
              <h3 style={{ fontSize: "1.25rem", margin: "0 0 12px" }}>{topic.title}</h3>
              <p style={{ color: "#4b5563", lineHeight: 1.75, margin: 0 }}>{topic.description}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 54, padding: "30px", borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={{ fontSize: "1.5rem", margin: "0 0 10px" }}>Need help planning security for your premises?</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.7, margin: "0 0 18px" }}>
            Speak with Crown Security Agencies about your site, people and
            operational requirements.
          </p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#e5282f", color: "#fff", padding: "12px 20px", borderRadius: 6, textDecoration: "none", fontWeight: 700 }}>
            Contact our team
          </Link>
        </div>
      </section>
    </div>
  );
}
