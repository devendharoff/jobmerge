## Add Template: Videography Portfolio Landing Page Brooks

### File 1 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L() {
  let [e, i] = useState("");
  return useEffect(() => {
    let e = () => {
      let e = new Date(),
        t = e.getHours(),
        s = String(e.getMinutes()).padStart(2, "0"),
        a = String(e.getSeconds()).padStart(2, "0"),
        n = t >= 12 ? "PM" : "AM";
      t %= 12;
      let r = String(t = t || 12).padStart(2, "0");
      i(`${r}:${s}:${a} ${n}`);
    };
    e();
    let t = setInterval(e, 1e3);
    return () => clearInterval(t);
  }, []), <div className="relative inline-flex items-center justify-center px-3 py-1.5 text-white font-['Geist',sans-serif] text-[16px] font-medium tracking-[-0.48px] select-none">{<span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#EB3F18]" />}{<span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#EB3F18]" />}{<span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#EB3F18]" />}{<span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#EB3F18]" />}{<span>{e || "05:16:32 PM"}</span>}</div>;
}
function Comp_O() {
  let e = [{
      text: "AS A",
      isAccent: !0
    }, {
      text: "VIDEOGRAPHER",
      isAccent: !1
    }, {
      text: "AND",
      isAccent: !0
    }, {
      text: "PHOTOGRAPHER,",
      isAccent: !1
    }, {
      text: "I FOCUS ON",
      isAccent: !0
    }, {
      text: "CAPTURING MOMENTS THAT",
      isAccent: !1
    }, {
      text: "NARRATE",
      isAccent: !0
    }, {
      text: "ENGAGING STORIES.",
      isAccent: !1
    }],
    i = e.map(e => e.text).join(" "),
    [a, n] = useState(0);
  useEffect(() => {
    let e = setInterval(() => {
      n(t => t < i.length ? t + 1 : (clearInterval(e), t));
    }, 30);
    return () => clearInterval(e);
  }, [i]);
  let r = 0;
  return <div className="w-[350px] max-w-full text-[22px] font-medium leading-[140%] tracking-[-0.66px] uppercase font-['Geist',sans-serif]">{e.map((e, s) => {
      let i = r;
      if (e.text.length, r += e.text.length + 1, a < i) return null;
      let n = e.text.slice(0, Math.max(0, a - i));
      return e.isAccent ? <span className="text-[#EB3F18] inline-block mr-[0.3em]">{n}</span> : <span className="text-[rgba(255,255,255,0.50)] hover:text-[#FFF] transition-colors duration-200 cursor-default inline-block mr-[0.3em]">{n}</span>;
    })}</div>;
}
let x = ["CINEMATIC VIDEOS", "BRAND FILMS", "DOCUMENTARIES", "MUSIC VIDEOS", "EVENT COVERAGE", "WEDDING FILMS", "COMMERCIAL SPOTS", "AERIAL DRONE"];
export default function Section01_HeaderHero() {
  let [e, c] = useState(!1),
    [p, m] = useState(null),
    [d, h] = useState(!1),
    f = [...x, ...x, ...x];
  return <header className="relative w-full min-h-screen h-screen flex flex-col justify-between overflow-hidden bg-[#0D0D0D] px-4 md:px-[48px] xl:px-[64px] py-[20px] select-none font-['Geist',sans-serif]">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
        @keyframes verticalScroll {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes horizontalScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-vertical-scroll { animation: verticalScroll 28s linear infinite; }
        .animate-vertical-scroll:hover { animation-play-state: paused; }
        .animate-horizontal-scroll { animation: horizontalScroll 18s linear infinite; }
        .animate-horizontal-scroll:hover { animation-play-state: paused; }
      `}</style>}{<div className="absolute inset-0 w-full h-full z-0 overflow-hidden">{<video autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover scale-105 filter brightness-90 contrast-110" src="https://cdn.jiro.build/Nathaniel/All%20Images/header%20bg%20nathaniel.mp4" />}{<div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 pointer-events-none" />}</div>}{<div initial={{
      y: -50,
      opacity: 0
    }} animate={{
      y: 0,
      opacity: 1
    }} transition={{
      duration: .8,
      ease: "easeOut"
    }} className="relative z-10 w-full flex justify-between items-center self-stretch">{<div className="hidden md:flex items-center gap-[48px] xl:gap-[96px]">{<a href="#about" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">ABOUT</a>}{<a href="#work" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">WORK</a>}</div>}{<div className="hidden md:block">{<Comp_L />}</div>}{<div className="hidden md:flex justify-end items-center gap-[48px] xl:gap-[96px]">{<a href="#blog" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">BLOG</a>}{<a href="#contact" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">CONTACT</a>}</div>}{<div className="flex md:hidden items-center justify-between w-full">{<span className="text-white font-semibold text-lg tracking-wider">NATHANIEL</span>}{<div className="flex items-center gap-4">{<Comp_L />}{<button onClick={() => c(!e)} className="p-2 text-white hover:text-[#EB3F18] bg-black/40 border border-white/20 rounded-md backdrop-blur-md" aria-label="Toggle menu">{e ? <X size={20} /> : <Menu size={20} />}</button>}</div>}</div>}</div>}{<AnimatePresence>{e && <div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -20
      }} className="absolute top-[70px] left-4 right-4 z-50 bg-[#121212]/95 backdrop-blur-xl border border-white/10 p-6 rounded-xl flex flex-col gap-6 shadow-2xl md:hidden">{<a href="#about" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">ABOUT</a>}{<a href="#work" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">WORK</a>}{<a href="#blog" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">BLOG</a>}{<a href="#contact" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2">CONTACT</a>}</div>}</AnimatePresence>}{<div className="relative z-10 w-full flex flex-col items-start gap-8 md:gap-[64px] self-stretch my-auto">{<div initial={{
        opacity: 0,
        x: -30
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: .8,
        delay: .2
      }}>{<Comp_O />}</div>}{<div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-[32px] lg:gap-[46px] self-stretch w-full overflow-hidden">{<div initial={{
          x: -200,
          opacity: 0
        }} whileInView={{
          x: 0,
          opacity: 1
        }} viewport={{
          once: !1
        }} transition={{
          duration: 1,
          ease: [.16, 1, .3, 1]
        }} className="flex-[1.4] md:flex-[1.4] w-full min-w-0 flex items-center justify-start">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/name%20left.svg" alt="NATHANIEL" className="h-[10vw] sm:h-[10.5vw] md:h-[11vw] max-h-[170px] min-h-[36px] w-auto max-w-full object-contain" />}</div>}{<div initial={{
          x: 200,
          opacity: 0
        }} whileInView={{
          x: 0,
          opacity: 1
        }} viewport={{
          once: !1
        }} transition={{
          duration: 1,
          ease: [.16, 1, .3, 1]
        }} className="flex-1 md:flex-1 w-full min-w-0 flex items-center justify-start md:justify-end">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/name%20right.svg" alt="BROOKS" className="h-[10vw] sm:h-[10.5vw] md:h-[11vw] max-h-[170px] min-h-[36px] w-auto max-w-full object-contain" />}</div>}</div>}</div>}{<div initial={{
      y: 60,
      opacity: 0
    }} animate={{
      y: 0,
      opacity: 1
    }} transition={{
      duration: .9,
      ease: "easeOut",
      delay: .3
    }} className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6 self-stretch">{<div initial={{
        scale: .88,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        duration: .8,
        delay: .4
      }} className="relative flex flex-col justify-center items-center w-[220px] sm:w-[260px] h-[230px] sm:h-[272px] shrink-0">{<span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#EB3F18]" />}{<span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#EB3F18]" />}{<span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white" />}{<span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white" />}{<div className="w-[212px] sm:w-[252px] h-[222px] sm:h-[264px] overflow-hidden rounded-[2px] shadow-2xl relative group">{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/header%20left%20img.png" alt="Nathaniel Brooks Videographer" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />}</div>}</div>}{<div className="hidden md:flex flex-col items-center gap-[2px] mb-2">{<div className="flex items-center gap-[12px] text-[rgba(255,255,255,0.60)] font-['Geist'] text-[18px] font-medium leading-[130%] tracking-[-0.54px] uppercase">{<span>DRAG TO</span>}{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/video%20frame%20icon.svg" alt="Video Frame Icon" className="w-[18px] h-[18px] shrink-0" />}{<span>EXPLORE. DARE</span>}</div>}{<div className="flex items-center gap-[12px] text-[rgba(255,255,255,0.60)] font-['Geist'] text-[18px] font-medium leading-[130%] tracking-[-0.54px] uppercase">{<span>TO</span>}{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/play%20icon.svg" alt="Play Icon" className="w-[18px] h-[18px] shrink-0" />}{<span>EXPERIENCE MOTION.</span>}</div>}</div>}{<div className="w-full md:w-auto flex flex-col md:flex-row justify-start md:justify-end items-start md:items-end gap-[16px] md:gap-[32px]">{<div className="text-[#EB3F18] font-['Geist'] text-[20px] md:text-[22px] font-medium leading-[140%] tracking-[-0.66px] uppercase md:mb-[40px] shrink-0">EXPERTISE</div>}{<div className="hidden md:flex flex-col items-start w-[230px] h-[210px] pl-[16px] border-l border-[rgba(253,93,12,0.40)] overflow-hidden relative group" style={{
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 35%, rgba(0,0,0,1) 80%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 35%, rgba(0,0,0,1) 80%, rgba(0,0,0,1) 100%)"
        }} onMouseEnter={() => h(!0)} onMouseLeave={() => {
          h(!1), m(null);
        }}>{<div className={`flex flex-col gap-[14px] ${d ? "" : "animate-vertical-scroll"}`} style={{
            animationPlayState: d ? "paused" : "running"
          }}>{f.map((e, s) => {
              let i = p === s || null === p && s % 8 == 4;
              return <div onMouseEnter={() => m(s)} className={`font-['Geist'] text-[20px] font-medium leading-[140%] tracking-[-0.6px] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap ${i ? "text-white font-semibold" : "text-[rgba(255,255,255,0.60)] hover:text-white"}`}>{e}</div>;
            })}</div>}</div>}{<div className="flex md:hidden w-full overflow-hidden relative border-t border-[rgba(253,93,12,0.30)] pt-3 mt-2">{<div className="flex gap-6 animate-horizontal-scroll whitespace-nowrap">{f.map((e, s) => <span className="text-[rgba(255,255,255,0.70)] text-[16px] font-medium uppercase tracking-tight hover:text-white">{e} •</span>)}</div>}</div>}</div>}</div>}</header>;
}
```

### File 2 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section02_Marquee.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = [function () {
  return <svg viewBox="0 0 44 32" className="h-[32px] w-auto fill-white shrink-0">{<path d="M22 6C12 6 3.5 12 0 16C3.5 20 12 26 22 26C32 26 40.5 20 44 16C40.5 12 32 6 22 6ZM22 22C18.6863 22 16 19.3137 16 16C16 12.6863 18.6863 10 22 10C25.3137 10 28 12.6863 28 16C28 19.3137 25.3137 22 22 22ZM22 13C20.3431 13 19 14.3431 19 16C19 17.6569 20.3431 19 22 19C23.6569 19 25 17.6569 25 16C25 14.3431 23.6569 13 22 13Z" />}{<path d="M4 16C10 8 34 8 40 16" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />}</svg>;
}, function () {
  return <svg viewBox="0 0 90 32" className="h-[32px] w-auto fill-none stroke-white shrink-0">{<path d="M20 16C20 9.37258 25.3726 4 32 4C38.6274 4 44 9.37258 44 16C44 22.6274 49.3726 28 56 28C62.6274 28 68 22.6274 68 16C68 9.37258 62.6274 4 56 4C49.3726 4 44 9.37258 44 16C44 22.6274 38.6274 28 32 28C25.3726 28 20 22.6274 20 16Z" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}, function () {
  return <svg viewBox="0 0 32 32" className="h-[32px] w-auto fill-white shrink-0">{<path d="M4 4H12V18.5L20 4H28V28H20V13.5L12 28H4V4Z" />}</svg>;
}, function () {
  return <svg viewBox="0 0 96 32" className="h-[32px] w-auto fill-white shrink-0">{<text x="0" y="25" fontFamily="'Geist', sans-serif" fontSize="30" fontWeight="900" fontStyle="italic" letterSpacing="-1.5">LUJU</text>}{<text x="80" y="12" fontFamily="'Geist', sans-serif" fontSize="8" fontWeight="600">®</text>}</svg>;
}, function () {
  return <svg viewBox="0 0 48 32" className="h-[32px] w-auto fill-none stroke-white shrink-0" strokeWidth="2.5">{<rect x="2" y="2" width="44" height="28" rx="14" />}{<rect x="8" y="7" width="32" height="18" rx="9" />}{<rect x="14" y="12" width="20" height="8" rx="4" />}</svg>;
}, function () {
  return <svg viewBox="0 0 40 32" className="h-[32px] w-auto fill-white shrink-0">{<rect x="2" y="12" width="3" height="8" rx="1.5" />}{<rect x="8" y="7" width="3" height="18" rx="1.5" />}{<rect x="14" y="3" width="3" height="26" rx="1.5" />}{<rect x="20" y="0" width="4" height="32" rx="2" />}{<rect x="27" y="3" width="3" height="26" rx="1.5" />}{<rect x="33" y="7" width="3" height="18" rx="1.5" />}{<rect x="39" y="12" width="1" height="8" rx="0.5" />}</svg>;
}, function () {
  return <svg viewBox="0 0 90 32" className="h-[32px] w-auto fill-white shrink-0">{<text x="0" y="25" fontFamily="'Geist', sans-serif" fontSize="28" fontWeight="800" letterSpacing="-0.5">LOQO</text>}{<circle cx="82" cy="8" r="2" />}</svg>;
}, function () {
  return <svg viewBox="0 0 40 32" className="h-[32px] w-auto fill-white shrink-0">{<circle cx="20" cy="16" r="8" />}{<path d="M2 16C6 8 34 8 38 16C34 24 6 24 2 16Z" fill="none" stroke="white" strokeWidth="2.5" />}</svg>;
}];
export default function Section02_Marquee() {
  let e = [...s, ...s, ...s, ...s];
  return <section className="w-full bg-[#0A0A0A] overflow-hidden flex flex-col select-none py-0">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
        @keyframes horizontalScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes horizontalScrollReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left { animation: horizontalScroll 55s linear infinite; }
        .animate-marquee-left:hover { animation-play-state: paused; }
        .animate-line-marquee-left { animation: horizontalScroll 300s linear infinite; }
        .animate-line-marquee-right { animation: horizontalScrollReverse 300s linear infinite; }
      `}</style>}{<div className="w-full h-[24px] overflow-hidden flex relative opacity-80">{<div className="flex w-max animate-line-marquee-left shrink-0">{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/top%20line.png" alt="Top Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}</div>}</div>}{<div className="my-[24px] w-full overflow-hidden flex relative group">{<div className="flex items-center gap-[40px] w-max animate-marquee-left group-hover:[animation-play-state:paused] shrink-0">{e.map((e, s) => <div className="opacity-70 hover:opacity-100 transition-opacity duration-200 cursor-pointer flex items-center justify-center shrink-0">{<Comp_E />}</div>)}</div>}</div>}{<div className="w-full h-[24px] overflow-hidden flex relative opacity-80">{<div className="flex w-max animate-line-marquee-right shrink-0">{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/bottom%20line.png" alt="Bottom Line Pattern" className="h-[24px] w-auto object-cover shrink-0" />}</div>}</div>}</section>;
}
```

### File 3 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section03_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_N({
  targetNumber: e,
  prefix: r = "",
  suffix: l = "",
  title: o
}) {
  let [x, c] = useState(e),
    p = useRef(null),
    m = (0, a.useInView)(p, {
      once: !1,
      amount: .5
    });
  return <div ref={p} initial={{
    opacity: 0,
    y: 30
  }} animate={m ? {
    opacity: 1,
    y: 0
  } : {
    opacity: 0,
    y: 30
  }} transition={{
    duration: .7,
    ease: [.215, .61, .355, 1]
  }} onMouseEnter={() => {
    let t = 0,
      s = e / 30;
    c(0);
    let i = setInterval(() => {
      (t += s) >= e ? (c(e), clearInterval(i)) : c(Math.floor(t));
    }, 40);
  }} onMouseLeave={() => {
    c(e);
  }} className="relative flex items-center justify-center cursor-pointer select-none py-2 px-1 transition-transform duration-300 hover:scale-105">{<div className="text-[80px] sm:text-[100px] md:text-[115px] xl:text-[130px] font-bold leading-none tracking-[-2.6px] uppercase text-[rgba(10,10,10,0.10)] transition-colors duration-300 hover:text-[rgba(10,10,10,0.18)]">{r}{x}{l}</div>}{<div className="absolute inset-0 flex items-center justify-center text-center text-[#0A0A0A] font-['Geist',sans-serif] text-[16px] sm:text-[20px] xl:text-[24px] font-medium leading-[150%] tracking-[-0.72px] uppercase pointer-events-none px-2">{o}</div>}</div>;
}
export default function Section03_About() {
  let e = useRef(null),
    r = (0, a.useInView)(e, {
      once: !1,
      amount: .2
    }),
    [l, o] = useState(!1);
  return <section ref={e} className="w-full min-h-screen bg-[#EAE9DE] text-[#0A0A0A] py-[60px] md:py-[80px] px-[24px] md:px-[48px] xl:px-[64px] flex items-center justify-center font-['Geist',sans-serif] overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="w-full flex flex-col lg:flex-row items-stretch justify-between gap-[40px] md:gap-[60px] lg:gap-[80px] xl:gap-[120px] 2xl:gap-[180px]">{<div initial={{
        opacity: 0,
        x: -60
      }} animate={r ? {
        opacity: 1,
        x: 0
      } : {
        opacity: 0,
        x: -60
      }} transition={{
        duration: .8,
        ease: [.16, 1, .3, 1]
      }} className="w-full lg:w-[280px] xl:w-[320px] 2xl:w-[360px] shrink-0 py-[10px] lg:py-[40px] pb-0 lg:pb-[32px] flex flex-col justify-between items-start self-stretch">{<div className="relative inline-flex items-center justify-center px-3 py-1.5 text-[#0A0A0A] text-[14px] sm:text-[16px] font-medium tracking-[-0.48px] uppercase select-none">{<span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#0A0A0A]" />}{<span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#0A0A0A]" />}{<span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#0A0A0A]" />}{<span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#0A0A0A]" />}ABOUT ME</div>}{<div className="flex flex-col items-start gap-[28px] xl:gap-[32px] self-stretch mt-[40px] lg:mt-auto">{<div initial={{
            scale: .9,
            opacity: 0
          }} animate={r ? {
            scale: 1,
            opacity: 1
          } : {
            scale: .9,
            opacity: 0
          }} transition={{
            duration: .8,
            delay: .2
          }} className="w-[200px] h-[205px] xl:w-[225px] xl:h-[230px] overflow-hidden shadow-lg">{<video src="https://cdn.jiro.build/Nathaniel/All%20Images/about%20video.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}{<div className="flex items-center gap-[16px] xl:gap-[20px] self-stretch group cursor-pointer" onMouseEnter={() => o(!0)} onMouseLeave={() => o(!1)}>{<span className="text-[#0A0A0A] text-[22px] sm:text-[26px] lg:text-[28px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.96px] uppercase transition-colors duration-300 group-hover:text-[#EB3F18] whitespace-nowrap">MORE ABOUT ME</span>}{<div className="w-[40px] h-[40px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center">{<img src={l ? "https://cdn.jiro.build/Nathaniel/All%20SVG/color%20right%20up.svg" : "https://cdn.jiro.build/Nathaniel/All%20SVG/color%20right.svg"} alt="Arrow Icon" className="w-full h-full transition-transform duration-300 transform group-hover:scale-110" />}</div>}</div>}</div>}</div>}{<div initial={{
        opacity: 0,
        x: 60
      }} animate={r ? {
        opacity: 1,
        x: 0
      } : {
        opacity: 0,
        x: 60
      }} transition={{
        duration: .8,
        delay: .1,
        ease: [.16, 1, .3, 1]
      }} className="flex flex-col items-start gap-[30px] lg:gap-[40px] flex-1 w-full self-stretch justify-between">{<div className="flex flex-col items-start gap-[20px] lg:gap-[24px] self-stretch">{<p initial={{
            y: 35,
            opacity: 0
          }} whileInView={{
            y: 0,
            opacity: 1
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1]
          }} className="text-[20px] sm:text-[24px] lg:text-[28px] xl:text-[32px] 2xl:text-[35px] font-medium leading-[150%] tracking-[-0.96px] uppercase text-[#0A0A0A]">{<span className="text-[#EB3F18] mr-2">SINCE 2015,</span>}{<span className="mr-2">I'VE DEDICATED MYSELF TO TRANSFORMING MOMENTS INTO</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">ENGAGING VISUAL STORIES</span>}{<span>WITH CREATIVITY AND PRECISION.</span>}</p>}{<p initial={{
            y: 35,
            opacity: 0
          }} whileInView={{
            y: 0,
            opacity: 1
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            delay: .15,
            ease: [.16, 1, .3, 1]
          }} className="text-[20px] sm:text-[24px] lg:text-[28px] xl:text-[32px] 2xl:text-[35px] font-medium leading-[150%] tracking-[-0.96px] uppercase text-[#0A0A0A]">{<span className="text-[#EB3F18] mr-2">MY AIM IS SIMPLE:</span>}{<span className="mr-2">TO EVOKE REAL EMOTIONS, TELL IMPACTFUL STORIES, AND</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">CRAFT VISUALS</span>}{<span className="mr-2">THAT CONNECT. WHETHER IT'S A BRAND FILM, EVENT RECAP, OR</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">PERSONAL PROJECT</span>}{<span className="mr-2">, I TACKLE EACH FRAME WITH</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">ENTHUSIASM</span>}{<span>AND CREATIVITY.</span>}</p>}</div>}{<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] lg:gap-x-[60px] xl:gap-x-[80px] gap-y-[20px] lg:gap-y-[30px] w-full mt-[20px] lg:mt-[40px]">{<Comp_N targetNumber={15} suffix="+" title="YEARS OF EXPERIENCE" />}{<Comp_N targetNumber={150} suffix="+" title="COMPLETED PROJECTS" />}{<Comp_N targetNumber={9} suffix="K+" title="REPEATED CLIENTS" />}{<Comp_N targetNumber={98} suffix="%" title="CLIENT SATISFACTION" />}</div>}</div>}</div>}</section>;
}
```

### File 4 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section04_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section04_About() {
  let e = useRef(null),
    r = useRef(null),
    [l, o] = useState(!1),
    {
      scrollYProgress: x
    } = (0, a.useScroll)({
      target: e,
      offset: ["start end", "end start"]
    }),
    c = (0, n.useTransform)(x, [0, .15, .3, .6, 1], ["100vh", "40vh", "0px", "0px", "0px"]),
    p = (0, n.useTransform)(x, [0, .3, .6, 1], ["min(640px, 100%)", "min(640px, 100%)", "100%", "100%"]),
    m = (0, n.useTransform)(x, [0, .3, .6, 1], ["min(360px, 100%)", "min(360px, 100%)", "100%", "100%"]),
    d = (0, n.useTransform)(x, [.45, .65], [0, 1]),
    h = (0, n.useTransform)(x, [.5, .7], [0, 1]),
    f = (0, n.useTransform)(x, [.5, .7], ["30px", "0px"]),
    u = (0, n.useTransform)(x, [.65, .85], [0, 1]),
    g = (0, n.useTransform)(x, [.65, .85], [.4, 1]),
    N = (0, n.useTransform)(x, [.65, .85], ["20px", "0px"]),
    E = () => {
      r.current && (l ? (r.current.pause(), o(!1)) : (r.current.play(), o(!0)));
    };
  return <section ref={e} className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden flex items-center justify-center p-[24px] sm:p-[32px] md:p-[48px] xl:p-[64px]">{<div className="relative w-full h-full flex items-center justify-center overflow-hidden">{<div style={{
          y: c,
          width: p,
          height: m,
          borderRadius: "0px"
        }} className="relative overflow-hidden shadow-2xl flex items-center justify-center bg-[#0D0D0D] rounded-none shrink-0">{<video ref={r} src="https://cdn.jiro.build/Nathaniel/All%20Images/about%20video.mp4" className="w-full h-full object-cover select-none pointer-events-none" loop={!0} playsInline={!0} muted={!l} />}{<div style={{
            opacity: d
          }} className="absolute inset-0 bg-black/50 pointer-events-none" />}{<div style={{
            opacity: h,
            y: f
          }} className="absolute inset-0 flex items-center justify-center z-10 px-4">{<div className="flex items-center justify-center select-none cursor-pointer group max-w-full" onClick={E}>{<span className="text-white text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] 2xl:text-[112px] font-extrabold tracking-tight uppercase leading-none opacity-100">PLAY</span>}{<div style={{
                opacity: u,
                scale: g,
                y: N
              }} className="shrink-0 flex items-center justify-center mx-2 sm:mx-4">{<button type="button" onClick={e => {
                  e.stopPropagation(), E();
                }} aria-label={l ? "Pause video" : "Play video"} className="w-[48px] h-[48px] sm:w-[64px] sm:h-[64px] md:w-[80px] md:h-[80px] xl:w-[96px] xl:h-[96px] rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-2xl transition-transform duration-300 transform group-hover:scale-110 active:scale-95 shrink-0">{l ? <div className="flex items-center gap-1.5 sm:gap-2">{<span className="w-1.5 sm:w-2 h-4 sm:h-6 bg-white rounded-xs" />}{<span className="w-1.5 sm:w-2 h-4 sm:h-6 bg-white rounded-xs" />}</div> : <svg className="w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 text-[#EB3F18] translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">{<path d="M8 5v14l11-7z" />}</svg>}</button>}</div>}{<span className="text-white text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] 2xl:text-[112px] font-extrabold tracking-tight uppercase leading-none opacity-100">REEL</span>}</div>}</div>}</div>}</div>}</div>}</section>;
}
```

### File 5 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section05_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section05_Services() {
  let e = useRef(null),
    n = (0, a.useInView)(e, {
      once: !1,
      amount: .2
    }),
    [r, l] = useState(!1);
  return <section ref={e} className="w-full bg-[#EB3F18] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[36px] sm:pt-[42px] md:pt-[48px] xl:pt-[64px] 2xl:pt-[72px] pb-0 overflow-hidden font-['Geist',sans-serif] select-none">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="w-full flex flex-col justify-start items-start">{<div className="relative w-full pb-[12px] sm:pb-[16px] md:pb-[20px] flex justify-between items-end self-stretch">{<div className="overflow-hidden">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={n ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">MY SERVICES</h2>}</div>}{<a href="#services" initial={{
          opacity: 0,
          x: 40
        }} animate={n ? {
          opacity: 1,
          x: 0
        } : {
          opacity: 0,
          x: 40
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .25
        }} onMouseEnter={() => l(!0)} onMouseLeave={() => l(!1)} className="flex items-center gap-[10px] sm:gap-[14px] xl:gap-[20px] pb-[6px] sm:pb-[12px] md:pb-[16px] xl:pb-[20px] cursor-pointer group shrink-0 no-underline">{<span className="text-[#0A0A0A] text-center font-['Geist',sans-serif] text-[18px] sm:text-[22px] md:text-[26px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.5px] xl:tracking-[-0.96px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE</span>}{<div className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center overflow-hidden">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/white%20arrow%20right.svg" alt="Arrow Right" className="w-full h-full object-contain transition-transform duration-300 transform group-hover:translate-x-1 sm:group-hover:translate-x-1.5" />}</div>}</a>}{<div initial={{
          scaleX: 0
        }} animate={n ? {
          scaleX: 1
        } : {
          scaleX: 0
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1],
          delay: .15
        }} style={{
          transformOrigin: "left center"
        }} className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
          y: 25,
          opacity: 0
        }} animate={n ? {
          y: 0,
          opacity: 1
        } : {
          y: 25,
          opacity: 0
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .35
        }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PROFESSIONAL VIDEOGRAPHY SERVICES FOCUSED ON CREATING CINEMATIC VISUALS THAT INSPIRE EMOTION, STRENGTHEN CONNECTIONS, AND LEAVE A LASTING IMPRESSION THROUGH EVERY FRAME.</p>}</div>}</div>}</section>;
}
```

### File 6 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section06_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "01",
  number: "01.",
  title: "CINEMATIC VIDEOGRAPHY",
  subheading: "HIGH-QUALITY CINEMATIC VIDEOS THAT TELL YOUR STORY WITH EMOTION, VISUALS, AND PURPOSE.",
  tags: ["PORTRAIT", "HEADSHOT", "LIFESTYLE"],
  image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "02",
  number: "02.",
  title: "EVENT COVERAGE",
  subheading: "CAPTURING MEMORABLE MOMENTS, CONFERENCES, AND LIVE EXPERIENCES WITH DYNAMIC CINEMATIC FLAIR.",
  tags: ["CONFERENCE", "FESTIVAL", "LIFESTYLE"],
  image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "03",
  number: "03.",
  title: "COMMERCIAL & BRANDING",
  subheading: "ELEVATING BRANDS WITH STRIKING PROMOTIONAL FILMS AND IMPACTFUL VISUAL STORYTELLING.",
  tags: ["BRAND FILM", "COMMERCIAL", "PRODUCT"],
  image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "04",
  number: "04.",
  title: "CREATIVE & MUSIC VIDEOS",
  subheading: "VISUALLY STUNNING MUSIC VIDEOS AND ARTISTIC PROJECTS TAILORED TO DISRUPT AND INSPIRE.",
  tags: ["MUSIC VIDEO", "CREATIVE", "SHORT FILM"],
  image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "05",
  number: "05.",
  title: "DOCUMENTARY & FILM",
  subheading: "DEEP-DIVE DOCUMENTARY PRODUCTION BRINGING REAL-WORLD STORIES AND HUMAN PERSPECTIVES TO LIGHT.",
  tags: ["DOCUMENTARY", "SHORT FILM", "INTERVIEW"],
  image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "06",
  number: "06.",
  title: "POST-PRODUCTION & EDITING",
  subheading: "MASTER LEVEL COLOR GRADING, SOUND DESIGN, AND VFX EDITING TO PERFECT EVERY FRAME.",
  tags: ["COLOR GRADE", "SOUND DESIGN", "VFX EDIT"],
  image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1200"
}];
export default function Section06_Services() {
  let e = useRef(null),
    [l, o] = useState(0),
    {
      scrollYProgress: x
    } = (0, a.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    });
  (0, n.useMotionValueEvent)(x, "change", e => {
    let t = 1 / r.length,
      s = Math.min(r.length - 1, Math.floor(e / t));
    s !== l && o(s);
  });
  let c = e => {
    o(e);
  };
  return <section ref={e} id="services" style={{
    height: `${100 * r.length}vh`
  }} className="relative w-full bg-[#EB3F18] font-['Geist',sans-serif] select-none">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="sticky top-0 w-full h-screen bg-[#EB3F18] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[36px] sm:pt-[42px] md:pt-[48px] xl:pt-[64px] 2xl:pt-[72px] pb-0 flex items-start justify-center overflow-hidden">{<div className="w-full h-full max-h-[calc(100vh-64px)] flex flex-col lg:flex-row items-stretch justify-between gap-[24px]">{<div className="relative flex-1 h-full min-h-[320px] max-h-[750px] overflow-hidden">{r.map((e, s) => {
            let a = s === l,
              n = s === l + 1,
              r = s < l,
              o = "130%";
            return r ? o = "-105%" : a ? o = "0%" : n && (o = "calc(100% - 75px)"), <div onClick={() => c(s)} animate={{
              y: o,
              scale: a ? 1 : n ? .98 : .95
            }} transition={{
              duration: .7,
              ease: [.16, 1, .3, 1]
            }} style={{
              zIndex: a ? 30 : n ? 20 : r ? 10 : 1,
              height: "calc(100% - 90px)"
            }} className="absolute top-0 left-0 right-0 w-full rounded-[4px] overflow-hidden cursor-pointer shadow-xl">{<img src={e.image} alt={e.title} className={`w-full h-full object-cover transition-all duration-700 ease-out ${a ? "grayscale-0 contrast-100" : "grayscale contrast-125 opacity-80"}`} />}{!a && <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />}</div>;
          })}</div>}{<div className="w-full lg:w-[475px] shrink-0 py-[16px] lg:py-[32px] xl:py-[64px] flex flex-col items-start justify-start gap-[32px] lg:gap-[48px] xl:gap-[64px] overflow-y-auto no-scrollbar h-full">{r.map((e, s) => {
            let a = s === l;
            return <div onClick={() => c(s)} animate={{
              opacity: a ? 1 : .4
            }} transition={{
              duration: .4,
              ease: "easeInOut"
            }} className="w-full flex flex-col items-start cursor-pointer group transition-all duration-300">{<span className="text-[#0A0A0A] font-['Geist',sans-serif] text-[24px] sm:text-[28px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.96px] uppercase m-0 p-0">{e.number}</span>}{<h3 initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !1,
                amount: .2
              }} transition={{
                duration: .65,
                ease: [.16, 1, .3, 1]
              }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[32px] sm:text-[42px] md:text-[48px] xl:text-[56px] font-bold leading-none tracking-[-1.68px] uppercase m-0 p-0 mt-0">{e.title}</h3>}{a && <div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: "auto"
              }} exit={{
                opacity: 0,
                height: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="w-full flex flex-col items-start overflow-hidden">{<p className="mt-[12px] text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[16px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase max-w-[350px] w-full m-0">{e.subheading}</p>}{<div className="mt-[32px] flex items-center flex-wrap gap-[6px]">{e.tags.map(e => <div className="px-[10px] py-[7px] bg-white/10 flex items-center justify-center gap-[10px] backdrop-blur-xs">{<span className="text-[rgba(10,10,10,0.70)] text-center font-['Geist',sans-serif] text-[14px] sm:text-[16px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase">{e}</span>}</div>)}</div>}</div>}</div>;
          })}</div>}</div>}</div>}</section>;
}
```

### File 7 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section07_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
n.default.registerPlugin(r.ScrollTrigger);
let l = [{
    id: "01",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2001.mp4",
    leftTitle: "EVERY FRAME\nA STORY",
    rightTitle: "EVERY STORY\nA MEMORY",
    topLeftTag: "FEATURE FILMS",
    topRightTag: "DOCUMENTARIES",
    paragraph: "CRAFTING CINEMATIC EXPERIENCES THAT CONNECT AND INSPIRE"
  }, {
    id: "02",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2002.mp4",
    leftTitle: "ETERNAL\nHEROES",
    rightTitle: "POWERFUL\nLEGACY",
    topLeftTag: "COMMERCIAL",
    topRightTag: "CINEMATIC",
    paragraph: "BOLD VISUAL NARRATIVES BUILT FOR GLOBAL BRANDS AND CREATORS"
  }, {
    id: "03",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2003.mp4",
    leftTitle: "NEXFLOW\nPERSPECTIVE",
    rightTitle: "DYNAMIC\nFLUIDITY",
    topLeftTag: "BRAND FILM",
    topRightTag: "CREATIVE",
    paragraph: "SEAMLESS MOTION DESIGN AND HIGH IMPACT VISUAL STORYTELLING"
  }, {
    id: "04",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2004.mp4",
    leftTitle: "TURING\nVISION",
    rightTitle: "FUTURE\nHORIZON",
    topLeftTag: "INNOVATION",
    topRightTag: "DOCUMENTARY",
    paragraph: "EXPLORING THE BOUNDARIES OF CREATIVE CINEMATOGRAPHY"
  }, {
    id: "05",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2005.mp4",
    leftTitle: "UNISTUDIO\nLIVE REEL",
    rightTitle: "UNFORGETTABLE\nSOUNDSCAPE",
    topLeftTag: "MUSIC VIDEO",
    topRightTag: "EVENTS",
    paragraph: "HIGH ENERGY PRODUCTION WITH CAPTIVATING RHYTHM AND LIGHTS"
  }, {
    id: "06",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2006.mp4",
    leftTitle: "WEBHIRE\nEXPERIENCE",
    rightTitle: "DIGITAL\nDISRUPTION",
    topLeftTag: "CAMPAIGN",
    topRightTag: "COMMERCIAL",
    paragraph: "DISRUPTIVE DIGITAL VISUALS BUILT TO LEAVE A LASTING IMPRESSION"
  }],
  o = [{
    name: "ALL",
    count: "430+"
  }, {
    name: "BRAND FILMS",
    count: "23"
  }, {
    name: "COMMERCIALS",
    count: "63"
  }, {
    name: "DOCUMENTARIES",
    count: "49"
  }, {
    name: "MUSIC VIDEOS",
    count: "105"
  }, {
    name: "EVENT COVERAGE",
    count: "36"
  }];
export default function Section07_Works() {
  let e = useRef(null),
    x = useRef(null),
    [c, p] = useState(0),
    [m, d] = useState(!1),
    [h, f] = useState({
      x: 0,
      y: 0
    }),
    [u, g] = useState(!1);
  useEffect(() => {
    let t = n.default.context(() => {
      e.current && r.ScrollTrigger.create({
        trigger: e.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (l.length - 1)}`,
        pin: !0,
        scrub: !0,
        anticipatePin: 1,
        onUpdate: e => {
          p(Math.min(l.length - 1, Math.floor(e.progress * l.length)));
        }
      });
    }, e);
    return () => t.revert();
  }, []);
  let N = l[c],
    E = l[(c - 1 + l.length) % l.length],
    w = l[(c + 1) % l.length],
    j = useRef(c),
    [v, I] = useState(l[0].video);
  return useEffect(() => {
    j.current !== c && (I(l[j.current].video), j.current = c);
  }, [c]), <section ref={e} id="projects" className="relative w-full h-screen bg-[#0A0A0A] font-['Geist',sans-serif] select-none overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="w-full h-screen overflow-hidden flex flex-col justify-between items-center bg-[#0A0A0A] text-white p-0">{<div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#0A0A0A]">{<video src={v} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-0" />}{<AnimatePresence mode="sync">{<video initial={{
            clipPath: "inset(0% 50% 0% 50%)",
            scale: 1.05
          }} animate={{
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1
          }} exit={{
            opacity: 1
          }} transition={{
            duration: 1.1,
            ease: [.42, 0, .18, 1]
          }} src={N.video} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-10" />}</AnimatePresence>}</div>}{<div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none overflow-hidden">{<AnimatePresence mode="popLayout">{<div initial={{
            y: "-100%"
          }} animate={{
            y: "0%"
          }} exit={{
            y: "-100%"
          }} transition={{
            duration: .85,
            ease: [.42, 0, .18, 1]
          }} className="w-[240px] sm:w-[280px] xl:w-[320px] h-[90px] sm:h-[110px] xl:h-[130px] rounded-b-[4px] overflow-hidden shadow-2xl bg-black/80">{<video src={`${E.video}#t=0.5`} preload="auto" muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}</AnimatePresence>}</div>}{<div className="relative z-20 w-full max-w-[1600px] px-[16px] sm:px-[24px] md:px-[36px] xl:px-[48px] flex flex-col items-center justify-center h-full my-auto pt-[60px] pb-[60px]">{<div className="relative flex flex-col items-center w-full">{<div initial={{
            opacity: 0,
            y: -10
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .6,
            ease: [.16, 1, .3, 1]
          }} className="w-full max-w-[min(580px,82vw)] h-[24px] mb-[12px] flex justify-between items-center px-0 shrink-0">{<span className="text-[rgba(255,255,255,0.75)] font-['Geist',sans-serif] text-[12px] sm:text-[14px] xl:text-[15px] font-medium tracking-[-0.5px] uppercase">{N.topLeftTag}</span>}{<span className="text-[rgba(255,255,255,0.75)] font-['Geist',sans-serif] text-[12px] sm:text-[14px] xl:text-[15px] font-medium tracking-[-0.5px] uppercase">{N.topRightTag}</span>}</div>}{<div className="flex items-center justify-center gap-[16px] sm:gap-[24px] md:gap-[32px] w-full">{<div className="flex-1 flex justify-end text-right min-w-0">{<div initial={{
                opacity: 0,
                x: -20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="whitespace-pre-line z-20">{<h3 className="text-white font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[28px] md:text-[36px] lg:text-[44px] xl:text-[52px] font-bold leading-[1.05] tracking-[-1.5px] uppercase m-0 p-0 drop-shadow-md">{N.leftTitle}</h3>}</div>}</div>}{<div ref={x} onClick={() => d(!m)} onMouseEnter={() => g(!0)} onMouseLeave={() => g(!1)} onMouseMove={e => {
              if (!x.current) return;
              let t = x.current.getBoundingClientRect();
              f({
                x: e.clientX - t.left,
                y: e.clientY - t.top
              });
            }} animate={{
              width: m ? "100vw" : "min(580px, 82vw)",
              height: m ? "100vh" : "min(376px, 42vh)"
            }} transition={{
              duration: .6,
              ease: [.16, 1, .3, 1]
            }} className={`relative shrink-0 overflow-hidden cursor-pointer bg-transparent rounded-[4px] flex items-center justify-center ${m ? "fixed inset-0 z-50 rounded-none border-none" : "shadow-[0_0_0_9999px_rgba(0,0,0,0.68)] border border-white/10"}`}>{!m && <React.Fragment>{<svg className="absolute top-[8px] left-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M1 19V1H19" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute top-[8px] right-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M19 19V1H1" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute bottom-[8px] left-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M1 1V19H19" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute bottom-[8px] right-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-white z-30" viewBox="0 0 20 20" fill="none">{<path d="M19 1V19H1" stroke="currentColor" strokeWidth="2" />}</svg>}</React.Fragment>}{u && !m && <div initial={{
                opacity: 0,
                scale: .8
              }} animate={{
                opacity: 1,
                scale: 1
              }} exit={{
                opacity: 0,
                scale: .8
              }} style={{
                position: "absolute",
                left: h.x,
                top: h.y,
                transform: "translate(-50%, -50%)"
              }} className="pointer-events-none z-40 px-[16px] py-[10px] bg-black/75 backdrop-blur-md rounded-full border border-white/30 flex items-center gap-[8px] shadow-2xl">{<span className="text-white font-['Geist',sans-serif] text-[12px] sm:text-[13px] font-medium tracking-tight uppercase whitespace-nowrap">PLAY VIDEO</span>}{<svg className="w-[12px] h-[12px] text-[#EB3F18]" fill="currentColor" viewBox="0 0 24 24">{<path d="M8 5v14l11-7z" />}</svg>}</div>}</div>}{<div className="flex-1 flex justify-start text-left min-w-0">{<div initial={{
                opacity: 0,
                x: 20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="whitespace-pre-line z-20">{<h3 className="text-white font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[28px] md:text-[36px] lg:text-[44px] xl:text-[52px] font-bold leading-[1.05] tracking-[-1.5px] uppercase m-0 p-0 drop-shadow-md">{N.rightTitle}</h3>}</div>}</div>}</div>}{<div className="h-[52px] min-h-[52px] mt-[12px] flex items-center justify-center shrink-0 w-full">{<p initial={{
              opacity: 0,
              y: 15
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !1,
              amount: .2
            }} transition={{
              duration: .6,
              ease: [.16, 1, .3, 1]
            }} className="text-[rgba(255,255,255,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase text-center max-w-[580px] m-0">{N.paragraph}</p>}</div>}</div>}</div>}{<div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none overflow-hidden">{<AnimatePresence mode="popLayout">{<div initial={{
            y: "100%"
          }} animate={{
            y: "0%"
          }} exit={{
            y: "100%"
          }} transition={{
            duration: .85,
            ease: [.42, 0, .18, 1]
          }} className="w-[240px] sm:w-[280px] xl:w-[320px] h-[90px] sm:h-[110px] xl:h-[130px] rounded-t-[4px] overflow-hidden shadow-2xl bg-black/80">{<video src={`${w.video}#t=0.5`} preload="auto" muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}</AnimatePresence>}</div>}{<div className="absolute bottom-0 left-0 right-0 z-30 px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pb-[16px] sm:pb-[24px] flex items-end justify-between pointer-events-auto">{<div className="flex items-center gap-[20px] sm:gap-[32px] xl:gap-[48px]">{<div className="flex items-center gap-[12px]">{<button onClick={() => {
              p(e => (e - 1 + l.length) % l.length);
            }} aria-label="Previous Project" className="flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer group">{<svg className="w-[28px] h-[16px] sm:w-[36px] sm:h-[20px] transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M35 10H3M11 2L3 10l8 8" />}</svg>}</button>}{<button onClick={() => {
              p(e => (e + 1) % l.length);
            }} aria-label="Next Project" className="flex items-center justify-center text-[#EB3F18] hover:text-[#EB3F18]/80 transition-colors cursor-pointer group">{<svg className="w-[28px] h-[16px] sm:w-[36px] sm:h-[20px] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</button>}</div>}{<span className="text-white/80 font-['Geist',sans-serif] text-[12px] sm:text-[14px] font-medium tracking-tight uppercase">SLIDER {<span className="text-white/40 mx-1">/</span>} PROJECTS</span>}</div>}{<div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          delay: .2,
          ease: [.16, 1, .3, 1]
        }} className="hidden md:flex flex-col items-end gap-[3px] text-right">{o.map((e, s) => <div className={`text-[11px] sm:text-[12px] xl:text-[13px] font-medium tracking-tight uppercase transition-colors cursor-pointer ${0 === s ? "text-white" : "text-white/60 hover:text-white"}`}>{e.name} {<span className="text-[#EB3F18] font-bold">({e.count})</span>}</div>)}</div>}</div>}</div>}</section>;
}
```

### File 8 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section08_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
n.default.registerPlugin(r.ScrollTrigger);
let l = [{
  id: "t1",
  name: "DANIEL MORGAN",
  title: "BRAND COMMERCIAL, FIXORA",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"THE ENTIRE PRODUCTION '
  }, {
    text: "PROCESS ",
    muted: !0
  }, {
    text: "WAS SMOOTH, PROFESSIONAL, "
  }, {
    text: "AND ENJOYABLE. EVERY "
  }, {
    text: "SCENE ",
    muted: !0
  }, {
    text: "REFLECTED ",
    muted: !0
  }, {
    text: "OUR BRAND PERFECTLY, AND "
  }, {
    text: "THE FINAL VIDEO "
  }, {
    text: "EXCEEDED EXPECTATIONS WITH ITS "
  }, {
    text: "CINEMATIC QUALITY ",
    muted: !0
  }, {
    text: 'AND ATTENTION TO DETAIL."'
  }]
}, {
  id: "t2",
  name: "ALEXANDER WRIGHT",
  title: "DOCUMENTARY FILM, AURA MEDIA",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"THE STORYTELLING WAS '
  }, {
    text: "MASTERFUL ",
    muted: !0
  }, {
    text: "AND CAPTURED THE TRUE ESSENCE OF OUR VISION. "
  }, {
    text: "EVERY FRAME "
  }, {
    text: "WAS METICULOUSLY CRAFTED WITH "
  }, {
    text: "PRECISION ",
    muted: !0
  }, {
    text: "AND PASSION. HIGHEST "
  }, {
    text: "RECOMMENDATION ",
    muted: !0
  }, {
    text: 'FOR ANY HIGH-END PRODUCTION."'
  }]
}, {
  id: "t3",
  name: "MARCUS VANCE",
  title: "MUSIC VIDEO, VELVET RECORDS",
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"AN INCREDIBLE VISUAL '
  }, {
    text: "EXPERIENCE. ",
    muted: !0
  }, {
    text: "THE LIGHTING AND EDITING BROUGHT "
  }, {
    text: "OUR MUSIC ",
    muted: !0
  }, {
    text: "TO LIFE IN WAYS WE NEVER "
  }, {
    text: "IMAGINED POSSIBLE. "
  }, {
    text: "PURE CINEMATIC "
  }, {
    text: 'GENIUS."',
    muted: !0
  }]
}, {
  id: "t4",
  name: "SOPHIA CHEN",
  title: "CORPORATE FILM, NEXUS LABS",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"WORKING WITH THIS TEAM WAS A '
  }, {
    text: "GAME CHANGER ",
    muted: !0
  }, {
    text: "FOR OUR BRAND REPOSITIONING. "
  }, {
    text: "THEY DELIVERED "
  }, {
    text: "A BREATHTAKING COMMERCIAL "
  }, {
    text: "THAT RESONATED ",
    muted: !0
  }, {
    text: 'WITH MILLIONS OF VIEWERS WORLDWIDE."'
  }]
}, {
  id: "t5",
  name: "LIAM THORNE",
  title: "EVENT COVERAGE, APEX SUMMIT",
  image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"CAPTURD EVERY '
  }, {
    text: "CRITICAL MOMENT ",
    muted: !0
  }, {
    text: "WITH ABSOLUTE PERFECTION. THE "
  }, {
    text: "ENERGY AND ATMOSPHERE "
  }, {
    text: "WERE CONVEYED FLAMELESSLY THROUGH "
  }, {
    text: "STUNNING VISUALS ",
    muted: !0
  }, {
    text: 'AND DYNAMIC SOUND DESIGN."'
  }]
}, {
  id: "t6",
  name: "OLIVER ROSS",
  title: "FASHION FILM, VERVE STUDIO",
  image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"AN EYE FOR '
  }, {
    text: "ELEGANCE ",
    muted: !0
  }, {
    text: "AND DYNAMICS. THE COLOR GRADING "
  }, {
    text: "AND COMPOSITION "
  }, {
    text: "ELEVATED OUR NEW COLLECTION TO A "
  }, {
    text: "LUXURY STANDARD ",
    muted: !0
  }, {
    text: 'THAT SET US APART IN THE INDUSTRY."'
  }]
}, {
  id: "t7",
  name: "EMMA WATSON",
  title: "CREATIVE SHORT, LUMEN CINEMA",
  image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"FROM SCRIPT TO '
  }, {
    text: "FINAL CUT, ",
    muted: !0
  }, {
    text: "THE ATTENTION TO EMOTIONAL DETAIL WAS "
  }, {
    text: "INSPIRING. ",
    muted: !0
  }, {
    text: "THE AUDIENCE WAS MOVED TO TEARS. "
  }, {
    text: "TRULY ARTISTIC "
  }, {
    text: 'DIRECTORIAL DIRECTION."'
  }]
}, {
  id: "t8",
  name: "DAVID MILLER",
  title: "FEATURE FILM, HORIZON PICTURES",
  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"THE QUALITY OF '
  }, {
    text: "PRODUCTION ",
    muted: !0
  }, {
    text: "RIVALS HOLLYWOOD STUDIOS. "
  }, {
    text: "UNCOMPROMISING "
  }, {
    text: "PROFESSIONALISM, SPEED, AND "
  }, {
    text: "VISUAL BRILLIANCE ",
    muted: !0
  }, {
    text: 'FROM START TO FINISH."'
  }]
}];
export default function Section08_Testimonials() {
  let e = useRef(null),
    r = (0, a.useInView)(e, {
      once: !1,
      amount: .1
    }),
    [o, x] = useState(!1),
    c = useRef([]);
  return useEffect(() => {
    let t = n.default.context(() => {
      if (!e.current) return;
      let t = l.length,
        s = () => Math.min(974, .82 * window.innerWidth),
        i = s(),
        a = i + 24,
        r = -(i + 120);
      l.forEach((e, t) => {
        let s = c.current[t];
        s && (0 === t ? n.default.set(s, {
          x: 0,
          y: 0,
          opacity: 1,
          backgroundColor: "#FFFFFF",
          zIndex: 30
        }) : 1 === t ? n.default.set(s, {
          x: a,
          y: 220,
          opacity: 1,
          backgroundColor: "rgba(255, 255, 255, 0)",
          zIndex: 20
        }) : n.default.set(s, {
          x: a + (t - 1) * 300 + 200,
          y: 220,
          opacity: 0,
          backgroundColor: "rgba(255, 255, 255, 0)",
          zIndex: 10
        }));
      });
      let o = n.default.timeline({
        scrollTrigger: {
          trigger: e.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (t - 1)}`,
          pin: !0,
          scrub: 1,
          anticipatePin: 1,
          onRefresh: () => {
            a = (i = s()) + 24, r = -(i + 120);
          }
        }
      });
      for (let e = 0; e < t - 1; e++) {
        let t = c.current[e],
          s = c.current[e + 1],
          i = c.current[e + 2];
        t && s && (o.to(t, {
          x: r,
          y: 0,
          opacity: 0,
          duration: 1,
          ease: "power2.inOut"
        }, e), o.to(s, {
          x: 0,
          y: 0,
          opacity: 1,
          backgroundColor: "#FFFFFF",
          zIndex: 30,
          duration: 1,
          ease: "power2.inOut"
        }, e), i && o.to(i, {
          x: a,
          y: 220,
          opacity: 1,
          backgroundColor: "rgba(255,255,255,0)",
          zIndex: 20,
          duration: 1,
          ease: "power2.inOut"
        }, e));
      }
    }, e);
    return () => t.revert();
  }, []), <section ref={e} id="testimonials" className="relative w-full h-screen bg-[#EAE9DE] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] py-[48px] min-[900px]:py-[64px] overflow-hidden font-['Geist',sans-serif] select-none flex flex-col justify-between">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="w-full flex flex-col justify-start items-start shrink-0 z-10">{<div className="relative w-full pb-[12px] sm:pb-[16px] md:pb-[20px] flex justify-between items-end self-stretch">{<div className="overflow-hidden">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={r ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">CLIENT REVIEWS</h2>}</div>}{<a href="#testimonials" initial={{
          opacity: 0,
          x: 40
        }} animate={r ? {
          opacity: 1,
          x: 0
        } : {
          opacity: 0,
          x: 40
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .25
        }} onMouseEnter={() => x(!0)} onMouseLeave={() => x(!1)} className="flex items-center gap-[10px] sm:gap-[14px] xl:gap-[20px] pb-[6px] sm:pb-[12px] md:pb-[16px] xl:pb-[20px] cursor-pointer group shrink-0 no-underline">{<span className="text-[#0A0A0A] text-center font-['Geist',sans-serif] text-[18px] sm:text-[22px] md:text-[26px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.5px] xl:tracking-[-0.96px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE</span>}{<div className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center overflow-hidden">{<svg className="w-full h-full text-[#EB3F18] transition-transform duration-300 transform group-hover:translate-x-1 sm:group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</div>}</a>}{<div initial={{
          scaleX: 0
        }} animate={r ? {
          scaleX: 1
        } : {
          scaleX: 0
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1],
          delay: .15
        }} style={{
          transformOrigin: "left center"
        }} className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
          y: 25,
          opacity: 0
        }} animate={r ? {
          y: 0,
          opacity: 1
        } : {
          y: 25,
          opacity: 0
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .35
        }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PROFESSIONAL VIDEOGRAPHY SERVICES FOCUSED ON CREATING CINEMATIC VISUALS THAT INSPIRE EMOTION, STRENGTHEN CONNECTIONS, AND LEAVE A LASTING IMPRESSION THROUGH EVERY FRAME.</p>}</div>}</div>}{<div className="relative w-full flex-1 flex flex-col justify-start items-start pt-[32px] min-[900px]:pt-[48px] overflow-visible">{<div className="relative w-full h-full max-w-[1600px] mx-auto">{l.map((e, s) => <div ref={e => {
          c.current[s] = e;
        }} className="absolute top-0 left-0 w-full max-w-[min(974px,85vw)] p-[16px] sm:p-[20px] flex flex-col md:flex-row items-stretch gap-[20px] md:gap-[32px] border border-black/10 transition-colors duration-300 rounded-[0px]" style={{
          willChange: "transform, opacity, background-color"
        }}>{<div className="w-full md:w-[280px] lg:w-[320px] shrink-0 self-stretch min-h-[220px] md:min-h-0 relative overflow-hidden bg-black/5">{<img src={e.image} alt={e.name} className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500" />}</div>}{<div className="flex-1 flex flex-col justify-between self-stretch w-full min-w-0">{<div className="flex justify-between items-center w-full">{<div className="flex items-center gap-[4px]">{[void 0, void 0, void 0, void 0, void 0].map((s, i) => {
                  let a = i < (e.rating ?? 5);
                  return <svg className={`w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] ${a ? "text-[#EB3F18]" : "text-[rgba(0,0,0,0.30)]"}`} fill="currentColor" viewBox="0 0 24 24">{<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />}</svg>;
                })}</div>}{<div className="w-[30px] h-[26px] sm:w-[36px] sm:h-[32px] shrink-0 text-black/20 flex items-center justify-center rotate-180">{<svg width="100%" height="100%" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M14.4 0C6.44 0 0 6.44 0 14.4V32H16V16H8C8 11.58 11.58 8 16 8V0H14.4ZM34.4 0C26.44 0 20 6.44 20 14.4V32H36V16H28C28 11.58 31.58 8 36 8V0H34.4Z" fill="currentColor" />}</svg>}</div>}</div>}{<div className="mt-[12px] w-full">{<p className="font-['Geist',sans-serif] text-[16px] sm:text-[18px] lg:text-[20px] xl:text-[22px] font-medium leading-[160%] tracking-[-0.66px] uppercase text-[#000] m-0">{e.quoteSegments.map((e, s) => <span className={e.muted ? "text-[rgba(0,0,0,0.30)] hover:text-[#EB3F18] transition-colors duration-200 cursor-pointer" : ""}>{e.text}</span>)}</p>}</div>}{<div className="mt-[40px] flex flex-col items-start gap-[4px] self-stretch">{<h4 className="text-[#0C0C0C] font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[20px] font-bold leading-none tracking-[-0.152px] uppercase m-0">{e.name}</h4>}{<p className="text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase m-0">{e.title}</p>}</div>}</div>}</div>)}</div>}</div>}</section>;
}
```

### File 9 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section09_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "faq-1",
  question: "HOW DOES YOUR FILMING PROCESS WORK?",
  answer: "OUR FILMING PROCESS INCLUDES PRE-PRODUCTION PLANNING, ON-LOCATION SHOOTING WITH HIGH-END CINEMATIC EQUIPMENT, AND DETAILED POST-PRODUCTION EDITING, COLOR GRADING, AND SOUND DESIGN TO DELIVER A POLISHED FINAL FILM."
}, {
  id: "faq-2",
  question: "HOW LONG IS THE DELIVERY TIME?",
  answer: "MOST HIGHLIGHT FILMS AND SHORT-FORM VIDEOS ARE DELIVERED WITHIN 7–14 BUSINESS DAYS. LARGER COMMERCIAL PRODUCTIONS OR DOCUMENTARIES MAY REQUIRE 2–4 WEEKS, DEPENDING ON THE PROJECT'S COMPLEXITY."
}, {
  id: "faq-3",
  question: "DO YOU FILM INDOORS AND OUTDOORS?",
  answer: "YES, WE ARE FULLY EQUIPPED FOR BOTH INDOOR AND OUTDOOR FILMING WITH PROFESSIONAL LIGHTING, HIGH-END AUDIO GEAR, AND WEATHER-RESISTANT CINEMA RIGS TO ADAPT TO ANY ENVIRONMENT."
}, {
  id: "faq-4",
  question: "WHAT TYPES OF PROJECTS DO YOU FILM?",
  answer: "WE SPECIALIZE IN BRAND COMMERCIALS, DOCUMENTARIES, FEATURE FILMS, MUSIC VIDEOS, CORPORATE FILMS, AND HIGH-PROFILE EVENT COVERAGE WORLDWIDE."
}, {
  id: "faq-5",
  question: "IS EDITING INCLUDED IN EVERY PROJECT?",
  answer: "ABSOLUTELY. EVERY PROJECT INCLUDES FULL POST-PRODUCTION SERVICES INCLUDING COLOR GRADING, SOUND DESIGN, MUSIC LICENSING, AND REVISIONS TO GUARANTEE COMPLETE SATISFACTION."
}];
export default function Section09_FAQ() {
  let [e, l] = useState(1),
    o = useRef(null),
    x = (0, n.useInView)(o, {
      once: !1,
      amount: .1
    });
  return <section ref={o} id="faqs" className="w-full bg-[#EAE9DE] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[48px] pb-[64px] font-['Geist',sans-serif] select-none text-[#0A0A0A]">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="max-w-[1600px] mx-auto w-full flex flex-col justify-start items-start">{<div className="w-full flex flex-col justify-start items-start shrink-0">{<div className="overflow-hidden pb-[12px] sm:pb-[16px] md:pb-[20px] w-full">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={x ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">ANY QUESTIONS?</h2>}</div>}{<div className="relative w-full h-[1px] bg-[#0A0A0A] self-stretch">{<div initial={{
            scaleX: 0
          }} animate={x ? {
            scaleX: 1
          } : {
            scaleX: 0
          }} transition={{
            duration: .9,
            ease: [.16, 1, .3, 1],
            delay: .15
          }} style={{
            transformOrigin: "left center"
          }} className="absolute inset-0 bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
            y: 25,
            opacity: 0
          }} animate={x ? {
            y: 0,
            opacity: 1
          } : {
            y: 25,
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .35
          }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PLANNING A VIDEO PROJECT COMES WITH QUESTIONS. HERE ARE CLEAR ANSWERS TO HELP YOU BOOK WITH CONFIDENCE AND UNDERSTAND THE ENTIRE FILMMAKING PROCESS.</p>}</div>}</div>}{<div className="mt-[48px] sm:mt-[64px] xl:mt-[80px] w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-[32px] md:gap-[60px] xl:gap-[120px] 2xl:gap-[160px] min-[1600px]:gap-[180px]">{<div className="flex flex-col items-start gap-[32px] shrink-0">{<div className="w-[224px] h-[230px] shrink-0 bg-black overflow-hidden relative shadow-sm border border-black/10">{<video src="https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-a-scene-4034-large.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />}</div>}{<a href="#contact" className="flex items-center gap-[12px] sm:gap-[16px] cursor-pointer group no-underline">{<span className="text-[#0A0A0A] font-['Geist',sans-serif] text-[18px] sm:text-[22px] xl:text-[24px] font-medium leading-[150%] tracking-[-0.5px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE QUESTIONS</span>}{<div className="w-[28px] h-[28px] xl:w-[36px] xl:h-[36px] shrink-0 relative flex items-center justify-center overflow-hidden">{<svg className="w-full h-full text-[#EB3F18] transition-transform duration-300 transform group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</div>}</a>}</div>}{<div className="flex-1 w-full flex flex-col items-start gap-[0px]">{r.map((s, n) => {
            let r = e === n;
            return <div className="w-full flex flex-col">{<div className="w-full h-[1px] bg-[rgba(10,10,10,0.20)]" />}{<div className="py-[24px] sm:py-[28px] xl:py-[32px] w-full flex flex-col">{<button type="button" onClick={() => {
                  l(e === n ? null : n);
                }} className="w-full flex items-center justify-between gap-[32px] text-left bg-transparent border-none p-0 cursor-pointer group">{<h3 className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[20px] sm:text-[26px] xl:text-[32px] font-bold leading-[120%] tracking-[-0.32px] uppercase m-0 p-0 transition-opacity duration-200 group-hover:opacity-80">{s.question}</h3>}{<div className={`w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] shrink-0 flex items-center justify-center transition-colors duration-300 ${r ? "bg-[#EB3F18]" : "bg-[#000000]"}`}>{r ? <svg className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">{<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />}</svg> : <svg className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">{<path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />}</svg>}</div>}</button>}{<AnimatePresence initial={!1}>{r && <div initial={{
                    height: 0,
                    opacity: 0
                  }} animate={{
                    height: "auto",
                    opacity: 1
                  }} exit={{
                    height: 0,
                    opacity: 0
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="overflow-hidden">{<div className="pt-[14px]">{<p className="text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[17px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase max-w-[800px] w-full m-0">{s.answer}</p>}</div>}</div>}</AnimatePresence>}</div>}</div>;
          })}{<div className="w-full h-[1px] bg-[rgba(10,10,10,0.20)]" />}</div>}</div>}</div>}</section>;
}
```

### File 10 of 10: /components/templates/videography-portfolio-landing-page-brooks/Section10_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

export default (function () {
    let [e, a] = useState(""),
      [i, n] = useState(!1);
    return <footer className="w-full bg-[#EB3F18] pt-[120px] pb-0 font-['Geist',sans-serif] text-[#0A0A0A] select-none overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</style>}{<div className="w-full px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] mb-[120px] flex flex-col items-start gap-[20px] self-stretch">{<a href="#contact" className="w-full flex items-center justify-center gap-[16px] sm:gap-[24px] md:gap-[32px] xl:gap-[40px] group no-underline cursor-pointer">{<motion.h2 initial={{
            opacity: 0,
            y: 35
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1]
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[48px] sm:text-[72px] md:text-[96px] lg:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.8px] sm:tracking-[-3px] lg:tracking-[-4.48px] uppercase m-0 p-0 transition-transform duration-300 group-hover:translate-x-2">LET'S TALK</motion.h2>}{<div className="w-[48px] h-[48px] sm:w-[72px] sm:h-[72px] md:w-[96px] md:h-[96px] lg:w-[110px] lg:h-[110px] shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2">{<img src="https://cdn.jiro.build/TechConf/All%20SVG/right%20top%20up.svg" alt="Arrow Up Right" className="w-full h-full object-contain" />}</div>}</a>}{<div className="w-full h-[2px] bg-[rgba(10,10,10,0.40)] self-stretch" />}{<div className="w-full flex flex-col md:flex-row items-center justify-between gap-[20px] pt-[8px]">{<a href="mailto:nathanielbrooks@gmail.com" className="text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[16px] sm:text-[18px] font-medium leading-[150%] tracking-[-0.54px] lowercase no-underline hover:text-[#0A0A0A] transition-colors">nathanielbrooks@gmail.com</a>}{<div className="flex items-center gap-[12px]">{<a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-[24px] h-[24px] flex items-center justify-center text-[#0A0A0A] hover:opacity-70 transition-opacity">{<svg className="w-[20px] h-[20px]" fill="currentColor" viewBox="0 0 24 24">{<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />}</svg>}</a>}{<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-[24px] h-[24px] flex items-center justify-center text-[#0A0A0A] hover:opacity-70 transition-opacity">{<svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">{<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.49 1.49 0 1 0 0 2.98 1.49 1.49 0 0 0 0-2.98z" />}</svg>}</a>}{<a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-[24px] h-[24px] flex items-center justify-center text-[#0A0A0A] hover:opacity-70 transition-opacity">{<svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>}</a>}{<a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-[24px] h-[24px] flex items-center justify-center text-[#0A0A0A] hover:opacity-70 transition-opacity">{<svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">{<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />}</svg>}</a>}</div>}{<a href="tel:123456789" className="text-[rgba(10,10,10,0.70)] text-right font-['Geist',sans-serif] text-[16px] sm:text-[18px] font-medium leading-[150%] tracking-[-0.54px] no-underline hover:text-[#0A0A0A] transition-colors">(123) 456 789</a>}</div>}</div>}{<div className="w-full bg-[#0A0A0A] flex flex-col items-center self-stretch text-white">{<div className="w-full flex flex-col lg:flex-row items-center justify-between pl-[24px] sm:pl-[32px] md:pl-[40px] xl:pl-[48px] 2xl:pl-[64px] pr-0 py-0 gap-[48px] lg:gap-[64px] xl:gap-[96px]">{<div className="w-full lg:w-[476px] shrink-0 flex flex-col items-start pr-[24px] sm:pr-[32px] lg:pr-0 py-0">{<motion.h3 initial={{
              opacity: 0,
              y: 25
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !1,
              amount: .2
            }} transition={{
              duration: .7,
              ease: [.16, 1, .3, 1]
            }} className="text-white font-['Libre_Franklin',sans-serif] text-[22px] sm:text-[26px] font-bold leading-[120%] tracking-[-1.04px] uppercase m-0 p-0">NEVER MISS AN UPDATE</motion.h3>}{<motion.p initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !1,
              amount: .2
            }} transition={{
              duration: .7,
              delay: .1,
              ease: [.16, 1, .3, 1]
            }} className="mt-[14px] text-[rgba(255,255,255,0.70)] font-['Geist',sans-serif] text-[14px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase m-0">FROM WEDDINGS AND DOCUMENTARIES TO BRAND FILMS AND CREATIVE PROJECTS, LET'S TURN YOUR VISION INTO A CINEMATIC STORY.</motion.p>}{<form onSubmit={t => {
              t.preventDefault(), e.trim() && (n(!0), setTimeout(() => n(!1), 4e3), a(""));
            }} className="mt-[48px] lg:mt-[56px] w-full flex flex-col items-end gap-[6px]">{<div className="w-full pb-[6px] pr-[6px] flex items-center justify-between gap-[12px] border-b border-[rgba(255,255,255,0.40)] focus-within:border-white transition-colors">{<input type="email" required={!0} placeholder="ENTER YOUR MAIL" value={e} onChange={e => a(e.target.value)} className="w-full bg-transparent border-none outline-none text-white placeholder-[rgba(255,255,255,0.50)] font-['Geist',sans-serif] text-[14px] sm:text-[16px] font-medium tracking-[-0.48px] uppercase" />}{<button type="submit" className="bg-transparent border-none outline-none p-0 flex items-center gap-[8px] cursor-pointer group shrink-0">{<span className="text-white font-['Geist',sans-serif] text-[14px] sm:text-[16px] font-medium tracking-[-0.48px] uppercase group-hover:text-[rgba(255,255,255,0.80)] transition-colors">{i ? "THANKS!" : "SUBSCRIBE"}</span>}{<span className="text-[#EB3F18] font-bold text-[18px] sm:text-[20px] transition-transform duration-300 group-hover:translate-x-1">→</span>}</button>}</div>}</form>}</div>}{<div className="w-full lg:w-[720px] xl:w-[788px] 2xl:w-[788px] shrink-0 flex flex-col md:flex-row items-center justify-between gap-[32px] sm:gap-[40px] lg:gap-[48px] pl-0">{<div className="flex items-start gap-[24px] sm:gap-[48px] lg:gap-[56px] shrink-0 pr-[24px] sm:pr-[32px] lg:pr-0">{<div className="w-[120px] sm:w-[140px] flex flex-col items-start gap-[12px]">{<a href="#home" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">HOME</a>}{<a href="#about" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">ABOUT</a>}{<a href="#portfolio" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">PORTFOLIO</a>}{<a href="#services" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">SERVICES</a>}{<a href="#contact" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">CONTACT</a>}</div>}{<div className="w-[140px] sm:w-[160px] flex flex-col items-start gap-[12px]">{<a href="#projects" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">FEATURED WORK</a>}{<a href="#testimonials" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">TESTIMONIALS</a>}{<a href="#faqs" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">FAQ</a>}{<a href="#services" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">PRICING</a>}{<a href="#contact" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[15px] sm:text-[16px] font-medium leading-[160%] tracking-[-0.48px] uppercase no-underline transition-colors">BOOK A SHOOT</a>}</div>}</div>}{<div className="w-full md:flex-1 h-[320px] sm:h-[380px] lg:h-[440px] xl:h-[460px] relative overflow-hidden bg-black/40">{<video src="https://cdn.jiro.build/Nathaniel/All%20Images/about%20video.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700" />}</div>}</div>}</div>}{<div className="w-full h-[1px] bg-[rgba(255,255,255,0.20)]" />}{<div className="w-full px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] py-[24px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">{<p className="text-[rgba(255,255,255,0.70)] font-['Geist',sans-serif] text-[13px] sm:text-[14px] font-medium leading-[160%] tracking-[-0.42px] uppercase m-0">© {new Date().getFullYear()} NATHANIEL BROOKS. ALL RIGHTS RESERVED.</p>}{<div className="flex flex-wrap items-center justify-end gap-[16px] sm:gap-[24px]">{<a href="#privacy" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[13px] sm:text-[14px] font-medium leading-[160%] tracking-[-0.42px] uppercase no-underline transition-colors">PRIVACY POLICY</a>}{<a href="#terms" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[13px] sm:text-[14px] font-medium leading-[160%] tracking-[-0.42px] uppercase no-underline transition-colors">TERMS OF SERVICE</a>}{<a href="https://jiro.build" target="_blank" rel="noopener noreferrer" className="text-[rgba(255,255,255,0.70)] hover:text-white font-['Geist',sans-serif] text-[13px] sm:text-[14px] font-medium leading-[160%] tracking-[-0.42px] uppercase no-underline transition-colors">BUILD BY JIRO.BUILD</a>}</div>}</div>}</div>}</footer>;
  });
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/videography-portfolio-landing-page-brooks/Section01_HeaderHero";
import Section02_Marquee from "@/components/templates/videography-portfolio-landing-page-brooks/Section02_Marquee";
import Section03_About from "@/components/templates/videography-portfolio-landing-page-brooks/Section03_About";
import Section04_About from "@/components/templates/videography-portfolio-landing-page-brooks/Section04_About";
import Section05_Services from "@/components/templates/videography-portfolio-landing-page-brooks/Section05_Services";
import Section06_Services from "@/components/templates/videography-portfolio-landing-page-brooks/Section06_Services";
import Section07_Works from "@/components/templates/videography-portfolio-landing-page-brooks/Section07_Works";
import Section08_Testimonials from "@/components/templates/videography-portfolio-landing-page-brooks/Section08_Testimonials";
import Section09_FAQ from "@/components/templates/videography-portfolio-landing-page-brooks/Section09_FAQ";
import Section10_Footer from "@/components/templates/videography-portfolio-landing-page-brooks/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Marquee />
      <Section03_About />
      <Section04_About />
      <Section05_Services />
      <Section06_Services />
      <Section07_Works />
      <Section08_Testimonials />
      <Section09_FAQ />
      <Section10_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 10 files and update page.tsx