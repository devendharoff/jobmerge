// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return clsx(clsx(e));
}
let c = [{
  id: "award-1",
  title: "Best UI Experience",
  subheading: "by AWWWARDS",
  year: "2024"
}, {
  id: "award-2",
  title: "Top Web Design Project",
  subheading: "by CSS Design Awards",
  year: "2023"
}, {
  id: "award-3",
  title: "Creative Design Recognition",
  subheading: "by Behance Curated",
  year: "2024"
}, {
  id: "award-4",
  title: "UI/UX Excellence Award",
  subheading: "by FWA (Favourite Website Awards)",
  year: "2022"
}];

export default Comp_X;
