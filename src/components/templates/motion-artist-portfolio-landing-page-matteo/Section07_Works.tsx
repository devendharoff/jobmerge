// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "exp-1",
  role: "Freelance Motion Artist",
  period: "Jan 2022 — Present",
  description: "Creating motion graphics, animations, and visual content for brands, agencies, and creators worldwide."
}, {
  id: "exp-2",
  role: "Motion Designer",
  company: "PixelCraft Studio",
  period: "Mar 2019 — Dec 2021",
  description: "Worked on brand motion, explainer videos, and visual effects for various clients across different industries."
}, {
  id: "exp-3",
  role: "Junior Motion Artist",
  company: "CreativeLab",
  period: "Jan 2017 — Feb 2019",
  description: "Created motion graphics, title sequences, and short animations to support client projects and campaigns."
}, {
  id: "exp-4",
  role: "Motion Design Intern",
  company: "VisualEdge",
  period: "Jun 2015 — Dec 2016",
  description: "Assisted in animation, editing, and post-production while gaining hands-on experience in motion design workflows."
}];
export default function Section07_Works() {
  let e = {
    hidden: {
      opacity: 0,
      y: 40
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .7,
        ease: [.22, 1, .36, 1]
      }
    }
  };
  return <section id="experience" className="relative z-30 w-full min-h-screen bg-[#F3EDED] text-[#01070B] overflow-hidden select-none flex justify-center items-center py-[72px] lg:py-[86px]" style={{
    backgroundColor: "#F3EDED"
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
    }} />}{<div initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} className="w-full flex flex-col items-center px-4 sm:px-8 lg:px-[64px] box-border gap-[48px] lg:gap-[64px]">{<div variants={{
        hidden: {
          opacity: 0,
          y: -36
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .75,
            ease: [.16, 1, .3, 1]
          }
        }
      }} className="w-full max-w-[870px] flex flex-col items-center text-center gap-[20px] lg:gap-[24px]">{<div className="flex items-center justify-center px-[20px] py-[10px] rounded-full bg-[#181B1D]" style={{
          backgroundColor: "#181B1D"
        }}>{<span className="font-geist font-medium text-[15px] sm:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
            color: "#FC6003"
          }}>MY EXPERICENCE</span>}</div>}{<h2 className="font-big-shoulders font-[900] text-[38px] sm:text-[64px] md:text-[76px] lg:text-[86px] leading-[100%] uppercase tracking-tight text-[#01070B]" style={{
          fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
          fontWeight: 900
        }}>{<div>TURNING IDEAS INTO</div>}{<div>{<span className="text-[rgba(1,7,11,0.40)]">STUNNING MOTION </span>}{<span className="text-[#01070B]">VISUALS</span>}</div>}</h2>}</div>}{<div className="w-full max-w-[1080px] flex flex-col items-center relative">{<div className="w-full rounded-[36px] sm:rounded-[44px] lg:rounded-[52px] border border-[rgba(1,7,11,0.10)] bg-[#ECE6E6]/70 p-4 sm:p-6 lg:p-[32px] flex flex-col items-center" style={{
          borderColor: "rgba(1, 7, 11, 0.10)"
        }}>{<div className="w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] bg-[#FAF8F8] border border-[rgba(1,7,11,0.06)] p-6 sm:p-8 lg:p-[36px] relative" style={{
            backgroundColor: "#FAF8F8"
          }}>{<div className="hidden lg:block absolute left-1/2 top-[44px] bottom-[44px] w-0 -translate-x-1/2 border-l border-dashed border-[rgba(1,7,11,0.18)]" style={{
              borderColor: "rgba(1, 7, 11, 0.18)"
            }} />}{<div variants={{
              hidden: {
                opacity: 0
              },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: .18,
                  delayChildren: .2
                }
              }
            }} className="w-full flex flex-col gap-10 sm:gap-12 lg:gap-14">{r.map((s, l) => <div variants={e} className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-6 lg:gap-7 relative group">{<div className="flex flex-col items-start lg:items-end text-left lg:text-right">{<h3 className="font-big-shoulders font-[900] text-[24px] sm:text-[28px] leading-[115%] uppercase text-[#01070B] group-hover:text-[#FD4F04] transition-colors duration-300" style={{
                    fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                    fontWeight: 900
                  }}>{s.company ? `${s.role} — ${s.company}` : s.role}</h3>}{<span className="font-geist font-normal text-[16px] leading-[140%] text-[rgba(1,7,11,0.60)] mt-1">{s.period}</span>}</div>}{<div className="hidden lg:flex items-center justify-center relative z-10">{<div className="w-[22px] h-[22px] rounded-full bg-[#FD4F04] border-[4.5px] border-[#FAF8F8] shrink-0 transition-transform duration-300 group-hover:scale-125" style={{
                    backgroundColor: "#FD4F04"
                  }} />}</div>}{<div className="flex flex-col items-start text-left max-w-[400px] w-full lg:pl-1">{<p className="font-geist font-normal text-[17px] sm:text-[18px] leading-[140%] text-[rgba(1,7,11,0.80)] w-full">{s.description}</p>}</div>}{l < r.length - 1 && <div className="block lg:hidden w-full h-[1px] bg-[rgba(1,7,11,0.08)] mt-4" />}</div>)}</div>}</div>}{<div variants={e} className="mt-6 sm:mt-7 lg:mt-8 z-20 flex justify-center">{<button initial="initial" whileHover="hover" whileTap="tap" className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 w-auto h-[48px] sm:h-[60px] bg-[#01070B] rounded-[8px] cursor-pointer shadow-md">{<div variants={{
                initial: {
                  scaleX: 0
                },
                hover: {
                  scaleX: 1
                },
                tap: {
                  scaleX: 1
                }
              }} style={{
                transformOrigin: "left"
              }} transition={{
                duration: .45,
                ease: [.22, 1, .36, 1]
              }} className="absolute inset-0 bg-[#FC6003] z-0" />}{<span className="relative z-10 font-big-shoulders font-[900] text-[18px] sm:text-[24px] leading-[140%] uppercase text-[#F3EDED] group-hover:text-[#01070B] whitespace-nowrap flex items-center transition-colors duration-200" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>{"LET'S WORK TOGETHER".split("").map((e, s) => <span variants={{
                  initial: {
                    opacity: 1,
                    y: 0
                  },
                  hover: {
                    opacity: [0, 1],
                    y: [4, 0],
                    transition: {
                      delay: .022 * s,
                      duration: .22,
                      ease: [.22, 1, .36, 1]
                    }
                  }
                }} className="inline-block" style={{
                  whiteSpace: " " === e ? "pre" : "normal"
                }}>{e}</span>)}</span>}{<div className="relative z-10 overflow-hidden w-[32px] sm:w-[40px] h-[32px] sm:h-[40px] bg-[#F3EDED] group-hover:bg-[#01070B] rounded-[6px] flex items-center justify-center shrink-0 transition-colors duration-300">{<div variants={{
                  initial: {
                    x: 0,
                    y: 0,
                    opacity: 1
                  },
                  hover: {
                    x: [0, 16, -16, 0],
                    y: [0, -16, 16, 0],
                    opacity: [1, 0, 0, 1],
                    transition: {
                      duration: .48,
                      times: [0, .42, .48, 1],
                      ease: [.22, 1, .36, 1]
                    }
                  }
                }} className="flex items-center justify-center">{<ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#01070B] group-hover:text-[#FC6003] stroke-[2.5] transition-colors duration-300" />}</div>}</div>}</button>}</div>}</div>}</div>}</div>}</section>;
}