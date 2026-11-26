"use client";

import { useState, type FormEvent } from "react";

// Formspree endpoint for this site's enquiry form. The orchestrator replaces
// PENDING with the real form ID once the form exists in Formspree.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/PENDING";

// Leads from all of the operator's sites land in one inbox; the subject tells
// them apart, so it carries this site's domain in its Unicode spelling.
const SUBJECT = "Anfrage über bestenfitnessgerätehersteller.de";

type Status = "idle" | "sending" | "sent" | "failed";

export type ContactFormCopy = {
  makersLabel: string;
  makersHint: string;
  privacyNote: React.ReactNode;
  success: string;
  failure: string;
};

export function ContactForm({ copy }: { copy: ContactFormCopy }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    // Sent straight to Formspree; nothing is kept in the browser or on this site.
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Formspree answered ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p className="enquiry__done" role="status">
        {copy.success}
      </p>
    );
  }

  return (
    <form className="enquiry" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value={SUBJECT} />
      {/* Honeypot for Formspree's spam filter; people never see it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="enquiry__trap" aria-hidden="true" />

      <div className="enquiry__row">
        <label className="enquiry__field">
          <span className="enquiry__label">Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="enquiry__field">
          <span className="enquiry__label">
            Unternehmen <span className="enquiry__optional">(optional)</span>
          </span>
          <input name="unternehmen" type="text" autoComplete="organization" />
        </label>
      </div>

      <div className="enquiry__row">
        <label className="enquiry__field">
          <span className="enquiry__label">E-Mail</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="enquiry__field">
          <span className="enquiry__label">Telefon</span>
          <input name="telefon" type="tel" autoComplete="tel" inputMode="tel" required />
        </label>
      </div>

      <label className="enquiry__field">
        <span className="enquiry__label">
          {copy.makersLabel} <span className="enquiry__optional">(optional)</span>
        </span>
        <input name="verglichene_hersteller" type="text" aria-describedby="makers-hint" />
        <span id="makers-hint" className="enquiry__hint">
          {copy.makersHint}
        </span>
      </label>

      <label className="enquiry__field">
        <span className="enquiry__label">Ihre Nachricht</span>
        <textarea name="nachricht" rows={6} required />
      </label>

      <p className="enquiry__privacy">{copy.privacyNote}</p>

      {status === "failed" && (
        <p className="enquiry__failed" role="alert">
          {copy.failure}
        </p>
      )}

      <button type="submit" className="enquiry__send" disabled={status === "sending"}>
        {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
      </button>
    </form>
  );
}
