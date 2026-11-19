// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = e => `https://images.unsplash.com/photo-${e}?w=1200&q=75&auto=format&fit=crop`,
  o = [{
    title: "Midnight Drive",
    type: "Automotive commercial",
    year: "2026",
    views: "4.2M views",
    runtime: "0:45",
    image: l("1630053561093-3b52fb8a415c")
  }, {
    title: "Switchback",
    type: "Travel film",
    year: "2025",
    views: "1.8M views",
    runtime: "3:20",
    image: l("1601411380999-15e12a74b729")
  }, {
    title: "Neon Nights",
    type: "Music video",
    year: "2025",
    views: "12M views",
    runtime: "3:48",
    image: l("1601042879364-f3947d3f9c16")
  }, {
    title: "Kickflip Season",
    type: "Sports edit",
    year: "2025",
    views: "6.5M views",
    runtime: "1:10",
    image: l("1723236900134-63561e5832b3")
  }, {
    title: "Slow Pour",
    type: "Product ad",
    year: "2024",
    views: "2.1M views",
    runtime: "0:30",
    image: l("1609050471053-8636409f9f5b")
  }, {
    title: "Live at Pier 17",
    type: "Concert recap",
    year: "2024",
    views: "3.4M views",
    runtime: "2:05",
    image: l("1670028514318-0ac718c0590d")
  }, {
    title: "The Last Catch",
    type: "Short documentary",
    year: "2023",
    views: "980K views",
    runtime: "18:40",
    image: l("1541261248870-4a12b1b68308")
  }],
  n = "#4B74FF",
  d = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-work { font-family: 'Inter Tight', system-ui, sans-serif; background: #050A24; color: #fff; }
.kx-work .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-work .kx-mask { display: block; overflow: hidden; }
.kx-work .kx-mask > span { display: block; }
.kx-work .kx-card { backface-visibility: hidden; -webkit-backface-visibility: hidden; transform-style: preserve-3d; }
.kx-work .kx-card img { transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
.kx-work .kx-card:hover img { transform: scale(1.08); }
.kx-work .kx-card .kx-play { transition: transform .7s cubic-bezier(.16,1,.3,1), background-color .4s; }
.kx-work .kx-card:hover .kx-play { transform: scale(1.18); background: #002BBA; }
.kx-work .kx-grain { background-image: radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px); background-size: 3px 3px; }
.kx-work .kx-snap { scroll-snap-type: x mandatory; scrollbar-width: none; }
.kx-work .kx-snap::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .kx-work * { transition: none !important; } }
`;
function Comp_C({
  Comp_P: e,
  i: a,
  className: s = "",
  style: r
}) {
  return <a href="#contact" className={`kx-card group block overflow-hidden bg-[#0d1438] ${s}`} style={r} aria-label={`${e.title} — ${e.type}`}>{<div className="relative h-full w-full overflow-hidden">{<img decoding="async" src={e.image} alt={`${e.title} — ${e.type}`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={!1} />}{<div className="absolute inset-0 bg-gradient-to-t from-[#050A24]/85 via-transparent to-[#050A24]/30" />}{<div className="absolute left-3 right-3 top-3 flex items-center justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="flex items-center gap-1.5">{<span className="h-1.5 w-1.5 rounded-full bg-[#ff3b30]" />} Cam A — 4K</span>}{<span>{String(a + 1).padStart(2, "0")}</span>}</div>}{<div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">{<div>{<p className="kx-display text-[22px] md:text-[24px] lg:text-[clamp(24px,1.8vw,32px)] font-extrabold uppercase leading-[0.9]">{e.title}</p>}{<p className="mt-1 text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.06em] text-white/70">{e.type} — {e.runtime}</p>}</div>}{<span className="kx-play grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/60 bg-white/10 backdrop-blur-sm">{<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden={!0}>{<path d="M0 0l12 7-12 7z" fill="#fff" />}</svg>}</span>}</div>}</div>}</a>;
}
function Comp_P({
  className: e = ""
}) {
  return <svg viewBox="0 0 600 40" className={`block h-auto ${e}`} fill="none" aria-hidden={!0}>{<path data-scribble={!0} d="M4 26 C 120 10, 260 22, 380 16 S 520 8, 596 14 M40 34 C 200 28, 380 32, 520 24" stroke={n} strokeWidth="6" strokeLinecap="round" />}</svg>;
}
function Comp_X() {
  return <div data-work-pin={!0} className="relative hidden h-screen min-h-[640px] w-full overflow-hidden lg:block">{<div className="kx-grain pointer-events-none absolute inset-0" />}{<div className="absolute left-[6vw] right-[3.16vw] top-[clamp(88px,9vh,120px)] flex items-start justify-between">{<div>{<p className="flex items-center gap-3 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span style={{
            color: n
          }}>(03)</span>} Selected work</p>}{<p aria-hidden="true" className="kx-display mt-4 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Cut some.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} style={{
              color: n
            }}>Framed some…</span>}</span>}</p>}{<Comp_P className="mt-1 w-[28vw]" />}</div>}{<p className="mt-1 text-right text-[12px] lg:text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-white/60">{o.length.toString().padStart(2, "0")} projects{<br />}2023 — 2026</p>}</div>}{<div className="absolute inset-x-0 top-[54%] h-[30vw] max-h-[46vh] -translate-y-1/2" style={{
      perspective: "1800px"
    }}>{<div data-cyl-in={!0} className="absolute inset-0" style={{
        transformStyle: "preserve-3d"
      }}>{<div data-cyl={!0} className="absolute left-1/2 top-1/2 h-0 w-0" style={{
          transformStyle: "preserve-3d"
        }}>{Array.from({
            length: 12
          }).map((e, a) => {
            let s = o[a % o.length];
            return <div data-slot={a} className="absolute" style={{
              width: "min(25vw, 64vh)",
              aspectRatio: "16 / 10",
              left: "calc(min(25vw, 64vh) / -2)",
              top: "calc(min(25vw, 64vh) * -0.3125)",
              transform: `rotateY(${30 * a}deg) translateZ(var(--kx-r))`,
              transformStyle: "preserve-3d"
            }}>{<Comp_C Comp_P={s} i={a % o.length} className="h-full w-full" />}</div>;
          })}</div>}</div>}</div>}{<div className="absolute bottom-[7vh] left-[6vw] flex items-end gap-6">{<div className="kx-display font-black leading-[0.8]" style={{
        fontSize: "clamp(48px, 4.4vw, 96px)",
        color: n
      }}>{<div className="h-[0.8em] overflow-hidden">{<div data-reel-num={!0}>{o.map((e, a) => <div className="h-[0.8em]">{String(a + 1).padStart(2, "0")}</div>)}</div>}</div>}</div>}{<div className="pb-1">{<div className="h-[30px] overflow-hidden">{<div data-reel-title={!0}>{o.map(e => <p className="kx-display h-[30px] text-[28px] font-extrabold uppercase leading-[30px]">{e.title}</p>)}</div>}</div>}{<div className="mt-1 h-[16px] overflow-hidden">{<div data-reel-meta={!0}>{o.map(e => <p className="h-[16px] text-[12px] lg:text-[13px] font-semibold uppercase leading-[16px] tracking-[0.08em] text-white/60">{e.type} · {e.year} · {e.views}</p>)}</div>}</div>}</div>}</div>}{<div className="absolute bottom-[7vh] right-[3.16vw] text-right">{<p className="kx-display text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-[0.9]">And somehow, {<span style={{
          color: n
        }}>120M+ views</span>}</p>}{<p className="mt-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Shot by clients. Cut by me.</p>}</div>}{<div className="absolute bottom-[3.2vh] left-[6vw] right-[3.16vw] h-px bg-white/15">{<div data-work-progress={!0} className="h-full origin-left bg-white" style={{
        transform: "scaleX(0)"
      }} />}</div>}</div>;
}
function Comp_H() {
  return <div className="px-5 py-24 lg:hidden">{<p className="flex items-center gap-3 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span style={{
        color: n
      }}>(03)</span>} Selected work</p>}{<p aria-hidden="true" className="kx-display mt-4 text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)] font-black uppercase leading-[0.86]">{<span className="kx-mask">{<span data-line={!0}>Cut some.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} style={{
          color: n
        }}>Framed some…</span>}</span>}</p>}{<Comp_P className="mt-1 w-[72%]" />}{<div className="kx-snap -mx-5 mt-10 flex gap-3 overflow-x-auto px-5 pb-2">{o.map((e, a) => <Comp_C Comp_P={e} i={a} className="aspect-[4/5] w-[78vw] max-w-[360px] shrink-0 snap-start" />)}</div>}{<p className="kx-display mt-10 text-[28px] md:text-[34px] lg:text-[clamp(34px,2.6vw,48px)] font-black uppercase leading-[0.9]">And somehow, {<span style={{
        color: n
      }}>120M+ views</span>}</p>}{<p className="mt-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/50">Shot by clients. Cut by me.</p>}</div>;
}
export default function Section03_Works() {
  let e = React.useRef(null);
  return React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia();
    return r.add("(prefers-reduced-motion: no-preference)", () => {
      t.querySelectorAll("[data-scribble]").forEach(e => {
        let t = e.getTotalLength();
        s.default.fromTo(e, {
          strokeDasharray: t,
          strokeDashoffset: t
        }, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: e,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      }), s.default.fromTo(a("[data-line]"), {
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
      });
    }), r.add("(min-width: 1024px)", () => {
      let e = a("[data-work-pin]")[0],
        r = a("[data-cyl]")[0],
        i = a("[data-slot]"),
        l = i.map(e => e.firstElementChild),
        n = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
        d = () => {
          let e = 1.08 * i[0].offsetWidth / (2 * Math.tan(Math.PI / 12));
          r.style.setProperty("--kx-r", `${e}px`), r.style.transform = `translateZ(${-e}px) rotateY(${Comp_C.angle}deg)`, Comp_C.r = e;
        },
        Comp_C = {
          angle: 0,
          r: 0,
          active: -1
        },
        Comp_P = () => {
          r.style.transform = `translateZ(${-Comp_C.r}px) rotateY(${Comp_C.angle}deg)`, i.forEach((e, t) => {
            let a = (30 * t + Comp_C.angle) % 360;
            a > 180 && (a -= 360), a < -180 && (a += 360);
            let s = Math.abs(a),
              r = l[t];
            r.style.opacity = s > 95 ? "0" : `${1 - Math.max(0, s - 20) / 90}`, r.style.filter = `blur(${Math.min(8, Math.max(0, s - 12) / 9).toFixed(2)}px) brightness(${(1 - s / 220).toFixed(2)})`, r.style.pointerEvents = s < 15 ? "auto" : "none";
          });
          let e = (Math.round(-Comp_C.angle / 30) % 12 + 12) % 12 % o.length;
          if (e !== Comp_C.active) {
            Comp_C.active = e;
            let t = -100 * e / o.length;
            s.default.to(a("[data-reel-num]"), {
              yPercent: t,
              duration: .8,
              ease: "expo.out"
            }), s.default.to(a("[data-reel-title]"), {
              yPercent: t,
              duration: .8,
              ease: "expo.out",
              delay: .04
            }), s.default.to(a("[data-reel-meta]"), {
              yPercent: t,
              duration: .8,
              ease: "expo.out",
              delay: .08
            });
          }
        };
      d(), Comp_P(), window.addEventListener("resize", d);
      let Comp_X = (o.length - 1) * 30;
      return s.default.timeline({
        scrollTrigger: {
          trigger: e,
          start: "top top",
          end: () => `+=${2.6 * window.innerHeight}`,
          pin: !0,
          scrub: !!n || 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: !0
        }
      }).to(Comp_C, {
        angle: -Comp_X,
        ease: "none",
        onUpdate: Comp_P
      }, 0).to(a("[data-work-progress]"), {
        scaleX: 1,
        ease: "none"
      }, 0), n || s.default.fromTo(a("[data-cyl-in]"), {
        rotateX: -24,
        rotateY: 60,
        scale: .7,
        opacity: 0
      }, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        ease: "expo.out",
        duration: 2,
        scrollTrigger: {
          trigger: t,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      }), () => window.removeEventListener("resize", d);
    }), () => r.revert();
  }, {
    scope: e
  }), <section id="work" aria-labelledby="work-title" ref={e} data-thread-invert={!0} className="kx-work relative">{<style>{d}</img>}{<h2 id="work-title" className="sr-only">Selected work — video editing portfolio</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}{<Comp_X />}{<Comp_H />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}</section>;
}