// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = [{
    name: "Night drive — Munich",
    src: "https://videos.pexels.com/video-files/19023114/19023114-hd_1280_720_25fps.mp4"
  }, {
    name: "Shoreline — Aerial",
    src: "https://videos.pexels.com/video-files/9806390/9806390-hd_1280_720_50fps.mp4"
  }, {
    name: "Rush hour — Timelapse",
    src: "https://videos.pexels.com/video-files/16452704/16452704-hd_1280_720_25fps.mp4"
  }, {
    name: "Above the Alps",
    src: "https://videos.pexels.com/video-files/35827071/15191447_1280_720_30fps.mp4"
  }],
  o = "https://vimeo.com",
  n = "#002BBA",
  d = "#4B74FF",
  c = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-reel { font-family: 'Inter Tight', system-ui, sans-serif; background: #050A24; color: #fff; }
.kx-reel .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
@keyframes kx-reel-rec { 0%,100% { opacity: 1 } 50% { opacity: .2 } }
.kx-reel .kx-rec { animation: kx-reel-rec 1.2s steps(2, jump-none) infinite; }
.kx-reel .kx-btn { transition: background-color .5s, color .5s; }
.kx-reel .kx-btn:hover { background: #fff; color: ${n}; }
.kx-reel .kx-scan { background: repeating-linear-gradient(to bottom, rgba(255,255,255,.05) 0 1px, transparent 1px 3px); }
@media (prefers-reduced-motion: reduce) { .kx-reel * { animation: none !important; transition: none !important; } }
`;
export default function Section06_Marquee() {
  let e = React.useRef(null),
    [r, p] = React.useState(0),
    [x, h] = React.useState(!1);
  return React.useEffect(() => {
    let t = e.current,
      a = [...t.querySelectorAll("[data-clip]")],
      s = !1,
      i = new IntersectionObserver(([e]) => {
        s = e.isIntersecting, a.forEach((e, t) => {
          s && !x && t === r ? e.play().catch(() => {}) : e.pause();
        });
      });
    i.observe(t);
    let o = window.setInterval(() => {
      s && !x && p(e => (e + 1) % l.length);
    }, 3200);
    return () => {
      i.disconnect(), clearInterval(o);
    };
  }, [r, x]), React.useEffect(() => {
    let t = e.current;
    if ([...t.querySelectorAll("[data-clip]")].forEach((e, t) => {
      e.style.opacity = t === r ? "1" : "0", t !== r || x ? e.pause() : (e.currentTime = Math.min(2, (e.duration || 4) / 3), e.play().catch(() => {}));
    }), !typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) {
      let e = t.querySelectorAll("[data-glitch]");
      s.default.fromTo(e, {
        scaleX: 0,
        opacity: 1
      }, {
        scaleX: 1,
        opacity: 0,
        duration: .35,
        ease: "power3.out",
        stagger: .03,
        transformOrigin: () => Math.random() > .5 ? "left" : "right"
      }), s.default.fromTo(t.querySelectorAll("[data-clip-wrap]"), {
        scale: 1.06
      }, {
        scale: 1,
        duration: .6,
        ease: "expo.out"
      });
    }
  }, [r, x]), React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      r = s.default.matchMedia(),
      i = a("[data-reel-tc]"),
      l = 0,
      o = () => {
        if (++l % 2) return;
        let e = Math.floor(l / 2),
          t = `00:${String(Math.floor(e / 1500) % 60).padStart(2, "0")}:${String(Math.floor(e / 25) % 60).padStart(2, "0")}:${String(e % 25).padStart(2, "0")}`;
        i.forEach(e => e.textContent = t);
      };
    s.default.ticker.add(o);
    let n = a("[data-reel-cursor]")[0],
      d = a("[data-reel-frame]")[0],
      c = s.default.quickTo(n, "x", {
        duration: .5,
        ease: "power3.out"
      }),
      p = s.default.quickTo(n, "y", {
        duration: .5,
        ease: "power3.out"
      }),
      x = e => {
        let a = t.getBoundingClientRect();
        c(e.clientX - a.left), p(e.clientY - a.top);
      },
      h = () => s.default.to(n, {
        scale: 1,
        opacity: 1,
        duration: .5,
        ease: "expo.out"
      }),
      m = () => s.default.to(n, {
        scale: 0,
        opacity: 0,
        duration: .4,
        ease: "expo.out"
      });
    return d.addEventListener("pointermove", x), d.addEventListener("pointerenter", h), d.addEventListener("pointerleave", m), r.add("(min-width: 1024px)", () => {
      let e = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
        r = a("[data-reel-pin]")[0];
      if (e) {
        s.default.set(d, {
          clipPath: "inset(0px 0px 0px 0px round 0px)"
        }), s.default.set(a("[data-hud]"), {
          opacity: 1
        });
        return;
      }
      s.default.timeline({
        scrollTrigger: {
          trigger: r,
          start: "top top",
          end: () => `+=${1.8 * window.innerHeight}`,
          pin: !0,
          scrub: 1,
          invalidateOnRefresh: !0
        }
      }).fromTo(d, {
        clipPath: () => {
          let e = .38 * window.innerWidth,
            t = 9 * e / 16;
          return `inset(${(window.innerHeight - t) / 2}px ${(window.innerWidth - e) / 2}px ${(window.innerHeight - t) / 2}px ${(window.innerWidth - e) / 2}px round 14px)`;
        }
      }, {
        clipPath: "inset(0px 0px 0px 0px round 0px)",
        ease: "power2.inOut",
        duration: 1
      }, 0).fromTo(a("[data-clip-scale]"), {
        scale: 1.35
      }, {
        scale: 1,
        ease: "power2.inOut",
        duration: 1
      }, 0).fromTo(a("[data-word-l]"), {
        xPercent: 0
      }, {
        xPercent: -120,
        ease: "power2.in",
        duration: .8
      }, 0).fromTo(a("[data-word-r]"), {
        xPercent: 0
      }, {
        xPercent: 120,
        ease: "power2.in",
        duration: .8
      }, 0).fromTo(a("[data-reel-intro]"), {
        opacity: 1,
        y: 0
      }, {
        opacity: 0,
        y: -30,
        duration: .3
      }, 0).fromTo(a("[data-hud]"), {
        opacity: 0
      }, {
        opacity: 1,
        duration: .25
      }, .75).fromTo(a("[data-hud-line]"), {
        scaleX: 0
      }, {
        scaleX: 1,
        duration: .25
      }, .8).to({}, {
        duration: .35
      }), s.default.fromTo(a("[data-word-in]"), {
        yPercent: 100
      }, {
        yPercent: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });
    }), () => {
      s.default.ticker.remove(o), d.removeEventListener("pointermove", x), d.removeEventListener("pointerenter", h), d.removeEventListener("pointerleave", m), r.revert();
    };
  }, {
    scope: e
  }), <section id="showreel" aria-labelledby="showreel-title" ref={e} data-thread-invert={!0} className="kx-reel relative overflow-hidden">{<style>{c}</img>}{<h2 id="showreel-title" className="sr-only">Showreel 2026</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}{<div data-reel-pin={!0} className="relative h-[78vw] max-h-[100svh] min-h-[420px] w-full lg:h-screen lg:max-h-none">{<div className="pointer-events-none absolute inset-0 hidden items-center justify-between px-[3.16vw] lg:flex" aria-hidden={!0}>{<div className="overflow-hidden">{<span data-word-l={!0} className="block">{<span data-word-in={!0} className="kx-display block font-black uppercase leading-[0.8]" style={{
              fontSize: "11.5vw"
            }}>Show</span>}</span>}</div>}{<div className="overflow-hidden">{<span data-word-r={!0} className="block">{<span data-word-in={!0} className="kx-display block font-black uppercase leading-[0.8]" style={{
              fontSize: "11.5vw",
              color: d
            }}>Reel</span>}</span>}</div>}</div>}{<div data-reel-intro={!0} className="absolute left-[3.16vw] right-[3.16vw] top-[clamp(88px,10vh,130px)] hidden justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] lg:flex">{<p>{<span style={{
            color: d
          }}>(06)</span>} Showreel — 2026 cut</p>}{<p className="text-white/60">Scroll to open the frame</p>}</div>}{<button type="button" data-reel-frame={!0} onClick={() => h(e => !e)} className="absolute inset-0 block cursor-none overflow-hidden bg-black text-left" aria-label={x ? "Play showreel" : "Pause showreel"}>{<div data-clip-scale={!0} className="absolute inset-0">{<div data-clip-wrap={!0} className="absolute inset-0">{l.map((e, a) => <video data-clip={!0} src={e.src} muted={!0} loop={!0} playsInline={!0} preload={a < 2 ? "auto" : "metadata"} className="absolute inset-0 h-full w-full object-cover" style={{
              opacity: +(0 === a)
            }} />)}</div>}</div>}{<div className="kx-scan pointer-events-none absolute inset-0" />}{<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A24]/70 via-transparent to-[#050A24]/40" />}{[18, 41, 63, 77].map((e, a) => <span data-glitch={!0} className="pointer-events-none absolute left-0 h-[3.5%] w-full opacity-0" style={{
          top: `${e}%`,
          background: a % 2 ? n : d
        }} />)}{<div data-hud={!0} className="pointer-events-none absolute inset-0 p-5 opacity-100 lg:p-[2.4vw] lg:opacity-0">{["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"].map(e => <span className={`absolute h-6 w-6 border-white lg:h-9 lg:w-9 ${e}`} />)}{<div className="flex items-start justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] lg:text-[13px]">{<span>KINETIX — Showreel 2026</span>}{<span className="flex items-center gap-2">{<span className="kx-rec h-2 w-2 rounded-full bg-[#ff3b30]" />} Rec {<span data-reel-tc={!0} className="tabular-nums">00:00:00:00</span>}</span>}</div>}{<div className="absolute bottom-5 left-5 right-5 lg:bottom-[2.4vw] lg:left-[2.4vw] lg:right-[2.4vw]">{<span data-hud-line={!0} className="mb-4 block h-px w-full origin-left bg-white/40" />}{<div className="flex items-end justify-between gap-6">{<div>{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60">Shot {String(r + 1).padStart(2, "0")} / {String(l.length).padStart(2, "0")}</p>}{<p className="kx-display mt-1 text-[clamp(28px,4vw,84px)] font-black uppercase leading-[0.85]">{l[r].name}</p>}</div>}{<div className="pointer-events-auto hidden items-center gap-4 lg:flex">{<span className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60">01:32</span>}{<a href={o} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="kx-btn cursor-pointer rounded-full border-2 border-white px-5 py-2.5 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em]">Watch full reel ↗</a>}</div>}</div>}</div>}</div>}</button>}{<div data-reel-cursor={!0} className="pointer-events-none absolute left-0 top-0 z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-white text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.1em] text-[#050A24] opacity-0">{x ? "Play" : "Pause"}</div>}</div>}{<div className="px-5 py-10 lg:hidden">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span style={{
          color: d
        }}>(06)</span>} Showreel — 2026 cut</p>}{<a href={o} target="_blank" rel="noreferrer" className="kx-btn mt-5 inline-flex rounded-full border-2 border-white px-5 py-2.5 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em]">Watch full reel ↗</a>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}</section>;
}