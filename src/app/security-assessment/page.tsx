import Image from "next/image";
import LeadForm from "@/components/Sections/LeadForm/LeadForm";
import { logos } from "@/data/logos";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";
import styles from "./landing.module.scss";

// Ad landing page (LinkedIn / Meta). Not in the sitemap and hidden from search engines.
export const metadata = {
  title: { absolute: "Free Site Security Review | Crown Security Agencies" },
  description:
    "Book a free, no-obligation site security review with Crown Security Agencies for offices, factories, warehouses and residential societies in Mumbai, Thane, Navi Mumbai and Pune.",
  alternates: { canonical: "/security-assessment/" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const PHONE_DISPLAY = "+91 81081 07824";
const PHONE_TEL = "tel:+918108107824";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER || "918108107824"}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const SERVICE = "Free site security review (landing page)";

// Client logos already shown on the site (the slider list repeats some; show each once).
const CLIENT_LOGOS = logos.filter((logo, i, all) => all.findIndex((l) => l.src === logo.src) === i);

const TRUST = ["Established 1997", "PSARA licensed", "2,000+ personnel", "200+ sites", "7 states"];

const SECTORS = [
  {
    title: "Corporate offices and parks",
    text: "Front-desk, access control, visitor management and patrols that suit a professional workplace.",
    image: "/images/landing/corporate.webp",
  },
  {
    title: "Industrial and factories",
    text: "Gate control, material and vehicle checks, and shift-wise guarding for plants and units.",
    image: "/images/landing/industrial.webp",
  },
  {
    title: "Warehouses and logistics",
    text: "Dock and yard supervision, gate-pass checks and night patrols for stock in storage and transit.",
    image: "/images/landing/warehouse.webp",
  },
  {
    title: "Residential societies",
    text: "Trained guards for gates, visitors, deliveries and common areas, with clear reporting to the committee.",
    image: "/images/landing/residential.webp",
  },
];

const STEPS = [
  { title: "You send your details", text: "Fill in the short form. It takes under a minute." },
  {
    title: "A Crown manager calls you",
    text: "Within one working hour (Mon–Sat, 9 am – 7 pm) to understand your site.",
  },
  {
    title: "We plan your free site survey",
    text: "A free, no-obligation visit at a time that suits you, followed by a guarding plan.",
  },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.1c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82s.7-2 .95-2.27c.25-.27.54-.34.72-.34l.52.01c.17 0 .39-.06.61.47.24.56.8 1.94.87 2.08.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.35-.41.47-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34z"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z"
      />
    </svg>
  );
}

export default function SecurityAssessmentPage() {
  return (
    <div className={styles.page}>
      {/* 1. Header: logo, Call, WhatsApp only */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.brand}>
            <Image src="/images/css_logo.svg" alt="" width={44} height={30} priority />
            <span className={styles.brandName}>Crown Security Agencies<sup className={styles.tm}>™</sup></span>
          </span>
          <div className={styles.headerActions}>
            <a href={PHONE_TEL} className={styles.callButton} aria-label={`Call Crown Security Agencies on ${PHONE_DISPLAY}`}>
              <PhoneIcon />
              <span>Call</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.waButton}
              aria-label="Chat with Crown Security Agencies on WhatsApp"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero with form */}
        <section className={styles.hero} aria-labelledby="lp-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Mumbai · Thane · Navi Mumbai · Pune</p>
                <h1 id="lp-title" className={styles.heroTitle}>
                  Book a free site security review
                </h1>
                <p className={styles.heroSub}>
                  A Crown manager will look at your office, plant, warehouse or society and recommend the right
                  guarding plan. Free and no-obligation. Established in 1997.
                </p>
              </div>
              <div className={styles.heroForm}>
                <LeadForm
                  service={SERVICE}
                  variant="embedded"
                  showIntro={false}
                  submitLabel="Book a free site security review"
                  idPrefix="lead"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Trust bar */}
        <section className={styles.trust} aria-label="Why Crown">
          <ul className={styles.trustList}>
            {TRUST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 4. Who we protect */}
        <section className={styles.section} aria-labelledby="lp-sectors">
          <div className={styles.container}>
            <h2 id="lp-sectors" className={styles.h2}>Who we protect</h2>
            <div className={styles.sectorGrid}>
              {SECTORS.map((s) => (
                <article key={s.title} className={styles.sectorCard}>
                  <Image src={s.image} alt={s.title} width={640} height={360} className={styles.sectorImage} />
                  <div className={styles.sectorBody}>
                    <h3 className={styles.h3}>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How it works */}
        <section className={`${styles.section} ${styles.sectionGrey}`} aria-labelledby="lp-steps">
          <div className={styles.container}>
            <h2 id="lp-steps" className={styles.h2}>How it works</h2>
            <ol className={styles.steps}>
              {STEPS.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className={styles.h3}>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Compliance */}
        <section className={styles.section} aria-labelledby="lp-compliance">
          <div className={styles.container}>
            <h2 id="lp-compliance" className={styles.h2}>Licensed and compliant</h2>
            <div className={styles.complianceGrid}>
              <div className={styles.complianceItem}>
                <h3 className={styles.h3}>PSARA licensed</h3>
                <p>
                  Licensed private security agency under the Private Security Agencies (Regulation) Act, 2005.
                  Maharashtra licence PSA/L/19/MH/2023/FEB/3/2712.
                </p>
              </div>
              <div className={styles.complianceItem}>
                <h3 className={styles.h3}>PF/ESIC compliant guards</h3>
                <p>Every guard we deploy is covered under PF and ESIC as required by law.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Technology */}
        <section className={styles.tech} aria-labelledby="lp-tech">
          <div className={styles.container}>
            <div className={styles.techGrid}>
              <Image
                src="/images/landing/tracking.webp"
                alt="Crown team monitoring guard posts on screens"
                width={900}
                height={506}
                className={styles.techImage}
              />
              <div>
                <p className={styles.eyebrow}>Technology</p>
                <h2 id="lp-tech" className={styles.h2Light}>Real-time guard tracking</h2>
                <p className={styles.techText}>
                  Our guard tracking software records attendance and patrols as they happen, so you can see that
                  every post on your site is covered, shift after shift.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Clients */}
        <section className={styles.section} aria-labelledby="lp-clients">
          <div className={styles.container}>
            <h2 id="lp-clients" className={styles.h2}>Clients we have worked with</h2>
            <ul className={styles.logoGrid}>
              {CLIENT_LOGOS.map((logo) => (
                <li key={logo.id}>
                  <Image src={logo.src} alt={logo.name === `Logo ${logo.id}` ? "Client logo" : logo.alt} width={229} height={124} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Final call to action */}
        <section className={styles.final} aria-labelledby="lp-final">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <h2 id="lp-final" className={styles.h2Light}>Get your free site security review</h2>
                <p className={styles.heroSub}>
                  Send your details and a Crown manager will call you within one working hour (Mon–Sat, 9 am – 7 pm).
                  Prefer to chat?
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.waLarge}>
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
              <div className={styles.heroForm}>
                <LeadForm
                  service={SERVICE}
                  variant="embedded"
                  showIntro={false}
                  submitLabel="Book a free site security review"
                  idPrefix="lead2"
                  anchorId="enquiry-final"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer: address, phone, PSARA line, privacy policy */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p className={styles.footerBrand}>Crown Security Agencies<sup className={styles.tm}>™</sup></p>
          <address className={styles.footerAddress}>
            Head Office: Elite&apos;s Hajra Mansion, 02, off Doctor Ansari Road, 2nd Rabodi, Thane West, Thane,
            Maharashtra 400601
          </address>
          <p>
            Phone: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
          <p>PSARA licensed private security agency · Maharashtra licence PSA/L/19/MH/2023/FEB/3/2712</p>
          <p>
            <a href="/privacy-policy/">Privacy policy</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
