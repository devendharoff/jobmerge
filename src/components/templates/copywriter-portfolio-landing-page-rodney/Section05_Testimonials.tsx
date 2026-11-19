// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "t-01",
  layout: "avatar-top",
  author: "Arif Hossain",
  role: "Founder, SaaSKit",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Outstanding copy that captured our brand voice perfectly and turned visitors into customers. Highly recommend!"'
}, {
  id: "t-02",
  layout: "avatar-bottom",
  author: "Marcus Vance",
  role: "CMO, Apex Brand",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Elevated our conversions instantly by reshaping complex product benefits into crisp, memorable narratives!"'
}, {
  id: "t-03",
  layout: "avatar-top",
  author: "David Sterling",
  role: "Head of Growth, Bento",
  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Exceptional precision and strategic insight that transformed our cold email campaigns into revenue engines."'
}, {
  id: "t-04",
  layout: "avatar-bottom",
  author: "Elena Rostova",
  role: "Product Lead, Craftly",
  avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Brilliant storytelling craft that immediately resonated with our audience and multiplied qualified leads."'
}, {
  id: "t-05",
  layout: "avatar-top",
  author: "Julian Chen",
  role: "Founder, CloudFlow",
  avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Sharp, persuasive writing delivered ahead of schedule. Our landing page engagement surged remarkably fast!"'
}, {
  id: "t-06",
  layout: "avatar-bottom",
  author: "Sophia Morales",
  role: "Design Director, Studio",
  avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Masterful execution of brand positioning. The words felt authentic, high-impact, and undeniably powerful."'
}, {
  id: "t-07",
  layout: "avatar-top",
  author: "Nathan Ray",
  role: "VP Marketing, Nexa",
  avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"A game-changer for our SaaS launch. Clear messaging that drove massive click-through rates effortlessly!"'
}, {
  id: "t-08",
  layout: "social-proof-stat",
  author: "Community",
  role: "Global Clients",
  avatar: "",
  rating: 4.9,
  quote: "I’ve completed 6.8k+ copywriting projects that deliver real results."
}];
export default function Section05_Testimonials() {
  let [e, d] = React.useState(l),
    [c, x] = React.useState("t-03"),
    [p, m] = React.useState(!1),
    [u, f] = React.useState(null),
    h = e => {
      f(e);
    },
    g = e => {
      e.preventDefault();
    },
    w = e => {
      u && u !== e && (d(t => {
        let i = t.findIndex(e => e.id === u),
          s = t.findIndex(t => t.id === e);
        if (-1 === i || -1 === s) return t;
        let a = [...t],
          [r] = a.splice(i, 1);
        return a.splice(s, 0, r), a;
      }), f(null));
    },
    b = e.slice(0, 4),
    y = e.slice(4),
    v = ({
      size: e = 20
    }) => <svg width={e} height={e} viewBox="0 0 24 24" fill="#FF7723" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">{<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />}</svg>,
    j = () => <div className="flex items-center gap-[6px]">{[0, 1, 2, 3, 4].map(e => <Comp_V size={18} />)}</div>,
    C = (e, i) => <div className={`flex flex-row items-center px-6 sm:px-8 py-5 gap-6 w-full h-[96px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{<div className="relative w-[56px] h-[56px] rounded-[6px] overflow-hidden bg-[#161F1C] flex-shrink-0 border border-[#161F1C]/15">{<default src={e.avatar} alt={e.author} fill={!0} sizes="56px" className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col justify-center items-start gap-[2px]">{<span className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">{e.author}</span>}{<span className="font-inter-tight font-normal text-[15px] sm:text-[16px] leading-[130%] tracking-[-0.01em] text-[#161F1C]/80">{e.role}</span>}</div>}</div>,
    F = (e, i, s) => {
      let a = () => <div className="flex flex-row items-center gap-[10px]">{<span className="font-oswald font-medium text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">{e.rating.toFixed(1)}</span>}{<Comp_J />}</div>,
        r = () => <p className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C] w-full text-left">{<span className="inline-block w-[3.5rem]" aria-hidden="true" />}{e.quote}</p>;
      return <div className={`flex flex-col justify-between items-start p-6 sm:p-8 w-full h-[361px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{"top" === s ? <React.Fragment>{<Comp_A />}{<Comp_R />}</React.Fragment> : <React.Fragment>{<Comp_R />}{<Comp_A />}</React.Fragment>}</div>;
    },
    N = (e, i) => {
      let r = c === e.id,
        n = i % 4 % 2 * .12,
        o = i % 4 < 2 ? -80 : 80;
      return "social-proof-stat" === e.layout ? <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col justify-between items-start p-6 sm:p-8 w-full h-[462px] rounded-[12px] cursor-pointer transition-all duration-300 ${r ? "bg-[#BAEB7E]" : "bg-[#F2F9DA]"} ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{<div className="flex flex-row items-center gap-6 sm:gap-10 md:gap-12 w-full">{<div className="flex flex-row items-baseline gap-1">{<span className="font-oswald font-medium text-[56px] sm:text-[64px] leading-[104%] tracking-[-0.04em] text-[#161F1C]">4.9</span>}{<span className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">/5</span>}</div>}{<p className="font-inter-tight font-medium text-[15px] sm:text-[16px] leading-[130%] tracking-[-0.01em] text-[#161F1C]/80 flex-1">I’ve completed 6.8k+ copywriting projects that deliver real results.</p>}</div>}{<div className="flex flex-col items-start gap-6 w-full mt-auto">{<div className="flex flex-row items-center gap-3 w-full">{<div className="flex items-center">{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden border-2 border-[#161F1C] z-30">{<default src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="client" fill={!0} className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden border-2 border-[#161F1C] -ml-4 z-20">{<default src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="client" fill={!0} className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#BAEB7E] border-2 border-[#161F1C] flex items-center justify-center -ml-4 z-10 font-oswald font-medium text-[18px] sm:text-[20px] leading-none text-[#161F1C]">5k+</div>}</div>}{<div className="flex flex-col items-start gap-1">{<div className="flex items-center gap-[4px]">{[0, 1, 2, 3, 4].map(e => <Comp_V size={16} />)}</div>}{<span className="font-inter-tight font-semibold text-[14px] sm:text-[16px] leading-[120%] tracking-[-0.02em] text-[#161F1C]">Trusted by clients worldwide</span>}</div>}</div>}{<button type="button" onClick={() => m(!0)} className="flex flex-row justify-between items-center w-full px-4 py-4 sm:py-[18px] bg-[#BAEB7E] border border-[#161F1C] rounded-[6px] hover:bg-[#aee668] transition-colors cursor-pointer group">{<span className="font-oswald font-medium text-[18px] sm:text-[20px] leading-none tracking-[-0.04em] text-[#161F1C]">Leave a review</span>}{<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">{<path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="#161F1C" strokeWidth="2.2" strokeLinecap="square" />}</svg>}</button>}</div>}</div> : "avatar-top" === e.layout ? <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col items-start gap-[5px] w-full h-[462px] cursor-pointer ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{C(e, r)}{F(e, r, "top")}</div> : <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col items-start gap-[5px] w-full h-[462px] cursor-pointer ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{F(e, r, "bottom")}{C(e, r)}</div>;
    };
  return <section id="testimonials-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="testimonials-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px]">{<div id="testimonials-frame-226" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[530px]">{<span id="testimonials-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">Testimonials</span>}{<h2 id="testimonials-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">Honest feedback from valued people</h2>}</div>}{<div id="testimonials-frame-227" className="flex flex-col justify-between items-start pt-2 lg:pt-[10px] gap-[20px] sm:gap-[28px] md:gap-[32px] w-full max-w-[502px]">{<p id="testimonials-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">See what satisfied clients say about my copywriting, attention to detail, and seamless collaboration.</p>}{<a id="btn-testimonials-cta" href="mailto:rodney@moorecopy.com?subject=Project%20Inquiry%20from%20Testimonials" className="group flex flex-row justify-between items-center w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] cursor-pointer hover:opacity-80 transition-opacity">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">Leat’s write</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</a>}</div>}</div>}{<div id="testimonials-grid-container" className="flex flex-col items-start w-full gap-[5px]">{<div id="testimonials-row-1" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[5px] w-full items-stretch">{b.map((e, t) => N(e, t))}</div>}{<div id="testimonials-row-2" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[5px] w-full items-stretch">{y.map((e, t) => N(e, t + 4))}</div>}</div>}{<AnimatePresence>{p && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">{<div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => m(!1)} className="fixed inset-0 bg-[#161F1C]/80 backdrop-blur-md" />}{<div initial={{
          opacity: 0,
          scale: .95,
          y: 20
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: .95,
          y: 20
        }} transition={{
          duration: .35,
          ease: [.22, 1, .36, 1]
        }} className="relative w-full max-w-lg bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[16px] p-6 sm:p-8 shadow-2xl z-10 overflow-hidden">{<div className="flex items-start justify-between pb-4 border-b border-[#161F1C]/15">{<div>{<span className="text-xs uppercase font-oswald tracking-widest text-[#161F1C]/60">Client Feedback</span>}{<h3 className="font-oswald font-medium text-3xl text-[#161F1C] mt-1">Leave a Review</h3>}</div>}{<button type="button" onClick={() => m(!1)} className="p-2 rounded-md border border-[#161F1C]/20 hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer">{<X className="w-5 h-5" />}</button>}</div>}{<div className="py-6 space-y-4 font-inter-tight">{<p className="text-sm text-[#161F1C]/80">Thank you for working together! Share your experience or feedback to help elevate upcoming projects.</p>}{<div className="flex items-center gap-1 py-2">{[1, 2, 3, 4, 5].map(e => <button type="button" className="p-1 text-[#FF7723] hover:scale-110 transition-transform cursor-pointer">{<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">{<path d="M10 1L12.7 6.8L19 7.6L14.3 12L15.6 18.2L10 15.1L4.4 18.2L5.7 12L1 7.6L7.3 6.8L10 1Z" />}</svg>}</button>)}</div>}</div>}{<div className="pt-4 border-t border-[#161F1C]/15 flex items-center justify-between">{<button type="button" onClick={() => m(!1)} className="px-4 py-2 font-oswald text-xs uppercase tracking-wider text-[#161F1C]/70">Cancel</button>}{<a href="mailto:rodney@moorecopy.com?subject=Client%20Review%20Submission" className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded font-medium hover:bg-[#a8df63] transition-colors">Submit Review{<ExternalLink className="w-3.5 h-3.5" />}</a>}</div>}</div>}</div>}</AnimatePresence>}</section>;
}