// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "post-1",
  title: "TAX PLANNING THAT SAVES YOU EVEN MORE MONEY",
  category: "[ TAX PLANNING ]",
  primaryImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
}, {
  id: "post-2",
  title: "WHY ACCURATE BOOKKEEPING REALLY MATTERS",
  category: "[ BOOKKEEPING ]",
  primaryImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
}, {
  id: "post-3",
  title: "READING YOUR FINANCIAL NUMBERS EASILY",
  category: "[ FINANCIAL INSIGHTS ]",
  primaryImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80"
}];
function Comp_R({
  text: e,
  animKey: i
}) {
  let a = e.split("");
  return <h3 className="font-big-shoulders font-bold text-[32px] sm:text-[36px] lg:text-[40px] leading-[120%] tracking-[-0.03em] text-[#1202E7] uppercase flex flex-wrap">{a.map((e, a) => <span initial={{
      opacity: 0,
      x: -8
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: .16,
      delay: .018 * a,
      ease: "easeOut"
    }} className="inline-block whitespace-pre">{" " === e ? " " : e}</span>)}</h3>;
}
function Comp_O({
  post: e,
  index: n
}) {
  let [l, c] = React.useState(!1),
    [p, d] = React.useState(0);
  return <article initial={{
    opacity: 0,
    y: 80
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: !0,
    amount: .15
  }} transition={{
    duration: .65,
    delay: .2 * n,
    ease: [.16, 1, .3, 1]
  }} onMouseEnter={() => {
    c(!0), d(e => e + 1);
  }} onMouseLeave={() => {
    c(!1);
  }} onClick={() => d(e => e + 1)} className="box-border flex flex-col justify-between p-[24px] bg-[#E7E7E7] border border-[#1101E7] w-full min-h-[466px] cursor-pointer transition-colors duration-300 select-none overflow-hidden">{<div className="w-full min-h-[96px]">{<Comp_R text={e.title} animKey={`${e.id}-${p}`} />}</div>}{<div className="flex flex-row justify-between items-end w-full h-[160px] pt-4">{<span className="font-inter-tight font-semibold text-[18px] leading-[110%] tracking-[-0.01em] uppercase text-[#1202E7]/80 self-end pb-1">{e.category}</span>}{<div className="relative w-[150px] h-[160px] overflow-hidden bg-[#D1D1D1] shrink-0">{<div className="absolute inset-0 z-0 w-full h-full">{<default src={e.primaryImage} alt={e.title} fill={!0} className="object-cover" referrerPolicy="no-referrer" sizes="150px" />}</div>}{<div initial={{
          y: "-100%"
        }} animate={{
          y: l ? "0%" : "-100%"
        }} transition={{
          duration: 1.15,
          ease: [.16, 1, .3, 1]
        }} className="absolute inset-0 z-10 w-full h-full">{<default src={e.hoverImage} alt={`${e.title} hover slider`} fill={!0} className="object-cover" referrerPolicy="no-referrer" sizes="150px" />}</div>}</div>}</div>}</article>;
}
export default function Section09_Pricing() {
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Ethan Dymas Financial Insights & Articles",
        description: "Expert financial advice, tax planning tips, and accounting strategies for business owners.",
        blogPost: l.map(e => ({
          "@type": "BlogPosting",
          headline: e.title,
          genre: e.category,
          author: {
            "@type": "Person",
            name: "Ethan Dymas"
          },
          image: e.primaryImage
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="blogs" className="w-full bg-[#E7E7E7] text-[#1202E7] flex justify-center items-start p-0" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto flex flex-col justify-between items-start pt-[84px] pb-[48px] px-4 sm:px-8 lg:px-[32px] gap-[64px] lg:gap-[96px] min-h-[811px]">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10">{<h2 className="font-big-shoulders font-semibold text-[64px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7] m-0">BLOGS & ARTICLES</h2>}{<TypingCTA text="VIEW MORE" href="#blogs" theme="blue" />}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] items-stretch">{l.map((e, i) => <Comp_O post={e} index={i} />)}</div>}</div>}</section>}</React.Fragment>;
}