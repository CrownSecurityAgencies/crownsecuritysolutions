import Link from "next/link";
import LeadConversion from "./LeadConversion";
import styles from "./thank-you.module.scss";

export const metadata = {
  title: "Thank You",
  description: "Thank you for contacting Crown Security Agencies.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className={styles.page}>
      <LeadConversion />
      <div className="pageLayout">
        <div className="full-width-container">
          <div className={styles.card}>
            <span className={styles.mark} aria-hidden="true">✓</span>
            <h1 className={styles.title}>Thank you.</h1>
            <p className={styles.text}>
              A Crown manager will call you within one working hour (Mon–Sat, 9 am – 7 pm). For job
              enquiries, please visit{" "}
              <Link href="/careers/">Careers</Link>.
            </p>
            <div className={styles.actions}>
              <Link href="/" className={styles.primary}>Back to home</Link>
              <Link href="/services/" className={styles.secondary}>Explore our services</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
