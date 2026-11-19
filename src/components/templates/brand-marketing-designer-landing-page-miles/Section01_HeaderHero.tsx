// @ts-nocheck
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