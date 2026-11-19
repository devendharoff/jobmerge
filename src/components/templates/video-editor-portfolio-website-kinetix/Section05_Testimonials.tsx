// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = e => `https://images.unsplash.com/photo-${e}?w=1200&q=75&auto=format&fit=crop`,
  o = [{
    title: "Brief & footage",
    text: "We start with your goal, audience and platform. You share the footage, I review every clip and flag what is missing before the edit starts.",
    tag: "Day 1",
    out: "Edit plan + quote",
    image: l("1682130301125-5b63bbf93241")
  }, {
    title: "Story assembly",
    text: "I build the spine of the story — the strongest moments in the right order — and send a rough cut so we agree on direction early.",
    tag: "Day 2–3",
    out: "Rough cut",
    image: l("1574717024653-61fd2cf4d44d")
  }, {
    title: "Fine cut & rhythm",
    text: "Pacing, J-cuts, b-roll and transitions. Every second is trimmed until the video moves at the speed of attention.",
    tag: "Day 3–4",
    out: "Fine cut",
    image: l("1607112812619-182cb1c7bb61")
  }, {
    title: "Color, sound & motion",
    text: "A consistent grade, clean dialogue, music cut on the beat, sound design and titles that match your brand.",
    tag: "Day 4–5",
    out: "Picture lock",
    image: l("1504904126298-3fde501c9b31")
  }, {
    title: "Delivery & revisions",
    text: "Two revision rounds, then final exports for every platform — 16:9, 9:16, 1:1 — with captions and thumbnails ready to post.",
    tag: "Day 5+",
    out: "Final masters",
    image: l("1574717025058-2f8737d2e2b7")
  }],
  n = "#002BBA",
  d = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-process { font-family: 'Inter Tight', system-ui, sans-serif; color: #0B0F2E; background: #fff; }
.kx-process .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-process .kx-mask { display: block; overflow: hidden; }
.kx-process .kx-mask > span { display: block; }
.kx-process .kx-step { transition: border-color .6s, background-color .6s; }
.kx-process .kx-step .kx-step-title { transition: color .6s; }
.kx-process .kx-step .kx-step-bar { transition: transform .9s cubic-bezier(.16,1,.3,1); transform: scaleY(0); }
.kx-process .kx-step.is-active { border-color: ${n}; background: rgba(0,43,186,.04); }
.kx-process .kx-step.is-active .kx-step-title { color: ${n}; }
.kx-process .kx-step.is-active .kx-step-bar { transform: scaleY(1); }
.kx-process .kx-tick { transition: background-color .5s, transform .5s; }
.kx-process .kx-tick.is-on { background: #fff; transform: scaleY(1.6); }
@keyframes kx-proc-rec { 0%,100% { opacity: 1 } 50% { opacity: .2 } }
.kx-process .kx-rec { animation: kx-proc-rec 1.2s steps(2, jump-none) infinite; }
@media (prefers-reduced-motion: reduce) { .kx-process * { animation: none !important; transition: none !important; } }
`;
export default function Section05_Testimonials() {
  let e = React.useRef(null);
  return React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      i = s.default.matchMedia(),
      l = a("[data-tc]")[0],
      n = 0,
      d = () => {
        if (n++, !l || n % 2) return;
        let e = Math.floor(n / 2),
          t = Math.floor(e / 25) % 60,
          a = Math.floor(e / 1500) % 60;
        l.textContent = `00:${String(a).padStart(2, "0")}:${String(t).padStart(2, "0")}:${String(e % 25).padStart(2, "0")}`;
      };
    return s.default.ticker.add(d), i.add("(prefers-reduced-motion: no-preference)", () => {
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
      }), a("[data-step]").forEach(e => {
        s.default.fromTo(e, {
          y: 80,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)"
        }, {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: {
            trigger: e,
            start: "top 88%",
            toggleActions: "play none none reverse"
          }
        });
      });
    }), i.add("(min-width: 1024px)", () => {
      let e = a("[data-proc-img]"),
        i = a("[data-step]"),
        l = a("[data-tick]"),
        n = a("[data-step-label]")[0],
        d = a("[data-step-num]")[0],
        c = -1,
        p = 10,
        x = t => {
          if (t === c) return;
          let a = t > c ? 1 : -1;
          c = t, i.forEach((e, a) => e.classList.toggle("is-active", a === t)), l.forEach((e, a) => e.classList.toggle("is-on", a <= t)), n.textContent = o[t].title, d.textContent = String(t + 1).padStart(2, "0");
          let r = e[t];
          s.default.set(r, {
            zIndex: ++p
          }), s.default.fromTo(r, {
            clipPath: a > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)",
            scale: 1.25,
            filter: "blur(18px)"
          }, {
            clipPath: "inset(0% 0 0% 0)",
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "expo.out",
            overwrite: !0
          });
        };
      x(0), i.forEach((e, t) => r.ScrollTrigger.create({
        trigger: e,
        start: "top 58%",
        end: "bottom 58%",
        onToggle: e => e.isActive && x(t)
      })), s.default.fromTo(a("[data-proc-frame]"), {
        yPercent: 0
      }, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: t,
          start: "top bottom",
          end: "bottom top",
          scrub: !0
        }
      });
    }), () => {
      s.default.ticker.remove(d), i.revert();
    };
  }, {
    scope: e
  }), <section id="process" aria-labelledby="process-title" ref={e} className="kx-process relative px-5 py-24 lg:px-[3.16vw] lg:py-[8vw]">{<style>{d}</img>}{<h2 id="process-title" className="sr-only">Video editing process</h2>}{<div className="grid gap-8 lg:grid-cols-12">{<div className="lg:col-span-7">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-[#002BBA]">(05)</span>} Editing process</p>}{<p aria-hidden="true" className="kx-display mt-5 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>My process,</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">your next cut.</span>}</span>}</p>}</div>}{<p className="self-end text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-[#0B0F2E]/70 lg:col-span-4 lg:col-start-9">A clear five-step workflow — from raw footage to final exports you can publish the same day. No guesswork, no missed deadlines.</p>}</div>}{<div className="mt-14 grid gap-10 lg:mt-[5vw] lg:grid-cols-12 lg:gap-[4vw]">{<div className="hidden lg:col-span-5 lg:block">{<div className="sticky top-[14vh]">{<div data-proc-frame={!0} className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B0F2E]">{o.map((e, a) => <img decoding="async" data-proc-img={!0} src={e.image} alt={e.title} className="absolute inset-0 h-full w-full object-cover" style={{
              clipPath: 0 === a ? "inset(0 0 0 0)" : "inset(100% 0 0 0)"
            }} loading="lazy" draggable={!1} />)}{<div className="pointer-events-none absolute inset-0 z-[9998] bg-gradient-to-t from-[#050A24]/80 via-transparent to-[#050A24]/40" />}{<div className="pointer-events-none absolute inset-0 z-[9999] p-5 text-white">{["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"].map(e => <span className={`absolute h-5 w-5 border-white ${e}`} />)}{<div className="flex items-start justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span>Step {<span data-step-num={!0}>01</span>} / 05</span>}{<span className="flex items-center gap-2">{<span className="kx-rec h-2 w-2 rounded-full bg-[#ff3b30]" />} Rec {<span data-tc={!0} className="tabular-nums">00:00:00:00</span>}</span>}</div>}{<div className="absolute bottom-5 left-5 right-5">{<p data-step-label={!0} className="kx-display text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-[0.9]">{o[0].title}</p>}{<div className="mt-4 flex gap-1.5">{o.map(e => <span data-tick={!0} className="kx-tick h-[3px] flex-1 origin-bottom bg-white/30" />)}</div>}</div>}</div>}</div>}</div>}</div>}{<ol className="flex flex-col gap-4 lg:col-span-7 lg:gap-[1.6vw]">{o.map((e, a) => <li className="relative">{<i data-thread="loop" data-thread-r="22" aria-hidden={!0} className="absolute hidden h-px w-px lg:block" style={{
            left: "-2vw",
            top: "50%"
          }} />}{<div data-step={!0} className="kx-step relative overflow-hidden border border-[#0B0F2E]/15 bg-white p-6 lg:p-[2.2vw]">{<span className="kx-step-bar absolute bottom-0 left-0 top-0 w-[4px] origin-top bg-[#002BBA]" />}{<img decoding="async" src={e.image} alt={e.title} className="mb-5 aspect-[16/9] w-full object-cover lg:hidden" loading="lazy" />}{<div className="flex items-start justify-between gap-6">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0B0F2E]/50">{String(a + 1).padStart(2, "0")} /</p>}{<span className="rounded-full border border-[#0B0F2E]/20 px-3 py-1 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.06em]">{e.tag}</span>}</div>}{<h3 className="kx-step-title kx-display mt-3 text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-[0.9]">{e.title}</h3>}{<p className="mt-4 max-w-[560px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.55] text-[#0B0F2E]/70">{e.text}</p>}{<p className="mt-5 flex items-center gap-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em]">{<span className="h-[6px] w-[6px] rounded-full bg-[#002BBA]" />} You get: {e.out}</p>}</div>}</li>)}</ol>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-[5vw] hidden h-px w-px lg:block" style={{
      left: "42.3vw"
    }} />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-[1.5vw] hidden h-px w-px lg:block" style={{
      left: "2.6vw"
    }} />}</section>;
}