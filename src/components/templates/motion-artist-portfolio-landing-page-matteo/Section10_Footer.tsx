// @ts-nocheck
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
  let [u, m] = React.useState([]),
    f = React.useRef(null),
    h = React.useRef(0),
    g = React.useRef(0),
    v = React.useRef(null),
    y = React.useRef(null),
    b = React.useCallback(t => {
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
    w = React.useCallback(() => {
      f.current = null, y.current && clearTimeout(y.current), m([]);
    }, []);
  return React.useEffect(() => () => {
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