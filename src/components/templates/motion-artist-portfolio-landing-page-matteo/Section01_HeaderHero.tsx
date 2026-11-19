// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function a() {
    let [e, l] = useState(!0);
    useEffect(() => {
      document.body.style.overflow = "hidden";
      let e = setTimeout(() => {
        l(!1), document.body.style.overflow = "";
      }, 2100);
      return () => {
        clearTimeout(e), document.body.style.overflow = "";
      };
    }, []);
    let a = {
      hidden: {
        opacity: 0,
        y: 14,
        scale: .92,
        filter: "blur(4px)"
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
          duration: .35,
          ease: [.16, 1, .3, 1]
        }
      }
    };
    return <AnimatePresence mode="wait">{e && <motion.div initial={{
        opacity: 1
      }} exit={{
        opacity: 0,
        transition: {
          duration: .35,
          ease: "easeInOut"
        }
      }} className="fixed inset-0 z-[99999] w-full h-full overflow-hidden pointer-events-none select-none">{<div className="absolute inset-0 w-full h-full bg-[#01070B]">{<img src="https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp" alt="Loading Background" fill={!0} priority={!0} unoptimized={!0} sizes="100vw" className="object-cover object-center" />}{<div className="relative w-full h-full flex items-end justify-end">{<img src="https://cdn.jiro.build/Backer/All%20Images/men%20img.webp" alt="Matteo Backer - Portrait Loading Reveal" fill={!0} priority={!0} unoptimized={!0} sizes="100vw" className="object-cover object-right-bottom sm:object-right md:object-[80%_center] lg:object-right-bottom" referrerPolicy="no-referrer" />}</div>}</div>}{<motion.div initial={{
          y: "0%"
        }} animate={{
          y: "-100%"
        }} transition={{
          duration: 1.05,
          delay: .95,
          ease: [.76, 0, .24, 1]
        }} className="absolute top-0 left-0 w-full h-1/2 bg-[#01070B] flex flex-col justify-end items-center pb-2 sm:pb-3 px-4 z-20" style={{
          backgroundColor: "#01070B"
        }}>{<motion.h1 variants={{
            hidden: {
              opacity: 1
            },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: .045,
                delayChildren: .1
              }
            }
          }} initial="hidden" animate="visible" className="font-big-shoulders font-[900] uppercase text-[#F3EDED] tracking-tight leading-none text-[32px] sm:text-[46px] md:text-[56px] lg:text-[64px] text-center flex items-center justify-center flex-wrap" style={{
            fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
            fontWeight: 900,
            lineHeight: "100%",
            color: "#F3EDED"
          }}>{"MATTEO BACKER".split("").map((e, i) => <motion.span variants={a} className="inline-block" style={{
              whiteSpace: " " === e ? "pre" : "normal"
            }}>{e}</motion.span>)}</motion.h1>}</motion.div>}{<motion.div initial={{
          y: "0%"
        }} animate={{
          y: "100%"
        }} transition={{
          duration: 1.05,
          delay: .95,
          ease: [.76, 0, .24, 1]
        }} className="absolute bottom-0 left-0 w-full h-1/2 bg-[#01070B] flex flex-col justify-start items-center pt-2 sm:pt-3 px-4 z-20" style={{
          backgroundColor: "#01070B"
        }}>{<motion.p initial={{
            opacity: 0,
            y: -8,
            filter: "blur(4px)"
          }} animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          }} transition={{
            duration: .5,
            delay: .45,
            ease: [.16, 1, .3, 1]
          }} className="font-geist font-normal text-[13px] sm:text-[14px] md:text-[16px] text-[#F3EDED]/85 text-center tracking-normal" style={{
            fontFamily: "Geist, -apple-system, BlinkMacSystemFont, sans-serif",
            color: "rgba(243, 237, 237, 0.85)"
          }}>Award-winning Motion & Creative Artist</motion.p>}</motion.div>}</motion.div>}</AnimatePresence>;
  }
  const LoadingScreen = a;
  export default (function () {
    let [e, o] = useState("12:09:01 PM"),
      [c, d] = useState(0),
      [u, p] = useState(!1),
      [m, f] = useState(!1),
      [x, h] = useState(null),
      [g, b] = useState({
        x: 0,
        y: 0,
        isHovering: !1
      }),
      y = i.default.useRef(null);
    useEffect(() => {
      let e = () => {
        try {
          let e = new Date(),
            t = new Intl.DateTimeFormat("en-US", {
              timeZone: "America/Toronto",
              hour: "numeric",
              minute: "2-digit",
              second: "2-digit",
              hour12: !0
            }).format(e);
          o(t);
        } catch {
          o(new Date().toLocaleTimeString("en-US"));
        }
      };
      e();
      let t = setInterval(e, 1e3);
      return () => clearInterval(t);
    }, []);
    let v = [{
        id: 0,
        name: "Twitter / X",
        url: "https://x.com",
        icon: <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>
      }, {
        id: 1,
        name: "Instagram",
        url: "https://instagram.com",
        icon: <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">{<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />}</svg>
      }, {
        id: 2,
        name: "Facebook",
        url: "https://facebook.com",
        icon: <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">{<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />}</svg>
      }, {
        id: 3,
        name: "LinkedIn",
        url: "https://linkedin.com",
        icon: <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">{<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />}</svg>
      }],
      j = {
        hidden: {
          opacity: 0,
          filter: "blur(8px)",
          x: -12
        },
        visible: {
          opacity: 1,
          filter: "blur(0px)",
          x: 0,
          transition: {
            duration: .65,
            ease: "easeOut"
          }
        }
      },
      w = {
        hidden: {
          opacity: 0,
          scale: 1.04,
          filter: "blur(8px)"
        },
        visible: {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            duration: 1.4,
            delay: 1.6,
            ease: [.19, 1, .22, 1]
          }
        }
      };
    return <React.Fragment>{<a />}{<style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Big+Shoulders+Text:wght@700;900&family=Geist:wght@300;400;500;600;700&display=swap');
          
          .font-big-shoulders {
            font-family: 'Big Shoulders Display', 'Big Shoulders', sans-serif;
            font-optical-sizing: auto;
          }
          .font-geist {
            font-family: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
          }
          
          .matteo-gradient-text {
            background: linear-gradient(270deg, rgba(1, 7, 11, 0) 11.17%, #01070B 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          /* Ensure smooth typography rendering */
          .heading-leading-trim {
            line-height: 0.88;
            letter-spacing: -0.01em;
          }
        `
      }} />}{<header ref={y} onMouseMove={e => {
        if (y.current) {
          let t = y.current.getBoundingClientRect();
          b({
            x: e.clientX - t.left,
            y: e.clientY - t.top,
            isHovering: !0
          });
        }
      }} onMouseEnter={() => {
        b(e => ({
          ...e,
          isHovering: !0
        }));
      }} onMouseLeave={() => {
        b(e => ({
          ...e,
          isHovering: !1
        }));
      }} className="sticky top-0 z-0 w-full min-h-[100dvh] h-auto lg:h-screen lg:min-h-[100dvh] bg-[#01070B] overflow-hidden flex flex-col justify-between select-none">{<div className="absolute inset-0 pointer-events-none z-0">{<img src="https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp" alt="Header Background" fill={!0} priority={!0} className="object-cover object-center" unoptimized={!0} />}</div>}{<motion.div className="relative w-full h-full min-h-[100dvh] lg:min-h-0 flex flex-col justify-between px-6 sm:px-10 lg:px-[64px] pt-[20px] pb-[24px] z-10" variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .1,
              delayChildren: .05
            }
          }
        }} initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .2
        }}>{<motion.nav variants={{
            hidden: {
              opacity: 0,
              y: -50,
              filter: "blur(6px)"
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 1.05,
                delay: 2.65,
                ease: [.19, 1, .22, 1]
              }
            }
          }} className="w-full flex items-center justify-between z-30">{<div className="flex flex-col items-start gap-[2px]">{<span className="font-geist font-normal text-[12px] leading-[120%] text-[#01070B]/70 tracking-wide uppercase">Based in</span>}{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] text-[#01070B]">Montreal, Canada</span>}</div>}{<div className="hidden md:flex flex-col items-center justify-center gap-[2px]">{<span className="font-geist font-normal text-[12px] leading-[120%] text-[#F3EDED]/70 tracking-wider uppercase">Local time</span>}{<div className="flex items-center gap-1.5">{<span className="w-1.5 h-1.5 rounded-full bg-[#FC6003] animate-pulse" />}{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] text-[#F3EDED] tracking-widest tabular-nums">{e}</span>}</div>}</div>}{<div className="flex items-center justify-end">{<button type="button" onClick={() => p(!u)} className="group flex items-center justify-end px-3.5 py-2 gap-3 border border-[#F3EDED] rounded-[6px] bg-black/10 backdrop-blur-xs transition-colors duration-200 cursor-pointer hover:bg-[#F3EDED] hover:text-[#01070B]" aria-label="Toggle Navigation Menu">{<div className="w-[20px] h-[12px] flex flex-col justify-between">{<span className="w-full h-[2px] bg-current transition-transform duration-200 group-hover:translate-x-0.5" />}{<span className="w-full h-[2px] bg-current transition-transform duration-200 group-hover:-translate-x-0.5" />}</div>}{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] tracking-tight">Menu</span>}</button>}</div>}</motion.nav>}{<div className="static lg:absolute lg:inset-0 pointer-events-none overflow-hidden flex flex-col lg:block">{<motion.div variants={{
              hidden: {
                opacity: 0,
                x: -140,
                filter: "blur(10px)"
              },
              visible: {
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 1.25,
                  delay: 1.85,
                  ease: [.19, 1, .22, 1]
                }
              }
            }} className="relative lg:absolute left-0 lg:left-[64px] top-0 lg:top-[16.8vh] z-20 flex flex-col pointer-events-auto mt-6 sm:mt-8 lg:mt-0">{<h1 className="font-big-shoulders font-[900] uppercase text-[clamp(88px,23vw,135px)] sm:text-[clamp(120px,18vw,200px)] md:text-[clamp(150px,18vw,230px)] lg:text-[clamp(100px,17vw,310px)] matteo-gradient-text transition-all duration-300 select-none tracking-tight flex flex-col gap-[12px] sm:gap-[20px] lg:gap-[32px]">{<span className="block leading-[0.81]">MATTEO</span>}{<span className="block leading-[0.81]">BACKER</span>}</h1>}</motion.div>}{<motion.div variants={w} className="absolute inset-0 w-full h-full z-15 flex items-end justify-center lg:justify-end pointer-events-none">{<div className="relative w-full h-full">{<img src="https://cdn.jiro.build/Backer/All%20Images/men%20img.webp" alt="Matteo Backer - Motion Artist Portrait" fill={!0} priority={!0} sizes="100vw" className="object-cover object-bottom sm:object-[50%_bottom] md:object-[50%_bottom] lg:object-right-bottom pointer-events-none" referrerPolicy="no-referrer" />}</div>}</motion.div>}{<motion.div variants={w} className="absolute inset-0 w-full h-full z-16 flex items-end justify-center lg:justify-end pointer-events-none transition-opacity duration-300" style={{
              opacity: +!!g.isHovering,
              WebkitMaskImage: `radial-gradient(circle 150px at ${g.x}px ${g.y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 20%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0.2) 70%, rgba(0, 0, 0, 0.05) 88%, transparent 100%)`,
              maskImage: `radial-gradient(circle 150px at ${g.x}px ${g.y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 20%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0.2) 70%, rgba(0, 0, 0, 0.05) 88%, transparent 100%)`
            }}>{<div className="relative w-full h-full">{<img src="https://cdn.jiro.build/Backer/All%20Images/men%20rebeal%20img.webp" alt="Matteo Backer - Revealed Motion Artist Portrait" fill={!0} priority={!0} sizes="100vw" className="object-cover object-bottom sm:object-[50%_bottom] md:object-[50%_bottom] lg:object-right-bottom pointer-events-none" referrerPolicy="no-referrer" />}</div>}</motion.div>}</div>}{<motion.aside variants={{
            hidden: {
              opacity: 0,
              x: 90,
              filter: "blur(6px)"
            },
            visible: {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              transition: {
                duration: 1.05,
                delay: 2.65,
                ease: [.19, 1, .22, 1]
              }
            }
          }} className="hidden lg:flex flex-col items-end gap-3 absolute right-6 sm:right-10 lg:right-[64px] top-[46vh] z-25 text-right">{<div className="flex items-center gap-3">{<span className="w-2.5 h-2.5 rounded-full bg-[#F3EDED] inline-block animate-ping opacity-75" />}{<span className="font-big-shoulders font-bold text-[clamp(20px,1.5vw,26px)] uppercase tracking-wider text-[#F3EDED]">SERVICES</span>}</div>}{<ul className="flex flex-col items-end gap-1.5 list-none p-0 m-0">{[{
                title: "Motion Design",
                desc: "Kinetic visual narratives & branding"
              }, {
                title: "3D Animation",
                desc: "Hyper-real 3D models & fluid physics"
              }, {
                title: "Visual Effects",
                desc: "CGI compositing & particle simulations"
              }, {
                title: "Title Sequences",
                desc: "Cinematic openers & film typography"
              }, {
                title: "Creative Direction",
                desc: "Concept art & artistic film supervision"
              }].map((e, i) => <li onMouseEnter={() => h(i)} onMouseLeave={() => h(null)} className="relative group cursor-pointer">{<span className={`font-geist font-normal text-[clamp(16px,1.375vw,24px)] leading-[140%] transition-colors duration-200 ${x === i ? "text-[#FC6003] font-medium" : "text-[#F3EDED]/80 group-hover:text-[#F3EDED]"}`} style={{
                  fontFamily: "Geist, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: "clamp(16px, 1.375vw, 24px)",
                  lineHeight: "140%"
                }}>{e.title}</span>}</li>)}</ul>}</motion.aside>}{<motion.div variants={{
            hidden: {
              opacity: 0,
              x: -90,
              filter: "blur(8px)"
            },
            visible: {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              transition: {
                duration: 1.15,
                delay: 2.25,
                ease: [.19, 1, .22, 1],
                staggerChildren: .02,
                delayChildren: 2.3
              }
            }
          }} initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .15
          }} className="relative z-25 mt-[48px] lg:mt-auto mb-4 lg:mb-8 w-full max-w-[512px] lg:w-[512px] pt-0 lg:pt-[24px]">{<p className="font-geist font-normal text-[clamp(16px,1.375vw,24px)] leading-[140%] flex flex-wrap" style={{
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "clamp(16px, 1.375vw, 24px)",
              color: "rgba(1, 7, 11, 0.80)",
              lineHeight: "140%"
            }}>{<span className="inline-block w-[3.4rem] sm:w-[4rem] lg:w-[52px] shrink-0 pointer-events-none" aria-hidden="true" />}{"Bringing ideas to life through expressive motion, creative animation, and visually engaging digital experiences.".split(" ").map((e, i) => <motion.span variants={j} className="inline-block mr-[0.3em]">{e}</motion.span>)}</p>}</motion.div>}{<motion.div variants={{
            hidden: {
              opacity: 0,
              y: 50,
              filter: "blur(6px)"
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 1.05,
                delay: 2.65,
                ease: [.19, 1, .22, 1]
              }
            }
          }} className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 z-30">{<div className="flex items-center gap-2">{v.map(e => {
                let i = c === e.id;
                return <button type="button" onClick={() => d(e.id)} onMouseEnter={() => d(e.id)} aria-label={e.name} className={`w-[38px] h-[38px] rounded-[12px] flex items-center justify-center transition-colors duration-200 cursor-pointer ${i ? "bg-[#01070B] border border-[#01070B]/20 text-[#FA5302]" : "bg-transparent border border-[#01070B]/20 text-[#01070B] hover:border-[#01070B]/40"}`}>{e.icon}</button>;
              })}</div>}{<motion.button initial="initial" whileHover="hover" whileTap="tap" type="button" onClick={() => f(!0)} className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 bg-[#FC6003] rounded-[8px] cursor-pointer shadow-md w-auto">{<motion.div variants={{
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
              }} className="absolute inset-0 bg-[#F3EDED] z-0" />}{<span className="relative z-10 font-big-shoulders font-[900] text-[18px] sm:text-[22px] lg:text-[24px] uppercase leading-[140%] text-[#01070B] tracking-wide whitespace-nowrap flex items-center transition-colors duration-200" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900,
                color: "#01070B"
              }}>{"START A PROJECT".split("").map((e, i) => <motion.span variants={{
                  initial: {
                    opacity: 1,
                    y: 0
                  },
                  hover: {
                    opacity: [0, 1],
                    y: [4, 0],
                    transition: {
                      delay: .024 * i,
                      duration: .22,
                      ease: [.22, 1, .36, 1]
                    }
                  }
                }} className="inline-block" style={{
                  whiteSpace: " " === e ? "pre" : "normal"
                }}>{e}</motion.span>)}</span>}{<div className="relative z-10 overflow-hidden w-[32px] sm:w-[40px] h-[32px] sm:h-[40px] bg-[#01070B] rounded-[6px] flex items-center justify-center shrink-0 transition-colors duration-300">{<motion.div variants={{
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
                }} className="flex items-center justify-center">{<l.ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#FC6003] stroke-[2.5]" />}</motion.div>}</div>}</motion.button>}</motion.div>}</motion.div>}{<AnimatePresence>{u && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 z-50 bg-[#01070B]/95 backdrop-blur-md flex flex-col justify-between p-8 sm:p-16">{<div className="flex items-center justify-between border-b border-white/10 pb-6">{<span className="font-big-shoulders font-black text-2xl tracking-wider text-[#FC6003] uppercase">Matteo Backer</span>}{<button type="button" onClick={() => p(!1)} className="px-4 py-2 border border-white/20 rounded-md text-[#F3EDED] hover:bg-white/10 font-geist text-sm cursor-pointer">Close [ESC]</button>}</div>}{<div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-10">{<div>{<span className="font-big-shoulders text-sm font-bold uppercase tracking-widest text-[#FC6003] block mb-4">Navigation</span>}{<ul className="space-y-4 font-big-shoulders font-black text-4xl sm:text-5xl uppercase">{["Works", "About", "Services", "Awards", "Journal", "Contact"].map(e => <li>{<a href={`#${e.toLowerCase()}`} onClick={() => p(!1)} className="hover:text-[#FC6003] transition-colors duration-200">{e}</a>}</li>)}</ul>}</div>}{<div className="flex flex-col justify-between space-y-8 font-geist">{<div>{<span className="font-big-shoulders text-sm font-bold uppercase tracking-widest text-[#FC6003] block mb-3">Studio Inquiries</span>}{<p className="text-xl text-[#F3EDED]">hello@matteobacker.com</p>}{<p className="text-sm text-[#F3EDED]/60 mt-1">+1 (514) 890-4421</p>}</div>}{<div>{<span className="font-big-shoulders text-sm font-bold uppercase tracking-widest text-[#FC6003] block mb-3">Montreal Studio</span>}{<p className="text-sm text-[#F3EDED]/80">402 Saint-Paul St W, Montreal, QC H2Y 2A6, Canada</p>}</div>}</div>}</div>}{<div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/10 text-xs text-[#F3EDED]/50 font-geist">{<span>© {new Date().getFullYear()} Matteo Backer. All Rights Reserved.</span>}{<span className="mt-2 sm:mt-0">Award-winning Motion & Creative Studio</span>}</div>}</motion.div>}</AnimatePresence>}{<AnimatePresence>{m && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 z-50 bg-[#01070B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">{<motion.div initial={{
              scale: .96,
              opacity: 0
            }} animate={{
              scale: 1,
              opacity: 1
            }} exit={{
              scale: .96,
              opacity: 0
            }} className="bg-[#0e161c] border border-white/10 rounded-xl max-w-lg w-full p-6 sm:p-8 relative">{<div className="flex items-center justify-between mb-6">{<div>{<span className="text-xs font-geist uppercase text-[#FC6003] font-semibold tracking-wider">Let's collaborate</span>}{<h3 className="font-big-shoulders font-black text-3xl uppercase text-[#F3EDED] mt-1">Start A Project</h3>}</div>}{<button type="button" onClick={() => f(!1)} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white cursor-pointer">✕</button>}</div>}{<form onSubmit={e => {
                e.preventDefault(), f(!1);
              }} className="space-y-4 font-geist">{<div>{<label className="block text-xs uppercase text-[#F3EDED]/70 mb-1">Your Name</label>}{<input type="text" placeholder="e.g. Alex Morgan" required={!0} className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FC6003]" />}</div>}{<div>{<label className="block text-xs uppercase text-[#F3EDED]/70 mb-1">Email Address</label>}{<input type="email" placeholder="alex@company.com" required={!0} className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FC6003]" />}</div>}{<div>{<label className="block text-xs uppercase text-[#F3EDED]/70 mb-1">Project Scope</label>}{<select className="w-full px-3.5 py-2.5 rounded-lg bg-[#01070B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FC6003]">{<option>Motion Design & Kinetic Branding</option>}{<option>3D Animation & Physics Simulation</option>}{<option>Visual Effects & Compositing</option>}{<option>Title Sequences</option>}{<option>Full Creative Direction</option>}</select>}</div>}{<div>{<label className="block text-xs uppercase text-[#F3EDED]/70 mb-1">Project Details</label>}{<textarea rows={3} placeholder="Tell us about your timeline, vision, and deliverables..." className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FC6003] resize-none" />}</div>}{<button type="submit" className="w-full py-3.5 bg-[#FC6003] text-[#01070B] font-big-shoulders font-black text-xl uppercase rounded-lg hover:bg-[#ff6f19] transition-colors cursor-pointer mt-2">Submit Inquiry</button>}</form>}</motion.div>}</motion.div>}</AnimatePresence>}</header>}</React.Fragment>;
  });