## Add Template: Motion Artist Portfolio Landing Page Matteo

### File 1 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section01_HeaderHero.tsx

```tsx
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
      }} className="fixed inset-0 z-[99999] w-full h-full overflow-hidden pointer-events-none select-none">{<div className="absolute inset-0 w-full h-full bg-[#01070B]">{<style src="https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp" alt="Loading Background" fill={!0} priority={!0} unoptimized={!0} sizes="100vw" className="object-cover object-center" />}{<div className="relative w-full h-full flex items-end justify-end">{<style src="https://cdn.jiro.build/Backer/All%20Images/men%20img.webp" alt="Matteo Backer - Portrait Loading Reveal" fill={!0} priority={!0} unoptimized={!0} sizes="100vw" className="object-cover object-right-bottom sm:object-right md:object-[80%_center] lg:object-right-bottom" referrerPolicy="no-referrer" />}</div>}</div>}{<motion.div initial={{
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
      }} className="sticky top-0 z-0 w-full min-h-[100dvh] h-auto lg:h-screen lg:min-h-[100dvh] bg-[#01070B] overflow-hidden flex flex-col justify-between select-none">{<div className="absolute inset-0 pointer-events-none z-0">{<style src="https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp" alt="Header Background" fill={!0} priority={!0} className="object-cover object-center" unoptimized={!0} />}</div>}{<motion.div className="relative w-full h-full min-h-[100dvh] lg:min-h-0 flex flex-col justify-between px-6 sm:px-10 lg:px-[64px] pt-[20px] pb-[24px] z-10" variants={{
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
            }} className="relative lg:absolute left-0 lg:left-[64px] top-0 lg:top-[16.8vh] z-20 flex flex-col pointer-events-auto mt-6 sm:mt-8 lg:mt-0">{<h1 className="font-big-shoulders font-[900] uppercase text-[clamp(88px,23vw,135px)] sm:text-[clamp(120px,18vw,200px)] md:text-[clamp(150px,18vw,230px)] lg:text-[clamp(100px,17vw,310px)] matteo-gradient-text transition-all duration-300 select-none tracking-tight flex flex-col gap-[12px] sm:gap-[20px] lg:gap-[32px]">{<span className="block leading-[0.81]">MATTEO</span>}{<span className="block leading-[0.81]">BACKER</span>}</h1>}</motion.div>}{<motion.div variants={w} className="absolute inset-0 w-full h-full z-15 flex items-end justify-center lg:justify-end pointer-events-none">{<div className="relative w-full h-full">{<style src="https://cdn.jiro.build/Backer/All%20Images/men%20img.webp" alt="Matteo Backer - Motion Artist Portrait" fill={!0} priority={!0} sizes="100vw" className="object-cover object-bottom sm:object-[50%_bottom] md:object-[50%_bottom] lg:object-right-bottom pointer-events-none" referrerPolicy="no-referrer" />}</div>}</motion.div>}{<motion.div variants={w} className="absolute inset-0 w-full h-full z-16 flex items-end justify-center lg:justify-end pointer-events-none transition-opacity duration-300" style={{
              opacity: +!!g.isHovering,
              WebkitMaskImage: `radial-gradient(circle 150px at ${g.x}px ${g.y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 20%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0.2) 70%, rgba(0, 0, 0, 0.05) 88%, transparent 100%)`,
              maskImage: `radial-gradient(circle 150px at ${g.x}px ${g.y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 20%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0.2) 70%, rgba(0, 0, 0, 0.05) 88%, transparent 100%)`
            }}>{<div className="relative w-full h-full">{<style src="https://cdn.jiro.build/Backer/All%20Images/men%20rebeal%20img.webp" alt="Matteo Backer - Revealed Motion Artist Portrait" fill={!0} priority={!0} sizes="100vw" className="object-cover object-bottom sm:object-[50%_bottom] md:object-[50%_bottom] lg:object-right-bottom pointer-events-none" referrerPolicy="no-referrer" />}</div>}</motion.div>}</div>}{<motion.aside variants={{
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
```

### File 2 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = "https://cdn.jiro.build/Backer/All%20Images/about%20img.png",
  a = [{
    id: "media-1",
    type: "image",
    src: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop",
    alt: "Creative Discovery & Concept Sketching"
  }, {
    id: "media-2",
    type: "video",
    src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%201.avif",
    alt: "Motion Visuals in Production"
  }, {
    id: "media-3",
    type: "image",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    alt: "Visual Art & 3D Typography Flow"
  }, {
    id: "media-4",
    type: "video",
    src: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%203.avif",
    alt: "Cinematic Creative Animation"
  }, {
    id: "media-5",
    type: "image",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Global Agency Studio Experience"
  }],
  n = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 3
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: .35,
        ease: [.22, 1, .36, 1]
      }
    }
  },
  o = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .014,
        delayChildren: .05
      }
    }
  };
function Comp_C({
  text: e,
  className: i,
  colorClass: s
}) {
  let l = e.split(" ");
  return <span className={i}>{l.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.24em]">{e.split("").map((e, i) => <span variants={n} className={`inline-block ${s || ""}`}>{e}</span>)}</span>)}</span>;
}
export default function Section02_About() {
  let e = {
      hidden: {
        opacity: 0,
        y: 24,
        filter: "blur(6px)"
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: .7,
          ease: [.22, 1, .36, 1]
        }
      }
    },
    n = {
      hidden: {
        opacity: 0,
        scale: .95
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: .6,
          ease: [.22, 1, .36, 1]
        }
      }
    },
    d = i.default.useRef(null),
    [p, x] = i.default.useState(1);
  return i.default.useEffect(() => {
    let e = () => {
      if (d.current) {
        let e = d.current.parentElement?.offsetWidth || window.innerWidth;
        e < 1472 ? x(e / 1472) : x(1);
      }
    };
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), <section id="about" className="relative z-10 w-full bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center" style={{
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
          staggerChildren: .1,
          delayChildren: .1
        }
      }
    }} initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .2
    }} className="w-full min-h-[900px] flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[84px] pb-[48px] gap-[60px] lg:gap-[100px] xl:gap-[130px] box-border relative">{<div className="w-full relative">{<div ref={d} className="hidden lg:flex justify-end relative w-full overflow-visible" style={{
          height: `${480 * p}px`
        }}>{<div className="relative shrink-0 ml-auto" style={{
            width: "1472px",
            height: "480px",
            transform: `scale(${p})`,
            transformOrigin: "top right"
          }}>{<div variants={e} className="absolute" style={{
              position: "absolute",
              width: "82px",
              height: "19px",
              left: "374px",
              top: "8px"
            }}>{<span style={{
                fontFamily: "'Geist', sans-serif",
                fontStyle: "normal",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "120%",
                color: "#FC6003"
              }} className="block whitespace-nowrap">ABOUT ME</span>}</div>}{<div className="absolute" style={{
              position: "absolute",
              width: "849px",
              height: "238px",
              left: "623px",
              top: "0px"
            }}>{<h2 variants={o} className="font-big-shoulders" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontStyle: "normal",
                fontWeight: 900,
                fontSize: "58px",
                lineHeight: "110%"
              }}>{<Comp_C text="I turn ideas into stunning motion visuals and engaging stories that help brands connect with their audience" colorClass="text-[#F3EDED]" />} {<Comp_C text="each project the" colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}</div>}{<div className="absolute" style={{
              position: "absolute",
              width: "850px",
              height: "174px",
              left: "374px",
              top: "260px"
            }}>{<h3 variants={o} className="font-big-shoulders" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontStyle: "normal",
                fontWeight: 900,
                fontSize: "58px",
                lineHeight: "110%"
              }}>{<Comp_C text="begins with a clear" colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_C text="concept, strong creative direction, and high-quality animation throughout." colorClass="text-[#F3EDED]" />}</h3>}</div>}{<div variants={n} whileHover={{
              scale: 1.03
            }} transition={{
              duration: .3
            }} className="absolute overflow-hidden rounded-[8px] shadow-2xl" style={{
              position: "absolute",
              width: "224px",
              height: "232px",
              left: "1248px",
              top: "200px"
            }}>{<default src={l} alt="Matteo Backer - About Creative Concept" fill={!0} priority={!0} unoptimized={!0} sizes="224px" className="object-cover transition-transform duration-500 hover:scale-105" referrerPolicy="no-referrer" />}</div>}</div>}</div>}{<div className="flex lg:hidden flex-col gap-8 w-full">{<div variants={e}>{<span className="font-geist font-medium text-[16px] leading-[120%] tracking-[0.02em] text-[#FC6003] uppercase">ABOUT ME</span>}</div>}{<div className="flex flex-col gap-4">{<h2 variants={o} className="font-big-shoulders font-[900] text-[clamp(32px,6vw,48px)] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', sans-serif"
            }}>{<Comp_C text="I turn ideas into stunning motion visuals and engaging stories that help brands connect with their audience" colorClass="text-[#F3EDED]" />} {<Comp_C text="each project the" colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}{<h3 variants={o} className="font-big-shoulders font-[900] text-[clamp(32px,6vw,48px)] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', sans-serif"
            }}>{<Comp_C text="begins with a clear" colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_C text="concept, strong creative direction, and high-quality animation throughout." colorClass="text-[#F3EDED]" />}</h3>}</div>}{<div variants={n} className="relative w-[224px] h-[232px] overflow-hidden rounded-[8px] shadow-xl">{<default src={l} alt="Matteo Backer - About Creative Concept" fill={!0} unoptimized={!0} sizes="224px" className="object-cover" referrerPolicy="no-referrer" />}</div>}</div>}</div>}{<div className="w-full flex justify-end">{<div className="hidden lg:grid grid-cols-12 gap-x-3 xl:gap-x-5 w-full items-center ml-auto" style={{
          maxWidth: `${1472 * p}px`
        }}>{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[0].src} alt={a[0].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-4 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[1].src} alt={a[1].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-7 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[2].src} alt={a[2].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-9 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[3].src} alt={a[3].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}{<div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="col-start-11 col-span-2 relative w-full aspect-[16/10] max-h-[135px] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={a[4].src} alt={a[4].alt} fill={!0} unoptimized={!0} sizes="(max-width: 1536px) 200px, 240px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>}</div>}{<div className="flex lg:hidden flex-row gap-3 w-full items-center overflow-x-auto pb-2 scrollbar-none">{a.map(e => <div variants={n} whileHover={{
            y: -4,
            scale: 1.02
          }} transition={{
            duration: .35,
            ease: [.22, 1, .36, 1]
          }} className="relative shrink-0 w-[180px] sm:w-[220px] aspect-[16/10] rounded-[6px] overflow-hidden bg-[#0A0E13] shadow-md group">{<default src={e.src} alt={e.alt} fill={!0} unoptimized={!0} sizes="(max-width: 640px) 180px, 220px" className="object-cover object-center transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />}</div>)}</div>}</div>}</div>}</section>;
}
```

### File 3 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let c = [{
    id: "motion-design",
    number: "01",
    title: "MOTION DESIGN",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2001.webp",
    alt: "Motion Design - Dynamic kinetic graphics and branding"
  }, {
    id: "3d-animation",
    number: "02",
    title: "3D ANIMATION",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2002.webp",
    alt: "3D Animation - Immersive spatial visual experiences"
  }, {
    id: "visual-effects",
    number: "03",
    title: "VISUAL EFFECTS",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2003.webp",
    alt: "Visual Effects - High precision CGI and composition"
  }, {
    id: "title-sequences",
    number: "04",
    title: "TITLE SEQUENCES",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2004.webp",
    alt: "Title Sequences - Cinematic typography and branding"
  }, {
    id: "creative-direction",
    number: "05",
    title: "CREATIVE DIRECTION",
    image: "https://cdn.jiro.build/Backer/All%20Images/services%20img%2005.webp",
    alt: "Creative Direction - Strategic visual storytelling"
  }],
  d = [{
    ...c[4],
    loopKey: "pre-05",
    originalIndex: 4
  }, {
    ...c[0],
    loopKey: "main-01",
    originalIndex: 0
  }, {
    ...c[1],
    loopKey: "main-02",
    originalIndex: 1
  }, {
    ...c[2],
    loopKey: "main-03",
    originalIndex: 2
  }, {
    ...c[3],
    loopKey: "main-04",
    originalIndex: 3
  }, {
    ...c[4],
    loopKey: "main-05",
    originalIndex: 4
  }, {
    ...c[0],
    loopKey: "post-01",
    originalIndex: 0
  }, {
    ...c[1],
    loopKey: "post-02",
    originalIndex: 1
  }];
export default function Section03_Services() {
  let e = (0, i.useRef)(null),
    [p, x] = (0, i.useState)(0),
    {
      scrollYProgress: u
    } = (0, l.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    }),
    m = (0, a.useTransform)(u, [0, .1], [28, 680], {
      clamp: !0
    }),
    f = (0, a.useTransform)(u, [0, .1], [1.38, 1], {
      clamp: !0
    }),
    h = (0, a.useTransform)(u, [0, .05], [0, 1], {
      clamp: !0
    }),
    g = (0, a.useTransform)(u, [.01, .05], [0, 1], {
      clamp: !0
    }),
    v = (0, a.useTransform)(u, [.01, .05], [-40, 0], {
      clamp: !0
    }),
    y = (0, a.useTransform)(u, [.01, .05], [0, 1], {
      clamp: !0
    }),
    b = (0, a.useTransform)(u, [.01, .05], [50, 0], {
      clamp: !0
    }),
    w = (0, a.useTransform)(u, [0, .1], [12, 50], {
      clamp: !0
    }),
    j = (0, a.useTransform)(u, [0, .1], [1.25, 1], {
      clamp: !0
    }),
    N = (0, a.useTransform)(u, [0, .1, .28, .46, .64, .82, 1], [-352.79999999999995, -504, -1008, -1512, -2016, -2520, -2520], {
      clamp: !0
    }),
    E = (0, a.useTransform)(u, [.02, .22, .42, .62, .82, 1], ["0%", "-20%", "-40%", "-60%", "-80%", "-80%"], {
      clamp: !0
    });
  return (0, n.useMotionValueEvent)(u, "change", e => {
    e < .2 ? x(0) : e < .38 ? x(1) : e < .56 ? x(2) : e < .74 ? x(3) : x(4);
  }), <section ref={e} id="services" className="relative w-full bg-[#F3EDED] z-20" style={{
    height: "420vh",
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
    }} />}{<div id="services-viewport" className="sticky top-0 h-screen w-full overflow-hidden bg-[#F3EDED] text-[#01070B] flex flex-col justify-between items-center select-none" style={{
      backgroundColor: "#F3EDED"
    }}>{<div id="services-image-stream" style={{
        opacity: h
      }} className="hidden lg:block absolute inset-0 w-full h-full z-10 overflow-hidden pointer-events-auto">{<div className="relative w-full h-full flex items-center justify-center">{<div style={{
            y: N,
            top: "calc(50% - 240px)"
          }} className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-[24px]">{d.map(e => {
              let i = e.originalIndex === p;
              return <div id={`service-image-${e.loopKey}`} className="relative w-[522px] h-[480px] rounded-[10px] overflow-hidden shrink-0 transition-all duration-300 ease-out cursor-pointer shadow-md" style={{
                width: "522px",
                height: "480px",
                opacity: 1,
                filter: i ? "grayscale(0%) saturate(1.2) contrast(1.05)" : "grayscale(100%) contrast(1.15) brightness(0.95)"
              }}>{<default src={e.image} alt={e.alt} fill={!0} sizes="522px" priority={0 === e.originalIndex} className="object-cover" referrerPolicy="no-referrer" />}</div>;
            })}</div>}</div>}</div>}{<div id="services-typography-desktop" className="hidden lg:flex absolute inset-0 w-full h-full items-center justify-center pointer-events-none z-20">{<div className="w-full max-w-[1600px] flex flex-row items-center justify-center px-4">{<div id="services-heading-what" style={{
            scale: f,
            transformOrigin: "right center"
          }} className="flex items-center justify-end shrink-0 whitespace-nowrap pointer-events-auto">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] tracking-tight leading-none text-[115px] xl:text-[124px] 2xl:text-[132px] whitespace-nowrap cursor-default" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%",
              color: "#01070B"
            }}>WHAT</h2>}</div>}{<div style={{
            width: m
          }} className="shrink-0 pointer-events-none" aria-hidden="true" />}{<div id="services-heading-offer" style={{
            scale: f,
            transformOrigin: "left center"
          }} className="flex items-center justify-start shrink-0 whitespace-nowrap pointer-events-auto pl-6">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] tracking-tight leading-none text-[115px] xl:text-[124px] 2xl:text-[132px] whitespace-nowrap cursor-default" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%",
              color: "#01070B"
            }}>I OFFER</h2>}</div>}</div>}</div>}{<div id="services-typography-mobile" className="flex lg:hidden absolute inset-0 w-full h-full flex-col items-center justify-center pointer-events-none z-20 px-4">{<div style={{
          scale: j
        }} className="flex flex-row items-center justify-center whitespace-nowrap mb-4 pointer-events-auto">{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] text-[42px] sm:text-[64px] leading-none">WHAT</h2>}{<div style={{
            width: w
          }} className="shrink-0" />}{<h2 className="font-big-shoulders font-[900] uppercase text-[#01070B] text-[42px] sm:text-[64px] leading-none whitespace-nowrap">I OFFER</h2>}</div>}{<div style={{
          opacity: h
        }} className="relative w-full max-w-[320px] sm:max-w-[420px] h-[300px] sm:h-[380px] overflow-hidden rounded-[8px] pointer-events-auto">{<div style={{
            x: E
          }} className="flex flex-row h-full w-[500%] absolute top-0 left-0">{c.map((e, i) => <div className="w-1/5 h-full px-1.5 shrink-0">{<div className="relative w-full h-full rounded-[8px] overflow-hidden transition-all duration-300" style={{
                filter: i === p ? "grayscale(0%) saturate(1.2)" : "grayscale(100%)"
              }}>{<default src={e.image} alt={e.alt} fill={!0} sizes="(max-width: 640px) 320px, 420px" className="object-cover" referrerPolicy="no-referrer" />}</div>}</div>)}</div>}</div>}</div>}{<div id="services-foreground-overlays" className="w-full h-full flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[24px] pb-[24px] relative box-border pointer-events-none z-30">{<div id="services-top-bar" style={{
          opacity: g,
          y: v
        }} className="w-full h-[60px] flex flex-row justify-between items-center shrink-0 z-30 pointer-events-auto">{<div id="services-index-indicator" className="flex items-baseline cursor-default">{<span className="font-big-shoulders font-[900] text-[36px] sm:text-[42px] leading-[110%] text-[#01070B] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              fontSize: "42px",
              lineHeight: "110%",
              color: "#01070B"
            }}>{c[p]?.number || "01"}</span>}{<span className="font-big-shoulders font-[900] text-[24px] sm:text-[28px] text-[#7A7575] ml-1.5" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#7A7575"
            }}>/ 05</span>}</div>}{<button id="services-view-all-btn" initial="initial" whileHover="hover" whileTap="tap" className="relative group overflow-hidden flex flex-row items-center justify-center pl-5 sm:pl-6 pr-2.5 py-2.5 sm:py-[10px] gap-3 sm:gap-4 w-auto h-[48px] sm:h-[60px] bg-[#01070B] rounded-[8px] cursor-pointer shadow-md">{<div variants={{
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
            }}>{"VIEW ALL SERVICES".split("").map((e, i) => <span variants={{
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
              }} className="flex items-center justify-center">{<ArrowUpRight className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#01070B] group-hover:text-[#FC6003] stroke-[2.5] transition-colors duration-300" />}</div>}</div>}</button>}</div>}{<div className="w-full flex-1 pointer-events-none" />}{<div id="services-bottom-row" className="w-full flex justify-end items-end shrink-0 pb-2 z-30 pointer-events-none">{<div id="services-list-container" style={{
            opacity: y,
            x: b
          }} className="flex flex-col items-start gap-[6px] sm:gap-[8px] w-full sm:w-[374px] pointer-events-auto">{c.map((e, i) => {
              let s = i === p;
              return <div id={`service-item-${e.id}`} className="w-full text-left cursor-pointer">{<span className={`font-big-shoulders font-[900] uppercase tracking-tight block leading-[140%] transition-colors duration-200 ${s ? "text-[#FC6003] text-[24px] sm:text-[28px]" : "text-[#7A7575] text-[20px] sm:text-[24px]"}`} style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: s ? "#FC6003" : "#7A7575",
                  opacity: 1
                }}>{e.title}</span>}</div>;
            })}</div>}</div>}</div>}</div>}</section>;
}
```

### File 4 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section04_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
function Comp_A({
  images: e,
  maxCards: n = 8,
  distanceThreshold: o = 55,
  cardWidth: c = 180,
  cardHeight: d = 120,
  className: p = "",
  children: x
}) {
  let [u, m] = (0, i.useState)([]),
    f = (0, i.useRef)(null),
    h = (0, i.useRef)(0),
    g = (0, i.useRef)(0),
    v = (0, i.useRef)(null),
    y = (0, i.useRef)(null),
    b = (0, i.useCallback)(t => {
      if (!v.current || 0 === e.length) return;
      let i = t.target;
      if (i && i.closest('button, a, input, textarea, select, [role="button"]')) {
        m([]), f.current = null, y.current && clearTimeout(y.current);
        return;
      }
      let s = v.current.getBoundingClientRect(),
        r = t.clientX - s.left,
        l = t.clientY - s.top;
      if ((y.current && clearTimeout(y.current), y.current = setTimeout(() => {
        m([]), f.current = null;
      }, 300), f.current) && Math.hypot(r - f.current.x, l - f.current.y) < o) return;
      f.current = {
        x: r,
        y: l
      };
      let Comp_A = e[g.current % e.length];
      g.current += 1, h.current += 1;
      let c = 16 * Math.random() - 8,
        d = {
          id: h.current,
          x: r,
          y: l,
          rotation: c,
          src: Comp_A
        };
      m(e => [...e.slice(-(n - 1)), d]);
    }, [e, o, n]),
    w = (0, i.useCallback)(() => {
      f.current = null, y.current && clearTimeout(y.current), m([]);
    }, []);
  return (0, i.useEffect)(() => () => {
    y.current && clearTimeout(y.current);
  }, []), <div ref={v} onMouseMove={b} onMouseLeave={w} className={`relative w-full h-full ${p}`}>{<div className="absolute inset-0 pointer-events-none overflow-hidden z-30">{<AnimatePresence>{u.map(e => <div initial={{
          opacity: 0,
          scale: .5,
          rotate: e.rotation - 6,
          x: e.x - c / 2,
          y: e.y - d / 2
        }} animate={{
          opacity: 1,
          scale: 1,
          rotate: e.rotation,
          x: e.x - c / 2,
          y: e.y - d / 2,
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 26
          }
        }} exit={{
          opacity: 0,
          scale: .8,
          filter: "blur(2px)",
          transition: {
            duration: .28,
            ease: "easeOut"
          }
        }} style={{
          position: "absolute",
          width: c,
          height: d,
          transformOrigin: "center center"
        }} className="rounded-[6px] overflow-hidden bg-[#0A0D10] shadow-[0_4px_16px_rgba(0,0,0,0.25)]">{<div className="relative w-full h-full">{<default src={e.src} alt="Portfolio preview" fill={!0} unoptimized={!0} sizes="200px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}</div>)}</AnimatePresence>}</div>}{x}</div>;
}
let n = [{
    number: "1.",
    title: "DISCOVERY",
    description: "I explore your ideas, project goals, and visual style in depth to ensure a perfect fit."
  }, {
    number: "2.",
    title: "PLANNING",
    description: "I thoroughly analyze your brief to develop a clear, focused concept and strategic direction."
  }, {
    number: "3.",
    title: "PRODUCTION",
    description: "I design and animate with precision, bringing the approved concept to vibrant life."
  }, {
    number: "4.",
    title: "DELIVERY",
    description: "I meticulously refine every detail and deliver polished, high-quality final motion visuals."
  }],
  o = ["https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif", "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif", "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%208.avif", "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%207.avif"];
export default function Section04_Testimonials() {
  let [e, s] = (0, i.useState)(null),
    l = {
      hidden: {
        opacity: 0,
        y: 60
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .75,
          ease: [.22, 1, .36, 1]
        }
      }
    };
  return <section id="process" className="relative z-30 w-full min-h-screen h-auto lg:h-screen lg:min-h-[850px] bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center py-[64px] lg:py-0" style={{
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
    }} />}{<Comp_A images={o} className="h-full flex items-center justify-center">{<div initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="w-full h-full flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[64px] pb-[48px] lg:pb-[40px] box-border gap-[40px] md:gap-[72px] lg:gap-[72px]">{<div variants={{
          hidden: {
            opacity: 0,
            y: -40
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: .75,
              ease: [.16, 1, .3, 1]
            }
          }
        }} className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-6 lg:gap-[40px] shrink-0">{<div className="flex flex-col items-start gap-[10px] sm:gap-[16px] lg:gap-[22px] max-w-[500px]">{<span className="font-geist font-medium text-[14px] sm:text-[15px] lg:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
              color: "#FC6003"
            }}>WORK PROCESS</span>}{<h2 className="font-big-shoulders font-[900] uppercase text-[#F3EDED] tracking-tight leading-none text-[44px] sm:text-[64px] lg:text-[86px]" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%"
            }}>HOW I WORK</h2>}</div>}{<div className="max-w-[475px]">{<p className="font-geist font-normal text-[15px] sm:text-[18px] lg:text-[22px] leading-[140%] text-[rgba(243,237,237,0.90)]">A simple process designed to turn your ideas into impactful motion visuals, from concept to final delivery.</p>}</div>}</div>}{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .16,
              delayChildren: .25
            }
          }
        }} className="w-full flex-1 h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[rgba(243,237,237,0.20)] overflow-hidden rounded-[2px]" style={{
          borderColor: "rgba(243, 237, 237, 0.20)"
        }}>{n.map((i, Comp_A) => {
            let n = e === Comp_A;
            return <div variants={l} onMouseEnter={() => s(Comp_A)} onMouseLeave={() => s(null)} className={`relative flex flex-col justify-between items-start p-6 sm:p-8 lg:p-[32px] box-border transition-colors duration-300 cursor-pointer h-full ${0 !== Comp_A ? "lg:border-l lg:border-[rgba(243,237,237,0.20)]" : ""} ${Comp_A % 2 != 0 ? "sm:border-l sm:border-[rgba(243,237,237,0.20)] lg:border-l" : ""} ${Comp_A >= 2 ? "border-t sm:border-t-0 border-[rgba(243,237,237,0.20)]" : ""}`} style={{
              backgroundColor: n ? "#FD4F04" : "#01070B",
              minHeight: "280px"
            }}>{<div className="w-full flex justify-start items-start">{<span className="font-big-shoulders font-[900] tracking-tight text-[48px] sm:text-[54px] lg:text-[58px] leading-[110%] transition-colors duration-300" style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: n ? "#01070B" : "#F3EDED"
                }}>{i.number}</span>}</div>}{<div className="w-full flex flex-col items-start gap-[16px] lg:gap-[24px] mt-16 sm:mt-24 lg:mt-0">{<h3 className="font-big-shoulders font-[900] tracking-tight uppercase text-[34px] sm:text-[38px] lg:text-[42px] leading-[110%] transition-colors duration-300" style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: n ? "#01070B" : "#F3EDED"
                }}>{i.title}</h3>}{<p className="font-geist font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] transition-colors duration-300" style={{
                  color: n ? "rgba(1, 7, 11, 0.85)" : "rgba(243, 237, 237, 0.90)"
                }}>{i.description}</p>}</div>}</div>;
          })}</div>}</div>}</Comp_A>}</section>;
}
```

### File 5 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section05_Content.tsx

```tsx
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
```

### File 6 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section06_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
function Comp_A({
  images: e,
  maxCards: n = 8,
  distanceThreshold: o = 55,
  cardWidth: c = 180,
  cardHeight: d = 120,
  className: Comp_P = "",
  children: Comp_X
}) {
  let [u, m] = (0, i.useState)([]),
    f = (0, i.useRef)(null),
    h = (0, i.useRef)(0),
    g = (0, i.useRef)(0),
    v = (0, i.useRef)(null),
    y = (0, i.useRef)(null),
    b = (0, i.useCallback)(t => {
      if (!v.current || 0 === e.length) return;
      let i = t.target;
      if (i && i.closest('button, a, input, textarea, select, [role="button"]')) {
        m([]), f.current = null, y.current && clearTimeout(y.current);
        return;
      }
      let s = v.current.getBoundingClientRect(),
        r = t.clientX - s.left,
        l = t.clientY - s.top;
      if ((y.current && clearTimeout(y.current), y.current = setTimeout(() => {
        m([]), f.current = null;
      }, 300), f.current) && Math.hypot(r - f.current.Comp_X, l - f.current.y) < o) return;
      f.current = {
        Comp_X: r,
        y: l
      };
      let Comp_A = e[g.current % e.length];
      g.current += 1, h.current += 1;
      let c = 16 * Math.random() - 8,
        d = {
          id: h.current,
          Comp_X: r,
          y: l,
          rotation: c,
          src: Comp_A
        };
      m(e => [...e.slice(-(n - 1)), d]);
    }, [e, o, n]),
    w = (0, i.useCallback)(() => {
      f.current = null, y.current && clearTimeout(y.current), m([]);
    }, []);
  return (0, i.useEffect)(() => () => {
    y.current && clearTimeout(y.current);
  }, []), <div ref={v} onMouseMove={b} onMouseLeave={w} className={`relative w-full h-full ${Comp_P}`}>{<div className="absolute inset-0 pointer-events-none overflow-hidden z-30">{<AnimatePresence>{u.map(e => <div initial={{
          opacity: 0,
          scale: .5,
          rotate: e.rotation - 6,
          Comp_X: e.Comp_X - c / 2,
          y: e.y - d / 2
        }} animate={{
          opacity: 1,
          scale: 1,
          rotate: e.rotation,
          Comp_X: e.Comp_X - c / 2,
          y: e.y - d / 2,
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 26
          }
        }} exit={{
          opacity: 0,
          scale: .8,
          filter: "blur(2px)",
          transition: {
            duration: .28,
            ease: "easeOut"
          }
        }} style={{
          position: "absolute",
          width: c,
          height: d,
          transformOrigin: "center center"
        }} className="rounded-[6px] overflow-hidden bg-[#0A0D10] shadow-[0_4px_16px_rgba(0,0,0,0.25)]">{<div className="relative w-full h-full">{<default src={e.src} alt="Portfolio preview" fill={!0} unoptimized={!0} sizes="200px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}</div>)}</AnimatePresence>}</div>}{Comp_X}</div>;
}
let n = [{
    id: "exp",
    description: "Years of experience creating motion visuals and animations for global brands.",
    number: "12+",
    label: "YEARS EXPERIENCE"
  }, {
    id: "sat",
    description: "Clients love my work for its creativity, quality, and visual impact.",
    number: "96%",
    label: "CLIENT SATISFACTION",
    isInitiallyActive: !0
  }, {
    id: "growth",
    description: "Average increase in audience engagement through motion visuals.",
    number: "3.7X",
    label: "ENGAGEMENT GROWTH"
  }, {
    id: "clients",
    description: "Happy clients including brands, agencies, and creators worldwide.",
    number: "120+",
    label: "HAPPY CLIENTS"
  }],
  o = ["https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%207.avif", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif", "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif", "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%208.avif"],
  c = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 3
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: .35,
        ease: [.22, 1, .36, 1]
      }
    }
  },
  d = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .014,
        delayChildren: .05
      }
    }
  };
function Comp_P({
  text: e,
  className: i,
  colorClass: s
}) {
  let l = e.split(" ");
  return <span className={i}>{l.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.24em]">{e.split("").map((e, i) => <span variants={c} className={`inline-block ${s || ""}`}>{e}</span>)}</span>)}</span>;
}
function Comp_X({
  value: e,
  isOrange: i,
  hoverTrigger: s
}) {
  let l = e.split("");
  return <div className="flex flex-row items-baseline font-big-shoulders font-[900] uppercase text-[64px] sm:text-[76px] lg:text-[86px] leading-[100%] select-none tracking-tight transition-colors duration-300" style={{
    fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
    fontWeight: 900,
    lineHeight: "100%",
    color: i ? "#FD4F04" : "#F3EDED"
  }}>{l.map((e, i) => <div className="relative h-[1em] overflow-hidden inline-flex items-center justify-center">{<span initial={{
        y: i % 2 == 1 ? "-100%" : "100%"
      }} animate={{
        y: "0%"
      }} transition={{
        duration: .65,
        delay: .04 * i,
        ease: [.16, 1, .3, 1]
      }} className="inline-block">{e}</span>}</div>)}</div>;
}
export default function Section06_Testimonials() {
  let [e, s] = (0, i.useState)(null),
    [l, c] = (0, i.useState)({}),
    u = {
      hidden: {
        opacity: 0,
        y: 60
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .75,
          ease: [.22, 1, .36, 1]
        }
      }
    };
  return <section id="metrics" className="relative z-30 w-full h-auto bg-[#01070B] text-[#F3EDED] overflow-hidden select-none py-[96px]" style={{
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
    }} />}{<Comp_A images={o} className="w-full h-auto flex justify-center items-center">{<div initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="w-full h-auto flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] box-border gap-[72px]">{<div variants={{
          hidden: {
            opacity: 0,
            y: -40
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: .75,
              ease: [.16, 1, .3, 1]
            }
          }
        }} className="w-full flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-[64px]">{<div className="shrink-0 pt-2 lg:pt-3">{<span className="font-geist font-medium text-[15px] sm:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
              color: "#FC6003"
            }}>WHY CHOOSE ME</span>}</div>}{<div className="w-full max-w-[1274px] flex flex-col items-start gap-[28px] lg:gap-[32px]">{<h2 variants={d} initial="hidden" whileInView="visible" viewport={{
              once: !1,
              amount: .2
            }} className="font-big-shoulders font-[900] text-[36px] sm:text-[46px] md:text-[52px] lg:text-[58px] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900
            }}>{<span className="inline-block w-[40px] sm:w-[70px] lg:w-[110px]" aria-hidden="true" />}{<Comp_P text="I create stunning motion visuals and animations focused on" colorClass="text-[#F3EDED]" />} {<Comp_P text="creativity, storytelling," colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_P text="and detail, help brands bring" colorClass="text-[#F3EDED]" />} {<Comp_P text="their ideas to life." colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}{<div className="flex flex-row items-center gap-[12px]">{<div className="w-[18px] sm:w-[20px] h-[18px] sm:h-[20px] shrink-0" style={{
                backgroundColor: "#FD4F04"
              }} />}{<span className="font-geist font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] text-[rgba(243,237,237,0.90)]">[ BASED IN MONTREAL, CANADA // WORKING GLOBALLY ]</span>}</div>}</div>}</div>}{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .16,
              delayChildren: .25
            }
          }
        }} className="w-full max-w-[1472px] mx-auto h-auto lg:h-[480px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[rgba(243,237,237,0.20)] overflow-hidden rounded-[2px]" style={{
          borderColor: "rgba(243, 237, 237, 0.20)"
        }}>{n.map((i, Comp_A) => <div variants={u} onMouseEnter={() => {
            s(Comp_A), c(e => ({
              ...e,
              [i.id]: (e[i.id] || 0) + 1
            }));
          }} onMouseLeave={() => s(null)} className={`flex flex-col justify-between items-start p-6 sm:p-8 lg:p-[32px] box-border transition-colors duration-300 cursor-pointer bg-[#01070B] hover:bg-[rgba(252,96,3,0.03)] h-full min-h-[300px] lg:min-h-0 lg:h-[478px] ${0 !== Comp_A ? "border-t sm:border-t-0 lg:border-t-0" : ""} ${Comp_A % 2 != 0 ? "sm:border-l sm:border-[rgba(243,237,237,0.20)] lg:border-l" : ""} ${Comp_A >= 2 ? "sm:border-t sm:border-[rgba(243,237,237,0.20)] lg:border-t-0" : ""} ${0 !== Comp_A ? "lg:border-l lg:border-[rgba(243,237,237,0.20)]" : ""}`}>{<div className="w-full">{<p className="font-geist font-normal text-[17px] sm:text-[18px] lg:text-[20px] leading-[140%] text-[rgba(243,237,237,0.90)]" style={{
                fontFamily: "Geist, sans-serif",
                fontWeight: 400,
                lineHeight: "140%",
                color: "rgba(243, 237, 237, 0.90)"
              }}>{i.description}</p>}</div>}{<div className="w-full flex flex-col items-start gap-[16px] sm:gap-[24px] lg:gap-[32px] mt-16 sm:mt-20 lg:mt-0">{<Comp_X value={i.number} isOrange={e === Comp_A} hoverTrigger={l[i.id] || 0} />}{<span className="font-geist font-medium text-[17px] sm:text-[19px] lg:text-[22px] leading-[140%] uppercase tracking-wide text-[rgba(243,237,237,0.90)]" style={{
                fontFamily: "Geist, sans-serif",
                fontWeight: 500,
                lineHeight: "140%",
                color: "rgba(243, 237, 237, 0.90)"
              }}>{i.label}</span>}</div>}</div>)}</div>}</div>}</Comp_A>}</section>;
}
```

### File 7 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section07_Works.tsx

```tsx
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
```

### File 8 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section08_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let o = [{
  id: "t-1",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
  name: "Michael Turner",
  role: "Creative Director, Nova Studio",
  quote: "The motion visuals delivered were absolutely stunning. The attention to detail, creativity, and storytelling really brought our brand to life. Communication was smooth and professional throughout. Highly recommended!"
}, {
  id: "t-2",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png",
  name: "Sophia Laurent",
  role: "Head of Brand Design, Lumina Digital",
  quote: "Working together was an absolute game-changer. The 3D animation and cinematic flair elevated our product launch beyond our highest expectations. Truly an exceptional talent in motion design."
}, {
  id: "t-3",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
  name: "David Vance",
  role: "Executive Producer, Kinetic Media",
  quote: "Incredible eye for rhythm, pacing, and visual impact. Every frame felt polished, purposeful, and strikingly modern. Could not have asked for a better partner on our campaign."
}, {
  id: "t-4",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png",
  name: "Elena Rostova",
  role: "Lead Art Director, Veloce Studio",
  quote: "The speed and precision of delivery were unmatched. The visual identity motion pack provided seamless integration across all our global ad campaigns with flawless execution."
}, {
  id: "t-5",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
  name: "Marcus Chen",
  role: "Founder & CEO, Apex Interactive",
  quote: "Mastery in motion design is rare, but here you find pure excellence. Seamless communication, bold creative direction, and prompt delivery on every single project milestone."
}, {
  id: "t-6",
  avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png",
  name: "Chloe Dubois",
  role: "Marketing Director, Pulse Creative",
  quote: "Our audience engagement skyrocketed by 180% after rolling out the new motion branding. Truly top-tier craftsmanship, visionary direction, and a pleasure to collaborate with."
}];
export default function Section08_Testimonials() {
  let [e, c] = (0, i.useState)(0),
    [d, p] = (0, i.useState)(1),
    x = o[e],
    u = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .014,
          delayChildren: .02
        }
      },
      exit: {
        opacity: 0,
        filter: "blur(8px)",
        transition: {
          duration: .2,
          ease: "easeInOut"
        }
      }
    },
    m = {
      hidden: {
        opacity: 0,
        filter: "blur(10px)",
        y: 4
      },
      visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          duration: .38,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <section id="testimonials" className="relative z-30 w-full min-h-screen bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center py-[80px] lg:py-[96px] px-6 sm:px-10 lg:px-[64px]" style={{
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
          staggerChildren: .15,
          delayChildren: .1
        }
      }
    }} initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} className="w-full max-w-[1600px] flex flex-col items-center gap-[64px] lg:gap-[96px]">{<div variants={{
        hidden: {
          opacity: 0,
          y: -40
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      }} className="w-full max-w-[1472px] flex items-center justify-center text-center">{<h2 className="font-big-shoulders font-[900] text-[58px] sm:text-[96px] md:text-[130px] lg:text-[170px] leading-[100%] uppercase tracking-tight text-[#F3EDED] select-none text-center" style={{
          fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
          fontWeight: 900,
          color: "#F3EDED"
        }}>TESTIMONIALS</h2>}</div>}{<div variants={{
        hidden: {
          opacity: 0,
          y: 30
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      }} className="w-full max-w-[974px] flex flex-col items-center gap-[40px] sm:gap-[48px]">{<div className="w-full max-w-[974px] min-h-[220px] sm:min-h-[260px] lg:min-h-[300px] flex items-center justify-center text-center px-2 relative">{<AnimatePresence mode="wait" custom={d}>{<div custom={d} variants={u} initial="hidden" animate="visible" exit="exit" className="w-full flex items-center justify-center">{<p className="font-geist font-normal text-[22px] sm:text-[30px] md:text-[36px] lg:text-[40px] leading-[135%] sm:leading-[140%] text-[#F3EDED] text-center max-w-[974px] flex flex-wrap justify-center items-center">{<span variants={m} className="inline-block mr-2.5 text-[#FD4F04] font-black text-[28px] sm:text-[38px] lg:text-[46px] select-none" style={{
                  color: "#FD4F04"
                }}>“</span>}{x.quote.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}{<span variants={m} className="inline-block ml-2.5 text-[#FD4F04] font-black text-[28px] sm:text-[38px] lg:text-[46px] select-none" style={{
                  color: "#FD4F04"
                }}>”</span>}</p>}</div>}</AnimatePresence>}</div>}{<div className="w-full max-w-[751px] flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-6 lg:gap-[72px]">{<div className="order-2 sm:order-1 flex items-center justify-center">{<button type="button" onClick={() => {
              p(-1), c(e => 0 === e ? o.length - 1 : e - 1);
            }} aria-label="Previous Testimonial" className="group w-[145px] h-[54px] rounded-[8px] bg-[#0A0E12] border border-[#F3EDED]/15 flex items-center justify-center gap-2.5 text-[#F3EDED] transition-all duration-200 hover:border-[#FD4F04]/50 hover:bg-[#11161B] cursor-pointer" style={{
              backgroundColor: "#0A0E12"
            }}>{<ArrowLeft className="w-4 h-4 text-[#FD4F04] transition-transform duration-200 group-hover:-translate-x-1 stroke-[2.5]" />}{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] tracking-wider uppercase text-[#F3EDED]">PREV</span>}</button>}</div>}{<div className="order-1 sm:order-2 flex flex-col items-center gap-[24px] sm:gap-[32px] w-full max-w-[320px]">{<div className="relative w-[240px] sm:w-[280px] h-[280px] sm:h-[320px] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-transparent shrink-0">{<AnimatePresence initial={!1} custom={d}>{<div custom={d} variants={{
                  enter: e => ({
                    x: e > 0 ? "100%" : "-100%"
                  }),
                  center: {
                    x: "0%",
                    transition: {
                      duration: .58,
                      ease: [.32, .72, 0, 1]
                    }
                  },
                  exit: e => ({
                    x: e > 0 ? "-100%" : "100%",
                    transition: {
                      duration: .58,
                      ease: [.32, .72, 0, 1]
                    }
                  })
                }} initial="enter" animate="center" exit="exit" className="absolute inset-0 w-full h-full">{<default src={x.avatar} alt={x.name} fill={!0} sizes="(max-width: 768px) 240px, 280px" className="object-cover object-center pointer-events-none rounded-[20px] sm:rounded-[24px]" referrerPolicy="no-referrer" priority={!0} />}</div>}</AnimatePresence>}</div>}{<div className="flex flex-col items-center text-center gap-1 sm:gap-2 w-full max-w-[320px] min-h-[78px]">{<AnimatePresence mode="wait" custom={d}>{<div custom={d} variants={u} initial="hidden" animate="visible" exit="exit" className="flex flex-col items-center text-center gap-1 sm:gap-2 w-full">{<h3 className="font-big-shoulders font-[900] text-[28px] sm:text-[32px] leading-[140%] uppercase text-[#F3EDED] tracking-wide flex flex-wrap justify-center" style={{
                    fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                    fontWeight: 900,
                    color: "#F3EDED"
                  }}>{x.name.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}</h3>}{<p className="font-geist font-medium text-[16px] sm:text-[18px] leading-[140%] text-[rgba(243,237,237,0.7)] flex flex-wrap justify-center" style={{
                    color: "rgba(243, 237, 237, 0.7)"
                  }}>{x.role.split("").map((e, i) => <span variants={m} className="inline-block whitespace-pre">{e}</span>)}</p>}</div>}</AnimatePresence>}</div>}</div>}{<div className="order-3 flex items-center justify-center">{<button type="button" onClick={() => {
              p(1), c(e => e === o.length - 1 ? 0 : e + 1);
            }} aria-label="Next Testimonial" className="group w-[142px] h-[54px] rounded-[8px] bg-[#0A0E12] border border-[#F3EDED]/15 flex items-center justify-center gap-2.5 text-[#F3EDED] transition-all duration-200 hover:border-[#FD4F04]/50 hover:bg-[#11161B] cursor-pointer" style={{
              backgroundColor: "#0A0E12"
            }}>{<span className="font-geist font-semibold text-[15px] sm:text-[16px] leading-[120%] tracking-wider uppercase text-[#F3EDED]">NEXT</span>}{<ArrowRight className="w-4 h-4 text-[#FD4F04] transition-transform duration-200 group-hover:translate-x-1 stroke-[2.5]" />}</button>}</div>}</div>}</div>}</div>}</section>;
}
```

### File 9 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section09_Works.tsx

```tsx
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
  let [e, n] = (0, i.useState)("12:00:00 PM"),
    [o, c] = (0, i.useState)(0);
  (0, i.useEffect)(() => {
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
  }, []), (0, i.useEffect)(() => {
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
```

### File 10 of 10: /components/templates/motion-artist-portfolio-landing-page-matteo/Section10_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
function Comp_A({
  images: e,
  maxCards: n = 8,
  distanceThreshold: o = 55,
  cardWidth: c = 180,
  cardHeight: d = 120,
  className: p = "",
  children: x
}) {
  let [u, m] = (0, i.useState)([]),
    f = (0, i.useRef)(null),
    h = (0, i.useRef)(0),
    g = (0, i.useRef)(0),
    v = (0, i.useRef)(null),
    y = (0, i.useRef)(null),
    b = (0, i.useCallback)(t => {
      if (!v.current || 0 === e.length) return;
      let i = t.target;
      if (i && i.closest('button, a, input, textarea, select, [role="button"]')) {
        m([]), f.current = null, y.current && clearTimeout(y.current);
        return;
      }
      let s = v.current.getBoundingClientRect(),
        r = t.clientX - s.left,
        l = t.clientY - s.top;
      if ((y.current && clearTimeout(y.current), y.current = setTimeout(() => {
        m([]), f.current = null;
      }, 300), f.current) && Math.hypot(r - f.current.x, l - f.current.y) < o) return;
      f.current = {
        x: r,
        y: l
      };
      let Comp_A = e[g.current % e.length];
      g.current += 1, h.current += 1;
      let c = 16 * Math.random() - 8,
        d = {
          id: h.current,
          x: r,
          y: l,
          rotation: c,
          src: Comp_A
        };
      m(e => [...e.slice(-(n - 1)), d]);
    }, [e, o, n]),
    w = (0, i.useCallback)(() => {
      f.current = null, y.current && clearTimeout(y.current), m([]);
    }, []);
  return (0, i.useEffect)(() => () => {
    y.current && clearTimeout(y.current);
  }, []), <div ref={v} onMouseMove={b} onMouseLeave={w} className={`relative w-full h-full ${p}`}>{<div className="absolute inset-0 pointer-events-none overflow-hidden z-30">{<AnimatePresence>{u.map(e => <div initial={{
          opacity: 0,
          scale: .5,
          rotate: e.rotation - 6,
          x: e.x - c / 2,
          y: e.y - d / 2
        }} animate={{
          opacity: 1,
          scale: 1,
          rotate: e.rotation,
          x: e.x - c / 2,
          y: e.y - d / 2,
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 26
          }
        }} exit={{
          opacity: 0,
          scale: .8,
          filter: "blur(2px)",
          transition: {
            duration: .28,
            ease: "easeOut"
          }
        }} style={{
          position: "absolute",
          width: c,
          height: d,
          transformOrigin: "center center"
        }} className="rounded-[6px] overflow-hidden bg-[#0A0D10] shadow-[0_4px_16px_rgba(0,0,0,0.25)]">{<div className="relative w-full h-full">{<default src={e.src} alt="Portfolio preview" fill={!0} unoptimized={!0} sizes="200px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}</div>)}</AnimatePresence>}</div>}{x}</div>;
}
let n = ["https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif", "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%208.avif", "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif", "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%207.avif"];
export default function Section10_Footer() {
  let e = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    },
    i = e => {
      let t = document.getElementById(e);
      t && t.scrollIntoView({
        behavior: "smooth"
      });
    },
    l = [{
      id: "x",
      name: "Twitter / X",
      url: "https://x.com",
      icon: <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-[#FA5302]" aria-hidden="true">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>
    }, {
      id: "ig",
      name: "Instagram",
      url: "https://instagram.com",
      icon: <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-[#FA5302]" aria-hidden="true">{<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />}</svg>
    }, {
      id: "fb",
      name: "Facebook",
      url: "https://facebook.com",
      icon: <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-[#FA5302]" aria-hidden="true">{<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />}</svg>
    }, {
      id: "li",
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-[#FA5302]" aria-hidden="true">{<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />}</svg>
    }],
    o = {
      hidden: {
        opacity: 0,
        y: 24
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .7,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <footer id="footer" className="relative z-50 w-full min-h-screen lg:h-screen h-auto bg-[#01070B] overflow-hidden select-none shadow-[0_-20px_50px_rgba(0,0,0,0.35)]" style={{
    backgroundColor: "#01070B"
  }}>{<div className="absolute inset-0 pointer-events-none z-0">{<default src="https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp" alt="Footer Background" fill={!0} priority={!0} className="object-cover object-center" unoptimized={!0} />}</div>}{<style dangerouslySetInnerHTML={{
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
    }} />}{<svg className="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">{<defs>{<filter id="dark-organic-effect" x="-10%" y="-10%" width="120%" height="120%">{<feTurbulence type="fractalNoise" baseFrequency="0.014 0.07" numOctaves="3" result="noise">{<animate attributeName="baseFrequency" values="0.012 0.05; 0.025 0.11; 0.016 0.08; 0.012 0.05" dur="4.5s" repeatCount="indefinite" />}</feTurbulence>}{<feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G" />}</filter>}</defs>}</svg>}{<Comp_A images={n} className="w-full h-full min-h-screen lg:h-screen flex flex-col justify-between items-center px-4 sm:px-8 lg:px-[64px] pt-[56px] sm:pt-[72px] lg:pt-[86px] pb-[20px]">{<div variants={{
        hidden: {
          opacity: 0,
          y: 50
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            staggerChildren: .1,
            ease: [.16, 1, .3, 1]
          }
        }
      }} initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .15
      }} className="w-full h-full flex flex-col justify-between flex-grow gap-[64px] sm:gap-12 lg:gap-0">{<div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 sm:gap-6">{<div variants={o} className="relative w-[200px] sm:w-[250px] lg:w-[280px] h-[220px] sm:h-[270px] lg:h-[300px] rounded-[12px] overflow-hidden shrink-0">{<default src="https://cdn.jiro.build/Backer/All%20Images/footer%20img.png" alt="Matteo Backer" fill={!0} sizes="(max-width: 640px) 200px, 280px" className="object-cover object-center pointer-events-none" referrerPolicy="no-referrer" priority={!0} />}</div>}{<div variants={o} className="flex flex-col items-start sm:items-end text-left sm:text-right py-2 lg:py-4 gap-6 sm:gap-10 lg:gap-[64px]">{<h2 className="font-big-shoulders font-[900] text-[46px] sm:text-[54px] lg:text-[64px] leading-[100%] uppercase text-[#01070B] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              color: "#01070B"
            }}>LET'S CHAT</h2>}{<div className="flex flex-col items-start sm:items-end gap-5 sm:gap-6">{<div className="flex flex-col items-start sm:items-end gap-1">{<span className="font-geist font-normal text-[16px] sm:text-[18px] leading-[120%] text-[rgba(1,7,11,0.7)]">/email</span>}{<a href="mailto:hello@matteobacker.com" className="font-geist font-medium text-[20px] sm:text-[24px] leading-[120%] text-[#01070B] transition-opacity hover:opacity-75">hello@matteobacker.com</a>}</div>}{<div className="flex flex-col items-start sm:items-end gap-1">{<span className="font-geist font-normal text-[16px] sm:text-[18px] leading-[120%] text-[rgba(1,7,11,0.7)]">/phone number</span>}{<a href="tel:+8801515230435" className="font-geist font-medium text-[20px] sm:text-[24px] leading-[120%] text-[#01070B] transition-opacity hover:opacity-75">+880 (151) 523 - 0435</a>}</div>}</div>}</div>}</div>}{<div className="w-full flex flex-col gap-[24px] mt-auto">{<div variants={o} className="relative w-full max-w-[342px] sm:max-w-none mx-auto sm:mx-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">{<div className="flex items-center gap-5 sm:gap-6 md:gap-7 lg:gap-[40px]">{<button type="button" onClick={() => e()} className="font-big-shoulders font-[900] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[32px] leading-[100%] uppercase text-[#01070B] hover:text-white transition-colors cursor-pointer" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>Home</button>}{<button type="button" onClick={() => i("about")} className="font-big-shoulders font-[900] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[32px] leading-[100%] uppercase text-[#01070B] hover:text-white transition-colors cursor-pointer" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>About</button>}{<button type="button" onClick={() => i("services")} className="font-big-shoulders font-[900] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[32px] leading-[100%] uppercase text-[#01070B] hover:text-white transition-colors cursor-pointer" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>Services</button>}</div>}{<div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2">{l.map(e => <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={e.name} className="w-[26px] h-[26px] sm:w-[26px] sm:h-[26px] md:w-[28px] md:h-[28px] rounded-[6px] bg-[#01070B] border border-[rgba(1,7,11,0.1)] flex items-center justify-center transition-transform duration-200 hover:scale-115 hover:bg-[#181B1D]" style={{
                backgroundColor: "#01070B"
              }}>{e.icon}</a>)}</div>}{<div>{<button type="button" onClick={e} className="font-big-shoulders font-[900] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[32px] leading-[100%] uppercase text-[#01070B] hover:text-white transition-colors cursor-pointer" style={{
                fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                fontWeight: 900
              }}>BACK TO TOP</button>}</div>}</div>}{<div variants={o} className="w-full flex items-center justify-center overflow-hidden select-none">{<div className="hidden sm:flex w-full items-center justify-center" style={{
              filter: "url(#dark-organic-effect)",
              willChange: "filter"
            }}>{<default src="https://cdn.jiro.build/Backer/All%20SVG/bottom%20name%20svg.svg" alt="MATTEO BACKER" width={1472} height={198} className="w-full h-auto object-contain pointer-events-none" referrerPolicy="no-referrer" priority={!0} />}</div>}{<div className="flex sm:hidden w-full items-center justify-center px-2" style={{
              filter: "url(#dark-organic-effect)",
              willChange: "filter"
            }}>{<default src="https://cdn.jiro.build/Backer/All%20SVG/bottom%20name%20for%20mobile.svg" alt="MATTEO BACKER" width={340} height={190} className="w-[88%] max-w-[320px] h-auto object-contain pointer-events-none" referrerPolicy="no-referrer" priority={!0} />}</div>}</div>}{<div variants={o} className="w-full flex flex-col sm:flex-row items-center justify-between gap-2">{<span className="font-geist font-medium text-[14px] sm:text-[16px] leading-[120%] text-[#01070B]">Copyright © Matteo Backer</span>}{<span className="font-geist font-medium text-[14px] sm:text-[16px] leading-[120%] text-[#01070B]">Build by Jiro.build</span>}</div>}</div>}</div>}</Comp_A>}</footer>;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section01_HeaderHero";
import Section02_About from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section02_About";
import Section03_Services from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section03_Services";
import Section04_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section04_Testimonials";
import Section05_Content from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section05_Content";
import Section06_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section06_Testimonials";
import Section07_Works from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section07_Works";
import Section08_Testimonials from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section08_Testimonials";
import Section09_Works from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section09_Works";
import Section10_Footer from "@/components/templates/motion-artist-portfolio-landing-page-matteo/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Testimonials />
      <Section05_Content />
      <Section06_Testimonials />
      <Section07_Works />
      <Section08_Testimonials />
      <Section09_Works />
      <Section10_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 10 files and update page.tsx