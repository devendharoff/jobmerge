// @ts-nocheck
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
    }, [w]), <div ref={e} className="kx-nav">{<style>{f}</img>}{<header ref={r} className={`fixed inset-x-0 top-0 z-50 text-white transition-[mix-blend-mode] ${b ? "" : "mix-blend-difference"}`} style={{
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
    }), <section id="home" ref={e} aria-labelledby="home-title" className="kx-hero relative w-full bg-white">{<style>{z}</img>}{<h1 id="home-title" className="sr-only">Ethan Cole — freelance video editor & colorist in New York. I cut raw footage into stories.</h1>}{<k />}{<g />}{<y />}{<R />}{<P />}</section>;
  });