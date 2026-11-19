// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let i = (e, t = 1400) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  s = {
    title: "MyListings ©26",
    year: "2025–26",
    duration: "1:25",
    durationLabel: "MIN. HOME TOUR",
    tiles: [{
      type: "image",
      src: i("photo-1600596542815-ffad4c1539a9"),
      alt: "Modern house at dusk"
    }, {
      type: "video",
      src: "https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4",
      poster: i("photo-1600585154340-be6161a56a0c"),
      alt: "Living room walkthrough"
    }, {
      type: "image",
      src: i("photo-1600607687920-4e2a09cf159d"),
      alt: "Glass residence interior"
    }, {
      type: "image",
      src: i("photo-1512917774080-9991f1c4c750"),
      alt: "Villa with pool"
    }, {
      type: "video",
      src: "https://videos.pexels.com/video-files/7578541/7578541-uhd_2560_1440_30fps.mp4",
      poster: i("photo-1600596542815-ffad4c1539a9", 2e3),
      alt: "Anderson home tour showreel"
    }, {
      type: "image",
      src: i("photo-1600047509807-ba8f99d2cdde"),
      alt: "Estate front garden"
    }, {
      type: "image",
      src: i("photo-1600210492486-724fe5c67fb0"),
      alt: "Penthouse living space"
    }, {
      type: "image",
      src: i("photo-1613977257363-707ba9348227"),
      alt: "Palm court villa"
    }, {
      type: "image",
      src: i("photo-1600566753086-00f18fb6b3ea"),
      alt: "Lakeside modern home"
    }],
    stats: [{
      label: ["Properties", "Sold"],
      value: 1,
      decimals: 0,
      unit: "K",
      suffix: "+",
      muted: !1,
      text: "Homes successfully sold for happy clients."
    }, {
      label: ["Happy", "Clients"],
      value: 2.3,
      decimals: 1,
      unit: "K",
      suffix: "+",
      muted: !1,
      text: "Buyers, sellers and investors who trusted my guidance."
    }, {
      label: ["Years of", "Experience"],
      value: 12,
      decimals: 0,
      unit: "",
      suffix: "+",
      muted: !1,
      text: "Years helping clients buy, sell, and invest."
    }, {
      label: ["Client", "Satisfaction"],
      value: 4.9,
      decimals: 1,
      unit: "",
      suffix: "/5",
      muted: !0,
      text: "Average rating from our valued clients."
    }],
    marquee: "ANDERSON"
  };
function Comp_N(e = .2, t = "0px") {
  let r = React.useRef(null),
    [i, s] = React.useState(!1);
  return React.useEffect(() => {
    let a = r.current;
    if (!a) return;
    let i = new IntersectionObserver(([e]) => s(e.isIntersecting), {
      threshold: e,
      rootMargin: t
    });
    return i.observe(a), () => i.disconnect();
  }, [e, t]), [r, i];
}
let o = (e, t, a) => {
  let r;
  return (r = (e - t) / (a - t)) < 0 ? 0 : r > 1 ? 1 : r;
};
function Comp_L({
  m: e,
  play: r
}) {
  let i = React.useRef(null);
  return React.useEffect(() => {
    let e = i.current;
    e && (r ? e.play().catch(() => {}) : e.pause());
  }, [r]), <div className="gal-tile">{"video" === e.type ? <video ref={i} src={e.src} poster={e.poster} muted={!0} loop={!0} playsInline={!0} preload="metadata" aria-label={e.alt} /> : <img src={e.src} alt={e.alt} decoding="async" />}</div>;
}
function Comp_C() {
  return <svg viewBox="0 0 16 18" width="1em" height="1.125em" aria-hidden={!0}>{<path d="M15 7.27a2 2 0 0 1 0 3.46L3 17.66A2 2 0 0 1 0 15.93V2.07A2 2 0 0 1 3 .34z" fill="currentColor" />}</svg>;
}
function Comp_D({
  st: e,
  i: r,
  play: i
}) {
  let [s, Comp_N] = React.useState(0),
    o = function (e, t, r, i, s) {
      let [Comp_N, o] = React.useState(0);
      return React.useEffect(() => {
        if (!r) return void o(0);
        if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void o(e);
        let t = 0,
          a = performance.now() + i,
          s = r => {
            let i = Math.min(1, Math.max(0, (r - a) / 1800));
            o(e * (1 - Math.pow(1 - i, 4))), i < 1 && (t = requestAnimationFrame(s));
          };
        return t = requestAnimationFrame(s), () => cancelAnimationFrame(t);
      }, [r, e, i, s]), (Math.round(Comp_N * 10 ** t) / 10 ** t).toFixed(t);
    }(e.value, e.decimals, i, s ? 0 : 350 + 120 * r, s),
    Comp_L = e.value.toFixed(e.decimals) + e.unit;
  return <article className="gal-stat" style={{
    "--i": r
  }} onMouseEnter={() => Comp_N(e => e + 1)}>{<p className="gal-stat-label">{e.label[0]} {<br />}{e.label[1]}</p>}{<p className="gal-stat-num" aria-label={`${Comp_L}${e.suffix}`}>{<span className="gal-stat-digits" aria-hidden={!0}>{<span className="gal-stat-live">{o}{e.unit}</span>}</span>}{<span className={`gal-stat-suffix ${e.muted ? "is-muted" : ""}`} aria-hidden={!0}>{e.suffix}</span>}</p>}{<p className="gal-stat-text">{e.text}</p>}</article>;
}
function Comp_P({
  dir: e,
  faint: a
}) {
  let r = Array.from({
    length: 24
  }, (e, a) => <li aria-hidden={!0}>{s.marquee}</li>);
  return <div className={`gal-mq ${a ? "is-faint" : ""}`}>{<ul className={`gal-mq-track ${e < 0 ? "is-left" : "is-right"}`}>{r}{r}</ul>}</div>;
}
function Comp_H({
  src: e,
  onClose: i
}) {
  return React.useEffect(() => {
    let e = e => "Escape" === e.key && i();
    window.addEventListener("keydown", e);
    let t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      window.removeEventListener("keydown", e), document.body.style.overflow = t;
    };
  }, [i]), require("react-dom").createPortal(<div className="gal gal-lb" onClick={i} role="dialog" aria-modal="true" aria-label="My listings film">{<video src={e} autoPlay={!0} controls={!0} playsInline={!0} onClick={e => e.stopPropagation()} />}{<button className="gal-lb-x" onClick={i} aria-label="Close">{<span />}{<span />}</button>}</div>, document.body);
}
let m = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  f = `
.gal {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.4);
  --line: rgba(247, 246, 243, 0.1);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--dark);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.gal *, .gal *::before, .gal *::after { box-sizing: border-box; }
.gal h2, .gal p, .gal ul { margin: 0; padding: 0; }

/* ---------- showreel: pinned zoom wall ---------- */
.gal-track { position: relative; height: 400vh; }
.gal-near { position: absolute; inset: 0; pointer-events: none; }
.gal-stage {
  --s: 3; --ts: 1.2; --to: 0; --b: 0; --m: 0.68; --fb: 1;
  position: sticky; top: 0; height: 100vh; overflow: hidden; background: var(--dark);
}
.gal-grid {
  position: absolute; inset: 0;
  display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr);
  transform: scale(var(--s)); transform-origin: 50% 50%; will-change: transform;
}
.gal-tile { position: relative; overflow: hidden; background: #151515; }
.gal-tile video, .gal-tile img {
  position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px);
  object-fit: cover; display: block;
}
.gal-mask { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); opacity: var(--m); pointer-events: none; }

/* year + running time sit on the bottom edge of the middle tile */
.gal-meta {
  position: absolute; display: flex; justify-content: space-between; align-items: flex-end;
  left: calc(50% - var(--s) * 16.6667%); width: calc(var(--s) * 33.3333%);
  bottom: calc(50% - var(--s) * 16.6667%);
  color: rgba(255, 255, 255, 0.9); font-weight: 500; letter-spacing: 0.01em;
  opacity: var(--b); pointer-events: none;
}
.gal-meta em { font-style: normal; color: rgba(255, 255, 255, 0.5); }

.gal-title {
  position: absolute; left: 50%; top: 50%; white-space: nowrap; pointer-events: none;
  font-family: var(--heading); font-weight: 400; line-height: 1.5; color: #fff;
  mix-blend-mode: difference;
  transform: translate(-50%, -50%) scale(var(--ts)); opacity: var(--to); will-change: transform, opacity;
}

.gal-play {
  position: absolute; left: 50%; top: 50%; padding: 0; border: 0; background: none; cursor: pointer;
  transform: translate(-50%, -50%) scale(calc(0.4 + var(--b) * 0.6)); opacity: var(--b);
  pointer-events: none; color: #fff;
}
.gal-stage.is-ready .gal-play { pointer-events: auto; }
.gal-play-in {
  display: grid; place-items: center; border-radius: 50%; background: #000;
  -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px);
  transition: transform 0.6s var(--ease), background-color 0.4s var(--ease);
}
.gal-play-in svg { margin-left: 8%; }
.gal-play:hover .gal-play-in { transform: scale(1.2); background: var(--brand); }
.gal-play:focus-visible .gal-play-in { outline: 2px solid var(--brand); outline-offset: 4px; }

/* soft progressive blur along the bottom edge */
.gal-fblur { position: absolute; left: 0; right: 0; bottom: 0; pointer-events: none; opacity: var(--fb); }
.gal-fblur span {
  position: absolute; inset: 0;
  --a: calc(var(--k) * 8.75%);
  -webkit-backdrop-filter: blur(calc(0.3px + var(--k) * var(--k) * 0.4px)) saturate(1.2);
  backdrop-filter: blur(calc(0.3px + var(--k) * var(--k) * 0.4px)) saturate(1.2);
  -webkit-mask-image: linear-gradient(to bottom, transparent var(--a), #000 calc(var(--a) + 8.75%), #000 calc(var(--a) + 17.5%), transparent calc(var(--a) + 26.25%));
  mask-image: linear-gradient(to bottom, transparent var(--a), #000 calc(var(--a) + 8.75%), #000 calc(var(--a) + 17.5%), transparent calc(var(--a) + 26.25%));
}
.gal-fblur span:last-child { -webkit-mask-image: linear-gradient(to bottom, transparent 61.25%, #000 70%); mask-image: linear-gradient(to bottom, transparent 61.25%, #000 70%); }

/* ---------- awards ---------- */
.gal-awards { position: relative; overflow: hidden; }
.gal-cols { position: absolute; inset: 0; pointer-events: none; -webkit-mask-image: linear-gradient(#000 70%, transparent); mask-image: linear-gradient(#000 70%, transparent); }
.gal-cols span {
  position: absolute; top: 0; bottom: 0; width: 1px; background: var(--line);
  transform: scaleY(0); transform-origin: top; transition: transform 1.4s var(--ease); transition-delay: calc(var(--i) * 0.08s);
}
.gal-awards.is-in .gal-cols span { transform: none; }

.gal-frame { position: relative; }

.gal-stat-list { display: grid; }
.gal-stat {
  position: relative; display: flex; flex-direction: column;
  opacity: 0; transform: translateY(18px);
  transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); transition-delay: calc(0.35s + var(--i) * 0.12s);
}
.gal-awards.is-in .gal-stat { opacity: 1; transform: none; }
.gal-stat-label { color: var(--muted); font-weight: 500; }
.gal-stat-num { display: flex; align-items: baseline; font-family: var(--heading); font-weight: 400; color: var(--fg); white-space: nowrap; }
.gal-stat-digits { position: relative; display: inline-block; transition: color 0.4s var(--ease); }
.gal-stat-live { font-variant-numeric: tabular-nums; } /* the suffix follows the digits so they never overlap */
.gal-stat-suffix { color: var(--brand); }
.gal-stat-suffix.is-muted { color: var(--muted); }
.gal-stat-text { color: rgba(247, 246, 243, 0.78); }

/* name marquee: two rows drifting opposite ways */
.gal-marquee { position: relative; }
.gal-mq { overflow: hidden; }
.gal-mq.is-faint { opacity: 0.29; }
.gal-mq-track { display: flex; width: max-content; list-style: none; will-change: transform; }
.gal-mq-track li { flex: none; font-family: var(--heading); color: #fff; white-space: nowrap; }
.gal-mq-track.is-left { animation: gal-left var(--mq-dur, 80s) linear infinite; }
.gal-mq-track.is-right { animation: gal-right var(--mq-dur, 80s) linear infinite; }
@keyframes gal-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes gal-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }

/* full-screen film */
.gal-lb { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: rgba(5, 5, 5, 0.92); animation: gal-fade 0.4s var(--ease); }
.gal-lb video { width: min(92vw, 160vh); max-height: 86vh; background: #000; }
.gal-lb-x { position: absolute; top: 24px; right: 24px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--brand); cursor: pointer; }
.gal-lb-x span { position: absolute; left: 13px; top: 21px; width: 18px; height: 2px; background: #fff; transform: rotate(45deg); }
.gal-lb-x span + span { transform: rotate(-45deg); }
@keyframes gal-fade { from { opacity: 0; } }

/* ---------- desktop (1440 design) ---------- */
.gal-d { --u: calc(100vw / 1440); }
.gal-d .gal-meta { padding: 0 calc(30 * var(--u)) calc(30 * var(--u)); font-size: max(11px, calc(14 * var(--u))); }
.gal-d .gal-title { font-size: calc(84 * var(--u)); letter-spacing: -0.02em; }
.gal-d .gal-play-in { width: calc(80 * var(--u)); height: calc(80 * var(--u)); font-size: calc(16 * var(--u)); }
.gal-d .gal-fblur { height: calc(120 * var(--u)); }
.gal-d .gal-awards { padding: calc(56 * var(--u)) 0 calc(44 * var(--u)); }
.gal-d .gal-cols span { left: calc(var(--i) * 25%); } /* same 4 columns as the Process steps */
.gal-d .gal-stat-list { grid-template-columns: repeat(4, 1fr); }
.gal-d .gal-stat { padding: calc(44 * var(--u)) calc(30 * var(--u)) calc(48 * var(--u)); }
.gal-d .gal-stat-label { font-size: max(12px, calc(15 * var(--u))); line-height: 1.45; white-space: nowrap; }
.gal-d .gal-stat-label br { display: none; } /* one line on desktop, two on mobile */
.gal-d .gal-stat-num { margin-top: calc(26 * var(--u)); font-size: calc(54 * var(--u)); line-height: 1.45; }
.gal-d .gal-stat-suffix { font-size: 0.6em; margin-left: calc(4 * var(--u)); }
.gal-d .gal-stat-text { margin-top: calc(14 * var(--u)); max-width: calc(260 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.5; }
.gal-d .gal-marquee { margin-top: calc(100 * var(--u)); }
.gal-d .gal-mq { height: calc(20 * var(--u)); }
.gal-d .gal-mq-track li { width: calc(129 * var(--u)); font-size: calc(10 * var(--u)); line-height: calc(20 * var(--u)); text-align: center; }
.gal-d .gal-mq-track { --mq-dur: calc(24 * 129s / 30); }

/* ---------- mobile ---------- */
.gal-m .gal-track { height: 340vh; }
.gal-m .gal-stage { height: 100svh; }
.gal-m .gal-meta { padding: 0 12px 12px; font-size: 10px; }
.gal-m .gal-meta em { display: none; }
.gal-m .gal-title { font-size: clamp(22px, 7.2vw, 40px); }
.gal-m .gal-play-in { width: 60px; height: 60px; font-size: 13px; }
.gal-m .gal-fblur { height: 90px; }
.gal-m .gal-awards { padding: 40px 0 36px; }
.gal-m .gal-cols span { left: 50%; }
.gal-m .gal-cols span:nth-child(n + 2) { display: none; }
.gal-m .gal-stat-list { grid-template-columns: 1fr 1fr; }
.gal-m .gal-stat { padding: 26px 20px 28px; border-top: 1px solid var(--line); }
.gal-m .gal-stat:nth-child(-n + 2) { border-top: 0; }
.gal-m .gal-stat-label { font-size: 13px; line-height: 1.4; }
.gal-m .gal-stat-num { margin-top: 14px; font-size: clamp(24px, 7.4vw, 34px); line-height: 1.5; }
.gal-m .gal-stat-suffix { font-size: 0.6em; margin-left: 3px; }
.gal-m .gal-stat-text { margin-top: 8px; font-size: 13px; line-height: 1.5; }
.gal-m .gal-marquee { margin-top: 56px; }
.gal-m .gal-mq { height: 18px; }
.gal-m .gal-mq-track li { width: 110px; font-size: 9px; line-height: 18px; text-align: center; }
.gal-m .gal-mq-track { --mq-dur: 88s; }

@media (prefers-reduced-motion: reduce) {
  .gal-mq-track { animation: none !important; }
  .gal-cols span, .gal-stat { transition: none !important; transform: none !important; opacity: 1 !important; }
}
`;
export default function Section07_Works() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    r = React.useRef(null),
    i = React.useRef(null),
    [v, u] = Comp_N(0, "200px 0px"),
    [g, x] = Comp_N(.3),
    [b, y] = React.useState(!1);
  React.useEffect(() => {
    let e = 0,
      t = null,
      a = () => {
        e = requestAnimationFrame(a);
        let s = r.current,
          Comp_N = i.current;
        if (!s || !Comp_N) return;
        let Comp_L = s.getBoundingClientRect(),
          Comp_C = window.innerHeight || 1;
        if (Comp_L.bottom < -Comp_C || Comp_L.top > 2 * Comp_C) {
          t = null;
          return;
        }
        let Comp_D = -Comp_L.top / Comp_C;
        t = null === t ? Comp_D : t + (Comp_D - t) * .14, 5e-4 > Math.abs(Comp_D - t) && (t = Comp_D);
        let Comp_P = t,
          Comp_H = o(Comp_P, -.33, .22),
          m = o(Comp_P, .89, 1.44),
          f = o(Comp_P, .28, 2.78),
          v = o(Comp_P, 1.67, 2.78),
          u = Comp_N.style;
        u.setProperty("--ts", (1.2 - .2 * Comp_H - .2 * m).toFixed(4)), u.setProperty("--to", (Comp_H * (1 - m)).toFixed(4)), u.setProperty("--s", (3 - 2 * f).toFixed(4)), u.setProperty("--b", v.toFixed(4)), u.setProperty("--m", (.68 - .13 * o(Comp_P, -.5, 3.5)).toFixed(4)), u.setProperty("--fb", (1 - o(Comp_P, 2.6, 3)).toFixed(4)), Comp_N.classList.toggle("is-ready", v > .6);
      };
    return e = requestAnimationFrame(a), () => cancelAnimationFrame(e);
  }, [r, i]);
  let w = s.tiles[4];
  return <section id="gallery" className={`gal ${e ? "gal-d" : "gal-m"}`}>{<style>{m + f}</img>}{<div ref={r} className="gal-track">{<div ref={v} className="gal-near" aria-hidden={!0} />}{<div ref={i} className="gal-stage">{<div className="gal-grid">{s.tiles.map((e, a) => <Comp_L m={e} play={u && !b} />)}</div>}{<div className="gal-mask" aria-hidden={!0} />}{<div className="gal-meta" aria-hidden={!0}>{<span>{s.year}</span>}{<span>{s.duration} {<em>{s.durationLabel}</em>}</span>}</div>}{<h2 className="gal-title">{s.title}</h2>}{<button className="gal-play" onClick={() => y(!0)} aria-label="Play listings film">{<span className="gal-play-in">{<Comp_C />}</span>}</button>}{<div className="gal-fblur" aria-hidden={!0}>{Array.from({
            length: 8
          }, (e, a) => <span style={{
            "--k": a
          }} />)}</div>}</div>}</div>}{<div ref={g} className={`gal-awards ${x ? "is-in" : ""}`}>{<div className="gal-cols" aria-hidden={!0}>{[1, 2, 3].map(e => <span style={{
          "--i": e
        }} />)}</div>}{<div className="gal-frame">{<div className="gal-stat-list">{s.stats.map((e, a) => <Comp_D st={e} i={a} play={x} />)}</div>}</div>}{<div className="gal-marquee" aria-label={s.marquee}>{<Comp_P dir={-1} faint={!0} />}{<Comp_P dir={1} />}</div>}</div>}{b && "video" === w.type && <Comp_H src={w.src} onClose={() => y(!1)} />}</section>;
}