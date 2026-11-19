// @ts-nocheck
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