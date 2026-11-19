// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  name: e,
  url: a
}) {
  let [l, o] = useState(!1);
  return <a href={a} target="_blank" rel="noopener noreferrer" onMouseEnter={() => o(!0)} onMouseLeave={() => o(!1)} className="inline-flex items-center relative py-1 focus:outline-none select-none cursor-pointer group">{<div className="flex items-center gap-[6px]">{<span className="text-[#EFEFEF] text-[18px] sm:text-[24px] font-medium leading-[140%] transition-colors duration-300 group-hover:text-white relative pb-[2px]" style={{
        fontFamily: "'Syne', sans-serif"
      }}>{e}{<span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />}</span>}{<div className="w-4 h-4 flex items-center justify-center overflow-hidden relative">{<AnimatePresence mode="wait">{<img src={l ? "https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/CTA%20arrow-up%20mathew.svg" : "https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/CTA%20arrow%20mathew.svg"} animate={{
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1
          }} initial={{
            opacity: 0,
            x: l ? -8 : 8,
            y: l ? 8 : -8,
            scale: .82
          }} exit={{
            opacity: 0,
            x: l ? 8 : -8,
            y: l ? -8 : 8,
            scale: .82
          }} transition={{
            duration: .22,
            ease: [.16, 1, .3, 1]
          }} className="w-4 h-4 object-contain brightness-100 min-w-[16px] min-h-[16px]" referrerPolicy="no-referrer" alt="" />}</AnimatePresence>}</div>}</div>}</a>;
}

export default Comp_R;
