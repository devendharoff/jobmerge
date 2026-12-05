"use client";

import React, { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Code2, FileText, Layout, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FONT_CSS = `@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap');`;

/**
 * Curved #FF5400 SVG marquee ribbon inspired by two26.studio's .hero-marquee.
 */
export function Two26MarqueeRibbon({
  text = "ATS-SAFE RESUMES  ✦  LIVE PORTFOLIOS  ✦  GITHUB READMES  ✦  AUTOPLAY APPLICATIONS  ✦  NO FLUFF  ✦  ",
}: {
  text?: string;
}) {
  const pathId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const el = textPathRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { attr: { startOffset: "0%" } },
        {
          attr: { startOffset: "-50%" },
          duration: 18,
          ease: "none",
          repeat: -1,
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const repeated = `${text}${text}${text}`;

  return (
    <div className="w-full bg-[#FF5400] overflow-hidden py-3 border-y border-black/10 select-none">
      <style>{FONT_CSS}</style>
      <svg
        viewBox="0 0 1440 64"
        className="w-full h-10 sm:h-12 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path
            id={`t26-curve-${pathId}`}
            d="M -80,44 Q 720,10 1520,44"
            fill="none"
          />
        </defs>
        <text
          fill="#FFFFFF"
          fontSize="26"
          fontWeight="800"
          letterSpacing="0.06em"
          style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
        >
          <textPath ref={textPathRef} href={`#t26-curve-${pathId}`} startOffset="0%">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/**
 * Scroll-scrubbed editorial statement on #EBEAE6 warm cream:
 * words scrub from muted peach (#C9BCB6) through #FF5400 to crisp #000000.
 */
export function Two26ScrubStatement({
  eyebrow = "Built for momentum",
  statement = "ONE WORKSPACE FOR ATS-SAFE RESUMES, INTERACTIVE PORTFOLIOS, GITHUB READMES, AND AUTOMATED JOB APPLICATIONS.",
}: {
  eyebrow?: string;
  statement?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-scrub-word]");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        })
        .fromTo(
          words,
          { color: "#C9BCB6" },
          {
            color: "#FF5400",
            stagger: 0.04,
            duration: 0.5,
            ease: "none",
          }
        )
        .to(
          words,
          {
            color: "#000000",
            stagger: 0.04,
            duration: 0.5,
            ease: "none",
          },
          0.18
        );
    }, el);

    return () => ctx.revert();
  }, []);

  const tokens = statement.split(" ");

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 bg-[#EBEAE6] border-b border-black/10 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto text-center space-y-5 sm:space-y-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
          <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
          {eyebrow}
        </span>

        <p
          className="text-3xl sm:text-5xl lg:text-6xl xl:text-[66px] font-extrabold uppercase tracking-tight leading-[1.02] sm:leading-[0.98]"
          style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
        >
          {tokens.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              data-scrub-word
              className="inline-block mr-[0.22em] text-[#C9BCB6]"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

const FLOW_STEPS = [
  {
    num: "01",
    title: "ATS RESUME STUDIO",
    desc: "Craft single-column, parser-tested resumes tailored to any job description.",
    icon: FileText,
    pill: "98%+ ATS Match",
  },
  {
    num: "02",
    title: "PORTFOLIO LIBRARY",
    desc: "Ship interactive developer & designer websites in seconds with live previews.",
    icon: Layout,
    pill: "22+ Live Templates",
  },
  {
    num: "03",
    title: "GITHUB README",
    desc: "Turn your GitHub profile into a visual showcase with tech badges & stats.",
    icon: Code2,
    pill: "1-Click Markdown",
  },
  {
    num: "04",
    title: "AUTOPLAY APPLY",
    desc: "Automate repetitive application forms across 50+ hiring portals effortlessly.",
    icon: Zap,
    pill: "Chrome Sync",
  },
];

/**
 * Winding #FF5400 SVG path flow section inspired by two26.studio's Services section.
 * Draws the SVG curve on scroll while staggering in the 4 JobMerge pillars.
 */
export function Two26FlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const path = pathRef.current;
    if (!el || !path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.7,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#EBEAE6] border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Heading with text reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#FF5400]/30 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            How JobMerge Flows
          </span>
          <h2
            className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-black leading-[0.98]"
            style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
          >
            From Blank Page To{" "}
            <span className="text-[#FF5400]">Booked Interviews</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5c5652] font-medium">
            Every tool connects along one continuous career pipeline — no switching tabs or generic templates.
          </p>
        </motion.div>

        {/* Winding #FF5400 SVG Flow Line behind cards (desktop) */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 220"
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 w-full h-44 pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d="M 40,120 C 200,20 340,210 520,110 C 700,10 860,210 1160,95"
              stroke="#FF5400"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, clipPath: "inset(12% 0% 12% 0% round 24px)", y: 20 }}
                  whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)", y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-white rounded-3xl border border-[#FF5400]/35 p-6 space-y-4 shadow-sm hover:border-[#FF5400] hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-3xl font-extrabold text-[#FF5400] leading-none"
                      style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                    >
                      {step.num}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F9E2E1] text-black text-[11px] font-bold">
                      {step.pill}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#FF5400]" />
                  </div>

                  <div className="space-y-1.5">
                    <h3
                      className="text-2xl font-extrabold uppercase tracking-tight text-black"
                      style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5c5652] leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
