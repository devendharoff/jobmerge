// @ts-nocheck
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
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden={!0}>{<rect x="3" y="3" width="18" height="18" rx="5" />}{<circle cx="12" cy="12" r="4" />}{<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />}</svg>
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
  as: Comp_L = "section",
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