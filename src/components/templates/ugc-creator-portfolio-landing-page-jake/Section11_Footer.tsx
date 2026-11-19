// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "hello@jakemorrison.co",
  a = "#contact",
  i = [{
    label: "Work",
    href: "#portfolio"
  }, {
    label: "Services",
    href: "#services"
  }, {
    label: "Pricing",
    href: "#pricing"
  }, {
    label: "Contact",
    href: "#contact"
  }],
  o = [{
    label: "Instagram",
    href: "https://instagram.com/"
  }, {
    label: "TikTok",
    href: "https://tiktok.com/"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com/"
  }];
function Comp_L({
  s: e,
  className: s = ""
}) {
  return <a href={e.href} target="_blank" rel="noreferrer" className={`group flex items-center gap-2 ${s}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">{e.label}</span>}{<Comp_W className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />}</a>;
}
function Comp_C() {
  return <Comp_M height={900} className="bg-[#FF5400] text-[#FDF8F5]">{<Comp_J side="left" stroke="#FDF8F5" className="opacity-30" />}{<Comp_J side="right" stroke="#FDF8F5" className="opacity-30" />}{<Comp_G style={Comp_X(80, 110, 900)}>{<h2 className={`${h} text-[120px] font-[800] leading-[0.86] tracking-[-0.01em]`}>Okay, that’s enough{<br />}scrolling.</h2>}</Comp_G>}{<Comp_G delay={200} style={Comp_X(80, 380, 600)}>{<Comp_B label="Let’s Talk" href={a} />}{<div className="mt-10 text-[15px] font-medium text-[#FDF8F5]/70">Email me</div>}{<Comp_V href={`mailto:${n}`} className="text-[28px] font-medium">{n}</Comp_V>}</Comp_G>}{<Comp_G delay={250} style={Comp_X(1e3, 130, 220)}>{<div className="text-[15px] font-medium text-[#FDF8F5]/70">Menu</div>}{<ul className="mt-4 flex flex-col gap-2 text-[22px] font-medium">{i.map(e => <li key={e.label}>{<Comp_V href={e.href}>{e.label}</Comp_V>}</li>)}</ul>}</Comp_G>}{<Comp_G delay={350} style={Comp_X(1280, 130, 240)}>{<div className="text-[15px] font-medium text-[#FDF8F5]/70">Follow</div>}{<ul className="mt-4 flex flex-col gap-2 text-[22px] font-medium">{o.map(e => <li key={e.label}>{<Comp_L s={e} />}</li>)}</ul>}</Comp_G>}{<Comp_G delay={400} style={Comp_X(1e3, 420, 520)} className="flex justify-between text-[18px] font-medium leading-[1.35]">{<span>Shot on a phone.{<br />}Edited with love.</span>}{<span className="text-right">Dhaka, Bangladesh{<br />}Working worldwide</span>}</Comp_G>}{<div className="flex justify-between text-[14px] font-medium text-[#FDF8F5]/80" style={Comp_X(80, 600, 1440)}>{<span>© 2026 Jake Morrison · UGC Creator</span>}{<a href="#top" className="group flex items-center gap-2">Back to top{<Comp_W className="h-4 w-4 -rotate-90 transition-transform duration-300 group-hover:-translate-y-1" />}</a>}</div>}{<div className={`${h} select-none whitespace-nowrap text-center font-[800] uppercase leading-[0.8] text-[#FDF8F5]`} style={{
      ...Comp_X(0, 640, 1600),
      fontSize: 330
    }}>{<Comp_G>Jake·UGC</Comp_G>}</div>}</Comp_M>;
}
function Comp_D() {
  return <footer className="relative isolate overflow-hidden bg-[#FF5400] px-5 pb-6 pt-20 text-[#FDF8F5]">{<Comp_J side="left" k={.42} stroke="#FDF8F5" className="-z-10 opacity-30" />}{<Comp_J side="right" k={.42} stroke="#FDF8F5" className="-z-10 opacity-30" />}{<Comp_G>{<h2 className={`${h} text-[58px] font-[800] leading-[0.88]`}>Okay, that’s enough scrolling.</h2>}</Comp_G>}{<div className="mt-8">{<Comp_B label="Let’s Talk" href={a} />}</div>}{<div className="mt-8 text-[14px] font-medium text-[#FDF8F5]/70">Email me</div>}{<Comp_V href={`mailto:${n}`} className="text-[20px] font-medium">{n}</Comp_V>}{<div className="mt-10 grid grid-cols-2 gap-6">{<div>{<div className="text-[14px] font-medium text-[#FDF8F5]/70">Menu</div>}{<ul className="mt-3 flex flex-col gap-1.5 text-[18px] font-medium">{i.map(e => <li key={e.label}>{<Comp_V href={e.href}>{e.label}</Comp_V>}</li>)}</ul>}</div>}{<div>{<div className="text-[14px] font-medium text-[#FDF8F5]/70">Follow</div>}{<ul className="mt-3 flex flex-col gap-1.5 text-[18px] font-medium">{o.map(e => <li key={e.label}>{<Comp_L s={e} />}</li>)}</ul>}</div>}</div>}{<p className="mt-10 text-[16px] font-medium leading-[1.35]">Shot on a phone. Edited with love.{<br />}Dhaka, Bangladesh · Working worldwide</p>}{<div className={`${h} mt-10 text-center text-[24vw] font-[800] uppercase leading-[0.8]`}>Jake</div>}{<div className="mt-6 text-[13px] text-[#FDF8F5]/80">© 2026 Jake Morrison · UGC Creator</div>}</footer>;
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
  let i = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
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
function Comp_G({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let [i, o] = function (e = .15) {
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
    }(.15),
    Comp_L = Comp_P(),
    Comp_C = Comp_L || o,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let i = 640 / (2 * Math.PI),
    o = 1.7 * i,
    Comp_L = useRef(null),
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
          let e = Comp_L.current;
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
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * o) / i,
        n = (Comp_D.top + Comp_D.h + 2 * o) / i,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - o * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, i, o]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_B({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: i
}) {
  let o = {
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
    Comp_L = {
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
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${o.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${o.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${Comp_L.dot} ${o.dot}`}>{<Comp_W className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${o.base} ${a}`;
  return i ? <button type={i} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function Comp_V({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section11_Footer() {
  return <Comp_F desktop={<Comp_C />} mobile={<Comp_D />} />;
}