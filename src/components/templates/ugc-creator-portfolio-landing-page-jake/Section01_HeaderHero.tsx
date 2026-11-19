// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";

const googleFontsUrl =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap";

const jakePhoto =
  "https://images.unsplash.com/photo-1673214846959-b249cecf4006?w=600&h=1067&fit=crop&crop=faces&q=62&fm=jpg";

const placeholderImages = ["", "", ""];

const navItems = [
  { label: "Work", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
];

const contactLink = "#contact";
const bookingLink = "#contact";

const productCards = [
  {
    kind: "serum",
    bg: "#FFD9C7",
    accent: "#FF5400",
    hook: "POV: your skin finally gets it",
    brand: "GlowLab",
  },
  {
    kind: "mist",
    bg: "#111111",
    accent: "#F9E2E1",
    hook: "3 reasons this sold out twice",
    brand: "Mellow",
  },
  {
    kind: "lipstick",
    bg: "#F8EEE8",
    accent: "#FF5400",
    hook: "Unboxing my new everyday tint",
    brand: "Petal Pop",
  },
];

const marqueeServices = [
  "UGC videos",
  "Hook variations",
  "Product photos",
  "Voiceovers",
  "Raw footage",
  "Usage rights",
];

const fontNichrome =
  "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";

function useWindowWidth() {
  const getWidth = () =>
    typeof document === "undefined" ? 1600 : document.documentElement.clientWidth;
  const [width, setWidth] = useState(getWidth);

  useEffect(() => {
    const handleResize = () => setWidth(getWidth());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return matches;
}

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function posStyle(left: number, top: number, width?: number, height?: number): React.CSSProperties {
  return {
    position: "absolute",
    left,
    top,
    width,
    height,
  };
}

/* Scaled Canvas Container for 1600px Desktop Design */
function ScaledCanvas({
  height,
  className = "",
  children,
}: {
  height: number;
  className?: string;
  children: React.ReactNode;
}) {
  const width = useWindowWidth();
  const scale = width / 1600;

  return (
    <section
      className={`relative w-full overflow-hidden ${className}`}
      style={{ height: height * scale }}
    >
      <div
        className="absolute left-0 top-0"
        style={{
          width: 1600,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </section>
  );
}

/* Animated Wavy S-Curve Boundary Decoration */
function SquigglePath({
  side,
  k = 1,
  stroke = "#FF5400",
  className = "",
}: {
  side: "left" | "right";
  k?: number;
  stroke?: string;
  className?: string;
}) {
  const i = 640 / (2 * Math.PI);
  const o = 1.7 * i;
  const ref = useRef<SVGSVGElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [dims, setDims] = useState({ top: 0, h: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animId = 0;
    const update = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const totalHeight = el.clientHeight / k;
        if (!totalHeight) return;
        const rect = el.getBoundingClientRect();
        const factor = rect.height / totalHeight;
        const top = (rect.top + window.scrollY) / factor;
        setDims((prev) =>
          Math.abs(prev.top - top) > 0.5 || Math.abs(prev.h - totalHeight) > 0.5
            ? { top, h: totalHeight }
            : prev
        );
        setScrollProgress((window.scrollY + 0.8 * window.innerHeight) / factor);
      });
    };

    update();
    const observer = new ResizeObserver(update);
    if (ref.current) observer.observe(ref.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [k]);

  const pathData = useMemo(() => {
    if (!dims.h) return null;
    const phase = side === "left" ? 0 : Math.PI;
    const dir = side === "left" ? 1 : -1;
    const startVal = (dims.top - 2 * o) / i;
    const endVal = (dims.top + dims.h + 2 * o) / i;
    const steps = Math.ceil((endVal - startVal) * 24);
    let d = "";
    const base: number[] = [];
    const cum: number[] = [];
    let totalLen = 0;
    let prevX = 0;
    let prevY = 0;

    for (let step = 0; step <= steps; step++) {
      const cur = startVal + ((endVal - startVal) * step) / steps;
      const x = 162 + 140 * dir * Math.sin(cur + phase);
      const y = i * cur - o * Math.sin(cur) - dims.top;
      if (step > 0) {
        totalLen += Math.hypot(x - prevX, y - prevY);
      }
      prevX = x;
      prevY = y;
      cum.push(totalLen);
      base.push(i * cur);
      d += `${step ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }

    return { d, base, cum, len: totalLen };
  }, [dims, side, i, o]);

  let dashFraction = 1;
  if (pathData && !prefersReduced) {
    const idx = pathData.base.findIndex((val) => val >= scrollProgress);
    dashFraction = idx < 0 ? 1 : pathData.cum[idx] / pathData.len;
  }

  return (
    <svg
      ref={ref}
      aria-hidden={true}
      className={`pointer-events-none absolute top-0 ${className}`}
      style={{
        width: 324 * k,
        height: "100%",
        [side]: (-324 * k) / 2,
      }}
      viewBox={`0 0 324 ${dims.h || 1}`}
      preserveAspectRatio="none"
      fill="none"
    >
      {pathData && (
        <path
          d={pathData.d}
          pathLength={1}
          stroke={stroke}
          strokeWidth={22}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: 1 - dashFraction,
          }}
        />
      )}
    </svg>
  );
}

/* Arrow Icon */
function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden={true}>
      <path
        d="M4 12h15M13 5.5 19.5 12 13 18.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Sparkle Star */
function SparkleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden={true}>
      <path
        d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5 4.7-.6 8.9-4.8 9.5-9.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Product Icon Graphic */
function ProductIcon({
  kind,
  accent = "#FF5400",
  className = "",
}: {
  kind: string;
  accent?: string;
  className?: string;
}) {
  const strokeColor = "#111111";
  const lightBg = "#FDF8F5";
  const commonStroke = {
    stroke: strokeColor,
    strokeWidth: 4,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  const icons: Record<string, React.ReactNode> = {
    serum: (
      <>
        <rect x="70" y="40" width="60" height="44" rx="14" fill={strokeColor} {...commonStroke} />
        <rect x="88" y="84" width="24" height="20" fill={lightBg} {...commonStroke} />
        <rect x="52" y="104" width="96" height="156" rx="26" fill={accent} {...commonStroke} />
        <rect x="70" y="150" width="60" height="64" rx="8" fill={lightBg} {...commonStroke} />
        <path d="M82 172h36M82 190h24" {...commonStroke} />
      </>
    ),
    jar: (
      <>
        <rect x="40" y="110" width="120" height="40" rx="12" fill={strokeColor} {...commonStroke} />
        <rect x="34" y="150" width="132" height="110" rx="30" fill={accent} {...commonStroke} />
        <ellipse cx="100" cy="205" rx="34" ry="24" fill={lightBg} {...commonStroke} />
        <path d="M86 205h28" {...commonStroke} />
      </>
    ),
    lipstick: (
      <>
        <path d="M78 70 122 52v70H78Z" fill={accent} {...commonStroke} />
        <rect x="70" y="122" width="60" height="40" rx="6" fill={lightBg} {...commonStroke} />
        <rect x="62" y="162" width="76" height="100" rx="14" fill={strokeColor} {...commonStroke} />
        <path d="M82 190v44" stroke={lightBg} strokeWidth={4} strokeLinecap="round" />
      </>
    ),
    tube: (
      <>
        <path d="M60 40h80l-8 170H68Z" fill={accent} {...commonStroke} />
        <path d="M60 40h80" {...commonStroke} />
        <rect x="74" y="210" width="52" height="50" rx="10" fill={strokeColor} {...commonStroke} />
        <path d="M84 90h32M88 112h24" stroke={lightBg} strokeWidth={4} strokeLinecap="round" />
      </>
    ),
    mist: (
      <>
        <rect x="84" y="36" width="32" height="34" rx="6" fill={strokeColor} {...commonStroke} />
        <path d="M70 70h60v14H70Z" fill={lightBg} {...commonStroke} />
        <rect x="56" y="84" width="88" height="176" rx="44" fill={accent} {...commonStroke} />
        <circle cx="100" cy="170" r="22" fill={lightBg} {...commonStroke} />
        <path d="M40 40c-10 6-12 16-4 22M28 30c-16 10-18 28-4 40" {...commonStroke} fill="none" />
      </>
    ),
    candle: (
      <>
        <path d="M100 40c16 18 14 34 0 40-14-6-16-22 0-40Z" fill={accent} {...commonStroke} />
        <path d="M100 80v26" {...commonStroke} />
        <rect x="46" y="106" width="108" height="154" rx="18" fill={lightBg} {...commonStroke} />
        <rect x="46" y="150" width="108" height="64" fill={accent} {...commonStroke} />
      </>
    ),
    oil: (
      <>
        <circle cx="100" cy="56" r="20" fill={strokeColor} {...commonStroke} />
        <rect x="90" y="76" width="20" height="30" fill={strokeColor} {...commonStroke} />
        <path
          d="M84 106h32l26 44v96a14 14 0 0 1-14 14H72a14 14 0 0 1-14-14v-96Z"
          fill={accent}
          {...commonStroke}
        />
        <path d="M78 190c14-14 30-14 44 0" stroke={lightBg} strokeWidth={4} strokeLinecap="round" fill="none" />
      </>
    ),
    matcha: (
      <>
        <path
          d="M42 120h116l-14 120a20 20 0 0 1-20 18H76a20 20 0 0 1-20-18Z"
          fill={lightBg}
          {...commonStroke}
        />
        <path d="M48 150h104l-6 50H54Z" fill={accent} {...commonStroke} />
        <path d="M158 140c26 0 26 44 0 44" {...commonStroke} fill="none" />
        <path d="M80 70c0 14 12 14 12 28M108 60c0 14 12 14 12 28" {...commonStroke} fill="none" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden={true}>
      {icons[kind]}
    </svg>
  );
}

/* Logo Component */
function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline gap-[0.12em] font-['Bricolage_Grotesque',sans-serif] font-[500] tracking-[-0.03em] text-[#FF5400] ${className}`}
    >
      JAKE
      <span className="inline-block h-[0.32em] w-[0.32em] translate-y-[-0.05em] rounded-full bg-current" />
      UGC
    </span>
  );
}

/* Animated Pill Button */
function ActionButton({
  label,
  href = "#",
  variant = "dark",
  size = "md",
  className = "",
  type,
}: {
  label: string;
  href?: string;
  variant?: "dark" | "orange" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  const styles = {
    dark: {
      base: "bg-[#111111] text-[#FDF8F5]",
      fill: "bg-[#FF5400]",
      text: "group-hover:text-[#111111]",
      dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]",
    },
    orange: {
      base: "bg-[#FF5400] text-[#FDF8F5]",
      fill: "bg-[#111111]",
      text: "",
      dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]",
    },
    cream: {
      base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
      fill: "bg-[#111111]",
      text: "group-hover:text-[#FDF8F5]",
      dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]",
    },
  }[variant];

  const sizing = {
    sm: { pad: "pl-4 pr-1 py-1 gap-2 text-[13px]", dot: "h-7 w-7" },
    md: { pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]", dot: "h-10 w-10" },
    lg: { pad: "pl-8 pr-2 py-2 gap-4 text-[20px]", dot: "h-14 w-14" },
  }[size];

  const ease = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

  const content = (
    <>
      <span
        className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${ease} group-hover:scale-x-100 ${styles.fill}`}
      />
      <span
        className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${ease} ${styles.text}`}
      >
        <span className={`block transition-transform ${ease} group-hover:-translate-y-full`}>
          {label}
        </span>
        <span
          className={`absolute left-0 top-full block transition-transform ${ease} group-hover:-translate-y-full`}
        >
          {label}
        </span>
      </span>
      <span
        className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${ease} ${sizing.dot} ${styles.dot}`}
      >
        <ArrowIcon className={`h-[45%] w-[45%] transition-transform ${ease} group-hover:-rotate-45`} />
      </span>
    </>
  );

  const wrapperClass = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${ease} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${sizing.pad} ${styles.base} ${className}`;

  if (type) {
    return (
      <button type={type} className={wrapperClass}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} className={wrapperClass}>
      {content}
    </a>
  );
}

/* Infinite Marquee Strip */
function InfiniteMarquee({
  children,
  copies = 4,
  duration = 30000,
  reverse = false,
  className = "",
}: {
  children: React.ReactNode;
  copies?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    const anim = el.animate(
      [
        { transform: "translateX(0)" },
        { transform: `translateX(-${100 / copies}%)` },
      ],
      {
        duration,
        iterations: Infinity,
        easing: "linear",
        direction: reverse ? "reverse" : "normal",
      }
    );

    const onEnter = () => anim.pause();
    const onLeave = () => anim.play();

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      anim.cancel();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [copies, duration, reverse, prefersReduced]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={ref} className="flex w-max">
        {Array.from({ length: copies }, (_, idx) => (
          <div key={idx} className="flex shrink-0" aria-hidden={idx > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Animated Floating Badge Pill */
function BadgePill({
  children,
  rotate = 0,
  tone = "dark",
  delay = 0,
  className = "",
  style,
}: {
  children: React.ReactNode;
  rotate?: number;
  tone?: "dark" | "orange" | "cream";
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView(0.2);
  const prefersReduced = usePrefersReducedMotion();

  const getTransform = (scaleX: number, scaleY: number, offsetY = 0, rotOffset = 0) =>
    `translateY(${offsetY}px) rotate(${rotate + rotOffset}deg) scale(${scaleX}, ${scaleY})`;

  const runWobble = (el: HTMLElement) =>
    el.animate(
      [
        { transform: getTransform(1, 1) },
        { transform: getTransform(1.12, 0.84, 4), offset: 0.18 },
        { transform: getTransform(0.9, 1.12, -26, -3), offset: 0.45 },
        { transform: getTransform(1.14, 0.86, 2, 2), offset: 0.7 },
        { transform: getTransform(0.96, 1.05, -3), offset: 0.85 },
        { transform: getTransform(1, 1) },
      ],
      { duration: 900, easing: "ease-out" }
    );

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    if (!inView) {
      el.getAnimations().forEach((a) => a.cancel());
      el.style.opacity = "0";
      return;
    }
    el.style.opacity = "1";

    const introAnim = el.animate(
      [
        { transform: getTransform(0.3, 0.3, 70, -18), opacity: 0 },
        { transform: getTransform(1.22, 0.78, -22, 4), opacity: 1, offset: 0.35 },
        { transform: getTransform(0.86, 1.16, 8, -2), offset: 0.55 },
        { transform: getTransform(1.08, 0.92, -6), offset: 0.72 },
        { transform: getTransform(0.97, 1.03, 0), offset: 0.87 },
        { transform: getTransform(1, 1), opacity: 1 },
      ],
      { duration: 1100, delay, easing: "ease-out", fill: "backwards" }
    );

    let timer = 0;
    const loop = () => {
      timer = window.setTimeout(() => {
        runWobble(el);
        loop();
      }, 3800 + 2600 * Math.random());
    };
    introAnim.onfinish = loop;

    const onHover = () => runWobble(el);
    el.addEventListener("mouseenter", onHover);

    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("mouseenter", onHover);
    };
  }, [inView, prefersReduced, delay, rotate]);

  const toneClass = {
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]",
  }[tone];

  return (
    <span
      ref={ref}
      className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${toneClass} ${className}`}
      style={{
        ...style,
        opacity: Number(inView),
        transform: getTransform(1, 1),
        willChange: "transform",
      }}
    >
      {children}
    </span>
  );
}

/* Scroll Fade In Block */
function TextFadeIn({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [ref, inView] = useInView(0.15);
  const prefersReduced = usePrefersReducedMotion();
  const visible = prefersReduced || inView;

  const transitionString = (prop: string) =>
    `${prop} 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: Number(visible),
        transform: visible ? "none" : "translateY(64px) scale(0.96)",
        filter: visible ? "none" : "blur(12px)",
        transition: prefersReduced
          ? "none"
          : [
              transitionString("opacity"),
              transitionString("transform"),
              transitionString("filter"),
            ].join(", "),
      }}
    >
      {children}
    </div>
  );
}

/* Individual Phone Mockup Card */
function PhoneCard({
  i,
  className = "",
  style,
}: {
  i: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const card = productCards[i];
  const photo = i === 1 && jakePhoto ? jakePhoto : placeholderImages[i];

  return (
    <div
      className={`overflow-hidden rounded-[34px] border-[5px] border-[#111111] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.6)] ${className}`}
      style={{ ...style, background: card.bg }}
    >
      <div className="relative h-full w-full">
        {photo ? (
          <>
            <img
              src={photo}
              alt={i === 1 ? "Jake filming a UGC video" : ""}
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
            />
            <div className="absolute inset-x-0 top-0 h-[22%] bg-[linear-gradient(to_bottom,rgba(17,17,17,0.45),transparent)]" />
          </>
        ) : (
          <ProductIcon
            kind={card.kind}
            accent={card.accent}
            className="absolute left-1/2 top-[30%] h-[58%] -translate-x-1/2"
          />
        )}
        <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-[8%] pt-[7%] text-[13px] font-semibold">
          <span className={card.bg === "#111111" || photo ? "text-[#FDF8F5]" : "text-[#111111]"}>
            @jake.ugc
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#FF5400] px-2 py-1 text-[10px] uppercase tracking-wider text-[#FDF8F5]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FDF8F5]" />
            Rec
          </span>
        </div>
        <div
          className={`absolute left-[8%] right-[8%] top-[17%] -rotate-2 rounded-[12px] bg-[#FDF8F5] px-3 py-2 text-center text-[15px] font-semibold leading-tight text-[#111111] shadow-[0_6px_0_#111111] ${
            photo ? "hidden" : ""
          }`}
        >
          {card.hook}
        </div>
      </div>
    </div>
  );
}

/* Phone Mockup Trio Group */
function PhoneTrio({ mobile = false }: { mobile?: boolean }) {
  const [ref, inView] = useInView(0.05);
  const prefersReduced = usePrefersReducedMotion();
  const visible = prefersReduced || inView;

  const positions = mobile
    ? [
        { x: "4%", y: 56, r: -10 },
        { x: "29%", y: 0, r: 0 },
        { x: "62%", y: 56, r: 10 },
      ]
    : [
        { x: 460, y: 700, r: -10 },
        { x: 650, y: 590, r: 0 },
        { x: 890, y: 700, r: 10 },
      ];

  return (
    <div
      ref={ref}
      className={
        mobile
          ? "relative h-[330px] overflow-hidden"
          : "pointer-events-none absolute inset-0"
      }
    >
      {positions.map((pos, idx) => (
        <div
          key={idx}
          className="group pointer-events-auto absolute"
          style={{
            left: pos.x,
            top: pos.y,
            ...(mobile
              ? { width: idx === 1 ? "42%" : "34%", aspectRatio: "9 / 16" }
              : idx === 1
              ? { width: 300, height: 533 }
              : { width: 250, height: 444 }),
            zIndex: idx === 1 ? 2 : 1,
            transform: visible
              ? `rotate(${pos.r}deg)`
              : `translateY(${mobile ? 200 : 320}px) rotate(${2 * pos.r}deg)`,
            transition: prefersReduced
              ? "none"
              : `transform 1300ms cubic-bezier(0.16,1,0.3,1) ${200 + 120 * idx}ms`,
          }}
        >
          <PhoneCard
            i={idx}
            className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6"
          />
        </div>
      ))}
    </div>
  );
}

/* Desktop Header */
function DesktopHeader() {
  return (
    <header className="z-50" style={posStyle(0, 0, 1600, 96)}>
      <div className="relative h-full w-full">
        <nav className="absolute left-[40px] top-[26px] flex gap-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full bg-[#FDF8F5] px-5 py-[11px] text-[15px] font-medium text-[#111111] shadow-[0_0_0_1px_rgba(17,17,17,0.1)] transition-colors duration-300 hover:bg-[#111111] hover:text-[#FDF8F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#top"
          className="absolute left-1/2 top-[24px] -translate-x-1/2 text-[38px]"
          aria-label="Home"
        >
          <BrandLogo />
        </a>
        <div className="absolute right-[40px] top-[22px] flex items-center gap-6">
          <div className="text-right text-[13px] font-medium leading-[1.3]">
            <span className="block">Booking Nov – Dec ’26</span>
            <span className="block text-[#111111]/60">Replies within 24h</span>
          </div>
          <ActionButton label="Let’s Talk" href={contactLink} />
        </div>
      </div>
    </header>
  );
}

/* Mobile Header */
function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-5 pt-4">
      <div className="flex items-center justify-between">
        <a href="#top" className="text-[28px]" aria-label="Home">
          <BrandLogo />
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="relative grid h-11 w-11 place-items-center rounded-[10px] border-2 border-[#FF5400] bg-[#F9E2E1]"
        >
          <span
            className={`absolute h-[2px] w-5 bg-[#FF5400] transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            className={`absolute h-[2px] w-5 bg-[#FF5400] transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </div>
      <div
        className="mt-3 overflow-hidden rounded-[24px] bg-[#111111] transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ maxHeight: open ? 420 : 0, opacity: open ? 1 : 0 }}
      >
        <div className="flex flex-col gap-1 p-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`${fontNichrome} py-1 text-[44px] font-[800] uppercase leading-none text-[#FDF8F5]`}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-4" onClick={() => setOpen(false)}>
            <ActionButton label="Let’s Talk" href={contactLink} variant="orange" />
          </div>
        </div>
      </div>
    </header>
  );
}

/* Marquee Bar Component */
function ServicesMarquee({ className = "" }: { className?: string }) {
  return (
    <InfiniteMarquee copies={4} duration={26000} className={className}>
      {marqueeServices.map((service) => (
        <span
          key={service}
          className={`${fontNichrome} flex items-center gap-8 pr-8 font-[800] uppercase text-[#FDF8F5]`}
        >
          {service}
          <SparkleIcon className="h-[0.55em] w-[0.55em] text-[#111111]" />
        </span>
      ))}
    </InfiniteMarquee>
  );
}

/* Desktop Hero Section */
function DesktopHero() {
  return (
    <>
      <ScaledCanvas height={1000} className="bg-[#F9E2E1]">
        <SquigglePath side="left" className="-z-10" />
        <SquigglePath side="right" className="-z-10" />

        {/* Big Headline */}
        <h1
          className={`${fontNichrome} text-center font-[800] uppercase leading-[0.84] text-[#FF5400]`}
          style={{ ...posStyle(0, 150, 1600), fontSize: 184 }}
        >
          <TextFadeIn>Scroll-</TextFadeIn>
          <TextFadeIn delay={120}>stopping</TextFadeIn>
          <TextFadeIn delay={240}>UGC</TextFadeIn>
        </h1>

        {/* Floating Badges */}
        <BadgePill rotate={-8} delay={500} className="text-[22px]" style={posStyle(430, 200)}>
          Hi, I’m Jake Morrison
        </BadgePill>
        <BadgePill rotate={6} delay={650} className="text-[22px]" style={posStyle(1010, 345)}>
          for Beauty &amp; Lifestyle brands
        </BadgePill>
        <BadgePill
          rotate={-5}
          delay={800}
          tone="orange"
          className="text-[22px] shadow-[0_0_0_3px_#F9E2E1]"
          style={posStyle(470, 470)}
        >
          UGC creator · Dhaka
        </BadgePill>

        {/* Intro Copy & CTAs */}
        <TextFadeIn delay={300} style={posStyle(80, 640, 380)}>
          <p className="text-[21px] font-medium leading-[1.35]">
            I make short, honest videos that feel like a friend’s recommendation — and make people stop, watch and buy.
          </p>
          <div className="mt-8 flex gap-3">
            <ActionButton label="Work With Me" href={contactLink} />
            <ActionButton label="Book a Call" href={bookingLink} variant="cream" />
          </div>
        </TextFadeIn>

        {/* Stats on Right */}
        <TextFadeIn delay={420} style={posStyle(1180, 652, 340)} className="text-right">
          <div className="flex justify-end gap-10">
            <div>
              <div className={`${fontNichrome} text-[72px] font-[800] leading-none text-[#FF5400]`}>
                180+
              </div>
              <div className="mt-1 text-[14px] font-medium">videos delivered</div>
            </div>
            <div>
              <div className={`${fontNichrome} text-[72px] font-[800] leading-none text-[#FF5400]`}>
                40+
              </div>
              <div className="mt-1 text-[14px] font-medium">happy brands</div>
            </div>
          </div>
          <p className="mt-6 text-[15px] leading-[1.4] text-[#111111]/70">
            Skincare · Makeup · Haircare · Home &amp; lifestyle
          </p>
        </TextFadeIn>

        {/* Center Phone Mockups */}
        <PhoneTrio />

        {/* Bottom Marquee Strip */}
        <div className="absolute bottom-0 left-0 right-0 flex h-[76px] items-center bg-[#FF5400] text-[40px]">
          <ServicesMarquee />
        </div>

        {/* Desktop Header Navigation */}
        <DesktopHeader />
      </ScaledCanvas>
    </>
  );
}

/* Mobile Hero Section */
function MobileHero() {
  return (
    <div className="relative">
      <MobileHeader />
      <section className="relative isolate overflow-hidden bg-[#F9E2E1] pt-[104px]">
        <SquigglePath side="left" k={0.42} className="-z-10" />
        <SquigglePath side="right" k={0.42} className="-z-10" />

        <div className="relative px-5 text-center">
          <BadgePill rotate={-6} className="text-[14px]">
            Hi, I’m Jake Morrison
          </BadgePill>

          <h1
            className={`${fontNichrome} mt-3 text-[clamp(64px,21vw,120px)] font-[800] uppercase leading-[0.84] text-[#FF5400]`}
          >
            <TextFadeIn>Scroll-</TextFadeIn>
            <TextFadeIn delay={120}>stopping</TextFadeIn>
            <TextFadeIn delay={240}>UGC</TextFadeIn>
          </h1>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <BadgePill rotate={4} delay={300} className="text-[14px]">
              for Beauty &amp; Lifestyle brands
            </BadgePill>
            <BadgePill rotate={-4} delay={420} tone="orange" className="text-[14px]">
              UGC creator · Dhaka
            </BadgePill>
          </div>

          <TextFadeIn delay={200}>
            <p className="mx-auto mt-6 max-w-[340px] text-[17px] font-medium leading-[1.4]">
              I make short, honest videos that feel like a friend’s recommendation — and make people stop, watch and buy.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ActionButton label="Work With Me" href={contactLink} />
              <ActionButton label="Book a Call" href={bookingLink} variant="cream" />
            </div>
          </TextFadeIn>
        </div>

        <div className="mt-10">
          <PhoneTrio mobile={true} />
        </div>

        <div className="relative flex h-[56px] items-center bg-[#FF5400] text-[26px]">
          <ServicesMarquee />
        </div>
      </section>
    </div>
  );
}

/* Main Section01_HeaderHero Component */
export default function Section01_HeaderHero() {
  useEffect(() => {
    if (document.querySelector(`link[href="${googleFontsUrl}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = googleFontsUrl;
    document.head.appendChild(link);
  }, []);

  const width = useWindowWidth();
  const isDesktop = width >= 768;

  return (
    <div
      id="top"
      className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased"
    >
      {isDesktop ? <DesktopHero /> : <MobileHero />}
    </div>
  );
}
