"use client";

import { useEffect, useRef, useState } from "react";

const REGIONS = ["Adamawa", "Centre", "East", "Far North", "Littoral", "North", "North-West", "West", "South", "South-West"];
const PROGRAMMES: [string, boolean][] = [
  ["MHTech Internship", false],
  ["Design Bootcamp", false],
  ["Call for Applications IYBA WE4A", false],
  ["National Innovation Bootcamp", false],
  ["Tech Acceleration Fellowship 2026", true],
  ["MTN Startup Studio Cohort 04", true],
  ["AIMS Commercialization Lab", true],
];
const SLUGS: Record<string, string> = {
  "mhtech-internship": "MHTech Internship",
  "design-bootcamp": "Design Bootcamp",
  "greensmeapplication": "Call for Applications IYBA WE4A",
  "national-innovation-bootcamp": "National Innovation Bootcamp",
};
const HEARD = ["Social media", "Friend or colleague", "A Mountain Hub event", "A partner organisation", "An internet search", "Other"];
const STEPS = ["You", "What you are building", "Programme"];

const KEY = "mh-apply";
const TTL = 30 * 24 * 60 * 60 * 1000;
const TO = "hq@mountainhub.africa";

type Data = Record<string, string>;

const Req = () => <span className="req">required <b aria-hidden="true">*</b></span>;

export default function ApplyForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const loaded = useRef(false);

  // Answers are kept on this device for 30 days.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Date.now() - saved.t < TTL) { setData(saved.data || {}); setStep(saved.step || 1); }
        else localStorage.removeItem(KEY);
      }
    } catch {}
    try {
      const want = new URLSearchParams(window.location.search).get("programme");
      const match = want && SLUGS[want];
      if (match) setData((d) => ({ ...d, programme: match }));
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), step, data })); } catch {}
  }, [step, data]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));
  const v = (k: string) => data[k] ?? "";

  const go = (to: number) => { setStep(to); formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (v("website")) return;
    if (step < 3) { go(step + 1); return; }
    const lines = [
      `Full name: ${v("name")}`, `Email address: ${v("email")}`, `Telephone: ${v("telephone")}`,
      `Region: ${v("region")}`, `Age: ${v("age")}`, "",
      `What stage you are at: ${v("stage")}`, `What you are building or want to learn:`, v("building"), "",
      `Programme: ${v("programme")}`, `How you heard about us: ${v("heard")}${v("heard_other") ? ` (${v("heard_other")})` : ""}`,
    ];
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`Application: ${v("programme")}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setDone(true);
    try { localStorage.removeItem(KEY); } catch {}
  };

  if (done) {
    return (
      <div className="apply-form card lined" role="status">
        <p className="eyebrow">Application</p>
        <h2 className="h-card">Your email app should now be open with your application.</h2>
        <p className="body">Send that email to finish applying. We acknowledge every application. Shortlisting usually takes two to three weeks.</p>
        <div><button type="button" className="pill pill-outline" onClick={() => { setDone(false); setStep(1); setData({}); }}>Start a new application</button></div>
      </div>
    );
  }

  return (
    <div className="stack" style={{ gap: 16 }}>
      <ol className="steps" aria-label="Application steps">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "current" : "";
          return (
            <li key={s} className={state} aria-current={n === step ? "step" : undefined}>
              <span className="n" aria-hidden="true">{n < step ? "✓" : n}</span>{s}
            </li>
          );
        })}
      </ol>

      <form ref={formRef} className="apply-form card lined" onSubmit={submit} noValidate={false}>
        <div className="progress">
          <div className="row"><p className="strong">Step {step} of 3</p><p className="small">Progress saved</p></div>
          <div className="bar"><span style={{ width: `${(step / 3) * 100}%` }} /></div>
        </div>

        <div className="hp" aria-hidden="true">
          <label htmlFor="apply-website">Leave this field empty</label>
          <input type="text" name="website" id="apply-website" tabIndex={-1} autoComplete="off" value={v("website")} onChange={set} />
        </div>

        {step === 1 && (
          <fieldset>
            <legend><h2 className="h-card">About you</h2></legend>
            <div className="grid2">
              <label className="field" htmlFor="apply-name">
                <span>Full name <Req /></span>
                <input type="text" name="name" id="apply-name" required autoComplete="name" maxLength={200} value={v("name")} onChange={set} />
              </label>
              <label className="field" htmlFor="apply-email">
                <span>Email address <Req /></span>
                <input type="email" name="email" id="apply-email" required autoComplete="email" maxLength={254} value={v("email")} onChange={set} />
              </label>
              <div className="field">
                <label htmlFor="apply-telephone">Telephone <Req /></label>
                <input type="tel" name="telephone" id="apply-telephone" required autoComplete="tel" inputMode="tel" maxLength={30} value={v("telephone")} onChange={set} aria-describedby="apply-telephone-hint" />
                <p className="hint" id="apply-telephone-hint">We send application updates by SMS and WhatsApp.</p>
              </div>
              <label className="field" htmlFor="apply-region">
                <span>Region <Req /></span>
                <select name="region" id="apply-region" required value={v("region")} onChange={set}>
                  <option value="">Choose…</option>
                  {REGIONS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <label className="field" htmlFor="apply-age">
                <span>Age</span>
                <input type="text" name="age" id="apply-age" inputMode="numeric" maxLength={3} value={v("age")} onChange={set} />
              </label>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend><h2 className="h-card">What you are building</h2></legend>
            <div className="grid1">
              <label className="field" htmlFor="apply-stage">
                <span>What stage you are at <Req /></span>
                <select name="stage" id="apply-stage" required value={v("stage")} onChange={set}>
                  <option value="">Choose…</option>
                  <option>Idea</option><option>Building</option><option>Trading</option>
                </select>
              </label>
              <label className="field" htmlFor="apply-building">
                <span>What you are building or want to learn <Req /></span>
                <textarea name="building" id="apply-building" required maxLength={2000} rows={5} value={v("building")} onChange={set} />
              </label>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend><h2 className="h-card">Which programme</h2></legend>
            <div className="grid1">
              <label className="field" htmlFor="apply-programme">
                <span>Which programme you are applying to <Req /></span>
                <select name="programme" id="apply-programme" required value={v("programme")} onChange={set}>
                  <option value="">Choose…</option>
                  {PROGRAMMES.map(([p, closed]) => <option key={p} value={p} disabled={closed}>{p}{closed ? " (Closed)" : ""}</option>)}
                </select>
              </label>
              <div className="grid2">
                <label className="field" htmlFor="apply-heard">
                  <span>How you heard about us</span>
                  <select name="heard" id="apply-heard" value={v("heard")} onChange={set}>
                    <option value="">Choose…</option>
                    {HEARD.map((h) => <option key={h}>{h}</option>)}
                  </select>
                </label>
                <label className="field" htmlFor="apply-heard_other">
                  <span>If other, tell us how</span>
                  <input type="text" name="heard_other" id="apply-heard_other" value={v("heard_other")} onChange={set} />
                </label>
              </div>
            </div>
          </fieldset>
        )}

        <div className="actions">
          <button type="submit" className={`pill ${step === 3 ? "pill-orange" : "pill-dark"}`}>{step === 3 ? "Submit application" : "Continue"}</button>
          {step > 1 && <button type="button" className="pill pill-outline" onClick={() => go(step - 1)}>Back</button>}
        </div>
      </form>

      <p className="notice">We acknowledge every application. Shortlisting usually takes two to three weeks.</p>
      <p className="small muted">Your answers are saved as you go, so you can come back to them on this device for 30 days.</p>
    </div>
  );
}
