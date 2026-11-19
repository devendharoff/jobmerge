// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = "KINETIX",
  o = "hello@kinetix.studio",
  n = "America/New_York",
  d = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About",
    href: "#about"
  }, {
    label: "Work",
    href: "#work"
  }, {
    label: "Services",
    href: "#services"
  }, {
    label: "Process",
    href: "#process"
  }, {
    label: "Showreel",
    href: "#showreel"
  }, {
    label: "FAQs",
    href: "#faqs"
  }, {
    label: "Contact",
    href: "#contact"
  }],
  c = ["Short-form & Reels", "YouTube long-form", "Brand films & ads", "Color grading", "Sound design"],
  p = [{
    label: "Instagram",
    href: "https://instagram.com"
  }, {
    label: "YouTube",
    href: "https://youtube.com"
  }, {
    label: "Vimeo",
    href: "https://vimeo.com"
  }, {
    label: "Behance",
    href: "https://behance.net"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com"
  }],
  x = ["Available for freelance", "Booking Q1 2027", "Edit — Color — Sound — Motion"],
  h = "#002BBA",
  m = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-footer { font-family: 'Inter Tight', system-ui, sans-serif; background: ${h}; color: #fff; }
.kx-footer .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-footer .kx-a { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .5s cubic-bezier(.16,1,.3,1), color .4s; }
.kx-footer .kx-a:hover { background-size: 100% 1px; }
.kx-footer .kx-word-img {
  background-image: url('https://images.unsplash.com/photo-1696798667283-813eb8353b7f?w=1800&q=70&auto=format&fit=crop');
  background-size: 120% auto; background-position: 50% 50%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,.35);
}
.kx-footer .kx-track { display: flex; width: max-content; }
.kx-footer .kx-top { transition: background-color .5s, color .5s; }
.kx-footer .kx-top:hover { background: #fff; color: ${h}; }
@media (prefers-reduced-motion: reduce) { .kx-footer * { transition: none !important; } }
`;
function Comp_U() {
  let [e, s] = React.useState(() => new Date());
  React.useEffect(() => {
    let e = setInterval(() => s(new Date()), 1e3);
    return () => clearInterval(e);
  }, []);
  let r = new Intl.DateTimeFormat("en-US", {
      timeZone: n,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: !1
    }).format(e),
    i = new Intl.DateTimeFormat("en-US", {
      timeZone: n,
      timeZoneName: "short"
    }).formatToParts(e).find(e => "timeZoneName" === e.type)?.value;
  return <span className="tabular-nums">New York — {r} {i}</span>;
}
export default function Section11_Footer() {
  let e = React.useRef(null);
  React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia(),
      i = a("[data-foot-track]")[0],
      l = s.default.fromTo(i, {
        xPercent: 0
      }, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1
      });
    return r.add("(prefers-reduced-motion: no-preference)", () => {
      s.default.fromTo(a("[data-letter]"), {
        yPercent: 100
      }, {
        yPercent: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: .06,
        scrollTrigger: {
          trigger: a("[data-wordmark]")[0],
          start: "top 95%",
          toggleActions: "play none none reverse"
        }
      }), s.default.fromTo(a(".kx-word-img"), {
        backgroundPositionY: "0%"
      }, {
        backgroundPositionY: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: t,
          start: "top bottom",
          end: "bottom bottom",
          scrub: !0
        }
      }), s.default.fromTo(a("[data-col]"), {
        y: 40,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: .08,
        scrollTrigger: {
          trigger: t,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });
    }), () => {
      l.kill(), r.revert();
    };
  }, {
    scope: e
  });
  let r = e => t => {
    let a = window.__kxLenis;
    a && (t.preventDefault(), a.scrollTo(e, {
      duration: 1.8
    }));
  };
  return <footer id="footer" aria-label="Site footer" ref={e} data-thread-invert={!0} className="kx-footer relative overflow-hidden">{<style>{m}</img>}{<div data-foot-inner={!0}>{<div className="overflow-hidden border-b border-white/20 py-4">{<div data-foot-track={!0} className="kx-track">{[0, 1].map(e => <div className="flex shrink-0" aria-hidden={1 === e}>{[...x, ...x].map((a, s) => <span className="kx-display flex items-center text-[clamp(28px,3vw,60px)] font-black uppercase leading-none">{a}{<span className="mx-[2.4vw] inline-block h-[0.3em] w-[0.3em] rotate-45 bg-white" />}</span>)}</div>)}</div>}</div>}{<div className="relative grid gap-10 px-5 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-[2vw] lg:px-[3.16vw] lg:pt-[5vw]">{<div data-col={!0} className="lg:col-span-4">{<p className="kx-display text-[40px] font-black uppercase leading-none">{l}{<sup className="text-[0.35em]">TM</sup>}</p>}{<p className="mt-4 max-w-[340px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-white/75">The editing studio of Ethan Cole. Clean cuts, honest color and sound that lands on the beat.</p>}{<a href={`mailto:${o}`} className="kx-a mt-6 inline-block text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] font-semibold">{o}</a>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-[2.5vw] hidden h-px w-px lg:block" style={{
          left: "39vw"
        }} />}{<i data-thread="loop" data-thread-r="24" aria-hidden={!0} className="pointer-events-none absolute top-[45%] hidden h-px w-px lg:block" style={{
          left: "39vw"
        }} />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 hidden h-px w-px lg:block" style={{
          left: "39vw"
        }} />}{<div data-col={!0} className="lg:col-span-2 lg:col-start-6">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Navigation</p>}{<ul className="mt-4 space-y-2 text-[15px] md:text-[16px] lg:text-[17px] font-medium">{d.map(e => <li>{<a href={e.href} onClick={r(e.href)} className="kx-a">{e.label}</a>}</li>)}</ul>}</div>}{<div data-col={!0} className="lg:col-span-2">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Services</p>}{<ul className="mt-4 space-y-2 text-[15px] md:text-[16px] lg:text-[17px] font-medium">{c.map(e => <li>{<a href="#services" onClick={r("#services")} className="kx-a">{e}</a>}</li>)}</ul>}</div>}{<div data-col={!0} className="lg:col-span-3 lg:col-start-10">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Socials</p>}{<ul className="mt-4 space-y-2 text-[15px] md:text-[16px] lg:text-[17px] font-medium">{p.map(e => <li>{<a href={e.href} target="_blank" rel="noreferrer" className="kx-a">{e.label} ↗</a>}</li>)}</ul>}{<p className="mt-8 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Local time</p>}{<p className="mt-2 text-[15px] md:text-[16px] lg:text-[17px] font-medium">{<Comp_U />}</p>}</div>}</div>}{<div data-wordmark={!0} className="mt-16 overflow-hidden px-3 lg:mt-[4vw] lg:px-[1.6vw]">{<p className="kx-display flex justify-between font-black uppercase leading-[0.78]" style={{
          fontSize: "clamp(90px, 25vw, 560px)"
        }} aria-label={l}>{[...l].map((e, a) => <span className="contents">{<span className="block overflow-hidden pt-[0.04em]">{<span data-letter={!0} className="kx-word-img block" style={{
                backgroundSize: `${100 * l.length}% auto`,
                backgroundPositionX: `${a / (l.length - 1) * 100}%`
              }}>{e}</span>}</span>}{2 === a && <span aria-hidden={!0} className="relative hidden w-0 self-stretch lg:block">{<i data-thread={!0} className="absolute left-0 top-0 h-px w-px" />}{<i data-thread={!0} className="absolute bottom-0 left-0 h-px w-px" />}</span>}</span>)}</p>}</div>}{<div className="flex flex-col gap-4 border-t border-white/20 px-5 py-6 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70 sm:flex-row sm:items-center sm:justify-between lg:px-[3.16vw]">{<p>© {new Date().getFullYear()} {l} — Ethan Cole. All rights reserved.</p>}{<p className="hidden lg:block">Edited in New York</p>}{<span data-thread="ring" data-thread-end={!0} data-thread-pad="10" className="self-start sm:self-auto">{<button type="button" onClick={() => {
            let e = window.__kxLenis;
            e ? e.scrollTo(0, {
              duration: 2.2
            }) : window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          }} className="kx-top rounded-full border border-white/60 px-4 py-2 uppercase">Back to top ↑</button>}</span>}</div>}</div>}</footer>;
}