## Add Template: Brand Marketing Designer Landing Page Miles

### File 1 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let a = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:ital,wght@0,400;0,500;1,400&display=swap",
    r = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
    i = [{
      label: "About",
      href: "#about"
    }, {
      label: "Services",
      href: "#services"
    }, {
      label: "Work",
      href: "#work"
    }, {
      label: "Case Studies",
      href: "#case-study"
    }, {
      label: "Process",
      href: "#process"
    }, {
      label: "Testimonials",
      href: "#testimonials"
    }, {
      label: "Contact",
      href: "#contact"
    }];
  function s({
    className: e = ""
  }) {
    return <h1 className={`font-['Gilda_Display',serif] font-normal capitalize ${e}`}>Designing {<span className="text-[#e83f20]">brands</span>} that {<span className="font-['Give_You_Glory',cursive] leading-[0]">speak</span>} before you do.</h1>;
  }
  function o({
    className: e = ""
  }) {
    return <p className={e}>From brand identity to social media campaigns, I create designs that tell your {<span className="italic text-[#e83f20]">story and connect</span>} with your audience.</p>;
  }
  function l({
    className: e = ""
  }) {
    return <div className={`relative h-[180px] w-[188px] overflow-hidden rounded-[12px] bg-[#ffeae6] ${e}`}>{<img src="https://cdn.jiro.build/Miles/Image/h1.webp" alt="Miles, brand marketing designer" className="absolute inset-0 size-full object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06]" />}</div>;
  }
  function c() {
    return <eo id="home" height={770} className="bg-[#eedcd0]">{<er style={es(0, 1, 1600, 769)} />}{<div style={es(60, 123, 356)}>{<ed>{<o className="text-[20px] leading-[27px] text-[#312c2c]" />}</ed>}{<ed delay={150} className="mt-[20px]">{<l />}</ed>}</div>}{<div style={es(850, 500, 690)}>{<ed delay={200}>{<s className="m-0 text-[68px] leading-[76px] tracking-[-2.04px] text-[#312c2c]" />}</ed>}{<ed delay={320} className="mt-[30px]">{<eu>Let’s Work Together</eu>}</ed>}</div>}</eo>;
  }
  function d() {
    return <section id="home" className="overflow-hidden bg-[#eedcd0] pb-[40px] pt-[96px]">{<div className="px-[20px]">{<ed>{<s className="m-0 text-[42px] leading-[48px] tracking-[-1.2px] text-[#312c2c]" />}</ed>}{<ed delay={120} className="mt-[20px]">{<o className="text-[17px] leading-[25px] text-[#312c2c]" />}</ed>}{<ed delay={200} className="mt-[24px]">{<eu>Let’s Work Together</eu>}</ed>}</div>}{<div className="relative mt-[28px] aspect-[1600/769] w-full">{<er className="absolute inset-0 size-full" />}{<ed delay={260} className="absolute left-[20px] top-[-8px]">{<l className="!h-[110px] !w-[115px]" />}</ed>}</div>}</section>;
  }
  function u() {
    let [e, a] = useState(!1),
      r = ei() >= 768,
      s = ei() / 1600,
      o = <div className={`relative rounded-[8px] bg-white transition-shadow duration-300 ${e ? "shadow-[0_10px_30px_-12px_rgba(15,2,0,0.25)]" : ""}`}>{<div className="flex h-[42px] items-center justify-between px-[14px]">{<a href="#home" className="flex items-center gap-[6px] text-[#041227] no-underline" onClick={() => a(!1)}>{<h />}{<span className="font-['Gilda_Display',serif] text-[16px] leading-none">Miles</span>}</a>}{<button type="button" aria-label={e ? "Close menu" : "Open menu"} aria-expanded={e} onClick={() => a(e => !e)} className="group relative flex h-[22px] w-[30px] cursor-pointer flex-col items-end justify-center gap-[5px] border-0 bg-transparent p-0">{<span className={`block h-[2px] rounded-[10px] bg-[#312c2c] transition-all duration-300 ${e ? "w-[24px] translate-y-[7px] rotate-45" : "w-[28px]"}`} />}{<span className={`block h-[2px] rounded-[10px] bg-[#312c2c] transition-all duration-300 ${e ? "w-0 opacity-0" : "w-[23px] group-hover:w-[28px]"}`} />}{<span className={`block h-[2px] rounded-[10px] bg-[#312c2c] transition-all duration-300 ${e ? "w-[24px] -translate-y-[7px] -rotate-45" : "w-[17px] group-hover:w-[28px]"}`} />}</button>}</div>}{<div className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
          gridTemplateRows: e ? "1fr" : "0fr",
          opacity: +!!e
        }}>{<nav className="overflow-hidden">{<ul className="m-0 flex list-none flex-col gap-[2px] px-[14px] pb-[14px] pt-[4px]">{i.map(e => <li>{<a href={e.href} onClick={() => a(!1)} className="inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat py-[6px] text-[16px] text-[#312c2c] no-underline transition-[background-size,color] duration-300 hover:bg-[length:100%_1px] hover:text-[#e83f20]">{e.label}</a>}</li>)}</ul>}</nav>}</div>}</div>;
    return r ? <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex justify-center font-['Inter_Tight',sans-serif]">{<div className="pointer-events-auto w-[384px]" style={{
        marginTop: 21 * s,
        transform: `scale(${s})`,
        transformOrigin: "top center"
      }}>{o}</div>}</div> : <div className="absolute left-[20px] right-[20px] top-[14px] z-50 font-['Inter_Tight',sans-serif]">{o}</div>;
  }
  function h() {
    return <svg width="30" height="22" viewBox="0 0 30 22" fill="#E83F20" aria-hidden={!0}>{<path d="M14.9656 0C14.9912 0.0336371 14.9853 0.0353799 15 0.098268C15.0006 0.325537 14.6692 1.3237 14.5949 1.57142C13.756 4.36606 12.7305 6.69365 10.9678 7.19114C10.4992 7.32337 9.91589 7.28433 9.43252 7.28828L6.31885 7.30179C5.7473 7.30864 4.90018 7.21215 4.35884 7.47166C3.45933 7.90287 2.91311 9.45459 2.45973 10.9387C1.91208 10.9387 1.36442 10.9387 0.816761 10.9387C0.634209 10.9387 0.302218 10.9357 0.0782398 11.0393L0.00718012 11.0872L0 11.0509C0.155145 10.3727 0.339693 9.72828 0.52371 9.0739C1.38707 6.00385 2.59167 3.29705 4.42714 2.42289C4.95878 2.16968 5.29361 2.19222 5.82024 2.17105C6.25387 2.15498 6.68755 2.14644 7.12139 2.14537L10.0731 2.08719C10.9376 2.07249 11.7897 2.14883 12.6407 1.8067C13.505 1.45912 14.1852 0.690142 14.9656 0Z" />}{<path d="M14.9656 22C14.9912 21.9664 14.9853 21.9646 15 21.9017C15.0006 21.6745 14.6692 20.6763 14.5949 20.4286C13.756 17.6339 12.7305 15.3064 10.9678 14.8089C10.4992 14.6766 9.91589 14.7157 9.43252 14.7117L6.31885 14.6982C5.7473 14.6914 4.90018 14.7879 4.35884 14.5283C3.45933 14.0971 2.91311 12.5454 2.45973 11.0613C1.91208 11.0613 1.36442 11.0613 0.816761 11.0613C0.634209 11.0613 0.302218 11.0643 0.0782398 10.9607L0.00718012 10.9128L0 10.9491C0.155145 11.6273 0.339693 12.2717 0.52371 12.9261C1.38707 15.9961 2.59167 18.7029 4.42714 19.5771C4.95878 19.8303 5.29361 19.8078 5.82024 19.829C6.25387 19.845 6.68755 19.8536 7.12139 19.8546L10.0731 19.9128C10.9376 19.9275 11.7897 19.8512 12.6407 20.1933C13.505 20.5409 14.1852 21.3099 14.9656 22Z" />}{<path d="M15.0344 0C15.0088 0.0336371 15.0147 0.0353799 15 0.098268C14.9994 0.325537 15.3308 1.3237 15.4051 1.57142C16.244 4.36606 17.2695 6.69365 19.0322 7.19114C19.5008 7.32337 20.0841 7.28433 20.5675 7.28828L23.6811 7.30179C24.2527 7.30864 25.0998 7.21215 25.6412 7.47166C26.5407 7.90287 27.0869 9.45459 27.5403 10.9387C28.0879 10.9387 28.6356 10.9387 29.1832 10.9387C29.3658 10.9387 29.6978 10.9357 29.9218 11.0393L29.9928 11.0872L30 11.0509C29.8449 10.3727 29.6603 9.72828 29.4763 9.0739C28.6129 6.00385 27.4083 3.29705 25.5729 2.42289C25.0412 2.16968 24.7064 2.19222 24.1798 2.17105C23.7461 2.15498 23.3124 2.14644 22.8786 2.14537L19.9269 2.08719C19.0624 2.07249 18.2103 2.14883 17.3593 1.8067C16.495 1.45912 15.8148 0.690142 15.0344 0Z" />}{<path d="M15.0344 22C15.0088 21.9664 15.0147 21.9646 15 21.9017C14.9994 21.6745 15.3308 20.6763 15.4051 20.4286C16.244 17.6339 17.2695 15.3064 19.0322 14.8089C19.5008 14.6766 20.0841 14.7157 20.5675 14.7117L23.6811 14.6982C24.2527 14.6914 25.0998 14.7879 25.6412 14.5283C26.5407 14.0971 27.0869 12.5454 27.5403 11.0613C28.0879 11.0613 28.6356 11.0613 29.1832 11.0613C29.3658 11.0613 29.6978 11.0643 29.9218 10.9607L29.9928 10.9128L30 10.9491C29.8449 11.6273 29.6603 12.2717 29.4763 12.9261C28.6129 15.9961 27.4083 18.7029 25.5729 19.5771C25.0412 19.8303 24.7064 19.8078 24.1798 19.829C23.7461 19.845 23.3124 19.8536 22.8786 19.8546L19.9269 19.9128C19.0624 19.9275 18.2103 19.8512 17.3593 20.1933C16.495 20.5409 15.8148 21.3099 15.0344 22Z" />}</svg>;
  }
  let p = [[-260, 860, 1.285], [0, 790, 1.263], [100, 772, 1.263], [200, 742, 1.255], [300, 688, 1.24], [400, 606, 1.225], [500, 520, 1.21], [600, 446, 1.24], [700, 386, 1.18], [800, 338, 1.112], [900, 302, 1.068], [1e3, 278, 1.038], [1100, 260, 1.022], [1200, 236, 1.045], [1300, 196, 1.105], [1400, 152, 1.18], [1500, 96, 1.225], [1600, 30, 1.27], [1760, -80, 1.3]],
    f = "#2a1610",
    m = 3,
    x = .8,
    g = .5,
    v = "#ff6a3a",
    b = .35,
    w = "#f0dccd",
    y = "#ffa060",
    C = "#c01400",
    M = .45,
    j = "#ffc890",
    N = 2.5,
    S = [-200, 1e3, 500],
    L = 30,
    z = 12,
    A = .97,
    k = .95,
    _ = .005,
    E = .05,
    O = "#ff3200",
    R = .34,
    G = .8,
    V = [.85, 1.1, 0, 0],
    I = "#e83f20",
    P = .5,
    T = .24,
    $ = 1.8,
    H = 260,
    B = 85,
    D = 20,
    Y = 240,
    F = 10,
    W = .4,
    X = .25,
    q = .6,
    U = .5,
    Z = 14,
    K = 9,
    Q = "#fff2e4",
    J = .05,
    ee = .05,
    et = 0,
    en = [-.5, .7, .6],
    ea = [.12, 14, .5, 90];
  function er({
    className: e = "",
    style: a
  }) {
    let i = useRef(null),
      [s, o] = useState(!1);
    return useEffect(() => {
      let e,
        t = i.current;
      if (!t) return;
      let n = null,
        a = 0,
        s = !1,
        l = !1,
        c = !1,
        d = ec(),
        u = 0,
        h = 0,
        er = 0,
        ei = 0,
        es = 0,
        eo = e => {
          if (a = 0, !n || !s) {
            h = 0;
            return;
          }
          let t = h ? Math.min(.05, (e - h) / 1e3) : 0;
          es *= Math.exp(-(1.6 * t)), er += (1 + es - er) * Math.min(1, 2.5 * t), u += t * er, ei += t, h = e, n.render(u, d ? 1 / 0 : ei), d || (a = requestAnimationFrame(eo));
        },
        el = new IntersectionObserver(([e]) => {
          let t = s;
          (s = e.isIntersecting) || (l = !1), !s || t || l || d || (ei = 0), s && (l = !0), s && !a && (a = requestAnimationFrame(eo));
        }),
        ed = new ResizeObserver(() => {
          n?.resize(), d && n && n.render(0, 1 / 0);
        }),
        eu = -1,
        eh = -1,
        ep = e => {
          n?.pointer(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1);
          let a = t.getBoundingClientRect(),
            r = e.clientY >= a.top && e.clientY <= a.bottom;
          r && eu >= 0 && (es = Math.min($ - 1, es + Math.hypot(e.clientX - eu, e.clientY - eh) / 260)), eu = e.clientX, eh = e.clientY;
          let i = r && e.clientX >= a.left && e.clientX <= a.right;
          n?.hover((e.clientX - a.left) / a.width * 2 - 1, -(2 * ((e.clientY - a.top) / a.height)) + 1, i);
        },
        ef = e => {
          e.relatedTarget || n?.hover(0, 0, !1);
        };
      return ((e = window).THREE ? Promise.resolve(e.THREE) : (!e.__threeLoading && (e.__threeLoading = new Promise((t, n) => {
        let a = document.querySelector(`script[src="${r}"]`),
          i = a ?? document.createElement("script");
        i.addEventListener("load", () => t(e.THREE)), i.addEventListener("error", n), a || (i.src = r, i.async = !0, document.head.appendChild(i));
      })), e.__threeLoading)).then(e => {
        !c && ((n = function (e, t) {
          let n = new e.WebGLRenderer({
            canvas: t,
            antialias: !0,
            alpha: !0
          });
          n.outputEncoding = e.sRGBEncoding, n.toneMapping = e.NoToneMapping, n.setClearColor(0, 0);
          let a = new e.Scene(),
            r = 384.5 / Math.tan(15 * Math.PI / 180),
            i = new e.PerspectiveCamera(30, 1600 / 769, 10, 6e3);
          i.position.set(0, 0, r);
          let s = new e.PMREMGenerator(n),
            o = new e.Scene();
          o.background = new e.Color(f);
          let l = (t, n, a, r, i, s, l) => {
            let c = new e.Mesh(new e.PlaneGeometry(t, n), new e.MeshBasicMaterial({
              color: new e.Color(s).multiplyScalar(l),
              side: e.DoubleSide
            }));
            c.position.set(a, r, i), c.lookAt(0, 0, 0), o.add(c);
          };
          l(Z, K, -3, 8, 5, Q, m), l(14, 3, 4, 4, 8, "#ffe9dc", x), l(16, 16, 0, -9, 0, v, g), l(20, 10, 0, 0, -10, w, b);
          let c = s.fromScene(o, .02);
          a.environment = c.texture;
          let d = new e.HemisphereLight(y, C, M);
          a.add(d);
          let u = new e.DirectionalLight(j, N);
          u.position.set(S[0], S[1], S[2]), a.add(u);
          let h = new e.Vector3(0, 0, 1),
            $ = new e.CatmullRomCurve3(p.map(([t, n]) => new e.Vector3(t - 800, 384.5 - n, 0)), !1, "centripetal"),
            er = $.getLength(),
            ei = e => {
              let t = p;
              if (e <= t[0][0] - 800) return t[0][2];
              for (let n = 1; n < t.length; n++) {
                let a = t[n - 1][0] - 800,
                  r = t[n][0] - 800;
                if (e <= r) {
                  let i = (e - a) / (r - a),
                    s = i * i * (3 - 2 * i);
                  return t[n - 1][2] + (t[n][2] - t[n - 1][2]) * s;
                }
              }
              return t[t.length - 1][2];
            },
            es = [];
          for (let t = 0; t <= 1e3; t++) {
            let n = t / 1e3,
              a = $.getTangentAt(n),
              r = $.getPointAt(n);
            es.push({
              p: r,
              t: a,
              n: new e.Vector3().crossVectors(a, h).normalize(),
              k: ei(r.x)
            });
          }
          let eo = new e.Vector3(),
            el = new e.Vector3(),
            ec = new e.Vector3(),
            ed = new e.Vector3(),
            eu = 1,
            eh = e => {
              let t = 1e3 * Math.min(1, Math.max(0, e / er)),
                n = Math.min(999, Math.floor(t)),
                a = t - n,
                r = es[n],
                i = es[n + 1];
              eo.lerpVectors(r.p, i.p, a), el.lerpVectors(r.t, i.t, a).normalize(), ec.lerpVectors(r.n, i.n, a).normalize(), eu = r.k + (i.k - r.k) * a, e < 0 ? eo.addScaledVector(el, e) : e > er && eo.addScaledVector(el, e - er);
            },
            ep = L,
            ef = z,
            em = ep * A / Math.sin(Math.PI / ef),
            ex = Math.sqrt(1 + (em * _) ** 2),
            eg = e => {
              let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
              return t - Math.floor(t);
            },
            ev = [];
          for (let e = 0; e < ef; e++) {
            let t = [];
            for (let n = -(8 * ep) - e % 2 * ep * k * U - eg(e) * q * ep; n < er + 8 * ep;) t.push(n), eh(n), n += 2 * ep * k * eu / ex;
            ev.push({
              list: t,
              a0: 2 * Math.PI * e / ef + (eg(e + 50) - .5) * E
            });
          }
          let eb = ev.reduce((e, t) => e + t.list.length - 1, 0),
            ew = new e.SphereGeometry(ep, 32, 24),
            ey = new e.MeshPhysicalMaterial({
              color: new e.Color(O).convertSRGBToLinear(),
              roughness: R,
              metalness: 0,
              envMapIntensity: G
            }),
            eC = new e.InstancedBufferAttribute(new Float32Array(3 * eb), 3),
            eM = new e.InstancedBufferAttribute(new Float32Array(3 * eb), 3);
          ew.setAttribute("aRadial", eC), ew.setAttribute("aAlong", eM), ey.onBeforeCompile = t => {
            t.uniforms.uAO = {
              value: new e.Vector4(V[0], V[1], V[2], V[3])
            }, t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aRadial;\nattribute vec3 aAlong;\nvarying vec3 vRadial;\nvarying vec3 vAlong;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRadial = normalize(normalMatrix * aRadial);\nvAlong = normalize(normalMatrix * aAlong);"), t.uniforms.uGeo = {
              value: new e.Vector4(2 * k, 2 * A, em / ep, (em - .9 * ep) / ep)
            }, t.uniforms.uDirect = {
              value: W
            }, t.uniforms.uSinA = {
              value: Math.sin(Math.PI / ef)
            }, t.uniforms.uBounce = {
              value: X
            }, t.uniforms.uDirSpec = {
              value: et
            }, t.uniforms.uHL = {
              value: new e.Vector4(en[0], en[1], en[2], 0)
            }, t.uniforms.uHS = {
              value: new e.Vector4(ea[0], ea[1], ea[2], ea[3])
            }, t.uniforms.uAssemble = eO, t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
        uniform vec4 uAO; uniform vec4 uGeo; uniform float uDirect; uniform float uSinA; uniform float uBounce; uniform float uDirSpec; uniform vec4 uHL; uniform vec4 uHS; uniform float uAssemble;
        varying vec3 vRadial; varying vec3 vAlong;
        // analytic sphere occlusion (Quilez): occluder centre c, radius ra, surface point p, normal n
        float sphOcc(vec3 p, vec3 n, vec3 c, float ra) {
          vec3 d = c - p; float l = length(d);
          return max(0.0, dot(n, d / l)) * (ra * ra) / (l * l);
        }`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        {
          vec3 nn = normalize(normal);
          vec3 rad = normalize(vRadial);
          vec3 al = normalize(vAlong - rad * dot(vAlong, rad));
          vec3 sd = normalize(cross(rad, al));
          vec3 p = nn; // point on a unit bead
          float cosA = sqrt(1.0 - uSinA * uSinA);
          vec3 sideOff = sd * cosA - rad * uSinA;
          vec3 sideOff2 = -sd * cosA - rad * uSinA;
          float o = 0.0;
          o += sphOcc(p, nn,  al * uGeo.x, 1.0);
          o += sphOcc(p, nn, -al * uGeo.x, 1.0);
          o += sphOcc(p, nn,  sideOff  * uGeo.y + al * 0.5, 0.85);
          o += sphOcc(p, nn,  sideOff  * uGeo.y - al * 0.5, 0.85);
          o += sphOcc(p, nn,  sideOff2 * uGeo.y + al * 0.5, 0.85);
          o += sphOcc(p, nn,  sideOff2 * uGeo.y - al * 0.5, 0.85);
          o += sphOcc(p, nn, -rad * uGeo.z, uGeo.w);
          float ao = clamp(1.0 - uAO.x * o * uAssemble, 0.0, 1.0); // no contact shadows while beads are still flying in
          ao = pow(ao, uAO.y);
          reflectedLight.indirectDiffuse *= ao;
          reflectedLight.indirectSpecular *= ao;
          reflectedLight.directDiffuse *= mix(1.0 - uDirect, 1.0, ao);
          reflectedLight.directSpecular *= ao * uDirSpec;
          // soft studio highlight: broad lobe + tighter core, from a big light up-left-front
          vec3 Lh = normalize(uHL.xyz);
          vec3 Hh = normalize(Lh + geometry.viewDir);
          float nh = max(dot(nn, Hh), 0.0);
          float hl = uHS.x * pow(nh, uHS.y) + uHS.z * pow(nh, uHS.w);
          reflectedLight.directSpecular += vec3(1.0, 0.96, 0.92) * hl * ao;
          // red inter-reflection: light bouncing between the beads fills the crevices with saturated red
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * (1.0 - ao) * (0.6 + 0.4 * max(dot(nn, rad), 0.0));
        }`);
          };
          let ej = new e.InstancedMesh(ew, ey, eb);
          ej.frustumCulled = !1, a.add(ej);
          let eN = new e.SphereGeometry(1, 20, 14),
            eS = new e.MeshBasicMaterial({
              color: new e.Color(I).convertSRGBToLinear()
            }),
            eL = Math.ceil(er / (1.5 * ep)) + 16,
            ez = new e.InstancedMesh(eN, eS, eL);
          ez.frustumCulled = !1, a.add(ez);
          let eA = new e.Matrix4(),
            ek = [];
          for (let e = 0; e < eL; e++) eh(-(12 * ep) + e * ep * 1.5), ek.push([eo.x, eo.y, eo.z, (em - .9 * ep) * eu]);
          let e_ = e => {
            ek.forEach(([t, n, a, r], i) => {
              eA.makeScale(r * e + .001, r * e + .001, r * e + .001), eA.setPosition(t, n, a), ez.setMatrixAt(i, eA);
            }), ez.instanceMatrix.needsUpdate = !0;
          };
          e_(1);
          let eE = 2.5,
            eO = {
              value: 1
            },
            eR = e => 1 - Math.pow(1 - e, 4),
            eG = new e.Vector3(),
            eV = new e.Vector3(),
            eI = new e.Vector3(),
            eP = new e.Vector3(),
            eT = !1,
            e$ = 0,
            eH = 0,
            eB = 0,
            eD = new Float32Array(4 * eb),
            eY = 0,
            eF = 0,
            eW = 0,
            eX = 0,
            eq = 0;
          function eU() {
            let e = t.clientWidth,
              a = t.clientHeight;
            if (!e || !a) return;
            let s = t.getBoundingClientRect().width / e || 1;
            n.setPixelRatio(Math.min(2, (window.devicePixelRatio || 1) * Math.min(1, s))), n.setSize(e, a, !1), i.aspect = e / a;
            let o = Math.max(769, 1600 / i.aspect);
            i.fov = 2 * Math.atan(o / 2 / r) * 180 / Math.PI, i.updateProjectionMatrix();
          }
          return eU(), {
            render: function (e, t) {
              if (!function (e, t) {
                let n = t < eE,
                  a = performance.now() / 1e3,
                  r = eB ? Math.min(.05, a - eB) : 0;
                eB = a;
                let i = eT && !n ? 1 : 0;
                eH += (25 * (i - e$) - 10 * eH) * r;
                let s = (e$ = Math.min(1, Math.max(0, e$ + eH * r))) * e$ * (3 - 2 * e$);
                eV.lerp(eI, 1 - Math.exp(-(4.5 * r)));
                let o = 1 - Math.exp(-(7 * r)),
                  l = e$ > .002 || Math.abs(eH) > .001 || eY > .02,
                  c = 0,
                  d = 2 * Math.PI / Y,
                  u = e * P,
                  h = u - Math.floor(u),
                  p = Math.floor(u),
                  f = 0;
                for (let r = 0; r < ev.length; r++) {
                  let i = ev[r].list,
                    u = ev[r];
                  for (let m = 0; m < i.length - 1; m++) {
                    let x = 10007 * r + (m - p),
                      g = i[m] + (i[m + 1] - i[m]) * h;
                    eh(g), eG.crossVectors(el, ec);
                    let v = u.a0 + _ * g - e * T,
                      b = Math.cos(v),
                      w = Math.sin(v);
                    ed.copy(ec).multiplyScalar(b).addScaledVector(eG, w);
                    let y = eg(7.31 * x + 3.1),
                      C = em * eu * (1 + (y - .5) * J),
                      M = eu * (1 + (eg(3.17 * x + 9.4) - .5) * ee),
                      j = eo.x + ed.x * C,
                      N = eo.y + ed.y * C,
                      S = eo.z + ed.z * C,
                      L = M;
                    if (n) {
                      let e = eR(Math.min(1, Math.max(0, (t - .6 * eg(1.73 * x + .31)) / 1.9))),
                        n = eg(2.91 * x + 5.7) * Math.PI * 2,
                        a = (700 + 900 * eg(4.13 * x + 1.9)) * (1 - e),
                        r = (1 - e) * 1.6,
                        i = Math.cos(n + r) * a,
                        s = Math.sin(n + r) * a * .75,
                        o = (eg(6.07 * x + 2.2) - .35) * 1300 * (1 - e);
                      j += i, N += s, S += o, L = M * (.55 + .45 * e);
                    }
                    let z = 4 * f;
                    if (l) {
                      let e = Math.hypot(j - eV.x, N - eV.y),
                        t = Math.exp(-((e / H) ** 2)),
                        n = Math.sin(e * d - 3.2 * a),
                        r = Math.sin(1.8 * a + 6.28 * eg(5.3 * x + .7)),
                        i = Math.sin(.009 * g - 1.6 * a),
                        l = s * (t * (B + D * n + 5 * r) + F * i),
                        u = s * t * n * D * .3 * el.x,
                        h = s * t * (35 + 12 * n),
                        p = s * t * (.1 + .04 * n);
                      eD[z] += (u - eD[z]) * o, eD[z + 1] += (l - eD[z + 1]) * o, eD[z + 2] += (h - eD[z + 2]) * o, eD[z + 3] += (p - eD[z + 3]) * o, c = Math.max(c, Math.abs(eD[z + 1]), Math.abs(eD[z + 2]));
                    } else 0 !== eD[z + 1] && (eD[z] = eD[z + 1] = eD[z + 2] = eD[z + 3] = 0);
                    j += eD[z], N += eD[z + 1], S += eD[z + 2], L *= 1 + eD[z + 3], eA.makeScale(L, L, L), eA.setPosition(j, N, S), ej.setMatrixAt(f, eA), eC.setXYZ(f, ed.x, ed.y, ed.z);
                    let A = em * _;
                    eM.setXYZ(f, el.x + (-w * ec.x + b * eG.x) * A, el.y + (-w * ec.y + b * eG.y) * A, el.z + (-w * ec.z + b * eG.z) * A), f++;
                  }
                }
                eY = c, ej.instanceMatrix.needsUpdate = !0, eC.needsUpdate = !0, eM.needsUpdate = !0;
              }(e, t), t < eE + .1) {
                var s;
                let e,
                  n = (e = Math.min(1, Math.max(0, (t - (s = 1.455)) / (eE - s)))) * e * (3 - 2 * e);
                eO.value = n, e_(n);
              }
              eF += (eX - eF) * .06, eW += (eq - eW) * .06, i.position.set(40 * eF, -(24 * eW), r), i.lookAt(10 * eF, -(6 * eW), 0), n.render(a, i);
            },
            resize: eU,
            pointer: (e, t) => {
              eX = e, eq = t;
            },
            hover: (e, t, n) => {
              if (!n) {
                eT = !1;
                return;
              }
              eP.set(e, t, .5).unproject(i).sub(i.position), eP.multiplyScalar(-i.position.z / eP.z).add(i.position);
              let a = !1;
              for (let e = 0; e <= 1e3; e += 2) {
                let t = es[e],
                  n = (em + ep) * t.k + (eT ? B + 20 : 0),
                  r = eP.x - t.p.x,
                  i = eP.y - t.p.y;
                if (r * r + i * i <= n * n) {
                  a = !0;
                  break;
                }
              }
              eT = a, a && (eI.copy(eP), e$ < .01 && eV.copy(eI));
            },
            dispose: () => {
              ew.dispose(), ey.dispose(), eN.dispose(), eS.dispose(), c.dispose(), s.dispose(), n.dispose();
            }
          };
        }(e, t)).resize(), n.render(0, d ? 1 / 0 : 0), o(!0), el.observe(t), ed.observe(t), d || (window.addEventListener("pointermove", ep), document.addEventListener("pointerout", ef)));
      }).catch(() => {}), () => {
        c = !0, cancelAnimationFrame(a), el.disconnect(), ed.disconnect(), window.removeEventListener("pointermove", ep), document.removeEventListener("pointerout", ef), n?.dispose();
      };
    }, []), <canvas ref={i} aria-hidden={!0} className={`block transition-opacity duration-1000 motion-reduce:transition-none ${s ? "opacity-100" : "opacity-0"} ${e}`} style={a} />;
  }
  function ei() {
    let [e, t] = useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
    return useEffect(() => {
      let e = () => t(document.documentElement.clientWidth);
      return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
    }, []), e;
  }
  function es(e, t, n, a) {
    return {
      position: "absolute",
      left: e,
      top: t,
      width: n,
      height: a
    };
  }
  function eo({
    height: e,
    id: n,
    className: a = "",
    children: r
  }) {
    let i = ei() / 1600;
    return <section id={n} className={`relative w-full overflow-hidden ${a}`} style={{
      height: e * i
    }}>{<div className="absolute left-0 top-0" style={{
        width: 1600,
        height: e,
        transform: `scale(${i})`,
        transformOrigin: "top left"
      }}>{r}</div>}</section>;
  }
  function el({
    desktop: e,
    mobile: r
  }) {
    useEffect(() => {
      if (document.querySelector(`link[href="${a}"]`)) return;
      let e = document.createElement("link");
      e.rel = "stylesheet", e.href = a, document.head.appendChild(e);
    }, []);
    let i = ei() >= 768;
    return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{i ? e : r}</div>;
  }
  function ec() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function ed({
    children: e,
    delay: a = 0,
    className: r = "",
    style: i
  }) {
    let s = useRef(null),
      [o] = useState(ec),
      [l, c] = useState(!1);
    useEffect(() => {
      if (o) return;
      let e = s.current;
      if (!e) return;
      let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
        threshold: .15
      });
      return t.observe(e), () => t.disconnect();
    }, [o]);
    let d = o || l,
      u = "cubic-bezier(0.16,1,0.3,1)";
    return <div ref={s} className={r} style={{
      ...i,
      opacity: +!!d,
      transform: d ? "none" : "translateY(64px) scale(0.96)",
      filter: d ? "none" : "blur(12px)",
      transition: o ? void 0 : `opacity 1100ms ${u} ${a}ms, transform 1100ms ${u} ${a}ms, filter 1100ms ${u} ${a}ms`
    }}>{e}</div>;
  }
  function eu({
    children: e,
    href: n = "#contact",
    className: a = ""
  }) {
    return <a href={n} className={`group relative inline-flex items-center overflow-hidden rounded-[10px] border border-[#d7d7d7] bg-[#e83f20] px-[20px] py-[10px] text-[18px] font-medium leading-[26px] text-white no-underline transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97] ${a}`}>{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
  }
  export default (function () {
    return <div className="relative">{<u />}{<el desktop={<c />} mobile={<d />} />}</div>;
  });
```

### File 2 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:ital,wght@0,400;0,500;1,400&family=Onest:wght@500&family=Sorts+Mill+Goudy&display=swap",
  i = "https://cdn.jiro.build/Miles/Image/a1.webp",
  a = [{
    src: "https://cdn.jiro.build/Miles/Image/a2.webp",
    alt: "Ordinal Books tote bag"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a3.webp",
    alt: "Tessera stationery set"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a4.webp",
    alt: "Northbeam coffee packaging"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a5.webp",
    alt: "Fernlight skincare packaging"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a6.webp",
    alt: "Quillio Instagram feed on a phone"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a7.webp",
    alt: "Kitewise “Move Different” posters"
  }],
  r = [{
    value: "+185%",
    label: "Engagement Growth"
  }, {
    value: "+320%",
    label: "Social Reach"
  }, {
    value: "240%",
    label: "Sales Growth"
  }, {
    value: "500K+",
    label: "Content Views"
  }, {
    value: "4.9/5",
    label: "Client Satisfaction"
  }, {
    value: "95%",
    label: "Client Retention"
  }],
  l = ["Strategy first", "Consistency always", "Results that matter"],
  o = [{
    name: "Tessera",
    icon: "tessera"
  }, {
    name: "Northbeam",
    icon: "northbeam"
  }, {
    name: "Quillio",
    icon: "quillio"
  }, {
    name: "Fernlight",
    icon: "fernlight"
  }, {
    name: "Ordinal",
    icon: "ordinal"
  }, {
    name: "Kitewise",
    icon: "kitewise"
  }];
function Comp_C({
  className: e = ""
}) {
  return <blockquote className={`m-0 font-['Gilda_Display',serif] capitalize text-[#312c2c] ${e}`}>“Good design isn’t {<span className="text-[#e83f20]">decoration</span>}. It’s how a brand {<span className="font-['Give_You_Glory',cursive] leading-[0]">speaks</span>} before it says a word.”</blockquote>;
}
function Comp_D() {
  return <div className="flex items-center gap-[16px]">{<span className="block h-px w-[80px] bg-[#e83f20]" />}{<p className="m-0 whitespace-nowrap text-[16px] leading-[1.8] text-[#8e879c]">“Trusted by 30+ brands worldwide”</p>}{<span className="block h-px w-[80px] bg-[#e83f20]" />}</div>;
}
function Comp_X({
  value: e,
  label: n,
  small: s = !1
}) {
  return <div className="flex shrink-0 items-end gap-[4px] whitespace-nowrap">{<p className={`m-0 font-['Goudy_Old_Style','Sorts_Mill_Goudy',serif] font-bold text-white [font-variant-numeric:lining-nums] ${s ? "text-[40px] leading-[36px]" : "text-[60px] leading-[50px]"}`}>{e}</p>}{<p className={`m-0 capitalize text-[#c6c6c6] ${s ? "text-[14px] leading-[20px]" : "text-[16px] leading-[26px]"}`}>/ {n}</p>}</div>;
}
function Comp_P({
  name: e,
  icon: n,
  small: s = !1
}) {
  return <div className="flex shrink-0 items-center gap-[13px] text-[#8e879c] opacity-90 transition-colors duration-300 hover:text-[#e83f20]">{<Comp_G name={n} size={s ? 24 : 34} />}{<p className={`m-0 whitespace-nowrap font-['Onest',sans-serif] font-medium leading-[1.2] tracking-[-0.01em] ${s ? "text-[20px]" : "text-[28.77px]"}`}>{e}</p>}</div>;
}
function Comp_U({
  mobile: e = !1
}) {
  return <React.Fragment>{<N>{<h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e ? "text-[40px] leading-[48px] tracking-[-1.2px]" : "text-[60px] leading-[74px] tracking-[-1.8px]"}`}>Hi, I’m {<span className="text-[#e83f20]">Miles.</span>}</h2>}</N>}{<N delay={200} className={e ? "mt-[16px]" : "mt-[23px]"}>{<p className={`m-0 text-[#5f4936] ${e ? "text-[17px] leading-[27px]" : "text-[20px] leading-[30px]"}`}>I’m a Brand Marketing Designer with {<span className="italic text-[#e83f20]">5+ years</span>} of experience creating visuals that don’t just look good, but work hard for the business behind them. From building brand identities from {<span className="text-[#e83f20]">scratch to designing social campaigns</span>} that drive real engagement, I sit right where strategy meets creativity.</p>}</N>}{<N delay={300} className={e ? "mt-[20px]" : "mt-[30px]"}>{<ul className="m-0 list-none p-0">{l.map(e => <li className="flex items-center gap-[10px] text-[16px] leading-[30px] text-[#5f4936]">{<span className="block size-[8px] rounded-full bg-[#e83f20]" />}{e}</li>)}</ul>}</N>}{<N delay={380} className={e ? "mt-[28px]" : "mt-[55px]"}>{<Comp_K href="#">Download Resume</Comp_K>}</N>}</React.Fragment>;
}
function Comp_H({
  src: e,
  alt: n,
  Comp_W: s,
  Comp_H: i
}) {
  return <div className="shrink-0 overflow-hidden rounded-[18px]" style={{
    width: s,
    height: i
  }}>{<img src={e} alt={n} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06]" />}</div>;
}
function Comp_M() {
  return <Comp_B id="about" height={1601} className="bg-[#efdfd1]">{<div className="bg-[#0f0200]" style={Comp_V(0, 0, 1600, 163)}>{<M className="absolute left-0 top-[59px] w-[1600px]" offset={-100} gap={40} duration={45}>{r.map(e => <Comp_X {...e} />)}</M>}</div>}{<N style={Comp_V(358, 256, 884)}>{<Comp_C className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</N>}{<N delay={200} className="flex justify-center" style={Comp_V(0, 518, 1600)}>{<Comp_D />}</N>}{<div style={Comp_V(0, 577, 1600, 35)}>{<M offset={-21.6} gap={58} duration={40} reverse={!0}>{o.concat(o.slice(0, 2)).map((e, n) => <Comp_P {...e} />)}</M>}</div>}{<div style={Comp_V(60, 692, 667)}>{<Comp_U />}</div>}{<N delay={150} style={Comp_V(911, 692, 629, 440)}>{<div className="group size-full overflow-hidden rounded-[24px]">{<img src={i} alt="Miles sitting in a white armchair" className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</N>}{<div style={Comp_V(0, 1222, 1600, 322)}>{<M offset={-105} gap={20} duration={50}>{a.map(e => <Comp_H {...e} Comp_W={285} Comp_H={322} />)}</M>}</div>}</Comp_B>;
}
function Comp_F() {
  return <section id="about" className="bg-[#efdfd1] pb-[56px]">{<div className="bg-[#0f0200] py-[28px]">{<M gap={28} duration={35}>{r.map(e => <Comp_X {...e} small={!0} />)}</M>}</div>}{<div className="px-[20px] pt-[56px] text-center">{<N>{<Comp_C className="text-[30px] leading-[38px] tracking-[-0.9px]" />}</N>}{<N delay={200} className="mt-[28px] flex justify-center [&_span]:!w-[40px]">{<Comp_D />}</N>}</div>}{<M className="mt-[20px]" gap={36} duration={30} reverse={!0}>{o.map(e => <Comp_P {...e} small={!0} />)}</M>}{<div className="px-[20px] pt-[56px]">{<Comp_U mobile={!0} />}{<N delay={150} className="mt-[32px] overflow-hidden rounded-[18px]">{<img src={i} alt="Miles sitting in a white armchair" className="block aspect-[629/440] w-full object-cover" />}</N>}</div>}{<M className="mt-[40px]" gap={14} duration={40}>{a.map(e => <Comp_H {...e} Comp_W={200} Comp_H={226} />)}</M>}</section>;
}
function Comp_G({
  name: e,
  size: n
}) {
  let s = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.27
  };
  return <svg width={n} height={n} viewBox="0 0 34 34" aria-hidden={!0}>{"tessera" === e && <g {...s}>{<rect Comp_X="5.67" Comp_Y="5.67" width="9.92" height="9.92" rx="2.27" />}{<circle cx="23.375" cy="10.625" r="4.96" />}{<circle cx="10.625" cy="23.375" r="4.96" />}{<rect Comp_X="18.42" Comp_Y="18.42" width="9.92" height="9.92" rx="2.27" />}</g>}{"northbeam" === e && <g {...s} strokeWidth={2.41} strokeLinecap="round">{<circle cx="17" cy="18.42" r="5.95" />}{<path d="M17 4.96V9.21M6.375 9.92L9.35 12.89M27.625 9.92L24.65 12.89M4.25 29.04H29.75" />}</g>}{"quillio" === e && <g {...s} strokeLinecap="round" strokeLinejoin="round">{<path d="M27.625 6.375C17 7.08 9.21 14.17 7.79 26.21C13.46 25.5 17.71 23.375 20.54 19.83H14.875C19.125 18.42 21.96 16.72 23.66 14.17H18.42C22.95 12.18 26.21 9.92 27.625 6.375Z" />}{<path d="M5.67 28.33L9.92 24.08" />}</g>}{"fernlight" === e && <path {...s} strokeLinecap="round" strokeLinejoin="round" d="M17 29.75V19.125M17 19.125V18.42M17 19.125C12.04 19.125 8.5 16.29 8.5 10.625C14.17 10.625 17 14.17 17 18.42M17 18.42V13.46M17 13.46V12.75C17 8.5 19.83 4.96 25.5 4.96C25.5 10.625 21.96 13.46 17 13.46Z" />}{"ordinal" === e && <g {...s}>{<circle cx="17" cy="17" r="12.04" />}{<circle cx="17" cy="17" r="6.8" />}{<circle cx="17" cy="17" r="1.98" fill="currentColor" stroke="none" />}</g>}{"kitewise" === e && <g {...s} strokeLinejoin="round">{<path d="M17 4.25L25.5 14.875L17 29.75L8.5 14.875L17 4.25Z" />}{<path d="M8.5 14.875H25.5M17 4.25V29.75" />}</g>}</svg>;
}
function Comp_J() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_V(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_B({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let a = Comp_J() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * a
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${a})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_Y({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let a = Comp_J() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{a ? e : i}</div>;
}
function Comp_W() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function N({
  children: e,
  delay: s = 0,
  className: i = "",
  style: a
}) {
  let r = (0, n.useRef)(null),
    [l] = (0, n.useState)(Comp_W),
    [o, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (l) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function M({
  children: e,
  copies: s = 2,
  duration: i = 40,
  reverse: a = !1,
  gap: r = 0,
  offset: l = 0,
  className: o = ""
}) {
  let Comp_C = (0, n.useRef)(null);
  return (0, n.useEffect)(() => {
    let e = Comp_C.current;
    if (!e || Comp_W()) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / s}%)`
      }], {
        duration: 1e3 * i,
        iterations: 1 / 0,
        direction: a ? "reverse" : "normal"
      }),
      n = () => t.pause(),
      r = () => t.play();
    return e.addEventListener("mouseenter", n), e.addEventListener("mouseleave", r), () => {
      e.removeEventListener("mouseenter", n), e.removeEventListener("mouseleave", r), t.cancel();
    };
  }, [s, i, a]), <div className={`overflow-hidden ${o}`}>{<div ref={Comp_C} className="flex w-max" style={{
      marginLeft: l
    }}>{Array.from({
        length: s
      }, (n, s) => <div aria-hidden={s > 0} className="flex shrink-0 items-stretch" style={{
        gap: r,
        paddingRight: r
      }}>{e}</div>)}</div>}</div>;
}
function Comp_K({
  children: e,
  href: n = "#contact",
  className: s = ""
}) {
  return <a href={n} className={`group relative inline-flex items-center overflow-hidden rounded-[10px] border border-[#d7d7d7] bg-[#e83f20] px-[20px] py-[10px] text-[18px] font-medium leading-[26px] text-white no-underline transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97] ${s}`}>{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
export default function Section02_About() {
  return <Comp_Y desktop={<Comp_M />} mobile={<Comp_F />} />;
}
```

### File 3 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    title: "Brand Identity",
    text: "Your brand’s first impression, built to last. I create logos and visual systems.",
    icon: "identity",
    Comp_X: 589,
    y: 115
  }, {
    title: "Social Media Design",
    text: "Scroll-stopping content that keeps your brand consistent and engaging.",
    icon: "social",
    Comp_X: 90,
    y: 238
  }, {
    title: "Marketing Campaigns",
    text: "Visuals with a goal. I design campaigns that grab attention and convert.",
    icon: "campaigns",
    Comp_X: 1088,
    y: 238
  }, {
    title: "Brand Refresh",
    text: "Outgrown your old look? I modernize your brand while keeping recognition.",
    icon: "refresh",
    Comp_X: 90,
    y: 539
  }, {
    title: "Packaging Design",
    text: "Packaging that sells from the shelf. I design packs people want to pick up.",
    icon: "packaging",
    Comp_X: 1088,
    y: 539
  }, {
    title: "Print & Collateral",
    text: "Every touchpoint matters. I make sure your brand looks just as good in hand.",
    icon: "print",
    Comp_X: 589,
    y: 662
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>What I Do {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Best.</span>}</h2>;
}
function Comp_R({
  title: e,
  text: n,
  icon: s,
  wide: i = !1
}) {
  return <article className={`group relative flex overflow-hidden rounded-[12px] bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] hover:shadow-[0_24px_40px_-24px_rgba(232,63,32,0.55)] ${i ? "h-[123px] w-[423px] p-[10px]" : "w-full gap-[14px] p-[8px]"}`}>{<div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#e83f20] text-white ${i ? "h-[103px] w-[112px]" : "h-[88px] w-[92px]"}`}>{<span className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-[1.12] ${i ? "w-[74px] h-[74px]" : "w-[60px] h-[60px]"}`}>{<Comp_C name={s} />}</span>}</div>}{<div className={i ? "ml-[13px] mt-[10px] w-[267px]" : "min-w-0 flex-1 py-[6px] pr-[6px]"}>{<h3 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] transition-colors duration-300 group-hover:text-[#e83f20] ${i ? "text-[26px] leading-[31px] tracking-[-0.78px]" : "text-[22px] tracking-[-0.6px]"}`}>{e}</h3>}{<p className={`m-0 text-[#5f4936] ${i ? "mt-[8px] text-[16px] leading-[22px]" : "mt-[4px] text-[15px] leading-[21px]"}`}>{n}</p>}</div>}</article>;
}
function Comp_L() {
  let e = (0, n.useRef)(null),
    [s, Comp_L] = (0, n.useState)(Comp_H);
  (0, n.useEffect)(() => {
    let t = e.current;
    if (!t || Comp_H()) return;
    let n = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .35
    });
    return n.observe(t), () => n.disconnect();
  }, []);
  let Comp_O = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_P id="services" height={900} className="bg-[#efdfd1]">{<div ref={e} className="pointer-events-none" style={Comp_X(0, 0, 1600, 900)} />}{<div className="flex justify-center" style={{
      ...Comp_X(0, 391, 1600),
      opacity: +!!s,
      transition: `opacity 700ms ${Comp_O} ${450 * !!s}ms`
    }}>{<Comp_F>Services</Comp_F>}</div>}{<div style={{
      ...Comp_X(0, 429, 1600),
      opacity: +!!s,
      transition: `opacity 900ms ${Comp_O} ${550 * !!s}ms`
    }}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</div>}{i.map((e, n) => {
      let Comp_A = [-6, 4, -3, 5, -5, 3][n % 6],
        Comp_L = `translate(${588.5 - e.Comp_X}px, ${388.5 - e.y}px) rotate(${Comp_A}deg) scale(0.92)`;
      return <div style={{
        ...Comp_X(e.Comp_X, e.y, 423, 123),
        zIndex: i.length - n,
        transform: s ? "none" : Comp_L,
        transition: `transform 1200ms ${Comp_O} ${s ? 150 + 90 * n : 0}ms`
      }}>{<Comp_R {...e} wide={!0} />}</div>;
    })}</Comp_P>;
}
function Comp_O() {
  return <section id="services" className="bg-[#efdfd1] px-[20px] py-[64px]">{<Comp_M className="flex justify-center">{<Comp_F>Services</Comp_F>}</Comp_M>}{<Comp_M delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_M>}{<div className="mt-[32px] flex flex-col gap-[14px]">{i.map((e, n) => <Comp_M delay={80 * n}>{<Comp_R {...e} />}</Comp_M>)}</div>}</section>;
}
function Comp_C({
  name: e
}) {
  return <svg viewBox="0 0 48 48" className="block w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{"identity" === e && <React.Fragment>{<path d="M24 13.5 16.5 26.5 21 35h6l4.5-8.5L24 13.5Z" />}{<path d="M24 13.5v10.2" />}{<circle cx="24" cy="25.3" Comp_R="1.6" />}{<path d="M20.5 35v3.5h7V35" />}{<path d="M10 10.5h11.5M26.5 10.5H38" />}{<rect Comp_X="21.5" y="8" width="5" height="5" rx="0.8" />}{<circle cx="8.5" cy="10.5" Comp_R="1.6" />}{<circle cx="39.5" cy="10.5" Comp_R="1.6" />}{<path d="M21.5 11.5C15 13.5 11 18.5 10.5 24.5M26.5 11.5C33 13.5 37 18.5 37.5 24.5" />}{<rect Comp_X="8.5" y="24.5" width="4" height="4" rx="0.7" />}{<rect Comp_X="35.5" y="24.5" width="4" height="4" rx="0.7" />}</React.Fragment>}{"social" === e && <React.Fragment>{<rect Comp_X="13" y="9" width="17" height="30" rx="3" />}{<path d="M13 34h17M13 14h10" />}{<circle cx="21.5" cy="36.5" Comp_R="1" />}{<path d="M33.5 15.6c-1.6-1.5-4.4-3.3-4.4-5.6a2.3 2.3 0 0 1 4.4-1 2.3 2.3 0 0 1 4.4 1c0 2.3-2.8 4.1-4.4 5.6Z" />}</React.Fragment>}{"campaigns" === e && <React.Fragment>{<path d="M9 21.5v6a2 2 0 0 0 2 2h4l13 7.5V12l-13 7.5h-4a2 2 0 0 0-2 2Z" />}{<path d="M15 19.5v10M28 18.5a6 6 0 0 1 0 12" />}{<path d="m17 29.5 2.2 8.5h4l-1.9-6.4" />}{<path d="M34 24.5h6M33 16.5l4.5-3M33 32.5l4.5 3" />}</React.Fragment>}{"refresh" === e && <React.Fragment>{<path d="M37.5 21A14 14 0 0 0 12.2 15.5" />}{<path d="m11.5 10.5.7 5 5-.6" />}{<path d="M10.5 27a14 14 0 0 0 25.3 5.5" />}{<path d="m36.5 37.5-.7-5-5 .6" />}{<path d="M24 17.5c.6 3.6 2.9 5.9 6.5 6.5-3.6.6-5.9 2.9-6.5 6.5-.6-3.6-2.9-5.9-6.5-6.5 3.6-.6 5.9-2.9 6.5-6.5Z" />}</React.Fragment>}{"packaging" === e && <React.Fragment>{<path d="M11.5 22.5v12L24 40l12.5-5.5v-12" />}{<path d="M24 28v12" />}{<path d="m11.5 22.5 12.5 5.5 12.5-5.5L24 17l-12.5 5.5Z" />}{<path d="m11.5 22.5-3.5 4.5 12.5 5.5 3.5-4.5M36.5 22.5l3.5 4.5-12.5 5.5-3.5-4.5" />}{<path d="M24 5.5c.4 2.4 1.9 3.9 4.3 4.3-2.4.4-3.9 1.9-4.3 4.3-.4-2.4-1.9-3.9-4.3-4.3 2.4-.4 3.9-1.9 4.3-4.3Z" />}{<path d="M17 7.5l1.5 2M31 7.5l-1.5 2M24 1.8v1" />}</React.Fragment>}{"print" === e && <React.Fragment>{<path d="M18 10h10.5L36 17.5V36a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z" />}{<path d="M28.5 10v7.5H36" />}{<path d="M16 15h-2a2 2 0 0 0-2 2v24a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1" />}</React.Fragment>}</svg>;
}
function Comp_D() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_P({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_D() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_U({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_D() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_H() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_M({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = (0, n.useRef)(null),
    [Comp_L] = (0, n.useState)(Comp_H),
    [Comp_O, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (Comp_L) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_F({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section03_Services() {
  return <Comp_U desktop={<Comp_L />} mobile={<Comp_O />} />;
}
```

### File 4 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section04_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    name: "Northbeam",
    tags: "Packaging · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p1.webp",
    alt: "Northbeam coffee packaging and merchandise flat lay",
    href: "#case-study",
    img: {
      Comp_X: 60,
      y: 278,
      w: 629,
      Comp_H: 440
    },
    cap: {
      Comp_X: 64,
      y: 732,
      w: 625
    }
  }, {
    name: "Fernlight",
    tags: "Packaging · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p2.webp",
    alt: "Fernlight botanical skincare range on stone plinths",
    href: "#case-study",
    img: {
      Comp_X: 749,
      y: 361,
      w: 791,
      Comp_H: 554
    },
    cap: {
      Comp_X: 766,
      y: 934,
      w: 774
    }
  }, {
    name: "Tessera",
    tags: "Brand Identity · Signage",
    image: "https://cdn.jiro.build/Miles/Image/p3.webp",
    alt: "Tessera studio reception with dimensional logo wall",
    href: "#case-study",
    img: {
      Comp_X: 105,
      y: 975,
      w: 584,
      Comp_H: 447
    },
    cap: {
      Comp_X: 105,
      y: 1445,
      w: 584
    }
  }, {
    name: "Kitewise",
    tags: "Campaign · Out-of-Home",
    image: "https://cdn.jiro.build/Miles/Image/p4.webp",
    alt: "Kitewise “Move Different” bus shelter poster",
    href: "#case-study",
    img: {
      Comp_X: 870,
      y: 1154,
      w: 634,
      Comp_H: 447
    },
    cap: {
      Comp_X: 895,
      y: 1643,
      w: 609
    }
  }, {
    name: "Fernlight Ritual",
    tags: "Art Direction · Product Launch",
    image: "https://cdn.jiro.build/Miles/Image/p5.webp",
    alt: "Fernlight serum, cream and cleanser product line",
    href: "#case-study",
    img: {
      Comp_X: 79,
      y: 1759,
      w: 791,
      Comp_H: 554
    },
    cap: {
      Comp_X: 96,
      y: 2332,
      w: 774
    }
  }, {
    name: "Ordinal Books",
    tags: "Retail · Brand Identity",
    image: "https://cdn.jiro.build/Miles/Image/p6.webp",
    alt: "Ordinal Books shopfront window with branded totes",
    href: "#case-study",
    img: {
      Comp_X: 944,
      y: 1786,
      w: 584,
      Comp_H: 447
    },
    cap: {
      Comp_X: 944,
      y: 2256,
      w: 584
    }
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-white ${e}`}>Brands I’ve {<span className="font-['Give_You_Glory',cursive] leading-[0] text-black">Helped</span>} Grow.</h2>;
}
function Comp_R({
  name: e,
  tags: n,
  small: s = !1
}) {
  return <div className="flex items-center justify-between text-white">{<div>{<h3 className={`m-0 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat font-['Gilda_Display',serif] font-normal capitalize transition-[background-size] duration-500 group-hover:bg-[length:100%_1px] ${s ? "text-[24px] leading-[30px] tracking-[-0.7px]" : "text-[30px] leading-[35px] tracking-[-0.9px]"}`}>{e}</h3>}{<p className={`m-0 leading-[22px] ${s ? "text-[14px]" : "text-[16px]"}`}>{n}</p>}</div>}{<Comp_D />}</div>;
}
function Comp_L({
  src: e,
  alt: s,
  delay: i = 0
}) {
  let Comp_A = (0, n.useRef)(null),
    Comp_R = (0, n.useRef)(null),
    Comp_O = (0, n.useRef)(null);
  return (0, n.useEffect)(() => {
    let e = Comp_A.current,
      t = Comp_R.current,
      n = Comp_O.current;
    if (!e || !t || !n || Comp_M()) return;
    let s = 0,
      Comp_L = 0,
      Comp_C = 0,
      Comp_D = 0,
      Comp_X = e => {
        if (s >= 1) {
          t.style.clipPath = "none", n.style.transform = "";
          return;
        }
        let i = 1 - Math.pow(1 - s, 3),
          Comp_A = 118 * i - 9,
          Comp_R = 9 * Math.sqrt(1 - i),
          Comp_L = e / 1e3,
          Comp_O = [];
        for (let e = 24; e >= 0; e--) {
          let t = e / 24,
            n = Comp_A + Comp_R * Math.sin(t * Math.PI * 3 + 4.5 * Comp_L) * (.6 + .4 * Math.sin(t * Math.PI + 1.7 * Comp_L));
          Comp_O.push(`${(100 * t).toFixed(2)}% ${n.toFixed(2)}%`);
        }
        t.style.clipPath = `polygon(0% 0%, 100% 0%, ${Comp_O.join(",")})`, n.style.transform = `translateY(${-(16 * (1 - i))}%) scale(${1 + .12 * (1 - i)})`;
      },
      Comp_P = e => {
        Comp_L = 0;
        let t = Comp_C ? Math.min(.05, (e - Comp_C) / 1e3) : 0;
        Comp_C = e, s = Math.min(1, s + t / 1.6), Comp_X(e), s < 1 && (Comp_L = requestAnimationFrame(Comp_P));
      },
      Comp_U = () => {
        cancelAnimationFrame(Comp_L), Comp_L = 0, Comp_C = 0, s = 0, Comp_X(performance.now());
      };
    Comp_U();
    let Comp_H = new IntersectionObserver(([e]) => {
      clearTimeout(Comp_D), e.isIntersecting ? Comp_D = window.setTimeout(() => {
        Comp_L || (Comp_L = requestAnimationFrame(Comp_P));
      }, i) : Comp_U();
    }, {
      threshold: .2
    });
    return Comp_H.observe(e), () => {
      Comp_H.disconnect(), clearTimeout(Comp_D), cancelAnimationFrame(Comp_L);
    };
  }, [i]), <div ref={Comp_A} className="size-full overflow-hidden rounded-[14px]">{<div ref={Comp_R} className="size-full overflow-hidden">{<img ref={Comp_O} src={e} alt={s} className="size-full object-cover" />}</div>}</div>;
}
function Comp_O() {
  return <Comp_U id="work" height={2492} className="bg-[#e83f20]">{<Comp_F className="flex justify-center" style={Comp_P(0, 100, 1600)}>{<Comp_G dark={!0} square="#ffffff">Selected Work</Comp_G>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(0, 138, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_F>}{i.map((e, n) => {
      let s = Math.min(e.img.Comp_X, e.cap.Comp_X),
        i = Math.max(e.img.Comp_X + e.img.w, e.cap.Comp_X + e.cap.w),
        Comp_A = e.cap.y + 57 - e.img.y;
      return <div style={Comp_P(s, e.img.y, i - s, Comp_A)}>{<a href={e.href} className="group absolute inset-0 block no-underline" aria-label={`${e.name} — ${e.tags}`}>{<div className="overflow-hidden rounded-[14px]" style={Comp_P(e.img.Comp_X - s, 0, e.img.w, e.img.Comp_H)}>{<div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">{<Comp_L src={e.image} alt={e.alt} delay={n % 2 * 160} />}</div>}</div>}{<Comp_F delay={500 + n % 2 * 160} style={Comp_P(e.cap.Comp_X - s, e.cap.y - e.img.y, e.cap.w)}>{<Comp_R name={e.name} tags={e.tags} />}</Comp_F>}</a>}</div>;
    })}</Comp_U>;
}
function Comp_C() {
  return <section id="work" className="bg-[#e83f20] px-[20px] py-[64px]">{<Comp_F className="flex justify-center">{<Comp_G dark={!0} square="#ffffff">Selected Work</Comp_G>}</Comp_F>}{<Comp_F delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_F>}{<div className="mt-[36px] flex flex-col gap-[36px]">{i.map(e => <a href={e.href} className="group block no-underline">{<div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]">{<Comp_L src={e.image} alt={e.alt} />}</div>}{<Comp_F delay={450} className="mt-[12px]">{<Comp_R name={e.name} tags={e.tags} small={!0} />}</Comp_F>}</a>)}</div>}</section>;
}
function Comp_D() {
  return <span className="block size-[24px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[6px] group-hover:-rotate-45">{<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="rotate-90" aria-hidden={!0}>{<g stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">{<path d="M12.25 4V20" />}{<path d="M6.59 9.66C9.5 9.66 12.25 7.1 12.25 4" />}{<path d="M17.91 9.66C15 9.66 12.25 7.1 12.25 4" />}</g>}</svg>}</span>;
}
function Comp_X() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_U({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_X() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_H({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_X() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_M() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = (0, n.useRef)(null),
    [Comp_L] = (0, n.useState)(Comp_M),
    [Comp_O, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (Comp_L) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section04_Works() {
  return <Comp_H desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 5 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section05_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&family=Onest:wght@500&display=swap",
  i = [{
    client: "Fernlight",
    logo: "fernlight",
    award: "Packaging Excellence",
    project: "Botanical Skincare Rebrand (Beauty)",
    year: "2026",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a5.webp"
  }, {
    client: "Northbeam",
    logo: "northbeam",
    award: "Brand Identity System",
    project: "Specialty Coffee Roaster Launch (F&B)",
    year: "2025",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a4.webp"
  }, {
    client: "Kitewise",
    logo: "kitewise",
    award: "Campaign Of The Year",
    project: "Move Different Sneaker Launch (Retail)",
    year: "2025",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a7.webp"
  }, {
    client: "Tessera",
    logo: "tessera",
    award: "Visual Identity",
    project: "Architecture Studio Rebrand (Design)",
    year: "2024",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a3.webp"
  }, {
    client: "Ordinal",
    logo: "ordinal",
    award: "Retail Experience",
    project: "Independent Bookstore Identity (Culture)",
    year: "2024",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a2.webp"
  }, {
    client: "Quillio",
    logo: "quillio",
    award: "Social Growth",
    project: "Fashion Label Content System (Fashion)",
    year: "2023",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a6.webp"
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-white ${e}`}>From Idea To {<span className="font-['Give_You_Glory',cursive] leading-[0]">Impact.</span>}</h2>;
}
function Comp_R({
  name: e,
  logo: n
}) {
  return <div className="flex items-center gap-[9px] text-white">{<Comp_X name={n} />}{<span className="font-['Onest',sans-serif] text-[20px] font-medium leading-[24px] tracking-[-0.2px]">{e}</span>}</div>;
}
let l = "group block rounded-[20px] border border-solid border-[#543632] bg-[#0f0200] text-white no-underline transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#e83f20] hover:bg-[#1c0906]";
function Comp_O({
  src: e,
  alt: n,
  active: s,
  Comp_X: i,
  tilt: Comp_A
}) {
  return <div className="pointer-events-none absolute top-1/2 z-10 h-[166px] w-[148px]" style={{
    left: 0,
    transform: `translate(${i - 74}px, -50%) rotate(${s ? Comp_A : 0}deg) scale(${s ? 1 : .4})`,
    opacity: +!!s,
    transition: "transform 650ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease, clip-path 600ms cubic-bezier(0.16,1,0.3,1)",
    clipPath: s ? "inset(0% 0% 0% 0% round 14px)" : "inset(50% 50% 50% 50% round 14px)"
  }}>{<img src={e} alt={n} className="w-full h-full rounded-[14px] object-cover shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]" />}</div>;
}
function Comp_C() {
  let [e, s] = (0, n.useState)(-1),
    [Comp_C, Comp_D] = (0, n.useState)(0),
    [Comp_X, Comp_P] = (0, n.useState)(0),
    Comp_M = (0, n.useRef)(0),
    v = (0, n.useRef)(0),
    b = (t, n) => {
      let i = t.currentTarget.getBoundingClientRect(),
        Comp_A = (t.clientX - i.left) / i.width * 1440;
      Comp_P(Math.max(-8, Math.min(8, (Comp_A - Comp_M.current) * .4))), Comp_M.current = Comp_A, window.clearTimeout(v.current), v.current = window.setTimeout(() => Comp_P(0), 140), Comp_D(Math.max(74, Math.min(1366, Comp_A))), e !== n && s(n);
    },
    y = (0, n.useRef)(null),
    [w, N] = (0, n.useState)(Comp_F);
  (0, n.useEffect)(() => {
    let e = y.current;
    if (!e || Comp_F()) return;
    let t = new IntersectionObserver(([e]) => N(e.isIntersecting), {
      threshold: .25
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let M = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_H id="case-study" height={1218} className="bg-[#0f0200]">{<Comp_G className="flex justify-center" style={Comp_U(0, 80, 1600)}>{<Comp_J dark={!0}>Case Study</Comp_J>}</Comp_G>}{<Comp_G delay={200} style={Comp_U(0, 118, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_G>}{<div ref={y} className="pointer-events-none" style={Comp_U(80, 258, 1440, 880)} />}{i.map((n, Comp_A) => <div style={{
      ...Comp_U(80, 258 + 150 * Comp_A, 1440, 130),
      zIndex: e === Comp_A ? 20 : i.length - Comp_A,
      transform: w ? "none" : `translateY(${-(150 * Comp_A) + 8 * Comp_A}px) scale(${1 - .02 * Comp_A})`,
      opacity: w || Comp_A < 3 ? 1 : 0,
      transition: w ? `transform 900ms ${M} ${200 + 160 * Comp_A}ms, opacity 300ms ease ${200 + 160 * Comp_A}ms` : `transform 500ms ${M}, opacity 300ms ease`
    }}>{<a href={n.href} className={`${l} relative w-full h-full`} onMouseEnter={e => b(e, Comp_A)} onMouseMove={e => b(e, Comp_A)} onMouseLeave={() => s(-1)}>{<Comp_O src={n.image} alt={`${n.client} project`} active={e === Comp_A} Comp_X={Comp_C} tilt={Comp_X} />}{<div className="absolute left-[49px] top-[52px] h-[24px] w-[178px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[8px]">{<Comp_R name={n.client} logo={n.logo} />}</div>}{<p className="absolute left-[534px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap font-['Gilda_Display',serif] text-[20px] capitalize leading-[24px] tracking-[-0.6px] transition-colors duration-300 group-hover:text-[#e83f20]">{n.award}</p>}{<p className="absolute left-[981.5px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap text-[18px] capitalize leading-[24px]">{n.project}</p>}{<p className="absolute left-[1364.5px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap text-[18px] leading-[24px]">/ {n.year}</p>}</a>}</div>)}</Comp_H>;
}
function Comp_D() {
  return <section id="case-study" className="bg-[#0f0200] px-[20px] py-[64px]">{<Comp_G className="flex justify-center">{<Comp_J dark={!0}>Case Study</Comp_J>}</Comp_G>}{<Comp_G delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_G>}{<div className="mt-[32px] flex flex-col gap-[12px]">{i.map((e, n) => <Comp_G delay={60 * n}>{<a href={e.href} className={`${l} p-[20px]`}>{<div className="flex items-center justify-between">{<Comp_R name={e.client} logo={e.logo} />}{<span className="text-[16px] leading-[24px]">/ {e.year}</span>}</div>}{<img src={e.image} alt={`${e.client} project`} className="mt-[14px] block aspect-[285/322] w-[120px] rounded-[12px] object-cover" />}{<p className="m-0 mt-[14px] font-['Gilda_Display',serif] text-[22px] capitalize leading-[28px] group-hover:text-[#e83f20]">{e.award}</p>}{<p className="m-0 mt-[4px] text-[15px] leading-[22px] text-white/80">{e.project}</p>}</a>}</Comp_G>)}</div>}</section>;
}
function Comp_X({
  name: e
}) {
  let n = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.6
  };
  return <svg width="24" height="24" viewBox="0 0 34 34" aria-hidden={!0} className="shrink-0">{"tessera" === e && <g {...n}>{<rect Comp_X="5.67" y="5.67" width="9.92" height="9.92" rx="2.27" />}{<circle cx="23.375" cy="10.625" Comp_R="4.96" />}{<circle cx="10.625" cy="23.375" Comp_R="4.96" />}{<rect Comp_X="18.42" y="18.42" width="9.92" height="9.92" rx="2.27" />}</g>}{"northbeam" === e && <g {...n} strokeLinecap="round">{<circle cx="17" cy="18.42" Comp_R="5.95" />}{<path d="M17 4.96V9.21M6.375 9.92L9.35 12.89M27.625 9.92L24.65 12.89M4.25 29.04H29.75" />}</g>}{"quillio" === e && <g {...n} strokeLinecap="round" strokeLinejoin="round">{<path d="M27.625 6.375C17 7.08 9.21 14.17 7.79 26.21C13.46 25.5 17.71 23.375 20.54 19.83H14.875C19.125 18.42 21.96 16.72 23.66 14.17H18.42C22.95 12.18 26.21 9.92 27.625 6.375Z" />}{<path d="M5.67 28.33L9.92 24.08" />}</g>}{"fernlight" === e && <path {...n} strokeLinecap="round" strokeLinejoin="round" d="M17 29.75V19.125M17 19.125V18.42M17 19.125C12.04 19.125 8.5 16.29 8.5 10.625C14.17 10.625 17 14.17 17 18.42M17 18.42V13.46M17 13.46V12.75C17 8.5 19.83 4.96 25.5 4.96C25.5 10.625 21.96 13.46 17 13.46Z" />}{"ordinal" === e && <g {...n}>{<circle cx="17" cy="17" Comp_R="12.04" />}{<circle cx="17" cy="17" Comp_R="6.8" />}{<circle cx="17" cy="17" Comp_R="1.98" fill="currentColor" stroke="none" />}</g>}{"kitewise" === e && <g {...n} strokeLinejoin="round">{<path d="M17 4.25L25.5 14.875L17 29.75L8.5 14.875L17 4.25Z" />}{<path d="M8.5 14.875H25.5M17 4.25V29.75" />}</g>}</svg>;
}
function Comp_P() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_U(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_H({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_P() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_P() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_F() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_G({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = (0, n.useRef)(null),
    [l] = (0, n.useState)(Comp_F),
    [Comp_O, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (l) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_J({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section05_Works() {
  return <Comp_M desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 6 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section06_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    no: "01",
    title: "Discover",
    icon: "discover",
    Comp_X: 80,
    text: "Every project starts with listening. I dive into your business, audience, competitors, and goals to find what makes your brand truly different."
  }, {
    no: "02",
    title: "Design",
    icon: "design",
    Comp_X: 442,
    text: "Ideas become identity. I sketch, explore and refine concepts until every logo, colour and typeface tells your story clearly."
  }, {
    no: "03",
    title: "Develop",
    icon: "develop",
    Comp_X: 805,
    text: "I build the full system: guidelines, templates, packaging and social assets, so your brand stays consistent everywhere."
  }, {
    no: "04",
    title: "Launch",
    icon: "launch",
    Comp_X: 1167,
    text: "Your brand goes live with confidence. I support the rollout across print, digital and social, then track what’s working."
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>How I Bring {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Brands</span>} To Life.</h2>;
}
function Comp_R({
  step: e,
  active: n,
  onActivate: s,
  small: i = !1
}) {
  return <button type="button" onMouseEnter={s} onFocus={s} onClick={s} aria-pressed={n} className={`relative block w-full h-full cursor-pointer overflow-hidden border-0 p-0 text-left transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${i ? "rounded-[14px]" : "rounded-[16px]"} ${n ? "bg-[#e83f20] text-white" : "bg-white text-[#312c2c] hover:-translate-y-[4px]"}`}>{<span className={`absolute font-['Inter_Tight',sans-serif] capitalize ${i ? "left-[16px] top-[14px] text-[16px] leading-[20px]" : "left-[30px] top-[30px] text-[20px] leading-[25px]"}`}>{e.no}</span>}{<span className={`absolute left-1/2 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${n ? "scale-[1.06]" : ""} ${i ? "top-[34px] w-[70px] h-[70px]" : "top-[67px] w-[116px] h-[116px]"}`}>{<Comp_D name={e.icon} />}</span>}{<span className={`absolute left-0 w-full text-center font-['Gilda_Display',serif] capitalize transition-colors duration-500 ${n ? "text-white" : "text-[#4e4e4e]"} ${i ? "top-[118px] text-[24px] leading-[28px]" : "top-[233px] text-[40px] leading-[40px] tracking-[-1.2px]"}`}>{e.title}</span>}</button>;
}
function Comp_L({
  active: e,
  className: n = ""
}) {
  return <div className={`grid ${n}`} aria-live="polite">{i.map((n, s) => <p className="m-0 capitalize transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1]" style={{
      opacity: +(s === e),
      transform: s === e ? "none" : "translateY(14px)",
      filter: s === e ? "none" : "blur(6px)"
    }} aria-hidden={s !== e}>{n.text}</p>)}</div>;
}
function Comp_O() {
  let [e, s] = (0, n.useState)(2),
    Comp_O = (0, n.useRef)(null),
    [Comp_C, Comp_D] = (0, n.useState)(Comp_M);
  (0, n.useEffect)(() => {
    let e = Comp_O.current;
    if (!e || Comp_M()) return;
    let t = new IntersectionObserver(([e]) => Comp_D(e.isIntersecting), {
      threshold: .4
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_U id="process" height={753} className="bg-[#efdfd1]">{<Comp_F className="flex justify-center" style={Comp_P(0, 80, 1600)}>{<Comp_G>Process</Comp_G>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(0, 118, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_F>}{<div ref={Comp_O} className="pointer-events-none" style={Comp_P(80, 238, 1440, 316)} />}{i.map((n, Comp_A) => <div style={{
      ...Comp_P(n.Comp_X, 238, 353, 316),
      zIndex: i.length - Comp_A,
      transform: Comp_C ? "none" : `translateX(${i[0].Comp_X - n.Comp_X + 10 * Comp_A}px) scale(${1 - .03 * Comp_A})`,
      transition: Comp_C ? `transform 900ms ${Comp_X} ${200 + 180 * Comp_A}ms` : `transform 500ms ${Comp_X}`
    }}>{<Comp_R step={n} active={e === Comp_A} onActivate={() => s(Comp_A)} />}</div>)}{<Comp_F delay={300} style={Comp_P(534, 594, 531)}>{<Comp_L active={e} className="text-center text-[20px] leading-[30px] text-[#595959]" />}</Comp_F>}</Comp_U>;
}
function Comp_C() {
  let [e, s] = (0, n.useState)(2);
  return <section id="process" className="bg-[#efdfd1] px-[20px] py-[64px]">{<Comp_F className="flex justify-center">{<Comp_G>Process</Comp_G>}</Comp_F>}{<Comp_F delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[38px] leading-[46px] tracking-[-1.1px]" />}</Comp_F>}{<div className="mt-[32px] grid grid-cols-2 gap-[10px]">{i.map((n, i) => <Comp_F delay={80 * i} className="h-[164px]">{<Comp_R step={n} active={e === i} onActivate={() => s(i)} small={!0} />}</Comp_F>)}</div>}{<Comp_L active={e} className="mt-[24px] text-center text-[17px] leading-[26px] text-[#595959]" />}</section>;
}
function Comp_D({
  name: e
}) {
  return <svg viewBox="0 0 116 116" className="block w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{"discover" === e && <React.Fragment>{<path d="M14.5 40.93V33.31C14.5 22.92 22.92 14.5 33.32 14.5H39.55" />}{<path d="M14.5 75.07V82.69C14.5 93.08 22.92 101.5 33.32 101.5H39.39" />}{<path d="M101.5 75.07V82.69C101.5 93.08 93.08 101.5 82.69 101.5H76.46" />}{<path d="M101.5 40.93V33.31C101.5 22.92 93.08 14.5 82.68 14.5H76.61" />}{<circle cx="56.46" cy="56.03" Comp_R="16.8" />}{<path d="M67.88 68.33L76.34 76.77" />}</React.Fragment>}{"design" === e && <React.Fragment>{<path d="M37.61 14.5H78.38C92.63 14.5 101.5 24.56 101.5 38.79V77.21C101.5 91.44 92.63 101.5 78.38 101.5H37.61C23.36 101.5 14.5 91.44 14.5 77.21V38.79C14.5 24.56 23.41 14.5 37.61 14.5Z" />}{<path d="M60.23 39.49L62.2 35.93C63.59 33.42 67 32.93 69.04 34.97L83.41 49.34C85.44 51.37 84.96 54.79 82.44 56.18L78.88 58.14C76.91 59.24 74.45 58.89 72.86 57.3L61.08 45.52C59.48 43.92 59.14 41.47 60.23 39.49Z" />}{<path d="M72.54 56.96L69.16 77.35C68.93 78.76 67.69 79.8 66.24 79.77C61.08 79.63 48.87 79.64 39.73 82.2C38.65 82.49 37.61 82.12 36.93 81.43C36.24 80.74 35.87 79.71 36.18 78.65C38.71 69.49 38.75 57.29 38.59 52.11C38.57 50.68 39.61 49.45 41.02 49.21L61.42 45.84" />}{<path d="M51.24 67.13L36.92 81.45" />}</React.Fragment>}{"develop" === e && <React.Fragment>{<path d="M79.77 20.27V30.46C79.77 34.01 82.28 36.23 85.84 36.23H95.43C98.98 36.23 101.5 34.02 101.5 30.46V20.27C101.5 16.71 98.98 14.5 95.43 14.5H85.84C82.28 14.5 79.77 16.71 79.77 20.27Z" />}{<path d="M14.5 20.27V30.46C14.5 34.01 17.01 36.23 20.57 36.23H30.16C33.72 36.23 36.23 34.02 36.23 30.46V20.27C36.23 16.71 33.72 14.5 30.16 14.5H20.57C17.01 14.5 14.5 16.71 14.5 20.27Z" />}{<path d="M79.77 85.54V95.72C79.77 99.27 82.28 101.5 85.84 101.5H95.43C98.98 101.5 101.5 99.28 101.5 95.72V85.54C101.5 81.98 98.98 79.76 95.43 79.76H85.84C82.28 79.76 79.77 81.98 79.77 85.54Z" />}{<path d="M14.5 85.54V95.72C14.5 99.27 17.01 101.5 20.57 101.5H30.16C33.72 101.5 36.23 99.28 36.23 95.72V85.54C36.23 81.98 33.72 79.76 30.16 79.76H20.57C17.01 79.76 14.5 81.98 14.5 85.54Z" />}{<path d="M36.34 25.28H79.8M36.34 90.63H79.8M25.54 36.23V79.76M90.63 36.23V79.76" />}{<path d="M42.53 63.25L52.85 63.25L52.85 73.57" />}{<path d="M73.47 52.65H63.15L63.15 42.33" />}</React.Fragment>}{"launch" === e && <React.Fragment>{<path d="M34.16 63.46L20.28 79.73V92.56C26.72 90.92 33.25 89.68 39.85 88.85C51.92 87.39 64.12 87.39 76.2 88.85C82.77 89.68 89.29 90.92 95.71 92.56V79.73L81.61 63.46" />}{<path d="M40.74 91.72C37.01 81.52 34.73 70.85 33.97 60.02C33.97 60.02 32.89 25.22 58 14.5C82.73 24.8 82.03 60.02 82.03 60.02C81.29 70.86 79.01 81.53 75.26 91.72C74.16 95.14 72.68 98.42 70.84 101.5H45.21C43.49 98.35 42 95.08 40.74 91.72Z" />}{<circle cx="58.15" cy="59.08" Comp_R="6.73" />}{<path d="M54.24 37.02H77.47" />}</React.Fragment>}</svg>;
}
function Comp_X() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_U({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_X() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_H({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_X() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_M() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = (0, n.useRef)(null),
    [Comp_L] = (0, n.useState)(Comp_M),
    [Comp_O, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (Comp_L) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section06_Works() {
  return <Comp_H desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 7 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&family=Instrument+Serif&family=KoHo:wght@400&display=swap",
  i = [{
    quote: "“Our feed went from random posts to a real brand voice. Engagement more than doubled in three months, and it still feels like us.”",
    name: "Daniel Reyes",
    role: "Founder, Quillio",
    photo: "https://cdn.jiro.build/Miles/Image/te1.png"
  }, {
    quote: "“From the logo to the café menus, every detail felt considered. Miles listens first, then designs things that actually work.”",
    name: "James Whitmore",
    role: "CEO, Northbeam Coffee",
    photo: "https://cdn.jiro.build/Miles/Image/te2.png"
  }, {
    quote: "“Miles gave Fernlight a look that finally matches the quality of our formulas. Our new packaging sold out within the first month.”",
    name: "Arif Rahman",
    role: "Founder, Fernlight Skincare",
    photo: "https://cdn.jiro.build/Miles/Image/te3.png"
  }, {
    quote: "“The Move Different campaign stopped people in the street. Sell-through beat our forecast by 40%, and the visuals still get shared.”",
    name: "Lucas Meyer",
    role: "Brand Lead, Kitewise",
    photo: "https://cdn.jiro.build/Miles/Image/te4.png"
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>Kind Words From Kind {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Clients.</span>}</h2>;
}
let r = "Don’t just take my word for it. Here’s what the brands I’ve worked with have to say.";
function Comp_L() {
  return <div className="flex items-center gap-[3px]" aria-label="5 out of 5 stars">{Array.from({
      length: 5
    }, (e, n) => <svg width="19.12" height="18" viewBox="0 0 19.1243 18" aria-hidden={!0}>{<path d="M18.105 7.12H11.58L9.565 1.02L7.543 7.12L1.019 7.113L6.303 10.887L4.282 16.981L9.565 13.213L14.843 16.981L12.828 10.887L18.105 7.12Z" fill="#04DA8D" />}{<path d="M13.281 12.267L12.827 10.888L9.565 13.214L13.281 12.267Z" fill="#126849" />}</svg>)}</div>;
}
function Comp_O({
  name: e,
  role: n
}) {
  return <div className="text-[#0e2a2b]">{<p className="m-0 font-['Instrument_Serif',serif] text-[24px] leading-[31px]">{e}</p>}{<p className="m-0 font-['KoHo',sans-serif] text-[16px] leading-[21px]">{n}</p>}</div>;
}
function Comp_C({
  t: e
}) {
  return <figure className="group relative m-0 h-[343px] w-[651px] shrink-0 overflow-hidden rounded-[20px] bg-white">{<div className="absolute left-0 top-0 h-[343px] w-[301px] overflow-hidden">{<img src={e.photo} alt={e.name} className="w-full h-full object-cover object-[50%_30%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />}</div>}{<blockquote className="absolute left-[321px] top-[20px] m-0 w-[292px] font-['KoHo',sans-serif] text-[16px] leading-[21px] text-[#0e2a2b]">{e.quote}</blockquote>}{<figcaption className="absolute left-[321px] top-[226px] flex w-[260px] flex-col gap-[17px]">{<Comp_L />}{<Comp_O name={e.name} role={e.role} />}</figcaption>}</figure>;
}
function Comp_D({
  t: e
}) {
  return <figure className="m-0 flex w-[290px] shrink-0 flex-col overflow-hidden rounded-[18px] bg-white">{<div className="flex flex-1 flex-col gap-[16px] p-[18px]">{<blockquote className="m-0 font-['KoHo',sans-serif] text-[15px] leading-[21px] text-[#0e2a2b]">{e.quote}</blockquote>}{<figcaption className="mt-auto flex flex-col gap-[10px]">{<Comp_L />}{<Comp_O name={e.name} role={e.role} />}</figcaption>}</div>}{<img src={e.photo} alt={e.name} className="block h-[220px] w-full object-cover object-[50%_25%]" />}</figure>;
}
function Comp_X() {
  return <Comp_M id="testimonials" height={770} className="bg-[#efdfd1]">{<Comp_J style={Comp_H(80, 78)}>{<Comp_B>Testimonials</Comp_B>}</Comp_J>}{<Comp_J delay={200} style={Comp_H(80, 122, 568)}>{<Comp_A className="text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_J>}{<Comp_J delay={300} style={Comp_H(1198, 180, 322)}>{<p className="m-0 text-[20px] capitalize leading-[30px] text-[#595959]">{r}</p>}</Comp_J>}{<Comp_J delay={200} style={Comp_H(0, 330, 1600, 343)}>{<Comp_V offset={-139} gap={20} duration={70} copies={2}>{i.map(e => <Comp_C t={e} />)}</Comp_V>}</Comp_J>}</Comp_M>;
}
function Comp_P() {
  return <section id="testimonials" className="bg-[#efdfd1] py-[64px]">{<div className="px-[20px]">{<Comp_J>{<Comp_B>Testimonials</Comp_B>}</Comp_J>}{<Comp_J delay={200} className="mt-[14px]">{<Comp_A className="text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_J>}{<Comp_J delay={300} className="mt-[14px]">{<p className="m-0 text-[17px] capitalize leading-[26px] text-[#595959]">{r}</p>}</Comp_J>}</div>}{<Comp_V className="mt-[32px]" gap={14} duration={40} copies={3}>{i.map(e => <Comp_D t={e} />)}</Comp_V>}</section>;
}
function Comp_U() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_M({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_U() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_U() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_G() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let r = (0, n.useRef)(null),
    [Comp_L] = (0, n.useState)(Comp_G),
    [Comp_O, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (Comp_L) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  children: e,
  copies: s = 2,
  duration: i = 40,
  reverse: Comp_A = !1,
  gap: r = 0,
  offset: Comp_L = 0,
  className: Comp_O = ""
}) {
  let Comp_C = (0, n.useRef)(null);
  return (0, n.useEffect)(() => {
    let e = Comp_C.current;
    if (!e || Comp_G()) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / s}%)`
      }], {
        duration: 1e3 * i,
        iterations: 1 / 0,
        direction: Comp_A ? "reverse" : "normal"
      }),
      n = () => t.pause(),
      r = () => t.play();
    return e.addEventListener("mouseenter", n), e.addEventListener("mouseleave", r), () => {
      e.removeEventListener("mouseenter", n), e.removeEventListener("mouseleave", r), t.cancel();
    };
  }, [s, i, Comp_A]), <div className={`overflow-hidden ${Comp_O}`}>{<div ref={Comp_C} className="flex w-max" style={{
      marginLeft: Comp_L
    }}>{Array.from({
        length: s
      }, (n, s) => <div aria-hidden={s > 0} className="flex shrink-0 items-stretch" style={{
        gap: r,
        paddingRight: r
      }}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section07_Testimonials() {
  return <Comp_F desktop={<Comp_X />} mobile={<Comp_P />} />;
}
```

### File 8 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section08_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400;500&display=swap";
function Comp_I({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>Got An {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Idea?</span>} Let’s Make It Happen.</h2>;
}
function Comp_A() {
  return <Comp_P id="contact" height={830} className="bg-[#efdfd1]">{<Comp_C className="pointer-events-none" style={Comp_X(0, 0, 1600, 830)} />}{<Comp_M className="flex justify-center" style={Comp_X(0, 68, 1600)}>{<Comp_G>Usually Replies Within 24 Hours.</Comp_G>}</Comp_M>}{<Comp_M delay={200} style={Comp_X(374, 117, 851)}>{<Comp_I className="text-center text-[82px] leading-[86px] tracking-[-2.46px]" />}</Comp_M>}{<Comp_M delay={320} className="flex justify-center" style={Comp_X(0, 308, 1600)}>{<Comp_F href="mailto:hello@miles.design">Let’s Work Together</Comp_F>}</Comp_M>}</Comp_P>;
}
function Comp_R() {
  return <section id="contact" className="overflow-hidden bg-[#efdfd1] pt-[64px]">{<div className="px-[20px] text-center">{<Comp_M className="flex justify-center [&_p]:!text-[15px]">{<Comp_G>Usually Replies Within 24 Hours.</Comp_G>}</Comp_M>}{<Comp_M delay={200} className="mt-[16px]">{<Comp_I className="text-[44px] leading-[50px] tracking-[-1.3px]" />}</Comp_M>}{<Comp_M delay={320} className="mt-[24px] flex justify-center">{<Comp_F href="mailto:hello@miles.design">Let’s Work Together</Comp_F>}</Comp_M>}</div>}{<div className="relative mt-[8px] aspect-[1600/520] w-full overflow-hidden">{<Comp_C className="pointer-events-none absolute bottom-0 left-0 w-full aspect-[1600/830]" />}</div>}</section>;
}
let l = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  o = {
    W: 1600,
    H: 830,
    fov: 50,
    radius: 760,
    center: [0, -770, 300],
    tilt: [.5, 0, .32],
    bead: 24,
    along: .98,
    ringGap: 2.75,
    innerShell: 1.75,
    spin: .07,
    color: "#ff2a00",
    rough: .34,
    env: .8,
    ao: [.85, 1.1, 0, 0],
    directOcc: .4,
    bounce: .25,
    sky: "#ff8a50",
    ground: "#c01400",
    hemi: .4,
    keyColor: "#ffc890",
    key: 2.5,
    keyPos: [-200, 1e3, 500],
    hlDir: [-.5, .7, .6],
    hl: [.15, 10, .3, 60],
    hoverRadius: 220,
    hoverLift: 42,
    waveHeight: 20,
    waveLength: 240
  };
function Comp_C({
  className: e = "",
  style: s
}) {
  let Comp_I = (0, n.useRef)(null),
    [Comp_A, Comp_R] = (0, n.useState)(!1);
  return (0, n.useEffect)(() => {
    let e,
      t = Comp_I.current;
    if (!t) return;
    let n = null,
      s = 0,
      Comp_A = !1,
      Comp_C = !1,
      Comp_D = Comp_H(),
      Comp_X = 0,
      Comp_P = 0,
      Comp_U = 0,
      Comp_M = e => {
        if (s = 0, !n || !Comp_A) {
          Comp_U = 0;
          return;
        }
        let t = Comp_U ? Math.min(.05, (e - Comp_U) / 1e3) : 0;
        Comp_U = e, Comp_X += t, Comp_P += t, n.render(Comp_X, Comp_P), Comp_D || (s = requestAnimationFrame(Comp_M));
      },
      Comp_F = new IntersectionObserver(([e]) => {
        let t = Comp_A;
        (Comp_A = e.isIntersecting) && !t && (Comp_P = Comp_D ? 1 / 0 : 0, s || (s = requestAnimationFrame(Comp_M)));
      }),
      Comp_G = new ResizeObserver(() => {
        n?.resize(), Comp_D && n && n.render(0, 1 / 0);
      }),
      j = e => {
        n?.pointer(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1);
        let s = t.getBoundingClientRect(),
          Comp_I = e.clientX >= s.left && e.clientX <= s.right && e.clientY >= s.top && e.clientY <= s.bottom;
        n?.hover((e.clientX - s.left) / s.width * 2 - 1, -(2 * ((e.clientY - s.top) / s.height)) + 1, Comp_I);
      };
    return ((e = window).THREE ? Promise.resolve(e.THREE) : (!e.__threeLoading && (e.__threeLoading = new Promise((t, n) => {
      let s = document.querySelector(`script[src="${l}"]`),
        Comp_I = s ?? document.createElement("script");
      Comp_I.addEventListener("load", () => t(e.THREE)), Comp_I.addEventListener("error", n), s || (Comp_I.src = l, Comp_I.async = !0, document.head.appendChild(Comp_I));
    })), e.__threeLoading)).then(e => {
      !Comp_C && ((n = function (e, t) {
        let {
            W: n,
            H: s
          } = o,
          Comp_I = new e.WebGLRenderer({
            canvas: t,
            antialias: !0,
            alpha: !0
          });
        Comp_I.outputEncoding = e.sRGBEncoding, Comp_I.toneMapping = e.NoToneMapping, Comp_I.setClearColor(0, 0);
        let Comp_A = new e.Scene(),
          Comp_R = o.fov,
          l = s / 2 / Math.tan(Comp_R / 2 * Math.PI / 180),
          Comp_C = new e.PerspectiveCamera(Comp_R, n / s, 10, 8e3);
        Comp_C.position.set(0, 0, l);
        let Comp_D = new e.PMREMGenerator(Comp_I),
          Comp_X = new e.Scene();
        Comp_X.background = new e.Color("#2a1610");
        let Comp_P = (t, n, s, Comp_I, Comp_A, Comp_R, l) => {
          let o = new e.Mesh(new e.PlaneGeometry(t, n), new e.MeshBasicMaterial({
            color: new e.Color(Comp_R).multiplyScalar(l),
            side: e.DoubleSide
          }));
          o.position.set(s, Comp_I, Comp_A), o.lookAt(0, 0, 0), Comp_X.add(o);
        };
        Comp_P(14, 9, -3, 8, 5, "#fff2e4", 3), Comp_P(14, 3, 4, 4, 8, "#ffe9dc", .8), Comp_P(16, 16, 0, -9, 0, "#ff6a3a", .5), Comp_P(20, 10, 0, 0, -10, "#f0dccd", .35);
        let Comp_U = Comp_D.fromScene(Comp_X, .02);
        Comp_A.environment = Comp_U.texture, Comp_A.add(new e.HemisphereLight(o.sky, o.ground, o.hemi));
        let Comp_H = new e.DirectionalLight(o.keyColor, o.key);
        Comp_H.position.set(o.keyPos[0], o.keyPos[1], o.keyPos[2]), Comp_A.add(Comp_H);
        let Comp_M = o.bead,
          Comp_F = new e.Vector3(...o.center),
          Comp_G = new e.Quaternion().setFromEuler(new e.Euler(...o.tilt)),
          j = [],
          v = [o.radius, o.radius - o.innerShell * Comp_M];
        v.forEach((e, t) => {
          let n = Math.floor(Math.PI * e / (o.ringGap * Comp_M));
          for (let s = 0; s < n; s++) {
            let Comp_I = (s + .5 + .5 * t) / n * Math.PI,
              Comp_A = Math.max(1, Math.floor(2 * Math.PI * (e * Math.sin(Comp_I)) / (2 * Comp_M * o.along))),
              Comp_R = (.618 * s + .31 * t) * 2 * Math.PI;
            for (let e = 0; e < Comp_A; e++) j.push({
              phi: Comp_I,
              theta0: Comp_R + 2 * Math.PI * e / Comp_A,
              shell: t,
              id: j.length
            });
          }
        });
        let b = j.length,
          y = e => {
            let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
            return t - Math.floor(t);
          },
          w = new e.SphereGeometry(Comp_M, 24, 18),
          N = new e.InstancedBufferAttribute(new Float32Array(3 * b), 3),
          M = new e.InstancedBufferAttribute(new Float32Array(3 * b), 3);
        w.setAttribute("aRadial", N), w.setAttribute("aAlong", M);
        let k = new e.MeshPhysicalMaterial({
            color: new e.Color(o.color).convertSRGBToLinear(),
            roughness: o.rough,
            metalness: 0,
            envMapIntensity: o.env
          }),
          C = {
            value: 1
          };
        k.onBeforeCompile = t => {
          t.uniforms.uAO = {
            value: new e.Vector4(o.ao[0], o.ao[1], o.ao[2], o.ao[3])
          }, t.uniforms.uGeo = {
            value: new e.Vector4(2 * o.along, o.ringGap, o.radius / Comp_M, (o.radius - (o.innerShell + .4) * Comp_M) / Comp_M)
          }, t.uniforms.uDirect = {
            value: o.directOcc
          }, t.uniforms.uBounce = {
            value: o.bounce
          }, t.uniforms.uHL = {
            value: new e.Vector4(o.hlDir[0], o.hlDir[1], o.hlDir[2], 0)
          }, t.uniforms.uHS = {
            value: new e.Vector4(o.hl[0], o.hl[1], o.hl[2], o.hl[3])
          }, t.uniforms.uAssemble = C, t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aRadial;\nattribute vec3 aAlong;\nvarying vec3 vRadial;\nvarying vec3 vAlong;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRadial = normalize(normalMatrix * aRadial);\nvAlong = normalize(normalMatrix * aAlong);"), t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
        uniform vec4 uAO; uniform vec4 uGeo; uniform float uDirect; uniform float uBounce; uniform vec4 uHL; uniform vec4 uHS; uniform float uAssemble;
        varying vec3 vRadial; varying vec3 vAlong;
        float sphOcc(vec3 p, vec3 n, vec3 c, float ra) {
          vec3 d = c - p; float l = length(d);
          return max(0.0, dot(n, d / l)) * (ra * ra) / (l * l);
        }`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        {
          vec3 nn = normalize(normal);
          vec3 rad = normalize(vRadial);
          vec3 al = normalize(vAlong - rad * dot(vAlong, rad));
          vec3 sd = normalize(cross(rad, al));
          vec3 p = nn;
          float o = 0.0;
          o += sphOcc(p, nn,  al * uGeo.x, 1.0);
          o += sphOcc(p, nn, -al * uGeo.x, 1.0);
          o += sphOcc(p, nn,  sd * uGeo.y, 1.0);
          o += sphOcc(p, nn, -sd * uGeo.y, 1.0);
          o += sphOcc(p, nn, -rad * 1.9, 1.0);
          float ao = clamp(1.0 - uAO.x * o * uAssemble, 0.0, 1.0);
          ao = pow(ao, uAO.y);
          reflectedLight.indirectDiffuse *= ao;
          reflectedLight.indirectSpecular *= ao;
          reflectedLight.directDiffuse *= mix(1.0 - uDirect, 1.0, ao);
          reflectedLight.directSpecular *= 0.0;
          vec3 Lh = normalize(uHL.xyz);
          vec3 Hh = normalize(Lh + geometry.viewDir);
          float nh = max(dot(nn, Hh), 0.0);
          reflectedLight.directSpecular += vec3(1.0, 0.96, 0.92) * (uHS.x * pow(nh, uHS.y) + uHS.z * pow(nh, uHS.w)) * ao;
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * (1.0 - ao) * (0.6 + 0.4 * max(dot(nn, rad), 0.0));
        }`);
        };
        let L = new e.InstancedMesh(w, k, b);
        L.frustumCulled = !1, Comp_A.add(L);
        let $ = 2.5,
          z = e => 1 - Math.pow(1 - e, 4),
          S = new e.Vector3(),
          I = new e.Vector3(),
          E = new e.Ray(),
          _ = !1,
          G = 0,
          A = 0,
          R = 0,
          H = 0,
          O = new Float32Array(4 * b),
          D = 2 * Math.PI / o.waveLength,
          V = new e.Matrix4(),
          T = new e.Vector3(),
          P = new e.Vector3(),
          B = new e.Vector3(),
          F = 0,
          W = 0,
          Y = 0,
          q = 0;
        function Z() {
          let e = t.clientWidth,
            Comp_A = t.clientHeight;
          if (!e || !Comp_A) return;
          let Comp_R = t.getBoundingClientRect().width / e || 1;
          Comp_I.setPixelRatio(Math.min(2, (window.devicePixelRatio || 1) * Math.min(1, Comp_R))), Comp_I.setSize(e, Comp_A, !1), Comp_C.aspect = e / Comp_A;
          let o = Math.max(s, n / Comp_C.aspect);
          Comp_C.fov = 2 * Math.atan(o / 2 / l) * 180 / Math.PI, Comp_C.updateProjectionMatrix();
        }
        return Z(), {
          render: function (e, t) {
            var n;
            let Comp_R;
            !function (e, t) {
              let n = t < $,
                Comp_I = performance.now() / 1e3,
                Comp_A = R ? Math.min(.05, Comp_I - R) : 0;
              R = Comp_I;
              let Comp_R = _ && !n ? 1 : 0;
              A += (25 * (Comp_R - G) - 10 * A) * Comp_A, G = Math.min(1, Math.max(0, G + A * Comp_A));
              let l = G * G * (3 - 2 * G);
              S.lerp(I, 1 - Math.exp(-(4.5 * Comp_A)));
              let Comp_C = 1 - Math.exp(-(7 * Comp_A)),
                Comp_D = G > .002 || Math.abs(A) > .001 || H > .02,
                Comp_X = 0,
                Comp_P = e * o.spin;
              for (let e = 0; e < b; e++) {
                let Comp_A = j[e],
                  Comp_R = v[Comp_A.shell],
                  Comp_U = Comp_A.theta0 + Comp_P * (Comp_A.shell ? .97 : 1),
                  Comp_H = Math.sin(Comp_A.phi);
                T.set(Comp_H * Math.cos(Comp_U), Math.cos(Comp_A.phi), Comp_H * Math.sin(Comp_U)), P.copy(T).applyQuaternion(Comp_G), B.set(-Math.sin(Comp_U), 0, Math.cos(Comp_U)).applyQuaternion(Comp_G);
                let b = Comp_F.Comp_X + P.Comp_X * Comp_R,
                  w = Comp_F.y + P.y * Comp_R,
                  k = Comp_F.z + P.z * Comp_R,
                  C = 1 + (y(3.17 * Comp_A.id + 9.4) - .5) * .06,
                  $ = w < -s / 2 - 3 * Comp_M || P.z < -.35;
                if (n) {
                  let e = z(Math.min(1, Math.max(0, (t - .6 * y(1.73 * Comp_A.id + .31)) / 1.9))),
                    n = y(2.91 * Comp_A.id + 5.7) * Math.PI * 2,
                    s = (700 + 900 * y(4.13 * Comp_A.id + 1.9)) * (1 - e),
                    Comp_I = (1 - e) * 1.6;
                  b += Math.cos(n + Comp_I) * s, w -= Math.abs(Math.sin(n + Comp_I)) * s * .6, k -= 1400 * y(6.07 * Comp_A.id + 2.2) * (1 - e), C *= .3 + .7 * e * e;
                }
                let I = 4 * e;
                if (Comp_D && !Comp_A.shell) {
                  let e = Math.hypot(b - S.Comp_X, w - S.y),
                    t = Math.exp(-((e / o.hoverRadius) ** 2)),
                    n = Math.sin(e * D - 3.2 * Comp_I),
                    s = Math.sin(1.8 * Comp_I + 6.28 * y(5.3 * Comp_A.id + .7)),
                    Comp_R = l * t * (o.hoverLift + o.waveHeight * n + 5 * s);
                  O[I] += (P.Comp_X * Comp_R - O[I]) * Comp_C, O[I + 1] += (P.y * Comp_R + l * t * 12 - O[I + 1]) * Comp_C, O[I + 2] += (P.z * Comp_R - O[I + 2]) * Comp_C, O[I + 3] += (l * t * (.1 + .04 * n) - O[I + 3]) * Comp_C, Comp_X = Math.max(Comp_X, Math.abs(O[I + 1]), Math.abs(O[I + 2]));
                } else 0 !== O[I + 1] && (O[I] = O[I + 1] = O[I + 2] = O[I + 3] = 0);
                b += O[I], w += O[I + 1], k += O[I + 2], C *= 1 + O[I + 3], $ && (C = 0), V.makeScale(C, C, C), V.setPosition(b, w, k), L.setMatrixAt(e, V), N.setXYZ(e, P.Comp_X, P.y, P.z), M.setXYZ(e, B.Comp_X, B.y, B.z);
              }
              H = Comp_X, L.instanceMatrix.needsUpdate = !0, N.needsUpdate = !0, M.needsUpdate = !0;
            }(e, t), C.value = (Comp_R = Math.min(1, Math.max(0, (t - (n = 1.455)) / ($ - n)))) * Comp_R * (3 - 2 * Comp_R), F += (Y - F) * .06, W += (q - W) * .06, Comp_C.position.set(40 * F, -(24 * W), l), Comp_C.lookAt(10 * F, -(6 * W), 0), Comp_I.render(Comp_A, Comp_C);
          },
          resize: Z,
          pointer: (e, t) => {
            Y = e, q = t;
          },
          hover: (t, n, s) => {
            if (!s) {
              _ = !1;
              return;
            }
            E.origin.copy(Comp_C.position), E.direction.set(t, n, .5).unproject(Comp_C).sub(Comp_C.position).normalize();
            let Comp_I = E.intersectSphere(new e.Sphere(Comp_F, o.radius + Comp_M + (_ ? o.hoverLift : 0)), new e.Vector3());
            _ = !!Comp_I, Comp_I && (I.copy(Comp_I), G < .01 && S.copy(I));
          },
          dispose: () => {
            w.dispose(), k.dispose(), Comp_U.dispose(), Comp_D.dispose(), Comp_I.dispose();
          }
        };
      }(e, t)).resize(), n.render(0, Comp_D ? 1 / 0 : 0), Comp_R(!0), Comp_F.observe(t), Comp_G.observe(t), Comp_D || window.addEventListener("pointermove", j));
    }).catch(() => {}), () => {
      Comp_C = !0, cancelAnimationFrame(s), Comp_F.disconnect(), Comp_G.disconnect(), window.removeEventListener("pointermove", j), n?.dispose();
    };
  }, []), <canvas ref={Comp_I} aria-hidden={!0} className={`block transition-opacity duration-1000 motion-reduce:transition-none ${Comp_A ? "opacity-100" : "opacity-0"} ${e}`} style={s} />;
}
function Comp_D() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_P({
  height: e,
  id: n,
  className: s = "",
  children: Comp_I
}) {
  let Comp_A = Comp_D() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{Comp_I}</div>}</section>;
}
function Comp_U({
  desktop: e,
  mobile: Comp_I
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_D() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : Comp_I}</div>;
}
function Comp_H() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_M({
  children: e,
  delay: s = 0,
  className: Comp_I = "",
  style: Comp_A
}) {
  let Comp_R = (0, n.useRef)(null),
    [l] = (0, n.useState)(Comp_H),
    [o, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (l) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={Comp_I} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_F({
  children: e,
  href: n = "#contact",
  className: s = ""
}) {
  return <a href={n} className={`group relative inline-flex items-center overflow-hidden rounded-[10px] border border-[#d7d7d7] bg-[#e83f20] px-[20px] py-[10px] text-[18px] font-medium leading-[26px] text-white no-underline transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97] ${s}`}>{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
function Comp_G({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block size-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section08_Works() {
  return <Comp_U desktop={<Comp_A />} mobile={<Comp_R />} />;
}
```

### File 9 of 9: /components/templates/brand-marketing-designer-landing-page-miles/Section09_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Inter+Tight:wght@400;500;600&display=swap",
  i = ["Clarity", "Growth", "Transformation", "Purpose"],
  a = ["I help brands break through the noise, gain clarity,", "and create meaningful growth through thoughtful", "identity, packaging and campaign design."],
  r = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About",
    href: "#about"
  }, {
    label: "Work",
    href: "#work"
  }, {
    label: "Contact",
    href: "#contact"
  }],
  l = [{
    label: "Instagram",
    href: "https://instagram.com/"
  }, {
    label: "Facebook",
    href: "https://facebook.com/"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com/"
  }],
  o = "mailto:hello@miles.design";
function Comp_C({
  links: e,
  small: n = !1
}) {
  return <ul className={`m-0 flex list-none flex-wrap items-center p-0 ${n ? "gap-x-[12px] gap-y-[4px]" : "gap-[16px]"}`}>{e.map((e, s) => <li className={`flex items-center ${n ? "gap-[12px]" : "gap-[16px]"}`}>{s > 0 && <span className="block size-[8px] rounded-full bg-white" />}{<a href={e.href} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat text-white no-underline transition-[background-size] duration-300 hover:bg-[length:100%_2px] font-medium tracking-[0.01em] ${n ? "text-[18px] leading-[1.5]" : "text-[24px] leading-[1.5]"}`}>{e.label}</a>}</li>)}</ul>;
}
function Comp_D({
  children: e,
  href: n
}) {
  return <a href={n} className="group relative inline-flex items-center overflow-hidden rounded-full bg-white px-[20px] py-[12px] text-[16px] leading-[26px] text-[#e83f20] no-underline transition-[transform,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:text-white hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97]">{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
let x = {
  color: "rgba(246,240,213,0.3)",
  WebkitTextStroke: "6px rgba(246,240,213,0.3)",
  paintOrder: "stroke fill"
};
function Comp_P() {
  return <Comp_F id="footer" height={1021} className="bg-[#e83f20] text-white">{<Comp_V className="flex justify-between px-[64px] text-[22px] font-semibold leading-[27px]" style={Comp_M(0, 80, 1600)}>{i.map(e => <p className="m-0 whitespace-nowrap">{e}</p>)}</Comp_V>}{<div className="bg-[rgba(246,240,213,0.1)]" style={Comp_M(0, 131, 1600, 2)} />}{<Comp_V delay={150} style={Comp_M(483, 221, 634)}>{<p className="m-0 text-center text-[24px] font-medium leading-[1.5] text-[#f6f0d5]">{a.map(e => <span className="block">{e}</span>)}</p>}</Comp_V>}{<Comp_V delay={250} className="flex justify-center" style={Comp_M(0, 361, 1600)}>{<Comp_D href={o}>Book Free Consultation</Comp_D>}</Comp_V>}{<div className="bg-[rgba(246,240,213,0.1)]" style={Comp_M(0, 466, 1600, 2)} />}{<div className="flex items-start justify-between px-[64px]" style={Comp_M(0, 500, 1600)}>{<Comp_V>{<p className="m-0 font-['Gilda_Display',serif] text-[30px] uppercase leading-[28px]">Quick Links</p>}{<div className="mt-[10px]">{<Comp_C links={r} />}</div>}</Comp_V>}{<Comp_V delay={120} className="flex flex-col items-end">{<p className="m-0 font-['Gilda_Display',serif] text-[30px] uppercase leading-[28px]">Social Media</p>}{<div className="mt-[10px]">{<Comp_C links={l} />}</div>}</Comp_V>}</div>}{<Comp_V delay={200} style={Comp_M(9, 574, 1590, 430)}>{<p aria-hidden={!0} className="m-0 select-none whitespace-nowrap text-center font-['Gilda_Display',serif] text-[523px] uppercase leading-[523px]" style={x}>Miles</p>}</Comp_V>}</Comp_F>;
}
function Comp_U() {
  return <footer id="footer" className="overflow-hidden bg-[#e83f20] pt-[48px] text-white">{<div className="grid grid-cols-2 gap-y-[10px] px-[20px] text-[18px] font-semibold">{i.map(e => <p className="m-0">{e}</p>)}</div>}{<div className="mt-[24px] h-[2px] bg-[rgba(246,240,213,0.1)]" />}{<div className="px-[20px] py-[40px] text-center">{<Comp_V>{<p className="m-0 text-[19px] font-medium leading-[1.5] text-[#f6f0d5]">{a.join(" ")}</p>}</Comp_V>}{<Comp_V delay={150} className="mt-[24px] flex justify-center">{<Comp_D href={o}>Book Free Consultation</Comp_D>}</Comp_V>}</div>}{<div className="h-[2px] bg-[rgba(246,240,213,0.1)]" />}{<div className="flex flex-col gap-[28px] px-[20px] pt-[32px]">{<div>{<p className="m-0 font-['Gilda_Display',serif] text-[24px] uppercase leading-[28px]">Quick Links</p>}{<div className="mt-[8px]">{<Comp_C links={r} small={!0} />}</div>}</div>}{<div>{<p className="m-0 font-['Gilda_Display',serif] text-[24px] uppercase leading-[28px]">Social Media</p>}{<div className="mt-[8px]">{<Comp_C links={l} small={!0} />}</div>}</div>}</div>}{<p aria-hidden={!0} className="m-0 mt-[16px] select-none whitespace-nowrap text-center font-['Gilda_Display',serif] text-[30vw] uppercase leading-[1]" style={{
      ...x,
      WebkitTextStroke: "2px rgba(246,240,213,0.3)"
    }}>Miles</p>}</footer>;
}
function Comp_H() {
  let [e, t] = (0, n.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, n.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_M(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_F({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let a = Comp_H() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * a
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${a})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_G({
  desktop: e,
  mobile: i
}) {
  (0, n.useEffect)(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let a = Comp_H() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{a ? e : i}</div>;
}
function Comp_J() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_V({
  children: e,
  delay: s = 0,
  className: i = "",
  style: a
}) {
  let r = (0, n.useRef)(null),
    [l] = (0, n.useState)(Comp_J),
    [o, Comp_C] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    if (l) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    x = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${x} ${s}ms, transform 1100ms ${x} ${s}ms, filter 1100ms ${x} ${s}ms`
  }}>{e}</div>;
}
export default function Section09_Footer() {
  return <Comp_G desktop={<Comp_P />} mobile={<Comp_U />} />;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/brand-marketing-designer-landing-page-miles/Section01_HeaderHero";
import Section02_About from "@/components/templates/brand-marketing-designer-landing-page-miles/Section02_About";
import Section03_Services from "@/components/templates/brand-marketing-designer-landing-page-miles/Section03_Services";
import Section04_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section04_Works";
import Section05_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section05_Works";
import Section06_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section06_Works";
import Section07_Testimonials from "@/components/templates/brand-marketing-designer-landing-page-miles/Section07_Testimonials";
import Section08_Works from "@/components/templates/brand-marketing-designer-landing-page-miles/Section08_Works";
import Section09_Footer from "@/components/templates/brand-marketing-designer-landing-page-miles/Section09_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Works />
      <Section05_Works />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 9 files and update page.tsx