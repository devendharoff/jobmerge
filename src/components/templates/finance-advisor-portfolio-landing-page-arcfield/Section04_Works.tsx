// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    week: "Week 1–2",
    title: "Diagnose",
    text: "We audit your books, stack and reporting to find what's slowing decisions down.",
    chips: ["Health check", "Data map"]
  }, {
    week: "Week 3–5",
    title: "Rebuild",
    text: "Clean ledgers, a tidy chart of accounts and a close that runs in days, not weeks.",
    chips: ["5-day close", "COA"]
  }, {
    week: "Week 6–9",
    title: "Forecast",
    text: "A driver-based model your team can actually update, stress-test and trust.",
    chips: ["3-statement model", "Scenarios"]
  }, {
    week: "Week 10–13",
    title: "Scale",
    text: "Board packs, investor updates and automations that keep running after we hand over.",
    chips: ["Board pack", "Automations"]
  }];
function Comp_A({
  index: e,
  on: s
}) {
  return <span className={`flex w-11 h-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#92F0CF] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-500 ${s ? "bg-[#92F0CF] text-[#1D1630]" : "bg-[#231833] text-[#92F0CF]"}`}>{String(e + 1).padStart(2, "0")}</span>;
}
function Comp_I({
  step: e,
  on: s,
  future: r = !1,
  fluid: n = !1
}) {
  return <div className={`flex flex-col gap-[14px] overflow-hidden rounded-[22px] border p-6 transition-[background-color,border-color,opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "opacity-50" : "opacity-100"} ${s ? "-translate-y-1" : ""} ${n ? "w-full" : "h-[245px] w-[300px]"} ${s ? "border-[rgba(146,240,207,0.45)] bg-[rgba(146,240,207,0.1)]" : "border-white/10 bg-white/5"}`}>{<span className="self-start rounded-full bg-[rgba(146,240,207,0.12)] px-[10px] py-1 text-[12px] leading-[1.4] text-[#92F0CF]">{e.week}</span>}{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px] text-white">{e.title}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-white/[0.65]">{e.text}</p>}{<div className="flex gap-2">{e.chips.map(e => <span className="whitespace-nowrap rounded-full border border-white/[0.18] px-[10px] py-1 text-[12px] leading-[1.4] text-white/80">{e}</span>)}</div>}</div>;
}
function Comp_L({
  mobile: e = !1
}) {
  return <React.Fragment>{<Comp_M className="flex justify-center">{<Comp_J label="How we work" dark={!0} />}</Comp_M>}{<Comp_M delay={200}>{<h2 className={`text-center font-medium leading-[1.2] text-white ${e ? "mt-5 text-[32px] tracking-[-0.6px]" : "mt-5 whitespace-nowrap text-[42px] tracking-[-0.84px]"}`}>From messy books to a{e ? " " : <br />}board-ready plan in {<span className="text-[#92F0CF]">90 days</span>}.</h2>}</Comp_M>}{<Comp_M delay={300}>{<p className={`text-center leading-[1.8] tracking-[-0.075px] text-white/70 ${e ? "mt-4 text-[15px]" : "mt-5 whitespace-nowrap text-[15px]"}`}>A fixed, four-phase program. You always know what's shipping this week and who owns it.</p>}</Comp_M>}</React.Fragment>;
}
function Comp_O({
  mobile: e = !1
}) {
  return <Comp_M className={`flex items-center ${e ? "flex-col gap-4" : "gap-6"}`}>{<Comp_G label="Start with a diagnostic" href="#contact" />}{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-white/60">No long contracts. Cancel anytime.</p>}</Comp_M>;
}
function Comp_C() {
  let e = 931 * (Comp_X() / 1440),
    [r, Comp_C] = useState(() => window.innerHeight);
  useEffect(() => {
    let e = () => Comp_C(window.innerHeight);
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  let Comp_D = .55 * r * (n.length - 1) + .35 * r,
    {
      ref: Comp_H,
      progress: Comp_F,
      top: Comp_G
    } = function (e, t) {
      let r = useRef(null),
        [n, Comp_A] = useState(0),
        [Comp_I, Comp_L] = useState(0);
      return useEffect(() => {
        let s = 0,
          n = () => {
            s = 0;
            let n = r.current;
            if (!n) return;
            let Comp_I = Math.min(0, window.innerHeight - e);
            Comp_L(Comp_I), Comp_A(Math.max(0, Math.min(1, (Comp_I - n.getBoundingClientRect().top) / Math.max(1, t))));
          },
          Comp_I = () => {
            s || (s = requestAnimationFrame(n));
          };
        return n(), window.addEventListener("scroll", Comp_I, {
          passive: !0
        }), window.addEventListener("resize", Comp_I), () => {
          window.removeEventListener("scroll", Comp_I), window.removeEventListener("resize", Comp_I), s && cancelAnimationFrame(s);
        };
      }, [e, t]), {
        ref: r,
        progress: n,
        top: Comp_I
      };
    }(e, Comp_D),
    Comp_J = Math.min(1, Comp_F / .85),
    Comp_B = Math.min(n.length - 1, Math.floor(Comp_J * (n.length - 1) + 1e-4));
  return <div ref={Comp_H} style={{
    height: e + Comp_D
  }}>{<div className="sticky" style={{
      top: Comp_G
    }}>{<Comp_U height={931}>{<div className="overflow-hidden rounded-[28px]" style={{
          ...Comp_P(12, 60, 1416, 871),
          background: "radial-gradient(643.64px 272.19px at 708px 789.34px, rgba(108,77,245,0.45) 0%, rgba(108,77,245,0) 100%), #231833"
        }}>{<div className="flex flex-col items-center" style={Comp_P(0, 96, 1416)}>{<Comp_L />}</div>}{<div style={Comp_P(72, 344, 1272, 317)}>{<div className="absolute left-[22px] top-[21px] h-[2px] w-[974px] overflow-hidden bg-white/10">{<div className="h-full w-full bg-[linear-gradient(90deg,rgba(146,240,207,0.9)_0%,rgba(108,77,245,0.9)_60%,rgba(255,111,79,0.9)_100%)] transition-[clip-path] duration-300 ease-out" style={{
                clipPath: `inset(0 ${(1 - Comp_J) * 100}% 0 0)`
              }} />}</div>}{n.map((e, s) => <Comp_M delay={150 + 110 * s} style={Comp_P(324 * s, 0, 300, 317)}>{<div className="flex flex-col gap-7">{<Comp_A index={s} on={s <= Comp_B} />}{<Comp_I step={e} on={s === Comp_B} future={s > Comp_B} />}</div>}</Comp_M>)}</div>}{<div className="flex justify-center" style={Comp_P(0, 725, 1416)}>{<Comp_O />}</div>}</div>}</Comp_U>}</div>}</div>;
}
function Comp_D() {
  let [e, r] = useState(0),
    Comp_C = useRef([]);
  return useEffect(() => {
    let e = 0,
      t = () => {
        e = 0;
        let t = .55 * window.innerHeight,
          s = 0,
          n = 1 / 0;
        Comp_C.current.forEach((e, r) => {
          if (!e) return;
          let Comp_A = e.getBoundingClientRect(),
            Comp_I = Math.abs(Comp_A.top + Comp_A.height / 2 - t);
          Comp_I < n && (n = Comp_I, s = r);
        }), r(s);
      },
      s = () => {
        e || (e = requestAnimationFrame(t));
      };
    return t(), window.addEventListener("scroll", s, {
      passive: !0
    }), () => {
      window.removeEventListener("scroll", s), e && cancelAnimationFrame(e);
    };
  }, []), <div className="px-3 pt-10">{<div className="overflow-hidden rounded-[24px] px-5 pb-12 pt-14" style={{
      background: "radial-gradient(120% 40% at 50% 100%, rgba(108,77,245,0.45) 0%, rgba(108,77,245,0) 100%), #231833"
    }}>{<Comp_L mobile={!0} />}{<div className="relative mt-10">{<div className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-[linear-gradient(180deg,rgba(146,240,207,0.9)_0%,rgba(108,77,245,0.9)_60%,rgba(255,111,79,0.9)_100%)]" />}{<div className="flex flex-col gap-5">{n.map((s, r) => <Comp_M>{<div ref={e => {
              Comp_C.current[r] = e;
            }} className="relative flex gap-4">{<Comp_A index={r} on={r <= e} />}{<Comp_I step={s} on={r === e} future={r > e} fluid={!0} />}</div>}</Comp_M>)}</div>}</div>}{<div className="mt-10">{<Comp_O mobile={!0} />}</div>}</div>}</div>;
}
function Comp_X() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_P(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_X() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_H({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_X() >= 768;
  return <section id={Comp_A} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_M({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let Comp_I = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_F({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: Comp_A = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_A}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <Comp_F label={e} href={s} className={`gap-5 bg-[#92F0CF] py-[10px] pl-[30px] pr-[10px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630] shadow-[0_8px_12px_rgba(145,240,207,0.45)] ${r}`} trailing={<span className="relative flex w-[38px] h-[38px] shrink-0 items-center justify-center rounded-full bg-[#1D1630] text-white transition-colors duration-500 group-hover:bg-[#92F0CF] group-hover:text-[#1D1630]">{<Comp_B className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />}</span>} />;
}
function Comp_J({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section04_Works() {
  return <Comp_H id="process" desktop={<Comp_C />} mobile={<Comp_D />} />;
}