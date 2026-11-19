// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_N({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let r = {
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
  o = {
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
function Comp_C({
  text: e,
  className: i = "",
  as: a = "span",
  delay: Comp_N = 0,
  style: Comp_L
}) {
  let Comp_D = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={r} custom={Comp_N} style={Comp_L} className={`inline-block ${i}`}>{Comp_D.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={o} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_D() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_X({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let m = [{
  id: "starter",
  badge: "STARTER",
  title: "Single Classes",
  items: [{
    label: "Drop-in Class (Any Style)",
    price: "$20"
  }, {
    label: "Private 1-on-1 Session",
    price: "$60"
  }, {
    label: "5 Class Pack",
    price: "$90"
  }, {
    label: "10 Class Pack",
    price: "$160"
  }],
  buttonText: "View All Classes"
}, {
  id: "monthly",
  badge: "MOST POPULAR",
  title: "Monthly Memberships",
  isPopular: !0,
  items: [{
    label: "Basic – 4 Classes / Month",
    price: "$59"
  }, {
    label: "Essential – 8 Classes / Month",
    price: "$99"
  }, {
    label: "Transformation – 12 Classes / Month",
    price: "$139"
  }, {
    label: "Unlimited Classes / Month",
    price: "$179"
  }],
  buttonText: "View All Classes"
}, {
  id: "annual",
  badge: "BEST VALUE",
  title: "Annual Membership",
  items: [{
    label: "Unlimited Classes (1 Year)",
    price: "$1,499"
  }, {
    label: "4 Friend Passes (Per Year)",
    price: "Included"
  }, {
    label: "Special Workshops Access",
    price: "Included"
  }, {
    label: "Personal Progress Guidance",
    price: "Included"
  }],
  buttonText: "View All Classes"
}];
export default function Section06_Works() {
  let [e, r] = React.useState("monthly"),
    o = React.useRef(null),
    p = framerMotion.useInView(o, {
      once: !1,
      amount: .15
    }),
    h = {
      hidden: e => ({
        opacity: 0,
        y: 65,
        transition: {
          duration: .55,
          ease: [.16, 1, .3, 1],
          delay: (2 - e) * .14
        }
      }),
      visible: e => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: .7,
          ease: [.16, 1, .3, 1],
          delay: .16 * e + .1
        }
      })
    },
    u = {
      hidden: {
        opacity: 0,
        y: 12
      },
      visible: e => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: .5,
          delay: .06 * e,
          ease: [.16, 1, .3, 1]
        }
      })
    };
  return <section ref={o} id="pricing" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col gap-12 sm:gap-16 lg:gap-20">{<div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 sm:gap-8">{<div className="flex flex-col items-start gap-3 sm:gap-4 max-w-[720px]">{<div initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .5
          }} className="flex items-center gap-2.5">{<Comp_D />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR PRICING</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[70px] leading-[110%] tracking-[-0.03em] text-[#10120E]">{<Comp_C text="Classes & Monthly" delay={.15} className="block" />}{<Comp_C text="Memberships" delay={.25} className="block" />}</h2>}</div>}{<div initial={{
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
        }} className="w-full lg:max-w-[450px] lg:pb-2 text-[#10120E]/75">{<p className="font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] tracking-[-0.01em]">Flexible options for every stage of your yoga journey. Choose a plan that fits your goals and lifestyle.</p>}</div>}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" onMouseLeave={() => r("monthly")}>{m.map((i, a) => {
          let o = e === i.id;
          return <div id={`pricing-card-${i.id}`} custom={a} variants={h} initial="hidden" animate={p ? "visible" : "hidden"} onMouseEnter={() => r(i.id)} className={`w-full rounded-[26px] p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 cursor-pointer border ${o ? "bg-[#E1E9E7] border-[#10120E]/[0.16] shadow-[0_16px_36px_rgba(16,18,14,0.06)]" : "bg-[#FDFDFE] border-[#10120E]/[0.10] shadow-none hover:border-[#10120E]/[0.14]"}`}>{<div className="flex flex-col">{<div className="flex flex-col items-center text-center pb-5">{<span custom={0} variants={u} className={`font-['Almarai'] font-bold text-[12px] sm:text-[13px] tracking-[0.08em] uppercase mb-1.5 ${i.isPopular ? "text-[#0D6B42]" : "text-[#10120E]/60"}`}>{i.badge}</span>}{<h3 custom={1} variants={u} className="font-['Almarai'] font-bold text-[22px] sm:text-[25px] leading-[120%] text-[#10120E]">{i.title}</h3>}{<div custom={2} variants={u} className="w-16 h-[1.5px] bg-[#10120E]/15 mt-3 rounded-full" />}</div>}{<div className="flex flex-col divide-y divide-[#10120E]/[0.08] my-3">{i.items.map((e, i) => <div custom={3 + i} variants={u} className="flex items-center justify-between py-3.5 sm:py-4 gap-3 text-[#10120E]">{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[140%] text-[#10120E]/85">{e.label}</span>}{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] lg:text-[18px] leading-[140%] text-[#10120E] shrink-0">{e.price}</span>}</div>)}</div>}</div>}{<div custom={3 + i.items.length} variants={u} className="pt-6 mt-2 flex justify-center">{<a href="#classes" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .98
              }} className="inline-flex items-center justify-center gap-3 bg-[#10120E] text-white pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_N>{i.buttonText}</Comp_N>}{<Comp_L className="w-8 h-8 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_X size={16} />}</Comp_L>}</a>}</div>}</div>;
        })}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</section>;
}