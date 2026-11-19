// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = [{
    q: "How do we start a project?",
    a: "Send a short brief — goal, platform, deadline and a link to your footage. I reply within 24 hours with an edit plan and a fixed quote."
  }, {
    q: "What is your turnaround time?",
    a: "Short-form edits: 2–3 days. YouTube long-form: 4–6 days. Brand films and documentaries are scheduled per project."
  }, {
    q: "How many revisions are included?",
    a: "Two full rounds on every project. Extra rounds are billed hourly — most clients never need them."
  }, {
    q: "Which software do you edit in?",
    a: "Premiere Pro and DaVinci Resolve for the edit and grade, After Effects for motion and Audition for sound."
  }, {
    q: "Can you match my brand style?",
    a: "Yes. Send your fonts, colors, LUTs and past videos — I will match your look or build a new one with you."
  }, {
    q: "How do I send large footage files?",
    a: "Google Drive, Dropbox, Frame.io or WeTransfer all work. For 500 GB+ I can send you a shipping drive."
  }, {
    q: "Do you add music and sound effects?",
    a: "Yes — licensed tracks from Artlist or Musicbed, custom sound design and a final mix ready for every platform."
  }, {
    q: "Do you offer monthly retainers?",
    a: "Yes. Creators and brands with regular output get a fixed monthly rate and a priority slot in my calendar."
  }],
  o = "#002BBA",
  n = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-faq { font-family: 'Inter Tight', system-ui, sans-serif; color: #0B0F2E; background: #fff; }
.kx-faq .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-faq .kx-mask { display: block; overflow: hidden; }
.kx-faq .kx-mask > span { display: block; }
.kx-faq .kx-item { transition: border-color .5s, background-color .5s; }
.kx-faq .kx-item:hover { border-color: rgba(0,43,186,.5); }
.kx-faq .kx-item.is-open { border-color: ${o}; background: rgba(0,43,186,.035); }
.kx-faq .kx-plus { transition: transform .6s cubic-bezier(.16,1,.3,1), background-color .4s, color .4s; }
.kx-faq .kx-item.is-open .kx-plus { transform: rotate(135deg); background: ${o}; color: #fff; border-color: ${o}; }
.kx-faq .kx-link { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1.5px no-repeat; transition: background-size .5s cubic-bezier(.16,1,.3,1); }
.kx-faq .kx-link:hover { background-size: 100% 1.5px; }
@media (prefers-reduced-motion: reduce) { .kx-faq * { transition: none !important; } }
`;
function Comp_D({
  f: e,
  i: l,
  open: o,
  toggle: n
}) {
  let c = React.useRef(null),
    p = React.useRef(!0);
  return React.useEffect(() => {
    let e = c.current,
      t = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
    if (p.current) {
      p.current = !1, s.default.set(e, {
        height: o ? "auto" : 0
      });
      return;
    }
    s.default.to(e, {
      height: o ? "auto" : 0,
      duration: .7 * !t,
      ease: "expo.out",
      onComplete: () => r.ScrollTrigger.refresh()
    }), o && !t && s.default.fromTo(e.querySelector("p"), {
      y: 16,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: .7,
      ease: "expo.out",
      delay: .05
    });
  }, {
    dependencies: [o]
  }), <div data-faq={!0} className={`kx-item border border-[#0B0F2E]/15 ${o ? "is-open" : ""}`}>{<button type="button" onClick={n} aria-expanded={o} className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left lg:px-[1.6vw] lg:py-[1.4vw]">{<span className="flex items-baseline gap-3">{<span className="text-[12px] lg:text-[13px] font-semibold text-[#002BBA]">{String(l + 1).padStart(2, "0")} /</span>}{<span className="kx-display text-[22px] md:text-[24px] lg:text-[clamp(24px,1.8vw,32px)] font-extrabold uppercase leading-[1]">{e.q}</span>}</span>}{<span className="kx-plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#0B0F2E]/25">{<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{<path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" />}</svg>}</span>}</button>}{<div ref={c} className="overflow-hidden" style={{
      height: o ? "auto" : 0
    }}>{<p className="px-5 pb-6 pl-[52px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.55] text-[#0B0F2E]/70 lg:px-[1.6vw] lg:pb-[1.6vw] lg:pl-[calc(1.6vw+34px)]">{e.a}</p>}</div>}</div>;
}
export default function Section09_FAQ() {
  let e = React.useRef(null),
    [r, o] = React.useState(0),
    c = l.map((e, t) => ({
      f: e,
      i: t
    })).filter(e => e.i % 2 == 0),
    p = l.map((e, t) => ({
      f: e,
      i: t
    })).filter(e => e.i % 2 == 1);
  React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia();
    return r.add("(prefers-reduced-motion: no-preference)", () => {
      s.default.fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: .12,
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }), s.default.fromTo(a("[data-faq-img]"), {
        clipPath: "inset(0 100% 0 0)"
      }, {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }), s.default.fromTo(a("[data-faq]"), {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: .07,
        scrollTrigger: {
          trigger: a("[data-faq-grid]")[0],
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });
    }), () => r.revert();
  }, {
    scope: e
  });
  let x = e => o(t => t === e ? -1 : e);
  return <section id="faqs" aria-labelledby="faqs-title" ref={e} className="kx-faq relative px-5 py-24 lg:px-[3.16vw] lg:py-[8vw]">{<style>{n}</img>}{<h2 id="faqs-title" className="sr-only">Frequently asked questions</h2>}{<div className="grid gap-8 lg:grid-cols-12 lg:gap-[3vw]">{<div className="lg:col-span-3">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-[#002BBA]">(09)</span>} FAQs</p>}{<div data-thread="ring" data-thread-pad="14" className="relative mt-6 w-[180px] lg:w-[min(14vw,240px)]">{<div data-faq-img={!0} className="relative aspect-[6/5] overflow-hidden">{<img decoding="async" src="https://images.unsplash.com/photo-1490810194309-344b3661ba39?w=600&q=75&auto=format&fit=crop" alt="Editor working at the monitor" className="h-full w-full object-cover grayscale" loading="lazy" />}{<div className="absolute inset-0 bg-[#002BBA] mix-blend-screen opacity-40" />}</div>}</div>}</div>}{<div className="lg:col-span-8 lg:col-start-5">{<p aria-hidden="true" className="kx-display font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Any questions?</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">I've got answers.</span>}</span>}</p>}{<p className="mt-6 max-w-[520px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-[#0B0F2E]/70">Everything you need to know before we start — from footage and file transfers to timelines and revisions.</p>}{<a href="#contact" className="kx-link mt-5 inline-block text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.06em]">Still unsure? Let's talk →</a>}</div>}</div>}{<div data-faq-grid={!0} className="relative mt-14 grid gap-3 lg:mt-[5vw] lg:grid-cols-2 lg:gap-[2.6vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
        left: "8%"
      }} />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
        left: "50%"
      }} />}{<div className="flex flex-col gap-3 lg:gap-[1vw]">{c.map(({
          f: e,
          i: a
        }) => <Comp_D f={e} i={a} open={r === a} toggle={() => x(a)} />)}</div>}{<div className="flex flex-col gap-3 lg:gap-[1vw]">{p.map(({
          f: e,
          i: a
        }) => <Comp_D f={e} i={a} open={r === a} toggle={() => x(a)} />)}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -bottom-[2.6vw] hidden h-px w-px lg:block" style={{
        left: "50%"
      }} />}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 hidden h-px w-px lg:block" style={{
      left: "50%"
    }} />}</section>;
}