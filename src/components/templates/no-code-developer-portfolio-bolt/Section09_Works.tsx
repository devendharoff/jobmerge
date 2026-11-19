// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return clsx(clsx(e));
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

export default Comp_C;
