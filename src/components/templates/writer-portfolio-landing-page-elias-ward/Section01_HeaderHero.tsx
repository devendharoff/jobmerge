// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let a = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
    r = "https://cdn.jiro.build/Elias/All%20Images/default%20img.webp",
    n = [{
      src: "https://videos.pexels.com/video-files/8036700/8036700-sd_960_506_25fps.mp4",
      poster: "https://images.pexels.com/videos/8036700/pexels-photo-8036700.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/5921007/5921007-sd_506_960_25fps.mp4",
      poster: "https://images.pexels.com/videos/5921007/pexels-photo-5921007.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/6580026/6580026-sd_506_960_25fps.mp4",
      poster: "https://images.pexels.com/videos/6580026/pexels-photo-6580026.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/9569673/9569673-sd_960_506_25fps.mp4",
      poster: "https://images.pexels.com/videos/9569673/pexels-photo-9569673.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/9047462/9047462-sd_540_960_24fps.mp4",
      poster: "https://images.pexels.com/videos/9047462/pexels-photo-9047462.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/9758362/9758362-sd_960_506_25fps.mp4",
      poster: "https://images.pexels.com/videos/9758362/adult-art-book-series-business-9758362.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/8036697/8036697-sd_506_960_25fps.mp4",
      poster: "https://images.pexels.com/videos/8036697/pexels-photo-8036697.jpeg?auto=compress&w=640"
    }, {
      src: "https://videos.pexels.com/video-files/5281641/5281641-sd_960_540_30fps.mp4",
      poster: "https://images.pexels.com/videos/5281641/adult-darkness-keyboard-laptop-5281641.jpeg?auto=compress&w=640"
    }],
    i = ["WORDS", "THAT STAY"],
    l = "#F3EEE5",
    o = "#E5383B",
    c = [{
      label: "About",
      href: "#about"
    }, {
      label: "Work",
      href: "#portfolio"
    }, {
      label: "Services",
      href: "#services"
    }, {
      label: "Awards",
      href: "#awards"
    }, {
      label: "Journal",
      href: "#blog"
    }, {
      label: "FAQ",
      href: "#faq"
    }],
    d = "I'm Elias Ward — a Lisbon-based writer crafting novels, long-form essays and brand stories that people actually finish reading.",
    m = [{
      mask: ["..#..", ".###.", "..#..", ".....", "....."],
      z: 1.15,
      x: 50,
      y: 18
    }, {
      mask: ["#.#.#", ".##..", "#..##", "..#..", "....."],
      z: 1.6,
      x: 40,
      y: 12
    }, {
      mask: [".##..", "#.##.", ".#.#.", "..##.", "....."],
      z: 1.3,
      x: 55,
      y: 20
    }, {
      mask: ["##.##", "#.#.#", ".###.", "..#..", "....."],
      z: 1.9,
      x: 50,
      y: 10
    }, {
      mask: ["..##.", ".#..#", ".###.", "..#..", "....."],
      z: 1.2,
      x: 45,
      y: 22
    }, {
      mask: ["#..#.", "##.##", "..#.#", ".##..", "....."],
      z: 1.45,
      x: 60,
      y: 16
    }, {
      mask: [".#.#.", "#####", ".#.#.", "..#..", "....."],
      z: 1.7,
      x: 48,
      y: 14
    }, {
      mask: ["..#.#", ".##.#", "#.##.", ".#...", "....."],
      z: 1.25,
      x: 52,
      y: 20
    }, {
      mask: [".##.#", "#.##.", ".####", "..#..", "....."],
      z: 1.35,
      x: 50,
      y: 18
    }, {
      mask: [".#.##", "##.#.", ".###.", ".##..", "....."],
      z: 1.15,
      x: 50,
      y: 20
    }],
    p = [[0, 70], [1, 70], [-1, 60], [2, 70], [-1, 60], [3, 70], [-1, 60], [4, 70], [5, 110], [6, 110], [7, 110], [8, 110], [9, 110], [0, 70], [-1, 60], [1, 70], [-1, 60], [2, 120], [3, 120], [4, 120], [5, 120], [6, 70], [-1, 60], [7, 190], [8, 420], [-1, 70], [9, 560]],
    h = p.reduce((e, t) => e + t[1], 0),
    f = `url("data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='0.55'/></svg>")}")`;
  function u({
    entered: e
  }) {
    let a = function () {
        let e = N() / E,
          [t, a] = useState(() => window.innerHeight);
        return useEffect(() => {
          let e = () => a(window.innerHeight);
          return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
        }, []), Math.round(Math.max(880, Math.min(1240, t / (e || 1))));
      }(),
      r = Math.max(a - 290, 616);
    return <B height={a}>{<h1 className="sr-only">Elias Ward — novelist, essayist and copywriter in Lisbon. Words that stay.</h1>}{<C style={M(40, 140, 700)}>{<R className="text-[#F3EEE5]/70">Novelist · Essayist · Copywriter</R>}</C>}{<div style={M(36, 190, 1e3, 400)} aria-hidden={!0}>{<b entered={e} />}</div>}{<div style={M(650, 222, 560)} className="pointer-events-none relative z-10">{<g active={e} className="text-[116px]" rotate={-6} />}</div>}{<C delay={200} style={M(40, r, 660)}>{<p className="text-[19px] min-[1200px]:text-[22px] leading-[1.55] text-[#F3EEE5]/70">{d}</p>}</C>}{<C delay={300} style={M(40, r + 104, 520)}>{<div className="flex gap-4">{<I href="#contact" variant="redOnDark">Start a project</I>}{<I href="#portfolio" variant="outlineLight">See my work</I>}</div>}</C>}{<div style={M(40, a - 78, 1520, 1)} className="bg-[#F3EEE5]/10" />}{<div style={M(40, a - 52, 1520)} className="flex items-center justify-between font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/55">{<a href="#about" className="transition-colors hover:text-[#F3EEE5]">( Scroll to read ↓ )</a>}{<span>Hover the letters ✦ 38.72° N — 9.14° W</span>}{<span className="flex items-center gap-2">{<span className="relative flex h-2 w-2">{<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E5383B] opacity-60" />}{<span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5383B]" />}</span>}Open for commissions — Winter 2026</span>}</div>}</B>;
  }
  function x() {
    let e = useRef(null),
      a = useRef(null);
    return useEffect(() => {
      let t = e.current,
        s = a.current,
        r = t?.parentElement;
      if (!t || !s || !r || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let n = s.getContext("2d"),
        i = document.createElement("canvas"),
        l = i.getContext("2d", {
          willReadFrequently: !0
        }),
        o = document.createElement("canvas"),
        c = o.getContext("2d");
      if (!n || !l || !c) return;
      let d = new Image();
      d.decoding = "async", d.src = "https://cdn.jiro.build/Elias/All%20Images/hover%20bg%20img.webp";
      let m = 0,
        p = 0,
        h = () => {
          let e = Math.min(window.devicePixelRatio || 1, 1.25);
          m = Math.max(1, Math.round(t.offsetWidth * e)), p = Math.max(1, Math.round(t.offsetHeight * e)), s.width = m, s.height = p, i.width = Math.max(1, Math.round(m / 5)), i.height = Math.max(1, Math.round(p / 5)), o.width = i.width, o.height = i.height;
        };
      h();
      let f = new ResizeObserver(h);
      f.observe(t);
      let u = {
          x: 0,
          y: 0,
          px: 0,
          py: 0,
          init: !1,
          moved: !1
        },
        x = 0,
        g = 0,
        b = () => {
          let e = i.width,
            t = i.height;
          if (l.globalCompositeOperation = "destination-out", l.fillStyle = "rgba(0,0,0,0.045)", l.fillRect(0, 0, e, t), l.globalCompositeOperation = "source-over", u.moved) {
            let s = Math.hypot((u.x - u.px) * e, (u.y - u.py) * t),
              a = Math.max(1, Math.ceil(s / 3)),
              r = Math.min(1, s / 18);
            for (let s = 0; s < a; s++) {
              let n = 1 === a ? 1 : s / (a - 1),
                i = (u.px + (u.x - u.px) * n) * e,
                o = (u.py + (u.y - u.py) * n) * t,
                c = Math.min(e, t) * (.13 + .07 * r) * (.85 + .3 * Math.random()),
                d = l.createRadialGradient(i, o, 0, i, o, c);
              d.addColorStop(0, "rgba(255,255,255,0.55)"), d.addColorStop(1, "rgba(255,255,255,0)"), l.fillStyle = d, l.beginPath(), l.arc(i, o, c, 0, 2 * Math.PI), l.fill();
            }
            u.moved = !1, g = 1;
          }
          let s = l.getImageData(0, 0, e, t),
            a = c.createImageData(e, t),
            r = s.data,
            h = a.data,
            f = .002 * performance.now();
          for (let s = 0; s < t; s++) {
            let t = Math.sin(.13 * s - f);
            for (let a = 0; a < e; a++) {
              let n = (s * e + a) * 4,
                i = r[n + 3] / 255;
              if (i < .2) continue;
              let l = Math.min(1, Math.max(0, (i - (.36 + .05 * Math.sin(.16 * a + f) * t)) / .07));
              h[n + 3] = l * l * (3 - 2 * l) * 255;
            }
          }
          c.putImageData(a, 0, 0), n.globalCompositeOperation = "source-over", n.clearRect(0, 0, m, p), (() => {
            let e = d.naturalWidth,
              t = d.naturalHeight;
            if (!e || !t) return;
            let s = Math.max(m / e, p / t),
              a = e * s,
              r = t * s;
            n.drawImage(d, (m - a) * .7, (p - r) * .35, a, r);
          })(), n.globalCompositeOperation = "destination-in", n.drawImage(o, 0, 0, m, p), n.globalCompositeOperation = "source-over", (g *= .985) > .02 ? x = requestAnimationFrame(b) : (x = 0, l.clearRect(0, 0, e, t), c.clearRect(0, 0, e, t), n.clearRect(0, 0, m, p));
        },
        v = e => {
          let s = t.getBoundingClientRect(),
            a = (e.clientX - s.left) / s.width,
            r = (e.clientY - s.top) / s.height;
          u.init ? (u.px = u.x, u.py = u.y) : (u.px = a, u.py = r, u.init = !0), u.x = a, u.y = r, u.moved = !0, x || (x = requestAnimationFrame(b));
        },
        w = () => {
          u.init = !1;
        };
      return r.addEventListener("mousemove", v), r.addEventListener("mouseleave", w), () => {
        f.disconnect(), r.removeEventListener("mousemove", v), r.removeEventListener("mouseleave", w), cancelAnimationFrame(x);
      };
    }, []), <div ref={e} aria-hidden={!0} className="pointer-events-none absolute inset-0 overflow-hidden">{<img src="https://cdn.jiro.build/Elias/All%20Images/Default%20bg%20img.webp" alt="" fetchPriority="high" className="h-full w-full object-cover" style={{
        objectPosition: "70% 35%"
      }} />}{<canvas ref={a} className="absolute inset-0 h-full w-full" />}{<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,14,12,0.55)_0%,rgba(15,14,12,0.15)_45%,rgba(15,14,12,0)_70%)] max-[1199px]:bg-[linear-gradient(180deg,rgba(15,14,12,0.35)_0%,rgba(15,14,12,0.7)_60%,rgba(15,14,12,0.85)_100%)]" />}{<div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#0F0E0C]/80 to-transparent" />}</div>;
  }
  function g({
    active: e,
    className: a = "",
    rotate: r
  }) {
    let n = useRef(null),
      i = useRef(!0),
      l = F();
    return useEffect(() => {
      let t = n.current;
      if (!t) return;
      if (l) {
        t.style.opacity = "1", t.style.transform = "none";
        return;
      }
      if (i.current && !e) {
        i.current = !1, t.style.opacity = "0", t.style.transform = "scale(0)";
        return;
      }
      i.current = !1;
      let s = t.animate(e ? [{
        transform: "scale(0, 0)",
        opacity: 0
      }, {
        transform: "scale(1.25, 0.72)",
        opacity: 1,
        offset: .3
      }, {
        transform: "scale(0.78, 1.22)",
        offset: .45
      }, {
        transform: "scale(1.14, 0.88)",
        offset: .6
      }, {
        transform: "scale(0.94, 1.06)",
        offset: .75
      }, {
        transform: "scale(1.03, 0.97)",
        offset: .88
      }, {
        transform: "scale(1, 1)",
        opacity: 1
      }] : [{
        transform: "scale(1, 1)",
        opacity: 1
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .35
      }, {
        transform: "scale(0.86, 1.12)",
        opacity: 1,
        offset: .6
      }, {
        transform: "scale(0, 0)",
        opacity: 0
      }], {
        duration: e ? 1100 : 500,
        delay: 350 * !!e,
        easing: "linear",
        fill: "both"
      });
      return () => s.cancel();
    }, [e, l]), <div style={{
      transform: `rotate(${r}deg)`
    }} className="origin-[0%_80%]">{<p ref={n} className={`origin-[40%_70%] whitespace-nowrap font-['Instrument_Serif',serif] italic leading-[1.1] text-[#E5383B] ${a}`} style={{
        opacity: 0
      }}>Elias Ward</p>}</div>;
  }
  function b({
    entered: e
  }) {
    let a = useRef(null),
      r = useRef(null),
      l = useRef(null);
    useEffect(() => {
      let e = a.current;
      if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let t = e.closest("section") ?? e,
        s = 0,
        n = 0,
        i = 0,
        o = 0,
        c = !1,
        d = 0,
        m = e => {
          let a = t.getBoundingClientRect();
          if (!(c = e.clientX >= a.left && e.clientX <= a.right && e.clientY >= a.top && e.clientY <= a.bottom)) {
            s = 0, n = 0;
            return;
          }
          let r = (e.clientX - a.left) / a.width * 2 - 1,
            i = (e.clientY - a.top) / a.height * 2 - 1;
          n = 12 * r, s = i < 0 ? -(3 * i) : -(6 * i);
        },
        p = () => {
          let e = c ? .12 : .06;
          if (i += (s - i) * e, o += (n - o) * e, r.current && (r.current.style.transform = `rotateX(${i.toFixed(3)}deg) rotateY(${o.toFixed(3)}deg)`), l.current) {
            let e = Math.max(-1, Math.min(1, o / 12)),
              t = Math.max(-1, Math.min(1, i / 6));
            l.current.style.transform = `translate(${(-(75 * e)).toFixed(1)}%, ${(85 * t).toFixed(1)}%)`, l.current.style.opacity = String(.05 + .35 * (1 - Math.abs(e)));
          }
          d = requestAnimationFrame(p);
        };
      return window.addEventListener("mousemove", m, {
        passive: !0
      }), d = requestAnimationFrame(p), () => {
        window.removeEventListener("mousemove", m), cancelAnimationFrame(d);
      };
    }, []);
    let o = useRef([]);
    useEffect(() => {
      let e = r.current;
      if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let t = {
          x: 0,
          y: 0,
          inside: !1
        },
        s = [],
        a = 0,
        n = () => {
          let e = !1;
          o.current.forEach((a, r) => {
            if (!a) return;
            let n = a.offsetLeft + a.offsetWidth / 2,
              i = a.offsetTop + a.offsetHeight / 2,
              l = (t.x - n) / 67.2,
              o = (t.y - i) / 115.50000000000001,
              c = t.inside ? -27.3 * Math.exp(-(l * l + o * o)) : 0;
            s[r] = (s[r] ?? 0) + (c - (s[r] ?? 0)) * .14, Math.abs(c - s[r]) > .05 && (e = !0), a.style.transform = `translateY(${s[r].toFixed(2)}px)`;
          }), a = e || t.inside ? requestAnimationFrame(n) : 0;
        },
        i = s => {
          let r = e.getBoundingClientRect();
          t.x = (s.clientX - r.left) / r.width * e.offsetWidth, t.y = (s.clientY - r.top) / r.height * e.offsetHeight, t.inside = !0, a || (a = requestAnimationFrame(n));
        },
        l = () => {
          t.inside = !1, a || (a = requestAnimationFrame(n));
        };
      return e.addEventListener("mousemove", i), e.addEventListener("mouseleave", l), () => {
        e.removeEventListener("mousemove", i), e.removeEventListener("mouseleave", l), cancelAnimationFrame(a);
      };
    }, []);
    let c = 0,
      d = i.join("").replace(/ /g, "").length;
    return <div ref={a} className="relative h-full w-full [perspective:1600px]">{<div ref={l} className="pointer-events-none absolute left-[25%] top-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.25)_0%,rgba(229,56,59,0.12)_40%,rgba(0,0,0,0)_70%)] blur-[90px]" />}{<div ref={r} className="relative flex flex-col gap-[34px] [transform-style:preserve-3d]">{i.map(s => <div className="flex items-end">{s.split("").map((a, r) => {
            if (" " === a) return <span style={{
              width: 42
            }} />;
            let i = c++;
            return <span ref={e => {
              o.current[i] = e;
            }} className="block will-change-transform">{<v ch={a} size={210} index={i} total={d} entered={e} video={n[i % n.length]} />}</span>;
          })}</div>)}</div>}</div>;
  }
  function v({
    ch: e,
    size: a,
    index: r,
    total: n,
    entered: i,
    video: c
  }) {
    let d = `ltr-${useId().replace(/[^a-zA-Z0-9]/g, "")}`,
      m = useRef(null),
      [p, h] = useState(!1),
      [f, u] = useState({
        w: .42 * a,
        asc: .74 * a
      });
    useEffect(() => {
      let t = () => {
        let t = document.createElement("canvas").getContext("2d");
        t && (t.font = `${a}px Anton`, u({
          w: t.measureText(e).width,
          asc: t.measureText("H").actualBoundingBoxAscent || .74 * a
        }));
      };
      t();
      let s = document.fonts;
      return s?.ready.then(t), s?.addEventListener?.("loadingdone", t), () => s?.removeEventListener?.("loadingdone", t);
    }, [e, a]);
    let x = F(),
      g = x ? 0 : 80 * r,
      b = {
        x: 0,
        y: f.asc,
        fontFamily: "Anton, sans-serif",
        fontSize: a
      };
    return <span onMouseEnter={() => {
      let e = m.current;
      e && (e.src || (e.src = c.src), e.currentTime = 0, e.play().catch(() => {}), h(!0));
    }} onMouseLeave={() => {
      let e = m.current;
      e && (e.pause(), e.currentTime = 0), h(!1);
    }} className="relative inline-block shrink-0" style={{
      width: f.w,
      height: f.asc,
      transform: i ? "scale(1)" : "scale(0)",
      opacity: +!!i,
      transformOrigin: "50% 60%",
      transition: `transform 1100ms cubic-bezier(0.34,1.7,0.5,1) ${g}ms, opacity 400ms ease ${g}ms`
    }}>{<svg width={f.w} height={f.asc} className="absolute left-0 top-0 overflow-visible" aria-hidden={!0}>{<defs>{<clipPath id={d}>{<text {...b}>{e}</text>}</clipPath>}</defs>}{<text {...b} style={{
          fill: i ? l : o,
          opacity: +!p,
          transition: `fill 0s linear ${i ? x ? 0 : (n - 1) * 80 + 800 + 90 * r : 0}ms`
        }}>{e}</text>}</svg>}{<span className="absolute left-0 top-0 block" style={{
        width: f.w,
        height: f.asc,
        clipPath: `url(#${d})`,
        opacity: +!!p
      }}>{<video ref={m} poster={c.poster} muted={!0} loop={!0} playsInline={!0} preload="none" className="h-full w-full object-cover" />}</span>}</span>;
  }
  function w({
    entered: e
  }) {
    return <div className="relative mx-auto max-w-[1100px] px-5 pb-14 pt-[104px] sm:px-10 md:flex md:min-h-[100svh] md:flex-col md:justify-center md:pb-16 md:pt-[110px]">{<div>{<C>{<R className="text-[#F3EEE5]/70">Novelist · Essayist · Copywriter</R>}</C>}{<h1 className="mt-5 font-['Anton',sans-serif] text-[clamp(58px,15.5vw,140px)] uppercase leading-[0.9] md:text-[min(10vw,120px)]">{i.map((s, a) => <span className="block whitespace-nowrap">{s.split("").map((s, r) => <span className="inline-block" style={{
              transform: e ? "scale(1)" : "scale(0)",
              color: e ? l : o,
              transition: `transform 1000ms cubic-bezier(0.34,1.7,0.5,1) ${(5 * a + r) * 70}ms, color 0s linear ${1400 + (5 * a + r) * 80}ms`
            }}>{" " === s ? " " : s}</span>)}</span>)}</h1>}{<g active={e} className="-mt-1 text-[clamp(52px,14vw,96px)]" rotate={-4} />}{<C delay={200}>{<p className="mt-7 max-w-[560px] text-[17px] leading-[1.55] text-[#F3EEE5]/70 md:text-[19px]">{d}</p>}</C>}{<C delay={300}>{<div className="mt-7 flex flex-wrap gap-3">{<I href="#contact" variant="redOnDark" small={!0}>Start a project</I>}{<I href="#portfolio" variant="outlineLight" small={!0}>See my work</I>}</div>}</C>}</div>}</div>;
  }
  function y({
    onDone: e
  }) {
    _();
    let [a, n] = useState(0),
      [i, l] = useState(0),
      [o, c] = useState(!1),
      [d, u] = useState(!1),
      x = useRef(e);
    x.current = e;
    let g = useMemo(() => m.map(e => {
      var t;
      let s;
      return t = e.mask, s = "", t.forEach((e, t) => e.split("").forEach((e, a) => {
        "#" === e && (s += `<rect x='${a}' y='${t}' width='1.01' height='1.01'/>`);
      })), `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 5' preserveAspectRatio='none'>${s}</svg>`)}")`;
    }), []);
    if (useEffect(() => {
      let e = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        t = document.documentElement,
        s = t.style.overflow;
      t.style.overflow = "hidden", new Image().src = r;
      let a = e ? 300 : h,
        i = performance.now(),
        o = 0,
        d = [],
        f = r => {
          let h = r - i,
            g = Math.min(1, h / a);
          n(Math.round(100 * (g < .5 ? 4 * g * g * g : 1 - Math.pow(-2 * g + 2, 3) / 2)));
          let b = 0,
            v = p[p.length - 1][0];
          for (let [e, t] of p) if (h < (b += t)) {
            v = e;
            break;
          }
          l(e ? m.length - 1 : v), g < 1 ? o = requestAnimationFrame(f) : d.push(window.setTimeout(() => c(!0), 250 * !e), window.setTimeout(() => x.current(), 450 * !e), window.setTimeout(() => {
            u(!0), t.style.overflow = s;
          }, e ? 50 : 900));
        };
      return o = requestAnimationFrame(f), () => {
        cancelAnimationFrame(o), d.forEach(clearTimeout), t.style.overflow = s;
      };
    }, []), d) return null;
    let b = "font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase leading-[1.7] tracking-[0.06em]",
      v = i >= 0 ? m[i] : null;
    return <div aria-hidden={!0} className="fixed inset-0 z-[100] overflow-hidden bg-[#0A0908] font-['Inter_Tight',sans-serif] text-[#F3EEE5] antialiased" style={{
      opacity: +!o,
      transition: "opacity 600ms cubic-bezier(0.45,0,0.55,1)"
    }}>{<div className={`absolute left-5 top-5 flex gap-8 md:left-10 md:top-8 ${b}`}>{<div>{<p className="text-[#E5383B]">Year:</p>}{<p className="opacity-0">.</p>}{<p className="text-[#E5383B]">Desk of</p>}</div>}{<div>{<p>2009 —</p>}{<p className="opacity-0">.</p>}{<p>Elias Ward</p>}</div>}{<div className="hidden text-[#E5383B] sm:block">{<p className="ml-3">Story</p>}{<p>Novelist</p>}{<p className="ml-9">From a blank page</p>}{<p className="ml-3">to twelve books.</p>}</div>}</div>}{<div className={`absolute right-5 top-5 hidden text-right md:right-10 md:top-8 md:block ${b}`}>{<p>Expression</p>}{<p className="mr-9">Imagination</p>}</div>}{<div className="absolute left-1/2 top-[54%] aspect-square w-[min(78vw,62vh)] -translate-x-1/2 -translate-y-1/2">{v && <div className="absolute inset-0 isolate" style={{
          WebkitMaskImage: g[i],
          maskImage: g[i],
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%"
        }}>{<div className="absolute inset-0 grayscale contrast-[1.25]" style={{
            backgroundColor: "#0A0908",
            backgroundImage: `url(${r})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${100 * v.z}% auto`,
            backgroundPosition: `${v.x}% ${v.y}%`
          }} />}{<div className="absolute inset-0 bg-[#E5383B] mix-blend-multiply" />}</div>}</div>}{<div className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-screen" style={{
        backgroundImage: f
      }} />}{<div className={`absolute bottom-6 left-5 md:bottom-8 md:left-10 ${b}`}>{<p>Writer</p>}{<p>Portfolio</p>}</div>}{<div className="absolute bottom-4 right-5 flex items-end gap-2 font-['Anton',sans-serif] uppercase leading-none md:bottom-6 md:right-10">{<span className="pb-2 text-[18px] md:text-[26px]">Loading</span>}{<span className="w-[1.9em] text-right text-[72px] tabular-nums text-[#E5383B] md:text-[128px]">{a}</span>}{<span className="pb-2 text-[18px] md:text-[26px]">%</span>}</div>}{<div className="absolute bottom-[34px] left-1/2 hidden h-px w-[22vw] -translate-x-1/2 bg-[#F3EEE5]/10 md:block">{<div className="h-full bg-[#BFACA0]" style={{
          width: `${a}%`
        }} />}</div>}</div>;
  }
  function j() {
    _();
    let e = k(),
      a = N() / E,
      [r, n] = useState(!1),
      [i, l] = useState(!1),
      [o, d] = useState(!1);
    useEffect(() => {
      let e = window.scrollY,
        t = () => {
          let t = window.scrollY;
          n(t > 40);
          let s = t > (document.getElementById("top")?.offsetHeight ?? window.innerHeight) * .6;
          Math.abs(t - e) > 4 && (l(s && t > e), e = t), s || l(!1);
        };
      return t(), window.addEventListener("scroll", t, {
        passive: !0
      }), () => window.removeEventListener("scroll", t);
    }, []);
    let m = i && !o,
      p = `transition-[background-color,backdrop-filter,border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${m ? "-translate-y-full" : "translate-y-0"} ${r || o ? "bg-[#0F0E0C]/85 backdrop-blur-md border-b border-[#F3EEE5]/10" : "bg-transparent border-b border-transparent"}`,
      h = <a href="#top" className="font-['Anton',sans-serif] uppercase tracking-[0.02em] text-[#F3EEE5]">Elias Ward{<span className="text-[#E5383B]">.</span>}</a>;
    return e ? <header className={`fixed left-0 top-0 z-50 w-full font-['Inter_Tight',sans-serif] antialiased ${p}`} style={{
      height: 64 * a
    }}>{<div className="absolute left-0 top-0 flex items-center" style={{
        width: E,
        height: 64,
        transform: `scale(${a})`,
        transformOrigin: "top left"
      }}>{<div style={M(40, 18)} className="text-[30px] leading-none">{h}</div>}{<nav style={M(520, 21)} className="flex gap-10 text-[15px] min-[1200px]:text-[17px] text-[#F3EEE5]/75">{c.map(e => <a href={e.href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 hover:bg-[length:100%_1px] hover:text-[#E5383B]">{e.label}</a>)}</nav>}{<div style={M(1376, 7)}>{<I href="#contact" variant="creamOnDark" small={!0}>Let's talk</I>}</div>}</div>}</header> : <header className={`fixed left-0 top-0 z-50 w-full font-['Inter_Tight',sans-serif] antialiased ${p}`}>{<div className="flex h-[58px] items-center justify-between px-5 sm:px-8">{<div className="text-[24px] leading-none">{h}</div>}{<button type="button" aria-label={o ? "Close menu" : "Open menu"} aria-expanded={o} onClick={() => d(e => !e)} className="relative h-10 w-10 rounded-full border border-[#F3EEE5]/25">{<span className={`absolute left-1/2 top-1/2 h-[1.5px] w-5 -translate-x-1/2 bg-[#F3EEE5] transition-transform duration-300 ${o ? "rotate-45" : "-translate-y-[4px]"}`} />}{<span className={`absolute left-1/2 top-1/2 h-[1.5px] w-5 -translate-x-1/2 bg-[#F3EEE5] transition-transform duration-300 ${o ? "-rotate-45" : "translate-y-[4px]"}`} />}</button>}</div>}{<div className={`overflow-hidden transition-[max-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${o ? "max-h-[480px]" : "max-h-0"}`}>{<nav className="flex flex-col px-5 pb-6">{c.map(e => <a href={e.href} onClick={() => d(!1)} className="border-b border-[#F3EEE5]/10 py-4 font-['Anton',sans-serif] text-[30px] uppercase leading-none text-[#F3EEE5] transition-colors hover:text-[#E5383B]">{e.label}</a>)}{<div className="mt-6">{<I href="#contact" variant="redOnDark" small={!0} onClick={() => d(!1)}>Let's talk</I>}</div>}</nav>}</div>}</header>;
  }
  let E = 1600;
  function F() {
    let [e, t] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return useEffect(() => {
      let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
        s = () => t(e.matches);
      return e.addEventListener("change", s), () => e.removeEventListener("change", s);
    }, []), e;
  }
  function N() {
    let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : E);
    return useEffect(() => {
      let e = () => t(document.documentElement.clientWidth);
      return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
    }, []), e;
  }
  function k() {
    return N() >= 1200;
  }
  function M(e, t, s, a) {
    return {
      position: "absolute",
      left: e,
      top: t,
      width: s,
      height: a
    };
  }
  function B({
    height: e,
    children: s
  }) {
    let a = N() / E;
    return <div className="relative w-full overflow-hidden" style={{
      height: e * a
    }}>{<div className="absolute left-0 top-0" style={{
        width: E,
        height: e,
        transform: `scale(${a})`,
        transformOrigin: "top left"
      }}>{s}</div>}</div>;
  }
  function _() {
    useEffect(() => {
      if (document.querySelector(`link[href="${a}"]`)) return;
      let e = document.createElement("link");
      e.rel = "stylesheet", e.href = a, document.head.appendChild(e);
    }, []);
  }
  function $({
    id: e,
    className: s,
    desktop: a,
    mobile: r,
    as: n = "section",
    label: i
  }) {
    _();
    let l = k();
    return <n id={e} aria-label={i} className={`relative font-['Inter_Tight',sans-serif] antialiased ${s}`}>{l ? a : r}</n>;
  }
  function A(e = .15) {
    let t = useRef(null),
      [a, r] = useState(!1);
    return useEffect(() => {
      let s = t.current;
      if (!s) return;
      let a = new IntersectionObserver(([e]) => r(e.isIntersecting), {
        threshold: e
      });
      return a.observe(s), () => a.disconnect();
    }, [e]), [t, a];
  }
  function C({
    children: e,
    delay: s = 0,
    className: a = "",
    style: r
  }) {
    let [n, i] = A(.15),
      l = F(),
      o = i || l,
      c = "cubic-bezier(0.16,1,0.3,1)";
    return <div ref={n} className={a} style={{
      ...r,
      opacity: +!!o,
      transform: o ? "none" : "translateY(48px) scale(0.97)",
      filter: o ? "none" : "blur(8px)",
      transition: l ? "none" : `opacity 1200ms ${c} ${s}ms, transform 1400ms ${c} ${s}ms, filter 1000ms ${c} ${s}ms`
    }}>{e}</div>;
  }
  function S({
    className: e = "",
    size: s = 16
  }) {
    return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
  }
  let L = {
      redOnDark: {
        front: "bg-[#FFF8F0] text-[#FB4E2B]",
        back: "bg-[#FB4E2B] text-[#FFF8F0]",
        dotF: "bg-[#FB4E2B]",
        dotB: "bg-[#FFF8F0]"
      },
      creamOnDark: {
        front: "bg-[#FFF8F0] text-[#FB4E2B]",
        back: "bg-[#FB4E2B] text-[#FFF8F0]",
        dotF: "bg-[#FB4E2B]",
        dotB: "bg-[#FFF8F0]"
      },
      outlineLight: {
        front: "bg-transparent text-[#FFF8F0] shadow-[inset_0_0_0_1px_rgba(255,248,240,0.45)]",
        back: "bg-[#FFF8F0] text-[#FB4E2B]",
        dotF: "bg-[#FFF8F0]",
        dotB: "bg-[#FB4E2B]"
      },
      dark: {
        front: "bg-[#0F0E0C] text-[#FFF8F0]",
        back: "bg-[#FB4E2B] text-[#FFF8F0]",
        dotF: "bg-[#FB4E2B]",
        dotB: "bg-[#0F0E0C]"
      },
      red: {
        front: "bg-[#FB4E2B] text-[#FFF8F0]",
        back: "bg-[#0F0E0C] text-[#FFF8F0]",
        dotF: "bg-[#FFF8F0]",
        dotB: "bg-[#FB4E2B]"
      },
      cream: {
        front: "bg-[#FFF8F0] text-[#FB4E2B]",
        back: "bg-[#FB4E2B] text-[#FFF8F0]",
        dotF: "bg-[#FB4E2B]",
        dotB: "bg-[#FFF8F0]"
      },
      outlineDark: {
        front: "bg-transparent text-[#0F0E0C] shadow-[inset_0_0_0_1px_rgba(15,14,12,0.4)]",
        back: "bg-[#0F0E0C] text-[#FFF8F0]",
        dotF: "bg-[#0F0E0C]",
        dotB: "bg-[#FB4E2B]"
      }
    },
    z = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
  function I({
    children: e,
    href: s = "#contact",
    variant: a = "redOnDark",
    small: r = !1,
    type: n,
    onClick: i
  }) {
    let l = L[a],
      o = r ? 50 : 62,
      c = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
      d = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
      m = e => z.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
      p = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${c} ${r ? "px-7" : "px-9"}`}>{e}{<S />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${d} ${c} ${l.front}`} style={{
            transform: `translateZ(${o / 2}px)`
          }}>{m(l.dotF)}{e}{<S />}</span>}{<span className={`${d} ${c} ${l.back}`} style={{
            transform: `rotateX(-90deg) translateZ(${o / 2}px)`
          }}>{m(l.dotB)}{e}{<S className="-rotate-45" />}</span>}</span>}</React.Fragment>,
      h = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
      f = {
        height: o,
        "--half": `${o / 2}px`
      };
    return n ? <button type={n} onClick={i} className={h} style={f}>{p}</button> : <a href={s} onClick={i} className={h} style={f}>{p}</a>;
  }
  function R({
    children: e,
    className: s = ""
  }) {
    let [a, r] = A(.3),
      n = F(),
      i = r || n,
      l = e.split(" "),
      o = 0;
    return <p ref={a} onMouseEnter={() => {
      let e = a.current;
      e && !n && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
        e.animate([{
          transform: "rotate(0deg)",
          opacity: 1
        }, {
          transform: "rotate(-45deg)",
          opacity: 0,
          offset: .45
        }, {
          transform: "rotate(0deg)",
          opacity: 1
        }], {
          duration: 640,
          delay: 18 * t,
          easing: "cubic-bezier(0.34,1.4,0.64,1)"
        });
      });
    }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{l.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
            let s = o++;
            return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
              transform: i ? "rotate(0deg)" : "rotate(-45deg)",
              opacity: +!!i,
              transition: n ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
            }}>{e}</span>;
          })}</span>}{s < l.length - 1 ? " " : ""}</span>)}</p>;
  }
  export default (function () {
    let [e, a] = useState(!1),
      [r, n] = A(.2),
      i = e && n;
    return useEffect(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
      let e = document.documentElement,
        t = e.style.scrollBehavior;
      e.style.scrollBehavior = "auto";
      let s = window.scrollY,
        a = window.scrollY,
        r = !1,
        n = null,
        i = performance.now(),
        l = t => {
          if (t.ctrlKey || t.defaultPrevented) return;
          if ("hidden" === e.style.overflow) return void t.preventDefault();
          let i = 1 === t.deltaMode ? 40 * t.deltaY : 2 === t.deltaMode ? t.deltaY * window.innerHeight : t.deltaY;
          Math.abs(t.deltaX) > Math.abs(i) || ((e, t) => {
            for (; e && e !== document.body;) {
              let s = getComputedStyle(e);
              if (/(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 1 && (t > 0 && e.scrollTop + e.clientHeight < e.scrollHeight - 1 || t < 0 && e.scrollTop > 0)) return !0;
              e = e.parentElement;
            }
            return !1;
          })(t.target, i) || (t.preventDefault(), n && (n = null, s = a = window.scrollY), r || (s = a = window.scrollY), s = Math.max(0, Math.min(e.scrollHeight - window.innerHeight, s + i)), r = !0);
        },
        o = () => {
          r || n || (s = a = window.scrollY);
        },
        c = t => {
          let s = t.target.closest?.('a[href^="#"]');
          if (!s || t.defaultPrevented || 0 !== t.button || t.metaKey || t.ctrlKey) return;
          let a = s.getAttribute("href").slice(1),
            i = a ? document.getElementById(a) : null;
          if (!i && a) return;
          t.preventDefault();
          let l = Math.max(0, Math.min(e.scrollHeight - window.innerHeight, i ? i.getBoundingClientRect().top + window.scrollY : 0)),
            o = window.scrollY;
          r = !1, n = {
            from: o,
            to: l,
            start: performance.now(),
            dur: Math.min(1800, Math.max(900, .12 * Math.abs(l - o)))
          }, history.replaceState(null, "", a ? `#${a}` : " ");
        },
        d = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            a = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(a) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              p: r
            }), t.sort((e, t) => e.p - t.p), s || (s = requestAnimationFrame(a)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(e => {
          let t = Math.min(.05, (e - i) / 1e3);
          if (i = e, n) {
            let t = Math.min(1, (e - n.start) / n.dur),
              r = 1 === t ? 1 : 1 - Math.pow(2, -10 * t);
            a = s = n.from + (n.to - n.from) * r, window.scrollTo(0, a), 1 === t && (n = null);
            return;
          }
          if (!r) return;
          let l = 1 - Math.pow(.9, 60 * t);
          a += (s - a) * l, .4 > Math.abs(s - a) && (a = s, r = !1), window.scrollTo(0, a);
        }, -10);
      return window.addEventListener("wheel", l, {
        passive: !1
      }), window.addEventListener("scroll", o, {
        passive: !0
      }), document.addEventListener("click", c), () => {
        d(), window.removeEventListener("wheel", l), window.removeEventListener("scroll", o), document.removeEventListener("click", c), e.style.scrollBehavior = t;
      };
    }, []), <React.Fragment>{<y onDone={() => a(!0)} />}{<j />}{<div ref={r}>{<$ id="top" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<React.Fragment>{<x />}{<u entered={i} />}</React.Fragment>} mobile={<React.Fragment>{<x />}{<w entered={i} />}</React.Fragment>} />}</div>}</React.Fragment>;
  });