"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  word: "pricing",
  heading: "Simple, Transparent Pricing",
  intro: "No hidden fees and no surprises. You always know what you pay and what you get, from the first call to the final key.",
  plan: {
    title: "Personalized real estate support",
    text: "A flexible plan for buyers, sellers, and investors who want expert guidance at every step.",
    modes: [{
      label: "Monthly",
      price: "1200",
      unit: "/ month",
      items: ["One-on-one consultation", "Pricing & negotiation guidance", "Property search & recommendations", "Ongoing support until closing", "Market insights & comparables", "Dedicated support via phone or email"]
    }, {
      label: "Project based",
      price: "3500",
      unit: "/ project",
      items: ["One-on-one consultation", "Pricing & negotiation guidance", "Full search for one property", "Support for one complete transaction", "Detailed market value report", "Priority support until the keys are yours"]
    }],
    includedTitle: "What's included",
    currency: "$",
    cta: "Start your plan",
    href: "#contact"
  },
  call: {
    photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    spots: "3 Spots Available",
    title: "Schedule a discovery call",
    text: "Let's connect and see how we can help you reach your real estate goals.",
    cta: "Book a call",
    href: "#contact",
    emailLabel: "Do you prefer email?",
    email: "anderson@realestate.com"
  }
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, s] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => s(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
let s = e => e < 0 ? 0 : e > 1 ? 1 : e,
  n = (e, t, a) => s((e - t) / (a - t));
function Comp_O() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_L() {
  return <svg viewBox="0 0 20 20" width="1em" height="1em" aria-hidden={!0}>{<circle cx="10" cy="10" r="10" fill="currentColor" />}{<path d="m5.8 10.2 2.8 2.8 5.6-5.8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_C() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden={!0}>{<path d="M21.5 2.5 2.8 10.1c-.8.3-.8 1.5.1 1.8l6.6 2.3 2.3 6.6c.3.9 1.5.9 1.8.1z" fill="currentColor" />}{<path d="m9.5 14.2 6-6" stroke="#FA6E43" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
function Comp_D({
  done: e
}) {
  return e ? <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="m5 12.5 4.5 4.5L19 7.5" />}</svg> : <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden={!0}>{<rect x="8" y="8" width="12" height="12" rx="2" />}{<path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />}</svg>;
}
function Comp_P({
  id: e,
  label: a,
  href: r,
  kind: Comp_I,
  sh: s,
  ghost: n
}) {
  return <a href={r} className={`prz-btn is-${Comp_I} ${s.hover === e ? "is-hover" : ""}`} tabIndex={n ? -1 : void 0} onMouseEnter={n ? void 0 : () => s.setHover(e)} onMouseLeave={n ? void 0 : () => s.setHover(null)}>{<span className="prz-btn-label">{<span className="prz-btn-a">{a}</span>}{<span className="prz-btn-b" aria-hidden={!0}>{a}</span>}</span>}{<span className="prz-btn-box" aria-hidden={!0}>{<span className="prz-btn-arr prz-btn-arr-a">{<Comp_O />}</span>}{<span className="prz-btn-arr prz-btn-arr-b">{<Comp_O />}</span>}</span>}</a>;
}
function Comp_H({
  value: e
}) {
  return <span className="prz-digits">{Array.from(e).map((e, a) => <span className={`prz-digit ${a % 2 ? "from-bottom" : "from-top"}`} style={{
      "--i": a
    }}>{e}</span>)}</span>;
}
function Comp_M({
  sh: e,
  ghost: a
}) {
  let Comp_I = r.plan,
    s = Comp_I.modes[e.mode];
  return <div className="prz-card-in">{<div className="prz-plan-top">{<div>{<h3 className="prz-card-title">{Comp_I.title}</h3>}{<p className="prz-card-text">{Comp_I.text}</p>}</div>}{<div className="prz-toggle" role={a ? void 0 : "tablist"} aria-label={a ? void 0 : "Billing"}>{Comp_I.modes.map((r, Comp_I) => <button type="button" className={`prz-tab ${e.mode === Comp_I ? "is-on" : ""}`} role={a ? void 0 : "tab"} aria-selected={a ? void 0 : e.mode === Comp_I} tabIndex={a ? -1 : void 0} onClick={a ? void 0 : () => e.setMode(Comp_I)}>{r.label}</button>)}</div>}</div>}{<span className="prz-rule" aria-hidden={!0} />}{<p className="prz-inc">{Comp_I.includedTitle}</p>}{<ul className="prz-items">{s.items.map((a, r) => <li>{<span className="prz-check">{<Comp_L />}</span>}{<span className={`prz-type ${e.typed && Comp_I.modes.some(e => e.items[r] !== a) ? "is-typing" : ""}`} aria-label={a}>{Array.from(a).map((e, a) => <span className="prz-tc" style={{
            "--c": a
          }} aria-hidden={!0}>{e}</span>)}</span>}</li>)}</ul>}{<div className="prz-strip">{<p className="prz-price" aria-live={a ? void 0 : "polite"}>{<span className="prz-cur">{Comp_I.currency}</span>}{<Comp_H value={s.price} />}{<span className="prz-unit">{s.unit}</span>}</p>}{<Comp_P id="plan" label={Comp_I.cta} href={Comp_I.href} kind="fill" sh={e} ghost={a} />}</div>}</div>;
}
function Comp_F({
  sh: e,
  ghost: a
}) {
  let Comp_I = r.call;
  return <div className="prz-card-in">{<div className="prz-call-top">{<img className="prz-avatar" src={Comp_I.photo} alt={a ? "" : "Anderson"} />}{<span className="prz-spots">{<span className="prz-live" aria-hidden={!0} />}{Comp_I.spots}</span>}</div>}{<h3 className="prz-card-title prz-call-title">{Comp_I.title}</h3>}{<p className="prz-card-text">{Comp_I.text}</p>}{<div className="prz-call-cta">{<Comp_P id="call" label={Comp_I.cta} href={Comp_I.href} kind="line" sh={e} ghost={a} />}</div>}{<div className="prz-mail">{<span className="prz-mail-ic" aria-hidden={!0}>{<Comp_C />}</span>}{<div className="prz-mail-txt">{<p className="prz-mail-label">{Comp_I.emailLabel}</p>}{<a className="prz-mail-addr" href={`mailto:${Comp_I.email}`} tabIndex={a ? -1 : void 0}>{Comp_I.email}</a>}</div>}{<button type="button" className={`prz-copy ${e.copied ? "is-done" : ""}`} onClick={a ? void 0 : e.copy} tabIndex={a ? -1 : void 0} aria-label={a ? void 0 : e.copied ? "Email copied" : "Copy email"}>{<Comp_D done={e.copied} />}{<span className="prz-copy-tip">{e.copied ? "Copied" : "Copy"}</span>}</button>}</div>}</div>;
}
function Comp_V({
  className: e,
  style: a,
  render: r
}) {
  return <article className={`prz-card ${e}`} style={a}>{r(!1)}</article>;
}
function Comp_U() {
  let [e, a] = Comp_I(.25),
    s = r.word;
  return <div ref={e} className={`prz-top ${a ? "is-in" : ""}`}>{<h2 className="prz-word">{s}</h2>}</div>;
}
function Comp_G() {
  let [e, a] = Comp_I(.3);
  return <div ref={e} className={`prz-meta ${a ? "is-in" : ""}`}>{<div className="prz-meta-left">{<p className="prz-heading" aria-label={r.heading}>{r.heading.split(" ").map((e, a, r) => <span className="prz-hw" aria-hidden={!0}>{Array.from(e).map((e, Comp_I) => <span className="prz-hl" style={{
            "--i": r.slice(0, a).join("").length + Comp_I
          }}>{e}</span>)}{a < r.length - 1 ? " " : ""}</span>)}</p>}{<p className="prz-intro">{r.intro}</p>}</div>}</div>;
}
function Comp_X({
  children: e
}) {
  let [a, r] = Comp_I(.15);
  return <div ref={a} className={`prz-row ${r ? "is-in" : ""}`}>{e}</div>;
}
function Comp_B({
  children: e
}) {
  let [a, r] = Comp_I(.2);
  return <div ref={a} className={`prz-mwrap ${r ? "is-in" : ""}`}>{e}</div>;
}
let y = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600;700&display=swap");
`,
  w = `
.prz {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --dark: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --line: #121212;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --cond: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.prz *, .prz *::before, .prz *::after { box-sizing: border-box; }
.prz h2, .prz h3, .prz p, .prz ul { margin: 0; padding: 0; }
.prz ul { list-style: none; }

/* ---------- giant word (same entrance as "services" / "process") ---------- */
.prz-top { container-type: inline-size; }
.prz-word {
  font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap;
  font-size: calc((100cqw - 2 * var(--pad)) / 4.11); line-height: 1.32; text-align: center; /* centred in the section */
  transform-origin: 50% 100%; opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6);
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.prz-top.is-in .prz-word { opacity: 1; transform: none; }
.prz-top .prz-word { padding-bottom: 0.2em; } /* keeps the p / g tails clear of the pinned stage below */

/* ---------- heading row ---------- */
.prz-meta { display: flex; justify-content: space-between; align-items: flex-end; background: var(--paper); }
.prz-heading { font-weight: 500; letter-spacing: -0.03em; }
.prz-hw { display: inline-block; white-space: pre; }
.prz-hl {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.15s + var(--i) * 0.035s);
}
.prz-meta.is-in .prz-hl { opacity: 1; filter: blur(0); transform: none; }
.prz-intro { color: var(--muted); opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease) 0.5s, transform 0.9s var(--ease) 0.5s; }
.prz-meta.is-in .prz-intro { opacity: 1; transform: none; }

/* ---------- cards ---------- */
/* each card reads its colours from variables; the dark copy swaps them */
/* --dk (0 → 1) blends every card colour from light to dark, so the whole card changes at once.
   (its own name: a registered "--d" would break the "--d" delay timers used by other sections) */
@property --dk { syntax: "<number>"; inherits: true; initial-value: 0; }
.prz-card {
  --k: calc(var(--dk, 0) * 100%);
  --c-bg: color-mix(in srgb, #121212 var(--k), #FFFFFF);
  --c-fg: color-mix(in srgb, #F7F6F3 var(--k), #121212);
  --c-muted: color-mix(in srgb, rgba(247, 246, 243, 0.66) var(--k), rgba(18, 18, 18, 0.62));
  --c-hair: color-mix(in srgb, rgba(247, 246, 243, 0.14) var(--k), #D9D7D2);
  --c-strip: color-mix(in srgb, #1C1C1C var(--k), #EFECE6);
  --c-tab: color-mix(in srgb, rgba(247, 246, 243, 0.22) var(--k), rgba(18, 18, 18, 0.18));
  position: relative; overflow: hidden; background: var(--c-bg); color: var(--c-fg);
  display: flex; flex-direction: column; /* the inner column always fills the card */
  border: 1px solid color-mix(in srgb, #121212 var(--k), #D9D7D2);
}
.prz-card-in { position: relative; flex: 1; display: flex; flex-direction: column; }
/* the gap above the price strip / email row grows or shrinks with the card height */
.prz-card-title { font-weight: 600; letter-spacing: -0.02em; color: var(--c-fg); }
.prz-card-text { color: var(--c-muted); }
.prz-rule { display: block; height: 1px; background: var(--c-hair); }

/* plan card */
.prz-plan-top { display: flex; justify-content: space-between; align-items: flex-start; }
.prz-toggle { flex: none; display: flex; }
.prz-tab {
  font: inherit; font-weight: 500; cursor: pointer; background: transparent; color: var(--c-fg);
  border: 1px solid var(--c-tab); transition: background-color 0.4s var(--ease), color 0.4s var(--ease), border-color 0.4s var(--ease);
}
.prz-tab + .prz-tab { border-left: 0; }
.prz-tab.is-on { background: var(--brand); border-color: var(--brand); color: #fff; }
.prz-tab:not(.is-on):hover { background: var(--c-strip); }
.prz-tab:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.prz-inc { color: var(--c-fg); font-weight: 500; }
.prz-items { display: grid; grid-template-columns: 1fr 1fr; }
.prz-items li { display: flex; align-items: center; color: var(--c-fg); }
.prz-check { flex: none; display: grid; place-items: center; color: var(--brand); }
/* list lines that change type in from left to right */
.prz-type { display: inline; }
.prz-tc { display: inline; }
.prz-type.is-typing .prz-tc { animation: przType 0.3s linear calc(var(--c) * 0.022s) both; }
@keyframes przType { from { opacity: 0; } to { opacity: 1; } }
/* cards glide in from the sides of the screen */
.prz-row > .prz-card, .prz-mwrap > .prz-card { opacity: 0; transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s var(--ease); }
.prz-row > .prz-plan, .prz-list .prz-mwrap:first-child > .prz-card { transform: translateX(-60vw); }
.prz-row > .prz-call, .prz-list .prz-mwrap:last-child > .prz-card { transform: translateX(60vw); }
.prz-row.is-in > .prz-card, .prz-list .prz-mwrap.is-in > .prz-card { opacity: 1; transform: none; }
.prz-row.is-in > .prz-call { transition-delay: 0.08s; }
.prz-strip { margin-top: auto; display: flex; justify-content: space-between; align-items: center; background: var(--c-strip); }
.prz-price { display: flex; align-items: baseline; color: var(--c-fg); white-space: nowrap; }
.prz-cur { font-weight: 600; }
.prz-digits { display: inline-flex; overflow: hidden; font-family: var(--heading); font-weight: 400; }
.prz-digit { display: block; animation: 0.7s var(--ease) calc(var(--i) * 0.05s) both; }
.prz-digit.from-top { animation-name: przFromTop; }
.prz-digit.from-bottom { animation-name: przFromBottom; }
@keyframes przFromTop { from { transform: translateY(-100%); } to { transform: none; } }
@keyframes przFromBottom { from { transform: translateY(100%); } to { transform: none; } }
.prz-unit { color: var(--c-muted); animation: przFade 0.6s var(--ease) 0.15s both; }
@keyframes przFade { from { opacity: 0; transform: translateY(8px); } }

/* call card */
.prz-call-top { display: flex; justify-content: space-between; align-items: flex-start; }
.prz-avatar { display: block; border-radius: 50%; object-fit: cover; background: var(--c-strip); }
.prz-spots { display: inline-flex; align-items: center; color: var(--c-muted); font-weight: 500; white-space: nowrap; }
.prz-live { position: relative; width: 8px; height: 8px; border-radius: 50%; background: #22C55E; flex: none; }
.prz-live::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #22C55E; animation: przPulse 1.8s ease-out infinite; }
@keyframes przPulse { from { transform: scale(1); opacity: 0.6; } to { transform: scale(2.6); opacity: 0; } }
.prz-mail { margin-top: auto; display: flex; align-items: center; background: var(--c-strip); }
.prz-mail-ic { flex: none; display: grid; place-items: center; background: var(--brand); color: #fff; }
.prz-mail-txt { min-width: 0; flex: 1; }
.prz-mail-label { color: var(--c-muted); }
.prz-mail-addr { display: block; color: var(--c-fg); font-weight: 600; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.prz-mail-addr:hover { color: var(--brand); }
.prz-copy {
  position: relative; flex: none; display: grid; place-items: center; padding: 0; cursor: pointer;
  background: transparent; border: 0; color: var(--c-fg); transition: color 0.3s var(--ease), transform 0.3s var(--ease);
}
.prz-copy:hover, .prz-copy.is-done { color: var(--brand); }
.prz-copy:active { transform: scale(0.9); }
.prz-copy-tip {
  position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translate(-50%, 4px); opacity: 0;
  padding: 3px 8px; font-size: 11px; font-weight: 500; white-space: nowrap; color: #fff; background: var(--ink);
  pointer-events: none; transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}
.prz-copy:hover .prz-copy-tip, .prz-copy.is-done .prz-copy-tip { opacity: 1; transform: translate(-50%, 0); }

/* buttons: label box + arrow box */
.prz-btn { display: inline-flex; align-items: stretch; text-decoration: none; flex: none; }
.prz-btn-label { position: relative; display: grid; align-items: center; overflow: hidden; white-space: nowrap; font-weight: 500; }
.prz-btn-a, .prz-btn-b { grid-area: 1 / 1; display: block; transition: transform 0.6s var(--ease); }
.prz-btn-b { transform: translateY(300%); }
.prz-btn-box { position: relative; flex: none; overflow: hidden; }
.prz-btn-arr { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
.prz-btn-arr-b { transform: translateX(-120%); }
.prz-btn.is-hover .prz-btn-a { transform: translateY(-300%); }
.prz-btn.is-hover .prz-btn-b { transform: none; }
.prz-btn.is-hover .prz-btn-arr-a { transform: translateX(120%); }
.prz-btn.is-hover .prz-btn-arr-b { transform: none; }
.prz-btn:active { transform: scale(0.98); }
.prz-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
/* orange: "Start your plan" */
.prz-btn.is-fill .prz-btn-label, .prz-btn.is-fill .prz-btn-box { background: var(--brand); color: #fff; }
.prz-btn.is-fill .prz-btn-box { box-shadow: inset 1px 0 0 rgba(0, 0, 0, 0.14); }
/* outline + dark arrow: "Book a call" */
.prz-btn.is-line .prz-btn-label { color: var(--c-fg); box-shadow: inset 0 0 0 1px var(--c-fg); }
.prz-btn.is-line .prz-btn-box { background: var(--c-fg); color: var(--c-bg); transition: background-color 0.4s var(--ease); }
.prz-btn.is-line.is-hover .prz-btn-box { background: var(--brand); color: #fff; }

/* ---------- desktop (1440 design) ---------- */
.prz-d { --u: calc(100vw / 1440); --pad: calc(52 * var(--u)); } /* same side gap as Services */
.prz-d .prz-top { padding: calc(120 * var(--u)) var(--pad) calc(20 * var(--u)); }
.prz-d .prz-track { position: relative; z-index: 2; height: 260vh; }
.prz-d .prz-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--paper); overflow: hidden; } /* cards waiting off-screen never widen the page */
.prz-d .prz-meta { flex: none; padding: calc(84 * var(--u)) var(--pad) calc(48 * var(--u)); }
.prz-d .prz-heading { font-size: calc(38 * var(--u)); line-height: 1.15; }
.prz-d .prz-intro { margin-top: calc(14 * var(--u)); max-width: calc(560 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prz-d .prz-row {
  flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr calc(450 * var(--u));
  gap: calc(20 * var(--u)); padding: 0 var(--pad) calc(24 * var(--u));
}
.prz-d .prz-card-in { padding: calc(36 * var(--u)); } /* same gap top and bottom */
.prz-d .prz-card-title { font-size: calc(30 * var(--u)); line-height: 1.2; }
.prz-d .prz-card-text { margin-top: calc(10 * var(--u)); max-width: calc(470 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prz-d .prz-tab { height: calc(56 * var(--u)); padding: 0 calc(24 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-tab.is-on { padding: 0 calc(40 * var(--u)); }
.prz-d .prz-plan .prz-rule { margin-top: calc(28 * var(--u)); }
.prz-d .prz-inc { margin-top: calc(24 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-items { margin-top: calc(16 * var(--u)); padding-bottom: calc(28 * var(--u)); column-gap: calc(28 * var(--u)); row-gap: calc(14 * var(--u)); }
.prz-d .prz-items li { gap: calc(12 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.35; }
.prz-d .prz-check { font-size: calc(20 * var(--u)); }
.prz-d .prz-strip { margin: auto calc(-20 * var(--u)) 0; padding: calc(20 * var(--u)) calc(20 * var(--u)) calc(20 * var(--u)) calc(24 * var(--u)); }
.prz-d .prz-price { gap: calc(6 * var(--u)); }
.prz-d .prz-cur { font-size: calc(26 * var(--u)); }
.prz-d .prz-digits { font-size: calc(46 * var(--u)); line-height: 1.4; }
.prz-d .prz-unit { margin-left: calc(6 * var(--u)); font-size: max(13px, calc(19 * var(--u))); }
.prz-d .prz-btn { height: calc(56 * var(--u)); min-height: 40px; }
.prz-d .prz-btn-label { padding: 0 calc(36 * var(--u)); font-size: max(13px, calc(16 * var(--u))); }
.prz-d .prz-btn-box { width: calc(56 * var(--u)); min-width: 40px; font-size: calc(20 * var(--u)); }
.prz-d .prz-avatar { width: calc(80 * var(--u)); height: calc(80 * var(--u)); }
.prz-d .prz-spots { gap: calc(8 * var(--u)); padding-top: calc(28 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-call-title { margin-top: calc(34 * var(--u)); }
.prz-d .prz-call .prz-card-text { max-width: calc(380 * var(--u)); }
.prz-d .prz-call-cta { margin-top: calc(28 * var(--u)); padding-bottom: calc(28 * var(--u)); } /* smallest gap above the email row */
.prz-d .prz-mail { margin: auto calc(-20 * var(--u)) 0; padding: calc(20 * var(--u)); gap: calc(18 * var(--u)); }
.prz-d .prz-mail-ic { width: calc(64 * var(--u)); height: calc(64 * var(--u)); font-size: calc(26 * var(--u)); }
.prz-d .prz-mail-label { font-size: max(12px, calc(15 * var(--u))); }
.prz-d .prz-mail-addr { margin-top: calc(4 * var(--u)); font-size: max(13px, calc(18 * var(--u))); }
.prz-d .prz-copy { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(20 * var(--u)); }

/* ---------- mobile ---------- */
.prz-m { --pad: 20px; }
.prz-m .prz-top { padding: 64px 20px 8px; }
.prz-m .prz-meta { flex-direction: column; align-items: stretch; gap: 24px; padding: 24px 20px 32px; }
.prz-m .prz-heading { font-size: 26px; line-height: 1.15; }
.prz-m .prz-intro { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.prz-m .prz-list { display: flex; flex-direction: column; gap: 16px; padding: 0 20px 56px; overflow: hidden; }
.prz-m .prz-card { --dk: 0; }
.prz-m .prz-mwrap > .prz-card { transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s var(--ease), --dk 0.9s var(--ease); }
.prz-m .prz-mwrap.is-in .prz-card { --dk: 1; }
.prz-m .prz-card-in { padding: 24px 20px; }
.prz-m .prz-plan-top { flex-direction: column; gap: 20px; }
.prz-m .prz-card-title { font-size: 22px; line-height: 1.25; }
.prz-m .prz-card-text { margin-top: 8px; font-size: 15px; line-height: 1.5; }
.prz-m .prz-tab { height: 44px; padding: 0 18px; font-size: 14px; }
.prz-m .prz-plan .prz-rule { margin-top: 22px; }
.prz-m .prz-inc { margin-top: 20px; font-size: 14px; }
.prz-m .prz-items { margin-top: 14px; padding-bottom: 24px; grid-template-columns: 1fr; row-gap: 12px; }
.prz-m .prz-items li { gap: 10px; font-size: 15px; line-height: 1.4; }
.prz-m .prz-check { font-size: 18px; }
.prz-m .prz-strip { margin: auto -12px 0; padding: 16px 12px; flex-direction: column; align-items: stretch; gap: 14px; }
.prz-m .prz-price { gap: 4px; }
.prz-m .prz-cur { font-size: 20px; }
.prz-m .prz-digits { font-size: 34px; line-height: 1.4; }
.prz-m .prz-unit { margin-left: 4px; font-size: 15px; }
.prz-m .prz-btn { height: 50px; }
.prz-m .prz-btn-label { flex: 1; padding: 0 22px; font-size: 15px; }
.prz-m .prz-btn-box { width: 50px; font-size: 18px; }
.prz-m .prz-avatar { width: 64px; height: 64px; }
.prz-m .prz-spots { gap: 8px; padding-top: 20px; font-size: 13px; }
.prz-m .prz-call-title { margin-top: 24px; }
.prz-m .prz-call-cta { margin-top: 22px; padding-bottom: 24px; }
.prz-m .prz-mail { margin: auto -12px 0; padding: 14px 12px; gap: 12px; }
.prz-m .prz-mail-ic { width: 48px; height: 48px; font-size: 20px; }
.prz-m .prz-mail-label { font-size: 13px; }
.prz-m .prz-mail-addr { margin-top: 2px; font-size: 15px; }
.prz-m .prz-copy { width: 34px; height: 34px; font-size: 18px; }

/* ---------- tablet, portrait: the cards keep a sensible height instead of filling the tall screen ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .prz-d .prz-row { flex: none; height: min(640px, 58vh); }
  .prz-d .prz-stage { justify-content: center; }
  .prz-d .prz-meta { padding-top: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .prz-word, .prz-hl, .prz-intro { transition: none !important; transform: none !important; opacity: 1 !important; filter: none !important; }
  .prz-tc, .prz-digit, .prz-unit, .prz-live::after { animation: none !important; }
}
`;
export default function Section09_Services() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_I = (0, a.useRef)(null),
    [Comp_O, Comp_L] = (0, a.useState)(0),
    [Comp_C, Comp_D] = (0, a.useState)(!1),
    [Comp_P, Comp_H] = (0, a.useState)(null),
    [j, z] = (0, a.useState)(!1),
    k = (0, a.useRef)(0);
  (0, a.useEffect)(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = 0,
      a = 0,
      r = 0,
      Comp_O = () => {
        let t = e.getBoundingClientRect(),
          r = Math.max(1, e.offsetHeight - window.innerHeight);
        a = s(-t.top / r);
      },
      Comp_L = () => {
        t = requestAnimationFrame(Comp_L), r += (a - r) * .14, 5e-4 > Math.abs(a - r) && (r = a);
        let Comp_I = r,
          s = n(Comp_I, .05, .2) - n(Comp_I, .52, .66),
          Comp_O = n(Comp_I, .52, .66);
        e.style.setProperty("--d0", s.toFixed(4)), e.style.setProperty("--d1", Comp_O.toFixed(4));
      };
    return Comp_O(), window.addEventListener("scroll", Comp_O, {
      passive: !0
    }), window.addEventListener("resize", Comp_O), t = requestAnimationFrame(Comp_L), () => {
      window.removeEventListener("scroll", Comp_O), window.removeEventListener("resize", Comp_O), cancelAnimationFrame(t);
    };
  }, [Comp_I]), (0, a.useEffect)(() => () => window.clearTimeout(k.current), []);
  let N = {
      typed: Comp_C,
      mode: Comp_O,
      setMode: e => {
        Comp_D(!0), Comp_L(e);
      },
      hover: Comp_P,
      setHover: Comp_H,
      copied: j,
      copy: () => {
        let e = r.call.email,
          t = () => {
            z(!0), window.clearTimeout(k.current), k.current = window.setTimeout(() => z(!1), 1600);
          };
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(t, t) : t();
      }
    },
    E = e => <Comp_M sh={N} ghost={e} />,
    M = e => <Comp_F sh={N} ghost={e} />;
  return <section id="pricing" className={`prz ${e ? "prz-d" : "prz-m"}`}>{<style>{y + w}</style>}{<Comp_U />}{e ? <div ref={Comp_I} className="prz-track">{<div className="prz-stage">{<Comp_G />}{<Comp_X>{<Comp_V className="prz-plan" style={{
            "--dk": "var(--d0, 0)"
          }} render={E} />}{<Comp_V className="prz-call" style={{
            "--dk": "var(--d1, 0)"
          }} render={M} />}</Comp_X>}</div>}</div> : <React.Fragment>{<Comp_G />}{<div className="prz-list">{<Comp_B>{<Comp_V className="prz-plan" render={E} />}</Comp_B>}{<Comp_B>{<Comp_V className="prz-call" render={M} />}</Comp_B>}</div>}</React.Fragment>}</section>;
}