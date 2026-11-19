// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/av1.png",
  a = ["https://cdn.jiro.build/Arcfield/image/av1.png", "https://cdn.jiro.build/Arcfield/image/av2.png", "https://cdn.jiro.build/Arcfield/image/av3.png"],
  i = [{
    title: "Fractional CFO",
    text: "A senior finance leader in your corner two days a week: strategy, board meetings, fundraising and the hard calls in between.",
    tags: ["Board packs", "Fundraising", "Strategy"]
  }, {
    title: "Forecasting & FP&A",
    text: "Driver-based models, rolling forecasts and budget-vs-actuals that show where your cash is going and exactly why.",
    tags: ["Rolling forecast", "Scenarios", "Budgets"]
  }, {
    title: "Finance operations",
    text: "Month-end close, AP/AR, payroll and reconciliations run by a dedicated team, so your books are always ready.",
    tags: ["5-day close", "AP/AR", "Payroll"]
  }, {
    title: "Fundraise readiness",
    text: "Investor-grade models, a clean data room and metrics that hold up in diligence, from seed extension to Series C.",
    tags: ["Data room", "Investor model", "Diligence"]
  }, {
    title: "Automation & tooling",
    text: "We connect your ledger, bank and billing tools so reports build themselves and every dashboard stays live.",
    tags: ["Integrations", "Dashboards", "Workflows"]
  }],
  l = [{
    chart: {
      title: "Rolling forecast",
      caption: "projected ARR · FY26",
      legend: ["Actual + forecast", "Plan"],
      tabs: [{
        name: "Base",
        value: "$4.8M",
        ys: [128, 118, 113, 114, 102, 92, 66, 52, 30, 18],
        plan: [132, 52]
      }, {
        name: "Upside",
        value: "$5.6M",
        ys: [128, 116, 104, 103, 86, 74, 42, 28, 12, 6],
        plan: [132, 52]
      }, {
        name: "Downside",
        value: "$4.1M",
        ys: [128, 122, 118, 121, 112, 108, 92, 84, 70, 64],
        plan: [132, 52]
      }]
    },
    meter: {
      label: "Cash runway",
      value: "26 mo",
      percent: 71,
      note: "at current burn of $210k/mo"
    },
    status: {
      label: "Next board pack",
      chip: "Due in 6 days"
    },
    lead: {
      name: "Led by Nia Adeyemi",
      role: "Fractional CFO · ex-Stripe, 3 Series B rounds",
      img: n,
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Budget vs actuals",
      caption: "quarterly revenue · FY26",
      legend: ["Actual", "Budget"],
      tabs: [{
        name: "Q2",
        value: "$1.92M",
        ys: [120, 112, 108, 98, 96, 88, 80, 76, 70, 62],
        plan: [118, 70]
      }, {
        name: "Q3",
        value: "$2.15M",
        ys: [116, 104, 100, 88, 82, 72, 62, 56, 48, 40],
        plan: [116, 58]
      }, {
        name: "Q4",
        value: "$2.38M",
        ys: [112, 98, 92, 80, 70, 58, 48, 38, 30, 22],
        plan: [114, 44]
      }]
    },
    meter: {
      label: "Forecast accuracy",
      value: "96%",
      percent: 96,
      note: "within ±4% for 6 months"
    },
    status: {
      label: "Next re-forecast",
      chip: "In 9 days"
    },
    lead: {
      name: "Led by Daniel Okoye",
      role: "Head of FP&A · ex-Monzo, 40+ models built",
      img: "https://cdn.jiro.build/Arcfield/image/av2.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Days to close",
      caption: "month-end close · 2026",
      legend: ["Days to close", "Target"],
      tabs: [{
        name: "Close",
        value: "4 days",
        ys: [20, 28, 34, 52, 66, 80, 98, 108, 114, 118],
        plan: [96, 96]
      }, {
        name: "Payables",
        value: "$182k",
        ys: [60, 72, 58, 80, 70, 86, 78, 92, 88, 96],
        plan: [90, 90]
      }, {
        name: "Receivables",
        value: "31 DSO",
        ys: [30, 38, 46, 50, 62, 70, 76, 86, 92, 100],
        plan: [84, 84]
      }]
    },
    meter: {
      label: "Reconciled",
      value: "98%",
      percent: 98,
      note: "1,240 of 1,265 transactions"
    },
    status: {
      label: "Next payroll run",
      chip: "Due in 3 days"
    },
    lead: {
      name: "Led by Sofia Lin",
      role: "Controller · ex-Deloitte, 9 years running closes",
      img: "https://cdn.jiro.build/Arcfield/image/av3.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Investor model",
      caption: "target raise · 18-month runway",
      legend: ["Revenue plan", "Burn"],
      tabs: [{
        name: "Seed+",
        value: "$4M",
        ys: [132, 128, 122, 118, 110, 102, 92, 84, 74, 66],
        plan: [110, 96]
      }, {
        name: "Series A",
        value: "$15M",
        ys: [130, 122, 112, 102, 90, 78, 62, 50, 36, 24],
        plan: [116, 84]
      }, {
        name: "Series B",
        value: "$40M",
        ys: [128, 116, 100, 86, 70, 56, 40, 28, 16, 8],
        plan: [120, 72]
      }]
    },
    meter: {
      label: "Data room",
      value: "84%",
      percent: 84,
      note: "42 of 50 documents ready"
    },
    status: {
      label: "Partner meetings",
      chip: "6 booked"
    },
    lead: {
      name: "Led by Ruth Whitfield",
      role: "Fundraise lead · 22 rounds, $600M+ raised",
      img: "https://cdn.jiro.build/Arcfield/image/av4.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Hours saved",
      caption: "per month · since go-live",
      legend: ["Automated", "Manual"],
      tabs: [{
        name: "Reporting",
        value: "62 h",
        ys: [130, 124, 112, 96, 84, 70, 58, 48, 40, 34],
        plan: [40, 120]
      }, {
        name: "Close",
        value: "38 h",
        ys: [130, 126, 118, 110, 100, 92, 82, 74, 68, 62],
        plan: [56, 112]
      }, {
        name: "Billing",
        value: "24 h",
        ys: [130, 128, 124, 118, 112, 104, 98, 92, 88, 84],
        plan: [70, 106]
      }]
    },
    meter: {
      label: "Live integrations",
      value: "12",
      percent: 75,
      note: "Xero, Stripe, Ramp and 9 more"
    },
    status: {
      label: "Next data sync",
      chip: "Every 15 min"
    },
    lead: {
      name: "Led by Nia Adeyemi",
      role: "Fractional CFO · owns your automation roadmap",
      img: n,
      cta: "Book an intro"
    }
  }],
  o = "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)",
  c = "border border-white shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px]";
function Comp_D({
  className: e = ""
}) {
  return <h2 className={`font-medium tracking-[-0.84px] ${e}`}>Everything your finance{<br />}function needs, {<span className="text-[#6C4DF5]">on tap</span>}.</h2>;
}
function Comp_X({
  Comp_K: e,
  children: r,
  delay: n = 0,
  className: a = ""
}) {
  let i = useRef(null),
    l = useRef(!0);
  return useEffect(() => {
    if (l.current) {
      l.current = !1;
      return;
    }
    i.current?.animate([{
      opacity: 0,
      transform: "translateY(14px) scale(0.98)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 700,
      delay: n,
      easing: "cubic-bezier(0.16,1,0.3,1)",
      fill: "backwards"
    });
  }, [e, n]), <div ref={i} className={a}>{r}</div>;
}
function Comp_P() {
  let [e, r] = useState(0),
    n = l[e];
  return <Comp_W height={933}>{<Comp_Y style={Comp_V(62, 120)}>{<F label="Services" />}</Comp_Y>}{<Comp_Y delay={200} style={Comp_V(62, 157)}>{<Comp_D className="whitespace-nowrap text-[42px] leading-[1.2]" />}</Comp_Y>}{<Comp_Y delay={300} style={Comp_V(1038, 182, 340)}>{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Pick a single workstream or bring us in as your full finance team. Every engagement is led by a senior CFO.</p>}</Comp_Y>}{<div style={Comp_V(62, 313, 500, 560)}>{<Comp_U active={e} onSelect={r} />}</div>}{<Comp_Y delay={200} style={Comp_V(586, 313, 792, 560)}>{<div className="relative h-[560px] w-[792px] overflow-hidden rounded-[28px]" style={{
        backgroundImage: o
      }}>{<div style={Comp_V(44, 44)}>{<Comp_X Comp_K={e}>{<Comp_H data={n.chart} />}</Comp_X>}</div>}{<div style={Comp_V(548, 44)}>{<Comp_X Comp_K={e} delay={80}>{<Comp_M data={n.meter} />}</Comp_X>}</div>}{<div style={Comp_V(548, 212)}>{<Comp_X Comp_K={e} delay={160}>{<Comp_F data={n.status} />}</Comp_X>}</div>}{<div style={Comp_V(44, 404)}>{<Comp_X Comp_K={e} delay={240}>{<Comp_G data={n.lead} />}</Comp_X>}</div>}</div>}</Comp_Y>}</Comp_W>;
}
function Comp_U({
  active: e,
  onSelect: s
}) {
  let r = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <div className="flex flex-col">{i.map((n, a) => {
      let i = a === e;
      return <Comp_Y delay={90 * a}>{<div className={`cursor-pointer border-b p-[26px] transition-[background-color,border-radius,border-color] duration-500 ${r} ${i ? "rounded-[22px] border-b-0 border-transparent bg-[#F3EFFB]" : "rounded-none border-[#ECE7F3] bg-transparent hover:bg-[#F6F4F9]"}`} onClick={() => s(a)} onKeyDown={e => ("Enter" === e.key || " " === e.key) && s(a)} role="button" tabIndex={0} aria-expanded={i}>{<div className={`flex items-center gap-4 transition-[height] duration-500 ${r} ${i ? "h-9" : "h-[26px]"}`}>{<span className={`text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${i ? "text-[#6C4DF5]" : "text-[#8E879C]"}`}>{String(a + 1).padStart(2, "0")}</span>}{<span className="flex-1 text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">{n.title}</span>}{i ? <span className="flex w-9 h-9 items-center justify-center rounded-full bg-[#231833] text-white">{<E className="w-4 h-4" />}</span> : <L className="w-5 h-5 text-[#4E4760]" />}</div>}{<div className={`grid transition-[grid-template-rows,opacity] duration-500 ${r} ${i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>{<div className="overflow-hidden">{<p className="pt-[14px] text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{n.text}</p>}{<div className="flex flex-wrap gap-2 pt-[14px]">{n.tags.map(e => <span className="rounded-full bg-white/80 px-3 py-[5px] text-[12px] leading-[1.4]">{e}</span>)}</div>}</div>}</div>}</div>}</Comp_Y>;
    })}</div>;
}
function Comp_H({
  data: e,
  fluid: r = !1
}) {
  let [n, a] = useState(0),
    i = e.tabs[n],
    l = function (e) {
      let t = 432 / (e.length - 1),
        s = e.map((e, s) => [s * t, e]),
        r = `M${s[0][0]} ${s[0][1]}`;
      for (let e = 0; e < s.length - 1; e++) {
        let t = s[Math.max(0, e - 1)],
          n = s[e],
          a = s[e + 1],
          i = s[Math.min(s.length - 1, e + 2)],
          l = [n[0] + (a[0] - t[0]) / 6, n[1] + (a[1] - t[1]) / 6],
          o = [a[0] - (i[0] - n[0]) / 6, a[1] - (i[1] - n[1]) / 6];
        r += `C${l[0].toFixed(1)} ${l[1].toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)} ${a[0].toFixed(1)} ${a[1]}`;
      }
      return r;
    }(i.ys),
    o = i.ys[6];
  return <div className={`flex flex-col gap-[14px] overflow-hidden rounded-[22px] bg-white/[0.72] px-6 pb-[18px] pt-[22px] ${c} ${r ? "w-full" : "h-[318px] w-[480px]"}`}>{<div className={`flex items-center justify-between gap-3 ${r ? "flex-wrap gap-y-2" : ""}`}>{<p className="whitespace-nowrap text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{e.title}</p>}{<div className="flex gap-1 rounded-full bg-[#F6F4F9] p-1">{e.tabs.map((e, s) => <button type="button" onClick={() => a(s)} className={`rounded-full py-1 text-[12px] leading-[1.4] transition-colors duration-300 ${s === n ? "bg-[#231833] px-3 text-white" : "px-[10px] text-[#4E4760] hover:text-[#1D1630]"}`}>{e.name}</button>)}</div>}</div>}{<div className="flex items-end gap-[10px] whitespace-nowrap">{<p className="text-[30px] font-medium leading-[1.2] tracking-[-0.45px]">{i.value}</p>}{<p className="pb-[5px] text-[12px] leading-[1.4] text-[#4E4760]">{e.caption}</p>}</div>}{<svg viewBox="0 0 432 150" fill="none" className={r ? "h-auto w-full" : "h-[150px] w-[432px]"} aria-hidden={!0}>{<defs>{<linearGradient id="svc-area" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">{<stop stopColor="#6C4DF5" stopOpacity="0.28" />}{<stop offset="1" stopColor="#6C4DF5" stopOpacity="0" />}</linearGradient>}</defs>}{<path d="M0 37.5H432M0 75H432M0 112.5H432" stroke="#1D1630" strokeOpacity="0.07" />}{<path d={`${l}V150H0Z`} fill="url(#svc-area)" className="transition-all duration-700" />}{<path d={l} stroke="#6C4DF5" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-700" />}{<path d={`M0 ${i.plan[0]}L432 ${i.plan[1]}`} stroke="#FF6F4F" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 6" className="transition-all duration-700" />}{<circle cx={288} cy={o} r="6" fill="white" stroke="#6C4DF5" strokeWidth="2.5" className="transition-all duration-700" />}</svg>}{<div className="flex items-center gap-[18px]">{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="h-[3px] w-[14px] rounded-[2px] bg-[#6C4DF5]" />}{e.legend[0]}</span>}{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="h-[3px] w-[14px] rounded-[2px] bg-[#FF6F4F]" />}{e.legend[1]}</span>}</div>}</div>;
}
function Comp_M({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex h-[150px] flex-col gap-2 overflow-hidden rounded-[20px] bg-white/[0.68] px-5 py-[18px] ${c} ${s ? "w-full" : "w-[220px]"}`}>{<p className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">{e.label}</p>}{<p className="text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">{e.value}</p>}{<div className="h-[6px] w-full overflow-hidden rounded-[4px] bg-[rgba(108,77,245,0.12)]">{<div className="h-[6px] rounded-[4px] bg-[linear-gradient(90deg,#6C4DF5,#FF6F4F)] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
        width: `${e.percent}%`
      }} />}</div>}{<p className="text-[12px] leading-[1.4] text-[#8E879C]">{e.note}</p>}</div>;
}
function Comp_F({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex h-[150px] flex-col items-start justify-between overflow-hidden rounded-[20px] bg-white/[0.68] px-5 py-[18px] ${c} ${s ? "w-full" : "w-[220px]"}`}>{<p className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">{e.label}</p>}{<div className="flex">{a.map((e, s) => <Comp_ src={e} alt="Team member" size={30} className={s < a.length - 1 ? "-mr-2" : ""} />)}</div>}{<span className="whitespace-nowrap rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4]">{e.chip}</span>}</div>;
}
function Comp_G({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex items-center gap-4 overflow-hidden rounded-[22px] bg-white/[0.62] ${c} ${s ? "w-full flex-wrap p-4" : "h-[112px] w-[724px] px-5"}`}>{<span className="relative block w-[72px] h-[72px] shrink-0 overflow-hidden rounded-[18px]">{<C src={e.img} alt={e.name.replace("Led by ", "")} className="absolute inset-0 w-full h-full object-cover" />}</span>}{<div className="flex min-w-0 flex-1 flex-col gap-1">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{e.name}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{e.role}</p>}</div>}{<Comp_K label={e.cta} href="#contact" sweepClassName="bg-[#6C4DF5]" className={`bg-[#231833] px-[18px] py-[11px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white ${s ? "w-full justify-center" : ""}`} />}</div>;
}
function Comp_J() {
  let [e, r] = useState(0),
    n = l[e];
  return <div className="px-5 pb-6 pt-16">{<Comp_Y>{<F label="Services" />}</Comp_Y>}{<Comp_Y delay={150}>{<Comp_D className="mt-5 text-[32px] leading-[1.2]" />}</Comp_Y>}{<Comp_Y delay={220}>{<p className="mt-4 text-[15px] leading-[1.8] text-[#4E4760]">Pick a single workstream or bring us in as your full finance team. Every engagement is led by a senior CFO.</p>}</Comp_Y>}{<div className="mt-8">{<Comp_U active={e} onSelect={r} />}</div>}{<Comp_Y className="mt-6">{<div className="flex flex-col gap-3 rounded-[24px] p-4" style={{
        backgroundImage: o
      }}>{<Comp_X Comp_K={e}>{<Comp_H data={n.chart} fluid={!0} />}</Comp_X>}{<div className="grid grid-cols-2 gap-3">{<Comp_X Comp_K={e} delay={80}>{<Comp_M data={n.meter} fluid={!0} />}</Comp_X>}{<Comp_X Comp_K={e} delay={160}>{<Comp_F data={n.status} fluid={!0} />}</Comp_X>}</div>}{<Comp_X Comp_K={e} delay={240}>{<Comp_G data={n.lead} fluid={!0} />}</Comp_X>}</div>}</Comp_Y>}</div>;
}
function Comp_B() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_V(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_W({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_B() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function N({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_B() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_Y({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    l = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [o, c] = useState(!1);
  useEffect(() => {
    if (l) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_K({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: i = "text-white",
  trailing: l,
  onClick: o,
  type: c
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${i}`}>{e}</span>}</span>}{l}</React.Fragment>;
  return c ? <button type={c} onClick={o} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={o} className={Comp_X}>{Comp_P}</a>;
}
function F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function C({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<C src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function E({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M4.66669 11.3334L11.3334 4.66675M11.3334 10.0001V4.66675H6.00002" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function L({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M10 4.16675V15.8334M4.16669 10.0001H15.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>;
}
export default function Section03_Services() {
  return <N id="services" desktop={<Comp_P />} mobile={<Comp_J />} />;
}