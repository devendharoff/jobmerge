// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://cdn.jiro.build/Elias/All%20Images/default%20img.webp",
  a = "hello@eliasward.com",
  i = ["Book", "Essay", "Brand", "Website", "Coaching"],
  l = [{
    label: "Instagram",
    href: "#"
  }, {
    label: "LinkedIn",
    href: "#"
  }, {
    label: "Substack",
    href: "#"
  }, {
    label: "Goodreads",
    href: "#"
  }],
  o = [{
    w: "Novel",
    indent: 0
  }, {
    w: "Memoir",
    indent: 1
  }, {
    w: "Essay",
    indent: 3
  }, {
    w: "Column",
    indent: 2
  }, {
    w: "Manifesto",
    indent: 0
  }, {
    w: "Website",
    indent: 2
  }, {
    w: "Speech",
    indent: 0,
    dim: !0
  }, {
    w: "Newsletter",
    indent: 0,
    dim: !0
  }, {
    w: "Podcast",
    indent: 1
  }, {
    w: "Script",
    indent: 3
  }, {
    w: "Tagline",
    indent: 2
  }, {
    w: "Story",
    indent: 0
  }];
function Comp_C({
  small: e = !1
}) {
  let [n, r] = useState("Book"),
    [a, l] = useState(!1),
    o = "w-full border-b border-[#F3EEE5]/20 bg-transparent pb-3 pt-1 text-[18px] min-[1200px]:text-[21px] text-[#F3EEE5] outline-none transition-colors placeholder:text-[#F3EEE5]/35 focus:border-[#E5383B]",
    Comp_D = "font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/55";
  return a ? <div className="flex min-h-[300px] flex-col justify-center rounded-[6px] border border-[#F3EEE5]/15 p-10">{<p className="font-['Instrument_Serif',serif] text-[44px] italic leading-none text-[#E5383B]">Thank you.</p>}{<p className="mt-4 text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/70">Your note is on my desk. I will reply within 48 hours — usually sooner.</p>}{<button type="button" onClick={() => l(!1)} className="mt-6 self-start text-[14px] min-[1200px]:text-[16px] text-[#F3EEE5]/60 underline underline-offset-4 hover:text-[#F3EEE5]">Send another message</button>}</div> : <form onSubmit={e => {
    e.preventDefault(), l(!0);
  }} className={e ? "space-y-7" : "space-y-8"}>{<div className={e ? "space-y-7" : "grid grid-cols-2 gap-8"}>{<label className="block">{<span className={Comp_D}>Your name</span>}{<input required={!0} name="name" placeholder="John Carter" className={`${o} mt-2`} />}</label>}{<label className="block">{<span className={Comp_D}>Email</span>}{<input required={!0} type="email" name="email" placeholder="john@company.com" className={`${o} mt-2`} />}</label>}</div>}{<div>{<span className={Comp_D}>Project type</span>}{<div className="mt-3 flex flex-wrap gap-2">{i.map(e => <button type="button" onClick={() => r(e)} className={`h-10 rounded-full border px-5 text-[14px] min-[1200px]:text-[16px] transition-colors duration-300 ${n === e ? "border-[#E5383B] bg-[#E5383B] text-[#FFF8F0]" : "border-[#F3EEE5]/20 text-[#F3EEE5]/75 hover:border-[#F3EEE5] hover:bg-[#F3EEE5] hover:text-[#0F0E0C]"}`}>{e}</button>)}</div>}</div>}{<label className="block">{<span className={Comp_D}>Tell me about it</span>}{<textarea required={!0} name="message" rows={3} placeholder="A few lines about your idea, timeline and budget…" className={`${o} mt-2 resize-none`} />}</label>}{<E type="submit" variant="redOnDark" small={e}>Send it</E>}</form>;
}
function Comp_D({
  size: e
}) {
  let n = useRef(null);
  return useEffect(() => {
    let e = n.current;
    if (!e || typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false) return;
    let t = e.animate([{
      transform: "rotate(0deg)"
    }, {
      transform: "rotate(360deg)"
    }], {
      duration: 18e3,
      iterations: 1 / 0
    });
    return () => t.cancel();
  }, []), <div className="relative" style={{
    width: e,
    height: e
  }}>{<svg ref={n} viewBox="0 0 200 200" className="h-full w-full" aria-hidden={!0}>{<defs>{<path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />}</defs>}{<text className="fill-[#F3EEE5] font-['JetBrains_Mono',monospace] text-[15px] min-[1200px]:text-[17px] uppercase tracking-[0.18em]">{<textPath href="#badge-circle">Open for commissions • Winter 2026 • </textPath>}</text>}</svg>}{<span className="absolute inset-0 m-auto flex h-[38%] w-[38%] items-center justify-center rounded-full bg-[#E5383B] text-[#FFF8F0] transition-colors duration-300 hover:bg-[#F3EEE5] hover:text-[#0F0E0C]">{<Comp_V size={e / 7} className="-rotate-45" />}</span>}</div>;
}
function Comp_M() {
  return <Comp_F height={1320}>{<div style={Comp_H(40, 120, 260)} className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase leading-[1.55] tracking-[0.04em]">{o.map((e, s) => <Comp_J delay={40 * s}>{<p style={{
          paddingLeft: 22 * e.indent
        }} className={e.dim ? "text-[#F3EEE5]/35" : "text-[#F3EEE5]/85"}>{e.w}</p>}</Comp_J>)}</div>}{<Comp_J style={Comp_H(1330, 130, 210, 210)}>{<a href={`mailto:${a}`} aria-label="Email Elias">{<Comp_D size={210} />}</a>}</Comp_J>}{<div style={Comp_H(0, 120, 1600)} className="text-center">{<Comp_J>{<B className="text-[#F3EEE5]/70">(09) Contact</B>}</Comp_J>}{<N as="h2" lines={["Let's write", "something"]} className="mt-5 font-['Anton',sans-serif] text-[220px] uppercase leading-[0.88]" stagger={140} />}</div>}{<div style={Comp_H(500, 300, 600)} className="pointer-events-none -rotate-[8deg] text-center">{<Comp_K delay={600} className="font-['Instrument_Serif',serif] text-[230px] italic leading-none text-[#E5383B]">good.</Comp_K>}</div>}{<Comp_J delay={300} style={Comp_H(0, 590, 1600)}>{<p className="text-center font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#E5383B]">( Explore at your own pace — reply within 48 hours )</p>}</Comp_J>}{<div style={Comp_H(40, 680, 1520, 1)} className="bg-[#F3EEE5]/10" />}{<Comp_J delay={200} style={Comp_H(40, 740, 760)}>{<div className="flex items-center gap-5">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward" className="h-[72px] w-[72px] rounded-full bg-[#1b1a17] object-cover object-[50%_18%]" />}{<p className="text-[17px] min-[1200px]:text-[20px] leading-[1.5] text-[#F3EEE5]/70">Prefer email? I read every message myself{<br />}and reply within 48 hours.</p>}</div>}{<a href={`mailto:${a}`} className="mt-10 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 font-['Anton',sans-serif] text-[60px] uppercase leading-none tracking-[0.01em] transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-[#E5383B]">{a}</a>}{<div className="mt-12 flex gap-8 text-[15px] min-[1200px]:text-[17px] text-[#F3EEE5]/70">{l.map(e => <F href={e.href} className="hover:text-[#F3EEE5]">{e.label}</F>)}</div>}{<p className="mt-10 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/45">Studio — Rua das Flores 28, Lisbon · Mon–Fri, 9:00–17:00 WET</p>}</Comp_J>}{<Comp_J delay={300} style={Comp_H(920, 740, 640)}>{<Comp_C />}</Comp_J>}</Comp_F>;
}
function Comp_P() {
  return <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-20 sm:px-10 md:pb-32 md:pt-28">{<Comp_J>{<B className="text-[#F3EEE5]/70">(09) Contact</B>}</Comp_J>}{<div className="relative mt-5">{<N as="h2" lines={["Let's write", "something"]} className="font-['Anton',sans-serif] text-[17vw] uppercase leading-[0.88]" />}{<div className="pointer-events-none absolute left-[30%] top-[38%] -rotate-[8deg]">{<Comp_K delay={500} className="font-['Instrument_Serif',serif] text-[20vw] italic leading-none text-[#E5383B] md:text-[17vw]">good.</Comp_K>}</div>}</div>}{<Comp_J delay={200}>{<div className="mt-10 flex items-center gap-4">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward" className="h-14 w-14 rounded-full bg-[#1b1a17] object-cover object-[50%_18%]" />}{<p className="text-[15px] min-[1200px]:text-[17px] leading-[1.5] text-[#F3EEE5]/70">I read every message myself and reply within 48 hours.</p>}</div>}{<a href={`mailto:${a}`} className="mt-6 block break-all font-['Anton',sans-serif] text-[32px] uppercase leading-tight underline decoration-[#E5383B] decoration-2 underline-offset-[6px] md:text-[48px]">{a}</a>}</Comp_J>}{<Comp_J>{<div className="mt-12 max-w-[680px]">{<Comp_C small={!0} />}</div>}</Comp_J>}{<div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-[15px] min-[1200px]:text-[17px] text-[#F3EEE5]/70">{l.map(e => <F href={e.href}>{e.label}</F>)}</div>}</div>;
}
function Comp_X() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_U() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_F({
  height: e,
  children: s
}) {
  let n = Comp_U() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_G({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: o
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_U() >= 1200;
  return <Comp_L id={e} aria-label={o} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_B(e = .15) {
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
function Comp_J({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_B(.15),
    l = Comp_X(),
    o = i || l,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!o,
    transform: o ? "none" : "translateY(48px) scale(0.97)",
    filter: o ? "none" : "blur(8px)",
    transition: l ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let w = {
    redOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    creamOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineLight: {
      front: "bg-transparent text-[#FFF8F0] shadow-[inset_0_0_0_1px_rgba(255,248,240,0.45)]",
      back: "bg-[#FFF8F0] text-[#FB4E2B]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    dark: {
      front: "bg-[#0F0E0C] text-[#FFF8F0]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#0F0E0C]"
    },
    red: {
      front: "bg-[#FB4E2B] text-[#FFF8F0]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    cream: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineDark: {
      front: "bg-transparent text-[#0F0E0C] shadow-[inset_0_0_0_1px_rgba(15,14,12,0.4)]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#0F0E0C]",
      dotB: "bg-[#FB4E2B]"
    }
  },
  y = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function E({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let l = w[n],
    o = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => y.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_V />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${l.front}`} style={{
          transform: `translateZ(${o / 2}px)`
        }}>{Comp_M(l.dotF)}{e}{<Comp_V />}</span>}{<span className={`${Comp_D} ${Comp_C} ${l.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${o / 2}px)`
        }}>{Comp_M(l.dotB)}{e}{<Comp_V className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: o,
      "--half": `${o / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</a>;
}
function F({
  children: e,
  href: s,
  className: n = ""
}) {
  return <a href={s} className={`group inline-flex items-center gap-2 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${n}`}>{e}{<Comp_V size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function N({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: Comp_A = "div"
}) {
  let [i, l] = Comp_B(.2),
    o = Comp_X(),
    Comp_C = l || o;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: o ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_K({
  children: e,
  className: n = "",
  delay: r = 250
}) {
  let [a, i] = Comp_B(.3),
    l = Comp_X(),
    o = useRef(!1);
  return useEffect(() => {
    let e = a.current;
    if (!e) return;
    if (l) {
      e.style.opacity = "1";
      return;
    }
    if (!i && !o.current) return;
    o.current = !0;
    let t = e.animate(i ? [{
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
      duration: i ? 1100 : 500,
      delay: i ? r : 0,
      easing: "linear",
      fill: "both"
    });
    return () => t.cancel();
  }, [i, l, r, a]), <span ref={a} className={`inline-block origin-[45%_70%] ${n}`} style={{
    opacity: +!!l
  }}>{e}</span>;
}
function B({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_B(.3),
    a = Comp_X(),
    i = r || a,
    l = e.split(" "),
    o = 0;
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
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{l.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = o++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < l.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section10_About() {
  return <Comp_G id="contact" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_M />} mobile={<Comp_P />} />;
}