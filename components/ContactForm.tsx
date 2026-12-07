"use client";

import { useState } from "react";

const TO = "hq@mountainhub.africa";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return;
    const subject = String(f.get("subject") || "General enquiry");
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="apply-form card lined" onSubmit={submit}>
      <h2 className="h-card">General enquiry</h2>
      <div className="hp" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input type="text" name="website" id="contact-website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid1">
        <div className="grid2">
          <label className="field" htmlFor="contact-name">
            <span>Name <span className="req">required <b aria-hidden="true">*</b></span></span>
            <input type="text" name="name" id="contact-name" required autoComplete="name" maxLength={200} />
          </label>
          <label className="field" htmlFor="contact-email">
            <span>Email address <span className="req">required <b aria-hidden="true">*</b></span></span>
            <input type="email" name="email" id="contact-email" required autoComplete="email" maxLength={254} />
          </label>
        </div>
        <label className="field" htmlFor="contact-subject">
          <span>Subject</span>
          <input type="text" name="subject" id="contact-subject" maxLength={200} />
        </label>
        <label className="field" htmlFor="contact-message">
          <span>Message <span className="req">required <b aria-hidden="true">*</b></span></span>
          <textarea name="message" id="contact-message" required maxLength={5000} rows={5} />
        </label>
      </div>
      <div className="actions"><button type="submit" className="pill pill-orange">Send message</button></div>
      {sent && <p className="small" role="status">Your email app should now be open with your message. Send it from there.</p>}
      <p className="small muted">We reply within two working days.</p>
    </form>
  );
}
