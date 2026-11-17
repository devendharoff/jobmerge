## Add Template: No Code Developer Portfolio Bolt

### File 1 of 11: /components/templates/no-code-developer-portfolio-bolt/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_F(...e) {
  return (0, m.twMerge)((0, p.clsx)(e));
}
function Comp_H({
  isMobile: e = !1
}) {
  let [l, i] = useState(""),
    [a, n] = useState(!1);
  return (useEffect(() => {
    n(!0);
    let e = () => {
      let e = new Date(),
        t = String(e.getHours()).padStart(2, "0"),
        s = String(e.getMinutes()).padStart(2, "0"),
        l = String(e.getSeconds()).padStart(2, "0");
      i(`${t}:${s}:${l}`);
    };
    e();
    let t = setInterval(e, 1e3);
    return () => clearInterval(t);
  }, []), a) ? <div className={Comp_F("flex flex-col items-start font-inter tracking-[0.1em] text-white", e ? "items-end" : "")}>{<div className={Comp_F("border border-white/20 bg-white/5 px-3 py-1.5 mb-1 font-mono", e ? "text-lg px-4 py-2" : "text-sm")}>{l || "00:00:00"}</div>}{!e && <div className="flex flex-col text-[9px] font-medium leading-tight opacity-50 uppercase">{<span>EST</span>}{<span>ONLINE</span>}</div>}</div> : <div className="h-[40px] w-[100px]" />;
}
function Comp_G({
  icon: e,
  title: s,
  links: l
}) {
  return <div className="flex flex-col gap-3">{<div className="flex items-center gap-2 mb-1">{<img src={e} alt="" width={16} height={16} className="w-4 h-4 opacity-100" referrerPolicy="no-referrer" />}{<span className="font-bebas tracking-wider text-[18px] text-white uppercase">{s}</span>}</div>}{<div className="flex flex-col gap-1.5 items-start">{l.map((e, s) => <button className="group relative text-white/80 hover:text-white text-[13px] font-inter transition-all duration-300">{e}{<span className="absolute -bottom-0.5 left-0 w-full h-[1px] bg-white/50 transition-all duration-300 group-hover:bg-[#ff3d00] group-hover:h-[1.5px]" />}</button>)}</div>}</div>;
}
```

### File 2 of 11: /components/templates/no-code-developer-portfolio-bolt/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_O(...e) {
  return (0, r.twMerge)((0, n.clsx)(e));
}
let c = [{
    image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/man%20image.png",
    label: "No-Code First",
    text: "I build scalable no-code systems and smart automations that help startups move faster & grow smarter.",
    number: "01"
  }, {
    image: "https://images.unsplash.com/photo-1542641728-6ca359b085f4?q=80&w=1000&auto=format&fit=crop",
    label: "Digital Strategy",
    text: "Transforming complex business requirements into elegant digital solutions that scale with your growth.",
    number: "02"
  }, {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    label: "Future Proof",
    text: "Providing the technical foundation that ensures your business stays ahead of the curve in an AI-driven world.",
    number: "03"
  }],
  x = ({
    card: e,
    index: n,
    scrollYProgress: r
  }) => {
    let [Comp_O, x] = s.default.useState(!1);
    s.default.useEffect(() => {
      x(!0);
    }, []);
    let d = n / c.length,
      p = Comp_O && window.innerWidth >= 1024,
      m = (0, i.useScroll)().scrollYProgress,
      f = r || m,
      h = (0, a.useTransform)(f, 0 === n ? [0, 1] : [Math.max(0, d - .15), Math.min(1, d), 1], 0 === n ? [0, 0] : [1e3 * !!p, 0, 0]),
      g = (0, a.useTransform)(f, 0 === n ? [0, 1] : [Math.max(0, d - .15), Math.min(1, d), 1], 0 === n ? [1, 1] : [0, 1, 1]);
    return <div style={{
      x: p ? h : 0,
      opacity: p ? g : 1,
      zIndex: n + 10
    }} className="relative lg:absolute right-0 top-0 w-full lg:w-[868px] h-[500px] bg-[#141414] p-8 lg:px-[44px] lg:py-[40px] flex flex-col items-start overflow-hidden group flex-shrink-0">{<div className="absolute inset-0 opacity-[0.05] pointer-events-none z-0" style={{
        background: "repeating-linear-gradient(45deg, #FFF 0, #FFF 1px, transparent 1px, transparent 12px)"
      }} />}{<span className="absolute right-[-10px] bottom-[-60px] lg:right-[-20px] lg:bottom-[-100px] text-[#F72E0F] font-cousine text-[200px] lg:text-[456px] font-bold leading-none tracking-[-10px] lg:tracking-[-34.41px] select-none z-[1] opacity-90">{e.number}</span>}{<div className="relative z-10 w-full h-full flex flex-col justify-between">{<div className="w-full flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-4">{<div className="relative w-full lg:w-auto">{<div className="w-[280px] lg:w-[313px] h-[180px] lg:h-[188px] rounded-[100px] overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10">{<img src={e.image} alt={e.label} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="absolute top-1/2 -right-4 -translate-y-1/2 select-none">{<img src="https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/star%20element%20bolt.svg" alt="logo" width={40} height={40} className="w-[36px] lg:w-[48px] h-auto grayscale brightness-200 invert" referrerPolicy="no-referrer" />}</div>}</div>}{<div className="text-left lg:text-right mt-2 lg:mt-0">{<h3 className="font-bebas text-[32px] lg:text-[38px] font-normal leading-none tracking-tight text-[#F72E0F] uppercase">{e.label}</h3>}</div>}</div>}{<div className="w-full mt-auto max-w-[480px]">{<p className="font-inter text-[20px] lg:text-[26px] font-normal lg:font-medium leading-tight lg:leading-[34px] tracking-tight text-[#E6E6E6]">{e.text}</p>}</div>}</div>}</div>;
  },
  d = () => {
    let [e, i] = s.default.useState(!1),
      a = ["NO-CODE", "AUTOMATE REPETITIVE WORK", "SCALABLE DIGITAL SYSTEMS", "BUILT TO GROW WITH YOUR BUSINESS"];
    return <div className="relative w-full overflow-hidden whitespace-nowrap py-4" onMouseEnter={() => i(!0)} onMouseLeave={() => i(!1)}>{<div animate={e ? {
        x: 0
      } : {
        x: [0, -1e3]
      }} transition={{
        duration: 20,
        repeat: 1 / 0,
        ease: "linear"
      }} className="inline-flex items-center gap-12">{[void 0, void 0, void 0, void 0].map((l, i) => <div className="flex items-center gap-12">{a.map((l, i) => <React.Fragment>{<span className={Comp_O("font-bebas text-[48px] font-normal leading-[44px] tracking-[-0.48px] uppercase transition-colors duration-300", e ? "text-[#141414]" : "text-[#F72E0F]")}>{l}</span>}{<div className="relative w-[42px] h-[40px] flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/star%20element%20bolt.svg" alt="separator" className={Comp_O("absolute inset-0 w-full h-full transition-all duration-300", e ? "brightness-0" : "")} referrerPolicy="no-referrer" />}</div>}</React.Fragment>)}</div>)}</div>}</div>;
  };
```

### File 3 of 11: /components/templates/no-code-developer-portfolio-bolt/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_O(...e) {
  return (0, r.twMerge)((0, n.clsx)(e));
}
let c = [{
  number: "01.",
  category: "DEVELOPMENT",
  title: "NO-CODE SYSTEM DEVELOPMENT",
  description: "Custom no-code solutions tailored to streamline your business operations.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/service-image-01.png"
}, {
  number: "02.",
  category: "AUTOMATION",
  title: "AUTOMATION & WORKFLOW DESIGN",
  description: "Smart automations that save time, reduce manual work, and boost productivity.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/service-image-02.png"
}, {
  number: "03.",
  category: "SCALABLE",
  title: "INTEGRATION & API SOLUTIONS",
  description: "Seamless integrations that connect your tools, automate processes, and drive growth.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/service-image-03.png"
}, {
  number: "04.",
  category: "PRODUCT DESIGN",
  title: "NO-CODE PRODUCT DESIGN",
  description: "Modern digital experiences designed for usability, scalability, and growth.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/service-image-04.png"
}];
```

### File 4 of 11: /components/templates/no-code-developer-portfolio-bolt/Section04_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_N(...e) {
  return (0, a.twMerge)((0, i.clsx)(e));
}
let r = [{
  id: "01",
  number: "{ 01. }",
  type: "AI Automation",
  date: "May 2026",
  titlePart1: "AI WORKFLOWS &",
  titlePart2: "SMART OPERATIONS",
  description: "An AI-focused workflow platform designed to automate operations, improve efficiency, and scale faster.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-01.png",
  color: "#F72E0F"
}, {
  id: "02",
  number: "{ 02. }",
  type: "No-Code Platform",
  date: "Apr 2026",
  titlePart1: "AUTOMATION",
  titlePart2: "WORKFLOW SYSTEM",
  description: "A scalable no-code automation system built to streamline operations, manage workflows, and improve efficiency.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-02.png",
  color: "#F72E0F"
}, {
  id: "03",
  number: "{ 03. }",
  type: "Chat Platform",
  date: "Mar 2026",
  titlePart1: "AUTOMATE CUSTOMER",
  titlePart2: "SUPPORT AND BUSINESS",
  description: "An AI-powered customer automation platform designed to streamline support and improve response speed.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-03.png",
  color: "#F72E0F"
}, {
  id: "04",
  number: "{ 04. }",
  type: "Website Builder",
  date: "May 2026",
  titlePart1: "AI WEBSITE",
  titlePart2: "GENERATION SYSTEM",
  description: "A modern AI website generation platform focused on automation, speed, and scalable experiences.",
  image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-04.png",
  color: "#F72E0F"
}];
```

### File 5 of 11: /components/templates/no-code-developer-portfolio-bolt/Section05_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = [{
    name: "Webflow",
    sub: "Scalable Web Experiences",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-01.svg"
  }, {
    name: "Framer",
    sub: "Modern UI Development",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-02.svg"
  }, {
    name: "OpenAI",
    sub: "AI Workflow Systems",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-03.svg"
  }, {
    name: "Airtable",
    sub: "Database & Operations",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-04.svg"
  }, {
    name: "Figma",
    sub: "Interface Systems",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-05.svg"
  }, {
    name: "Supabase",
    sub: "Backend & Database",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-06.svg"
  }],
  n = [{
    company: "Jiro Build",
    description: "Vibe-Code Design Library",
    year: "{ 2025 - Present }",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-07.svg"
  }, {
    company: "Noonfi",
    description: "Design Agency",
    year: "{ 2022 - 2025 }",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-08.svg"
  }, {
    company: "Yscale Studio",
    description: "Design Agency",
    year: "{ 2018 - 2022 }",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-09.svg"
  }, {
    company: "Wegems Agency",
    description: "No-Code Builder",
    year: "{ 2012 - 2018 }",
    logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/skill-logo-10.svg"
  }];
```

### File 6 of 11: /components/templates/no-code-developer-portfolio-bolt/Section06_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_A(...e) {
  return (0, i.twMerge)((0, l.clsx)(e));
}
let n = [{
  number: "01.",
  title: "DISCOVERY",
  description: "Understanding your business goals, current workflow structure, and identifying automation opportunities that improve efficiency and scalability.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2001.svg"
}, {
  number: "02.",
  title: "STRATEGY",
  description: "Planning scalable workflows, system architecture, and automation logic tailored to your business operations.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2002.svg"
}, {
  number: "03.",
  title: "WIREFRAMING",
  description: "Designing modern digital experiences with clean interfaces, smooth usability, and user-focused layouts built for clarity and performance.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2003.svg"
}, {
  number: "04.",
  title: "NO-CODE DEVELOPMENT",
  description: "Developing scalable digital systems using modern no-code tools, fast integrations, and flexible workflow-driven solutions.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2004.svg"
}, {
  number: "05.",
  title: "AUTOMATION SETUP",
  description: "Connecting APIs, automations, and AI-powered workflows to streamline repetitive tasks and improve operational efficiency.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2005.svg"
}, {
  number: "06.",
  title: "LAUNCH & SCALE",
  description: "Testing, refining, and optimizing the entire system to ensure long-term scalability, performance, and seamless business growth.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2006.svg"
}];
function Comp_R({
  step: e,
  index: s,
  isVisible: l,
  scrollProgress: i
}) {
  let o = .85 / n.length,
    c = .15 + s * o,
    x = c + o,
    d = c + .3 * o,
    p = x - .3 * o,
    m = 1,
    f = 0,
    h = 1;
  if (i < c) m = 0, f = 200, h = .9;else if (i < d) {
    let e = (i - c) / (d - c);
    m = e, f = 200 * (1 - e), h = .9 + .1 * e;
  } else if (i < p) m = 1, f = 0, h = 1;else if (i < x) {
    let e = (i - p) / (x - p);
    m = 1 - e, f = -200 * e, h = 1 - .1 * e;
  } else m = 0, f = -200, h = .9;
  return <div style={{
    opacity: i > .15 ? m : +!!l,
    transform: i > .15 ? `translateY(${f}px) scale(${h})` : `translateY(${60 * !l}px) scale(1)`,
    transition: i > .15 ? "none" : "all 0.6s ease-out",
    transitionDelay: i > .15 ? "0ms" : `${150 * s}ms`,
    zIndex: s + 10
  }} className={Comp_A("absolute inset-0 bg-[#F2EDEA] p-[40px] lg:p-[72px] flex flex-col items-center justify-center gap-[40px] rounded-[4px] shadow-sm text-center")}>{<div className="w-[120px] h-[120px] relative">{<img src={e.logo} alt={e.title} className="absolute inset-0 w-full h-full object-contain" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col items-center gap-[12px]">{<span className="font-bebas text-[28px] leading-none text-[#141414] tracking-tight">{e.number}</span>}{<h3 className="font-bebas text-[72px] lg:text-[84px] leading-[0.9] tracking-[-1.5px] text-[#141414] uppercase">{e.title}</h3>}</div>}{<p className="font-inter text-[18px] lg:text-[20px] leading-[1.5] tracking-tight text-[#5F5F5F] max-w-[420px] mx-auto text-balance">{e.description}</p>}</div>;
}
```

### File 7 of 11: /components/templates/no-code-developer-portfolio-bolt/Section07_Testimonials.tsx

```tsx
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
```

### File 8 of 11: /components/templates/no-code-developer-portfolio-bolt/Section08_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = [{
  id: "01.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/awards%20bolt%2001.svg",
  award: "WEBBY AWARDS",
  project: "NEXUS OF QUANTUM STUDIOS",
  category: "RADIANT INNOVATIONS",
  year: "2026"
}, {
  id: "02.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/awards%20bolt%2002.svg",
  award: "CLIO AWARDS - SILVER",
  project: "QUANTUM NEXUS CREATIONS",
  category: "INNOVATIVE GLOW",
  year: "2025"
}, {
  id: "03.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/awards%20bolt%2003.svg",
  award: "AWWWARDS HONORABLE",
  project: "QUANTUM NEXUS PRODUCTIONS",
  category: "INNOVATIVE SHINE",
  year: "2024"
}, {
  id: "04.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/awards%20bolt%2004.svg",
  award: "CLIO AWARDS - GOLD",
  project: "QUANTUM NEXUS AGENCY",
  category: "INNOVATIVE LIGHT",
  year: "2026"
}];
```

### File 9 of 11: /components/templates/no-code-developer-portfolio-bolt/Section09_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
let x = [{
  id: "starter",
  name: "Starter",
  badge: "STARTER",
  priceMonthly: "199",
  priceYearly: "159",
  description: "For startups needing essential no-code systems and simple automations.",
  features: ["1 no-code workflow/month", "Basic automation setup", "Priority email support", "2 revision cycles"],
  buttonText: "CHOOSE THIS PLAN"
}, {
  id: "scale",
  name: "Scale",
  badge: "SCALE",
  priceMonthly: "699",
  priceYearly: "559",
  description: "For businesses scaling through advanced workflows and smart automations.",
  features: ["2 advanced automation systems/month", "AI workflow integration", "Unlimited minor requests", "Slack / Notion collaboration", "Weekly optimization support"],
  buttonText: "CHOOSE THIS PLAN",
  isPopular: !0
}, {
  id: "custom",
  name: "Custom",
  badge: "CUSTOM",
  priceMonthly: "PROJECT BASED",
  priceYearly: "PROJECT BASED",
  description: "For custom automation systems and scalable digital infrastructure.",
  features: ["Fully customized system setup", "API & workflow integrations", "Dedicated automation strategy", "Long-term scalable support"],
  buttonText: "CONTACT ME"
}];
```

### File 10 of 11: /components/templates/no-code-developer-portfolio-bolt/Section10_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let o = (0, e.i(475254).default)("MessageSquareText", [["path", {
  Comp_D: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  key: "1lielz"
}], ["path", {
  Comp_D: "M13 8H7",
  key: "14i4kc"
}], ["path", {
  Comp_D: "M17 12H7",
  key: "16if0g"
}]]);
var c = e.i(207670),
  x = e.i(919056);
function Comp_D(...e) {
  return (0, x.twMerge)((0, c.clsx)(e));
}
let p = [{
  question: "WHAT TYPE OF NO-CODE PROJECTS DO YOU BUILD?",
  answer: "I mainly work with Webflow, Framer, Make, Airtable, Notion, Zapier, Supabase, and modern AI tools depending on the project needs. Every solution is custom-built to be scalable and maintainable."
}, {
  question: "HOW LONG DOES A TYPICAL PROJECT TAKE?",
  answer: "Project timelines vary depending on complexity. A simple automation setup might take 1 week, while a complex custom digital infrastructure can take 4-8 weeks. I'll provide a clear timeline after our discovery call."
}, {
  question: "DO YOU OFFER POST-LAUNCH SUPPORT?",
  answer: "Yes, I provide long-term scalable support and maintenance packages. My goal is to ensure your systems continue to run smoothly as your business grows and your requirements evolve."
}, {
  question: "WHAT PLATFORMS DO YOU SPECIALIZE IN?",
  answer: "I specialize in the 'Modern Stack': Webflow for frontend, Make/Zapier for logic, Airtable for databases, and OpenAI/Anthropic for AI integrations. I choose tools that offer the best balance of speed and power."
}, {
  question: "HOW DO WE START A PROJECT TOGETHER?",
  answer: "The process starts with a message. We'll schedule a discovery call to discuss your goals, workflows, and pain points. If there's a fit, I'll send over a detailed proposal and project roadmap."
}];
```

### File 11 of 11: /components/templates/no-code-developer-portfolio-bolt/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function m(...e) {
    return (0, c.twMerge)((0, x.clsx)(e));
  }
  export default (function ({
    className: e
  }) {
    let [x, c] = s.default.useState(null),
      w = [{
        icon: e => <o.Send className={m("w-6 h-6 md:w-[1.4vw] md:h-[1.4vw] lg:w-6 lg:h-6 transition-transform duration-500", e && "translate-x-1 -translate-y-1")} />,
        link: "https://jiro.build/",
        label: "Telegram"
      }, {
        icon: () => <span className="font-inter text-[18px] font-bold">Bē</span>,
        link: "https://www.behance.net/yscalestudio",
        label: "Behance"
      }, {
        icon: () => <d.Linkedin className="w-6 h-6" />,
        link: "https://www.linkedin.com/in/hellomdjahidhasan/",
        label: "Linkedin"
      }];
    return <React.Fragment>{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Bebas+Neue&display=swap" rel="stylesheet" />}{<footer id="footer-01-bolt" className={m("w-full h-auto p-[1.5vw] bg-[#F2EDEA]", e)}>{<div className="w-full bg-[#141414] rounded-[4px] px-[3vw] py-[4vw] md:px-[4vw] md:py-[4vw] flex flex-col items-center overflow-hidden min-h-[70vh] lg:min-h-[85vh] justify-between">{<div className="w-full flex flex-row items-start justify-between mb-[4vw] lg:mb-[5vw]">{<div className="flex items-center gap-[1vw]">{<div className="w-8 h-8 md:w-[2.5vw] md:h-[2.5vw] lg:w-[2vw] lg:h-[2vw] flex items-center justify-center text-[#808080]">{<i.Globe className="w-full h-full" strokeWidth={1.5} />}</div>}{<div className="flex flex-col">{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] uppercase tracking-wider">EST.</span>}{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] tracking-wider">2021</span>}</div>}</div>}{<button onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }} className="flex flex-col items-center gap-[0.5vw] group cursor-pointer">{<div className="w-10 h-10 md:w-[3vw] md:h-[3vw] lg:w-[3vw] lg:h-[3vw] rounded-full border border-white/10 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-[#F72E0F] group-hover:border-[#F72E0F]">{<a.ArrowUp className="w-5 h-5 md:w-[1vw] md:h-[1vw] lg:w-[1vw] lg:h-[1vw] transition-transform duration-500 group-hover:-translate-y-1" />}</div>}{<div className="flex flex-col items-center">{<span className="font-inter text-[10px] md:text-[0.6vw] lg:text-[0.7vw] font-bold text-white tracking-[0.2em] uppercase leading-tight">BACK</span>}{<span className="font-inter text-[10px] md:text-[0.6vw] lg:text-[0.7vw] font-bold text-white tracking-[0.2em] uppercase leading-tight">TO TOP</span>}</div>}</button>}{<div className="flex items-center gap-[1vw] text-right">{<div className="flex flex-col">{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] tracking-wider">2026 ©</span>}{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] uppercase tracking-wider">ALL RIGHTS RESERVED</span>}</div>}{<div className="w-8 h-8 md:w-[2.5vw] md:h-[2.5vw] lg:w-[2vw] lg:h-[2vw] flex items-center justify-center text-[#808080]">{<r className="w-full h-full" strokeWidth={1.5} />}</div>}</div>}</div>}{<div className="w-full flex flex-col items-start mb-[4vw] lg:mb-[5vw]">{<div className="flex items-center gap-[2vw] mb-[2vw]">{<div className="flex items-center">{<span className="font-bebas text-[60px] md:text-[6vw] lg:text-[8vw] leading-none text-white transition-all duration-300">M</span>}{<div className="w-[10px] h-[10px] md:w-[1vw] md:h-[1vw] lg:w-[1.2vw] lg:h-[1.2vw] bg-[#F72E0F] ml-[0.8vw] mt-[1.5vw] md:mt-[1.5vw]" />}</div>}{<h2 className="font-bebas text-[32px] md:text-[3.2vw] lg:text-[4vw] leading-none text-white uppercase tracking-tight ml-[1vw] transition-all duration-300">MICHAL BOLT</h2>}</div>}{<div className="flex flex-row items-stretch gap-[4vw] lg:gap-[4vw]">{<div className="flex flex-col">{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-[#808080] font-medium leading-[1.6] tracking-[-0.3px] uppercase">© MICHAL BOLT</span>}{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-[#808080] font-medium leading-[1.6] tracking-[-0.3px] uppercase">CREATIVE</span>}</div>}{<div className="w-[1px] bg-white/10" />}{<div className="flex flex-col">{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-white font-medium leading-[1.6] tracking-[-0.3px] uppercase">NO-CODE AUTOMATION</span>}{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-white font-medium leading-[1.6] tracking-[-0.3px] uppercase">DESIGNER & BUILDER</span>}</div>}</div>}</div>}{<div className="relative w-full h-[150px] md:h-[15vw] lg:h-[22vh] mb-[4vw] lg:mb-[6vw] flex items-center justify-center overflow-visible">{[...Array(6)].map((e, s) => <motion.div initial={{
              scaleX: .8,
              opacity: 0
            }} animate={{
              scaleX: [.8, 1.1, .8],
              opacity: [.1, .3, .1],
              rotate: [0, +(s % 2 == 0 ? 1 : -1), 0]
            }} transition={{
              duration: 4 + s,
              repeat: 1 / 0,
              ease: "easeInOut"
            }} className={m("absolute w-full h-[2px] blur-[1px]", 0 === s ? "bg-gradient-to-r from-transparent via-[#F72E0F] to-transparent" : 1 === s ? "bg-gradient-to-r from-transparent via-[#F77E0F] to-transparent" : 2 === s ? "bg-gradient-to-r from-transparent via-white to-transparent" : 3 === s ? "bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent" : 4 === s ? "bg-gradient-to-r from-transparent via-[#808080] to-transparent" : "bg-gradient-to-r from-transparent via-[#F72E0F]/50 to-transparent")} style={{
              top: `${45 + 2 * s}%`,
              transform: `scaleY(${1 + .5 * s})`
            }} />)}{<svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">{<defs>{<linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">{<stop offset="0%" stopColor="transparent" />}{<stop offset="40%" stopColor="#F72E0F" />}{<stop offset="60%" stopColor="#F77E0F" />}{<stop offset="100%" stopColor="transparent" />}</linearGradient>}</defs>}{[void 0, void 0, void 0, void 0, void 0].map((e, s) => <motion.path d={`M 0 ${100 + 5 * s} Q ${200 + 50 * s} ${50 - 30 * s}, 400 ${100 + 5 * s} T 800 ${100 + 5 * s}`} fill="none" stroke="url(#waveGradient)" strokeWidth="1.5" initial={{
                pathLength: 0,
                opacity: 0
              }} animate={{
                pathLength: [.8, 1, .8],
                opacity: [.2, .5, .2],
                d: [`M 0 150 Q 400 ${50 + 20 * s}, 800 150 T 1600 150`, `M 0 150 Q 400 ${250 - 20 * s}, 800 150 T 1600 150`, `M 0 150 Q 400 ${50 + 20 * s}, 800 150 T 1600 150`]
              }} transition={{
                duration: 5 + s,
                repeat: 1 / 0,
                ease: "easeInOut"
              }} className="opacity-40" />)}</svg>}</div>}{<div className="w-full flex lg:flex-row flex-col items-end lg:items-center justify-between gap-[10vw] lg:gap-0 mt-auto">{<div className="flex flex-col items-start w-full lg:w-[25%] lg:order-1 order-3">{<div className="flex gap-[1vw] mb-[3vw] lg:mb-[2vw]">{<div className="w-8 h-8 md:w-[2vw] md:h-[2vw] lg:w-[2.2vw] lg:h-[2.2vw] rounded-full border border-white/10 flex items-center justify-center text-[#808080]">{<i.Globe className="w-1/2 h-1/2" />}</div>}{<div className="w-8 h-8 md:w-[2vw] md:h-[2vw] lg:w-[2.2vw] lg:h-[2.2vw] rounded-full border border-white/10 flex items-center justify-center text-[#808080]">{<n.Settings className="w-1/2 h-1/2" />}</div>}</div>}{<p className="font-inter text-[12px] md:text-[1.2vw] lg:text-[0.9vw] leading-[1.6] text-[#808080] max-w-[400px] lg:max-w-[20vw] uppercase font-medium">I DESIGN AND BUILD NO-CODE AUTOMATIONS, WORKFLOWS AND DIGITAL SYSTEMS THAT HELP BUSINESSES GROW.</p>}</div>}{<div className="flex flex-col items-start lg:items-start text-left w-full lg:flex-1 lg:px-[4vw] lg:order-2 order-1">{<h3 className="font-bebas text-[40px] md:text-[5vw] lg:text-[4vw] leading-[0.95] text-white uppercase max-w-full lg:max-w-[25vw]">READY TO TRANSFORM {<span className="text-white">YOUR NEXT BIG</span>} {<span className="text-white/40">IDEA INTO REALITY?</span>}</h3>}</div>}{<div className="w-full lg:w-[30%] flex flex-col items-start lg:items-end lg:order-3 order-2">{<div className="flex flex-col items-start lg:items-end mb-[4vw] lg:mb-[2vw] w-full">{<span className="font-inter text-[10px] md:text-[1vw] lg:text-[0.8vw] font-bold text-[#808080] tracking-[0.2em] uppercase mb-[1vw]">LET'S CONNECT</span>}{<a href="mailto:HELLO@MICHALBOLT.COM" className="font-bebas text-[28px] md:text-[3.5vw] lg:text-[3vw] text-white hover:text-[#F72E0F] transition-colors duration-300 border-b-2 border-white underline-offset-[1vw] decoration-white whitespace-nowrap">HELLO@MICHALBOLT.COM</a>}</div>}{<div className="flex gap-[1vw]">{w.map((e, s) => {
                  let l = null === x ? 0 === s : x === s;
                  return <a href={e.link} target="_blank" rel="noopener noreferrer" onMouseEnter={() => c(s)} onMouseLeave={() => c(null)} className={m("w-[60px] h-[45px] md:w-[6vw] md:h-[4.5vw] lg:w-[5.5vw] lg:h-[4vw] flex items-center justify-center transition-all duration-300", l ? "bg-[#F72E0F] text-white shadow-[0_10px_30px_rgba(247,46,15,0.3)]" : "bg-white/5 text-[#808080]")}>{e.icon(l)}</a>;
                })}</div>}</div>}</div>}</div>}{<style>{`
          #footer-01-bolt .font-bebas { font-family: 'Bebas Neue', sans-serif; }
          #footer-01-bolt .font-inter { font-family: 'Inter', sans-serif; }
        `}</style>}</footer>}</React.Fragment>;
  });
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/no-code-developer-portfolio-bolt/Section01_HeaderHero";
import Section02_About from "@/components/templates/no-code-developer-portfolio-bolt/Section02_About";
import Section03_Services from "@/components/templates/no-code-developer-portfolio-bolt/Section03_Services";
import Section04_About from "@/components/templates/no-code-developer-portfolio-bolt/Section04_About";
import Section05_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section05_Works";
import Section06_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section06_Works";
import Section07_Testimonials from "@/components/templates/no-code-developer-portfolio-bolt/Section07_Testimonials";
import Section08_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section08_Works";
import Section09_Works from "@/components/templates/no-code-developer-portfolio-bolt/Section09_Works";
import Section10_FAQ from "@/components/templates/no-code-developer-portfolio-bolt/Section10_FAQ";
import Section11_Footer from "@/components/templates/no-code-developer-portfolio-bolt/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_About />
      <Section05_Works />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Works />
      <Section10_FAQ />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx