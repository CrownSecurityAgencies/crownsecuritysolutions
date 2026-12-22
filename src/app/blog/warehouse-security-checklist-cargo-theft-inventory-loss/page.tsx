import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";

const siteUrl = "https://crownsecuritysolutions.com";
const canonicalPath = "/blog/warehouse-security-checklist-cargo-theft-inventory-loss/";
const heroImage = "/images/landing/warehouse.webp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Warehouse Security Checklist | Crown Security Agencies",
  description:
    "Prevent cargo theft and inventory loss with 17 warehouse security checks for receiving, storage and dispatch from Crown Security Agencies.",
  keywords: [
    "warehouse security checklist",
    "cargo theft prevention",
    "warehouse security services",
    "warehouse security guards",
    "inventory loss prevention",
    "logistics security services",
    "loading dock security",
    "cargo escort services",
  ],
  alternates: { canonical: canonicalPath },
  openGraph: {
    type: "article",
    url: canonicalPath,
    title: "Warehouse Security Checklist | Crown Security Agencies",
    description:
      "A practical 17-point warehouse security checklist covering receiving, driver checks, cargo seals, CCTV, stock control and dispatch.",
    siteName: "Crown Security Agencies",
    images: [{ url: heroImage, alt: "Warehouse storage and logistics operations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Warehouse Security Checklist | Crown Security Agencies",
    description:
      "Use 17 practical checks to reduce cargo theft, pilferage and inventory loss at your warehouse.",
    images: [heroImage],
  },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Warehouse Security Checklist: How to Prevent Cargo Theft, Pilferage and Inventory Loss",
  description:
    "A practical warehouse security checklist covering receiving, driver and vehicle verification, cargo seals, storage, CCTV, inventory checks and dispatch.",
  image: `${siteUrl}${heroImage}`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${canonicalPath}` },
  publisher: { "@type": "Organization", name: "Crown Security Agencies", url: siteUrl },
};

const faqItems = [
  {
    question: "What should a warehouse security checklist include?",
    answer:
      "It should cover gate control, driver and vehicle checks, seal checks, CCTV, patrols, stock counts, loading dock security and dispatch rules.",
  },
  {
    question: "How can I prevent cargo theft in a warehouse?",
    answer:
      "Control who enters, verify every driver and vehicle, check cargo seals, use cameras and patrols, and count loads at dispatch.",
  },
  {
    question: "What is the most common cause of inventory loss?",
    answer:
      "Small, repeated pilferage and weak paperwork or checking at receiving and dispatch can lead to inventory discrepancies. Regular reconciliation helps identify gaps early.",
  },
  {
    question: "How many security guards does a warehouse need?",
    answer:
      "It depends on the warehouse size, number of gates, operating shifts, vehicle movement and the value and risk profile of stored goods. A site assessment helps determine suitable coverage.",
  },
  {
    question: "When do I need a GPS-tracked cargo escort?",
    answer:
      "Consider an escort for high-value or sensitive loads, long routes or shipments that pass through areas identified as higher risk. Plan the route and tracking arrangements in advance.",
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

export default function WarehouseSecurityChecklistPage() {
  return (
    <main style={{ background: "#fff", color: "#17212b" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header style={{ background: "#101820", color: "#fff" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(54px, 8vw, 92px) 24px 42px" }}>
          <p style={{ color: "#e3bd4b", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>
            Warehouse Security Guide
          </p>
          <h1 style={{ fontSize: "clamp(2.15rem, 5vw, 3.7rem)", lineHeight: 1.12, maxWidth: 1000, margin: "0 0 22px" }}>
            Warehouse Security Checklist: How to Prevent Cargo Theft, Pilferage and Inventory Loss
          </h1>
          <p style={{ color: "#e5e7eb", fontSize: "1.12rem", lineHeight: 1.8, maxWidth: 780, margin: 0 }}>
            Seventeen practical checks for receiving, storage and dispatch to help warehouse teams spot security gaps before losses add up.
          </p>
        </div>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7", minHeight: 220, overflow: "hidden", borderRadius: "14px 14px 0 0" }}>
            <Image src={heroImage} alt="Warehouse storage area supporting secure cargo and inventory operations" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "42px 24px 84px" }}>
        <nav aria-label="Breadcrumb" style={{ color: "#68727c", fontSize: ".92rem", marginBottom: 28 }}>
          <Link href="/" style={linkStyle}>Home</Link>{" / "}
          <Link href="/blog/" style={linkStyle}>Blog</Link>{" / "}
          <span>Warehouse Security Checklist</span>
        </nav>

        <p style={pStyle}>A warehouse can lose goods without anyone noticing. A few cartons go missing on Monday. A pallet count looks wrong on Thursday. By month end, the loss adds up to a serious number.</p>
        <p style={pStyle}>A clear <strong>warehouse security checklist</strong> helps you stop this early. This guide explains three stages: receiving, storage and dispatch.</p>

        <section style={sectionStyle}>
          <h2 style={h2Style}>What Is a Warehouse Security Checklist?</h2>
          <p style={pStyle}>A warehouse security checklist is a list of daily checks that protect goods from entry to exit. It covers gate control, vehicle and driver checks, cameras, patrols, seals, stock counts and dispatch rules. Tick each item, fix the gaps and review the list every month.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Receiving: Lock Down Your Warehouse Entry and Exit Security</h2>
          <ArticleImage src="/images/services/Industrial Security/2.webp" alt="Security personnel overseeing warehouse gate and material movement checks" />
          <p style={pStyle}>Most losses begin at the gate. If the wrong person or vehicle gets in, everything inside is at risk. Good <Link href="/services/access-control-management" style={linkStyle}>access control management</Link> makes these steps easier to follow every day.</p>
          <ol style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Keep one main gate for trucks and a separate one for staff, where the site layout allows.</li>
            <li>Record every person who enters and leaves, with a name, time and reason.</li>
            <li>Ask visitors to wait at a fixed point until their host arrives.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Driver and Vehicle Verification</h2>
          <p style={pStyle}>Check the driver's ID and match it with the transport booking. Then match the vehicle number with the delivery order. Documented <Link href="/services/gate-pass-and-vehicle-movement-verification-logistics-industrial" style={linkStyle}>gate-pass and vehicle movement verification</Link> helps stop fake pickups and wrong deliveries.</p>
          <ol start={4} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Record the driver identity and vehicle registration number at entry, following your site's privacy and record-retention policy.</li>
            <li>Do not allow a replacement driver or vehicle without written approval.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Cargo Seal and Shipment Verification</h2>
          <p style={pStyle}>Before you unload, inspect the seal. A broken or changed seal is a red flag. Compare the seal number with the papers and take a clear photo in line with site procedures.</p>
          <ol start={6} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Open the container only in front of a guard and a store person.</li>
            <li>Count the goods against the invoice, and note any damage on the spot.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Storage: Cargo Theft Prevention Inside Your Warehouse</h2>
          <ArticleImage src={heroImage} alt="Warehouse racks and stored goods arranged for controlled inventory access" />
          <p style={pStyle}>Once goods reach your racks, the risk shifts. Not every worker needs to enter every aisle. Good <strong>cargo theft prevention</strong> starts with access limits. High-value items should sit in a locked cage with a log of who opens it.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>CCTV Monitoring and Patrols</h2>
          <ArticleImage src="/images/services/CCTV_Monitoring/2.webp" alt="CCTV monitoring equipment supporting warehouse surveillance" />
          <p style={pStyle}>Cameras help only when someone watches them. Place them at gates, docks, aisles and exits. Make sure a responsible person reviews alerts quickly. Learn more about <Link href="/services/cctv-monitoring" style={linkStyle}>CCTV monitoring services</Link>.</p>
          <ol start={8} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Check that every camera records clearly, day and night.</li>
            <li>Run random patrols so no one can predict the guard's route.</li>
            <li>Keep guards on duty during staff breaks and shift changes.</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Inventory Loss Prevention: Catch Pilferage Before It Grows</h2>
          <p style={pStyle}>Pilferage rarely looks like theft. It can look like a small mismatch that nobody checks. That is why <strong>inventory loss prevention</strong> needs steady habits, not big events.</p>
          <p style={pStyle}>Count high-value items every week. Count the rest on a rotating cycle. When numbers do not match, investigate the same day. Waiting makes the trail go cold.</p>
          <ol start={11} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Compare physical counts with system counts regularly.</li>
            <li>Track who handled the item last when a gap appears.</li>
            <li>Apply any employee or bag checks consistently, transparently and in line with company policy and applicable law; keep personal items out of stock areas where site rules require it.</li>
          </ol>
          <p style={pStyle}>Also watch for patterns. If shortages always appear on one shift, you have a clue worth following.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Dispatch: Loading Dock Security That Stops the Last Leak</h2>
          <p style={pStyle}>Dispatch is your final chance to catch a mistake. Many losses happen here because everyone is busy and trucks are waiting.</p>
          <ol start={14} style={{ color: "#46515b", fontSize: "1.05rem", lineHeight: 1.9, paddingLeft: 24 }}>
            <li>Load goods only against a signed dispatch order.</li>
            <li>Let a guard and a store person count the load together.</li>
            <li>Seal the truck at the dock, then note the seal number on the gate pass.</li>
            <li>Keep the dock closed when no truck is loading.</li>
          </ol>
          <p style={pStyle}>Keep the dock area well lit. Also stop staff from parking private vehicles near the loading bay, where site policy permits.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>GPS-Tracked Cargo Escorting for Sensitive Shipments</h2>
          <p style={pStyle}>Some loads need extra care. Electronics, medicines and high-value parts may need additional protection on the road. For these shipments, plan the route in advance, share it only with authorised people and track the vehicle live where suitable tracking is available.</p>
          <p style={pStyle}>A trained escort team travels with or behind the truck. Its role is to monitor unplanned stops and report or respond to concerns under the agreed operating plan. <Link href="/services/escort-services" style={linkStyle}>Crown Security Agencies' security escort services</Link> can be considered for this requirement; confirm route planning and GPS-tracking scope during the service assessment.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>How Professional Warehouse Security Services Help</h2>
          <p style={pStyle}>A checklist works best when trained people follow it every day. That is where <strong>warehouse security services</strong> make a difference.</p>
          <p style={pStyle}>Well-trained <strong>warehouse security guards</strong> know what to look for. They can notice a damaged seal, a mismatched number plate or an unusual movement and report it through the agreed process. They also keep clear records, which helps when you need to find the cause of a loss.</p>
          <p style={pStyle}>For larger sites, <strong>logistics security services</strong> link gate control, patrols, dock checks and reporting. Warehouse hubs near Bhiwandi and Panvel see heavy truck traffic. A trained team can help check vehicles and account for loads at each stage.</p>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Clear, Transparent Pricing for Your Warehouse Security</h2>
          <p style={pStyle}>Cost depends on your site size, number of gates, shift hours and the technology you choose.</p>
          <p style={pStyle}>Crown Security Agencies provides a written proposal after a site visit. It can list guards, supervision and tools, so the scope matches your warehouse's requirements.</p>
        </section>

        <section style={{ marginTop: 48, padding: 30, borderRadius: 14, background: "#f5f6f7" }}>
          <h2 style={{ ...h2Style, fontSize: "1.7rem" }}>See Where Your Warehouse Stands</h2>
          <p style={pStyle}>Every warehouse has weak spots. The best time to find them is before a loss shows up. Book a site security review with Crown Security Agencies, and we will walk your site with this warehouse security checklist in hand.</p>
          <Link href="/contact-us/" style={{ display: "inline-block", background: "#e5282f", color: "#fff", padding: "12px 20px", borderRadius: 6, textDecoration: "none", fontWeight: 700 }}>
            Request a warehouse security review
          </Link>
        </section>

        <section style={sectionStyle}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {faqItems.map((item) => (
            <div key={item.question} style={{ borderBottom: "1px solid #e5e7eb", padding: "18px 0" }}>
              <h3 style={{ color: "#17212b", fontSize: "1.12rem", margin: "0 0 8px" }}>{item.question}</h3>
              <p style={{ ...pStyle, margin: 0 }}>{item.answer}</p>
            </div>
          ))}
        </section>

        <p style={{ ...pStyle, marginTop: 42 }}>
          <Link href="/blog/" style={linkStyle}>← Back to all security guides</Link>
        </p>
      </div>
    </main>
  );
}
