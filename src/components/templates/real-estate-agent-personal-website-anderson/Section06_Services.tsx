// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  heading: ["Work", "Experience"],
  intro: "A journey built on real estate, client success, and creating exceptional living experiences.",
  roles: [{
    title: "Founder & Lead Agent",
    company: "Anderson Real Estate",
    years: "2021 — Present",
    text: "Leading a full-service real estate agency focused on helping clients buy, sell, and invest in residential and luxury properties. Providing personalized guidance and end-to-end support for every client."
  }, {
    title: "Senior Real Estate Agent",
    company: "Prime Property Group",
    years: "2018 — 2021",
    text: "Managed a diverse portfolio of residential and commercial properties, building strong client relationships and consistently achieving sales targets through strategic marketing and negotiation."
  }, {
    title: "Real Estate Consultant",
    company: "Urban Homes Realty",
    years: "2015 — 2018",
    text: "Advised buyers and sellers on market trends, property values, and investment opportunities. Conducted property tours, market analysis, and provided tailored solutions to meet client goals."
  }, {
    title: "Property Specialist",
    company: "City Living Properties",
    years: "2013 — 2015",
    text: "Supported senior agents in property listings, client communication, and market research. Assisted with open houses, property viewings, and documentation to ensure a smooth transaction process."
  }]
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
function Comp_S({
  children: e,
  className: a,
  d: r = 0
}) {
  return <span className={`exp-roll ${a}`} style={{
    "--d": `${r}s`
  }}>{<span className="exp-roll-in">{<span className="exp-roll-a">{e}</span>}{<span className="exp-roll-b" aria-hidden={!0}>{e}</span>}</span>}</span>;
}
function Comp_N() {
  let [e, a] = Comp_I(.4),
    Comp_S = 0;
  return <div ref={e} className={`exp-head ${a ? "is-in" : ""}`}>{<h2 className="exp-title" aria-label={r.heading.join(" ")}>{r.heading.map((e, a) => <span className={`exp-tw ${1 === a ? "exp-brand" : ""}`} aria-hidden={!0}>{Array.from(e).map(e => <span className="exp-tl" style={{
          "--i": Comp_S++
        }}>{e}</span>)}{a < r.heading.length - 1 ? " " : ""}</span>)}</h2>}{<p className="exp-intro">{r.intro}</p>}</div>;
}
function Comp_O({
  r: e
}) {
  let [a, r] = Comp_I(.35);
  return <article ref={a} className={`exp-row ${r ? "is-in" : ""}`}>{<div className="exp-top">{<h3 className="exp-role">{<Comp_S className="exp-role-t">{e.title}</Comp_S>}</h3>}{<p className="exp-company">{<Comp_S className="exp-company-t" d={.08}>{e.company}</Comp_S>}</p>}{<p className="exp-years">{<Comp_S className="exp-years-t" d={.14}>{e.years}</Comp_S>}</p>}</div>}{<div className="exp-rule" aria-hidden={!0}>{<span className="exp-rule-line" />}{<span className="exp-rule-mark" />}</div>}{<p className="exp-text">{e.text}</p>}</article>;
}
let l = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  c = `
.exp {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.6);
  --soft: rgba(247, 246, 243, 0.45);
  --rule: rgba(247, 246, 243, 0.14);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --tagline: "Big Shoulders", "Arial Narrow", system-ui, sans-serif; /* the Header tagline font */
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--dark);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.exp *, .exp *::before, .exp *::after { box-sizing: border-box; }
.exp h2, .exp h3, .exp p { margin: 0; }
.exp-brand { color: var(--brand); }

/* heading: letters come out of a blur (same as the Services card titles) */
.exp-title { font-family: var(--heading); font-weight: 400; line-height: 1.5; white-space: nowrap; }
.exp-tw { display: inline-block; white-space: pre; }
.exp-tl {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.1s + var(--i) * 0.035s);
}
.exp-head.is-in .exp-tl { opacity: 1; filter: blur(0); transform: none; }
.exp-intro {
  color: var(--muted); opacity: 0; transform: translateY(24px);
  transition: opacity 0.9s var(--ease) 0.5s, transform 0.9s var(--ease) 0.5s;
}
.exp-head.is-in .exp-intro { opacity: 1; transform: none; }

/* rows */
.exp-top { display: grid; align-items: end; }
.exp-role, .exp-company, .exp-years { font-weight: 500; }
/* role titles use the Header tagline font */
.exp-role { color: var(--fg); font-family: var(--tagline); font-weight: 700; text-transform: uppercase; letter-spacing: -0.005em; }
.exp-company { color: var(--fg); }
.exp-years { color: var(--soft); font-weight: 400; text-align: right; font-variant-numeric: tabular-nums; }
.exp-roll { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.exp-roll-in { position: relative; display: block; transform: translateY(105%); transition: transform 1s var(--ease); transition-delay: var(--d, 0s); }
.exp-row.is-in .exp-roll-in { transform: none; }
.exp-roll-a, .exp-roll-b { display: block; transition: transform 0.6s var(--ease), color 0.4s var(--ease); }
.exp-roll-b { position: absolute; left: 0; top: 100%; }
.exp-row:hover .exp-role-t .exp-roll-a, .exp-row:hover .exp-role-t .exp-roll-b { transform: translateY(-100%); color: var(--brand); }

.exp-rule { position: relative; height: 1px; }
.exp-rule-line, .exp-rule-mark { position: absolute; left: 0; top: 0; height: 1px; display: block; }
.exp-rule-line { right: 0; background: var(--rule); transform: scaleX(0); transform-origin: left; transition: transform 1.3s cubic-bezier(0.55, 0.58, 0.34, 1.04) 0.1s; }
.exp-rule-mark { height: 2px; top: -0.5px; width: 0; background: var(--brand); transition: width 0.8s var(--ease); }
.exp-row.is-in .exp-rule-line { transform: none; }
.exp-row:hover .exp-rule-mark { width: 100%; }
.exp-text { color: var(--muted); opacity: 0; transform: translateY(20px); transition: opacity 0.9s var(--ease) 0.3s, transform 0.9s var(--ease) 0.3s; }
.exp-row.is-in .exp-text { opacity: 1; transform: none; }

/* ---------- desktop (1440 design) ---------- */
.exp-d { --u: calc(100vw / 1440); }
.exp-d .exp-wrap { padding: calc(130 * var(--u)) calc(100 * var(--u)) calc(150 * var(--u)); }
.exp-d .exp-title { font-size: calc(46 * var(--u)); }
.exp-d .exp-intro { margin-top: calc(10 * var(--u)); max-width: calc(420 * var(--u)); font-size: max(14px, calc(17 * var(--u))); line-height: 1.5; }
.exp-d .exp-list { margin-top: calc(56 * var(--u)); display: flex; flex-direction: column; gap: calc(50 * var(--u)); }
.exp-d .exp-top { grid-template-columns: calc(493 * var(--u)) 1fr auto; padding: 0 calc(22 * var(--u)) calc(12 * var(--u)) 0; }
.exp-d .exp-role { font-size: calc(34 * var(--u)); line-height: 1.1; }
.exp-d .exp-company { font-size: max(14px, calc(17 * var(--u))); line-height: 1.3; }
.exp-d .exp-years { font-size: max(12px, calc(14 * var(--u))); line-height: 1.3; }
.exp-d .exp-text { margin: calc(20 * var(--u)) 0 0 calc(493 * var(--u)); max-width: calc(520 * var(--u)); font-size: max(13px, calc(15 * var(--u))); line-height: 1.65; }

/* ---------- mobile ---------- */
.exp-m .exp-wrap { padding: 72px 20px 80px; }
.exp-m .exp-title { font-size: clamp(24px, 7.4vw, 34px); }
.exp-m .exp-intro { margin-top: 8px; font-size: 15px; line-height: 1.5; }
.exp-m .exp-list { margin-top: 40px; display: flex; flex-direction: column; gap: 40px; }
.exp-m .exp-top { grid-template-columns: 1fr auto; row-gap: 8px; padding-bottom: 12px; }
.exp-m .exp-role { grid-column: 1 / -1; font-size: 28px; line-height: 1.1; }
.exp-m .exp-company { font-size: 15px; }
.exp-m .exp-years { font-size: 13px; }
.exp-m .exp-text { margin-top: 14px; font-size: 14px; line-height: 1.6; }

@media (prefers-reduced-motion: reduce) {
  .exp-tl, .exp-intro, .exp-roll-in, .exp-rule-line, .exp-text { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
}
`;
export default function Section06_Services() {
  let e = function () {
    let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
      [t, r] = React.useState(e);
    return React.useEffect(() => {
      let t = () => r(e());
      return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
    }, []), t;
  }();
  return <section id="experience" className={`exp ${e ? "exp-d" : "exp-m"}`}>{<style>{l + c}</img>}{<div className="exp-wrap">{<Comp_N />}{<div className="exp-list">{r.roles.map(e => <Comp_O r={e} />)}</div>}</div>}</section>;
}