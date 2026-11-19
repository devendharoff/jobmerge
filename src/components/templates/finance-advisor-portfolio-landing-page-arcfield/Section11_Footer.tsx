// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    title: "Services",
    links: [{
      label: "Fractional CFO",
      href: "#services"
    }, {
      label: "Forecasting & FP&A",
      href: "#services"
    }, {
      label: "Finance operations",
      href: "#services"
    }, {
      label: "Fundraise readiness",
      href: "#services"
    }]
  }, {
    title: "Company",
    links: [{
      label: "About",
      href: "#about"
    }, {
      label: "Case studies",
      href: "#results"
    }, {
      label: "Careers",
      href: "#"
    }, {
      label: "Contact",
      href: "#contact"
    }]
  }, {
    title: "Resources",
    links: [{
      label: "Insights",
      href: "#"
    }, {
      label: "Templates",
      href: "#"
    }, {
      label: "Cockpit",
      href: "#platform"
    }, {
      label: "FAQ",
      href: "#faq"
    }]
  }],
  a = [{
    label: "LinkedIn",
    href: "#",
    icon: "linkedin"
  }, {
    label: "X",
    href: "#",
    icon: "x"
  }, {
    label: "Instagram",
    href: "#",
    icon: "instagram"
  }],
  i = ["Privacy", "Terms", "Cookies"];
function Comp_L({
  label: e,
  href: s
}) {
  return <a href={s} className="group w-fit whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{e}</span>}</a>;
}
function Comp_O({
  children: e
}) {
  return <p className="whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] text-[#8E879C]">{e}</p>;
}
function Comp_C() {
  let [e, r] = useState(!1);
  return <form className="flex w-full items-center rounded-full border border-[#ECE7F3] bg-[#F6F4F9] py-[5px] pl-[22px] pr-[5px] transition-colors focus-within:border-[#6C4DF5]" onSubmit={e => {
    e.preventDefault(), r(!0);
  }}>{<input type="email" required={!0} placeholder={e ? "Thanks — you’re on the list" : "Your work email"} aria-label="Your work email" className="min-w-0 flex-1 bg-transparent text-[14px] leading-[1.8] tracking-[-0.042px] text-[#1D1630] outline-none placeholder:text-[#8E879C]" />}{<Comp_V label={e ? "Subscribed" : "Subscribe"} type="submit" sweepClassName="bg-[#6C4DF5]" className="bg-[#231833] px-5 py-3 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white" />}</form>;
}
function Comp_D() {
  return <div className="flex gap-[10px]">{a.map(e => <a href={e.href} aria-label={e.label} className="flex w-10 h-10 items-center justify-center rounded-full bg-[#F3EFFB] text-[#1D1630] transition-[background-color,transform] duration-300 hover:-translate-y-[2px] hover:bg-[#92F0CF]">{"linkedin" === e.icon && <Comp_K className="w-[18px] h-[18px]" />}{"x" === e.icon && <Comp_ className="w-[18px] h-[18px]" />}{"instagram" === e.icon && <Comp_Y className="w-[18px] h-[18px]" />}</a>)}</div>;
}
function Comp_X() {
  return <div className="flex flex-col gap-[14px]">{<Comp_O>Contact</Comp_O>}{<a href="mailto:hello@arcfield.co" className="group flex items-center gap-[10px] whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<F className="w-[18px] h-[18px] text-[#6C4DF5]" />}{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">hello@arcfield.co</span>}</a>}{<p className="flex items-center gap-[10px] whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<C className="w-[18px] h-[18px] text-[#6C4DF5]" />}London · New York</p>}{<div className="pt-[6px]">{<Comp_D />}</div>}</div>;
}
function Comp_P({
  mobile: e = !1
}) {
  return <p className={`whitespace-nowrap bg-clip-text font-medium leading-[0.9] text-transparent ${e ? "text-[27vw] tracking-[-0.05em]" : "text-[396px] tracking-[-19.8px]"}`} style={{
    backgroundImage: "linear-gradient(180deg, rgba(185,168,250,0.85) 0%, rgba(244,194,161,0.7) 60%, rgba(248,225,216,0.2) 100%)"
  }}>Arcfield</p>;
}
function Comp_U() {
  return <Comp_G height={731}>{<Comp_B className="flex flex-col gap-[22px]" style={Comp_F(62, 96, 380)}>{<N />}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Fractional CFO, FP&A and finance operations for founders who want clearer books and bolder plans.</p>}{<Comp_C />}</Comp_B>}{<div className="flex gap-[72px]" style={Comp_F(682, 96)}>{n.map((e, s) => <Comp_B delay={100 + 80 * s} className="flex flex-col gap-[14px]">{<Comp_O>{e.title}</Comp_O>}{e.links.map(e => <Comp_L {...e} />)}</Comp_B>)}{<Comp_B delay={340}>{<Comp_X />}</Comp_B>}</div>}{<div className="flex items-end justify-between border-t border-[#ECE7F3] pt-6 text-[12px] leading-[1.4] text-[#8E879C]" style={Comp_F(62, 333, 1316, 42)}>{<p>© 2026 Arcfield Advisory Ltd. All rights reserved.</p>}{<div className="flex gap-6">{i.map(e => <a href="#" className="transition-colors hover:text-[#1D1630]">{e}</a>)}</div>}</div>}{<div className="overflow-hidden" style={Comp_F(62, 431, 1316, 300)}>{<Comp_B style={Comp_F(10.5, 6)}>{<Comp_P />}</Comp_B>}</div>}</Comp_G>;
}
function Comp_H() {
  return <div className="px-5 pt-16">{<Comp_B className="flex flex-col gap-5">{<N />}{<p className="text-[15px] leading-[1.8] text-[#4E4760]">Fractional CFO, FP&A and finance operations for founders who want clearer books and bolder plans.</p>}{<Comp_C />}</Comp_B>}{<div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10">{n.map(e => <Comp_B className="flex flex-col gap-3">{<Comp_O>{e.title}</Comp_O>}{e.links.map(e => <Comp_L {...e} />)}</Comp_B>)}{<Comp_B className="col-span-2">{<Comp_X />}</Comp_B>}</div>}{<div className="mt-12 flex flex-col gap-3 border-t border-[#ECE7F3] pt-6 text-[12px] leading-[1.4] text-[#8E879C]">{<p>© 2026 Arcfield Advisory Ltd. All rights reserved.</p>}{<div className="flex gap-6">{i.map(e => <a href="#">{e}</a>)}</div>}</div>}{<div className="-mx-5 mt-10 flex justify-center overflow-hidden">{<Comp_B>{<Comp_P mobile={!0} />}</Comp_B>}</div>}</div>;
}
function Comp_M() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_F(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_G({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_M() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_J({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_M() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_B({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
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
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_V({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: i = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${i}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 34 27" fill="none" className={e} aria-hidden={!0}>{<path d="M3.5 24C3.5 13.5 9.5 3.5 17 3.5C24.5 3.5 30.5 13.5 30.5 24" stroke="#92F0CF" strokeWidth="6" strokeLinecap="round" />}{<path d="M12 24C12 19.5 14.2 16 17 16C19.8 16 22 19.5 22 24" stroke="#6C4DF5" strokeWidth="6" strokeLinecap="round" />}</svg>;
}
function N({
  className: e = ""
}) {
  return <a href="#" aria-label="Arcfield home" className={`flex items-center gap-3 ${e}`}>{<Comp_W className="h-[27px] w-[34px] shrink-0" />}{<span className="text-[19px] font-semibold uppercase leading-[1.2] tracking-[0.57px] text-[#1D1630]">Arcfield</span>}</a>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect x="2.625" y="2.625" width="12.75" height="12.75" rx="3.75" stroke="currentColor" strokeWidth="1.2" />}{<circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.2" />}{<circle cx="12.75" cy="5.25" r="0.75" fill="currentColor" />}</svg>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect x="2.625" y="2.625" width="12.75" height="12.75" rx="3" stroke="currentColor" strokeWidth="1.2" />}{<path d="M6 7.875V12M6 5.85V5.925M8.625 12V7.875M8.625 9.75C8.625 8.55 9.375 7.8 10.425 7.8C11.475 7.8 12 8.55 12 9.75V12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect x="2.625" y="4.125" width="12.75" height="9.75" rx="2.25" stroke="currentColor" strokeWidth="1.2" />}{<path d="M3.375 5.625L9 9.75L14.625 5.625" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function C({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M9 15.75C9 15.75 14.25 11.1 14.25 7.125C14.25 4.225 11.9 1.875 9 1.875C6.1 1.875 3.75 4.225 3.75 7.125C3.75 11.1 9 15.75 9 15.75Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />}{<circle cx="9" cy="7.125" r="1.875" stroke="currentColor" strokeWidth="1.2" />}</svg>;
}
function Comp_({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 3.75L14.25 14.25M14.25 3.75L3.75 14.25" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />}</svg>;
}
export default function Section11_Footer() {
  return <Comp_J id="footer" desktop={<Comp_U />} mobile={<Comp_H />} />;
}