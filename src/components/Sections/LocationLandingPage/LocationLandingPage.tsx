import type { CSSProperties } from "react";
import HeroSection from "@/components/Sections/HeroSection/HeroSection";
import LeadForm from "@/components/Sections/LeadForm/LeadForm";
import EndCta from "@/components/Sections/EndCta/EndCta";

export type LocationPageData = {
  title: string; description: string; intro: string;
  services: ReadonlyArray<{ title: string; detail: string }>;
  steps: ReadonlyArray<{ title: string; detail: string }>;
  reasons: ReadonlyArray<{ title: string; detail: string }>;
  errors: ReadonlyArray<string>;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  formIntro: string;
};

const section: CSSProperties = { maxWidth: "1180px", margin: "0 auto", padding: "64px 24px" };
const heading: CSSProperties = { fontSize: "clamp(1.7rem, 3vw, 2.4rem)", lineHeight: 1.2, marginBottom: "18px", color: "#171717" };
const para: CSSProperties = { fontSize: "1rem", lineHeight: 1.8, color: "#4b5563", marginBottom: "16px" };
const grid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" };
const card: CSSProperties = { border: "1px solid #e5e7eb", borderRadius: "12px", padding: "22px", background: "#fff" };

export default function LocationLandingPage({ data, slug }: { data: LocationPageData; slug: string }) {
  return <>
    <HeroSection media={{ type: "image", src: "/images/home/home-hero-bg.webp", alt: "Crown Security Agencies security services" }}
      content={{ title: data.title, description: data.description, buttons: [
        { text: "Request a Site Survey", href: "#location-site-survey", variant: "primary" },
        { text: "Contact Us", href: "/contact-us/", variant: "secondary" }
      ] }} overlay={{ enabled: true, color: "#101820", opacity: 0.62 }} contentPosition="left" />
    <section style={section}><p style={{ ...para, maxWidth: "950px" }}>{data.intro}</p>
      <h2 style={heading}>Security services available</h2><div style={grid}>{data.services.map(x => <article key={x.title} style={card}>
        <h3 style={{ fontSize: "1.12rem", marginBottom: "10px", color: "#171717" }}>{x.title}</h3><p style={{ ...para, marginBottom: 0 }}>{x.detail}</p>
      </article>)}</div>
    </section>
    <section style={{ background: "#f7f8fa" }}><div style={section}><h2 style={heading}>How to choose the right security service</h2>
      <div style={{ display: "grid", gap: "22px" }}>{data.steps.map((x,i) => <article key={x.title} style={{ display: "grid", gridTemplateColumns: "54px 1fr", gap: "16px" }}>
        <div aria-hidden="true" style={{ width: 46, height: 46, borderRadius: "50%", background: "#e5282f", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{i+1}</div>
        <div><h3 style={{ fontSize: "1.2rem", marginBottom: "8px", color: "#171717" }}>{x.title}</h3><p style={{ ...para, marginBottom: 0 }}>{x.detail}</p></div>
      </article>)}</div>
    </div></section>
    <section style={section}><h2 style={heading}>Security services from Crown Security Agencies</h2><div style={grid}>{data.reasons.map(x => <article key={x.title} style={card}>
      <h3 style={{ fontSize: "1.12rem", marginBottom: "8px", color: "#171717" }}>{x.title}</h3><p style={{ ...para, marginBottom: 0 }}>{x.detail}</p>
    </article>)}</div></section>
    <section style={{ background: "#f7f8fa" }}><div style={section}><h2 style={heading}>Common mistakes to avoid</h2><ul style={{ paddingLeft: 22, color: "#4b5563", lineHeight: 1.9 }}>{data.errors.map(x => <li key={x}>{x}</li>)}</ul></div></section>
    <section style={section}><h2 style={heading}>Frequently asked questions</h2><div style={{ display: "grid", gap: 18 }}>{data.faqs.map(x => <article key={x.question} style={{ borderBottom: "1px solid #e5e7eb", paddingBottom: 16 }}>
      <h3 style={{ fontSize: "1.08rem", marginBottom: 8, color: "#171717" }}>{x.question}</h3><p style={{ ...para, marginBottom: 0 }}>{x.answer}</p>
    </article>)}</div></section>
    <div id="location-site-survey"><LeadForm service={data.title} title="Request a security site survey" intro={data.formIntro} idPrefix={slug.replaceAll("-", "")} /></div>
    <EndCta />
  </>;
}
