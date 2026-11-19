// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  word: "process",
  heading: "How My Process Works",
  intro: "A clear, simple, and client-focused approach to help you buy or sell your property with confidence.",
  steps: [{
    title: "Consultation",
    items: ["Share your goals, budget, preferred location, and property needs.", "Discuss your timeline and must-have features.", "Get clear advice on the local market and next steps."]
  }, {
    title: "Property Search",
    items: ["Explore properties matched to your lifestyle and budget.", "Review curated listings and relevant market details.", "Arrange private viewings at convenient times."]
  }, {
    title: "Negotiation",
    items: ["Compare property value and current market conditions.", "Prepare a competitive offer with expert guidance.", "Navigate terms and counteroffers with confidence."]
  }, {
    title: "Closing & Beyond",
    items: ["Coordinate paperwork, inspections, and key deadlines.", "Stay informed through each step of the closing process.", "Get continued support even after the deal is complete."]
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
function Comp_S() {
  return <svg viewBox="0 0 25 25" width="1em" height="1em" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{<path d="M12.1 1.5v21.2M1.5 12.1h21.2M4.6 4.6l15 15M19.6 4.6l-15 15" />}</g>}{<circle cx="12.1" cy="12.1" r="2.3" fill="currentColor" />}</svg>;
}
function Comp_N({
  children: e,
  className: a
}) {
  return <span className={`prc-roll ${a}`}>{<span className="prc-roll-a">{e}</span>}{<span className="prc-roll-b" aria-hidden={!0}>{e}</span>}</span>;
}
function Comp_O({
  Comp_S: e,
  Comp_I: a,
  style: r
}) {
  let Comp_I = `[${String(a + 1).padStart(2, "0")}]`;
  return <article className="prc-step" style={r}>{<div className="prc-step-in">{<h3 className="prc-step-head">{<Comp_N className="prc-no">{Comp_I}</Comp_N>}{<Comp_N className="prc-title">{e.title}</Comp_N>}</h3>}{<ul className="prc-items">{e.items.map(e => <li>{<span className="prc-star">{<Comp_S />}</span>}{<span>{e}</span>}</li>)}</ul>}</div>}</article>;
}
function Comp_L({
  step: e,
  total: a,
  withMeta: Comp_S
}) {
  let [Comp_N, Comp_O] = Comp_I(.25);
  return <div ref={Comp_N} className={`prc-top ${Comp_O ? "is-in" : ""}`}>{<h2 className="prc-word" aria-label={r.word}>{Array.from(r.word).map((e, a) => <span className="prc-word-mask" aria-hidden={!0}>{<span style={{
          "--i": a
        }}>{e}</span>}</span>)}</h2>}{Comp_S && <Comp_C step={e} total={a} />}</div>;
}
function Comp_C({
  step: e,
  total: a
}) {
  return <div className="prc-meta">{<div className="prc-meta-left">{<p className="prc-heading" aria-label={r.heading}>{r.heading.split(" ").map((e, a, r) => <span className="prc-hw" aria-hidden={!0}>{Array.from(e).map((e, Comp_I) => <span className="prc-hl">{<span style={{
              "--i": r.slice(0, a).join("").length + Comp_I
            }}>{e}</span>}</span>)}{a < r.length - 1 ? " " : ""}</span>)}</p>}{<p className="prc-intro">{r.intro}</p>}</div>}{<div className="prc-meta-right" aria-hidden={!0}>{<span className="prc-count">{Array.from(`/${String(e).padStart(2, "0")}`).map((e, a) => <span className={`prc-count-c ${a % 2 ? "from-bottom" : "from-top"}`} style={{
          "--i": a
        }}>{e}</span>)}</span>}{<span className="prc-bar">{<span className="prc-bar-fill" style={{
          width: `${Math.max(4, (e - 1) / Math.max(1, a - 1) * 100)}%`
        }} />}</span>}</div>}</div>;
}
function Comp_D({
  step: e,
  total: a
}) {
  let [r, Comp_S] = Comp_I(.3);
  return <div ref={r} className={`prc-top prc-stage-meta ${Comp_S ? "is-in" : ""}`}>{<Comp_C step={e} total={a} />}</div>;
}
function Comp_P({
  Comp_S: e,
  Comp_I: a
}) {
  let [r, Comp_S] = Comp_I(.25);
  return <div ref={r} className={`prc-mwrap ${Comp_S ? "is-in" : ""}`}>{<Comp_O Comp_S={e} Comp_I={a} />}</div>;
}
let h = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  m = `
.prc {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.58);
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
.prc *, .prc *::before, .prc *::after { box-sizing: border-box; }
.prc h2, .prc h3, .prc p, .prc ul { margin: 0; padding: 0; }
.prc ul { list-style: none; }

/* ---------- top block ---------- */

.prc-top { background: var(--paper); container-type: inline-size; }
/* Boldonse "process": ink 5.04em wide, x-height 0.88em, descender 0.30em */
.prc-word {
  display: flex; font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap;
  font-size: calc((100cqw - 2 * var(--pad)) / 5.04); line-height: 1.32; margin-left: -0.05em;
}
.prc-word-mask { display: block; padding-bottom: 0.06em; }
.prc-word-mask > span { display: block; }
/* same entrance as the Services "services" word: grows from 60% and fades in */
.prc-word {
  transform-origin: 50% 100%; opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6);
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.prc-top.is-in .prc-word { opacity: 1; transform: none; }
.prc-meta { display: flex; justify-content: space-between; align-items: flex-end; }
.prc-hw { display: inline-block; white-space: pre; }
/* same entrance as the Services card titles: each letter comes out of a blur */
.prc-hl { display: inline-block; }
.prc-hl > span {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.25s + var(--i) * 0.035s);
}
.prc-top.is-in .prc-hl > span { opacity: 1; filter: blur(0); transform: none; }
.prc-meta-left > .prc-intro { opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.prc-top.is-in .prc-meta-left > .prc-intro { opacity: 1; transform: none; transition-delay: 0.55s; }
.prc-heading { font-family: var(--body); font-weight: 500; letter-spacing: -0.03em; }
.prc-intro { color: var(--muted); }
.prc-meta-right { display: flex; flex-direction: column; align-items: flex-end; }
.prc-count { display: flex; overflow: hidden; color: #B9B6B0; font-weight: 400; letter-spacing: -0.03em; }
.prc-count-c { display: block; animation: 0.7s var(--ease) calc(var(--i) * 0.06s) both; }
.prc-count-c.from-top { animation-name: prcFromTop; }
.prc-count-c.from-bottom { animation-name: prcFromBottom; }
@keyframes prcFromTop { from { transform: translateY(-100%); } to { transform: none; } }
@keyframes prcFromBottom { from { transform: translateY(100%); } to { transform: none; } }
.prc-bar { position: relative; display: block; width: 100%; height: 2px; background: var(--hair); }
.prc-bar-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--brand); transition: width 0.6s var(--ease); }

/* ---------- step columns ---------- */
.prc-step { position: relative; background: var(--paper); border-right: 1px solid var(--line); }
.prc-step-head { display: flex; flex-direction: column; font-family: var(--cond); font-weight: 700; text-transform: uppercase; letter-spacing: -0.005em; line-height: 1.1; }
.prc-roll { position: relative; display: block; overflow: hidden; width: fit-content; transition: color 0.4s var(--ease); }
.prc-roll-a, .prc-roll-b { display: block; transition: transform 0.6s var(--ease); }
.prc-roll-b { position: absolute; left: 0; top: 100%; }
.prc-step:hover .prc-roll { color: var(--brand); }
.prc-step:hover .prc-roll-a, .prc-step:hover .prc-roll-b { transform: translateY(-100%); }
.prc-step:hover .prc-title .prc-roll-a, .prc-step:hover .prc-title .prc-roll-b { transition-delay: 0.06s; }
/* same text tone as the Services list */
.prc-items li { display: flex; align-items: flex-start; color: rgba(18, 18, 18, 0.62); }
.prc-star { flex: none; display: inline-grid; place-items: center; color: var(--brand); }
.prc-star svg { animation: prcSpin 9s linear infinite; }
@keyframes prcSpin { to { transform: rotate(360deg); } }

/* ---------- desktop (1440 design) ---------- */
.prc-d { --u: calc(100vw / 1440); --pad: calc(52 * var(--u)); } /* same side gap as Services */
.prc-d .prc-top { padding: calc(120 * var(--u)) var(--pad) calc(20 * var(--u)); }
.prc-d .prc-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--paper); }
.prc-d .prc-stage-meta { flex: none; padding: calc(84 * var(--u)) var(--pad) calc(54 * var(--u)); }
.prc-d .prc-heading { font-size: calc(38 * var(--u)); line-height: 1.15; }
.prc-d .prc-intro { margin-top: calc(14 * var(--u)); max-width: calc(560 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prc-d .prc-meta-right { width: calc(540 * var(--u)); gap: calc(18 * var(--u)); }
.prc-d .prc-count { font-size: calc(34 * var(--u)); line-height: 1.1; }
.prc-d .prc-track { position: relative; z-index: 2; }
.prc-d .prc-row {
  position: relative; flex: 1; overflow: hidden; background: var(--paper);
  border-top: 1px solid var(--line);
}
.prc-d .prc-step {
  position: absolute; top: 0; bottom: 0; width: 25%; left: calc(var(--col) * 25%);
  will-change: transform;
}
.prc-d .prc-step:last-child { border-right: 0; }
.prc-d .prc-step-in { padding: calc(40 * var(--u)) calc(30 * var(--u)) 0 calc(30 * var(--u)); }
/* sized so the longest title ("Closing & Beyond", 6.95em) fits one line in a column */
.prc-d .prc-step-head { font-size: calc(40 * var(--u)); gap: calc(8 * var(--u)); white-space: nowrap; }
.prc-d .prc-items { margin-top: calc(60 * var(--u)); display: flex; flex-direction: column; gap: calc(22 * var(--u)); }
.prc-d .prc-items li { gap: calc(14 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.5; }
.prc-d .prc-star { font-size: calc(15 * var(--u)); height: 1.5em; }

/* ---------- mobile ---------- */
.prc-m { --pad: 20px; }
.prc-m .prc-top { padding: 56px 20px 40px; }
.prc-m .prc-meta { flex-direction: column; align-items: stretch; gap: 24px; margin-top: 6px; }
.prc-m .prc-meta-right { display: none; }
.prc-m .prc-heading { font-size: 26px; line-height: 1.15; }
.prc-m .prc-intro { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.prc-m .prc-meta-right { gap: 10px; }
.prc-m .prc-count { font-size: 22px; }
.prc-m .prc-list { border-top: 1px solid var(--line); }
.prc-m .prc-step { border-right: 0; border-bottom: 1px solid var(--line); }
.prc-m .prc-step-in { padding: 28px 20px 36px; }
.prc-m .prc-step-head { font-size: 32px; gap: 6px; }
.prc-m .prc-items { margin-top: 24px; display: flex; flex-direction: column; gap: 14px; }
.prc-m .prc-items li { gap: 12px; font-size: 15px; line-height: 1.5; }
.prc-m .prc-star { font-size: 13px; height: 1.6em; }
.prc-mwrap { overflow: hidden; }
.prc-mwrap .prc-step { transform: translateX(-100%); transition: transform 1.1s var(--ease); }
.prc-mwrap.is-in .prc-step { transform: none; }

@media (prefers-reduced-motion: reduce) {
  .prc-word, .prc-meta-left > *, .prc-hl > span, .prc-mwrap .prc-step { transition: none !important; transform: none !important; opacity: 1 !important; filter: none !important; }
  .prc-star svg, .prc-count-c { animation: none !important; }
}
`;
export default function Section05_Testimonials() {
  var e;
  let Comp_I = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_S = React.useRef(null),
    [Comp_N, Comp_C] = React.useState(1);
  e = Comp_I ? r.steps.length : 1, React.useEffect(() => {
    let t = Comp_S.current;
    if (!t) return;
    let a = 0,
      r = 0,
      Comp_I = 0,
      Comp_N = 1,
      Comp_O = () => {
        let a = t.getBoundingClientRect(),
          r = Math.max(1, t.offsetHeight - window.innerHeight);
        Comp_I = Math.min(1, Math.max(0, -a.top / r)) * (e - 1);
      },
      Comp_L = () => {
        a = requestAnimationFrame(Comp_L), r += (Comp_I - r) * .14, 5e-4 > Math.abs(Comp_I - r) && (r = Comp_I);
        for (let a = 1; a < e; a++) {
          let e = Math.min(1, Math.max(0, r - (a - 1)));
          t.style.setProperty(`--r${a}`, e.toFixed(4));
        }
        t.style.setProperty("--prog", (r / (e - 1)).toFixed(4));
        let Comp_S = Math.min(e, 1 + Math.floor(r + .5));
        Comp_S !== Comp_N && (Comp_N = Comp_S, Comp_C(Comp_S));
      };
    return Comp_O(), window.addEventListener("scroll", Comp_O, {
      passive: !0
    }), window.addEventListener("resize", Comp_O), a = requestAnimationFrame(Comp_L), () => {
      window.removeEventListener("scroll", Comp_O), window.removeEventListener("resize", Comp_O), cancelAnimationFrame(a);
    };
  }, [Comp_S, e, Comp_C]);
  let f = r.steps.length;
  return <section id="process" className={`prc ${Comp_I ? "prc-d" : "prc-m"}`}>{<style>{h + m}</img>}{<Comp_L step={1} total={f} withMeta={!Comp_I} />}{Comp_I ? <div ref={Comp_S} className="prc-track" style={{
      height: `${100 + (f - 1) * 70}vh`
    }}>{<div className="prc-stage">{<Comp_D step={Comp_N} total={f} />}{<div className="prc-row">{r.steps.map((e, a) => <Comp_O Comp_S={e} Comp_I={a} style={{
            "--col": a,
            zIndex: f - a,
            transform: 0 === a ? void 0 : `translateX(calc((${Array.from({
              length: a
            }, (e, t) => `var(--r${t + 1}, 0)`).join(" + ")} - ${a}) * 100%))`
          }} />)}</div>}</div>}</div> : <div className="prc-list">{r.steps.map((e, a) => <Comp_P Comp_S={e} Comp_I={a} />)}</div>}</section>;
}