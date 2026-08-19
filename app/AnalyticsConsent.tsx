"use client";

import { useEffect, useState } from "react";

const consentKey = "portfolio-analytics-consent";

type Consent = "accepted" | "declined" | null;

export default function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(consentKey) as Consent;
    if (savedConsent === "accepted") {
      setConsent("accepted");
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
    window.gtag?.("consent", "update", {
      analytics_storage: choice === "accepted" ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    if (choice === "accepted") {
      window.gtag?.("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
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
              Decline analytics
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
