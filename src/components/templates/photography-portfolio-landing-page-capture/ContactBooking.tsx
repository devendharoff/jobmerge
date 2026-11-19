// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "capture@gmail.com",
  n = "Wick Million",
  l = "font-['Playfair_Display',serif] italic font-normal";
function Comp_I() {
  return <div className="flex items-center gap-[20px]">{<div className="group relative h-[73px] w-[79px] overflow-hidden rounded-[8px]">{<img src="https://cdn.jiro.build/Capture/All%20Images/about-photo.webp" alt={n} className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-110" />}</div>}{<div className="flex flex-col">{<p className="text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#040404]">{n}</p>}{<p className="text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Professional photographer</p>}</div>}</div>;
}
function Comp_O({
  big: e
}: any) {
  return e ? <p className="text-center text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Have questions or want to book?{<br />}{<span className={`${l} text-[70px] leading-[80px] tracking-[-2.8px]`}>I’m here for you.</span>}</p> : <p className="text-center text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:text-[48px] md:leading-[58px]">Have questions or want to book?{<br />}{<span className={`${l} text-[40px] leading-[48px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>I’m here for you.</span>}</p>;
}
let c = "w-full rounded-[10px] border border-solid border-[#e2e2e2] bg-[#f1f1f1] px-[14px] text-[16px] leading-[22px] tracking-[-0.16px] text-[#030303] outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[#a8a8a8] hover:border-[#cfcfcf] focus:border-[#030303] focus:bg-white focus:shadow-[0_0_0_4px_rgba(3,3,3,0.06)]",
  d = "text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#040404]";
function Comp_X() {
  let [e, r] = useState(!1),
    [n, l] = useState("");
  return <div className="w-full rounded-[16px] bg-white p-[30px] max-[767px]:p-[20px]">{<div className="flex flex-col items-center gap-[8px] text-center">{<p className="text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#444]">E-mail me at</p>}{<a href={`mailto:${a}`} className={`text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#030303] max-[767px]:text-[22px] max-[767px]:leading-[30px] ${j}`}>{a}</a>}</div>}{<div className="my-[30px] h-px bg-[#ececec]" />}{e ? <div className="flex flex-col items-center gap-[10px] py-[40px] text-center">{<p className="text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#030303]">Thank you!</p>}{<p className="max-w-[420px] text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Your mail app should open with your message. I’ll get back to you shortly.</p>}{<button type="button" onClick={() => r(!1)} className={`mt-[10px] text-[16px] font-medium text-[#030303] ${j}`}>Send another message</button>}</div> : <form noValidate={!0} onSubmit={e => {
      e.preventDefault();
      let t = new FormData(e.currentTarget),
        s = String(t.get("name") || "").trim(),
        n = String(t.get("email") || "").trim(),
        Comp_I = String(t.get("message") || "").trim();
      if (!s || !n || !Comp_I) return l("Please fill in your name, e-mail and message.");
      if (!/^\S+@\S+\.\S+$/.test(n)) return l("Please enter a valid e-mail address.");
      l("");
      let Comp_O = encodeURIComponent(`${Comp_I}

— ${s} (${n})`);
      window.location.href = `mailto:${a}?subject=${encodeURIComponent("Booking request from " + s)}&body=${Comp_O}`, r(!0);
    }} className="flex flex-col gap-[24px]">{<p className="text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Or simply leave your details, and I’ll get back to you shortly.</p>}{<div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 md:gap-[35px]">{<label className="flex flex-col gap-[10px]" htmlFor="cf-name">{<span className={d}>Name</span>}{<input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" className={`${c} h-[44px]`} />}</label>}{<label className="flex flex-col gap-[10px]" htmlFor="cf-email">{<span className={d}>Email</span>}{<input id="cf-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" className={`${c} h-[44px]`} />}</label>}</div>}{<label className="flex flex-col gap-[10px]" htmlFor="cf-message">{<span className={d}>Message</span>}{<textarea id="cf-message" name="message" rows={4} placeholder="Leave your message" className={`${c} h-[110px] resize-y py-[11px]`} />}</label>}{n && <p className="-mt-[8px] text-[14px] leading-[20px] text-[#c0392b]">{n}</p>}{<Comp_P />}</form>}</div>;
}
function Comp_P() {
  return <button type="submit" className="group relative flex h-[52px] w-full items-center justify-center overflow-hidden rounded-[999px] bg-[#030303] text-[16px] font-medium text-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:scale-[0.98]">{<span aria-hidden={!0} className="absolute inset-0 -translate-x-[101%] rounded-[999px] bg-[#3a3a3a] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />}{<span className="relative block h-[22px] overflow-hidden leading-[22px]">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Send Message</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Send Message</span>}</span>}</button>;
}
function Comp_M() {
  return <Comp_B id="book" height={900} className="bg-[#f1f1f1]">{<div className="relative mx-auto flex w-[770px] flex-col items-center pb-[120px] pt-[80px]">{<Comp_V>{<Comp_I />}</Comp_V>}{<Comp_V delay={200} className="mt-[40px] w-[1000px]">{<Comp_O big={!0} />}</Comp_V>}{<Comp_V delay={300} className="mt-[40px] w-full">{<Comp_X />}</Comp_V>}</div>}</Comp_B>;
}
function Comp_U() {
  return <section id="book" className="bg-[#f1f1f1] px-[16px] pb-[60px] pt-[40px] md:px-[40px] md:pb-[80px] md:pt-[64px]">{<div className="mx-auto flex max-w-[770px] flex-col items-center">{<Comp_V>{<Comp_I />}</Comp_V>}{<Comp_V delay={150} className="mt-[30px]">{<Comp_O big={!1} />}</Comp_V>}{<Comp_V delay={250} className="mt-[30px] w-full">{<Comp_X />}</Comp_V>}</div>}</section>;
}
function Comp_F() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_H() {
  let [e, t] = useState(Comp_F);
  return useEffect(() => {
    let e = () => t(Comp_F());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_G({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_H();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_B({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_H() / 1440,
    Comp_I = useRef(null),
    [Comp_O, c] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => c(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * l
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_V({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let l = useRef(null),
    Comp_I = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }(),
    [Comp_O, c] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || Comp_I) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_I]);
  let d = Comp_I || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!d,
    transform: d ? "none" : "translateY(64px) scale(0.96)",
    filter: d ? "none" : "blur(12px)",
    transition: Comp_I ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
let j = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
export default function ContactBooking() {
  return <Comp_G desktop={<Comp_M />} mobile={<Comp_U />} />;
}