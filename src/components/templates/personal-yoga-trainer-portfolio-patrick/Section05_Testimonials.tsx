// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useContext } from "react";
let n = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  l = {
    hidden: {
      opacity: 0,
      x: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_R({
  text: e,
  className: i = "",
  as: a = "span",
  delay: o = 0,
  style: c
}) {
  let Comp_D = e.split(" "),
    x = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={n} custom={o} style={c} className={`inline-block ${i}`}>{Comp_D.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={l} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .005,
        staggerDirection: -1
      }
    },
    visible: {
      transition: {
        staggerChildren: .013,
        delayChildren: .15
      }
    }
  },
  c = {
    hidden: {
      opacity: 0,
      y: 1.5,
      transition: {
        duration: .08,
        ease: "easeOut"
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .12,
        ease: "easeOut"
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  inView: a = !0
}) {
  let n = e.split(" ");
  return <span initial="hidden" animate={a ? "visible" : "hidden"} variants={o} className={`inline ${i}`}>{n.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">{Array.from(e).map((e, i) => <span variants={c} className="inline-block">{e}</span>)}</span>)}</span>;
}
let x = React.createContext(!1);
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  size: e = 16
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />}</svg>;
}
function Comp_H() {
  return <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#10120E]/40 inline-block mr-1.5 -mt-1 shrink-0" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.487-4.474 3.738-4.664 5.385A4.474 4.474 0 0 1 8 11.23c2.485 0 4.5 2.015 4.5 4.5 0 2.485-2.015 4.5-4.5 4.5-1.464 0-2.656-.639-3.417-2.909zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.487-4.474 3.738-4.664 5.385A4.474 4.474 0 0 1 18 11.23c2.485 0 4.5 2.015 4.5 4.5 0 2.485-2.015 4.5-4.5 4.5-1.464 0-2.656-.639-3.417-2.909z" />}</svg>;
}
function Comp_U() {
  return <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#10120E]/40 inline-block ml-1.5 -mt-1 shrink-0" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.324-1.487 4.474-3.738 4.664-5.385A4.474 4.474 0 0 1 16 12.77c-2.485 0-4.5-2.015-4.5-4.5 0-2.485 2.015-4.5 4.5-4.5 1.464 0 2.656.639 3.417 2.909zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.324-1.487 4.474-3.738 4.664-5.385A4.474 4.474 0 0 1 6 12.77c-2.485 0-4.5-2.015-4.5-4.5 0-2.485 2.015-4.5 4.5-4.5 1.464 0 2.656.639 3.417 2.909z" />}</svg>;
}
let f = [{
    id: "test-1",
    name: "Daniel",
    location: "Austin, TX",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Starting my mornings with the 45-minute flow completely resolved my chronic lower back stiffness. The guidance is exceptionally thoughtful and attentive.",
    rating: 5
  }, {
    id: "test-2",
    name: "Samuel",
    location: "Seattle, WA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
    quote: "Professional, authentic, and truly grounded. Each sequence explains alignment clearly so you feel both challenged and safe throughout the entire session.",
    rating: 5
  }, {
    id: "test-3",
    name: "Michael",
    location: "Chicago, IL",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Amazing practice! The breathwork and restorative nidra helped me sleep soundly after months of high-pressure work stress. Highly recommend to everyone!",
    rating: 5
  }, {
    id: "test-4",
    name: "Ethan",
    location: "Denver, CO",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
    quote: "Warm communication and an uplifting atmosphere. You can feel that Patrick genuinely cares about each member’s personal wellness and longevity.",
    rating: 5
  }, {
    id: "test-5",
    name: "Jason",
    location: "Miami, FL",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png",
    quote: "The core strength and alignment classes transformed my flexibility and posture within 3 weeks. Top-notch studio atmosphere with zero fluff.",
    rating: 5
  }, {
    id: "test-6",
    name: "Lucas",
    location: "San Diego, CA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png",
    quote: "Fast response, crystal clear instruction, and a deeply peaceful community. Every session leaves me centered, energized, and ready for the day.",
    rating: 5
  }],
  g = [{
    id: "test-7",
    name: "Kevin",
    location: "Phoenix, AZ",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png",
    quote: "The mindfulness sound bath experience was transcendent. The acoustic resonance combined with gentle somatic stretching worked wonders for my joints.",
    rating: 5
  }, {
    id: "test-8",
    name: "Oliver",
    location: "Boston, MA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
    quote: "Reliable, skilled, and super respectful instruction. I walk out of every vinyasa session feeling lighter, grounded, and physically renewed.",
    rating: 5
  }, {
    id: "test-9",
    name: "Ryan",
    location: "Dallas, TX",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png",
    quote: "I’ve practiced at multiple studios over the years and this community exceeded all my expectations. Genuine depth, patience, and real results.",
    rating: 5
  }, {
    id: "test-10",
    name: "Sean",
    location: "Charlotte, NC",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Finally found a yoga studio that balances authentic spiritual discipline with modern physiological anatomy. I will be practicing here for life.",
    rating: 5
  }, {
    id: "test-11",
    name: "Chris",
    location: "Portland, OR",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2011.png",
    quote: "Outstanding energy and welcoming vibe. Practicing pranayama breathwork fixed my shallow breathing habits in no time. Truly life-changing!",
    rating: 5
  }, {
    id: "test-12",
    name: "Noah",
    location: "Nashville, TN",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
    quote: "Very professional and deeply knowledgeable. Gave me custom posture modifications that protected my knee while building incredible stability.",
    rating: 5
  }];
function Comp_V({
  testimonial: e
}) {
  let s = React.useContext(x);
  return <div id={e.id} className="w-[340px] sm:w-[380px] md:w-[420px] shrink-0 bg-[#E1E9E7] hover:bg-[#FDFDFE] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 flex flex-col justify-between border border-[#10120E]/[0.07] hover:border-[#10120E]/[0.12] shadow-none hover:shadow-[0_12px_32px_rgba(16,18,14,0.06)] transition-colors duration-300 cursor-pointer">{<div className="flex flex-col gap-3.5 sm:gap-4">{<div className="flex items-center gap-1">{Array.from({
          length: e.rating
        }).map((e, i) => <Comp_P size={17} />)}</div>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[155%] text-[#10120E]/90 tracking-[-0.015em]">{<Comp_H />}{<Comp_D text={e.quote} inView={s} />}{<Comp_U />}</p>}</div>}{<div className="flex items-center gap-3.5 pt-5 sm:pt-6 mt-4 border-t border-[#10120E]/[0.07]">{<img src={e.avatar} alt={e.name} referrerPolicy="no-referrer" className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0 ring-2 ring-[#E1E9E7] bg-[#DFEAE6]" loading="lazy" />}{<div className="flex flex-col">{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] leading-[120%] text-[#10120E]">{e.name}</span>}{<span className="font-['Almarai'] font-normal text-[13px] sm:text-[14px] leading-[130%] text-[#10120E]/60 mt-0.5">{e.location}</span>}</div>}</div>}</div>;
}
export default function Section05_Testimonials() {
  let e = React.useRef(null),
    n = framerMotion.useInView(e, {
      once: !1,
      amount: .15
    });
  return <Provider value={n}>{<section ref={e} id="testimonials" className="relative w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-hidden flex flex-col justify-center">{<div className="w-full max-w-[1228px] mx-auto px-5 sm:px-8 md:px-12 flex flex-col items-center text-center mb-8 sm:mb-10">{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5
        }} className="flex items-center gap-2.5 mb-3 sm:mb-4">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">SUCCESS STORIES</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[32px] sm:text-[46px] md:text-[54px] lg:text-[62px] leading-[115%] tracking-[-0.03em] text-[#10120E] max-w-[700px] mx-auto">{<Comp_R text="See how yoga changed their daily lives" delay={.15} />}</h2>}{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5,
          delay: .2
        }} className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3.5 mt-4 sm:mt-5 text-[#10120E]">{<div className="flex items-center gap-1">{Array.from({
              length: 5
            }).map((e, i) => <Comp_P size={18} />)}</div>}{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] text-[#10120E]">4.9/5</span>}{<span className="h-4 w-px bg-[#10120E]/25 mx-1" aria-hidden="true" />}{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] text-[#10120E]/80">500+ Happy Members</span>}</div>}</div>}{<div className="relative w-full flex flex-col gap-4 sm:gap-5">{<div className="w-full overflow-hidden flex py-1">{<div className="animate-marquee-left flex items-center gap-4 sm:gap-5 shrink-0">{f.map(e => <Comp_V testimonial={e} />)}{f.map(e => <Comp_V testimonial={e} />)}</div>}</div>}{<div className="w-full overflow-hidden flex py-1">{<div className="animate-marquee-right flex items-center gap-4 sm:gap-5 shrink-0">{g.map(e => <Comp_V testimonial={e} />)}{g.map(e => <Comp_V testimonial={e} />)}</div>}</div>}{<div className="absolute top-0 left-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#E1E9E7] to-transparent pointer-events-none z-10" />}{<div className="absolute top-0 right-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#E1E9E7] to-transparent pointer-events-none z-10" />}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
        @keyframes marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee-left 100s linear infinite;
          will-change: transform;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee-right 105s linear infinite;
          will-change: transform;
        }
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</img>}</section>}</Provider>;
}