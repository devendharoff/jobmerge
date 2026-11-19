// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = [{
  id: "video-1",
  src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%201.avif",
  duration: 4200,
  switchAtPercent: 80
}, {
  id: "video-2",
  src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%202.avif",
  duration: 3600,
  switchAtPercent: 60
}, {
  id: "video-3",
  src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%203.avif",
  duration: 4500,
  switchAtPercent: 90
}, {
  id: "video-4",
  src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif",
  duration: 3800,
  switchAtPercent: 75
}];
export default function Section09_Works() {
  let [e, n] = React.useState("12:00:00 PM"),
    [o, c] = React.useState(0);
  React.useEffect(() => {
    let e = () => {
      let e = new Date();
      try {
        let t = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Toronto",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: !0
        }).format(e);
        n(t);
      } catch {
        n(e.toLocaleTimeString("en-US"));
      }
    };
    e();
    let t = setInterval(e, 1e3);
    return () => clearInterval(t);
  }, []), React.useEffect(() => {
    let e = a[o],
      t = setTimeout(() => {
        c(e => (e + 1) % a.length);
      }, e.duration * e.switchAtPercent / 100);
    return () => clearTimeout(t);
  }, [o]);
  let d = {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 20
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: .6,
        ease: [.16, 1, .3, 1]
      }
    }
  };
  return <section id="cta" className="sticky top-0 z-10 w-full min-h-screen lg:h-screen bg-[#01070B] overflow-hidden select-none flex items-center justify-center py-[70px] lg:py-[90px] px-4 sm:px-6" style={{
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
    }} />}{<div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none bg-[#01070B]">{a.map((e, i) => {
        let r = i === o;
        return <div className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out" style={{
          opacity: +!!r,
          zIndex: r ? 2 : 1
        }}>{<default src={e.src} alt={`Matteo Backer Motion Showcase Video ${i + 1}`} fill={!0} unoptimized={!0} priority={!0} sizes="100vw" className="object-cover object-center w-full h-full" referrerPolicy="no-referrer" />}</div>;
      })}{<div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] z-3 pointer-events-none" />}</div>}{<div className="relative z-10 w-full max-w-[840px] flex items-center justify-center min-h-[480px] sm:min-h-[620px] lg:min-h-[600px]">{<div variants={{
        hidden: {
          opacity: 0,
          y: 180,
          rotate: 0,
          scale: .92
        },
        visible: {
          opacity: .3,
          y: 0,
          rotate: -4,
          scale: 1,
          transition: {
            duration: .85,
            ease: [.16, 1, .3, 1]
          }
        }
      }} initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="absolute inset-x-0 w-[94%] sm:w-full max-w-[800px] h-[450px] sm:h-[564px] mx-auto rounded-[16px] sm:rounded-[20px] bg-[#F3EDED] -translate-x-[6px] sm:-translate-x-[19px] -translate-y-[10px] sm:-translate-y-[26px] pointer-events-none" style={{
        backgroundColor: "#F3EDED",
        opacity: .3,
        filter: "blur(3px)",
        borderRadius: "20px"
      }} />}{<div variants={{
        hidden: {
          opacity: 0,
          x: 320,
          y: 50,
          rotate: 0,
          scale: .95
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          rotate: 4,
          scale: 1,
          transition: {
            duration: .9,
            delay: .2,
            ease: [.16, 1, .3, 1]
          }
        }
      }} initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="relative z-10 w-[94%] sm:w-full max-w-[800px] min-h-[450px] sm:min-h-[564px] rounded-[16px] sm:rounded-[20px] bg-[#F3EDED] p-5 sm:p-8 lg:p-[24px_32px_20px_32px] flex flex-col justify-between items-center shadow-[0px_10px_44px_rgba(243,237,237,0.12)]" style={{
        backgroundColor: "#F3EDED",
        borderRadius: "20px",
        boxShadow: "0px 10px 44px rgba(243, 237, 237, 0.12)"
      }}>{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              delayChildren: .45,
              staggerChildren: .08
            }
          }
        }} initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .2
        }} className="w-full max-w-[640px] flex flex-col items-center pt-1 sm:pt-4">{<div variants={d} className="flex items-center justify-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4">{<div className="w-[14px] sm:w-[18px] h-[14px] sm:h-[18px] bg-[#FD4F04] rounded-[3px] shrink-0" style={{
              backgroundColor: "#FD4F04"
            }} />}{<span className="font-geist font-normal text-[13px] sm:text-[18px] lg:text-[20px] leading-[140%] uppercase tracking-wider text-[rgba(1,7,11,0.8)]">LET'S WORK TOGETHER</span>}</div>}{<div variants={d} className="flex flex-col items-center text-center leading-[100%]">{<h2 className="font-big-shoulders font-[900] text-[clamp(42px,11vw,64px)] sm:text-[88px] md:text-[100px] lg:text-[110px] leading-[95%] uppercase text-[#01070B] tracking-tight text-center" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#01070B"
            }}>LET'S BRING</h2>}{<h2 className="font-big-shoulders font-[900] text-[clamp(34px,9vw,54px)] sm:text-[70px] md:text-[78px] lg:text-[86px] leading-[95%] uppercase text-[#01070B] tracking-tight text-center mt-1" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#01070B"
            }}>{<span style={{
                opacity: .4,
                color: "rgba(1, 7, 11, 0.4)"
              }}>YOUR IDEAS</span>} TO LIFE.</h2>}</div>}{<p variants={d} className="font-geist font-normal text-[13px] sm:text-[18px] lg:text-[20px] leading-[140%] text-[rgba(1,7,11,0.8)] text-center max-w-[530px] mt-2 sm:mt-4 mb-4 sm:mb-6" style={{
            color: "rgba(1, 7, 11, 0.8)"
          }}>Let's collaborate to create stunning motion visuals, animations, and videos that make your brand stand out.</p>}{<div variants={d} className="flex items-center justify-center">{<button initial="initial" whileHover="hover" whileTap="tap" type="button" className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 w-auto h-[48px] sm:h-[60px] bg-[#01070B] rounded-[8px] cursor-pointer shadow-md">{<div variants={{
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
              }} className="absolute inset-0 bg-[#FC6003] z-0" />}{<span className="relative z-10 font-big-shoulders font-[900] text-[18px] sm:text-[22px] lg:text-[24px] leading-[140%] uppercase text-[#F3EDED] group-hover:text-[#01070B] tracking-wide whitespace-nowrap flex items-center transition-colors duration-200" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>{"VIEW MY WORK".split("").map((e, i) => <span variants={{
                  initial: {
                    opacity: 1,
                    y: 0
                  },
                  hover: {
                    opacity: [0, 1],
                    y: [4, 0],
                    transition: {
                      delay: .022 * i,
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
                }} className="flex items-center justify-center">{<ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#01070B] group-hover:text-[#FC6003] stroke-[2.5] transition-colors duration-300" />}</div>}</div>}</button>}</div>}</div>}{<div variants={d} initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .2
        }} className="w-full flex items-center justify-between border-t border-[rgba(1,7,11,0.1)] pt-3 sm:pt-4 px-2">{<div className="flex items-center gap-2">{<span className="w-2 h-2 rounded-full bg-[#FD4F04] animate-pulse" />}{<span className="font-geist font-medium text-[13px] sm:text-[15px] text-[rgba(1,7,11,0.7)] tracking-wide">Montreal, CA</span>}</div>}{<div className="font-geist font-semibold text-[13px] sm:text-[15px] text-[#01070B] tabular-nums tracking-wider">{e}</div>}</div>}</div>}</div>}</section>;
}