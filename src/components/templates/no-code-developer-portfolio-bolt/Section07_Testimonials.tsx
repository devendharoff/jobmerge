// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let d = [{
    logo: "https://cdn.simpleicons.org/webflow/ffffff",
    text: "I was really impressed by how smooth and scalable the entire system felt. Each workflow, automation, and interaction was crafted with precision.",
    name: "EUGENIY YAROVOY",
    title: "FOUNDER, JIRO BUILD",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/framer/ffffff",
    text: "I was quite impressed by how smooth and scalable the entire system felt. Every workflow, automation, and interaction was built with precision.",
    name: "DANIEL REYES",
    title: "CEO, WEGEMS AGENCY",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/zapier/ffffff",
    text: "I was impressed by the seamless and scalable quality of the entire system. Every workflow, automation, and interaction was built with precision.",
    name: "ALEX CHEN",
    title: "PRODUCT LEAD, ZAPIER",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 4
  }, {
    logo: "https://cdn.simpleicons.org/airtable/ffffff",
    text: "I thoroughly impressed by the smooth and scalable nature of the entire system. Every workflow, automation, and interaction was created with precision.",
    name: "SARAH MILLER",
    title: "OPS COORDINATOR",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/notion/ffffff",
    text: "The efficiency and design of the automation system exceeded our expectations. Truly a game changer for our internal operations.",
    name: "MARCUS DUPUIS",
    title: "CHIEF OF STAFF",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/slack/ffffff",
    text: "Incredible attention to detail in the workflow logic. It has saved our team countless hours every single week.",
    name: "ELENA ROSSI",
    title: "VP OF GROWTH",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 4
  }, {
    logo: "https://cdn.simpleicons.org/hubspot/ffffff",
    text: "The best no-code automation specialist I have worked with. High-quality output and very communicative process.",
    name: "THOMAS WRIGHT",
    title: "MARKETING DIRECTOR",
    avatar: "https://images.unsplash.com/flagged/photo-1570612861542-284f4c12e75f?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/stripe/ffffff",
    text: "Solid engineering for a no-code backend. Everything was built with long-term maintenance and growth in mind.",
    name: "JAMES FOSTER",
    title: "CTO, FINTECH STARTUP",
    avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }, {
    logo: "https://cdn.simpleicons.org/linear/ffffff",
    text: "Outstanding results. The automation layer works flawlessly and handles all our edge cases perfectly.",
    name: "OLIVIA KIM",
    title: "ENGINEERING MANAGER",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&auto=format&fit=crop",
    rating: 5
  }],
  p = [d[0], d[3], d[6]],
  m = [d[1], d[4], d[7]],
  f = [d[2], d[5], d[8]],
  h = ({
    item: e
  }) => <div className="flex flex-col items-start bg-[#0A0A0A] p-[32px] w-full max-w-[420px] rounded-[4px] shadow-lg shrink-0">{<div className="flex flex-row items-center justify-between w-full mb-[40px]">{<div className="h-[24px] relative w-[100px]">{<img src={e.logo} alt="Company Logo" className="absolute inset-0 w-full h-full object-contain object-left" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-row items-center gap-[5px]">{[void 0, void 0, void 0, void 0, void 0].map((s, l) => <Star size={18} fill={l < e.rating ? "#FF4D00" : "transparent"} color={l < e.rating ? "#FF4D00" : "#FFFFFF26"} />)}</div>}</div>}{<p className="text-[#FFF] font-inter text-[18px] font-medium leading-[28px] mb-[40px]">{e.text}</p>}{<div className="w-full h-[1px] bg-[#FFFFFF26] mb-[40px]" />}{<div className="flex flex-row items-center gap-[20px]">{<div className="w-[56px] h-[56px] relative rounded-full overflow-hidden shrink-0 bg-neutral-800">{<img src={e.avatar} alt={e.name} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col items-start">{<h4 className="text-[#FFF] font-inter text-[20px] font-medium leading-[30px] uppercase">{e.name}</h4>}{<span className="text-[#FFF] font-inter text-[16px] font-normal leading-[24px] tracking-[-0.3px] uppercase opacity-60">{e.title}</span>}</div>}</div>}</div>;

export default function DefaultSection() { return null; }
