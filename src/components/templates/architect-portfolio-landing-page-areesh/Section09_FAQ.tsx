// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
    q: "What does a project with Areesh cost?",
    a: "Our fee is usually 8–12% of the construction cost, depending on size and complexity. After the first site visit we send a fixed fee proposal split by stage, so you always know what the next step costs."
  }, {
    q: "How long does it take from first meeting to handover?",
    a: "Design and approvals take around 5–6 months for a villa and 8–10 months for larger buildings. Construction then takes 12–24 months. The Process section above shows each stage and how long it lasts."
  }, {
    q: "Do you handle Dubai Municipality and Civil Defence approvals?",
    a: "Yes. We prepare and submit every drawing for Dubai Municipality, Civil Defence, DEWA and, where needed, the master developer (Nakheel, Emaar, Meraas and others). We follow each submission until the permit is issued."
  }, {
    q: "Can you work on a plot outside Dubai?",
    a: "We work across the UAE, mostly in Dubai, Abu Dhabi, Sharjah and Ras Al Khaimah, and take on a few projects in Oman each year. For each emirate we work with the local authority rules from day one."
  }, {
    q: "Do you also do interiors and landscape?",
    a: "Yes. Interiors, joinery, lighting and landscape are designed in the studio by the same team, so the building, the rooms and the garden are drawn together rather than handed between offices."
  }, {
    q: "Will you help choose and manage the contractor?",
    a: "We run the tender, compare the offers with you line by line and recommend a contractor. During construction we visit the site every week, check the work against the drawings and approve each payment."
  }, {
    q: "Can I renovate or extend an existing villa?",
    a: "Often, yes. We start with a survey of the existing building and check what the community rules and setbacks allow. Many of our projects are extensions, new floors or full renovations of older villas."
  }, {
    q: "What do I need to bring to the first meeting?",
    a: "Your affection plan (plot plan) if you have it, a rough budget and a list of how you want to live or work in the building. Photos of places you like help too. The first meeting is free."
  }],
  s = "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif]";
function Comp_I({
  open: e
}) {
  return <span className={`relative flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${e ? "border-[#B5583B] bg-[#B5583B] text-[#FBF3E8]" : "border-[#1A1916]/20 text-[#1A1916] group-hover:border-[#B5583B] group-hover:text-[#B5583B]"}`} aria-hidden="true">{<span className="absolute h-[1.5px] w-[14px] bg-current" />}{<span className={`absolute h-[14px] w-[1.5px] bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e ? "rotate-90 scale-y-0" : ""}`} />}</span>;
}
function Comp_N({
  Comp_F: e,
  Comp_I: a,
  open: r,
  toggle: Comp_O,
  mobile: Comp_L
}) {
  let Comp_C = `faq-${Comp_L ? "m" : "d"}-${a}`;
  return <div className={`relative rounded-[16px] transition-colors duration-500 ${r && !Comp_L ? "bg-[#FFFBF4]/70" : ""}`}>{<span className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#1A1916]/15 transition-opacity duration-500 ${r && !Comp_L ? "opacity-0" : ""}`} aria-hidden="true" />}{<h3>{<button type="button" aria-expanded={r} aria-controls={Comp_C} onClick={Comp_O} className={`group flex w-full items-center text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583B] ${Comp_L ? "gap-3 py-5" : "gap-[24px] px-[20px] py-[24px]"}`}>{<span className={`font-['Geist_Mono',ui-monospace,monospace] uppercase shrink-0 text-[12px] tracking-[0.12em] transition-colors duration-500 ${r ? "text-[#B5583B]" : "text-[#1A1916]/45"}`}>{String(a + 1).padStart(2, "0")}</span>}{<span className={`flex-1 ${s} font-bold tracking-[-0.01em] text-[#1A1916] ${Comp_L ? "text-[18px] leading-[1.2]" : "text-[24px] leading-[1.2]"}`}>{e.q}</span>}{<Comp_I open={r} />}</button>}</h3>}{<div id={Comp_C} role="region" className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
      gridTemplateRows: r ? "1fr" : "0fr"
    }}>{<div className="overflow-hidden">{<p className={`text-[#1A1916]/70 transition-opacity duration-500 ${r ? "opacity-100" : "opacity-0"} ${Comp_L ? "pb-5 pl-[34px] pr-2 text-[15px] leading-[1.6]" : "pb-[28px] pl-[70px] pr-[84px] text-[16px] leading-[1.65]"}`}>{e.a}</p>}</div>}</div>}</div>;
}
function Comp_O({
  mobile: e
}) {
  let [s, Comp_I] = React.useState(0);
  return <div>{r.map((a, r) => <Comp_N Comp_F={a} Comp_I={r} open={s === r} toggle={() => Comp_I(s === r ? -1 : r)} mobile={e} />)}</div>;
}
function Comp_L() {
  return <Comp_D height={1200} className="bg-[#EFE5D5]">{<Comp_M style={Comp_F(0, 110, 1600)} className="flex justify-center">{<Comp_P index="08">FAQ</Comp_P>}</Comp_M>}{<Comp_M delay={150} style={Comp_F(0, 160, 1600)}>{<h2 className={`text-center ${s} text-[67px] font-extrabold leading-[1] tracking-[-0.035em] text-[#1A1916]`}>Questions we hear {<span className="text-[#B5583B]">before every project.</span>}</h2>}</Comp_M>}{<Comp_M delay={250} style={Comp_F(300, 300, 1e3)}>{<Comp_O mobile={!1} />}</Comp_M>}</Comp_D>;
}
function Comp_C() {
  return <div className="bg-[#EFE5D5] px-5 py-16">{<Comp_M className="flex justify-center">{<Comp_P index="08">FAQ</Comp_P>}</Comp_M>}{<Comp_M delay={150}>{<h2 className={`mt-5 text-center ${s} text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#1A1916]`}>Questions we hear {<span className="text-[#B5583B]">before every project.</span>}</h2>}</Comp_M>}{<Comp_M className="mt-8">{<Comp_O mobile={!0} />}</Comp_M>}</div>;
}
function Comp_U() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_F(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_D({
  height: e,
  children: a,
  className: r = ""
}) {
  let s = Comp_U() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{a}</div>}</div>;
}
function Comp_H(e) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_X({
  id: e,
  desktop: a,
  mobile: r
}) {
  Comp_H("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_H("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_U() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? a : r}</section>;
}
function Comp_M({
  children: e,
  delay: r = 0,
  className: s = "",
  style: Comp_I
}) {
  let Comp_N = React.useRef(null),
    [Comp_O, Comp_L] = React.useState(!1),
    Comp_C = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = React.useState(() => window.matchMedia(e).matches);
      return React.useEffect(() => {
        let t = window.matchMedia(e),
          a = () => r(t.matches);
        return t.addEventListener("change", a), () => t.removeEventListener("change", a);
      }, []), t;
    }();
  React.useEffect(() => {
    let e = Comp_N.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = Comp_O || Comp_C,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_N} className={s} style={{
    ...Comp_I,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_F} ${r}ms, transform 1100ms ${Comp_F} ${r}ms, filter 1100ms ${Comp_F} ${r}ms`
  }}>{e}</div>;
}
function Comp_P({
  index: e,
  children: a,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{a}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
export default function Section09_FAQ() {
  return <Comp_X id="faq" desktop={<Comp_L />} mobile={<Comp_C />} />;
}