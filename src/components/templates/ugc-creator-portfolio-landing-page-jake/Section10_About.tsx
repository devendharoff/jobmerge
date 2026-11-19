// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "hello@jakemorrison.co",
  a = ["Under $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"];
function Comp_I({
  mobile: e = !1
}) {
  let [r, n] = useState(a[1]),
    [Comp_O, l] = useState(!1),
    Comp_C = async e => {
      e.preventDefault(), new FormData(e.currentTarget).set("budget", r), l(!0);
    },
    Comp_D = "w-full rounded-[16px] border-[1.5px] border-[#111111]/20 bg-[#FDF8F5] px-4 py-3.5 text-[16px] text-[#111111] outline-none transition-colors duration-300 placeholder:text-[#111111]/40 focus:border-[#FF5400]";
  return Comp_O ? <div className="flex h-full flex-col items-center justify-center rounded-[32px] bg-[#111111] p-10 text-center text-[#FDF8F5]">{<span className={`${h} text-[64px] font-[800] uppercase leading-[0.9] text-[#FF5400]`}>Brief received!</span>}{<p className="mt-4 max-w-[360px] text-[17px] leading-[1.45] text-[#FDF8F5]/80">Thank you — I’ll get back to you within 24 hours with ideas and a quote.</p>}{<button type="button" onClick={() => l(!1)} className="mt-8 text-[15px] font-medium underline underline-offset-4">Send another brief</button>}</div> : <form onSubmit={Comp_C} className={`flex h-full flex-col gap-4 rounded-[32px] bg-[#FDF8F5] shadow-[0_10px_0_#111111] ${e ? "p-5" : "p-10"}`}>{<div className={`${h} text-[40px] font-[800] uppercase leading-none`}>Send a brief</div>}{<div className={`grid gap-4 ${e ? "grid-cols-1" : "grid-cols-2"}`}>{<input name="name" required={!0} placeholder="Your name" className={Comp_D} />}{<input name="brand" placeholder="Brand / company" className={Comp_D} />}</div>}{<input name="email" type="email" required={!0} placeholder="Email address" className={Comp_D} />}{<div>{<div className="mb-2 text-[14px] font-semibold">Budget</div>}{<div className="flex flex-wrap gap-2">{a.map(e => <button type="button" onClick={() => n(e)} className={`rounded-full border-[1.5px] px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${r === e ? "border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111]/25 hover:border-[#111111]"}`}>{e}</button>)}</div>}</div>}{<textarea name="message" required={!0} rows={e ? 4 : 5} placeholder="Tell me about the product and what you need…" className={`${Comp_D} min-h-[140px] flex-1 resize-none`} />}{<div className="mt-auto">{<Comp_W label="Send brief" type="submit" variant="orange" />}</div>}</form>;
}
function Comp_O({
  mobile: e = !1
}) {
  let s = `flex items-center gap-3 font-medium ${e ? "text-[17px]" : "text-[20px]"}`;
  return <div className="flex flex-col gap-4">{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">@</span>}{<F href={`mailto:${n}`}>{n}</F>}</div>}{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">{<N className="h-5 w-5" />}</span>}{<F href="https://instagram.com/">Instagram @jake.ugc</F>}</div>}{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">{<Comp_K className="h-5 w-5" />}</span>}{<F href="https://tiktok.com/">TikTok @jake.ugc</F>}</div>}{<div className="mt-3">{<Comp_W label="Download media kit" href="#" variant="cream" />}</div>}</div>;
}
let l = [{
  text: "Want to",
  indent: 0
}, {
  text: "make",
  indent: 120
}, {
  text: "something",
  indent: 0
}, {
  text: "together?",
  indent: 80
}];
function Comp_C() {
  return <Comp_M height={1140} className="bg-[#F9E2E1]">{<Comp_V side="left" className="-z-10" />}{<Comp_V side="right" className="-z-10" />}{<h2 className={`${h} font-[800] uppercase leading-[0.84] text-[#FF5400]`} style={{
      ...Comp_X(80, 130, 780),
      fontSize: 150
    }}>{l.map((e, s) => <Comp_J key={s} delay={110 * s} style={{
        paddingLeft: e.indent
      }}>{e.text}</Comp_J>)}</h2>}{<Comp_B rotate={-6} delay={600} className="text-[24px]" style={Comp_X(480, 650)}>or just say hello!</Comp_B>}{<Comp_J delay={300} style={Comp_X(80, 770, 600)}>{<Comp_O />}</Comp_J>}{<Comp_J delay={200} style={Comp_X(900, 130, 620, 880)}>{<Comp_I />}</Comp_J>}</Comp_M>;
}
function Comp_D() {
  return <section className="isolate relative overflow-hidden bg-[#F9E2E1] px-5 py-20">{<Comp_V side="left" Comp_K={.42} className="-z-10" />}{<Comp_V side="right" Comp_K={.42} className="-z-10" />}{<h2 className={`${h} text-[clamp(58px,17vw,96px)] font-[800] uppercase leading-[0.86] text-[#FF5400]`}>{l.map((e, s) => <Comp_J key={s} delay={100 * s} style={{
        paddingLeft: e.indent / 3
      }}>{e.text}</Comp_J>)}</h2>}{<Comp_B rotate={-5} className="mt-4 text-[16px]">or just say hello!</Comp_B>}{<Comp_J className="mt-8">{<Comp_I mobile={!0} />}</Comp_J>}{<Comp_J className="mt-10">{<Comp_O mobile={!0} />}</Comp_J>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_U() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_G(e = .15) {
  let t = useRef(null),
    [r, n] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
      threshold: e
    });
    return r.observe(s), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_G(.15),
    Comp_O = Comp_P(),
    l = Comp_O || Comp_I,
    Comp_C = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!l,
    transform: l ? "none" : "translateY(64px) scale(0.96)",
    filter: l ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [Comp_C("opacity"), Comp_C("transform"), Comp_C("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_B({
  children: e,
  rotate: r = 0,
  tone: n = "dark",
  delay: a = 0,
  className: Comp_I = "",
  style: Comp_O
}) {
  let [l, Comp_C] = Comp_G(.2),
    Comp_D = Comp_P(),
    h = (e, t, s = 0, n = 0) => `translateY(${s}px) rotate(${r + n}deg) scale(${e}, ${t})`,
    Comp_U = e => e.animate([{
      transform: h(1, 1)
    }, {
      transform: h(1.12, .84, 4),
      offset: .18
    }, {
      transform: h(.9, 1.12, -26, -3),
      offset: .45
    }, {
      transform: h(1.14, .86, 2, 2),
      offset: .7
    }, {
      transform: h(.96, 1.05, -3),
      offset: .85
    }, {
      transform: h(1, 1)
    }], {
      duration: 900,
      easing: "ease-out"
    });
  return useEffect(() => {
    let e = l.current;
    if (!e || Comp_D) return;
    if (!Comp_C) {
      e.getAnimations().forEach(e => e.cancel()), e.style.opacity = "0";
      return;
    }
    e.style.opacity = "1";
    let t = e.animate([{
        transform: h(.3, .3, 70, -18),
        opacity: 0
      }, {
        transform: h(1.22, .78, -22, 4),
        opacity: 1,
        offset: .35
      }, {
        transform: h(.86, 1.16, 8, -2),
        offset: .55
      }, {
        transform: h(1.08, .92, -6),
        offset: .72
      }, {
        transform: h(.97, 1.03, 0),
        offset: .87
      }, {
        transform: h(1, 1),
        opacity: 1
      }], {
        duration: 1100,
        delay: a,
        easing: "ease-out",
        fill: "backwards"
      }),
      s = 0,
      r = () => {
        s = window.setTimeout(() => {
          Comp_U(e), r();
        }, 3800 + 2600 * Math.random());
      };
    t.onfinish = r;
    let n = () => Comp_U(e);
    return e.addEventListener("mouseenter", n), () => {
      window.clearTimeout(s), e.removeEventListener("mouseenter", n);
    };
  }, [Comp_C, Comp_D]), <span ref={l} className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${{
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]"
  }[n]} ${Comp_I}`} style={{
    ...Comp_O,
    opacity: +!!Comp_D,
    transform: h(1, 1),
    willChange: "transform"
  }}>{e}</span>;
}
function Comp_V({
  side: e,
  Comp_K: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    l = useRef(null),
    Comp_C = Comp_P(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = l.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - a) > .5 || Math.abs(e.h - t) > .5 ? {
            top: a,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return l.current && s.observe(l.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        l = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(Comp_I * Comp_F), l += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: l,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={l} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_W({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: Comp_I
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    l = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    Comp_C = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${Comp_O.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${l.dot} ${Comp_O.dot}`}>{<Comp_Y className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${l.pad} ${Comp_O.base} ${a}`;
  return Comp_I ? <button type={Comp_I} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function F({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function N({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="2" />}{<circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />}{<circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />}</svg>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M14.5 3h3c.3 2.2 1.7 3.7 3.8 4v3.1c-1.4 0-2.7-.4-3.8-1.1v6.6a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 2 2.7Z" fill="currentColor" />}</svg>;
}
export default function Section10_About() {
  return <Comp_F id="contact" desktop={<Comp_C />} mobile={<Comp_D />} />;
}