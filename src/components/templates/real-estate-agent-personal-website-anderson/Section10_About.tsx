// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 900) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    eyebrow: "Let's find your next home",
    lines: ["Ready to Find", "Your [[Dream Home?]]", "Let's Make", "It Happen", "Get Expert", "Guidance Today"],
    portrait: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    portraitAlt: "Anderson, real estate agent",
    photos: [{
      src: r("photo-1613490493576-7fde63acd811"),
      alt: "Modern villa with a pool"
    }, {
      src: r("photo-1600210492486-724fe5c67fb0"),
      alt: "Bright living room with lake view"
    }, {
      src: r("photo-1600596542815-ffad4c1539a9"),
      alt: "Contemporary home at sunset"
    }, {
      src: r("photo-1600607687920-4e2a09cf159d"),
      alt: "Terrace overlooking the sea"
    }],
    cta: {
      avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
      title: "Discuss your real estate goals",
      subtitle: "Speak with Anderson",
      href: "#contact"
    }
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
function Comp_N({
  text: e
}) {
  let a = e.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return <React.Fragment>{a.map((e, a) => e.startsWith("[[") ? <span className="cta-brand">{e.slice(2, -2)}</span> : <span>{e}</span>)}</React.Fragment>;
}
function Comp_O({
  diag: e
}) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{e ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_L() {
  let [e, a] = Comp_S(.5);
  return <p ref={e} className={`cta-eyebrow ${a ? "is-in" : ""}`}>{<span className="cta-eyebrow-line" aria-hidden={!0} />}{<span className="cta-eyebrow-t">{i.eyebrow}</span>}{<span className="cta-eyebrow-line is-r" aria-hidden={!0} />}</p>;
}
function Comp_C() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden={!0}>{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
}
function Comp_D() {
  let e = i.cta;
  return <a href={e.href} className="cta-pill">{<span className="cta-pill-who">{<img src={e.avatar} alt="" className="cta-pill-avatar" />}{<span className="cta-pill-plus" aria-hidden={!0}>+</span>}{<span className="cta-pill-phone" aria-hidden={!0}>{<Comp_C />}</span>}</span>}{<span className="cta-pill-text">{<span className="cta-pill-title">{e.title}</span>}{<span className="cta-pill-sub">{e.subtitle}</span>}</span>}{<span className="cta-pill-go" aria-hidden={!0}>{<Comp_O />}</span>}</a>;
}
function Comp_P({
  isDesktop: e
}) {
  let [a, r] = Comp_S(.25),
    Comp_N = [...i.photos, ...i.photos];
  return <div ref={a} className={`cta-photos ${r ? "is-in" : ""} ${e ? "" : "is-m"}`}>{<div className="cta-marquee">{<div className={`cta-run ${r ? "is-running" : ""}`}>{[0, 1].map(e => Comp_N.map((a, r) => <figure className="cta-ph" aria-hidden={1 === e || r >= i.photos.length}>{<img src={a.src} alt={0 === e && r < i.photos.length ? a.alt : ""} />}</figure>))}</div>}</div>}{<div className="cta-card">{<img className="cta-portrait" src={i.portrait} alt={i.portraitAlt} />}{<Comp_D />}</div>}</div>;
}
let h = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600;700&display=swap");
`,
  m = `
.cta {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --glide: cubic-bezier(0.22, 1, 0.36, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: clip; /* clip (not hidden) so the sticky stage still pins */
}
.cta *, .cta *::before, .cta *::after { box-sizing: border-box; }
.cta h2, .cta p, .cta figure { margin: 0; }
.cta-brand { color: var(--brand); }

/* ---------- pinned stage + drum ---------- */
.cta-track { position: relative; }
.cta-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; }
/* desktop: 48px top and bottom, the photo row sits at the bottom and the gap above it grows / shrinks with the screen height */
.cta-d .cta-stage { justify-content: flex-start; padding: 48px 0; }
.cta-d .cta-photos { margin-top: auto; }

.cta-eyebrow { display: flex; align-items: center; justify-content: center; text-transform: uppercase; font-weight: 500; letter-spacing: 0.24em; color: var(--ink); }
.cta-eyebrow-t { opacity: 0; transform: translateY(14px); transition: opacity 0.8s var(--ease) 0.2s, transform 0.8s var(--ease) 0.2s; }
.cta-eyebrow-line { display: block; height: 1px; background: rgba(18, 18, 18, 0.35); transform: scaleX(0); transform-origin: right; transition: transform 1.1s var(--ease); }
.cta-eyebrow-line.is-r { transform-origin: left; }
.cta-eyebrow.is-in .cta-eyebrow-t { opacity: 1; transform: none; }
.cta-eyebrow.is-in .cta-eyebrow-line { transform: none; }

.cta-heading { width: 100%; font-weight: 400; }
.cta-drum {
  position: relative; width: 100%; height: calc(2 * var(--r, 200px) + 0.6em); overflow: hidden; /* a little room past the edges so the flattening lines are not cut */
  font-family: var(--heading); font-weight: 400; color: var(--ink);
  perspective: calc(var(--r, 200px) * 24); /* almost flat projection, like the reference */
}
.cta-line { text-transform: lowercase; } /* small letters */
.cta-line {
  position: absolute; left: 50%; top: 50%; display: block; white-space: nowrap; line-height: 1.2;
  backface-visibility: visible; will-change: transform, opacity;
  transform: translate(-50%, -50%) rotateX(-90deg) translateZ(var(--r, 200px)); opacity: 0;
}

/* ---------- photo row ---------- */
.cta-photos { position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; } /* photos off-screen never widen the page */
/* the running strip sits behind the card and fades into the page at both edges */
.cta-marquee {
  position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  opacity: 0; transition: opacity 1.2s var(--ease) 0.2s;
}
.cta-photos.is-in .cta-marquee { opacity: 1; }
.cta-run { display: flex; width: max-content; animation: ctaRun var(--run, 40s) linear infinite; animation-play-state: paused; will-change: transform; }
.cta-run.is-running { animation-play-state: running; }
@keyframes ctaRun { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.cta-ph { position: relative; flex: none; overflow: hidden; background: #E6E3DD; margin: 0; }
.cta-ph img, .cta-portrait { display: block; width: 100%; height: 100%; object-fit: cover; }

.cta-card {
  position: relative; z-index: 2; flex: none; background: #fff; border: 1px solid var(--hair);
  box-shadow: 0 30px 80px -30px rgba(18, 18, 18, 0.35);
  opacity: 0; transform: translateY(80px) scale(0.94); transition: transform 1.4s var(--glide), opacity 1s var(--ease);
}
.cta-photos.is-in .cta-card { opacity: 1; transform: none; }
.cta-portrait { background: #E6E3DD; }

/* pill button (same as the About contact card) */
.cta-pill {
  position: absolute; z-index: 3; left: 0; right: 0; margin: 0 auto; width: max-content; display: flex; align-items: center;
  background: #fff; color: var(--ink); text-decoration: none; border-radius: 999px;
  box-shadow: 0 10px 30px rgba(18, 18, 18, 0.12); transition: box-shadow 0.4s var(--ease);
}
.cta-pill:hover { box-shadow: 0 14px 36px rgba(18, 18, 18, 0.18); }
.cta-pill:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
.cta-pill-who { position: relative; flex: none; display: block; transition: width 0.6s var(--ease); }
.cta-pill-avatar { position: relative; z-index: 2; display: block; border-radius: 50%; object-fit: cover; background: #E4E1DB; }
.cta-pill-plus, .cta-pill-phone { position: absolute; top: 0; z-index: 1; transition: transform 0.6s var(--ease), opacity 0.4s var(--ease); }
.cta-pill-plus { display: grid; place-items: center; color: var(--muted); font-weight: 500; opacity: 0; }
.cta-pill-phone { display: grid; place-items: center; border-radius: 50%; background: var(--ink); color: #fff; }
.cta-pill-phone svg { transform-origin: 50% 50%; }
.cta-pill:hover .cta-pill-plus { opacity: 1; transform: none; }
.cta-pill:hover .cta-pill-phone { transform: none; }
.cta-pill:hover .cta-pill-phone svg { animation: ctaRing 1.4s ease-in-out 0.3s infinite; }
@keyframes ctaRing { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
.cta-pill-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.cta-pill-title { font-weight: 500; white-space: nowrap; }
.cta-pill-sub { color: var(--muted); white-space: nowrap; }
.cta-pill-go { flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--brand); color: #fff; transition: transform 0.5s var(--ease); }
.cta-pill:hover .cta-pill-go { transform: rotate(-45deg); }

/* ---------- desktop (1440 design) ---------- */
.cta-d { --u: calc(100vw / 1440); }
.cta-d .cta-track { height: 480vh; } /* pinned for about 3.8 screens, like the reference */
.cta-d .cta-eyebrow { gap: calc(28 * var(--u)); font-size: max(11px, calc(15 * var(--u))); margin-bottom: calc(36 * var(--u)); } /* room for lines turning over the top edge */
.cta-d .cta-eyebrow-line { width: calc(110 * var(--u)); }
.cta-d .cta-drum { font-size: min(calc(46 * var(--u)), 5.3vh); } /* also shrinks on short screens */
.cta-d .cta-photos { width: 100%; padding: calc(24 * var(--u)) 0 0; flex: none; }
.cta-d .cta-run { --run: 45s; gap: calc(10 * var(--u)); padding-right: calc(10 * var(--u)); }
.cta-d .cta-ph { width: calc(190 * var(--u)); height: calc(190 * var(--u)); }
.cta-d .cta-card { width: min(calc(320 * var(--u)), 30vh); height: min(calc(340 * var(--u)), 32vh); padding: calc(4 * var(--u)); } /* shrinks on short screens so the CTA still fits */
.cta-d .cta-pill { bottom: calc(14 * var(--u)); height: calc(52 * var(--u)); padding: 0 calc(6 * var(--u)); gap: calc(10 * var(--u)); }
/* avatar 40 + gap 4 + plus 10 + gap 4 + phone 40 */
.cta-d .cta-pill-avatar, .cta-d .cta-pill-who { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
.cta-d .cta-pill:hover .cta-pill-who { width: calc(98 * var(--u)); }
.cta-d .cta-pill-plus { left: calc(44 * var(--u)); width: calc(10 * var(--u)); height: calc(40 * var(--u)); font-size: calc(14 * var(--u)); transform: translateX(calc(-29 * var(--u))) scale(0.6); }
.cta-d .cta-pill-phone { left: calc(58 * var(--u)); width: calc(40 * var(--u)); height: calc(40 * var(--u)); font-size: calc(18 * var(--u)); transform: translateX(calc(-58 * var(--u))) scale(0.6); }
.cta-d .cta-pill-title { font-size: max(11px, calc(12.5 * var(--u))); line-height: 1.3; }
.cta-d .cta-pill-sub { font-size: max(10px, calc(10.5 * var(--u))); line-height: 1.3; }
.cta-d .cta-pill-go { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(18 * var(--u)); }

/* ---------- mobile ---------- */
.cta-m .cta-track { height: 440vh; }
.cta-m .cta-stage { height: 100svh; }
.cta-m .cta-eyebrow { gap: 14px; font-size: 11px; letter-spacing: 0.2em; margin-bottom: 28px; }
.cta-m .cta-eyebrow-line { width: 40px; }
.cta-m .cta-drum { font-size: calc((100vw - 40px) / 19); }
.cta-m .cta-photos { width: 100%; padding: 16px 0 0; }
.cta-m .cta-run { --run: 32s; gap: 8px; padding-right: 8px; }
.cta-m .cta-ph { width: 26vw; height: 30vw; }
.cta-m .cta-card { width: 62vw; height: 70vw; padding: 3px; }
.cta-m .cta-pill { bottom: 10px; height: 50px; padding: 0 6px; gap: 8px; }
.cta-m .cta-pill-avatar, .cta-m .cta-pill-who { width: 38px; height: 38px; }
.cta-m .cta-pill-plus, .cta-m .cta-pill-phone { display: none; }
.cta-m .cta-pill-title { font-size: 12px; line-height: 1.3; }
.cta-m .cta-pill-sub { font-size: 10.5px; line-height: 1.3; }
.cta-m .cta-pill-go { width: 34px; height: 34px; font-size: 16px; }

/* ---------- tablet, portrait: bigger heading and photo row to fill the tall screen ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .cta-d .cta-drum { font-size: calc(78 * var(--u)); }
  .cta-d .cta-ph { width: 170px; height: 170px; }
  .cta-d .cta-card { width: 300px; height: 340px; }
}

@media (prefers-reduced-motion: reduce) {
  .cta-eyebrow-t, .cta-eyebrow-line, .cta-marquee, .cta-card { transition: none !important; opacity: 1 !important; transform: none !important; }
  .cta-run { animation: none !important; }
}
`;
export default function Section10_About() {
  var e;
  let r = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_S = React.useRef(null),
    Comp_O = React.useRef(null);
  return e = i.lines.length, React.useEffect(() => {
    let t = Comp_S.current,
      a = Comp_O.current;
    if (!t || !a) return;
    let r = Array.from(a.querySelectorAll(".cta-line")),
      i = 0,
      Comp_N = 0,
      Comp_L = 0,
      Comp_C = 200,
      Comp_D = +e + 1.9,
      Comp_P = !0,
      h = () => {
        Comp_C = 2 * (parseFloat(getComputedStyle(a).fontSize) || 80) / (30 * Math.PI / 180), a.style.setProperty("--r", `${Comp_C}px`);
      },
      m = () => {
        let e = t.getBoundingClientRect(),
          a = Math.max(1, t.offsetHeight - window.innerHeight);
        Comp_N = Math.min(1, Math.max(-.12, -e.top / a));
      },
      f = () => {
        i = requestAnimationFrame(f);
        let e = Comp_P ? Comp_N : Comp_L + (Comp_N - Comp_L) * .12;
        if (!Comp_P && 2e-4 > Math.abs(e - Comp_L)) return;
        Comp_P = !1;
        let t = -1.8 + (Comp_D - -1.8) * (Comp_L = 3e-4 > Math.abs(Comp_N - e) ? Comp_N : e);
        r.forEach((e, a) => {
          let r = (t - a) * 30,
            i = Math.abs(r),
            Comp_S = Math.sin(Math.min(i, 90) * Math.PI / 180);
          e.style.transform = `translate(-50%, -50%) rotateX(${r.toFixed(2)}deg) translateZ(${Comp_C.toFixed(1)}px) scaleX(${(1 + .22 * Comp_S * Comp_S).toFixed(3)})`, e.style.visibility = i >= 175 ? "hidden" : "visible", e.style.opacity = i > 90 ? "0.07" : "1";
        });
      };
    h(), m();
    let v = () => {
      h(), m(), Comp_P = !0;
    };
    return window.addEventListener("scroll", m, {
      passive: !0
    }), window.addEventListener("resize", v), i = requestAnimationFrame(f), () => {
      window.removeEventListener("scroll", m), window.removeEventListener("resize", v), cancelAnimationFrame(i);
    };
  }, [Comp_S, Comp_O, e]), <section id="cta" className={`cta ${r ? "cta-d" : "cta-m"}`}>{<style>{h + m}</img>}{<div ref={Comp_S} className="cta-track">{<div className="cta-stage">{<Comp_L />}{<div className="cta-heading" role="heading" aria-level={2} aria-label={i.lines.map(e => e.replace(/\[\[|\]\]/g, "")).join(" ")}>{<div ref={Comp_O} className="cta-drum" aria-hidden={!0}>{Array.from({
              length: 1
            }, () => i.lines).flat().map((e, a) => <span className="cta-line">{<Comp_N text={e} />}</span>)}</div>}</div>}{<Comp_P isDesktop={r} />}</div>}</div>}</section>;
}