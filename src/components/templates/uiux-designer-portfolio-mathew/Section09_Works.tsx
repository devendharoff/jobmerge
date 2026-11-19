// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return clsx(clsx(e));
}
let d = [{
  id: "price-1",
  title: "Landing Pages",
  subheading: "Perfect for small business and startups.",
  urgencyDays: "4-6 days",
  monthlyPrice: "499",
  annualPrice: "399",
  billedAs: "Project",
  features: [{
    text: "1 Landing Page",
    included: !0
  }, {
    text: "Design and Development",
    included: !0
  }, {
    text: "Responsive Layout",
    included: !0
  }, {
    text: "Access Design Resources",
    included: !0
  }, {
    text: "Projects Management",
    included: !1
  }, {
    text: "Pause or Cancel Anytime",
    included: !1
  }, {
    text: "Email Support",
    included: !1
  }]
}, {
  id: "price-2",
  title: "Full Website",
  subheading: "Advanced tools for growing teams.",
  urgencyDays: "2 - 3 weeks",
  monthlyPrice: "1299",
  annualPrice: "1099",
  billedAs: "Project",
  features: [{
    text: "3-5 Pages Website",
    included: !0
  }, {
    text: "Design and Development",
    included: !0
  }, {
    text: "15-20 Days Delivery",
    included: !0
  }, {
    text: "Access Design Resources",
    included: !0
  }, {
    text: "Full Projects Management",
    included: !0
  }, {
    text: "Pause or Cancel Anytime",
    included: !0
  }, {
    text: "Email Support 24/7",
    included: !0
  }]
}];

export default Comp_C;
