## Add Template: Real Estate Agent Personal Website Anderson

### File 1 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section01_HeaderHero.tsx

```tsx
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
    }, [v]), <div className="hd3">{<style>{g + x}</style>}{<u isDesktop={e} />}{<section id="top" ref={r} className={`hd3-hero ${e ? "hd3-d" : "hd3-m"} ${v ? "is-in" : ""}`}>{<div className="hd3-bg" aria-hidden={!0}>{<video ref={b} src={i.video} poster={i.photo} muted={!0} loop={!0} playsInline={!0} autoPlay={!0} preload="auto" />}{<o src={i.photo} videoRef={b} objectPosition={e ? s : n} active={v} />}</div>}{<div className="hd3-shade" aria-hidden={!0} />}{<h1 className="hd3-head" aria-label={`${i.headline[0]} & ${i.headline[1]}`}>{<span className="hd3-hline" aria-hidden={!0}>{<f text={i.headline[0]} from="left" delay={.3} total={Math.max(i.headline[0].length, i.headline[1].length + 2)} />}</span>}{<span className="hd3-hline is-2" aria-hidden={!0}>{<span className="hd3-amp" style={d(650)}>&</span>}{<f text={i.headline[1]} from="right" offset={2} delay={.45} total={Math.max(i.headline[0].length, i.headline[1].length + 2)} />}</span>}</h1>}{<a href={i.feature.href} className="hd3-feature" style={d(900)}>{<p images={i.feature.images} play={v} />}{<span className="hd3-feature-t">{i.feature.title[0]}{<br />}{i.feature.title[1]}</span>}</a>}{<div className="hd3-right">{<ol className="hd3-list">{i.services.map((e, a) => <li className="hd3-li" style={{
              ...d(950 + 110 * a),
              "--o": a % 2
            }}>{<span className="hd3-li-no">({String(a + 1).padStart(2, "0")})</span>}{<span>{e}</span>}</li>)}</ol>}{<a href={i.cta.href} className="hd3-cta hd3-fade" style={d(1450)}>{<span className="hd3-cta-t">{<c>{i.cta.label}</c>}</span>}{<span className="hd3-cta-go" aria-hidden={!0}>{<l />}</span>}</a>}</div>}{<div className="hd3-left">{<p className="hd3-intro">{<span className="hd3-spark" aria-hidden={!0}>{<h />}</span>}{<m text={i.intro} start={1100} />}</p>}{<p className="hd3-copy hd3-fade" style={d(2400)}>{i.copyright}</p>}</div>}</section>}</div>;
  });
```

### File 2 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  label: "Who I Am",
  statement: "I help clients find exceptional properties and make confident real estate decisions. From luxury homes to investment opportunities, I provide personalized guidance and end-to-end support for a seamless buying or selling experience.",
  stats: [{
    value: 12,
    suffix: "+",
    label: "Years of Experience"
  }, {
    value: 1e3,
    suffix: "+",
    label: "Properties Sold"
  }, {
    value: 2300,
    suffix: "+",
    label: "Happy Clients"
  }],
  images: [{
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
    alt: "Modern two-storey home lit up at dusk",
    w: 469,
    Comp_H: 381
  }, {
    src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80&auto=format&fit=crop",
    alt: "Open-plan living room opening onto the pool",
    w: 431,
    Comp_H: 306
  }, {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&q=80&auto=format&fit=crop",
    alt: "White villa with a private pool",
    w: 396,
    Comp_H: 186
  }],
  contact: {
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    title: "Discuss your real estate goals",
    subtitle: "Speak with Anderson",
    href: "#contact"
  },
  intro: "I’m **Anderson**, a dedicated real estate agent passionate about helping people find more than just a property — ==a place to call home==.",
  detail: "With deep market knowledge, personalized guidance, and a client-first approach, I make the buying or selling process **simple, transparent, and successful.**",
  button: {
    label: "View my properties",
    href: "#work"
  }
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, Comp_S] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => Comp_S(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_S({
  text: e,
  className: r
}) {
  let Comp_I = (0, a.useRef)(null);
  (0, a.useEffect)(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = Array.from(e.querySelectorAll(".abt-ch"));
    if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void t.forEach(e => e.style.setProperty("--f", "1"));
    let a = 0,
      r = () => {
        a = 0;
        let r = e.getBoundingClientRect(),
          Comp_I = window.innerHeight,
          Comp_S = .95 * Comp_I,
          Comp_N = Math.min(1, Math.max(0, (Comp_S - r.top) / (Comp_S - .45 * Comp_I + r.height))) * (t.length + 6);
        for (let e = 0; e < t.length; e++) {
          let a = Math.min(1, Math.max(0, (Comp_N - e) / 6));
          t[e].style.setProperty("--f", a.toFixed(3));
        }
      },
      Comp_S = () => {
        a || (a = requestAnimationFrame(r));
      };
    return r(), window.addEventListener("scroll", Comp_S, {
      passive: !0
    }), window.addEventListener("resize", Comp_S), () => {
      window.removeEventListener("scroll", Comp_S), window.removeEventListener("resize", Comp_S), cancelAnimationFrame(a);
    };
  }, [e]);
  let Comp_N = e.split(" ");
  return <p ref={Comp_I} className={r} aria-label={e}>{Comp_N.map((e, a) => <span className="abt-word" aria-hidden={!0}>{Array.from(e).map((e, a) => <span className="abt-ch">{e}</span>)}{a < Comp_N.length - 1 ? " " : ""}</span>)}</p>;
}
function Comp_N({
  value: e,
  suffix: r,
  play: Comp_I
}) {
  let [Comp_S, Comp_O] = (0, a.useState)(0);
  return (0, a.useEffect)(() => {
    if (!Comp_I) return void Comp_O(0);
    if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void Comp_O(e);
    let t = 0,
      a = performance.now() + 150,
      r = Comp_I => {
        let Comp_S = Math.min(1, Math.max(0, (Comp_I - a) / 1800));
        Comp_O(Math.round(e * (1 - Math.pow(1 - Comp_S, 4)))), Comp_S < 1 && (t = requestAnimationFrame(r));
      };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [Comp_I, e]), <span className="abt-num" aria-label={`${e}${r}`}>{<span className="abt-num-sizer" aria-hidden={!0}>{e}{r}</span>}{<span className="abt-num-live" aria-hidden={!0}>{Comp_S}{r}</span>}</span>;
}
function Comp_O({
  className: e
}) {
  let [a, Comp_S] = Comp_I(.4);
  return <div ref={a} className={e}>{r.stats.map(e => <div className="abt-stat">{<Comp_N value={e.value} suffix={e.suffix} play={Comp_S} />}{<span className="abt-stat-label">{e.label}</span>}</div>)}</div>;
}
function Comp_L({
  className: e
}) {
  let [a, Comp_S] = Comp_I(.15);
  return <div ref={a} className={`${e} ${Comp_S ? "is-in" : ""}`}>{r.images.map((e, a) => <figure className="abt-photo" style={{
      "--w": e.w,
      "--h": e.Comp_H,
      "--d": `${.12 * a}s`
    }}>{<div className="abt-frame">{<img src={e.src} alt={e.alt} loading="lazy" />}</div>}{1 === a && <Comp_C />}</figure>)}</div>;
}
function Comp_C() {
  let e = r.contact;
  return <a href={e.href} className="abt-card">{<span className="abt-card-who">{<img src={e.avatar} alt="" className="abt-card-avatar" loading="lazy" />}{<span className="abt-card-plus" aria-hidden={!0}>+</span>}{<span className="abt-card-phone" aria-hidden={!0}>{<Comp_D />}</span>}</span>}{<span className="abt-card-text">{<span className="abt-card-title">{e.title}</span>}{<span className="abt-card-sub">{e.subtitle}</span>}</span>}{<span className="abt-card-go" aria-hidden={!0}>{<Comp_P />}</span>}</a>;
}
function Comp_D() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
}
function Comp_P() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_H({
  text: e
}) {
  let a = e.split(/(\*\*[^*]+\*\*|==[^=]+==)/g).filter(Boolean);
  return <React.Fragment>{a.map((e, a) => e.startsWith("**") ? <strong>{e.slice(2, -2)}</strong> : e.startsWith("==") ? <strong className="abt-hl">{e.slice(2, -2)}</strong> : <span>{e}</span>)}</React.Fragment>;
}
function Comp_M({
  label: e,
  href: a
}) {
  return <a href={a} className="abt-btn">{<span className="abt-btn-label">{<span className="abt-btn-a">{e}</span>}{<span className="abt-btn-b" aria-hidden={!0}>{e}</span>}</span>}{<span className="abt-btn-box" aria-hidden={!0}>{<span className="abt-btn-bg" />}{<span className="abt-btn-arr abt-btn-arr-a">{<Comp_P />}</span>}{<span className="abt-btn-arr abt-btn-arr-b">{<Comp_P />}</span>}</span>}</a>;
}
function Comp_F() {
  let [e, a] = Comp_I(.3);
  return <div ref={e} className={`abt-closing ${a ? "is-in" : ""}`}>{<p className="abt-intro">{<Comp_H text={r.intro} />}</p>}{<p className="abt-detail">{<Comp_H text={r.detail} />}</p>}{<Comp_M label={r.button.label} href={r.button.href} />}</div>;
}
let v = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  u = `
.abt {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --ghost: #E4E1DB;
  --muted: rgba(18, 18, 18, 0.6);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.abt *, .abt *::before, .abt *::after { box-sizing: border-box; }
.abt p, .abt figure { margin: 0; }

/* statement letters: --f goes 0 → 1 as you scroll */
.abt-word { display: inline-block; white-space: pre; }
.abt-ch { color: color-mix(in srgb, var(--ink) calc(var(--f, 0) * 100%), var(--ghost)); }

/* numbers */
.abt-num { position: relative; display: inline-block; font-family: var(--heading); color: var(--brand); white-space: nowrap; }
.abt-num-sizer { visibility: hidden; }
.abt-num-live { position: absolute; left: 0; top: 0; }
.abt-stat { display: flex; flex-direction: column; }
.abt-stat-label { color: var(--muted); }

/* photos: frame grows 70% → 100%, photo zooms 140% → 100% */
.abt-photo { position: relative; flex: none; }
.abt-frame {
  position: absolute; inset: 0; overflow: hidden; background: var(--ghost);
  transform: scale(0.7); transform-origin: 50% 100%;
}
.abt-frame img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transform: scale(1.4);
}
.abt-photos.is-in .abt-frame { animation: abtFrame 1.4s var(--ease) var(--d, 0s) both; }
.abt-photos.is-in .abt-frame img { animation: abtZoom 1.6s var(--ease) var(--d, 0s) both; }
@keyframes abtFrame { from { transform: scale(0.7); } to { transform: scale(1); } }
@keyframes abtZoom { from { transform: scale(1.4); } to { transform: scale(1); } }

/* ---------- desktop: 1440px design, 1 design px = var(--u) ---------- */
.abt-d { --u: calc(100vw / 1440); padding: calc(100 * var(--u)) calc(52 * var(--u)); } /* same side gap as Services */
.abt-d .abt-upper { display: flex; justify-content: space-between; align-items: flex-start; }
.abt-d .abt-label { font-size: max(13px, calc(16 * var(--u))); line-height: 1.4; }
.abt-d .abt-right { width: calc(828 * var(--u)); display: flex; flex-direction: column; gap: calc(120 * var(--u)); }
.abt-d .abt-statement { font-size: calc(40 * var(--u)); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; }
.abt-d .abt-stats { display: flex; justify-content: space-between; }
.abt-d .abt-num { font-size: calc(62 * var(--u)); line-height: 1.32; }
.abt-d .abt-stat-label { margin-top: calc(8 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.4; }
.abt-d .abt-photos { display: flex; align-items: flex-end; justify-content: space-between; gap: calc(20 * var(--u)); }
.abt-d .abt-photo { width: calc(var(--w) * var(--u)); height: calc(var(--h) * var(--u)); }
.abt-d .abt-photos { margin-top: calc(110 * var(--u)); }
.abt-d .abt-card {
  left: calc(46 * var(--u)); bottom: calc(-16 * var(--u)); height: calc(52 * var(--u));
  padding: 0 calc(6 * var(--u)); gap: calc(10 * var(--u));
}
.abt-d .abt-card-avatar { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
/* avatar 40 + gap 4 + plus 10 + gap 4 + phone 40 */
.abt-d .abt-card-who { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
.abt-d .abt-card:hover .abt-card-who { width: calc(98 * var(--u)); }
.abt-d .abt-card-plus { left: calc(44 * var(--u)); width: calc(10 * var(--u)); height: calc(40 * var(--u)); font-size: calc(14 * var(--u)); transform: translateX(calc(-29 * var(--u))) scale(0.6); }
.abt-d .abt-card-phone { left: calc(58 * var(--u)); width: calc(40 * var(--u)); height: calc(40 * var(--u)); font-size: calc(18 * var(--u)); transform: translateX(calc(-58 * var(--u))) scale(0.6); }
.abt-d .abt-card-title { font-size: max(11px, calc(12.5 * var(--u))); line-height: 1.3; }
.abt-d .abt-card-sub { font-size: max(10px, calc(10.5 * var(--u))); line-height: 1.3; }
.abt-d .abt-card-go { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(18 * var(--u)); }
.abt-d .abt-closing { margin-top: calc(90 * var(--u)); }
.abt-d .abt-intro { max-width: calc(700 * var(--u)); font-size: calc(22 * var(--u)); line-height: 1.36; letter-spacing: -0.01em; }
.abt-d .abt-detail { max-width: calc(660 * var(--u)); margin-top: calc(12 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.5; }
.abt-d .abt-btn {
  margin-top: calc(28 * var(--u)); height: calc(44 * var(--u)); min-height: 40px;
  padding: 0 calc(4 * var(--u)) 0 calc(28 * var(--u)); gap: calc(24 * var(--u)); font-size: max(13px, calc(14.5 * var(--u)));
}
.abt-d .abt-btn-box { width: calc(36 * var(--u)); height: calc(36 * var(--u)); min-width: 32px; min-height: 32px; font-size: max(15px, calc(17 * var(--u))); }

/* ---------- mobile ---------- */
.abt-m { padding: 72px 20px; }
.abt-m .abt-label { font-size: 14px; line-height: 1.4; margin-bottom: 20px; }
.abt-m .abt-statement { font-size: clamp(24px, 7vw, 32px); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; }
.abt-m .abt-stats { display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; gap: 12px; margin-top: 48px; }
.abt-m .abt-num { font-size: clamp(22px, 7.4vw, 34px); line-height: 1.32; }
.abt-m .abt-stat-label { margin-top: 6px; font-size: 12px; line-height: 1.35; max-width: 96px; }
.abt-m .abt-photos { display: flex; flex-direction: column; gap: 12px; margin-top: 48px; }
.abt-m .abt-photo { width: 100%; aspect-ratio: 4 / 3; }
.abt-m .abt-photo:nth-child(2) { margin-bottom: 30px; }
.abt-m .abt-card { left: 12px; right: 12px; bottom: -26px; height: 56px; padding: 0 8px; gap: 10px; }
.abt-m .abt-card-avatar, .abt-m .abt-card-who { width: 42px; height: 42px; }
.abt-m .abt-card-plus, .abt-m .abt-card-phone { display: none; }
.abt-m .abt-card-title { font-size: 13px; line-height: 1.3; }
.abt-m .abt-card-sub { font-size: 11px; line-height: 1.3; }
.abt-m .abt-card-go { width: 38px; height: 38px; font-size: 18px; }
.abt-m .abt-closing { margin-top: 56px; }
.abt-m .abt-intro { font-size: 20px; line-height: 1.4; }
.abt-m .abt-detail { margin-top: 12px; font-size: 14px; line-height: 1.5; }
.abt-m .abt-btn { margin-top: 24px; height: 48px; padding: 0 4px 0 24px; gap: 20px; font-size: 14px; }
.abt-m .abt-btn-box { width: 40px; height: 40px; font-size: 18px; }

/* contact card */
.abt-card {
  position: absolute; z-index: 2; display: flex; align-items: center;
  background: #fff; color: var(--ink); text-decoration: none; border-radius: 999px;
  box-shadow: 0 10px 30px rgba(18, 18, 18, 0.12);
  opacity: 0; transform: translateY(16px);
  transition: box-shadow 0.4s var(--ease);
}
.abt-photos.is-in .abt-card { animation: abtUp 1s var(--ease) 0.9s both; }
.abt-card:hover { box-shadow: 0 14px 36px rgba(18, 18, 18, 0.18); }
.abt-card-who { position: relative; flex: none; display: block; transition: width 0.6s var(--ease); }
.abt-card-avatar { position: relative; z-index: 2; display: block; border-radius: 50%; object-fit: cover; background: var(--ghost); }
.abt-card-plus, .abt-card-phone { position: absolute; top: 0; z-index: 1; transition: transform 0.6s var(--ease), opacity 0.4s var(--ease); }
.abt-card-plus { display: grid; place-items: center; color: var(--muted); font-weight: 500; opacity: 0; }
.abt-card-phone { display: grid; place-items: center; border-radius: 50%; background: var(--ink); color: #fff; }
.abt-card-phone svg { transform-origin: 50% 50%; }
.abt-card:hover .abt-card-plus { opacity: 1; transform: none; }
.abt-card:hover .abt-card-phone { transform: none; }
.abt-card:hover .abt-card-phone svg { animation: abtRing 1.4s ease-in-out 0.3s infinite; }
@keyframes abtRing { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
.abt-card-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.abt-card-title { font-weight: 500; white-space: nowrap; }
.abt-card-sub { color: var(--muted); white-space: nowrap; }
.abt-card-go {
  flex: none; display: grid; place-items: center; border-radius: 50%;
  background: var(--brand); color: #fff; transition: transform 0.5s var(--ease);
}
.abt-card:hover .abt-card-go { transform: rotate(-45deg); }
@keyframes abtUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* closing text */
.abt-closing { display: flex; flex-direction: column; align-items: center; text-align: center; }
.abt-closing > * { opacity: 0; transform: translateY(24px); }
.abt-closing.is-in > * { animation: abtUp 1s var(--ease) both; }
.abt-closing.is-in > *:nth-child(2) { animation-delay: 0.12s; }
.abt-closing.is-in > *:nth-child(3) { animation-delay: 0.24s; }
.abt-intro { color: var(--ink); text-wrap: balance; }
.abt-intro strong { font-weight: 600; }
.abt-detail { color: var(--muted); text-wrap: balance; }
.abt-detail strong { color: var(--ink); font-weight: 500; }
.abt .abt-hl { color: var(--brand); font-weight: 600; }

/* button */
.abt-btn {
  position: relative; display: inline-flex; align-items: center; overflow: hidden; isolation: isolate;
  clip-path: inset(0 round 999px); /* keeps the sliding label inside the pill */
  background: var(--ink); color: #fff; text-decoration: none; border-radius: 999px;
  transition: transform 0.4s var(--ease);
}
.abt-btn:active { transform: scale(0.97); }
.abt-btn-label { position: relative; display: block; white-space: nowrap; }
.abt-btn-a, .abt-btn-b { display: block; transition: transform 0.6s var(--ease), opacity 0.6s var(--ease); }
/* the copy waits below the button, a bit bigger, and rises into place */
.abt-btn-b { position: absolute; left: 0; top: 0; transform: translateY(160%) scale(1.2); transform-origin: 50% 0; }
.abt-btn:hover .abt-btn-a { transform: translateY(-240%) scale(0.8); }
.abt-btn:hover .abt-btn-b { transform: none; }
.abt-btn-box { position: relative; flex: none; display: block; overflow: hidden; border-radius: 50%; color: var(--brand); }
.abt-btn-bg {
  position: absolute; inset: 0; border-radius: 50%;
  background: var(--ink); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  transition: transform 0.6s var(--ease);
}
.abt-btn:hover .abt-btn-bg { transform: scale(0.85); }
.abt-btn-arr { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
/* the new arrow waits on the left, a bit bigger; the old one leaves right, a bit smaller */
.abt-btn-arr-b { transform: translateX(-120%) scale(1.2); }
.abt-btn:hover .abt-btn-arr-a { transform: translateX(120%) scale(0.8); }
.abt-btn:hover .abt-btn-arr-b { transform: none; }
.abt-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .abt-frame, .abt-frame img { animation: none !important; transform: none !important; }
  .abt-card, .abt-closing > * { animation: none !important; opacity: 1 !important; transform: none !important; }
}
`;
export default function Section02_About() {
  let e = function () {
    let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
      [t, r] = (0, a.useState)(e);
    return (0, a.useEffect)(() => {
      let t = () => r(e());
      return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
    }, []), t;
  }();
  return <section id="about" className={`abt ${e ? "abt-d" : "abt-m"}`}>{<style>{v + u}</style>}{<div className="abt-upper">{<p className="abt-label">{r.label}</p>}{<div className="abt-right">{<Comp_S text={r.statement} className="abt-statement" />}{<Comp_O className="abt-stats" />}</div>}</div>}{<Comp_L className="abt-photos" />}{<Comp_F />}</section>;
}
```

### File 3 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 1400) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    word: "services",
    wordVideo: "https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4",
    wordPoster: r("photo-1600585154340-be6161a56a0c", 2e3),
    subtitle: "What I do best, and what your real estate journey needs most.",
    services: [{
      tag: "Buying",
      href: "#contact",
      title: "Property Buying",
      image: r("photo-1613490493576-7fde63acd811"),
      alt: "White villa with a private pool",
      text: "Helping you find the right property with expert guidance, market insights, and a smooth buying experience.",
      items: ["Personalized property search", "Market insights and property tours", "Negotiation and offer support", "Legal guidance and documentation", "End-to-end closing assistance"]
    }, {
      tag: "Selling",
      href: "#contact",
      title: "Property Selling",
      image: r("photo-1600596542815-ffad4c1539a9"),
      alt: "Modern home with a pool and terrace",
      text: "Getting your property in front of the right buyers and closing at the best possible price.",
      items: ["Market valuation and pricing strategy", "Professional staging and photography", "Targeted marketing and premium listings", "Buyer screening and negotiation", "Smooth closing and handover"]
    }, {
      tag: "Rentals",
      href: "#contact",
      title: "Rentals & Leasing",
      image: r("photo-1600573472550-8090b5e0745e"),
      alt: "Bright open-plan living room facing the pool",
      text: "Finding reliable tenants or the right rental home, with every agreement handled clearly.",
      items: ["Tenant search and screening", "Rental pricing analysis", "Lease agreements and renewals", "Move-in and move-out inspections", "Landlord and tenant support"]
    }, {
      tag: "Investment",
      href: "#contact",
      title: "Investment Advisory",
      image: r("photo-1512917774080-9991f1c4c750"),
      alt: "Contemporary house with a pool at sunset",
      text: "Clear, data-backed guidance to help you grow long-term wealth through real estate.",
      items: ["Investment property sourcing", "ROI and cash-flow analysis", "Market trend reports", "Portfolio planning", "Off-market opportunities"]
    }, {
      tag: "Management",
      href: "#contact",
      title: "Property Management",
      image: r("photo-1613977257363-707ba9348227"),
      alt: "White modern villa with a garden",
      text: "Hands-off ownership: I take care of the day-to-day so your property keeps performing.",
      items: ["Rent collection and accounting", "Maintenance and repairs coordination", "Regular property inspections", "Tenant communication", "Monthly owner reports"]
    }]
  };
function Comp_S(e = .2) {
  let t = (0, a.useRef)(null),
    [r, i] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_N() {
  let [e, r] = Comp_S(.3),
    Comp_N = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
    let e = Comp_N.current;
    e && (r ? e.play().catch(() => {}) : e.pause());
  }, [r]), <div ref={e} className={`svc-head ${r ? "is-in" : ""}`}>{<div className="svc-word" role="img" aria-label={i.word}>{<video ref={Comp_N} className="svc-word-video" src={i.wordVideo} poster={i.wordPoster} muted={!0} loop={!0} playsInline={!0} preload="metadata" />}{<div className="svc-word-mask" aria-hidden={!0}>{<span>{i.word}</span>}</div>}</div>}{<p className="svc-sub">{i.subtitle}</p>}</div>;
}
function Comp_O() {
  return <svg viewBox="0 0 25 25" width="1em" height="1em" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{<path d="M12.1 1.5v21.2M1.5 12.1h21.2M4.6 4.6l15 15M19.6 4.6l-15 15" />}</g>}{<circle cx="12.1" cy="12.1" r="2.3" fill="currentColor" />}</svg>;
}
function Comp_L({
  src: e,
  alt: r,
  href: i,
  label: Comp_S
}) {
  let Comp_N = (0, a.useRef)(null),
    Comp_O = e => {
      let t = Comp_N.current;
      if (!t) return;
      let a = t.getBoundingClientRect();
      t.style.setProperty("--cx", `${e.clientX - a.left}px`), t.style.setProperty("--cy", `${e.clientY - a.top}px`);
    };
  return <a ref={Comp_N} href={i} className="svc-photo" onMouseMove={Comp_O} onMouseEnter={Comp_O} aria-label={`View ${Comp_S}`}>{Array.from({
      length: 6
    }, (a, i) => <span className={`svc-strip ${i % 2 ? "from-bottom" : "from-top"}`} style={{
      "--i": i
    }}>{<img src={e} alt={0 === i ? r : ""} loading="lazy" />}</span>)}{<span className="svc-cross svc-cross-x" aria-hidden={!0} />}{<span className="svc-cross svc-cross-y" aria-hidden={!0} />}{<span className="svc-view" aria-hidden={!0}>View</span>}</a>;
}
function Comp_C({
  Comp_S: e,
  index: a
}) {
  let [r, i] = Comp_S(.25),
    Comp_N = String(a + 1).padStart(2, "0"),
    d = e.title.split(" "),
    p = 0;
  return <article ref={r} className={`svc-card ${i ? "is-in" : ""}`} style={{
    zIndex: a + 2
  }} data-svc-card={!0}>{<div className="svc-inner">{<div className="svc-top">{<span className="svc-roll svc-tag">{<span>{e.tag}</span>}</span>}{<span className="svc-roll svc-no">{<span>/{Comp_N}</span>}</span>}</div>}{<div className="svc-lines">{<span className="svc-rule" />}{<span className="svc-marker" />}</div>}{<h3 className="svc-title" aria-label={e.title}>{d.map((e, a) => <span className="svc-wordgroup" aria-hidden={!0}>{Array.from(e).map(e => <span className="svc-ltr" style={{
            "--i": p++
          }}>{e}</span>)}{a < d.length - 1 ? " " : ""}</span>)}</h3>}{<div className="svc-bottom">{<div className="svc-left">{<Comp_L src={e.image} alt={e.alt} href={e.href} label={e.title} />}{<p className="svc-text">{e.text}</p>}</div>}{<div className="svc-right">{<ul className="svc-items">{e.items.map((e, a) => <li style={{
              "--i": a
            }}>{<span className="svc-plus">{<Comp_O />}</span>}{e}</li>)}</ul>}{<div className="svc-ticks" aria-hidden={!0} />}</div>}</div>}</div>}</article>;
}
let d = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  p = `
.svc {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --num: #CFCCC6;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.svc *, .svc *::before, .svc *::after { box-sizing: border-box; }
.svc p, .svc h3, .svc ul { margin: 0; padding: 0; }
.svc ul { list-style: none; }

/* ---------- giant word ---------- */
.svc-sticky-head { position: sticky; z-index: 1; }
.svc-head { display: flex; flex-direction: column; }
/* Boldonse: "services" is 5.41em wide, caps 1.19em tall */
.svc-word { position: relative; display: block; width: 100%; overflow: hidden; isolation: isolate; transform-origin: 50% 100%; aspect-ratio: 541 / 128; }
/* line box 1.28em: caps (incl. the dot on the i) start at the top, round letters keep their bottoms */
.svc-word-video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; background: #1d1b19;
  /* keep every pixel a touch darker than the paper, so only the letters show the video */
  filter: brightness(0.93);
}
.svc-word-mask {
  position: absolute; inset: -2px; background: var(--paper); mix-blend-mode: lighten;
  display: flex; align-items: flex-end; justify-content: center; container-type: inline-size;
}
.svc-word-mask span {
  display: block; font-family: var(--heading); font-weight: 400; color: #000; white-space: nowrap;
  font-size: calc(100cqw / 5.41); line-height: 1.28;
}
.svc-spot { display: block; height: 0; }
.svc-sub { font-family: var(--mono); text-transform: uppercase; color: var(--muted); letter-spacing: 0.02em; }
.svc-word { opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6); transition: transform 1.2s var(--ease), opacity 0.9s var(--ease); }
.svc-sub { opacity: 0; transform: translateY(40px); transition: transform 1s var(--ease) 0.2s, opacity 0.8s var(--ease) 0.2s; }
.svc-head.is-in .svc-word, .svc-head.is-in .svc-sub { opacity: 1; transform: none; }

/* ---------- cards ---------- */
.svc-card {
  position: relative;
  /* soft white fade at the top that blurs whatever slides under it */
  background: linear-gradient(rgba(247, 246, 243, 0) 0%, var(--paper) 15%);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
}
.svc-top { display: flex; justify-content: space-between; align-items: flex-start; }
.svc-roll { display: block; overflow: hidden; }
.svc-roll > span { display: block; transform: translateY(105%); transition: transform 0.9s var(--ease); }
.svc-card.is-in .svc-roll > span { transform: none; }
.svc-card.is-in .svc-no > span { transition-delay: 0.1s; }
.svc-tag { font-family: var(--mono); text-transform: uppercase; color: var(--muted); letter-spacing: 0.02em; }
.svc-no { font-family: var(--body); font-weight: 400; color: var(--num); letter-spacing: -0.04em; }

.svc-lines { position: relative; }
.svc-rule, .svc-marker { position: absolute; left: 0; display: block; }
.svc-rule { right: 0; height: 1px; background: var(--hair); transform: translateX(-100px); opacity: 0; transition: transform 1s cubic-bezier(0.55, 0.58, 0.34, 1.04), opacity 0.6s; }
.svc-marker {
  height: 3px; background: var(--brand); transform-origin: left;
  /* scroll fill: from the short starting marker to the full rule */
  right: calc((1 - var(--fill, 0)) * (100% - var(--m0, 20px)));
  clip-path: inset(0 100% 0 0); transition: clip-path 0.8s var(--ease) 0.3s;
}
.svc-card.is-in .svc-rule { transform: none; opacity: 1; }
.svc-card.is-in .svc-marker { clip-path: inset(0 0 0 0); }

.svc-title { font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap; }
.svc-wordgroup { display: inline-block; white-space: pre; }
.svc-ltr {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.25s + var(--i) * 0.035s);
}
.svc-card.is-in .svc-ltr { opacity: 1; filter: blur(0); transform: none; }

.svc-bottom { display: flex; justify-content: space-between; }
/* photo: 6 strips, each shows its own slice of the same picture */
.svc-photo {
  position: relative; display: flex; overflow: hidden; border-radius: 0;
  cursor: none; isolation: isolate; text-decoration: none;
}
.svc-strip { position: relative; flex: 1 1 0; height: 100%; overflow: hidden; }
.svc-strip img {
  position: absolute; top: 0; height: 100%; width: calc(6 * 100% + 1px); max-width: none;
  left: calc(var(--i) * -100%); object-fit: cover; display: block;
  transition: filter 0.5s var(--ease), transform 0.8s var(--ease);
}
.svc-strip {
  transition: transform 1.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(0.15s + var(--i) * 0.11s);
}
/* the picture inside each strip glides a little against the strip and settles from a soft zoom */
.svc-strip img { transition: filter 0.5s var(--ease), scale 0.8s var(--ease); }
.svc-card.is-in .svc-strip.from-top img { animation: svcGlideDown 2.1s cubic-bezier(0.22, 1, 0.36, 1) calc(0.15s + var(--i) * 0.11s) both; }
.svc-card.is-in .svc-strip.from-bottom img { animation: svcGlideUp 2.1s cubic-bezier(0.22, 1, 0.36, 1) calc(0.15s + var(--i) * 0.11s) both; }
@keyframes svcGlideDown { from { transform: translateY(18%) scale(1.12); } to { transform: none; } }
@keyframes svcGlideUp { from { transform: translateY(-18%) scale(1.12); } to { transform: none; } }
.svc-strip.from-top { transform: translateY(-101%); }
.svc-strip.from-bottom { transform: translateY(101%); }
.svc-card.is-in .svc-strip { transform: none; }

/* hover: soft blur, crosshair lines and a VIEW button following the cursor */
.svc-photo:hover .svc-strip img { filter: blur(2.5px); scale: 1.03; }
.svc-cross, .svc-view { position: absolute; z-index: 2; pointer-events: none; opacity: 0; transition: opacity 0.35s var(--ease); }
.svc-cross { background: rgba(255, 255, 255, 0.75); }
.svc-cross-x { left: 0; right: 0; height: 1px; top: var(--cy, 50%); }
.svc-cross-y { top: 0; bottom: 0; width: 1px; left: var(--cx, 50%); }
.svc-view {
  left: var(--cx, 50%); top: var(--cy, 50%); display: grid; place-items: center; border-radius: 50%;
  background: var(--paper); color: var(--ink); font-family: var(--body); font-weight: 500;
  text-transform: uppercase; letter-spacing: 0.04em;
  transform: translate(-50%, -50%) scale(0.3);
  transition: opacity 0.35s var(--ease), transform 0.5s var(--ease);
}
.svc-photo:hover .svc-cross, .svc-photo:hover .svc-view { opacity: 1; }
.svc-photo:hover .svc-view { transform: translate(-50%, -50%) scale(1); }
.svc-photo:active .svc-view { transform: translate(-50%, -50%) scale(0.9); }
.svc-photo:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
.svc-text { color: var(--muted); opacity: 0; transform: translateY(20px); transition: opacity 0.8s var(--ease) 0.6s, transform 0.8s var(--ease) 0.6s; }
.svc-card.is-in .svc-text { opacity: 1; transform: none; }

.svc-items li {
  display: flex; align-items: center; color: var(--muted);
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.45s + var(--i) * 0.08s);
}
.svc-card.is-in .svc-items li { opacity: 1; transform: none; }
.svc-plus { display: inline-grid; place-items: center; color: var(--brand); flex: none; }
.svc-plus svg { animation: svcSpin 9s linear infinite; }
@keyframes svcSpin { to { transform: rotate(360deg); } }
.svc-ticks {
  --gap: 9px;
  background: repeating-linear-gradient(90deg, var(--hair) 0 1px, transparent 1px var(--gap));
  background-size: var(--gap) 100%;
  animation: svcRun 1.6s linear infinite; /* lines drift softly left → right */
  clip-path: inset(0 100% 0 0); transition: clip-path 1.4s var(--ease) 0.7s;
}
.svc-card.is-in .svc-ticks { clip-path: inset(0 0 0 0); }
@keyframes svcRun { from { background-position: 0 0; } to { background-position: var(--gap) 0; } }
/* closing tile: a solid paper block full of lines that slides up over the last card */
.svc-ticks-end {
  position: relative; z-index: 9; clip-path: none; width: 100%;
  background-color: var(--paper);
}

/* ---------- desktop: 1440px design, 1 design px = var(--u) ---------- */
.svc-d { --u: calc(100vw / 1440); padding-bottom: 0; border-radius: 0 0 calc(28 * var(--u)) calc(28 * var(--u)); }
.svc-d .svc-sticky-head { top: calc(60 * var(--u)); padding: calc(40 * var(--u)) calc(52 * var(--u)) 0; }
.svc-d .svc-sub { margin-top: calc(14 * var(--u)); font-size: max(12px, calc(17 * var(--u))); line-height: 1.3; }
.svc-d .svc-card { position: sticky; top: 20px; padding: calc(72 * var(--u)) calc(52 * var(--u)) calc(70 * var(--u)); }
.svc-d .svc-card:first-of-type { margin-top: calc(40 * var(--u)); }
.svc-d .svc-top { height: calc(50 * var(--u)); padding-top: calc(4 * var(--u)); }
.svc-d .svc-tag { font-size: max(12px, calc(16 * var(--u))); line-height: 1.4; }
.svc-d .svc-no { font-size: calc(32 * var(--u)); line-height: 1.1; }
.svc-d .svc-lines { height: 3px; }
.svc-d .svc-rule { top: 1px; }
.svc-d .svc-marker { --m0: calc(20 * var(--u)); top: 0; }
.svc-d .svc-title { margin-top: calc(30 * var(--u)); font-size: calc(66 * var(--u)); line-height: 1.55; }
.svc-d .svc-bottom { margin-top: calc(28 * var(--u)); }
.svc-d .svc-left { width: calc(572 * var(--u)); }
.svc-d .svc-photo { --r: calc(14 * var(--u)); height: calc(270 * var(--u)); }
.svc-d .svc-view { width: calc(58 * var(--u)); height: calc(58 * var(--u)); font-size: max(10px, calc(12 * var(--u))); }
.svc-d .svc-text { margin-top: calc(32 * var(--u)); max-width: calc(520 * var(--u)); font-size: max(14px, calc(19 * var(--u))); line-height: 1.5; }
.svc-d .svc-right { width: calc(534 * var(--u)); display: flex; flex-direction: column; justify-content: space-between; padding-top: calc(16 * var(--u)); }
.svc-d .svc-items { display: flex; flex-direction: column; gap: calc(20 * var(--u)); }
.svc-d .svc-items li { gap: calc(14 * var(--u)); font-size: max(14px, calc(19 * var(--u))); line-height: 1.3; }
.svc-d .svc-plus { font-size: calc(16 * var(--u)); }
.svc-d .svc-ticks { --gap: calc(12 * var(--u)); height: calc(40 * var(--u)); margin-top: calc(36 * var(--u)); }
.svc-d .svc-ticks-end { --gap: calc(16 * var(--u)); height: calc(400 * var(--u)); margin: 0; }

/* ---------- mobile ---------- */
.svc-m { padding: 40px 0 0; border-radius: 0 0 20px 20px; }
.svc-m .svc-sticky-head { position: relative; padding: 24px 20px 8px; }
.svc-m .svc-sub { margin-top: 10px; font-size: 12px; line-height: 1.4; }
.svc-m .svc-card { padding: 40px 20px 8px; background: var(--paper); -webkit-backdrop-filter: none; backdrop-filter: none; }
.svc-m .svc-top { height: 32px; }
.svc-m .svc-tag { font-size: 12px; line-height: 1.4; }
.svc-m .svc-no { font-size: 22px; line-height: 1.1; }
.svc-m .svc-lines { height: 3px; }
.svc-m .svc-rule { top: 1px; }
.svc-m .svc-marker { --m0: 16px; top: 0; }
.svc-m .svc-title { margin-top: 18px; font-size: clamp(22px, 7vw, 34px); line-height: 1.55; white-space: normal; }
.svc-m .svc-bottom { flex-direction: column; gap: 24px; margin-top: 16px; }
.svc-m .svc-photo { --r: 12px; aspect-ratio: 572 / 270; cursor: pointer; }
.svc-m .svc-cross, .svc-m .svc-view { display: none; }
.svc-m .svc-text { margin-top: 18px; font-size: 15px; line-height: 1.5; }
.svc-m .svc-items { display: flex; flex-direction: column; gap: 12px; }
.svc-m .svc-items li { gap: 10px; font-size: 15px; line-height: 1.35; }
.svc-m .svc-plus { font-size: 14px; }
.svc-m .svc-ticks { --gap: 9px; height: 28px; margin-top: 24px; }
.svc-m .svc-ticks-end { --gap: 12px; height: 200px; margin: 24px 0 0; }

@media (prefers-reduced-motion: reduce) {
  .svc-word, .svc-sub, .svc-roll > span, .svc-rule, .svc-marker, .svc-ltr, .svc-strip, .svc-strip img,
  .svc-text, .svc-items li, .svc-ticks, .svc-plus svg {
    animation: none !important;
    transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; clip-path: none !important;
  }
}
`;
export default function Section03_Services() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    r = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
    let e = r.current;
    if (!e) return;
    let t = 0,
      a = () => {
        t = 0;
        let a = window.innerHeight,
          r = Array.from(e.querySelectorAll("[data-svc-card]")),
          i = Array.from(e.querySelectorAll("[data-svc-spot]"));
        r.forEach((e, t) => {
          let r = Math.min(1, Math.max(0, (.6 * a - i[t].getBoundingClientRect().top) / (.6 * a + e.offsetHeight)));
          e.style.setProperty("--fill", r.toFixed(4));
        });
      },
      i = () => {
        t || (t = requestAnimationFrame(a));
      };
    return a(), window.addEventListener("scroll", i, {
      passive: !0
    }), window.addEventListener("resize", i), () => {
      window.removeEventListener("scroll", i), window.removeEventListener("resize", i), cancelAnimationFrame(t);
    };
  }, [r]), <section ref={r} id="services" className={`svc ${e ? "svc-d" : "svc-m"}`}>{<style>{d + p}</style>}{<div className="svc-sticky-head">{<Comp_N />}</div>}{i.services.map((e, a) => <div style={{
      display: "contents"
    }}>{<span data-svc-spot={!0} aria-hidden={!0} className="svc-spot" />}{<Comp_C Comp_S={e} index={a} />}</div>)}{<div className="svc-ticks svc-ticks-end" aria-hidden={!0} />}</section>;
}
```

### File 4 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section04_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 900) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    statement: ["Properties", "that create", "better", "tomorrows."],
    centerVideo: "https://videos.pexels.com/video-files/7578541/7578541-uhd_2560_1440_30fps.mp4",
    centerPoster: r("photo-1600596542815-ffad4c1539a9", 2e3),
    cards: [{
      title: "Villa Serena",
      place: "Malibu, CA",
      image: r("photo-1600585154340-be6161a56a0c"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Azure Pool House",
      place: "Miami, FL",
      image: r("photo-1613490493576-7fde63acd811"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "The Glass Residence",
      place: "Austin, TX",
      image: r("photo-1600607687920-4e2a09cf159d"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Sunset Ridge",
      place: "San Diego, CA",
      image: r("photo-1512917774080-9991f1c4c750"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "Oakwood Estate",
      place: "Denver, CO",
      image: r("photo-1600047509807-ba8f99d2cdde"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Harbor Penthouse",
      place: "Seattle, WA",
      image: r("photo-1600210492486-724fe5c67fb0"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "Palm Court Villa",
      place: "Scottsdale, AZ",
      image: r("photo-1613977257363-707ba9348227"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Lakeside Modern",
      place: "Lake Tahoe, NV",
      image: r("photo-1600566753086-00f18fb6b3ea"),
      side: "right",
      x: 1102,
      href: "#contact"
    }]
  };
function Comp_S({
  c: e,
  index: r
}) {
  let i = (0, a.useRef)(null),
    n = e => {
      let t = i.current;
      if (!t) return;
      let a = t.getBoundingClientRect();
      t.style.setProperty("--cx", `${e.clientX - a.left}px`), t.style.setProperty("--cy", `${e.clientY - a.top}px`);
    };
  return <a ref={i} href={e.href} className="prj-card" data-prj-card={!0} data-side={e.side} onMouseMove={n} onMouseEnter={n} aria-label={`${e.title}, ${e.place}`} style={{
    "--w": 262,
    "--h": 405,
    "--x": e.x,
    "--n": r
  }}>{<span className="prj-card-in">{<img src={e.image} alt="" loading="lazy" />}{<span className="prj-cross prj-cross-x" aria-hidden={!0} />}{<span className="prj-cross prj-cross-y" aria-hidden={!0} />}{<span className="prj-view" aria-hidden={!0}>View</span>}{<span className="prj-label" aria-hidden={!0}>{<span className="prj-label-title">{e.title}</span>}{<span className="prj-label-place">{e.place}</span>}</span>}</span>}</a>;
}
let n = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  o = `
.prj {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --paper: #F7F6F3;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 2;
  margin-top: -40px; /* tucks under the Services section's rounded bottom */
  background: var(--dark);
  color: #fff;
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.prj *, .prj *::before, .prj *::after { box-sizing: border-box; }
.prj h2 { margin: 0; }

/* the stage sticks for the whole section */
.prj-d { height: 300vh; --u: calc(100vw / 1440); }
.prj-m { height: 220vh; --u: calc(100vw / 390); }
.prj-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }

/* center photo */
/* centred with inset + auto margins, so every scale shrinks it toward the middle */
.prj-center {
  position: absolute; inset: 0; margin: auto; overflow: hidden; background: #1a1a1a;
  scale: calc(1 - var(--sp, 0) * 0.3);
  transform: scale(0.82); opacity: 0;
  transition: transform 1.6s var(--ease), opacity 1.2s var(--ease);
}
.prj.is-in .prj-center { transform: none; opacity: 1; }
.prj-center video { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.15); transition: transform 2.2s var(--ease); }
.prj.is-in .prj-center video { transform: none; }

/* cards */
.prj-cards { position: absolute; inset: 0; }
.prj-card {
  position: absolute; top: 0; display: block; color: #fff; text-decoration: none; cursor: none;
  will-change: transform;
}
.prj-card-in {
  position: relative; display: block; width: 100%; height: 100%; overflow: hidden;
  opacity: 0; translate: 0 120px;
  transition: opacity 1.2s var(--ease), translate 1.6s var(--ease);
  transition-delay: calc(0.3s + var(--n) * 0.07s);
}
.prj.is-in .prj-card-in { opacity: 1; translate: 0 0; }
.prj-card img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
  transition: filter 0.5s var(--ease), scale 0.8s var(--ease);
}

/* hover: soft blur, crosshair + VIEW, title slides up at the bottom */
.prj-card:hover img { filter: blur(2.5px); scale: 1.04; }
.prj-cross, .prj-view { position: absolute; z-index: 2; pointer-events: none; opacity: 0; transition: opacity 0.35s var(--ease); }
.prj-cross { background: rgba(255, 255, 255, 0.75); }
.prj-cross-x { left: 0; right: 0; height: 1px; top: var(--cy, 50%); }
.prj-cross-y { top: 0; bottom: 0; width: 1px; left: var(--cx, 50%); }
.prj-view {
  left: var(--cx, 50%); top: var(--cy, 50%); display: grid; place-items: center; border-radius: 50%;
  background: var(--paper); color: #121212; font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em;
  transform: translate(-50%, -50%) scale(0.3); transition: opacity 0.35s var(--ease), transform 0.5s var(--ease);
}
.prj-card:hover .prj-cross, .prj-card:hover .prj-view { opacity: 1; }
.prj-card:hover .prj-view { transform: translate(-50%, -50%) scale(1); }
.prj-label {
  position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column;
  background: linear-gradient(transparent, rgba(10, 10, 10, 0.75));
  transform: translateY(101%); transition: transform 0.6s var(--ease);
}
.prj-card:hover .prj-label { transform: none; }
.prj-label-title { font-family: var(--heading); line-height: 1.45; white-space: normal; }
.prj-label-place { color: rgba(255, 255, 255, 0.72); text-transform: uppercase; letter-spacing: 0.06em; }
.prj-card:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

/* statement */
.prj-statement {
  position: absolute; z-index: 5; left: 50%; top: 50%; transform: translate(-50%, -50%); width: max-content;
  display: flex; flex-direction: column; align-items: center; text-align: center; pointer-events: none;
  font-family: var(--heading); font-weight: 400; color: #fff; white-space: nowrap;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.18);
}
.prj-line { display: block; overflow: hidden; padding: 0.04em 0.06em 0.1em; }
.prj-line > span {
  display: block; transform: translateY(110%);
  transition: transform 1.3s var(--ease); transition-delay: calc(0.35s + var(--i) * 0.12s);
}
.prj.is-in .prj-line > span { transform: none; }

/* ---------- desktop (1440 design) ---------- */
.prj-d .prj-center { width: calc(780 * var(--u)); height: calc(555 * var(--u)); }
.prj-d .prj-card { left: calc(var(--x) * var(--u)); width: calc(var(--w) * var(--u)); height: calc(var(--h) * var(--u)); }
.prj-d .prj-view { width: calc(58 * var(--u)); height: calc(58 * var(--u)); font-size: max(10px, calc(12 * var(--u))); }
.prj-d .prj-label { padding: calc(40 * var(--u)) calc(16 * var(--u)) calc(14 * var(--u)); gap: calc(2 * var(--u)); }
.prj-d .prj-label-title { font-size: max(11px, calc(14 * var(--u))); }
.prj-d .prj-label-place { font-size: max(10px, calc(11 * var(--u))); }
.prj-d .prj-statement { font-size: calc(72 * var(--u)); line-height: 1.18; }

/* ---------- mobile: two lanes at the edges, smaller cards ---------- */
.prj-m .prj-center { width: calc(250 * var(--u)); height: calc(360 * var(--u)); }
.prj-m .prj-card { width: calc(var(--w) * var(--u) * 0.34); height: calc(var(--h) * var(--u) * 0.34); cursor: pointer; }
.prj-m .prj-card[data-side="left"] { left: calc(8 * var(--u)); }
.prj-m .prj-card[data-side="right"] { right: calc(8 * var(--u)); }
.prj-m .prj-cross, .prj-m .prj-view { display: none; }
.prj-m .prj-label { padding: 24px 8px 8px; }
.prj-m .prj-label-title { font-size: 11px; }
.prj-m .prj-label-place { font-size: 9px; }
.prj-m .prj-statement { font-size: calc(30 * var(--u)); line-height: 1.15; }

@media (prefers-reduced-motion: reduce) {
  .prj-center, .prj-center video, .prj-card-in, .prj-line > span { transition: none !important; transform: none !important; opacity: 1 !important; translate: none !important; }
}
`;
export default function Section04_Services() {
  let e,
    r = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [l, c] = function (e = .2) {
      let t = (0, a.useRef)(null),
        [r, i] = (0, a.useState)(!1);
      return (0, a.useEffect)(() => {
        let a = t.current;
        if (!a) return;
        let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
          threshold: e
        });
        return r.observe(a), () => r.disconnect();
      }, [e]), [t, r];
    }(.25),
    d = (0, a.useRef)(null);
  (e = (0, a.useRef)(c)).current = c, (0, a.useEffect)(() => {
    let t = d.current;
    if (!t) return;
    let a = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
      r = Array.from(t.querySelectorAll("[data-prj-card]")),
      i = 0,
      Comp_S = performance.now(),
      n = 0,
      o = .9 * window.scrollY,
      l = c => {
        i = requestAnimationFrame(l);
        let d = Math.min(64, c - Comp_S) / 1e3;
        Comp_S = c, e.current && !a && (n += d);
        let p = t.clientWidth / 1440,
          h = t.clientHeight;
        o += (.9 * window.scrollY - o) * .12;
        let m = 38 * n * p + o,
          f = t.parentElement,
          v = Math.min(1, Math.max(0, -f.getBoundingClientRect().top / Math.max(1, f.offsetHeight - h)));
        t.style.setProperty("--sp", v.toFixed(4));
        let u = t.clientWidth < 768,
          g = 555 * p * (u ? 1.5 : 1),
          x = [[], []];
        r.forEach(e => x[+("left" !== e.dataset.side)].push(e)), x.forEach((e, t) => {
          let a = Math.max(e.length * g, h + 400 * p),
            r = m * (t ? 1.12 : 1);
          e.forEach((e, i) => {
            let Comp_S = e.offsetHeight,
              n = (i * g + 150 * t * p + 120 * p - r) % a;
            n < 0 && (n += a);
            let o = Math.min(1, Math.max(0, (n -= Comp_S + 40 * p) / h)),
              l = 270 * p * (u ? .35 : 1) * Math.pow(o, 1.5);
            e.style.transform = `translate3d(${(t ? -l : l).toFixed(1)}px, ${n.toFixed(1)}px, 0)`;
          });
        });
      };
    return i = requestAnimationFrame(l), () => cancelAnimationFrame(i);
  }, [d]);
  let p = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
    let e = p.current;
    e && (c ? e.play().catch(() => {}) : e.pause());
  }, [c]), <section id="work" ref={l} className={`prj ${r ? "prj-d" : "prj-m"} ${c ? "is-in" : ""}`}>{<style>{n + o}</style>}{<div className="prj-stage" ref={d}>{<div className="prj-center">{<video ref={p} src={i.centerVideo} poster={i.centerPoster} muted={!0} loop={!0} playsInline={!0} preload="metadata" aria-hidden={!0} />}</div>}{<div className="prj-cards">{i.cards.map((e, a) => <Comp_S c={e} index={a} />)}</div>}{<h2 className="prj-statement" aria-label={i.statement.join(" ")}>{i.statement.map((e, a) => <span className="prj-line" aria-hidden={!0}>{<span style={{
            "--i": a
          }}>{e}</span>}</span>)}</h2>}</div>}</section>;
}
```

### File 5 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section05_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  word: "process",
  heading: "How My Process Works",
  intro: "A clear, simple, and client-focused approach to help you buy or sell your property with confidence.",
  steps: [{
    title: "Consultation",
    items: ["Share your goals, budget, preferred location, and property needs.", "Discuss your timeline and must-have features.", "Get clear advice on the local market and next steps."]
  }, {
    title: "Property Search",
    items: ["Explore properties matched to your lifestyle and budget.", "Review curated listings and relevant market details.", "Arrange private viewings at convenient times."]
  }, {
    title: "Negotiation",
    items: ["Compare property value and current market conditions.", "Prepare a competitive offer with expert guidance.", "Navigate terms and counteroffers with confidence."]
  }, {
    title: "Closing & Beyond",
    items: ["Coordinate paperwork, inspections, and key deadlines.", "Stay informed through each step of the closing process.", "Get continued support even after the deal is complete."]
  }]
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, Comp_S] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => Comp_S(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_S() {
  return <svg viewBox="0 0 25 25" width="1em" height="1em" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{<path d="M12.1 1.5v21.2M1.5 12.1h21.2M4.6 4.6l15 15M19.6 4.6l-15 15" />}</g>}{<circle cx="12.1" cy="12.1" r="2.3" fill="currentColor" />}</svg>;
}
function Comp_N({
  children: e,
  className: a
}) {
  return <span className={`prc-roll ${a}`}>{<span className="prc-roll-a">{e}</span>}{<span className="prc-roll-b" aria-hidden={!0}>{e}</span>}</span>;
}
function Comp_O({
  Comp_S: e,
  Comp_I: a,
  style: r
}) {
  let Comp_I = `[${String(a + 1).padStart(2, "0")}]`;
  return <article className="prc-step" style={r}>{<div className="prc-step-in">{<h3 className="prc-step-head">{<Comp_N className="prc-no">{Comp_I}</Comp_N>}{<Comp_N className="prc-title">{e.title}</Comp_N>}</h3>}{<ul className="prc-items">{e.items.map(e => <li>{<span className="prc-star">{<Comp_S />}</span>}{<span>{e}</span>}</li>)}</ul>}</div>}</article>;
}
function Comp_L({
  step: e,
  total: a,
  withMeta: Comp_S
}) {
  let [Comp_N, Comp_O] = Comp_I(.25);
  return <div ref={Comp_N} className={`prc-top ${Comp_O ? "is-in" : ""}`}>{<h2 className="prc-word" aria-label={r.word}>{Array.from(r.word).map((e, a) => <span className="prc-word-mask" aria-hidden={!0}>{<span style={{
          "--i": a
        }}>{e}</span>}</span>)}</h2>}{Comp_S && <Comp_C step={e} total={a} />}</div>;
}
function Comp_C({
  step: e,
  total: a
}) {
  return <div className="prc-meta">{<div className="prc-meta-left">{<p className="prc-heading" aria-label={r.heading}>{r.heading.split(" ").map((e, a, r) => <span className="prc-hw" aria-hidden={!0}>{Array.from(e).map((e, Comp_I) => <span className="prc-hl">{<span style={{
              "--i": r.slice(0, a).join("").length + Comp_I
            }}>{e}</span>}</span>)}{a < r.length - 1 ? " " : ""}</span>)}</p>}{<p className="prc-intro">{r.intro}</p>}</div>}{<div className="prc-meta-right" aria-hidden={!0}>{<span className="prc-count">{Array.from(`/${String(e).padStart(2, "0")}`).map((e, a) => <span className={`prc-count-c ${a % 2 ? "from-bottom" : "from-top"}`} style={{
          "--i": a
        }}>{e}</span>)}</span>}{<span className="prc-bar">{<span className="prc-bar-fill" style={{
          width: `${Math.max(4, (e - 1) / Math.max(1, a - 1) * 100)}%`
        }} />}</span>}</div>}</div>;
}
function Comp_D({
  step: e,
  total: a
}) {
  let [r, Comp_S] = Comp_I(.3);
  return <div ref={r} className={`prc-top prc-stage-meta ${Comp_S ? "is-in" : ""}`}>{<Comp_C step={e} total={a} />}</div>;
}
function Comp_P({
  Comp_S: e,
  Comp_I: a
}) {
  let [r, Comp_S] = Comp_I(.25);
  return <div ref={r} className={`prc-mwrap ${Comp_S ? "is-in" : ""}`}>{<Comp_O Comp_S={e} Comp_I={a} />}</div>;
}
let h = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  m = `
.prc {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.58);
  --hair: #D9D7D2;
  --line: #121212;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --cond: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.prc *, .prc *::before, .prc *::after { box-sizing: border-box; }
.prc h2, .prc h3, .prc p, .prc ul { margin: 0; padding: 0; }
.prc ul { list-style: none; }

/* ---------- top block ---------- */

.prc-top { background: var(--paper); container-type: inline-size; }
/* Boldonse "process": ink 5.04em wide, x-height 0.88em, descender 0.30em */
.prc-word {
  display: flex; font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap;
  font-size: calc((100cqw - 2 * var(--pad)) / 5.04); line-height: 1.32; margin-left: -0.05em;
}
.prc-word-mask { display: block; padding-bottom: 0.06em; }
.prc-word-mask > span { display: block; }
/* same entrance as the Services "services" word: grows from 60% and fades in */
.prc-word {
  transform-origin: 50% 100%; opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6);
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.prc-top.is-in .prc-word { opacity: 1; transform: none; }
.prc-meta { display: flex; justify-content: space-between; align-items: flex-end; }
.prc-hw { display: inline-block; white-space: pre; }
/* same entrance as the Services card titles: each letter comes out of a blur */
.prc-hl { display: inline-block; }
.prc-hl > span {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.25s + var(--i) * 0.035s);
}
.prc-top.is-in .prc-hl > span { opacity: 1; filter: blur(0); transform: none; }
.prc-meta-left > .prc-intro { opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.prc-top.is-in .prc-meta-left > .prc-intro { opacity: 1; transform: none; transition-delay: 0.55s; }
.prc-heading { font-family: var(--body); font-weight: 500; letter-spacing: -0.03em; }
.prc-intro { color: var(--muted); }
.prc-meta-right { display: flex; flex-direction: column; align-items: flex-end; }
.prc-count { display: flex; overflow: hidden; color: #B9B6B0; font-weight: 400; letter-spacing: -0.03em; }
.prc-count-c { display: block; animation: 0.7s var(--ease) calc(var(--i) * 0.06s) both; }
.prc-count-c.from-top { animation-name: prcFromTop; }
.prc-count-c.from-bottom { animation-name: prcFromBottom; }
@keyframes prcFromTop { from { transform: translateY(-100%); } to { transform: none; } }
@keyframes prcFromBottom { from { transform: translateY(100%); } to { transform: none; } }
.prc-bar { position: relative; display: block; width: 100%; height: 2px; background: var(--hair); }
.prc-bar-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--brand); transition: width 0.6s var(--ease); }

/* ---------- step columns ---------- */
.prc-step { position: relative; background: var(--paper); border-right: 1px solid var(--line); }
.prc-step-head { display: flex; flex-direction: column; font-family: var(--cond); font-weight: 700; text-transform: uppercase; letter-spacing: -0.005em; line-height: 1.1; }
.prc-roll { position: relative; display: block; overflow: hidden; width: fit-content; transition: color 0.4s var(--ease); }
.prc-roll-a, .prc-roll-b { display: block; transition: transform 0.6s var(--ease); }
.prc-roll-b { position: absolute; left: 0; top: 100%; }
.prc-step:hover .prc-roll { color: var(--brand); }
.prc-step:hover .prc-roll-a, .prc-step:hover .prc-roll-b { transform: translateY(-100%); }
.prc-step:hover .prc-title .prc-roll-a, .prc-step:hover .prc-title .prc-roll-b { transition-delay: 0.06s; }
/* same text tone as the Services list */
.prc-items li { display: flex; align-items: flex-start; color: rgba(18, 18, 18, 0.62); }
.prc-star { flex: none; display: inline-grid; place-items: center; color: var(--brand); }
.prc-star svg { animation: prcSpin 9s linear infinite; }
@keyframes prcSpin { to { transform: rotate(360deg); } }

/* ---------- desktop (1440 design) ---------- */
.prc-d { --u: calc(100vw / 1440); --pad: calc(52 * var(--u)); } /* same side gap as Services */
.prc-d .prc-top { padding: calc(120 * var(--u)) var(--pad) calc(20 * var(--u)); }
.prc-d .prc-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--paper); }
.prc-d .prc-stage-meta { flex: none; padding: calc(84 * var(--u)) var(--pad) calc(54 * var(--u)); }
.prc-d .prc-heading { font-size: calc(38 * var(--u)); line-height: 1.15; }
.prc-d .prc-intro { margin-top: calc(14 * var(--u)); max-width: calc(560 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prc-d .prc-meta-right { width: calc(540 * var(--u)); gap: calc(18 * var(--u)); }
.prc-d .prc-count { font-size: calc(34 * var(--u)); line-height: 1.1; }
.prc-d .prc-track { position: relative; z-index: 2; }
.prc-d .prc-row {
  position: relative; flex: 1; overflow: hidden; background: var(--paper);
  border-top: 1px solid var(--line);
}
.prc-d .prc-step {
  position: absolute; top: 0; bottom: 0; width: 25%; left: calc(var(--col) * 25%);
  will-change: transform;
}
.prc-d .prc-step:last-child { border-right: 0; }
.prc-d .prc-step-in { padding: calc(40 * var(--u)) calc(30 * var(--u)) 0 calc(30 * var(--u)); }
/* sized so the longest title ("Closing & Beyond", 6.95em) fits one line in a column */
.prc-d .prc-step-head { font-size: calc(40 * var(--u)); gap: calc(8 * var(--u)); white-space: nowrap; }
.prc-d .prc-items { margin-top: calc(60 * var(--u)); display: flex; flex-direction: column; gap: calc(22 * var(--u)); }
.prc-d .prc-items li { gap: calc(14 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.5; }
.prc-d .prc-star { font-size: calc(15 * var(--u)); height: 1.5em; }

/* ---------- mobile ---------- */
.prc-m { --pad: 20px; }
.prc-m .prc-top { padding: 56px 20px 40px; }
.prc-m .prc-meta { flex-direction: column; align-items: stretch; gap: 24px; margin-top: 6px; }
.prc-m .prc-meta-right { display: none; }
.prc-m .prc-heading { font-size: 26px; line-height: 1.15; }
.prc-m .prc-intro { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.prc-m .prc-meta-right { gap: 10px; }
.prc-m .prc-count { font-size: 22px; }
.prc-m .prc-list { border-top: 1px solid var(--line); }
.prc-m .prc-step { border-right: 0; border-bottom: 1px solid var(--line); }
.prc-m .prc-step-in { padding: 28px 20px 36px; }
.prc-m .prc-step-head { font-size: 32px; gap: 6px; }
.prc-m .prc-items { margin-top: 24px; display: flex; flex-direction: column; gap: 14px; }
.prc-m .prc-items li { gap: 12px; font-size: 15px; line-height: 1.5; }
.prc-m .prc-star { font-size: 13px; height: 1.6em; }
.prc-mwrap { overflow: hidden; }
.prc-mwrap .prc-step { transform: translateX(-100%); transition: transform 1.1s var(--ease); }
.prc-mwrap.is-in .prc-step { transform: none; }

@media (prefers-reduced-motion: reduce) {
  .prc-word, .prc-meta-left > *, .prc-hl > span, .prc-mwrap .prc-step { transition: none !important; transform: none !important; opacity: 1 !important; filter: none !important; }
  .prc-star svg, .prc-count-c { animation: none !important; }
}
`;
export default function Section05_Testimonials() {
  var e;
  let Comp_I = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_S = (0, a.useRef)(null),
    [Comp_N, Comp_C] = (0, a.useState)(1);
  e = Comp_I ? r.steps.length : 1, (0, a.useEffect)(() => {
    let t = Comp_S.current;
    if (!t) return;
    let a = 0,
      r = 0,
      Comp_I = 0,
      Comp_N = 1,
      Comp_O = () => {
        let a = t.getBoundingClientRect(),
          r = Math.max(1, t.offsetHeight - window.innerHeight);
        Comp_I = Math.min(1, Math.max(0, -a.top / r)) * (e - 1);
      },
      Comp_L = () => {
        a = requestAnimationFrame(Comp_L), r += (Comp_I - r) * .14, 5e-4 > Math.abs(Comp_I - r) && (r = Comp_I);
        for (let a = 1; a < e; a++) {
          let e = Math.min(1, Math.max(0, r - (a - 1)));
          t.style.setProperty(`--r${a}`, e.toFixed(4));
        }
        t.style.setProperty("--prog", (r / (e - 1)).toFixed(4));
        let Comp_S = Math.min(e, 1 + Math.floor(r + .5));
        Comp_S !== Comp_N && (Comp_N = Comp_S, Comp_C(Comp_S));
      };
    return Comp_O(), window.addEventListener("scroll", Comp_O, {
      passive: !0
    }), window.addEventListener("resize", Comp_O), a = requestAnimationFrame(Comp_L), () => {
      window.removeEventListener("scroll", Comp_O), window.removeEventListener("resize", Comp_O), cancelAnimationFrame(a);
    };
  }, [Comp_S, e, Comp_C]);
  let f = r.steps.length;
  return <section id="process" className={`prc ${Comp_I ? "prc-d" : "prc-m"}`}>{<style>{h + m}</style>}{<Comp_L step={1} total={f} withMeta={!Comp_I} />}{Comp_I ? <div ref={Comp_S} className="prc-track" style={{
      height: `${100 + (f - 1) * 70}vh`
    }}>{<div className="prc-stage">{<Comp_D step={Comp_N} total={f} />}{<div className="prc-row">{r.steps.map((e, a) => <Comp_O Comp_S={e} Comp_I={a} style={{
            "--col": a,
            zIndex: f - a,
            transform: 0 === a ? void 0 : `translateX(calc((${Array.from({
              length: a
            }, (e, t) => `var(--r${t + 1}, 0)`).join(" + ")} - ${a}) * 100%))`
          }} />)}</div>}</div>}</div> : <div className="prc-list">{r.steps.map((e, a) => <Comp_P Comp_S={e} Comp_I={a} />)}</div>}</section>;
}
```

### File 6 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section06_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  heading: ["Work", "Experience"],
  intro: "A journey built on real estate, client success, and creating exceptional living experiences.",
  roles: [{
    title: "Founder & Lead Agent",
    company: "Anderson Real Estate",
    years: "2021 — Present",
    text: "Leading a full-service real estate agency focused on helping clients buy, sell, and invest in residential and luxury properties. Providing personalized guidance and end-to-end support for every client."
  }, {
    title: "Senior Real Estate Agent",
    company: "Prime Property Group",
    years: "2018 — 2021",
    text: "Managed a diverse portfolio of residential and commercial properties, building strong client relationships and consistently achieving sales targets through strategic marketing and negotiation."
  }, {
    title: "Real Estate Consultant",
    company: "Urban Homes Realty",
    years: "2015 — 2018",
    text: "Advised buyers and sellers on market trends, property values, and investment opportunities. Conducted property tours, market analysis, and provided tailored solutions to meet client goals."
  }, {
    title: "Property Specialist",
    company: "City Living Properties",
    years: "2013 — 2015",
    text: "Supported senior agents in property listings, client communication, and market research. Assisted with open houses, property viewings, and documentation to ensure a smooth transaction process."
  }]
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, Comp_S] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => Comp_S(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_S({
  children: e,
  className: a,
  d: r = 0
}) {
  return <span className={`exp-roll ${a}`} style={{
    "--d": `${r}s`
  }}>{<span className="exp-roll-in">{<span className="exp-roll-a">{e}</span>}{<span className="exp-roll-b" aria-hidden={!0}>{e}</span>}</span>}</span>;
}
function Comp_N() {
  let [e, a] = Comp_I(.4),
    Comp_S = 0;
  return <div ref={e} className={`exp-head ${a ? "is-in" : ""}`}>{<h2 className="exp-title" aria-label={r.heading.join(" ")}>{r.heading.map((e, a) => <span className={`exp-tw ${1 === a ? "exp-brand" : ""}`} aria-hidden={!0}>{Array.from(e).map(e => <span className="exp-tl" style={{
          "--i": Comp_S++
        }}>{e}</span>)}{a < r.heading.length - 1 ? " " : ""}</span>)}</h2>}{<p className="exp-intro">{r.intro}</p>}</div>;
}
function Comp_O({
  r: e
}) {
  let [a, r] = Comp_I(.35);
  return <article ref={a} className={`exp-row ${r ? "is-in" : ""}`}>{<div className="exp-top">{<h3 className="exp-role">{<Comp_S className="exp-role-t">{e.title}</Comp_S>}</h3>}{<p className="exp-company">{<Comp_S className="exp-company-t" d={.08}>{e.company}</Comp_S>}</p>}{<p className="exp-years">{<Comp_S className="exp-years-t" d={.14}>{e.years}</Comp_S>}</p>}</div>}{<div className="exp-rule" aria-hidden={!0}>{<span className="exp-rule-line" />}{<span className="exp-rule-mark" />}</div>}{<p className="exp-text">{e.text}</p>}</article>;
}
let l = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  c = `
.exp {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.6);
  --soft: rgba(247, 246, 243, 0.45);
  --rule: rgba(247, 246, 243, 0.14);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --tagline: "Big Shoulders", "Arial Narrow", system-ui, sans-serif; /* the Header tagline font */
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--dark);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.exp *, .exp *::before, .exp *::after { box-sizing: border-box; }
.exp h2, .exp h3, .exp p { margin: 0; }
.exp-brand { color: var(--brand); }

/* heading: letters come out of a blur (same as the Services card titles) */
.exp-title { font-family: var(--heading); font-weight: 400; line-height: 1.5; white-space: nowrap; }
.exp-tw { display: inline-block; white-space: pre; }
.exp-tl {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.1s + var(--i) * 0.035s);
}
.exp-head.is-in .exp-tl { opacity: 1; filter: blur(0); transform: none; }
.exp-intro {
  color: var(--muted); opacity: 0; transform: translateY(24px);
  transition: opacity 0.9s var(--ease) 0.5s, transform 0.9s var(--ease) 0.5s;
}
.exp-head.is-in .exp-intro { opacity: 1; transform: none; }

/* rows */
.exp-top { display: grid; align-items: end; }
.exp-role, .exp-company, .exp-years { font-weight: 500; }
/* role titles use the Header tagline font */
.exp-role { color: var(--fg); font-family: var(--tagline); font-weight: 700; text-transform: uppercase; letter-spacing: -0.005em; }
.exp-company { color: var(--fg); }
.exp-years { color: var(--soft); font-weight: 400; text-align: right; font-variant-numeric: tabular-nums; }
.exp-roll { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.exp-roll-in { position: relative; display: block; transform: translateY(105%); transition: transform 1s var(--ease); transition-delay: var(--d, 0s); }
.exp-row.is-in .exp-roll-in { transform: none; }
.exp-roll-a, .exp-roll-b { display: block; transition: transform 0.6s var(--ease), color 0.4s var(--ease); }
.exp-roll-b { position: absolute; left: 0; top: 100%; }
.exp-row:hover .exp-role-t .exp-roll-a, .exp-row:hover .exp-role-t .exp-roll-b { transform: translateY(-100%); color: var(--brand); }

.exp-rule { position: relative; height: 1px; }
.exp-rule-line, .exp-rule-mark { position: absolute; left: 0; top: 0; height: 1px; display: block; }
.exp-rule-line { right: 0; background: var(--rule); transform: scaleX(0); transform-origin: left; transition: transform 1.3s cubic-bezier(0.55, 0.58, 0.34, 1.04) 0.1s; }
.exp-rule-mark { height: 2px; top: -0.5px; width: 0; background: var(--brand); transition: width 0.8s var(--ease); }
.exp-row.is-in .exp-rule-line { transform: none; }
.exp-row:hover .exp-rule-mark { width: 100%; }
.exp-text { color: var(--muted); opacity: 0; transform: translateY(20px); transition: opacity 0.9s var(--ease) 0.3s, transform 0.9s var(--ease) 0.3s; }
.exp-row.is-in .exp-text { opacity: 1; transform: none; }

/* ---------- desktop (1440 design) ---------- */
.exp-d { --u: calc(100vw / 1440); }
.exp-d .exp-wrap { padding: calc(130 * var(--u)) calc(100 * var(--u)) calc(150 * var(--u)); }
.exp-d .exp-title { font-size: calc(46 * var(--u)); }
.exp-d .exp-intro { margin-top: calc(10 * var(--u)); max-width: calc(420 * var(--u)); font-size: max(14px, calc(17 * var(--u))); line-height: 1.5; }
.exp-d .exp-list { margin-top: calc(56 * var(--u)); display: flex; flex-direction: column; gap: calc(50 * var(--u)); }
.exp-d .exp-top { grid-template-columns: calc(493 * var(--u)) 1fr auto; padding: 0 calc(22 * var(--u)) calc(12 * var(--u)) 0; }
.exp-d .exp-role { font-size: calc(34 * var(--u)); line-height: 1.1; }
.exp-d .exp-company { font-size: max(14px, calc(17 * var(--u))); line-height: 1.3; }
.exp-d .exp-years { font-size: max(12px, calc(14 * var(--u))); line-height: 1.3; }
.exp-d .exp-text { margin: calc(20 * var(--u)) 0 0 calc(493 * var(--u)); max-width: calc(520 * var(--u)); font-size: max(13px, calc(15 * var(--u))); line-height: 1.65; }

/* ---------- mobile ---------- */
.exp-m .exp-wrap { padding: 72px 20px 80px; }
.exp-m .exp-title { font-size: clamp(24px, 7.4vw, 34px); }
.exp-m .exp-intro { margin-top: 8px; font-size: 15px; line-height: 1.5; }
.exp-m .exp-list { margin-top: 40px; display: flex; flex-direction: column; gap: 40px; }
.exp-m .exp-top { grid-template-columns: 1fr auto; row-gap: 8px; padding-bottom: 12px; }
.exp-m .exp-role { grid-column: 1 / -1; font-size: 28px; line-height: 1.1; }
.exp-m .exp-company { font-size: 15px; }
.exp-m .exp-years { font-size: 13px; }
.exp-m .exp-text { margin-top: 14px; font-size: 14px; line-height: 1.6; }

@media (prefers-reduced-motion: reduce) {
  .exp-tl, .exp-intro, .exp-roll-in, .exp-rule-line, .exp-text { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
}
`;
export default function Section06_Services() {
  let e = function () {
    let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
      [t, r] = (0, a.useState)(e);
    return (0, a.useEffect)(() => {
      let t = () => r(e());
      return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
    }, []), t;
  }();
  return <section id="experience" className={`exp ${e ? "exp-d" : "exp-m"}`}>{<style>{l + c}</style>}{<div className="exp-wrap">{<Comp_N />}{<div className="exp-list">{r.roles.map(e => <Comp_O r={e} />)}</div>}</div>}</section>;
}
```

### File 7 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section07_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let i = (e, t = 1400) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  s = {
    title: "MyListings ©26",
    year: "2025–26",
    duration: "1:25",
    durationLabel: "MIN. HOME TOUR",
    tiles: [{
      type: "image",
      src: i("photo-1600596542815-ffad4c1539a9"),
      alt: "Modern house at dusk"
    }, {
      type: "video",
      src: "https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4",
      poster: i("photo-1600585154340-be6161a56a0c"),
      alt: "Living room walkthrough"
    }, {
      type: "image",
      src: i("photo-1600607687920-4e2a09cf159d"),
      alt: "Glass residence interior"
    }, {
      type: "image",
      src: i("photo-1512917774080-9991f1c4c750"),
      alt: "Villa with pool"
    }, {
      type: "video",
      src: "https://videos.pexels.com/video-files/7578541/7578541-uhd_2560_1440_30fps.mp4",
      poster: i("photo-1600596542815-ffad4c1539a9", 2e3),
      alt: "Anderson home tour showreel"
    }, {
      type: "image",
      src: i("photo-1600047509807-ba8f99d2cdde"),
      alt: "Estate front garden"
    }, {
      type: "image",
      src: i("photo-1600210492486-724fe5c67fb0"),
      alt: "Penthouse living space"
    }, {
      type: "image",
      src: i("photo-1613977257363-707ba9348227"),
      alt: "Palm court villa"
    }, {
      type: "image",
      src: i("photo-1600566753086-00f18fb6b3ea"),
      alt: "Lakeside modern home"
    }],
    stats: [{
      label: ["Properties", "Sold"],
      value: 1,
      decimals: 0,
      unit: "K",
      suffix: "+",
      muted: !1,
      text: "Homes successfully sold for happy clients."
    }, {
      label: ["Happy", "Clients"],
      value: 2.3,
      decimals: 1,
      unit: "K",
      suffix: "+",
      muted: !1,
      text: "Buyers, sellers and investors who trusted my guidance."
    }, {
      label: ["Years of", "Experience"],
      value: 12,
      decimals: 0,
      unit: "",
      suffix: "+",
      muted: !1,
      text: "Years helping clients buy, sell, and invest."
    }, {
      label: ["Client", "Satisfaction"],
      value: 4.9,
      decimals: 1,
      unit: "",
      suffix: "/5",
      muted: !0,
      text: "Average rating from our valued clients."
    }],
    marquee: "ANDERSON"
  };
function Comp_N(e = .2, t = "0px") {
  let r = (0, a.useRef)(null),
    [i, s] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = r.current;
    if (!a) return;
    let i = new IntersectionObserver(([e]) => s(e.isIntersecting), {
      threshold: e,
      rootMargin: t
    });
    return i.observe(a), () => i.disconnect();
  }, [e, t]), [r, i];
}
let o = (e, t, a) => {
  let r;
  return (r = (e - t) / (a - t)) < 0 ? 0 : r > 1 ? 1 : r;
};
function Comp_L({
  m: e,
  play: r
}) {
  let i = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
    let e = i.current;
    e && (r ? e.play().catch(() => {}) : e.pause());
  }, [r]), <div className="gal-tile">{"video" === e.type ? <video ref={i} src={e.src} poster={e.poster} muted={!0} loop={!0} playsInline={!0} preload="metadata" aria-label={e.alt} /> : <img src={e.src} alt={e.alt} decoding="async" />}</div>;
}
function Comp_C() {
  return <svg viewBox="0 0 16 18" width="1em" height="1.125em" aria-hidden={!0}>{<path d="M15 7.27a2 2 0 0 1 0 3.46L3 17.66A2 2 0 0 1 0 15.93V2.07A2 2 0 0 1 3 .34z" fill="currentColor" />}</svg>;
}
function Comp_D({
  st: e,
  i: r,
  play: i
}) {
  let [s, Comp_N] = (0, a.useState)(0),
    o = function (e, t, r, i, s) {
      let [Comp_N, o] = (0, a.useState)(0);
      return (0, a.useEffect)(() => {
        if (!r) return void o(0);
        if (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return void o(e);
        let t = 0,
          a = performance.now() + i,
          s = r => {
            let i = Math.min(1, Math.max(0, (r - a) / 1800));
            o(e * (1 - Math.pow(1 - i, 4))), i < 1 && (t = requestAnimationFrame(s));
          };
        return t = requestAnimationFrame(s), () => cancelAnimationFrame(t);
      }, [r, e, i, s]), (Math.round(Comp_N * 10 ** t) / 10 ** t).toFixed(t);
    }(e.value, e.decimals, i, s ? 0 : 350 + 120 * r, s),
    Comp_L = e.value.toFixed(e.decimals) + e.unit;
  return <article className="gal-stat" style={{
    "--i": r
  }} onMouseEnter={() => Comp_N(e => e + 1)}>{<p className="gal-stat-label">{e.label[0]} {<br />}{e.label[1]}</p>}{<p className="gal-stat-num" aria-label={`${Comp_L}${e.suffix}`}>{<span className="gal-stat-digits" aria-hidden={!0}>{<span className="gal-stat-live">{o}{e.unit}</span>}</span>}{<span className={`gal-stat-suffix ${e.muted ? "is-muted" : ""}`} aria-hidden={!0}>{e.suffix}</span>}</p>}{<p className="gal-stat-text">{e.text}</p>}</article>;
}
function Comp_P({
  dir: e,
  faint: a
}) {
  let r = Array.from({
    length: 24
  }, (e, a) => <li aria-hidden={!0}>{s.marquee}</li>);
  return <div className={`gal-mq ${a ? "is-faint" : ""}`}>{<ul className={`gal-mq-track ${e < 0 ? "is-left" : "is-right"}`}>{r}{r}</ul>}</div>;
}
function Comp_H({
  src: e,
  onClose: i
}) {
  return (0, a.useEffect)(() => {
    let e = e => "Escape" === e.key && i();
    window.addEventListener("keydown", e);
    let t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      window.removeEventListener("keydown", e), document.body.style.overflow = t;
    };
  }, [i]), (0, r.createPortal)(<div className="gal gal-lb" onClick={i} role="dialog" aria-modal="true" aria-label="My listings film">{<video src={e} autoPlay={!0} controls={!0} playsInline={!0} onClick={e => e.stopPropagation()} />}{<button className="gal-lb-x" onClick={i} aria-label="Close">{<span />}{<span />}</button>}</div>, document.body);
}
let m = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  f = `
.gal {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.4);
  --line: rgba(247, 246, 243, 0.1);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--dark);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.gal *, .gal *::before, .gal *::after { box-sizing: border-box; }
.gal h2, .gal p, .gal ul { margin: 0; padding: 0; }

/* ---------- showreel: pinned zoom wall ---------- */
.gal-track { position: relative; height: 400vh; }
.gal-near { position: absolute; inset: 0; pointer-events: none; }
.gal-stage {
  --s: 3; --ts: 1.2; --to: 0; --b: 0; --m: 0.68; --fb: 1;
  position: sticky; top: 0; height: 100vh; overflow: hidden; background: var(--dark);
}
.gal-grid {
  position: absolute; inset: 0;
  display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr);
  transform: scale(var(--s)); transform-origin: 50% 50%; will-change: transform;
}
.gal-tile { position: relative; overflow: hidden; background: #151515; }
.gal-tile video, .gal-tile img {
  position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px);
  object-fit: cover; display: block;
}
.gal-mask { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); opacity: var(--m); pointer-events: none; }

/* year + running time sit on the bottom edge of the middle tile */
.gal-meta {
  position: absolute; display: flex; justify-content: space-between; align-items: flex-end;
  left: calc(50% - var(--s) * 16.6667%); width: calc(var(--s) * 33.3333%);
  bottom: calc(50% - var(--s) * 16.6667%);
  color: rgba(255, 255, 255, 0.9); font-weight: 500; letter-spacing: 0.01em;
  opacity: var(--b); pointer-events: none;
}
.gal-meta em { font-style: normal; color: rgba(255, 255, 255, 0.5); }

.gal-title {
  position: absolute; left: 50%; top: 50%; white-space: nowrap; pointer-events: none;
  font-family: var(--heading); font-weight: 400; line-height: 1.5; color: #fff;
  mix-blend-mode: difference;
  transform: translate(-50%, -50%) scale(var(--ts)); opacity: var(--to); will-change: transform, opacity;
}

.gal-play {
  position: absolute; left: 50%; top: 50%; padding: 0; border: 0; background: none; cursor: pointer;
  transform: translate(-50%, -50%) scale(calc(0.4 + var(--b) * 0.6)); opacity: var(--b);
  pointer-events: none; color: #fff;
}
.gal-stage.is-ready .gal-play { pointer-events: auto; }
.gal-play-in {
  display: grid; place-items: center; border-radius: 50%; background: #000;
  -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px);
  transition: transform 0.6s var(--ease), background-color 0.4s var(--ease);
}
.gal-play-in svg { margin-left: 8%; }
.gal-play:hover .gal-play-in { transform: scale(1.2); background: var(--brand); }
.gal-play:focus-visible .gal-play-in { outline: 2px solid var(--brand); outline-offset: 4px; }

/* soft progressive blur along the bottom edge */
.gal-fblur { position: absolute; left: 0; right: 0; bottom: 0; pointer-events: none; opacity: var(--fb); }
.gal-fblur span {
  position: absolute; inset: 0;
  --a: calc(var(--k) * 8.75%);
  -webkit-backdrop-filter: blur(calc(0.3px + var(--k) * var(--k) * 0.4px)) saturate(1.2);
  backdrop-filter: blur(calc(0.3px + var(--k) * var(--k) * 0.4px)) saturate(1.2);
  -webkit-mask-image: linear-gradient(to bottom, transparent var(--a), #000 calc(var(--a) + 8.75%), #000 calc(var(--a) + 17.5%), transparent calc(var(--a) + 26.25%));
  mask-image: linear-gradient(to bottom, transparent var(--a), #000 calc(var(--a) + 8.75%), #000 calc(var(--a) + 17.5%), transparent calc(var(--a) + 26.25%));
}
.gal-fblur span:last-child { -webkit-mask-image: linear-gradient(to bottom, transparent 61.25%, #000 70%); mask-image: linear-gradient(to bottom, transparent 61.25%, #000 70%); }

/* ---------- awards ---------- */
.gal-awards { position: relative; overflow: hidden; }
.gal-cols { position: absolute; inset: 0; pointer-events: none; -webkit-mask-image: linear-gradient(#000 70%, transparent); mask-image: linear-gradient(#000 70%, transparent); }
.gal-cols span {
  position: absolute; top: 0; bottom: 0; width: 1px; background: var(--line);
  transform: scaleY(0); transform-origin: top; transition: transform 1.4s var(--ease); transition-delay: calc(var(--i) * 0.08s);
}
.gal-awards.is-in .gal-cols span { transform: none; }

.gal-frame { position: relative; }

.gal-stat-list { display: grid; }
.gal-stat {
  position: relative; display: flex; flex-direction: column;
  opacity: 0; transform: translateY(18px);
  transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); transition-delay: calc(0.35s + var(--i) * 0.12s);
}
.gal-awards.is-in .gal-stat { opacity: 1; transform: none; }
.gal-stat-label { color: var(--muted); font-weight: 500; }
.gal-stat-num { display: flex; align-items: baseline; font-family: var(--heading); font-weight: 400; color: var(--fg); white-space: nowrap; }
.gal-stat-digits { position: relative; display: inline-block; transition: color 0.4s var(--ease); }
.gal-stat-live { font-variant-numeric: tabular-nums; } /* the suffix follows the digits so they never overlap */
.gal-stat-suffix { color: var(--brand); }
.gal-stat-suffix.is-muted { color: var(--muted); }
.gal-stat-text { color: rgba(247, 246, 243, 0.78); }

/* name marquee: two rows drifting opposite ways */
.gal-marquee { position: relative; }
.gal-mq { overflow: hidden; }
.gal-mq.is-faint { opacity: 0.29; }
.gal-mq-track { display: flex; width: max-content; list-style: none; will-change: transform; }
.gal-mq-track li { flex: none; font-family: var(--heading); color: #fff; white-space: nowrap; }
.gal-mq-track.is-left { animation: gal-left var(--mq-dur, 80s) linear infinite; }
.gal-mq-track.is-right { animation: gal-right var(--mq-dur, 80s) linear infinite; }
@keyframes gal-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes gal-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }

/* full-screen film */
.gal-lb { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: rgba(5, 5, 5, 0.92); animation: gal-fade 0.4s var(--ease); }
.gal-lb video { width: min(92vw, 160vh); max-height: 86vh; background: #000; }
.gal-lb-x { position: absolute; top: 24px; right: 24px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--brand); cursor: pointer; }
.gal-lb-x span { position: absolute; left: 13px; top: 21px; width: 18px; height: 2px; background: #fff; transform: rotate(45deg); }
.gal-lb-x span + span { transform: rotate(-45deg); }
@keyframes gal-fade { from { opacity: 0; } }

/* ---------- desktop (1440 design) ---------- */
.gal-d { --u: calc(100vw / 1440); }
.gal-d .gal-meta { padding: 0 calc(30 * var(--u)) calc(30 * var(--u)); font-size: max(11px, calc(14 * var(--u))); }
.gal-d .gal-title { font-size: calc(84 * var(--u)); letter-spacing: -0.02em; }
.gal-d .gal-play-in { width: calc(80 * var(--u)); height: calc(80 * var(--u)); font-size: calc(16 * var(--u)); }
.gal-d .gal-fblur { height: calc(120 * var(--u)); }
.gal-d .gal-awards { padding: calc(56 * var(--u)) 0 calc(44 * var(--u)); }
.gal-d .gal-cols span { left: calc(var(--i) * 25%); } /* same 4 columns as the Process steps */
.gal-d .gal-stat-list { grid-template-columns: repeat(4, 1fr); }
.gal-d .gal-stat { padding: calc(44 * var(--u)) calc(30 * var(--u)) calc(48 * var(--u)); }
.gal-d .gal-stat-label { font-size: max(12px, calc(15 * var(--u))); line-height: 1.45; white-space: nowrap; }
.gal-d .gal-stat-label br { display: none; } /* one line on desktop, two on mobile */
.gal-d .gal-stat-num { margin-top: calc(26 * var(--u)); font-size: calc(54 * var(--u)); line-height: 1.45; }
.gal-d .gal-stat-suffix { font-size: 0.6em; margin-left: calc(4 * var(--u)); }
.gal-d .gal-stat-text { margin-top: calc(14 * var(--u)); max-width: calc(260 * var(--u)); font-size: max(13px, calc(16 * var(--u))); line-height: 1.5; }
.gal-d .gal-marquee { margin-top: calc(100 * var(--u)); }
.gal-d .gal-mq { height: calc(20 * var(--u)); }
.gal-d .gal-mq-track li { width: calc(129 * var(--u)); font-size: calc(10 * var(--u)); line-height: calc(20 * var(--u)); text-align: center; }
.gal-d .gal-mq-track { --mq-dur: calc(24 * 129s / 30); }

/* ---------- mobile ---------- */
.gal-m .gal-track { height: 340vh; }
.gal-m .gal-stage { height: 100svh; }
.gal-m .gal-meta { padding: 0 12px 12px; font-size: 10px; }
.gal-m .gal-meta em { display: none; }
.gal-m .gal-title { font-size: clamp(22px, 7.2vw, 40px); }
.gal-m .gal-play-in { width: 60px; height: 60px; font-size: 13px; }
.gal-m .gal-fblur { height: 90px; }
.gal-m .gal-awards { padding: 40px 0 36px; }
.gal-m .gal-cols span { left: 50%; }
.gal-m .gal-cols span:nth-child(n + 2) { display: none; }
.gal-m .gal-stat-list { grid-template-columns: 1fr 1fr; }
.gal-m .gal-stat { padding: 26px 20px 28px; border-top: 1px solid var(--line); }
.gal-m .gal-stat:nth-child(-n + 2) { border-top: 0; }
.gal-m .gal-stat-label { font-size: 13px; line-height: 1.4; }
.gal-m .gal-stat-num { margin-top: 14px; font-size: clamp(24px, 7.4vw, 34px); line-height: 1.5; }
.gal-m .gal-stat-suffix { font-size: 0.6em; margin-left: 3px; }
.gal-m .gal-stat-text { margin-top: 8px; font-size: 13px; line-height: 1.5; }
.gal-m .gal-marquee { margin-top: 56px; }
.gal-m .gal-mq { height: 18px; }
.gal-m .gal-mq-track li { width: 110px; font-size: 9px; line-height: 18px; text-align: center; }
.gal-m .gal-mq-track { --mq-dur: 88s; }

@media (prefers-reduced-motion: reduce) {
  .gal-mq-track { animation: none !important; }
  .gal-cols span, .gal-stat { transition: none !important; transform: none !important; opacity: 1 !important; }
}
`;
export default function Section07_Works() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    r = (0, a.useRef)(null),
    i = (0, a.useRef)(null),
    [v, u] = Comp_N(0, "200px 0px"),
    [g, x] = Comp_N(.3),
    [b, y] = (0, a.useState)(!1);
  (0, a.useEffect)(() => {
    let e = 0,
      t = null,
      a = () => {
        e = requestAnimationFrame(a);
        let s = r.current,
          Comp_N = i.current;
        if (!s || !Comp_N) return;
        let Comp_L = s.getBoundingClientRect(),
          Comp_C = window.innerHeight || 1;
        if (Comp_L.bottom < -Comp_C || Comp_L.top > 2 * Comp_C) {
          t = null;
          return;
        }
        let Comp_D = -Comp_L.top / Comp_C;
        t = null === t ? Comp_D : t + (Comp_D - t) * .14, 5e-4 > Math.abs(Comp_D - t) && (t = Comp_D);
        let Comp_P = t,
          Comp_H = o(Comp_P, -.33, .22),
          m = o(Comp_P, .89, 1.44),
          f = o(Comp_P, .28, 2.78),
          v = o(Comp_P, 1.67, 2.78),
          u = Comp_N.style;
        u.setProperty("--ts", (1.2 - .2 * Comp_H - .2 * m).toFixed(4)), u.setProperty("--to", (Comp_H * (1 - m)).toFixed(4)), u.setProperty("--s", (3 - 2 * f).toFixed(4)), u.setProperty("--b", v.toFixed(4)), u.setProperty("--m", (.68 - .13 * o(Comp_P, -.5, 3.5)).toFixed(4)), u.setProperty("--fb", (1 - o(Comp_P, 2.6, 3)).toFixed(4)), Comp_N.classList.toggle("is-ready", v > .6);
      };
    return e = requestAnimationFrame(a), () => cancelAnimationFrame(e);
  }, [r, i]);
  let w = s.tiles[4];
  return <section id="gallery" className={`gal ${e ? "gal-d" : "gal-m"}`}>{<style>{m + f}</style>}{<div ref={r} className="gal-track">{<div ref={v} className="gal-near" aria-hidden={!0} />}{<div ref={i} className="gal-stage">{<div className="gal-grid">{s.tiles.map((e, a) => <Comp_L m={e} play={u && !b} />)}</div>}{<div className="gal-mask" aria-hidden={!0} />}{<div className="gal-meta" aria-hidden={!0}>{<span>{s.year}</span>}{<span>{s.duration} {<em>{s.durationLabel}</em>}</span>}</div>}{<h2 className="gal-title">{s.title}</h2>}{<button className="gal-play" onClick={() => y(!0)} aria-label="Play listings film">{<span className="gal-play-in">{<Comp_C />}</span>}</button>}{<div className="gal-fblur" aria-hidden={!0}>{Array.from({
            length: 8
          }, (e, a) => <span style={{
            "--k": a
          }} />)}</div>}</div>}</div>}{<div ref={g} className={`gal-awards ${x ? "is-in" : ""}`}>{<div className="gal-cols" aria-hidden={!0}>{[1, 2, 3].map(e => <span style={{
          "--i": e
        }} />)}</div>}{<div className="gal-frame">{<div className="gal-stat-list">{s.stats.map((e, a) => <Comp_D st={e} i={a} play={x} />)}</div>}</div>}{<div className="gal-marquee" aria-label={s.marquee}>{<Comp_P dir={-1} faint={!0} />}{<Comp_P dir={1} />}</div>}</div>}{b && "video" === w.type && <Comp_H src={w.src} onClose={() => y(!1)} />}</section>;
}
```

### File 8 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section08_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
    title: "testimonials",
    heading: "What my clients say about working with me",
    intro: "Real stories from buyers, sellers, and investors who trusted me to achieve their real estate goals.",
    rating: "4.9",
    ratingOf: "/ 5.0",
    ratingText: "From happy homeowners to smart investors.",
    reviews: [{
      text: "Anderson made the home buying process incredibly smooth. His market knowledge, patience, and genuine care set him apart.",
      name: "Michael Carter",
      role: "Home Buyer, Seattle",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
    }, {
      text: "We sold above asking in just nine days. Every step was clear, honest, and handled with real care from start to finish.",
      name: "Sarah Mitchell",
      role: "Home Seller, Austin",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
    }, {
      text: "A sharp eye for value and a calm negotiator. Anderson found investment deals I would never have seen on my own.",
      name: "David Brooks",
      role: "Property Investor, Miami",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png"
    }, {
      text: "As first-time buyers we had a hundred questions. Anderson answered every one and made the whole journey feel easy.",
      name: "Emily Rodriguez",
      role: "First-time Buyer, Denver",
      photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png"
    }],
    trustedTitle: "Trusted by clients like you",
    trustedText: "Helping 2,300+ buyers, sellers, and investors achieve their goals."
  },
  i = {
    house: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor" />}</svg>,
    key: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<circle cx="7.5" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.4" />}{<path d="M12 12h10M18 12v4M21 12v3" fill="none" stroke="currentColor" strokeWidth="2.4" />}</svg>,
    pin: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" fill="currentColor" fillRule="evenodd" />}</svg>,
    ring: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<g fill="currentColor">{Array.from({
          length: 6
        }, (e, a) => <circle cx={12 + 7 * Math.cos(a * Math.PI / 3)} cy={12 + 7 * Math.sin(a * Math.PI / 3)} r="2.6" />)}</g>}</svg>,
    peak: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M2 20 9 7l4 6 3-4 6 11z" fill="currentColor" />}</svg>,
    square: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<rect x="3" y="3" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" />}{<rect x="8" y="8" width="8" height="8" fill="currentColor" />}</svg>,
    leaf: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M20 4C9 4 4 9 4 16c0 1.5.3 2.8.8 4C6 14 10 10 15 8c-4 3-7 7-8.6 12.3 1 .4 2.2.7 3.6.7 7 0 10-7 10-17z" fill="currentColor" />}</svg>,
    arch: <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d="M4 21V11a8 8 0 0 1 16 0v10h-5V12a3 3 0 0 0-6 0v9z" fill="currentColor" />}</svg>
  },
  s = [{
    name: "Northgate",
    icon: i.house,
    style: "bold"
  }, {
    name: "keystone",
    icon: i.key,
    style: "light"
  }, {
    name: "MERIDIAN",
    style: "condensed"
  }, {
    name: "HAVENLY",
    style: "spaced"
  }, {
    name: "oakline",
    icon: i.pin,
    style: "bold"
  }, {
    name: "Harbor & Co.",
    icon: i.ring,
    style: "light"
  }, {
    name: "Summit Homes",
    icon: i.peak,
    style: "light"
  }, {
    name: "Bluestone",
    icon: i.square,
    style: "bold"
  }, {
    name: "PARKSIDE",
    icon: i.leaf,
    style: "condensed"
  }, {
    name: "ARCADIA",
    style: "spaced"
  }, {
    name: "Ridgeway",
    icon: i.arch,
    style: "bold"
  }, {
    name: "Lumen Realty",
    style: "light"
  }],
  n = [2, 5, 0, 6, 3, 1, 4];
function Comp_O(e = .2) {
  let t = (0, a.useRef)(null),
    [r, i] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_L() {
  let [e, a] = Comp_O(.3),
    i = r.title;
  return <div ref={e} className={`rev-title-wrap ${a ? "is-in" : ""}`}>{<h2 className="rev-title">{i}</h2>}</div>;
}
function Comp_C({
  index: e,
  prev: a,
  dir: i
}) {
  let s = r.reviews;
  return <div className="rev-photo">{null !== a && <img className="rev-photo-base" src={s[a].photo} alt="" aria-hidden={!0} />}{<div className={`rev-photo-new ${i < 0 ? "is-back" : ""}`}>{Array.from({
        length: 6
      }, (a, r) => <span className={`rev-strip ${r % 2 ? "from-bottom" : "from-top"}`} style={{
        "--i": i < 0 ? 5 - r : r
      }}>{<img src={s[e].photo} alt={0 === r ? s[e].name : ""} style={{
          "--k": r
        }} />}</span>)}</div>}</div>;
}
function Comp_D({
  text: e
}) {
  let a = 0,
    r = e.split(" ");
  return <blockquote className="rev-quote" aria-label={e}>{<span className="rev-qmark is-open" aria-hidden={!0}>“</span>}{r.map((e, i) => <span className="rev-w" aria-hidden={!0}>{Array.from(e).map(e => <span className="rev-c" style={{
        "--c": a++
      }}>{e}</span>)}{i === r.length - 1 && <span className="rev-c rev-qmark is-close" style={{
        "--c": a++
      }}>”</span>}{i < r.length - 1 ? " " : ""}</span>)}</blockquote>;
}
function Comp_P({
  left: e
}) {
  return <svg viewBox="0 0 24 24" aria-hidden={!0}>{<path d={e ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_H({
  Comp_L: e
}) {
  return <span className={`rev-logo is-${e.style ?? "bold"}`}>{e.icon && <span className="rev-logo-ic">{e.icon}</span>}{<span className="rev-logo-t">{e.name}</span>}</span>;
}
function Comp_M({
  id: e,
  prev: a,
  dir: r
}) {
  return <div className={`rev-slot ${r < 0 ? "is-up" : ""}`}>{null !== a && <span className="rev-slot-out" aria-hidden={!0}>{<Comp_H Comp_L={s[a]} />}</span>}{<span className={`rev-slot-in ${null !== a ? "is-swap" : ""}`}>{<Comp_H Comp_L={s[e]} />}</span>}</div>;
}
let f = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Big+Shoulders:wght@700&family=Inter+Tight:wght@300;400;500;600;700&display=swap");
`,
  v = `
.rev {
  --brand: #FA6E43;
  --paper: #F7F6F3; /* same background as the Services section */
  --fg: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --soft: rgba(18, 18, 18, 0.45);
  --rule: #D9D7D2;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --tagline: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--fg);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.rev *, .rev *::before, .rev *::after { box-sizing: border-box; }
.rev h2, .rev h3, .rev p, .rev blockquote { margin: 0; }
.rev-brand { color: var(--brand); }

/* giant title: rises and grows into place like the "services" word */
.rev-title { font-family: var(--heading); font-weight: 400; white-space: nowrap; text-align: center; color: var(--fg); }
.rev-title-wrap {
  opacity: 0; transform: translateY(var(--rise, 50px)) scale(0.6); transform-origin: 50% 100%;
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.rev-title-wrap.is-in { opacity: 1; transform: none; }

/* rules draw in from the left */
.rev-rule { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--rule); transform: scaleX(0); transform-origin: left; transition: transform 1.3s cubic-bezier(0.55, 0.58, 0.34, 1.04) 0.2s; }
.is-in > .rev-rule, .is-in .rev-rule { transform: none; }

/* intro row */
.rev-intro { position: relative; display: flex; justify-content: space-between; align-items: flex-start; }
.rev-heading { font-weight: 500; color: var(--fg); }
.rev-sub, .rev-rating-text { color: var(--muted); }
.rev-rating-num { font-family: var(--heading); font-weight: 400; color: var(--fg); white-space: nowrap; }
.rev-intro-l > *, .rev-rating > * { opacity: 0; transform: translateY(22px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.rev-intro-l > :nth-child(2) { transition-delay: 0.1s; }
.rev-rating > :nth-child(1) { transition-delay: 0.15s; }
.rev-rating > :nth-child(2) { transition-delay: 0.25s; }
.rev-intro.is-in .rev-intro-l > *, .rev-intro.is-in .rev-rating > * { opacity: 1; transform: none; }

/* review row */
.rev-main { display: grid; align-items: center; }
.rev-photo { position: relative; overflow: hidden; background: #E6E3DD; }
.rev-photo-base, .rev-photo-new { position: absolute; inset: 0; }
.rev-photo-base { width: 100%; height: 100%; object-fit: cover; display: block; }
.rev-photo-new { display: flex; }
.rev-strip { position: relative; flex: 1 1 0; height: 100%; overflow: hidden; }
.rev-strip img {
  position: absolute; top: 0; height: 100%; width: calc(6 * 100% + 1px); max-width: none;
  left: calc(var(--k) * -100%); object-fit: cover; display: block;
}
.rev-strip.from-top { transform: translateY(-101%); }
.rev-strip.from-bottom { transform: translateY(101%); }
.rev-main.is-in .rev-strip { animation: revStrip 1.5s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
.rev-main.is-in .rev-strip.from-top img { animation: revGlideDown 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
.rev-main.is-in .rev-strip.from-bottom img { animation: revGlideUp 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(0.1s + var(--i) * 0.09s) both; }
@keyframes revStrip { to { transform: none; } }
@keyframes revGlideDown { from { transform: translateY(18%) scale(1.12); } to { transform: none; } }
@keyframes revGlideUp { from { transform: translateY(-18%) scale(1.12); } to { transform: none; } }

.rev-body { position: relative; }
.rev-quote { position: relative; font-family: var(--heading); font-weight: 400; color: var(--fg); }
.rev-w { display: inline-block; white-space: pre; }
.rev-c { display: inline-block; opacity: 0; }
.rev-main.is-in .rev-c { animation: revType 0.35s linear calc(0.1s + var(--c) * 0.022s) both; }
@keyframes revType { from { opacity: 0; } to { opacity: 1; } }
.rev-qmark { color: var(--brand); }
.rev-qmark.is-open { position: absolute; font-size: 0.85em; }
.rev-qmark.is-close { font-size: 0.85em; line-height: 0; position: relative; top: -0.12em; margin-left: 0.08em; }

.rev-rule-q { position: relative; display: block; }
.rev-foot { display: flex; justify-content: space-between; align-items: center; }
.rev-who > * { animation: revFade 0.8s var(--ease) both; }
.rev-who > :nth-child(2) { animation-delay: 0.08s; }
@keyframes revFade { from { opacity: 0; transform: translateY(14px); } }
.rev-name { font-weight: 600; color: var(--fg); }
.rev-role { color: var(--muted); }

/* buttons: next is orange by default; the hovered one turns orange and the other goes plain */
.rev-nav { display: flex; }
.rev-btn {
  display: grid; place-items: center; padding: 0; cursor: pointer;
  background: transparent; color: var(--fg); border: 1px solid rgba(18, 18, 18, 0.35);
  transition: background-color 0.35s var(--ease), border-color 0.35s var(--ease), color 0.35s var(--ease), transform 0.35s var(--ease);
}
.rev-btn svg { width: 46%; height: 46%; display: block; transition: transform 0.45s var(--ease); }
.rev-btn.is-next, .rev-btn:hover { background: var(--brand); border-color: var(--brand); color: #fff; }
.rev-nav:hover .rev-btn.is-next:not(:hover) { background: transparent; border-color: rgba(18, 18, 18, 0.35); color: var(--fg); }
.rev-btn.is-prev:hover svg { transform: translateX(-3px); }
.rev-btn.is-next:hover svg { transform: translateX(3px); }
.rev-btn:active { transform: scale(0.94); }
.rev-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

/* trusted row + logos */
.rev-trust { position: relative; display: flex; justify-content: space-between; align-items: center; }
.rev-rule-top { top: 0; bottom: auto; }
.rev-trust-l > * { opacity: 0; transform: translateY(20px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.rev-trust-l > :nth-child(2) { transition-delay: 0.1s; }
.rev-trust.is-in .rev-trust-l > * { opacity: 1; transform: none; }
.rev-trust-title { display: flex; align-items: center; font-weight: 500; color: var(--fg); }
.rev-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--brand); flex: none; }
.rev-trust-text { color: var(--muted); }

.rev-logos { display: flex; flex-direction: column; align-items: flex-end; }
.rev-logo-row { display: flex; }
.rev-slot { position: relative; overflow: hidden; display: grid; place-items: center; }
.rev-slot + .rev-slot { border-left: 1px solid var(--rule); }
.rev-slot > span { grid-area: 1 / 1; display: grid; place-items: center; }
.rev-slot-in { opacity: 0; transform: translateY(-60%); filter: blur(8px); }
.rev-trust.is-in .rev-slot-in { animation: revLogoIn 0.9s var(--ease) both; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(2) .rev-slot-in:not(.is-swap) { animation-delay: 0.08s; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(3) .rev-slot-in:not(.is-swap) { animation-delay: 0.16s; }
.rev-trust.is-in .rev-logo-row:nth-child(1) .rev-slot:nth-child(4) .rev-slot-in:not(.is-swap) { animation-delay: 0.24s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(1) .rev-slot-in:not(.is-swap) { animation-delay: 0.32s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(2) .rev-slot-in:not(.is-swap) { animation-delay: 0.4s; }
.rev-trust.is-in .rev-logo-row:nth-child(2) .rev-slot:nth-child(3) .rev-slot-in:not(.is-swap) { animation-delay: 0.48s; }
.rev-slot-in.is-swap { animation-delay: 0.12s !important; }
.rev-slot-out { animation: revLogoOut 0.7s cubic-bezier(0.55, 0, 0.75, 0.3) both; }
@keyframes revLogoIn { from { opacity: 0; transform: translateY(-60%); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
.rev-slot.is-up .rev-slot-in.is-swap { animation-name: revLogoInUp; }
.rev-slot.is-up .rev-slot-out { animation-name: revLogoOutUp; }
@keyframes revLogoInUp { from { opacity: 0; transform: translateY(60%); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
@keyframes revLogoOutUp { from { opacity: 1; transform: none; filter: blur(0); } to { opacity: 0; transform: translateY(-60%); filter: blur(8px); } }
@keyframes revLogoOut { from { opacity: 1; transform: none; filter: blur(0); } to { opacity: 0; transform: translateY(60%); filter: blur(8px); } }

.rev-logo { display: inline-flex; align-items: center; white-space: nowrap; color: var(--fg); }
.rev-logo-ic { display: block; flex: none; }
.rev-logo-ic svg { display: block; width: 100%; height: 100%; }
.rev-logo.is-bold .rev-logo-t { font-weight: 700; letter-spacing: -0.02em; }
.rev-logo.is-light .rev-logo-t { font-weight: 400; letter-spacing: -0.01em; }
.rev-logo.is-spaced .rev-logo-t { font-weight: 300; letter-spacing: 0.28em; }
.rev-logo.is-condensed .rev-logo-t { font-family: var(--tagline); font-weight: 700; letter-spacing: 0.02em; }

/* ---------- desktop (1440 design) ---------- */
.rev-d { --u: calc(100vw / 1440); }
.rev-d .rev-wrap { padding: calc(40 * var(--u)) calc(52 * var(--u)) calc(70 * var(--u)); } /* same gaps as Services */
.rev-d .rev-title { font-size: calc(178 * var(--u)); line-height: 1.35; margin: 0 calc(-10 * var(--u)); }
.rev-d .rev-title-wrap { --rise: calc(80 * var(--u)); }
.rev-d .rev-trust-l { flex: none; align-self: stretch; width: calc(381 * var(--u)); border-right: 1px solid var(--rule); }
.rev-d .rev-intro { margin-top: calc(26 * var(--u)); padding-bottom: calc(40 * var(--u)); }
.rev-d .rev-heading { font-size: calc(34 * var(--u)); line-height: 1.2; letter-spacing: -0.01em; }
.rev-d .rev-sub { margin-top: calc(14 * var(--u)); max-width: calc(470 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.rev-d .rev-rating { padding-top: calc(4 * var(--u)); }
.rev-d .rev-rating-num { font-size: calc(30 * var(--u)); line-height: 1.5; }
.rev-d .rev-rating-text { margin-top: calc(2 * var(--u)); font-size: max(12px, calc(14 * var(--u))); }
.rev-d .rev-main { grid-template-columns: calc(411 * var(--u)) 1fr; gap: calc(76 * var(--u)); padding: calc(56 * var(--u)) 0; }
.rev-d .rev-photo { height: calc(438 * var(--u)); }
.rev-d .rev-body { padding-top: calc(60 * var(--u)); }
.rev-d .rev-quote { font-size: calc(28 * var(--u)); line-height: 1.55; }
.rev-d .rev-qmark.is-open { left: calc(-34 * var(--u)); top: calc(2 * var(--u)); }
.rev-d .rev-rule-q { margin-top: calc(28 * var(--u)); }
.rev-d .rev-foot { padding-top: calc(28 * var(--u)); }
.rev-d .rev-name { font-size: calc(23 * var(--u)); line-height: 1.3; }
.rev-d .rev-role { margin-top: calc(6 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.rev-d .rev-nav { gap: calc(14 * var(--u)); }
.rev-d .rev-btn { width: calc(52 * var(--u)); height: calc(52 * var(--u)); }
.rev-d .rev-trust { padding-top: calc(56 * var(--u)); }
.rev-d .rev-trust-title { gap: calc(14 * var(--u)); font-size: max(13px, calc(19 * var(--u))); }
.rev-d .rev-trust-text { margin-top: calc(22 * var(--u)); max-width: calc(290 * var(--u)); font-size: max(12px, calc(16 * var(--u))); line-height: 1.45; }
.rev-d .rev-logos { gap: calc(26 * var(--u)); }
.rev-d .rev-slot { width: calc(222 * var(--u)); height: calc(50 * var(--u)); }
.rev-d .rev-logo { gap: calc(10 * var(--u)); font-size: calc(20 * var(--u)); }
.rev-d .rev-logo.is-spaced { font-size: calc(17 * var(--u)); }
.rev-d .rev-logo.is-condensed { font-size: calc(25 * var(--u)); }
.rev-d .rev-logo-ic { width: calc(25 * var(--u)); height: calc(25 * var(--u)); }

/* ---------- mobile ---------- */
.rev-m .rev-wrap { padding: 64px 20px 48px; } /* same gaps as Services */
.rev-m .rev-title { font-size: calc((100vw - 40px) * 166 / 1240); line-height: 1.35; }
.rev-m .rev-intro { flex-direction: column; gap: 24px; margin-top: 16px; padding-bottom: 32px; }
.rev-m .rev-heading { font-size: 24px; line-height: 1.25; }
.rev-m .rev-sub { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.rev-m .rev-rating-num { font-size: 24px; line-height: 1.5; }
.rev-m .rev-rating-text { font-size: 13px; }
.rev-m .rev-main { grid-template-columns: 1fr; gap: 32px; padding: 36px 0 44px; }
.rev-m .rev-photo { aspect-ratio: 411 / 438; }
.rev-m .rev-quote { font-size: 20px; line-height: 1.6; padding-left: 16px; }
.rev-m .rev-qmark.is-open { left: 0; top: 4px; }
.rev-m .rev-rule-q { margin-top: 22px; }
.rev-m .rev-foot { padding-top: 22px; }
.rev-m .rev-name { font-size: 18px; }
.rev-m .rev-role { margin-top: 4px; font-size: 14px; }
.rev-m .rev-nav { gap: 10px; }
.rev-m .rev-btn { width: 46px; height: 46px; }
.rev-m .rev-trust { flex-direction: column; align-items: flex-start; gap: 32px; padding-top: 40px; }
.rev-m .rev-trust-title { gap: 12px; font-size: 16px; }
.rev-m .rev-trust-text { margin-top: 12px; font-size: 14px; line-height: 1.5; }
.rev-m .rev-logos { width: 100%; align-items: stretch; gap: 0; }
.rev-m .rev-logo-row { display: contents; }
.rev-m .rev-logos { display: grid; grid-template-columns: 1fr 1fr; row-gap: 18px; }
.rev-m .rev-slot { height: 44px; border-left: 0 !important; }
.rev-m .rev-slot:nth-child(even) { border-left: 1px solid var(--rule) !important; }
.rev-m .rev-logo { gap: 8px; font-size: 19px; }
.rev-m .rev-logo.is-spaced { font-size: 15px; }
.rev-m .rev-logo.is-condensed { font-size: 22px; }
.rev-m .rev-logo-ic { width: 22px; height: 22px; }

@media (prefers-reduced-motion: reduce) {
  .rev-title-wrap, .rev-intro-l > *, .rev-rating > *, .rev-trust-l > *, .rev-rule { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
  .rev-c, .rev-strip, .rev-strip img, .rev-slot-in, .rev-slot-out, .rev-who > * { animation: none !important; opacity: 1; filter: none; transform: none; }
}
`;
export default function Section08_Testimonials() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [i, Comp_H] = Comp_O(.3),
    [u, g] = Comp_O(.3),
    [x, b] = Comp_O(.3),
    [y, w] = (0, a.useState)({
      index: 0,
      prev: null,
      dir: 1
    }),
    j = function (e) {
      let [t, r] = (0, a.useState)(() => Array.from({
          length: 7
        }, (e, t) => ({
          id: t,
          prev: null,
          dir: 1
        }))),
        i = (0, a.useRef)(0),
        Comp_O = (0, a.useRef)(7);
      return (0, a.useEffect)(() => {
        if (!e || s.length <= 7) return;
        let t = window.setInterval(() => {
          r(e => {
            let t = new Set(e.map(e => e.id)),
              a = Comp_O.current % s.length;
            for (; t.has(a);) a = (a + 1) % s.length;
            Comp_O.current = a + 1;
            let r = n[i.current % n.length] % 7,
              Comp_L = i.current % 2 == 0 ? 1 : -1;
            return i.current += 1, e.map((e, t) => t === r ? {
              id: a,
              prev: e.id,
              dir: Comp_L
            } : e);
          });
        }, 1800);
        return () => window.clearInterval(t);
      }, [e]), t;
    }(b),
    z = e => w(t => ({
      index: (t.index + e + r.reviews.length) % r.reviews.length,
      prev: t.index,
      dir: e
    }));
  (0, a.useEffect)(() => {
    g || w(e => ({
      ...e,
      prev: null
    }));
  }, [g]);
  let k = r.reviews[y.index];
  return <section id="reviews" className={`rev ${e ? "rev-d" : "rev-m"}`}>{<style>{f + v}</style>}{<div className="rev-wrap">{<Comp_L />}{<div ref={i} className={`rev-intro ${Comp_H ? "is-in" : ""}`}>{<div className="rev-intro-l">{<h3 className="rev-heading">{r.heading}</h3>}{<p className="rev-sub">{r.intro}</p>}</div>}{<div className="rev-rating">{<p className="rev-rating-num">{<span className="rev-brand">{r.rating}</span>} {r.ratingOf}</p>}{<p className="rev-rating-text">{r.ratingText}</p>}</div>}{<span className="rev-rule" aria-hidden={!0} />}</div>}{<div ref={u} className={`rev-main ${g ? "is-in" : ""}`}>{<Comp_C index={y.index} prev={y.prev} dir={y.dir} />}{<div className="rev-body">{<Comp_D text={k.text} />}{<span className="rev-rule rev-rule-q" aria-hidden={!0} />}{<div className="rev-foot">{<div className="rev-who">{<p className="rev-name">{k.name}</p>}{<p className="rev-role">{k.role}</p>}</div>}{<div className="rev-nav">{<button className="rev-btn is-prev" onClick={() => z(-1)} aria-label="Previous review">{<Comp_P left={!0} />}</button>}{<button className="rev-btn is-next" onClick={() => z(1)} aria-label="Next review">{<Comp_P />}</button>}</div>}</div>}</div>}</div>}{<div ref={x} className={`rev-trust ${b ? "is-in" : ""}`}>{<span className="rev-rule rev-rule-top" aria-hidden={!0} />}{<div className="rev-trust-l">{<p className="rev-trust-title">{<span className="rev-dot" aria-hidden={!0} />}{r.trustedTitle}</p>}{<p className="rev-trust-text">{r.trustedText}</p>}</div>}{<div className="rev-logos" aria-label="Partners">{<div className="rev-logo-row">{j.slice(0, 4).map((e, a) => <Comp_M id={e.id} prev={e.prev} dir={e.dir} />)}</div>}{<div className="rev-logo-row">{j.slice(4).map((e, a) => <Comp_M id={e.id} prev={e.prev} dir={e.dir} />)}</div>}</div>}</div>}</div>}</section>;
}
```

### File 9 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section09_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  word: "pricing",
  heading: "Simple, Transparent Pricing",
  intro: "No hidden fees and no surprises. You always know what you pay and what you get, from the first call to the final key.",
  plan: {
    title: "Personalized real estate support",
    text: "A flexible plan for buyers, sellers, and investors who want expert guidance at every step.",
    modes: [{
      label: "Monthly",
      price: "1200",
      unit: "/ month",
      items: ["One-on-one consultation", "Pricing & negotiation guidance", "Property search & recommendations", "Ongoing support until closing", "Market insights & comparables", "Dedicated support via phone or email"]
    }, {
      label: "Project based",
      price: "3500",
      unit: "/ project",
      items: ["One-on-one consultation", "Pricing & negotiation guidance", "Full search for one property", "Support for one complete transaction", "Detailed market value report", "Priority support until the keys are yours"]
    }],
    includedTitle: "What's included",
    currency: "$",
    cta: "Start your plan",
    href: "#contact"
  },
  call: {
    photo: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    spots: "3 Spots Available",
    title: "Schedule a discovery call",
    text: "Let's connect and see how we can help you reach your real estate goals.",
    cta: "Book a call",
    href: "#contact",
    emailLabel: "Do you prefer email?",
    email: "anderson@realestate.com"
  }
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, s] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => s(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
let s = e => e < 0 ? 0 : e > 1 ? 1 : e,
  n = (e, t, a) => s((e - t) / (a - t));
function Comp_O() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_L() {
  return <svg viewBox="0 0 20 20" width="1em" height="1em" aria-hidden={!0}>{<circle cx="10" cy="10" r="10" fill="currentColor" />}{<path d="m5.8 10.2 2.8 2.8 5.6-5.8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_C() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden={!0}>{<path d="M21.5 2.5 2.8 10.1c-.8.3-.8 1.5.1 1.8l6.6 2.3 2.3 6.6c.3.9 1.5.9 1.8.1z" fill="currentColor" />}{<path d="m9.5 14.2 6-6" stroke="#FA6E43" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
function Comp_D({
  done: e
}) {
  return e ? <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="m5 12.5 4.5 4.5L19 7.5" />}</svg> : <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden={!0}>{<rect Comp_X="8" y="8" width="12" height="12" rx="2" />}{<path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />}</svg>;
}
function Comp_P({
  id: e,
  label: a,
  href: r,
  kind: Comp_I,
  sh: s,
  ghost: n
}) {
  return <a href={r} className={`prz-btn is-${Comp_I} ${s.hover === e ? "is-hover" : ""}`} tabIndex={n ? -1 : void 0} onMouseEnter={n ? void 0 : () => s.setHover(e)} onMouseLeave={n ? void 0 : () => s.setHover(null)}>{<span className="prz-btn-label">{<span className="prz-btn-a">{a}</span>}{<span className="prz-btn-b" aria-hidden={!0}>{a}</span>}</span>}{<span className="prz-btn-box" aria-hidden={!0}>{<span className="prz-btn-arr prz-btn-arr-a">{<Comp_O />}</span>}{<span className="prz-btn-arr prz-btn-arr-b">{<Comp_O />}</span>}</span>}</a>;
}
function Comp_H({
  value: e
}) {
  return <span className="prz-digits">{Array.from(e).map((e, a) => <span className={`prz-digit ${a % 2 ? "from-bottom" : "from-top"}`} style={{
      "--i": a
    }}>{e}</span>)}</span>;
}
function Comp_M({
  sh: e,
  ghost: a
}) {
  let Comp_I = r.plan,
    s = Comp_I.modes[e.mode];
  return <div className="prz-card-in">{<div className="prz-plan-top">{<div>{<h3 className="prz-card-title">{Comp_I.title}</h3>}{<p className="prz-card-text">{Comp_I.text}</p>}</div>}{<div className="prz-toggle" role={a ? void 0 : "tablist"} aria-label={a ? void 0 : "Billing"}>{Comp_I.modes.map((r, Comp_I) => <button type="button" className={`prz-tab ${e.mode === Comp_I ? "is-on" : ""}`} role={a ? void 0 : "tab"} aria-selected={a ? void 0 : e.mode === Comp_I} tabIndex={a ? -1 : void 0} onClick={a ? void 0 : () => e.setMode(Comp_I)}>{r.label}</button>)}</div>}</div>}{<span className="prz-rule" aria-hidden={!0} />}{<p className="prz-inc">{Comp_I.includedTitle}</p>}{<ul className="prz-items">{s.items.map((a, r) => <li>{<span className="prz-check">{<Comp_L />}</span>}{<span className={`prz-type ${e.typed && Comp_I.modes.some(e => e.items[r] !== a) ? "is-typing" : ""}`} aria-label={a}>{Array.from(a).map((e, a) => <span className="prz-tc" style={{
            "--c": a
          }} aria-hidden={!0}>{e}</span>)}</span>}</li>)}</ul>}{<div className="prz-strip">{<p className="prz-price" aria-live={a ? void 0 : "polite"}>{<span className="prz-cur">{Comp_I.currency}</span>}{<Comp_H value={s.price} />}{<span className="prz-unit">{s.unit}</span>}</p>}{<Comp_P id="plan" label={Comp_I.cta} href={Comp_I.href} kind="fill" sh={e} ghost={a} />}</div>}</div>;
}
function Comp_F({
  sh: e,
  ghost: a
}) {
  let Comp_I = r.call;
  return <div className="prz-card-in">{<div className="prz-call-top">{<img className="prz-avatar" src={Comp_I.photo} alt={a ? "" : "Anderson"} />}{<span className="prz-spots">{<span className="prz-live" aria-hidden={!0} />}{Comp_I.spots}</span>}</div>}{<h3 className="prz-card-title prz-call-title">{Comp_I.title}</h3>}{<p className="prz-card-text">{Comp_I.text}</p>}{<div className="prz-call-cta">{<Comp_P id="call" label={Comp_I.cta} href={Comp_I.href} kind="line" sh={e} ghost={a} />}</div>}{<div className="prz-mail">{<span className="prz-mail-ic" aria-hidden={!0}>{<Comp_C />}</span>}{<div className="prz-mail-txt">{<p className="prz-mail-label">{Comp_I.emailLabel}</p>}{<a className="prz-mail-addr" href={`mailto:${Comp_I.email}`} tabIndex={a ? -1 : void 0}>{Comp_I.email}</a>}</div>}{<button type="button" className={`prz-copy ${e.copied ? "is-done" : ""}`} onClick={a ? void 0 : e.copy} tabIndex={a ? -1 : void 0} aria-label={a ? void 0 : e.copied ? "Email copied" : "Copy email"}>{<Comp_D done={e.copied} />}{<span className="prz-copy-tip">{e.copied ? "Copied" : "Copy"}</span>}</button>}</div>}</div>;
}
function Comp_V({
  className: e,
  style: a,
  render: r
}) {
  return <article className={`prz-card ${e}`} style={a}>{r(!1)}</article>;
}
function Comp_U() {
  let [e, a] = Comp_I(.25),
    s = r.word;
  return <div ref={e} className={`prz-top ${a ? "is-in" : ""}`}>{<h2 className="prz-word">{s}</h2>}</div>;
}
function Comp_G() {
  let [e, a] = Comp_I(.3);
  return <div ref={e} className={`prz-meta ${a ? "is-in" : ""}`}>{<div className="prz-meta-left">{<p className="prz-heading" aria-label={r.heading}>{r.heading.split(" ").map((e, a, r) => <span className="prz-hw" aria-hidden={!0}>{Array.from(e).map((e, Comp_I) => <span className="prz-hl" style={{
            "--i": r.slice(0, a).join("").length + Comp_I
          }}>{e}</span>)}{a < r.length - 1 ? " " : ""}</span>)}</p>}{<p className="prz-intro">{r.intro}</p>}</div>}</div>;
}
function Comp_X({
  children: e
}) {
  let [a, r] = Comp_I(.15);
  return <div ref={a} className={`prz-row ${r ? "is-in" : ""}`}>{e}</div>;
}
function Comp_B({
  children: e
}) {
  let [a, r] = Comp_I(.2);
  return <div ref={a} className={`prz-mwrap ${r ? "is-in" : ""}`}>{e}</div>;
}
let y = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600;700&display=swap");
`,
  w = `
.prz {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --dark: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --line: #121212;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --cond: "Big Shoulders", "Arial Narrow", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.prz *, .prz *::before, .prz *::after { box-sizing: border-box; }
.prz h2, .prz h3, .prz p, .prz ul { margin: 0; padding: 0; }
.prz ul { list-style: none; }

/* ---------- giant word (same entrance as "services" / "process") ---------- */
.prz-top { container-type: inline-size; }
.prz-word {
  font-family: var(--heading); font-weight: 400; color: var(--ink); white-space: nowrap;
  font-size: calc((100cqw - 2 * var(--pad)) / 4.11); line-height: 1.32; text-align: center; /* centred in the section */
  transform-origin: 50% 100%; opacity: 0; transform: translateY(calc(80 * var(--u, 1px))) scale(0.6);
  transition: transform 1.2s var(--ease), opacity 0.9s var(--ease);
}
.prz-top.is-in .prz-word { opacity: 1; transform: none; }
.prz-top .prz-word { padding-bottom: 0.2em; } /* keeps the p / g tails clear of the pinned stage below */

/* ---------- heading row ---------- */
.prz-meta { display: flex; justify-content: space-between; align-items: flex-end; background: var(--paper); }
.prz-heading { font-weight: 500; letter-spacing: -0.03em; }
.prz-hw { display: inline-block; white-space: pre; }
.prz-hl {
  display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px);
  transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease);
  transition-delay: calc(0.15s + var(--i) * 0.035s);
}
.prz-meta.is-in .prz-hl { opacity: 1; filter: blur(0); transform: none; }
.prz-intro { color: var(--muted); opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease) 0.5s, transform 0.9s var(--ease) 0.5s; }
.prz-meta.is-in .prz-intro { opacity: 1; transform: none; }

/* ---------- cards ---------- */
/* each card reads its colours from variables; the dark copy swaps them */
/* --dk (0 → 1) blends every card colour from light to dark, so the whole card changes at once.
   (its own name: a registered "--d" would break the "--d" delay timers used by other sections) */
@property --dk { syntax: "<number>"; inherits: true; initial-value: 0; }
.prz-card {
  --k: calc(var(--dk, 0) * 100%);
  --c-bg: color-mix(in srgb, #121212 var(--k), #FFFFFF);
  --c-fg: color-mix(in srgb, #F7F6F3 var(--k), #121212);
  --c-muted: color-mix(in srgb, rgba(247, 246, 243, 0.66) var(--k), rgba(18, 18, 18, 0.62));
  --c-hair: color-mix(in srgb, rgba(247, 246, 243, 0.14) var(--k), #D9D7D2);
  --c-strip: color-mix(in srgb, #1C1C1C var(--k), #EFECE6);
  --c-tab: color-mix(in srgb, rgba(247, 246, 243, 0.22) var(--k), rgba(18, 18, 18, 0.18));
  position: relative; overflow: hidden; background: var(--c-bg); color: var(--c-fg);
  display: flex; flex-direction: column; /* the inner column always fills the card */
  border: 1px solid color-mix(in srgb, #121212 var(--k), #D9D7D2);
}
.prz-card-in { position: relative; flex: 1; display: flex; flex-direction: column; }
/* the gap above the price strip / email row grows or shrinks with the card height */
.prz-card-title { font-weight: 600; letter-spacing: -0.02em; color: var(--c-fg); }
.prz-card-text { color: var(--c-muted); }
.prz-rule { display: block; height: 1px; background: var(--c-hair); }

/* plan card */
.prz-plan-top { display: flex; justify-content: space-between; align-items: flex-start; }
.prz-toggle { flex: none; display: flex; }
.prz-tab {
  font: inherit; font-weight: 500; cursor: pointer; background: transparent; color: var(--c-fg);
  border: 1px solid var(--c-tab); transition: background-color 0.4s var(--ease), color 0.4s var(--ease), border-color 0.4s var(--ease);
}
.prz-tab + .prz-tab { border-left: 0; }
.prz-tab.is-on { background: var(--brand); border-color: var(--brand); color: #fff; }
.prz-tab:not(.is-on):hover { background: var(--c-strip); }
.prz-tab:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.prz-inc { color: var(--c-fg); font-weight: 500; }
.prz-items { display: grid; grid-template-columns: 1fr 1fr; }
.prz-items li { display: flex; align-items: center; color: var(--c-fg); }
.prz-check { flex: none; display: grid; place-items: center; color: var(--brand); }
/* list lines that change type in from left to right */
.prz-type { display: inline; }
.prz-tc { display: inline; }
.prz-type.is-typing .prz-tc { animation: przType 0.3s linear calc(var(--c) * 0.022s) both; }
@keyframes przType { from { opacity: 0; } to { opacity: 1; } }
/* cards glide in from the sides of the screen */
.prz-row > .prz-card, .prz-mwrap > .prz-card { opacity: 0; transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s var(--ease); }
.prz-row > .prz-plan, .prz-list .prz-mwrap:first-child > .prz-card { transform: translateX(-60vw); }
.prz-row > .prz-call, .prz-list .prz-mwrap:last-child > .prz-card { transform: translateX(60vw); }
.prz-row.is-in > .prz-card, .prz-list .prz-mwrap.is-in > .prz-card { opacity: 1; transform: none; }
.prz-row.is-in > .prz-call { transition-delay: 0.08s; }
.prz-strip { margin-top: auto; display: flex; justify-content: space-between; align-items: center; background: var(--c-strip); }
.prz-price { display: flex; align-items: baseline; color: var(--c-fg); white-space: nowrap; }
.prz-cur { font-weight: 600; }
.prz-digits { display: inline-flex; overflow: hidden; font-family: var(--heading); font-weight: 400; }
.prz-digit { display: block; animation: 0.7s var(--ease) calc(var(--i) * 0.05s) both; }
.prz-digit.from-top { animation-name: przFromTop; }
.prz-digit.from-bottom { animation-name: przFromBottom; }
@keyframes przFromTop { from { transform: translateY(-100%); } to { transform: none; } }
@keyframes przFromBottom { from { transform: translateY(100%); } to { transform: none; } }
.prz-unit { color: var(--c-muted); animation: przFade 0.6s var(--ease) 0.15s both; }
@keyframes przFade { from { opacity: 0; transform: translateY(8px); } }

/* call card */
.prz-call-top { display: flex; justify-content: space-between; align-items: flex-start; }
.prz-avatar { display: block; border-radius: 50%; object-fit: cover; background: var(--c-strip); }
.prz-spots { display: inline-flex; align-items: center; color: var(--c-muted); font-weight: 500; white-space: nowrap; }
.prz-live { position: relative; width: 8px; height: 8px; border-radius: 50%; background: #22C55E; flex: none; }
.prz-live::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #22C55E; animation: przPulse 1.8s ease-out infinite; }
@keyframes przPulse { from { transform: scale(1); opacity: 0.6; } to { transform: scale(2.6); opacity: 0; } }
.prz-mail { margin-top: auto; display: flex; align-items: center; background: var(--c-strip); }
.prz-mail-ic { flex: none; display: grid; place-items: center; background: var(--brand); color: #fff; }
.prz-mail-txt { min-width: 0; flex: 1; }
.prz-mail-label { color: var(--c-muted); }
.prz-mail-addr { display: block; color: var(--c-fg); font-weight: 600; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.prz-mail-addr:hover { color: var(--brand); }
.prz-copy {
  position: relative; flex: none; display: grid; place-items: center; padding: 0; cursor: pointer;
  background: transparent; border: 0; color: var(--c-fg); transition: color 0.3s var(--ease), transform 0.3s var(--ease);
}
.prz-copy:hover, .prz-copy.is-done { color: var(--brand); }
.prz-copy:active { transform: scale(0.9); }
.prz-copy-tip {
  position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translate(-50%, 4px); opacity: 0;
  padding: 3px 8px; font-size: 11px; font-weight: 500; white-space: nowrap; color: #fff; background: var(--ink);
  pointer-events: none; transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}
.prz-copy:hover .prz-copy-tip, .prz-copy.is-done .prz-copy-tip { opacity: 1; transform: translate(-50%, 0); }

/* buttons: label box + arrow box */
.prz-btn { display: inline-flex; align-items: stretch; text-decoration: none; flex: none; }
.prz-btn-label { position: relative; display: grid; align-items: center; overflow: hidden; white-space: nowrap; font-weight: 500; }
.prz-btn-a, .prz-btn-b { grid-area: 1 / 1; display: block; transition: transform 0.6s var(--ease); }
.prz-btn-b { transform: translateY(300%); }
.prz-btn-box { position: relative; flex: none; overflow: hidden; }
.prz-btn-arr { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
.prz-btn-arr-b { transform: translateX(-120%); }
.prz-btn.is-hover .prz-btn-a { transform: translateY(-300%); }
.prz-btn.is-hover .prz-btn-b { transform: none; }
.prz-btn.is-hover .prz-btn-arr-a { transform: translateX(120%); }
.prz-btn.is-hover .prz-btn-arr-b { transform: none; }
.prz-btn:active { transform: scale(0.98); }
.prz-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
/* orange: "Start your plan" */
.prz-btn.is-fill .prz-btn-label, .prz-btn.is-fill .prz-btn-box { background: var(--brand); color: #fff; }
.prz-btn.is-fill .prz-btn-box { box-shadow: inset 1px 0 0 rgba(0, 0, 0, 0.14); }
/* outline + dark arrow: "Book a call" */
.prz-btn.is-line .prz-btn-label { color: var(--c-fg); box-shadow: inset 0 0 0 1px var(--c-fg); }
.prz-btn.is-line .prz-btn-box { background: var(--c-fg); color: var(--c-bg); transition: background-color 0.4s var(--ease); }
.prz-btn.is-line.is-hover .prz-btn-box { background: var(--brand); color: #fff; }

/* ---------- desktop (1440 design) ---------- */
.prz-d { --u: calc(100vw / 1440); --pad: calc(52 * var(--u)); } /* same side gap as Services */
.prz-d .prz-top { padding: calc(120 * var(--u)) var(--pad) calc(20 * var(--u)); }
.prz-d .prz-track { position: relative; z-index: 2; height: 260vh; }
.prz-d .prz-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--paper); overflow: hidden; } /* cards waiting off-screen never widen the page */
.prz-d .prz-meta { flex: none; padding: calc(84 * var(--u)) var(--pad) calc(48 * var(--u)); }
.prz-d .prz-heading { font-size: calc(38 * var(--u)); line-height: 1.15; }
.prz-d .prz-intro { margin-top: calc(14 * var(--u)); max-width: calc(560 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prz-d .prz-row {
  flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr calc(450 * var(--u));
  gap: calc(20 * var(--u)); padding: 0 var(--pad) calc(24 * var(--u));
}
.prz-d .prz-card-in { padding: calc(36 * var(--u)); } /* same gap top and bottom */
.prz-d .prz-card-title { font-size: calc(30 * var(--u)); line-height: 1.2; }
.prz-d .prz-card-text { margin-top: calc(10 * var(--u)); max-width: calc(470 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.45; }
.prz-d .prz-tab { height: calc(56 * var(--u)); padding: 0 calc(24 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-tab.is-on { padding: 0 calc(40 * var(--u)); }
.prz-d .prz-plan .prz-rule { margin-top: calc(28 * var(--u)); }
.prz-d .prz-inc { margin-top: calc(24 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-items { margin-top: calc(16 * var(--u)); padding-bottom: calc(28 * var(--u)); column-gap: calc(28 * var(--u)); row-gap: calc(14 * var(--u)); }
.prz-d .prz-items li { gap: calc(12 * var(--u)); font-size: max(13px, calc(18 * var(--u))); line-height: 1.35; }
.prz-d .prz-check { font-size: calc(20 * var(--u)); }
.prz-d .prz-strip { margin: auto calc(-20 * var(--u)) 0; padding: calc(20 * var(--u)) calc(20 * var(--u)) calc(20 * var(--u)) calc(24 * var(--u)); }
.prz-d .prz-price { gap: calc(6 * var(--u)); }
.prz-d .prz-cur { font-size: calc(26 * var(--u)); }
.prz-d .prz-digits { font-size: calc(46 * var(--u)); line-height: 1.4; }
.prz-d .prz-unit { margin-left: calc(6 * var(--u)); font-size: max(13px, calc(19 * var(--u))); }
.prz-d .prz-btn { height: calc(56 * var(--u)); min-height: 40px; }
.prz-d .prz-btn-label { padding: 0 calc(36 * var(--u)); font-size: max(13px, calc(16 * var(--u))); }
.prz-d .prz-btn-box { width: calc(56 * var(--u)); min-width: 40px; font-size: calc(20 * var(--u)); }
.prz-d .prz-avatar { width: calc(80 * var(--u)); height: calc(80 * var(--u)); }
.prz-d .prz-spots { gap: calc(8 * var(--u)); padding-top: calc(28 * var(--u)); font-size: max(12px, calc(16 * var(--u))); }
.prz-d .prz-call-title { margin-top: calc(34 * var(--u)); }
.prz-d .prz-call .prz-card-text { max-width: calc(380 * var(--u)); }
.prz-d .prz-call-cta { margin-top: calc(28 * var(--u)); padding-bottom: calc(28 * var(--u)); } /* smallest gap above the email row */
.prz-d .prz-mail { margin: auto calc(-20 * var(--u)) 0; padding: calc(20 * var(--u)); gap: calc(18 * var(--u)); }
.prz-d .prz-mail-ic { width: calc(64 * var(--u)); height: calc(64 * var(--u)); font-size: calc(26 * var(--u)); }
.prz-d .prz-mail-label { font-size: max(12px, calc(15 * var(--u))); }
.prz-d .prz-mail-addr { margin-top: calc(4 * var(--u)); font-size: max(13px, calc(18 * var(--u))); }
.prz-d .prz-copy { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(20 * var(--u)); }

/* ---------- mobile ---------- */
.prz-m { --pad: 20px; }
.prz-m .prz-top { padding: 64px 20px 8px; }
.prz-m .prz-meta { flex-direction: column; align-items: stretch; gap: 24px; padding: 24px 20px 32px; }
.prz-m .prz-heading { font-size: 26px; line-height: 1.15; }
.prz-m .prz-intro { margin-top: 10px; font-size: 15px; line-height: 1.5; }
.prz-m .prz-list { display: flex; flex-direction: column; gap: 16px; padding: 0 20px 56px; overflow: hidden; }
.prz-m .prz-card { --dk: 0; }
.prz-m .prz-mwrap > .prz-card { transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s var(--ease), --dk 0.9s var(--ease); }
.prz-m .prz-mwrap.is-in .prz-card { --dk: 1; }
.prz-m .prz-card-in { padding: 24px 20px; }
.prz-m .prz-plan-top { flex-direction: column; gap: 20px; }
.prz-m .prz-card-title { font-size: 22px; line-height: 1.25; }
.prz-m .prz-card-text { margin-top: 8px; font-size: 15px; line-height: 1.5; }
.prz-m .prz-tab { height: 44px; padding: 0 18px; font-size: 14px; }
.prz-m .prz-plan .prz-rule { margin-top: 22px; }
.prz-m .prz-inc { margin-top: 20px; font-size: 14px; }
.prz-m .prz-items { margin-top: 14px; padding-bottom: 24px; grid-template-columns: 1fr; row-gap: 12px; }
.prz-m .prz-items li { gap: 10px; font-size: 15px; line-height: 1.4; }
.prz-m .prz-check { font-size: 18px; }
.prz-m .prz-strip { margin: auto -12px 0; padding: 16px 12px; flex-direction: column; align-items: stretch; gap: 14px; }
.prz-m .prz-price { gap: 4px; }
.prz-m .prz-cur { font-size: 20px; }
.prz-m .prz-digits { font-size: 34px; line-height: 1.4; }
.prz-m .prz-unit { margin-left: 4px; font-size: 15px; }
.prz-m .prz-btn { height: 50px; }
.prz-m .prz-btn-label { flex: 1; padding: 0 22px; font-size: 15px; }
.prz-m .prz-btn-box { width: 50px; font-size: 18px; }
.prz-m .prz-avatar { width: 64px; height: 64px; }
.prz-m .prz-spots { gap: 8px; padding-top: 20px; font-size: 13px; }
.prz-m .prz-call-title { margin-top: 24px; }
.prz-m .prz-call-cta { margin-top: 22px; padding-bottom: 24px; }
.prz-m .prz-mail { margin: auto -12px 0; padding: 14px 12px; gap: 12px; }
.prz-m .prz-mail-ic { width: 48px; height: 48px; font-size: 20px; }
.prz-m .prz-mail-label { font-size: 13px; }
.prz-m .prz-mail-addr { margin-top: 2px; font-size: 15px; }
.prz-m .prz-copy { width: 34px; height: 34px; font-size: 18px; }

/* ---------- tablet, portrait: the cards keep a sensible height instead of filling the tall screen ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .prz-d .prz-row { flex: none; height: min(640px, 58vh); }
  .prz-d .prz-stage { justify-content: center; }
  .prz-d .prz-meta { padding-top: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .prz-word, .prz-hl, .prz-intro { transition: none !important; transform: none !important; opacity: 1 !important; filter: none !important; }
  .prz-tc, .prz-digit, .prz-unit, .prz-live::after { animation: none !important; }
}
`;
export default function Section09_Services() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_I = (0, a.useRef)(null),
    [Comp_O, Comp_L] = (0, a.useState)(0),
    [Comp_C, Comp_D] = (0, a.useState)(!1),
    [Comp_P, Comp_H] = (0, a.useState)(null),
    [j, z] = (0, a.useState)(!1),
    k = (0, a.useRef)(0);
  (0, a.useEffect)(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = 0,
      a = 0,
      r = 0,
      Comp_O = () => {
        let t = e.getBoundingClientRect(),
          r = Math.max(1, e.offsetHeight - window.innerHeight);
        a = s(-t.top / r);
      },
      Comp_L = () => {
        t = requestAnimationFrame(Comp_L), r += (a - r) * .14, 5e-4 > Math.abs(a - r) && (r = a);
        let Comp_I = r,
          s = n(Comp_I, .05, .2) - n(Comp_I, .52, .66),
          Comp_O = n(Comp_I, .52, .66);
        e.style.setProperty("--d0", s.toFixed(4)), e.style.setProperty("--d1", Comp_O.toFixed(4));
      };
    return Comp_O(), window.addEventListener("scroll", Comp_O, {
      passive: !0
    }), window.addEventListener("resize", Comp_O), t = requestAnimationFrame(Comp_L), () => {
      window.removeEventListener("scroll", Comp_O), window.removeEventListener("resize", Comp_O), cancelAnimationFrame(t);
    };
  }, [Comp_I]), (0, a.useEffect)(() => () => window.clearTimeout(k.current), []);
  let N = {
      typed: Comp_C,
      mode: Comp_O,
      setMode: e => {
        Comp_D(!0), Comp_L(e);
      },
      hover: Comp_P,
      setHover: Comp_H,
      copied: j,
      copy: () => {
        let e = r.call.email,
          t = () => {
            z(!0), window.clearTimeout(k.current), k.current = window.setTimeout(() => z(!1), 1600);
          };
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(t, t) : t();
      }
    },
    E = e => <Comp_M sh={N} ghost={e} />,
    M = e => <Comp_F sh={N} ghost={e} />;
  return <section id="pricing" className={`prz ${e ? "prz-d" : "prz-m"}`}>{<style>{y + w}</style>}{<Comp_U />}{e ? <div ref={Comp_I} className="prz-track">{<div className="prz-stage">{<Comp_G />}{<Comp_X>{<Comp_V className="prz-plan" style={{
            "--dk": "var(--d0, 0)"
          }} render={E} />}{<Comp_V className="prz-call" style={{
            "--dk": "var(--d1, 0)"
          }} render={M} />}</Comp_X>}</div>}</div> : <React.Fragment>{<Comp_G />}{<div className="prz-list">{<Comp_B>{<Comp_V className="prz-plan" render={E} />}</Comp_B>}{<Comp_B>{<Comp_V className="prz-call" render={M} />}</Comp_B>}</div>}</React.Fragment>}</section>;
}
```

### File 10 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section10_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 900) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    eyebrow: "Let's find your next home",
    lines: ["Ready to Find", "Your [[Dream Home?]]", "Let's Make", "It Happen", "Get Expert", "Guidance Today"],
    portrait: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    portraitAlt: "Anderson, real estate agent",
    photos: [{
      src: r("photo-1613490493576-7fde63acd811"),
      alt: "Modern villa with a pool"
    }, {
      src: r("photo-1600210492486-724fe5c67fb0"),
      alt: "Bright living room with lake view"
    }, {
      src: r("photo-1600596542815-ffad4c1539a9"),
      alt: "Contemporary home at sunset"
    }, {
      src: r("photo-1600607687920-4e2a09cf159d"),
      alt: "Terrace overlooking the sea"
    }],
    cta: {
      avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
      title: "Discuss your real estate goals",
      subtitle: "Speak with Anderson",
      href: "#contact"
    }
  };
function Comp_S(e = .2) {
  let t = (0, a.useRef)(null),
    [r, i] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_N({
  text: e
}) {
  let a = e.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return <React.Fragment>{a.map((e, a) => e.startsWith("[[") ? <span className="cta-brand">{e.slice(2, -2)}</span> : <span>{e}</span>)}</React.Fragment>;
}
function Comp_O({
  diag: e
}) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{e ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_L() {
  let [e, a] = Comp_S(.5);
  return <p ref={e} className={`cta-eyebrow ${a ? "is-in" : ""}`}>{<span className="cta-eyebrow-line" aria-hidden={!0} />}{<span className="cta-eyebrow-t">{i.eyebrow}</span>}{<span className="cta-eyebrow-line is-r" aria-hidden={!0} />}</p>;
}
function Comp_C() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden={!0}>{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
}
function Comp_D() {
  let e = i.cta;
  return <a href={e.href} className="cta-pill">{<span className="cta-pill-who">{<img src={e.avatar} alt="" className="cta-pill-avatar" />}{<span className="cta-pill-plus" aria-hidden={!0}>+</span>}{<span className="cta-pill-phone" aria-hidden={!0}>{<Comp_C />}</span>}</span>}{<span className="cta-pill-text">{<span className="cta-pill-title">{e.title}</span>}{<span className="cta-pill-sub">{e.subtitle}</span>}</span>}{<span className="cta-pill-go" aria-hidden={!0}>{<Comp_O />}</span>}</a>;
}
function Comp_P({
  isDesktop: e
}) {
  let [a, r] = Comp_S(.25),
    Comp_N = [...i.photos, ...i.photos];
  return <div ref={a} className={`cta-photos ${r ? "is-in" : ""} ${e ? "" : "is-m"}`}>{<div className="cta-marquee">{<div className={`cta-run ${r ? "is-running" : ""}`}>{[0, 1].map(e => Comp_N.map((a, r) => <figure className="cta-ph" aria-hidden={1 === e || r >= i.photos.length}>{<img src={a.src} alt={0 === e && r < i.photos.length ? a.alt : ""} />}</figure>))}</div>}</div>}{<div className="cta-card">{<img className="cta-portrait" src={i.portrait} alt={i.portraitAlt} />}{<Comp_D />}</div>}</div>;
}
let h = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600;700&display=swap");
`,
  m = `
.cta {
  --brand: #FA6E43;
  --paper: #F7F6F3;
  --ink: #121212;
  --muted: rgba(18, 18, 18, 0.62);
  --hair: #D9D7D2;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --glide: cubic-bezier(0.22, 1, 0.36, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 3;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
  overflow: clip; /* clip (not hidden) so the sticky stage still pins */
}
.cta *, .cta *::before, .cta *::after { box-sizing: border-box; }
.cta h2, .cta p, .cta figure { margin: 0; }
.cta-brand { color: var(--brand); }

/* ---------- pinned stage + drum ---------- */
.cta-track { position: relative; }
.cta-stage { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; }
/* desktop: 48px top and bottom, the photo row sits at the bottom and the gap above it grows / shrinks with the screen height */
.cta-d .cta-stage { justify-content: flex-start; padding: 48px 0; }
.cta-d .cta-photos { margin-top: auto; }

.cta-eyebrow { display: flex; align-items: center; justify-content: center; text-transform: uppercase; font-weight: 500; letter-spacing: 0.24em; color: var(--ink); }
.cta-eyebrow-t { opacity: 0; transform: translateY(14px); transition: opacity 0.8s var(--ease) 0.2s, transform 0.8s var(--ease) 0.2s; }
.cta-eyebrow-line { display: block; height: 1px; background: rgba(18, 18, 18, 0.35); transform: scaleX(0); transform-origin: right; transition: transform 1.1s var(--ease); }
.cta-eyebrow-line.is-r { transform-origin: left; }
.cta-eyebrow.is-in .cta-eyebrow-t { opacity: 1; transform: none; }
.cta-eyebrow.is-in .cta-eyebrow-line { transform: none; }

.cta-heading { width: 100%; font-weight: 400; }
.cta-drum {
  position: relative; width: 100%; height: calc(2 * var(--r, 200px) + 0.6em); overflow: hidden; /* a little room past the edges so the flattening lines are not cut */
  font-family: var(--heading); font-weight: 400; color: var(--ink);
  perspective: calc(var(--r, 200px) * 24); /* almost flat projection, like the reference */
}
.cta-line { text-transform: lowercase; } /* small letters */
.cta-line {
  position: absolute; left: 50%; top: 50%; display: block; white-space: nowrap; line-height: 1.2;
  backface-visibility: visible; will-change: transform, opacity;
  transform: translate(-50%, -50%) rotateX(-90deg) translateZ(var(--r, 200px)); opacity: 0;
}

/* ---------- photo row ---------- */
.cta-photos { position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; } /* photos off-screen never widen the page */
/* the running strip sits behind the card and fades into the page at both edges */
.cta-marquee {
  position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  opacity: 0; transition: opacity 1.2s var(--ease) 0.2s;
}
.cta-photos.is-in .cta-marquee { opacity: 1; }
.cta-run { display: flex; width: max-content; animation: ctaRun var(--run, 40s) linear infinite; animation-play-state: paused; will-change: transform; }
.cta-run.is-running { animation-play-state: running; }
@keyframes ctaRun { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.cta-ph { position: relative; flex: none; overflow: hidden; background: #E6E3DD; margin: 0; }
.cta-ph img, .cta-portrait { display: block; width: 100%; height: 100%; object-fit: cover; }

.cta-card {
  position: relative; z-index: 2; flex: none; background: #fff; border: 1px solid var(--hair);
  box-shadow: 0 30px 80px -30px rgba(18, 18, 18, 0.35);
  opacity: 0; transform: translateY(80px) scale(0.94); transition: transform 1.4s var(--glide), opacity 1s var(--ease);
}
.cta-photos.is-in .cta-card { opacity: 1; transform: none; }
.cta-portrait { background: #E6E3DD; }

/* pill button (same as the About contact card) */
.cta-pill {
  position: absolute; z-index: 3; left: 0; right: 0; margin: 0 auto; width: max-content; display: flex; align-items: center;
  background: #fff; color: var(--ink); text-decoration: none; border-radius: 999px;
  box-shadow: 0 10px 30px rgba(18, 18, 18, 0.12); transition: box-shadow 0.4s var(--ease);
}
.cta-pill:hover { box-shadow: 0 14px 36px rgba(18, 18, 18, 0.18); }
.cta-pill:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
.cta-pill-who { position: relative; flex: none; display: block; transition: width 0.6s var(--ease); }
.cta-pill-avatar { position: relative; z-index: 2; display: block; border-radius: 50%; object-fit: cover; background: #E4E1DB; }
.cta-pill-plus, .cta-pill-phone { position: absolute; top: 0; z-index: 1; transition: transform 0.6s var(--ease), opacity 0.4s var(--ease); }
.cta-pill-plus { display: grid; place-items: center; color: var(--muted); font-weight: 500; opacity: 0; }
.cta-pill-phone { display: grid; place-items: center; border-radius: 50%; background: var(--ink); color: #fff; }
.cta-pill-phone svg { transform-origin: 50% 50%; }
.cta-pill:hover .cta-pill-plus { opacity: 1; transform: none; }
.cta-pill:hover .cta-pill-phone { transform: none; }
.cta-pill:hover .cta-pill-phone svg { animation: ctaRing 1.4s ease-in-out 0.3s infinite; }
@keyframes ctaRing { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
.cta-pill-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.cta-pill-title { font-weight: 500; white-space: nowrap; }
.cta-pill-sub { color: var(--muted); white-space: nowrap; }
.cta-pill-go { flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--brand); color: #fff; transition: transform 0.5s var(--ease); }
.cta-pill:hover .cta-pill-go { transform: rotate(-45deg); }

/* ---------- desktop (1440 design) ---------- */
.cta-d { --u: calc(100vw / 1440); }
.cta-d .cta-track { height: 480vh; } /* pinned for about 3.8 screens, like the reference */
.cta-d .cta-eyebrow { gap: calc(28 * var(--u)); font-size: max(11px, calc(15 * var(--u))); margin-bottom: calc(36 * var(--u)); } /* room for lines turning over the top edge */
.cta-d .cta-eyebrow-line { width: calc(110 * var(--u)); }
.cta-d .cta-drum { font-size: min(calc(46 * var(--u)), 5.3vh); } /* also shrinks on short screens */
.cta-d .cta-photos { width: 100%; padding: calc(24 * var(--u)) 0 0; flex: none; }
.cta-d .cta-run { --run: 45s; gap: calc(10 * var(--u)); padding-right: calc(10 * var(--u)); }
.cta-d .cta-ph { width: calc(190 * var(--u)); height: calc(190 * var(--u)); }
.cta-d .cta-card { width: min(calc(320 * var(--u)), 30vh); height: min(calc(340 * var(--u)), 32vh); padding: calc(4 * var(--u)); } /* shrinks on short screens so the CTA still fits */
.cta-d .cta-pill { bottom: calc(14 * var(--u)); height: calc(52 * var(--u)); padding: 0 calc(6 * var(--u)); gap: calc(10 * var(--u)); }
/* avatar 40 + gap 4 + plus 10 + gap 4 + phone 40 */
.cta-d .cta-pill-avatar, .cta-d .cta-pill-who { width: calc(40 * var(--u)); height: calc(40 * var(--u)); }
.cta-d .cta-pill:hover .cta-pill-who { width: calc(98 * var(--u)); }
.cta-d .cta-pill-plus { left: calc(44 * var(--u)); width: calc(10 * var(--u)); height: calc(40 * var(--u)); font-size: calc(14 * var(--u)); transform: translateX(calc(-29 * var(--u))) scale(0.6); }
.cta-d .cta-pill-phone { left: calc(58 * var(--u)); width: calc(40 * var(--u)); height: calc(40 * var(--u)); font-size: calc(18 * var(--u)); transform: translateX(calc(-58 * var(--u))) scale(0.6); }
.cta-d .cta-pill-title { font-size: max(11px, calc(12.5 * var(--u))); line-height: 1.3; }
.cta-d .cta-pill-sub { font-size: max(10px, calc(10.5 * var(--u))); line-height: 1.3; }
.cta-d .cta-pill-go { width: calc(36 * var(--u)); height: calc(36 * var(--u)); font-size: calc(18 * var(--u)); }

/* ---------- mobile ---------- */
.cta-m .cta-track { height: 440vh; }
.cta-m .cta-stage { height: 100svh; }
.cta-m .cta-eyebrow { gap: 14px; font-size: 11px; letter-spacing: 0.2em; margin-bottom: 28px; }
.cta-m .cta-eyebrow-line { width: 40px; }
.cta-m .cta-drum { font-size: calc((100vw - 40px) / 19); }
.cta-m .cta-photos { width: 100%; padding: 16px 0 0; }
.cta-m .cta-run { --run: 32s; gap: 8px; padding-right: 8px; }
.cta-m .cta-ph { width: 26vw; height: 30vw; }
.cta-m .cta-card { width: 62vw; height: 70vw; padding: 3px; }
.cta-m .cta-pill { bottom: 10px; height: 50px; padding: 0 6px; gap: 8px; }
.cta-m .cta-pill-avatar, .cta-m .cta-pill-who { width: 38px; height: 38px; }
.cta-m .cta-pill-plus, .cta-m .cta-pill-phone { display: none; }
.cta-m .cta-pill-title { font-size: 12px; line-height: 1.3; }
.cta-m .cta-pill-sub { font-size: 10.5px; line-height: 1.3; }
.cta-m .cta-pill-go { width: 34px; height: 34px; font-size: 16px; }

/* ---------- tablet, portrait: bigger heading and photo row to fill the tall screen ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .cta-d .cta-drum { font-size: calc(78 * var(--u)); }
  .cta-d .cta-ph { width: 170px; height: 170px; }
  .cta-d .cta-card { width: 300px; height: 340px; }
}

@media (prefers-reduced-motion: reduce) {
  .cta-eyebrow-t, .cta-eyebrow-line, .cta-marquee, .cta-card { transition: none !important; opacity: 1 !important; transform: none !important; }
  .cta-run { animation: none !important; }
}
`;
export default function Section10_About() {
  var e;
  let r = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    Comp_S = (0, a.useRef)(null),
    Comp_O = (0, a.useRef)(null);
  return e = i.lines.length, (0, a.useEffect)(() => {
    let t = Comp_S.current,
      a = Comp_O.current;
    if (!t || !a) return;
    let r = Array.from(a.querySelectorAll(".cta-line")),
      i = 0,
      Comp_N = 0,
      Comp_L = 0,
      Comp_C = 200,
      Comp_D = +e + 1.9,
      Comp_P = !0,
      h = () => {
        Comp_C = 2 * (parseFloat(getComputedStyle(a).fontSize) || 80) / (30 * Math.PI / 180), a.style.setProperty("--r", `${Comp_C}px`);
      },
      m = () => {
        let e = t.getBoundingClientRect(),
          a = Math.max(1, t.offsetHeight - window.innerHeight);
        Comp_N = Math.min(1, Math.max(-.12, -e.top / a));
      },
      f = () => {
        i = requestAnimationFrame(f);
        let e = Comp_P ? Comp_N : Comp_L + (Comp_N - Comp_L) * .12;
        if (!Comp_P && 2e-4 > Math.abs(e - Comp_L)) return;
        Comp_P = !1;
        let t = -1.8 + (Comp_D - -1.8) * (Comp_L = 3e-4 > Math.abs(Comp_N - e) ? Comp_N : e);
        r.forEach((e, a) => {
          let r = (t - a) * 30,
            i = Math.abs(r),
            Comp_S = Math.sin(Math.min(i, 90) * Math.PI / 180);
          e.style.transform = `translate(-50%, -50%) rotateX(${r.toFixed(2)}deg) translateZ(${Comp_C.toFixed(1)}px) scaleX(${(1 + .22 * Comp_S * Comp_S).toFixed(3)})`, e.style.visibility = i >= 175 ? "hidden" : "visible", e.style.opacity = i > 90 ? "0.07" : "1";
        });
      };
    h(), m();
    let v = () => {
      h(), m(), Comp_P = !0;
    };
    return window.addEventListener("scroll", m, {
      passive: !0
    }), window.addEventListener("resize", v), i = requestAnimationFrame(f), () => {
      window.removeEventListener("scroll", m), window.removeEventListener("resize", v), cancelAnimationFrame(i);
    };
  }, [Comp_S, Comp_O, e]), <section id="cta" className={`cta ${r ? "cta-d" : "cta-m"}`}>{<style>{h + m}</style>}{<div ref={Comp_S} className="cta-track">{<div className="cta-stage">{<Comp_L />}{<div className="cta-heading" role="heading" aria-level={2} aria-label={i.lines.map(e => e.replace(/\[\[|\]\]/g, "")).join(" ")}>{<div ref={Comp_O} className="cta-drum" aria-hidden={!0}>{Array.from({
              length: 1
            }, () => i.lines).flat().map((e, a) => <span className="cta-line">{<Comp_N text={e} />}</span>)}</div>}</div>}{<Comp_P isDesktop={r} />}</div>}</div>}</section>;
}
```

### File 11 of 11: /components/templates/real-estate-agent-personal-website-anderson/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = {
  newsletter: {
    title: "Stay connected",
    text: "Join our newsletter for exclusive property listings, market insights, and real estate tips—straight to your inbox.",
    placeholder: "Enter your email address*",
    thanks: "Thanks! You're on the list."
  },
  linksTitle: "Main links",
  links: [[{
    label: "Home",
    href: "#top"
  }, {
    label: "About Me",
    href: "#about"
  }, {
    label: "Properties",
    href: "#work"
  }, {
    label: "Services",
    href: "#services"
  }, {
    label: "Pricing",
    href: "#pricing"
  }], [{
    label: "Reviews",
    href: "#reviews"
  }, {
    label: "Contact Us",
    href: "#contact"
  }]],
  contactTitle: "Get in touch",
  phone: "+1 (415) 555-0167",
  email: "anderson@realestate.com",
  officeTitle: "Office",
  address: ["1238 Echo Ridge Blvd, Suite 400", "San Francisco, CA 94103, United States"],
  copyright: "© 2026 Anderson. All rights reserved.",
  credit: {
    label: "Powered by Jiro.build",
    href: "https://jiro.build"
  },
  socials: [{
    name: "Facebook",
    href: "#",
    icon: "fb"
  }, {
    name: "X",
    href: "#",
    icon: "x"
  }, {
    name: "Instagram",
    href: "#",
    icon: "ig"
  }, {
    name: "LinkedIn",
    href: "#",
    icon: "in"
  }],
  bigName: "ANDERSON"
};
function Comp_I(e = .2) {
  let t = (0, a.useRef)(null),
    [r, Comp_S] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
    let a = t.current;
    if (!a) return;
    let r = new IntersectionObserver(([e]) => Comp_S(e.isIntersecting), {
      threshold: e
    });
    return r.observe(a), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_S() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{<path d="M5 12h14M13 6l6 6-6 6" />}</svg>;
}
function Comp_N({
  name: e
}) {
  let a = {
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em",
    "aria-hidden": !0
  };
  switch (e) {
    case "phone":
      return <svg {...a} fill="currentColor">{<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />}</svg>;
    case "mail":
      return <svg {...a} fill="currentColor">{<path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.1L2 6.4V6a1 1 0 0 1 1-1zm-1 3.7 10 6.1 10-6.1V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />}</svg>;
    case "pin":
      return <svg {...a} fill="currentColor">{<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" fillRule="evenodd" />}</svg>;
    case "fb":
      return <svg {...a} fill="currentColor">{<path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z" />}</svg>;
    case "x":
      return <svg {...a} fill="currentColor">{<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />}</svg>;
    case "ig":
      return <svg {...a} fill="none" stroke="currentColor" strokeWidth="2">{<rect x="3" y="3" width="18" height="18" rx="5" />}{<circle cx="12" cy="12" r="4" />}{<circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />}</svg>;
    default:
      return <svg {...a} fill="currentColor">{<path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1.8 7.4V18h2.6v-7.6zm1.3-3.9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10 10.4V18h2.6v-4c0-1.1.2-2.1 1.5-2.1s1.3 1.2 1.3 2.2V18H18v-4.4c0-2.2-.5-3.9-3-3.9-1.2 0-2 .6-2.4 1.3v-1.1z" />}</svg>;
  }
}
function Comp_O({
  label: e,
  href: a
}) {
  return <a href={a} className="ftr-link">{<span className="ftr-link-a">{e}</span>}{<span className="ftr-link-b" aria-hidden={!0}>{e}</span>}</a>;
}
function Comp_L() {
  let e = r.newsletter,
    [Comp_I, Comp_N] = (0, a.useState)(!1);
  return <div className="ftr-col ftr-news" style={{
    "--k": 0
  }}>{<h2 className="ftr-title" aria-label={e.title}>{Array.from(e.title).map((e, a) => <span className="ftr-tl" style={{
        "--i": a
      }} aria-hidden={!0}>{" " === e ? " " : e}</span>)}</h2>}{<p className="ftr-text">{e.text}</p>}{Comp_I ? <p className="ftr-thanks" role="status">{e.thanks}</p> : <form className="ftr-form" onSubmit={e => {
      e.preventDefault(), e.currentTarget.checkValidity() && Comp_N(!0);
    }}>{<input className="ftr-input" type="email" required={!0} placeholder={e.placeholder} aria-label="Email address" />}{<button className="ftr-send" type="submit" aria-label="Subscribe">{<span className="ftr-send-a">{<Comp_S />}</span>}{<span className="ftr-send-b">{<Comp_S />}</span>}</button>}</form>}</div>;
}
function Comp_C({
  play: e
}) {
  let a = r.bigName;
  return <p className={`ftr-big ${e ? "is-in" : ""}`} aria-label={a}>{<span className="ftr-big-run" aria-hidden={!0}>{Array.from(a).map((e, a) => <span className={`ftr-bl ${a % 2 ? "from-bottom" : "from-top"}`} style={{
        "--i": a
      }}>{<span className="ftr-bl-in">{e}</span>}</span>)}</span>}</p>;
}
let d = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  p = `
.ftr-wrap {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --fg: #F7F6F3;
  --muted: rgba(247, 246, 243, 0.58);
  --rule: rgba(247, 246, 243, 0.14);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 1;
  background: var(--dark);
}
.ftr { box-sizing: border-box; background: var(--dark); color: var(--fg); font-family: var(--body); -webkit-font-smoothing: antialiased; overflow: hidden; }
.ftr *, .ftr *::before, .ftr *::after { box-sizing: border-box; }
.ftr h2, .ftr p, .ftr ul { margin: 0; padding: 0; }
.ftr ul { list-style: none; }
.ftr a { color: inherit; text-decoration: none; }

/* ---------- top row ---------- */
.ftr-top { display: grid; align-items: start; }
.ftr-div { display: block; width: 1px; align-self: stretch; background: var(--rule); transform: scaleY(0); transform-origin: top; transition: transform 1.2s var(--ease) 0.2s; }
.ftr-top.is-in .ftr-div { transform: none; }
.ftr-col > * { opacity: 0; transform: translateY(24px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); transition-delay: calc(0.15s + var(--k) * 0.12s); }
.ftr-col > .ftr-title { opacity: 1; transform: none; }
.ftr-top.is-in .ftr-col > * { opacity: 1; transform: none; }

.ftr-title { font-weight: 600; letter-spacing: -0.03em; white-space: nowrap; }
.ftr-tl { display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(10px); transition: opacity 0.7s var(--ease), filter 0.7s var(--ease), transform 0.7s var(--ease); transition-delay: calc(0.1s + var(--i) * 0.035s); }
.ftr-top.is-in .ftr-tl { opacity: 1; filter: blur(0); transform: none; }
.ftr-text { color: var(--muted); }

.ftr-form { display: flex; }
.ftr-input {
  flex: 1; min-width: 0; font: inherit; color: var(--fg); background: #141414; border: 1px solid rgba(247, 246, 243, 0.22); border-right: 0;
  outline: none; transition: border-color 0.3s var(--ease);
}
.ftr-input::placeholder { color: var(--muted); }
.ftr-input:focus { border-color: var(--brand); }
.ftr-send { position: relative; flex: none; overflow: hidden; border: 0; padding: 0; cursor: pointer; background: var(--brand); color: #fff; }
.ftr-send > span { position: absolute; inset: 0; display: grid; place-items: center; transition: transform 0.6s var(--ease); }
.ftr-send-b { transform: translateX(-120%); }
.ftr-send:hover .ftr-send-a { transform: translateX(120%); }
.ftr-send:hover .ftr-send-b { transform: none; }
.ftr-send:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
.ftr-thanks { color: var(--brand); font-weight: 500; }

.ftr-label { color: var(--muted); }
.ftr-link-cols { display: flex; }
.ftr-list { display: flex; flex-direction: column; }
.ftr-link { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
.ftr-link-a, .ftr-link-b { display: block; transition: transform 0.6s var(--ease); }
.ftr-link-b { position: absolute; left: 0; top: 100%; color: var(--brand); }
.ftr-link:hover .ftr-link-a, .ftr-link:hover .ftr-link-b { transform: translateY(-100%); }
.ftr-link:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }

.ftr-row { display: flex; align-items: flex-start; transition: color 0.3s var(--ease); }
a.ftr-row:hover { color: var(--brand); }
.ftr-ic { flex: none; display: grid; place-items: center; color: var(--brand); }

/* ---------- bottom row + big name ---------- */
.ftr-meta { display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; text-transform: uppercase; font-weight: 500; letter-spacing: 0.01em; }
.ftr-meta > * { opacity: 0; transform: translateY(16px); transition: opacity 0.8s var(--ease), transform 0.8s var(--ease); }
.ftr-bottom.is-in .ftr-meta > * { opacity: 1; transform: none; }
.ftr-bottom.is-in .ftr-meta > :nth-child(2) { transition-delay: 0.08s; }
.ftr-bottom.is-in .ftr-meta > :nth-child(3) { transition-delay: 0.16s; }
.ftr-credit { justify-self: end; transition: color 0.3s var(--ease); }
.ftr-credit:hover { color: var(--brand); }
.ftr-social { display: flex; align-items: center; align-self: center; }
.ftr-social li { display: flex; align-items: center; }
.ftr-social li + li::before { content: ""; display: block; width: 1px; background: rgba(247, 246, 243, 0.3); }
.ftr-social a { display: grid; place-items: center; transition: color 0.3s var(--ease), transform 0.4s var(--ease); }
.ftr-social a:hover { color: var(--brand); transform: translateY(-2px); }

/* big name: the word glides in from the right while each letter drops in from above or rises
   from below (they alternate) and fades in; everything goes back when the footer leaves */
.ftr-big { font-family: var(--heading); font-weight: 400; color: rgba(247, 246, 243, 0.4); /* white at 40% */ white-space: nowrap; text-align: center; overflow: visible; }
.ftr-big-run { display: inline-block; transform: translateX(85vw); transition: transform 1.9s cubic-bezier(0.19, 1, 0.22, 1); }
.ftr-bl { display: inline-block; opacity: 0; transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.75s ease-out; transition-delay: calc(var(--i) * 0.075s); }
.ftr-bl.from-top { transform: translateY(-44vh); }
.ftr-bl.from-bottom { transform: translateY(44vh); }
.ftr-big.is-in .ftr-big-run { transform: none; }
.ftr-big.is-in .ftr-bl { opacity: 1; transform: none; }
/* hover: a wave runs through the letters, left to right */
.ftr-bl-in { display: inline-block; }
.ftr-big:hover .ftr-bl-in { animation: ftrWave 0.9s cubic-bezier(0.37, 0, 0.63, 1) calc(var(--i) * 0.06s) both; }
@keyframes ftrWave { 0%, 100% { transform: none; } 35% { transform: translateY(-14%); } 70% { transform: translateY(4%); } }

/* ---------- desktop (1440 design): fixed behind the page, one full screen ---------- */
.ftr-d { --u: calc(100vw / 1440); height: 100vh; clip-path: inset(0); /* the fixed footer only shows inside this box */ }
.ftr-d .ftr {
  position: fixed; left: 0; right: 0; bottom: 0; height: 100vh;
  display: flex; flex-direction: column; justify-content: space-between; /* the gap between the rows is automatic */
  padding: calc(80 * var(--u)) calc(52 * var(--u)) 0; /* same side gap as Services */
}
.ftr-d .ftr-top { grid-template-columns: calc(420 * var(--u)) 1px calc(330 * var(--u)) 1px 1fr; column-gap: calc(48 * var(--u)); }
.ftr-d .ftr-div { min-height: calc(228 * var(--u)); }
.ftr-d .ftr-title { font-size: calc(37 * var(--u)); line-height: 1.15; }
.ftr-d .ftr-text { margin-top: calc(14 * var(--u)); max-width: calc(370 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.35; }
.ftr-d .ftr-form, .ftr-d .ftr-thanks { margin-top: calc(32 * var(--u)); }
.ftr-d .ftr-form { height: calc(55 * var(--u)); min-height: 44px; }
.ftr-d .ftr-input { padding: 0 calc(22 * var(--u)); font-size: max(13px, calc(16 * var(--u))); }
.ftr-d .ftr-send { width: calc(58 * var(--u)); min-width: 44px; font-size: calc(22 * var(--u)); }
.ftr-d .ftr-thanks { font-size: max(13px, calc(16 * var(--u))); }
.ftr-d .ftr-label { font-size: max(12px, calc(16 * var(--u))); line-height: 1.3; }
.ftr-d .ftr-link-cols { margin-top: calc(14 * var(--u)); gap: calc(90 * var(--u)); }
.ftr-d .ftr-list { gap: calc(12 * var(--u)); }
.ftr-d .ftr-link { font-size: max(13px, calc(16.5 * var(--u))); line-height: 1.3; }
.ftr-d .ftr-contact .ftr-list { margin-top: calc(14 * var(--u)); gap: calc(14 * var(--u)); }
.ftr-d .ftr-row { white-space: nowrap; gap: calc(18 * var(--u)); font-size: max(13px, calc(17 * var(--u))); line-height: 1.35; }
.ftr-d .ftr-ic { width: calc(20 * var(--u)); height: calc(23 * var(--u)); font-size: calc(20 * var(--u)); }
.ftr-d .ftr-office { margin-top: calc(48 * var(--u)); }
.ftr-d .ftr-contact .ftr-row.is-static { margin-top: calc(14 * var(--u)); }
.ftr-d .ftr-meta { font-size: max(10px, calc(12.5 * var(--u))); }
.ftr-d .ftr-social { gap: calc(16 * var(--u)); font-size: calc(19 * var(--u)); }
.ftr-d .ftr-social li { gap: calc(16 * var(--u)); }
.ftr-d .ftr-social li + li::before { height: calc(22 * var(--u)); }
/* "ANDERSON" in Boldonse is 6.35em wide: fill the width between the side gaps */
.ftr-d .ftr-big { margin: calc(4 * var(--u)) 0 0; font-size: calc(1336 * var(--u) / 6.4); line-height: 1.32; }

/* ---------- mobile ---------- */
.ftr-m .ftr { padding: 64px 20px 0; }
.ftr-m .ftr-top { grid-template-columns: 1fr; row-gap: 36px; }
.ftr-m .ftr-div { height: 1px; width: 100%; transform: scaleX(0); transform-origin: left; }
.ftr-m .ftr-top.is-in .ftr-div { transform: none; }
.ftr-m .ftr-title { font-size: 30px; line-height: 1.15; }
.ftr-m .ftr-text { margin-top: 12px; font-size: 15px; line-height: 1.45; }
.ftr-m .ftr-form, .ftr-m .ftr-thanks { margin-top: 24px; }
.ftr-m .ftr-form { height: 52px; }
.ftr-m .ftr-input { padding: 0 16px; font-size: 15px; }
.ftr-m .ftr-send { width: 54px; font-size: 20px; }
.ftr-m .ftr-label { font-size: 14px; }
.ftr-m .ftr-link-cols { margin-top: 12px; gap: 64px; }
.ftr-m .ftr-list { gap: 10px; }
.ftr-m .ftr-link { font-size: 16px; line-height: 1.35; }
.ftr-m .ftr-contact .ftr-list { margin-top: 12px; gap: 12px; }
.ftr-m .ftr-row { gap: 14px; font-size: 15px; line-height: 1.4; }
.ftr-m .ftr-ic { width: 18px; height: 21px; font-size: 18px; }
.ftr-m .ftr-office { margin-top: 28px; }
.ftr-m .ftr-contact .ftr-row.is-static { margin-top: 12px; }
.ftr-m .ftr-bottom { margin-top: 56px; }
.ftr-m .ftr-meta { grid-template-columns: 1fr; justify-items: center; row-gap: 14px; font-size: 11px; text-align: center; }
.ftr-m .ftr-social { order: -1; gap: 14px; font-size: 20px; }
.ftr-m .ftr-social li { gap: 14px; }
.ftr-m .ftr-social li + li::before { height: 20px; }
.ftr-m .ftr-credit { justify-self: center; }
.ftr-m .ftr-big { margin: 18px -6px 0; font-size: calc((100vw - 28px) / 6.35); line-height: 1.32; }

/* ---------- tablet, portrait: newsletter + links side by side, contact on its own row ---------- */
@media (min-width: 768px) and (max-width: 1199px) and (orientation: portrait) {
  .ftr-d .ftr-top { grid-template-columns: 1fr 1px 1fr; row-gap: 40px; column-gap: 32px; }
  .ftr-d .ftr-div:nth-of-type(2) { display: none; }
  .ftr-d .ftr-contact { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; column-gap: 32px; align-items: start; }
  .ftr-d .ftr-contact > .ftr-label:first-child { grid-column: 1; grid-row: 1; }
  .ftr-d .ftr-contact > .ftr-list { grid-column: 1; grid-row: 2; }
  .ftr-d .ftr-contact > .ftr-office { grid-column: 2; grid-row: 1; margin-top: 0; }
  .ftr-d .ftr-contact > .ftr-row.is-static { grid-column: 2; grid-row: 2; }
  .ftr-d .ftr-title { font-size: 32px; }
  .ftr-d .ftr-text, .ftr-d .ftr-link, .ftr-d .ftr-row { font-size: 15px; }
  .ftr-d .ftr-text { max-width: none; }
  .ftr-d .ftr-row { white-space: normal; }
}

@media (prefers-reduced-motion: reduce) {
  .ftr-bl-in { animation: none !important; }
  .ftr-div, .ftr-col > *, .ftr-tl, .ftr-meta > *, .ftr-big-run, .ftr-bl { transition: none !important; opacity: 1 !important; transform: none !important; filter: none !important; }
}
`;
export default function Section11_Footer() {
  let e = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = (0, a.useState)(e);
      return (0, a.useEffect)(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [Comp_S, h] = Comp_I(.25),
    [m, f] = Comp_I(.6);
  return <div ref={m} className={`ftr-wrap ${e ? "ftr-d" : "ftr-m"}`}>{<style>{d + p}</style>}{<footer id="contact" className="ftr">{<div ref={Comp_S} className={`ftr-top ${h ? "is-in" : ""}`}>{<Comp_L />}{<span className="ftr-div" aria-hidden={!0} />}{<nav className="ftr-col ftr-links" style={{
          "--k": 1
        }} aria-label="Footer">{<p className="ftr-label">{r.linksTitle}</p>}{<div className="ftr-link-cols">{r.links.map((e, a) => <ul className="ftr-list">{e.map(e => <li>{<Comp_O label={e.label} href={e.href} />}</li>)}</ul>)}</div>}</nav>}{<span className="ftr-div" aria-hidden={!0} />}{<div className="ftr-col ftr-contact" style={{
          "--k": 2
        }}>{<p className="ftr-label">{r.contactTitle}</p>}{<ul className="ftr-list">{<li>{<a className="ftr-row" href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{<span className="ftr-ic">{<Comp_N name="phone" />}</span>}{<span className="ftr-row-t">{r.phone}</span>}</a>}</li>}{<li>{<a className="ftr-row" href={`mailto:${r.email}`}>{<span className="ftr-ic">{<Comp_N name="mail" />}</span>}{<span className="ftr-row-t">{r.email}</span>}</a>}</li>}</ul>}{<p className="ftr-label ftr-office">{r.officeTitle}</p>}{<p className="ftr-row is-static">{<span className="ftr-ic">{<Comp_N name="pin" />}</span>}{<span className="ftr-row-t">{r.address[0]}{<br />}{r.address[1]}</span>}</p>}</div>}</div>}{<div className={`ftr-bottom ${f ? "is-in" : ""}`}>{<div className="ftr-meta">{<p className="ftr-copy">{r.copyright}</p>}{<ul className="ftr-social">{r.socials.map(e => <li>{<a href={e.href} aria-label={e.name}>{<Comp_N name={e.icon} />}</a>}</li>)}</ul>}{<a className="ftr-credit" href={r.credit.href} target="_blank" rel="noreferrer">{r.credit.label}</a>}</div>}{<Comp_C play={f} />}</div>}</footer>}</div>;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/real-estate-agent-personal-website-anderson/Section01_HeaderHero";
import Section02_About from "@/components/templates/real-estate-agent-personal-website-anderson/Section02_About";
import Section03_Services from "@/components/templates/real-estate-agent-personal-website-anderson/Section03_Services";
import Section04_Services from "@/components/templates/real-estate-agent-personal-website-anderson/Section04_Services";
import Section05_Testimonials from "@/components/templates/real-estate-agent-personal-website-anderson/Section05_Testimonials";
import Section06_Services from "@/components/templates/real-estate-agent-personal-website-anderson/Section06_Services";
import Section07_Works from "@/components/templates/real-estate-agent-personal-website-anderson/Section07_Works";
import Section08_Testimonials from "@/components/templates/real-estate-agent-personal-website-anderson/Section08_Testimonials";
import Section09_Services from "@/components/templates/real-estate-agent-personal-website-anderson/Section09_Services";
import Section10_About from "@/components/templates/real-estate-agent-personal-website-anderson/Section10_About";
import Section11_Footer from "@/components/templates/real-estate-agent-personal-website-anderson/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Services />
      <Section05_Testimonials />
      <Section06_Services />
      <Section07_Works />
      <Section08_Testimonials />
      <Section09_Services />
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