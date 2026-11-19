// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://images.unsplash.com/photo-1637958276355-7aa401206a50?auto=format&fit=crop&w=900&q=80",
  a = [{
    q: "How do you start a new writing project?",
    a: "Every project begins with a free 45-minute call. I listen, ask a lot of questions and follow up within two days with a written brief, timeline and fixed quote. Work starts once we both sign off on the brief."
  }, {
    q: "Can you really write in my voice?",
    a: "Yes — it is most of what ghostwriting is. I record our conversations, study how you speak and write, and send short samples early so you can tell me what sounds like you and what does not."
  }, {
    q: "How long does a book project take?",
    a: "A memoir or non-fiction book usually takes six to nine months from first interview to final manuscript. Essays take two to four weeks, and most brand and website projects land in three to six weeks."
  }, {
    q: "Do you work with first-time authors and small brands?",
    a: "Absolutely. Some of my favourite projects have been debut books and two-person companies. I keep a few spots each year for smaller budgets and offer coaching packages for writers on their own."
  }, {
    q: "What are your rates and payment terms?",
    a: "Every project gets a fixed quote, never an open-ended hourly bill. I ask for 40% to begin, 30% at the midpoint and 30% on delivery. Starting prices for each service are listed above."
  }, {
    q: "Who owns the rights to the final work?",
    a: "You do. For ghostwriting and brand work, all rights transfer to you on final payment and my name stays off the cover unless you want it there. Essays follow each publication’s standard terms."
  }];
function Comp_I({
  open: e,
  setOpen: s,
  small: n = !1
}) {
  return <div>{a.map((r, a) => {
      let Comp_I = e === a;
      return <Comp_H delay={80 * a}>{<div className="border-t border-[#0F0E0C]/15">{<button type="button" aria-expanded={Comp_I} onClick={() => s(Comp_I ? -1 : a)} className={`group flex w-full items-center gap-6 text-left ${n ? "py-5" : "h-[100px]"}`}>{<span className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] text-[#0F0E0C]/45">0{a + 1}</span>}{<span className={`flex-1 font-['Anton',sans-serif] uppercase tracking-[0.01em] transition-colors group-hover:text-[#E5383B] ${n ? "text-[22px] leading-[1.1] md:text-[28px]" : "text-[30px] leading-[1.05]"}`}>{r.q}</span>}{<span className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${n ? "h-9 w-9" : "h-12 w-12"} ${Comp_I ? "rotate-45 border-[#E5383B] bg-[#E5383B] text-[#FFF8F0]" : "border-[#0F0E0C]/20"}`}>{<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden={!0}>{<path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>}</span>}</button>}{<div className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={n ? {
            display: "grid",
            gridTemplateRows: Comp_I ? "1fr" : "0fr",
            transition: "grid-template-rows 500ms cubic-bezier(0.16,1,0.3,1)"
          } : {
            height: 156 * !!Comp_I
          }}>{<div className="min-h-0 overflow-hidden">{<p className={`text-[#0F0E0C]/70 ${n ? "pb-6 pl-10 text-[15px] leading-[1.6] md:text-[17px]" : "pl-[52px] pr-20 text-[17px] leading-[1.6]"}`}>{r.a}</p>}</div>}</div>}</div>}</Comp_H>;
    })}{<div className="border-t border-[#0F0E0C]/15" />}</div>;
}
function Comp_L(e) {
  return <Comp_P height={1020}>{<Comp_H style={Comp_M(40, 128, 400)}>{<Comp_G className="text-[#0F0E0C]/70">(08) FAQs</Comp_G>}</Comp_H>}{<div style={Comp_M(40, 176, 500)}>{<Comp_F as="h2" lines={["Questions,", "answered"]} className="font-['Anton',sans-serif] text-[100px] uppercase leading-[0.95]" />}</div>}{<Comp_H delay={300} style={Comp_M(40, 420, 440, 480)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward writing in a notebook" className="h-full w-full object-cover object-[45%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</Comp_H>}{<Comp_H delay={300} style={Comp_M(40, 924, 440)}>{<p className="text-[16px] min-[1200px]:text-[19px] text-[#0F0E0C]/65">Still curious? {<a href="#contact" className="font-medium text-[#0F0E0C] underline decoration-[#E5383B] underline-offset-4">Send me a note</a>}.</p>}</Comp_H>}{<div style={Comp_M(600, 128, 960)}>{<Comp_I {...e} />}</div>}</Comp_P>;
}
function Comp_O(e) {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_H>{<Comp_G className="text-[#0F0E0C]/70">(08) FAQs</Comp_G>}</Comp_H>}{<Comp_H delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[56px] uppercase leading-[0.95] md:text-[90px]">Questions, answered</h2>}</Comp_H>}{<div className="mt-10">{<Comp_I {...e} small={!0} />}</div>}{<Comp_H>{<div className="mt-10 aspect-[4/3] overflow-hidden rounded-[4px] md:aspect-[16/9]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward writing in a notebook" className="h-full w-full object-cover object-[45%_50%]" />}</div>}</Comp_H>}</div>;
}
function Comp_C() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_D() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_M(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_P({
  height: e,
  children: s
}) {
  let n = Comp_D() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_X({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_D() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : Comp_I}</Comp_L>;
}
function Comp_U(e = .15) {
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
function Comp_H({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_U(.15),
    Comp_L = Comp_C(),
    Comp_O = Comp_I || Comp_L,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_D} ${s}ms, transform 1400ms ${Comp_D} ${s}ms, filter 1000ms ${Comp_D} ${s}ms`
  }}>{e}</div>;
}
function Comp_F({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_U(.2),
    Comp_O = Comp_C(),
    Comp_D = Comp_L || Comp_O;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_D ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_G({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_U(.3),
    a = Comp_C(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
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
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section09_FAQ() {
  let [e, n] = useState(0);
  return <Comp_X id="faq" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_L open={e} setOpen={n} />} mobile={<Comp_O open={e} setOpen={n} />} />;
}