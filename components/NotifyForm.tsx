"use client";

import { useState } from "react";

const TO = "hq@mountainhub.africa";

/** "Tell me when it opens" form for closed programmes. Opens the visitor's email app, like the other forms on this static site. */
export default function NotifyForm({ programme }: { programme: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return;
    const body = `Please tell me when the next intake of ${programme} opens.\n\n${f.get("name") || ""}\n${f.get("email")}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`Next intake: ${programme}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="apply-form card lined" onSubmit={submit} style={{ padding: 32 }}>
      <div className="hp" aria-hidden="true">
        <label htmlFor="notify-website">Leave this field empty</label>
        <input type="text" name="website" id="notify-website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid2">
        <label className="field" htmlFor="notify-email">
          <span>Email address <span className="req">required <b aria-hidden="true">*</b></span></span>
          <input type="email" name="email" id="notify-email" required autoComplete="email" />
        </label>
        <label className="field" htmlFor="notify-name">
          <span>Name</span>
          <input type="text" name="name" id="notify-name" autoComplete="name" />
        </label>
      </div>
      <div className="actions"><button type="submit" className="pill pill-dark">Tell me when it opens</button></div>
      {sent && <p className="small" role="status">Your email app should now be open with your request. Send it from there.</p>}
    </form>
  );
}
