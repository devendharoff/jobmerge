// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = ["Accounting", "Tax Strategy", "Financial Clarity", "Bookkeeping", "Financial Reporting"];
function Comp_N() {
  return <div animate={{
    rotate: 360
  }} transition={{
    duration: 30,
    repeat: 1 / 0,
    ease: "linear"
  }} className="relative w-[80px] h-[80px] sm:w-[110px] sm:h-[110px] lg:w-[132px] lg:h-[132px] shrink-0 flex items-center justify-center">{<img src="https://cdn.jiro.build/Dymas/All%20SVG/svg%20icon.svg" alt="Icon" referrerPolicy="no-referrer" className="w-full h-full object-contain" onError={e => {
      e.currentTarget.style.display = "none";
      let t = e.currentTarget.nextElementSibling;
      t && (t.style.display = "block");
    }} />}{<svg className="hidden w-full h-full text-[#1202E7]" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="66" cy="66" r="66" fill="#1202E7" />}{<path d="M66 28C76.5 28 85 36.5 85 47C85 50.2 84.2 53.2 82.8 55.8C88.2 57.5 92 62.5 92 68.5C92 75.4 86.4 81 79.5 81C78.4 81 77.3 80.8 76.3 80.5C73.8 86.1 68.3 90 62 90C53.7 90 47 83.3 47 75C47 73.8 47.1 72.6 47.4 71.5C42.1 69.8 38 64.8 38 58.8C38 51.9 43.6 46.3 50.5 46.3C51.6 46.3 52.7 46.5 53.7 46.8C56.2 41.2 61.7 37.3 68 37.3" fill="#E7E7E7" />}</svg>}</div>;
}
export default function Section06_Content() {
  let e = [...a, ...a, ...a];
  return <React.Fragment>{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&display=swap" />}{<section id="running" className="relative w-full h-screen min-h-[600px] max-h-[1080px] bg-[#E7E7E7] text-[#1202E7] flex flex-col justify-center items-center overflow-hidden selection:bg-[#1202E7] selection:text-[#E7E7E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="w-full overflow-hidden flex items-center py-0">{<div animate={{
          x: ["0%", "-33.3333%"]
        }} transition={{
          duration: 75,
          repeat: 1 / 0,
          ease: "linear"
        }} className="flex flex-row items-center whitespace-nowrap gap-8 sm:gap-12 lg:gap-[40px] shrink-0">{e.map((e, s) => <React.Fragment>{<Comp_N />}{<span className="font-big-shoulders font-semibold text-[80px] sm:text-[120px] lg:text-[172px] leading-[110%] tracking-[-0.03em] text-[#1202E7] uppercase select-none">{e}</span>}</React.Fragment>)}</div>}</div>}</section>}</React.Fragment>;
}