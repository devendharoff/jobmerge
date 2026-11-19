// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = ["Read widely.", "Quoted often."],
  a = "In a world of endless content, the rare thing is a sentence worth keeping. My work has been read, heard and reviewed by publications on three continents.",
  i = [{
    name: "The Paper Review",
    style: "font-['Instrument_Serif',serif] italic text-[30px]"
  }, {
    name: "NORTHLIGHT",
    style: "font-['JetBrains_Mono',monospace] text-[20px] min-[1200px]:text-[22px] font-medium tracking-[0.1em]"
  }, {
    name: "Margin Notes",
    style: "font-['Instrument_Serif',serif] text-[30px]"
  }, {
    name: "Kestrel Weekly",
    style: "text-[22px] font-semibold tracking-[-0.02em]"
  }, {
    name: "The Long Read Co.",
    style: "font-['Instrument_Serif',serif] italic text-[30px]"
  }, {
    name: "INKWELL RADIO",
    style: "font-['JetBrains_Mono',monospace] text-[20px] min-[1200px]:text-[22px] font-medium tracking-[0.1em]"
  }];
function Comp_L({
  compact: e = !1
}) {
  let n = useRef(null),
    r = useRef(null),
    [a, i] = useState(!0),
    [Comp_O, Comp_C] = useState(!1);
  return <div onClick={() => {
    let e = n.current;
    e && (e.paused ? (e.play(), i(!0)) : (e.pause(), i(!1)));
  }} onMouseMove={e => {
    let t = e.currentTarget.getBoundingClientRect(),
      s = r.current;
    if (!s) return;
    let n = e.currentTarget.offsetWidth / t.width || 1,
      a = e.currentTarget.offsetHeight / t.height || 1;
    s.style.transform = `translate(${(e.clientX - t.left) * n}px, ${(e.clientY - t.top) * a}px) translate(-50%, -50%)`;
  }} onMouseEnter={() => Comp_C(!0)} onMouseLeave={() => Comp_C(!1)} className="relative h-full w-full cursor-none overflow-hidden rounded-[4px] bg-[#1b1a17]">{<video ref={n} src="https://videos.pexels.com/video-files/4872863/4872863-hd_1280_720_25fps.mp4" poster="https://images.pexels.com/videos/4872863/education-hand-writing-home-man-4872863.jpeg?auto=compress&w=1600" autoPlay={!0} muted={!0} loop={!0} playsInline={!0} preload="metadata" className="h-full w-full object-cover" />}{<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,14,12,0)_55%,rgba(15,14,12,0.7)_100%)]" />}{<div ref={r} className={`pointer-events-none absolute left-0 top-0 flex items-center justify-center rounded-full bg-[#F3EEE5] font-['JetBrains_Mono',monospace] uppercase text-[#0F0E0C] transition-[opacity,width,height] duration-300 ${e ? "h-16 w-16 text-[10px] min-[1200px]:text-[15px]" : "h-24 w-24 text-[12px] min-[1200px]:text-[15px]"} ${Comp_O ? "opacity-100" : "opacity-0"}`}>{a ? "Pause" : "Play"}</div>}{e && <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-[#F3EEE5] px-3 py-1 font-['JetBrains_Mono',monospace] text-[10px] min-[1200px]:text-[15px] uppercase text-[#0F0E0C]">{a ? "Tap to pause" : "Tap to play"}</span>}</div>;
}
function Comp_O() {
  var e, n;
  let Comp_O,
    Comp_C = useRef(null),
    Comp_M = useRef(null),
    Comp_U = useRef(null),
    Comp_H = useRef({
      cur: 0
    }),
    j = Comp_D();
  return e = Comp_C, n = e => {
    let t = e.height - window.innerHeight,
      s = Math.max(0, Math.min(1, t > 0 ? -e.top / t : 0)),
      n = Comp_H.current;
    n.cur += (s - n.cur) * (j ? 1 : .035);
    let r = n.cur,
      a = r < .5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2;
    Comp_M.current && (Comp_M.current.style.width = `${100 - 66.7 * a}%`, Comp_M.current.style.height = `${100 - 65 * a}%`), Comp_U.current && (Comp_U.current.style.opacity = String(Math.max(0, 1 - 3 * a)));
  }, (Comp_O = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_O.current(t.getBoundingClientRect(), s);
      },
      a = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (n = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              Comp_P: r
            }), t.sort((e, t) => e.Comp_P - t.Comp_P), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(r)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return a.observe(t), Comp_O.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_X height={1500}>{<Comp_F style={Comp_P(40, 100, 400)}>{<Comp_B className="text-[#F3EEE5]/70">(02) Featured in</Comp_B>}</Comp_F>}{<div style={Comp_P(40, 140, 1520)}>{<Comp_G as="h2" lines={r} className="font-['Anton',sans-serif] text-[124px] uppercase leading-[0.92]" />}</div>}{<div style={Comp_P(40, 900, 900, 540)} className="flex flex-col justify-end pr-10">{<p className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">( As featured in )</p>}{<p className="mt-5 max-w-[640px] text-[26px] font-medium leading-[1.3] tracking-[-0.02em] text-[#F3EEE5]/90">{a}</p>}{<div className="mt-9 grid max-w-[700px] grid-cols-3 gap-x-10 gap-y-5 text-[#F3EEE5]/70">{i.map(e => <span className={`whitespace-nowrap leading-none transition-colors hover:text-[#F3EEE5] ${e.style}`}>{e.name}</span>)}</div>}</div>}{<div style={Comp_P(40, 400, 1520, 1040)} className="flex items-end justify-end">{<div ref={Comp_M} className="relative h-full w-full">{<Comp_L />}{<div ref={Comp_U} className="pointer-events-none absolute bottom-10 left-10">{<p className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/75">{<span className="text-[#E5383B]">●</span>}  Now writing</p>}{<p className="mt-2 font-['Anton',sans-serif] text-[76px] uppercase leading-none">The Quiet Hour</p>}{<p className="mt-2 text-[17px] min-[1200px]:text-[20px] text-[#F3EEE5]/75">A novel about a lighthouse keeper and the last letter he never sent — out spring 2027.</p>}</div>}</div>}</div>}</Comp_X>}</div>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_B className="text-[#F3EEE5]/70">(02) Featured in</Comp_B>}</Comp_F>}{<Comp_G as="h2" lines={r} className="mt-5 font-['Anton',sans-serif] text-[52px] uppercase leading-[0.92] md:text-[96px]" />}{<Comp_F className="mt-10">{<div className="aspect-[4/5] w-full md:aspect-[16/9]">{<Comp_L compact={!0} />}</div>}</Comp_F>}{<Comp_F>{<p className="mt-10 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">( As featured in )</p>}{<p className="mt-4 max-w-[720px] text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#F3EEE5]/90 md:text-[24px]">{a}</p>}</Comp_F>}{<div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 text-[#F3EEE5]/70 md:grid-cols-3">{i.map((e, s) => <Comp_F delay={60 * s}>{<span className={`block whitespace-nowrap leading-none [zoom:0.8] ${e.style}`}>{e.name}</span>}</Comp_F>)}</div>}</div>;
}
function Comp_D() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_M() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_M() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_M() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_H(e = .15) {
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
function Comp_F({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_H(.15),
    Comp_L = Comp_D(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [i, Comp_L] = Comp_H(.2),
    Comp_O = Comp_D(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_D(),
    i = r || a,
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
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section03_Testimonials() {
  return <Comp_U id="featured" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}