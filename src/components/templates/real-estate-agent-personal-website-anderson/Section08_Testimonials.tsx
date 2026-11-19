// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
    title: "testimonials",
    heading: "What my clients say about working with me",
    intro: "Real stories from buyers, sellers, and investors who trusted me to achieve their real estate goals.",
    rating: "4.9",
    ratingOf: "/ 5.0",
    ratingText: "From happy homeowners to smart investors.",
    reviews: [{
      text: "Anderson made the home buying process incredibly smooth. His market knowledge, patience, and genuine care set him apart.",
      name: "Michael Carter",
      role: "Home Buyer, Seattle",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
    }, {
      text: "We sold above asking in just nine days. Every step was clear, honest, and handled with real care from start to finish.",
      name: "Sarah Mitchell",
      role: "Home Seller, Austin",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
    }, {
      text: "A sharp eye for value and a calm negotiator. Anderson found investment deals I would never have seen on my own.",
      name: "David Brooks",
      role: "Property Investor, Miami",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png"
    }, {
      text: "As first-time buyers we had a hundred questions. Anderson answered every one and made the whole journey feel easy.",
      name: "Emily Rodriguez",
      role: "First-time Buyer, Denver",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png"
    }],
    trustedTitle: "Trusted by clients like you",
    trustedText: "Helping 2,300+ buyers, sellers, and investors achieve their goals."
  },
  i = {
    house: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor" />}</svg>,
    key: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<circle cx="7.5" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" />}{<path d="M12 12h10M18 12v4M21 12v3" fill="none" stroke="currentColor" strokeWidth="2.4" />}</svg>,
    pin: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" fill="currentColor" fillRule="evenodd" />}</svg>,
    ring: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<g fill="currentColor">{Array.from({
          length: 6
        }, (e, a) => <circle cx={12 + 7 * Math.cos(a * Math.PI / 3)} cy={12 + 7 * Math.sin(a * Math.PI / 3)} r="2.6" />)}</g>}</svg>,
    peak: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M2 20 9 7l4 6 3-4 6 11z" fill="currentColor" />}</svg>,
    square: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<rect x="3" y="3" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" />}{<rect x="8" y="8" width="8" height="8" fill="currentColor" />}</svg>,
    leaf: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M20 4C9 4 4 9 4 16c0 1.5.3 2.8.8 4C6 14 10 10 15 8c-4 3-7 7-8.6 12.3 1 .4 2.2.7 3.6.7 7 0 10-7 10-17z" fill="currentColor" />}</svg>,
    arch: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M4 21V11a8 8 0 0 1 16 0v10h-5V12a3 3 0 0 0-6 0v9z" fill="currentColor" />}</svg>
  },
  s = [{
    name: "Northgate",
    icon: i.house,
    style: "bold"
  }, {
    name: "keystone",
    icon: i.key,
    style: "light"
  }, {
    name: "MERIDIAN",
    style: "condensed"
  }, {
    name: "HAVENLY",
    style: "spaced"
  }, {
    name: "oakline",
    icon: i.pin,
    style: "bold"
  }, {
    name: "Harbor & Co.",
    icon: i.ring,
    style: "light"
  }, {
    name: "Summit Homes",
    icon: i.peak,
    style: "light"
  }, {
    name: "Bluestone",
    icon: i.square,
    style: "bold"
  }, {
    name: "PARKSIDE",
    icon: i.leaf,
    style: "condensed"
  }, {
    name: "ARCADIA",
    style: "spaced"
  }, {
    name: "Ridgeway",
    icon: i.arch,
    style: "bold"
  }, {
    name: "Lumen Realty",
    style: "light"
  }],
  n = [2, 5, 0, 6, 3, 1, 4];
function Comp_O(e = .2) {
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
function Comp_L() {
  let [e, a] = Comp_O(.3),
    i = r.title;
  return <div ref={e} className={`rev-title-wrap ${a ? "is-in" : ""}`}>{<h2 className="rev-title">{i}</h2>}</div>;
}
function Comp_C({
  index: e,
  prev: a,
  dir: i
}) {
  let s = r.reviews;
  return <div className="rev-photo">{null !== a && <img className="rev-photo-base" src={s[a].photo} alt="" aria-hidden={!0} />}{<div className={`rev-photo-new ${i < 0 ? "is-back" : ""}`}>{Array.from({
        length: 6
      }, (a, r) => <span className={`rev-strip ${r % 2 ? "from-bottom" : "from-top"}`} style={{
        "--i": i < 0 ? 5 - r : r
      }}>{<img src={s[e].photo} alt={0 === r ? s[e].name : ""} style={{
          "--k": r
        }} />}</span>)}</div>}</div>;
}
function Comp_D({
  text: e
}) {
  let a = 0,
    r = e.split(" ");
  return <blockquote className="rev-quote" aria-label={e}>{<span className="rev-qmark is-open" aria-hidden={!0}>“</span>}{r.map((e, i) => <span className="rev-w" aria-hidden={!0}>{Array.from(e).map(e => <span className="rev-c" style={{
        "--c": a++
      }}>{e}</span>)}{i === r.length - 1 && <span className="rev-c rev-qmark is-close" style={{
        "--c": a++
      }}>”</span>}{i < r.length - 1 ? " " : ""}</span>)}</blockquote>;
}
function Comp_P({
  left: e
}) {
  return <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d={e ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_H({
  Comp_L: e
}) {
  return <span className={`rev-logo is-${e.style ?? "bold"}`}>{e.icon && <span className="rev-logo-ic">{e.icon}</span>}{<span className="rev-logo-t">{e.name}</span>}</span>;
}
function Comp_M({
  id: e,
  prev: a,
  dir: r
}) {
  return <div className={`rev-slot ${r < 0 ? "is-up" : ""}`}>{null !== a && <span className="rev-slot-out" aria-hidden={!0}>{<Comp_H Comp_L={s[a]} />}</span>}{<span className={`rev-slot-in ${null !== a ? "is-swap" : ""}`}>{<Comp_H Comp_L={s[e]} />}</span>}</div>;
}
let f = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@300;400;500;600;700&display=swap");
`,
  v = `
.rev {
  --brand: #FA6E43;
  --paper: #F7F6F3; /* same background as the Services section */
  --fg: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --soft: rgba(18, 18, 18, 0.45);
  --rule: #D9D7D2;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --tagline: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.rev *, .rev *::before, .rev *::after { box-sizing: border-box; }
.rev h2, .rev h3, .rev p, .rev blockquote { margin: 0; }
.rev-brand { color: var(--brand); }

/* giant title: rises and grows into place like the "services" word */
.rev-title { font-family: var(--heading); font-weight: 400; white-space: nowrap; text-align: center; color: var(--fg); }
.rev-title-wrap {
  opacity: 0; transform: translateY(var(--rise, 50px)) scale(0.6); transform-origin: 50% 100%;
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.rev-title-wrap.is-in { opacity: 1; transform: none; }

/* rules draw in from the left */
.rev-rule { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--rule); transform: scaleX(0); transform-origin: left; transition: transform 1.3s cubic-bezier(0.55, 0.58, 0.34, 1.04) 0.2s; }
.is-in > .rev-rule, .is-in .rev-rule { transform: none; }

/* intro row */
.rev-intro { position: relative; display: flex; justify-content: space-between; align-items: flex-start; }
.rev-heading { font-weight: 500; color: var(--fg); }
.rev-sub, .rev-rating-text { color: var(--muted); }
.rev-rating-num { font-family: var(--heading); font-weight: 400; color: var(--fg); white-space: nowrap; }
.rev-intro-l > *, .rev-rating > * { opacity: 0; transform: translateY(22px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.rev-intro-l > :nth-child(2) { transition-delay: 0.1s; }
.rev-rating > :nth-child(1) { transition-delay: 0.15s; }
.rev-rating > :nth-child(2) { transition-delay: 0.25s; }
.rev-intro.is-in .rev-intro-l > *, .rev-intro.is-in .rev-rating > * { opacity: 1; transform: none; }

/* review row */
.rev-main { display: grid; align-items: center; }
.rev-photo { position: relative; overflow: hidden; background: #E6E3DD; }
.rev-photo-base, .rev-photo-new { position: absolute; inset: 0; }
.rev-photo-base { width: 100%; height: 100%; object-fit: cover; display: block; }
.rev-photo-new { display: flex; }
.rev-strip { position: relative; flex: 1 1 0; height: 100%; overflow: hidden; }
.rev-strip img {
  position: absolute; top: 0; height: 100%; width: calc(6 * 100% + 1px); max-width: none;
  left: calc(var(--k) * -100%); object-fit: cover; display: block;
}
.rev-strip.from-top { transform: translateY(-101%); }
.rev-strip.from-bottom { transform: translateY(101%); }
.rev-main.is-in .rev-strip { animation: revStrip 1.5s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
.rev-main.is-in .rev-strip.from-top img { animation: revGlideDown 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
.rev-main.is-in .rev-strip.from-bottom img { animation: revGlideUp 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
@keyframes revStrip { to { transform: none; } }
@keyframes revGlideDown { from { transform: translateY(18%) scale(1.12); } to { transform: none; } }
@keyframes revGlideUp { from { transform: translateY(-18%) scale(1.12); } to { transform: none; } }

.rev-body { position: relative; }
.rev-quote { position: relative; font-family: var(--heading); font-weight: 400; color: var(--fg); }
.rev-w { display: inline-block; white-space: pre; }
.rev-c { display: inline-block; opacity: 0; }
.rev-main.is-in .rev-c { animation: revType 0.35s linear calc(0.1s + var(--c) * 0.022s) both; }
@keyframes revType { from { opacity: 0; } to { opacity: 1; } }
.rev-qmark { color: var(--brand); }
.rev-qmark.is-open { position: absolute; font-size: 0.85em; }
.rev-qmark.is-close { font-size: 0.85em; line-height: 0; position: relative; top: -0.12em; margin-left: 0.08em; }

.rev-rule-q { position: relative; display: block; }
.rev-foot { display: flex; justify-content: space-between; align-items: center; }
.rev-who > * { animation: revFade 0.8s var(--ease) both; }
.rev-who > :nth-child(2) { animation-delay: 0.08s; }
@keyframes revFade { from { opacity: 0; transform: translateY(14px); } }
.rev-name { font-weight: 600; color: var(--fg); }
.rev-role { color: var(--muted); }

/* buttons: next is orange by default; the hovered one turns orange and the other goes plain */
.rev-nav { display: flex; }
.rev-btn {
  display: grid; place-items: center; padding: 0; cursor: pointer;
  background: transparent; color: var(--fg); border: 1px solid rgba(18, 18, 18, 0.35);
  transition: background-color 0.35s var(--ease), border-color 0.35s var(--ease), color 0.35s var(--ease), transform 0.35s var(--ease);
}
.rev-btn svg { width: 46%; height: 46%; display: block; transition: transform 0.45s var(--ease); }
.rev-btn.is-next, .rev-btn:hover { background: var(--brand); border-color: var(--brand); color: #fff; }
.rev-nav:hover .rev-btn.is-next:not(:hover) { background: transparent; border-color: rgba(18, 18, 18, 0.35); color: var(--fg); }
.rev-btn.is-prev:hover svg { transform: translateX(-3px); }
.rev-btn.is-next:hover svg { transform: translateX(3px); }
.rev-btn:active { transform: scale(0.94); }
.rev-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

/* trusted row + logos */
.rev-trust { position: relative; display: flex; justify-content: space-between; align-items: center; }
.rev-rule-top { top: 0; bottom: auto; }
.rev-trust-l > * { opacity: 0; transform: translateY(20px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.rev-trust-l > :nth-child(2) { transition-delay: 0.1s; }
.rev-trust.is-in .rev-trust-l > * { opacity: 1; transform: none; }
.rev-trust-title { display: flex; align-items: center; font-weight: 500; color: var(--fg); }
.rev-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--brand); flex: none; }
.rev-trust-text { color: var(--muted); }

.rev-logos { display: flex; flex-direction: column; align-items: flex-end; }
.rev-logo-row { display: flex; }
.rev-slot { position: relative; overflow: hidden; display: grid; place-items: center; }
.rev-slot + .rev-slot { border-left: 1px solid var(--rule); }
.rev-slot > span { grid-area: 1 / 1; display: grid; place-items: center; }
.rev-slot-in { opacity: 0; transform: translateY(-60%); filter: blur(8px); }
.rev-trust.is-in .rev-slot-in { animation: revLogoIn 0.9s var(--ease) both; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(2) .rev-slot-in:not(.is-swap) { animation-delay: 0.08s; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(3) .rev-slot-in:not(.is-swap) { animation-delay: 0.16s; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(4) .rev-slot-in:not(.is-swap) { animation-delay: 0.24s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(1) .rev-slot-in:not(.is-swap) { animation-delay: 0.32s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(2) .rev-slot-in:not(.is-swap) { animation-delay: 0.4s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(3) .rev-slot-in:not(.is-swap) { animation-delay: 0.48s; }
.rev-slot-in.is-swap { animation-delay: 0.12s !important; }
.rev-slot-out { animation: revLogoOut 0.7s cubic-bezier(0.55, 0, 0.75, 0.3) both; }
@keyframes revLogoIn { from { opacity: 0; transform: translateY(-60%); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
.rev-slot.is-up .rev-slot-in.is-swap { animation-name: revLogoInUp; }
.rev-slot.is-up .rev-slot-out { animation-name: revLogoOutUp; }
@keyframes revLogoInUp { from { opacity: 0; transform: translateY(60%); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
@keyframes revLogoOutUp { from { opacity: 1; transform: none; filter: blur(0); } to { opacity: 0; transform: translateY(-60%); filter: blur(8px); } }
@keyframes revLogoOut { from { opacity: 1; transform: none; filter: blur(0); } to { opacity: 0; transform: translateY(60%); filter: blur(8px); } }

.rev-logo { display: inline-flex; align-items: center; white-space: nowrap; color: var(--fg); }
.rev-logo-ic { display: block; flex: none; }
.rev-logo-ic svg { display: block; width: 100%; height: 100%; }
.rev-logo.is-bold .rev-logo-t { font-weight: 700; letter-spacing: -0.02em; }
.rev-logo.is-light .rev-logo-t { font-weight: 400; letter-spacing: -0.01em; }
.rev-logo.is-spaced .rev-logo-t { font-weight: 300; letter-spacing: 0.28em; }
.rev-logo.is-condensed .rev-logo-t { font-family: var(--tagline); font-weight: 700; letter-spacing: 0.02em; }

/* ---------- desktop (1440 design) ---------- */
.rev-d { --u: calc(100vw / 1440); }
.rev-d .rev-wrap { padding: calc(40 * var(--u)) calc(52 * var(--u)) calc(70 * var(--u)); } /* same gaps as Services */
.rev-d .rev-title { font-size: calc(178 * var(--u)); line-height: 1.35; margin: 0 calc(-10 * var(--u)); }
.rev-d .rev-title-wrap { --rise: calc(80 * var(--u)); }
.rev-d .rev-trust-l { flex: none; align-self: stretch; width: calc(381 * var(--u)); border-right: 1px solid var(--rule); }
.rev-d .rev-intro { margin-top: calc(26 * var(--u)); padding-bottom: calc(40 * var(--u)); }
.rev-d .rev-heading { font-size: calc(34 * var(--u)); line-height: 1.2; letter-spacing: -0.01em; }
.rev-d .rev-sub { margin-top: calc(14 * var(--u)); max-width: calc(470 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.rev-d .rev-rating { padding-top: calc(4 * var(--u)); }
.rev-d .rev-rating-num { font-size: calc(30 * var(--u)); line-height: 1.5; }
.rev-d .rev-rating-text { margin-top: calc(2 * var(--u)); font-size: max(12px, calc(14 * var(--u))); }
.rev-d .rev-main { grid-template-columns: calc(411 * var(--u)) 1fr; gap: calc(76 * var(--u)); padding: calc(56 * var(--u)) 0; }
.rev-d .rev-photo { height: calc(438 * var(--u)); }
.rev-d .rev-body { padding-top: calc(60 * var(--u)); }
.rev-d .rev-quote { font-size: calc(28 * var(--u)); line-height: 1.55; }
.rev-d .rev-qmark.is-open { left: calc(-34 * var(--u)); top: calc(2 * var(--u)); }
.rev-d .rev-rule-q { margin-top: calc(28 * var(--u)); }
.rev-d .rev-foot { padding-top: calc(28 * var(--u)); }
.rev-d .rev-name { font-size: calc(23 * var(--u)); line-height: 1.3; }
.rev-d .rev-role { margin-top: calc(6 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.rev-d .rev-nav { gap: calc(14 * var(--u)); }
.rev-d .rev-btn { width: calc(52 * var(--u)); height: calc(52 * var(--u)); }
.rev-d .rev-trust { padding-top: calc(56 * var(--u)); }
.rev-d .rev-trust-title { gap: calc(14 * var(--u)); font-size: max(13px, calc(19 * var(--u))); }
.rev-d .rev-trust-text { margin-top: calc(22 * var(--u)); max-width: calc(290 * var(--u)); font-size: max(12px, calc(16 * var(--u))); line-height: 1.45; }
.rev-d .rev-logos { gap: calc(26 * var(--u)); }
.rev-d .rev-slot { width: calc(222 * var(--u)); height: calc(50 * var(--u)); }
.rev-d .rev-logo { gap: calc(10 * var(--u)); font-size: calc(20 * var(--u)); }
.rev-d .rev-logo.is-spaced { font-size: calc(17 * var(--u)); }
.rev-d .rev-logo.is-condensed { font-size: calc(25 * var(--u)); }
.rev-d .rev-logo-ic { width: calc(25 * var(--u)); height: calc(25 * var(--u)); }

/* ---------- mobile ---------- */
.rev-m .rev-wrap { padding: 64px 20px 48px; } /* same gaps as Services */
.rev-m .rev-title { font-size: calc((100vw - 40px) * 166 / 1240); line-height: 1.35; }
.rev-m .rev-intro { flex-direction: column; gap: 24px; margin-top: 16px; padding-bottom: 32px; }
.rev-m .rev-heading { font-size: 24px; line-height: 1.25; }
.rev-m .rev-sub { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.rev-m .rev-rating-num { font-size: 24px; line-height: 1.5; }
.rev-m .rev-rating-text { font-size: 13px; }
.rev-m .rev-main { grid-template-columns: 1fr; gap: 32px; padding: 36px 0 44px; }
.rev-m .rev-photo { aspect-ratio: 411 / 438; }
.rev-m .rev-quote { font-size: 20px; line-height: 1.6; padding-left: 16px; }
.rev-m .rev-qmark.is-open { left: 0; top: 4px; }
.rev-m .rev-rule-q { margin-top: 22px; }
.rev-m .rev-foot { padding-top: 22px; }
.rev-m .rev-name { font-size: 18px; }
.rev-m .rev-role { margin-top: 4px; font-size: 14px; }
.rev-m .rev-nav { gap: 10px; }
.rev-m .rev-btn { width: 46px; height: 46px; }
.rev-m .rev-trust { flex-direction: column; align-items: flex-start; gap: 32px; padding-top: 40px; }
.rev-m .rev-trust-title { gap: 12px; font-size: 16px; }
.rev-m .rev-trust-text { margin-top: 12px; font-size: 14px; line-height: 1.5; }
.rev-m .rev-logos { width: 100%; align-items: stretch; gap: 0; }
.rev-m .rev-logo-row { display: contents; }
.rev-m .rev-logos { display: grid; grid-template-columns: 1fr 1fr; row-gap: 18px; }
.rev-m .rev-slot { height: 44px; border-left: 0 !important; }
.rev-m .rev-slot:nth-child(even) { border-left: 1px solid var(--rule) !important; }
.rev-m .rev-logo { gap: 8px; font-size: 19px; }
.rev-m .rev-logo.is-spaced { font-size: 15px; }
.rev-m .rev-logo.is-condensed { font-size: 22px; }
.rev-m .rev-logo-ic { width: 22px; height: 22px; }

@media (prefers-reduced-motion: reduce) {
  .rev-title-wrap, .rev-intro-l > *, .rev-rating > *, .rev-trust-l > *, .rev-rule { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
  .rev-c, .rev-strip, .rev-strip img, .rev-slot-in, .rev-slot-out, .rev-who > * { animation: none !important; opacity: 1; filter: none; transform: none; }
}
`;
export default function Section08_Testimonials() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [i, Comp_H] = Comp_O(.3),
    [u, g] = Comp_O(.3),
    [x, b] = Comp_O(.3),
    [y, w] = React.useState({
      index: 0,
      prev: null,
      dir: 1
    }),
    j = function (e) {
      let [t, r] = React.useState(() => Array.from({
          length: 7
        }, (e, t) => ({
          id: t,
          prev: null,
          dir: 1
        }))),
        i = React.useRef(0),
        Comp_O = React.useRef(7);
      return React.useEffect(() => {
        if (!e || s.length <= 7) return;
        let t = window.setInterval(() => {
          r(e => {
            let t = new Set(e.map(e => e.id)),
              a = Comp_O.current % s.length;
            for (; t.has(a);) a = (a + 1) % s.length;
            Comp_O.current = a + 1;
            let r = n[i.current % n.length] % 7,
              Comp_L = i.current % 2 == 0 ? 1 : -1;
            return i.current += 1, e.map((e, t) => t === r ? {
              id: a,
              prev: e.id,
              dir: Comp_L
            } : e);
          });
        }, 1800);
        return () => window.clearInterval(t);
      }, [e]), t;
    }(b),
    z = e => w(t => ({
      index: (t.index + e + r.reviews.length) % r.reviews.length,
      prev: t.index,
      dir: e
    }));
  React.useEffect(() => {
    g || w(e => ({
      ...e,
      prev: null
    }));
  }, [g]);
  let k = r.reviews[y.index];
  return <section id="reviews" className={`rev ${e ? "rev-d" : "rev-m"}`}>{<style>{f + v}</img>}{<div className="rev-wrap">{<Comp_L />}{<div ref={i} className={`rev-intro ${Comp_H ? "is-in" : ""}`}>{<div className="rev-intro-l">{<h3 className="rev-heading">{r.heading}</h3>}{<p className="rev-sub">{r.intro}</p>}</div>}{<div className="rev-rating">{<p className="rev-rating-num">{<span className="rev-brand">{r.rating}</span>} {r.ratingOf}</p>}{<p className="rev-rating-text">{r.ratingText}</p>}</div>}{<span className="rev-rule" aria-hidden={!0} />}</div>}{<div ref={u} className={`rev-main ${g ? "is-in" : ""}`}>{<Comp_C index={y.index} prev={y.prev} dir={y.dir} />}{<div className="rev-body">{<Comp_D text={k.text} />}{<span className="rev-rule rev-rule-q" aria-hidden={!0} />}{<div className="rev-foot">{<div className="rev-who">{<p className="rev-name">{k.name}</p>}{<p className="rev-role">{k.role}</p>}</div>}{<div className="rev-nav">{<button className="rev-btn is-prev" onClick={() => z(-1)} aria-label="Previous review">{<Comp_P left={!0} />}</button>}{<button className="rev-btn is-next" onClick={() => z(1)} aria-label="Next review">{<Comp_P />}</button>}</div>}</div>}</div>}</div>}{<div ref={x} className={`rev-trust ${b ? "is-in" : ""}`}>{<span className="rev-rule rev-rule-top" aria-hidden={!0} />}{<div className="rev-trust-l">{<p className="rev-trust-title">{<span className="rev-dot" aria-hidden={!0} />}{r.trustedTitle}</p>}{<p className="rev-trust-text">{r.trustedText}</p>}</div>}{<div className="rev-logos" aria-label="Partners">{<div className="rev-logo-row">{j.slice(0, 4).map((e, a) => <Comp_M id={e.id} prev={e.prev} dir={e.dir} />)}</div>}{<div className="rev-logo-row">{j.slice(4).map((e, a) => <Comp_M id={e.id} prev={e.prev} dir={e.dir} />)}</div>}</div>}</div>}</div>}</section>;
}