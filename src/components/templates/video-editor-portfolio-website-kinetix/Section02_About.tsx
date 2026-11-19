// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
s.default.registerPlugin(r.ScrollTrigger, i.useGSAP);
let l = "Ethan",
  o = "Cole",
  n = "hello@kinetix.studio",
  d = [{
    value: 7,
    suffix: "+",
    a: "Years",
    Comp_B: "Editing"
  }, {
    value: 350,
    suffix: "+",
    a: "Projects",
    Comp_B: "Delivered"
  }, {
    value: 120,
    suffix: "M+",
    a: "Views",
    Comp_B: "Generated"
  }, {
    value: 60,
    suffix: "+",
    a: "Brands",
    Comp_B: "& Creators"
  }],
  c = ["I'm Ethan Cole — the editor behind KINETIX. I turn hours of raw footage into stories that hold attention: tight pacing, clean cuts, colour that feels intentional and sound that lands on the beat.", "From 15-second hooks to 20-minute documentaries, I edit for brands, creators and agencies who care about retention as much as looks. Every cut has a reason. Every frame earns its place."],
  p = [{
    short: "IG",
    label: "Instagram",
    href: "https://instagram.com"
  }, {
    short: "YT",
    label: "YouTube",
    href: "https://youtube.com"
  }, {
    short: "VM",
    label: "Vimeo",
    href: "https://vimeo.com"
  }, {
    short: "BE",
    label: "Behance",
    href: "https://behance.net"
  }, {
    short: "IN",
    label: "LinkedIn",
    href: "https://linkedin.com"
  }],
  x = ["Based in New York", "Working worldwide", "Booking Q1 2027"],
  h = "#002BBA",
  m = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
.kx-about { font-family: 'Inter Tight', system-ui, sans-serif; color: #0B0F2E; }
.kx-about .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-about .kx-mask { display: block; overflow: hidden; }
.kx-about .kx-mask > span { display: block; }
.kx-about .kx-social { transition: background-color .4s, color .4s, border-color .4s; }
.kx-about .kx-social:hover { background: ${h}; color: #fff; border-color: ${h}; }
.kx-about .kx-mail { transition: background-color .5s, color .5s; }
.kx-about .kx-mail:hover { background: ${h}; color: #fff; }
@keyframes kx-about-pulse { 0%,100% { opacity: 1 } 50% { opacity: .25 } }
.kx-about .kx-blink { animation: kx-about-pulse 1.4s steps(2, jump-none) infinite; }
@media (prefers-reduced-motion: reduce) { .kx-about * { animation: none !important; transition: none !important; } }
`,
  u = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_-";
function Comp_F(e, t, a = .9) {
  let r = {
    p: 0
  };
  return s.default.to(r, {
    p: 1,
    duration: a,
    ease: "power2.out",
    onUpdate: () => {
      let a = Math.floor(r.p * t.length);
      e.textContent = t.slice(0, a) + [...t.slice(a)].map(e => " " === e ? " " : u[Math.random() * u.length | 0]).join("");
    },
    onComplete: () => {
      e.textContent = t;
    }
  });
}
function Comp_G({
  src: e
}) {
  let r = React.useRef(null),
    i = React.useRef(null);
  return React.useEffect(() => {
    let t = r.current,
      a = i.current,
      l = a.getContext("2d"),
      o = new Image();
    o.crossOrigin = "anonymous", o.src = e;
    let n = null,
      d = 0,
      c = 0,
      p = 8,
      x = {
        x: -999,
        y: -999,
        r: 0
      },
      m = !1,
      u = 0,
      Comp_F = () => {
        let e = t.clientWidth,
          s = t.clientHeight,
          r = Math.min(2, window.devicePixelRatio || 1);
        a.width = e * r, a.height = s * r, l.setTransform(r, 0, 0, r, 0, 0), p = Math.max(6, Math.round(e / 56)), d = Math.ceil(e / p), c = Math.ceil(s / p);
        let i = document.createElement("canvas");
        i.width = d, i.height = c;
        let x = i.getContext("2d"),
          h = Math.max(d / o.naturalWidth, c / o.naturalHeight),
          m = o.naturalWidth * h,
          u = o.naturalHeight * h;
        x.translate(d, 0), x.scale(-1, 1), x.drawImage(o, (d - m) / 2, (c - u) / 2, m, u);
        try {
          let e = x.getImageData(0, 0, d, c).data;
          n = new Float32Array(d * c);
          for (let t = 0; t < d * c; t++) n[t] = (.299 * e[4 * t] + .587 * e[4 * t + 1] + .114 * e[4 * t + 2]) / 255;
        } catch {
          n = null;
        }
      },
      Comp_G = () => {
        u = requestAnimationFrame(Comp_G);
        let e = t.clientWidth,
          a = t.clientHeight;
        if (l.clearRect(0, 0, e, a), !n || x.r < 1) return;
        let s = x.r,
          r = Math.max(0, Math.floor((x.x - s) / p)),
          i = Math.min(d - 1, Math.ceil((x.x + s) / p)),
          o = Math.max(0, Math.floor((x.y - s) / p)),
          m = Math.min(c - 1, Math.ceil((x.y + s) / p));
        l.fillStyle = "rgba(255,255,255,0.92)", l.beginPath(), l.arc(x.x, x.y, s, 0, 2 * Math.PI), l.fill(), l.fillStyle = h;
        for (let e = o; e <= m; e++) for (let t = r; t <= i; t++) {
          let a = t * p + p / 2,
            r = e * p + p / 2;
          if (Math.hypot(a - x.x, r - x.y) > s - .5 * p) continue;
          let i = 1 - n[e * d + t],
            o = p / 2 * Math.pow(i, .8) * .95;
          o < .4 || (l.beginPath(), l.arc(a, r, o, 0, 2 * Math.PI), l.fill());
        }
      },
      Comp_V = () => {
        m || (m = !0, Comp_G()), s.default.to(x, {
          r: .32 * t.clientWidth,
          duration: .8,
          ease: "expo.out"
        });
      },
      Comp_B = e => {
        let a = t.getBoundingClientRect();
        s.default.to(x, {
          x: e.clientX - a.left,
          y: e.clientY - a.top,
          duration: .35,
          ease: "power3.out"
        });
      },
      w = () => s.default.to(x, {
        r: 0,
        duration: .6,
        ease: "expo.out",
        onComplete: () => {
          m = !1, cancelAnimationFrame(u), l.clearRect(0, 0, a.width, a.height);
        }
      });
    o.onload = Comp_F;
    let k = new ResizeObserver(() => o.complete && o.naturalWidth && Comp_F());
    return k.observe(t), t.addEventListener("pointerenter", Comp_V), t.addEventListener("pointermove", Comp_B), t.addEventListener("pointerleave", w), () => {
      cancelAnimationFrame(u), k.disconnect(), t.removeEventListener("pointerenter", Comp_V), t.removeEventListener("pointermove", Comp_B), t.removeEventListener("pointerleave", w);
    };
  }, [e]), <div ref={r} data-about-photo={!0} className="relative aspect-[4/5] w-full overflow-hidden bg-[#dfe5f7]">{<img decoding="async" src={e} alt={`${l} ${o}, video editor`} className="absolute inset-0 h-full w-full object-cover grayscale" style={{
      transform: "scaleX(-1)",
      objectPosition: "50% 30%"
    }} crossOrigin="anonymous" loading="lazy" draggable={!1} />}{<div className="absolute inset-0 bg-[#002BBA] mix-blend-screen opacity-40" />}{<canvas ref={i} className="absolute inset-0 h-full w-full" />}{["left-2 top-2 border-l-2 border-t-2", "right-2 top-2 border-r-2 border-t-2", "left-2 bottom-2 border-l-2 border-b-2", "right-2 bottom-2 border-r-2 border-b-2"].map(e => <span className={`absolute h-4 w-4 border-white ${e}`} />)}{<span className="absolute left-4 top-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-wider text-white">Portrait / 01</span>}{<span className="absolute bottom-4 right-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-wider text-white">Hover me</span>}</div>;
}
function Comp_V() {
  let [e, s] = React.useState(!1),
    r = React.useRef(null),
    i = async () => {
      try {
        await navigator.clipboard.writeText(n);
      } catch {}
      s(!0), r.current && Comp_F(r.current, "Copied to clipboard", .6), setTimeout(() => {
        s(!1), r.current && Comp_F(r.current, n, .6);
      }, 1800);
    };
  return <div data-about-card={!0} className="border border-[#0B0F2E]/15 bg-[#F4F6FC] p-5" style={{
    perspective: 900
  }}>{<div className="flex items-start justify-between gap-3">{<div>{<p className="kx-display text-[44px] font-extrabold uppercase leading-[0.85] tracking-[-0.01em]">{l} {<span className="text-[#002BBA]">{o}</span>}</p>}{<p className="mt-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0B0F2E]/60">Edit / Color / Motion</p>}</div>}{<span className="mt-1 border border-[#0B0F2E] px-1.5 py-0.5 text-[12px] lg:text-[13px] font-bold uppercase">ID-07</span>}</div>}{<div className="mt-4 flex gap-1.5">{p.map(e => <a href={e.href} target="_blank" rel="noreferrer" aria-label={e.label} className="kx-social grid h-8 w-8 place-items-center border border-[#0B0F2E]/25 text-[12px] lg:text-[13px] font-bold">{e.short}</a>)}</div>}{<ul className="mt-4 space-y-1 text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.02em]">{x.map((e, a) => <li className="flex items-center gap-2">{<span className={`h-[6px] w-[6px] rounded-full bg-[#002BBA] ${2 === a ? "kx-blink" : ""}`} />}{e}</li>)}</ul>}{<div className="relative mt-4 flex gap-3">{<div className="flex-1">{<Comp_G src="https://images.unsplash.com/photo-1763536529823-953ff472bf35?w=1000&q=80&auto=format" />}</div>}{<span className="kx-display self-end whitespace-nowrap text-[14px] lg:text-[15px] font-bold uppercase tracking-[0.12em] [writing-mode:vertical-rl]">{<span className="text-[#002BBA]">07 years</span>} / editing</span>}</div>}{<button type="button" onClick={i} className="kx-mail mt-4 flex w-full items-center justify-between border border-[#0B0F2E] px-4 py-3 text-left text-[14px] lg:text-[15px] font-semibold" aria-live="polite">{<span ref={r}>{n}</span>}{<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{e ? <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2" /> : <path d="M8 8h11v11H8zM5 16V5h11" stroke="currentColor" strokeWidth="1.8" />}</svg>}</button>}</div>;
}
function Comp_B() {
  return <svg viewBox="0 0 820 60" className="block h-auto w-full" fill="none" aria-hidden={!0}>{<path data-scribble={!0} d="M6 38 C 120 18, 260 30, 380 24 S 640 12, 812 22 M60 50 C 220 40, 420 44, 640 34" stroke={h} strokeWidth="7" strokeLinecap="round" />}</svg>;
}
export default function Section02_About() {
  let e = React.useRef(null);
  return React.useEffect(() => {
    let t = e.current,
      a = s.default.utils.selector(t),
      i = s.default.matchMedia();
    return i.add("(prefers-reduced-motion: no-preference)", () => {
      a("[data-scramble]").forEach(e => {
        let t = e.dataset.scramble || e.textContent || "";
        r.ScrollTrigger.create({
          trigger: e,
          start: "top 90%",
          onEnter: () => Comp_F(e, t),
          onEnterBack: () => Comp_F(e, t)
        });
      }), s.default.fromTo(a("[data-line]"), {
        yPercent: 110
      }, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: .12,
        scrollTrigger: {
          trigger: a("[data-statement]")[0],
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }), t.querySelectorAll("[data-scribble]").forEach(e => {
        let t = e.getTotalLength();
        s.default.fromTo(e, {
          strokeDasharray: t,
          strokeDashoffset: t
        }, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: e,
            start: "top 85%",
            end: "top 45%",
            scrub: 1
          }
        });
      }), a("[data-rise]").forEach(e => {
        s.default.fromTo(e, {
          y: 60,
          opacity: 0,
          filter: "blur(10px)"
        }, {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: e,
            start: "top 88%",
            toggleActions: "play none none reverse"
          }
        });
      }), a("[data-count]").forEach(e => {
        let t = Number(e.dataset.count),
          a = {
            Comp_V: 0
          },
          i = () => s.default.fromTo(a, {
            Comp_V: 0
          }, {
            Comp_V: t,
            duration: 2,
            ease: "expo.out",
            onUpdate: () => {
              e.textContent = String(Math.round(a.Comp_V));
            }
          });
        r.ScrollTrigger.create({
          trigger: e,
          start: "top 90%",
          onEnter: i,
          onEnterBack: i
        });
      }), s.default.fromTo(a("[data-stat]"), {
        y: 40,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        stagger: .1,
        scrollTrigger: {
          trigger: a("[data-stats]")[0],
          start: "top 88%",
          toggleActions: "play none none reverse"
        }
      }), s.default.fromTo(a("[data-stat-line]"), {
        scaleX: 0
      }, {
        scaleX: 1,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "expo.inOut",
        stagger: .1,
        scrollTrigger: {
          trigger: a("[data-stats]")[0],
          start: "top 88%",
          toggleActions: "play none none reverse"
        }
      });
    }), i.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      let e = a("[data-about-card]")[0];
      s.default.fromTo(e, {
        rotateY: -32,
        x: 80,
        opacity: 0
      }, {
        rotateY: 0,
        x: 0,
        opacity: 1,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });
      let i = s.default.quickTo(e, "rotateZ", {
          duration: .8,
          ease: "power3.out"
        }),
        l = s.default.quickTo(e, "rotateX", {
          duration: .8,
          ease: "power3.out"
        });
      r.ScrollTrigger.create({
        trigger: t,
        start: "top bottom",
        end: "bottom top",
        onUpdate: e => {
          let t = s.default.utils.clamp(-1, 1, e.getVelocity() / 2500);
          i(2.2 * t), l(-(8 * t));
        }
      }), s.default.fromTo(a("[data-about-photo]"), {
        clipPath: "inset(0 0 100% 0)"
      }, {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.4,
        ease: "expo.inOut",
        delay: .3,
        scrollTrigger: {
          trigger: t,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      });
    }), () => i.revert();
  }, {
    scope: e
  }), <section id="about" aria-labelledby="about-title" ref={e} className="kx-about relative overflow-hidden bg-white px-5 py-24 lg:px-[3.16vw] lg:py-[9vw]">{<style>{m}</img>}{<h2 id="about-title" className="sr-only">About Ethan Cole — freelance video editor in New York</h2>}{<div className="relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-[3vw]">{<div className="lg:col-span-8">{<div className="flex items-center gap-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="relative inline-flex items-center gap-3">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.6vw] top-1/2 hidden h-px w-px lg:block" />}{<span className="text-[#002BBA]">(02)</span>}{<span data-scramble="About me">About me</span>}</span>}{<span className="h-px w-16 bg-[#0B0F2E]/30" />}{<span className="text-[#0B0F2E]/50">Est. 2019</span>}</div>}{<p aria-hidden="true" data-statement={!0} className="kx-display mt-8 font-black uppercase leading-[0.86] tracking-[-0.01em] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Cut it clean,</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">then make it move…</span>}</span>}</p>}{<div className="relative mt-2 w-[min(100%,52vw)]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.6vw] top-0 hidden h-px w-px lg:block" />}{<Comp_B />}</div>}{<p data-rise={!0} className="mt-8 max-w-[640px] text-[14px] lg:text-[15px] font-semibold uppercase leading-[1.25] tracking-[0.02em] text-[#0B0F2E]/55">Freelance video editor since 2019 — the source footage is yours, the rhythm is mine.</p>}{<div data-stats={!0} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-[5vw] lg:grid-cols-4">{d.map((e, a) => <div className="relative" {...2 === a ? {
            "data-thread": "ring",
            "data-thread-pad": "22"
          } : {}}>{<div data-stat={!0}>{<span data-stat-line={!0} className="mb-4 block h-px w-full bg-[#0B0F2E]/20" />}{<p className="kx-display flex items-start font-black leading-[0.8] text-[#002BBA]" style={{
                fontSize: "clamp(64px, 6.2vw, 132px)"
              }}>{<span data-count={e.value}>{e.value}</span>}{<span className="text-[0.5em] leading-[1]">{e.suffix}</span>}</p>}{<p className="mt-3 text-[12px] lg:text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.06em]">{e.a}{<br />}{<span className="text-[#0B0F2E]/50">{e.Comp_B}</span>}</p>}</div>}</div>)}</div>}{<div className="relative mt-14 grid gap-6 text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] leading-[1.55] text-[#0B0F2E]/80 lg:mt-[5vw] lg:grid-cols-2 lg:gap-[2.4vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2vw] left-1/2 hidden h-px w-px lg:block" />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -bottom-[3vw] left-1/2 hidden h-px w-px lg:block" />}{c.map(e => <p data-rise={!0}>{e}</p>)}</div>}</div>}{<aside className="lg:col-span-4 lg:col-start-9">{<div className="lg:sticky lg:top-[110px]">{<Comp_V />}</div>}</aside>}</div>}</section>;
}