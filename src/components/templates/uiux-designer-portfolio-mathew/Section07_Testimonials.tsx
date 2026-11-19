// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return clsx(clsx(e));
}
let d = [{
    id: "testi-1",
    name: "Sammi Sinno",
    title: "CEO, Telus",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "The UI/UX quality exceeded our expectations. From wireframes to the final interface, everything felt intuitive, professional, and user-focused. Communicate was smooth and the entire process was highly organized and seamless throughout.",
    company: "telus",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-2",
    name: "Marcus Vance",
    title: "Creative Director, Stripe",
    ratingValue: "4.0",
    activeStarsCount: 4,
    testimonialText: "Working with Mathew was a transformative experience for our digital product. His attention to precise spacing, refined typography, and sleek transitions brought our vision to life. The team's productivity increased after adopting his layouts.",
    company: "stripe",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-3",
    name: "Elena Rostova",
    title: "Product Head, Nike",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "Matthew delivers absolute craftsmanship. Every pixel has a purpose, and the visual hierarchy is pristine. He has a unique talent for blending minimalist aesthetics with high performance. We look forward to partnering on future brand sprints.",
    company: "nike",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-4",
    name: "David Chen",
    title: "VP of Engineering, Google",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "He possesses a rare combination of pure visual taste and clean, modular frontend engineering capability. The interactive elements are exceptionally polished, fast, responsive, and easy to maintain. Truly outstanding design craftsmanship.",
    company: "google",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-5",
    name: "Sarah Jenkins",
    title: "Design Partner, Meta",
    ratingValue: "4.0",
    activeStarsCount: 4,
    testimonialText: "The layout consistency, micro-animations, and typographic pairing are world-class. He took complex dashboard parameters and streamlined them into a simplified, highly engaging workspace module. Our user metrics grew substantially post-launch.",
    company: "meta",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-6",
    name: "Amara Okoro",
    title: "Lead Curator, Vellum",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "An incredibly detailed and comprehensive design toolkit. The execution of the motion mechanics in section transitions is incredibly sleek, keeping users completely engaged. He holds a standard of excellence that is rare nowadays.",
    company: "vellum",
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80"
  }],
  m = d.slice(0, 3),
  p = d.slice(3, 6);
function Comp_F({
  company: e,
  isActive: s
}) {
  let i = s ? "#EFEFEF" : "#0B0B0D";
  switch (e.toLowerCase()) {
    case "telus":
      return <svg width="120" height="32" viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M5 25C12 25 18 18 15 10C12 4 4 10 8 18C10 22 15 20 18 15" stroke={i} strokeWidth="1.6" strokeLinecap="round" opacity={s ? .95 : .7} />}{<text x="26" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="15" letterSpacing="2" fill={i}>TELUS</text>}</svg>;
    case "stripe":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="22" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="18" fontStyle="italic" letterSpacing="-0.5" fill={i}>stripe</text>}</svg>;
    case "nike":
      return <svg width="70" height="32" viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M5 14C10 14 18 18 35 11C45 7 50 6 54 6C42 12 18 24 5 14Z" fill={i} />}</svg>;
    case "google":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="16" letterSpacing="-0.5" fill={i}>Google</text>}</svg>;
    case "meta":
      return <svg width="90" height="32" viewBox="0 0 90 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M12 16C12 11 16 8 20 8C24 8 26 12 28 16C30 20 32 24 36 24C40 24 44 21 44 16C44 11 40 8 36 8C32 8 30 12 28 16C26 20 24 24 20 24C16 24 12 21 12 16Z" stroke={i} strokeWidth="2.5" fill="none" />}{<text x="50" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="14" fill={i}>Meta</text>}</svg>;
    case "vellum":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="21" fontFamily="Courier New, monospace" fontWeight="bold" fontSize="16" letterSpacing="1" fill={i}>VELLUM</text>}</svg>;
    default:
      return null;
  }
}
function Comp_H({
  fillColor: e,
  className: s
}) {
  return <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={s}>{<path d="M1 20.7264C1 18.8731 1.30465 17.1086 1.91396 15.433C2.52327 13.732 3.3103 12.158 4.27504 10.7109C5.23977 9.23836 6.30607 7.9055 7.47391 6.71227C8.66714 5.51904 9.82229 4.50353 10.9394 3.66573C12.0818 2.80254 13.1227 2.14245 14.0621 1.68547C15.0268 1.22849 15.7757 1 16.3089 1C16.6643 1 16.842 1.12694 16.842 1.38082C16.842 1.73625 16.512 2.15515 15.8519 2.63752C15.2172 3.0945 14.4556 3.7165 13.567 4.50353C13.0339 4.96051 12.5007 5.49365 11.9676 6.10296C11.4344 6.68688 10.9647 7.32158 10.5585 8.00705C10.1523 8.69252 9.82229 9.42877 9.56841 10.2158C9.31453 10.9774 9.18759 11.7518 9.18759 12.5388C9.18759 13.6305 9.41608 14.5952 9.87306 15.433C10.3554 16.2708 10.8759 17.0959 11.4344 17.9083C12.0183 18.6953 12.5388 19.5078 12.9958 20.3456C13.4781 21.1834 13.7193 22.1481 13.7193 23.2398C13.7193 25.1946 13.1608 26.6925 12.0437 27.7334C10.952 28.7743 9.54302 29.2948 7.81664 29.2948C6.90268 29.2948 6.03949 29.1551 5.22708 28.8759C4.41467 28.5966 3.69111 28.1269 3.05642 27.4669C2.42172 26.7814 1.91396 25.8928 1.53315 24.8011C1.17772 23.7094 1 22.3512 1 20.7264ZM16.842 18.6319C16.842 17.1594 17.0197 15.7757 17.3752 14.481C17.7306 13.1862 18.1876 11.9929 18.7461 10.9013C19.3047 9.80959 19.9267 8.84485 20.6121 8.00705C21.323 7.14386 22.0085 6.42031 22.6685 5.83639C23.3286 5.22708 23.9379 4.7701 24.4965 4.46544C25.0804 4.1354 25.5247 3.97038 25.8293 3.97038C26.1848 3.97038 26.3625 4.1481 26.3625 4.50353C26.3625 4.80818 26.1721 5.16361 25.7913 5.56982C25.4358 5.97602 25.0296 6.45839 24.5726 7.01692C24.1157 7.55007 23.6968 8.19746 23.3159 8.9591C22.9605 9.69534 22.7828 10.5585 22.7828 11.5487C22.7828 12.5642 23.0494 13.4147 23.5825 14.1001C24.141 14.7856 24.7377 15.4457 25.3724 16.0804C26.0324 16.6897 26.6291 17.3371 27.1622 18.0226C27.7207 18.708 28 19.5585 28 20.574C28 21.158 27.8858 21.7546 27.6573 22.3639C27.4542 22.9478 27.1368 23.481 26.7052 23.9633C26.299 24.4457 25.7786 24.8392 25.1439 25.1439C24.5346 25.4231 23.8237 25.5628 23.0113 25.5628C22.0465 25.5628 21.1834 25.385 20.4217 25.0296C19.6601 24.6742 19.0127 24.1918 18.4795 23.5825C17.9464 22.9732 17.5402 22.2496 17.2609 21.4118C16.9817 20.5487 16.842 19.622 16.842 18.6319Z" fill={e} />}</svg>;
}
function Comp_U({
  card: e,
  isHovered: s,
  onHover: i,
  onLeave: n
}) {
  return <div id={`card-${e.id}`} onMouseEnter={i} onMouseLeave={n} className={Comp_C("testimonial-card select-none flex flex-col cursor-pointer transition-all duration-300 transform-gpu", "w-[305px] sm:w-[480px] md:w-[600px] lg:w-[644px] p-5 sm:p-6 md:p-8 flex-shrink-0 outline-none select-none", s ? "bg-[#0B0B0D] border-[1px] border-[#0B0B0D] text-[#EFEFEF]" : "bg-[#FFF] border-[1px] border-[#0B0B0D]/10 text-[#0B0B0D]")} style={{
    boxShadow: s ? "0 20px 40px rgba(11,11,13,0.15)" : "none"
  }}>{<div className="flex justify-between items-center w-full">{<Comp_H fillColor={s ? "rgba(239, 239, 239, 0.80)" : "#D9D9D9"} className="w-5 h-5 sm:w-6 sm:h-6 md:w-[30px] md:h-[30px] transition-all duration-300" />}{<div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">{<span className="font-bold text-[16px] sm:text-[20px] md:text-[24px] leading-none tracking-tight transition-colors duration-300" style={{
          fontFamily: "Montserrat, sans-serif"
        }}>{e.ratingValue}</span>}{<div className="flex items-center gap-0.5 sm:gap-1 bh-stars">{(() => {
            let i = [];
            for (let n = 1; n <= 5; n++) {
              let a = "#F3C730";
              n > e.activeStarsCount && (a = s ? "#727273" : "#D9D9D9"), i.push(<Star fill={a} stroke={a} className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] md:w-5 md:h-5 transition-colors duration-300" />);
            }
            return i;
          })()}</div>}</div>}</div>}{<p className={Comp_C("w-full text-left font-normal leading-[140%] tracking-tight self-stretch text-ellipsis overflow-hidden mt-[24px] transition-colors duration-300", "text-[15px] sm:text-[16px] md:text-[20px] lg:text-[22px]", s ? "text-[#EFEFEF]" : "text-[#0B0B0D]")} style={{
      fontFamily: "Syne, sans-serif",
      display: "-webkit-box",
      WebkitLineClamp: "5",
      WebkitBoxOrient: "vertical"
    }}>“{e.testimonialText}”</p>}{<div className={Comp_C("h-[1px] w-full mt-[48px] transition-colors duration-300")} style={{
      backgroundColor: s ? "rgba(239, 239, 239, 0.15)" : "rgba(11, 11, 13, 0.10)"
    }} />}{<div className="flex justify-between items-center w-full py-1 mt-[24px]">{<div className="flex items-center gap-3 sm:gap-4">{<div className="w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] md:w-[60px] md:h-[60px] overflow-hidden flex-shrink-0 bg-neutral-200">{<img src={e.avatarUrl} alt={e.name} className={Comp_C("w-full h-full object-cover transition-all duration-500", s ? "grayscale-0 scale-105" : "grayscale contrast-[1.05]")} referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col gap-0.5 sm:gap-1 items-start">{<span className="font-semibold text-[13px] sm:text-[15px] md:text-[18px] leading-tight transition-colors duration-300" style={{
            fontFamily: "Montserrat, sans-serif"
          }}>{e.name}</span>}{<span className={Comp_C("text-[11px] sm:text-[12px] md:text-[14px] font-normal leading-tight transition-all duration-300", s ? "text-[#EFEFEF]/80" : "text-[#0B0B0D]/80")} style={{
            fontFamily: "Montserrat, sans-serif"
          }}>{e.title}</span>}</div>}</div>}{<div className="hidden sm:flex items-center ml-4">{<Comp_F company={e.company} isActive={s} />}</div>}</div>}</div>;
}

export default Comp_U;
