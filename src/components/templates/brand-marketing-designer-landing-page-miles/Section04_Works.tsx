// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    name: "Northbeam",
    tags: "Packaging · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p1.webp",
    alt: "Northbeam coffee packaging and merchandise flat lay",
    href: "#case-study",
    img: {
      Comp_X: 60,
      y: 278,
      w: 629,
      Comp_H: 440
    },
    cap: {
      Comp_X: 64,
      y: 732,
      w: 625
    }
  }, {
    name: "Fernlight",
    tags: "Packaging · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p2.webp",
    alt: "Fernlight botanical skincare range on stone plinths",
    href: "#case-study",
    img: {
      Comp_X: 749,
      y: 361,
      w: 791,
      Comp_H: 554
    },
    cap: {
      Comp_X: 766,
      y: 934,
      w: 774
    }
  }, {
    name: "Tessera",
    tags: "Brand Identity · Signage",
    image: "https://cdn.jiro.build/Miles/Image/p3.webp",
    alt: "Tessera studio reception with dimensional logo wall",
    href: "#case-study",
    img: {
      Comp_X: 105,
      y: 975,
      w: 584,
      Comp_H: 447
    },
    cap: {
      Comp_X: 105,
      y: 1445,
      w: 584
    }
  }, {
    name: "Kitewise",
    tags: "Campaign · Out-of-Home",
    image: "https://cdn.jiro.build/Miles/Image/p4.webp",
    alt: "Kitewise “Move Different” bus shelter poster",
    href: "#case-study",
    img: {
      Comp_X: 870,
      y: 1154,
      w: 634,
      Comp_H: 447
    },
    cap: {
      Comp_X: 895,
      y: 1643,
      w: 609
    }
  }, {
    name: "Fernlight Ritual",
    tags: "Art Direction · Product Launch",
    image: "https://cdn.jiro.build/Miles/Image/p5.webp",
    alt: "Fernlight serum, cream and cleanser product line",
    href: "#case-study",
    img: {
      Comp_X: 79,
      y: 1759,
      w: 791,
      Comp_H: 554
    },
    cap: {
      Comp_X: 96,
      y: 2332,
      w: 774
    }
  }, {
    name: "Ordinal Books",
    tags: "Retail · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p6.webp",
    alt: "Ordinal Books shopfront window with branded totes",
    href: "#case-study",
    img: {
      Comp_X: 944,
      y: 1786,
      w: 584,
      Comp_H: 447
    },
    cap: {
      Comp_X: 944,
      y: 2256,
      w: 584
    }
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-white ${e}`}>Brands I’ve {<span className="font-['Give_You_Glory',cursive] leading-[0] text-black">Helped</span>} Grow.</h2>;
}
function Comp_R({
  name: e,
  tags: n,
  small: s = !1
}) {
  return <div className="flex items-center justify-between text-white">{<div>{<h3 className={`m-0 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat font-['Gilda_Display',serif] font-normal capitalize transition-[background-size] duration-500 group-hover:bg-[length:100%_1px] ${s ? "text-[24px] leading-[30px] tracking-[-0.7px]" : "text-[30px] leading-[35px] tracking-[-0.9px]"}`}>{e}</h3>}{<p className={`m-0 leading-[22px] ${s ? "text-[14px]" : "text-[16px]"}`}>{n}</p>}</div>}{<Comp_D />}</div>;
}
function Comp_L({
  src: e,
  alt: s,
  delay: i = 0
}) {
  let Comp_A = React.useRef(null),
    Comp_R = React.useRef(null),
    Comp_O = React.useRef(null);
  return React.useEffect(() => {
    let e = Comp_A.current,
      t = Comp_R.current,
      n = Comp_O.current;
    if (!e || !t || !n || Comp_M()) return;
    let s = 0,
      Comp_L = 0,
      Comp_C = 0,
      Comp_D = 0,
      Comp_X = e => {
        if (s >= 1) {
          t.style.clipPath = "none", n.style.transform = "";
          return;
        }
        let i = 1 - Math.pow(1 - s, 3),
          Comp_A = 118 * i - 9,
          Comp_R = 9 * Math.sqrt(1 - i),
          Comp_L = e / 1e3,
          Comp_O = [];
        for (let e = 24; e >= 0; e--) {
          let t = e / 24,
            n = Comp_A + Comp_R * Math.sin(t * Math.PI * 3 + 4.5 * Comp_L) * (.6 + .4 * Math.sin(t * Math.PI + 1.7 * Comp_L));
          Comp_O.push(`${(100 * t).toFixed(2)}% ${n.toFixed(2)}%`);
        }
        t.style.clipPath = `polygon(0% 0%, 100% 0%, ${Comp_O.join(",")})`, n.style.transform = `translateY(${-(16 * (1 - i))}%) scale(${1 + .12 * (1 - i)})`;
      },
      Comp_P = e => {
        Comp_L = 0;
        let t = Comp_C ? Math.min(.05, (e - Comp_C) / 1e3) : 0;
        Comp_C = e, s = Math.min(1, s + t / 1.6), Comp_X(e), s < 1 && (Comp_L = requestAnimationFrame(Comp_P));
      },
      Comp_U = () => {
        cancelAnimationFrame(Comp_L), Comp_L = 0, Comp_C = 0, s = 0, Comp_X(performance.now());
      };
    Comp_U();
    let Comp_H = new IntersectionObserver(([e]) => {
      clearTimeout(Comp_D), e.isIntersecting ? Comp_D = window.setTimeout(() => {
        Comp_L || (Comp_L = requestAnimationFrame(Comp_P));
      }, i) : Comp_U();
    }, {
      threshold: .2
    });
    return Comp_H.observe(e), () => {
      Comp_H.disconnect(), clearTimeout(Comp_D), cancelAnimationFrame(Comp_L);
    };
  }, [i]), <div ref={Comp_A} className="size-full overflow-hidden rounded-[14px]">{<div ref={Comp_R} className="size-full overflow-hidden">{<img ref={Comp_O} src={e} alt={s} className="size-full object-cover" />}</div>}</div>;
}
function Comp_O() {
  return <Comp_U id="work" height={2492} className="bg-[#e83f20]">{<Comp_F className="flex justify-center" style={Comp_P(0, 100, 1600)}>{<Comp_G dark={!0} square="#ffffff">Selected Work</Comp_G>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(0, 138, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_F>}{i.map((e, n) => {
      let s = Math.min(e.img.Comp_X, e.cap.Comp_X),
        i = Math.max(e.img.Comp_X + e.img.w, e.cap.Comp_X + e.cap.w),
        Comp_A = e.cap.y + 57 - e.img.y;
      return <div style={Comp_P(s, e.img.y, i - s, Comp_A)}>{<a href={e.href} className="group absolute inset-0 block no-underline" aria-label={`${e.name} — ${e.tags}`}>{<div className="overflow-hidden rounded-[14px]" style={Comp_P(e.img.Comp_X - s, 0, e.img.w, e.img.Comp_H)}>{<div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">{<Comp_L src={e.image} alt={e.alt} delay={n % 2 * 160} />}</div>}</div>}{<Comp_F delay={500 + n % 2 * 160} style={Comp_P(e.cap.Comp_X - s, e.cap.y - e.img.y, e.cap.w)}>{<Comp_R name={e.name} tags={e.tags} />}</Comp_F>}</a>}</div>;
    })}</Comp_U>;
}
function Comp_C() {
  return <section id="work" className="bg-[#e83f20] px-[20px] py-[64px]">{<Comp_F className="flex justify-center">{<Comp_G dark={!0} square="#ffffff">Selected Work</Comp_G>}</Comp_F>}{<Comp_F delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_F>}{<div className="mt-[36px] flex flex-col gap-[36px]">{i.map(e => <a href={e.href} className="group block no-underline">{<div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]">{<Comp_L src={e.image} alt={e.alt} />}</div>}{<Comp_F delay={450} className="mt-[12px]">{<Comp_R name={e.name} tags={e.tags} small={!0} />}</Comp_F>}</a>)}</div>}</section>;
}
function Comp_D() {
  return <span className="block size-[24px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[6px] group-hover:-rotate-45">{<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="rotate-90" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">{<path d="M12.25 4V20" />}{<path d="M6.59 9.66C9.5 9.66 12.25 7.1 12.25 4" />}{<path d="M17.91 9.66C15 9.66 12.25 7.1 12.25 4" />}</g>}</svg>}</span>;
}
function Comp_X() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_U({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_X() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_H({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_X() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_M() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = React.useRef(null),
    [Comp_L] = React.useState(Comp_M),
    [Comp_O, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (Comp_L) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section04_Works() {
  return <Comp_H desktop={<Comp_O />} mobile={<Comp_C />} />;
}