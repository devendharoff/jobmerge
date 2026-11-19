// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let i = {
      logo: "anderson",
      location: {
        coords: "37.7749° N · 122.4194° W",
        label: "Based in",
        place: "San Francisco, CA"
      },
      socials: {
        label: "Follow me",
        items: [{
          label: "FB",
          href: "#"
        }, {
          label: "IG",
          href: "#"
        }, {
          label: "LN",
          href: "#"
        }, {
          label: "X",
          href: "#"
        }]
      },
      nav: [{
        label: "Properties",
        href: "#work"
      }, {
        label: "About",
        href: "#about"
      }, {
        label: "Services",
        href: "#services"
      }, {
        label: "Reviews",
        href: "#reviews"
      }, {
        label: "Contact",
        href: "#contact"
      }],
      headline: ["Buy, Sell", "Invest"],
      video: "https://cdn.jiro.build/Anderson/All%20Img/Anderson%20Header%20BG.mp4",
      videoSpeed: .7,
      photo: "https://cdn.jiro.build/Anderson/All%20Img/Anderson-header-bg.webp",
      photoAlt: "Anderson, real estate agent",
      feature: {
        images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80&auto=format&fit=crop"],
        title: ["From First Viewing", "To Final Keys"],
        href: "#process"
      },
      services: ["Property buying", "Property selling", "Investment advisory", "Rentals & leasing"],
      cta: {
        label: "Book a consultation",
        href: "#contact"
      },
      intro: "I help families and investors find the right property, at the right price, with honest advice from first call to final keys.",
      copyright: "© 2026 Anderson Real Estate"
    },
    r = ["Explore", "Discover", "Invest", "Move In"],
    s = [.7, .25],
    n = [.62, .2];
  function o({
    src: e,
    objectPosition: i,
    active: s,
    videoRef: n
  }) {
    let d = useRef(null),
      l = useRef(null),
      h = useRef(null),
      c = useRef(null),
      [p, m] = useState(0);
    return useEffect(() => {
      let e = window.setInterval(() => m(e => (e + 1) % r.length), 1600);
      return () => window.clearInterval(e);
    }, []), useEffect(() => {
      let t = d.current,
        a = l.current,
        r = h.current,
        o = c.current;
      if (!t || !a || !r || !o || !s) return;
      let p = a.getContext("2d"),
        m = r.getContext("2d");
      if (!p || !m) return;
      let f = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        u = 0,
        g = 0,
        x = 0,
        v = 0,
        b = 0,
        y = 1,
        w = new Float32Array(0),
        j = new Float32Array(0),
        k = !0,
        M = {
          x: 0,
          y: 0,
          sx: 0,
          sy: 0,
          inside: !1
        },
        N = new Image(),
        z = new Image();
      z.crossOrigin = "anonymous";
      let A = {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        S = null,
        E = () => {
          let e = n?.current,
            t = e && e.videoWidth ? e.videoWidth : N.naturalWidth,
            a = e && e.videoWidth ? e.videoHeight : N.naturalHeight;
          if (!t) return;
          let r = Math.max(u / t, g / a),
            s = t * r,
            o = a * r;
          if (A = {
            x: (u - s) * i[0],
            y: (g - o) * i[1],
            w: s,
            h: o
          }, !z.naturalWidth) {
            k = !0;
            return;
          }
          try {
            let e = document.createElement("canvas");
            e.width = 120, e.height = Math.round(120 * g / u) || 1;
            let t = e.getContext("2d");
            t.drawImage(z, A.x * e.width / u, A.y * e.height / g, A.w * e.width / u, A.h * e.height / g), S = {
              data: t.getImageData(0, 0, e.width, e.height).data,
              w: e.width,
              h: e.height
            };
          } catch {
            S = null;
          }
          k = !0;
        },
        I = (e, t) => {
          if (!S) return .6;
          let a = Math.min(S.w - 1, Math.max(0, Math.floor(e / u * S.w))),
            i = (Math.min(S.h - 1, Math.max(0, Math.floor(t / g * S.h))) * S.w + a) * 4;
          return (.2126 * S.data[i] + .7152 * S.data[i + 1] + .0722 * S.data[i + 2]) / 255;
        };
      N.onload = E, z.onload = E, N.src = e, z.src = e;
      let R = () => {
          for (let e of (u = t.offsetWidth, g = t.offsetHeight, y = Math.min(window.devicePixelRatio || 1, 2), [a, r])) e.width = Math.round(u * y), e.height = Math.round(g * y);
          x = .085 * Math.min(u, g);
          w = new Float32Array((v = Math.ceil(u / 18) + 3) * (b = Math.ceil(g / 18) + 3) * 2);
          for (let e = 0; e < b; e++) for (let t = 0; t < v; t++) w[(e * v + t) * 2] = (t - 1) * 18, w[(e * v + t) * 2 + 1] = (e - 1) * 18;
          j = w.slice(), E(), k = !0;
        },
        T = [],
        C = () => {
          let e = 0,
            t = 0;
          for (let a = 0; a < 12 && !(I(e = 18 * Math.round(Math.random() * u / 18), t = 18 * Math.round(Math.random() * g / 18)) > .35); a++);
          let a = I(e, t);
          return {
            x: e,
            y: t,
            t: 0,
            life: 1200 + 1800 * Math.random(),
            size: 3 + 6 * Math.random(),
            a: Math.min(1, Math.max(.12, 1.8 * a))
          };
        },
        F = 0,
        $ = 0,
        W = 0,
        B = performance.now(),
        L = e => {
          F = requestAnimationFrame(L);
          let t = Math.min(64, e - B);
          B = e, M.inside && (M.sx += (M.x - M.sx) * .18, M.sy += (M.y - M.sy) * .18), o.style.transform = `translate3d(${M.sx + 8}px, ${M.sy - 5}px, 0)`;
          let a = Math.hypot(M.x - M.sx, M.y - M.sy);
          $ += ((M.inside ? Math.max(0, 1 - a / 40) : 0) - $) * .12;
          let i = !1,
            r = f ? 1 : .16;
          for (let e = 0; e < w.length; e += 2) {
            let t = w[e],
              a = w[e + 1];
            if (M.inside) {
              let e = t - M.sx,
                i = a - M.sy,
                r = e * e + i * i;
              if (r < x * x) {
                let s = Math.sqrt(r) || .001,
                  n = s / x,
                  o = s + (x * (1 - (1 - n) * (1 - n) * (1 - n)) - s) * 1;
                t = M.sx + e / s * o, a = M.sy + i / s * o;
              }
            }
            let s = t - j[e],
              n = a - j[e + 1];
            s * s + n * n > .004 ? (j[e] += s * r, j[e + 1] += n * r, i = !0) : (j[e] = t, j[e + 1] = a);
          }
          let s = n?.current;
          s && s.readyState >= 2 && !s.paused && ((!A.w || s.videoWidth && Math.abs(A.w / A.h - s.videoWidth / s.videoHeight) > .01) && E(), 0 == (W = (W + 1) % 2) && (k = !0)), (i || k) && (k = !1, (() => {
            p.setTransform(y, 0, 0, y, 0, 0), p.globalCompositeOperation = "source-over", p.clearRect(0, 0, u, g), p.beginPath();
            let e = (e, t) => (t * v + e) * 2;
            for (let t = 0; t < b; t++) for (let a = 0; a < v; a++) {
              let i = e(a, t);
              if (a < v - 1) {
                let r = e(a + 1, t);
                p.moveTo(j[i], j[i + 1]), p.lineTo(j[r], j[r + 1]);
              }
              if (t < b - 1) {
                let r = e(a, t + 1);
                p.moveTo(j[i], j[i + 1]), p.lineTo(j[r], j[r + 1]);
              }
              if (a < v - 1 && t < b - 1) {
                let r = e(a + 1, t + 1),
                  s = e(a + 1, t),
                  n = e(a, t + 1);
                p.moveTo(j[i], j[i + 1]), p.lineTo(j[r], j[r + 1]), p.moveTo(j[s], j[s + 1]), p.lineTo(j[n], j[n + 1]);
              }
            }
            p.strokeStyle = "#fff", p.lineWidth = .75, p.stroke();
            let t = n?.current,
              a = t && t.readyState >= 2 ? t : N.naturalWidth ? N : null;
            a && (p.globalCompositeOperation = "source-in", p.drawImage(a, A.x, A.y, A.w, A.h), p.globalCompositeOperation = "source-over");
          })()), f ? m.clearRect(0, 0, u, g) : (e => {
            for (m.setTransform(y, 0, 0, y, 0, 0), m.clearRect(0, 0, u, g); T.length < 45;) {
              let e = C();
              e.t = Math.random() * e.life, T.push(e);
            }
            for (let t = 0; t < T.length; t++) {
              let a = T[t];
              if (a.t += e, a.t > a.life) {
                T[t] = C();
                continue;
              }
              let i = Math.sin(a.t / a.life * Math.PI),
                r = a.size * (.4 + .6 * i);
              m.globalAlpha = .9 * i * a.a, m.strokeStyle = "#fff", m.lineWidth = .8, m.beginPath(), m.moveTo(a.x - r, a.y), m.lineTo(a.x + r, a.y), m.moveTo(a.x, a.y - r), m.lineTo(a.x, a.y + r), m.stroke();
              let s = m.createRadialGradient(a.x, a.y, 0, a.x, a.y, .8 * r);
              s.addColorStop(0, "rgba(255,255,255,0.9)"), s.addColorStop(1, "rgba(255,255,255,0)"), m.fillStyle = s, m.fillRect(a.x - r, a.y - r, 2 * r, 2 * r);
            }
            m.globalAlpha = 1;
          })(t), $ > .01 && (m.setTransform(y, 0, 0, y, 0, 0), m.globalAlpha = $, m.beginPath(), m.arc(M.sx, M.sy, .98 * x, 0, 2 * Math.PI), m.fillStyle = "rgba(255,255,255,0.06)", m.fill(), m.lineWidth = 1, m.strokeStyle = "rgba(255,255,255,0.55)", m.stroke(), m.globalAlpha = 1);
        },
        P = e => {
          let a = t.getBoundingClientRect(),
            i = (e.clientX - a.left) / a.width * u,
            r = (e.clientY - a.top) / a.height * g,
            s = i >= 0 && r >= 0 && i <= u && r <= g;
          s && !M.inside && (M.sx = i, M.sy = r), M.inside = s, M.x = i, M.y = r, o.style.opacity = s ? "1" : "0";
        },
        Y = () => {
          M.inside = !1, o.style.opacity = "0";
        };
      R();
      let q = new ResizeObserver(R);
      return q.observe(t), window.addEventListener("pointermove", P, {
        passive: !0
      }), document.documentElement.addEventListener("pointerleave", Y), F = requestAnimationFrame(L), () => {
        cancelAnimationFrame(F), q.disconnect(), window.removeEventListener("pointermove", P), document.documentElement.removeEventListener("pointerleave", Y);
      };
    }, [e, i, s, n]), <div ref={d} className="hd3-mesh" aria-hidden={!0}>{<canvas ref={l} className="hd3-mesh-lines" />}{<canvas ref={h} className="hd3-mesh-glints" />}{<span ref={c} className="hd3-cursor">{r[p]}</span>}</div>;
  }
  let d = e => ({
    "--t": `${e}ms`
  });
  function l() {
    return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
  }
  function h() {
    return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden={!0}>{<path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />}</svg>;
  }
  function c({
    children: e
  }) {
    return <span className="hd3-roll">{<span className="hd3-roll-a">{e}</span>}{<span className="hd3-roll-b" aria-hidden={!0}>{e}</span>}</span>;
  }
  function p({
    images: e,
    play: i
  }) {
    let [r, s] = useState({
        i: 0,
        prev: null
      }),
      [n, o] = useState(!1),
      d = useRef(null),
      l = e => {
        let t = d.current;
        if (!t) return;
        let a = t.getBoundingClientRect();
        t.style.setProperty("--cx", `${e.clientX - a.left}px`), t.style.setProperty("--cy", `${e.clientY - a.top}px`);
      };
    return useEffect(() => {
      if (!i || n || e.length < 2) return;
      let t = window.setInterval(() => s(t => ({
        i: (t.i + 1) % e.length,
        prev: t.i
      })), 3200);
      return () => window.clearInterval(t);
    }, [i, n, e.length]), <span ref={d} className="hd3-feature-img" onMouseMove={l} onMouseEnter={e => {
      l(e), o(!0);
    }} onMouseLeave={() => o(!1)}>{null !== r.prev && <img className="hd3-feature-base" src={e[r.prev]} alt="" />}{<span className={`hd3-fstrips ${null === r.prev ? "is-first" : ""}`}>{Array.from({
          length: 6
        }, (a, i) => <span className={`hd3-fstrip ${i % 2 ? "from-bottom" : "from-top"}`} style={{
          "--k": i
        }}>{<img src={e[r.i]} alt="" />}</span>)}</span>}{<span className="hd3-cross hd3-cross-x" aria-hidden={!0} />}{<span className="hd3-cross hd3-cross-y" aria-hidden={!0} />}{<span className="hd3-view" aria-hidden={!0}>View</span>}</span>;
  }
  function m({
    text: e,
    start: a
  }) {
    return <span aria-label={e}>{Array.from(e).map((e, i) => <span className="hd3-tc" style={{
        "--c": i,
        "--t": `${a}ms`
      }} aria-hidden={!0}>{e}</span>)}</span>;
  }
  function f({
    text: e,
    from: a,
    offset: i = 0,
    total: r,
    delay: s
  }) {
    let n = Array.from(e);
    return <span className={`hd3-lbox ${"right" === a ? "is-r" : ""}`} style={{
      "--ld": `${s}s`
    }}>{<span className="hd3-lrun">{n.map((e, a) => {
          let s = Math.round(255 - 86 * Math.max(0, ((i + a) / Math.max(1, r - 1) - .3) / .7));
          return <span style={{
            color: `rgb(${s}, ${s - 3}, ${s - 8})`
          }}>{" " === e ? " " : e}</span>;
        })}</span>}</span>;
  }
  function u({
    isDesktop: e
  }) {
    let [r, s] = useState(!1),
      n = function () {
        let [e, t] = useState(!1);
        return useEffect(() => {
          let e = window.scrollY,
            a = () => {
              let a = window.scrollY;
              a < 80 ? t(!1) : Math.abs(a - e) > 4 && t(a < e), e = a;
            };
          return window.addEventListener("scroll", a, {
            passive: !0
          }), () => window.removeEventListener("scroll", a);
        }, []), e;
      }();
    return (useEffect(() => (document.body.style.overflow = r ? "hidden" : "", () => {
      document.body.style.overflow = "";
    }), [r]), e) ? <header className={`hd3-bar ${n ? "is-hidden" : ""}`}>{<a href="#top" className="hd3-logo">{i.logo}{<span className="hd3-brand">.</span>}</a>}{<div className="hd3-meta">{<p className="hd3-meta-s">{i.location.coords}</p>}{<p className="hd3-meta-m">{<span className="hd3-dim">{i.location.label}: </span>}{i.location.place}</p>}</div>}{<div className="hd3-meta">{<p className="hd3-meta-s">{i.socials.label}</p>}{<p className="hd3-meta-m hd3-socials">{i.socials.items.map((e, a) => <span>{a > 0 && <span className="hd3-dim"> / </span>}{<a href={e.href}>{<c>{e.label}</c>}</a>}</span>)}</p>}</div>}{<nav className="hd3-pills" aria-label="Main">{i.nav.map(e => <a href={e.href} className="hd3-pill">{<c>{e.label}</c>}</a>)}</nav>}</header> : <header className={`hd3-mnav ${r ? "is-open" : ""} ${n && !r ? "is-hidden" : ""}`}>{<div className="hd3-mbar">{<a href="#top" className="hd3-logo">{i.logo}{<span className="hd3-brand">.</span>}</a>}{<button className="hd3-burger" aria-label={r ? "Close menu" : "Open menu"} aria-expanded={r} onClick={() => s(e => !e)}>{<span />}{<span />}</button>}</div>}{<div className="hd3-menu">{<ul>{[{
            label: "Home",
            href: "#top"
          }, ...i.nav].map((e, a) => <li>{<a href={e.href} onClick={() => s(!1)} style={{
              transitionDelay: r ? `${120 + 60 * a}ms` : "0ms"
            }}>{e.label}</a>}</li>)}</ul>}{<p className="hd3-menu-meta">{i.location.label}: {i.location.place}</p>}</div>}</header>;
  }
  let g = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@400;500;600;700&display=swap");
`,
    x = `
/* page basics (kept here so nothing lives outside the section files) */
html, body { margin: 0; background: #0A0A0A; }
.hd3 {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.62);
  --rule: rgba(247, 246, 243, 0.22);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --cond: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  background: var(--dark);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.hd3 *, .hd3 *::before, .hd3 *::after { box-sizing: border-box; }
.hd3 p, .hd3 h1, .hd3 ul, .hd3 ol { margin: 0; padding: 0; }
.hd3 ol, .hd3 ul { list-style: none; }
.hd3 a { color: inherit; text-decoration: none; }
.hd3-brand { color: var(--brand); }
.hd3-dim { color: var(--muted); }

.hd3-roll { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
.hd3-roll-a, .hd3-roll-b { display: block; transition: transform 0.55s var(--ease); }
.hd3-roll-b { position: absolute; left: 0; top: 100%; }
a:hover .hd3-roll-a, a:hover .hd3-roll-b { transform: translateY(-100%); }

/* ---------- top bar ---------- */
.hd3-bar {
  position: fixed; left: 0; right: 0; top: 0; z-index: 50; padding: 22px clamp(20px, 3.6vw, 52px) 0;
  display: grid; grid-template-columns: 1fr 1fr 1fr auto; align-items: start; column-gap: 24px; color: #fff;
  mix-blend-mode: difference; animation: hd3Drop 1s var(--ease) 0.15s both;
}
/* hidden while scrolling back up, shown again when scrolling down */
.hd3-bar, .hd3-mnav { transition: translate 0.6s var(--ease); }
.hd3-bar.is-hidden, .hd3-mnav.is-hidden { translate: 0 -130%; }
@keyframes hd3Drop { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: none; } }
.hd3-logo { font-size: clamp(24px, 1.9vw, 34px); line-height: 1; font-weight: 700; letter-spacing: -0.06em; }
.hd3-meta-s { font-size: 12px; color: rgba(255, 255, 255, 0.55); letter-spacing: 0.02em; }
.hd3-meta-m { margin-top: 6px; font-size: clamp(13px, 1vw, 16px); font-weight: 500; }
.hd3-socials a { font-weight: 600; }
.hd3-pills { display: flex; gap: 4px; }
.hd3-pill { padding: 9px 14px; background: rgba(255, 255, 255, 0.12); font-size: clamp(12px, 0.85vw, 14px); font-weight: 600; text-transform: uppercase; letter-spacing: 0.01em; transition: background-color 0.35s var(--ease); }
.hd3-pill:hover { background: rgba(255, 255, 255, 0.28); }

.hd3-mnav { position: fixed; left: 0; right: 0; top: 0; z-index: 50; }
.hd3-mnav:not(.is-open) { mix-blend-mode: difference; }
.hd3-mbar { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; color: #fff; }
.hd3-burger { position: relative; width: 40px; height: 40px; padding: 0; border: 0; background: none; cursor: pointer; }
.hd3-burger span { position: absolute; left: 8px; width: 24px; height: 2px; background: #fff; transition: transform 0.4s var(--ease), top 0.4s var(--ease); }
.hd3-burger span:first-child { top: 14px; }
.hd3-burger span:last-child { top: 24px; }
.hd3-mnav.is-open .hd3-burger span:first-child { top: 19px; transform: rotate(45deg); }
.hd3-mnav.is-open .hd3-burger span:last-child { top: 19px; transform: rotate(-45deg); }
.hd3-menu { position: absolute; left: 0; right: 0; top: 0; padding: 84px 20px 28px; background: rgba(10, 10, 10, 0.96); clip-path: inset(0 0 100% 0); transition: clip-path 0.7s var(--ease); }
.hd3-mnav.is-open .hd3-menu { clip-path: inset(0); }
.hd3-menu ul { display: flex; flex-direction: column; gap: 10px; }
.hd3-menu li { overflow: hidden; }
.hd3-menu a { display: block; font-family: var(--cond); font-size: 44px; line-height: 1; font-weight: 700; text-transform: uppercase; color: var(--fg); transform: translateY(100%); transition: transform 0.7s var(--ease); }
.hd3-mnav.is-open .hd3-menu a { transform: none; }
.hd3-menu-meta { margin-top: 24px; font-size: 13px; color: var(--muted); }

/* ---------- hero ---------- */
.hd3-hero { position: relative; overflow: hidden; background: var(--dark); }
.hd3-bg { position: absolute; inset: 0; overflow: hidden; transform: translateY(calc(var(--p, 0) * 20%)); }
.hd3-bg video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 70% 25%; display: block; transform: scale(1.15); }
.hd3-hero.is-in .hd3-bg video { animation: hd3Zoom 2.6s var(--ease) both; }
@keyframes hd3Zoom { from { transform: scale(1.15); opacity: 0.2; } to { transform: scale(1); opacity: 1; } }
.hd3-mesh { position: absolute; inset: 0; overflow: hidden; mix-blend-mode: screen; opacity: 0; transform: scale(1.12); }
.hd3-hero.is-in .hd3-mesh { animation: hd3MeshIn 1.8s var(--ease) both; }
@keyframes hd3MeshIn { from { opacity: 0; transform: scale(1.12); } to { opacity: 1; transform: none; } }
.hd3-mesh canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.hd3-mesh-lines { filter: brightness(1.6) contrast(1.1); }
.hd3-cursor { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity 0.3s; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: 10px; line-height: 1; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; white-space: nowrap; will-change: transform; }
.hd3-shade {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: linear-gradient(90deg, rgba(10, 10, 10, 0.92) 0%, rgba(10, 10, 10, 0.55) 45%, rgba(10, 10, 10, 0.25) 70%, rgba(10, 10, 10, 0.55) 100%),
              linear-gradient(0deg, rgba(10, 10, 10, 0.7) 0%, transparent 35%);
}
.hd3-hero.is-in .hd3-mesh { position: absolute; inset: 0; overflow: hidden; mix-blend-mode: screen; opacity: 0; transform: scale(1.12); }
.hd3-hero.is-in .hd3-mesh { animation: hd3MeshIn 1.8s var(--ease) both; }
@keyframes hd3MeshIn { from { opacity: 0; transform: scale(1.12); } to { opacity: 1; transform: none; } }
.hd3-mesh canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.hd3-mesh-lines { filter: brightness(1.6) contrast(1.1); }
.hd3-cursor { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity 0.3s; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: 10px; line-height: 1; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; white-space: nowrap; will-change: transform; }
.hd3-shade { animation: hd3In 1.6s var(--ease) both; }
@keyframes hd3In { to { opacity: 1; } }

.hd3-fade { opacity: 0; transform: translateY(18px); }
.hd3-hero.is-in .hd3-fade { animation: hd3Fade 0.9s var(--ease) var(--t, 0ms) both; }
@keyframes hd3Fade { to { opacity: 1; transform: none; } }

/* headline: letters rise out of their masks one by one; the "&" spins in */
.hd3-head { position: relative; z-index: 2; font-family: var(--heading); font-weight: 400; line-height: 1.32; transform: translateY(calc(var(--p, 0) * -30%)); }
.hd3-hline { display: flex; align-items: flex-end; white-space: nowrap; }
/* the box hides everything outside it, so letters appear only as they slide in */
.hd3-lbox { display: inline-flex; overflow: hidden; padding: 0.04em 0.06em 0.02em; margin: -0.04em -0.06em -0.02em; --dir: -1; }
.hd3-lbox.is-r { --dir: 1; }
/* the whole word slides in together from just outside its box */
.hd3-lrun { display: inline-flex; transform: translateX(calc(var(--dir) * 101%)); }
.hd3-hero.is-in .hd3-lrun { animation: hd3Word 1.2s cubic-bezier(0.32, 0.43, 0.22, 1) var(--ld, 0.3s) both; }
@keyframes hd3Word { from { transform: translateX(calc(var(--dir) * 101%)); } to { transform: none; } }
.hd3-amp { display: inline-block; color: var(--brand); opacity: 0; transform: rotate(-120deg) scale(0.4); transform-origin: 50% 60%; }
.hd3-hero.is-in .hd3-amp { animation: hd3Amp 1.2s var(--ease) 0.9s both; }
@keyframes hd3Amp { to { opacity: 1; transform: none; } }

/* feature card: wipes open from the left */
.hd3 .hd3-feature { position: absolute; z-index: 2; display: flex; align-items: center; background: #fff; color: var(--dark); clip-path: inset(0 100% 0 0); transition: transform 0.4s var(--ease); }
.hd3-hero.is-in .hd3-feature { animation: hd3Wipe 1.1s var(--ease) var(--t, 0ms) both; }
@keyframes hd3Wipe { to { clip-path: inset(0); } }
.hd3-feature-img { position: relative; flex: none; overflow: hidden; display: block; background: #E6E3DD; }
.hd3-feature-base { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.hd3-fstrips { position: absolute; inset: 0; display: flex; }
.hd3-fstrip { position: relative; flex: 1 1 0; height: 100%; overflow: hidden; }
.hd3-fstrip img { position: absolute; top: 0; height: 100%; width: calc(6 * 100% + 1px); max-width: none; left: calc(var(--k) * -100%); object-fit: cover; display: block; }
.hd3-fstrip.from-top { transform: translateY(-101%); }
.hd3-fstrip.from-bottom { transform: translateY(101%); }
.hd3-hero.is-in .hd3-fstrip { animation: hd3Strip 1.5s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--k) * 0.09s) both; }
.hd3-hero.is-in .hd3-fstrips.is-first .hd3-fstrip { animation-delay: calc(1s + var(--k) * 0.09s); }
.hd3-hero.is-in .hd3-fstrip.from-top img { animation: hd3GlideDown 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--k) * 0.09s) both; }
.hd3-hero.is-in .hd3-fstrip.from-bottom img { animation: hd3GlideUp 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--k) * 0.09s) both; }
@keyframes hd3Strip { to { transform: none; } }
@keyframes hd3GlideDown { from { transform: translateY(18%) scale(1.12); } to { transform: none; } }
@keyframes hd3GlideUp { from { transform: translateY(-18%) scale(1.12); } to { transform: none; } }
/* intro types in left to right */
.hd3-tc { opacity: 0; }
.hd3-hero.is-in .hd3-tc { animation: hd3Type 0.3s linear calc(var(--t, 0ms) + var(--c) * 0.02s) both; }
@keyframes hd3Type { to { opacity: 1; } }
/* card photo hover, same as the Services photos */
.hd3-feature-img { cursor: none; }
.hd3-feature-img img { transition: filter 0.5s var(--ease), scale 0.8s var(--ease); }
.hd3-feature-img:hover img { filter: blur(2.5px); scale: 1.03; }
.hd3-cross, .hd3-view { position: absolute; z-index: 2; pointer-events: none; opacity: 0; transition: opacity 0.35s var(--ease); }
.hd3-cross { background: rgba(255, 255, 255, 0.75); }
.hd3-cross-x { left: 0; right: 0; height: 1px; top: var(--cy, 50%); }
.hd3-cross-y { top: 0; bottom: 0; width: 1px; left: var(--cx, 50%); }
.hd3-view {
  left: var(--cx, 50%); top: var(--cy, 50%); display: grid; place-items: center; border-radius: 50%;
  width: 46px; height: 46px; background: var(--fg); color: var(--dark); font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.04em;
  transform: translate(-50%, -50%) scale(0.3); transition: opacity 0.35s var(--ease), transform 0.5s var(--ease);
}
.hd3-feature-img:hover .hd3-cross, .hd3-feature-img:hover .hd3-view { opacity: 1; }
.hd3-feature-img:hover .hd3-view { transform: translate(-50%, -50%) scale(1); }
.hd3-feature-t { font-weight: 500; line-height: 1.2; letter-spacing: -0.01em; }

/* services list: rows slide in from the right, staggered like steps */
.hd3-right { position: absolute; z-index: 2; display: flex; flex-direction: column; align-items: flex-end; }
.hd3-list { display: flex; flex-direction: column; align-items: flex-end; }
.hd3-li { display: flex; align-items: baseline; white-space: nowrap; font-weight: 500; opacity: 0; transform: translateX(60px); margin-right: calc(var(--o) * var(--step, 40px)); }
.hd3-hero.is-in .hd3-li { animation: hd3Slide 1s var(--ease) var(--t, 0ms) both; }
@keyframes hd3Slide { to { opacity: 1; transform: none; } }
.hd3-li-no { font-family: var(--cond); font-weight: 700; color: var(--brand); letter-spacing: 0.02em; }
.hd3 .hd3-cta { display: inline-flex; align-items: center; background: #fff; color: var(--dark); font-weight: 600; transition: background-color 0.4s var(--ease), color 0.4s var(--ease); }
.hd3 .hd3-cta:hover { background: var(--brand); color: var(--dark); }
.hd3-cta-go { display: grid; place-items: center; background: var(--brand); color: #fff; transition: transform 0.5s var(--ease), background-color 0.4s var(--ease), color 0.4s var(--ease); }
.hd3-cta:hover .hd3-cta-go { background: var(--dark); color: var(--brand); }
.hd3-cta-go svg { transition: transform 0.5s var(--ease); }
.hd3-cta:hover .hd3-cta-go svg { transform: rotate(-45deg); } /* only the arrow turns, the box stays square */
.hd3-cta:focus-visible, .hd3-feature:focus-visible, .hd3-pill:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

.hd3-left { position: absolute; z-index: 2; }
.hd3-intro { position: relative; color: var(--fg); font-weight: 500; }
.hd3-spark { display: inline-grid; color: var(--brand); animation: hd3Spin 8s linear infinite; }
@keyframes hd3Spin { to { transform: rotate(360deg); } }
.hd3-copy { color: var(--muted); }

/* ---------- desktop (1440 \xd7 900 design), one full screen ---------- */
.hd3-d { height: 100vh; height: 100svh; min-height: 620px; container-type: size; }
.hd3-d > * { --u: min(100cqw / 1440, 100cqh / 900); }
.hd3-d .hd3-head { position: absolute; left: calc(52 * var(--u)); top: calc(120 * var(--u)); font-size: calc(150 * var(--u)); }
.hd3-d .hd3-hline.is-2 { padding-left: calc(96 * var(--u)); }
.hd3-d .hd3-amp { margin-right: calc(10 * var(--u)); }
.hd3-d .hd3-feature { right: calc(52 * var(--u)); top: calc(130 * var(--u)); width: calc(330 * var(--u)); padding: calc(4 * var(--u)); gap: calc(14 * var(--u)); }
.hd3-d .hd3-feature-img { width: calc(150 * var(--u)); height: calc(110 * var(--u)); }
.hd3-d .hd3-feature-t { font-size: max(13px, calc(18 * var(--u))); }
.hd3-d .hd3-right { right: calc(52 * var(--u)); bottom: calc(22 * var(--u)); gap: calc(30 * var(--u)); }
.hd3-d .hd3-list { gap: calc(8 * var(--u)); --step: calc(48 * var(--u)); }
.hd3-d .hd3-li { gap: calc(10 * var(--u)); font-size: max(14px, calc(24 * var(--u))); }
.hd3-d .hd3-li-no { font-size: max(13px, calc(22 * var(--u))); }
.hd3-d .hd3-cta { gap: calc(14 * var(--u)); padding: calc(4 * var(--u)) calc(4 * var(--u)) calc(4 * var(--u)) calc(24 * var(--u)); font-size: max(13px, calc(16 * var(--u))); }
.hd3-d .hd3-cta-go { width: calc(40 * var(--u)); height: calc(40 * var(--u)); font-size: calc(18 * var(--u)); }
.hd3-d .hd3-left { left: calc(52 * var(--u)); bottom: calc(22 * var(--u)); width: calc(400 * var(--u)); }
.hd3-d .hd3-intro { padding-top: calc(4 * var(--u)); text-indent: calc(100 * var(--u)); font-size: max(13px, calc(19 * var(--u))); line-height: 1.35; }
.hd3-d .hd3-spark { position: absolute; left: 0; top: calc(4 * var(--u)); font-size: calc(18 * var(--u)); text-indent: 0; }
.hd3-d .hd3-copy { margin-top: calc(22 * var(--u)); font-size: max(12px, calc(14 * var(--u))); }

/* ---------- mobile ---------- */
.hd3-m { min-height: 100svh; padding: 110px 20px 24px; display: flex; flex-direction: column; }
.hd3-m .hd3-bg video { object-position: 62% 20%; }
.hd3-m .hd3-mesh { position: absolute; inset: 0; overflow: hidden; mix-blend-mode: screen; opacity: 0; transform: scale(1.12); }
.hd3-hero.is-in .hd3-mesh { animation: hd3MeshIn 1.8s var(--ease) both; }
@keyframes hd3MeshIn { from { opacity: 0; transform: scale(1.12); } to { opacity: 1; transform: none; } }
.hd3-mesh canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.hd3-mesh-lines { filter: brightness(1.6) contrast(1.1); }
.hd3-cursor { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity 0.3s; font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; font-size: 10px; line-height: 1; letter-spacing: 0.06em; text-transform: uppercase; color: #fff; white-space: nowrap; will-change: transform; }
.hd3-shade { background: linear-gradient(180deg, rgba(10, 10, 10, 0.75) 0%, rgba(10, 10, 10, 0.35) 40%, rgba(10, 10, 10, 0.9) 100%); }
.hd3-m .hd3-head { font-size: clamp(36px, 11.5vw, 56px); }
.hd3-m .hd3-hline.is-2 { padding-left: 0.5em; }
.hd3-m .hd3-amp { margin-right: 6px; }
.hd3-m .hd3-feature { position: relative; margin-top: 28px; width: 100%; max-width: 320px; padding: 3px; gap: 12px; }
.hd3-m .hd3-feature-img { width: 120px; height: 84px; }
.hd3-m .hd3-feature-t { font-size: 15px; }
.hd3-m .hd3-right { position: relative; margin-top: auto; padding-top: 48px; align-items: flex-start; gap: 22px; }
.hd3-m .hd3-list { align-items: flex-start; gap: 6px; --step: 0px; }
.hd3-m .hd3-li { gap: 8px; font-size: 18px; }
.hd3-m .hd3-li-no { font-size: 17px; }
.hd3-m .hd3-cta { gap: 12px; padding: 4px 4px 4px 20px; font-size: 15px; }
.hd3-m .hd3-cta-go { width: 40px; height: 40px; font-size: 18px; }
.hd3-m .hd3-left { position: relative; margin-top: 32px; }
.hd3-m .hd3-intro { padding-left: 28px; font-size: 15px; line-height: 1.45; }
.hd3-m .hd3-spark { position: absolute; left: 0; top: 2px; font-size: 16px; }
.hd3-m .hd3-copy { margin-top: 14px; font-size: 12px; }

/* ---------- tablet, portrait (768–1199px): bigger type, quieter top bar ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .hd3-bar { grid-template-columns: 1fr auto; }
  .hd3-bar .hd3-meta { display: none; }
  .hd3-d .hd3-head { top: 150px; font-size: calc(200 * var(--u)); }
  .hd3-d .hd3-hline.is-2 { padding-left: calc(130 * var(--u)); }
  .hd3-d .hd3-feature { top: auto; bottom: 330px; width: 300px; padding: 4px; gap: 14px; }
  .hd3-d .hd3-feature-img { width: 130px; height: 96px; }
  .hd3-d .hd3-feature-t { font-size: 16px; }
  .hd3-d .hd3-right { bottom: 40px; gap: 24px; }
  .hd3-d .hd3-list { gap: 8px; --step: 28px; }
  .hd3-d .hd3-li { gap: 8px; font-size: 20px; }
  .hd3-d .hd3-li-no { font-size: 19px; }
  .hd3-d .hd3-cta { gap: 12px; padding: 4px 4px 4px 20px; font-size: 15px; }
  .hd3-d .hd3-cta-go { width: 40px; height: 40px; font-size: 18px; }
  .hd3-d .hd3-left { bottom: 40px; width: 340px; }
  .hd3-d .hd3-intro { text-indent: 60px; font-size: 17px; }
  .hd3-d .hd3-spark { font-size: 16px; }
  .hd3-d .hd3-copy { margin-top: 16px; font-size: 13px; }
}

@media (prefers-reduced-motion: reduce) {
  .hd3-bar, .hd3-bg video, .hd3-shade, .hd3-fade, .hd3-lrun, .hd3-tc, .hd3-fstrip, .hd3-fstrip img, .hd3-mesh, .hd3-amp, .hd3-feature, .hd3-li, .hd3-spark { animation: none !important; opacity: 1 !important; transform: none !important; clip-path: none !important; }
  .hd3-bg, .hd3-head { transform: none !important; }
}
`;
  const HERO_CONTENT = i;
  export default (function () {
    let e = function () {
        let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
          [t, i] = useState(e);
        return useEffect(() => {
          let t = () => i(e());
          return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
        }, []), t;
      }(),
      [r, v] = function (e = .2) {
        let t = useRef(null),
          [i, r] = useState(!1);
        return useEffect(() => {
          let a = t.current;
          if (!a) return;
          let i = new IntersectionObserver(([e]) => r(e.isIntersecting), {
            threshold: e
          });
          return i.observe(a), () => i.disconnect();
        }, [e]), [t, i];
      }(.15);
    useEffect(() => {
      let e = r.current;
      if (!e) return;
      let t = 0,
        a = 0,
        i = () => {
          t = requestAnimationFrame(i);
          let r = e.getBoundingClientRect(),
            s = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
          a += (s - a) * .14, 5e-4 > Math.abs(s - a) && (a = s), e.style.setProperty("--p", a.toFixed(4));
        };
      return t = requestAnimationFrame(i), () => cancelAnimationFrame(t);
    }, [r]);
    let b = useRef(null);
    return useEffect(() => {
      let e = b.current;
      if (!e) return;
      let t = () => {
        e.playbackRate = i.videoSpeed;
      };
      return t(), e.addEventListener("loadedmetadata", t), e.addEventListener("play", t), () => {
        e.removeEventListener("loadedmetadata", t), e.removeEventListener("play", t);
      };
    }, [i.videoSpeed]), useEffect(() => {
      let e = b.current;
      e && (v ? e.play().catch(() => {}) : e.pause());
    }, [v]), <div className="hd3">{<style>{g + x}</img>}{<u isDesktop={e} />}{<section id="top" ref={r} className={`hd3-hero ${e ? "hd3-d" : "hd3-m"} ${v ? "is-in" : ""}`}>{<div className="hd3-bg" aria-hidden={!0}>{<video ref={b} src={i.video} poster={i.photo} muted={!0} loop={!0} playsInline={!0} autoPlay={!0} preload="auto" />}{<o src={i.photo} videoRef={b} objectPosition={e ? s : n} active={v} />}</div>}{<div className="hd3-shade" aria-hidden={!0} />}{<h1 className="hd3-head" aria-label={`${i.headline[0]} & ${i.headline[1]}`}>{<span className="hd3-hline" aria-hidden={!0}>{<f text={i.headline[0]} from="left" delay={.3} total={Math.max(i.headline[0].length, i.headline[1].length + 2)} />}</span>}{<span className="hd3-hline is-2" aria-hidden={!0}>{<span className="hd3-amp" style={d(650)}>&</span>}{<f text={i.headline[1]} from="right" offset={2} delay={.45} total={Math.max(i.headline[0].length, i.headline[1].length + 2)} />}</span>}</h1>}{<a href={i.feature.href} className="hd3-feature" style={d(900)}>{<p images={i.feature.images} play={v} />}{<span className="hd3-feature-t">{i.feature.title[0]}{<br />}{i.feature.title[1]}</span>}</a>}{<div className="hd3-right">{<ol className="hd3-list">{i.services.map((e, a) => <li className="hd3-li" style={{
              ...d(950 + 110 * a),
              "--o": a % 2
            }}>{<span className="hd3-li-no">({String(a + 1).padStart(2, "0")})</span>}{<span>{e}</span>}</li>)}</ol>}{<a href={i.cta.href} className="hd3-cta hd3-fade" style={d(1450)}>{<span className="hd3-cta-t">{<c>{i.cta.label}</c>}</span>}{<span className="hd3-cta-go" aria-hidden={!0}>{<l />}</span>}</a>}</div>}{<div className="hd3-left">{<p className="hd3-intro">{<span className="hd3-spark" aria-hidden={!0}>{<h />}</span>}{<m text={i.intro} start={1100} />}</p>}{<p className="hd3-copy hd3-fade" style={d(2400)}>{i.copyright}</p>}</div>}</section>}</div>;
  });