## Add Template: Video Editor Portfolio Website Kinetix

### File 1 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function o(e) {
    if (window.__kxLoaded) return e(), () => {};
    let t = () => e();
    return window.addEventListener("kx:loaded", t, {
      once: !0
    }), () => window.removeEventListener("kx:loaded", t);
  }
  s.default.registerPlugin(r.ScrollTrigger, l.useGSAP);
  let a = "KINETIX",
    h = "New York, USA",
    c = [{
      label: "Home",
      href: "#home"
    }, {
      label: "About me",
      href: "#about"
    }, {
      label: "Work",
      href: "#work",
      count: "07"
    }, {
      label: "Contact",
      href: "#contact"
    }],
    d = [{
      label: "Home",
      href: "#home",
      no: "01"
    }, {
      label: "About",
      href: "#about",
      no: "02"
    }, {
      label: "Work",
      href: "#work",
      no: "03"
    }, {
      label: "Services",
      href: "#services",
      no: "04"
    }, {
      label: "Process",
      href: "#process",
      no: "05"
    }, {
      label: "Showreel",
      href: "#showreel",
      no: "06"
    }, {
      label: "Contact",
      href: "#contact",
      no: "07"
    }];
  function p(e) {
    let t = window.__kxLenis;
    t ? t.scrollTo(e, {
      duration: 1.6
    }) : document.querySelector(e)?.scrollIntoView({
      behavior: "smooth"
    });
  }
  function u(e) {
    let t = window.__kxLenis;
    t && (e ? t.start() : t.stop());
  }
  let m = [{
      label: "Instagram",
      href: "https://instagram.com"
    }, {
      label: "Vimeo",
      href: "https://vimeo.com"
    }, {
      label: "YouTube",
      href: "https://youtube.com"
    }, {
      label: "Behance",
      href: "https://behance.net"
    }],
    x = "hello@kinetix.studio",
    f = `
/* fonts are imported in the hero CSS below */
.kx-nav { font-family: 'Inter Tight', system-ui, sans-serif; }
.kx-nav .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }

/* rolling label: text slides up, copy comes from below */
.kx-hero .kx-roll { position: relative; display: inline-flex; overflow: hidden; vertical-align: top; }
.kx-hero .kx-roll > span { display: block; transition: transform .6s cubic-bezier(.76,0,.24,1); }
.kx-hero .kx-roll > span + span { position: absolute; inset: 0; transform: translateY(105%); }
.kx-hero .kx-link:hover .kx-roll > span:first-child { transform: translateY(-105%); }
.kx-hero .kx-link:hover .kx-roll > span + span { transform: translateY(0); }

/* hamburger lines */
.kx-hero .kx-burger span { display:block; height:2px; background: currentColor; border-radius: 2px;
  transition: transform .6s cubic-bezier(.76,0,.24,1), width .6s cubic-bezier(.76,0,.24,1), opacity .3s; }
.kx-hero .kx-burger:hover span:nth-child(2) { width: 100% !important; }
.kx-hero .kx-burger:hover span:nth-child(3) { width: 60% !important; }
.kx-hero .kx-burger.is-open span:nth-child(1) { transform: translateY(8px) rotate(45deg); width:100% !important; }
.kx-hero .kx-burger.is-open span:nth-child(2) { opacity: 0; }
.kx-hero .kx-burger.is-open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); width:100% !important; }

/* full-screen menu links */
.kx-hero .kx-menu-link .kx-menu-word { transition: transform .7s cubic-bezier(.16,1,.3,1), color .4s; }
.kx-hero .kx-menu-link:hover .kx-menu-word { transform: translateX(28px) skewX(-6deg); color: #fff; }
.kx-hero .kx-menu-link .kx-menu-arrow { transition: transform .7s cubic-bezier(.16,1,.3,1), opacity .4s; opacity: 0; transform: translateX(-24px) rotate(0deg); }
.kx-hero .kx-menu-link:hover .kx-menu-arrow { opacity: 1; transform: translateX(0) rotate(-45deg); }
.kx-hero .kx-menu-list:hover .kx-menu-link:not(:hover) .kx-menu-word { color: rgba(255,255,255,.35); }

@media (prefers-reduced-motion: reduce) {
  .kx-nav *, .kx-nav *::before, .kx-nav *::after { transition-duration: 0s !important; animation-duration: 0s !important; }
}
`;
  function v({
    children: e
  }) {
    return <span className="kx-roll">{<span>{e}</span>}{<span aria-hidden={!0}>{e}</span>}</span>;
  }
  function g() {
    let e = useRef(null),
      r = useRef(null),
      n = useRef(null),
      g = useRef([]),
      [w, y] = useState(0),
      [b, k] = useState(!1),
      C = useRef(null);
    useGSAP(() => {
      let e = s.default.matchMedia();
      e.add({
        reduce: "(prefers-reduced-motion: reduce)",
        ok: "(prefers-reduced-motion: no-preference)"
      }, e => {
        let {
          reduce: t
        } = e.conditions;
        t || (s.default.set("[data-nav-item]", {
          yPercent: -120,
          opacity: 0
        }), o(() => s.default.to("[data-nav-item]", {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger: .08,
          delay: .5
        })));
      });
      let t = window.scrollY,
        i = () => {
          let e = window.scrollY;
          if (!r.current) return;
          let i = e > t && e > 120;
          s.default.to(r.current, {
            yPercent: i ? -110 : 0,
            duration: .6,
            ease: "power3.out",
            overwrite: "auto"
          }), t = e;
        };
      window.addEventListener("scroll", i, {
        passive: !0
      });
      let l = s.default.timeline({
        paused: !0,
        defaults: {
          ease: "expo.inOut"
        }
      });
      return l.set("[data-menu]", {
        visibility: "visible"
      }).fromTo("[data-menu]", {
        clipPath: "circle(0% at calc(100% - 64px) 44px)"
      }, {
        clipPath: "circle(150% at calc(100% - 64px) 44px)",
        duration: 1.1
      }).from("[data-menu-word]", {
        yPercent: 110,
        rotate: 4,
        duration: 1,
        ease: "expo.out",
        stagger: .06
      }, "-=0.55").from("[data-menu-no]", {
        opacity: 0,
        x: -10,
        duration: .6,
        stagger: .06,
        ease: "power2.out"
      }, "<0.1").from("[data-menu-meta]", {
        yPercent: 100,
        opacity: 0,
        duration: .8,
        stagger: .05,
        ease: "expo.out"
      }, "<0.2"), C.current = l, () => {
        window.removeEventListener("scroll", i), e.revert();
      };
    }, {
      scope: e
    }), useEffect(() => {
      let e = C.current;
      if (!e) return;
      b ? (e.timeScale(1).play(), u(!1), document.documentElement.style.overflow = "hidden") : (e.timeScale(1.6).reverse(), u(!0), document.documentElement.style.overflow = "");
      let t = e => "Escape" === e.key && k(!1);
      return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
    }, [b]);
    let S = e => {
      let t = g.current[e],
        i = n.current;
      if (!t || !i || !t.parentElement) return;
      let r = t.offsetLeft - 8;
      s.default.to(i, {
        x: r,
        duration: .7,
        ease: "expo.out"
      });
    };
    return useEffect(() => {
      let e = setTimeout(() => S(w), 50),
        t = () => S(w);
      return window.addEventListener("resize", t), document.fonts?.ready.then(() => S(w)), () => {
        clearTimeout(e), window.removeEventListener("resize", t);
      };
    }, [w]), <div ref={e} className="kx-nav">{<style>{f}</style>}{<header ref={r} className={`fixed inset-x-0 top-0 z-50 text-white transition-[mix-blend-mode] ${b ? "" : "mix-blend-difference"}`} style={{
        height: "clamp(64px, 4.63vw, 96px)"
      }}>{<div className="relative mx-auto flex h-full items-center justify-between px-5 lg:px-[3.16vw]">{<a href="#home" onClick={e => {
            e.preventDefault(), p("#home");
          }} aria-label={`${a} home`} className="overflow-hidden">{<span data-nav-item={!0} className="kx-display inline-flex items-start font-extrabold uppercase leading-none tracking-[0.01em]" style={{
              fontSize: "clamp(28px, 1.9vw, 40px)"
            }}>{a}{<span className="ml-[2px] mt-[0.08em] text-[0.38em] font-bold">TM</span>}</span>}</a>}{<div className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 overflow-hidden lg:block">{<p data-nav-item={!0} className="whitespace-nowrap" style={{
              fontSize: "clamp(14px, 0.86vw, 18px)"
            }}>{<span className="opacity-60">Based in: </span>}{h}</p>}</div>}{<div className="flex items-center gap-[clamp(18px,1.45vw,32px)]">{<nav className="relative hidden items-center gap-[clamp(18px,1.45vw,30px)] lg:flex" aria-label="Primary">{<span ref={n} aria-hidden={!0} className="absolute left-0 top-1/2 h-[4px] w-[4px] -translate-y-1/2 rounded-full bg-white" />}{c.map((e, i) => <span className="overflow-hidden">{<a ref={e => g.current[i] = e} href={e.href} data-nav-item={!0} onMouseEnter={() => S(i)} onMouseLeave={() => S(w)} onClick={t => {
                  t.preventDefault(), y(i), p(e.href);
                }} className="kx-link inline-flex items-start whitespace-nowrap font-medium" style={{
                  fontSize: "clamp(14px, 0.86vw, 18px)"
                }}>{<v>{e.label}</v>}{e.count && <sup className="ml-[3px] mt-[0.1em] text-[0.62em] font-normal">({e.count})</sup>}</a>}</span>)}</nav>}{<span className="overflow-hidden">{<button data-nav-item={!0} type="button" aria-label={b ? "Close menu" : "Open menu"} aria-expanded={b} onClick={() => k(e => !e)} className={`kx-burger flex w-[34px] flex-col gap-[6px] py-2 ${b ? "is-open" : ""}`}>{<span style={{
                  width: "100%"
                }} />}{<span style={{
                  width: "62%"
                }} />}{<span style={{
                  width: "100%"
                }} />}</button>}</span>}</div>}</div>}</header>}{<div data-menu={!0} className="fixed inset-0 z-40 flex flex-col justify-between overflow-hidden bg-[#002BBA] px-5 pb-8 pt-28 text-white lg:px-[3.16vw] lg:pb-[3vw] lg:pt-[8vw]" style={{
        visibility: "hidden",
        clipPath: "circle(0% at calc(100% - 64px) 44px)"
      }} aria-hidden={!b}>{<div aria-hidden={!0} className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{
          backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "8.33vw 8.33vw"
        }} />}{<ul className="kx-menu-list relative flex flex-col">{d.map(e => <li className="overflow-hidden border-b border-white/15">{<a href={e.href} onClick={t => {
              t.preventDefault(), k(!1), setTimeout(() => p(e.href), 450);
            }} className="kx-menu-link flex items-center gap-4 py-1 lg:gap-8">{<span data-menu-no={!0} className="w-8 text-xs font-medium text-white/60 lg:w-14 lg:text-base">({e.no})</span>}{<span data-menu-word={!0} className="block">{<span className="kx-display kx-menu-word block font-black uppercase leading-[0.9]" style={{
                  fontSize: "clamp(42px, min(6vw, 9.6vh), 140px)"
                }}>{e.label}</span>}</span>}{<svg className="kx-menu-arrow ml-auto h-8 w-8 lg:h-16 lg:w-16" viewBox="0 0 24 24" fill="none" aria-hidden={!0}>{<path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" />}</svg>}</a>}</li>)}</ul>}{<div className="relative mt-10 flex flex-col gap-6 text-sm lg:flex-row lg:items-end lg:justify-between lg:text-base">{<div className="overflow-hidden">{<a data-menu-meta={!0} href={`mailto:${x}`} className="kx-link inline-block text-lg font-medium lg:text-2xl">{<v>{x}</v>}</a>}</div>}{<ul className="flex flex-wrap gap-x-6 gap-y-2">{m.map(e => <li className="overflow-hidden">{<a data-menu-meta={!0} href={e.href} target="_blank" rel="noreferrer" className="kx-link inline-block uppercase tracking-wide">{<v>{e.label}</v>}</a>}</li>)}</ul>}{<div className="overflow-hidden">{<p data-menu-meta={!0} className="text-white/60">Based in: {<span className="text-white">{h}</span>}</p>}</div>}</div>}</div>}</div>;
  }
  let w = "#002BBA";
  function y() {
    let e = useRef(null);
    return useEffect(() => {
      let t = e.current;
      if (!t) return;
      let i = "http://www.w3.org/2000/svg",
        l = window.matchMedia("(min-width: 1024px)"),
        n = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        a = t.querySelector("[data-thread-main]"),
        h = t.querySelector("[data-thread-inv]"),
        c = t.querySelector("clipPath"),
        d = t.querySelector("[data-thread-head]"),
        p = t.querySelector("[data-thread-origin]"),
        u = [],
        m = 0,
        x = [],
        f = [],
        v = {
          len: 0
        },
        g = !1,
        w = null,
        y = () => {
          let e = v.len;
          for (let t of u) {
            let i = Math.max(0, Math.min(t.len, e - t.start)),
              s = `${t.len - i}`;
            t.a.style.strokeDashoffset = s, t.b.style.strokeDashoffset = s;
          }
          let t = g && e > 1;
          if (d.style.opacity = t ? "1" : "0", p.style.opacity = g ? "1" : "0", !t) return;
          let i = u.find(t => e <= t.start + t.len) || u[u.length - 1];
          if (!i) return;
          let s = i.a.getPointAtLength(Math.max(.01, Math.min(i.len, e - i.start)));
          d.setAttribute("transform", `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`);
        },
        b = () => {
          let e = document.documentElement.scrollHeight - window.innerHeight;
          if (window.scrollY >= e - 4) return m;
          let t = window.scrollY + .7 * window.innerHeight,
            i = 0,
            s = x.length - 1;
          if (s < 0) return 0;
          if (x[s] <= t) return m;
          for (; i < s;) {
            let e = i + s >> 1;
            x[e] > t ? s = e : i = e + 1;
          }
          return Math.min(m, f[i] ?? m);
        },
        k = (e = !1) => {
          if (!g) return;
          let t = b();
          w?.kill(), e || n ? (v.len = t, y()) : w = s.default.to(v, {
            len: t,
            duration: .6,
            ease: "power3.out",
            onUpdate: y
          });
        },
        C = () => {
          let e, s;
          if (!l.matches) {
            t.style.display = "none";
            return;
          }
          t.style.display = "", t.style.height = "0px";
          let r = document.documentElement.scrollHeight,
            n = document.documentElement.clientWidth;
          t.setAttribute("viewBox", `0 0 ${n} ${r}`), t.style.width = `${n}px`, t.style.height = `${r}px`;
          let o = (e = [], s = !1, document.querySelectorAll("[data-thread]").forEach(t => {
              if (!t.getClientRects().length) return;
              let i = t.getBoundingClientRect(),
                r = i.left + window.scrollX,
                l = i.top + window.scrollY,
                n = t.dataset.thread || "",
                o = t => {
                  e.push({
                    ...t,
                    move: s
                  }), s = !1;
                };
              if ("ring" === n) {
                let s = Number(t.dataset.threadPad ?? 18),
                  n = r - s,
                  a = r + i.width + s,
                  h = l - s,
                  c = l + i.height + s,
                  d = (n + a) / 2,
                  p = Math.min(28, (c - h) / 2);
                o({
                  x: d,
                  y: h
                }), e.push({
                  x: a - p,
                  y: h
                }, {
                  x: a,
                  y: h + p
                }, {
                  x: a,
                  y: c - p
                }, {
                  x: a - p,
                  y: c
                }, {
                  x: n + p,
                  y: c
                }, {
                  x: n,
                  y: c - p
                }, {
                  x: n,
                  y: h + p
                }, {
                  x: n + p,
                  y: h - 4
                }), t.hasAttribute("data-thread-end") ? e.push({
                  x: d + 10,
                  y: h - 5
                }) : e.push({
                  x: a - p + 6,
                  y: h - 6
                }, {
                  x: a + 8,
                  y: (h + c) / 2
                }, {
                  x: a + 4,
                  y: c + 26
                });
              } else if ("circle" === n) {
                let s = Number(t.dataset.threadPad ?? 18),
                  n = r + i.width / 2,
                  a = l + i.height / 2,
                  h = i.width / 2 + s,
                  c = i.height / 2 + s;
                for (let t = -90, i = 0; t <= 300; t += 30, i++) {
                  let s = t * Math.PI / 180,
                    r = 1 + t / 390 * .12,
                    l = {
                      x: n + Math.cos(s) * h * r,
                      y: a + Math.sin(s) * c * r
                    };
                  0 === i ? o(l) : e.push(l);
                }
                e.push({
                  x: n + .7 * h,
                  y: a + 1.5 * c
                });
              } else if ("loop" === n) {
                let s = Number(t.dataset.threadR ?? 26),
                  n = r + i.width * Number(t.dataset.threadX ?? .5),
                  a = l + i.height * Number(t.dataset.threadY ?? .5);
                o({
                  x: n,
                  y: a - s
                }), e.push({
                  x: n + s,
                  y: a
                }, {
                  x: n,
                  y: a + s
                }, {
                  x: n - s,
                  y: a
                }, {
                  x: n + .15 * s,
                  y: a - .8 * s
                }, {
                  x: n + .5 * s,
                  y: a + 1.6 * s
                });
              } else o({
                x: r + i.width * Number(t.dataset.threadX ?? .5),
                y: l + i.height * Number(t.dataset.threadY ?? .5)
              });
              t.hasAttribute("data-thread-break") && (s = !0);
            }), e),
            d = function (e) {
              let t = [];
              e.forEach((e, i) => {
                0 === i || e.move ? t.push([e]) : t[t.length - 1].push(e);
              });
              let i = [],
                s = e => e.toFixed(1);
              for (let e of t) {
                if (e.length < 2) continue;
                let t = "",
                  r = 0;
                for (let l = 0; l < e.length - 1; l++) {
                  let n = e[l - 1] || e[l],
                    o = e[l],
                    a = e[l + 1],
                    h = e[l + 2] || a;
                  0 === r && (t = `M${s(o.x)} ${s(o.y)}`), t += ` C${s(o.x + (a.x - n.x) / 6)} ${s(o.y + (a.y - n.y) / 6)} ${s(a.x - (h.x - o.x) / 6)} ${s(a.y - (h.y - o.y) / 6)} ${s(a.x)} ${s(a.y)}`, 6 == ++r && (i.push(t), r = 0);
                }
                r && i.push(t);
              }
              return i;
            }(o);
          for (let e of (a.innerHTML = "", h.innerHTML = "", u = [], m = 0, d)) {
            let t = document.createElementNS(i, "path");
            t.setAttribute("d", e), a.appendChild(t);
            let s = document.createElementNS(i, "path");
            s.setAttribute("d", e), h.appendChild(s);
            let r = t.getTotalLength();
            t.style.strokeDasharray = `${r} ${r}`, s.style.strokeDasharray = `${r} ${r}`, u.push({
              a: t,
              b: s,
              start: m,
              len: r
            }), m += r;
          }
          o[0] && (p.setAttribute("cx", `${o[0].x}`), p.setAttribute("cy", `${o[0].y}`)), x = [], f = [];
          let w = -1 / 0;
          for (let e of u) for (let t = 0; t < e.len; t += 6) w = Math.max(w, e.a.getPointAtLength(t).y), x.push(w), f.push(e.start + t);
          c.innerHTML = "", document.querySelectorAll("[data-thread-invert]").forEach(e => {
            if (!e.getClientRects().length) return;
            let t = e.getBoundingClientRect(),
              s = document.createElementNS(i, "rect");
            s.setAttribute("x", `${t.left + window.scrollX}`), s.setAttribute("y", `${t.top + window.scrollY}`), s.setAttribute("width", `${t.width}`), s.setAttribute("height", `${t.height}`), c.appendChild(s);
          }), g && (v.len = Math.min(v.len, m)), y(), k(!0);
        },
        S = () => k(),
        j = () => C();
      r.ScrollTrigger.addEventListener("refresh", j), window.addEventListener("scroll", S, {
        passive: !0
      }), l.addEventListener("change", C);
      let N = 0,
        E = new ResizeObserver(() => {
          cancelAnimationFrame(N), N = requestAnimationFrame(() => r.ScrollTrigger.refresh());
        });
      E.observe(document.body), document.fonts?.ready.then(() => r.ScrollTrigger.refresh());
      let T = setTimeout(C, 300),
        L = o(() => {
          g = !0, v.len = 0, y(), w?.kill(), w = s.default.to(v, {
            len: b(),
            duration: 2.2 * !n,
            ease: "power2.inOut",
            delay: .4,
            onUpdate: y
          });
        });
      return () => {
        L(), clearTimeout(T), cancelAnimationFrame(N), E.disconnect(), w?.kill(), r.ScrollTrigger.removeEventListener("refresh", j), window.removeEventListener("scroll", S), l.removeEventListener("change", C);
      };
    }, []), <svg ref={e} className="pointer-events-none absolute left-0 top-0 z-30 hidden overflow-visible lg:block" aria-hidden={!0}>{<defs>{<clipPath id="kx-thread-invert" />}</defs>}{<g data-thread-main={!0} fill="none" stroke={w} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />}{<g data-thread-inv={!0} fill="none" stroke="#ffffff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" clipPath="url(#kx-thread-invert)" />}{<circle data-thread-origin={!0} r={5} fill={w} style={{
        opacity: 0
      }} />}{<g data-thread-head={!0} style={{
        opacity: 0
      }}>{<circle className="kx-thread-ring" r={12} fill="none" stroke={w} strokeWidth={1.5} />}{<circle r={4.6} fill={w} stroke="#fff" strokeWidth={1.5} />}</g>}</svg>;
  }
  let b = "Loading the edit — KINETIX™ portfolio 2026";
  function k() {
    let e = useRef(null),
      [r, l] = useState(!1);
    return (useEffect(() => {
      let t = e.current,
        i = document.documentElement;
      i.style.overflow = "hidden", window.scrollTo(0, 0);
      let r = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        n = t.querySelector("[data-sig]"),
        o = t.querySelector("[data-typed]"),
        a = t.querySelector("[data-count]"),
        h = n.getTotalLength();
      n.style.strokeDasharray = `${h} ${h}`, n.style.strokeDashoffset = `${h}`;
      let c = () => {
        i.style.overflow = "", window.__kxLoaded = !0, window.dispatchEvent(new Event("kx:loaded"));
      };
      if (r) {
        n.style.strokeDashoffset = "0", t.querySelector("[data-sig-dot]").setAttribute("r", "34"), o.textContent = b, a.textContent = "100";
        let e = setTimeout(() => {
          l(!0), c();
        }, 400);
        return () => clearTimeout(e);
      }
      let d = {
          c: 0,
          t: 0
        },
        p = s.default.timeline();
      return p.to(n, {
        strokeDashoffset: 0,
        duration: 2.7,
        ease: "power1.inOut"
      }, .15).to(t.querySelector("[data-sig-dot]"), {
        attr: {
          r: 34
        },
        duration: .5,
        ease: "back.out(3)"
      }, 2.8).to(d, {
        t: b.length,
        duration: 1.8,
        ease: "none",
        onUpdate: () => o.textContent = b.slice(0, Math.round(d.t))
      }, .35).to(d, {
        c: 100,
        duration: 3.1,
        ease: "power2.inOut",
        onUpdate: () => a.textContent = String(Math.round(d.c)).padStart(3, "0")
      }, 0).to(t.querySelectorAll("[data-loader-fade]"), {
        opacity: 0,
        y: -24,
        duration: .6,
        ease: "power3.in",
        stagger: .05
      }, 3.5).to(t, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.1,
        ease: "expo.inOut"
      }, 3.75).add(() => c(), 4.2).add(() => l(!0)), () => {
        p.kill(), i.style.overflow = "";
      };
    }, []), r) ? null : <div ref={e} className="fixed inset-0 z-[100] flex flex-col bg-[#050A24] text-white" style={{
      clipPath: "inset(0 0 0% 0)"
    }} aria-label="Loading" role="status">{<div data-loader-fade={!0} className="flex items-center justify-between px-5 pt-6 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60 lg:px-[3.16vw] lg:pt-[3vh]">{<span>KINETIX™</span>}{<span>Video editor — New York</span>}</div>}{<div data-loader-fade={!0} className="relative flex flex-1 items-center">{<svg viewBox="-1300 -1150 7600 1450" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full overflow-visible" aria-label="Ethan Cole">{<path data-sig={!0} d="M-2600 -260 C-2450 -260 -1983 -260 -1700 -262 C-1417 -264 -1250 -235 -900 -270 C-550 -305 -67 -413 400 -470 C867 -527 1550 -602 1900 -610 C2250 -618 2517 -567 2500 -520 C2483 -473 2167 -382 1800 -330 C1433 -278 717 -232 300 -210 C-117 -188 -475 -188 -700 -200 C-925 -212 -1050 -243 -1050 -280 C-1050 -317 -1006 -343 -700 -420 C-394 -497 491 -682 789 -743 C1087 -804 1039 -776 1089 -783 M1089 -783 C1086 -766 1083 -662 1071 -680 C1060 -699 1044 -846 1018 -894 C992 -942 958 -959 918 -969 C878 -979 823 -975 778 -953 C732 -931 673 -879 646 -838 C620 -798 621 -754 620 -710 C618 -667 628 -612 637 -578 C646 -543 662 -526 673 -502 C685 -478 689 -448 707 -433 C726 -418 768 -410 783 -413 C798 -417 804 -445 798 -455 C792 -465 780 -470 747 -473 C714 -475 667 -474 601 -467 C535 -461 430 -462 351 -433 C272 -404 182 -341 128 -293 C75 -245 43 -191 32 -144 C21 -98 33 -48 63 -13 C93 23 154 55 213 68 C271 81 338 70 413 64 C489 57 587 49 665 30 C743 11 815 -21 881 -51 C946 -81 1015 -121 1059 -153 C1103 -185 1127 -222 1145 -243 C1162 -264 1158 -261 1163 -277 C1167 -293 1171 -330 1173 -340 M812 -183 C822 -190 855 -211 873 -224 C890 -237 897 -242 917 -261 C936 -280 962 -304 992 -337 C1022 -370 1070 -428 1095 -457 C1120 -486 1140 -500 1142 -510 C1145 -520 1159 -577 1110 -517 C1060 -457 895 -226 845 -151 C795 -76 812 -88 808 -66 C804 -45 807 -28 822 -22 C838 -16 870 -14 903 -28 C935 -43 984 -84 1017 -110 C1051 -136 1088 -171 1102 -183 M938 -346 L1145 -356 M1056 -183 C1085 -205 1158 -265 1233 -315 C1308 -365 1437 -434 1505 -482 C1572 -530 1609 -568 1639 -605 C1670 -642 1690 -683 1686 -702 C1681 -721 1640 -725 1615 -718 C1589 -711 1559 -684 1531 -662 C1502 -640 1475 -620 1443 -586 C1410 -552 1373 -503 1336 -457 C1298 -411 1265 -380 1220 -309 C1174 -238 1067 -58 1062 -32 C1057 -5 1149 -111 1189 -148 C1228 -185 1260 -224 1296 -252 C1333 -280 1381 -301 1407 -315 C1433 -329 1443 -334 1453 -334 C1463 -334 1470 -324 1469 -312 C1468 -300 1462 -282 1447 -261 C1431 -240 1398 -214 1377 -183 C1356 -152 1329 -103 1321 -76 C1314 -48 1318 -28 1330 -19 C1343 -9 1373 -12 1396 -19 C1420 -26 1444 -45 1470 -63 C1497 -81 1531 -109 1556 -129 C1580 -149 1606 -174 1616 -183 M2053 -183 C2045 -174 2022 -149 2003 -132 C1984 -115 1964 -96 1938 -79 C1913 -62 1877 -41 1852 -32 C1827 -22 1802 -14 1789 -19 C1775 -24 1769 -42 1772 -63 C1774 -84 1786 -107 1803 -142 C1821 -177 1869 -257 1877 -274 C1885 -291 1876 -264 1850 -243 C1825 -222 1767 -176 1725 -145 C1683 -114 1634 -78 1596 -57 C1559 -36 1520 -17 1499 -19 C1477 -20 1467 -44 1466 -66 C1466 -89 1470 -122 1495 -154 C1519 -186 1571 -232 1613 -261 C1654 -290 1707 -315 1743 -331 C1780 -347 1803 -352 1832 -356 C1860 -360 1898 -358 1914 -356 C1929 -354 1921 -345 1922 -343 M2184 -328 C2154 -278 2002 -49 2002 -25 C2002 -2 2135 -144 2184 -186 C2233 -228 2265 -258 2295 -280 C2326 -302 2347 -308 2368 -318 C2389 -328 2410 -338 2420 -337 C2429 -336 2441 -336 2426 -312 C2412 -288 2360 -230 2334 -195 C2308 -160 2282 -126 2270 -101 C2257 -76 2257 -61 2259 -47 C2262 -33 2272 -19 2287 -16 C2301 -12 2325 -16 2348 -25 C2371 -34 2397 -52 2422 -69 C2447 -87 2480 -113 2501 -132 C2522 -151 2540 -174 2548 -183 M3223 -489 C3248 -491 3315 -484 3371 -502 C3427 -520 3504 -561 3560 -595 C3617 -630 3673 -673 3712 -710 C3751 -748 3781 -786 3795 -821 C3808 -855 3809 -895 3793 -918 C3778 -941 3763 -965 3703 -961 C3643 -957 3509 -924 3431 -894 C3352 -863 3305 -832 3232 -778 C3159 -723 3055 -632 2991 -566 C2928 -499 2889 -443 2851 -378 C2813 -313 2773 -236 2763 -178 C2753 -121 2761 -71 2791 -34 C2822 3 2884 33 2946 43 C3008 52 3095 36 3164 21 C3232 6 3293 -18 3356 -47 C3419 -76 3491 -118 3543 -153 C3595 -187 3647 -238 3667 -255 M3566 -337 C3558 -342 3542 -369 3520 -365 C3498 -361 3462 -337 3432 -315 C3402 -293 3363 -259 3339 -233 C3315 -207 3301 -187 3286 -161 C3271 -135 3247 -101 3249 -76 C3252 -50 3277 -15 3302 -9 C3327 -4 3366 -24 3398 -41 C3431 -58 3469 -82 3498 -110 C3526 -138 3554 -185 3569 -208 C3584 -231 3583 -233 3587 -246 C3592 -259 3598 -278 3597 -284 C3595 -290 3581 -284 3578 -284 M3493 -158 C3494 -148 3491 -115 3495 -101 C3500 -87 3508 -77 3519 -72 C3530 -68 3546 -69 3561 -76 C3576 -82 3589 -92 3611 -110 C3632 -128 3678 -171 3692 -183 M3634 -176 C3657 -191 3718 -223 3773 -265 C3827 -307 3905 -374 3961 -428 C4017 -482 4073 -550 4108 -589 C4144 -628 4164 -642 4175 -662 C4185 -682 4185 -700 4173 -709 C4162 -718 4131 -724 4107 -718 C4082 -712 4062 -705 4027 -674 C3992 -643 3944 -588 3896 -532 C3849 -476 3785 -396 3741 -340 C3698 -284 3662 -240 3636 -198 C3611 -156 3592 -114 3586 -85 C3580 -56 3587 -36 3600 -25 C3613 -14 3639 -14 3664 -19 C3689 -24 3719 -35 3749 -54 C3779 -72 3820 -110 3843 -132 C3867 -154 3883 -174 3891 -183 M3943 -170 C3959 -177 4007 -198 4035 -211 C4064 -224 4093 -233 4114 -249 C4135 -265 4155 -289 4163 -306 C4171 -323 4171 -342 4161 -350 C4151 -358 4135 -366 4104 -356 C4072 -346 4001 -304 3969 -287 C3938 -270 3934 -268 3913 -252 C3893 -236 3866 -211 3848 -192 C3830 -173 3814 -156 3803 -139 C3793 -122 3786 -104 3784 -88 C3783 -72 3781 -57 3795 -44 C3809 -31 3832 -9 3869 -9 C3905 -9 3982 -32 4016 -44 C4049 -56 4048 -67 4069 -82 C4091 -97 4124 -118 4145 -135 C4166 -152 4187 -175 4195 -183 M4195 -183 C4239 -185 4339 -183 4455 -193 C4572 -203 4747 -233 4895 -243 C5044 -253 5270 -251 5345 -253" fill="none" stroke="#4B74FF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}{<circle data-sig-dot={!0} cx={5345} cy={-253} r={0} fill="#4B74FF" />}</svg>}</div>}{<div data-loader-fade={!0} className="flex items-end justify-between gap-6 px-5 pb-6 lg:px-[3.16vw] lg:pb-[3vh]">{<p className="kx-type text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 lg:text-[13px]">{<span data-typed={!0} />}{<span className="kx-caret ml-[2px] inline-block h-[1em] w-[7px] translate-y-[2px] bg-[#4B74FF]" />}</p>}{<p className="kx-display text-[64px] font-black leading-[0.8] tabular-nums lg:text-[96px]">{<span data-count={!0}>000</span>}{<span className="text-[0.3em] text-white/50">%</span>}</p>}</div>}</div>;
  }
  let C = "I cut",
    S = "footage into",
    j = "stories.",
    N = ["350+ projects", "120M+ views", "60+ brands"],
    E = "Freelance video editor turning hours of footage into short-form, brand films and documentaries that people actually finish.",
    T = "#002BBA",
    L = "#0B0F2E",
    z = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&family=Inter+Tight:wght@100..900&display=swap');
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: hidden; }
@keyframes kx-thread-ping { 0% { transform: scale(.6); opacity: .9 } 100% { transform: scale(1.7); opacity: 0 } }
.kx-hero .kx-thread-ring { transform-box: fill-box; transform-origin: center; animation: kx-thread-ping 1.8s cubic-bezier(.16,1,.3,1) infinite; }
@keyframes kx-caret { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
.kx-hero .kx-caret { animation: kx-caret .8s steps(2, jump-none) infinite; }

.kx-hero { font-family: 'Inter Tight', system-ui, sans-serif; color: ${L}; }
.kx-hero .kx-display { font-family: 'Big Shoulders', 'Inter Tight', sans-serif; }
.kx-hero .kx-mask { display: block; overflow: hidden; padding: .1em 0 .03em; margin: -.1em 0 -.03em; }
.kx-hero .kx-ch { display: inline-block; transition: transform .7s cubic-bezier(.16,1,.3,1), color .4s; }
.kx-hero .kx-ch:hover { transform: translateY(-8%) rotate(-3deg); color: ${T}; }
.kx-hero .kx-line-blue .kx-ch:hover { color: ${L}; }
.kx-hero .kx-pill video { transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
.kx-hero .kx-pill:hover video { transform: scale(1.12); }
.kx-hero .kx-pill .kx-pill-label { transition: transform .6s cubic-bezier(.16,1,.3,1), opacity .4s; }
.kx-hero .kx-pill:hover .kx-pill-label { transform: scale(1.06); }
@keyframes kx-rec { 0%,100% { opacity: 1 } 50% { opacity: .2 } }
.kx-hero .kx-rec { animation: kx-rec 1.2s steps(2, jump-none) infinite; }
@keyframes kx-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(6px) } }
.kx-hero .kx-bob { animation: kx-bob 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .kx-hero *, .kx-hero *::before, .kx-hero *::after { animation: none !important; transition: none !important; }
}
`,
    M = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/—";
  function A({
    text: e
  }) {
    return <React.Fragment>{[...e].map((e, i) => " " === e ? <span> </span> : <span className="kx-ch">{e}</span>)}</React.Fragment>;
  }
  function B({
    size: e = "1em"
  }) {
    return <a href="#showreel" onClick={e => {
      e.preventDefault(), p("#showreel");
    }} data-pill={!0} className="kx-pill relative mx-[0.08em] inline-block overflow-hidden rounded-full bg-[#050A24] align-middle" style={{
      width: `calc(${e} * 2.1)`,
      height: `calc(${e} * 0.66)`,
      top: "-0.05em"
    }} aria-label="Watch the showreel">{<video src="https://videos.pexels.com/video-files/19023114/19023114-sd_960_540_25fps.mp4" muted={!0} loop={!0} playsInline={!0} autoPlay={!0} preload="metadata" aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover" />}{<span className="absolute inset-0 bg-[#002BBA]/25 mix-blend-multiply" />}{<span className="kx-pill-label absolute inset-0 flex items-center justify-center gap-[0.35em] font-sans text-white" style={{
        fontSize: `calc(${e} * 0.085)`
      }}>{<span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-white/95">{<svg width="0.9em" height="0.9em" viewBox="0 0 12 14" aria-hidden={!0}>{<path d="M1 0l11 7-11 7z" fill={T} />}</svg>}</span>}{<span className="font-semibold uppercase tracking-[0.1em]">Play reel</span>}</span>}</a>;
  }
  function R() {
    let e = "min(15.4vw, 22.5vh)";
    return <div data-hero-desktop={!0} className="relative hidden h-[100svh] min-h-[680px] w-full flex-col bg-white px-[3.16vw] pb-[3.2vh] pt-[clamp(88px,12vh,130px)] lg:flex">{<div aria-hidden={!0} className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{
        backgroundImage: "linear-gradient(to right, rgba(11,15,46,.05) 1px, transparent 1px)",
        backgroundSize: "8.33vw 100%"
      }} />}{<div className="relative flex items-center justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em]">{<p className="flex items-center gap-3">{<span data-thread={!0} aria-hidden={!0} className="h-2 w-2 rounded-full bg-[#002BBA]" />}{<span data-meta="Video editor & colorist">Video editor & colorist</span>}</p>}{<p className="text-[#0B0F2E]/50" data-meta="Portfolio — 2019 / 2026">Portfolio — 2019 / 2026</p>}{<p className="flex items-center gap-2">{<span className="kx-rec h-2 w-2 rounded-full bg-[#002BBA]" />}{<span data-meta="Available for Q1 2027">Available for Q1 2027</span>}</p>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute h-px w-px" style={{
        left: "46%",
        top: "19%"
      }} />}{<div className="relative flex flex-1 flex-col justify-center">{<div aria-hidden="true" className="kx-display font-black uppercase leading-[0.8] tracking-[-0.012em]" style={{
          fontSize: e
        }}>{<span data-hl-line={!0} className="kx-mask">{<span data-hl={!0} className="inline-block">{<A text={C} />}</span>} {<span data-thread="circle" data-thread-pad="16" className="inline-block align-middle">{<span data-pill-wrap={!0} className="inline-block">{<B size={e} />}</span>}</span>} {<span data-hl={!0} className="inline-block">{<A text="raw" />}</span>}</span>}{<span data-hl-line={!0} className="kx-mask relative z-[35] pl-[0.9em]">{<span data-hl={!0} className="inline-block">{<A text={S} />}</span>}</span>}{<span data-hl-line={!0} className="kx-mask kx-line-blue flex items-end justify-between gap-8 text-[#002BBA]">{<span data-hl={!0} className="inline-block">{<A text={j} />}</span>}{<span data-side={!0} className="mb-[0.18em] flex flex-col items-end gap-1 font-sans text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.1em] text-[#0B0F2E]">{N.map(e => <span>{<span className="text-[#002BBA]">↘</span>} {e}</span>)}</span>}</span>}</div>}{<i data-thread="loop" data-thread-r="30" aria-hidden={!0} className="pointer-events-none absolute h-px w-px" style={{
          left: "74%",
          top: "50%"
        }} />}</div>}{<div className="relative grid grid-cols-12 items-end gap-[2vw]">{<p data-rise={!0} className="col-span-4 max-w-[420px] text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] leading-[1.45] text-[#0B0F2E]/75">{E}</p>}{<div data-rise={!0} className="col-span-4 col-start-6 flex items-center gap-4">{<div className="relative h-[86px] w-[120px] shrink-0 overflow-hidden">{<img decoding="async" src="https://images.unsplash.com/photo-1759731645491-e511fde0f3fc?w=600&q=75&auto=format&fit=crop" alt="Close-up of the editor at work" width={120} height={86} fetchPriority="low" className="h-full w-full object-cover" style={{
              objectPosition: "42% 30%"
            }} />}{<span className="absolute inset-0 bg-[#002BBA]/20 mix-blend-multiply" />}</div>}{<div className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<p className="flex items-center gap-2">{<span className="kx-rec h-2 w-2 rounded-full bg-[#ff3b30]" />} Now editing</p>}{<p className="mt-1 text-[#0B0F2E]/60">Midnight Drive — Automotive</p>}{<p data-tc={!0} className="mt-1 tabular-nums text-[#002BBA]">00:00:00:00</p>}</div>}</div>}{<a data-rise={!0} href="#about" onClick={e => {
          e.preventDefault(), p("#about");
        }} className="col-span-3 col-start-10 flex items-center justify-end gap-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em]">Scroll to follow the cut{<span data-thread="circle" data-thread-pad="10" className="kx-bob grid h-11 w-11 place-items-center rounded-full border border-[#0B0F2E]/30">↓</span>}</a>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 h-px w-px" style={{
        left: "86%"
      }} />}</div>;
  }
  function P() {
    let e = "clamp(64px, 19vw, 150px)";
    return <div data-hero-mobile={!0} className="relative flex min-h-[100svh] flex-col justify-center gap-10 bg-white px-5 pb-10 pt-24 sm:px-8 lg:hidden">{<div className="flex items-center justify-between text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.12em]">{<span data-meta="Video editor & colorist">Video editor & colorist</span>}{<span className="flex items-center gap-2">{<span className="kx-rec h-2 w-2 rounded-full bg-[#002BBA]" />} Q1 2027</span>}</div>}{<div aria-hidden="true" className="kx-display font-black uppercase leading-[0.82] tracking-[-0.01em]" style={{
        fontSize: e
      }}>{<span data-hl-line={!0} className="kx-mask">{<span data-hl={!0} className="inline-block">{C}</span>}</span>}{<span data-hl-line={!0} className="kx-mask">{<span data-hl={!0} className="inline-block">{<span data-pill-wrap={!0} className="inline-block">{<B size={e} />}</span>} raw</span>}</span>}{<span data-hl-line={!0} className="kx-mask">{<span data-hl={!0} className="inline-block">{S}</span>}</span>}{<span data-hl-line={!0} className="kx-mask text-[#002BBA]">{<span data-hl={!0} className="inline-block">{j}</span>}</span>}</div>}{<div>{<p data-rise={!0} className="max-w-[440px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.45] text-[#0B0F2E]/75">{E}</p>}{<div data-rise={!0} className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{N.map(e => <span>{<span className="text-[#002BBA]">↘</span>} {e}</span>)}</div>}</div>}</div>;
  }
  export default (function () {
    let e = useRef(null);
    return useEffect(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let e = new n.default({
        lerp: .09,
        wheelMultiplier: 1,
        anchors: !0
      });
      window.__kxLenis = e, e.on("scroll", r.ScrollTrigger.update);
      let t = t => e.raf(1e3 * t);
      s.default.ticker.add(t), s.default.ticker.lagSmoothing(0), window.__kxLoaded || e.stop();
      let i = o(() => e.start()),
        l = () => r.ScrollTrigger.refresh();
      return window.addEventListener("load", l), () => {
        i(), window.removeEventListener("load", l), s.default.ticker.remove(t), e.destroy(), delete window.__kxLenis;
      };
    }, []), useGSAP(() => {
      let t = e.current,
        i = s.default.matchMedia(),
        r = t.querySelectorAll("[data-tc]"),
        l = 0,
        n = () => {
          if (++l % 2) return;
          let e = Math.floor(l / 2),
            t = `00:${String(Math.floor(e / 1500) % 60).padStart(2, "0")}:${String(Math.floor(e / 25) % 60).padStart(2, "0")}:${String(e % 25).padStart(2, "0")}`;
          r.forEach(e => e.textContent = t);
        };
      s.default.ticker.add(n);
      let a = e => {
        let t = s.default.utils.selector(e);
        return s.default.set(t("[data-hl]"), {
          yPercent: 40,
          opacity: 0,
          filter: "blur(22px)"
        }), s.default.set(t("[data-pill-wrap]"), {
          scaleX: 0,
          opacity: 0
        }), s.default.set(t("[data-rise], [data-side]"), {
          y: 30,
          opacity: 0
        }), t("[data-meta]").forEach(e => e.style.opacity = "0"), o(() => {
          s.default.timeline({
            delay: .15
          }).to(t("[data-hl]"), {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.5,
            ease: "expo.out",
            stagger: .11,
            clearProps: "filter"
          }).to(t("[data-pill-wrap]"), {
            scaleX: 1,
            opacity: 1,
            duration: 1.3,
            ease: "expo.inOut",
            transformOrigin: "left center"
          }, .35).to(t("[data-side]"), {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out"
          }, .8).to(t("[data-rise]"), {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "expo.out",
            stagger: .08
          }, .9).add(() => {
            t("[data-meta]").forEach((e, t) => {
              e.style.opacity = "1", s.default.delayedCall(.12 * t, () => function (e, t, i = 1) {
                let r = {
                  p: 0
                };
                return s.default.to(r, {
                  p: 1,
                  duration: i,
                  ease: "power2.out",
                  onUpdate: () => {
                    let i = Math.floor(r.p * t.length);
                    e.textContent = t.slice(0, i) + [...t.slice(i)].map(e => " " === e ? " " : M[Math.random() * M.length | 0]).join("");
                  },
                  onComplete: () => {
                    e.textContent = t;
                  }
                });
              }(e, e.dataset.meta || ""));
            });
          }, .2);
        });
      };
      return i.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        let e = t.querySelector("[data-hero-desktop]"),
          i = s.default.utils.selector(e),
          r = a(e),
          l = i("[data-hl-line]"),
          n = s.default.timeline({
            scrollTrigger: {
              trigger: e,
              start: "top top",
              end: "bottom top",
              scrub: 1
            }
          }).to(l[0], {
            xPercent: -8,
            ease: "none"
          }, 0).to(l[1], {
            xPercent: 6,
            ease: "none"
          }, 0).to(l[2], {
            xPercent: -12,
            ease: "none"
          }, 0).to(i("[data-pill-wrap]"), {
            scale: 1.25,
            ease: "none"
          }, 0),
          o = i("[data-pill]")[0],
          h = s.default.quickTo(o, "x", {
            duration: .6,
            ease: "power3.out"
          }),
          c = s.default.quickTo(o, "y", {
            duration: .6,
            ease: "power3.out"
          }),
          d = e => {
            let t = o.getBoundingClientRect();
            h((e.clientX - (t.left + t.width / 2)) * .18), c((e.clientY - (t.top + t.height / 2)) * .18);
          },
          p = () => {
            h(0), c(0);
          };
        return o.addEventListener("pointermove", d), o.addEventListener("pointerleave", p), () => {
          r(), n.scrollTrigger?.kill(), o.removeEventListener("pointermove", d), o.removeEventListener("pointerleave", p);
        };
      }), i.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => a(t.querySelector("[data-hero-mobile]"))), () => {
        s.default.ticker.remove(n), i.revert();
      };
    }, {
      scope: e
    }), <section id="home" ref={e} aria-labelledby="home-title" className="kx-hero relative w-full bg-white">{<style>{z}</style>}{<h1 id="home-title" className="sr-only">Ethan Cole — freelance video editor & colorist in New York. I cut raw footage into stories.</h1>}{<k />}{<g />}{<y />}{<R />}{<P />}</section>;
  });
```

### File 2 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section02_About.tsx

```tsx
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
  let r = (0, a.useRef)(null),
    i = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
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
  let [e, s] = (0, a.useState)(!1),
    r = (0, a.useRef)(null),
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
  let e = (0, a.useRef)(null);
  return (0, i.useGSAP)(() => {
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
  }), <section id="about" aria-labelledby="about-title" ref={e} className="kx-about relative overflow-hidden bg-white px-5 py-24 lg:px-[3.16vw] lg:py-[9vw]">{<style>{m}</style>}{<h2 id="about-title" className="sr-only">About Ethan Cole — freelance video editor in New York</h2>}{<div className="relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-[3vw]">{<div className="lg:col-span-8">{<div className="flex items-center gap-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="relative inline-flex items-center gap-3">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.6vw] top-1/2 hidden h-px w-px lg:block" />}{<span className="text-[#002BBA]">(02)</span>}{<span data-scramble="About me">About me</span>}</span>}{<span className="h-px w-16 bg-[#0B0F2E]/30" />}{<span className="text-[#0B0F2E]/50">Est. 2019</span>}</div>}{<p aria-hidden="true" data-statement={!0} className="kx-display mt-8 font-black uppercase leading-[0.86] tracking-[-0.01em] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Cut it clean,</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">then make it move…</span>}</span>}</p>}{<div className="relative mt-2 w-[min(100%,52vw)]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.6vw] top-0 hidden h-px w-px lg:block" />}{<Comp_B />}</div>}{<p data-rise={!0} className="mt-8 max-w-[640px] text-[14px] lg:text-[15px] font-semibold uppercase leading-[1.25] tracking-[0.02em] text-[#0B0F2E]/55">Freelance video editor since 2019 — the source footage is yours, the rhythm is mine.</p>}{<div data-stats={!0} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-[5vw] lg:grid-cols-4">{d.map((e, a) => <div className="relative" {...2 === a ? {
            "data-thread": "ring",
            "data-thread-pad": "22"
          } : {}}>{<div data-stat={!0}>{<span data-stat-line={!0} className="mb-4 block h-px w-full bg-[#0B0F2E]/20" />}{<p className="kx-display flex items-start font-black leading-[0.8] text-[#002BBA]" style={{
                fontSize: "clamp(64px, 6.2vw, 132px)"
              }}>{<span data-count={e.value}>{e.value}</span>}{<span className="text-[0.5em] leading-[1]">{e.suffix}</span>}</p>}{<p className="mt-3 text-[12px] lg:text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.06em]">{e.a}{<br />}{<span className="text-[#0B0F2E]/50">{e.Comp_B}</span>}</p>}</div>}</div>)}</div>}{<div className="relative mt-14 grid gap-6 text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] leading-[1.55] text-[#0B0F2E]/80 lg:mt-[5vw] lg:grid-cols-2 lg:gap-[2.4vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2vw] left-1/2 hidden h-px w-px lg:block" />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -bottom-[3vw] left-1/2 hidden h-px w-px lg:block" />}{c.map(e => <p data-rise={!0}>{e}</p>)}</div>}</div>}{<aside className="lg:col-span-4 lg:col-start-9">{<div className="lg:sticky lg:top-[110px]">{<Comp_V />}</div>}</aside>}</div>}</section>;
}
```

### File 3 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section03_Works.tsx

```tsx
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
  let e = (0, a.useRef)(null);
  return (0, i.useGSAP)(() => {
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
  }), <section id="work" aria-labelledby="work-title" ref={e} data-thread-invert={!0} className="kx-work relative">{<style>{d}</style>}{<h2 id="work-title" className="sr-only">Selected work — video editing portfolio</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}{<Comp_X />}{<Comp_H />}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute bottom-0 h-px w-px" style={{
      left: "2.6vw"
    }} />}</section>;
}
```

### File 4 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section04_Services.tsx

```tsx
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
  let e = (0, a.useRef)(null);
  (0, i.useGSAP)(() => {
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
  return <section id="services" aria-labelledby="services-title" ref={e} data-thread-invert={!0} className="kx-services relative overflow-hidden">{<style>{c}</style>}{<h2 id="services-title" className="sr-only">Video editing services</h2>}{<div aria-hidden={!0} className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{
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
```

### File 5 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section05_Testimonials.tsx

```tsx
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
  let e = (0, a.useRef)(null);
  return (0, i.useGSAP)(() => {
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
  }), <section id="process" aria-labelledby="process-title" ref={e} className="kx-process relative px-5 py-24 lg:px-[3.16vw] lg:py-[8vw]">{<style>{d}</style>}{<h2 id="process-title" className="sr-only">Video editing process</h2>}{<div className="grid gap-8 lg:grid-cols-12">{<div className="lg:col-span-7">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-[#002BBA]">(05)</span>} Editing process</p>}{<p aria-hidden="true" className="kx-display mt-5 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>My process,</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">your next cut.</span>}</span>}</p>}</div>}{<p className="self-end text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-[#0B0F2E]/70 lg:col-span-4 lg:col-start-9">A clear five-step workflow — from raw footage to final exports you can publish the same day. No guesswork, no missed deadlines.</p>}</div>}{<div className="mt-14 grid gap-10 lg:mt-[5vw] lg:grid-cols-12 lg:gap-[4vw]">{<div className="hidden lg:col-span-5 lg:block">{<div className="sticky top-[14vh]">{<div data-proc-frame={!0} className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B0F2E]">{o.map((e, a) => <img decoding="async" data-proc-img={!0} src={e.image} alt={e.title} className="absolute inset-0 h-full w-full object-cover" style={{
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
```

### File 6 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section06_Marquee.tsx

```tsx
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
  let e = (0, a.useRef)(null),
    [r, p] = (0, a.useState)(0),
    [x, h] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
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
  }, [r, x]), (0, a.useEffect)(() => {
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
  }, [r, x]), (0, i.useGSAP)(() => {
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
  }), <section id="showreel" aria-labelledby="showreel-title" ref={e} data-thread-invert={!0} className="kx-reel relative overflow-hidden">{<style>{c}</style>}{<h2 id="showreel-title" className="sr-only">Showreel 2026</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 h-px w-px" style={{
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
```

### File 7 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section07_Testimonials.tsx

```tsx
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
  let e = (0, a.useRef)(null);
  return (0, i.useGSAP)(() => {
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
  }), <section id="experience" aria-labelledby="experience-title" ref={e} className="kx-exp relative overflow-hidden pt-24 lg:pt-[8vw]">{<style>{h}</style>}{<h2 id="experience-title" className="sr-only">Experience and editing tools</h2>}{<div className="px-5 lg:px-[3.16vw]">{<div className="flex flex-wrap items-center justify-between gap-4 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<p className="relative">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -left-[1.4vw] top-1/2 hidden h-px w-px lg:block" />}{<span className="text-[#002BBA]">(07)</span>}Experience & tools</p>}{<p className="text-[#002BBA]">2019 → Now</p>}</div>}{<p aria-hidden="true" className="kx-display mt-5 font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Seven years.</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">Millions of frames.</span>}</span>}</p>}{<div className="relative mt-14 grid gap-14 lg:mt-[5vw] lg:grid-cols-12 lg:gap-[4vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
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
```

### File 8 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section08_Testimonials.tsx

```tsx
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
  let e = (0, a.useRef)(null);
  return (0, i.useGSAP)(() => {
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
  }), <section id="testimonials" aria-labelledby="testimonials-title" ref={e} data-thread-invert={!0} className="kx-testi relative overflow-hidden">{<style>{n}</style>}{<h2 id="testimonials-title" className="sr-only">Client testimonials</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-0 hidden h-px w-px lg:block" style={{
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
```

### File 9 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section09_FAQ.tsx

```tsx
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
  let c = (0, a.useRef)(null),
    p = (0, a.useRef)(!0);
  return (0, i.useGSAP)(() => {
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
  let e = (0, a.useRef)(null),
    [r, o] = (0, a.useState)(0),
    c = l.map((e, t) => ({
      f: e,
      i: t
    })).filter(e => e.i % 2 == 0),
    p = l.map((e, t) => ({
      f: e,
      i: t
    })).filter(e => e.i % 2 == 1);
  (0, i.useGSAP)(() => {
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
  return <section id="faqs" aria-labelledby="faqs-title" ref={e} className="kx-faq relative px-5 py-24 lg:px-[3.16vw] lg:py-[8vw]">{<style>{n}</style>}{<h2 id="faqs-title" className="sr-only">Frequently asked questions</h2>}{<div className="grid gap-8 lg:grid-cols-12 lg:gap-[3vw]">{<div className="lg:col-span-3">{<p className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em]">{<span className="text-[#002BBA]">(09)</span>} FAQs</p>}{<div data-thread="ring" data-thread-pad="14" className="relative mt-6 w-[180px] lg:w-[min(14vw,240px)]">{<div data-faq-img={!0} className="relative aspect-[6/5] overflow-hidden">{<img decoding="async" src="https://images.unsplash.com/photo-1490810194309-344b3661ba39?w=600&q=75&auto=format&fit=crop" alt="Editor working at the monitor" className="h-full w-full object-cover grayscale" loading="lazy" />}{<div className="absolute inset-0 bg-[#002BBA] mix-blend-screen opacity-40" />}</div>}</div>}</div>}{<div className="lg:col-span-8 lg:col-start-5">{<p aria-hidden="true" className="kx-display font-black uppercase leading-[0.86] text-[clamp(44px,11vw,72px)] md:text-[clamp(64px,8vw,88px)] lg:text-[clamp(72px,6vw,124px)]">{<span className="kx-mask">{<span data-line={!0}>Any questions?</span>}</span>}{<span className="kx-mask">{<span data-line={!0} className="text-[#002BBA]">I've got answers.</span>}</span>}</p>}{<p className="mt-6 max-w-[520px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-[#0B0F2E]/70">Everything you need to know before we start — from footage and file transfers to timelines and revisions.</p>}{<a href="#contact" className="kx-link mt-5 inline-block text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.06em]">Still unsure? Let's talk →</a>}</div>}</div>}{<div data-faq-grid={!0} className="relative mt-14 grid gap-3 lg:mt-[5vw] lg:grid-cols-2 lg:gap-[2.6vw]">{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute -top-[2.6vw] hidden h-px w-px lg:block" style={{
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
```

### File 10 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section10_Contact.tsx

```tsx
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
  let e = (0, a.useRef)(null),
    [r, d] = (0, a.useState)(!1);
  (0, i.useGSAP)(() => {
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
  return <section id="contact" aria-labelledby="contact-title" ref={e} data-thread-invert={!0} className="kx-contact relative overflow-hidden px-5 py-24 lg:min-h-screen lg:px-[3.16vw] lg:py-[8vw]">{<style>{p}</style>}{<h2 id="contact-title" className="sr-only">Contact — hire a freelance video editor</h2>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-[3vw] hidden h-px w-px lg:block" style={{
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
```

### File 11 of 11: /components/templates/video-editor-portfolio-website-kinetix/Section11_Footer.tsx

```tsx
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
  let [e, s] = (0, a.useState)(() => new Date());
  (0, a.useEffect)(() => {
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
  let e = (0, a.useRef)(null);
  (0, i.useGSAP)(() => {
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
  return <footer id="footer" aria-label="Site footer" ref={e} data-thread-invert={!0} className="kx-footer relative overflow-hidden">{<style>{m}</style>}{<div data-foot-inner={!0}>{<div className="overflow-hidden border-b border-white/20 py-4">{<div data-foot-track={!0} className="kx-track">{[0, 1].map(e => <div className="flex shrink-0" aria-hidden={1 === e}>{[...x, ...x].map((a, s) => <span className="kx-display flex items-center text-[clamp(28px,3vw,60px)] font-black uppercase leading-none">{a}{<span className="mx-[2.4vw] inline-block h-[0.3em] w-[0.3em] rotate-45 bg-white" />}</span>)}</div>)}</div>}</div>}{<div className="relative grid gap-10 px-5 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-[2vw] lg:px-[3.16vw] lg:pt-[5vw]">{<div data-col={!0} className="lg:col-span-4">{<p className="kx-display text-[40px] font-black uppercase leading-none">{l}{<sup className="text-[0.35em]">TM</sup>}</p>}{<p className="mt-4 max-w-[340px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.5] text-white/75">The editing studio of Ethan Cole. Clean cuts, honest color and sound that lands on the beat.</p>}{<a href={`mailto:${o}`} className="kx-a mt-6 inline-block text-[17px] md:text-[18px] lg:text-[clamp(18px,1.2vw,22px)] font-semibold">{o}</a>}</div>}{<i data-thread={!0} aria-hidden={!0} className="pointer-events-none absolute top-[2.5vw] hidden h-px w-px lg:block" style={{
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
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/video-editor-portfolio-website-kinetix/Section01_HeaderHero";
import Section02_About from "@/components/templates/video-editor-portfolio-website-kinetix/Section02_About";
import Section03_Works from "@/components/templates/video-editor-portfolio-website-kinetix/Section03_Works";
import Section04_Services from "@/components/templates/video-editor-portfolio-website-kinetix/Section04_Services";
import Section05_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section05_Testimonials";
import Section06_Marquee from "@/components/templates/video-editor-portfolio-website-kinetix/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section07_Testimonials";
import Section08_Testimonials from "@/components/templates/video-editor-portfolio-website-kinetix/Section08_Testimonials";
import Section09_FAQ from "@/components/templates/video-editor-portfolio-website-kinetix/Section09_FAQ";
import Section10_Contact from "@/components/templates/video-editor-portfolio-website-kinetix/Section10_Contact";
import Section11_Footer from "@/components/templates/video-editor-portfolio-website-kinetix/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Works />
      <Section04_Services />
      <Section05_Testimonials />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Testimonials />
      <Section09_FAQ />
      <Section10_Contact />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx