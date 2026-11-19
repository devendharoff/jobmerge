// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return clsx(clsx(e));
}
function Comp_C({
  percentage: e,
  isActive: i
}) {
  let n = parseInt(e, 10) || 0,
    [a, l] = useState(n);
  return s.default.useEffect(() => {
    if (i) {
      let e;
      if (0 === n) return;
      let t = performance.now(),
        s = i => {
          let a = Math.min((i - t) / 1e3, 1);
          l(Math.floor((1 - Math.pow(1 - a, 3)) * (n - 0) + 0)), a < 1 ? e = requestAnimationFrame(s) : l(n);
        };
      return e = requestAnimationFrame(s), () => cancelAnimationFrame(e);
    }
    l(n);
  }, [i, n]), <span>{a}%</span>;
}
let d = [{
  id: "skill-1",
  name: "Figma",
  percentage: "98%"
}, {
  id: "skill-2",
  name: "Adobe XD",
  percentage: "72%"
}, {
  id: "skill-3",
  name: "Frammer",
  percentage: "94%"
}, {
  id: "skill-4",
  name: "Prototyping",
  percentage: "92%"
}, {
  id: "skill-5",
  name: "Wireframing",
  percentage: "89%"
}, {
  id: "skill-6",
  name: "Photoshop",
  percentage: "96%"
}];

export default Comp_C;
