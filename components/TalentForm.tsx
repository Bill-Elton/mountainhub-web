"use client";

import { useState } from "react";

const TO = "hq@mountainhub.africa";
const Req = () => <span className="req">required <b aria-hidden="true">*</b></span>;

/** Talent enquiry form. Opens the visitor's email app with the answers filled in. */
export default function TalentForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return;
    const v = (k: string) => String(f.get(k) || "");
    const body = [
      `Name: ${v("name")}`, `Company: ${v("company")}`, `Role: ${v("role")}`, `Email address: ${v("email")}`,
      `Country: ${v("country")}`, `When you need it: ${v("timing")}`, "", "What you need:", v("needs"), "", "Message:", v("message"),
    ].join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`Talent enquiry: ${v("company") || v("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="apply-form card lined" onSubmit={submit}>
      <div className="hp" aria-hidden="true">
        <label htmlFor="talent-website">Leave this field empty</label>
        <input type="text" name="website" id="talent-website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid2">
        <label className="field" htmlFor="talent-name"><span>Name <Req /></span><input id="talent-name" name="name" required autoComplete="name" /></label>
        <label className="field" htmlFor="talent-company"><span>Company</span><input id="talent-company" name="company" autoComplete="organization" /></label>
        <label className="field" htmlFor="talent-role"><span>Role</span><input id="talent-role" name="role" autoComplete="organization-title" /></label>
        <label className="field" htmlFor="talent-email"><span>Email address <Req /></span><input id="talent-email" name="email" type="email" required autoComplete="email" /></label>
        <label className="field" htmlFor="talent-country"><span>Country</span><input id="talent-country" name="country" autoComplete="country-name" /></label>
        <label className="field" htmlFor="talent-timing"><span>When you need it</span><input id="talent-timing" name="timing" /></label>
      </div>
      <div className="grid1">
        <label className="field" htmlFor="talent-needs"><span>What you need</span><textarea id="talent-needs" name="needs" rows={3} /></label>
        <label className="field" htmlFor="talent-message"><span>Message <Req /></span><textarea id="talent-message" name="message" rows={5} required /></label>
      </div>
      <div className="actions"><button type="submit" className="pill pill-orange">Send</button></div>
      {sent && <p className="small" role="status">Your email app should now be open with your enquiry. Send it from there.</p>}
      <p className="small muted">We reply within two working days.</p>
    </form>
  );
}
