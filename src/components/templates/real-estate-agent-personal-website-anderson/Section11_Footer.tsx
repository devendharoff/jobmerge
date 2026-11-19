// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  newsletter: {
    title: "Stay connected",
    text: "Join our newsletter for exclusive property listings, market insights, and real estate tips—straight to your inbox.",
    placeholder: "Enter your email address*",
    thanks: "Thanks! You're on the list."
  },
  linksTitle: "Main links",
  links: [[{
    label: "Home",
    href: "#top"
  }, {
    label: "About Me",
    href: "#about"
  }, {
    label: "Properties",
    href: "#work"
  }, {
    label: "Services",
    href: "#services"
  }, {
    label: "Pricing",
    href: "#pricing"
  }], [{
    label: "Reviews",
    href: "#reviews"
  }, {
    label: "Contact Us",
    href: "#contact"
  }]],
  contactTitle: "Get in touch",
  phone: "+1 (415) 555-0167",
  email: "anderson@realestate.com",
  officeTitle: "Office",
  address: ["1238 Echo Ridge Blvd, Suite 400", "San Francisco, CA 94103, United States"],
  copyright: "© 2026 Anderson. All rights reserved.",
  credit: {
    label: "Powered by Jiro.build",
    href: "https://jiro.build"
  },
  socials: [{
    name: "Facebook",
    href: "#",
    icon: "fb"
  }, {
    name: "X",
    href: "#",
    icon: "x"
  }, {
    name: "Instagram",
    href: "#",
    icon: "ig"
  }, {
    name: "LinkedIn",
    href: "#",
    icon: "in"
  }],
  bigName: "ANDERSON"
};
function Comp_I(e = .2) {
  let t = React.useRef(null),
    [r, Comp_S] = React.useState(!1);
  return React.useEffect(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => Comp_S(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_S() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_N({
  name: e
}) {
  let a = {
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em",
    "aria-hidden": !0
  };
  switch (e) {
    case "phone":
      return <svg {...a} fill="currentColor">{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
    case "mail":
      return <svg {...a} fill="currentColor">{<path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.1L2 6.4V6a1 1 0 0 1 1-1zm-1 3.7 10 6.1 10-6.1V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />}</svg>;
    case "pin":
      return <svg {...a} fill="currentColor">{<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" fillRule="evenodd" />}</svg>;
    case "fb":
      return <svg {...a} fill="currentColor">{<path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z" />}</svg>;
    case "x":
      return <svg {...a} fill="currentColor">{<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />}</svg>;
    case "ig":
      return <svg {...a} fill="none" stroke="currentColor" strokeWidth="2">{<rect x="3" y="3" width="18" height="18" rx="5" />}{<circle cx="12" cy="12" r="4" />}{<circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />}</svg>;
    default:
      return <svg {...a} fill="currentColor">{<path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1.8 7.4V18h2.6v-7.6zm1.3-3.9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10 10.4V18h2.6v-4c0-1.1.2-2.1 1.5-2.1s1.3 1.2 1.3 2.2V18H18v-4.4c0-2.2-.5-3.9-3-3.9-1.2 0-2 .6-2.4 1.3v-1.1z" />}</svg>;
  }
}
function Comp_O({
  label: e,
  href: a
}) {
  return <a href={a} className="ftr-link">{<span className="ftr-link-a">{e}</span>}{<span className="ftr-link-b" aria-hidden={!0}>{e}</span>}</a>;
}
function Comp_L() {
  let e = r.newsletter,
    [Comp_I, Comp_N] = React.useState(!1);
  return <div className="ftr-col ftr-news" style={{
    "--k": 0
  }}>{<h2 className="ftr-title" aria-label={e.title}>{Array.from(e.title).map((e, a) => <span className="ftr-tl" style={{
        "--i": a
      }} aria-hidden={!0}>{" " === e ? " " : e}</span>)}</h2>}{<p className="ftr-text">{e.text}</p>}{Comp_I ? <p className="ftr-thanks" role="status">{e.thanks}</p> : <form className="ftr-form" onSubmit={e => {
      e.preventDefault(), e.currentTarget.checkValidity() && Comp_N(!0);
    }}>{<input className="ftr-input" type="email" required={!0} placeholder={e.placeholder} aria-label="Email address" />}{<button className="ftr-send" type="submit" aria-label="Subscribe">{<span className="ftr-send-a">{<Comp_S />}</span>}{<span className="ftr-send-b">{<Comp_S />}</span>}</button>}</form>}</div>;
}
function Comp_C({
  play: e
}) {
  let a = r.bigName;
  return <p className={`ftr-big ${e ? "is-in" : ""}`} aria-label={a}>{<span className="ftr-big-run" aria-hidden={!0}>{Array.from(a).map((e, a) => <span className={`ftr-bl ${a % 2 ? "from-bottom" : "from-top"}`} style={{
        "--i": a
      }}>{<span className="ftr-bl-in">{e}</span>}</span>)}</span>}</p>;
}
let d = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  p = `
.ftr-wrap {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.58);
  --rule: rgba(247, 246, 243, 0.14);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 1;
  background: var(--dark);
}
.ftr { box-sizing: border-box; background: var(--dark); color: var(--fg); font-family: var(--body); -webkit-font-smoothing: antialiased; overflow: hidden; }
.ftr *, .ftr *::before, .ftr *::after { box-sizing: border-box; }
.ftr h2, .ftr p, .ftr ul { margin: 0; padding: 0; }
.ftr ul { list-style: none; }
.ftr a { color: inherit; text-decoration: none; }

/* ---------- top row ---------- */
.ftr-top { display: grid; align-items: start; }
.ftr-div { display: block; width: 1px; align-self: stretch; background: var(--rule); transform: scaleY(0); transform-origin: top; transition: transform 1.2s var(--ease) 0.2s; }
.ftr-top.is-in .ftr-div { transform: none; }
.ftr-col > * { opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); transition-delay: calc(0.15s + var(--k) * 0.12s); }
.ftr-col > .ftr-title { opacity: 1; transform: none; }
.ftr-top.is-in .ftr-col > * { opacity: 1; transform: none; }

.ftr-title { font-weight: 600; letter-spacing: -0.03em; white-space: nowrap; }
.ftr-tl { display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px); transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease); transition-delay: calc(0.1s + var(--i) * 0.035s); }
.ftr-top.is-in .ftr-tl { opacity: 1; filter: blur(0); transform: none; }
.ftr-text { color: var(--muted); }

.ftr-form { display: flex; }
.ftr-input {
  flex: 1; min-width: 0; font: inherit; color: var(--fg); background: #141414; border: 1px solid rgba(247, 246, 243, 0.22); border-right: 0;
  outline: none; transition: border-color 0.3s var(--ease);
}
.ftr-input::placeholder { color: var(--muted); }
.ftr-input:focus { border-color: var(--brand); }
.ftr-send { position: relative; flex: none; overflow: hidden; border: 0; padding: 0; cursor: pointer; background: var(--brand); color: #fff; }
.ftr-send > span { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
.ftr-send-b { transform: translateX(-120%); }
.ftr-send:hover .ftr-send-a { transform: translateX(120%); }
.ftr-send:hover .ftr-send-b { transform: none; }
.ftr-send:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
.ftr-thanks { color: var(--brand); font-weight: 500; }

.ftr-label { color: var(--muted); }
.ftr-link-cols { display: flex; }
.ftr-list { display: flex; flex-direction: column; }
.ftr-link { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
.ftr-link-a, .ftr-link-b { display: block; transition: transform 0.6s var(--ease); }
.ftr-link-b { position: absolute; left: 0; top: 100%; color: var(--brand); }
.ftr-link:hover .ftr-link-a, .ftr-link:hover .ftr-link-b { transform: translateY(-100%); }
.ftr-link:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }

.ftr-row { display: flex; align-items: flex-start; transition: color 0.3s var(--ease); }
a.ftr-row:hover { color: var(--brand); }
.ftr-ic { flex: none; display: grid; place-items: center; color: var(--brand); }

/* ---------- bottom row + big name ---------- */
.ftr-meta { display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; text-transform: uppercase; font-weight: 500; letter-spacing: 0.01em; }
.ftr-meta > * { opacity: 0; transform: translateY(16px); transition: opacity 0.8s var(--ease), transform 0.8s var(--ease); }
.ftr-bottom.is-in .ftr-meta > * { opacity: 1; transform: none; }
.ftr-bottom.is-in .ftr-meta > :nth-child(2) { transition-delay: 0.08s; }
.ftr-bottom.is-in .ftr-meta > :nth-child(3) { transition-delay: 0.16s; }
.ftr-credit { justify-self: end; transition: color 0.3s var(--ease); }
.ftr-credit:hover { color: var(--brand); }
.ftr-social { display: flex; align-items: center; align-self: center; }
.ftr-social li { display: flex; align-items: center; }
.ftr-social li + li::before { content: ""; display: block; width: 1px; background: rgba(247, 246, 243, 0.3); }
.ftr-social a { display: grid; place-items: center; transition: color 0.3s var(--ease), transform 0.4s var(--ease); }
.ftr-social a:hover { color: var(--brand); transform: translateY(-2px); }

/* big name: the word glides in from the right while each letter drops in from above or rises
   from below (they alternate) and fades in; everything goes back when the footer leaves */
.ftr-big { font-family: var(--heading); font-weight: 400; color: rgba(247, 246, 243, 0.4); /* white at 40% */ white-space: nowrap; text-align: center; overflow: visible; }
.ftr-big-run { display: inline-block; transform: translateX(85vw); transition: transform 1.9s cubic-bezier(0.19, 1, 0.22, 1); }
.ftr-bl { display: inline-block; opacity: 0; transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.75s ease-out; transition-delay: calc(var(--i) * 0.075s); }
.ftr-bl.from-top { transform: translateY(-44vh); }
.ftr-bl.from-bottom { transform: translateY(44vh); }
.ftr-big.is-in .ftr-big-run { transform: none; }
.ftr-big.is-in .ftr-bl { opacity: 1; transform: none; }
/* hover: a wave runs through the letters, left to right */
.ftr-bl-in { display: inline-block; }
.ftr-big:hover .ftr-bl-in { animation: ftrWave 0.9s cubic-bezier(0.37, 0, 0.63, 1) calc(var(--i) * 0.06s) both; }
@keyframes ftrWave { 0%, 100% { transform: none; } 35% { transform: translateY(-14%); } 70% { transform: translateY(4%); } }

/* ---------- desktop (1440 design): fixed behind the page, one full screen ---------- */
.ftr-d { --u: calc(100vw / 1440); height: 100vh; clip-path: inset(0); /* the fixed footer only shows inside this box */ }
.ftr-d .ftr {
  position: fixed; left: 0; right: 0; bottom: 0; height: 100vh;
  display: flex; flex-direction: column; justify-content: space-between; /* the gap between the rows is automatic */
  padding: calc(80 * var(--u)) calc(52 * var(--u)) 0; /* same side gap as Services */
}
.ftr-d .ftr-top { grid-template-columns: calc(420 * var(--u)) 1px calc(330 * var(--u)) 1px 1fr; column-gap: calc(48 * var(--u)); }
.ftr-d .ftr-div { min-height: calc(228 * var(--u)); }
.ftr-d .ftr-title { font-size: calc(37 * var(--u)); line-height: 1.15; }
.ftr-d .ftr-text { margin-top: calc(14 * var(--u)); max-width: calc(370 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.35; }
.ftr-d .ftr-form, .ftr-d .ftr-thanks { margin-top: calc(32 * var(--u)); }
.ftr-d .ftr-form { height: calc(55 * var(--u)); min-height: 44px; }
.ftr-d .ftr-input { padding: 0 calc(22 * var(--u)); font-size: max(13px, calc(16 * var(--u))); }
.ftr-d .ftr-send { width: calc(58 * var(--u)); min-width: 44px; font-size: calc(22 * var(--u)); }
.ftr-d .ftr-thanks { font-size: max(13px, calc(16 * var(--u))); }
.ftr-d .ftr-label { font-size: max(12px, calc(16 * var(--u))); line-height: 1.3; }
.ftr-d .ftr-link-cols { margin-top: calc(14 * var(--u)); gap: calc(90 * var(--u)); }
.ftr-d .ftr-list { gap: calc(12 * var(--u)); }
.ftr-d .ftr-link { font-size: max(13px, calc(16.5 * var(--u))); line-height: 1.3; }
.ftr-d .ftr-contact .ftr-list { margin-top: calc(14 * var(--u)); gap: calc(14 * var(--u)); }
.ftr-d .ftr-row { white-space: nowrap; gap: calc(18 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.35; }
.ftr-d .ftr-ic { width: calc(20 * var(--u)); height: calc(23 * var(--u)); font-size: calc(20 * var(--u)); }
.ftr-d .ftr-office { margin-top: calc(48 * var(--u)); }
.ftr-d .ftr-contact .ftr-row.is-static { margin-top: calc(14 * var(--u)); }
.ftr-d .ftr-meta { font-size: max(10px, calc(12.5 * var(--u))); }
.ftr-d .ftr-social { gap: calc(16 * var(--u)); font-size: calc(19 * var(--u)); }
.ftr-d .ftr-social li { gap: calc(16 * var(--u)); }
.ftr-d .ftr-social li + li::before { height: calc(22 * var(--u)); }
/* "ANDERSON" in Boldonse is 6.35em wide: fill the width between the side gaps */
.ftr-d .ftr-big { margin: calc(4 * var(--u)) 0 0; font-size: calc(1336 * var(--u) / 6.4); line-height: 1.32; }

/* ---------- mobile ---------- */
.ftr-m .ftr { padding: 64px 20px 0; }
.ftr-m .ftr-top { grid-template-columns: 1fr; row-gap: 36px; }
.ftr-m .ftr-div { height: 1px; width: 100%; transform: scaleX(0); transform-origin: left; }
.ftr-m .ftr-top.is-in .ftr-div { transform: none; }
.ftr-m .ftr-title { font-size: 30px; line-height: 1.15; }
.ftr-m .ftr-text { margin-top: 12px; font-size: 15px; line-height: 1.45; }
.ftr-m .ftr-form, .ftr-m .ftr-thanks { margin-top: 24px; }
.ftr-m .ftr-form { height: 52px; }
.ftr-m .ftr-input { padding: 0 16px; font-size: 15px; }
.ftr-m .ftr-send { width: 54px; font-size: 20px; }
.ftr-m .ftr-label { font-size: 14px; }
.ftr-m .ftr-link-cols { margin-top: 12px; gap: 64px; }
.ftr-m .ftr-list { gap: 10px; }
.ftr-m .ftr-link { font-size: 16px; line-height: 1.35; }
.ftr-m .ftr-contact .ftr-list { margin-top: 12px; gap: 12px; }
.ftr-m .ftr-row { gap: 14px; font-size: 15px; line-height: 1.4; }
.ftr-m .ftr-ic { width: 18px; height: 21px; font-size: 18px; }
.ftr-m .ftr-office { margin-top: 28px; }
.ftr-m .ftr-contact .ftr-row.is-static { margin-top: 12px; }
.ftr-m .ftr-bottom { margin-top: 56px; }
.ftr-m .ftr-meta { grid-template-columns: 1fr; justify-items: center; row-gap: 14px; font-size: 11px; text-align: center; }
.ftr-m .ftr-social { order: -1; gap: 14px; font-size: 20px; }
.ftr-m .ftr-social li { gap: 14px; }
.ftr-m .ftr-social li + li::before { height: 20px; }
.ftr-m .ftr-credit { justify-self: center; }
.ftr-m .ftr-big { margin: 18px -6px 0; font-size: calc((100vw - 28px) / 6.35); line-height: 1.32; }

/* ---------- tablet, portrait: newsletter + links side by side, contact on its own row ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .ftr-d .ftr-top { grid-template-columns: 1fr 1px 1fr; row-gap: 40px; column-gap: 32px; }
  .ftr-d .ftr-div:nth-of-type(2) { display: none; }
  .ftr-d .ftr-contact { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; column-gap: 32px; align-items: start; }
  .ftr-d .ftr-contact > .ftr-label:first-child { grid-column: 1; grid-row: 1; }
  .ftr-d .ftr-contact > .ftr-list { grid-column: 1; grid-row: 2; }
  .ftr-d .ftr-contact > .ftr-office { grid-column: 2; grid-row: 1; margin-top: 0; }
  .ftr-d .ftr-contact > .ftr-row.is-static { grid-column: 2; grid-row: 2; }
  .ftr-d .ftr-title { font-size: 32px; }
  .ftr-d .ftr-text, .ftr-d .ftr-link, .ftr-d .ftr-row { font-size: 15px; }
  .ftr-d .ftr-text { max-width: none; }
  .ftr-d .ftr-row { white-space: normal; }
}

@media (prefers-reduced-motion: reduce) {
  .ftr-bl-in { animation: none !important; }
  .ftr-div, .ftr-col > *, .ftr-tl, .ftr-meta > *, .ftr-big-run, .ftr-bl { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
}
`;
export default function Section11_Footer() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [Comp_S, h] = Comp_I(.25),
    [m, f] = Comp_I(.6);
  return <div ref={m} className={`ftr-wrap ${e ? "ftr-d" : "ftr-m"}`}>{<style>{d + p}</img>}{<footer id="contact" className="ftr">{<div ref={Comp_S} className={`ftr-top ${h ? "is-in" : ""}`}>{<Comp_L />}{<span className="ftr-div" aria-hidden={!0} />}{<nav className="ftr-col ftr-links" style={{
          "--k": 1
        }} aria-label="Footer">{<p className="ftr-label">{r.linksTitle}</p>}{<div className="ftr-link-cols">{r.links.map((e, a) => <ul className="ftr-list">{e.map(e => <li>{<Comp_O label={e.label} href={e.href} />}</li>)}</ul>)}</div>}</nav>}{<span className="ftr-div" aria-hidden={!0} />}{<div className="ftr-col ftr-contact" style={{
          "--k": 2
        }}>{<p className="ftr-label">{r.contactTitle}</p>}{<ul className="ftr-list">{<li>{<a className="ftr-row" href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{<span className="ftr-ic">{<Comp_N name="phone" />}</span>}{<span className="ftr-row-t">{r.phone}</span>}</a>}</li>}{<li>{<a className="ftr-row" href={`mailto:${r.email}`}>{<span className="ftr-ic">{<Comp_N name="mail" />}</span>}{<span className="ftr-row-t">{r.email}</span>}</a>}</li>}</ul>}{<p className="ftr-label ftr-office">{r.officeTitle}</p>}{<p className="ftr-row is-static">{<span className="ftr-ic">{<Comp_N name="pin" />}</span>}{<span className="ftr-row-t">{r.address[0]}{<br />}{r.address[1]}</span>}</p>}</div>}</div>}{<div className={`ftr-bottom ${f ? "is-in" : ""}`}>{<div className="ftr-meta">{<p className="ftr-copy">{r.copyright}</p>}{<ul className="ftr-social">{r.socials.map(e => <li>{<a href={e.href} aria-label={e.name}>{<Comp_N name={e.icon} />}</a>}</li>)}</ul>}{<a className="ftr-credit" href={r.credit.href} target="_blank" rel="noreferrer">{r.credit.label}</a>}</div>}{<Comp_C play={f} />}</div>}</footer>}</div>;
}