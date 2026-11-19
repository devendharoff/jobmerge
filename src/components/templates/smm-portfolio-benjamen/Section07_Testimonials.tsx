// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "01",
  name: "Jessica Martinez",
  title: "Founder, Bloom & Co.",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2001.png",
  text: "“YOUR SOCIAL MEDIA STRATEGY HELPED US REACH THE RIGHT AUDIENCE AND ACHIEVE CONSISTENT GROWTH. WE SAW A NOTICEABLE INCREASE IN ENGAGEMENT, BRAND AWARENESS, AND OVERALL PERFORMANCE. PROFESSIONAL, RELIABLE, AND HIGHLY RECOMMENDED.”",
  rating: 5
}, {
  id: "02",
  name: "David K.",
  title: "Marketing Director, Luxo",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2002.png",
  text: "“BENJAMEN DELIVERED EXCEPTIONAL RESULTS. OUR INSTAGRAM REACH GREW BY OVER 150K FOLLOWERS—IT FELT LIKE MAGIC. THE QUALITY OF AUDIENCE ENGAGEMENT, STRATEGIC BRAND POSITIONING, AND STEADY IDENTITY FOR OUR VISUAL GROWTH IS SUPERB.”",
  rating: 5
}, {
  id: "03",
  name: "Sophia Vance",
  title: "CEO, TrendHive",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2003.png",
  text: "“INVALUABLE EXPERTISE IN SOCIAL MEDIA GROWTH AND CONTENT PILLARS. CONVERTED OUR STRUGGLING FEED INTO A HIGH-PERFORMING LEAD GENERATION MACHINE, WITH STEADY BRAND IDENTITY AND PHENOMENAL ENGAGEMENT ACROSS ALL OF OUR CHANNELS.”",
  rating: 5
}, {
  id: "04",
  name: "Marcus Brody",
  title: "Founder, GymPeak",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2004.png",
  text: "“HE IS PROFESSIONAL, AGILE, AND HIGHLY STRATEGIC. THE AUDIENCE GROWTH REACHED BEYOND ALL EXPECTATIONS, BOOSTING DIRECT CLIENT SIGNUPS BY 312% OVER TWO QUARTERS. HIGHLY RECOMMENDED TO ANY BRAND GROWING THEIR DIGITAL OUTREACH.”",
  rating: 5
}];
function Comp_R({
  text: e,
  activeKey: a
}) {
  let s = e.split(" "),
    n = 0;
  return <div id="testimonial-quote-staggered-text" className="text-black font-shoulders text-[24px] sm:text-[28px] lg:text-[32.011px] font-extrabold leading-[160%] tracking-[0.32px] uppercase select-none w-full h-auto lg:h-[205px] lg:overflow-hidden" style={{
    fontFamily: '"Big Shoulders Display", sans-serif'
  }}>{s.map((e, s) => {
      let l = e.split("");
      return <span className="inline-block whitespace-nowrap mr-2 sm:mr-[10px]">{l.map((e, l) => {
          let Comp_R = .004 * n;
          return n++, <span initial={{
            opacity: 0,
            scale: .94
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: .12,
            delay: Comp_R,
            ease: [.16, 1, .3, 1]
          }} className="inline-block">{e}</span>;
        })}</span>;
    })}</div>;
}
function Comp_O({
  id: e
}) {
  return <svg id={e} width="32" height="32" viewBox="0 0 24 24" fill="#FFC107" className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] flex-shrink-0 transition-transform duration-300 hover:scale-110" xmlns="http://www.w3.org/2000/svg">{<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />}</svg>;
}
export default function Section07_Testimonials() {
  let [e, c] = React.useState(0),
    [x, d] = React.useState(null),
    [p, m] = React.useState(!1),
    [f, h] = React.useState(!1),
    g = () => {
      c(e => 0 === e ? l.length - 1 : e - 1);
    },
    u = () => {
      c(e => e === l.length - 1 ? 0 : e + 1);
    },
    b = l[e];
  return <section id="testimonials" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div id="testimonials-left-sidebar-spacer" className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div id="testimonials-right-main-container" className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div id="testimonials-section-header" className="flex flex-row justify-between items-end w-full mb-[64px] gap-4">{<h2 initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>TESTIMONIALS</h2>}{<div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="hidden sm:block">{<button id="testimonials-explore-btn-desktop" onMouseEnter={() => m(!0)} onMouseLeave={() => {
              m(!1), h(!1);
            }} onMouseDown={() => h(!0)} onMouseUp={() => h(!1)} className="flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px] h-[52px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[124px]">{<span animate={{
                  y: f ? -20 : p ? -24 : 0,
                  rotateX: f ? -45 : p ? -90 : 0,
                  opacity: +!p
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore Reviews</span>}{<span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: f ? 0 : 24 * !p,
                  rotateX: f ? 0 : 90 * !p,
                  opacity: +!!p
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">Explore Reviews</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: f || p ? [0, 20, -20, 0] : 0,
                  y: f || p ? [0, -20, 20, 0] : 0,
                  opacity: p || f ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}{<div id="testimonials-card-container" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-100px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1]
        }} className="w-full xl:w-[1090px] bg-[#F5F5F5] rounded-[24px] p-6 sm:p-10 lg:p-[48px_56px] flex flex-col items-start gap-[40px] lg:gap-[48px] border border-black/[0.04] shadow-[0_20px_50px_rgba(0,0,0,0.02)]">{<div id="testimonials-card-top-row" className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 w-full lg:max-w-[978px]">{<div id="testimonial-avatar-and-names" className="flex items-center gap-5 sm:gap-[24px]">{<div className="relative flex-shrink-0 w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] overflow-hidden rounded-full border-2 border-white shadow-sm bg-neutral-200">{<AnimatePresence mode="popLayout">{<img src={b.avatar} alt={b.name} initial={{
                    opacity: 0,
                    scale: .9
                  }} animate={{
                    opacity: 1,
                    scale: 1
                  }} exit={{
                    opacity: 0,
                    scale: 1.1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</AnimatePresence>}</div>}{<div className="flex flex-col items-start gap-[4px] sm:gap-[6px]">{<AnimatePresence mode="popLayout">{<span initial={{
                    opacity: 0,
                    y: 4
                  }} animate={{
                    opacity: 1,
                    y: 0
                  }} exit={{
                    opacity: 0,
                    y: -4
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="text-black text-[20px] sm:text-[24px] font-semibold tracking-[-0.192px] leading-[150%] font-geist select-none">{b.name}</span>}</AnimatePresence>}{<AnimatePresence mode="popLayout">{<span initial={{
                    opacity: 0,
                    y: 4
                  }} animate={{
                    opacity: 1,
                    y: 0
                  }} exit={{
                    opacity: 0,
                    y: -4
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1],
                    delay: .04
                  }} className="text-[rgba(0,0,0,0.80)] text-[15px] sm:text-[18px] font-normal tracking-[-0.144px] leading-[150%] font-geist select-none">{b.title}</span>}</AnimatePresence>}</div>}</div>}{<div id="testimonial-quote-icon-container" className="hidden sm:flex self-end sm:self-auto items-center justify-center w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] opacity-90 select-none">{<img id="testimonial-quote-vector-icon" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/Quite%20icon%20benjamen.svg" alt="Quote Icon" className="w-full h-full object-contain" referrerPolicy="no-referrer" />}</div>}</div>}{<div id="testimonials-card-middle-row" className="w-full">{<Comp_R text={b.text} activeKey={`text-${e}`} />}</div>}{<div id="testimonials-card-bottom-row" className="flex flex-col sm:flex-row justify-between sm:items-center items-start gap-6 w-full pt-[24px] border-t border-black/[0.05]">{<div id="testimonial-stars-rating-list" className="flex items-center gap-[6px] sm:gap-[8px]">{[...Array(b.rating)].map((a, i) => <Comp_O id={`star-rating-item-${i}`} />)}</div>}{<div id="testimonial-navigation-buttons-area" className="hidden sm:flex items-center gap-[12px] self-end sm:self-auto">{<button id="testimonial-prev-action-button" onClick={g} onMouseEnter={() => d("left")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
                backgroundColor: "left" === x ? "#FFFFFF" : "transparent",
                borderColor: "left" === x ? "transparent" : "rgba(0, 0, 0, 0.10)",
                filter: "left" === x ? "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))" : "none"
              }} aria-label="Previous testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20left%20icon.svg" alt="Left Arrow" className="w-[24px] h-[24px] transition-transform duration-300 transform group-hover:scale-105" style={{
                  opacity: "left" === x ? 1 : .6
                }} referrerPolicy="no-referrer" />}</button>}{<button id="testimonial-next-action-button" onClick={u} onMouseEnter={() => d("right")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
                backgroundColor: "left" === x ? "transparent" : "#FFFFFF",
                borderColor: "left" === x ? "rgba(0, 0, 0, 0.10)" : "transparent",
                filter: "left" === x ? "none" : "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))"
              }} aria-label="Next testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20right%20icon.svg" alt="Right Arrow" className="w-[24px] h-[24px]" style={{
                  opacity: "left" === x ? .6 : 1
                }} referrerPolicy="no-referrer" />}</button>}</div>}</div>}</div>}{<div id="testimonial-navigation-buttons-area-mobile" className="flex sm:hidden items-center justify-center gap-[12px] w-full mt-[32px]">{<button id="testimonial-prev-action-button-mobile" onClick={g} onMouseEnter={() => d("left")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
            backgroundColor: "left" === x ? "#FFFFFF" : "transparent",
            borderColor: "left" === x ? "transparent" : "rgba(0, 0, 0, 0.10)",
            filter: "left" === x ? "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))" : "none"
          }} aria-label="Previous testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20left%20icon.svg" alt="Left Arrow" className="w-[24px] h-[24px]" style={{
              opacity: "left" === x ? 1 : .6
            }} referrerPolicy="no-referrer" />}</button>}{<button id="testimonial-next-action-button-mobile" onClick={u} onMouseEnter={() => d("right")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
            backgroundColor: "left" === x ? "transparent" : "#FFFFFF",
            borderColor: "left" === x ? "rgba(0, 0, 0, 0.10)" : "transparent",
            filter: "left" === x ? "none" : "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))"
          }} aria-label="Next testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20right%20icon.svg" alt="Right Arrow" className="w-[24px] h-[24px]" style={{
              opacity: "left" === x ? .6 : 1
            }} referrerPolicy="no-referrer" />}</button>}</div>}{<div id="testimonials-brand-trust-banner" className="flex flex-col sm:flex-row items-center justify-center gap-[16px] w-full mt-[40px] select-none px-2">{<div id="testimonials-trust-avatars-overlap" className="flex items-center -space-x-1.5">{["https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2001.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2002.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2003.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2004.png"].map((e, a) => <img id={`trust-avatar-${a}`} src={e} alt={`Trusted Industry Professional ${a + 1}`} className="w-[36px] h-[36px] rounded-full border-[1.5px] border-white object-cover bg-neutral-100 shadow-sm" referrerPolicy="no-referrer" />)}</div>}{<p id="testimonials-brand-trust-label" className="text-[16px] sm:text-[19px] lg:text-[22px] font-normal leading-[150%] tracking-[-0.176px] text-[rgba(0,0,0,0.60)] font-geist">Trusted by {<span className="text-black font-semibold">3.6k+</span>} brands across multiple industries.</p>}</div>}{<div id="testimonials-explore-btn-mobile" className="block sm:hidden w-full mt-[48px]">{<button className="flex w-full items-center gap-[10px] justify-center text-white bg-black hover:bg-neutral-800 transition-all font-sans font-medium text-[16px] py-[14px] h-[48px] rounded-full group cursor-pointer shadow-sm">{<span>Explore Reviews</span>}{<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />}</button>}</div>}</div>}</div>}</section>;
}