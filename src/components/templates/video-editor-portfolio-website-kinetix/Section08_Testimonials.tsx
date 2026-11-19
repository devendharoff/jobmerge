// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = e => `https://cdn.jiro.build/Jahid/Extra/Img/avater%200${e}.png`,
  o = [{
    text: "Ethan turned six hours of conference footage into a 90-second recap our CEO now opens every keynote with.",
    name: "Daniel Brooks",
    role: "Head of Content, Northwind Labs",
    avatar: l(1)
  }, {
    text: "Our average retention jumped from 38% to 61% after he re-cut our long-form videos. Pacing is his superpower.",
    name: "Marcus Lee",
    role: "YouTuber, 1.2M subscribers",
    avatar: l(2)
  }, {
    text: "Fast, calm and absurdly detail-oriented. The color grade alone made our product look premium.",
    name: "Arjun Mehta",
    role: "Founder, Brewlab Coffee",
    avatar: l(3)
  }, {
    text: "He understood the story before we did. The documentary premiered at two festivals.",
    name: "Tom Fischer",
    role: "Director, Fischer Films",
    avatar: l(4)
  }, {
    text: "Every Reel he cut for us beat our previous best — 14M views in a single quarter.",
    name: "Rafael Ortiz",
    role: "Social Lead, Apex Sports",
    avatar: l(5)
  }, {
    text: "Briefed on Monday, first cut on Wednesday, final on Friday. That is rare — and it was great.",
    name: "Kenji Sato",
    role: "Producer, Halftone Studio",
    avatar: l(6)
  }, {
    text: "Clean pacing, a perfect sound mix and zero drama on deadlines. Our launch film did 3M views in a week.",
    name: "Omar Haddad",
    role: "Marketing Director, Volt Motors",
    avatar: l(7)
  }, {
    text: "He found the story hiding in 40 hours of b-roll. The team still talks about that cut.",
    name: "Lucas Moreau",
    role: "Creative Director, Atelier North",
    avatar: l(8)
  }],
  n = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-testi { font-family: 'Inter Tight', system-ui, sans-serif; background: #002BBA; color: #fff; }
.kx-testi .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-testi .kx-mask { display: block; overflow: hidden; }
.kx-testi .kx-mask > span { display: block; }
.kx-testi .kx-track { display: flex; width: max-content; }
.kx-testi .kx-mtrack:hover { animation-play-state: paused; }
@keyframes kx-testi-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
.kx-testi .kx-mtrack { animation: kx-testi-marquee 48s linear infinite; }
@media (prefers-reduced-motion: reduce) { .kx-testi .kx-mtrack { animation: none; } }
`;
function Comp_D({
  className: e = ""
}) {
  return <span className={`flex gap-[3px] ${e}`} aria-label="5 out of 5">{Array.from({
      length: 5
    }).map((e, a) => <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" fill="currentColor" />}</svg>)}</span>;
}
function Comp_C({
  q: e,
  i: a,
  className: s = ""
}) {
  return <figure className={`flex flex-col justify-between bg-white p-6 text-[#0B0F2E] shadow-[0_30px_80px_-30px_rgba(5,10,36,.6)] lg:p-[1.7vw] ${s}`}>{<div>{<div className="flex items-start justify-between">{<span className="kx-display text-[84px] font-black leading-[0.6] text-[#002BBA]">“</span>}{<span className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0B0F2E]/50">{String(a + 1).padStart(2, "0")} / {String(o.length).padStart(2, "0")}</span>}</div>}{<blockquote className="mt-4 text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] font-medium leading-[1.4] tracking-[-0.01em]">{e.text}</blockquote>}</div>}{<figcaption className="mt-6 flex items-center gap-3 border-t border-[#0B0F2E]/10 pt-4">{<img decoding="async" src={e.avatar} alt={`${e.name}, ${e.role}`} width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" style={{
        objectPosition: "50% 30%"
      }} loading="lazy" draggable={!1} />}{<span className="min-w-0 flex-1">{<span className="block text-[14px] lg:text-[15px] font-semibold">{e.name}</span>}{<span className="block truncate text-[12px] lg:text-[13px] text-[#0B0F2E]/60">{e.role}</span>}</span>}{<Comp_D className="shrink-0 text-[#002BBA]" />}</figcaption>}</figure>;
}
export default function Section08_Testimonials() {
  let e = React.useRef(null);
  return React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      i = s.default.matchMedia();
    return i.add("(prefers-reduced-motion: no-preference)", () => {
      s.default.fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });
    }), i.add("(min-width: 1024px)", () => {
      let e = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
        i = a("[data-testi-pin]")[0],
        l = a("[data-fan-card]"),
        n = a("[data-testi-count]")[0],
        Comp_D = o.length,
        Comp_C = {
          o: 0,
          boost: 0
        },
        p = !1,
        x = !1,
        h = () => {
          l.forEach((e, t) => {
            let a = ((t - Comp_C.o) % Comp_D + Comp_D) % Comp_D;
            a > Comp_D / 2 && (a -= Comp_D);
            let r = Math.abs(a);
            s.default.set(e, {
              rotate: 12.5 * a,
              scale: 1.04 - .045 * Math.min(r, 3),
              zIndex: 100 - Math.round(10 * r),
              opacity: r > 3.4 ? 0 : 1 - Math.max(0, r - 2.4),
              filter: `brightness(${(1 - .07 * Math.min(r, 3)).toFixed(2)})`
            });
          }), n.textContent = String((Math.round(Comp_C.o) % Comp_D + Comp_D) % Comp_D + 1).padStart(2, "0");
        };
      if (h(), e) return;
      let m = (e, t) => {
        if (!p) return;
        let a = x ? .03 : .18;
        Comp_C.o += (a + Comp_C.boost) * t / 1e3, Comp_C.boost *= .92, h();
      };
      s.default.ticker.add(m);
      let u = new IntersectionObserver(([e]) => p = e.isIntersecting);
      u.observe(i);
      let f = a("[data-fan-in]")[0],
        g = () => x = !0,
        v = () => x = !1;
      return f.addEventListener("pointerenter", g), f.addEventListener("pointerleave", v), r.ScrollTrigger.create({
        trigger: i,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: !0,
        onUpdate: e => {
          Comp_C.boost = s.default.utils.clamp(-4, 4, Comp_C.boost + e.getVelocity() / 9e3);
        }
      }), s.default.fromTo(f, {
        yPercent: 60,
        rotate: 14,
        opacity: 0
      }, {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: {
          trigger: t,
          start: "top 60%",
          toggleActions: "play none none reverse"
        }
      }), () => {
        s.default.ticker.remove(m), u.disconnect(), f.removeEventListener("pointerenter", g), f.removeEventListener("pointerleave", v);
      };
    }), () => i.revert();
  }, {
    scope: e
  }), <section id="testimonials" aria-labelledby="testimonials-title" ref={e} data-thread-invert={!0} className="kx-testi relative overflow-hidden">{<style>{n}</img>}{<h2 id="testimonials-title" className="sr-only">Client testimonials</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 hidden h-px w-px lg:block" style={{
      left: "3vw"
    }} />}{<i data-thread="loop" data-thread-r="26" aria-hidden={!0} className="pointer-events-none absolute top-[62vh] hidden h-px w-px lg:block" style={{
      left: "3vw"
    }} />}{<div data-testi-pin={!0} className="relative hidden h-screen min-h-[700px] w-full overflow-hidden lg:block">{<div className="absolute left-[6vw] right-[3.16vw] top-[clamp(90px,11vh,140px)] flex items-start justify-between gap-10">{<div>{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-white/60">(08)</span>} Client stories</p>}{<p aria-hidden="true" className="kx-display mt-4 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Good edits build trust.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#9db2ff]">Great edits build partners.</span>}</span>}</p>}</div>}{<div className="shrink-0 text-right">{<p className="kx-display font-black leading-[0.8]" style={{
            fontSize: "clamp(64px, 6vw, 128px)"
          }}>4.9{<span className="text-[0.4em] text-white/60">/5</span>}</p>}{<Comp_D className="mt-2 justify-end" />}{<div className="mt-3 flex justify-end -space-x-3">{o.slice(0, 5).map(e => <img decoding="async" src={e.avatar} alt="" loading="lazy" width={36} height={36} className="h-9 w-9 rounded-full border-2 border-[#002BBA] object-cover" style={{
              objectPosition: "50% 30%"
            }} />)}</div>}{<p className="mt-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70">Average from 60+ clients</p>}</div>}</div>}{<div data-fan-in={!0} className="absolute bottom-0 left-1/2 h-[60vh] w-[70vw] -translate-x-1/2">{o.map((e, a) => <div data-fan-card={!0} className="absolute" style={{
          width: "clamp(300px, 23vw, 430px)",
          height: "clamp(330px, 45vh, 450px)",
          left: "calc(50% - clamp(300px, 23vw, 430px) / 2)",
          bottom: "clamp(16px, 4vh, 48px)",
          transformOrigin: "50% 240%"
        }}>{<Comp_C q={e} i={a} className="h-full w-full" />}</div>)}</div>}{<div className="absolute bottom-[4vh] left-[6vw] z-[200] text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span data-testi-count={!0} className="kx-display mr-1 text-[40px] font-black leading-none">01</span>}/ {String(o.length).padStart(2, "0")}</div>}{<p className="absolute bottom-[4vh] right-[3.16vw] z-[200] text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-white/70">Hover to slow down</p>}</div>}{<div className="py-24 lg:hidden">{<div className="px-5">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-white/60">(08)</span>} Client stories</p>}{<p aria-hidden="true" className="kx-display mt-4 text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)] font-black uppercase leading-[0.86]">{<span className="kx-mask">{<span data-line={!0}>Good edits build trust.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#9db2ff]">Great edits build partners.</span>}</span>}</p>}{<p className="kx-display mt-6 text-[56px] font-black leading-none">4.9{<span className="text-[0.4em] text-white/60">/5</span>}</p>}</div>}{<div className="mt-8 overflow-hidden">{<div className="kx-track kx-mtrack gap-3 pl-5">{[...o, ...o].map((e, a) => <Comp_C q={e} i={a % o.length} className="min-h-[340px] w-[80vw] max-w-[360px] shrink-0" />)}</div>}</div>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 hidden h-px w-px lg:block" style={{
      left: "3vw"
    }} />}</section>;
}