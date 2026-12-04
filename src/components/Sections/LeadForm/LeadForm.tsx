"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { getUtm, getVisit, type UtmData } from "@/lib/utm";
import {
  JOB_SEEKER_OPTION,
  LEAD_CITIES,
  LEAD_GUARD_COUNTS,
  LEAD_SITE_TYPES,
  LEAD_SUBMITTED_KEY,
  LEAD_TIMELINES,
} from "@/lib/leadConfig";
import { ENQUIRY_ANCHOR_ID } from "@/components/Analytics/EnquiryScroll";
import styles from "./LeadForm.module.scss";

interface LeadFormProps {
  /** Service name for service pages, "General enquiry" elsewhere. Sent as a hidden field. */
  service: string;
  title?: string;
  intro?: string;
  /** "section" = full-width block (home, service pages); "embedded" = inside another layout (contact page). */
  variant?: "section" | "embedded";
  /** Prefix for field ids, so two forms can sit on one page. */
  idPrefix?: string;
  /** Id of the wrapping section (scroll target). */
  anchorId?: string;
  /** Hide the eyebrow/heading/intro (when the page already has its own headline). */
  showIntro?: boolean;
  submitLabel?: string;
}

type Fields = {
  name: string;
  company: string;
  mobile: string;
  email: string;
  city: string;
  siteType: string;
  guards: string;
  timeline: string;
};

const EMPTY: Fields = {
  name: "",
  company: "",
  mobile: "",
  email: "",
  city: "",
  siteType: "",
  guards: "",
  timeline: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(values: Fields): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name";
  if (!values.company.trim()) errors.company = "Please enter your company or society name";
  const digits = values.mobile.replace(/\D/g, "");
  if (!values.mobile.trim()) errors.mobile = "Please enter your mobile number";
  else if (!/^[+]?[\d\s()-]+$/.test(values.mobile.trim()) || digits.length < 10 || digits.length > 13)
    errors.mobile = "Please enter a valid mobile number";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email, or leave it blank";
  if (!values.city) errors.city = "Please choose a city";
  if (!values.siteType) errors.siteType = "Please choose a site type";
  return errors;
}

export default function LeadForm({
  service,
  title = "Book a free site security review",
  intro = "Tell us about your site. A Crown manager will call to arrange a free review.",
  variant = "section",
  idPrefix = "lead",
  anchorId = ENQUIRY_ANCHOR_ID,
  showIntro = true,
  submitLabel = "Request free review",
}: LeadFormProps) {
  const fid = (key: string) => `${idPrefix}-${key}`;
  const titleId = fid("form-title");
  const router = useRouter();
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [started, setStarted] = useState(false);
  const isJobSeeker = values.siteType === JOB_SEEKER_OPTION;
  // Ad tracking + page URL, filled when the page loads (also visible as hidden fields).
  const [tracking, setTracking] = useState<UtmData & { page_url: string }>({
    utm_source: "", utm_medium: "", utm_campaign: "", utm_content: "", utm_id: "", page_url: "",
  });
  useEffect(() => {
    setTracking({ ...getUtm(), page_url: window.location.origin + window.location.pathname });
  }, []);

  const update = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (key === "siteType" && value === JOB_SEEKER_OPTION) {
      trackEvent("job_seeker_redirect", { form_name: "enquiry", service });
    }
    if (!started) {
      setStarted(true);
      trackEvent("form_start", { form_name: "enquiry", service });
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (isJobSeeker) {
      router.push("/careers/");
      return;
    }
    setServerError("");
    const found = validate(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(fid(firstError))?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          service,
          page: window.location.pathname,
          ...getUtm(),
          ...getVisit(),
          website: (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "",
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "We could not send your enquiry. Please try again.");
      }
      try {
        sessionStorage.setItem(
          LEAD_SUBMITTED_KEY,
          JSON.stringify({ form: "enquiry", service, city: values.city, siteType: values.siteType })
        );
      } catch {
        /* storage blocked: the thank-you page still shows, just without the conversion event */
      }
      router.push("/thank-you/");
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <span id={fid(`${key}-error`)} className={styles.errorText}>
        {errors[key]}
      </span>
    ) : null;

  const a11y = (key: keyof Fields) => ({
    id: fid(key),
    name: key,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? fid(`${key}-error`) : undefined,
  });

  const select = (
    key: keyof Fields,
    label: string,
    options: string[],
    required: boolean,
    extra?: React.ReactNode
  ) => (
    <div className={styles.field}>
      <label htmlFor={fid(key)} className={styles.label}>
        {label}
        {required ? " *" : <span className={styles.optional}> (optional)</span>}
      </label>
      <select
        {...a11y(key)}
        value={values[key]}
        onChange={update(key)}
        className={`${styles.control} ${errors[key] ? styles.invalid : ""}`}
        required={required}
      >
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        {extra}
      </select>
      {fieldError(key)}
    </div>
  );

  const panel = (
          <div className={`${styles.panel} ${variant === "embedded" || !showIntro ? styles.panelEmbedded : ""}`}>
            {showIntro && (
            <div className={styles.intro}>
              <p className={styles.eyebrow}>Enquire now</p>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              <p className={styles.lede}>{intro}</p>
            </div>
            )}

            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <input type="hidden" name="service" value={service} />
              {(Object.keys(tracking) as (keyof typeof tracking)[]).map((key) => (
                <input key={key} type="hidden" name={key} value={tracking[key]} readOnly />
              ))}
              {/* Honeypot: hidden from people, filled in by bots */}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor={fid("website")}>Website</label>
                <input id={fid("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className={styles.grid}>
                <div className={styles.field}>
                  <label htmlFor={fid("name")} className={styles.label}>Name *</label>
                  <input
                    {...a11y("name")}
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={update("name")}
                    className={`${styles.control} ${errors.name ? styles.invalid : ""}`}
                    required
                  />
                  {fieldError("name")}
                </div>

                <div className={styles.field}>
                  <label htmlFor={fid("company")} className={styles.label}>Company / Society name *</label>
                  <input
                    {...a11y("company")}
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={update("company")}
                    className={`${styles.control} ${errors.company ? styles.invalid : ""}`}
                    required
                  />
                  {fieldError("company")}
                </div>

                <div className={styles.field}>
                  <label htmlFor={fid("mobile")} className={styles.label}>Mobile *</label>
                  <input
                    {...a11y("mobile")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.mobile}
                    onChange={update("mobile")}
                    className={`${styles.control} ${errors.mobile ? styles.invalid : ""}`}
                    required
                  />
                  {fieldError("mobile")}
                </div>

                <div className={styles.field}>
                  <label htmlFor={fid("email")} className={styles.label}>
                    Email<span className={styles.optional}> (optional)</span>
                  </label>
                  <input
                    {...a11y("email")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={update("email")}
                    className={`${styles.control} ${errors.email ? styles.invalid : ""}`}
                  />
                  {fieldError("email")}
                </div>

                {select("city", "City", LEAD_CITIES, true)}
                {select(
                  "siteType",
                  "Site type",
                  LEAD_SITE_TYPES,
                  true,
                  <optgroup label="Not a service enquiry?">
                    <option value={JOB_SEEKER_OPTION}>{JOB_SEEKER_OPTION}</option>
                  </optgroup>
                )}
                {select("guards", "Guards needed", LEAD_GUARD_COUNTS, false)}
                {select("timeline", "When do you need it?", LEAD_TIMELINES, false)}
              </div>

              {serverError && (
                <p className={styles.serverError} role="alert">
                  {serverError}
                </p>
              )}

              {isJobSeeker ? (
                <div className={styles.jobNotice} role="status" aria-live="polite">
                  <p className={styles.jobText}>
                    This form is for security service enquiries. Job applications are handled on our Careers page.
                  </p>
                  <Link
                    href="/careers/"
                    className={styles.submit}
                    onClick={() => trackEvent("job_seeker_careers_click", { form_name: "enquiry" })}
                  >
                    Go to Careers <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ) : (
                <div className={styles.actions}>
                  <button type="submit" className={styles.submit} disabled={submitting}>
                    {submitting ? "Sending…" : submitLabel}
                    <span aria-hidden="true">→</span>
                  </button>
                  <p className={styles.note}>
                    A Crown manager will call you within one working hour (Mon–Sat, 9 am – 7 pm).
                  </p>
                </div>
              )}
            </form>
          </div>
  );

  if (variant === "embedded") {
    return (
      <section id={anchorId} className={styles.section} aria-labelledby={showIntro ? titleId : undefined} aria-label={showIntro ? undefined : "Enquiry form"}>
        {panel}
      </section>
    );
  }

  return (
    <section id={anchorId} className={styles.section} aria-labelledby={showIntro ? titleId : undefined} aria-label={showIntro ? undefined : "Enquiry form"}>
      <div className="pageLayout">
        <div className="full-width-container">{panel}</div>
      </div>
    </section>
  );
}
