// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = "https://cdn.jiro.build/Backer/All%20Images/about%20img.png",
  a = [{
    id: "media-1",
    type: "image",
    src: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop",
    alt: "Creative Discovery & Concept Sketching"
  }, {
    id: "media-2",
    type: "video",
    src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%201.avif",
    alt: "Motion Visuals in Production"
  }, {
    id: "media-3",
    type: "image",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    alt: "Visual Art & 3D Typography Flow"
  }, {
    id: "media-4",
    type: "video",
    src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%203.avif",
    alt: "Cinematic Creative Animation"
  }, {
    id: "media-5",
    type: "image",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Global Agency Studio Experience"
  }],
  n = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 3
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: .35,
        ease: [.22, 1, .36, 1]
      }
    }
  },
  o = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .014,
        delayChildren: .05
      }
    }
  };
function Comp_C({
  text: e,
  className: i,
  colorClass: s
}) {
  let l = e.split(" ");
  return <span className={i}>{l.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.24em]">{e.split("").map((e, i) => <span variants={n} className={`inline-block ${s || ""}`}>{e}</span>)}</span>)}</span>;
}
export default function Section02_About() {
  let e = {
      hidden: {
        opacity: 0,
        y: 24,
        filter: "blur(6px)"
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: .7,
          ease: [.22, 1, .36, 1]
        }
      }
    },
    n = {
      hidden: {
        opacity: 0,
        scale: .95
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: .6,
          ease: [.22, 1, .36, 1]
        }
      }
    },
    d = i.default.useRef(null),
    [p, x] = i.default.useState(1);
  return i.default.useEffect(() => {
    let e = () => {
      if (d.current) {
        let e = d.current.parentElement?.offsetWidth || window.innerWidth;
        e < 1472 ? x(e / 1472) : x(1);
      }
    };
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), <section id="about" className="relative z-10 w-full bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center" style={{
    backgroundColor: "#01070B"
  }}>{<style dangerouslySetInnerHTML={{
      __html: `
          @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Big+Shoulders+Text:wght@700;900&family=Geist:wght@300;400;500;600;700&display=swap');
          
          .font-big-shoulders {
            font-family: 'Big Shoulders Display', 'Big Shoulders', sans-serif;
            font-optical-sizing: auto;
          }
          .font-geist {
            font-family: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `
    }} />}{<div variants={{
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .1,
          delayChildren: .1
        }
      }
    }} initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .2
    }} className="w-full min-h-[900px] flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[84px] pb-[48px] gap-[60px] lg:gap-[100px] xl:gap-[130px] box-border relative">{<div className="w-full relative">{<div ref={d} className="hidden lg:flex justify-end relative w-full overflow-visible" style={{
          height: `${480 * p}px`
        }}>{<div className="relative shrink-0 ml-auto" style={{
            width: "1472px",
            height: "480px",
            transform: `scale(${p})`,
            transformOrigin: "top right"
          }}>{<div variants={e} className="absolute" style={{
              position: "absolute",
              width: "82px",
              height: "19px",
              left: "374px",
              top: "8px"
            }}>{<span style={{
                fontFamily: "'Geist', sans-serif",
                fontStyle: "normal",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "120%",
                color: "#FC6003"
              }} className="block whitespace-nowrap">ABOUT ME</span>}</div>}{<div className="absolute" style={{
              position: "absolute",
              width: "849px",
              height: "238px",
              left: "623px",
              top: "0px"
            }}>{<h2 variants={o} className="font-big-shoulders" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontStyle: "normal",
                fontWeight: 900,
                fontSize: "58px",
                lineHeight: "110%"
              }}>{<Comp_C text="I turn ideas into stunning motion visuals and engaging stories that help brands connect with their audience" colorClass="text-[#F3EDED]" />} {<Comp_C text="each project the" colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}</div>}{<div className="absolute" style={{
              position: "absolute",
              width: "850px",
              height: "174px",
              left: "374px",
              top: "260px"
            }}>{<h3 variants={o} className="font-big-shoulders" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontStyle: "normal",
                fontWeight: 900,
                fontSize: "58px",
                lineHeight: "110%"
              }}>{<Comp_C text="begins with a clear" colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_C text="concept, strong creative direction, and high-quality animation throughout." colorClass="text-[#F3EDED]" />}</h3>}</div>}{<div variants={n} whileHover={{
              scale: 1.03
            }} transition={{
              duration: .3
            }} className="absolute overflow-hidden rounded-[8px] shadow-2xl" style={{
              position: "absolute",
              width: "224px",
              height: "232px",
              left: "1248px",
              top: "200px"
            }}>{<default src={l} alt="Matteo Backer - About Creative Concept" fill={!0} priority={!0} unoptimized={!0} sizes="224px" className="object-cover transition-transform duration-500 hover:scale-105" referrerPolicy="no-referrer" />}</div>}</div>}</div>}{<div className="flex lg:hidden flex-col gap-8 w-full">{<div variants={e}>{<span className="font-geist font-medium text-[16px] leading-[120%] tracking-[0.02em] text-[#FC6003] uppercase">ABOUT ME</span>}</div>}{<div className="flex flex-col gap-4">{<h2 variants={o} className="font-big-shoulders font-[900] text-[clamp(32px,6vw,48px)] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', sans-serif"
            }}>{<Comp_C text="I turn ideas into stunning motion visuals and engaging stories that help brands connect with their audience" colorClass="text-[#F3EDED]" />} {<Comp_C text="each project the" colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}{<h3 variants={o} className="font-big-shoulders font-[900] text-[clamp(32px,6vw,48px)] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', sans-serif"
            }}>{<Comp_C text="begins with a clear" colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_C text="concept, strong creative direction, and high-quality animation throughout." colorClass="text-[#F3EDED]" />}</h3>}</div>}{<div variants={n} className="relative w-[224px] h-[232px] overflow-hidden rounded-[8px] shadow-xl">{<default src={l} alt="Matteo Backer - About Creative Concept" fill={!0} unoptimized={!0} sizes="224px" className="object-cover" referrerPolicy="no-referrer" />}</div>}</div>}</div>}{<div className="w-full flex justify-end">{<div className="hidden lg:grid grid-cols-12 gap-x-3 xl:gap-x-5 w-full items-center ml-auto" style={{
          maxWidth: `${1472 * p}px`
        }}>{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[0].src} alt={a[0].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-4 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[1].src} alt={a[1].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-7 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[2].src} alt={a[2].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-9 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[3].src} alt={a[3].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-11 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[4].src} alt={a[4].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}</div>}{<div className="flex lg:hidden flex-row gap-3 w-full items-center overflow-x-auto pb-2 scrollbar-none">{a.map(e => <div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="relative shrink-0 w-[180px] sm:w-[220px] aspect-[16/10] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={e.src} alt={e.alt} fill={!0} unoptimized={!0} sizes="(max-width: 640px) 180px, 220px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>)}</div>}</div>}</div>}</section>;
}