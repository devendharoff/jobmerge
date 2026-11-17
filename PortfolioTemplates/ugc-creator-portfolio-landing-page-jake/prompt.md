## Add Template: Ugc Creator Portfolio Landing Page Jake

### File 1 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section01_HeaderHero.tsx

```tsx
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

```

### File 2 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section02_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    text: "Skincare nerd",
    rotate: -7,
    left: 1010,
    top: 300
  }, {
    text: "Hook obsessed",
    rotate: 6,
    left: 300,
    top: 540
  }, {
    text: "Camera-ready, always",
    rotate: -4,
    left: 960,
    top: 730
  }],
  a = ["Beauty", "Skincare", "Haircare", "Fashion", "Home & lifestyle", "Wellness"];
function Comp_I({
  className: e = "",
  style: r
}) {
  let [n, a] = function (e = .85, t = .4) {
      let r = useRef(null),
        [n, a] = useState(0);
      return useEffect(() => {
        let s = 0,
          n = () => {
            cancelAnimationFrame(s), s = requestAnimationFrame(() => {
              let s = r.current;
              if (!s) return;
              let n = s.getBoundingClientRect(),
                Comp_I = window.innerHeight;
              a(Math.min(1, Math.max(0, (Comp_I * e - n.top) / (n.height + Comp_I * (e - t)))));
            });
          };
        return n(), window.addEventListener("scroll", n, {
          passive: !0
        }), window.addEventListener("resize", n), () => {
          cancelAnimationFrame(s), window.removeEventListener("scroll", n), window.removeEventListener("resize", n);
        };
      }, [e, t]), [r, n];
    }(.82, .5),
    Comp_O = Comp_M(),
    Comp_L = "I’m Jake, a UGC creator from Dhaka making beauty, skincare and lifestyle videos that feel like a friend’s recommendation, not an ad. Brands choose me for hooks that stop the scroll, honest reviews that build trust, and edits that are ready to run.".split(" "),
    c = Comp_O ? Comp_L.length + 3 : Math.round(a * (Comp_L.length + 3));
  return <p ref={n} className={e} style={r}>{Comp_L.map((e, s) => <span style={{
      color: s < c - 3 ? "#111111" : s < c ? "#FF5400" : "rgba(255,84,0,0.38)",
      transition: "color 300ms ease"
    }}>{e} </span>)}</p>;
}
function Comp_O() {
  return <Comp_U height={1e3} className="bg-[#FDF8F5]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_P style={Comp_H(0, 150, 1600)} className="text-center">{<Comp_B>A bit about me</Comp_B>}</Comp_P>}{<Comp_I className={`${c} text-center font-[700] tracking-[-0.01em]`} style={{
      ...Comp_H(170, 210, 1260),
      fontSize: 82,
      lineHeight: "88px"
    }} />}{n.map((e, s) => <Comp_G rotate={e.rotate} tone="orange" delay={300 + 150 * s} className="text-[22px] shadow-[0_0_0_4px_#FDF8F5]" style={Comp_H(e.left, e.top)}>{e.text}</Comp_G>)}{<div className="flex justify-center gap-3" style={Comp_H(0, 840, 1600)}>{a.map((e, s) => <Comp_P delay={90 * s}>{<span className="inline-block rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-[16px] font-medium transition-colors duration-300 hover:bg-[#111111] hover:text-[#FDF8F5]">{e}</span>}</Comp_P>)}</div>}</Comp_U>;
}
function Comp_L() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20 text-center">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_P>{<Comp_B>A bit about me</Comp_B>}</Comp_P>}{<Comp_I className={`${c} mt-6 text-[38px] font-[700] leading-[1.05] tracking-[-0.01em]`} />}{<div className="mt-6 flex flex-wrap justify-center gap-2">{n.map((e, s) => <Comp_G rotate={e.rotate / 2} tone="orange" delay={120 * s} className="text-[14px]">{e.text}</Comp_G>)}</div>}{<div className="mt-8 flex flex-wrap justify-center gap-2">{a.map(e => <span className="rounded-full border-[1.5px] border-[#111111] px-4 py-2 text-[14px] font-medium">{e}</span>)}</div>}</section>;
}
let c = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_D() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_H(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_D() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_X({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_M() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_F(e = .15) {
  let t = useRef(null),
    [r, n] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
      threshold: e
    });
    return r.observe(s), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_P({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_F(.15),
    Comp_O = Comp_M(),
    Comp_L = Comp_O || Comp_I,
    c = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_L ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [c("opacity"), c("transform"), c("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  rotate: r = 0,
  tone: n = "dark",
  delay: a = 0,
  className: Comp_I = "",
  style: Comp_O
}) {
  let [Comp_L, c] = Comp_F(.2),
    Comp_D = Comp_M(),
    Comp_H = (e, t, s = 0, n = 0) => `translateY(${s}px) rotate(${r + n}deg) scale(${e}, ${t})`,
    Comp_U = e => e.animate([{
      transform: Comp_H(1, 1)
    }, {
      transform: Comp_H(1.12, .84, 4),
      offset: .18
    }, {
      transform: Comp_H(.9, 1.12, -26, -3),
      offset: .45
    }, {
      transform: Comp_H(1.14, .86, 2, 2),
      offset: .7
    }, {
      transform: Comp_H(.96, 1.05, -3),
      offset: .85
    }, {
      transform: Comp_H(1, 1)
    }], {
      duration: 900,
      easing: "ease-out"
    });
  return useEffect(() => {
    let e = Comp_L.current;
    if (!e || Comp_D) return;
    if (!c) {
      e.getAnimations().forEach(e => e.cancel()), e.style.opacity = "0";
      return;
    }
    e.style.opacity = "1";
    let t = e.animate([{
        transform: Comp_H(.3, .3, 70, -18),
        opacity: 0
      }, {
        transform: Comp_H(1.22, .78, -22, 4),
        opacity: 1,
        offset: .35
      }, {
        transform: Comp_H(.86, 1.16, 8, -2),
        offset: .55
      }, {
        transform: Comp_H(1.08, .92, -6),
        offset: .72
      }, {
        transform: Comp_H(.97, 1.03, 0),
        offset: .87
      }, {
        transform: Comp_H(1, 1),
        opacity: 1
      }], {
        duration: 1100,
        delay: a,
        easing: "ease-out",
        fill: "backwards"
      }),
      s = 0,
      r = () => {
        s = window.setTimeout(() => {
          Comp_U(e), r();
        }, 3800 + 2600 * Math.random());
      };
    t.onfinish = r;
    let n = () => Comp_U(e);
    return e.addEventListener("mouseenter", n), () => {
      window.clearTimeout(s), e.removeEventListener("mouseenter", n);
    };
  }, [c, Comp_D]), <span ref={Comp_L} className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${{
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]"
  }[n]} ${Comp_I}`} style={{
    ...Comp_O,
    opacity: +!!Comp_D,
    transform: Comp_H(1, 1),
    willChange: "transform"
  }}>{e}</span>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    c = Comp_M(),
    [Comp_D, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - a) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: a,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_F = useMemo(() => {
      if (!Comp_D.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.Comp_H + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        c = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), c.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: c,
        cum: Comp_H,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_F && !c) {
    let e = Comp_F.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_F.cum[e] / Comp_F.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_F && <path d={Comp_F.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section02_Testimonials() {
  return <Comp_X id="about" desktop={<Comp_O />} mobile={<Comp_L />} />;
}
```

### File 3 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section03_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = ["All", "Unboxing", "Review", "Tutorial", "Hook variations"],
  a = {
    All: "videos",
    Unboxing: "unboxings",
    Review: "reviews",
    Tutorial: "tutorials",
    "Hook variations": "hooks"
  },
  i = [{
    brand: "GlowLab",
    product: "Niacinamide serum",
    category: "Review",
    hook: "I tested this serum for 30 days…",
    views: "1.2M",
    likes: "84K",
    kind: "serum",
    bg: "#FFD9C7",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Petal Pop",
    product: "Lip & cheek tint",
    category: "Unboxing",
    hook: "Unboxing the tint everyone’s asking about",
    views: "640K",
    likes: "41K",
    kind: "lipstick",
    bg: "#F9E2E1",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1623676553419-486d2c543386?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Kōra Skin",
    product: "Daily SPF 50",
    category: "Tutorial",
    hook: "How I layer SPF without the white cast",
    views: "890K",
    likes: "57K",
    kind: "tube",
    bg: "#111111",
    accent: "#FFD9C7",
    thumb: "https://images.unsplash.com/photo-1689414748960-0498d6675f20?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Mellow",
    product: "Vanilla body mist",
    category: "Hook variations",
    hook: "Stop scrolling if you love vanilla",
    views: "2.1M",
    likes: "132K",
    kind: "mist",
    bg: "#FF5400",
    accent: "#F9E2E1",
    thumb: "https://images.unsplash.com/photo-1662748716967-88fea581d239?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Lumi",
    product: "Rosemary hair oil",
    category: "Review",
    hook: "Honest review after 8 weeks of oiling",
    views: "760K",
    likes: "49K",
    kind: "oil",
    bg: "#F8EEE8",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1608571423539-e951b9b3871e?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Fern Home",
    product: "Fig & cedar candle",
    category: "Unboxing",
    hook: "The candle that made my room a mood",
    views: "410K",
    likes: "26K",
    kind: "candle",
    bg: "#FFD9C7",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1612293905607-b003de9e54fb?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Daybreak",
    product: "Gel cleanser",
    category: "Tutorial",
    hook: "My 3-step morning routine (60 sec)",
    views: "1.5M",
    likes: "98K",
    kind: "jar",
    bg: "#F9E2E1",
    accent: "#111111",
    thumb: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Sora Tea",
    product: "Ceremonial matcha",
    category: "Hook variations",
    hook: "POV: you quit coffee for this",
    views: "980K",
    likes: "63K",
    kind: "matcha",
    bg: "#111111",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1785711571852-8edfd71e92ef?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }];
function Comp_O({
  Comp_V: e,
  compact: r = !1
}) {
  let [n, a] = useState(!1),
    i = "#111111" === e.bg || "#FF5400" === e.bg;
  return <div className="group relative h-full w-full cursor-pointer overflow-hidden rounded-[28px] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_30px_50px_-28px_rgba(17,17,17,0.6)]" style={{
    background: e.bg
  }} onMouseEnter={() => a(!0)} onMouseLeave={() => a(!1)}>{e.thumb ? <img src={e.thumb} alt={`${e.brand} ${e.product}`} className="absolute inset-0 h-full w-full object-cover" /> : <Comp_Y kind={e.kind} accent={e.accent} className="absolute left-1/2 top-[30%] h-[46%] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />}{e.video && n && <video src={e.video} poster={e.thumb || void 0} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="absolute inset-0 h-full w-full object-cover" />}{<div className={`absolute left-0 right-0 top-0 flex items-center gap-2 font-semibold ${r ? "p-2.5 text-[11px]" : "p-4 text-[13px]"} ${i ? "text-[#FDF8F5]" : "text-[#111111]"}`}>{<span className={`rounded-full border-2 border-current bg-[#FF5400] ${r ? "h-5 w-5" : "h-7 w-7"}`} />}@jake.ugc</div>}{<div className={`absolute -rotate-2 rounded-[12px] bg-[#FDF8F5] text-center font-semibold ${r ? "left-2.5 right-2.5 top-[13%] px-2 py-1.5 text-[11.5px]" : "left-4 right-4 top-[15%] px-3 py-2 text-[15px]"} leading-tight text-[#111111] shadow-[0_5px_0_#111111]`}>{e.hook}</div>}{<div className={`absolute right-3 top-[52%] ${r ? "hidden" : "flex"} flex-col items-center gap-1 text-[12px] font-semibold ${i ? "text-[#FDF8F5]" : "text-[#111111]"}`}>{<N className="h-6 w-6" />}{e.likes}</div>}{<span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-[#FDF8F5]/90 text-[#111111] opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100">{<F className="ml-1 h-7 w-7" />}</span>}{<div className={`absolute bottom-0 left-0 right-0 bg-[linear-gradient(to_top,rgba(17,17,17,0.82),transparent)] text-[#FDF8F5] ${r ? "p-2.5 pt-10" : "p-4 pt-14"}`}>{<div className={`flex items-center justify-between font-semibold uppercase tracking-[0.06em] ${r ? "text-[9px]" : "text-[12px]"}`}>{<span className="rounded-full bg-[#FF5400] px-2.5 py-1">{e.category}</span>}{<span className="flex items-center gap-1">{<F className="h-3 w-3" />}{e.views}</span>}</div>}{<div className={`${h} mt-2 font-[800] uppercase leading-none ${r ? "text-[22px]" : "text-[30px]"}`}>{e.brand}</div>}{<div className={`text-[#FDF8F5]/75 ${r ? "text-[11px]" : "text-[14px]"}`}>{e.product}</div>}</div>}</div>;
}
function Comp_L({
  active: e,
  onChange: s,
  className: r = ""
}) {
  return <div className={`flex flex-wrap gap-2 ${r}`} role="tablist">{n.map(r => {
      let n = "All" === r ? i.length : i.filter(e => e.category === r).length,
        a = e === r;
      return <button type="button" role="tab" aria-selected={a} onClick={() => s(r)} className={`rounded-full border-[1.5px] px-5 py-2.5 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-95 ${a ? "border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#FDF8F5]"}`}>{r}{<sup className="ml-1 text-[10px]">{n}</sup>}</button>;
    })}</div>;
}
function Comp_C() {
  let [e, r] = useState("All"),
    n = i.map(t => "All" === e || t.category === e),
    Comp_C = 0,
    Comp_D = n.map(e => e ? Comp_C++ : -1);
  return <Comp_M height={1820} className="bg-[#F8EEE8]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_G style={Comp_X(80, 150, 360)}>{<Comp_V>Portfolio</Comp_V>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Vertical 9:16 videos made for TikTok, Reels and paid social. Hover a card to play.</p>}</Comp_G>}{<Comp_G delay={200} style={Comp_X(560, 120, 960)}>{<h2 className={`${h} text-[124px] font-[800] uppercase leading-[0.86]`}>Videos that do{<br />}{<span className="text-[#FF5400]">the selling</span>}</h2>}</Comp_G>}{<Comp_G delay={300} style={Comp_X(80, 380, 1440)}>{<Comp_L active={e} onChange={r} />}</Comp_G>}{i.map((e, s) => {
      let r = Comp_D[s],
        n = r >= 0,
        a = n ? r : s,
        i = Math.floor(a / 4);
      return <div style={{
        ...Comp_X(80 + a % 4 * 371, 470 + 628 * i, 326, 580),
        opacity: +!!n,
        transform: n ? "none" : "scale(0.85)",
        pointerEvents: n ? "auto" : "none",
        transition: "left 700ms cubic-bezier(0.16,1,0.3,1), top 700ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)"
      }}>{<Comp_G delay={s % 4 * 100} className="h-full w-full">{<Comp_O Comp_V={e} />}</Comp_G>}</div>;
    })}{<div style={{
      ...Comp_X(80 + Comp_C % 4 * 371, 470 + 628 * Math.floor(Comp_C / 4), 326, 580),
      opacity: +(Comp_C < i.length),
      transform: Comp_C < i.length ? "none" : "scale(0.85)",
      pointerEvents: Comp_C < i.length ? "auto" : "none",
      transition: "opacity 500ms ease 200ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 200ms"
    }} className="flex flex-col justify-between rounded-[28px] bg-[#FF5400] p-7 text-[#FDF8F5]">{<span className="text-[14px] font-semibold uppercase tracking-[0.04em]">Your brand next?</span>}{<span className={`${h} text-[64px] font-[800] uppercase leading-[0.88]`}>Want {a[e]} like these?</span>}{<Comp_B label="Let’s talk" href="#contact" className="self-start" />}</div>}</Comp_M>;
}
function Comp_D() {
  let [e, r] = useState("All"),
    n = i.filter(t => "All" === e || t.category === e);
  return <section className="isolate overflow-hidden relative bg-[#F8EEE8] px-5 py-20">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_G>{<Comp_V>Portfolio</Comp_V>}{<h2 className={`${h} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Videos that do {<span className="text-[#FF5400]">the selling</span>}</h2>}</Comp_G>}{<div className="-mx-5 mt-6 overflow-x-auto px-5 [scrollbar-width:none]">{<Comp_L active={e} onChange={r} className="w-max flex-nowrap" />}</div>}{<div className="mt-6 grid grid-cols-2 gap-3">{n.map((s, r) => <Comp_G delay={r % 2 * 100} className="aspect-[9/16]">{<Comp_O Comp_V={s} compact={!0} />}</Comp_G>)}</div>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_U() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_G({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let [i, Comp_O] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_P(),
    Comp_C = Comp_L || Comp_O,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let i = 640 / (2 * Math.PI),
    Comp_O = 1.7 * i,
    Comp_L = useRef(null),
    Comp_C = Comp_P(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - a) > .5 || Math.abs(e.h - t) > .5 ? {
            top: a,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / i,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / i,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, i, Comp_O]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_B({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: i
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    Comp_L = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    Comp_C = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${Comp_O.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${Comp_L.dot} ${Comp_O.dot}`}>{<Comp_W className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${Comp_O.base} ${a}`;
  return i ? <button type={i} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function Comp_V({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />}</svg>;
}
function Comp_Y({
  kind: e,
  accent: s = "#FF5400",
  className: r = ""
}) {
  let n = "#111111",
    a = "#FDF8F5",
    i = {
      stroke: n,
      strokeWidth: 4,
      strokeLinejoin: "round",
      strokeLinecap: "round"
    },
    Comp_O = {
      serum: <React.Fragment>{<rect Comp_X="70" Comp_Y="40" width="60" height="44" rx="14" fill={n} {...i} />}{<rect Comp_X="88" Comp_Y="84" width="24" height="20" fill={a} {...i} />}{<rect Comp_X="52" Comp_Y="104" width="96" height="156" rx="26" fill={s} {...i} />}{<rect Comp_X="70" Comp_Y="150" width="60" height="64" rx="8" fill={a} {...i} />}{<path d="M82 172h36M82 190h24" {...i} />}</React.Fragment>,
      jar: <React.Fragment>{<rect Comp_X="40" Comp_Y="110" width="120" height="40" rx="12" fill={n} {...i} />}{<rect Comp_X="34" Comp_Y="150" width="132" height="110" rx="30" fill={s} {...i} />}{<ellipse cx="100" cy="205" rx="34" ry="24" fill={a} {...i} />}{<path d="M86 205h28" {...i} />}</React.Fragment>,
      lipstick: <React.Fragment>{<path d="M78 70 122 52v70H78Z" fill={s} {...i} />}{<rect Comp_X="70" Comp_Y="122" width="60" height="40" rx="6" fill={a} {...i} />}{<rect Comp_X="62" Comp_Y="162" width="76" height="100" rx="14" fill={n} {...i} />}{<path d="M82 190v44" stroke={a} strokeWidth={4} strokeLinecap="round" />}</React.Fragment>,
      tube: <React.Fragment>{<path d="M60 40h80l-8 170H68Z" fill={s} {...i} />}{<path d="M60 40h80" {...i} />}{<rect Comp_X="74" Comp_Y="210" width="52" height="50" rx="10" fill={n} {...i} />}{<path d="M84 90h32M88 112h24" stroke={a} strokeWidth={4} strokeLinecap="round" />}</React.Fragment>,
      mist: <React.Fragment>{<rect Comp_X="84" Comp_Y="36" width="32" height="34" rx="6" fill={n} {...i} />}{<path d="M70 70h60v14H70Z" fill={a} {...i} />}{<rect Comp_X="56" Comp_Y="84" width="88" height="176" rx="44" fill={s} {...i} />}{<circle cx="100" cy="170" r="22" fill={a} {...i} />}{<path d="M40 40c-10 6-12 16-4 22M28 30c-16 10-18 28-4 40" {...i} fill="none" />}</React.Fragment>,
      candle: <React.Fragment>{<path d="M100 40c16 18 14 34 0 40-14-6-16-22 0-40Z" fill={s} {...i} />}{<path d="M100 80v26" {...i} />}{<rect Comp_X="46" Comp_Y="106" width="108" height="154" rx="18" fill={a} {...i} />}{<rect Comp_X="46" Comp_Y="150" width="108" height="64" fill={s} {...i} />}</React.Fragment>,
      oil: <React.Fragment>{<circle cx="100" cy="56" r="20" fill={n} {...i} />}{<rect Comp_X="90" Comp_Y="76" width="20" height="30" fill={n} {...i} />}{<path d="M84 106h32l26 44v96a14 14 0 0 1-14 14H72a14 14 0 0 1-14-14v-96Z" fill={s} {...i} />}{<path d="M78 190c14-14 30-14 44 0" stroke={a} strokeWidth={4} strokeLinecap="round" fill="none" />}</React.Fragment>,
      matcha: <React.Fragment>{<path d="M42 120h116l-14 120a20 20 0 0 1-20 18H76a20 20 0 0 1-20-18Z" fill={a} {...i} />}{<path d="M48 150h104l-6 50H54Z" fill={s} {...i} />}{<path d="M158 140c26 0 26 44 0 44" {...i} fill="none" />}{<path d="M80 70c0 14 12 14 12 28M108 60c0 14 12 14 12 28" {...i} fill="none" />}</React.Fragment>
    };
  return <svg viewBox="0 0 200 300" className={r} aria-hidden={!0}>{Comp_O[e]}</svg>;
}
function N({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.8 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4Z" fill="currentColor" />}</svg>;
}
export default function Section03_Testimonials() {
  return <Comp_F id="portfolio" desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 4 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section04_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    name: "GlowLab",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[800] tracking-[-0.04em]"
  }, {
    name: "petal pop",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[500] italic lowercase"
  }, {
    name: "KŌRA SKIN",
    logo: "",
    style: "font-['Inter_Tight'] font-[600] tracking-[0.28em] text-[0.62em]"
  }, {
    name: "Mellow",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[400] [font-stretch:75%] uppercase tracking-[0.06em]"
  }, {
    name: "lumi.",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[700] lowercase"
  }, {
    name: "Fern Home",
    logo: "",
    style: "font-['Inter_Tight'] font-[500] tracking-[-0.02em]"
  }, {
    name: "SORA TEA",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[800] [font-stretch:75%] tracking-[0.04em]"
  }, {
    name: "Daybreak",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[600] italic"
  }, {
    name: "ŪNA beauty",
    logo: "",
    style: "font-['Inter_Tight'] font-[600] uppercase tracking-[0.14em] text-[0.62em]"
  }, {
    name: "Bloom & Co.",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[500] tracking-[-0.03em]"
  }];
function Comp_A({
  Comp_B: e,
  mobile: s = !1
}) {
  return <div className={`group mr-4 grid shrink-0 place-items-center rounded-[24px] border-[1.5px] border-[#111111]/15 bg-[#FDF8F5] text-[#111111] transition-colors duration-300 hover:border-[#FF5400] hover:bg-[#FF5400] hover:text-[#FDF8F5] ${s ? "h-[84px] w-[180px] text-[26px]" : "h-[132px] w-[300px] text-[42px]"}`}>{e.logo ? <img src={e.logo} alt={e.name} className="max-h-[46%] max-w-[64%] object-contain" /> : <span className={`${e.style} leading-none transition-transform duration-500 group-hover:scale-110`}>{e.name}</span>}</div>;
}
let i = n.slice(0, 5),
  o = n.slice(5);
function Comp_L() {
  return <Comp_X height={720} className="bg-[#FDF8F5]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<Comp_P style={Comp_U(80, 130, 360)}>{<Comp_B>Brands I’ve worked with</Comp_B>}</Comp_P>}{<Comp_P delay={200} style={Comp_U(560, 100, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>40+ brands{<br />}{<span className="text-[#FF5400]">keep coming back</span>}</h2>}</Comp_P>}{<div style={Comp_U(0, 360, 1600)}>{<Comp_J copies={3} duration={38e3}>{i.map(e => <Comp_A Comp_B={e} />)}</Comp_J>}{<Comp_J copies={3} duration={38e3} reverse={!0} className="mt-4">{o.map(e => <Comp_A Comp_B={e} />)}</Comp_J>}</div>}</Comp_X>;
}
function Comp_C() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] py-20">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<Comp_P className="px-5">{<Comp_B>Brands I’ve worked with</Comp_B>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>40+ brands {<span className="text-[#FF5400]">keep coming back</span>}</h2>}</Comp_P>}{<div className="mt-8">{<Comp_J copies={3} duration={3e4}>{i.map(e => <Comp_A Comp_B={e} mobile={!0} />)}</Comp_J>}{<Comp_J copies={3} duration={3e4} reverse={!0} className="mt-3">{o.map(e => <Comp_A Comp_B={e} mobile={!0} />)}</Comp_J>}</div>}</section>;
}
let d = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_H() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_X({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_H() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_H() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let [i, o] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_F(),
    Comp_C = Comp_L || o,
    d = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let i = 640 / (2 * Math.PI),
    o = 1.7 * i,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [d, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            Comp_A = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: Comp_A,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!d.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (d.top - 2 * o) / i,
        n = (d.top + d.Comp_H + 2 * o) / i,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - o * Math.sin(Comp_F) - d.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        d: Comp_L,
        base: Comp_C,
        cum: Comp_H,
        len: Comp_U
      };
    }, [d, e, 324, i, o]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${d.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.d} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  copies: r = 4,
  duration: n = 3e4,
  reverse: Comp_A = !1,
  className: i = ""
}) {
  let o = useRef(null),
    Comp_L = Comp_F();
  return useEffect(() => {
    let e = o.current;
    if (!e || Comp_L) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: n,
        iterations: 1 / 0,
        easing: "linear",
        direction: Comp_A ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      i = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", i), () => {
      t.cancel(), e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", i);
    };
  }, [r, n, Comp_A, Comp_L]), <div className={`overflow-hidden ${i}`}>{<div ref={o} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div className="flex shrink-0" aria-hidden={r > 0}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section04_Works() {
  return <Comp_M id="brands" desktop={<Comp_L />} mobile={<Comp_C />} />;
}
```

### File 5 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section05_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    title: "UGC videos",
    text: "Native-feeling 15–60s videos for TikTok, Reels and Shorts — scripted, shot and edited by me.",
    image: "https://images.unsplash.com/photo-1545081576-5b7e640c083a?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Photo content",
    text: "Lifestyle and in-hand product photos for ads, PDPs, emails and your feed.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Hook variations",
    text: "3–5 different openings per video so you can A/B test what stops the scroll.",
    image: "https://images.unsplash.com/photo-1615006801329-249dcef6aa0f?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Voiceover",
    text: "Clear, warm English or Bangla voiceover for demos, explainers and faceless edits.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Raw footage",
    text: "All usable clips delivered unedited, so your team can cut new ads any time.",
    image: "https://images.unsplash.com/photo-1579109652910-99b9be06aaec?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Usage rights",
    text: "Organic, paid and whitelisting licences for 30 days to 12 months, or in perpetuity.",
    image: "https://images.unsplash.com/photo-1726594701898-c420e01a3a62?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }],
  a = [[1640, 330], [1160, 470], [420, 650], [1120, 830], [380, 1010], [1160, 1190], [560, 1370], [-40, 1480]],
  i = function (e) {
    let t = `M${e[0][0]} ${e[0][1]}`;
    for (let s = 0; s < e.length - 1; s++) {
      let r = e[s - 1] || e[s],
        n = e[s],
        a = e[s + 1],
        i = e[s + 2] || a,
        Comp_O = [n[0] + (a[0] - r[0]) / 3, n[1] + (a[1] - r[1]) / 3],
        Comp_L = [a[0] - (i[0] - n[0]) / 3, a[1] - (i[1] - n[1]) / 3];
      t += ` C${Comp_O[0]} ${Comp_O[1]} ${Comp_L[0]} ${Comp_L[1]} ${a[0]} ${a[1]}`;
    }
    return t;
  }(a);
function Comp_O({
  s: e,
  Comp_X: r,
  y: n,
  on: a
}) {
  let [i, Comp_L] = useState(!1),
    [Comp_C, Comp_H] = useState({
      Comp_X: 0,
      y: 0
    }),
    Comp_U = r > 800;
  return <div className="group absolute flex flex-col items-center rounded-[28px] bg-[#FDF8F5] px-6 pb-4 pt-1 text-center" onMouseEnter={() => Comp_L(!0)} onMouseLeave={() => Comp_L(!1)} onMouseMove={e => {
    let t = e.currentTarget.getBoundingClientRect(),
      s = t.width / 480;
    Comp_H({
      Comp_X: (e.clientX - t.left) / s,
      y: (e.clientY - t.top) / s
    });
  }} style={{
    left: r - 240,
    top: n - 44,
    width: 480,
    zIndex: i ? 20 : 1,
    opacity: a ? 1 : .15,
    transform: a ? "none" : "translateY(30px) scale(0.94)",
    transition: "opacity 600ms ease, transform 900ms cubic-bezier(0.16,1,0.3,1)"
  }}>{<span className={`${d} cursor-default text-[72px] font-[800] uppercase leading-[1.05] text-[#FF5400] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-2 group-hover:scale-105`}>{e.title}</span>}{<span className="mt-1 max-w-[380px] text-[16px] font-medium leading-[1.4] text-[#111111]">{e.text}</span>}{<div className="pointer-events-none absolute left-0 top-0 h-[330px] w-[260px] overflow-hidden rounded-[24px] border-[5px] border-[#111111] bg-[#FF5400] shadow-[10px_10px_0_#FF5400]" style={{
      transform: `translate(${Comp_C.Comp_X + (Comp_U ? -300 : 40)}px, ${Comp_C.y - 165}px) rotate(${i ? Comp_U ? -6 : 6 : 0}deg) scale(${i ? 1 : .4})`,
      opacity: +!!i,
      transition: "transform 600ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease"
    }}>{<img src={e.image} alt={e.title} className="h-full w-full object-cover" />}</div>}</div>;
}
function Comp_L() {
  let [e, r] = Comp_P(.75, .75),
    Comp_L = Comp_F() ? 1 : r,
    Comp_C = useRef(null),
    [Comp_H, Comp_M] = useState(a[0]),
    [b, v] = useState(n.map((e, t) => (t + 1) / (a.length - 1)));
  return useEffect(() => {
    let e = Comp_C.current;
    if (!e) return;
    let t = e.getTotalLength(),
      s = Array.from({
        length: 600
      }, (s, r) => {
        let n = e.getPointAtLength(r / 599 * t);
        return [n.Comp_X, n.y, r / 599];
      });
    v(a.slice(1, n.length + 1).map(([e, t]) => {
      let r = s[0],
        n = 1 / 0;
      for (let a of s) {
        let s = (a[0] - e) ** 2 + (a[1] - t) ** 2;
        s < n && (n = s, r = a);
      }
      return r[2];
    }));
  }, []), useEffect(() => {
    let e = Comp_C.current;
    if (!e) return;
    let t = e.getPointAtLength(Comp_L * e.getTotalLength());
    Comp_M([t.Comp_X, t.y]);
  }, [Comp_L]), <Comp_X height={1560} className="bg-[#FDF8F5]">{<Comp_G style={Comp_U(80, 150, 360)}>{<Comp_J>Services</Comp_J>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Mix and match — every package can be tailored to your launch.</p>}</Comp_G>}{<Comp_G delay={200} style={Comp_U(560, 120, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>This is my thing</h2>}</Comp_G>}{<div ref={e} style={Comp_U(0, 300, 1600, 1200)} />}{<svg className="pointer-events-none absolute left-0 top-0" width={1600} height={1560} viewBox="0 0 1600 1560" fill="none" aria-hidden={!0}>{<path d={i} stroke="#FF5400" strokeOpacity={.18} strokeWidth={10} strokeLinecap="round" />}{<path ref={Comp_C} d={i} pathLength={1} stroke="#FF5400" strokeWidth={10} strokeLinecap="round" style={{
        strokeDasharray: 1,
        strokeDashoffset: 1 - Comp_L
      }} />}</svg>}{n.map((e, s) => {
      let [r, n] = a[s + 1];
      return <Comp_O s={e} Comp_X={r} y={n} on={Comp_L >= b[s] - .02} />;
    })}{<span className="pointer-events-none absolute h-8 w-8 rounded-full border-4 border-[#111111] bg-[#FF5400] shadow-[0_0_0_6px_rgba(255,84,0,0.25)]" style={{
      left: Comp_H[0] - 16,
      top: Comp_H[1] - 16
    }} />}</Comp_X>;
}
function Comp_C() {
  let [e, s] = Comp_P(.8, .6),
    r = Comp_F() ? 1 : s;
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20">{<Comp_G>{<Comp_J>Services</Comp_J>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>This is my thing</h2>}</Comp_G>}{<ol ref={e} className="relative mt-10 pl-9">{<span className="absolute bottom-2 left-[9px] top-2 w-[4px] rounded-full bg-[#FF5400]/20" />}{<span className="absolute left-[9px] top-2 w-[4px] origin-top rounded-full bg-[#FF5400]" style={{
        bottom: 8,
        transform: `scaleY(${r})`
      }} />}{n.map((e, s) => {
        let a = r >= (s + .3) / n.length;
        return <li className="relative pb-9 last:pb-0">{<span className="absolute -left-9 top-2 h-[22px] w-[22px] rounded-full border-[3px] border-[#111111] transition-colors duration-300" style={{
            background: a ? "#FF5400" : "#FDF8F5"
          }} />}{<div className="flex items-center gap-3">{<h3 className={`${d} flex-1 text-[38px] font-[800] uppercase leading-none text-[#FF5400]`}>{e.title}</h3>}{<img src={e.image} alt="" className="h-[64px] w-[52px] shrink-0 rotate-3 rounded-[12px] border-[3px] border-[#111111] object-cover" />}</div>}{<p className="mt-2 text-[16px] leading-[1.45]">{e.text}</p>}</li>;
      })}</ol>}</section>;
}
let d = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_H() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_X({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_H() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_H() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P(e = .85, t = .4) {
  let r = useRef(null),
    [n, a] = useState(0);
  return useEffect(() => {
    let s = 0,
      n = () => {
        cancelAnimationFrame(s), s = requestAnimationFrame(() => {
          let s = r.current;
          if (!s) return;
          let n = s.getBoundingClientRect(),
            i = window.innerHeight;
          a(Math.min(1, Math.max(0, (i * e - n.top) / (n.height + i * (e - t)))));
        });
      };
    return n(), window.addEventListener("scroll", n, {
      passive: !0
    }), window.addEventListener("resize", n), () => {
      cancelAnimationFrame(s), window.removeEventListener("scroll", n), window.removeEventListener("resize", n);
    };
  }, [e, t]), [r, n];
}
function Comp_G({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let [i, Comp_O] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_F(),
    Comp_C = Comp_L || Comp_O,
    d = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section05_Services() {
  return <Comp_M id="services" desktop={<Comp_L />} mobile={<Comp_C />} />;
}
```

### File 6 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section06_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    value: 12,
    decimals: 0,
    prefix: "",
    suffix: "M+",
    label: "Organic views",
    note: "across TikTok & Reels"
  }, {
    value: 3.8,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "Average CTR",
    note: "on paid Meta ads"
  }, {
    value: 4.2,
    decimals: 1,
    prefix: "",
    suffix: "x",
    label: "Best ROAS",
    note: "GlowLab serum launch"
  }, {
    value: 9.4,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "Engagement rate",
    note: "average, last 90 days"
  }],
  a = ["GlowLab · +212% add-to-carts", "Mellow · 2.1M views on one hook", "Kōra Skin · CPA down 38%", "Petal Pop · sold out in 9 days", "Daybreak · 4 ads still running"];
function Comp_I({
  s: e,
  mobile: s = !1
}) {
  return <div className="group h-full rounded-[28px] bg-[#FDF8F5] p-7 text-[#111111] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:bg-[#111111] hover:text-[#FDF8F5]">{<div className={`${c} font-[800] leading-[0.9] text-[#FF5400] ${s ? "text-[64px]" : "text-[112px]"}`}>{<Comp_W value={e.value} decimals={e.decimals} prefix={e.prefix} suffix={e.suffix} />}</div>}{<div className="mt-4 text-[20px] font-semibold">{e.label}</div>}{<div className="mt-1 text-[15px] opacity-60">{e.note}</div>}</div>;
}
function Comp_O() {
  return <Comp_U height={1e3} className="bg-[#FDF8F5]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<div className="absolute overflow-hidden rounded-[44px] bg-[#FF5400] text-[#FDF8F5]" style={Comp_H(40, 60, 1520, 880)}>{<Comp_V d="M-30 700C120 520 330 640 260 470S20 260 150 180 380 220 330 60" stroke="#FDF8F5" width={18} className="opacity-25" style={Comp_H(1130, -40, 400, 800)} />}{<Comp_P style={Comp_H(60, 90, 360)}>{<Comp_B>Results</Comp_B>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#FDF8F5]/80">Pretty videos are nice. Videos that move numbers are better.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_H(520, 60, 900)}>{<h2 className={`${c} text-[124px] font-[800] uppercase leading-[0.86]`}>Numbers brands care about</h2>}</Comp_P>}{n.map((e, s) => <Comp_P delay={200 + 110 * s} style={Comp_H(60 + 356 * s, 380, 336, 300)}>{<Comp_I s={e} />}</Comp_P>)}{<div style={Comp_H(0, 750, 1520)}>{<Comp_J copies={3} duration={32e3}>{a.map(e => <span className="mr-4 flex items-center gap-3 rounded-full border-[1.5px] border-[#FDF8F5]/60 px-6 py-3 text-[18px] font-medium">{<F className="h-4 w-4" />}{e}</span>)}</Comp_J>}</div>}</div>}</Comp_U>;
}
function Comp_L() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-3 py-10">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<div className="relative overflow-hidden rounded-[32px] bg-[#FF5400] px-5 py-14 text-[#FDF8F5]">{<Comp_P>{<Comp_B>Results</Comp_B>}{<h2 className={`${c} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Numbers brands care about</h2>}</Comp_P>}{<div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">{n.map((e, s) => <Comp_P delay={90 * s}>{<Comp_I s={e} mobile={!0} />}</Comp_P>)}</div>}{<div className="-mx-5 mt-8">{<Comp_J copies={3} duration={26e3}>{a.map(e => <span className="mr-3 flex items-center gap-2 rounded-full border-[1.5px] border-[#FDF8F5]/60 px-4 py-2 text-[14px] font-medium">{<F className="h-3 w-3" />}{e}</span>)}</Comp_J>}</div>}</div>}</section>;
}
let c = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_D() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_H(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_D() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_X({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_M() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_F(e = .15) {
  let t = useRef(null),
    [r, n] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
      threshold: e
    });
    return r.observe(s), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_P({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_F(.15),
    Comp_O = Comp_M(),
    Comp_L = Comp_O || Comp_I,
    c = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_L ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [c("opacity"), c("transform"), c("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    c = Comp_M(),
    [Comp_D, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - a) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: a,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_F = useMemo(() => {
      if (!Comp_D.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.Comp_H + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        c = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), c.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: c,
        cum: Comp_H,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_F && !c) {
    let e = Comp_F.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_F.cum[e] / Comp_F.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_F && <path d={Comp_F.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  copies: r = 4,
  duration: n = 3e4,
  reverse: a = !1,
  className: Comp_I = ""
}) {
  let Comp_O = useRef(null),
    Comp_L = Comp_M();
  return useEffect(() => {
    let e = Comp_O.current;
    if (!e || Comp_L) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: n,
        iterations: 1 / 0,
        easing: "linear",
        direction: a ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      Comp_I = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", Comp_I), () => {
      t.cancel(), e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", Comp_I);
    };
  }, [r, n, a, Comp_L]), <div className={`overflow-hidden ${Comp_I}`}>{<div ref={Comp_O} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div className="flex shrink-0" aria-hidden={r > 0}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_V({
  Comp_D: e,
  className: s = "",
  stroke: r = "#FF5400",
  width: n = 22,
  style: a
}) {
  let [Comp_I, Comp_O] = Comp_F(.05),
    Comp_L = Comp_M();
  return <svg ref={Comp_I} className={`pointer-events-none ${s}`} style={a} viewBox="0 0 400 800" fill="none" aria-hidden={!0}>{<path d={e} pathLength={1} stroke={r} strokeWidth={n} strokeLinecap="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: +!(Comp_L || Comp_O),
      transition: Comp_L ? "none" : "stroke-dashoffset 2400ms cubic-bezier(0.65,0,0.35,1)"
    }} />}</svg>;
}
function Comp_W({
  value: e,
  decimals: r = 0,
  prefix: n = "",
  suffix: a = ""
}) {
  let [Comp_I, Comp_O] = Comp_F(.3),
    Comp_L = Comp_M(),
    [c, Comp_D] = useState(0);
  return useEffect(() => {
    if (Comp_L) return Comp_D(e);
    if (!Comp_O) return Comp_D(0);
    let t = 0,
      s = performance.now(),
      r = n => {
        let a = Math.min(1, (n - s) / 1800);
        Comp_D(e * (1 - Math.pow(1 - a, 4))), a < 1 && (t = requestAnimationFrame(r));
      };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [Comp_O, Comp_L, e]), <span ref={Comp_I} className="tabular-nums">{n}{c.toFixed(r)}{a}</span>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5 4.7-.6 8.9-4.8 9.5-9.5Z" fill="currentColor" />}</svg>;
}
export default function Section06_About() {
  return <Comp_X id="results" desktop={<Comp_O />} mobile={<Comp_L />} />;
}
```

### File 7 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    quote: "Jake’s first video beat every ad we’d run that quarter. He just gets how our customers talk.",
    name: "Sarah Ahmed",
    role: "Growth Lead",
    brand: "GlowLab",
    photo: "https://images.unsplash.com/photo-1758600587839-56ba05596c69?w=160&h=160&fit=facearea&facepad=2.6&q=70&fm=jpg"
  }, {
    quote: "Brief on Monday, five hooks on Friday. The easiest creator collaboration we’ve ever had.",
    name: "Imran Hossain",
    role: "Founder",
    brand: "Petal Pop",
    photo: "https://images.unsplash.com/photo-1653055645127-54ec96add7b5?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "His hook variations gave our paid team weeks of testing material from a single shoot.",
    name: "Maya Chen",
    role: "Performance Marketer",
    brand: "Kōra Skin",
    photo: "https://images.unsplash.com/photo-1589525231707-f2de2428f59c?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "Warm, honest and on-brand every single time. We’ve booked him for four launches now.",
    name: "Tanvir Karim",
    role: "Brand Manager",
    brand: "Mellow",
    photo: "https://images.unsplash.com/photo-1757744705465-ea08b0ddc38a?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "Our TikTok finally feels like real people, not a catalogue. Comments went through the roof.",
    name: "Lena Fischer",
    role: "Social Media Lead",
    brand: "Fern Home",
    photo: "https://images.unsplash.com/photo-1553514029-1318c9127859?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }];
function Comp_A({
  t: e,
  size: s
}) {
  let r = e.name.split(" ").map(e => e[0]).join("");
  return e.photo ? <img src={e.photo} alt={e.name} className="shrink-0 rounded-full object-cover object-[50%_25%]" style={{
    width: s,
    height: s
  }} /> : <span className={`${d} grid shrink-0 place-items-center rounded-full bg-[#FF5400] font-[800] text-[#FDF8F5]`} style={{
    width: s,
    height: s,
    fontSize: .4 * s
  }}>{r}</span>;
}
function Comp_I({
  mobile: e = !1
}) {
  let [r, Comp_L] = useState(0),
    [Comp_C, Comp_H] = useState(!1),
    Comp_U = n.length,
    Comp_X = e => Comp_L(t => (t + e + Comp_U) % Comp_U);
  return useEffect(() => {
    if (Comp_C) return;
    let e = window.setInterval(() => Comp_L(e => (e + 1) % Comp_U), 6e3);
    return () => window.clearInterval(e);
  }, [Comp_C, Comp_U]), <div onMouseEnter={() => Comp_H(!0)} onMouseLeave={() => Comp_H(!1)}>{<div className={`relative mx-auto ${e ? "h-[380px] w-full" : "h-[400px] w-[760px]"}`}>{n.map((s, n) => {
        let Comp_I = (n - r + Comp_U) % Comp_U,
          Comp_O = Comp_I === Comp_U - 1;
        return <figure aria-hidden={0 !== Comp_I} className={`absolute inset-0 flex flex-col justify-between rounded-[28px] border-[1.5px] border-[#111111] bg-[#FDF8F5] shadow-[0_8px_0_#111111] ${e ? "p-6" : "p-10"}`} style={{
          ...(Comp_O ? {
            transform: "translateX(-70%) translateY(40px) rotate(-16deg)",
            opacity: 0,
            zIndex: 5
          } : 0 === Comp_I ? {
            transform: "none",
            opacity: 1,
            zIndex: 4
          } : 1 === Comp_I ? {
            transform: "translateY(-22px) rotate(4deg) scale(0.96)",
            opacity: 1,
            zIndex: 3
          } : 2 === Comp_I ? {
            transform: "translateY(-40px) rotate(-5deg) scale(0.92)",
            opacity: 1,
            zIndex: 2
          } : {
            transform: "translateY(-40px) scale(0.9)",
            opacity: 0,
            zIndex: 1
          }),
          transition: "transform 900ms cubic-bezier(0.16,1,0.3,1), opacity 600ms ease"
        }}>{<blockquote className={`${d} font-[700] leading-[1.02] text-[#FF5400] ${e ? "text-[32px]" : "text-[52px]"}`}>“{s.quote}”</blockquote>}{<figcaption className="flex items-center gap-4">{<Comp_A t={s} size={e ? 48 : 60} />}{<span>{<span className="block text-[18px] font-semibold text-[#111111]">{s.name}</span>}{<span className="block text-[15px] text-[#111111]/60">{s.role}, {s.brand}</span>}</span>}</figcaption>}</figure>;
      })}</div>}{<div className={`flex items-center justify-center gap-5 ${e ? "mt-8" : "mt-12"}`}>{<Comp_O label="Previous" onClick={() => Comp_X(-1)} flip={!0} />}{<div className="flex gap-2">{n.map((e, s) => <button type="button" aria-label={`Show testimonial ${s + 1}`} onClick={() => Comp_L(s)} className="h-[22px] rounded-full bg-[#FDF8F5] transition-[width,opacity] duration-500" style={{
          width: s === r ? 40 : 6,
          opacity: s === r ? 1 : .5
        }} />)}</div>}{<Comp_O label="Next" onClick={() => Comp_X(1)} />}</div>}</div>;
}
function Comp_O({
  label: e,
  onClick: s,
  flip: r = !1
}) {
  return <button type="button" aria-label={e} onClick={s} className="group grid h-14 w-14 place-items-center rounded-full bg-[#111111] text-[#FDF8F5] transition-[transform,background-color] duration-300 hover:-translate-y-[3px] hover:bg-[#FDF8F5] hover:text-[#111111] active:scale-95">{<Comp_B className={`h-5 w-5 transition-transform duration-300 ${r ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`} />}</button>;
}
function Comp_L() {
  return <Comp_X height={1180} className="bg-[#F8EEE8]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<Comp_P style={Comp_U(80, 150, 360)}>{<Comp_J>Testimonials</Comp_J>}</Comp_P>}{<Comp_P delay={200} style={Comp_U(560, 120, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>Apparently,{<br />}{<span className="text-[#FF5400]">they like me</span>}</h2>}</Comp_P>}{<Comp_P delay={300} style={Comp_U(80, 400, 1440, 700)}>{<div className="relative h-full overflow-hidden rounded-[44px] bg-[#FF5400] pt-[120px]">{<Comp_I />}</div>}</Comp_P>}</Comp_X>;
}
function Comp_C() {
  return <section className="isolate overflow-hidden relative bg-[#F8EEE8] px-3 py-20">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<Comp_P className="px-2">{<Comp_J>Testimonials</Comp_J>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Apparently, {<span className="text-[#FF5400]">they like me</span>}</h2>}</Comp_P>}{<Comp_P delay={150} className="mt-8">{<div className="overflow-hidden rounded-[32px] bg-[#FF5400] px-4 pb-10 pt-14">{<Comp_I mobile={!0} />}</div>}</Comp_P>}</section>;
}
let d = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_H() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_X({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_H() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_H() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let [Comp_I, Comp_O] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_F(),
    Comp_C = Comp_L || Comp_O,
    d = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [d, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            Comp_A = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: Comp_A,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!d.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (d.top - 2 * Comp_O) / Comp_I,
        n = (d.top + d.Comp_H + 2 * Comp_O) / Comp_I,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - d.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), Comp_C.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        d: Comp_L,
        base: Comp_C,
        cum: Comp_H,
        len: Comp_U
      };
    }, [d, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${d.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.d} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section07_Testimonials() {
  return <Comp_M id="testimonials" desktop={<Comp_L />} mobile={<Comp_C />} />;
}
```

### File 8 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section08_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "#contact",
  a = [{
    name: "Starter",
    price: "$250",
    per: "per project",
    blurb: "Test the waters with one scroll-stopping video.",
    features: ["1 UGC video (up to 45s)", "2 hook variations", "30-day organic usage", "1 round of revisions", "Delivered in 5 days"]
  }, {
    name: "Standard",
    price: "$650",
    per: "per project",
    blurb: "The sweet spot for brands running paid social.",
    features: ["3 UGC videos", "3 hooks per video", "Raw footage included", "90-day paid usage", "2 rounds of revisions"]
  }, {
    name: "Premium",
    price: "$1,200",
    per: "per project",
    blurb: "A full content drop for launches and big campaigns.",
    features: ["5 UGC videos + 10 photos", "5 hooks per video", "Voiceover + raw footage", "6-month paid usage & whitelisting", "Priority 4-day delivery"]
  }];
function Comp_I({
  pk: e,
  on: s,
  Comp_I: r,
  onHover: a
}) {
  return <div onMouseEnter={() => a(r)} onFocus={() => a(r)} className={`relative flex h-full flex-col rounded-[32px] border-[1.5px] p-9 transition-[background-color,color,transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${s ? "-translate-y-3 border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111]/20 bg-[#FDF8F5] text-[#111111]"}`}>{1 === r && <Comp_G rotate={6} className="absolute -top-5 right-8 text-[15px]">Most booked</Comp_G>}{<div className="flex items-baseline justify-between">{<h3 className={`${c} text-[52px] font-[800] uppercase leading-none`}>{e.name}</h3>}</div>}{<p className={`mt-3 text-[16px] leading-[1.4] ${s ? "text-[#FDF8F5]/85" : "text-[#111111]/65"}`}>{e.blurb}</p>}{<div className="mt-7 flex items-baseline gap-2">{<span className={`${c} text-[96px] font-[800] leading-[0.85]`}>{e.price}</span>}{<span className="text-[15px] font-medium opacity-75">{e.per}</span>}</div>}{<ul className={`mt-8 flex flex-col gap-3 border-t-[1.5px] pt-7 ${s ? "border-[#FDF8F5]/35" : "border-[#111111]/15"}`}>{e.features.map(e => <li className="flex items-center gap-3 text-[17px] font-medium">{<span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${s ? "bg-[#FDF8F5] text-[#FF5400]" : "bg-[#111111] text-[#FDF8F5]"}`}>{<Comp_Y className="h-3.5 w-3.5" />}</span>}{e}</li>)}</ul>}{<div className="mt-auto pt-9">{<Comp_B label={`Book ${e.name}`} href={n} variant={s ? "dark" : "cream"} />}</div>}</div>;
}
function Comp_O() {
  let [e, r] = useState(1);
  return <Comp_U height={1240} className="bg-[#FDF8F5]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_P style={Comp_H(80, 150, 360)}>{<Comp_W>Packages</Comp_W>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Clear starting prices. Every brief gets a tailored quote.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_H(560, 120, 960)}>{<h2 className={`${c} text-[124px] font-[800] uppercase leading-[0.86]`}>Pick your {<span className="text-[#FF5400]">package</span>}</h2>}</Comp_P>}{<div onMouseLeave={() => r(1)}>{a.map((s, n) => <Comp_P delay={200 + 110 * n} style={Comp_H(80 + 493 * n, 400, 454, 680)}>{<Comp_I pk={s} Comp_I={n} on={e === n} onHover={r} />}</Comp_P>)}</div>}{<Comp_P delay={200} style={Comp_H(0, 1130, 1600)} className="text-center text-[18px] font-medium">Need something custom or a monthly retainer? {<Comp_V href={n} className="text-[#FF5400]">Rates on request →</Comp_V>}</Comp_P>}</Comp_U>;
}
function Comp_L() {
  let [e, r] = useState(1);
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_P>{<Comp_W>Packages</Comp_W>}{<h2 className={`${c} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Pick your {<span className="text-[#FF5400]">package</span>}</h2>}</Comp_P>}{<div className="mt-10 flex flex-col gap-6">{a.map((s, n) => <Comp_P delay={90 * n}>{<div onClick={() => r(n)}>{<Comp_I pk={s} Comp_I={n} on={e === n} onHover={r} />}</div>}</Comp_P>)}</div>}{<p className="mt-8 text-center text-[16px] font-medium">Need something custom? {<Comp_V href={n} className="text-[#FF5400]">Rates on request →</Comp_V>}</p>}</section>;
}
let c = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_D() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_H(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_D() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_X({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_M() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_F(e = .15) {
  let t = useRef(null),
    [r, n] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
      threshold: e
    });
    return r.observe(s), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_P({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_F(.15),
    Comp_O = Comp_M(),
    Comp_L = Comp_O || Comp_I,
    c = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_L ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [c("opacity"), c("transform"), c("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  rotate: r = 0,
  tone: n = "dark",
  delay: a = 0,
  className: Comp_I = "",
  style: Comp_O
}) {
  let [Comp_L, c] = Comp_F(.2),
    Comp_D = Comp_M(),
    Comp_H = (e, t, s = 0, n = 0) => `translateY(${s}px) rotate(${r + n}deg) scale(${e}, ${t})`,
    Comp_U = e => e.animate([{
      transform: Comp_H(1, 1)
    }, {
      transform: Comp_H(1.12, .84, 4),
      offset: .18
    }, {
      transform: Comp_H(.9, 1.12, -26, -3),
      offset: .45
    }, {
      transform: Comp_H(1.14, .86, 2, 2),
      offset: .7
    }, {
      transform: Comp_H(.96, 1.05, -3),
      offset: .85
    }, {
      transform: Comp_H(1, 1)
    }], {
      duration: 900,
      easing: "ease-out"
    });
  return useEffect(() => {
    let e = Comp_L.current;
    if (!e || Comp_D) return;
    if (!c) {
      e.getAnimations().forEach(e => e.cancel()), e.style.opacity = "0";
      return;
    }
    e.style.opacity = "1";
    let t = e.animate([{
        transform: Comp_H(.3, .3, 70, -18),
        opacity: 0
      }, {
        transform: Comp_H(1.22, .78, -22, 4),
        opacity: 1,
        offset: .35
      }, {
        transform: Comp_H(.86, 1.16, 8, -2),
        offset: .55
      }, {
        transform: Comp_H(1.08, .92, -6),
        offset: .72
      }, {
        transform: Comp_H(.97, 1.03, 0),
        offset: .87
      }, {
        transform: Comp_H(1, 1),
        opacity: 1
      }], {
        duration: 1100,
        delay: a,
        easing: "ease-out",
        fill: "backwards"
      }),
      s = 0,
      r = () => {
        s = window.setTimeout(() => {
          Comp_U(e), r();
        }, 3800 + 2600 * Math.random());
      };
    t.onfinish = r;
    let n = () => Comp_U(e);
    return e.addEventListener("mouseenter", n), () => {
      window.clearTimeout(s), e.removeEventListener("mouseenter", n);
    };
  }, [c, Comp_D]), <span ref={Comp_L} className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${{
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]"
  }[n]} ${Comp_I}`} style={{
    ...Comp_O,
    opacity: +!!Comp_D,
    transform: Comp_H(1, 1),
    willChange: "transform"
  }}>{e}</span>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    c = Comp_M(),
    [Comp_D, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - a) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: a,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_F = useMemo(() => {
      if (!Comp_D.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.Comp_H + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        c = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), c.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: c,
        cum: Comp_H,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_F && !c) {
    let e = Comp_F.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_F.cum[e] / Comp_F.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_F && <path d={Comp_F.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_B({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: Comp_I
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    Comp_L = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    c = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${c} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${c} ${Comp_O.text}`}>{<span className={`block transition-transform ${c} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${c} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${c} ${Comp_L.dot} ${Comp_O.dot}`}>{<F className={`h-[45%] w-[45%] transition-transform ${c} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    Comp_H = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${c} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${Comp_O.base} ${a}`;
  return Comp_I ? <button type={Comp_I} className={Comp_H}>{Comp_D}</button> : <a href={s} className={Comp_H}>{Comp_D}</a>;
}
function Comp_V({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_W({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_Works() {
  return <Comp_X id="pricing" desktop={<Comp_O />} mobile={<Comp_L />} />;
}
```

### File 9 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section09_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    title: "Brief",
    when: "Day 1",
    text: "You share the product, goals and must-says. I ask the annoying questions."
  }, {
    title: "Script",
    when: "Day 2",
    text: "Hooks, talking points and a shot list — approved by you before I film."
  }, {
    title: "Shoot",
    when: "Day 3–4",
    text: "Filmed at home, outdoors or in-store with natural light and real routines."
  }, {
    title: "Edit",
    when: "Day 4–5",
    text: "Fast cuts, captions, music and hook variations, ready for every platform."
  }, {
    title: "Delivery",
    when: "Day 5",
    text: "Final files in a shared folder, plus one round of revisions included."
  }];
function Comp_A(e) {
  let t = useRef(null),
    [r, n] = useState(0),
    [Comp_A, Comp_I] = useState("before");
  return useEffect(() => {
    let e = 0,
      s = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = t.current;
          if (!e) return;
          let s = e.getBoundingClientRect(),
            r = s.height - window.innerHeight;
          n(r > 0 ? Math.min(1, Math.max(0, -s.top / r)) : 0), Comp_I(s.top > 0 ? "before" : s.bottom < window.innerHeight ? "after" : "pinned");
        });
      };
    return s(), window.addEventListener("scroll", s, {
      passive: !0
    }), window.addEventListener("resize", s), () => {
      cancelAnimationFrame(e), window.removeEventListener("scroll", s), window.removeEventListener("resize", s);
    };
  }, []), [t, Math.min(e - 1, Math.floor(r * e)), r, Comp_A];
}
function Comp_I(e, t) {
  return "pinned" === e ? {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: t
  } : "after" === e ? {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: t
  } : {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: t
  };
}
function Comp_O() {
  let [e, t] = useState(() => window.innerHeight);
  return useEffect(() => {
    let e = () => t(window.innerHeight);
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_L({
  s: e,
  Comp_I: s,
  on: r,
  done: n
}) {
  return <div className={`flex h-full flex-col rounded-[28px] border-[1.5px] p-7 transition-[background-color,color,transform,border-color,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "-translate-y-4 scale-[1.04] border-[#111111] bg-[#111111] text-[#FDF8F5]" : n ? "border-[#111111]/20 bg-[#FDF8F5] text-[#111111] opacity-60" : "border-[#111111]/20 bg-[#FDF8F5] text-[#111111]"}`}>{<div className="flex items-start justify-between">{<span className={`${h} text-[88px] font-[800] leading-[0.8] text-[#FF5400]`}>{String(s + 1).padStart(2, "0")}</span>}{<span className={`rounded-full px-3 py-1 text-[13px] font-semibold transition-colors duration-500 ${r ? "bg-[#FF5400] text-[#111111]" : "bg-[#F8EEE8]"}`}>{n ? "✓ " : ""}{e.when}</span>}</div>}{<h3 className={`${h} mt-auto pt-8 text-[48px] font-[800] uppercase leading-none`}>{e.title}</h3>}{<p className={`mt-3 text-[16px] leading-[1.45] ${r ? "text-[#FDF8F5]/75" : "text-[#111111]/70"}`}>{e.text}</p>}</div>;
}
function Comp_C() {
  let [e, s, r, Comp_C] = Comp_A(n.length),
    Comp_D = Comp_U(),
    Comp_M = Comp_O(),
    Comp_F = Math.min(Comp_D / 1600, Comp_M / 840),
    b = Comp_D / 1600,
    v = Math.min(1, r * n.length / (n.length - .5));
  return <section ref={e} className="relative isolate overflow-hidden bg-[#F8EEE8]" style={{
    height: Comp_M * (1 + .7 * n.length)
  }}>{<Comp_G side="left" k={b} className="-z-10" />}{<Comp_G side="right" k={b} className="-z-10" />}{<div className="overflow-hidden" style={Comp_I(Comp_C, Comp_M)}>{<div className="absolute" style={{
        left: (Comp_D - 1600 * Comp_F) / 2,
        top: (Comp_M - 840 * Comp_F) / 2,
        width: 1600,
        height: 840,
        transform: `scale(${Comp_F})`,
        transformOrigin: "top left"
      }}>{<Comp_P style={Comp_X(80, 90, 360)}>{<Comp_J>Process</Comp_J>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Five simple steps, about five working days. Keep scrolling to walk through them.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_X(560, 60, 960)}>{<h2 className={`${h} text-[124px] font-[800] uppercase leading-[0.86]`}>How we’ll {<span className="text-[#FF5400]">work</span>}</h2>}</Comp_P>}{<div className="absolute" style={Comp_X(560, 196, 300)}>{<span className={`${h} text-[30px] font-[800] uppercase text-[#111111]/40`}>Step {<span className="text-[#FF5400]">{String(s + 1).padStart(2, "0")}</span>} / {String(n.length).padStart(2, "0")}</span>}</div>}{<div className="absolute rounded-full bg-[#111111]/15" style={Comp_X(90, 309, 1420, 4)} />}{<div className="absolute origin-left rounded-full bg-[#FF5400] transition-transform duration-300" style={{
          ...Comp_X(90, 309, 1420, 4),
          transform: `scaleX(${v})`
        }} />}{n.map((e, r) => <div>{<span className="absolute h-5 w-5 rounded-full border-[3px] border-[#111111] transition-[background-color,transform] duration-500" style={{
            ...Comp_X(80 + 293 * r + 24, 301),
            background: r <= s ? "#FF5400" : "#F8EEE8",
            transform: r === s ? "scale(1.4)" : "none"
          }} />}{<Comp_P delay={150 + 100 * r} style={Comp_X(80 + 293 * r, 360, 268, 400)}>{<Comp_L s={e} Comp_I={r} on={s === r} done={r < s} />}</Comp_P>}</div>)}</div>}</div>}</section>;
}
function Comp_D() {
  let [e, s,, r] = Comp_A(n.length),
    Comp_C = Comp_O();
  return <section ref={e} className="relative isolate overflow-hidden bg-[#F8EEE8]" style={{
    height: Comp_C * (1 + .7 * n.length)
  }}>{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<div className="flex flex-col justify-center overflow-hidden px-5" style={Comp_I(r, Comp_C)}>{<Comp_J>Process</Comp_J>}{<h2 className={`${h} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>How we’ll {<span className="text-[#FF5400]">work</span>}</h2>}{<div className="mt-6 flex gap-1.5">{n.map((e, r) => <span className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{
          background: r <= s ? "#FF5400" : "rgba(17,17,17,0.15)"
        }} />)}</div>}{<div className="relative mt-6 h-[300px]">{n.map((e, r) => {
          let Comp_A = r - s;
          return <div className="absolute inset-0" style={{
            transform: 0 === Comp_A ? "none" : Comp_A < 0 ? "translateY(-40px) scale(0.92)" : `translateY(${18 * Comp_A}px) scale(${1 - .04 * Comp_A})`,
            opacity: Comp_A < 0 || Comp_A > 2 ? 0 : 1,
            zIndex: n.length - Math.abs(Comp_A),
            transition: "transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ease"
          }}>{<Comp_L s={e} Comp_I={r} on={0 === Comp_A} done={!1} />}</div>;
        })}</div>}</div>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_U() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let [Comp_I, Comp_O] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_F(),
    Comp_C = Comp_L || Comp_O,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            Comp_A = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.h - t) > .5 ? {
            top: Comp_A,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / Comp_I,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section09_About() {
  return <Comp_M id="process" desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 10 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section10_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "hello@jakemorrison.co",
  a = ["Under $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+"];
function Comp_I({
  mobile: e = !1
}) {
  let [r, n] = useState(a[1]),
    [Comp_O, l] = useState(!1),
    Comp_C = async e => {
      e.preventDefault(), new FormData(e.currentTarget).set("budget", r), l(!0);
    },
    Comp_D = "w-full rounded-[16px] border-[1.5px] border-[#111111]/20 bg-[#FDF8F5] px-4 py-3.5 text-[16px] text-[#111111] outline-none transition-colors duration-300 placeholder:text-[#111111]/40 focus:border-[#FF5400]";
  return Comp_O ? <div className="flex h-full flex-col items-center justify-center rounded-[32px] bg-[#111111] p-10 text-center text-[#FDF8F5]">{<span className={`${h} text-[64px] font-[800] uppercase leading-[0.9] text-[#FF5400]`}>Brief received!</span>}{<p className="mt-4 max-w-[360px] text-[17px] leading-[1.45] text-[#FDF8F5]/80">Thank you — I’ll get back to you within 24 hours with ideas and a quote.</p>}{<button type="button" onClick={() => l(!1)} className="mt-8 text-[15px] font-medium underline underline-offset-4">Send another brief</button>}</div> : <form onSubmit={Comp_C} className={`flex h-full flex-col gap-4 rounded-[32px] bg-[#FDF8F5] shadow-[0_10px_0_#111111] ${e ? "p-5" : "p-10"}`}>{<div className={`${h} text-[40px] font-[800] uppercase leading-none`}>Send a brief</div>}{<div className={`grid gap-4 ${e ? "grid-cols-1" : "grid-cols-2"}`}>{<input name="name" required={!0} placeholder="Your name" className={Comp_D} />}{<input name="brand" placeholder="Brand / company" className={Comp_D} />}</div>}{<input name="email" type="email" required={!0} placeholder="Email address" className={Comp_D} />}{<div>{<div className="mb-2 text-[14px] font-semibold">Budget</div>}{<div className="flex flex-wrap gap-2">{a.map(e => <button type="button" onClick={() => n(e)} className={`rounded-full border-[1.5px] px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${r === e ? "border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111]/25 hover:border-[#111111]"}`}>{e}</button>)}</div>}</div>}{<textarea name="message" required={!0} rows={e ? 4 : 5} placeholder="Tell me about the product and what you need…" className={`${Comp_D} min-h-[140px] flex-1 resize-none`} />}{<div className="mt-auto">{<Comp_W label="Send brief" type="submit" variant="orange" />}</div>}</form>;
}
function Comp_O({
  mobile: e = !1
}) {
  let s = `flex items-center gap-3 font-medium ${e ? "text-[17px]" : "text-[20px]"}`;
  return <div className="flex flex-col gap-4">{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">@</span>}{<F href={`mailto:${n}`}>{n}</F>}</div>}{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">{<N className="h-5 w-5" />}</span>}{<F href="https://instagram.com/">Instagram @jake.ugc</F>}</div>}{<div className={s}>{<span className="grid h-11 w-11 place-items-center rounded-full bg-[#111111] text-[#FDF8F5]">{<Comp_K className="h-5 w-5" />}</span>}{<F href="https://tiktok.com/">TikTok @jake.ugc</F>}</div>}{<div className="mt-3">{<Comp_W label="Download media kit" href="#" variant="cream" />}</div>}</div>;
}
let l = [{
  text: "Want to",
  indent: 0
}, {
  text: "make",
  indent: 120
}, {
  text: "something",
  indent: 0
}, {
  text: "together?",
  indent: 80
}];
function Comp_C() {
  return <Comp_M height={1140} className="bg-[#F9E2E1]">{<Comp_V side="left" className="-z-10" />}{<Comp_V side="right" className="-z-10" />}{<h2 className={`${h} font-[800] uppercase leading-[0.84] text-[#FF5400]`} style={{
      ...Comp_X(80, 130, 780),
      fontSize: 150
    }}>{l.map((e, s) => <Comp_J delay={110 * s} style={{
        paddingLeft: e.indent
      }}>{e.text}</Comp_J>)}</h2>}{<Comp_B rotate={-6} delay={600} className="text-[24px]" style={Comp_X(480, 650)}>or just say hello!</Comp_B>}{<Comp_J delay={300} style={Comp_X(80, 770, 600)}>{<Comp_O />}</Comp_J>}{<Comp_J delay={200} style={Comp_X(900, 130, 620, 880)}>{<Comp_I />}</Comp_J>}</Comp_M>;
}
function Comp_D() {
  return <section className="isolate relative overflow-hidden bg-[#F9E2E1] px-5 py-20">{<Comp_V side="left" Comp_K={.42} className="-z-10" />}{<Comp_V side="right" Comp_K={.42} className="-z-10" />}{<h2 className={`${h} text-[clamp(58px,17vw,96px)] font-[800] uppercase leading-[0.86] text-[#FF5400]`}>{l.map((e, s) => <Comp_J delay={100 * s} style={{
        paddingLeft: e.indent / 3
      }}>{e.text}</Comp_J>)}</h2>}{<Comp_B rotate={-5} className="mt-4 text-[16px]">or just say hello!</Comp_B>}{<Comp_J className="mt-8">{<Comp_I mobile={!0} />}</Comp_J>}{<Comp_J className="mt-10">{<Comp_O mobile={!0} />}</Comp_J>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_U() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_G(e = .15) {
  let t = useRef(null),
    [r, n] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
      threshold: e
    });
    return r.observe(s), () => r.disconnect();
  }, [e]), [t, r];
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_G(.15),
    Comp_O = Comp_P(),
    l = Comp_O || Comp_I,
    Comp_C = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!l,
    transform: l ? "none" : "translateY(64px) scale(0.96)",
    filter: l ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [Comp_C("opacity"), Comp_C("transform"), Comp_C("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_B({
  children: e,
  rotate: r = 0,
  tone: n = "dark",
  delay: a = 0,
  className: Comp_I = "",
  style: Comp_O
}) {
  let [l, Comp_C] = Comp_G(.2),
    Comp_D = Comp_P(),
    h = (e, t, s = 0, n = 0) => `translateY(${s}px) rotate(${r + n}deg) scale(${e}, ${t})`,
    Comp_U = e => e.animate([{
      transform: h(1, 1)
    }, {
      transform: h(1.12, .84, 4),
      offset: .18
    }, {
      transform: h(.9, 1.12, -26, -3),
      offset: .45
    }, {
      transform: h(1.14, .86, 2, 2),
      offset: .7
    }, {
      transform: h(.96, 1.05, -3),
      offset: .85
    }, {
      transform: h(1, 1)
    }], {
      duration: 900,
      easing: "ease-out"
    });
  return useEffect(() => {
    let e = l.current;
    if (!e || Comp_D) return;
    if (!Comp_C) {
      e.getAnimations().forEach(e => e.cancel()), e.style.opacity = "0";
      return;
    }
    e.style.opacity = "1";
    let t = e.animate([{
        transform: h(.3, .3, 70, -18),
        opacity: 0
      }, {
        transform: h(1.22, .78, -22, 4),
        opacity: 1,
        offset: .35
      }, {
        transform: h(.86, 1.16, 8, -2),
        offset: .55
      }, {
        transform: h(1.08, .92, -6),
        offset: .72
      }, {
        transform: h(.97, 1.03, 0),
        offset: .87
      }, {
        transform: h(1, 1),
        opacity: 1
      }], {
        duration: 1100,
        delay: a,
        easing: "ease-out",
        fill: "backwards"
      }),
      s = 0,
      r = () => {
        s = window.setTimeout(() => {
          Comp_U(e), r();
        }, 3800 + 2600 * Math.random());
      };
    t.onfinish = r;
    let n = () => Comp_U(e);
    return e.addEventListener("mouseenter", n), () => {
      window.clearTimeout(s), e.removeEventListener("mouseenter", n);
    };
  }, [Comp_C, Comp_D]), <span ref={l} className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${{
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]"
  }[n]} ${Comp_I}`} style={{
    ...Comp_O,
    opacity: +!!Comp_D,
    transform: h(1, 1),
    willChange: "transform"
  }}>{e}</span>;
}
function Comp_V({
  side: e,
  Comp_K: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    l = useRef(null),
    Comp_C = Comp_P(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = l.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - a) > .5 || Math.abs(e.h - t) > .5 ? {
            top: a,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return l.current && s.observe(l.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        l = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(Comp_I * Comp_F), l += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: l,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={l} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_W({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: Comp_I
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    l = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    Comp_C = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${Comp_O.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${l.dot} ${Comp_O.dot}`}>{<Comp_Y className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${l.pad} ${Comp_O.base} ${a}`;
  return Comp_I ? <button type={Comp_I} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function F({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function N({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="3" Comp_Y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="2" />}{<circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />}{<circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />}</svg>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M14.5 3h3c.3 2.2 1.7 3.7 3.8 4v3.1c-1.4 0-2.7-.4-3.8-1.1v6.6a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 2 2.7Z" fill="currentColor" />}</svg>;
}
export default function Section10_About() {
  return <Comp_F id="contact" desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 11 of 11: /components/templates/ugc-creator-portfolio-landing-page-jake/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "hello@jakemorrison.co",
  a = "#contact",
  i = [{
    label: "Work",
    href: "#portfolio"
  }, {
    label: "Services",
    href: "#services"
  }, {
    label: "Pricing",
    href: "#pricing"
  }, {
    label: "Contact",
    href: "#contact"
  }],
  o = [{
    label: "Instagram",
    href: "https://instagram.com/"
  }, {
    label: "TikTok",
    href: "https://tiktok.com/"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com/"
  }];
function Comp_L({
  s: e,
  className: s = ""
}) {
  return <a href={e.href} target="_blank" rel="noreferrer" className={`group flex items-center gap-2 ${s}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">{e.label}</span>}{<Comp_W className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />}</a>;
}
function Comp_C() {
  return <Comp_M height={900} className="bg-[#FF5400] text-[#FDF8F5]">{<Comp_J side="left" stroke="#FDF8F5" className="opacity-30" />}{<Comp_J side="right" stroke="#FDF8F5" className="opacity-30" />}{<Comp_G style={Comp_X(80, 110, 900)}>{<h2 className={`${h} text-[120px] font-[800] leading-[0.86] tracking-[-0.01em]`}>Okay, that’s enough{<br />}scrolling.</h2>}</Comp_G>}{<Comp_G delay={200} style={Comp_X(80, 380, 600)}>{<Comp_B label="Let’s Talk" href={a} />}{<div className="mt-10 text-[15px] font-medium text-[#FDF8F5]/70">Email me</div>}{<Comp_V href={`mailto:${n}`} className="text-[28px] font-medium">{n}</Comp_V>}</Comp_G>}{<Comp_G delay={250} style={Comp_X(1e3, 130, 220)}>{<div className="text-[15px] font-medium text-[#FDF8F5]/70">Menu</div>}{<ul className="mt-4 flex flex-col gap-2 text-[22px] font-medium">{i.map(e => <li>{<Comp_V href={e.href}>{e.label}</Comp_V>}</li>)}</ul>}</Comp_G>}{<Comp_G delay={350} style={Comp_X(1280, 130, 240)}>{<div className="text-[15px] font-medium text-[#FDF8F5]/70">Follow</div>}{<ul className="mt-4 flex flex-col gap-2 text-[22px] font-medium">{o.map(e => <li>{<Comp_L s={e} />}</li>)}</ul>}</Comp_G>}{<Comp_G delay={400} style={Comp_X(1e3, 420, 520)} className="flex justify-between text-[18px] font-medium leading-[1.35]">{<span>Shot on a phone.{<br />}Edited with love.</span>}{<span className="text-right">Dhaka, Bangladesh{<br />}Working worldwide</span>}</Comp_G>}{<div className="flex justify-between text-[14px] font-medium text-[#FDF8F5]/80" style={Comp_X(80, 600, 1440)}>{<span>© 2026 Jake Morrison · UGC Creator</span>}{<a href="#top" className="group flex items-center gap-2">Back to top{<Comp_W className="h-4 w-4 -rotate-90 transition-transform duration-300 group-hover:-translate-y-1" />}</a>}</div>}{<div className={`${h} select-none whitespace-nowrap text-center font-[800] uppercase leading-[0.8] text-[#FDF8F5]`} style={{
      ...Comp_X(0, 640, 1600),
      fontSize: 330
    }}>{<Comp_G>Jake·UGC</Comp_G>}</div>}</Comp_M>;
}
function Comp_D() {
  return <footer className="relative isolate overflow-hidden bg-[#FF5400] px-5 pb-6 pt-20 text-[#FDF8F5]">{<Comp_J side="left" k={.42} stroke="#FDF8F5" className="-z-10 opacity-30" />}{<Comp_J side="right" k={.42} stroke="#FDF8F5" className="-z-10 opacity-30" />}{<Comp_G>{<h2 className={`${h} text-[58px] font-[800] leading-[0.88]`}>Okay, that’s enough scrolling.</h2>}</Comp_G>}{<div className="mt-8">{<Comp_B label="Let’s Talk" href={a} />}</div>}{<div className="mt-8 text-[14px] font-medium text-[#FDF8F5]/70">Email me</div>}{<Comp_V href={`mailto:${n}`} className="text-[20px] font-medium">{n}</Comp_V>}{<div className="mt-10 grid grid-cols-2 gap-6">{<div>{<div className="text-[14px] font-medium text-[#FDF8F5]/70">Menu</div>}{<ul className="mt-3 flex flex-col gap-1.5 text-[18px] font-medium">{i.map(e => <li>{<Comp_V href={e.href}>{e.label}</Comp_V>}</li>)}</ul>}</div>}{<div>{<div className="text-[14px] font-medium text-[#FDF8F5]/70">Follow</div>}{<ul className="mt-3 flex flex-col gap-1.5 text-[18px] font-medium">{o.map(e => <li>{<Comp_L s={e} />}</li>)}</ul>}</div>}</div>}{<p className="mt-10 text-[16px] font-medium leading-[1.35]">Shot on a phone. Edited with love.{<br />}Dhaka, Bangladesh · Working worldwide</p>}{<div className={`${h} mt-10 text-center text-[24vw] font-[800] uppercase leading-[0.8]`}>Jake</div>}{<div className="mt-6 text-[13px] text-[#FDF8F5]/80">© 2026 Jake Morrison · UGC Creator</div>}</footer>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_U() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_G({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let [i, o] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_P(),
    Comp_C = Comp_L || o,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let i = 640 / (2 * Math.PI),
    o = 1.7 * i,
    Comp_L = useRef(null),
    Comp_C = Comp_P(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - a) > .5 || Math.abs(e.h - t) > .5 ? {
            top: a,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * o) / i,
        n = (Comp_D.top + Comp_D.h + 2 * o) / i,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - o * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, i, o]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_B({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: i
}) {
  let o = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    Comp_L = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    Comp_C = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${o.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${o.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${Comp_L.dot} ${o.dot}`}>{<Comp_W className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${o.base} ${a}`;
  return i ? <button type={i} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function Comp_V({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section11_Footer() {
  return <Comp_F desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section01_HeaderHero";
import Section02_Testimonials from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section02_Testimonials";
import Section03_Testimonials from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section03_Testimonials";
import Section04_Works from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section04_Works";
import Section05_Services from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section05_Services";
import Section06_About from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section06_About";
import Section07_Testimonials from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section07_Testimonials";
import Section08_Works from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section08_Works";
import Section09_About from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section09_About";
import Section10_About from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section10_About";
import Section11_Footer from "@/components/templates/ugc-creator-portfolio-landing-page-jake/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Testimonials />
      <Section03_Testimonials />
      <Section04_Works />
      <Section05_Services />
      <Section06_About />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_About />
      <Section10_About />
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