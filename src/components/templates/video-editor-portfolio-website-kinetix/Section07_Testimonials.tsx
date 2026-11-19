// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = e => `https://images.unsplash.com/photo-${e}?w=700&q=70&auto=format&fit=crop`,
  o = [{
    years: "2024 → Now",
    role: "Freelance editor & colorist",
    place: "KINETIX Studio — New York",
    text: "Brand films, YouTube series and social campaigns for 60+ clients across three continents.",
    image: l("1619099619226-f96e319e3732")
  }, {
    years: "2022 → 2024",
    role: "Lead editor",
    place: "Northline Creative — Brooklyn",
    text: "Led a team of four editors on music videos and commercials. Built the agency color pipeline.",
    image: l("1601042879364-f3947d3f9c16")
  }, {
    years: "2020 → 2022",
    role: "YouTube editor",
    place: "Creators Collective — Remote",
    text: "Edited weekly long-form for eight channels. Average retention up from 38% to 57%.",
    image: l("1723236900134-63561e5832b3")
  }, {
    years: "2019 → 2020",
    role: "Assistant editor",
    place: "Pulse Media House — New Jersey",
    text: "Logging, syncing and assemblies for TV spots — where I learned that the edit starts before the edit.",
    image: l("1630053561093-3b52fb8a415c")
  }],
  n = [{
    name: "Premiere Pro",
    level: 96
  }, {
    name: "DaVinci Resolve",
    level: 94
  }, {
    name: "After Effects",
    level: 86
  }, {
    name: "Final Cut Pro",
    level: 80
  }, {
    name: "Audition",
    level: 82
  }, {
    name: "Photoshop",
    level: 74
  }, {
    name: "Cinema 4D",
    level: 52
  }, {
    name: "Frame.io",
    level: 90
  }],
  d = ["Editing", "Color grading", "Sound design", "Motion graphics", "Storytelling", "Retention edits"],
  c = ["Premiere Pro", "DaVinci Resolve", "After Effects", "Final Cut Pro", "Audition", "Frame.io"],
  p = "#002BBA",
  x = "#0B0F2E",
  h = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-exp { font-family: 'Inter Tight', system-ui, sans-serif; color: ${x}; background: #F4F6FC; }
.kx-exp .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-exp .kx-mask { display: block; overflow: hidden; }
.kx-exp .kx-mask > span { display: block; }
.kx-exp .kx-row { transition: background-color .5s; }
.kx-exp .kx-row:hover { background: #fff; }
.kx-exp .kx-row .kx-row-role { transition: transform .7s cubic-bezier(.16,1,.3,1), color .5s; }
.kx-exp .kx-row:hover .kx-row-role { transform: translateX(16px); color: ${p}; }
.kx-exp .kx-row .kx-arrow { transition: transform .7s cubic-bezier(.16,1,.3,1); }
.kx-exp .kx-row:hover .kx-arrow { transform: rotate(-45deg); }
.kx-exp .kx-track { display: flex; width: max-content; }
@media (prefers-reduced-motion: reduce) { .kx-exp * { transition: none !important; } }
`;
function Comp_M({
  items: e,
  dir: a,
  blue: s = !1
}) {
  let r = [...e, ...e];
  return <div className="overflow-hidden whitespace-nowrap py-2">{<div data-marquee={a} className="kx-track">{[0, 1].map(e => <div className="flex shrink-0 items-center" aria-hidden={1 === e}>{r.map((a, r) => <span className="kx-display flex items-center font-black uppercase leading-none" style={{
          fontSize: "clamp(40px, 5vw, 104px)",
          color: s ? p : x
        }}>{a}{<span className="mx-[2vw] inline-block h-[0.28em] w-[0.28em] rotate-45" style={{
            background: s ? x : p
          }} />}</span>)}</div>)}</div>}</div>;
}
export default function Section07_Testimonials() {
  let e = React.useRef(null);
  return React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      i = s.default.matchMedia(),
      l = a("[data-marquee]").map(e => {
        let t = Number(e.dataset.marquee),
          a = s.default.fromTo(e, {
            xPercent: t > 0 ? -50 : 0
          }, {
            xPercent: t > 0 ? 0 : -50,
            duration: 38,
            ease: "none",
            repeat: -1
          });
        return {
          t: e,
          tw: a,
          skew: s.default.quickTo(e, "skewX", {
            duration: .6,
            ease: "power3.out"
          })
        };
      });
    return r.ScrollTrigger.create({
      trigger: t,
      start: "top bottom",
      end: "bottom top",
      onUpdate: e => {
        let t = e.getVelocity();
        l.forEach(({
          tw: e,
          skew: a
        }) => {
          e.timeScale(1 + Math.min(6, Math.abs(t) / 400)), s.default.to(e, {
            timeScale: 1,
            duration: 1.2,
            ease: "power2.out",
            overwrite: !0,
            delay: .1
          }), a(s.default.utils.clamp(-8, 8, -t / 300));
        });
      }
    }), i.add("(prefers-reduced-motion: no-preference)", () => {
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
      }), a("[data-row]").forEach(e => {
        s.default.timeline({
          scrollTrigger: {
            trigger: e,
            start: "top 88%",
            toggleActions: "play none none reverse"
          }
        }).fromTo(e.querySelector("[data-row-line]"), {
          scaleX: 0
        }, {
          scaleX: 1,
          duration: 1.4,
          ease: "expo.inOut"
        }).fromTo(e.querySelectorAll("[data-row-in]"), {
          yPercent: 100,
          opacity: 0
        }, {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: .06
        }, .25);
      }), a("[data-tool]").forEach(e => {
        let t = e.querySelector("[data-bar]"),
          a = e.querySelector("[data-num]"),
          r = Number(e.dataset.tool),
          i = {
            v: 0
          };
        s.default.timeline({
          scrollTrigger: {
            trigger: e,
            start: "top 92%",
            toggleActions: "play none none reverse"
          }
        }).fromTo(t, {
          scaleX: 0
        }, {
          scaleX: r / 100,
          duration: 1.6,
          ease: "expo.out"
        }).fromTo(i, {
          v: 0
        }, {
          v: r,
          duration: 1.6,
          ease: "expo.out",
          onUpdate: () => a.textContent = `${Math.round(i.v)}`
        }, 0);
      });
    }), i.add("(min-width: 1024px) and (hover: hover)", () => {
      let e = a("[data-preview]")[0],
        t = a("[data-preview-img]"),
        r = a("[data-jobs]")[0],
        i = s.default.quickTo(e, "x", {
          duration: .6,
          ease: "power3.out"
        }),
        l = s.default.quickTo(e, "y", {
          duration: .6,
          ease: "power3.out"
        }),
        o = s.default.quickTo(e, "rotate", {
          duration: .8,
          ease: "power3.out"
        }),
        n = 0,
        d = e => {
          let t = r.getBoundingClientRect();
          i(e.clientX - t.left), l(e.clientY - t.top), o(s.default.utils.clamp(-12, 12, (e.clientX - n) * .6)), n = e.clientX;
        },
        c = a("[data-row]"),
        p = c.map((a, r) => {
          let i = () => {
            t.forEach((e, t) => s.default.to(e, {
              opacity: +(t === r),
              scale: t === r ? 1 : 1.15,
              duration: .5,
              ease: "power3.out"
            })), s.default.to(e, {
              scale: 1,
              opacity: 1,
              duration: .5,
              ease: "expo.out"
            });
          };
          return a.addEventListener("pointerenter", i), i;
        }),
        x = () => s.default.to(e, {
          scale: .3,
          opacity: 0,
          duration: .4,
          ease: "expo.out"
        });
      return r.addEventListener("pointermove", d), r.addEventListener("pointerleave", x), () => {
        r.removeEventListener("pointermove", d), r.removeEventListener("pointerleave", x), c.forEach((e, t) => e.removeEventListener("pointerenter", p[t]));
      };
    }), () => {
      l.forEach(({
        tw: e
      }) => e.kill()), i.revert();
    };
  }, {
    scope: e
  }), <section id="experience" aria-labelledby="experience-title" ref={e} className="kx-exp relative overflow-hidden pt-24 lg:pt-[8vw]">{<style>{h}</img>}{<h2 id="experience-title" className="sr-only">Experience and editing tools</h2>}{<div className="px-5 lg:px-[3.16vw]">{<div className="flex flex-wrap items-center justify-between gap-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<p className="relative">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.4vw] top-1/2 hidden h-px w-px lg:block" />}{<span className="text-[#002BBA]">(07)</span>}Experience & tools</p>}{<p className="text-[#002BBA]">2019 → Now</p>}</div>}{<p aria-hidden="true" className="kx-display mt-5 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Seven years.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">Millions of frames.</span>}</span>}</p>}{<div className="relative mt-14 grid gap-14 lg:mt-[5vw] lg:grid-cols-12 lg:gap-[4vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
          left: "-1.4vw"
        }} />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
          left: "58.2%"
        }} />}{<i data-thread="loop" data-thread-r="24" aria-hidden={!0} className="pointer-events-none absolute top-[55%] hidden h-px w-px lg:block" style={{
          left: "58.2%"
        }} />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 hidden h-px w-px lg:block" style={{
          left: "58.2%"
        }} />}{<div data-jobs={!0} className="relative lg:col-span-7">{<p className="mb-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0B0F2E]/50">It took my time</p>}{o.map(e => <a href="#contact" data-row={!0} className="kx-row relative block py-7 lg:px-4">{<span data-row-line={!0} className="absolute left-0 right-0 top-0 h-px origin-left bg-[#0B0F2E]/25" />}{<div className="grid gap-3 lg:grid-cols-[170px_1fr_auto] lg:items-start lg:gap-6">{<div className="overflow-hidden">{<p data-row-in={!0} className="kx-display text-[22px] md:text-[24px] lg:text-[clamp(24px,1.8vw,32px)] font-extrabold uppercase text-[#002BBA]">{e.years}</p>}</div>}{<div>{<div className="overflow-hidden">{<p data-row-in={!0} className="kx-row-role kx-display text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-[0.92]">{e.role}</p>}</div>}{<div className="overflow-hidden">{<p data-row-in={!0} className="mt-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0B0F2E]/55">{e.place}</p>}</div>}{<p className="mt-3 max-w-[520px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-[#0B0F2E]/70">{e.text}</p>}</div>}{<svg className="kx-arrow hidden h-7 w-7 lg:block" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{<path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" />}</svg>}</div>}</a>)}{<span className="block h-px w-full bg-[#0B0F2E]/25" />}{<div data-preview={!0} className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[200px] w-[280px] -translate-x-1/2 -translate-y-1/2 overflow-hidden opacity-0 lg:block" style={{
            transform: "scale(.3)"
          }}>{o.map(e => <img decoding="async" data-preview-img={!0} src={e.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-0" loading="lazy" />)}{<span className="absolute left-2 top-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-white">● Rec</span>}</div>}</div>}{<div className="lg:col-span-5">{<div className="border border-[#0B0F2E]/15 bg-white p-6 lg:sticky lg:top-[14vh] lg:p-[2vw]">{<div className="flex items-end justify-between">{<p className="kx-display text-[40px] font-black uppercase leading-none">Toolkit</p>}{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0B0F2E]/50">{String(n.length).padStart(2, "0")} tools</p>}</div>}{<ul className="mt-6 space-y-5">{n.map(e => <li data-tool={e.level}>{<div className="flex items-baseline justify-between text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.04em]">{<span>{e.name}</span>}{<span className="tabular-nums text-[#002BBA]">{<span data-num={!0}>{e.level}</span>}%</span>}</div>}{<div className="mt-2 h-[6px] w-full bg-[#0B0F2E]/10">{<div data-bar={!0} className="h-full origin-left bg-[#002BBA]" style={{
                    transform: `scaleX(${e.level / 100})`
                  }} />}</div>}</li>)}</ul>}{<p className="mt-6 text-[14px] lg:text-[15px] leading-[1.5] text-[#0B0F2E]/60">Project files delivered in your format. Proxies, XML/EDL and LUTs included on request.</p>}</div>}</div>}</div>}</div>}{<div className="mt-20 border-y border-[#0B0F2E]/15 py-4 lg:mt-[7vw]">{<Comp_M items={d} dir={-1} />}{<Comp_M items={c} dir={1} blue={!0} />}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 h-px w-px" style={{
      left: "50%"
    }} />}</section>;
}