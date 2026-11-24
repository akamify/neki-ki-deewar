"use client";

import { useRef, useState } from "react";
import { contact, interests, volunteerDraft } from "../lib/contact.mjs";

export default function VolunteerForm() {
  const [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [followUp, setFollowUp] = useState("");
  const inFlight = useRef(false);
  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    inFlight.current = true;
    setBusy(true);
    setMessage("");
    setFollowUp("");
    try {
      const url = volunteerDraft(input);
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (!response.ok || result.status !== "received")
        throw new Error(result.error || "Unable to submit your enquiry.");
      setMessage(
        `Thank you. Your enquiry has been received by ABGSS. Reference: ${result.reference}`,
      );
      setFollowUp(url);
      form.reset();
    } catch (error) {
      setMessage(
        error.name === "TimeoutError" || error.name === "TypeError"
          ? "We could not confirm submission. Please check with ABGSS before submitting again."
          : error.message,
      );
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="donate-panel">
      <div className="micro">VOLUNTEER INTEREST FORM</div>
      <h3>हमसे जुड़ें</h3>
      <form id="volForm" onSubmit={submit} aria-busy={busy}>
        <fieldset
          disabled={busy}
          style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
        >
          <label htmlFor="vol-name">Full Name</label>
          <input
            id="vol-name"
            className="field"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            placeholder="Full Name"
          />
          <label htmlFor="vol-email">Email address</label>
          <input
            id="vol-email"
            className="field"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="you@example.com"
          />
          <label htmlFor="vol-phone">Phone number (optional)</label>
          <input
            id="vol-phone"
            className="field"
            name="phone"
            type="tel"
            autoComplete="tel"
            minLength={7}
            maxLength={25}
            placeholder="Your contact number"
          />
          <label htmlFor="vol-city">City / Location</label>
          <input
            id="vol-city"
            className="field"
            name="city"
            autoComplete="address-level2"
            minLength={2}
            maxLength={120}
            required
            placeholder="City / Location"
          />
          <label htmlFor="vol-interest">I would like to help with...</label>
          <select
            id="vol-interest"
            className="field"
            name="interest"
            required
            defaultValue=""
          >
            <option value="">I would like to help with...</option>
            {interests.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
          <label htmlFor="vol-message">Message (optional)</label>
          <textarea
            id="vol-message"
            className="field"
            name="message"
            maxLength={1500}
            rows={4}
            placeholder="Tell us how you would like to help"
          />
          <div hidden aria-hidden="true">
            <label htmlFor="vol-website">Leave this blank</label>
            <input
              id="vol-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <p className="note">
            Your details will be saved for ABGSS follow-up. After submitting,
            you can also continue on WhatsApp.
          </p>
          <button className="btn full-width" type="submit">
            {busy ? "Submitting enquiry..." : "Send enquiry"}
          </button>
        </fieldset>
      </form>
      <p className="note">
        WhatsApp नहीं है? <a href={`mailto:${contact.email}`}>{contact.email}</a>{" "}
        या <a href={contact.phoneHref}>{contact.phone}</a> पर संपर्क करें।
      </p>
      {followUp && (
        <a
          className="btn line full-width"
          href={followUp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Continue on WhatsApp
        </a>
      )}
      <p className="form-status" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
