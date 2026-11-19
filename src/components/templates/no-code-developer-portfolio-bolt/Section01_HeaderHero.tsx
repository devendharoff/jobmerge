// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_F(...e) {
  return clsx(clsx(e));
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

export default Comp_G;
