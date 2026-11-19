// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_O({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let c = {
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
  d = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_X({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: l
}) {
  let Comp_R = e.split(" "),
    Comp_O = s.motion[a];
  return <Comp_O initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={c} custom={n} style={l} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={d} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_O>;
}
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let h = [{
  id: "classes-offered",
  question: "What kind of yoga classes do you offer?",
  answer: "I offer a variety of classes including Hatha, Vinyasa, Yoga for Beginners, Flexibility & Mobility, and Mindfulness Yoga. Each class is designed to suit different goals and experience levels."
}, {
  id: "prior-experience",
  question: "Do I need prior experience to join?",
  answer: "Not at all! Our beginner sessions and foundational flows are tailored for those stepping onto the mat for the very first time, with personalized posture modifications offered throughout."
}, {
  id: "what-to-bring",
  question: "What should I bring to a class?",
  answer: "Wear comfortable, breathable clothing. We provide high-density mats, organic cotton blocks, and straps, but you are always welcome to bring your personal mat and a reusable water bottle."
}, {
  id: "online-classes",
  question: "Can I join online classes?",
  answer: "Yes! We offer live interactive Zoom streams for all core time slots as well as on-demand access to our library of guided video practices and restorative breathwork exercises."
}, {
  id: "how-to-book",
  question: "How do I book a class?",
  answer: "You can book directly via our schedule on this website, choose single drop-ins or monthly memberships, or send us a quick note through our contact form."
}, {
  id: "injury-limitation",
  question: "What if I have a physical limitation or injury?",
  answer: "Please let us know before the session begins. Our instructors are trained to provide supportive variations, gentle props, and low-impact modifications to safeguard your joints and body."
}];
export default function Section10_FAQ() {
  let [e, c] = React.useState("classes-offered");
  return <section id="faqs" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col">{<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">{<div className="lg:col-span-5 flex flex-col justify-between h-full gap-12 sm:gap-16 lg:gap-20">{<div className="flex flex-col">{<div initial={{
              opacity: 0,
              y: 16
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .5
            }} className="flex items-center gap-2.5 mb-3 sm:mb-4">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[0.06em] uppercase text-[#10120E]/80">QUESTIONS & ANSWERS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[38px] sm:text-[48px] md:text-[56px] lg:text-[62px] xl:text-[66px] leading-[108%] tracking-[-0.03em] text-[#10120E]">{<Comp_X text="Clear answers for your yoga journey" delay={.15} />}</h2>}{<Comp_P initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .6,
              delay: .2
            }} className="mt-4 sm:mt-5 font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[19px] leading-[150%] text-[#10120E]/70 max-w-[480px]">Find quick answers about classes, booking, preparation and everything you need to feel confident.</Comp_P>}</div>}{<div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .3
          }} className="w-full max-w-[480px] bg-[#E1E9E7] rounded-[24px] sm:rounded-[28px] p-7 sm:p-9 md:p-10 flex flex-col justify-between border border-[#10120E]/[0.08] shadow-xs">{<div>{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] lg:text-[30px] leading-[120%] tracking-[-0.02em] text-[#10120E]">{<Comp_X text="Still have questions?" delay={.1} />}</h3>}{<p className="mt-3 font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[150%] text-[#10120E]/75">I'm here to help! Reach out and get personalized guidance about classes, schedules or your practice.</p>}</div>}{<div className="pt-6 sm:pt-8 flex items-center">{<a href="#contacts" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .98
              }} className="inline-flex items-center gap-3 bg-[#10120E] text-white pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_R>Ask a Question</Comp_R>}{<Comp_O className="w-8 h-8 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_P size={16} />}</Comp_O>}</a>}</div>}</div>}</div>}{<div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4 w-full">{h.map((i, Comp_R) => {
            let Comp_O = e === i.id;
            return <div id={`faq-item-${i.id}`} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .5,
              delay: .08 * Comp_R
            }} className={`w-full rounded-[20px] sm:rounded-[24px] border transition-colors duration-300 overflow-hidden ${Comp_O ? "bg-[#E1E9E7] border-[#10120E]/[0.05]" : "bg-[#FDFDFE] border-[#10120E]/[0.06] hover:border-[#10120E]/[0.1]"}`}>{<button type="button" onClick={() => {
                var t;
                c(e === (t = i.id) ? null : t);
              }} aria-expanded={Comp_O} className="w-full text-left p-5 sm:p-6 md:p-7 flex items-center justify-between gap-4 cursor-pointer select-none group">{<span style={{
                  fontWeight: 400
                }} className="font-['Almarai'] text-[17px] sm:text-[19px] lg:text-[20px] leading-[130%] text-[#10120E] group-hover:text-[#10120E]/90 transition-colors">{i.question}</span>}{<div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${Comp_O ? "bg-[#10120E] text-white" : "bg-[#10120E]/[0.08] text-[#10120E] group-hover:bg-[#10120E]/[0.14]"}`}>{Comp_O ? <ChevronUp className="w-5 h-5 transition-transform duration-200" strokeWidth={2.2} /> : <ChevronDown className="w-5 h-5 transition-transform duration-200" strokeWidth={2.2} />}</div>}</button>}{<AnimatePresence initial={!1}>{Comp_O && <div id={`faq-answer-${i.id}`} initial={{
                  opacity: 0,
                  height: 0
                }} animate={{
                  opacity: 1,
                  height: "auto",
                  transition: {
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }
                }} exit={{
                  opacity: 0,
                  height: 0,
                  transition: {
                    duration: .25,
                    ease: [.16, 1, .3, 1]
                  }
                }} className="overflow-hidden">{<div style={{
                    fontWeight: 400
                  }} className="px-5 sm:px-6 md:px-7 pb-6 sm:pb-7 pt-0 text-[#10120E]/75 font-['Almarai'] text-[15px] sm:text-[16px] lg:text-[17px] leading-[160%]">{i.answer}</div>}</div>}</AnimatePresence>}</div>;
          })}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</section>;
}