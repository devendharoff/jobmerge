// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = (e, t = 900) => `https://images.unsplash.com/${e}?w=${t}&q=80&auto=format&fit=crop`,
  i = {
    statement: ["Properties", "that create", "better", "tomorrows."],
    centerVideo: "https://videos.pexels.com/video-files/7578541/7578541-uhd_2560_1440_30fps.mp4",
    centerPoster: r("photo-1600596542815-ffad4c1539a9", 2e3),
    cards: [{
      title: "Villa Serena",
      place: "Malibu, CA",
      image: r("photo-1600585154340-be6161a56a0c"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Azure Pool House",
      place: "Miami, FL",
      image: r("photo-1613490493576-7fde63acd811"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "The Glass Residence",
      place: "Austin, TX",
      image: r("photo-1600607687920-4e2a09cf159d"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Sunset Ridge",
      place: "San Diego, CA",
      image: r("photo-1512917774080-9991f1c4c750"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "Oakwood Estate",
      place: "Denver, CO",
      image: r("photo-1600047509807-ba8f99d2cdde"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Harbor Penthouse",
      place: "Seattle, WA",
      image: r("photo-1600210492486-724fe5c67fb0"),
      side: "right",
      x: 1102,
      href: "#contact"
    }, {
      title: "Palm Court Villa",
      place: "Scottsdale, AZ",
      image: r("photo-1613977257363-707ba9348227"),
      side: "left",
      x: 70,
      href: "#contact"
    }, {
      title: "Lakeside Modern",
      place: "Lake Tahoe, NV",
      image: r("photo-1600566753086-00f18fb6b3ea"),
      side: "right",
      x: 1102,
      href: "#contact"
    }]
  };
function Comp_S({
  c: e,
  index: r
}) {
  let i = React.useRef(null),
    n = e => {
      let t = i.current;
      if (!t) return;
      let a = t.getBoundingClientRect();
      t.style.setProperty("--cx", `${e.clientX - a.left}px`), t.style.setProperty("--cy", `${e.clientY - a.top}px`);
    };
  return <a ref={i} href={e.href} className="prj-card" data-prj-card={!0} data-side={e.side} onMouseMove={n} onMouseEnter={n} aria-label={`${e.title}, ${e.place}`} style={{
    "--w": 262,
    "--h": 405,
    "--x": e.x,
    "--n": r
  }}>{<span className="prj-card-in">{<img src={e.image} alt="" loading="lazy" />}{<span className="prj-cross prj-cross-x" aria-hidden={!0} />}{<span className="prj-cross prj-cross-y" aria-hidden={!0} />}{<span className="prj-view" aria-hidden={!0}>View</span>}{<span className="prj-label" aria-hidden={!0}>{<span className="prj-label-title">{e.title}</span>}{<span className="prj-label-place">{e.place}</span>}</span>}</span>}</a>;
}
let n = `@import url("https://fonts.googleapis.com/css2?family=Boldonse&family=Inter+Tight:wght@400;500;600&display=swap");
`,
  o = `
.prj {
  --brand: #FA6E43;
  --dark: #0A0A0A;
  --paper: #F7F6F3;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --heading: "Boldonse", system-ui, sans-serif;
  --body: "Inter Tight", system-ui, sans-serif;
  position: relative;
  z-index: 2;
  margin-top: -40px; /* tucks under the Services section's rounded bottom */
  background: var(--dark);
  color: #fff;
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
.prj *, .prj *::before, .prj *::after { box-sizing: border-box; }
.prj h2 { margin: 0; }

/* the stage sticks for the whole section */
.prj-d { height: 300vh; --u: calc(100vw / 1440); }
.prj-m { height: 220vh; --u: calc(100vw / 390); }
.prj-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }

/* center photo */
/* centred with inset + auto margins, so every scale shrinks it toward the middle */
.prj-center {
  position: absolute; inset: 0; margin: auto; overflow: hidden; background: #1a1a1a;
  scale: calc(1 - var(--sp, 0) * 0.3);
  transform: scale(0.82); opacity: 0;
  transition: transform 1.6s var(--ease), opacity 1.2s var(--ease);
}
.prj.is-in .prj-center { transform: none; opacity: 1; }
.prj-center video { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.15); transition: transform 2.2s var(--ease); }
.prj.is-in .prj-center video { transform: none; }

/* cards */
.prj-cards { position: absolute; inset: 0; }
.prj-card {
  position: absolute; top: 0; display: block; color: #fff; text-decoration: none; cursor: none;
  will-change: transform;
}
.prj-card-in {
  position: relative; display: block; width: 100%; height: 100%; overflow: hidden;
  opacity: 0; translate: 0 120px;
  transition: opacity 1.2s var(--ease), translate 1.6s var(--ease);
  transition-delay: calc(0.3s + var(--n) * 0.07s);
}
.prj.is-in .prj-card-in { opacity: 1; translate: 0 0; }
.prj-card img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
  transition: filter 0.5s var(--ease), scale 0.8s var(--ease);
}

/* hover: soft blur, crosshair + VIEW, title slides up at the bottom */
.prj-card:hover img { filter: blur(2.5px); scale: 1.04; }
.prj-cross, .prj-view { position: absolute; z-index: 2; pointer-events: none; opacity: 0; transition: opacity 0.35s var(--ease); }
.prj-cross { background: rgba(255, 255, 255, 0.75); }
.prj-cross-x { left: 0; right: 0; height: 1px; top: var(--cy, 50%); }
.prj-cross-y { top: 0; bottom: 0; width: 1px; left: var(--cx, 50%); }
.prj-view {
  left: var(--cx, 50%); top: var(--cy, 50%); display: grid; place-items: center; border-radius: 50%;
  background: var(--paper); color: #121212; font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em;
  transform: translate(-50%, -50%) scale(0.3); transition: opacity 0.35s var(--ease), transform 0.5s var(--ease);
}
.prj-card:hover .prj-cross, .prj-card:hover .prj-view { opacity: 1; }
.prj-card:hover .prj-view { transform: translate(-50%, -50%) scale(1); }
.prj-label {
  position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column;
  background: linear-gradient(transparent, rgba(10, 10, 10, 0.75));
  transform: translateY(101%); transition: transform 0.6s var(--ease);
}
.prj-card:hover .prj-label { transform: none; }
.prj-label-title { font-family: var(--heading); line-height: 1.45; white-space: normal; }
.prj-label-place { color: rgba(255, 255, 255, 0.72); text-transform: uppercase; letter-spacing: 0.06em; }
.prj-card:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }

/* statement */
.prj-statement {
  position: absolute; z-index: 5; left: 50%; top: 50%; transform: translate(-50%, -50%); width: max-content;
  display: flex; flex-direction: column; align-items: center; text-align: center; pointer-events: none;
  font-family: var(--heading); font-weight: 400; color: #fff; white-space: nowrap;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.18);
}
.prj-line { display: block; overflow: hidden; padding: 0.04em 0.06em 0.1em; }
.prj-line > span {
  display: block; transform: translateY(110%);
  transition: transform 1.3s var(--ease); transition-delay: calc(0.35s + var(--i) * 0.12s);
}
.prj.is-in .prj-line > span { transform: none; }

/* ---------- desktop (1440 design) ---------- */
.prj-d .prj-center { width: calc(780 * var(--u)); height: calc(555 * var(--u)); }
.prj-d .prj-card { left: calc(var(--x) * var(--u)); width: calc(var(--w) * var(--u)); height: calc(var(--h) * var(--u)); }
.prj-d .prj-view { width: calc(58 * var(--u)); height: calc(58 * var(--u)); font-size: max(10px, calc(12 * var(--u))); }
.prj-d .prj-label { padding: calc(40 * var(--u)) calc(16 * var(--u)) calc(14 * var(--u)); gap: calc(2 * var(--u)); }
.prj-d .prj-label-title { font-size: max(11px, calc(14 * var(--u))); }
.prj-d .prj-label-place { font-size: max(10px, calc(11 * var(--u))); }
.prj-d .prj-statement { font-size: calc(72 * var(--u)); line-height: 1.18; }

/* ---------- mobile: two lanes at the edges, smaller cards ---------- */
.prj-m .prj-center { width: calc(250 * var(--u)); height: calc(360 * var(--u)); }
.prj-m .prj-card { width: calc(var(--w) * var(--u) * 0.34); height: calc(var(--h) * var(--u) * 0.34); cursor: pointer; }
.prj-m .prj-card[data-side="left"] { left: calc(8 * var(--u)); }
.prj-m .prj-card[data-side="right"] { right: calc(8 * var(--u)); }
.prj-m .prj-cross, .prj-m .prj-view { display: none; }
.prj-m .prj-label { padding: 24px 8px 8px; }
.prj-m .prj-label-title { font-size: 11px; }
.prj-m .prj-label-place { font-size: 9px; }
.prj-m .prj-statement { font-size: calc(30 * var(--u)); line-height: 1.15; }

@media (prefers-reduced-motion: reduce) {
  .prj-center, .prj-center video, .prj-card-in, .prj-line > span { transition: none !important; transform: none !important; opacity: 1 !important; translate: none !important; }
}
`;
export default function Section04_Services() {
  let e,
    r = function () {
      let e = () => "u" < typeof document || document.documentElement.clientWidth >= 768,
        [t, r] = React.useState(e);
      return React.useEffect(() => {
        let t = () => r(e());
        return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
      }, []), t;
    }(),
    [l, c] = function (e = .2) {
      let t = React.useRef(null),
        [r, i] = React.useState(!1);
      return React.useEffect(() => {
        let a = t.current;
        if (!a) return;
        let r = new IntersectionObserver(([e]) => i(e.isIntersecting), {
          threshold: e
        });
        return r.observe(a), () => r.disconnect();
      }, [e]), [t, r];
    }(.25),
    d = React.useRef(null);
  (e = React.useRef(c)).current = c, React.useEffect(() => {
    let t = d.current;
    if (!t) return;
    let a = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
      r = Array.from(t.querySelectorAll("[data-prj-card]")),
      i = 0,
      Comp_S = performance.now(),
      n = 0,
      o = .9 * window.scrollY,
      l = c => {
        i = requestAnimationFrame(l);
        let d = Math.min(64, c - Comp_S) / 1e3;
        Comp_S = c, e.current && !a && (n += d);
        let p = t.clientWidth / 1440,
          h = t.clientHeight;
        o += (.9 * window.scrollY - o) * .12;
        let m = 38 * n * p + o,
          f = t.parentElement,
          v = Math.min(1, Math.max(0, -f.getBoundingClientRect().top / Math.max(1, f.offsetHeight - h)));
        t.style.setProperty("--sp", v.toFixed(4));
        let u = t.clientWidth < 768,
          g = 555 * p * (u ? 1.5 : 1),
          x = [[], []];
        r.forEach(e => x[+("left" !== e.dataset.side)].push(e)), x.forEach((e, t) => {
          let a = Math.max(e.length * g, h + 400 * p),
            r = m * (t ? 1.12 : 1);
          e.forEach((e, i) => {
            let Comp_S = e.offsetHeight,
              n = (i * g + 150 * t * p + 120 * p - r) % a;
            n < 0 && (n += a);
            let o = Math.min(1, Math.max(0, (n -= Comp_S + 40 * p) / h)),
              l = 270 * p * (u ? .35 : 1) * Math.pow(o, 1.5);
            e.style.transform = `translate3d(${(t ? -l : l).toFixed(1)}px, ${n.toFixed(1)}px, 0)`;
          });
        });
      };
    return i = requestAnimationFrame(l), () => cancelAnimationFrame(i);
  }, [d]);
  let p = React.useRef(null);
  return React.useEffect(() => {
    let e = p.current;
    e && (c ? e.play().catch(() => {}) : e.pause());
  }, [c]), <section id="work" ref={l} className={`prj ${r ? "prj-d" : "prj-m"} ${c ? "is-in" : ""}`}>{<style>{n + o}</img>}{<div className="prj-stage" ref={d}>{<div className="prj-center">{<video ref={p} src={i.centerVideo} poster={i.centerPoster} muted={!0} loop={!0} playsInline={!0} preload="metadata" aria-hidden={!0} />}</div>}{<div className="prj-cards">{i.cards.map((e, a) => <Comp_S c={e} index={a} />)}</div>}{<h2 className="prj-statement" aria-label={i.statement.join(" ")}>{i.statement.map((e, a) => <span className="prj-line" aria-hidden={!0}>{<span style={{
            "--i": a
          }}>{e}</span>}</span>)}</h2>}</div>}</section>;
}