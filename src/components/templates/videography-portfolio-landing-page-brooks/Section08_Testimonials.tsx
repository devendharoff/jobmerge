// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
n.default.registerPlugin(r.ScrollTrigger);
let l = [{
  id: "t1",
  name: "DANIEL MORGAN",
  title: "BRAND COMMERCIAL, FIXORA",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"THE ENTIRE PRODUCTION '
  }, {
    text: "PROCESS ",
    muted: !0
  }, {
    text: "WAS SMOOTH, PROFESSIONAL, "
  }, {
    text: "AND ENJOYABLE. EVERY "
  }, {
    text: "SCENE ",
    muted: !0
  }, {
    text: "REFLECTED ",
    muted: !0
  }, {
    text: "OUR BRAND PERFECTLY, AND "
  }, {
    text: "THE FINAL VIDEO "
  }, {
    text: "EXCEEDED EXPECTATIONS WITH ITS "
  }, {
    text: "CINEMATIC QUALITY ",
    muted: !0
  }, {
    text: 'AND ATTENTION TO DETAIL."'
  }]
}, {
  id: "t2",
  name: "ALEXANDER WRIGHT",
  title: "DOCUMENTARY FILM, AURA MEDIA",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"THE STORYTELLING WAS '
  }, {
    text: "MASTERFUL ",
    muted: !0
  }, {
    text: "AND CAPTURED THE TRUE ESSENCE OF OUR VISION. "
  }, {
    text: "EVERY FRAME "
  }, {
    text: "WAS METICULOUSLY CRAFTED WITH "
  }, {
    text: "PRECISION ",
    muted: !0
  }, {
    text: "AND PASSION. HIGHEST "
  }, {
    text: "RECOMMENDATION ",
    muted: !0
  }, {
    text: 'FOR ANY HIGH-END PRODUCTION."'
  }]
}, {
  id: "t3",
  name: "MARCUS VANCE",
  title: "MUSIC VIDEO, VELVET RECORDS",
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"AN INCREDIBLE VISUAL '
  }, {
    text: "EXPERIENCE. ",
    muted: !0
  }, {
    text: "THE LIGHTING AND EDITING BROUGHT "
  }, {
    text: "OUR MUSIC ",
    muted: !0
  }, {
    text: "TO LIFE IN WAYS WE NEVER "
  }, {
    text: "IMAGINED POSSIBLE. "
  }, {
    text: "PURE CINEMATIC "
  }, {
    text: 'GENIUS."',
    muted: !0
  }]
}, {
  id: "t4",
  name: "SOPHIA CHEN",
  title: "CORPORATE FILM, NEXUS LABS",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"WORKING WITH THIS TEAM WAS A '
  }, {
    text: "GAME CHANGER ",
    muted: !0
  }, {
    text: "FOR OUR BRAND REPOSITIONING. "
  }, {
    text: "THEY DELIVERED "
  }, {
    text: "A BREATHTAKING COMMERCIAL "
  }, {
    text: "THAT RESONATED ",
    muted: !0
  }, {
    text: 'WITH MILLIONS OF VIEWERS WORLDWIDE."'
  }]
}, {
  id: "t5",
  name: "LIAM THORNE",
  title: "EVENT COVERAGE, APEX SUMMIT",
  image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"CAPTURD EVERY '
  }, {
    text: "CRITICAL MOMENT ",
    muted: !0
  }, {
    text: "WITH ABSOLUTE PERFECTION. THE "
  }, {
    text: "ENERGY AND ATMOSPHERE "
  }, {
    text: "WERE CONVEYED FLAMELESSLY THROUGH "
  }, {
    text: "STUNNING VISUALS ",
    muted: !0
  }, {
    text: 'AND DYNAMIC SOUND DESIGN."'
  }]
}, {
  id: "t6",
  name: "OLIVER ROSS",
  title: "FASHION FILM, VERVE STUDIO",
  image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"AN EYE FOR '
  }, {
    text: "ELEGANCE ",
    muted: !0
  }, {
    text: "AND DYNAMICS. THE COLOR GRADING "
  }, {
    text: "AND COMPOSITION "
  }, {
    text: "ELEVATED OUR NEW COLLECTION TO A "
  }, {
    text: "LUXURY STANDARD ",
    muted: !0
  }, {
    text: 'THAT SET US APART IN THE INDUSTRY."'
  }]
}, {
  id: "t7",
  name: "EMMA WATSON",
  title: "CREATIVE SHORT, LUMEN CINEMA",
  image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800",
  rating: 5,
  quoteSegments: [{
    text: '"FROM SCRIPT TO '
  }, {
    text: "FINAL CUT, ",
    muted: !0
  }, {
    text: "THE ATTENTION TO EMOTIONAL DETAIL WAS "
  }, {
    text: "INSPIRING. ",
    muted: !0
  }, {
    text: "THE AUDIENCE WAS MOVED TO TEARS. "
  }, {
    text: "TRULY ARTISTIC "
  }, {
    text: 'DIRECTORIAL DIRECTION."'
  }]
}, {
  id: "t8",
  name: "DAVID MILLER",
  title: "FEATURE FILM, HORIZON PICTURES",
  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
  rating: 4,
  quoteSegments: [{
    text: '"THE QUALITY OF '
  }, {
    text: "PRODUCTION ",
    muted: !0
  }, {
    text: "RIVALS HOLLYWOOD STUDIOS. "
  }, {
    text: "UNCOMPROMISING "
  }, {
    text: "PROFESSIONALISM, SPEED, AND "
  }, {
    text: "VISUAL BRILLIANCE ",
    muted: !0
  }, {
    text: 'FROM START TO FINISH."'
  }]
}];
export default function Section08_Testimonials() {
  let e = useRef(null),
    r = framerMotion.useInView(e, {
      once: !1,
      amount: .1
    }),
    [o, x] = useState(!1),
    c = useRef([]);
  return useEffect(() => {
    let t = n.default.context(() => {
      if (!e.current) return;
      let t = l.length,
        s = () => Math.min(974, .82 * window.innerWidth),
        i = s(),
        a = i + 24,
        r = -(i + 120);
      l.forEach((e, t) => {
        let s = c.current[t];
        s && (0 === t ? n.default.set(s, {
          x: 0,
          y: 0,
          opacity: 1,
          backgroundColor: "#FFFFFF",
          zIndex: 30
        }) : 1 === t ? n.default.set(s, {
          x: a,
          y: 220,
          opacity: 1,
          backgroundColor: "rgba(255, 255, 255, 0)",
          zIndex: 20
        }) : n.default.set(s, {
          x: a + (t - 1) * 300 + 200,
          y: 220,
          opacity: 0,
          backgroundColor: "rgba(255, 255, 255, 0)",
          zIndex: 10
        }));
      });
      let o = n.default.timeline({
        scrollTrigger: {
          trigger: e.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (t - 1)}`,
          pin: !0,
          scrub: 1,
          anticipatePin: 1,
          onRefresh: () => {
            a = (i = s()) + 24, r = -(i + 120);
          }
        }
      });
      for (let e = 0; e < t - 1; e++) {
        let t = c.current[e],
          s = c.current[e + 1],
          i = c.current[e + 2];
        t && s && (o.to(t, {
          x: r,
          y: 0,
          opacity: 0,
          duration: 1,
          ease: "power2.inOut"
        }, e), o.to(s, {
          x: 0,
          y: 0,
          opacity: 1,
          backgroundColor: "#FFFFFF",
          zIndex: 30,
          duration: 1,
          ease: "power2.inOut"
        }, e), i && o.to(i, {
          x: a,
          y: 220,
          opacity: 1,
          backgroundColor: "rgba(255,255,255,0)",
          zIndex: 20,
          duration: 1,
          ease: "power2.inOut"
        }, e));
      }
    }, e);
    return () => t.revert();
  }, []), <section ref={e} id="testimonials" className="relative w-full h-screen bg-[#EAE9DE] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] py-[48px] min-[900px]:py-[64px] overflow-hidden font-['Geist',sans-serif] select-none flex flex-col justify-between">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="w-full flex flex-col justify-start items-start shrink-0 z-10">{<div className="relative w-full pb-[12px] sm:pb-[16px] md:pb-[20px] flex justify-between items-end self-stretch">{<div className="overflow-hidden">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={r ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">CLIENT REVIEWS</h2>}</div>}{<a href="#testimonials" initial={{
          opacity: 0,
          x: 40
        }} animate={r ? {
          opacity: 1,
          x: 0
        } : {
          opacity: 0,
          x: 40
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .25
        }} onMouseEnter={() => x(!0)} onMouseLeave={() => x(!1)} className="flex items-center gap-[10px] sm:gap-[14px] xl:gap-[20px] pb-[6px] sm:pb-[12px] md:pb-[16px] xl:pb-[20px] cursor-pointer group shrink-0 no-underline">{<span className="text-[#0A0A0A] text-center font-['Geist',sans-serif] text-[18px] sm:text-[22px] md:text-[26px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.5px] xl:tracking-[-0.96px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE</span>}{<div className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center overflow-hidden">{<svg className="w-full h-full text-[#EB3F18] transition-transform duration-300 transform group-hover:translate-x-1 sm:group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</div>}</a>}{<div initial={{
          scaleX: 0
        }} animate={r ? {
          scaleX: 1
        } : {
          scaleX: 0
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1],
          delay: .15
        }} style={{
          transformOrigin: "left center"
        }} className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
          y: 25,
          opacity: 0
        }} animate={r ? {
          y: 0,
          opacity: 1
        } : {
          y: 25,
          opacity: 0
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .35
        }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PROFESSIONAL VIDEOGRAPHY SERVICES FOCUSED ON CREATING CINEMATIC VISUALS THAT INSPIRE EMOTION, STRENGTHEN CONNECTIONS, AND LEAVE A LASTING IMPRESSION THROUGH EVERY FRAME.</p>}</div>}</div>}{<div className="relative w-full flex-1 flex flex-col justify-start items-start pt-[32px] min-[900px]:pt-[48px] overflow-visible">{<div className="relative w-full h-full max-w-[1600px] mx-auto">{l.map((e, s) => <div ref={e => {
          c.current[s] = e;
        }} className="absolute top-0 left-0 w-full max-w-[min(974px,85vw)] p-[16px] sm:p-[20px] flex flex-col md:flex-row items-stretch gap-[20px] md:gap-[32px] border border-black/10 transition-colors duration-300 rounded-[0px]" style={{
          willChange: "transform, opacity, background-color"
        }}>{<div className="w-full md:w-[280px] lg:w-[320px] shrink-0 self-stretch min-h-[220px] md:min-h-0 relative overflow-hidden bg-black/5">{<img src={e.image} alt={e.name} className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500" />}</div>}{<div className="flex-1 flex flex-col justify-between self-stretch w-full min-w-0">{<div className="flex justify-between items-center w-full">{<div className="flex items-center gap-[4px]">{[void 0, void 0, void 0, void 0, void 0].map((s, i) => {
                  let a = i < (e.rating ?? 5);
                  return <svg className={`w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] ${a ? "text-[#EB3F18]" : "text-[rgba(0,0,0,0.30)]"}`} fill="currentColor" viewBox="0 0 24 24">{<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />}</svg>;
                })}</div>}{<div className="w-[30px] h-[26px] sm:w-[36px] sm:h-[32px] shrink-0 text-black/20 flex items-center justify-center rotate-180">{<svg width="100%" height="100%" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M14.4 0C6.44 0 0 6.44 0 14.4V32H16V16H8C8 11.58 11.58 8 16 8V0H14.4ZM34.4 0C26.44 0 20 6.44 20 14.4V32H36V16H28C28 11.58 31.58 8 36 8V0H34.4Z" fill="currentColor" />}</svg>}</div>}</div>}{<div className="mt-[12px] w-full">{<p className="font-['Geist',sans-serif] text-[16px] sm:text-[18px] lg:text-[20px] xl:text-[22px] font-medium leading-[160%] tracking-[-0.66px] uppercase text-[#000] m-0">{e.quoteSegments.map((e, s) => <span className={e.muted ? "text-[rgba(0,0,0,0.30)] hover:text-[#EB3F18] transition-colors duration-200 cursor-pointer" : ""}>{e.text}</span>)}</p>}</div>}{<div className="mt-[40px] flex flex-col items-start gap-[4px] self-stretch">{<h4 className="text-[#0C0C0C] font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[20px] font-bold leading-none tracking-[-0.152px] uppercase m-0">{e.name}</h4>}{<p className="text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase m-0">{e.title}</p>}</div>}</div>}</div>)}</div>}</div>}</section>;
}