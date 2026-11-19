// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 1400) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    word: "services",
    wordVideo: "https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4",
    wordPoster: r("photo-1600585154340-be6161a56a0c", 2e3),
    subtitle: "What I do best, and what your real estate journey needs most.",
    services: [{
      tag: "Buying",
      href: "#contact",
      title: "Property Buying",
      image: r("photo-1613490493576-7fde63acd811"),
      alt: "White villa with a private pool",
      text: "Helping you find the right property with expert guidance, market insights, and a smooth buying experience.",
      items: ["Personalized property search", "Market insights and property tours", "Negotiation and offer support", "Legal guidance and documentation", "End-to-end closing assistance"]
    }, {
      tag: "Selling",
      href: "#contact",
      title: "Property Selling",
      image: r("photo-1600596542815-ffad4c1539a9"),
      alt: "Modern home with a pool and terrace",
      text: "Getting your property in front of the right buyers and closing at the best possible price.",
      items: ["Market valuation and pricing strategy", "Professional staging and photography", "Targeted marketing and premium listings", "Buyer screening and negotiation", "Smooth closing and handover"]
    }, {
      tag: "Rentals",
      href: "#contact",
      title: "Rentals & Leasing",
      image: r("photo-1600573472550-8090b5e0745e"),
      alt: "Bright open-plan living room facing the pool",
      text: "Finding reliable tenants or the right rental home, with every agreement handled clearly.",
      items: ["Tenant search and screening", "Rental pricing analysis", "Lease agreements and renewals", "Move-in and move-out inspections", "Landlord and tenant support"]
    }, {
      tag: "Investment",
      href: "#contact",
      title: "Investment Advisory",
      image: r("photo-1512917774080-9991f1c4c750"),
      alt: "Contemporary house with a pool at sunset",
      text: "Clear, data-backed guidance to help you grow long-term wealth through real estate.",
      items: ["Investment property sourcing", "ROI and cash-flow analysis", "Market trend reports", "Portfolio planning", "Off-market opportunities"]
    }, {
      tag: "Management",
      href: "#contact",
      title: "Property Management",
      image: r("photo-1613977257363-707ba9348227"),
      alt: "White modern villa with a garden",
      text: "Hands-off ownership: I take care of the day-to-day so your property keeps performing.",
      items: ["Rent collection and accounting", "Maintenance and repairs coordination", "Regular property inspections", "Tenant communication", "Monthly owner reports"]
    }]
  };
function Comp_S(e = .2) {
  let t = React.useRef(null),
    [r, i] = React.useState(!1);
  return React.useEffect(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_N() {
  let [e, r] = Comp_S(.3),
    Comp_N = React.useRef(null);
  return React.useEffect(() => {
    let e = Comp_N.current;
    e && (r ? e.play().catch(() => {}) : e.pause());
  }, [r]), <div ref={e} className={`svc-head ${r ? "is-in" : ""}`}>{<div className="svc-word" role="img" aria-label={i.word}>{<video ref={Comp_N} className="svc-word-video" src={i.wordVideo} poster={i.wordPoster} muted={!0} loop={!0} playsInline={!0} preload="metadata" />}{<div className="svc-word-mask" aria-hidden={!0}>{<span>{i.word}</span>}</div>}</div>}{<p className="svc-sub">{i.subtitle}</p>}</div>;
}
function Comp_O() {
  return <svg viewBox="0 0 25 25" width="1em" height="1em" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{<path d="M12.1 1.5v21.2M1.5 12.1h21.2M4.6 4.6l15 15M19.6 4.6l-15 15" />}</g>}{<circle cx="12.1" cy="12.1" r="2.3" fill="currentColor" />}</svg>;
}
function Comp_L({
  src: e,
  alt: r,
  href: i,
  label: Comp_S
}) {
  let Comp_N = React.useRef(null),
    Comp_O = e => {
      let t = Comp_N.current;
      if (!t) return;
      let a = t.getBoundingClientRect();
      t.style.setProperty("--cx", `${e.clientX - a.left}px`), t.style.setProperty("--cy", `${e.clientY - a.top}px`);
    };
  return <a ref={Comp_N} href={i} className="svc-photo" onMouseMove={Comp_O} onMouseEnter={Comp_O} aria-label={`View ${Comp_S}`}>{Array.from({
      length: 6
    }, (a, i) => <span className={`svc-strip ${i % 2 ? "from-bottom" : "from-top"}`} style={{
      "--i": i
    }}>{<img src={e} alt={0 === i ? r : ""} loading="lazy" />}</span>)}{<span className="svc-cross svc-cross-x" aria-hidden={!0} />}{<span className="svc-cross svc-cross-y" aria-hidden={!0} />}{<span className="svc-view" aria-hidden={!0}>View</span>}</a>;
}
function Comp_C({
  Comp_S: e,
  index: a
}) {
  let [r, i] = Comp_S(.25),
    Comp_N = String(a + 1).padStart(2, "0"),
    d = e.title.split(" "),
    p = 0;
  return <article ref={r} className={`svc-card ${i ? "is-in" : ""}`} style={{
    zIndex: a + 2
  }} data-svc-card={!0}>{<div className="svc-inner">{<div className="svc-top">{<span className="svc-roll svc-tag">{<span>{e.tag}</span>}</span>}{<span className="svc-roll svc-no">{<span>/{Comp_N}</span>}</span>}</div>}{<div className="svc-lines">{<span className="svc-rule" />}{<span className="svc-marker" />}</div>}{<h3 className="svc-title" aria-label={e.title}>{d.map((e, a) => <span className="svc-wordgroup" aria-hidden={!0}>{Array.from(e).map(e => <span className="svc-ltr" style={{
            "--i": p++
          }}>{e}</span>)}{a < d.length - 1 ? " " : ""}</span>)}</h3>}{<div className="svc-bottom">{<div className="svc-left">{<Comp_L src={e.image} alt={e.alt} href={e.href} label={e.title} />}{<p className="svc-text">{e.text}</p>}</div>}{<div className="svc-right">{<ul className="svc-items">{e.items.map((e, a) => <li style={{
              "--i": a
            }}>{<span className="svc-plus">{<Comp_O />}</span>}{e}</li>)}</ul>}{<div className="svc-ticks" aria-hidden={!0} />}</div>}</div>}</div>}</article>;
}
let d = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  p = `
.svc {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --num: #CFCCC6;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.svc *, .svc *::before, .svc *::after { box-sizing: border-box; }
.svc p, .svc h3, .svc ul { margin: 0; padding: 0; }
.svc ul { list-style: none; }

/* ---------- giant word ---------- */
.svc-sticky-head { position: sticky; z-index: 1; }
.svc-head { display: flex; flex-direction: column; }
/* Boldonse: "services" is 5.41em wide, caps 1.19em tall */
.svc-word { position: relative; display: block; width: 100%; overflow: hidden; isolation: isolate; transform-origin: 50% 100%; aspect-ratio: 541 / 128; }
/* line box 1.28em: caps (incl. the dot on the i) start at the top, round letters keep their bottoms */
.svc-word-video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; background: #1d1b19;
  /* keep every pixel a touch darker than the paper, so only the letters show the video */
  filter: brightness(0.93);
}
.svc-word-mask {
  position: absolute; inset: -2px; background: var(--paper); mix-blend-mode: lighten;
  display: flex; align-items: flex-end; justify-content: center; container-type: inline-size;
}
.svc-word-mask span {
  display: block; font-family: var(--heading); font-weight: 400; color: #000; white-space: nowrap;
  font-size: calc(100cqw / 5.41); line-height: 1.28;
}
.svc-spot { display: block; height: 0; }
.svc-sub { font-family: var(--mono); text-transform: uppercase; color: var(--muted); letter-spacing: 0.02em; }
.svc-word { opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6); transition: transform 1.2s var(--ease), opacity 0.9s var(--ease); }
.svc-sub { opacity: 0; transform: translateY(40px); transition: transform 1s var(--ease) 0.2s, opacity 0.8s var(--ease) 0.2s; }
.svc-head.is-in .svc-word, .svc-head.is-in .svc-sub { opacity: 1; transform: none; }

/* ---------- cards ---------- */
.svc-card {
  position: relative;
  /* soft white fade at the top that blurs whatever slides under it */
  background: linear-gradient(rgba(247, 246, 243, 0) 0%, var(--paper) 15%);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
}
.svc-top { display: flex; justify-content: space-between; align-items: flex-start; }
.svc-roll { display: block; overflow: hidden; }
.svc-roll > span { display: block; transform: translateY(105%); transition: transform 0.9s var(--ease); }
.svc-card.is-in .svc-roll > span { transform: none; }
.svc-card.is-in .svc-no > span { transition-delay: 0.1s; }
.svc-tag { font-family: var(--mono); text-transform: uppercase; color: var(--muted); letter-spacing: 0.02em; }
.svc-no { font-family: var(--body); font-weight: 400; color: var(--num); letter-spacing: -0.04em; }

.svc-lines { position: relative; }
.svc-rule, .svc-marker { position: absolute; left: 0; display: block; }
.svc-rule { right: 0; height: 1px; background: var(--hair); transform: translateX(-100px); opacity: 0; transition: transform 1s cubic-bezier(0.55, 0.58, 0.34, 1.04), opacity 0.6s; }
.svc-marker {
  height: 3px; background: var(--brand); transform-origin: left;
  /* scroll fill: from the short starting marker to the full rule */
  right: calc((1 - var(--fill, 0)) * (100% - var(--m0, 20px)));
  clip-path: inset(0 100% 0 0); transition: clip-path 0.8s var(--ease) 0.3s;
}
.svc-card.is-in .svc-rule { transform: none; opacity: 1; }
.svc-card.is-in .svc-marker { clip-path: inset(0 0 0 0); }

.svc-title { font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap; }
.svc-wordgroup { display: inline-block; white-space: pre; }
.svc-ltr {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.25s + var(--i) * 0.035s);
}
.svc-card.is-in .svc-ltr { opacity: 1; filter: blur(0); transform: none; }

.svc-bottom { display: flex; justify-content: space-between; }
/* photo: 6 strips, each shows its own slice of the same picture */
.svc-photo {
  position: relative; display: flex; overflow: hidden; border-radius: 0;
  cursor: none; isolation: isolate; text-decoration: none;
}
.svc-strip { position: relative; flex: 1 1 0; height: 100%; overflow: hidden; }
.svc-strip img {
  position: absolute; top: 0; height: 100%; width: calc(6 * 100% + 1px); max-width: none;
  left: calc(var(--i) * -100%); object-fit: cover; display: block;
  transition: filter 0.5s var(--ease), transform 0.8s var(--ease);
}
.svc-strip {
  transition: transform 1.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(0.15s + var(--i) * 0.11s);
}
/* the picture inside each strip glides a little against the strip and settles from a soft zoom */
.svc-strip img { transition: filter 0.5s var(--ease), scale 0.8s var(--ease); }
.svc-card.is-in .svc-strip.from-top img { animation: svcGlideDown 2.1s cubic-bezier(0.22, 1, 0.36, 1) calc(0.15s + var(--i) * 0.11s) both; }
.svc-card.is-in .svc-strip.from-bottom img { animation: svcGlideUp 2.1s cubic-bezier(0.22, 1, 0.36, 1) calc(0.15s + var(--i) * 0.11s) both; }
@keyframes svcGlideDown { from { transform: translateY(18%) scale(1.12); } to { transform: none; } }
@keyframes svcGlideUp { from { transform: translateY(-18%) scale(1.12); } to { transform: none; } }
.svc-strip.from-top { transform: translateY(-101%); }
.svc-strip.from-bottom { transform: translateY(101%); }
.svc-card.is-in .svc-strip { transform: none; }

/* hover: soft blur, crosshair lines and a VIEW button following the cursor */
.svc-photo:hover .svc-strip img { filter: blur(2.5px); scale: 1.03; }
.svc-cross, .svc-view { position: absolute; z-index: 2; pointer-events: none; opacity: 0; transition: opacity 0.35s var(--ease); }
.svc-cross { background: rgba(255, 255, 255, 0.75); }
.svc-cross-x { left: 0; right: 0; height: 1px; top: var(--cy, 50%); }
.svc-cross-y { top: 0; bottom: 0; width: 1px; left: var(--cx, 50%); }
.svc-view {
  left: var(--cx, 50%); top: var(--cy, 50%); display: grid; place-items: center; border-radius: 50%;
  background: var(--paper); color: var(--ink); font-family: var(--body); font-weight: 500;
  text-transform: uppercase; letter-spacing: 0.04em;
  transform: translate(-50%, -50%) scale(0.3);
  transition: opacity 0.35s var(--ease), transform 0.5s var(--ease);
}
.svc-photo:hover .svc-cross, .svc-photo:hover .svc-view { opacity: 1; }
.svc-photo:hover .svc-view { transform: translate(-50%, -50%) scale(1); }
.svc-photo:active .svc-view { transform: translate(-50%, -50%) scale(0.9); }
.svc-photo:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
.svc-text { color: var(--muted); opacity: 0; transform: translateY(20px); transition: opacity 0.8s var(--ease) 0.6s, transform 0.8s var(--ease) 0.6s; }
.svc-card.is-in .svc-text { opacity: 1; transform: none; }

.svc-items li {
  display: flex; align-items: center; color: var(--muted);
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.45s + var(--i) * 0.08s);
}
.svc-card.is-in .svc-items li { opacity: 1; transform: none; }
.svc-plus { display: inline-grid; place-items: center; color: var(--brand); flex: none; }
.svc-plus svg { animation: svcSpin 9s linear infinite; }
@keyframes svcSpin { to { transform: rotate(360deg); } }
.svc-ticks {
  --gap: 9px;
  background: repeating-linear-gradient(90deg, var(--hair) 0 1px, transparent 1px var(--gap));
  background-size: var(--gap) 100%;
  animation: svcRun 1.6s linear infinite; /* lines drift softly left → right */
  clip-path: inset(0 100% 0 0); transition: clip-path 1.4s var(--ease) 0.7s;
}
.svc-card.is-in .svc-ticks { clip-path: inset(0 0 0 0); }
@keyframes svcRun { from { background-position: 0 0; } to { background-position: var(--gap) 0; } }
/* closing tile: a solid paper block full of lines that slides up over the last card */
.svc-ticks-end {
  position: relative; z-index: 9; clip-path: none; width: 100%;
  background-color: var(--paper);
}

/* ---------- desktop: 1440px design, 1 design px = var(--u) ---------- */
.svc-d { --u: calc(100vw / 1440); padding-bottom: 0; border-radius: 0 0 calc(28 * var(--u)) calc(28 * var(--u)); }
.svc-d .svc-sticky-head { top: calc(60 * var(--u)); padding: calc(40 * var(--u)) calc(52 * var(--u)) 0; }
.svc-d .svc-sub { margin-top: calc(14 * var(--u)); font-size: max(12px, calc(17 * var(--u))); line-height: 1.3; }
.svc-d .svc-card { position: sticky; top: 20px; padding: calc(72 * var(--u)) calc(52 * var(--u)) calc(70 * var(--u)); }
.svc-d .svc-card:first-of-type { margin-top: calc(40 * var(--u)); }
.svc-d .svc-top { height: calc(50 * var(--u)); padding-top: calc(4 * var(--u)); }
.svc-d .svc-tag { font-size: max(12px, calc(16 * var(--u))); line-height: 1.4; }
.svc-d .svc-no { font-size: calc(32 * var(--u)); line-height: 1.1; }
.svc-d .svc-lines { height: 3px; }
.svc-d .svc-rule { top: 1px; }
.svc-d .svc-marker { --m0: calc(20 * var(--u)); top: 0; }
.svc-d .svc-title { margin-top: calc(30 * var(--u)); font-size: calc(66 * var(--u)); line-height: 1.55; }
.svc-d .svc-bottom { margin-top: calc(28 * var(--u)); }
.svc-d .svc-left { width: calc(572 * var(--u)); }
.svc-d .svc-photo { --r: calc(14 * var(--u)); height: calc(270 * var(--u)); }
.svc-d .svc-view { width: calc(58 * var(--u)); height: calc(58 * var(--u)); font-size: max(10px, calc(12 * var(--u))); }
.svc-d .svc-text { margin-top: calc(32 * var(--u)); max-width: calc(520 * var(--u)); font-size: max(14px, calc(19 * var(--u))); line-height: 1.5; }
.svc-d .svc-right { width: calc(534 * var(--u)); display: flex; flex-direction: column; justify-content: space-between; padding-top: calc(16 * var(--u)); }
.svc-d .svc-items { display: flex; flex-direction: column; gap: calc(20 * var(--u)); }
.svc-d .svc-items li { gap: calc(14 * var(--u)); font-size: max(14px, calc(19 * var(--u))); line-height: 1.3; }
.svc-d .svc-plus { font-size: calc(16 * var(--u)); }
.svc-d .svc-ticks { --gap: calc(12 * var(--u)); height: calc(40 * var(--u)); margin-top: calc(36 * var(--u)); }
.svc-d .svc-ticks-end { --gap: calc(16 * var(--u)); height: calc(400 * var(--u)); margin: 0; }

/* ---------- mobile ---------- */
.svc-m { padding: 40px 0 0; border-radius: 0 0 20px 20px; }
.svc-m .svc-sticky-head { position: relative; padding: 24px 20px 8px; }
.svc-m .svc-sub { margin-top: 10px; font-size: 12px; line-height: 1.4; }
.svc-m .svc-card { padding: 40px 20px 8px; background: var(--paper); -webkit-backdrop-filter: none; backdrop-filter: none; }
.svc-m .svc-top { height: 32px; }
.svc-m .svc-tag { font-size: 12px; line-height: 1.4; }
.svc-m .svc-no { font-size: 22px; line-height: 1.1; }
.svc-m .svc-lines { height: 3px; }
.svc-m .svc-rule { top: 1px; }
.svc-m .svc-marker { --m0: 16px; top: 0; }
.svc-m .svc-title { margin-top: 18px; font-size: clamp(22px, 7vw, 34px); line-height: 1.55; white-space: normal; }
.svc-m .svc-bottom { flex-direction: column; gap: 24px; margin-top: 16px; }
.svc-m .svc-photo { --r: 12px; aspect-ratio: 572 / 270; cursor: pointer; }
.svc-m .svc-cross, .svc-m .svc-view { display: none; }
.svc-m .svc-text { margin-top: 18px; font-size: 15px; line-height: 1.5; }
.svc-m .svc-items { display: flex; flex-direction: column; gap: 12px; }
.svc-m .svc-items li { gap: 10px; font-size: 15px; line-height: 1.35; }
.svc-m .svc-plus { font-size: 14px; }
.svc-m .svc-ticks { --gap: 9px; height: 28px; margin-top: 24px; }
.svc-m .svc-ticks-end { --gap: 12px; height: 200px; margin: 24px 0 0; }

@media (prefers-reduced-motion: reduce) {
  .svc-word, .svc-sub, .svc-roll > span, .svc-rule, .svc-marker, .svc-ltr, .svc-strip, .svc-strip img,
  .svc-text, .svc-items li, .svc-ticks, .svc-plus svg {
    animation: none !important;
    transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; clip-path: none !important;
  }
}
`;
export default function Section03_Services() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    r = React.useRef(null);
  return React.useEffect(() => {
    let e = r.current;
    if (!e) return;
    let t = 0,
      a = () => {
        t = 0;
        let a = window.innerHeight,
          r = Array.from(e.querySelectorAll("[data-svc-card]")),
          i = Array.from(e.querySelectorAll("[data-svc-spot]"));
        r.forEach((e, t) => {
          let r = Math.min(1, Math.max(0, (.6 * a - i[t].getBoundingClientRect().top) / (.6 * a + e.offsetHeight)));
          e.style.setProperty("--fill", r.toFixed(4));
        });
      },
      i = () => {
        t || (t = requestAnimationFrame(a));
      };
    return a(), window.addEventListener("scroll", i, {
      passive: !0
    }), window.addEventListener("resize", i), () => {
      window.removeEventListener("scroll", i), window.removeEventListener("resize", i), cancelAnimationFrame(t);
    };
  }, [r]), <section ref={r} id="services" className={`svc ${e ? "svc-d" : "svc-m"}`}>{<style>{d + p}</img>}{<div className="svc-sticky-head">{<Comp_N />}</div>}{i.services.map((e, a) => <div style={{
      display: "contents"
    }}>{<span data-svc-spot={!0} aria-hidden={!0} className="svc-spot" />}{<Comp_C Comp_S={e} index={a} />}</div>)}{<div className="svc-ticks svc-ticks-end" aria-hidden={!0} />}</section>;
}