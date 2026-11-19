// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let d = [{
    id: "business-law",
    categoryNumber: "01.",
    categoryName: "Business Law",
    title: "Business Formation & Corporate Counsel",
    bullets: ["Start and structure your business with confidence", "Ongoing legal support as your company grows", "Contracts, compliance and risk management"],
    tags: ["Business Formation", "Contracts", "Compliance", "Intellectual Property"],
    detailedOverview: "From LLC and corporation formations to drafting high-stakes commercial agreements, we act as outside general counsel protecting entrepreneurs, founders, and established enterprises from liability and disputes.",
    images: [{
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
      caption: "Corporate Strategy & Governance"
    }, {
      url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1000&auto=format&fit=crop",
      caption: "Contract Execution & Regulatory Advisory"
    }]
  }, {
    id: "family-law",
    categoryNumber: "02.",
    categoryName: "Family Law",
    title: "Divorce & Family Matters",
    bullets: ["Compassionate guidance during difficult times", "Protecting your family and children’s best interests", "Clear, practical solutions for a brighter future"],
    tags: ["Divorce", "Child Custody", "Spousal Support", "Mediation"],
    detailedOverview: "We bring empathy and courtroom rigor to family legal disputes, focusing on equitable asset division, tailored parenting plans, and private mediation to protect your family’s well-being and privacy.",
    images: [{
      url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1000&auto=format&fit=crop",
      caption: "Private Client Consultation & Mediation"
    }, {
      url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop",
      caption: "Protective Child & Spousal Agreements"
    }]
  }, {
    id: "criminal-defense",
    categoryNumber: "03.",
    categoryName: "Criminal Defense",
    title: "Felony & Misdemeanor Defense",
    bullets: ["Strong defense for your rights and freedom", "Thorough case analysis and strategic planning", "Dedicated representation at every stage"],
    tags: ["Felony Defense", "Misdemeanors", "DUI / DWI"],
    detailedOverview: "When your freedom and future are on the line, we deploy aggressive investigative strategies, challenge unlawful evidence, and fight tirelessly in courtrooms across state and federal jurisdictions.",
    images: [{
      url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop",
      caption: "Courtroom Trial Advocacy & Defense"
    }, {
      url: "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?q=80&w=1000&auto=format&fit=crop",
      caption: "Forensic Evidence & Case Investigation"
    }]
  }, {
    id: "civil-litigation",
    categoryNumber: "04.",
    categoryName: "Civil Litigation",
    title: "Commercial Litigation & Dispute Resolution",
    bullets: ["Relentless courtroom representation in high-stakes disputes", "Tailored arbitration and settlement negotiation strategies", "Protecting commercial assets, reputation, and rights"],
    tags: ["Commercial Litigation", "Breach of Contract", "Arbitration", "Appeals"],
    detailedOverview: "Handling intricate commercial claims, fiduciary disputes, and breach of fiduciary duties. We combine rigorous legal research with tenacious trial advocacy to secure favorable judgments and settlements.",
    images: [{
      url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop",
      caption: "Federal & State Appellate Litigation"
    }, {
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
      caption: "Financial Audit & Deposition Prep"
    }]
  }, {
    id: "real-estate-law",
    categoryNumber: "05.",
    categoryName: "Real Estate Law",
    title: "Property Transactions & Land Development",
    bullets: ["Comprehensive support for commercial and residential closings", "Title examinations, zoning, and municipal permit clearance", "Decisive resolution of boundary, lease, and land disputes"],
    tags: ["Commercial Closings", "Zoning & Land Use", "Title Insurance"],
    detailedOverview: "Guiding developers, investors, and property owners through acquisitions, title clearances, environmental covenants, and complex municipal approvals to guarantee clean ownership and risk-free deals.",
    images: [{
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
      caption: "Commercial Land Development & Acquisitions"
    }, {
      url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
      caption: "Title Examination & Closing Verification"
    }]
  }];
  function u({
    text: e,
    className: i = "",
    delay: r = 0,
    highlightWord: n = "",
    highlightClass: a = "text-[#D3AF37]"
  }) {
    let o = e.split(" ");
    return <motion.span initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: .025,
          delayChildren: r
        }
      }
    }} className={`inline-block ${i}`}>{o.map((e, i) => {
        let r = n && e.toLowerCase().includes(n.toLowerCase());
        return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${r ? a : ""}`}>{Array.from(e).map((e, i) => <motion.span variants={{
            hidden: {
              opacity: 0,
              filter: "blur(8px)",
              y: 6
            },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: {
                duration: .45,
                ease: [.2, .65, .3, .9]
              }
            }
          }} className="inline-block">{e}</motion.span>)}</span>;
      })}</motion.span>;
  }
  export default (function () {
    let [e, p] = useState(d[0].id),
      f = useRef(null),
      m = useRef(!1),
      h = useRef(0),
      g = useRef(null),
      x = useCallback((e, t) => {
        t?.stopPropagation(), m.current = !0, h.current = window.scrollY, p(t => t === e ? null : e), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
          m.current = !1;
        }, 1500);
      }, []);
    return useEffect(() => {
      let e = !1,
        t = () => {
          e || (e = !0, requestAnimationFrame(() => {
            if (e = !1, m.current) if (!(Math.abs(window.scrollY - h.current) > 70)) return;else m.current = !1;
            if (!f.current) return;
            let t = f.current.getBoundingClientRect(),
              i = window.innerHeight,
              r = .68 * i,
              n = .28 * i,
              s = t.height + (r - n);
            if (t.top <= r && t.bottom >= n) {
              let e = Math.floor(Math.max(0, Math.min(.999, (r - t.top) / s)) * d.length);
              if (d[e]) {
                let t = d[e].id;
                p(e => e !== t ? t : e);
              }
            }
          }));
        };
      return window.addEventListener("scroll", t, {
        passive: !0
      }), () => {
        window.removeEventListener("scroll", t), g.current && clearTimeout(g.current);
      };
    }, []), <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB] py-16 sm:py-24 md:py-28 lg:py-[clamp(90px,8.5vh,170px)] overflow-hidden">{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</img>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#D3AF37]/[0.025] rounded-full blur-[160px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[2400px] mx-auto px-6 md:px-12 lg:px-[clamp(48px,5vw,120px)]">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 sm:mb-18 md:mb-20 lg:mb-[clamp(56px,5.5vh,96px)] items-end">{<div className="jsx-f33ef652ea0d3543 lg:col-span-8 flex flex-col">{<div className="jsx-f33ef652ea0d3543 inline-flex items-center gap-2 mb-4 lg:mb-[clamp(16px,1.8vh,28px)]">{<span className="jsx-f33ef652ea0d3543 w-6 h-6 rounded-full bg-[#D3AF37] text-[#0D0D0D] font-bold text-xs flex items-center justify-center font-inter-tight">03</span>}{<span className="jsx-f33ef652ea0d3543 text-white/80 font-inter-tight text-xs sm:text-sm font-semibold tracking-wider uppercase">Our Legal Services</span>}</div>}{<h2 style={{
              maxWidth: "700px"
            }} className="jsx-f33ef652ea0d3543 w-full font-antonio font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[clamp(48px,3.8vw,78px)] leading-[1.12] sm:leading-[1.1] tracking-[-0.015em] uppercase text-white">{<u text="Trusted expertise across every area of law we practice" highlightWord="practice" highlightClass="text-[#D3AF37]" delay={.1} />}</h2>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-4 lg:pl-6 pb-2">{<p className="jsx-f33ef652ea0d3543 font-inter-tight text-base sm:text-lg lg:text-[clamp(17px,1.3vw,24px)] text-white/60 leading-[1.6]">I provide dedicated legal support with in-depth knowledge and a client-first approach across a wide range of practice areas.</p>}</div>}</div>}{<div ref={f} className="jsx-f33ef652ea0d3543 w-full flex flex-col border-t border-white/[0.08]">{d.map(i => {
            let r = e === i.id;
            return <div className="jsx-f33ef652ea0d3543 w-full border-b border-white/[0.08]">{<div onClick={e => x(i.id, e)} role="button" tabIndex={0} onKeyDown={e => {
                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), x(i.id));
              }} className={`jsx-f33ef652ea0d3543 cursor-pointer select-none py-7 sm:py-8 md:py-9 lg:py-[clamp(32px,3vh,54px)] transition-all duration-300 outline-none focus:outline-none ${r ? "pr-0" : "pr-0 sm:pr-2 md:pr-4 lg:pr-6"}`}>{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">{<div className="jsx-f33ef652ea0d3543 lg:col-span-2 xl:col-span-2 flex items-center gap-2.5 font-inter-tight text-base sm:text-lg lg:text-[clamp(16px,1.18vw,22px)] font-semibold tracking-wider pt-1">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] font-bold">{i.categoryNumber}</span>}{<span className="jsx-f33ef652ea0d3543 text-white/40 uppercase group-hover:text-white/60 transition-colors">{i.categoryName}</span>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 xl:col-span-6 flex flex-col">{<h3 className="jsx-f33ef652ea0d3543 font-antonio font-bold text-2xl sm:text-3xl lg:text-[clamp(34px,2.75vw,54px)] uppercase text-white tracking-tight leading-[1.12] mb-4 lg:mb-[clamp(16px,1.8vh,26px)]">{<u text={i.title} delay={.05} />}</h3>}{<ul className="jsx-f33ef652ea0d3543 space-y-3 lg:space-y-[clamp(10px,1.1vh,16px)] font-inter-tight text-base sm:text-lg lg:text-[clamp(15px,1.18vw,22px)] text-white/70">{i.bullets.map((e, i) => <li className="jsx-f33ef652ea0d3543 flex items-start gap-3">{<o.CheckCircle2 className="w-[clamp(18px,1.2vw,22px)] h-[clamp(18px,1.2vw,22px)] text-[#D3AF37] shrink-0 mt-1 stroke-[2.2]" />}{<span className="jsx-f33ef652ea0d3543">{e}</span>}</li>)}</ul>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-4 xl:col-span-4 lg:pl-6 xl:pl-8 flex flex-col justify-start space-y-4 lg:space-y-[clamp(14px,1.6vh,22px)]">{<div className="jsx-f33ef652ea0d3543">{<button type="button" onClick={e => x(i.id, e)} className={`jsx-f33ef652ea0d3543 outline-none focus:outline-none focus:ring-0 group inline-flex items-center gap-3 px-[clamp(18px,1.35vw,26px)] py-[clamp(8px,0.85vh,14px)] rounded-md border text-sm sm:text-base lg:text-[clamp(15px,1.18vw,22px)] font-inter-tight font-semibold tracking-wider uppercase transition-all duration-400 cursor-pointer ${r ? "bg-[#D3AF37] border-[#D3AF37] text-[#0D0D0D] font-bold shadow-[0_4px_20px_rgba(211,175,55,0.25)]" : "bg-transparent border-white/20 hover:border-[#D3AF37] text-white hover:bg-white/[0.03]"}`}>{<span className={"jsx-f33ef652ea0d3543 " + ((r ? "text-[#0D0D0D]" : "text-white group-hover:text-[#D3AF37] transition-colors") || "")}>See Details</span>}{<l.ArrowRight className={`w-[clamp(16px,1.15vw,22px)] h-[clamp(16px,1.15vw,22px)] transition-transform duration-300 group-hover:translate-x-1 ${r ? "text-[#0D0D0D]" : "text-[#D3AF37]"}`} />}</button>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-wrap gap-2 lg:gap-[clamp(8px,0.6vw,12px)] pt-1">{i.tags.map((e, i) => <span className="jsx-f33ef652ea0d3543 bg-[#181818] text-white/70 border border-white/5 px-[clamp(10px,0.8vw,16px)] py-[clamp(4px,0.45vh,8px)] rounded text-xs sm:text-sm lg:text-[clamp(13px,1.05vw,19px)] font-inter-tight font-medium tracking-wide whitespace-nowrap">{e}</span>)}</div>}</div>}</div>}</div>}{<AnimatePresence initial={!1}>{r && <motion.div initial={{
                  height: 0,
                  opacity: 0
                }} animate={{
                  height: "auto",
                  opacity: 1,
                  transition: {
                    height: {
                      duration: .65,
                      ease: [.19, 1, .22, 1]
                    },
                    opacity: {
                      duration: .5,
                      ease: [.19, 1, .22, 1]
                    }
                  }
                }} exit={{
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: {
                      duration: .45,
                      ease: [.25, 1, .5, 1]
                    },
                    opacity: {
                      duration: .25,
                      ease: "easeOut"
                    }
                  }
                }} className="overflow-hidden">{<div className="jsx-f33ef652ea0d3543 pb-8 sm:pb-10 lg:pb-[clamp(32px,3.5vh,60px)] pt-2">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">{<div className="jsx-f33ef652ea0d3543 hidden lg:block lg:col-span-2 xl:col-span-2" />}{<div className="jsx-f33ef652ea0d3543 lg:col-span-10 xl:col-span-10">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">{i.images.map((e, i) => <motion.div initial={{
                            opacity: 0,
                            y: 14,
                            scale: .98
                          }} animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: .6,
                              delay: .08 + .09 * i,
                              ease: [.19, 1, .22, 1]
                            }
                          }} className="relative group rounded-xl overflow-hidden aspect-[16/9.5] max-h-[clamp(210px,16vw,360px)] w-full bg-[#141414] border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">{<img src={e.url} alt={e.caption} fill={!0} sizes="(max-width: 768px) 100vw, 50vw" referrerPolicy="no-referrer" className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[0.19,1,0.22,1] brightness-[0.92]" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-inter-tight text-white/90">{<span className="jsx-f33ef652ea0d3543 font-semibold tracking-wide uppercase text-[#D3AF37] text-xs sm:text-sm lg:text-[clamp(13px,1.05vw,19px)]">{e.caption}</span>}{<c.ExternalLink className="w-[clamp(14px,1vw,18px)] h-[clamp(14px,1vw,18px)] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}</div>}</motion.div>)}</div>}</div>}</div>}</div>}</motion.div>}</AnimatePresence>}</div>;
          })}</div>}</div>}</section>;
  });