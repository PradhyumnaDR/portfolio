"use client";

import { useEffect, useState } from "react";

const measurementId = "G-N2C2XP987C";
const consentKey = "portfolio-analytics-consent";

type Consent = "accepted" | "declined" | null;

function loadAnalytics() {
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

export default function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(consentKey) as Consent;
    if (savedConsent === "accepted") {
      setConsent("accepted");
      loadAnalytics();
      return;
    }

    if (savedConsent === "declined") {
      setConsent("declined");
      return;
    }

    setIsOpen(true);
  }, []);

  const choose = (choice: Exclude<Consent, null>) => {
    window.localStorage.setItem(consentKey, choice);
    setConsent(choice);
    setIsOpen(false);
    if (choice === "accepted") loadAnalytics();
  };

  return (
    <>
      {isOpen && (
        <aside className="analytics-consent" aria-label="Analytics preferences">
          <p>
            May I use anonymous analytics to understand visits and which
            portfolio projects people find useful?
          </p>
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => choose("accepted")}>
              Allow analytics
            </button>
            <button
              className="analytics-consent-secondary"
              type="button"
              onClick={() => choose("declined")}
            >
              Not now
            </button>
          </div>
        </aside>
      )}

      {!isOpen && consent && (
        <button
          className="analytics-settings"
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Change analytics preferences"
        >
          Analytics settings
        </button>
      )}
    </>
  );
}

