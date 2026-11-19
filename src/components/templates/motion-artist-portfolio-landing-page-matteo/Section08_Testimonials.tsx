// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let o = [{
  id: "t-1",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
  name: "Michael Turner",
  role: "Creative Director, Nova Studio",
  quote: "The motion visuals delivered were absolutely stunning. The attention to detail, creativity, and storytelling really brought our brand to life. Communication was smooth and professional throughout. Highly recommended!"
}, {
  id: "t-2",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png",
  name: "Sophia Laurent",
  role: "Head of Brand Design, Lumina Digital",
  quote: "Working together was an absolute game-changer. The 3D animation and cinematic flair elevated our product launch beyond our highest expectations. Truly an exceptional talent in motion design."
}, {
  id: "t-3",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
  name: "David Vance",
  role: "Executive Producer, Kinetic Media",
  quote: "Incredible eye for rhythm, pacing, and visual impact. Every frame felt polished, purposeful, and strikingly modern. Could not have asked for a better partner on our campaign."
}, {
  id: "t-4",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png",
  name: "Elena Rostova",
  role: "Lead Art Director, Veloce Studio",
  quote: "The speed and precision of delivery were unmatched. The visual identity motion pack provided seamless integration across all our global ad campaigns with flawless execution."
}, {
  id: "t-5",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
  name: "Marcus Chen",
  role: "Founder & CEO, Apex Interactive",
  quote: "Mastery in motion design is rare, but here you find pure excellence. Seamless communication, bold creative direction, and prompt delivery on every single project milestone."
}, {
  id: "t-6",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png",
  name: "Chloe Dubois",
  role: "Marketing Director, Pulse Creative",
  quote: "Our audience engagement skyrocketed by 180% after rolling out the new motion branding. Truly top-tier craftsmanship, visionary direction, and a pleasure to collaborate with."
}];
export default function Section08_Testimonials() {
  let [e, c] = React.useState(0),
    [d, p] = React.useState(1),
    x = o[e],
    u = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .014,
          delayChildren: .02
        }
      },
      exit: {
        opacity: 0,
        filter: "blur(8px)",
        transition: {
          duration: .2,
          ease: "easeInOut"
        }
      }
    },
    m = {
      hidden: {
        opacity: 0,
        filter: "blur(10px)",
        y: 4
      },
      visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          duration: .38,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <section id="testimonials" className="relative z-30 w-full min-h-screen bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center py-[80px] lg:py-[96px] px-6 sm:px-10 lg:px-[64px]" style={{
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
          staggerChildren: .15,
          delayChildren: .1
        }
      }
    }} initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} className="w-full max-w-[1600px] flex flex-col items-center gap-[64px] lg:gap-[96px]">{<div variants={{
        hidden: {
          opacity: 0,
          y: -40
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      }} className="w-full max-w-[1472px] flex items-center justify-center text-center">{<h2 className="font-big-shoulders font-[900] text-[58px] sm:text-[96px] md:text-[130px] lg:text-[170px] leading-[100%] uppercase tracking-tight text-[#F3EDED] select-none text-center" style={{
          fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
          fontWeight: 900,
          color: "#F3EDED"
        }}>TESTIMONIALS</h2>}</div>}{<div variants={{
        hidden: {
          opacity: 0,
          y: 30
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      }} className="w-full max-w-[974px] flex flex-col items-center gap-[40px] sm:gap-[48px]">{<div className="w-full max-w-[974px] min-h-[220px] sm:min-h-[260px] lg:min-h-[300px] flex items-center justify-center text-center px-2 relative">{<AnimatePresence mode="wait" custom={d}>{<div custom={d} variants={u} initial="hidden" animate="visible" exit="exit" className="w-full flex items-center justify-center">{<p className="font-geist font-normal text-[22px] sm:text-[30px] md:text-[36px] lg:text-[40px] leading-[135%] sm:leading-[140%] text-[#F3EDED] text-center max-w-[974px] flex flex-wrap justify-center items-center">{<span variants={m} className="inline-block mr-2.5 text-[#FD4F04] font-black text-[28px] sm:text-[38px] lg:text-[46px] select-none" style={{
                  color: "#FD4F04"
                }}>“</span>}{x.quote.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}{<span variants={m} className="inline-block ml-2.5 text-[#FD4F04] font-black text-[28px] sm:text-[38px] lg:text-[46px] select-none" style={{
                  color: "#FD4F04"
                }}>”</span>}</p>}</div>}</AnimatePresence>}</div>}{<div className="w-full max-w-[751px] flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-6 lg:gap-[72px]">{<div className="order-2 sm:order-1 flex items-center justify-center">{<button type="button" onClick={() => {
              p(-1), c(e => 0 === e ? o.length - 1 : e - 1);
            }} aria-label="Previous Testimonial" className="group w-[145px] h-[54px] rounded-[8px] bg-[#0A0E12] border border-[#F3EDED]/15 flex items-center justify-center gap-2.5 text-[#F3EDED] transition-all duration-200 hover:border-[#FD4F04]/50 hover:bg-[#11161B] cursor-pointer" style={{
              backgroundColor: "#0A0E12"
            }}>{<ArrowLeft className="w-4 h-4 text-[#FD4F04] transition-transform duration-200 group-hover:-translate-x-1 stroke-[2.5]" />}{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] tracking-wider uppercase text-[#F3EDED]">PREV</span>}</button>}</div>}{<div className="order-1 sm:order-2 flex flex-col items-center gap-[24px] sm:gap-[32px] w-full max-w-[320px]">{<div className="relative w-[240px] sm:w-[280px] h-[280px] sm:h-[320px] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-transparent shrink-0">{<AnimatePresence initial={!1} custom={d}>{<div custom={d} variants={{
                  enter: e => ({
                    x: e > 0 ? "100%" : "-100%"
                  }),
                  center: {
                    x: "0%",
                    transition: {
                      duration: .58,
                      ease: [.32, .72, 0, 1]
                    }
                  },
                  exit: e => ({
                    x: e > 0 ? "-100%" : "100%",
                    transition: {
                      duration: .58,
                      ease: [.32, .72, 0, 1]
                    }
                  })
                }} initial="enter" animate="center" exit="exit" className="absolute inset-0 w-full h-full">{<default src={x.avatar} alt={x.name} fill={!0} sizes="(max-width: 768px) 240px, 280px" className="object-cover object-center pointer-events-none rounded-[20px] sm:rounded-[24px]" referrerPolicy="no-referrer" priority={!0} />}</div>}</AnimatePresence>}</div>}{<div className="flex flex-col items-center text-center gap-1 sm:gap-2 w-full max-w-[320px] min-h-[78px]">{<AnimatePresence mode="wait" custom={d}>{<div custom={d} variants={u} initial="hidden" animate="visible" exit="exit" className="flex flex-col items-center text-center gap-1 sm:gap-2 w-full">{<h3 className="font-big-shoulders font-[900] text-[28px] sm:text-[32px] leading-[140%] uppercase text-[#F3EDED] tracking-wide flex flex-wrap justify-center" style={{
                    fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                    fontWeight: 900,
                    color: "#F3EDED"
                  }}>{x.name.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}</h3>}{<p className="font-geist font-medium text-[16px] sm:text-[18px] leading-[140%] text-[rgba(243,237,237,0.7)] flex flex-wrap justify-center" style={{
                    color: "rgba(243, 237, 237, 0.7)"
                  }}>{x.role.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}</p>}</div>}</AnimatePresence>}</div>}</div>}{<div className="order-3 flex items-center justify-center">{<button type="button" onClick={() => {
              p(1), c(e => e === o.length - 1 ? 0 : e + 1);
            }} aria-label="Next Testimonial" className="group w-[142px] h-[54px] rounded-[8px] bg-[#0A0E12] border border-[#F3EDED]/15 flex items-center justify-center gap-2.5 text-[#F3EDED] transition-all duration-200 hover:border-[#FD4F04]/50 hover:bg-[#11161B] cursor-pointer" style={{
              backgroundColor: "#0A0E12"
            }}>{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] tracking-wider uppercase text-[#F3EDED]">NEXT</span>}{<ArrowRight className="w-4 h-4 text-[#FD4F04] transition-transform duration-200 group-hover:translate-x-1 stroke-[2.5]" />}</button>}</div>}</div>}</div>}</div>}</section>;
}