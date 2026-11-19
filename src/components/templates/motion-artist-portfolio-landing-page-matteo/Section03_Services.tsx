// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let c = [{
    id: "motion-design",
    number: "01",
    title: "MOTION DESIGN",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2001.webp",
    alt: "Motion Design - Dynamic kinetic graphics and branding"
  }, {
    id: "3d-animation",
    number: "02",
    title: "3D ANIMATION",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2002.webp",
    alt: "3D Animation - Immersive spatial visual experiences"
  }, {
    id: "visual-effects",
    number: "03",
    title: "VISUAL EFFECTS",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2003.webp",
    alt: "Visual Effects - High precision CGI and composition"
  }, {
    id: "title-sequences",
    number: "04",
    title: "TITLE SEQUENCES",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2004.webp",
    alt: "Title Sequences - Cinematic typography and branding"
  }, {
    id: "creative-direction",
    number: "05",
    title: "CREATIVE DIRECTION",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2005.webp",
    alt: "Creative Direction - Strategic visual storytelling"
  }],
  d = [{
    ...c[4],
    loopKey: "pre-05",
    originalIndex: 4
  }, {
    ...c[0],
    loopKey: "main-01",
    originalIndex: 0
  }, {
    ...c[1],
    loopKey: "main-02",
    originalIndex: 1
  }, {
    ...c[2],
    loopKey: "main-03",
    originalIndex: 2
  }, {
    ...c[3],
    loopKey: "main-04",
    originalIndex: 3
  }, {
    ...c[4],
    loopKey: "main-05",
    originalIndex: 4
  }, {
    ...c[0],
    loopKey: "post-01",
    originalIndex: 0
  }, {
    ...c[1],
    loopKey: "post-02",
    originalIndex: 1
  }];
export default function Section03_Services() {
  let e = React.useRef(null),
    [p, x] = React.useState(0),
    {
      scrollYProgress: u
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    }),
    m = framerMotion.useTransform(u, [0, .1], [28, 680], {
      clamp: !0
    }),
    f = framerMotion.useTransform(u, [0, .1], [1.38, 1], {
      clamp: !0
    }),
    h = framerMotion.useTransform(u, [0, .05], [0, 1], {
      clamp: !0
    }),
    g = framerMotion.useTransform(u, [.01, .05], [0, 1], {
      clamp: !0
    }),
    v = framerMotion.useTransform(u, [.01, .05], [-40, 0], {
      clamp: !0
    }),
    y = framerMotion.useTransform(u, [.01, .05], [0, 1], {
      clamp: !0
    }),
    b = framerMotion.useTransform(u, [.01, .05], [50, 0], {
      clamp: !0
    }),
    w = framerMotion.useTransform(u, [0, .1], [12, 50], {
      clamp: !0
    }),
    j = framerMotion.useTransform(u, [0, .1], [1.25, 1], {
      clamp: !0
    }),
    N = framerMotion.useTransform(u, [0, .1, .28, .46, .64, .82, 1], [-352.79999999999995, -504, -1008, -1512, -2016, -2520, -2520], {
      clamp: !0
    }),
    E = framerMotion.useTransform(u, [.02, .22, .42, .62, .82, 1], ["0%", "-20%", "-40%", "-60%", "-80%", "-80%"], {
      clamp: !0
    });
  return framerMotion.useMotionValueEvent(u, "change", e => {
    e < .2 ? x(0) : e < .38 ? x(1) : e < .56 ? x(2) : e < .74 ? x(3) : x(4);
  }), <section ref={e} id="services" className="relative w-full bg-[#F3EDED] z-20" style={{
    height: "420vh",
    backgroundColor: "#F3EDED"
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
    }} />}{<div id="services-viewport" className="sticky top-0 h-screen w-full overflow-hidden bg-[#F3EDED] text-[#01070B] flex flex-col justify-between items-center select-none" style={{
      backgroundColor: "#F3EDED"
    }}>{<div id="services-image-stream" style={{
        opacity: h
      }} className="hidden lg:block absolute inset-0 w-full h-full z-10 overflow-hidden pointer-events-auto">{<div className="relative w-full h-full flex items-center justify-center">{<div style={{
            y: N,
            top: "calc(50% - 240px)"
          }} className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-[24px]">{d.map(e => {
              let i = e.originalIndex === p;
              return <div id={`service-image-${e.loopKey}`} className="relative w-[522px] h-[480px] rounded-[10px] overflow-hidden shrink-0 transition-all duration-300 ease-out cursor-pointer shadow-md" style={{
                width: "522px",
                height: "480px",
                opacity: 1,
                filter: i ? "grayscale(0%) saturate(1.2) contrast(1.05)" : "grayscale(100%) contrast(1.15) brightness(0.95)"
              }}>{<default src={e.image} alt={e.alt} fill={!0} sizes="522px" priority={0 === e.originalIndex} className="object-cover" referrerPolicy="no-referrer" />}</div>;
            })}</div>}</div>}</div>}{<div id="services-typography-desktop" className="hidden lg:flex absolute inset-0 w-full h-full items-center justify-center pointer-events-none z-20">{<div className="w-full max-w-[1600px] flex flex-row items-center justify-center px-4">{<div id="services-heading-what" style={{
            scale: f,
            transformOrigin: "right center"
          }} className="flex items-center justify-end shrink-0 whitespace-nowrap pointer-events-auto">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] tracking-tight leading-none text-[115px] xl:text-[124px] 2xl:text-[132px] whitespace-nowrap cursor-default" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%",
              color: "#01070B"
            }}>WHAT</h2>}</div>}{<div style={{
            width: m
          }} className="shrink-0 pointer-events-none" aria-hidden="true" />}{<div id="services-heading-offer" style={{
            scale: f,
            transformOrigin: "left center"
          }} className="flex items-center justify-start shrink-0 whitespace-nowrap pointer-events-auto pl-6">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] tracking-tight leading-none text-[115px] xl:text-[124px] 2xl:text-[132px] whitespace-nowrap cursor-default" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%",
              color: "#01070B"
            }}>I OFFER</h2>}</div>}</div>}</div>}{<div id="services-typography-mobile" className="flex lg:hidden absolute inset-0 w-full h-full flex-col items-center justify-center pointer-events-none z-20 px-4">{<div style={{
          scale: j
        }} className="flex flex-row items-center justify-center whitespace-nowrap mb-4 pointer-events-auto">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] text-[42px] sm:text-[64px] leading-none">WHAT</h2>}{<div style={{
            width: w
          }} className="shrink-0" />}{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] text-[42px] sm:text-[64px] leading-none whitespace-nowrap">I OFFER</h2>}</div>}{<div style={{
          opacity: h
        }} className="relative w-full max-w-[320px] sm:max-w-[420px] h-[300px] sm:h-[380px] overflow-hidden rounded-[8px] pointer-events-auto">{<div style={{
            x: E
          }} className="flex flex-row h-full w-[500%] absolute top-0 left-0">{c.map((e, i) => <div className="w-1/5 h-full px-1.5 shrink-0">{<div className="relative w-full h-full rounded-[8px] overflow-hidden transition-all duration-300" style={{
                filter: i === p ? "grayscale(0%) saturate(1.2)" : "grayscale(100%)"
              }}>{<default src={e.image} alt={e.alt} fill={!0} sizes="(max-width: 640px) 320px, 420px" className="object-cover" referrerPolicy="no-referrer" />}</div>}</div>)}</div>}</div>}</div>}{<div id="services-foreground-overlays" className="w-full h-full flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[24px] pb-[24px] relative box-border pointer-events-none z-30">{<div id="services-top-bar" style={{
          opacity: g,
          y: v
        }} className="w-full h-[60px] flex flex-row justify-between items-center shrink-0 z-30 pointer-events-auto">{<div id="services-index-indicator" className="flex items-baseline cursor-default">{<span className="font-big-shoulders font-[900] text-[36px] sm:text-[42px] leading-[110%] text-[#01070B] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              fontSize: "42px",
              lineHeight: "110%",
              color: "#01070B"
            }}>{c[p]?.number || "01"}</span>}{<span className="font-big-shoulders font-[900] text-[24px] sm:text-[28px] text-[#7A7575] ml-1.5" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#7A7575"
            }}>/ 05</span>}</div>}{<button id="services-view-all-btn" initial="initial" whileHover="hover" whileTap="tap" className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 w-auto h-[48px] sm:h-[60px] bg-[#01070B] rounded-[8px] cursor-pointer shadow-md">{<div variants={{
              initial: {
                scaleX: 0
              },
              hover: {
                scaleX: 1
              },
              tap: {
                scaleX: 1
              }
            }} style={{
              transformOrigin: "left"
            }} transition={{
              duration: .45,
              ease: [.22, 1, .36, 1]
            }} className="absolute inset-0 bg-[#FC6003] z-0" />}{<span className="relative z-10 font-big-shoulders font-[900] text-[18px] sm:text-[24px] leading-[140%] uppercase text-[#F3EDED] group-hover:text-[#01070B] whitespace-nowrap flex items-center transition-colors duration-200" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900
            }}>{"VIEW ALL SERVICES".split("").map((e, i) => <span variants={{
                initial: {
                  opacity: 1,
                  y: 0
                },
                hover: {
                  opacity: [0, 1],
                  y: [4, 0],
                  transition: {
                    delay: .022 * i,
                    duration: .22,
                    ease: [.22, 1, .36, 1]
                  }
                }
              }} className="inline-block" style={{
                whiteSpace: " " === e ? "pre" : "normal"
              }}>{e}</span>)}</span>}{<div className="relative z-10 overflow-hidden w-[32px] sm:w-[40px] h-[32px] sm:h-[40px] bg-[#F3EDED] group-hover:bg-[#01070B] rounded-[6px] flex items-center justify-center shrink-0 transition-colors duration-300">{<div variants={{
                initial: {
                  x: 0,
                  y: 0,
                  opacity: 1
                },
                hover: {
                  x: [0, 16, -16, 0],
                  y: [0, -16, 16, 0],
                  opacity: [1, 0, 0, 1],
                  transition: {
                    duration: .48,
                    times: [0, .42, .48, 1],
                    ease: [.22, 1, .36, 1]
                  }
                }
              }} className="flex items-center justify-center">{<ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#01070B] group-hover:text-[#FC6003] stroke-[2.5] transition-colors duration-300" />}</div>}</div>}</button>}</div>}{<div className="w-full flex-1 pointer-events-none" />}{<div id="services-bottom-row" className="w-full flex justify-end items-end shrink-0 pb-2 z-30 pointer-events-none">{<div id="services-list-container" style={{
            opacity: y,
            x: b
          }} className="flex flex-col items-start gap-[6px] sm:gap-[8px] w-full sm:w-[374px] pointer-events-auto">{c.map((e, i) => {
              let s = i === p;
              return <div id={`service-item-${e.id}`} className="w-full text-left cursor-pointer">{<span className={`font-big-shoulders font-[900] uppercase tracking-tight block leading-[140%] transition-colors duration-200 ${s ? "text-[#FC6003] text-[24px] sm:text-[28px]" : "text-[#7A7575] text-[20px] sm:text-[24px]"}`} style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: s ? "#FC6003" : "#7A7575",
                  opacity: 1
                }}>{e.title}</span>}</div>;
            })}</div>}</div>}</div>}</div>}</section>;
}