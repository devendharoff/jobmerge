// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

export default (function ({
    className: e
  }) {
    let a = "Alexander";
    return <footer id="footer" className={function (...e) {
      return clsx(clsx(e));
    }("w-full bg-[#0B0B0D] overflow-hidden select-none relative pt-[80px] sm:pt-[100px] md:pt-[120px] pb-[32px] px-4 sm:px-8 md:px-[64px] border-t border-[#39393A] flex flex-col items-center gap-[48px] sm:gap-[60px]", e)}>{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Syne:wght@400..800&family=Radio+Canada+Big:wght@400;500;600;700&family=Dancing+Script:wght@700&display=swap');
        
        .font-sans, .font-montserrat {
          font-family: 'Montserrat', sans-serif !important;
        }
        .font-display, .font-syne, .font-heading {
          font-family: 'Syne', sans-serif !important;
        }
        .font-radio {
          font-family: 'Radio Canada Big', sans-serif !important;
        }
        .font-dancing {
          font-family: 'Dancing Script', cursive !important;
        }
      `
      }} />}{<style dangerouslySetInnerHTML={{
        __html: `
            .footer-stroke-text {
              color: #0C0C0E;
              -webkit-text-stroke-color: #454545;
              -webkit-text-stroke-width: 4px;
              font-family: 'Syne', sans-serif;
              paint-order: stroke fill;
            }
          `
      }} />}{<div className="w-full max-w-[1312px] mx-auto flex flex-col items-center gap-[48px] sm:gap-[60px]">{<div className="w-full flex flex-col items-center justify-center -gap-[5px] sm:-gap-[10px] select-none">{<h2 className="footer-stroke-text font-extrabold text-center leading-[110%] tracking-[-1.56px] select-none w-full max-w-[1312px] text-[38px] xs:text-[50px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] whitespace-nowrap" style={{
            fontStyle: "normal"
          }}>{a.split("").map((e, s) => <motion.span initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0,
              margin: "-50px"
            }} transition={{
              duration: .8,
              delay: .04 * s,
              ease: [.16, 1, .3, 1]
            }} className="inline-block">{e}</motion.span>)}</h2>}{<h2 className="footer-stroke-text font-extrabold text-center leading-[110%] tracking-[-1.56px] select-none w-full max-w-[1088px] text-[38px] xs:text-[50px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] whitespace-nowrap" style={{
            fontStyle: "normal"
          }}>{"Mathew".split("").map((e, s) => <motion.span initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0,
              margin: "-50px"
            }} transition={{
              duration: .8,
              delay: (a.length + s) * .04,
              ease: [.16, 1, .3, 1]
            }} className="inline-block">{e}</motion.span>)}</h2>}</div>}{<div className="w-full flex flex-col items-center self-stretch gap-[32px]">{<motion.div initial={{
            scaleX: 0
          }} whileInView={{
            scaleX: 1
          }} viewport={{
            once: !0
          }} transition={{
            duration: 1,
            ease: [.16, 1, .3, 1]
          }} className="w-full h-[1px] bg-[#39393A]" />}{<div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 md:px-6">{<p className="text-[#A5A5A5] text-[14px] sm:text-[16px] font-medium leading-[160%] text-center md:text-left select-none" style={{
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: "normal"
            }}>© 2026 Alexander Mathew</p>}{<p className="text-[#A5A5A5] text-[14px] sm:text-[16px] font-normal leading-[160%] text-center md:text-right select-none flex items-center justify-center gap-[6px]" style={{
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: "normal"
            }}>{<span>Made by</span>}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-[#EFEFEF] font-semibold hover:text-white transition-colors duration-300 relative py-[1px] group">Jiro.Build{<span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#EFEFEF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />}</a>}</p>}</div>}</div>}</div>}</footer>;
  });