// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  organization: "ICAEW",
  title: "Chartered Accountant Excellence Award 2023",
  date: "MAY 2023"
}, {
  organization: "ACCA",
  title: "Top 5 Accounting Professionals to Watch",
  date: "JUN 2023"
}, {
  organization: "QuickBooks",
  title: "ProAdvisor of the Year – Small Business",
  date: "NOV 2023"
}, {
  organization: "Xero",
  title: "Rising Accounting Expert Award 2024",
  date: "MAR 2024"
}];
export default function Section05_Content() {
  let e = {
      hidden: {
        opacity: 0,
        y: 30
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .7,
          ease: [.16, 1, .3, 1]
        }
      }
    },
    l = {
      hidden: {
        opacity: 0,
        y: 25
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .6,
          ease: [.22, 1, .36, 1]
        }
      }
    };
  return <section id="awards" className="relative z-30 w-full min-h-screen bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center py-[84px]" style={{
    backgroundColor: "#01070B"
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
    }} />}{<div variants={{
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .12,
          delayChildren: .1
        }
      }
    }} initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .2
    }} className="w-full flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] box-border gap-[48px] lg:gap-[72px] relative">{<div className="w-full relative flex flex-col lg:flex-row items-center justify-between min-h-[260px] sm:min-h-[300px] lg:min-h-[340px]">{<div variants={e} className="w-full lg:w-auto flex justify-start lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 z-20 mb-4 lg:mb-0">{<span className="font-geist font-medium text-[15px] sm:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
            color: "#FC6003"
          }}>AWARDS</span>}</div>}{<div className="w-full flex justify-center items-center z-10 my-4 lg:my-0">{<div className="flex flex-col items-start">{<h2 variants={{
              hidden: {
                opacity: 0,
                y: -60,
                x: -30,
                filter: "blur(8px)"
              },
              visible: {
                opacity: 1,
                y: 0,
                x: 0,
                filter: "blur(0px)",
                transition: {
                  duration: .85,
                  ease: [.16, 1, .3, 1]
                }
              }
            }} className="font-big-shoulders font-[900] uppercase text-[#F3EDED] tracking-tight leading-[0.88] text-[50px] sm:text-[110px] md:text-[140px] lg:text-[170px]" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#F3EDED"
            }}>AWARDS</h2>}{<h2 variants={{
              hidden: {
                opacity: 0,
                y: 60,
                x: 40,
                filter: "blur(8px)"
              },
              visible: {
                opacity: 1,
                y: 0,
                x: 0,
                filter: "blur(0px)",
                transition: {
                  duration: .85,
                  delay: .15,
                  ease: [.16, 1, .3, 1]
                }
              }
            }} className="font-big-shoulders font-[900] uppercase tracking-tight leading-[0.88] text-[50px] sm:text-[110px] md:text-[140px] lg:text-[170px] ml-[40px] sm:ml-[110px] lg:ml-[148px]" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "rgba(243, 237, 237, 0.40)"
            }}>WINNING</h2>}</div>}</div>}{<div variants={e} className="w-full lg:w-auto flex justify-end lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-20 mt-6 lg:mt-0">{<button initial="initial" whileHover="hover" whileTap="tap" className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 w-auto h-[48px] sm:h-[60px] bg-[#FC6003] rounded-[8px] cursor-pointer shadow-md">{<div variants={{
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
            }} className="absolute inset-0 bg-[#F3EDED] z-0" />}{<span className="relative z-10 font-big-shoulders font-[900] text-[18px] sm:text-[22px] lg:text-[24px] leading-[140%] uppercase text-[#01070B] whitespace-nowrap flex items-center transition-colors duration-200" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#01070B"
            }}>{"VIEW MY AWARDS".split("").map((e, s) => <span variants={{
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
              }}>{e}</span>)}</span>}{<div className="relative z-10 overflow-hidden w-[32px] sm:w-[40px] h-[32px] sm:h-[40px] bg-[#01070B] rounded-[6px] flex items-center justify-center shrink-0 transition-colors duration-300">{<div variants={{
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
              }} className="flex items-center justify-center">{<ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#FC6003] stroke-[2.5]" />}</div>}</div>}</button>}</div>}</div>}{<div variants={e} className="w-full border border-[rgba(243,237,237,0.14)] rounded-[16px] overflow-hidden bg-[rgba(1,7,11,0.50)] backdrop-blur-sm" style={{
        borderColor: "rgba(243, 237, 237, 0.14)"
      }}>{<div className="grid grid-cols-12 px-6 sm:px-8 lg:px-10 py-4 sm:py-5 border-b border-[rgba(243,237,237,0.10)] text-[12px] sm:text-[13px] tracking-widest uppercase font-geist font-medium text-[rgba(243,237,237,0.45)]">{<div className="col-span-3 lg:col-span-2 text-left">AWARD ORGANIZATION</div>}{<div className="col-span-6 lg:col-span-8 text-center sm:text-center">AWARD TITLE</div>}{<div className="col-span-3 lg:col-span-2 text-right">DATE</div>}</div>}{<div className="flex flex-col divide-y divide-[rgba(243,237,237,0.10)]">{r.map((e, s) => <div variants={l} whileHover={{
            backgroundColor: "rgba(252, 96, 3, 0.04)"
          }} className="grid grid-cols-12 px-6 sm:px-8 lg:px-10 py-6 sm:py-7 lg:py-8 items-center transition-colors duration-200 cursor-pointer group">{<div className="col-span-3 lg:col-span-2 text-left font-geist font-medium text-[15px] sm:text-[17px] text-[rgba(243,237,237,0.65)] group-hover:text-[#F3EDED] transition-colors">{e.organization}</div>}{<div className="col-span-6 lg:col-span-8 text-center font-geist font-normal text-[15px] sm:text-[18px] lg:text-[22px] text-[#F3EDED] group-hover:text-[#FC6003] transition-colors px-2">{e.title}</div>}{<div className="col-span-3 lg:col-span-2 text-right font-geist font-medium text-[13px] sm:text-[15px] text-[rgba(243,237,237,0.60)] group-hover:text-[#F3EDED] tracking-wider uppercase transition-colors">{e.date}</div>}</div>)}</div>}</div>}</div>}</section>;
}