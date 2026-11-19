// @ts-nocheck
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
  let Comp_I = React.useRef(null),
    [Comp_A, Comp_R] = React.useState(!1);
  return React.useEffect(() => {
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
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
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
  React.useEffect(() => {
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
  let Comp_R = React.useRef(null),
    [l] = React.useState(Comp_H),
    [o, Comp_C] = React.useState(!1);
  React.useEffect(() => {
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