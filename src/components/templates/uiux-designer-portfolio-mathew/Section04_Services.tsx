// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R(...e) {
  return clsx(clsx(e));
}
let o = [{
    id: "service-1",
    number: "01.",
    title: "UI/UX Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2001.png",
    text: "I design intuitive and user-focused interfaces that combine modern visuals with seamless user experience across digital products.",
    buttonText: "Learn More"
  }, {
    id: "service-2",
    number: "02.",
    title: "Web Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2002.png",
    text: "I build responsive and highly converting websites with custom animations, elegant typography, and absolute visual precision.",
    buttonText: "Learn More"
  }, {
    id: "service-3",
    number: "03.",
    title: "Mobile App Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2003.png",
    text: "I create stunning mobile application layouts for iOS and Android, focusing on finger-friendly touch targets and brand aesthetics.",
    buttonText: "Learn More"
  }, {
    id: "service-4",
    number: "04.",
    title: "Motion Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2004.png",
    text: "I bring designs to life with micro-interactions, complex scrolling effects, and fluid user-driven animations.",
    buttonText: "Learn More"
  }, {
    id: "service-5",
    number: "05.",
    title: "Product Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2005.png",
    text: "I collaborate from concept to prototype, crafting viable, attractive digital products that solve actual business challenges.",
    buttonText: "Learn More"
  }],
  x = ({
    text: e
  }) => {
    let [n, a] = useState(!1);
    return <div onMouseEnter={() => a(!0)} onMouseLeave={() => a(!1)} className="relative flex items-center gap-[10px] cursor-pointer select-none group/btn w-fit">{<span className="text-[#EFEFEF] font-montserrat text-[18px] font-medium leading-[160%] tracking-[-0.36px] relative" style={{
        fontFamily: "'Montserrat', sans-serif"
      }}>{e}{<span className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-[#EFEFEF] transform origin-left transition-transform duration-300 scale-x-0 group-hover/btn:scale-x-100" />}</span>}{<div className="w-[14px] h-[14px] flex items-center justify-center shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/arrow-up-right.svg" alt="" className="w-[14px] h-[14px] brightness-0 invert" animate={n ? {
          x: 3,
          y: -3,
          rotate: 45
        } : {
          x: 0,
          y: 0,
          rotate: 0
        }} transition={{
          type: "spring",
          stiffness: 350,
          damping: 15
        }} referrerPolicy="no-referrer" />}</div>}</div>;
  };

export default Comp_R;
