// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let s = [{
    id: "purely-plants",
    title: "PURELY PLANTS",
    year: "- 2026",
    description: "Plant Store",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2001.png"
  }, {
    id: "decorly",
    title: "DECORLY",
    year: "- 2026",
    description: "Home Decor Brand",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2002.png"
  }, {
    id: "wearify",
    title: "WEARIFY",
    year: "- 2025",
    description: "E-commerce Store",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2003.png"
  }, {
    id: "outfitz",
    title: "OUTFITZ",
    year: "- 2025",
    description: "Fashion Brand",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2004.png"
  }];
  export default (function () {
    let [e, l] = useState(!1),
      [n, r] = useState(!1),
      o = {
        hidden: {
          opacity: 0,
          y: 50
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      },
      x = {
        initial: {
          scale: 1,
          rotate: 0
        },
        hover: {
          scale: 1.05,
          rotate: 2,
          transition: {
            duration: .6,
            ease: [.16, 1, .3, 1]
          }
        },
        tap: {
          scale: 1.08,
          rotate: 2,
          transition: {
            duration: .4,
            ease: [.16, 1, .3, 1]
          }
        }
      };
    return <section id="featured-work" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
      }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div id="featured-left-sidebar-spacer" className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div id="featured-right-main-container" className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div id="featured-section-header" className="flex flex-row justify-between items-end w-full mb-[48px] gap-4">{<motion.h2 initial={{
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
            }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black">Featured Work</motion.h2>}{<motion.div initial={{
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
            }} className="hidden sm:block">{<button id="featured-explore-btn-desktop" onMouseEnter={() => l(!0)} onMouseLeave={() => {
                l(!1), r(!1);
              }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex items-center gap-[12px] px-[24px] py-[12px] h-[48px] rounded-full bg-black text-white font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<motion.span animate={{
                    y: n ? -20 : e ? -24 : 0,
                    rotateX: n ? -45 : e ? -90 : 0,
                    opacity: +!e
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</motion.span>}{<motion.span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: n ? 0 : 24 * !e,
                    rotateX: n ? 0 : 90 * !e,
                    opacity: +!!e
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</motion.span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<motion.img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: n || e ? [0, 20, -20, 0] : 0,
                    y: n || e ? [0, -20, 20, 0] : 0,
                    opacity: e || n ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</motion.div>}</div>}{<motion.div id="featured-card-flow" variants={{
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
            once: !0,
            margin: "-80px"
          }} className="flex flex-col items-start w-full gap-[48px]">{<div id="featured-row-1" className="flex flex-col sm:flex-row gap-[16px] w-full">{<motion.div id="featured-card-purely-plants" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<motion.img src={s[0].image} alt={s[0].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[0].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[0].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[0].description}</span>}</div>}</motion.div>}{<motion.div id="featured-card-decorly" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<motion.img src={s[1].image} alt={s[1].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[1].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[1].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[1].description}</span>}</div>}</motion.div>}</div>}{<div id="featured-row-2" className="flex flex-col sm:flex-row gap-[16px] w-full">{<motion.div id="featured-card-wearify" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<motion.img src={s[2].image} alt={s[2].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[2].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[2].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[2].description}</span>}</div>}</motion.div>}{<motion.div id="featured-card-outfitz" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<motion.img src={s[3].image} alt={s[3].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[3].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[3].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[3].description}</span>}</div>}</motion.div>}</div>}</motion.div>}{<div id="featured-explore-btn-mobile" className="block sm:hidden w-full mt-[48px]">{<button onMouseEnter={() => l(!0)} onMouseLeave={() => {
              l(!1), r(!1);
            }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex w-full items-center gap-[12px] justify-center text-white bg-black hover:bg-neutral-800 h-[48px] rounded-full font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<motion.span animate={{
                  y: n ? -20 : e ? -24 : 0,
                  rotateX: n ? -45 : e ? -90 : 0,
                  opacity: +!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</motion.span>}{<motion.span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: n ? 0 : 24 * !e,
                  rotateX: n ? 0 : 90 * !e,
                  opacity: +!!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</motion.span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<motion.img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: n || e ? [0, 20, -20, 0] : 0,
                  y: n || e ? [0, -20, 20, 0] : 0,
                  opacity: e || n ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</section>;
  });