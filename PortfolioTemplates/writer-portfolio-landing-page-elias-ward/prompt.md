## Add Template: Writer Portfolio Landing Page Elias Ward

### File 1 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section01_HeaderHero.tsx

```tsx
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
```

### File 2 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://images.unsplash.com/photo-1676278746065-487aa8848410?auto=format&fit=crop&w=1000&q=80",
  a = ["I grew up in a house with more books than chairs, filled my first notebook at nine and never really stopped. Since 2009 I have published twelve books, written for magazines on three continents and helped founders find the words for what they are building.", "Today I split my time between fiction, long-form essays and a small number of brand projects each year. Whatever the format, my job is the same: find the true story, cut everything that gets in its way, and make every sentence earn its place."],
  i = [{
    label: "Based in",
    value: "Lisbon, Portugal"
  }, {
    label: "Writing since",
    value: "2009"
  }, {
    label: "Languages",
    value: "English, Portuguese"
  }, {
    label: "Genres",
    value: "Fiction, Essays, Brand"
  }];
function Comp_L({
  className: e
}) {
  return <p className={`font-['Anton',sans-serif] uppercase leading-[1.02] tracking-[0.005em] ${e}`}>I write the way a good friend talks — clearly, honestly, and with just enough {<span className="text-[#E5383B]">mischief</span>} to keep you turning the page.</p>;
}
function Comp_O() {
  return <Comp_X height={1150}>{<h2 className="sr-only">About the writer</h2>}{<Comp_F style={Comp_P(40, 128, 400)}>{<Comp_W className="text-[#0F0E0C]/70">(01) About the writer</Comp_W>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(520, 110, 1040)}>{<Comp_L className="text-[60px]" />}</Comp_F>}{<Comp_F delay={100} style={Comp_P(40, 440, 440, 600)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward working at his typewriter" className="h-full w-full object-cover object-[40%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</Comp_F>}{<p style={Comp_P(40, 1056, 440)} className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">At the desk — most mornings, 6am to noon</p>}{<Comp_F delay={200} style={Comp_P(520, 440, 300, 380)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?auto=format&fit=crop&w=800&q=80" alt="Vintage typewriter on a wooden floor" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />}</div>}</Comp_F>}{<div style={Comp_P(880, 440, 680)} className="space-y-6">{a.map((e, s) => <Comp_F delay={200 + 100 * s}>{<p className="text-[18px] min-[1200px]:text-[21px] leading-[1.65] text-[#0F0E0C]/75">{e}</p>}</Comp_F>)}{<Comp_F delay={400}>{<p className="pt-2 font-['Instrument_Serif',serif] text-[56px] italic leading-none text-[#E5383B]">Elias Ward</p>}</Comp_F>}</div>}{<div style={Comp_P(520, 872, 1040)} className="grid grid-cols-4 border-t border-[#0F0E0C]/15">{i.map((e, s) => <Comp_F delay={100 * s} className="pt-5">{<p className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">{e.label}</p>}{<p className="mt-2 text-[20px] min-[1200px]:text-[22px] font-medium">{e.value}</p>}</Comp_F>)}</div>}{<Comp_F delay={200} style={Comp_P(520, 990)}>{<Comp_V href="#portfolio" variant="dark">Read my work</Comp_V>}</Comp_F>}</Comp_X>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_W className="text-[#0F0E0C]/70">(01) About the writer</Comp_W>}</Comp_F>}{<Comp_F delay={200}>{<Comp_L className="mt-6 text-[34px] md:text-[52px]" />}</Comp_F>}{<Comp_F delay={100}>{<div className="mt-10 aspect-[4/5] overflow-hidden rounded-[4px] md:aspect-[16/10]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward working at his typewriter" className="h-full w-full object-cover object-[40%_50%]" />}</div>}</Comp_F>}{<div className="mt-8 space-y-5 md:grid md:grid-cols-2 md:gap-10 md:space-y-0">{a.map((e, s) => <Comp_F delay={100 * s}>{<p className="text-[16px] leading-[1.65] text-[#0F0E0C]/75 md:text-[18px]">{e}</p>}</Comp_F>)}</div>}{<Comp_F>{<p className="mt-5 font-['Instrument_Serif',serif] text-[44px] italic leading-none text-[#E5383B]">Elias Ward</p>}</Comp_F>}{<div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#0F0E0C]/15 pt-6 md:grid-cols-4">{i.map((e, s) => <Comp_F delay={80 * s}>{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">{e.label}</p>}{<p className="mt-1 text-[17px] font-medium md:text-[19px]">{e.value}</p>}</Comp_F>)}</div>}{<Comp_F>{<div className="mt-10">{<Comp_V href="#portfolio" variant="dark" small={!0}>Read my work</Comp_V>}</div>}</Comp_F>}</div>;
}
function Comp_D() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_M() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_M() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_M() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_H(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_H(.15),
    Comp_L = Comp_D(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let b = {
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
  j = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function Comp_V({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let Comp_L = b[n],
    Comp_O = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => j.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_G />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${Comp_L.front}`} style={{
          transform: `translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotF)}{e}{<Comp_G />}</span>}{<span className={`${Comp_D} ${Comp_C} ${Comp_L.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotB)}{e}{<Comp_G className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: Comp_O,
      "--half": `${Comp_O / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</a>;
}
function Comp_W({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_D(),
    i = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section02_About() {
  return <Comp_U id="about" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 3 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section03_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = ["Read widely.", "Quoted often."],
  a = "In a world of endless content, the rare thing is a sentence worth keeping. My work has been read, heard and reviewed by publications on three continents.",
  i = [{
    name: "The Paper Review",
    style: "font-['Instrument_Serif',serif] italic text-[30px]"
  }, {
    name: "NORTHLIGHT",
    style: "font-['JetBrains_Mono',monospace] text-[20px] min-[1200px]:text-[22px] font-medium tracking-[0.1em]"
  }, {
    name: "Margin Notes",
    style: "font-['Instrument_Serif',serif] text-[30px]"
  }, {
    name: "Kestrel Weekly",
    style: "text-[22px] font-semibold tracking-[-0.02em]"
  }, {
    name: "The Long Read Co.",
    style: "font-['Instrument_Serif',serif] italic text-[30px]"
  }, {
    name: "INKWELL RADIO",
    style: "font-['JetBrains_Mono',monospace] text-[20px] min-[1200px]:text-[22px] font-medium tracking-[0.1em]"
  }];
function Comp_L({
  compact: e = !1
}) {
  let n = useRef(null),
    r = useRef(null),
    [a, i] = useState(!0),
    [Comp_O, Comp_C] = useState(!1);
  return <div onClick={() => {
    let e = n.current;
    e && (e.paused ? (e.play(), i(!0)) : (e.pause(), i(!1)));
  }} onMouseMove={e => {
    let t = e.currentTarget.getBoundingClientRect(),
      s = r.current;
    if (!s) return;
    let n = e.currentTarget.offsetWidth / t.width || 1,
      a = e.currentTarget.offsetHeight / t.height || 1;
    s.style.transform = `translate(${(e.clientX - t.left) * n}px, ${(e.clientY - t.top) * a}px) translate(-50%, -50%)`;
  }} onMouseEnter={() => Comp_C(!0)} onMouseLeave={() => Comp_C(!1)} className="relative h-full w-full cursor-none overflow-hidden rounded-[4px] bg-[#1b1a17]">{<video ref={n} src="https://videos.pexels.com/video-files/4872863/4872863-hd_1280_720_25fps.mp4" poster="https://images.pexels.com/videos/4872863/education-hand-writing-home-man-4872863.jpeg?auto=compress&w=1600" autoPlay={!0} muted={!0} loop={!0} playsInline={!0} preload="metadata" className="h-full w-full object-cover" />}{<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,14,12,0)_55%,rgba(15,14,12,0.7)_100%)]" />}{<div ref={r} className={`pointer-events-none absolute left-0 top-0 flex items-center justify-center rounded-full bg-[#F3EEE5] font-['JetBrains_Mono',monospace] uppercase text-[#0F0E0C] transition-[opacity,width,height] duration-300 ${e ? "h-16 w-16 text-[10px] min-[1200px]:text-[15px]" : "h-24 w-24 text-[12px] min-[1200px]:text-[15px]"} ${Comp_O ? "opacity-100" : "opacity-0"}`}>{a ? "Pause" : "Play"}</div>}{e && <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-[#F3EEE5] px-3 py-1 font-['JetBrains_Mono',monospace] text-[10px] min-[1200px]:text-[15px] uppercase text-[#0F0E0C]">{a ? "Tap to pause" : "Tap to play"}</span>}</div>;
}
function Comp_O() {
  var e, n;
  let Comp_O,
    Comp_C = useRef(null),
    Comp_M = useRef(null),
    Comp_U = useRef(null),
    Comp_H = useRef({
      cur: 0
    }),
    j = Comp_D();
  return e = Comp_C, n = e => {
    let t = e.height - window.innerHeight,
      s = Math.max(0, Math.min(1, t > 0 ? -e.top / t : 0)),
      n = Comp_H.current;
    n.cur += (s - n.cur) * (j ? 1 : .035);
    let r = n.cur,
      a = r < .5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2;
    Comp_M.current && (Comp_M.current.style.width = `${100 - 66.7 * a}%`, Comp_M.current.style.height = `${100 - 65 * a}%`), Comp_U.current && (Comp_U.current.style.opacity = String(Math.max(0, 1 - 3 * a)));
  }, (Comp_O = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_O.current(t.getBoundingClientRect(), s);
      },
      a = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (n = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              Comp_P: r
            }), t.sort((e, t) => e.Comp_P - t.Comp_P), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(r)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return a.observe(t), Comp_O.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_X height={1500}>{<Comp_F style={Comp_P(40, 100, 400)}>{<Comp_B className="text-[#F3EEE5]/70">(02) Featured in</Comp_B>}</Comp_F>}{<div style={Comp_P(40, 140, 1520)}>{<Comp_G as="h2" lines={r} className="font-['Anton',sans-serif] text-[124px] uppercase leading-[0.92]" />}</div>}{<div style={Comp_P(40, 900, 900, 540)} className="flex flex-col justify-end pr-10">{<p className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">( As featured in )</p>}{<p className="mt-5 max-w-[640px] text-[26px] font-medium leading-[1.3] tracking-[-0.02em] text-[#F3EEE5]/90">{a}</p>}{<div className="mt-9 grid max-w-[700px] grid-cols-3 gap-x-10 gap-y-5 text-[#F3EEE5]/70">{i.map(e => <span className={`whitespace-nowrap leading-none transition-colors hover:text-[#F3EEE5] ${e.style}`}>{e.name}</span>)}</div>}</div>}{<div style={Comp_P(40, 400, 1520, 1040)} className="flex items-end justify-end">{<div ref={Comp_M} className="relative h-full w-full">{<Comp_L />}{<div ref={Comp_U} className="pointer-events-none absolute bottom-10 left-10">{<p className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/75">{<span className="text-[#E5383B]">●</span>}  Now writing</p>}{<p className="mt-2 font-['Anton',sans-serif] text-[76px] uppercase leading-none">The Quiet Hour</p>}{<p className="mt-2 text-[17px] min-[1200px]:text-[20px] text-[#F3EEE5]/75">A novel about a lighthouse keeper and the last letter he never sent — out spring 2027.</p>}</div>}</div>}</div>}</Comp_X>}</div>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_B className="text-[#F3EEE5]/70">(02) Featured in</Comp_B>}</Comp_F>}{<Comp_G as="h2" lines={r} className="mt-5 font-['Anton',sans-serif] text-[52px] uppercase leading-[0.92] md:text-[96px]" />}{<Comp_F className="mt-10">{<div className="aspect-[4/5] w-full md:aspect-[16/9]">{<Comp_L compact={!0} />}</div>}</Comp_F>}{<Comp_F>{<p className="mt-10 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">( As featured in )</p>}{<p className="mt-4 max-w-[720px] text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#F3EEE5]/90 md:text-[24px]">{a}</p>}</Comp_F>}{<div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 text-[#F3EEE5]/70 md:grid-cols-3">{i.map((e, s) => <Comp_F delay={60 * s}>{<span className={`block whitespace-nowrap leading-none [zoom:0.8] ${e.style}`}>{e.name}</span>}</Comp_F>)}</div>}</div>;
}
function Comp_D() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_M() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_M() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_M() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_H(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_H(.15),
    Comp_L = Comp_D(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [i, Comp_L] = Comp_H(.2),
    Comp_O = Comp_D(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_D(),
    i = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section03_Testimonials() {
  return <Comp_U id="featured" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 4 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section04_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = (e, t = 600) => `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=${t}&q=75`,
  a = [{
    title: "The Salt Archive",
    category: "Book",
    year: "2025",
    text: "A family saga set along Portugal's Atlantic coast, shortlisted for the Atlantic Fiction Prize.",
    img: "1491841573634-28140fc7ced7"
  }, {
    title: "On Slowness",
    category: "Essays",
    year: "2024",
    text: "Twelve essays on attention, long walks and the lost art of doing one thing at a time.",
    img: "1455390582262-044cdead277a"
  }, {
    title: "Northfield Coffee — Brand Voice",
    category: "Brand copy",
    year: "2024",
    text: "Full verbal identity, tagline system and packaging copy for a specialty coffee roaster.",
    img: "1586943759341-be5595944989"
  }, {
    title: "The Last Typesetters",
    category: "Journalism",
    year: "2023",
    text: "A long-form feature on Lisbon's final hot-metal print shops and the people keeping them alive.",
    img: "1769167693699-ff3e3b91abb5"
  }, {
    title: "Rooms Full of Books",
    category: "Essays",
    year: "2022",
    text: "A personal history of libraries — borrowed, lost and found again — across four cities.",
    img: "1783945733752-53c02b16434a"
  }, {
    title: "Paper Lanterns",
    category: "Book",
    year: "2021",
    text: "A debut short-story collection about strangers who meet exactly once and never forget it.",
    img: "1457369804613-52c61a468e7d"
  }],
  i = ["1505682634904-d7c8d95cdc50", "1517664121940-f819957bb072", "1550399105-c4db5fb85c18", "1471107340929-a87cd0f5b5f3", "1530819568329-97653eafbbfa", "1758483225009-097478350b9e", "1595123550441-d377e017de6a", "1534289855405-ab820a118fc1", "1524668951403-d44b28200ce0", "1583913836387-ab656f4e0457", "1600181982553-ce7d36051c01", "1556566952-11eff3d06ed4", "1509824189536-24ab5d1ecb00", "1473186505569-9c61870c11f9"];
function Comp_L() {
  let e = Math.ceil(50),
    t = Math.PI * (3 - Math.sqrt(5)),
    s = [];
  for (let n = 0; n < e; n++) {
    let r = 1 - n / (e - 1) * 2,
      a = Math.sqrt(1 - r * r),
      i = t * n;
    s.push({
      Comp_X: Math.cos(i) * a,
      y: r,
      z: Math.sin(i) * a
    });
  }
  let n = s.filter(e => .55 > Math.abs(e.y)).slice(0, 20),
    r = [...a.map(e => e.img), ...i];
  return n.map((e, t) => ({
    project: t % a.length,
    img: r[t % r.length],
    lon: Math.atan2(e.Comp_X, e.z),
    lat: Math.asin(e.y),
    y: e.y,
    portrait: t % 3 == 1
  }));
}
function Comp_O() {
  let e = useRef(null),
    n = useRef(null),
    i = useRef(null),
    Comp_L = useRef(null),
    Comp_O = useRef(0),
    [Comp_M, Comp_X] = useState(null),
    Comp_U = useRef(0);
  F(e, e => {
    let t = e.width / p;
    if (!t) return;
    let s = window.innerHeight / t,
      r = Math.max(250, Math.min(2240, -e.top / t + s / 2 - 66));
    n.current && (n.current.style.transform = `translateY(${r}px)`);
    let a = Math.max(0, Math.min(1, (.75 * s - (e.top / t + 760)) / (1200 + .5 * s))),
      Comp_C = a < .5 ? 2 * a : (1 - a) * 2,
      Comp_D = Math.max(0, Math.min(1, (a - .12) / .76)),
      Comp_M = 4 * Math.PI * (Comp_D < .5 ? 4 * Comp_D * Comp_D * Comp_D : 1 - Math.pow(-2 * Comp_D + 2, 3) / 2);
    Comp_U.current += (Comp_M - Comp_U.current) * .045, i.current && (Comp_O.current = Array.from(i.current.children).reduce((e, t) => e + t.offsetWidth, 0) + 44);
    let Comp_X = Comp_O.current || 700;
    i.current && (i.current.style.width = `${Comp_X + (1520 - Comp_X) * Comp_C}px`), Comp_L.current && (Comp_L.current.style.opacity = String(1 - Math.min(1, 3 * Comp_C)));
  }), useEffect(() => {
    if (null === Comp_M) return;
    let e = () => Comp_X(null);
    return window.addEventListener("wheel", e, {
      passive: !0
    }), window.addEventListener("touchmove", e, {
      passive: !0
    }), () => {
      window.removeEventListener("wheel", e), window.removeEventListener("touchmove", e);
    };
  }, [Comp_M]);
  let Comp_G = null !== Comp_M ? a[Comp_M] : null;
  return <div ref={e}>{<Comp_F height={2500}>{<Comp_J style={Comp_H(40, 128, 400)}>{<N className="text-[#0F0E0C]/70">(03) Writing portfolio</N>}</Comp_J>}{<p style={Comp_H(1160, 128, 400)} className="text-right font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">06 projects — 2021 / 2026</p>}{<div style={Comp_H(200, 760, 1200, 1200)}>{<Comp_D onOpen={Comp_X} paused={null !== Comp_M} spin={Comp_U} />}</div>}{<div ref={n} className="pointer-events-none absolute left-0 top-0 z-10 w-[1600px]">{<h2 ref={i} className="mx-auto flex items-center justify-between whitespace-nowrap font-['Anton',sans-serif] text-[132px] uppercase leading-none">{<span>Selected</span>} {<span>Work</span>}</h2>}{<p ref={Comp_L} className="mt-5 text-center font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">( Drag to spin · Click a card to open )</p>}</div>}{Comp_G && null !== Comp_M && <div className="absolute inset-0 z-20" onClick={() => Comp_X(null)}>{<div className="absolute left-1/2 flex w-[1040px] -translate-x-1/2 items-center gap-12 rounded-[6px] bg-[#0F0E0C] p-6 text-[#F3EEE5] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" style={{
          top: 1130,
          animation: "none"
        }} onClick={e => e.stopPropagation()}>{<Comp_C src={r(Comp_G.img, 1200)} alt={Comp_G.title} />}{<div className="flex-1 pr-6">{<p className="flex gap-3 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/55">{<span>{Comp_G.category}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{Comp_G.year}</span>}</p>}{<h3 className="mt-4 font-['Anton',sans-serif] text-[52px] uppercase leading-[0.95]">{Comp_G.title}</h3>}{<p className="mt-5 text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/70">{Comp_G.text}</p>}{<div className="mt-8 flex items-center gap-6">{<E href="#contact" variant="redOnDark" small={!0}>Start a similar project</E>}{<button type="button" onClick={() => Comp_X(null)} className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60 hover:text-[#F3EEE5]">Close ✕</button>}</div>}</div>}</div>}</div>}</Comp_F>}</div>;
}
function Comp_C({
  src: e,
  alt: n
}) {
  let [r, a] = useState(!1);
  return useEffect(() => {
    let e = requestAnimationFrame(() => a(!0));
    return () => cancelAnimationFrame(e);
  }, []), <div className="h-[412px] w-[520px] shrink-0 overflow-hidden rounded-[4px]" style={{
    transform: r ? "scale(1) rotate(0deg)" : "scale(0.4) rotate(-6deg)",
    opacity: +!!r,
    transition: "transform 900ms cubic-bezier(0.16,1,0.3,1), opacity 400ms ease"
  }}>{<img loading="lazy" decoding="async" src={e} alt={n} className="h-full w-full object-cover" />}</div>;
}
function Comp_D({
  onOpen: e,
  paused: n,
  spin: i
}) {
  let Comp_O = useMemo(Comp_L, []),
    Comp_C = useRef(null),
    Comp_M = useRef(null),
    p = useRef([]),
    Comp_X = useRef({
      rot: 0,
      auto: .003,
      drag: 0,
      idle: 0,
      inside: !1,
      down: !1,
      moved: !1,
      lastX: 0,
      t: 0,
      reveal: 0,
      revealing: !1
    }),
    Comp_U = useRef(n);
  return Comp_U.current = n, F(Comp_C, (e, t) => {
    let s = Comp_X.current,
      n = Math.min(1, 60 * t);
    !s.revealing && e.top < .85 * window.innerHeight && (s.revealing = !0), s.revealing && s.reveal < 1 && (s.reveal = Math.min(1, s.reveal + t / 1.4)), s.t += .1 * t, s.inside || s.down || Comp_U.current ? s.idle = 0 : s.idle += t;
    let r = .003 * (s.idle > 1);
    s.auto += (r - s.auto) * (s.down ? .18 : .03) * n, s.drag *= Math.pow(s.down ? .9 : .94, n), s.rot += (s.drag + s.auto) * n;
    let a = s.rot + i.current;
    Comp_M.current && (Comp_M.current.style.transform = `rotateY(${a}rad)`);
    let Comp_L = 1 - Math.pow(1 - s.reveal, 3);
    Comp_O.forEach((e, t) => {
      let n = p.current[t];
      if (!n) return;
      let r = .5 * (Math.sin((s.t + 1.5 * e.y) * Math.PI * 2) + 1),
        i = Math.max(0, Math.min(1, 1.6 * Comp_L - t / Comp_O.length * .6));
      n.style.transform = `rotateY(${e.lon}rad) rotateX(${e.lat}rad) translateZ(${(440 * (1 + .054 * r) * Comp_L).toFixed(1)}px) scale(${i.toFixed(3)})`;
      let Comp_C = Math.cos(e.lat) * Math.cos(e.lon + a);
      n.style.opacity = String(((Comp_C > .25 ? 1 : Comp_C > 0 ? .1 + Comp_C / .25 * .9 : .1) * i).toFixed(3)), n.style.pointerEvents = Comp_C > .05 && i > .9 ? "auto" : "none", n.style.zIndex = String(Math.round((Comp_C + 1) * 100));
    });
  }), useEffect(() => {
    let e = Comp_X.current,
      t = t => {
        if (!e.down) return;
        let s = t.clientX - e.lastX;
        Math.abs(s) > 2 && (e.moved = !0), e.drag = Math.max(-.11, Math.min(.11, e.drag + .0035 * s)), e.lastX = t.clientX;
      },
      s = () => {
        e.down = !1;
      };
    return window.addEventListener("pointermove", t), window.addEventListener("pointerup", s), () => {
      window.removeEventListener("pointermove", t), window.removeEventListener("pointerup", s);
    };
  }, []), <div ref={Comp_C} onPointerDown={e => {
    let t = Comp_X.current;
    t.down = !0, t.moved = !1, t.lastX = e.clientX;
  }} onPointerEnter={() => Comp_X.current.inside = !0} onPointerLeave={() => Comp_X.current.inside = !1} className="relative h-full w-full cursor-grab select-none touch-pan-y active:cursor-grabbing [perspective:1200px]">{<div ref={Comp_M} className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">{Comp_O.map((s, n) => {
        let i = s.portrait ? 78 : 104,
          Comp_L = s.portrait ? 104 : 76;
        return <div ref={e => {
          p.current[n] = e;
        }} className="absolute" style={{
          width: i,
          height: Comp_L,
          left: -i / 2,
          top: -Comp_L / 2,
          opacity: 0
        }}>{<button type="button" aria-label={`Open ${a[s.project].title}`} onClick={() => {
            Comp_X.current.moved || e(s.project);
          }} className="block h-full w-full overflow-hidden bg-[#0F0E0C] p-[3px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.18]">{<img loading="lazy" decoding="async" src={r(s.img, 320)} alt="" draggable={!1} className="h-full w-full object-cover" />}</button>}</div>;
      })}</div>}</div>;
}
function Comp_M() {
  return <div className="py-20 md:py-28">{<div className="mx-auto max-w-[1100px] px-5 sm:px-10">{<Comp_J>{<N className="text-[#0F0E0C]/70">(03) Writing portfolio</N>}</Comp_J>}{<Comp_J delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[60px] uppercase leading-[0.95] md:text-[96px]">Selected work</h2>}</Comp_J>}{<p className="mt-3 font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">( Swipe to explore )</p>}</div>}{<div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-6 sm:px-10">{a.map((e, s) => <Comp_J delay={80 * s} className="w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[42vw] sm:max-w-[400px]">{<a href="#contact" className="block">{<div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#0F0E0C] p-[4px]">{<img loading="lazy" decoding="async" src={r(e.img, 700)} alt={e.title} className="h-full w-full object-cover" />}</div>}{<p className="mt-4 flex justify-between font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">{<span>{e.category}</span>}{<span>{e.year}</span>}</p>}{<h3 className="mt-2 font-['Anton',sans-serif] text-[24px] uppercase leading-[1.05] md:text-[28px]">{e.title}</h3>}{<p className="mt-2 text-[14px] leading-[1.5] text-[#0F0E0C]/65 md:text-[16px]">{e.text}</p>}</a>}</Comp_J>)}</div>}</div>;
}
let p = 1600;
function Comp_X() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_U() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : p);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_F({
  height: e,
  children: s
}) {
  let n = Comp_U() / p;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: p,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_G({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_U() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_B(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_B(.15),
    Comp_L = Comp_X(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let w = {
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
  y = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function E({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let Comp_L = w[n],
    Comp_O = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => y.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    p = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_V />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${Comp_L.front}`} style={{
          transform: `translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotF)}{e}{<Comp_V />}</span>}{<span className={`${Comp_D} ${Comp_C} ${Comp_L.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotB)}{e}{<Comp_V className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: Comp_O,
      "--half": `${Comp_O / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{p}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{p}</a>;
}
function F(e, t) {
  let n = useRef(t);
  n.current = t, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      r = performance.now(),
      a = e => {
        let s = Math.min(.05, Math.max(0, (e - r) / 1e3));
        r = e, n.current(t.getBoundingClientRect(), s);
      },
      i = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (r = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              p: r
            }), t.sort((e, t) => e.p - t.p), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(a)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return i.observe(t), n.current(t.getBoundingClientRect(), 0), () => {
      i.disconnect(), s?.();
    };
  }, [e]);
}
function N({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_B(.3),
    a = Comp_X(),
    i = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section04_About() {
  return <Comp_G id="portfolio" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_O />} mobile={<Comp_M />} />;
}
```

### File 5 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section05_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    title: "Ghostwriting",
    text: "Books and memoirs written in your voice, from the first interview to the final manuscript.",
    price: "From $18k"
  }, {
    title: "Long-form Essays",
    text: "Thoughtful features, columns and op-eds for magazines, journals and online publications.",
    price: "From $1.2k"
  }, {
    title: "Brand Storytelling",
    text: "Manifestos, About pages and verbal identities that sound like a person, not a committee.",
    price: "From $4k"
  }, {
    title: "Website Copy",
    text: "Clear, persuasive copy for landing pages, product launches and personal portfolios.",
    price: "From $2.5k"
  }, {
    title: "Editing & Coaching",
    text: "Developmental edits and one-to-one sessions for writers finishing their first book.",
    price: "From $150/hr"
  }],
  a = "Five ways to work together. Every project starts with a free 45-minute call, a clear brief and a fixed quote — no surprises.";
function Comp_I() {
  let [e, n] = useState(null);
  return <Comp_M height={1180}>{<Comp_U style={Comp_D(40, 128, 400)}>{<Comp_G className="text-[#F3EEE5]/70">(04) Writing services</Comp_G>}</Comp_U>}{<div style={Comp_D(520, 96, 1040)}>{<Comp_F as="h2" lines={[<React.Fragment>What I write {<span className="font-['Instrument_Serif',serif] normal-case italic text-[#E5383B]">for you</span>}</React.Fragment>]} className="font-['Anton',sans-serif] text-[124px] uppercase leading-[0.95]" />}</div>}{<Comp_U delay={300} style={Comp_D(520, 252, 520)}>{<p className="text-[18px] min-[1200px]:text-[21px] leading-[1.6] text-[#F3EEE5]/60">{a}</p>}</Comp_U>}{<div style={Comp_D(0, 400, 1600, 740)} onMouseLeave={() => n(null)}>{r.map((s, r) => <Comp_U delay={100 * r}>{<a href="#contact" onMouseEnter={() => n(r)} className="group relative block h-[148px] overflow-hidden border-t border-[#F3EEE5]/15">{<span className={`absolute inset-0 origin-bottom bg-[#E5383B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e === r ? "scale-y-100" : "scale-y-0"}`} />}{<span style={Comp_D(40, 62)} className="font-['JetBrains_Mono',monospace] text-[14px] min-[1200px]:text-[16px] text-[#F3EEE5]/60">0{r + 1}</span>}{<span style={Comp_D(520, 40)} className={`font-['Anton',sans-serif] text-[64px] uppercase leading-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e === r ? "translate-x-4" : ""}`}>{s.title}</span>}{<span style={Comp_D(1080, 46, 320)} className={`text-[16px] min-[1200px]:text-[19px] leading-[1.5] transition-colors ${e === r ? "text-[#FFF8F0]" : "text-[#F3EEE5]/60"}`}>{s.text}</span>}{<span style={Comp_D(1420, 62, 140)} className="flex items-center justify-end gap-3 font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase">{s.price}{<Comp_H className={`transition-transform duration-500 ${e === r ? "-rotate-45" : ""}`} />}</span>}</a>}</Comp_U>)}{<div className="border-t border-[#F3EEE5]/15" />}</div>}</Comp_M>;
}
function Comp_L() {
  let [e, n] = useState(0);
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_U>{<Comp_G className="text-[#F3EEE5]/70">(04) Writing services</Comp_G>}</Comp_U>}{<Comp_U delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[54px] uppercase leading-[0.95] md:text-[80px]">What I write {<span className="whitespace-nowrap font-['Instrument_Serif',serif] normal-case italic text-[#E5383B]">for you</span>}</h2>}</Comp_U>}{<Comp_U delay={300}>{<p className="mt-5 max-w-[620px] text-[16px] leading-[1.6] text-[#F3EEE5]/60 md:text-[18px]">{a}</p>}</Comp_U>}{<div className="mt-10">{r.map((s, r) => <Comp_U delay={80 * r}>{<div className="border-t border-[#F3EEE5]/15">{<button type="button" onClick={() => n(e === r ? -1 : r)} className="flex w-full items-center gap-4 py-5 text-left">{<span className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] text-[#F3EEE5]/50">0{r + 1}</span>}{<span className="flex-1 font-['Anton',sans-serif] text-[30px] uppercase leading-none md:text-[44px]">{s.title}</span>}{<span className={`text-[24px] text-[#E5383B] transition-transform duration-300 ${e === r ? "rotate-45" : ""}`}>+</span>}</button>}{<div className={`grid transition-[grid-template-rows] duration-500 ${e === r ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>{<div className="overflow-hidden">{<p className="max-w-[640px] pb-2 text-[15px] leading-[1.55] text-[#F3EEE5]/65 md:text-[18px]">{s.text}</p>}{<p className="pb-6 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase text-[#E5383B]">{s.price}</p>}</div>}</div>}</div>}</Comp_U>)}{<div className="border-t border-[#F3EEE5]/15" />}</div>}</div>;
}
function Comp_O() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_C() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_D(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_M({
  height: e,
  children: s
}) {
  let n = Comp_C() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_P({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_D = Comp_C() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_D ? a : Comp_I}</Comp_L>;
}
function Comp_X(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_U({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_X(.15),
    Comp_L = Comp_O(),
    Comp_C = Comp_I || Comp_L,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_C ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_D} ${s}ms, transform 1400ms ${Comp_D} ${s}ms, filter 1000ms ${Comp_D} ${s}ms`
  }}>{e}</div>;
}
function Comp_H({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_F({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_X(.2),
    Comp_C = Comp_O(),
    Comp_D = Comp_L || Comp_C;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_D ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_C ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_G({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_X(.3),
    a = Comp_O(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_C = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_C++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section05_About() {
  return <Comp_P id="services" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_I />} mobile={<Comp_L />} />;
}
```

### File 6 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section06_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    year: "'25",
    work: "The Salt Archive",
    awards: [{
      org: "Atlantic Letters",
      award: "Fiction Prize — Shortlist"
    }, {
      org: "Kestrel Book Society",
      award: "Readers' Choice"
    }, {
      org: "Lisbon Book Fair",
      award: "Novel of the Year"
    }]
  }, {
    year: "'24",
    work: "On Slowness",
    awards: [{
      org: "Northlight Review",
      award: "Essayist of the Year"
    }, {
      org: "The Paper Review",
      award: "Best Collection"
    }]
  }, {
    year: "'23",
    work: "The Last Typesetters",
    awards: [{
      org: "European Press Guild",
      award: "Gold Pen — Long-form"
    }, {
      org: "Margin Notes",
      award: "Feature of the Year"
    }]
  }, {
    year: "'22",
    work: "Northfield Coffee",
    awards: [{
      org: "Copy Awards Lisbon",
      award: "Best Brand Voice"
    }]
  }, {
    year: "'21",
    work: "Paper Lanterns",
    awards: [{
      org: "Kestrel Book Society",
      award: "Debut Collection Award"
    }, {
      org: "Inkwell Radio",
      award: "Story of the Month"
    }]
  }];
function Comp_A({
  year: e,
  work: s,
  org: n,
  award: r,
  shown: Comp_I,
  z: Comp_L
}) {
  return <div className="pointer-events-none absolute left-0 top-1/2 flex h-[210px] w-[152px] -translate-y-1/2 flex-col justify-between rounded-[3px] bg-[#FFF8F0] p-4 text-[#0F0E0C] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.5)]" style={{
    zIndex: Comp_L,
    clipPath: Comp_I ? "inset(0% 0% 0% 0%)" : Comp_L > 0 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)",
    scale: Comp_I ? "1" : "0.9",
    transition: "clip-path 700ms cubic-bezier(0.16,1,0.3,1), scale 700ms cubic-bezier(0.16,1,0.3,1)"
  }}>{<div className="flex items-start justify-between">{<span className="font-['Anton',sans-serif] text-[22px] min-[1200px]:text-[22px] leading-none">E.W.</span>}{<span className="font-['JetBrains_Mono',monospace] text-[10px] min-[1200px]:text-[12px] uppercase">20{e.slice(1)}</span>}</div>}{<div>{<p className="font-['JetBrains_Mono',monospace] text-[9px] min-[1200px]:text-[11px] uppercase tracking-[0.06em] text-[#E5383B]">{n}</p>}{<p className="mt-1 text-[12px] min-[1200px]:text-[15px] font-semibold leading-[1.15]">{r}</p>}{<p className="mt-1 font-['Instrument_Serif',serif] text-[14px] min-[1200px]:text-[17px] italic leading-none">{s}</p>}</div>}</div>;
}
function Comp_I() {
  let [e, n] = useState(null),
    Comp_I = useRef({}),
    Comp_L = useRef(1),
    Comp_O = "flex h-[36px] items-center border-b border-[#FFF8F0]/30 transition-colors duration-300",
    Comp_C = 0;
  return <Comp_M height={1180}>{<Comp_U style={Comp_D(40, 128, 400)}>{<Comp_F className="text-[#FFF8F0]/85 [&>span]:!text-[#0F0E0C]">(05) Achievements & awards</Comp_F>}</Comp_U>}{<div className="font-['Anton',sans-serif] text-[128px] uppercase leading-[0.9]">{<Comp_U delay={100} style={Comp_D(400, 110)}>{<h2>Awards{<span className="sr-only"> & Recognitions</span>}</h2>}</Comp_U>}{<div style={Comp_D(200, 225)}>{<Comp_H className="font-['Instrument_Serif',serif] normal-case italic text-[#0F0E0C]">&</Comp_H>}</div>}{<Comp_U delay={250} style={Comp_D(400, 225)}>{<span>Recog-</span>}</Comp_U>}{<Comp_U delay={300} style={Comp_D(580, 340)}>{<span>nitions</span>}</Comp_U>}</div>}{<Comp_U delay={300} style={Comp_D(1180, 360, 380)}>{<p className="text-[16px] min-[1200px]:text-[19px] leading-[1.55] text-[#FFF8F0]/85">Nine prizes, a handful of shortlists and a few very kind editors. Hover a row to see the certificate.</p>}</Comp_U>}{<div style={Comp_D(200, 560, 1360)} onMouseLeave={() => n(null)}>{r.map(s => <div className="mb-9">{s.awards.map((r, Comp_D) => {
          let Comp_M = `${s.year}-${Comp_D}`,
            Comp_P = e === Comp_M,
            Comp_X = Comp_P ? "bg-[#FFF8F0]/15" : "";
          return Comp_C++, <Comp_U delay={Comp_C % 6 * 50}>{<div onMouseEnter={() => {
              Comp_L.current += 1, Comp_I.current[Comp_M] = Comp_L.current, n(Comp_M);
            }} className="relative flex cursor-default gap-5 text-[17px] min-[1200px]:text-[20px]">{<span className={`${Comp_O} ${Comp_X} w-[130px] pl-2 font-['JetBrains_Mono',monospace] text-[15px] min-[1200px]:text-[17px]`}>{0 === Comp_D ? s.year : ""}</span>}{<span className={`${Comp_O} ${Comp_X} w-[300px] pl-2 font-medium`}>{0 === Comp_D ? s.work : ""}</span>}{<span className={`${Comp_O} ${Comp_X} w-[290px] pl-2`}>{r.org}</span>}{<span className="relative w-[160px] shrink-0">{<Comp_A year={s.year} work={s.work} org={r.org} award={r.award} shown={Comp_P} z={Comp_I.current[Comp_M] ?? 0} />}</span>}{<span className={`${Comp_O} ${Comp_X} flex-1 pl-2 font-medium`}>{r.award}</span>}</div>}</Comp_U>;
        })}</div>)}</div>}</Comp_M>;
}
function Comp_L() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_U>{<Comp_F className="text-[#FFF8F0]/85 [&>span]:!text-[#0F0E0C]">(05) Achievements & awards</Comp_F>}</Comp_U>}{<Comp_U delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[60px] uppercase leading-[0.9] md:text-[110px]">{<span className="block pl-[22%]">Awards</span>}{<span className="block">{<Comp_H className="font-['Instrument_Serif',serif] normal-case italic text-[#0F0E0C]">&</Comp_H>} Recog-</span>}{<span className="block pl-[30%]">nitions</span>}</h2>}</Comp_U>}{<div className="mt-12 lg:grid lg:grid-cols-2 lg:gap-x-12">{r.map(e => <Comp_U className="mb-8">{<div className="flex items-baseline justify-between border-b border-[#FFF8F0]/40 pb-2">{<span className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px]">{e.year}</span>}{<span className="font-['Instrument_Serif',serif] text-[22px] italic">{e.work}</span>}</div>}{e.awards.map(e => <div className="flex justify-between gap-4 border-b border-[#FFF8F0]/25 py-2.5 text-[14px] md:text-[16px]">{<span className="text-[#FFF8F0]/80">{e.org}</span>}{<span className="text-right font-medium">{e.award}</span>}</div>)}</Comp_U>)}</div>}</div>;
}
function Comp_O() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_C() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_D(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_M({
  height: e,
  children: s
}) {
  let n = Comp_C() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_P({
  id: e,
  className: r,
  desktop: Comp_A,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_D = Comp_C() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_D ? Comp_A : Comp_I}</Comp_L>;
}
function Comp_X(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_U({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [Comp_A, Comp_I] = Comp_X(.15),
    Comp_L = Comp_O(),
    Comp_C = Comp_I || Comp_L,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_A} className={n} style={{
    ...r,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_C ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_D} ${s}ms, transform 1400ms ${Comp_D} ${s}ms, filter 1000ms ${Comp_D} ${s}ms`
  }}>{e}</div>;
}
function Comp_H({
  children: e,
  className: n = "",
  delay: r = 250
}) {
  let [Comp_A, Comp_I] = Comp_X(.3),
    Comp_L = Comp_O(),
    Comp_C = useRef(!1);
  return useEffect(() => {
    let e = Comp_A.current;
    if (!e) return;
    if (Comp_L) {
      e.style.opacity = "1";
      return;
    }
    if (!Comp_I && !Comp_C.current) return;
    Comp_C.current = !0;
    let t = e.animate(Comp_I ? [{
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
      duration: Comp_I ? 1100 : 500,
      delay: Comp_I ? r : 0,
      easing: "linear",
      fill: "both"
    });
    return () => t.cancel();
  }, [Comp_I, Comp_L, r, Comp_A]), <span ref={Comp_A} className={`inline-block origin-[45%_70%] ${n}`} style={{
    opacity: +!!Comp_L
  }}>{e}</span>;
}
function Comp_F({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_X(.3),
    Comp_A = Comp_O(),
    Comp_I = r || Comp_A,
    Comp_L = e.split(" "),
    Comp_C = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !Comp_A && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_C++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: Comp_A ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section06_Testimonials() {
  return <Comp_P id="awards" className="bg-[#E5383B] text-[#FFF8F0]" desktop={<Comp_I />} mobile={<Comp_L />} />;
}
```

### File 7 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    quote: "Elias found the story inside our brand that we had been circling for years. Our packaging finally sounds like us — and customers noticed within a week.",
    name: "Daniel Okafor",
    role: "Founder, Northfield Coffee",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
  }, {
    quote: "The cleanest copy that has ever landed in my inbox. I barely touched it, readers wrote in for weeks, and he hit every single deadline.",
    name: "Marco Bellini",
    role: "Editor-in-chief, Margin Notes",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png"
  }, {
    quote: "Six coaching sessions with Elias did more for my novel than two years of rewriting it alone. He is honest, generous and annoyingly right.",
    name: "Thomas Reid",
    role: "Author, Small Hours",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
  }, {
    quote: "Our new website copy doubled demo requests in a month. More importantly, people finally remember what we actually do.",
    name: "Kenji Ito",
    role: "CEO, Atlas Travel Co.",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
  }, {
    quote: "He took a messy brief, asked the three questions nobody else asked, and came back with exactly the right story. We have worked together ever since.",
    name: "James Whitfield",
    role: "Publisher, Kestrel Books",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png"
  }],
  a = ["Words", "Worth", "Quoting"],
  i = 720 + 760 * (r.length - 1) + 1500;
function Comp_L({
  text: e,
  className: s = ""
}) {
  let [n, r] = Comp_F(.55),
    a = Comp_P(),
    i = r || a,
    Comp_O = e.split(" ");
  return <blockquote ref={n} className={s}>{Comp_O.map((e, s) => <span>{<span className="inline-block" style={{
        opacity: +!!i,
        transform: i ? "translateY(0) rotate(0deg)" : `translateY(${.55 + .25 * Math.sin(.9 * s)}em) rotate(${s % 2 ? 4 : -4}deg)`,
        filter: i ? "blur(0px)" : "blur(6px)",
        transition: a ? "none" : `opacity 700ms ease ${38 * s}ms, transform 900ms cubic-bezier(0.34,1.4,0.64,1) ${38 * s}ms, filter 700ms ease ${38 * s}ms`
      }}>{e}</span>}{s < Comp_O.length - 1 ? " " : ""}</span>)}</blockquote>;
}
function Comp_O({
  t: e,
  n: s,
  small: n = !1
}) {
  return <figure className={`flex flex-col justify-between rounded-[6px] border border-[#F3EEE5]/10 bg-[linear-gradient(180deg,rgba(26,25,22,0.94)_0%,rgba(58,52,43,0.94)_100%)] text-[#F3EEE5] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] backdrop-blur-xl ${n ? "min-h-[400px] p-6 md:min-h-[460px] md:p-10" : "h-[540px] w-[540px] p-10"}`}>{<span className={`font-['Anton',sans-serif] leading-none ${n ? "text-[56px]" : "text-[84px]"}`}>{String(s).padStart(2, "0")}</span>}{<Comp_L text={`“${e.quote}”`} className={`font-normal leading-[1.4] tracking-[-0.01em] text-[#F3EEE5]/90 ${n ? "text-[18px] md:text-[22px]" : "text-[24px]"}`} />}{<figcaption className="flex items-center gap-4">{<img loading="lazy" decoding="async" src={e.img} alt={e.name} className={`rounded-[4px] bg-[#F3EEE5]/10 object-cover ${n ? "h-11 w-11" : "h-14 w-14"}`} />}{<div>{<p className={`${n ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]"}`}>{e.name}</p>}{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.06em] text-[#F3EEE5]/55">{e.role}</p>}</div>}</figcaption>}</figure>;
}
function Comp_C() {
  var e, n;
  let Comp_L,
    Comp_C = useRef(null),
    Comp_D = useRef(null),
    Comp_P = useRef([]);
  return e = Comp_C, n = e => {
    let t = e.width / m;
    if (!t) return;
    let s = window.innerHeight / t,
      n = Math.max(0, Math.min(i - s, -e.top / t));
    Comp_D.current && (Comp_D.current.style.transform = `translateY(${n}px)`, Comp_D.current.style.height = `${s}px`);
    let r = s / 2 - 270 + 35;
    Comp_P.current.forEach((e, t) => {
      if (!e) return;
      let s = Math.max(0, 720 + 760 * t - n);
      e.style.transform = `translateY(${(r + s).toFixed(1)}px)`;
    });
  }, (Comp_L = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_L.current(t.getBoundingClientRect(), s);
      },
      a = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (n = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              Comp_P: r
            }), t.sort((e, t) => e.Comp_P - t.Comp_P), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(r)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return a.observe(t), Comp_L.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_U height={i}>{<div ref={Comp_D} className="absolute left-0 top-0 w-[1600px] overflow-hidden" style={{
        height: 900
      }}>{<div className="absolute inset-0 flex flex-col items-center justify-center pt-[70px]">{<Comp_G>{<p className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#0F0E0C]/60">[ (06) Testimonials ]</p>}</Comp_G>}{<Comp_B as="h2" lines={a} className="mt-4 text-center font-['Anton',sans-serif] text-[226px] uppercase leading-[0.86] tracking-[-0.01em]" stagger={120} />}</div>}{r.map((e, s) => <div ref={e => {
          Comp_P.current[s] = e;
        }} className="absolute left-[530px] top-0 will-change-transform" style={{
          transform: "translateY(2000px)",
          zIndex: s + 1
        }}>{<Comp_O t={e} n={s + 1} />}</div>)}</div>}</Comp_U>}</div>;
}
function Comp_D() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<div className="sticky top-[90px] z-0 text-center">{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#0F0E0C]/60">[ (06) Testimonials ]</p>}{<Comp_B as="h2" lines={a} className="mt-3 font-['Anton',sans-serif] text-[25vw] uppercase leading-[0.86] md:text-[19vw]" />}</div>}{<div className="relative z-10 mx-auto mt-[30vh] max-w-[640px] space-y-[30vh] pb-[10vh]">{r.map((e, s) => <div className="sticky top-[110px]">{<Comp_O t={e} n={s + 1} small={!0} />}</div>)}</div>}</div>;
}
let m = 1600;
function Comp_P() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_X() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : m);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_U({
  height: e,
  children: s
}) {
  let n = Comp_X() / m;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: m,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_H({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_X() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_F(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_G({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_F(.15),
    Comp_L = Comp_P(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_B({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [i, Comp_L] = Comp_F(.2),
    Comp_O = Comp_P(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
export default function Section07_Testimonials() {
  return <Comp_H id="testimonials" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 8 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section08_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    date: "Oct 12, 2026",
    category: "Craft",
    read: "6 min read",
    title: "Why your first draft should embarrass you",
    img: "https://images.unsplash.com/photo-1758523668629-84908c91a66c?auto=format&fit=crop&w=1600&q=80",
    pos: "60% 40%"
  }, {
    date: "Sep 28, 2026",
    category: "Reading",
    read: "8 min read",
    title: "The twelve books that taught me how to write a sentence",
    img: "https://images.unsplash.com/photo-1571193161738-deaba9b6cc26?auto=format&fit=crop&w=1600&q=80",
    pos: "50% 35%"
  }, {
    date: "Sep 03, 2026",
    category: "Podcast",
    read: "42 min listen",
    title: "On ghostwriting, ego and deadlines — a conversation",
    img: "https://images.unsplash.com/photo-1576250671051-8937769d186c?auto=format&fit=crop&w=1600&q=80",
    pos: "50% 40%"
  }],
  a = 130 + 760 * r.length + 60;
function Comp_I({
  children: e,
  delay: s = 0
}) {
  let [n, r] = Comp_H(.15),
    a = Comp_M(),
    Comp_L = r || a;
  return <div ref={n} style={{
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(30px) scale(0.9)",
    transition: a ? "none" : `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${s}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${s}ms`
  }}>{e}</div>;
}
function Comp_L({
  a: e,
  imgClass: s,
  big: n = !1
}) {
  return <a href="#blog" className="group block">{<div className={`overflow-hidden rounded-[2px] ${s}`}>{<img loading="lazy" decoding="async" src={e.img} alt={e.title} style={{
        objectPosition: e.pos
      }} className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" />}</div>}{<p className="mt-6 flex gap-3 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">{<span className="text-[#F3EEE5]">{e.category}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{e.date}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{e.read}</span>}</p>}{<h3 className={`mt-3 font-['Anton',sans-serif] uppercase leading-[1.04] transition-colors duration-300 group-hover:text-[#E5383B] ${n ? "text-[46px]" : "text-[28px] md:text-[32px]"}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">{e.title}</span>}</h3>}</a>;
}
function Comp_O() {
  var e, n;
  let Comp_O,
    Comp_C = useRef(null),
    Comp_M = useRef(null);
  return e = Comp_C, n = e => {
    let t = e.width / d;
    if (!t || !Comp_M.current) return;
    let s = Math.min(window.innerHeight / t - 260, 640),
      n = Math.max(130, Math.min(a - s - 80, -e.top / t + 130));
    Comp_M.current.style.transform = `translateY(${n}px)`, Comp_M.current.style.height = `${s}px`;
  }, (Comp_O = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_O.current(t.getBoundingClientRect(), s);
      },
      a = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (n = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              Comp_P: r
            }), t.sort((e, t) => e.Comp_P - t.Comp_P), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(r)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return a.observe(t), Comp_O.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_X height={a}>{<div ref={Comp_M} className="absolute left-[40px] top-0 flex w-[480px] flex-col justify-between" style={{
        height: 640
      }}>{<div>{<Comp_F>{<Comp_V className="text-[#F3EEE5]/70">(07) Latest articles</Comp_V>}</Comp_F>}{<Comp_J as="h2" lines={["From the", "journal"]} className="mt-6 font-['Anton',sans-serif] text-[120px] uppercase leading-[0.9]" />}{<Comp_F delay={300}>{<p className="mt-8 max-w-[380px] text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/60">Notes on craft, reading lists and conversations about the strange job of putting words in order.</p>}</Comp_F>}</div>}{<Comp_F delay={200}>{<Comp_B href="#blog" className="font-['JetBrains_Mono',monospace] text-[14px] min-[1200px]:text-[16px] uppercase tracking-[0.06em] hover:text-[#E5383B]">Read all articles</Comp_B>}</Comp_F>}</div>}{r.map((e, s) => <div style={{
        position: "absolute",
        left: 640,
        top: 130 + 760 * s,
        width: 920,
        height: void 0
      }}>{<Comp_I>{<Comp_L a={e} imgClass="h-[540px]" big={!0} />}</Comp_I>}</div>)}</Comp_X>}</div>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_V className="text-[#F3EEE5]/70">(07) Latest articles</Comp_V>}</Comp_F>}{<Comp_J as="h2" lines={["From the", "journal"]} className="mt-5 font-['Anton',sans-serif] text-[60px] uppercase leading-[0.9] md:text-[96px]" />}{<div className="mt-10 space-y-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-14 md:space-y-0">{r.map((e, s) => <div className={0 === s ? "md:col-span-2" : ""}>{<Comp_I delay={80 * s}>{<Comp_L a={e} imgClass={0 === s ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"} />}</Comp_I>}</div>)}</div>}{<div className="mt-10">{<Comp_B href="#blog" className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.06em] hover:text-[#E5383B]">Read all articles</Comp_B>}</div>}</div>;
}
let d = 1600;
function Comp_M() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_P() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : d);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_P() / d;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: d,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_P() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : Comp_I}</Comp_L>;
}
function Comp_H(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_H(.15),
    Comp_L = Comp_M(),
    Comp_O = Comp_I || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_B({
  children: e,
  href: s,
  className: n = ""
}) {
  return <a href={s} className={`group inline-flex items-center gap-2 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${n}`}>{e}{<Comp_G size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function Comp_J({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_H(.2),
    Comp_O = Comp_M(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_V({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_M(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section08_About() {
  return <Comp_U id="blog" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 9 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section09_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://images.unsplash.com/photo-1637958276355-7aa401206a50?auto=format&fit=crop&w=900&q=80",
  a = [{
    q: "How do you start a new writing project?",
    a: "Every project begins with a free 45-minute call. I listen, ask a lot of questions and follow up within two days with a written brief, timeline and fixed quote. Work starts once we both sign off on the brief."
  }, {
    q: "Can you really write in my voice?",
    a: "Yes — it is most of what ghostwriting is. I record our conversations, study how you speak and write, and send short samples early so you can tell me what sounds like you and what does not."
  }, {
    q: "How long does a book project take?",
    a: "A memoir or non-fiction book usually takes six to nine months from first interview to final manuscript. Essays take two to four weeks, and most brand and website projects land in three to six weeks."
  }, {
    q: "Do you work with first-time authors and small brands?",
    a: "Absolutely. Some of my favourite projects have been debut books and two-person companies. I keep a few spots each year for smaller budgets and offer coaching packages for writers on their own."
  }, {
    q: "What are your rates and payment terms?",
    a: "Every project gets a fixed quote, never an open-ended hourly bill. I ask for 40% to begin, 30% at the midpoint and 30% on delivery. Starting prices for each service are listed above."
  }, {
    q: "Who owns the rights to the final work?",
    a: "You do. For ghostwriting and brand work, all rights transfer to you on final payment and my name stays off the cover unless you want it there. Essays follow each publication’s standard terms."
  }];
function Comp_I({
  open: e,
  setOpen: s,
  small: n = !1
}) {
  return <div>{a.map((r, a) => {
      let Comp_I = e === a;
      return <Comp_H delay={80 * a}>{<div className="border-t border-[#0F0E0C]/15">{<button type="button" aria-expanded={Comp_I} onClick={() => s(Comp_I ? -1 : a)} className={`group flex w-full items-center gap-6 text-left ${n ? "py-5" : "h-[100px]"}`}>{<span className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] text-[#0F0E0C]/45">0{a + 1}</span>}{<span className={`flex-1 font-['Anton',sans-serif] uppercase tracking-[0.01em] transition-colors group-hover:text-[#E5383B] ${n ? "text-[22px] leading-[1.1] md:text-[28px]" : "text-[30px] leading-[1.05]"}`}>{r.q}</span>}{<span className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${n ? "h-9 w-9" : "h-12 w-12"} ${Comp_I ? "rotate-45 border-[#E5383B] bg-[#E5383B] text-[#FFF8F0]" : "border-[#0F0E0C]/20"}`}>{<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden={!0}>{<path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>}</span>}</button>}{<div className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={n ? {
            display: "grid",
            gridTemplateRows: Comp_I ? "1fr" : "0fr",
            transition: "grid-template-rows 500ms cubic-bezier(0.16,1,0.3,1)"
          } : {
            height: 156 * !!Comp_I
          }}>{<div className="min-h-0 overflow-hidden">{<p className={`text-[#0F0E0C]/70 ${n ? "pb-6 pl-10 text-[15px] leading-[1.6] md:text-[17px]" : "pl-[52px] pr-20 text-[17px] leading-[1.6]"}`}>{r.a}</p>}</div>}</div>}</div>}</Comp_H>;
    })}{<div className="border-t border-[#0F0E0C]/15" />}</div>;
}
function Comp_L(e) {
  return <Comp_P height={1020}>{<Comp_H style={Comp_M(40, 128, 400)}>{<Comp_G className="text-[#0F0E0C]/70">(08) FAQs</Comp_G>}</Comp_H>}{<div style={Comp_M(40, 176, 500)}>{<Comp_F as="h2" lines={["Questions,", "answered"]} className="font-['Anton',sans-serif] text-[100px] uppercase leading-[0.95]" />}</div>}{<Comp_H delay={300} style={Comp_M(40, 420, 440, 480)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward writing in a notebook" className="h-full w-full object-cover object-[45%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</Comp_H>}{<Comp_H delay={300} style={Comp_M(40, 924, 440)}>{<p className="text-[16px] min-[1200px]:text-[19px] text-[#0F0E0C]/65">Still curious? {<a href="#contact" className="font-medium text-[#0F0E0C] underline decoration-[#E5383B] underline-offset-4">Send me a note</a>}.</p>}</Comp_H>}{<div style={Comp_M(600, 128, 960)}>{<Comp_I {...e} />}</div>}</Comp_P>;
}
function Comp_O(e) {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_H>{<Comp_G className="text-[#0F0E0C]/70">(08) FAQs</Comp_G>}</Comp_H>}{<Comp_H delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[56px] uppercase leading-[0.95] md:text-[90px]">Questions, answered</h2>}</Comp_H>}{<div className="mt-10">{<Comp_I {...e} small={!0} />}</div>}{<Comp_H>{<div className="mt-10 aspect-[4/3] overflow-hidden rounded-[4px] md:aspect-[16/9]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward writing in a notebook" className="h-full w-full object-cover object-[45%_50%]" />}</div>}</Comp_H>}</div>;
}
function Comp_C() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_D() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_M(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_P({
  height: e,
  children: s
}) {
  let n = Comp_D() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_X({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_D() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : Comp_I}</Comp_L>;
}
function Comp_U(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_H({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_U(.15),
    Comp_L = Comp_C(),
    Comp_O = Comp_I || Comp_L,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_D} ${s}ms, transform 1400ms ${Comp_D} ${s}ms, filter 1000ms ${Comp_D} ${s}ms`
  }}>{e}</div>;
}
function Comp_F({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_U(.2),
    Comp_O = Comp_C(),
    Comp_D = Comp_L || Comp_O;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_D ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_G({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_U(.3),
    a = Comp_C(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section09_FAQ() {
  let [e, n] = useState(0);
  return <Comp_X id="faq" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_L open={e} setOpen={n} />} mobile={<Comp_O open={e} setOpen={n} />} />;
}
```

### File 10 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section10_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://cdn.jiro.build/Elias/All%20Images/default%20img.webp",
  a = "hello@eliasward.com",
  i = ["Book", "Essay", "Brand", "Website", "Coaching"],
  l = [{
    label: "Instagram",
    href: "#"
  }, {
    label: "LinkedIn",
    href: "#"
  }, {
    label: "Substack",
    href: "#"
  }, {
    label: "Goodreads",
    href: "#"
  }],
  o = [{
    w: "Novel",
    indent: 0
  }, {
    w: "Memoir",
    indent: 1
  }, {
    w: "Essay",
    indent: 3
  }, {
    w: "Column",
    indent: 2
  }, {
    w: "Manifesto",
    indent: 0
  }, {
    w: "Website",
    indent: 2
  }, {
    w: "Speech",
    indent: 0,
    dim: !0
  }, {
    w: "Newsletter",
    indent: 0,
    dim: !0
  }, {
    w: "Podcast",
    indent: 1
  }, {
    w: "Script",
    indent: 3
  }, {
    w: "Tagline",
    indent: 2
  }, {
    w: "Story",
    indent: 0
  }];
function Comp_C({
  small: e = !1
}) {
  let [n, r] = useState("Book"),
    [a, l] = useState(!1),
    o = "w-full border-b border-[#F3EEE5]/20 bg-transparent pb-3 pt-1 text-[18px] min-[1200px]:text-[21px] text-[#F3EEE5] outline-none transition-colors placeholder:text-[#F3EEE5]/35 focus:border-[#E5383B]",
    Comp_D = "font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/55";
  return a ? <div className="flex min-h-[300px] flex-col justify-center rounded-[6px] border border-[#F3EEE5]/15 p-10">{<p className="font-['Instrument_Serif',serif] text-[44px] italic leading-none text-[#E5383B]">Thank you.</p>}{<p className="mt-4 text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/70">Your note is on my desk. I will reply within 48 hours — usually sooner.</p>}{<button type="button" onClick={() => l(!1)} className="mt-6 self-start text-[14px] min-[1200px]:text-[16px] text-[#F3EEE5]/60 underline underline-offset-4 hover:text-[#F3EEE5]">Send another message</button>}</div> : <form onSubmit={e => {
    e.preventDefault(), l(!0);
  }} className={e ? "space-y-7" : "space-y-8"}>{<div className={e ? "space-y-7" : "grid grid-cols-2 gap-8"}>{<label className="block">{<span className={Comp_D}>Your name</span>}{<input required={!0} name="name" placeholder="John Carter" className={`${o} mt-2`} />}</label>}{<label className="block">{<span className={Comp_D}>Email</span>}{<input required={!0} type="email" name="email" placeholder="john@company.com" className={`${o} mt-2`} />}</label>}</div>}{<div>{<span className={Comp_D}>Project type</span>}{<div className="mt-3 flex flex-wrap gap-2">{i.map(e => <button type="button" onClick={() => r(e)} className={`h-10 rounded-full border px-5 text-[14px] min-[1200px]:text-[16px] transition-colors duration-300 ${n === e ? "border-[#E5383B] bg-[#E5383B] text-[#FFF8F0]" : "border-[#F3EEE5]/20 text-[#F3EEE5]/75 hover:border-[#F3EEE5] hover:bg-[#F3EEE5] hover:text-[#0F0E0C]"}`}>{e}</button>)}</div>}</div>}{<label className="block">{<span className={Comp_D}>Tell me about it</span>}{<textarea required={!0} name="message" rows={3} placeholder="A few lines about your idea, timeline and budget…" className={`${o} mt-2 resize-none`} />}</label>}{<E type="submit" variant="redOnDark" small={e}>Send it</E>}</form>;
}
function Comp_D({
  size: e
}) {
  let n = useRef(null);
  return useEffect(() => {
    let e = n.current;
    if (!e || typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return;
    let t = e.animate([{
      transform: "rotate(0deg)"
    }, {
      transform: "rotate(360deg)"
    }], {
      duration: 18e3,
      iterations: 1 / 0
    });
    return () => t.cancel();
  }, []), <div className="relative" style={{
    width: e,
    height: e
  }}>{<svg ref={n} viewBox="0 0 200 200" className="h-full w-full" aria-hidden={!0}>{<defs>{<path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />}</defs>}{<text className="fill-[#F3EEE5] font-['JetBrains_Mono',monospace] text-[15px] min-[1200px]:text-[17px] uppercase tracking-[0.18em]">{<textPath href="#badge-circle">Open for commissions • Winter 2026 • </textPath>}</text>}</svg>}{<span className="absolute inset-0 m-auto flex h-[38%] w-[38%] items-center justify-center rounded-full bg-[#E5383B] text-[#FFF8F0] transition-colors duration-300 hover:bg-[#F3EEE5] hover:text-[#0F0E0C]">{<Comp_V size={e / 7} className="-rotate-45" />}</span>}</div>;
}
function Comp_M() {
  return <Comp_F height={1320}>{<div style={Comp_H(40, 120, 260)} className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase leading-[1.55] tracking-[0.04em]">{o.map((e, s) => <Comp_J delay={40 * s}>{<p style={{
          paddingLeft: 22 * e.indent
        }} className={e.dim ? "text-[#F3EEE5]/35" : "text-[#F3EEE5]/85"}>{e.w}</p>}</Comp_J>)}</div>}{<Comp_J style={Comp_H(1330, 130, 210, 210)}>{<a href={`mailto:${a}`} aria-label="Email Elias">{<Comp_D size={210} />}</a>}</Comp_J>}{<div style={Comp_H(0, 120, 1600)} className="text-center">{<Comp_J>{<B className="text-[#F3EEE5]/70">(09) Contact</B>}</Comp_J>}{<N as="h2" lines={["Let's write", "something"]} className="mt-5 font-['Anton',sans-serif] text-[220px] uppercase leading-[0.88]" stagger={140} />}</div>}{<div style={Comp_H(500, 300, 600)} className="pointer-events-none -rotate-[8deg] text-center">{<Comp_K delay={600} className="font-['Instrument_Serif',serif] text-[230px] italic leading-none text-[#E5383B]">good.</Comp_K>}</div>}{<Comp_J delay={300} style={Comp_H(0, 590, 1600)}>{<p className="text-center font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#E5383B]">( Explore at your own pace — reply within 48 hours )</p>}</Comp_J>}{<div style={Comp_H(40, 680, 1520, 1)} className="bg-[#F3EEE5]/10" />}{<Comp_J delay={200} style={Comp_H(40, 740, 760)}>{<div className="flex items-center gap-5">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward" className="h-[72px] w-[72px] rounded-full bg-[#1b1a17] object-cover object-[50%_18%]" />}{<p className="text-[17px] min-[1200px]:text-[20px] leading-[1.5] text-[#F3EEE5]/70">Prefer email? I read every message myself{<br />}and reply within 48 hours.</p>}</div>}{<a href={`mailto:${a}`} className="mt-10 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 font-['Anton',sans-serif] text-[60px] uppercase leading-none tracking-[0.01em] transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-[#E5383B]">{a}</a>}{<div className="mt-12 flex gap-8 text-[15px] min-[1200px]:text-[17px] text-[#F3EEE5]/70">{l.map(e => <F href={e.href} className="hover:text-[#F3EEE5]">{e.label}</F>)}</div>}{<p className="mt-10 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/45">Studio — Rua das Flores 28, Lisbon · Mon–Fri, 9:00–17:00 WET</p>}</Comp_J>}{<Comp_J delay={300} style={Comp_H(920, 740, 640)}>{<Comp_C />}</Comp_J>}</Comp_F>;
}
function Comp_P() {
  return <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-20 sm:px-10 md:pb-32 md:pt-28">{<Comp_J>{<B className="text-[#F3EEE5]/70">(09) Contact</B>}</Comp_J>}{<div className="relative mt-5">{<N as="h2" lines={["Let's write", "something"]} className="font-['Anton',sans-serif] text-[17vw] uppercase leading-[0.88]" />}{<div className="pointer-events-none absolute left-[30%] top-[38%] -rotate-[8deg]">{<Comp_K delay={500} className="font-['Instrument_Serif',serif] text-[20vw] italic leading-none text-[#E5383B] md:text-[17vw]">good.</Comp_K>}</div>}</div>}{<Comp_J delay={200}>{<div className="mt-10 flex items-center gap-4">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward" className="h-14 w-14 rounded-full bg-[#1b1a17] object-cover object-[50%_18%]" />}{<p className="text-[15px] min-[1200px]:text-[17px] leading-[1.5] text-[#F3EEE5]/70">I read every message myself and reply within 48 hours.</p>}</div>}{<a href={`mailto:${a}`} className="mt-6 block break-all font-['Anton',sans-serif] text-[32px] uppercase leading-tight underline decoration-[#E5383B] decoration-2 underline-offset-[6px] md:text-[48px]">{a}</a>}</Comp_J>}{<Comp_J>{<div className="mt-12 max-w-[680px]">{<Comp_C small={!0} />}</div>}</Comp_J>}{<div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-[15px] min-[1200px]:text-[17px] text-[#F3EEE5]/70">{l.map(e => <F href={e.href}>{e.label}</F>)}</div>}</div>;
}
function Comp_X() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_U() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_F({
  height: e,
  children: s
}) {
  let n = Comp_U() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_G({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: l = "section",
  label: o
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_U() >= 1200;
  return <Comp_L id={e} aria-label={o} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_B(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_B(.15),
    l = Comp_X(),
    o = i || l,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!o,
    transform: o ? "none" : "translateY(48px) scale(0.97)",
    filter: o ? "none" : "blur(8px)",
    transition: l ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let w = {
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
  y = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function E({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let l = w[n],
    o = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => y.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_V />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${l.front}`} style={{
          transform: `translateZ(${o / 2}px)`
        }}>{Comp_M(l.dotF)}{e}{<Comp_V />}</span>}{<span className={`${Comp_D} ${Comp_C} ${l.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${o / 2}px)`
        }}>{Comp_M(l.dotB)}{e}{<Comp_V className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: o,
      "--half": `${o / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</a>;
}
function F({
  children: e,
  href: s,
  className: n = ""
}) {
  return <a href={s} className={`group inline-flex items-center gap-2 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${n}`}>{e}{<Comp_V size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function N({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [i, l] = Comp_B(.2),
    o = Comp_X(),
    Comp_C = l || o;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: o ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_K({
  children: e,
  className: n = "",
  delay: r = 250
}) {
  let [a, i] = Comp_B(.3),
    l = Comp_X(),
    o = useRef(!1);
  return useEffect(() => {
    let e = a.current;
    if (!e) return;
    if (l) {
      e.style.opacity = "1";
      return;
    }
    if (!i && !o.current) return;
    o.current = !0;
    let t = e.animate(i ? [{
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
      duration: i ? 1100 : 500,
      delay: i ? r : 0,
      easing: "linear",
      fill: "both"
    });
    return () => t.cancel();
  }, [i, l, r, a]), <span ref={a} className={`inline-block origin-[45%_70%] ${n}`} style={{
    opacity: +!!l
  }}>{e}</span>;
}
function B({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_B(.3),
    a = Comp_X(),
    i = r || a,
    l = e.split(" "),
    o = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < l.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section10_About() {
  return <Comp_G id="contact" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_M />} mobile={<Comp_P />} />;
}
```

### File 11 of 11: /components/templates/writer-portfolio-landing-page-elias-ward/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useId } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap",
  r = "#0F0E0C",
  a = "#FFF8F0",
  i = [{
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
  l = [{
    label: "Home",
    href: "#top"
  }, {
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
  }, {
    label: "Contact",
    href: "#contact"
  }],
  o = [{
    label: "Mon–Fri · 9:00–17:00 WET",
    href: "#contact"
  }, {
    label: "Rua das Flores 28, Lisbon",
    href: "#contact"
  }, {
    label: "hello@eliasward.com",
    href: "mailto:hello@eliasward.com"
  }],
  c = [{
    label: "Instagram",
    href: "#",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={!0}>{<rect Comp_X="3" y="3" width="18" height="18" rx="5" />}{<circle cx="12" cy="12" r="4" />}{<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />}</svg>
  }, {
    label: "LinkedIn",
    href: "#",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden={!0}>{<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21H10V9.5Z" />}</svg>
  }, {
    label: "Substack",
    href: "#",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden={!0}>{<path d="M4 3h16v2.6H4V3Zm0 4.9h16v2.6H4V7.9Zm0 4.9h16V22l-8-4.5L4 22v-9.2Z" />}</svg>
  }],
  d = [{
    t: "l",
    ch: "E"
  }, {
    t: "b",
    title: "The Salt Archive",
    bg: r,
    fg: a,
    Comp_W: 50,
    Comp_H: .86,
    tilt: -4
  }, {
    t: "l",
    ch: "L"
  }, {
    t: "l",
    ch: "I"
  }, {
    t: "b",
    title: "Paper Lanterns",
    bg: "#6B2D5C",
    fg: "#F3EEE5",
    Comp_W: 62,
    Comp_H: .97,
    tilt: 6
  }, {
    t: "l",
    ch: "A"
  }, {
    t: "l",
    ch: "S"
  }, {
    t: "gap"
  }, {
    t: "b",
    title: "On Slowness",
    bg: "#1D3557",
    fg: a,
    Comp_W: 46,
    Comp_H: 1,
    tilt: 0
  }, {
    t: "l",
    ch: "W"
  }, {
    t: "b",
    title: "The Quiet Hour",
    bg: "#FFD23F",
    fg: r,
    Comp_W: 50,
    Comp_H: .98,
    tilt: -9
  }, {
    t: "l",
    ch: "A"
  }, {
    t: "l",
    ch: "R"
  }, {
    t: "b",
    title: "Rooms Full of Books",
    bg: r,
    fg: "#FFD23F",
    Comp_W: 58,
    Comp_H: .96,
    tilt: 7
  }, {
    t: "l",
    ch: "D"
  }];
function Comp_M({
  children: e,
  delay: s = 0,
  className: n = ""
}) {
  let [r, a] = Comp_K(.1),
    i = E(),
    l = a || i;
  return <div ref={r} className={n} style={{
    opacity: +!!l,
    transform: l ? "translateY(0)" : "translateY(100px)",
    transition: i ? "none" : `opacity 1000ms cubic-bezier(0.16,1,0.3,1) ${s}ms, transform 1000ms cubic-bezier(0.16,1,0.3,1) ${s}ms`
  }}>{e}</div>;
}
function Comp_P({
  height: e
}) {
  return <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="absolute left-0 top-0 block w-full" style={{
    height: e
  }} aria-hidden={!0}>{<path d="M0 0 H1600 V14 C1220 14 1180 62 800 62 C420 62 380 112 0 112 Z" fill="#0F0E0C" />}</svg>;
}
function Comp_X({
  children: e
}) {
  let n = F() / y,
    r = useRef(null),
    [a, i] = useState(800);
  return useEffect(() => {
    let e = r.current;
    if (!e) return;
    let t = new ResizeObserver(() => i(e.offsetHeight));
    return t.observe(e), i(e.offsetHeight), () => t.disconnect();
  }, []), <div className="relative w-full overflow-hidden" style={{
    height: a * n
  }}>{<div ref={r} className="absolute left-0 top-0" style={{
      width: y,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{e}</div>}</div>;
}
function Comp_U(e, t) {
  let [n, r] = useState({
    Comp_W: .45 * t,
    asc: .74 * t
  });
  return useEffect(() => {
    let s = () => {
      let s = document.createElement("canvas").getContext("2d");
      if (!s) return;
      s.font = `${t}px Anton`;
      let n = s.measureText(e),
        a = s.measureText("H").actualBoundingBoxAscent || .74 * t;
      r({
        Comp_W: n.width,
        asc: a
      });
    };
    s();
    let n = document.fonts;
    return n?.ready.then(s), n?.addEventListener?.("loadingdone", s), () => n?.removeEventListener?.("loadingdone", s);
  }, [e, t]), n;
}
function Comp_H({
  ch: e,
  size: n,
  style: i,
  index: l,
  on: o,
  video: c
}) {
  let d = Comp_U(e, n),
    Comp_M = `fl-${useId().replace(/[^a-zA-Z0-9]/g, "")}`,
    Comp_P = useRef(null),
    [Comp_X, Comp_F] = useState(!1),
    Comp_G = E(),
    Comp_B = {
      Comp_X: 0,
      y: d.asc,
      fontFamily: "Anton, sans-serif",
      fontSize: n
    };
  return <span onMouseEnter={() => {
    let e = Comp_P.current;
    e && (e.src || (e.src = c.src), e.currentTime = 0, e.play().catch(() => {}), Comp_F(!0));
  }} onMouseLeave={() => {
    let e = Comp_P.current;
    e && (e.pause(), e.currentTime = 0), Comp_F(!1);
  }} className="block overflow-hidden" style={{
    width: d.Comp_W,
    height: d.asc + 1
  }}>{<span className="relative block" style={{
      ...i,
      width: d.Comp_W,
      height: d.asc + 1
    }}>{<svg width={d.Comp_W} height={d.asc + 1} className="absolute left-0 top-0 block overflow-visible" aria-hidden={!0}>{<defs>{<clipPath id={Comp_M}>{<text {...Comp_B}>{e}</text>}</clipPath>}</defs>}{<text {...Comp_B} style={{
          fill: o ? a : r,
          opacity: +!Comp_X,
          transition: `fill 0s linear ${o ? Comp_G ? 0 : 900 + 90 * l : 0}ms`
        }}>{e}</text>}</svg>}{<span className="absolute left-0 top-0 block" style={{
        width: d.Comp_W,
        height: d.asc + 1,
        clipPath: `url(#${Comp_M})`,
        opacity: +!!Comp_X
      }}>{<video ref={Comp_P} poster={c.poster} muted={!0} loop={!0} playsInline={!0} preload="none" className="h-full w-full object-cover" />}</span>}</span>}</span>;
}
function Comp_F({
  size: e,
  pieces: n = d,
  videoOffset: r = 0
}) {
  let [a, l] = Comp_K(.2),
    o = E(),
    c = l || o,
    Comp_M = Comp_U("H", e).asc,
    Comp_P = 0,
    Comp_X = useRef(null),
    Comp_G = useRef(null),
    Comp_B = useRef(null);
  useEffect(() => {
    if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false || !window.matchMedia("(hover: hover)").matches) return;
    let e = 0,
      t = 0,
      s = 0,
      n = 0,
      r = !1,
      a = 0,
      i = s => {
        let n = Comp_X.current?.closest("footer") ?? Comp_X.current;
        if (!n) return;
        let a = n.getBoundingClientRect();
        if (!(r = s.clientX >= a.left && s.clientX <= a.right && s.clientY >= a.top && s.clientY <= a.bottom)) {
          e = 0, t = 0;
          return;
        }
        let i = (s.clientX - a.left) / a.width * 2 - 1,
          l = (s.clientY - a.top) / a.height * 2 - 1;
        t = 12 * i, e = l < 0 ? -(3 * l) : -(6 * l);
      },
      l = () => {
        let i = r ? .12 : .06;
        if (s += (e - s) * i, n += (t - n) * i, Comp_G.current && (Comp_G.current.style.transform = `rotateX(${s.toFixed(3)}deg) rotateY(${n.toFixed(3)}deg)`), Comp_B.current) {
          let e = Math.max(-1, Math.min(1, n / 12)),
            t = Math.max(-1, Math.min(1, s / 6));
          Comp_B.current.style.transform = `translate(${(-(75 * e)).toFixed(1)}%, ${(85 * t).toFixed(1)}%)`, Comp_B.current.style.opacity = String(.05 + .35 * (1 - Math.abs(e)));
        }
        a = requestAnimationFrame(l);
      };
    return window.addEventListener("mousemove", i, {
      passive: !0
    }), a = requestAnimationFrame(l), () => {
      window.removeEventListener("mousemove", i), cancelAnimationFrame(a);
    };
  }, [Comp_X, Comp_G, Comp_B]);
  let [j, Comp_V] = useState(1),
    Comp_W = useRef([]),
    y = useRef({
      Comp_X: 0,
      inside: !1
    });
  return useEffect(() => {
    if (o) return;
    let t = Array(n.length).fill(0),
      s = 0,
      r = () => {
        let n = .13 * e,
          a = .32 * e,
          i = !1;
        Comp_W.current.forEach((e, s) => {
          if (!e) return;
          let r = e.offsetLeft + e.offsetWidth / 2,
            l = (y.current.Comp_X - r) / a,
            o = y.current.inside ? -n * Math.exp(-l * l) : 0;
          t[s] += (o - t[s]) * .14, Math.abs(o - t[s]) > .05 && (i = !0), e.style.transform = `translateY(${t[s].toFixed(2)}px)`;
        }), s = i || y.current.inside ? requestAnimationFrame(r) : 0;
      },
      a = Comp_G.current;
    if (!a) return;
    let i = e => {
        let t = a.getBoundingClientRect();
        y.current.Comp_X = (e.clientX - t.left) / t.width * a.offsetWidth, y.current.inside = !0, s || (s = requestAnimationFrame(r));
      },
      l = () => {
        y.current.inside = !1, s || (s = requestAnimationFrame(r));
      };
    return a.addEventListener("mousemove", i), a.addEventListener("mouseleave", l), () => {
      a.removeEventListener("mousemove", i), a.removeEventListener("mouseleave", l), cancelAnimationFrame(s);
    };
  }, [e, n, o]), useEffect(() => {
    let e = Comp_X.current;
    if (!e) return;
    let t = () => {
      let t = e.parentElement?.offsetWidth ?? 0;
      e.scrollWidth && t && Comp_V(t / e.scrollWidth);
    };
    t();
    let s = new ResizeObserver(t);
    return s.observe(e), () => s.disconnect();
  }, [e, n]), <div ref={a} role="img" aria-label="Elias Ward" style={{
    height: Comp_M * j
  }}>{<div ref={Comp_X} className="relative w-max [perspective:1600px]" style={{
      height: Comp_M,
      transform: `scale(${j})`,
      transformOrigin: "left top"
    }}>{<div ref={Comp_B} className="pointer-events-none absolute left-[30%] top-[-20%] h-[140%] w-[40%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(255,210,63,0.15)_40%,rgba(0,0,0,0)_70%)] blur-[80px]" />}{<div ref={Comp_G} className="relative flex items-end [transform-style:preserve-3d]" style={{
        height: Comp_M,
        gap: .035 * e
      }}>{n.map((s, n) => {
          let a = {
              transform: c ? "translateY(0)" : "translateY(105%)",
              opacity: +!!c,
              transition: o ? "none" : `transform 1100ms cubic-bezier(0.16,1,0.3,1) ${60 * n}ms, opacity 600ms ease ${60 * n}ms`
            },
            l = e => {
              Comp_W.current[n] = e;
            };
          if ("gap" === s.t) return <span style={{
            width: .08 * e
          }} />;
          if ("l" === s.t) {
            let o = Comp_P++;
            return <span ref={l} className="block will-change-transform">{<Comp_H ch={s.ch} size={e} style={a} index={o} on={c} video={i[(o + r) % i.length]} />}</span>;
          }
          let d = s.Comp_W * e / 300;
          return <span ref={l} className="block will-change-transform" style={{
            marginInline: -(.012 * e)
          }}>{<span className="block" style={a}>{<span className="flex cursor-default items-center justify-center rounded-[3px] shadow-[inset_-6px_0_0_rgba(0,0,0,0.14),0_14px_24px_-14px_rgba(0,0,0,0.55)] transition-[transform,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-4 hover:!rotate-0" style={{
                width: d,
                height: Comp_M * s.Comp_H,
                background: s.bg,
                color: s.fg,
                rotate: `${s.tilt}deg`,
                transformOrigin: "50% 100%"
              }}>{<span className="whitespace-nowrap font-['Instrument_Serif',serif] leading-none [writing-mode:vertical-rl]" style={{
                  fontSize: Math.max(11, .44 * d)
                }}>{s.title}</span>}</span>}</span>}</span>;
        })}</div>}</div>}</div>;
}
function Comp_G({
  href: e,
  children: s,
  className: n = ""
}) {
  return <a href={e} className={`group relative block overflow-hidden ${n}`}>{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{s}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block text-[#0F0E0C] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{s}</span>}</a>;
}
function Comp_B({
  s: e,
  size: s
}) {
  return <a href={e.href} aria-label={e.label} className="group relative flex items-center justify-center overflow-hidden rounded-[4px] border border-[#FFF8F0]/80 text-[#FFF8F0] transition-colors duration-300 hover:text-[#0F0E0C]" style={{
    width: s,
    height: s
  }}>{<span className="absolute inset-0 origin-bottom scale-y-0 bg-[#FFF8F0] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />}{<span className="relative">{e.icon}</span>}</a>;
}
let j = "font-['Anton',sans-serif] uppercase tracking-[0.02em] leading-[1.25]";
function Comp_V() {
  return <Comp_X>{<div className="relative px-[40px] pb-[28px] pt-[180px]">{<Comp_P height={120} />}{<Comp_M>{<nav aria-label="Footer" className={`flex justify-between text-[24px] ${j}`}>{l.map(e => <Comp_G href={e.href}>{e.label}</Comp_G>)}</nav>}</Comp_M>}{<Comp_M delay={150} className="mt-[80px]">{<Comp_F size={300} />}</Comp_M>}{<Comp_M delay={300} className="mt-[80px]">{<div className={`flex justify-between text-[24px] ${j}`}>{o.map(e => <Comp_G href={e.href}>{e.label}</Comp_G>)}</div>}{<div className="mt-[80px] flex justify-center gap-4">{c.map(e => <Comp_B s={e} size={64} />)}</div>}{<div className="mt-[56px] flex justify-between text-[17px] min-[1200px]:text-[20px] font-medium">{<span>© 2026 Elias Ward. All rights reserved.</span>}{<a href="#top" className="transition-colors hover:text-[#0F0E0C]">Back to top ↑</a>}</div>}</Comp_M>}</div>}</Comp_X>;
}
function Comp_W() {
  let e = d.findIndex(e => "gap" === e.t);
  return <div className="relative mx-auto max-w-[1100px] px-5 pb-5 pt-24 sm:px-10 md:pt-32">{<Comp_P height={56} />}{<Comp_M>{<nav aria-label="Footer" className={`grid grid-cols-2 gap-x-4 gap-y-3 text-[20px] md:grid-cols-4 md:text-[24px] ${j}`}>{l.map(e => <Comp_G href={e.href} className="w-fit">{e.label}</Comp_G>)}</nav>}</Comp_M>}{<Comp_M delay={150} className="mt-12 space-y-3">{<Comp_F size={180} pieces={d.slice(0, e)} />}{<Comp_F size={180} pieces={d.slice(e + 1)} videoOffset={5} />}</Comp_M>}{<Comp_M delay={250} className="mt-12">{<div className={`flex flex-col gap-2 text-[18px] md:flex-row md:justify-between md:text-[20px] ${j}`}>{o.map(e => <Comp_G href={e.href} className="w-fit">{e.label}</Comp_G>)}</div>}{<div className="mt-10 flex gap-3">{c.map(e => <Comp_B s={e} size={52} />)}</div>}{<div className="mt-10 flex justify-between border-t border-[#FFF8F0]/30 pt-5 text-[13px] min-[1200px]:text-[15px] font-medium">{<span>© 2026 Elias Ward</span>}{<a href="#top">Back to top ↑</a>}</div>}</Comp_M>}</div>;
}
let y = 1600;
function E() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function F() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : y);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function N({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: l = "section",
  label: o
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let c = F() >= 1200;
  return <Comp_L id={e} aria-label={o} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{c ? a : i}</Comp_L>;
}
function Comp_K(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
export default function Section11_Footer() {
  return <N as="footer" label="Site footer" id="footer" className="bg-[#FB4E2B] text-[#FFF8F0]" desktop={<Comp_V />} mobile={<Comp_W />} />;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section01_HeaderHero";
import Section02_About from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section02_About";
import Section03_Testimonials from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section03_Testimonials";
import Section04_About from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section04_About";
import Section05_About from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section05_About";
import Section06_Testimonials from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section06_Testimonials";
import Section07_Testimonials from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section07_Testimonials";
import Section08_About from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section08_About";
import Section09_FAQ from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section09_FAQ";
import Section10_About from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section10_About";
import Section11_Footer from "@/components/templates/writer-portfolio-landing-page-elias-ward/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Testimonials />
      <Section04_About />
      <Section05_About />
      <Section06_Testimonials />
      <Section07_Testimonials />
      <Section08_About />
      <Section09_FAQ />
      <Section10_About />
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