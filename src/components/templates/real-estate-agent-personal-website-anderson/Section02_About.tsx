// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  label: "Who I Am",
  statement: "I help clients find exceptional properties and make confident real estate decisions. From luxury homes to investment opportunities, I provide personalized guidance and end-to-end support for a seamless buying or selling experience.",
  stats: [{
    value: 12,
    suffix: "+",
    label: "Years of Experience"
  }, {
    value: 1e3,
    suffix: "+",
    label: "Properties Sold"
  }, {
    value: 2300,
    suffix: "+",
    label: "Happy Clients"
  }],
  images: [{
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
    alt: "Modern two-storey home lit up at dusk",
    w: 469,
    Comp_H: 381
  }, {
    src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80&auto=format&fit=crop",
    alt: "Open-plan living room opening onto the pool",
    w: 431,
    Comp_H: 306
  }, {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&q=80&auto=format&fit=crop",
    alt: "White villa with a private pool",
    w: 396,
    Comp_H: 186
  }],
  contact: {
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    title: "Discuss your real estate goals",
    subtitle: "Speak with Anderson",
    href: "#contact"
  },
  intro: "I’m **Anderson**, a dedicated real estate agent passionate about helping people find more than just a property — ==a place to call home==.",
  detail: "With deep market knowledge, personalized guidance, and a client-first approach, I make the buying or selling process **simple, transparent, and successful.**",
  button: {
    label: "View my properties",
    href: "#work"
  }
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
  text: e,
  className: r
}) {
  let Comp_I = React.useRef(null);
  React.useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = Array.from(e.querySelectorAll(".abt-ch"));
    if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void t.forEach(e => e.style.setProperty("--f", "1"));
    let a = 0,
      r = () => {
        a = 0;
        let r = e.getBoundingClientRect(),
          Comp_I = window.innerHeight,
          Comp_S = .95 * Comp_I,
          Comp_N = Math.min(1, Math.max(0, (Comp_S - r.top) / (Comp_S - .45 * Comp_I + r.height))) * (t.length + 6);
        for (let e = 0; e < t.length; e++) {
          let a = Math.min(1, Math.max(0, (Comp_N - e) / 6));
          t[e].style.setProperty("--f", a.toFixed(3));
        }
      },
      Comp_S = () => {
        a || (a = requestAnimationFrame(r));
      };
    return r(), window.addEventListener("scroll", Comp_S, {
      passive: !0
    }), window.addEventListener("resize", Comp_S), () => {
      window.removeEventListener("scroll", Comp_S), window.removeEventListener("resize", Comp_S), cancelAnimationFrame(a);
    };
  }, [e]);
  let Comp_N = e.split(" ");
  return <p ref={Comp_I} className={r} aria-label={e}>{Comp_N.map((e, a) => <span className="abt-word" aria-hidden={!0}>{Array.from(e).map((e, a) => <span className="abt-ch">{e}</span>)}{a < Comp_N.length - 1 ? " " : ""}</span>)}</p>;
}
function Comp_N({
  value: e,
  suffix: r,
  play: Comp_I
}) {
  let [Comp_S, Comp_O] = React.useState(0);
  return React.useEffect(() => {
    if (!Comp_I) return void Comp_O(0);
    if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void Comp_O(e);
    let t = 0,
      a = performance.now() + 150,
      r = Comp_I => {
        let Comp_S = Math.min(1, Math.max(0, (Comp_I - a) / 1800));
        Comp_O(Math.round(e * (1 - Math.pow(1 - Comp_S, 4)))), Comp_S < 1 && (t = requestAnimationFrame(r));
      };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [Comp_I, e]), <span className="abt-num" aria-label={`${e}${r}`}>{<span className="abt-num-sizer" aria-hidden={!0}>{e}{r}</span>}{<span className="abt-num-live" aria-hidden={!0}>{Comp_S}{r}</span>}</span>;
}
function Comp_O({
  className: e
}) {
  let [a, Comp_S] = Comp_I(.4);
  return <div ref={a} className={e}>{r.stats.map(e => <div className="abt-stat">{<Comp_N value={e.value} suffix={e.suffix} play={Comp_S} />}{<span className="abt-stat-label">{e.label}</span>}</div>)}</div>;
}
function Comp_L({
  className: e
}) {
  let [a, Comp_S] = Comp_I(.15);
  return <div ref={a} className={`${e} ${Comp_S ? "is-in" : ""}`}>{r.images.map((e, a) => <figure className="abt-photo" style={{
      "--w": e.w,
      "--h": e.Comp_H,
      "--d": `${.12 * a}s`
    }}>{<div className="abt-frame">{<img src={e.src} alt={e.alt} loading="lazy" />}</div>}{1 === a && <Comp_C />}</figure>)}</div>;
}
function Comp_C() {
  let e = r.contact;
  return <a href={e.href} className="abt-card">{<span className="abt-card-who">{<img src={e.avatar} alt="" className="abt-card-avatar" loading="lazy" />}{<span className="abt-card-plus" aria-hidden={!0}>+</span>}{<span className="abt-card-phone" aria-hidden={!0}>{<Comp_D />}</span>}</span>}{<span className="abt-card-text">{<span className="abt-card-title">{e.title}</span>}{<span className="abt-card-sub">{e.subtitle}</span>}</span>}{<span className="abt-card-go" aria-hidden={!0}>{<Comp_P />}</span>}</a>;
}
function Comp_D() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
}
function Comp_P() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_H({
  text: e
}) {
  let a = e.split(/(\*\*[^*]+\*\*|==[^=]+==)/g).filter(Boolean);
  return <React.Fragment>{a.map((e, a) => e.startsWith("**") ? <strong>{e.slice(2, -2)}</strong> : e.startsWith("==") ? <strong className="abt-hl">{e.slice(2, -2)}</strong> : <span>{e}</span>)}</React.Fragment>;
}
function Comp_M({
  label: e,
  href: a
}) {
  return <a href={a} className="abt-btn">{<span className="abt-btn-label">{<span className="abt-btn-a">{e}</span>}{<span className="abt-btn-b" aria-hidden={!0}>{e}</span>}</span>}{<span className="abt-btn-box" aria-hidden={!0}>{<span className="abt-btn-bg" />}{<span className="abt-btn-arr abt-btn-arr-a">{<Comp_P />}</span>}{<span className="abt-btn-arr abt-btn-arr-b">{<Comp_P />}</span>}</span>}</a>;
}
function Comp_F() {
  let [e, a] = Comp_I(.3);
  return <div ref={e} className={`abt-closing ${a ? "is-in" : ""}`}>{<p className="abt-intro">{<Comp_H text={r.intro} />}</p>}{<p className="abt-detail">{<Comp_H text={r.detail} />}</p>}{<Comp_M label={r.button.label} href={r.button.href} />}</div>;
}
let v = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  u = `
.abt {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --ghost: #E4E1DB;
  --muted: rgba(18, 18, 18, 0.6);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.abt *, .abt *::before, .abt *::after { box-sizing: border-box; }
.abt p, .abt figure { margin: 0; }

/* statement letters: --f goes 0 → 1 as you scroll */
.abt-word { display: inline-block; white-space: pre; }
.abt-ch { color: color-mix(in srgb, var(--ink) calc(var(--f, 0) * 100%), var(--ghost)); }

/* numbers */
.abt-num { position: relative; display: inline-block; font-family: var(--heading); color: var(--brand); white-space: nowrap; }
.abt-num-sizer { visibility: hidden; }
.abt-num-live { position: absolute; left: 0; top: 0; }
.abt-stat { display: flex; flex-direction: column; }
.abt-stat-label { color: var(--muted); }

/* photos: frame grows 70% → 100%, photo zooms 140% → 100% */
.abt-photo { position: relative; flex: none; }
.abt-frame {
  position: absolute; inset: 0; overflow: hidden; background: var(--ghost);
  transform: scale(0.7); transform-origin: 50% 100%;
}
.abt-frame img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transform: scale(1.4);
}
.abt-photos.is-in .abt-frame { animation: abtFrame 1.4s var(--ease) var(--d, 0s) both; }
.abt-photos.is-in .abt-frame img { animation: abtZoom 1.6s var(--ease) var(--d, 0s) both; }
@keyframes abtFrame { from { transform: scale(0.7); } to { transform: scale(1); } }
@keyframes abtZoom { from { transform: scale(1.4); } to { transform: scale(1); } }

/* ---------- desktop: 1440px design, 1 design px = var(--u) ---------- */
.abt-d { --u: calc(100vw / 1440); padding: calc(100 * var(--u)) calc(52 * var(--u)); } /* same side gap as Services */
.abt-d .abt-upper { display: flex; justify-content: space-between; align-items: flex-start; }
.abt-d .abt-label { font-size: max(13px, calc(16 * var(--u))); line-height: 1.4; }
.abt-d .abt-right { width: calc(828 * var(--u)); display: flex; flex-direction: column; gap: calc(120 * var(--u)); }
.abt-d .abt-statement { font-size: calc(40 * var(--u)); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; }
.abt-d .abt-stats { display: flex; justify-content: space-between; }
.abt-d .abt-num { font-size: calc(62 * var(--u)); line-height: 1.32; }
.abt-d .abt-stat-label { margin-top: calc(8 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.4; }
.abt-d .abt-photos { display: flex; align-items: flex-end; justify-content: space-between; gap: calc(20 * var(--u)); }
.abt-d .abt-photo { width: calc(var(--w) * var(--u)); height: calc(var(--h) * var(--u)); }
.abt-d .abt-photos { margin-top: calc(110 * var(--u)); }
.abt-d .abt-card {
  left: calc(46 * var(--u)); bottom: calc(-16 * var(--u)); height: calc(52 * var(--u));
  padding: 0 calc(6 * var(--u)); gap: calc(10 * var(--u));
}
.abt-d .abt-card-avatar { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
/* avatar 40 + gap 4 + plus 10 + gap 4 + phone 40 */
.abt-d .abt-card-who { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
.abt-d .abt-card:hover .abt-card-who { width: calc(98 * var(--u)); }
.abt-d .abt-card-plus { left: calc(44 * var(--u)); width: calc(10 * var(--u)); height: calc(40 * var(--u)); font-size: calc(14 * var(--u)); transform: translateX(calc(-29 * var(--u))) scale(0.6); }
.abt-d .abt-card-phone { left: calc(58 * var(--u)); width: calc(40 * var(--u)); height: calc(40 * var(--u)); font-size: calc(18 * var(--u)); transform: translateX(calc(-58 * var(--u))) scale(0.6); }
.abt-d .abt-card-title { font-size: max(11px, calc(12.5 * var(--u))); line-height: 1.3; }
.abt-d .abt-card-sub { font-size: max(10px, calc(10.5 * var(--u))); line-height: 1.3; }
.abt-d .abt-card-go { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(18 * var(--u)); }
.abt-d .abt-closing { margin-top: calc(90 * var(--u)); }
.abt-d .abt-intro { max-width: calc(700 * var(--u)); font-size: calc(22 * var(--u)); line-height: 1.36; letter-spacing: -0.01em; }
.abt-d .abt-detail { max-width: calc(660 * var(--u)); margin-top: calc(12 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.5; }
.abt-d .abt-btn {
  margin-top: calc(28 * var(--u)); height: calc(44 * var(--u)); min-height: 40px;
  padding: 0 calc(4 * var(--u)) 0 calc(28 * var(--u)); gap: calc(24 * var(--u)); font-size: max(13px, calc(14.5 * var(--u)));
}
.abt-d .abt-btn-box { width: calc(36 * var(--u)); height: calc(36 * var(--u)); min-width: 32px; min-height: 32px; font-size: max(15px, calc(17 * var(--u))); }

/* ---------- mobile ---------- */
.abt-m { padding: 72px 20px; }
.abt-m .abt-label { font-size: 14px; line-height: 1.4; margin-bottom: 20px; }
.abt-m .abt-statement { font-size: clamp(24px, 7vw, 32px); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; }
.abt-m .abt-stats { display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; gap: 12px; margin-top: 48px; }
.abt-m .abt-num { font-size: clamp(22px, 7.4vw, 34px); line-height: 1.32; }
.abt-m .abt-stat-label { margin-top: 6px; font-size: 12px; line-height: 1.35; max-width: 96px; }
.abt-m .abt-photos { display: flex; flex-direction: column; gap: 12px; margin-top: 48px; }
.abt-m .abt-photo { width: 100%; aspect-ratio: 4 / 3; }
.abt-m .abt-photo:nth-child(2) { margin-bottom: 30px; }
.abt-m .abt-card { left: 12px; right: 12px; bottom: -26px; height: 56px; padding: 0 8px; gap: 10px; }
.abt-m .abt-card-avatar, .abt-m .abt-card-who { width: 42px; height: 42px; }
.abt-m .abt-card-plus, .abt-m .abt-card-phone { display: none; }
.abt-m .abt-card-title { font-size: 13px; line-height: 1.3; }
.abt-m .abt-card-sub { font-size: 11px; line-height: 1.3; }
.abt-m .abt-card-go { width: 38px; height: 38px; font-size: 18px; }
.abt-m .abt-closing { margin-top: 56px; }
.abt-m .abt-intro { font-size: 20px; line-height: 1.4; }
.abt-m .abt-detail { margin-top: 12px; font-size: 14px; line-height: 1.5; }
.abt-m .abt-btn { margin-top: 24px; height: 48px; padding: 0 4px 0 24px; gap: 20px; font-size: 14px; }
.abt-m .abt-btn-box { width: 40px; height: 40px; font-size: 18px; }

/* contact card */
.abt-card {
  position: absolute; z-index: 2; display: flex; align-items: center;
  background: #fff; color: var(--ink); text-decoration: none; border-radius: 999px;
  box-shadow: 0 10px 30px rgba(18, 18, 18, 0.12);
  opacity: 0; transform: translateY(16px);
  transition: box-shadow 0.4s var(--ease);
}
.abt-photos.is-in .abt-card { animation: abtUp 1s var(--ease) 0.9s both; }
.abt-card:hover { box-shadow: 0 14px 36px rgba(18, 18, 18, 0.18); }
.abt-card-who { position: relative; flex: none; display: block; transition: width 0.6s var(--ease); }
.abt-card-avatar { position: relative; z-index: 2; display: block; border-radius: 50%; object-fit: cover; background: var(--ghost); }
.abt-card-plus, .abt-card-phone { position: absolute; top: 0; z-index: 1; transition: transform 0.6s var(--ease), opacity 0.4s var(--ease); }
.abt-card-plus { display: grid; place-items: center; color: var(--muted); font-weight: 500; opacity: 0; }
.abt-card-phone { display: grid; place-items: center; border-radius: 50%; background: var(--ink); color: #fff; }
.abt-card-phone svg { transform-origin: 50% 50%; }
.abt-card:hover .abt-card-plus { opacity: 1; transform: none; }
.abt-card:hover .abt-card-phone { transform: none; }
.abt-card:hover .abt-card-phone svg { animation: abtRing 1.4s ease-in-out 0.3s infinite; }
@keyframes abtRing { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
.abt-card-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.abt-card-title { font-weight: 500; white-space: nowrap; }
.abt-card-sub { color: var(--muted); white-space: nowrap; }
.abt-card-go {
  flex: none; display: grid; place-items: center; border-radius: 50%;
  background: var(--brand); color: #fff; transition: transform 0.5s var(--ease);
}
.abt-card:hover .abt-card-go { transform: rotate(-45deg); }
@keyframes abtUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* closing text */
.abt-closing { display: flex; flex-direction: column; align-items: center; text-align: center; }
.abt-closing > * { opacity: 0; transform: translateY(24px); }
.abt-closing.is-in > * { animation: abtUp 1s var(--ease) both; }
.abt-closing.is-in > *:nth-child(2) { animation-delay: 0.12s; }
.abt-closing.is-in > *:nth-child(3) { animation-delay: 0.24s; }
.abt-intro { color: var(--ink); text-wrap: balance; }
.abt-intro strong { font-weight: 600; }
.abt-detail { color: var(--muted); text-wrap: balance; }
.abt-detail strong { color: var(--ink); font-weight: 500; }
.abt .abt-hl { color: var(--brand); font-weight: 600; }

/* button */
.abt-btn {
  position: relative; display: inline-flex; align-items: center; overflow: hidden; isolation: isolate;
  clip-path: inset(0 round 999px); /* keeps the sliding label inside the pill */
  background: var(--ink); color: #fff; text-decoration: none; border-radius: 999px;
  transition: transform 0.4s var(--ease);
}
.abt-btn:active { transform: scale(0.97); }
.abt-btn-label { position: relative; display: block; white-space: nowrap; }
.abt-btn-a, .abt-btn-b { display: block; transition: transform 0.6s var(--ease), opacity 0.6s var(--ease); }
/* the copy waits below the button, a bit bigger, and rises into place */
.abt-btn-b { position: absolute; left: 0; top: 0; transform: translateY(160%) scale(1.2); transform-origin: 50% 0; }
.abt-btn:hover .abt-btn-a { transform: translateY(-240%) scale(0.8); }
.abt-btn:hover .abt-btn-b { transform: none; }
.abt-btn-box { position: relative; flex: none; display: block; overflow: hidden; border-radius: 50%; color: var(--brand); }
.abt-btn-bg {
  position: absolute; inset: 0; border-radius: 50%;
  background: var(--ink); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  transition: transform 0.6s var(--ease);
}
.abt-btn:hover .abt-btn-bg { transform: scale(0.85); }
.abt-btn-arr { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
/* the new arrow waits on the left, a bit bigger; the old one leaves right, a bit smaller */
.abt-btn-arr-b { transform: translateX(-120%) scale(1.2); }
.abt-btn:hover .abt-btn-arr-a { transform: translateX(120%) scale(0.8); }
.abt-btn:hover .abt-btn-arr-b { transform: none; }
.abt-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .abt-frame, .abt-frame img { animation: none !important; transform: none !important; }
  .abt-card, .abt-closing > * { animation: none !important; opacity: 1 !important; transform: none !important; }
}
`;
export default function Section02_About() {
  let e = function () {
    let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
      [t, r] = React.useState(e);
    return React.useEffect(() => {
      let t = () => r(e());
      return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
    }, []), t;
  }();
  return <section id="about" className={`abt ${e ? "abt-d" : "abt-m"}`}>{<style>{v + u}</img>}{<div className="abt-upper">{<p className="abt-label">{r.label}</p>}{<div className="abt-right">{<Comp_S text={r.statement} className="abt-statement" />}{<Comp_O className="abt-stats" />}</div>}</div>}{<Comp_L className="abt-photos" />}{<Comp_F />}</section>;
}