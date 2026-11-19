// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    name: "Advisory",
    blurb: "Monthly strategy sessions for lean, early-stage teams.",
    price: {
      monthly: "$2,900",
      project: "$2,550"
    },
    cta: "Start with Advisory",
    features: ["Monthly CFO strategy session", "Board & investor prep", "Quarterly forecast refresh", "Async Slack access"],
    theme: "light"
  }, {
    name: "Fractional CFO",
    blurb: "A senior CFO embedded in your team two days a week.",
    price: {
      monthly: "$6,500",
      project: "$5,720"
    },
    cta: "Book a call",
    features: ["Everything in Advisory", "Weekly leadership sync", "Fundraise & data room", "Cockpit dashboard", "Rolling 13-week cash flow"],
    theme: "dark",
    badge: "Most popular"
  }, {
    name: "Finance team",
    blurb: "CFO, controller and analyst, fully managed for you.",
    price: {
      monthly: "$11,800",
      project: "$10,380"
    },
    cta: "Talk to sales",
    features: ["Everything in Fractional CFO", "Month-end close in 5 days", "AP/AR & payroll operations", "Audit & tax coordination"],
    theme: "tint"
  }],
  a = {
    monthly: "/ month",
    project: "/ mo, billed per project"
  };
function Comp_I({
  k: e,
  children: r,
  className: n = ""
}) {
  let a = useRef(null),
    Comp_L = useRef(!0);
  return useEffect(() => {
    if (Comp_L.current) {
      Comp_L.current = !1;
      return;
    }
    a.current?.animate([{
      opacity: 0,
      transform: "translateY(10px)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 600,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e]), <div ref={a} className={n}>{r}</div>;
}
function Comp_L({
  billing: e,
  setBilling: s,
  mobile: r = !1
}) {
  return <div className="flex flex-col items-center gap-5">{<Comp_F>{<Comp_J label="Pricing" />}</Comp_F>}{<Comp_F delay={200}>{<h2 className={`text-center font-medium leading-[1.2] tracking-[-0.84px] ${r ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>Senior expertise, without{r ? " " : <br />}the {<span className="text-[#6C4DF5]">full-time cost</span>}.</h2>}</Comp_F>}{<Comp_F delay={300}>{<div className="flex items-center gap-1 rounded-full bg-[#F6F4F9] p-[5px]" role="tablist" aria-label="Billing">{<button type="button" role="tab" aria-selected={"monthly" === e} onClick={() => s("monthly")} className={`rounded-full px-5 py-[10px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-300 ${"monthly" === e ? "bg-[#231833] text-white" : "text-[#4E4760] hover:text-[#1D1630]"}`}>Monthly</button>}{<button type="button" role="tab" aria-selected={"project" === e} onClick={() => s("project")} className={`flex items-center gap-2 rounded-full px-4 py-[10px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-300 ${"project" === e ? "bg-[#231833] text-white" : "text-[#4E4760] hover:text-[#1D1630]"}`}>Per project{<span className="rounded-full bg-[#92F0CF] px-2 py-[2px] text-[12px] font-normal leading-[1.4] text-[#1D1630]">Save 12%</span>}</button>}</div>}</Comp_F>}</div>;
}
function Comp_O({
  plan: e,
  billing: s,
  fluid: r = !1
}) {
  let n = "dark" === e.theme,
    Comp_L = "light" === e.theme ? "bg-[#F6F4F9]" : "tint" === e.theme ? "bg-[#F3EFFB]" : "",
    c = n ? "text-white/70" : "text-[#4E4760]";
  return <div className={`flex flex-col gap-[26px] overflow-hidden rounded-[28px] px-8 pb-9 pt-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] ${Comp_L} ${n ? "text-white" : ""} ${r ? "w-full" : "h-[546px] w-full"}`} style={n ? {
    background: "radial-gradient(236.3px 303.33px at 70.89px 364px, rgba(108,77,245,0.55) 0%, rgba(108,77,245,0) 100%), #231833"
  } : void 0}>{<div className="flex flex-col gap-2">{<div className="flex items-center justify-between">{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">{e.name}</p>}{e.badge && <span className="rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4] text-[#1D1630]">{e.badge}</span>}</div>}{<p className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${c}`}>{e.blurb}</p>}</div>}{<Comp_I k={s} className="flex items-end gap-2 whitespace-nowrap">{<p className="text-[48px] font-medium leading-none tracking-[-1.2px]">{e.price[s]}</p>}{<p className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${c}`}>{a[s]}</p>}</Comp_I>}{"light" === e.theme && <Comp_G label={e.cta} href="#contact" className="w-full justify-center border-[1.2px] border-[#1D1630] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px]" />}{"dark" === e.theme && <Comp_G label={e.cta} href="#contact" sweepClassName="bg-white" hoverLabelClassName="text-[#1D1630]" className="w-full justify-center bg-[#92F0CF] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630]" />}{"tint" === e.theme && <Comp_G label={e.cta} href="#contact" sweepClassName="bg-[#6C4DF5]" className="w-full justify-center bg-[#231833] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-white" />}{<span className={`h-px w-full ${n ? "bg-white/10" : "bg-[rgba(29,22,48,0.1)]"}`} />}{<div className="flex flex-col gap-[14px]">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">What's included</p>}{e.features.map(s => <div className="flex items-center gap-3">{<span className={`flex w-[22px] h-[22px] shrink-0 items-center justify-center rounded-full ${n ? "bg-[rgba(146,240,207,0.16)] text-[#92F0CF]" : "tint" === e.theme ? "bg-white text-[#6C4DF5]" : "bg-[#F3EFFB] text-[#6C4DF5]"}`}>{<Comp_B className="w-[13px] h-[13px]" />}</span>}{<span className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${n ? "text-white/80" : "text-[#4E4760]"}`}>{s}</span>}</div>)}</div>}</div>;
}
let c = "All plans include a free 30-minute diagnostic · Change or cancel anytime";
function Comp_D() {
  let [e, r] = useState("monthly");
  return <Comp_H height={1055}>{<div className="flex justify-center" style={Comp_U(0, 120, 1440)}>{<Comp_L billing={e} setBilling={r} />}</div>}{<div className="grid grid-cols-3 gap-5" style={Comp_U(62, 376, 1316, 546)}>{n.map((s, r) => <Comp_F delay={110 * r}>{<Comp_O plan={s} billing={e} />}</Comp_F>)}</div>}{<Comp_F className="flex justify-center" style={Comp_U(0, 970, 1440)}>{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-[#8E879C]">{c}</p>}</Comp_F>}</Comp_H>;
}
function Comp_X() {
  let [e, r] = useState("monthly");
  return <div className="px-5 pb-6 pt-16">{<Comp_L billing={e} setBilling={r} mobile={!0} />}{<div className="mt-10 flex flex-col gap-3">{n.map(s => <Comp_F>{<Comp_O plan={s} billing={e} fluid={!0} />}</Comp_F>)}</div>}{<Comp_F>{<p className="mt-6 text-center text-[14px] leading-[1.8] text-[#8E879C]">{c}</p>}</Comp_F>}</div>;
}
function Comp_P() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_H({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_P() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_P() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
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
    [Comp_O, c] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: c
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return c ? <button type={c} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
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
  return <svg viewBox="0 0 13 13" fill="none" className={e} aria-hidden={!0}>{<path d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625" stroke="currentColor" strokeWidth="1.08" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_Works() {
  return <Comp_M id="pricing" desktop={<Comp_D />} mobile={<Comp_X />} />;
}