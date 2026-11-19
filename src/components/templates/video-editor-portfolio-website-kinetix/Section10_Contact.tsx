// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = "hello@kinetix.studio",
  o = [{
    k: "Reply time",
    v: "Within 24 hours"
  }, {
    k: "Next opening",
    v: "Q1 2027"
  }, {
    k: "Based in",
    v: "New York — remote worldwide"
  }],
  n = [{
    label: "Instagram",
    href: "https://instagram.com"
  }, {
    label: "YouTube",
    href: "https://youtube.com"
  }, {
    label: "Vimeo",
    href: "https://vimeo.com"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com"
  }],
  d = "#002BBA",
  c = "#4B74FF",
  p = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-contact { font-family: 'Inter Tight', system-ui, sans-serif; background: #050A24; color: #fff; }
.kx-contact .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-contact .kx-mask { display: block; overflow: hidden; }
.kx-contact .kx-mask > span { display: block; }
.kx-contact .kx-talk { background: linear-gradient(currentColor, currentColor) 0 100% / 100% 3px no-repeat; transition: background-size .6s cubic-bezier(.16,1,.3,1), color .4s; }
.kx-contact .kx-talk:hover { background-size: 0 3px; background-position: 100% 100%; color: ${c}; }
.kx-contact .kx-btn { transition: background-color .5s, color .5s, border-color .5s; }
.kx-contact .kx-btn:hover { background: #fff; color: ${d}; border-color: #fff; }
.kx-contact .kx-soc { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .5s cubic-bezier(.16,1,.3,1); }
.kx-contact .kx-soc:hover { background-size: 100% 1px; }
.kx-contact .kx-disc { transition: background-color .6s, color .6s; }
.kx-contact .kx-disc:hover { background: #fff; color: ${d}; }
.kx-contact .kx-disc .kx-arrow { transition: transform .7s cubic-bezier(.16,1,.3,1); }
.kx-contact .kx-disc:hover .kx-arrow { transform: rotate(45deg) scale(1.1); }
@keyframes kx-spin { to { transform: rotate(360deg) } }
.kx-contact .kx-spin { animation: kx-spin 22s linear infinite; }
@media (prefers-reduced-motion: reduce) { .kx-contact * { animation: none !important; transition: none !important; } }
`;
export default function Section10_Contact() {
  let e = React.useRef(null),
    [r, d] = React.useState(!1);
  React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia();
    return r.add("(prefers-reduced-motion: no-preference)", () => {
      s.default.timeline({
        scrollTrigger: {
          trigger: t,
          start: "top 65%",
          toggleActions: "play none none reverse"
        }
      }).fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: .1
      }).fromTo(a("[data-rise]"), {
        y: 30,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        stagger: .06
      }, .4).fromTo(a("[data-disc-in]"), {
        scale: .4,
        rotate: -90,
        opacity: 0
      }, {
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 1.6,
        ease: "expo.out"
      }, .2);
      let e = a("[data-disc]")[0],
        r = s.default.quickTo(e, "x", {
          duration: .8,
          ease: "power3.out"
        }),
        i = s.default.quickTo(e, "y", {
          duration: .8,
          ease: "power3.out"
        }),
        l = t => {
          let a = e.getBoundingClientRect();
          r((t.clientX - (a.left + a.width / 2)) * .25), i((t.clientY - (a.top + a.height / 2)) * .25);
        },
        o = () => {
          r(0), i(0);
        };
      return e.addEventListener("pointermove", l), e.addEventListener("pointerleave", o), () => {
        e.removeEventListener("pointermove", l), e.removeEventListener("pointerleave", o);
      };
    }), () => r.revert();
  }, {
    scope: e
  });
  let x = async () => {
    try {
      await navigator.clipboard.writeText(l);
    } catch {}
    d(!0), setTimeout(() => d(!1), 1800);
  };
  return <section id="contact" aria-labelledby="contact-title" ref={e} data-thread-invert={!0} className="kx-contact relative overflow-hidden px-5 py-24 lg:min-h-screen lg:px-[3.16vw] lg:py-[8vw]">{<style>{p}</img>}{<h2 id="contact-title" className="sr-only">Contact — hire a freelance video editor</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-[3vw] hidden h-px w-px lg:block" style={{
      left: "50%"
    }} />}{<div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-[3vw]">{<div className="lg:col-span-7">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span style={{
            color: c
          }}>(10)</span>} Contact</p>}{<p aria-hidden="true" className="kx-display mt-6 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Got raw footage</span>}</span>}{<span className="kx-mask">{<span data-line={!0}>worth cutting?</span>}</span>}{<span className="kx-mask">{<span data-line={!0} style={{
              color: c
            }}>Let's make it move.</span>}</span>}</p>}{<div data-rise={!0} className="mt-10 flex flex-wrap items-center gap-6 lg:mt-[3vw]">{<a href={`mailto:${l}`} className="kx-talk kx-display inline-flex items-center gap-3 pb-1 text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-none">{l}</a>}{<button type="button" onClick={x} className="kx-btn rounded-full border-2 border-white/70 px-5 py-3 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em]">{r ? "Copied ✓" : "Copy email"}</button>}</div>}{<dl className="mt-12 grid max-w-[640px] gap-6 sm:grid-cols-3 lg:mt-[4vw]">{o.map(e => <div data-rise={!0} className="border-t border-white/20 pt-3">{<dt className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-white/50">{e.k}</dt>}{<dd className="mt-1 text-[15px] md:text-[16px] lg:text-[17px] font-medium">{e.v}</dd>}</div>)}</dl>}{<div data-rise={!0} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.06em]">{n.map(e => <a href={e.href} target="_blank" rel="noreferrer" className="kx-soc text-white/75">{e.label} ↗</a>)}</div>}</div>}{<div className="flex justify-center lg:col-span-5">{<div data-thread="circle" data-thread-pad="26" className="relative">{<div data-disc-in={!0} className="relative">{<a data-disc={!0} href="https://cal.com" target="_blank" rel="noreferrer" className="kx-disc relative grid h-[260px] w-[260px] place-items-center rounded-full bg-[#002BBA] text-white lg:h-[min(26vw,420px)] lg:w-[min(26vw,420px)]" aria-label="Book a 20-minute call">{<svg viewBox="0 0 200 200" className="kx-spin absolute inset-0 h-full w-full" aria-hidden={!0}>{<defs>{<path id="kx-ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />}</defs>}{<text fill="currentColor" fontSize="11.5" fontWeight="600" style={{
                  textTransform: "uppercase"
                }}>{<textPath href="#kx-ring-path" textLength="510" lengthAdjust="spacing">Send the footage • Let’s talk • Book Q1 2027 • </textPath>}</text>}</svg>}{<span className="text-center">{<span className="kx-display block text-[clamp(40px,4vw,76px)] font-black uppercase leading-[0.85]">Let's{<br />}talk</span>}{<svg className="kx-arrow mx-auto mt-3 h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{<path d="M5 19L19 5M8 5h11v11" stroke="currentColor" strokeWidth="2" />}</svg>}{<span className="mt-2 block text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] opacity-75">Book a 20-min call</span>}</span>}</a>}</div>}</div>}</div>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 hidden h-px w-px lg:block" style={{
      left: "78%"
    }} />}</section>;
}