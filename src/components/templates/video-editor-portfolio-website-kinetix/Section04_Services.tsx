// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = [{
    title: "Short-form & Reels",
    text: "Hooks in the first second. Built for Reels, TikTok and Shorts."
  }, {
    title: "YouTube long-form",
    text: "Pacing, b-roll and retention edits that keep viewers to the end."
  }, {
    title: "Brand films & ads",
    text: "Commercial cuts that sell the feeling, not just the product."
  }, {
    title: "Documentary",
    text: "Hours of footage shaped into a story with a spine."
  }],
  o = [{
    title: "Color grading",
    text: "Looks that feel intentional — matched, balanced, cinematic."
  }, {
    title: "Motion graphics",
    text: "Titles, lower thirds and kinetic type that move with the cut."
  }, {
    title: "Sound design & mix",
    text: "Clean dialogue, layered SFX and music cut on the beat."
  }, {
    title: "Captions & versions",
    text: "Subtitles, aspect-ratio cutdowns and platform-ready exports."
  }],
  n = "#002BBA",
  d = [34, 72, 108, 146],
  c = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-services { font-family: 'Inter Tight', system-ui, sans-serif; background: ${n}; color: #fff; }
.kx-services .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-services .kx-mask { display: block; overflow: hidden; }
.kx-services .kx-mask > span { display: block; }
.kx-services .kx-node-dot { transition: background-color .5s, transform .6s cubic-bezier(.16,1,.3,1); }
.kx-services .kx-node-ring { transition: transform .8s cubic-bezier(.16,1,.3,1), opacity .5s; transform: scale(.4); opacity: 0; }
.kx-services .kx-node-label { transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .9s cubic-bezier(.16,1,.3,1), filter .8s; opacity: .15; filter: blur(6px); }
.kx-services .kx-node.is-on .kx-node-dot { background: #fff; transform: scale(1.15); }
.kx-services .kx-node.is-on .kx-node-ring { transform: scale(1); opacity: 1; }
.kx-services .kx-node.is-on .kx-node-label { opacity: 1; transform: translate(0, -50%) !important; filter: none; }
.kx-services .kx-node:hover .kx-node-title { color: #b9c8ff; }
.kx-services .kx-cta { transition: background-color .5s, color .5s; }
.kx-services .kx-cta:hover { background: #fff; color: ${n}; }
@media (prefers-reduced-motion: reduce) { .kx-services * { transition: none !important; } .kx-services .kx-node-label { opacity: 1; filter: none; } }
`,
  p = (e, t) => {
    let a = t * Math.PI / 180;
    return {
      Comp_X: 50 + 21 * e * Math.sin(a),
      y: 50 - 40 * Math.cos(a)
    };
  };
function Comp_X({
  s: e,
  side: a,
  deg: s,
  n: r
}) {
  let i = p(a, s),
    l = -1 === a;
  return <div data-node={s / 180} className="kx-node absolute" style={{
    left: `${i.Comp_X}%`,
    top: `${i.y}%`
  }}>{<span className="kx-node-ring absolute -left-[11px] -top-[11px] h-[22px] w-[22px] rounded-full border border-white" />}{<span className="kx-node-dot absolute -left-[5px] -top-[5px] h-[10px] w-[10px] rounded-full border-2 border-white bg-[#002BBA]" />}{<div className={`kx-node-label absolute top-0 w-[clamp(220px,19vw,330px)] -translate-y-1/2 ${l ? "right-[28px] text-right" : "left-[28px]"}`} style={{
      transform: `translate(${l ? 30 : -30}px, -50%)`
    }}>{<p className="text-[12px] lg:text-[13px] font-semibold tracking-[0.12em] text-white/60">{String(r).padStart(2, "0")}</p>}{<p className="kx-node-title kx-display text-[22px] md:text-[24px] lg:text-[clamp(24px,1.8vw,32px)] font-extrabold uppercase leading-[0.95] transition-colors">{e.title}</p>}{<p className="mt-1 text-[14px] lg:text-[15px] leading-[1.35] text-white/75">{e.text}</p>}</div>}</div>;
}
export default function Section04_Services() {
  let e = React.useRef(null);
  React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia();
    return r.add("(min-width: 1024px)", () => {
      let e = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
        r = [...t.querySelectorAll("[data-arc]")],
        i = [...t.querySelectorAll("[data-ring-tip]")],
        l = t.querySelector("[data-ring-svg]"),
        o = a("[data-node]"),
        n = a("[data-ring-stage]")[0],
        d = {
          p: 0
        },
        c = 0,
        p = e => e / 180,
        Comp_X = () => {
          let e = n.clientWidth,
            t = n.clientHeight;
          l.setAttribute("viewBox", `0 0 ${e} ${t}`);
          let a = 50 * e / 100,
            s = 50 * t / 100,
            i = 21 * e / 100,
            d = 40 * t / 100;
          r[0].setAttribute("d", `M ${a} ${s - d} A ${i} ${d} 0 0 0 ${a} ${s + d}`), r[1].setAttribute("d", `M ${a} ${s - d} A ${i} ${d} 0 0 1 ${a} ${s + d}`), c = r[0].getTotalLength(), r.forEach(e => e.style.strokeDasharray = `${c} ${c}`);
          let Comp_X = [0],
            m = a,
            u = s - d;
          for (let e = 1; e <= 180; e++) {
            let t = e * Math.PI / 180,
              r = a + i * Math.sin(t),
              l = s - d * Math.cos(t);
            Comp_X.push(Comp_X[e - 1] + Math.hypot(r - m, l - u)), m = r, u = l;
          }
          p = e => Comp_X[Math.round(e)] / Comp_X[180], o.forEach(e => e.dataset.frac = String(p(180 * Number(e.dataset.node)))), h();
        },
        h = () => {
          c && (r.forEach(e => e.style.strokeDashoffset = `${c * (1 - d.p)}`), o.forEach(e => e.classList.toggle("is-on", d.p >= Number(e.dataset.frac ?? e.dataset.node) - .005)), i.forEach((e, t) => {
            let a = r[t].getPointAtLength(c * d.p);
            e.setAttribute("cx", `${a.Comp_X}`), e.setAttribute("cy", `${a.y}`), e.style.opacity = d.p > .002 ? "1" : "0";
          }));
        };
      Comp_X();
      let m = new ResizeObserver(Comp_X);
      return (m.observe(n), e) ? (d.p = 1, h()) : (s.default.to(d, {
        p: 1,
        ease: "none",
        onUpdate: h,
        scrollTrigger: {
          trigger: n,
          start: "top 62%",
          end: "bottom 72%",
          scrub: 1
        }
      }), s.default.fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: n,
          start: "top 55%",
          toggleActions: "play none none reverse"
        }
      }), s.default.fromTo(a("[data-center-fade]"), {
        opacity: 0,
        y: 30
      }, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: n,
          start: "top 45%",
          toggleActions: "play none none reverse"
        }
      })), () => m.disconnect();
    }), r.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      a("[data-m-item]").forEach(e => s.default.fromTo(e, {
        y: 40,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: e,
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      })), s.default.fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: t,
          start: "top 75%"
        }
      });
    }), () => r.revert();
  }, {
    scope: e
  });
  let r = p(1, 0),
    n = p(1, 180);
  return <section id="services" aria-labelledby="services-title" ref={e} data-thread-invert={!0} className="kx-services relative overflow-hidden">{<style>{c}</img>}{<h2 id="services-title" className="sr-only">Video editing services</h2>}{<div aria-hidden={!0} className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{
      backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
      backgroundSize: "8.33vw 8.33vw"
    }} />}{<div className="relative hidden px-[3.16vw] pb-[6vw] pt-[8vw] lg:block">{<div className="flex items-start justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<p>{<span className="text-white/60">(04)</span>} Services</p>}{<p className="text-right text-white/60">08 crafts{<br />}one editor</p>}</div>}{<div data-ring-stage={!0} className="relative mx-auto mt-[2vw] h-[max(900px,118vh)] w-full">{<svg data-ring-svg={!0} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden={!0}>{<path data-arc={!0} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" style={{
            strokeDasharray: "0 99999"
          }} />}{<path data-arc={!0} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" style={{
            strokeDasharray: "0 99999"
          }} />}{<circle data-ring-tip={!0} r={4.6} fill="#fff" style={{
            opacity: 0
          }} />}{<circle data-ring-tip={!0} r={4.6} fill="#fff" style={{
            opacity: 0
          }} />}</svg>}{l.map((e, a) => <Comp_X s={e} side={-1} deg={d[a]} n={a + 1} />)}{o.map((e, a) => <Comp_X s={e} side={1} deg={d[a]} n={a + 5} />)}{<div className="absolute left-1/2 top-1/2 w-[32vw] -translate-x-1/2 -translate-y-1/2 text-center">{<p aria-hidden="true" className="kx-display font-black uppercase leading-[0.84] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>What I</span>}</span>}{<span className="kx-mask">{<span data-line={!0}>cut for you</span>}</span>}</p>}{<p data-center-fade={!0} className="mx-auto mt-6 max-w-[360px] text-[14px] lg:text-[15px] leading-[1.45] text-white/80">Eight crafts under one roof — so your footage never gets lost between hand-offs.</p>}{<a data-center-fade={!0} href="#contact" className="kx-cta mt-7 inline-flex items-center gap-3 rounded-full border-2 border-white px-6 py-3 text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.06em]">Get a quote{<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{<path d="M5 19L19 5M8 5h11v11" stroke="currentColor" strokeWidth="2" />}</svg>}</a>}</div>}{<i data-thread={!0} aria-hidden={!0} className="absolute h-px w-px" style={{
          left: `${r.Comp_X - 12}%`,
          top: `${r.y - 11}%`
        }} />}{<i data-thread={!0} aria-hidden={!0} className="absolute h-px w-px" style={{
          left: `${r.Comp_X}%`,
          top: `${r.y - 5}%`
        }} />}{<i data-thread={!0} data-thread-break={!0} aria-hidden={!0} className="absolute h-px w-px" style={{
          left: `${r.Comp_X}%`,
          top: `${r.y}%`
        }} />}{<i data-thread={!0} aria-hidden={!0} className="absolute h-px w-px" style={{
          left: `${n.Comp_X}%`,
          top: `${n.y}%`
        }} />}{<i data-thread={!0} aria-hidden={!0} className="absolute h-px w-px" style={{
          left: `${n.Comp_X}%`,
          top: `${n.y + 6}%`
        }} />}</div>}</div>}{<div className="relative px-5 py-24 lg:hidden">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-white/60">(04)</span>} Services</p>}{<p aria-hidden="true" className="kx-display mt-4 text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)] font-black uppercase leading-[0.84]">{<span className="kx-mask">{<span data-line={!0}>What I</span>}</span>}{<span className="kx-mask">{<span data-line={!0}>cut for you</span>}</span>}</p>}{<ul className="mt-10 border-t border-white/25">{[...l, ...o].map((e, a) => <li data-m-item={!0} className="flex gap-4 border-b border-white/25 py-5">{<span className="pt-1 text-[12px] lg:text-[13px] font-semibold text-white/60">{String(a + 1).padStart(2, "0")}</span>}{<div>{<p className="kx-display text-[22px] md:text-[24px] lg:text-[clamp(24px,1.8vw,32px)] font-extrabold uppercase leading-[0.95]">{e.title}</p>}{<p className="mt-1 text-[14px] lg:text-[15px] leading-[1.4] text-white/75">{e.text}</p>}</div>}</li>)}</ul>}{<a href="#contact" className="kx-cta mt-10 inline-flex items-center gap-3 rounded-full border-2 border-white px-6 py-3 text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.06em]">Get a quote</a>}</div>}</section>;
}