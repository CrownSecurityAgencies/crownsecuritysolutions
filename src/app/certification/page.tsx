import type { Metadata } from "next";
import CertificatesSection from "@/components/Sections/CertificatesSection/CertificatesSection";
import "./page.module.scss";

export const metadata: Metadata = {
  title: "PSARA Licensed Security Agency | Crown Security Agencies",
  description:
    "Crown Security Agencies is PSARA licensed and compliant with PF/ESIC and state labour laws. View our certifications and statutory credentials.",
  alternates: {
    canonical: "https://crownsecuritysolutions.com/certification/",
  },
};

export default function Certification() {
  return (
    <>
      <CertificatesSection />
    </>
  );
}
