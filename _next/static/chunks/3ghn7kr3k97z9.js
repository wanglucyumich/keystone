(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 10164, (e) => {
  "use strict";
  let t, a;
  var n = e.i(88261), s = e.i(80528);
  let i = [{ code: "en", short: "EN", native: "English", english: "English", google: "en", bcp47: "en-US" }, { code: "es", short: "ES", native: "Español", english: "Spanish", google: "es", bcp47: "es-US" }, { code: "zh", short: "中文", native: "中文（简体）", english: "Chinese (Simplified)", google: "zh-CN", bcp47: "zh-CN" }, { code: "vi", short: "VI", native: "Tiếng Việt", english: "Vietnamese", google: "vi", bcp47: "vi-VN" }, { code: "ar", short: "AR", native: "العربية", english: "Arabic", rtl: true, google: "ar", bcp47: "ar" }, { code: "fr", short: "FR", native: "Français", english: "French", google: "fr", bcp47: "fr-FR" }, { code: "ko", short: "KO", native: "한국어", english: "Korean", google: "ko", bcp47: "ko-KR" }, { code: "tl", short: "FIL", native: "Filipino (Tagalog)", english: "Tagalog", google: "tl", bcp47: "fil-PH" }, { code: "ru", short: "RU", native: "Русский", english: "Russian", google: "ru", bcp47: "ru-RU" }, { code: "ht", short: "HT", native: "Kreyòl Ayisyen", english: "Haitian Creole", google: "ht", bcp47: "ht-HT" }, { code: "pt", short: "PT", native: "Português", english: "Portuguese", google: "pt", bcp47: "pt-BR" }, { code: "hi", short: "HI", native: "हिन्दी", english: "Hindi", google: "hi", bcp47: "hi-IN" }, { code: "ur", short: "UR", native: "اردو", english: "Urdu", rtl: true, google: "ur", bcp47: "ur-PK" }, { code: "bn", short: "BN", native: "বাংলা", english: "Bengali", google: "bn", bcp47: "bn-BD" }, { code: "ja", short: "JA", native: "日本語", english: "Japanese", google: "ja", bcp47: "ja-JP" }], r = i.filter((e10) => "asl" !== e10.code && !!e10.google), o = i.map((e10) => e10.code);
  function l(e10) {
    return "string" == typeof e10 && o.includes(e10);
  }
  function c(e10) {
    return l(e10) && "asl" !== e10;
  }
  function d(e10) {
    return i.find((t10) => t10.code === e10) ?? i[0];
  }
  let h = "keystone-";
  function u(e10) {
    try {
      return window.localStorage.getItem(h + e10);
    } catch {
      return null;
    }
  }
  let p = /* @__PURE__ */ new Set();
  function m(e10) {
    p.forEach((t10) => t10(e10));
  }
  function g(e10, t10) {
    try {
      window.localStorage.setItem(h + e10, t10);
    } catch {
    }
    m(e10);
  }
  function y(e10) {
    try {
      window.localStorage.removeItem(h + e10);
    } catch {
    }
    m(e10);
  }
  let x = "60e5ab7d1c", f = { es: () => e.A(57803), zh: () => e.A(94604), vi: () => e.A(23279), ar: () => e.A(88872), fr: () => e.A(50799), ko: () => e.A(19186), tl: () => e.A(65267), ru: () => e.A(9107), ht: () => e.A(22145), pt: () => e.A(96879), hi: () => e.A(5200), ur: () => e.A(16174), bn: () => e.A(16742), ja: () => e.A(98743) }, b = { es: () => e.A(42649), zh: () => e.A(84169), vi: () => e.A(72875), ar: () => e.A(75542), fr: () => e.A(39665), ko: () => e.A(82764), tl: () => e.A(95378), ru: () => e.A(15994), ht: () => e.A(80224), pt: () => e.A(8406), hi: () => e.A(96220), ur: () => e.A(81448), bn: () => e.A(59313), ja: () => e.A(98426) }, j = (0, s.createContext)({ language: "en", t: (e10) => e10, dir: "ltr", machineStatus: "idle" });
  function w(e10) {
    let { language: t10, children: a10 } = e10, [i2, r2] = (0, s.useState)({}), [o2, l2] = (0, s.useState)({}), [c2, h2] = (0, s.useState)({}), [u2, p2] = (0, s.useState)("idle");
    (0, s.useEffect)(() => {
      let e11 = false;
      return (r2({}), l2({}), h2({}), "en" === t10 || "asl" === t10) ? void p2("idle") : (p2("loading"), Promise.all([b[t10](), f[t10]()]).then((a11) => {
        let [n2, s2] = a11;
        if (e11) return;
        let i3 = n2.default, o3 = s2.default;
        if (r2(i3), l2(o3), o3.__version === x) return void p2("idle");
        let c3 = (function(e12) {
          try {
            let t11 = window.localStorage.getItem(`keystone-ui-cache-${e12}-${x}`);
            return t11 ? JSON.parse(t11) : null;
          } catch {
            return null;
          }
        })(t10);
        if (c3) {
          h2(c3), p2("ready");
          return;
        }
        p2("unavailable");
      }).catch(() => {
        e11 || p2("unavailable");
      }), () => {
        e11 = true;
      });
    }, [t10]);
    let m2 = (0, s.useCallback)((e11) => i2[e11] || o2[e11] || c2[e11] || e11, [i2, o2, c2]), g2 = (0, s.useMemo)(() => ({ language: t10, t: m2, dir: d(t10).rtl ? "rtl" : "ltr", machineStatus: u2 }), [t10, m2, u2]);
    return (0, n.jsx)(j.Provider, { value: g2, children: a10 });
  }
  function v() {
    return (0, s.useContext)(j);
  }
  function k() {
    let { language: e10 } = v();
    return (0, s.useMemo)(() => {
      let t10 = d(e10).bcp47, a10 = null;
      try {
        a10 = new Intl.DisplayNames([t10], { type: "language" });
      } catch {
        a10 = null;
      }
      return (e11) => {
        let t11 = d(e11), n2 = "zh" === e11 ? "zh-Hans" : "tl" === e11 ? "fil" : e11, s2 = null == a10 ? void 0 : a10.of(n2);
        return s2 && s2 !== n2 ? s2 : t11.english;
      };
    }, [e10]);
  }
  let N = "#eef2f3", C = "#3d5a63", S = "#9fb4ba", M = "#3f8f8c", A = "#225e5c", T = "#c62f2f", L = "#c9d6da", I = { adult: ["5–6 cm", "2–2.4 in"], child: ["5 cm", "2 in"], baby: ["4 cm", "1½ in"] };
  function P(e10) {
    let { children: t10, label: a10 } = e10;
    return (0, n.jsxs)("svg", { className: "cpr-art", role: "img", "aria-label": a10, viewBox: "0 0 320 200", xmlns: "http://www.w3.org/2000/svg", children: [(0, n.jsx)("defs", { children: (0, n.jsx)("marker", { id: "cpr-head", markerWidth: "18", markerHeight: "18", refX: "7", refY: "9", orient: "auto", markerUnits: "userSpaceOnUse", children: (0, n.jsx)("path", { d: "M0 0 L18 9 L0 18 Z", fill: T }) }) }), t10] });
  }
  function E(e10) {
    let { d: t10, width: a10 = 5 } = e10;
    return (0, n.jsx)("path", { d: t10, fill: "none", stroke: T, strokeWidth: a10, strokeLinecap: "round", markerEnd: "url(#cpr-head)" });
  }
  function z(e10) {
    let { x: t10, y: a10, lines: s2, anchor: i2 = "start" } = e10;
    return (0, n.jsx)("text", { x: t10, y: a10, fill: T, fontSize: 17, fontWeight: 800, textAnchor: i2, fontFamily: "inherit", direction: "ltr", children: s2.map((e11, a11) => (0, n.jsx)("tspan", { x: t10, dy: 19 * (0 !== a11), fontSize: 0 === a11 ? 17 : 14, fontWeight: 0 === a11 ? 800 : 700, children: e11 }, e11)) });
  }
  function K(e10) {
    let { x: t10, y: a10, r: s2 = 13 } = e10;
    return (0, n.jsxs)("g", { children: [(0, n.jsx)("circle", { cx: t10, cy: a10, r: s2, fill: "none", stroke: T, strokeWidth: 4 }), (0, n.jsx)("circle", { cx: t10, cy: a10, r: 0.32 * s2, fill: T })] });
  }
  function $() {
    return (0, n.jsx)("line", { x1: 8, y1: 172, x2: 312, y2: 172, stroke: L, strokeWidth: 4, strokeLinecap: "round" });
  }
  let F = { adult: 1, child: 0.8, baby: 0.58 };
  function W(e10) {
    let { age: t10, chestDown: a10 = 0 } = e10, s2 = F[t10];
    return (0, n.jsxs)("g", { transform: `translate(214 172) scale(${s2}) translate(-214 -172)`, stroke: C, strokeWidth: 2.6 / s2, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 24, y: 146, width: 118, height: 24, rx: 12, fill: N }), (0, n.jsx)("path", { d: `M132 171 L132 146 Q132 128 152 126 L196 ${125 + a10} Q214 ${126 + a10} 232 ${125 + a10} Q252 125 254 142 L254 171 Z`, fill: N }), (0, n.jsx)("rect", { x: 250, y: 143, width: 16, height: 16, rx: 4, fill: N }), (0, n.jsx)("circle", { cx: 284, cy: 150, r: 20, fill: N }), (0, n.jsx)("path", { d: "M290 130 L294 124 L298 132", fill: "none" })] });
  }
  function D(e10) {
    let { hx: t10, hy: a10, armsBent: s2 = false } = e10, i2 = { x: t10 - 2, y: a10 - 60 }, r2 = { x: t10 - 56, y: a10 + 6 };
    return (0, n.jsxs)("g", { stroke: A, strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round", children: [(0, n.jsx)("path", { d: `M${r2.x} ${r2.y} L${r2.x + 20} 170 L${r2.x - 40} 170`, fill: "none", stroke: M, strokeWidth: 18 }), (0, n.jsx)("path", { d: `M${r2.x} ${r2.y} L${i2.x - 6} ${i2.y + 4}`, stroke: M, strokeWidth: 26 }), (0, n.jsx)("circle", { cx: i2.x + 16, cy: i2.y - 20, r: 15, fill: M }), (0, n.jsx)("path", { d: s2 ? `M${i2.x} ${i2.y} L${t10 + 18} ${a10 - 30} L${t10} ${a10 - 4}` : `M${i2.x} ${i2.y} L${t10} ${a10 - 4}`, fill: "none", stroke: M, strokeWidth: 13 }), (0, n.jsx)("rect", { x: t10 - 16, y: a10 - 9, width: 32, height: 10, rx: 5, fill: A })] });
  }
  function H(e10) {
    let t10, { age: a10, showDepth: s2 } = e10, i2 = { x: 214 + (1 - (t10 = F[a10])) * 10, y: 172 - 48 * t10 }, r2 = 10 * !!s2, o2 = i2.y + r2 * F[a10], [l2, c2] = I[a10];
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)($, {}), "baby" === a10 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(W, { age: a10, chestDown: r2 }), (0, n.jsxs)("g", { stroke: A, strokeWidth: 2.6, strokeLinecap: "round", children: [(0, n.jsx)("path", { d: `M${i2.x - 70} ${i2.y - 70} L${i2.x - 4} ${o2 - 6}`, stroke: M, strokeWidth: 13 }), (0, n.jsx)("ellipse", { cx: i2.x, cy: o2 - 3, rx: 14, ry: 6, fill: A })] })] }) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(D, { hx: i2.x, hy: o2 }), (0, n.jsx)(W, { age: a10, chestDown: r2 }), (0, n.jsx)("rect", { x: i2.x - 16, y: o2 - 9, width: 32, height: 10, rx: 5, fill: A })] }), s2 && (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(E, { d: `M${i2.x + 42} ${i2.y - 84} L${i2.x + 42} ${i2.y - 30}`, width: 6 }), (0, n.jsxs)("g", { stroke: T, strokeWidth: 3, strokeLinecap: "round", children: [(0, n.jsx)("line", { x1: i2.x + 26, y1: i2.y - 1, x2: i2.x + 38, y2: i2.y - 1 }), (0, n.jsx)("line", { x1: i2.x + 26, y1: o2 + 2, x2: i2.x + 38, y2: o2 + 2 })] }), (0, n.jsx)(z, { x: 22, y: 40, lines: [l2, c2] })] }), !s2 && (0, n.jsx)(K, { x: i2.x, y: i2.y + 2, r: 9 })] });
  }
  function R(e10) {
    let { children: t10 } = e10;
    return (0, n.jsxs)("g", { children: [(0, n.jsxs)("g", { stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", children: [(0, n.jsx)("circle", { cx: 160, cy: 6, r: 30 }), (0, n.jsx)("rect", { x: 146, y: 28, width: 28, height: 20, rx: 6 }), (0, n.jsx)("path", { d: "M70 62 Q74 44 104 42 L216 42 Q246 44 250 62 L262 200 L58 200 Z" })] }), (0, n.jsx)("line", { x1: 160, y1: 52, x2: 160, y2: 150, stroke: S, strokeWidth: 3, strokeDasharray: "2 6", strokeLinecap: "round" }), (0, n.jsx)("line", { x1: 92, y1: 102, x2: 228, y2: 102, stroke: S, strokeWidth: 3, strokeDasharray: "2 6", strokeLinecap: "round" }), (0, n.jsx)("circle", { cx: 116, cy: 102, r: 5, fill: S }), (0, n.jsx)("circle", { cx: 204, cy: 102, r: 5, fill: S }), t10] });
  }
  function O(e10) {
    let { fill: t10 = M, opacity: a10 = 1 } = e10;
    return (0, n.jsxs)("g", { fill: t10, stroke: A, strokeWidth: 2.4, opacity: a10, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: -46, y: -19, width: 30, height: 9, rx: 4.5 }), (0, n.jsx)("rect", { x: -50, y: -8, width: 34, height: 9, rx: 4.5 }), (0, n.jsx)("rect", { x: -48, y: 3, width: 32, height: 9, rx: 4.5 }), (0, n.jsx)("rect", { x: -42, y: 14, width: 26, height: 8, rx: 4 }), (0, n.jsx)("rect", { x: -22, y: -22, width: 38, height: 46, rx: 14 }), (0, n.jsx)("rect", { x: -12, y: -36, width: 9, height: 22, rx: 4.5, transform: "rotate(-30 -8 -22)" })] });
  }
  function Y(e10) {
    let { age: t10 } = e10;
    return "baby" === t10 ? (0, n.jsxs)(R, { children: [(0, n.jsxs)("g", { stroke: A, strokeWidth: 2.4, fill: M, strokeLinejoin: "round", children: [(0, n.jsx)("path", { d: "M46 150 Q60 118 96 114 L150 112 Q156 112 156 118 Q156 124 150 124 L104 128 Q76 136 66 168 Z" }), (0, n.jsx)("path", { d: "M274 150 Q260 118 224 114 L170 112 Q164 112 164 118 Q164 124 170 124 L216 128 Q244 136 254 168 Z" })] }), (0, n.jsx)(K, { x: 160, y: 118, r: 18 }), (0, n.jsx)("ellipse", { cx: 152, cy: 118, rx: 7, ry: 11, fill: A, stroke: "white", strokeWidth: 2 }), (0, n.jsx)("ellipse", { cx: 168, cy: 118, rx: 7, ry: 11, fill: A, stroke: "white", strokeWidth: 2 })] }) : (0, n.jsxs)(R, { children: [(0, n.jsxs)("g", { transform: "translate(176 126)", children: [(0, n.jsx)(O, {}), "adult" === t10 && (0, n.jsx)("g", { transform: "translate(6 -4)", children: (0, n.jsx)(O, { fill: "#5fa8a5", opacity: 0.95 }) })] }), (0, n.jsx)(K, { x: 160, y: 126, r: 11 })] });
  }
  function U(e10) {
    let { tilt: t10, children: a10 } = e10;
    return (0, n.jsxs)("g", { children: [(0, n.jsx)("line", { x1: 0, y1: 172, x2: 320, y2: 172, stroke: L, strokeWidth: 4, strokeLinecap: "round" }), (0, n.jsxs)("g", { stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", strokeLinecap: "round", children: [(0, n.jsx)("path", { d: "M0 126 L118 126 Q138 128 140 148 L140 170 L0 170 Z" }), (0, n.jsxs)("g", { transform: `rotate(${-t10} 150 146)`, children: [(0, n.jsx)("rect", { x: 132, y: 132, width: 40, height: 26, rx: 8 }), (0, n.jsx)("path", { d: "M172 164 Q150 160 156 128 Q162 96 190 92 L200 90 L206 82 L214 92 Q222 94 222 98 L220 102 Q228 104 226 110 Q234 116 236 126 Q236 140 226 150 Q206 166 172 164 Z" }), (0, n.jsx)("path", { d: "M186 104 L194 104", fill: "none" }), a10] })] })] });
  }
  function G(e10) {
    let { age: t10 } = e10, a10 = "baby" === t10 ? 0 : "child" === t10 ? 12 : 22;
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)(U, { tilt: a10, children: [(0, n.jsx)("rect", { x: 146, y: 86, width: 46, height: 18, rx: 9, fill: M, stroke: A, transform: "rotate(-38 170 96)" }), (0, n.jsx)("rect", { x: 232, y: 122, width: 34, height: 11, rx: 5.5, fill: M, stroke: A })] }), a10 > 0 ? (0, n.jsx)(E, { d: "M276 160 Q298 128 278 96" }) : (0, n.jsx)(E, { d: "M276 150 L276 112" })] });
  }
  function B(e10) {
    let { age: t10 } = e10;
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)(U, { tilt: "baby" === t10 ? 0 : "child" === t10 ? 12 : 22, children: [(0, n.jsx)("circle", { cx: "baby" === t10 ? 214 : 224, cy: 60, r: 30, fill: M, stroke: A }), (0, n.jsx)("ellipse", { cx: "baby" === t10 ? 212 : 222, cy: 92, rx: "baby" === t10 ? 16 : 9, ry: 6, fill: A, stroke: A }), "baby" !== t10 && (0, n.jsx)("rect", { x: 176, y: 70, width: 30, height: 11, rx: 5.5, fill: M, stroke: A })] }), (0, n.jsx)(E, { d: "M56 118 L56 76" }), (0, n.jsx)(E, { d: "M96 118 L96 84" })] });
  }
  function q(e10) {
    let { x: t10, y: a10, rotate: s2 = 0 } = e10;
    return (0, n.jsxs)("g", { transform: `translate(${t10} ${a10}) rotate(${s2})`, children: [(0, n.jsx)("rect", { x: -20, y: -14, width: 40, height: 28, rx: 6, fill: "white", stroke: T, strokeWidth: 3.5 }), (0, n.jsx)("path", { d: "M-3 -8 L4 -1 L-2 1 L4 9", fill: "none", stroke: T, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" })] });
  }
  function V(e10) {
    let { age: t10 } = e10;
    return "adult" === t10 ? (0, n.jsxs)(R, { children: [(0, n.jsx)(q, { x: 116, y: 70 }), (0, n.jsx)(q, { x: 234, y: 134, rotate: -70 })] }) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)($, {}), (0, n.jsxs)("g", { stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 64, y: 92, width: 150, height: 60, rx: 26 }), (0, n.jsx)("circle", { cx: 240, cy: 118, r: 26 })] }), (0, n.jsx)(q, { x: 140, y: 84 }), (0, n.jsx)(q, { x: 140, y: 160 })] });
  }
  function Z() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)("g", { stroke: C, strokeWidth: 3, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 52, y: 24, width: 88, height: 152, rx: 16, fill: "white" }), (0, n.jsx)("rect", { x: 64, y: 44, width: 64, height: 104, rx: 6, fill: "#f3f8f9" })] }), (0, n.jsx)("text", { x: 96, y: 106, fill: T, fontSize: 30, fontWeight: 800, textAnchor: "middle", fontFamily: "inherit", direction: "ltr", children: "911" }), (0, n.jsxs)("g", { fill: "none", stroke: T, strokeWidth: 4, strokeLinecap: "round", children: [(0, n.jsx)("path", { d: "M152 82 Q162 96 152 110" }), (0, n.jsx)("path", { d: "M164 72 Q180 96 164 120" })] }), (0, n.jsxs)("g", { stroke: A, strokeWidth: 3, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 192, y: 60, width: 92, height: 104, rx: 14, fill: M }), (0, n.jsx)("path", { d: "M222 60 L222 46 L254 46 L254 60", fill: "none" }), (0, n.jsx)("rect", { x: 206, y: 76, width: 64, height: 40, rx: 6, fill: "white" }), (0, n.jsx)("circle", { cx: 238, cy: 140, r: 11, fill: "white" })] }), (0, n.jsx)("path", { d: "M241 82 L230 98 L240 98 L234 112 L248 94 L238 94 Z", fill: T })] });
  }
  function _(e10) {
    let { age: t10 } = e10, a10 = F[t10], s2 = { x: 214 + 70 * a10, y: 172 - 22 * a10 }, i2 = "baby" === t10 ? { x: 214 + -184 * a10, y: 172 - 14 * a10 } : { x: 214 + 26 * a10, y: 172 - 44 * a10 };
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)($, {}), (0, n.jsx)(W, { age: t10 }), (0, n.jsx)("path", { d: `M${i2.x - 40} ${i2.y - 70} L${i2.x} ${i2.y - 12}`, stroke: M, strokeWidth: 13, strokeLinecap: "round" }), (0, n.jsx)("ellipse", { cx: i2.x, cy: i2.y - 8, rx: 12, ry: 7, fill: A }), (0, n.jsx)(K, { x: i2.x, y: i2.y + 2, r: 8 }), (0, n.jsxs)("g", { fill: "none", stroke: T, strokeWidth: 4, strokeLinecap: "round", children: [(0, n.jsx)("path", { d: `M${s2.x - 8} ${s2.y - 34} Q${s2.x} ${s2.y - 46} ${s2.x + 8} ${s2.y - 34}` }), (0, n.jsx)("path", { d: `M${s2.x - 18} ${s2.y - 48} Q${s2.x} ${s2.y - 66} ${s2.x + 18} ${s2.y - 48}` })] })] });
  }
  function Q() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("circle", { cx: 160, cy: 100, r: 64, fill: "white", stroke: C, strokeWidth: 3 }), (0, n.jsx)("path", { d: "M160 100 L160 54", stroke: C, strokeWidth: 5, strokeLinecap: "round" }), (0, n.jsx)("path", { d: "M160 100 L188 118", stroke: C, strokeWidth: 5, strokeLinecap: "round" }), (0, n.jsx)("path", { d: "M160 36 A64 64 0 0 1 222 84", fill: "none", stroke: T, strokeWidth: 8, strokeLinecap: "round" }), (0, n.jsx)("text", { x: 160, y: 154, fill: T, fontSize: 18, fontWeight: 800, textAnchor: "middle", fontFamily: "inherit", direction: "ltr", children: "2 min" }), (0, n.jsx)("circle", { cx: 52, cy: 100, r: 22, fill: M, stroke: A, strokeWidth: 2.6 }), (0, n.jsx)("circle", { cx: 268, cy: 100, r: 22, fill: "#5fa8a5", stroke: A, strokeWidth: 2.6 }), (0, n.jsx)(E, { d: "M240 134 Q160 196 80 134", width: 4 }), (0, n.jsx)(E, { d: "M80 66 Q160 4 240 66", width: 4 })] });
  }
  function J() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)($, {}), (0, n.jsxs)("g", { stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", strokeLinecap: "round", children: [(0, n.jsx)("rect", { x: 28, y: 148, width: 110, height: 20, rx: 10 }), (0, n.jsx)("path", { d: "M120 140 L80 112 L46 136", fill: "none", stroke: C, strokeWidth: 22 }), (0, n.jsx)("path", { d: "M120 140 L80 112 L46 136", fill: "none", stroke: N, strokeWidth: 17 }), (0, n.jsx)("rect", { x: 118, y: 118, width: 120, height: 50, rx: 22 }), (0, n.jsx)("circle", { cx: 262, cy: 128, r: 22 }), (0, n.jsx)("rect", { x: 238, y: 146, width: 44, height: 13, rx: 6.5, fill: M, stroke: A })] }), (0, n.jsx)(E, { d: "M276 96 Q300 112 296 140", width: 4 }), (0, n.jsx)(K, { x: 80, y: 112, r: 11 })] });
  }
  function X(e10) {
    let { lean: t10 = 0 } = e10;
    return (0, n.jsxs)("g", { transform: `rotate(${t10} 190 150)`, stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 176, y: 140, width: 30, height: 60, rx: 12 }), (0, n.jsx)("rect", { x: 170, y: 58, width: 44, height: 92, rx: 18 }), (0, n.jsx)("circle", { cx: 210, cy: 38, r: 20 })] });
  }
  function ee() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(X, { lean: 30 }), (0, n.jsxs)("g", { stroke: A, strokeWidth: 2.6, strokeLinejoin: "round", strokeLinecap: "round", children: [(0, n.jsx)("rect", { x: 84, y: 60, width: 44, height: 140, rx: 18, fill: M }), (0, n.jsx)("circle", { cx: 104, cy: 38, r: 20, fill: M }), (0, n.jsx)("path", { d: "M122 76 L176 74", stroke: M, strokeWidth: 13 }), (0, n.jsx)("rect", { x: 170, y: 66, width: 18, height: 18, rx: 6, fill: A })] }), (0, n.jsx)(K, { x: 190, y: 84, r: 12 }), (0, n.jsx)(E, { d: "M148 46 L176 66" })] });
  }
  function et() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(X, {}), (0, n.jsxs)("g", { stroke: A, strokeWidth: 2.6, strokeLinejoin: "round", strokeLinecap: "round", children: [(0, n.jsx)("rect", { x: 110, y: 56, width: 46, height: 144, rx: 18, fill: M }), (0, n.jsx)("circle", { cx: 128, cy: 34, r: 20, fill: M }), (0, n.jsx)("path", { d: "M150 84 L206 112", stroke: M, strokeWidth: 13 }), (0, n.jsx)("circle", { cx: 212, cy: 114, r: 12, fill: A })] }), (0, n.jsx)(K, { x: 212, y: 114, r: 17 }), (0, n.jsx)(E, { d: "M246 132 Q262 112 246 90" })] });
  }
  function ea(e10) {
    let { faceDown: t10 } = e10;
    return (0, n.jsxs)("g", { children: [(0, n.jsx)("path", { d: "M20 150 L290 112", stroke: M, strokeWidth: 26, strokeLinecap: "round" }), (0, n.jsx)("path", { d: "M20 150 L290 112", stroke: A, strokeWidth: 2.6, fill: "none", strokeLinecap: "round", opacity: 0 }), (0, n.jsxs)("g", { transform: "rotate(-8 160 100)", stroke: C, strokeWidth: 2.6, fill: N, strokeLinejoin: "round", children: [(0, n.jsx)("rect", { x: 100, y: 82, width: 110, height: 40, rx: 18 }), (0, n.jsx)("rect", { x: 194, y: 86, width: 70, height: 18, rx: 9 }), (0, n.jsx)("circle", { cx: 86, cy: 108, r: 22 }), !t10 && (0, n.jsx)("path", { d: "M78 86 L74 78 L84 82", fill: N })] })] });
  }
  function en() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(ea, { faceDown: true }), (0, n.jsx)(K, { x: 142, y: 88, r: 12 }), (0, n.jsx)("rect", { x: 128, y: 28, width: 30, height: 22, rx: 8, fill: M, stroke: A, strokeWidth: 2.6 }), (0, n.jsx)(E, { d: "M143 52 L143 70" })] });
  }
  function es() {
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(ea, { faceDown: false }), (0, n.jsx)(K, { x: 142, y: 88, r: 12 }), (0, n.jsx)("rect", { x: 128, y: 28, width: 30, height: 22, rx: 8, fill: M, stroke: A, strokeWidth: 2.6 }), (0, n.jsx)(E, { d: "M143 52 L143 70" }), (0, n.jsx)(z, { x: 176, y: 44, lines: ["4 cm", "1½ in"] })] });
  }
  function ei(e10) {
    let t10, { kind: a10, age: s2, label: i2 } = e10;
    switch (a10) {
      case "check":
        t10 = (0, n.jsx)(_, { age: s2 });
        break;
      case "call":
        t10 = (0, n.jsx)(Z, {});
        break;
      case "position":
        t10 = (0, n.jsx)(H, { age: s2, showDepth: false });
        break;
      case "hands":
        t10 = (0, n.jsx)(Y, { age: s2 });
        break;
      case "depth":
        t10 = (0, n.jsx)(H, { age: s2, showDepth: true });
        break;
      case "airway":
        t10 = (0, n.jsx)(G, { age: s2 });
        break;
      case "breaths":
        t10 = (0, n.jsx)(B, { age: s2 });
        break;
      case "aed":
        t10 = (0, n.jsx)(V, { age: s2 });
        break;
      case "continue":
        t10 = (0, n.jsx)(Q, {});
        break;
      case "recovery":
        t10 = (0, n.jsx)(J, {});
        break;
      case "back-blows":
        t10 = (0, n.jsx)(ee, {});
        break;
      case "abdominal-thrusts":
        t10 = (0, n.jsx)(et, {});
        break;
      case "infant-back-blows":
        t10 = (0, n.jsx)(en, {});
        break;
      case "infant-chest-thrusts":
        t10 = (0, n.jsx)(es, {});
    }
    return (0, n.jsx)(P, { label: i2, children: t10 });
  }
  let er = { arrow: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M5 12h14" }), (0, n.jsx)("path", { d: "m13 6 6 6-6 6" })] }), bill: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" }), (0, n.jsx)("path", { d: "M9 8h6M9 12h6M9 16h3" })] }), calendar: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15.5", rx: "2" }), (0, n.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" })] }), camera: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" }), (0, n.jsx)("circle", { cx: "12", cy: "13", r: "3.5" })] }), care: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M12 21s7-3.3 7-9.2V5.5L12 3 5 5.5v6.3C5 17.7 12 21 12 21Z" }), (0, n.jsx)("path", { d: "M9 12h6M12 9v6" })] }), check: (0, n.jsx)("path", { d: "m5 12 4 4L19 6" }), chevron: (0, n.jsx)("path", { d: "m9 18 6-6-6-6" }), close: (0, n.jsx)("path", { d: "m6 6 12 12M18 6 6 18" }), document: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M14 2H6a2 2 0 0 0-2 2v16h14a2 2 0 0 0 2-2V8z" }), (0, n.jsx)("path", { d: "M14 2v6h6M8 13h8M8 17h5" })] }), external: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M14 4h6v6M20 4l-9 9" }), (0, n.jsx)("path", { d: "M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" })] }), globe: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("circle", { cx: "12", cy: "12", r: "9" }), (0, n.jsx)("path", { d: "M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" })] }), headphones: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M4 14v-2a8 8 0 0 1 16 0v2" }), (0, n.jsx)("path", { d: "M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z" })] }), heart: (0, n.jsx)("path", { d: "M20.8 4.8a5.4 5.4 0 0 0-7.7 0L12 5.9l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.4 1.1-1.1a5.4 5.4 0 0 0 0-7.7Z" }), home: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "m3 11 9-8 9 8" }), (0, n.jsx)("path", { d: "M5 10v11h14V10M9 21v-6h6v6" })] }), insurance: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" }), (0, n.jsx)("path", { d: "m9 12 2 2 4-5" })] }), "id-card": (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), (0, n.jsx)("path", { d: "M7 10h2M8 9v2M13 9h5M13 12h5M7 15h11" })] }), lock: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("rect", { x: "5", y: "10", width: "14", height: "11", rx: "2" }), (0, n.jsx)("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" })] }), person: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("circle", { cx: "12", cy: "8", r: "4" }), (0, n.jsx)("path", { d: "M4.5 21a7.5 7.5 0 0 1 15 0" })] }), pill: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "m10.5 5.5-5 5a4.2 4.2 0 0 0 6 6l5-5a4.2 4.2 0 0 0-6-6Z" }), (0, n.jsx)("path", { d: "m8.5 13.5 6-6" })] }), phone: (0, n.jsx)("path", { d: "M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" }), play: (0, n.jsx)("path", { d: "m9 7 8 5-8 5V7Z" }), scale: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M12 3v18M7 21h10M5 7h14" }), (0, n.jsx)("path", { d: "m5 7-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z" })] }), printer: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M7 9V3h10v6" }), (0, n.jsx)("path", { d: "M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" }), (0, n.jsx)("path", { d: "M7 14h10v7H7z" })] }), settings: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("circle", { cx: "12", cy: "12", r: "3" }), (0, n.jsx)("path", { d: "M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.5 1a7 7 0 0 0-1.8-1L14.2 3h-4.4l-.4 3a7 7 0 0 0-1.8 1L5.1 6 3 9.4 5.1 11a7 7 0 0 0 0 2L3 14.6 5.1 18l2.5-1a7 7 0 0 0 1.8 1l.4 3h4.4l.4-3a7 7 0 0 0 1.8-1l2.5 1 2.1-3.4-2.1-1.6a7 7 0 0 0 .1-1Z" })] }), share: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M12 3v12M8 7l4-4 4 4" }), (0, n.jsx)("path", { d: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" })] }), sparkle: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" }), (0, n.jsx)("path", { d: "M19 16c.2 1.7.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z" })] }), "text-size": (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "m3 19 5-13 5 13M4.8 14.5h6.4" }), (0, n.jsx)("path", { d: "m14 19 3.5-9 3.5 9M15.2 16h4.6" })] }), translate: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M4 5h10M9 3v2M6 8c1.5 3 3.5 5 7 7M12 8c-1.5 3.5-4.5 6-8 8" }), (0, n.jsx)("path", { d: "m15 13 3 8M21 21l-3-8M16 18h4" })] }), trash: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M4 7h16M10 11v6M14 11v6" }), (0, n.jsx)("path", { d: "M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3" })] }), warning: (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("path", { d: "M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" }), (0, n.jsx)("path", { d: "M12 9v4M12 17h.01" })] }) };
  function eo(e10) {
    let { name: t10, size: a10 = 20 } = e10;
    return (0, n.jsx)("svg", { "aria-hidden": "true", fill: "none", height: a10, viewBox: "0 0 24 24", width: a10, children: (0, n.jsx)("g", { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.8", children: er[t10] }) });
  }
  function el(e10) {
    let { compact: t10 = false, tagline: a10, onClick: s2, label: i2 } = e10;
    return (0, n.jsxs)(s2 ? "button" : "div", { className: `brand ${t10 ? "compact" : ""} ${s2 ? "brand-button" : ""}`, ...s2 ? { onClick: s2, type: "button", "aria-label": i2 } : {}, children: [(0, n.jsxs)("svg", { className: "logo-symbol", "aria-hidden": "true", viewBox: "0 0 44 44", children: [(0, n.jsx)("circle", { className: "logo-core", cx: "21.5", cy: "21.5", r: "5.25" }), (0, n.jsx)("path", { className: "logo-orbit", d: "M31.5 8.4A16.5 16.5 0 1 0 38.1 25.5", fill: "none", strokeLinecap: "round" })] }), t10 ? (0, n.jsx)("span", { className: "sr-only", children: "Keystone" }) : (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { translate: "no", children: "Keystone" }), a10 && (0, n.jsx)("small", { children: a10 })] })] });
  }
  function ec(e10) {
    if (!("speechSynthesis" in window)) return;
    let t10 = e10.toLowerCase(), a10 = t10.split("-")[0], n2 = window.speechSynthesis.getVoices(), s2 = (e11) => e11.toLowerCase().replace("_", "-");
    return n2.find((e11) => s2(e11.lang) === t10) ?? n2.find((e11) => s2(e11.lang).startsWith(a10));
  }
  function ed(e10) {
    let [t10, a10] = (0, s.useState)(false);
    return (0, s.useEffect)(() => {
      if (!("speechSynthesis" in window)) return;
      let t11 = () => a10(!!ec(e10));
      return t11(), window.speechSynthesis.addEventListener("voiceschanged", t11), () => window.speechSynthesis.removeEventListener("voiceschanged", t11);
    }, [e10]), t10;
  }
  function eh(e10, t10, a10) {
    if (!("speechSynthesis" in window)) return;
    let n2 = window.speechSynthesis;
    n2.cancel();
    let s2 = ec(t10), i2 = (function(e11) {
      let t11 = (e11.replace(/\s+/g, " ").match(/[^.!?。！？।؟]+[.!?。！？।؟]*/g) ?? []).map((e12) => e12.trim()).filter(Boolean), a11 = [];
      for (let e12 of t11) e12.length <= 220 ? a11.push(e12) : a11.push(...e12.match(/.{1,220}(\s|$)/g) ?? [e12]);
      return a11;
    })(e10);
    i2.forEach((e11, r2) => {
      let o2 = new SpeechSynthesisUtterance(e11);
      o2.lang = (null == s2 ? void 0 : s2.lang) ?? t10, s2 && (o2.voice = s2), o2.rate = 0.9, r2 === i2.length - 1 && a10 && (o2.onend = a10, o2.onerror = a10), n2.speak(o2);
    });
  }
  function eu() {
    "speechSynthesis" in window && window.speechSynthesis.cancel();
  }
  function ep(e10) {
    let { getText: t10, className: a10 = "" } = e10, { t: i2, language: r2 } = v(), o2 = em(r2), l2 = ed(o2), [c2, d2] = (0, s.useState)(false), h2 = (0, s.useRef)(false);
    return ((0, s.useEffect)(() => () => {
      h2.current && eu();
    }, []), l2) ? (0, n.jsxs)("button", { "aria-pressed": c2, className: `read-aloud ${c2 ? "speaking" : ""} ${a10}`, onClick: () => {
      if (c2) {
        h2.current = false, eu(), d2(false);
        return;
      }
      h2.current = true, d2(true), eh(t10(), o2, () => {
        h2.current = false, d2(false);
      });
    }, type: "button", children: [(0, n.jsx)(eo, { name: c2 ? "close" : "headphones", size: 17 }), (0, n.jsx)("span", { children: i2(c2 ? "Stop reading" : "Read this page aloud") })] }) : null;
  }
  function em(e10) {
    return l(e10) ? d(e10).bcp47 : "en-US";
  }
  let eg = { name: "", birthDate: "", medicines: "", allergies: "", conditions: "", contactName: "", contactPhone: "", other: "", interpreter: false, updated: "" };
  function ey() {
    let e10 = u("medical-info");
    if (!e10) return null;
    try {
      let t10 = JSON.parse(e10);
      return { ...eg, ...t10 };
    } catch {
      return null;
    }
  }
  function ex(e10) {
    return !!e10 && [e10.name, e10.medicines, e10.allergies, e10.conditions, e10.contactName, e10.contactPhone, e10.other].some((e11) => e11.trim());
  }
  let ef = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function eb(e10) {
    let t10 = (0, s.useRef)(null), a10 = (0, s.useRef)(e10);
    return a10.current = e10, (0, s.useEffect)(() => {
      let e11 = document.activeElement, n2 = t10.current, s2 = (null == n2 ? void 0 : n2.querySelector("[data-autofocus]")) ?? (null == n2 ? void 0 : n2.querySelector(ef));
      null == s2 || s2.focus();
      let i2 = (e12) => {
        if ("Escape" === e12.key) {
          e12.preventDefault(), a10.current();
          return;
        }
        if ("Tab" !== e12.key || !n2) return;
        let t11 = Array.from(n2.querySelectorAll(ef)).filter((e13) => null !== e13.offsetParent);
        if (0 === t11.length) return;
        let s3 = t11[0], i3 = t11[t11.length - 1];
        e12.shiftKey && document.activeElement === s3 ? (e12.preventDefault(), i3.focus()) : e12.shiftKey || document.activeElement !== i3 || (e12.preventDefault(), s3.focus());
      };
      document.addEventListener("keydown", i2);
      let { overflow: r2 } = document.body.style;
      return document.body.style.overflow = "hidden", () => {
        var t11;
        document.removeEventListener("keydown", i2), document.body.style.overflow = r2, null == e11 || null == (t11 = e11.focus) || t11.call(e11);
      };
    }, []), t10;
  }
  function ej(e10) {
    let { label: t10, value: a10, alert: s2 } = e10;
    return a10.trim() ? (0, n.jsxs)("div", { className: `medical-card-row ${s2 ? "alert" : ""}`, children: [(0, n.jsx)("dt", { children: t10 }), (0, n.jsx)("dd", { dir: "auto", children: a10 })] }) : null;
  }
  function ew(e10) {
    let { info: t10 } = e10, { language: a10 } = v(), s2 = l(a10) ? d(a10) : void 0, i2 = s2 && "en" !== s2.code ? `${s2.english} (${s2.native})${t10.interpreter ? " — needs an interpreter" : ""}` : t10.interpreter ? "Needs an interpreter" : "", r2 = t10.updated ? new Date(t10.updated) : null;
    return (0, n.jsxs)("div", { className: "medical-card-body", lang: "en", translate: "no", children: [(0, n.jsxs)("p", { className: "medical-card-kicker", children: [(0, n.jsx)(eo, { name: "heart", size: 18 }), " Medical information"] }), t10.name.trim() && (0, n.jsx)("h2", { dir: "auto", children: t10.name }), (0, n.jsxs)("dl", { children: [(0, n.jsx)(ej, { label: "Date of birth", value: t10.birthDate }), (0, n.jsx)(ej, { label: "Language", value: i2 }), (0, n.jsx)(ej, { alert: true, label: "Allergies", value: t10.allergies }), (0, n.jsx)(ej, { label: "Medicines", value: t10.medicines }), (0, n.jsx)(ej, { label: "Medical conditions", value: t10.conditions }), (0, n.jsx)(ej, { label: "Other important information", value: t10.other })] }), (t10.contactName.trim() || t10.contactPhone.trim()) && (0, n.jsxs)("div", { className: "medical-card-contact", children: [(0, n.jsx)("span", { children: "Emergency contact" }), (0, n.jsx)("strong", { dir: "auto", children: t10.contactName }), t10.contactPhone.trim() && (0, n.jsxs)("a", { dir: "ltr", href: `tel:${t10.contactPhone.replace(/[^\d+]/g, "")}`, children: [(0, n.jsx)(eo, { name: "phone", size: 18 }), " ", t10.contactPhone] })] }), (0, n.jsxs)("p", { className: "medical-card-foot", children: ["Entered by the patient on their own device", r2 && !Number.isNaN(r2.getTime()) ? `. Last updated ${r2.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}.` : "."] })] });
  }
  function ev(e10) {
    let { info: t10, onClose: a10 } = e10, { t: s2, dir: i2 } = v(), r2 = eb(a10);
    return (0, n.jsx)("div", { className: "medical-card-screen", dir: i2, children: (0, n.jsxs)("div", { "aria-label": s2("My medical info"), "aria-modal": "true", className: "medical-card-sheet", ref: r2, role: "dialog", children: [(0, n.jsxs)("button", { className: "medical-card-close", "data-autofocus": true, onClick: a10, type: "button", children: [(0, n.jsx)(eo, { name: "close", size: 20 }), " ", s2("Close")] }), (0, n.jsx)(ew, { info: t10 })] }) });
  }
  let ek = { adult: [{ label: "How deep", value: "5–6 cm", sub: "2–2.4 in" }, { label: "How fast", value: "100–120", sub: "/ min" }, { label: "Breaths", value: "30 : 2", sub: "" }], child: [{ label: "How deep", value: "5 cm", sub: "2 in" }, { label: "How fast", value: "100–120", sub: "/ min" }, { label: "Breaths", value: "30 : 2", sub: "" }], baby: [{ label: "How deep", value: "4 cm", sub: "1½ in" }, { label: "How fast", value: "100–120", sub: "/ min" }, { label: "Breaths", value: "30 : 2", sub: "" }] }, eN = ["Tap both shoulders firmly", "Watch the chest for breathing"], eC = ["911 on speaker", "AED (defibrillator)"], eS = ["Your shoulders right above your hands", "Arms straight, elbows locked"], eM = ["Center of the chest, lower half of the breastbone", "Nipple line"], eA = ["Seal your mouth over theirs", "Pinch the nose closed", "Watch the chest rise"], eT = ["Head tilted back so fluid can drain", "Top knee bent to stop rolling", "Hand under the cheek"], eL = ["Switch every 2 minutes"], eI = ["Center of the chest", "Center of the back"], eP = { adult: [{ art: "check", icon: "person", title: "Check the person", detail: "Make sure the area is safe. Tap their shoulders and shout “Are you OK?” Look at the chest for no more than 10 seconds. Gasping is not normal breathing.", legend: eN }, { art: "call", icon: "phone", title: "Call 911 and get an AED", detail: "Call 911 on speaker so your hands are free. Send someone for an AED (defibrillator). If you are alone, call first, then start CPR.", legend: eC }, { art: "position", icon: "person", title: "Get into position", detail: "Lay them on their back on a firm, flat surface. Kneel beside their chest. Move clothing out of the way if you can do it quickly.", legend: eS }, { art: "hands", icon: "heart", title: "Place your hands", detail: "Put the heel of one hand on the center of the chest, on the lower half of the breastbone. Put your other hand on top and lace your fingers. Keep your fingers off the ribs.", legend: eM }, { art: "depth", icon: "heart", title: "Push hard and fast", detail: "Push straight down at least 2 inches (5 cm), but not more than 2.4 inches (6 cm). Let the chest come all the way back up after every push. Count out loud.", legend: ["Push straight down with your body weight"], rhythm: true }, { art: "airway", icon: "person", title: "Open the airway", detail: "After 30 pushes, put one hand on the forehead and tilt the head back. Lift the chin with two fingers of your other hand.", legend: ["Hand on the forehead, tilt the head back", "Two fingers lift the chin"], breathsOnly: true }, { art: "breaths", icon: "sparkle", title: "Give 2 breaths", detail: "Pinch the nose, seal your mouth over theirs, and blow for 1 second, just enough to see the chest rise. Give a second breath, then go straight back to pushing. If the chest does not rise, tilt the head again.", legend: eA, breathsOnly: true }, { art: "aed", icon: "care", title: "Use the AED as soon as it arrives", detail: "Turn it on and follow its voice. Bare and dry the chest. Stick one pad below the right collarbone and the other on the left side below the armpit. Do not touch the person while it checks or shocks. Then start pushing again right away.", legend: ["Below the right collarbone", "Left side, below the armpit"] }, { art: "continue", icon: "care", title: "Keep going", detail: "If someone can help, switch every 2 minutes so the pushes stay strong, and keep pauses short. Do not stop until help takes over, the person moves or breathes normally, or you are too exhausted to go on.", legend: eL }, { art: "recovery", icon: "person", title: "If they start breathing normally", detail: "Roll them onto their side. Bend the top knee, put the top hand under the cheek, and tilt the head back so fluid can drain. Stay with them and watch their breathing until help arrives.", legend: eT }], child: [{ art: "check", icon: "person", title: "Check the child", detail: "Make sure the area is safe. Tap the child and shout their name. Look at the chest for no more than 10 seconds. Gasping is not normal breathing.", legend: eN }, { art: "call", icon: "phone", title: "Call 911 and get an AED", detail: "Shout for help and call 911 on speaker. Send someone for an AED. If you are alone with no phone, give 2 minutes of CPR first, then call 911 and get the AED.", legend: eC }, { art: "position", icon: "person", title: "Get into position", detail: "Lay the child on their back on a firm, flat surface and kneel beside their chest.", legend: eS }, { art: "hands", icon: "heart", title: "Place your hand", detail: "Put the heel of one hand on the center of the chest, on the lower half of the breastbone. For a bigger child, put your other hand on top.", legend: eM }, { art: "depth", icon: "heart", title: "Give 30 pushes", detail: "Push straight down about 2 inches (5 cm), about one third of the depth of the chest. Let the chest come all the way back up after every push.", legend: ["Push straight down with your body weight"], rhythm: true }, { art: "airway", icon: "person", title: "Open the airway", detail: "Tilt the head back slightly, just past level, and lift the chin with two fingers.", legend: ["Hand on the forehead, tilt the head back slightly", "Two fingers lift the chin"] }, { art: "breaths", icon: "sparkle", title: "Give 2 breaths", detail: "Pinch the nose, seal your mouth over the child’s mouth, and give 2 breaths of 1 second each. Watch the chest rise. Then go straight back to 30 pushes.", legend: eA }, { art: "aed", icon: "care", title: "Use the AED as soon as it arrives", detail: "Turn it on and follow its voice. Use child pads if it has them; adult pads are OK if not. Put one pad in the center of the chest and one in the center of the back. Do not touch the child while it checks or shocks.", legend: eI }, { art: "continue", icon: "care", title: "Keep going", detail: "Repeat 30 pushes and 2 breaths. If someone can help, switch every 2 minutes. Do not stop until help takes over or the child moves or breathes normally.", legend: eL }, { art: "recovery", icon: "person", title: "If they start breathing normally", detail: "Roll the child onto their side with the top knee bent and the head tilted back. Stay with them and watch their breathing until help arrives.", legend: eT }], baby: [{ art: "check", icon: "person", title: "Check the baby", detail: "Make sure the area is safe. Tap the bottom of the baby’s foot and shout. Look at the chest for no more than 10 seconds. Gasping is not normal breathing.", legend: ["Tap the bottom of the foot", "Watch the chest for breathing"] }, { art: "call", icon: "phone", title: "Call 911 and get an AED", detail: "Shout for help and call 911 on speaker. If you are alone with no phone, give 2 minutes of CPR first, then carry the baby with you to call 911.", legend: eC }, { art: "position", icon: "person", title: "Get into position", detail: "Lay the baby on their back on a firm, flat surface, such as a table or the floor.", legend: ["Your hands right above the chest", "Push straight down"] }, { art: "hands", icon: "heart", title: "Place your thumbs", detail: "Wrap both hands around the chest and put both thumbs side by side in the center of the chest, just below the nipple line. If your hands cannot reach around, use the heel of one hand. Do not use two fingers.", legend: ["Thumbs side by side, just below the nipple line", "Fingers wrap around the back"] }, { art: "depth", icon: "heart", title: "Give 30 pushes", detail: "Push straight down about 1½ inches (4 cm), about one third of the depth of the chest. Let the chest come all the way back up after every push.", legend: ["Push straight down", "Chest goes down 1½ in (4 cm)"], rhythm: true }, { art: "airway", icon: "person", title: "Open the airway", detail: "Keep the head level, with the nose pointing up, and gently lift the chin. Tilting a baby’s head too far back can block the airway.", legend: ["Hand on the forehead, head stays level", "One or two fingers lift the chin"] }, { art: "breaths", icon: "sparkle", title: "Give 2 gentle breaths", detail: "Cover the baby’s mouth and nose with your mouth. Give 2 small puffs of 1 second each, just enough to make the chest rise. Then go straight back to 30 pushes.", legend: ["Cover the mouth and nose", "Watch the chest rise"] }, { art: "aed", icon: "care", title: "Use the AED as soon as it arrives", detail: "Turn it on and follow its voice. Use baby or child pads if it has them; adult pads are OK if not. Put one pad in the center of the chest and one in the center of the back.", legend: eI }, { art: "continue", icon: "care", title: "Keep going", detail: "Repeat 30 pushes and 2 breaths. If someone can help, switch every 2 minutes. Do not stop until help takes over or the baby moves or breathes normally.", legend: eL }, { icon: "person", title: "If the baby starts breathing normally", detail: "Hold the baby in your arms, face down along your forearm with the head a little lower than the body, or on their side. Keep watching their breathing until help arrives." }] }, eE = { older: [{ icon: "warning", title: "Is it severe?", detail: "If they can cough or speak, let them keep coughing. If they cannot breathe, cough or speak, or they are holding their throat, act now and have someone call 911." }, { art: "back-blows", icon: "person", title: "Give 5 back blows", detail: "Stand behind and to the side of them. Lean them forward and give 5 firm blows between the shoulder blades with the heel of your hand.", legend: ["Heel of the hand, between the shoulder blades"] }, { art: "abdominal-thrusts", icon: "person", title: "Give 5 abdominal thrusts", detail: "Stand behind them and wrap your arms around their waist. Put your fist, thumb side in, just above the belly button and well below the breastbone. Grab your fist with your other hand and pull in and up sharply 5 times.", legend: ["Fist just above the belly button", "Belly button"] }, { icon: "care", title: "Keep alternating", detail: "Repeat 5 back blows and 5 abdominal thrusts until the object comes out. If the person is pregnant or too large to reach around, push on the center of the chest instead." }, { icon: "heart", title: "If they become unresponsive", detail: "Lower them to the floor, make sure 911 has been called, and start CPR. Before each set of breaths, look in the mouth and remove the object only if you can see it. Never sweep blindly with your fingers." }], baby: [{ icon: "warning", title: "Is it severe?", detail: "If the baby can cough or cry, let them keep coughing. If the baby cannot breathe, cough or cry, act now and have someone call 911." }, { art: "infant-back-blows", icon: "person", title: "Give 5 back blows", detail: "Sit or kneel. Lay the baby face down along your forearm with the head lower than the chest, holding the jaw (not the throat). Give 5 firm blows between the shoulder blades with the heel of your other hand.", legend: ["Head lower than the chest, jaw supported", "Heel of the hand, between the shoulder blades"] }, { art: "infant-chest-thrusts", icon: "heart", title: "Give 5 chest thrusts", detail: "Turn the baby face up on your other forearm, head lower than the chest. Put the heel of one hand in the center of the chest, just below the nipple line, and give 5 quick pushes about 1½ inches (4 cm) deep.", legend: ["Heel of one hand, just below the nipple line"] }, { icon: "care", title: "Keep alternating", detail: "Repeat 5 back blows and 5 chest thrusts until the object comes out or the baby becomes unresponsive." }, { icon: "heart", title: "If the baby becomes unresponsive", detail: "Make sure 911 has been called and start baby CPR. Before each set of breaths, look in the mouth and remove the object only if you can see it. Never sweep blindly with your fingers." }] }, ez = [{ id: "adult", label: "Adult or teen", hint: "Puberty and older" }, { id: "child", label: "Child", hint: "1 year to puberty" }, { id: "baby", label: "Baby", hint: "Under 1 year" }], eK = [{ id: "older", label: "Adult or child", hint: "1 year and older" }, { id: "baby", label: "Baby", hint: "Under 1 year" }], e$ = [["Immediate emergency", "Police, fire, or ambulance", "911", "911"], ["Mental health crisis", "Suicide & Crisis Lifeline (call or text)", "988", "988"], ["Poison Control", "Help with poison or overdose", "1-800-222-1222", "18002221222"], ["Domestic violence", "National Domestic Violence Hotline", "1-800-799-7233", "18007997233"], ["Help for a child", "Childhelp hotline", "1-800-422-4453", "18004224453"]], eF = [{ id: "numbers", label: "Phone numbers", icon: "phone" }, { id: "cpr", label: "CPR guide", icon: "heart" }, { id: "choking", label: "Choking", icon: "warning" }];
  function eW(e10) {
    let { onClose: t10, initialView: a10 = "numbers" } = e10, { t: i2, dir: r2 } = v(), [o2, l2] = (0, s.useState)(a10), c2 = eb(t10);
    return (0, n.jsx)("div", { className: "em-overlay", dir: r2, children: (0, n.jsxs)("section", { className: "em-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "emergency-title", ref: c2, children: [(0, n.jsxs)("header", { className: "em-header", children: [(0, n.jsx)("span", { className: "em-header-icon", "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "phone", size: 20 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: i2("Emergency help") }), (0, n.jsx)("h2", { id: "emergency-title", children: i2("If someone is in immediate danger, call 911 now.") })] }), (0, n.jsx)("button", { "aria-label": i2("Close emergency help"), className: "em-close", onClick: t10, type: "button", children: (0, n.jsx)(eo, { name: "close" }) })] }), (0, n.jsxs)("div", { className: "em-body", children: [(0, n.jsxs)("a", { className: "em-call", href: "tel:911", "data-autofocus": true, children: [(0, n.jsx)(eo, { name: "phone", size: 20 }), i2("Call 911")] }), (0, n.jsx)("div", { className: "em-tabs count-3", role: "tablist", "aria-label": i2("Emergency help"), children: eF.map((e11) => (0, n.jsxs)("button", { "aria-controls": "emergency-panel", "aria-selected": o2 === e11.id, className: o2 === e11.id ? "active" : "", id: `tab-${e11.id}`, onClick: () => l2(e11.id), role: "tab", type: "button", children: [(0, n.jsx)(eo, { name: e11.icon, size: 18 }), (0, n.jsx)("span", { children: i2(e11.label) })] }, e11.id)) }), (0, n.jsxs)("div", { "aria-labelledby": `tab-${o2}`, className: "em-panel", id: "emergency-panel", role: "tabpanel", children: ["numbers" === o2 && (0, n.jsx)(eD, { openCpr: () => l2("cpr") }), "cpr" === o2 && (0, n.jsx)(eO, {}), "choking" === o2 && (0, n.jsx)(eY, {})] })] })] }) });
  }
  function eD(e10) {
    let { openCpr: t10 } = e10, { t: a10 } = v(), [i2, r2] = (0, s.useState)(null), [o2, l2] = (0, s.useState)(false);
    return (0, s.useEffect)(() => {
      let e11 = ey();
      ex(e11) && r2(e11);
    }, []), (0, n.jsxs)("div", { className: "em-numbers", children: [i2 && (0, n.jsxs)("button", { className: "em-cpr-shortcut em-medical-shortcut", onClick: () => l2(true), type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "id-card", size: 20 }) }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Show my medical info") }), (0, n.jsx)("small", { children: a10("Your medicines, allergies and emergency contact, in large print for a paramedic.") })] }), (0, n.jsx)(eo, { name: "arrow", size: 18 })] }), i2 && o2 && (0, n.jsx)(ev, { info: i2, onClose: () => l2(false) }), (0, n.jsxs)("p", { className: "em-tip", children: [(0, n.jsx)(eo, { name: "globe", size: 16 }), (0, n.jsx)("span", { children: a10("Say the name of your language in English, such as “Spanish.” 911 can connect an interpreter.") })] }), (0, n.jsxs)("button", { className: "em-cpr-shortcut", onClick: t10, type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "heart", size: 20 }) }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Someone is not breathing?") }), (0, n.jsx)("small", { children: a10("Open the step-by-step CPR guide for adults, children and babies.") })] }), (0, n.jsx)(eo, { name: "arrow", size: 18 })] }), (0, n.jsx)("ul", { className: "em-number-list", children: e$.map((e11) => {
      let [t11, s2, i3, r3] = e11;
      return (0, n.jsx)("li", { children: (0, n.jsxs)("a", { href: `tel:${r3}`, children: [(0, n.jsxs)("span", { className: "em-number-text", children: [(0, n.jsx)("strong", { children: a10(t11) }), (0, n.jsx)("small", { children: a10(s2) })] }), (0, n.jsxs)("span", { className: "em-number-dial", children: [(0, n.jsx)("b", { dir: "ltr", children: i3 }), (0, n.jsx)(eo, { name: "phone", size: 16 })] })] }) }, r3);
    }) }), (0, n.jsx)("p", { className: "em-footnote", children: a10("These are United States resources. Outside the U.S., call your local emergency number.") })] });
  }
  function eH(e10) {
    let { options: t10, value: a10, onChange: s2, label: i2 } = e10, { t: r2 } = v();
    return (0, n.jsx)("div", { className: `em-age count-${t10.length}`, role: "radiogroup", "aria-label": i2, children: t10.map((e11) => (0, n.jsxs)("button", { "aria-checked": a10 === e11.id, className: a10 === e11.id ? "active" : "", onClick: () => s2(e11.id), role: "radio", type: "button", children: [(0, n.jsx)("strong", { children: r2(e11.label) }), (0, n.jsx)("small", { children: r2(e11.hint) })] }, e11.id)) });
  }
  function eR(e10) {
    let { steps: t10, index: a10, onMove: i2, artAge: r2 } = e10, { t: o2, language: l2 } = v(), [c2, d2] = (0, s.useState)(false);
    (0, s.useEffect)(() => {
      if (!c2) return;
      let e11 = window.AudioContext ?? window.webkitAudioContext;
      if (!e11) return;
      let t11 = new e11(), a11 = () => {
        let e12 = t11.createOscillator(), a12 = t11.createGain();
        e12.frequency.value = 880, a12.gain.setValueAtTime(0.25, t11.currentTime), a12.gain.exponentialRampToValueAtTime(1e-3, t11.currentTime + 0.08), e12.connect(a12).connect(t11.destination), e12.start(), e12.stop(t11.currentTime + 0.09);
      };
      a11();
      let n2 = window.setInterval(a11, 6e4 / 110);
      return () => {
        window.clearInterval(n2), t11.close();
      };
    }, [c2]);
    let h2 = t10[a10], u2 = em(l2), p2 = ed(u2), [m2, g2] = (0, s.useState)(false), y2 = `${o2(h2.title)}. ${(h2.legend ?? []).map((e11) => o2(e11)).join(". ")} ${o2(h2.detail)}`, x2 = (0, s.useRef)("");
    (0, s.useEffect)(() => {
      m2 && x2.current !== y2 && (x2.current = y2, eh(y2, u2));
    }, [m2, y2, u2]), (0, s.useEffect)(() => () => eu(), []);
    let f2 = (e11) => {
      d2(false), i2(e11);
    };
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("div", { className: "em-progress", "aria-hidden": "true", children: t10.map((e11, t11) => (0, n.jsx)("i", { className: t11 <= a10 ? "done" : "" }, t11)) }), (0, n.jsxs)("div", { className: "em-step", "aria-live": "polite", children: [(0, n.jsxs)("div", { className: "em-step-top", children: [(0, n.jsxs)("span", { className: "em-step-count", children: [o2("Step"), " ", a10 + 1, " / ", t10.length] }), p2 && (0, n.jsxs)("button", { "aria-pressed": m2, className: `read-aloud small ${m2 ? "speaking" : ""}`, onClick: () => {
      m2 ? (eu(), x2.current = "") : (x2.current = y2, eh(y2, u2)), g2(!m2);
    }, type: "button", children: [(0, n.jsx)(eo, { name: m2 ? "close" : "headphones", size: 15 }), (0, n.jsx)("span", { children: m2 ? o2("Stop reading") : o2("Read steps aloud") })] })] }), (0, n.jsx)("h3", { children: o2(h2.title) }), h2.art && (0, n.jsxs)("figure", { className: "em-figure", children: [(0, n.jsx)(ei, { kind: h2.art, age: r2, label: o2(h2.title) }), h2.legend && (0, n.jsx)("figcaption", { children: (0, n.jsx)("ol", { children: h2.legend.map((e11) => (0, n.jsx)("li", { children: o2(e11) }, e11)) }) })] }), (0, n.jsx)("p", { children: o2(h2.detail) }), h2.rhythm && (0, n.jsxs)("button", { "aria-pressed": c2, className: `em-rhythm ${c2 ? "active" : ""}`, onClick: () => d2(!c2), type: "button", children: [(0, n.jsx)(eo, { name: c2 ? "close" : "play", size: 17 }), (0, n.jsx)("span", { children: c2 ? o2("Stop the beat") : o2("Play a beat to push to") }), (0, n.jsx)("small", { dir: "ltr", children: "110 / min" })] })] }), (0, n.jsxs)("div", { className: "em-controls", children: [(0, n.jsxs)("button", { className: "em-back", disabled: 0 === a10, onClick: () => f2(a10 - 1), type: "button", children: [(0, n.jsx)(eo, { name: "arrow", size: 16 }), o2("Back")] }), (0, n.jsxs)("button", { className: "primary-action em-next", disabled: a10 === t10.length - 1, onClick: () => f2(a10 + 1), type: "button", children: [o2("Next"), (0, n.jsx)(eo, { name: "arrow", size: 16 })] })] })] });
  }
  function eO() {
    let { t: e10 } = v(), [t10, a10] = (0, s.useState)("adult"), [i2, r2] = (0, s.useState)(false), [o2, l2] = (0, s.useState)(0), c2 = eP[t10].filter((e11) => !("adult" === t10 && e11.breathsOnly && !i2)), d2 = Math.min(o2, c2.length - 1);
    return (0, n.jsxs)("div", { className: "em-cpr", children: [(0, n.jsx)(eH, { label: e10("Who needs CPR?"), onChange: (e11) => {
      a10(e11), l2(0);
    }, options: ez, value: t10 }), (0, n.jsx)("dl", { className: "em-key", children: ek[t10].map((t11) => (0, n.jsxs)("div", { children: [(0, n.jsx)("dt", { children: e10(t11.label) }), (0, n.jsxs)("dd", { dir: "ltr", children: [t11.value, t11.sub && (0, n.jsx)("small", { children: t11.sub })] })] }, t11.label)) }), "adult" === t10 ? (0, n.jsxs)("label", { className: "em-switch", children: [(0, n.jsx)("input", { checked: i2, onChange: (e11) => {
      r2(e11.target.checked), l2(0);
    }, type: "checkbox" }), (0, n.jsx)("span", { "aria-hidden": "true" }), (0, n.jsx)("span", { children: (0, n.jsx)("strong", { children: e10("Include rescue breaths") }) })] }) : (0, n.jsxs)("p", { className: "em-tip", children: [(0, n.jsx)(eo, { name: "sparkle", size: 16 }), (0, n.jsx)("span", { children: e10("Children and babies need breaths as well as pushes. If you cannot give breaths, keep pushing without stopping.") })] }), (0, n.jsx)(eR, { artAge: t10, index: d2, onMove: l2, steps: c2 }), (0, n.jsxs)("p", { className: "em-footnote", children: [(0, n.jsx)(eo, { name: "care", size: 14 }), e10("The 911 dispatcher can also coach you step by step. This guide does not replace a CPR class.")] })] });
  }
  function eY() {
    let { t: e10 } = v(), [t10, a10] = (0, s.useState)("older"), [i2, r2] = (0, s.useState)(0), o2 = eE[t10];
    return (0, n.jsxs)("div", { className: "em-cpr", children: [(0, n.jsx)(eH, { label: e10("Who is choking?"), onChange: (e11) => {
      a10(e11), r2(0);
    }, options: eK, value: t10 }), (0, n.jsx)(eR, { artAge: "baby" === t10 ? "baby" : "adult", index: Math.min(i2, o2.length - 1), onMove: r2, steps: o2 }), (0, n.jsxs)("p", { className: "em-footnote", children: [(0, n.jsx)(eo, { name: "care", size: 14 }), e10("After choking, the person should be checked by a doctor, even if they seem fine.")] })] });
  }
  let eU = [{ icon: "home", page: "home", eyebrow: "Your personalized home", title: "Everything starts here", copy: "Your home brings together your next steps and the help that matters most to you." }, { icon: "translate", page: "translate", eyebrow: "Medical Translation", title: "Understand instructions your way", copy: "Paste medical instructions to get a plain-language version and a translation. Nothing is saved." }, { icon: "care", page: "care", eyebrow: "Find affordable healthcare", title: "Explore trusted options", copy: "Find community clinics and practical coverage resources in one clear place." }, { icon: "insurance", page: "financial", eyebrow: "Paying for care", title: "Make costs easier to navigate", copy: "Explore bill assistance, coverage guidance, and prescription savings without judgment." }, { icon: "settings", page: "settings", eyebrow: "Make Keystone yours", title: "Your preferences stay in reach", copy: "Use Settings to change language and accessibility, delete your data, or replay this walkthrough." }];
  function eG(e10) {
    let { step: t10, close: a10, next: i2, back: r2 } = e10, { t: o2, dir: l2 } = v(), c2 = eU[t10], d2 = eb(a10);
    return (0, s.useEffect)(() => {
      let e11 = Array.from(document.querySelectorAll(`[data-tour="${c2.page}"]`)).find((e12) => null !== e12.offsetParent);
      return null == e11 || e11.classList.add("tour-target"), () => null == e11 ? void 0 : e11.classList.remove("tour-target");
    }, [c2.page]), (0, n.jsx)("div", { className: "tour-overlay", dir: l2, children: (0, n.jsxs)("div", { className: "tour-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "tour-title", ref: d2, children: [(0, n.jsx)("button", { className: "tour-close", onClick: a10, "aria-label": o2("Skip walkthrough"), type: "button", children: (0, n.jsx)(eo, { name: "close" }) }), (0, n.jsx)("div", { className: "tour-icon", "aria-hidden": "true", children: (0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: c2.icon, size: 24 }) }) }), (0, n.jsxs)("div", { className: "tour-progress", children: [(0, n.jsxs)("span", { children: [o2("Step"), " ", t10 + 1, " ", o2("of"), " ", eU.length] }), (0, n.jsx)("div", { "aria-hidden": "true", children: eU.map((e11, a11) => (0, n.jsx)("i", { className: a11 <= t10 ? "done" : "" }, e11.page)) })] }), (0, n.jsx)("p", { children: o2(c2.eyebrow) }), (0, n.jsx)("h2", { id: "tour-title", children: o2(c2.title) }), (0, n.jsx)("span", { className: "tour-copy", children: o2(c2.copy) }), (0, n.jsxs)("div", { className: "tour-actions", children: [t10 > 0 && (0, n.jsx)("button", { onClick: r2, type: "button", children: o2("Back") }), t10 < eU.length - 1 ? (0, n.jsxs)("button", { className: "primary-action", onClick: i2, type: "button", "data-autofocus": true, children: [o2("Next stop"), " ", (0, n.jsx)(eo, { name: "arrow", size: 17 })] }) : (0, n.jsxs)("button", { className: "primary-action", onClick: a10, type: "button", "data-autofocus": true, children: [o2("Start exploring"), " ", (0, n.jsx)(eo, { name: "arrow", size: 17 })] })] }), t10 < eU.length - 1 && (0, n.jsx)("button", { className: "skip-tour", onClick: a10, type: "button", children: o2("Skip walkthrough") })] }) });
  }
  let eB = ["medicaid", "chip", "marketplace", "lost-coverage", "medicare", "medicare-savings", "emergency-medicaid", "va-health-care", "free-enrollment-help", "hospital-financial-assistance", "health-centers", "free-clinics", "good-faith-estimate", "surprise-bills", "bill-review", "medical-debt", "mental-health-care", "dental-care", "extra-help", "patient-assistance", "pharmacy-savings"], eq = [0, 6, 1, 5, 2, 4, 3], eV = ["Translate", "Find Care", "Health Insurance", "Keystone", "Paying for Care", "Prescription savings", "Your rights"];
  function eZ(e10, t10) {
    let a10 = t10 * Math.PI / 180;
    return `${(200 + e10 * Math.cos(a10)).toFixed(1)} ${(236 - e10 * Math.sin(a10)).toFixed(1)}`;
  }
  let e_ = (e10) => 1 - Math.pow(1 - Math.min(1, Math.max(0, e10)), 3);
  function eQ(e10) {
    let { progress: t10 } = e10, { t: a10 } = v(), s2 = (e11) => e_((t10 - eq.indexOf(e11) / 7 * 0.85) / (0.85 / 7));
    return (0, n.jsxs)("div", { className: `about-arch ${t10 >= 0.88 ? "complete" : ""}`, children: [(0, n.jsxs)("svg", { viewBox: "0 0 400 270", role: "img", "aria-label": a10("The stone that holds the arch together."), children: [(0, n.jsxs)("defs", { children: [(0, n.jsxs)("linearGradient", { id: "about-key", x1: "0", y1: "0", x2: "0", y2: "1", children: [(0, n.jsx)("stop", { offset: "0", stopColor: "#5b9c9b" }), (0, n.jsx)("stop", { offset: "1", stopColor: "#2e6e6d" })] }), (0, n.jsxs)("radialGradient", { id: "about-glow", cx: "0.5", cy: "0.5", r: "0.5", children: [(0, n.jsx)("stop", { offset: "0", stopColor: "#9fd4d1", stopOpacity: "0.55" }), (0, n.jsx)("stop", { offset: "1", stopColor: "#9fd4d1", stopOpacity: "0" })] })] }), (0, n.jsx)("circle", { className: "about-arch-glow", cx: 200, cy: 68, r: 110, fill: "url(#about-glow)" }), (0, n.jsx)("rect", { x: 20, y: 236, width: 104, height: 26, rx: 6, className: "about-footing" }), (0, n.jsx)("rect", { x: 276, y: 236, width: 104, height: 26, rx: 6, className: "about-footing" }), Array.from({ length: 7 }, (e11, t11) => {
      let a11, i2, r2, o2, l2, c2 = s2(t11), d2 = 3 === t11, h2 = d2 ? -150 * (1 - c2) : 70 * (1 - c2);
      return (0, n.jsxs)("g", { style: { transform: `translateY(${h2.toFixed(1)}px)`, opacity: d2 ? c2 : 0.15 + 0.85 * c2 }, children: [(0, n.jsx)("path", { d: (i2 = 180 - t11 * (a11 = 180 / 7) - 0.9, r2 = 180 - (t11 + 1) * a11 + 0.9, o2 = 3 === t11 ? 100 : 108, l2 = 3 === t11 ? 182 : 166, `M ${eZ(o2, i2)} L ${eZ(l2, i2)} A ${l2} ${l2} 0 0 1 ${eZ(l2, r2)} L ${eZ(o2, r2)} A ${o2} ${o2} 0 0 0 ${eZ(o2, i2)} Z`), className: d2 ? "about-keystone" : "about-stone" }), d2 && (0, n.jsxs)("g", { transform: `translate(${189} ${68})`, "aria-hidden": "true", children: [(0, n.jsx)("circle", { cx: 11, cy: 11, r: 3.4, fill: "white" }), (0, n.jsx)("path", { d: "M17.6 2.4A10.6 10.6 0 1 0 21.8 13.3", fill: "none", stroke: "white", strokeWidth: 2.6, strokeLinecap: "round" })] })] }, t11);
    }), (0, n.jsxs)("g", { className: "about-load", "aria-hidden": "true", children: [(0, n.jsx)("path", { d: "M200 6 L200 34" }), (0, n.jsx)("path", { d: "M190 24 L200 36 L210 24" })] })] }), (0, n.jsx)("ol", { className: "about-arch-legend", children: eV.map((e11, t11) => (0, n.jsx)("li", { className: `${s2(t11) > 0.95 ? "on" : ""} ${3 === t11 ? "key" : ""}`, children: 3 === t11 ? (0, n.jsx)("span", { translate: "no", children: "Keystone" }) : a10(e11) }, e11)) })] });
  }
  function eJ(e10) {
    let { to: t10 } = e10, a10 = (0, s.useRef)(null), [i2, r2] = (0, s.useState)(0);
    return (0, s.useEffect)(() => {
      let e11 = a10.current;
      if (!e11) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return void r2(t10);
      let n2 = 0, s2 = new IntersectionObserver((e12) => {
        let [a11] = e12;
        if (!a11.isIntersecting) return;
        s2.disconnect();
        let i3 = performance.now(), o2 = (e13) => {
          let a12 = e_((e13 - i3) / 1100);
          r2(Math.round(t10 * a12)), a12 < 1 && (n2 = requestAnimationFrame(o2));
        };
        n2 = requestAnimationFrame(o2);
      });
      return s2.observe(e11), () => {
        s2.disconnect(), cancelAnimationFrame(n2);
      };
    }, [t10]), (0, n.jsx)("span", { ref: a10, dir: "ltr", children: i2 });
  }
  let eX = [{ page: "translate", icon: "translate", title: "Translate", text: "Turn medical language into clear steps in your language", tone: "teal" }, { page: "care", icon: "care", title: "Find Care", text: "Affordable care, closer to home", tone: "blue" }, { page: "coverage", icon: "insurance", title: "Health Insurance", text: "Find health coverage that fits your life", tone: "sky" }, { page: "financial", icon: "bill", title: "Paying for Care", text: "Ways to lower what you pay", tone: "warm" }, { page: "language-help", icon: "globe", title: "Language help", text: "You have the right to a free interpreter", tone: "sage" }];
  function e0(e10) {
    if ("mouse" !== e10.pointerType || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t10 = e10.currentTarget.getBoundingClientRect(), a10 = (e10.clientX - t10.left) / t10.width - 0.5, n2 = (e10.clientY - t10.top) / t10.height - 0.5;
    e10.currentTarget.style.setProperty("--rx", `${(-(6 * n2)).toFixed(2)}deg`), e10.currentTarget.style.setProperty("--ry", `${(8 * a10).toFixed(2)}deg`);
  }
  function e1(e10) {
    e10.currentTarget.style.setProperty("--rx", "0deg"), e10.currentTarget.style.setProperty("--ry", "0deg");
  }
  function e2(e10) {
    let { go: t10 } = e10, { t: a10, dir: i2 } = v(), r2 = (0, s.useRef)(null), o2 = (e11) => {
      let t11 = r2.current;
      if (!t11) return;
      let a11 = 0.8 * t11.clientWidth * e11 * ("rtl" === i2 ? -1 : 1);
      t11.scrollBy({ left: a11, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    return (0, n.jsxs)("div", { className: "about-carousel", children: [(0, n.jsx)("div", { className: "about-carousel-track", ref: r2, children: eX.map((e11) => (0, n.jsxs)("button", { className: `about-feature tone-${e11.tone}`, onClick: () => t10(e11.page), onPointerLeave: e1, onPointerMove: e0, type: "button", children: [(0, n.jsx)("span", { className: "about-feature-icon", "aria-hidden": "true", children: (0, n.jsx)(eo, { name: e11.icon, size: 26 }) }), (0, n.jsx)("strong", { children: a10(e11.title) }), (0, n.jsx)("span", { children: a10(e11.text) }), (0, n.jsxs)("span", { className: "about-feature-more", children: [a10("Learn more"), " ", (0, n.jsx)(eo, { name: "arrow", size: 15 })] })] }, e11.page)) }), (0, n.jsxs)("div", { className: "about-carousel-controls", children: [(0, n.jsx)("button", { "aria-label": a10("Back"), onClick: () => o2(-1), type: "button", children: (0, n.jsx)(eo, { name: "arrow", size: 18 }) }), (0, n.jsx)("button", { "aria-label": a10("Next"), onClick: () => o2(1), type: "button", children: (0, n.jsx)(eo, { name: "arrow", size: 18 }) })] })] });
  }
  function e4(e10) {
    let { go: t10 } = e10, { t: a10 } = v(), i2 = (0, s.useRef)(null), r2 = (0, s.useRef)(null), o2 = (function(e11) {
      let [t11, a11] = (0, s.useState)(0);
      return (0, s.useEffect)(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void a11(1);
        let t12 = 0, n2 = () => {
          var n3;
          t12 = 0;
          let s3 = null == (n3 = e11.current) ? void 0 : n3.getBoundingClientRect();
          if (!s3) return;
          let i3 = s3.height - window.innerHeight;
          a11(Math.min(1, Math.max(0, i3 > 0 ? -s3.top / i3 : 1)));
        }, s2 = () => {
          t12 || (t12 = window.requestAnimationFrame(n2));
        };
        return n2(), window.addEventListener("scroll", s2, { passive: true }), window.addEventListener("resize", s2), () => {
          window.removeEventListener("scroll", s2), window.removeEventListener("resize", s2), t12 && window.cancelAnimationFrame(t12);
        };
      }, [e11]), t11;
    })(r2);
    (0, s.useEffect)(() => {
      var e11;
      let t11 = (null == (e11 = i2.current) ? void 0 : e11.querySelectorAll("[data-reveal]")) ?? [];
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return void t11.forEach((e12) => e12.classList.add("in"));
      let a11 = new IntersectionObserver((e12) => e12.forEach((e13) => {
        e13.isIntersecting && (e13.target.classList.add("in"), a11.unobserve(e13.target));
      }), { threshold: 0.2 });
      return t11.forEach((e12) => a11.observe(e12)), () => a11.disconnect();
    }, [i2]);
    let l2 = [{ value: 15, label: "Languages" }, { value: eB.length, label: "Step-by-step guides" }, { value: 0, label: "Accounts needed" }, { value: 0, label: "Ads, trackers, or data sold" }];
    return (0, n.jsxs)("div", { className: "about", ref: i2, children: [(0, n.jsxs)("section", { className: "about-hero", children: [(0, n.jsx)("div", { className: "about-hero-orbit", "aria-hidden": "true", children: (0, n.jsxs)("svg", { viewBox: "0 0 44 44", children: [(0, n.jsx)("circle", { cx: "21.5", cy: "21.5", r: "5.25" }), (0, n.jsx)("path", { d: "M31.5 8.4A16.5 16.5 0 1 0 38.1 25.5" })] }) }), (0, n.jsx)("p", { className: "about-eyebrow", children: a10("About Keystone") }), (0, n.jsx)("h1", { children: a10("The stone that holds the arch together.") }), (0, n.jsx)("p", { className: "about-lede", children: a10("Keystone helps people understand their care, find affordable help, and feel confident, in their own language.") }), (0, n.jsxs)("span", { className: "about-scroll-cue", "aria-hidden": "true", children: [a10("Scroll to explore"), (0, n.jsx)("i", {})] })] }), (0, n.jsx)("section", { className: "about-arch-section", ref: r2, "aria-labelledby": "about-name", children: (0, n.jsxs)("div", { className: "about-arch-sticky", children: [(0, n.jsxs)("div", { className: "about-arch-copy", children: [(0, n.jsx)("p", { className: "about-eyebrow", children: a10("The name") }), (0, n.jsx)("h2", { id: "about-name", children: a10("In an arch, every stone leans on the others. The keystone is the last stone set at the very top.") }), (0, n.jsx)("p", { className: o2 >= 0.88 ? "about-payoff on" : "about-payoff", children: a10("Once it is in place, the whole arch can carry weight.") }), (0, n.jsx)("p", { children: a10("Health care works the same way. Language, insurance, costs, medicine, and your rights all depend on each other. Keystone is the piece that helps them hold together for you.") }), (0, n.jsxs)("button", { className: "about-link", onClick: () => {
      let e11 = r2.current;
      e11 && window.scrollTo({ top: window.scrollY + e11.getBoundingClientRect().top - 20, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, type: "button", children: [(0, n.jsx)(eo, { name: "sparkle", size: 15 }), " ", a10("Build the arch again")] })] }), (0, n.jsx)(eQ, { progress: o2 })] }) }), (0, n.jsxs)("section", { className: "about-story", children: [(0, n.jsx)("p", { className: "about-eyebrow", "data-reveal": true, children: a10("Our story") }), (0, n.jsx)("h2", { "data-reveal": true, children: a10("It started on the ambulance.") }), (0, n.jsxs)("div", { className: "about-story-grid", children: [(0, n.jsx)("p", { "data-reveal": true, children: a10("As an EMT, the question I was asked most often was “How much is this going to cost me?” In moments when patients should have been focused on their health, many were worried about whether they could afford the care they needed. I also cared for patients whose first language was not English and witnessed how the fear of not being understood made an already vulnerable moment even more difficult.") }), (0, n.jsx)("p", { "data-reveal": true, children: a10("Often, these two barriers went hand in hand. Those personal interactions became the foundation for Keystone, built on the belief that no one should have to question whether they can afford the care they need or whether their concerns will be understood. Everyone deserves access to quality, affordable healthcare in their own language.") })] }), false] }), (0, n.jsxs)("section", { className: "about-stats", "aria-label": a10("Keystone by the numbers"), children: [(0, n.jsx)("h2", { "data-reveal": true, children: a10("Keystone by the numbers") }), (0, n.jsx)("dl", { children: l2.map((e11) => (0, n.jsxs)("div", { "data-reveal": true, children: [(0, n.jsx)("dt", { children: a10(e11.label) }), (0, n.jsx)("dd", { children: (0, n.jsx)(eJ, { to: e11.value }) })] }, e11.label)) })] }), (0, n.jsxs)("section", { className: "about-features", children: [(0, n.jsx)("h2", { "data-reveal": true, children: a10("What Keystone does") }), (0, n.jsx)(e2, { go: t10 })] }), (0, n.jsxs)("section", { className: "about-beliefs", children: [(0, n.jsx)("h2", { "data-reveal": true, children: a10("What we believe") }), (0, n.jsx)("div", { className: "about-belief-grid", children: [{ icon: "heart", title: "No judgment. No assumptions.", text: "Everyone deserves clear answers, whatever their language, income, or immigration status." }, { icon: "lock", title: "Your information stays on this device", text: "Nothing you translate is saved" }, { icon: "person", title: "Keystone is built to be usable by everyone", text: "Larger text, higher contrast, and screen reader support." }, { icon: "sparkle", title: "Free to use", text: "No sign-up, no ads, and no cost." }].map((e11, t11) => (0, n.jsxs)("article", { "data-reveal": true, style: { "--delay": `${90 * t11}ms` }, children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: e11.icon, size: 22 }) }), (0, n.jsx)("h3", { children: a10(e11.title) }), (0, n.jsx)("p", { children: a10(e11.text) })] }, e11.title)) })] }), (0, n.jsxs)("section", { className: "about-cta", "data-reveal": true, children: [(0, n.jsx)("h2", { children: a10("Start where you are.") }), (0, n.jsxs)("div", { children: [(0, n.jsxs)("button", { className: "primary-action", onClick: () => t10("home"), type: "button", children: [a10("Get Started"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] }), (0, n.jsx)("button", { className: "secondary-action", onClick: () => t10("language-help"), type: "button", children: a10("Share feedback") })] })] })] });
  }
  let e6 = new TextEncoder();
  function e8(e10) {
    let t10 = e10 instanceof Uint8Array ? e10 : new Uint8Array(e10), a10 = "";
    return t10.forEach((e11) => {
      a10 += String.fromCharCode(e11);
    }), btoa(a10);
  }
  function e5(e10) {
    let t10 = atob(e10), a10 = new Uint8Array(t10.length);
    for (let e11 = 0; e11 < t10.length; e11 += 1) a10[e11] = t10.charCodeAt(e11);
    return a10;
  }
  async function e3(e10, t10) {
    let a10 = await crypto.subtle.importKey("raw", e6.encode(e10), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: e6.encode(t10), iterations: 31e4 }, a10, 256);
  }
  async function e7(e10, t10) {
    let a10 = e10.trim().toLowerCase(), [n2, s2] = await Promise.all([e3(t10, `keystone-sign-in:${a10}`), e3(t10, `keystone-vault:${a10}`)]);
    return { signInSecret: e8(n2), vaultKey: e8(s2) };
  }
  async function e9(e10) {
    return crypto.subtle.importKey("raw", e5(e10), "AES-GCM", false, ["encrypt", "decrypt"]);
  }
  async function te(e10, t10) {
    let a10 = crypto.getRandomValues(new Uint8Array(12)), n2 = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a10 }, await e9(t10), e6.encode(JSON.stringify(e10)));
    return `v1.${e8(a10)}.${e8(n2)}`;
  }
  async function tt(e10, t10) {
    let [a10, n2, s2] = e10.split(".");
    if ("v1" !== a10 || !n2 || !s2) throw Error("unknown format");
    let i2 = await crypto.subtle.decrypt({ name: "AES-GCM", iv: e5(n2) }, await e9(t10), e5(s2));
    return JSON.parse(new TextDecoder().decode(i2));
  }
  let ta = ["language", "target-language", "onboarding-complete", "onboarding-answers", "priority", "tour-complete", "large-text", "high-contrast", "translation-consent", "terms-accepted", "medical-info", "history"], tn = ["medical-info", "history", "onboarding-answers"];
  class ts extends Error {
    code;
    constructor(e10) {
      super(e10), this.code = e10;
    }
  }
  let ti = { session: null, saving: false, lastSaved: null }, tr = false, to = /* @__PURE__ */ new Set();
  function tl(e10) {
    ti = { ...ti, ...e10 }, to.forEach((e11) => e11());
  }
  function tc() {
    if (!tr) {
      tr = true;
      try {
        let e10 = u("account");
        e10 && (ti = { ...ti, session: JSON.parse(e10) });
      } catch {
      }
    }
  }
  function td(e10) {
    return tc(), to.add(e10), () => {
      to.delete(e10);
    };
  }
  let th = { session: null, saving: false, lastSaved: null };
  function tu() {
    return { enabled: false, ...(0, s.useSyncExternalStore)(td, () => (tc(), ti), () => th) };
  }
  function tp() {
    return tc(), ti.session;
  }
  function tm(e10) {
    e10 ? g("account", JSON.stringify(e10)) : y("account"), tl({ session: e10 });
  }
  async function tg(e10) {
    let t10, a10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    throw new ts("not-set-up");
  }
  function ty(e10, t10, a10) {
    return e10.access_token && e10.refresh_token && e10.user ? { email: t10, userId: e10.user.id, accessToken: e10.access_token, refreshToken: e10.refresh_token, expiresAt: Date.now() + (e10.expires_in ?? 3600) * 1e3, vaultKey: a10 } : null;
  }
  async function tx() {
    let e10 = tp();
    if (!e10) throw new ts("failed");
    if (e10.expiresAt - Date.now() > 6e4) return e10.accessToken;
    let { status: t10, body: a10 } = await tg("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: e10.refreshToken }) }), n2 = t10 < 300 ? ty(a10, e10.email, e10.vaultKey) : null;
    if (!n2) throw tm(null), new ts("failed");
    return tm(n2), n2.accessToken;
  }
  let tf = false;
  async function tb() {
    let e10 = tp();
    if (e10) {
      tl({ saving: true });
      try {
        let t10 = await te((function() {
          let e11 = {};
          for (let t11 of ta) {
            let a11 = u(t11);
            null !== a11 && (e11[t11] = a11);
          }
          return { version: 1, saved: e11 };
        })(), e10.vaultKey), { status: a10 } = await tg("/rest/v1/vaults?on_conflict=user_id", { method: "POST", token: await tx(), headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ user_id: e10.userId, data: t10, updated_at: (/* @__PURE__ */ new Date()).toISOString() }) });
        if (a10 >= 300) throw new ts("failed");
        tl({ lastSaved: Date.now() });
      } finally {
        tl({ saving: false });
      }
    }
  }
  async function tj() {
    let e10 = tp();
    if (!e10) return false;
    let { status: t10, body: a10 } = await tg(`/rest/v1/vaults?select=data&user_id=eq.${e10.userId}`, { token: await tx() });
    if (t10 >= 300) throw new ts("failed");
    let n2 = Array.isArray(a10) ? a10[0] : void 0;
    if (!(null == n2 ? void 0 : n2.data)) return false;
    let s2 = await tt(n2.data, e10.vaultKey);
    tf = true;
    try {
      for (let e11 of ta) {
        let t11 = s2.saved[e11];
        "string" == typeof t11 && g(e11, t11);
      }
    } finally {
      tf = false;
    }
    return true;
  }
  function tw(e10, t10) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e10.trim())) throw new ts("failed");
    if (t10.length < 8) throw new ts("weak-password");
  }
  async function tv(e10, t10) {
    tw(e10, t10);
    let a10 = await e7(e10, t10), { status: n2, body: s2 } = await tg("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email: e10.trim(), password: a10.signInSecret }) });
    if (422 === n2 || (null == s2 ? void 0 : s2.error_code) === "user_already_exists") throw new ts("exists");
    if (429 === n2) throw new ts("busy");
    if (n2 >= 300) throw new ts("failed");
    let i2 = ty(s2, e10.trim(), a10.vaultKey);
    return i2 ? (tm(i2), await tb(), "signed-in") : "check-email";
  }
  async function tk(e10, t10) {
    tw(e10, t10);
    let a10 = await e7(e10, t10), { status: n2, body: s2 } = await tg("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email: e10.trim(), password: a10.signInSecret }) });
    if (400 === n2 || 401 === n2) throw new ts("wrong-password");
    if (429 === n2) throw new ts("busy");
    let i2 = n2 < 300 ? ty(s2, e10.trim(), a10.vaultKey) : null;
    if (!i2) throw new ts("failed");
    tm(i2), await tj() || await tb();
  }
  async function tN() {
    if (tp()) try {
      await tb(), await tg("/auth/v1/logout", { method: "POST", token: await tx() });
    } catch {
    }
    tm(null), tn.forEach(y);
  }
  async function tC() {
    let { status: e10 } = await tg("/rest/v1/rpc/delete_my_account", { method: "POST", token: await tx(), body: "{}" });
    if (e10 >= 300) throw new ts("failed");
    tm(null), tn.forEach(y);
  }
  function tS() {
    try {
      let e10 = JSON.parse(u("history") ?? "[]");
      return Array.isArray(e10) ? e10 : [];
    } catch {
      return [];
    }
  }
  function tM() {
    return Number(u("free-translations") ?? "0") || 0;
  }
  function tA(e10) {
    let { go: t10, priority: a10 } = e10, { t: i2 } = v(), r2 = tu(), [o2, l2] = (0, s.useState)("Welcome back");
    (0, s.useEffect)(() => {
      var e11;
      l2((e11 = (/* @__PURE__ */ new Date()).getHours()) < 12 ? "Good morning" : e11 < 18 ? "Good afternoon" : "Good evening");
    }, []);
    let c2 = { "Welcome back": i2("Welcome back"), "Good morning": i2("Good morning"), "Good afternoon": i2("Good afternoon"), "Good evening": i2("Good evening") }, d2 = "financial" === a10 ? { label: i2("Find help paying for care"), page: "financial" } : "care" === a10 ? { label: i2("Find affordable care"), page: "care" } : "prescriptions" === a10 ? { label: i2("Save on prescriptions"), page: "prescriptions" } : { label: i2("Simplify medical instructions"), page: "translate" };
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)("section", { className: "welcome-panel", children: [(0, n.jsxs)("div", { children: [(0, n.jsxs)("span", { className: "welcome-pill", children: [(0, n.jsx)(eo, { name: "heart", size: 14 }), " ", c2[o2]] }), (0, n.jsx)("h1", { children: i2("Healthcare that puts people first.") }), (0, n.jsx)("p", { children: i2("Understand your care. Find your options. Feel empowered.") }), (0, n.jsxs)("button", { className: "primary-action", onClick: () => t10(d2.page), type: "button", children: [d2.label, " ", (0, n.jsx)(eo, { name: "arrow", size: 18 })] })] }), (0, n.jsxs)("div", { className: "people-scene", "aria-hidden": "true", children: [(0, n.jsx)("span", { className: "scene-orbit one" }), (0, n.jsx)("span", { className: "scene-orbit two" }), (0, n.jsxs)("div", { className: "scene-person person-a", children: [(0, n.jsx)("i", {}), (0, n.jsx)("b", {})] }), (0, n.jsxs)("div", { className: "scene-person person-b", children: [(0, n.jsx)("i", {}), (0, n.jsx)("b", {})] }), (0, n.jsx)("span", { className: "scene-heart", children: (0, n.jsx)(eo, { name: "heart", size: 25 }) })] })] }), (0, n.jsxs)("section", { className: "section-block", "aria-labelledby": "help-heading", children: [(0, n.jsxs)("div", { className: "section-heading", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: i2("Your next steps") }), (0, n.jsx)("h2", { id: "help-heading", children: i2("How can we help today?") })] }), (0, n.jsx)("span", { children: i2("You’re in control. Choose what feels most useful right now.") })] }), (0, n.jsxs)("div", { className: "quick-grid", children: [(0, n.jsxs)("button", { className: "quick-card blue", onClick: () => t10("translate"), type: "button", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "translate", size: 24 }) }), (0, n.jsx)("strong", { children: i2("Understand instructions") }), (0, n.jsx)("small", { children: i2("Turn medical language into clear steps in your language") }), (0, n.jsx)(eo, { name: "arrow", size: 18 })] }), (0, n.jsxs)("button", { className: "quick-card teal", onClick: () => t10("care"), type: "button", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "care", size: 24 }) }), (0, n.jsx)("strong", { children: i2("Find affordable care") }), (0, n.jsx)("small", { children: i2("Explore nearby clinics and community health centers") }), (0, n.jsx)(eo, { name: "arrow", size: 18 })] }), (0, n.jsxs)("button", { className: "quick-card navy", onClick: () => t10("financial"), type: "button", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "insurance", size: 24 }) }), (0, n.jsx)("strong", { children: i2("Get financial help") }), (0, n.jsx)("small", { children: i2("Learn about coverage, bills, and assistance programs") }), (0, n.jsx)(eo, { name: "arrow", size: 18 })] })] })] }), (0, n.jsxs)("section", { className: "home-lower", children: [(0, n.jsxs)("div", { className: "recent-card privacy-card", children: [(0, n.jsxs)("div", { className: "section-heading compact", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: i2("Your privacy") }), (0, n.jsx)("h2", { children: i2("Nothing you translate is saved") })] }), (0, n.jsxs)("button", { onClick: () => t10("settings"), type: "button", children: [i2("Manage my data"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] })] }), (0, n.jsxs)("div", { className: "recent-item", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "lock" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: i2("No account needed") }), (0, n.jsx)("small", { children: i2("Your settings stay in this browser. Translations are not stored anywhere.") })] })] }), r2.enabled && !r2.session && (0, n.jsxs)("div", { className: "recent-item", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "lock" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: i2("Save your translations") }), (0, n.jsx)("small", { children: i2("A free account keeps your history and medical info, locked with your password.") })] }), (0, n.jsx)("div", { className: "recent-item-actions", children: (0, n.jsx)("button", { onClick: () => t10("account"), type: "button", children: i2("Create an account") }) })] }), (0, n.jsxs)("div", { className: "recent-item", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "id-card" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: i2("My medical info for emergencies") }), (0, n.jsx)("small", { children: i2("Keep your medicines, allergies and an emergency contact on this phone, ready to show a paramedic.") })] }), (0, n.jsx)("div", { className: "recent-item-actions", children: (0, n.jsx)("button", { onClick: () => t10("medical-info"), type: "button", children: i2("Open") }) })] }), (0, n.jsxs)("div", { className: "recent-item", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "globe" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: i2("You have the right to a free interpreter") }), (0, n.jsx)("small", { children: i2("Hospitals and clinics that accept Medicare or Medicaid must offer free language help. Ask for an interpreter.") })] }), (0, n.jsxs)("div", { className: "recent-item-actions", children: [(0, n.jsx)("button", { onClick: () => t10("language-help"), type: "button", children: i2("Learn more") }), (0, n.jsx)("button", { onClick: () => {
      t10("language-help"), window.setTimeout(() => {
        var e11;
        return null == (e11 = document.getElementById("language-feedback")) ? void 0 : e11.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 350);
    }, type: "button", children: i2("Share feedback") })] })] })] }), (0, n.jsxs)("aside", { className: "recommend-card", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "sparkle", size: 20 }) }), (0, n.jsx)("p", { children: i2("Recommended for you") }), (0, n.jsx)("h3", { children: i2("Prescription costs can vary by pharmacy.") }), (0, n.jsxs)("button", { onClick: () => t10("prescriptions"), type: "button", children: [i2("Explore savings"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] })] })] })] });
  }
  function tT(e10) {
    let { eyebrow: t10, title: a10, description: s2 } = e10;
    return (0, n.jsxs)("header", { className: "page-header", children: [(0, n.jsx)("p", { children: t10 }), (0, n.jsx)("h1", { children: a10 }), (0, n.jsx)("span", { children: s2 })] });
  }
  function tL(e10) {
    let { href: t10, children: a10, className: s2 } = e10, { t: i2 } = v();
    return (0, n.jsxs)("a", { className: s2, href: t10, target: "_blank", rel: "noopener noreferrer", children: [a10, (0, n.jsx)(eo, { name: "external", size: 16 }), (0, n.jsxs)("span", { className: "sr-only", children: [" ", i2("(opens in a new tab)")] })] });
  }
  p.add((e10) => {
    !tf && ta.includes(e10) && tp() && (clearTimeout(t), t = setTimeout(() => {
      tb().catch(() => void 0);
    }, 1500));
  });
  let tI = [{ key: "name", label: "Your name", autoComplete: "name" }, { key: "birthDate", label: "Date of birth", hint: "Optional", autoComplete: "bday" }, { key: "medicines", label: "Medicines you take", hint: "For example: Metformin 500 mg, twice a day", long: true }, { key: "allergies", label: "Allergies", hint: "For example: Penicillin (rash)", long: true }, { key: "conditions", label: "Health conditions", hint: "For example: Diabetes, high blood pressure", long: true }, { key: "contactName", label: "Emergency contact", hint: "Name and relationship" }, { key: "contactPhone", label: "Emergency contact’s phone number", type: "tel", autoComplete: "tel" }, { key: "other", label: "Anything else a nurse should know", hint: "For example: pacemaker, blood thinner, hearing aid", long: true }];
  function tP() {
    document.body.dataset.print = "medical-card";
    let e10 = () => {
      delete document.body.dataset.print, window.removeEventListener("afterprint", e10);
    };
    window.addEventListener("afterprint", e10), window.print();
  }
  function tE() {
    let { t: e10, language: t10 } = v(), [a10, i2] = (0, s.useState)(null), [r2, o2] = (0, s.useState)(eg), [l2, c2] = (0, s.useState)(false), [d2, h2] = (0, s.useState)(false), [u2, p2] = (0, s.useState)(false);
    return (0, s.useEffect)(() => {
      let e11 = ey();
      ex(e11) ? i2(e11) : (o2({ ...eg, interpreter: "en" !== t10 }), c2(true));
    }, []), (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: e10("For emergencies"), title: e10("My medical info"), description: e10("Save your medicines, allergies and an emergency contact on this device. In an emergency, show it to a paramedic or nurse in one tap.") }), (0, n.jsxs)("div", { className: "privacy-note", children: [(0, n.jsx)(eo, { name: "lock", size: 18 }), (0, n.jsxs)("span", { children: [e10("Saved only on this device. It is never sent to Keystone."), " ", e10("Anyone who has your unlocked phone can see it.")] })] }), a10 && !l2 && (0, n.jsxs)("section", { className: "medical-saved", children: [(0, n.jsxs)("div", { className: "medical-actions", children: [(0, n.jsxs)("button", { className: "primary-action medical-show", onClick: () => h2(true), type: "button", children: [(0, n.jsx)(eo, { name: "id-card", size: 22 }), " ", e10("Show to a paramedic or nurse")] }), (0, n.jsxs)("button", { className: "secondary-action", onClick: tP, type: "button", children: [(0, n.jsx)(eo, { name: "printer", size: 18 }), " ", e10("Print a copy for your wallet or fridge")] }), (0, n.jsxs)("button", { className: "secondary-action", onClick: () => {
      o2(a10), c2(true);
    }, type: "button", children: [(0, n.jsx)(eo, { name: "document", size: 18 }), " ", e10("Edit")] })] }), (0, n.jsxs)("p", { className: "medical-tip", children: [(0, n.jsx)(eo, { name: "sparkle", size: 16 }), e10("You can also open it from the red Emergency help button on every page.")] }), (0, n.jsx)("div", { className: "medical-preview", children: (0, n.jsx)(ew, { info: a10 }) }), (0, n.jsx)("div", { className: "medical-delete", children: u2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("span", { children: e10("Delete your medical info from this device?") }), (0, n.jsx)("button", { className: "danger-action", onClick: () => {
      y("medical-info"), i2(null), o2({ ...eg, interpreter: "en" !== t10 }), p2(false), c2(true);
    }, type: "button", children: e10("Yes, delete it") }), (0, n.jsx)("button", { className: "text-link", onClick: () => p2(false), type: "button", children: e10("Cancel") })] }) : (0, n.jsxs)("button", { className: "text-link", onClick: () => p2(true), type: "button", children: [(0, n.jsx)(eo, { name: "trash", size: 16 }), " ", e10("Delete my medical info")] }) })] }), l2 && (0, n.jsxs)("form", { className: "medical-form settings-card", onSubmit: (e11) => {
      e11.preventDefault(), g("medical-info", JSON.stringify({ ...r2, updated: (/* @__PURE__ */ new Date()).toISOString() }));
      let t11 = ey();
      i2(ex(t11) ? t11 : null), c2(!ex(t11)), window.scrollTo({ top: 0, behavior: "smooth" });
    }, children: [(0, n.jsx)("p", { className: "medical-form-tip", children: e10("Fill in only what you want. Write in English if you can, so responders can read it.") }), tI.map((t11) => (0, n.jsxs)("label", { className: "medical-field", children: [(0, n.jsxs)("span", { children: [e10(t11.label), t11.hint && (0, n.jsx)("small", { children: e10(t11.hint) })] }), t11.long ? (0, n.jsx)("textarea", { dir: "auto", onChange: (e11) => o2({ ...r2, [t11.key]: e11.target.value }), rows: 3, value: r2[t11.key] }) : (0, n.jsx)("input", { autoComplete: t11.autoComplete ?? "off", dir: "auto", onChange: (e11) => o2({ ...r2, [t11.key]: e11.target.value }), type: t11.type ?? "text", value: r2[t11.key] })] }, t11.key)), (0, n.jsxs)("label", { className: "consent-check medical-interpreter", children: [(0, n.jsx)("input", { checked: r2.interpreter, onChange: (e11) => o2({ ...r2, interpreter: e11.target.checked }), type: "checkbox" }), (0, n.jsx)("span", { children: e10("I need an interpreter. Show my language on the card.") })] }), (0, n.jsxs)("div", { className: "medical-form-actions", children: [a10 && (0, n.jsx)("button", { className: "secondary-action", onClick: () => c2(false), type: "button", children: e10("Cancel") }), (0, n.jsxs)("button", { className: "primary-action", type: "submit", children: [(0, n.jsx)(eo, { name: "check", size: 18 }), " ", e10("Save on this device")] })] })] }), a10 && (0, n.jsx)("div", { className: "medical-print", "aria-hidden": "true", children: (0, n.jsx)(ew, { info: a10 }) }), d2 && a10 && (0, n.jsx)(ev, { info: a10, onClose: () => h2(false) })] });
  }
  let tz = { exists: "There is already an account with this email. Sign in instead.", "wrong-password": "The email or password is not right. Check them and try again.", "weak-password": "Use a password with at least 8 characters.", busy: "Too many tries. Wait a few minutes and try again.", offline: "Keystone could not connect. Check your internet connection and try again.", "not-set-up": "Accounts are not available yet.", failed: "Something went wrong. Check your email address and try again." };
  function tK(e10) {
    let { item: t10, onDelete: a10 } = e10, { t: i2, language: r2 } = v(), [o2, c2] = (0, s.useState)(false), h2 = l(t10.targetLanguage) ? d(t10.targetLanguage) : null, u2 = new Date(t10.at), p2 = l(r2) ? d(r2).bcp47 : "en-US";
    return (0, n.jsxs)("li", { className: "saved-item", children: [(0, n.jsxs)("button", { "aria-expanded": o2, className: "saved-item-head", onClick: () => c2(!o2), type: "button", children: [(0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: t10.plainEnglish[0] ?? t10.original[0] }), (0, n.jsxs)("small", { children: [u2.toLocaleDateString(p2, { year: "numeric", month: "long", day: "numeric" }), h2 && "en" !== h2.code ? ` · ${h2.native}` : ""] })] }), (0, n.jsx)(eo, { name: o2 ? "close" : "arrow", size: 18 })] }), o2 && (0, n.jsxs)("div", { className: "saved-item-body", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: i2("Plain English") }), (0, n.jsx)("ol", { children: t10.plainEnglish.map((e11, t11) => (0, n.jsx)("li", { children: e11 }, t11)) })] }), h2 && "en" !== h2.code && t10.translated.length > 0 && (0, n.jsxs)("div", { lang: h2.bcp47, dir: h2.rtl ? "rtl" : "ltr", children: [(0, n.jsx)("h3", { children: h2.native }), (0, n.jsx)("ol", { children: t10.translated.map((e11, t11) => (0, n.jsx)("li", { children: e11 }, t11)) })] }), (0, n.jsxs)("button", { className: "text-link danger-link", onClick: a10, type: "button", children: [(0, n.jsx)(eo, { name: "trash", size: 16 }), " ", i2("Remove from my account")] })] })] });
  }
  function t$(e10) {
    let { go: t10, start: a10 = "create" } = e10, { t: i2 } = v(), r2 = tu(), [o2, l2] = (0, s.useState)(a10), [c2, d2] = (0, s.useState)(""), [h2, u2] = (0, s.useState)(""), [p2, m2] = (0, s.useState)(""), [y2, x2] = (0, s.useState)(false), [f2, b2] = (0, s.useState)(false), [j2, w2] = (0, s.useState)(null), [k2, N2] = (0, s.useState)(false), [C2, S2] = (0, s.useState)(() => tS()), [M2, A2] = (0, s.useState)(false), T2 = (0, n.jsx)(tT, { eyebrow: i2("Optional"), title: i2("Your Keystone account"), description: i2("Save your translations and medical info, and get them back on any phone or computer.") });
    if (!r2.enabled) return (0, n.jsxs)(n.Fragment, { children: [T2, (0, n.jsx)("p", { className: "account-note", children: i2("Accounts are not available yet.") })] });
    if (r2.session) return (0, n.jsxs)(n.Fragment, { children: [T2, (0, n.jsxs)("section", { className: "settings-card account-card", children: [(0, n.jsxs)("div", { className: "account-signed-in", children: [(0, n.jsx)("span", { className: "account-avatar", "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "lock", size: 20 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("small", { children: i2("Signed in as") }), (0, n.jsx)("strong", { dir: "ltr", children: r2.session.email }), (0, n.jsx)("span", { className: "account-status", role: "status", children: i2(r2.saving ? "Saving…" : "Your saved info is locked with your password.") })] })] }), (0, n.jsxs)("div", { className: "account-actions", children: [(0, n.jsxs)("button", { className: "secondary-action", onClick: () => t10("medical-info"), type: "button", children: [(0, n.jsx)(eo, { name: "id-card", size: 18 }), " ", i2("My medical info")] }), (0, n.jsxs)("button", { className: "secondary-action", onClick: () => t10("translate"), type: "button", children: [(0, n.jsx)(eo, { name: "translate", size: 18 }), " ", i2("Translate")] })] })] }), (0, n.jsxs)("section", { className: "settings-card account-card", children: [(0, n.jsx)("h2", { children: i2("Saved translations") }), 0 === C2.length ? (0, n.jsx)("p", { className: "account-note", children: i2("Translations you make while signed in are saved here, so you can find them again.") }) : (0, n.jsx)("ul", { className: "saved-list", children: C2.map((e11) => (0, n.jsx)(tK, { item: e11, onDelete: () => {
      var t11;
      t11 = e11.at, g("history", JSON.stringify(tS().filter((e12) => e12.at !== t11))), S2(tS());
    } }, e11.at)) })] }), (0, n.jsxs)("section", { className: "account-footer", children: [(0, n.jsx)("button", { className: "secondary-action", disabled: f2, onClick: async () => {
      b2(true), await tN(), b2(false), S2([]);
    }, type: "button", children: i2("Sign out") }), (0, n.jsx)("small", { children: i2("Signing out removes your saved info from this device. It stays safe in your account.") }), (0, n.jsx)("div", { className: "medical-delete", children: M2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("span", { children: i2("Delete your account and everything saved in it? This cannot be undone.") }), (0, n.jsx)("button", { className: "danger-action", disabled: f2, onClick: async () => {
      b2(true);
      try {
        await tC(), S2([]);
      } catch (e11) {
        w2(e11 instanceof ts ? e11.code : "failed");
      } finally {
        b2(false), A2(false);
      }
    }, type: "button", children: i2("Yes, delete my account") }), (0, n.jsx)("button", { className: "text-link", onClick: () => A2(false), type: "button", children: i2("Cancel") })] }) : (0, n.jsxs)("button", { className: "text-link danger-link", onClick: () => A2(true), type: "button", children: [(0, n.jsx)(eo, { name: "trash", size: 16 }), " ", i2("Delete my account")] }) }), j2 && "mismatch" !== j2 && (0, n.jsx)("p", { className: "account-problem", role: "alert", children: i2(tz[j2]) })] })] });
    let L2 = async () => {
      if (w2(null), "create" === o2 && h2 !== p2) return void w2("mismatch");
      b2(true);
      try {
        if ("create" === o2) {
          let e11 = await tv(c2, h2);
          "check-email" === e11 && (N2(true), l2("sign-in"));
        } else await tk(c2, h2), window.location.reload();
      } catch (e11) {
        w2(e11 instanceof ts ? e11.code : "failed");
      } finally {
        b2(false);
      }
    };
    return (0, n.jsxs)(n.Fragment, { children: [T2, (0, n.jsxs)("div", { className: "privacy-note account-lock-note", children: [(0, n.jsx)(eo, { name: "lock", size: 18 }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: i2("Locked with your password.") }), " ", i2("Your saved info is encrypted on this device before it is stored, so Keystone cannot read it. If you forget your password, no one can recover it.")] })] }), (0, n.jsxs)("section", { className: "settings-card account-form-card", children: [(0, n.jsxs)("div", { className: "account-tabs", role: "tablist", children: [(0, n.jsx)("button", { "aria-selected": "create" === o2, className: "create" === o2 ? "active" : "", onClick: () => {
      l2("create"), w2(null);
    }, role: "tab", type: "button", children: i2("Create an account") }), (0, n.jsx)("button", { "aria-selected": "sign-in" === o2, className: "sign-in" === o2 ? "active" : "", onClick: () => {
      l2("sign-in"), w2(null);
    }, role: "tab", type: "button", children: i2("Sign in") })] }), k2 && (0, n.jsxs)("p", { className: "account-good", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 16 }), " ", i2("Check your email and tap the link to confirm your account. Then sign in here.")] }), (0, n.jsxs)("form", { className: "medical-form account-form", onSubmit: (e11) => {
      e11.preventDefault(), L2();
    }, children: [(0, n.jsxs)("label", { className: "medical-field", children: [(0, n.jsx)("span", { children: i2("Email") }), (0, n.jsx)("input", { autoComplete: "email", dir: "ltr", inputMode: "email", onChange: (e11) => d2(e11.target.value), required: true, type: "email", value: c2 })] }), (0, n.jsxs)("label", { className: "medical-field", children: [(0, n.jsxs)("span", { children: [i2("Password"), "create" === o2 && (0, n.jsx)("small", { children: i2("At least 8 characters.") })] }), (0, n.jsx)("input", { autoComplete: "create" === o2 ? "new-password" : "current-password", dir: "ltr", minLength: 8, onChange: (e11) => u2(e11.target.value), required: true, type: "password", value: h2 })] }), "create" === o2 && (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)("label", { className: "medical-field", children: [(0, n.jsx)("span", { children: i2("Type your password again") }), (0, n.jsx)("input", { autoComplete: "new-password", dir: "ltr", onChange: (e11) => m2(e11.target.value), required: true, type: "password", value: p2 })] }), (0, n.jsxs)("label", { className: "consent-check", children: [(0, n.jsx)("input", { checked: y2, onChange: (e11) => x2(e11.target.checked), type: "checkbox" }), (0, n.jsx)("span", { children: i2("I understand that if I forget my password, my saved info cannot be recovered.") })] })] }), j2 && (0, n.jsx)("p", { className: "account-problem", role: "alert", children: i2("mismatch" === j2 ? "The two passwords do not match." : tz[j2]) }), (0, n.jsx)("div", { className: "medical-form-actions", children: (0, n.jsx)("button", { className: "primary-action", disabled: f2 || "create" === o2 && !y2, type: "submit", children: i2(f2 ? "Please wait…" : "create" === o2 ? "Create my free account" : "Sign in") }) })] }), (0, n.jsxs)("ul", { className: "account-benefits", children: [(0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 16 }), " ", i2("Unlimited translations")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 16 }), " ", i2("Find your past translations again")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 16 }), " ", i2("Your medical info and settings on every device")] })] })] })] });
  }
  let tF = [["email", /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g], ["ssn", /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/g], ["phone", /(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\b\d{3})[\s.-]?\d{3}[\s.-]?\d{4}\b/g], ["date", /\b(?:\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{2}-\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+(?:19|20)\d{2})\b/gi], ["record", /\b(?:MRN|medical record(?: number| no\.?| #)?|member id|policy(?: number| no\.?| #)?|account(?: number| no\.?| #)?|patient id|DOB|date of birth)\s*[:#]?\s*[A-Z0-9-]{3,}\b/gi], ["record", /\b[A-Z]{0,3}\d{7,}\b/g], ["name", /\b(?:[Pp]atient(?: [Nn]ame)?|[Nn]ame|[Nn]ombre|[Pp]aciente|Mr\.|Mrs\.|Ms\.|Dr\.)\s*[:-]?\s+([A-Z][a-zà-ÿ'-]+(?:\s+[A-Z][a-zà-ÿ'-]+){0,2})/g]];
  function tW(e10) {
    let t10 = [];
    for (let [a10, n2] of tF) for (let s2 of (n2.lastIndex = 0, e10.matchAll(n2))) {
      if (void 0 === s2.index) continue;
      let e11 = s2.index, n3 = e11 + s2[0].length;
      !("name" === a10 && s2[1] && (e11 += s2[0].lastIndexOf(s2[1]), n3 = e11 + s2[1].length, /^Dr\./.test(s2[0]))) && (t10.some((t11) => e11 < t11.end && n3 > t11.start) || t10.push({ kind: a10, start: e11, end: n3 }));
    }
    return t10.sort((e11, t11) => e11.start - t11.start);
  }
  let tD = (function(e10) {
    if (!e10) return null;
    try {
      let t10 = JSON.parse(e10);
      return /^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test(t10.action) && [t10.topic, t10.language, t10.message, t10.reply].every((e11) => /^entry\.\d+$/.test(e11)) ? t10 : null;
    } catch {
      return null;
    }
  })('{"action":"https://docs.google.com/forms/d/e/1FAIpQLSfswJ3v5MWzEy2zVUJwRX_Ycl5LopTBv_LZ5ReDaA3gTzg1FQ/formResponse","topic":"entry.2144043459","language":"entry.276445916","message":"entry.1197156389","reply":"entry.926243646"}'), tH = ["I was not offered a free interpreter", "The interpreter or translated papers were hard to understand", "A problem with a translation in Keystone", "An idea to make Keystone better", "Something else"];
  function tR() {
    var e10;
    let { t: t10 } = v(), a10 = k(), r2 = (0, s.useId)(), [o2, l2] = (0, s.useState)(""), [c2, d2] = (0, s.useState)(""), [h2, u2] = (0, s.useState)(""), [p2, m2] = (0, s.useState)(""), [g2, y2] = (0, s.useState)("idle"), x2 = tW(h2).some((e11) => "email" !== e11.kind), f2 = (null == (e10 = i.find((e11) => e11.code === c2)) ? void 0 : e10.english) ?? "", b2 = () => [`Topic: ${o2 || "Not chosen"}`, `Language: ${f2 || "Not chosen"}`, "", h2.trim(), "", p2.trim() ? `Reply to: ${p2.trim()}` : "No reply needed.", "\n— Sent from the Keystone feedback form"].join("\n"), j2 = async (e11) => {
      y2("sending");
      let t11 = new URLSearchParams({ [e11.topic]: o2 || "Not chosen", [e11.language]: f2 || "Not chosen", [e11.message]: h2.trim(), [e11.reply]: p2.trim() });
      try {
        await fetch(e11.action, { method: "POST", mode: "no-cors", body: t11 }), y2("delivered"), l2(""), d2(""), u2(""), m2("");
      } catch {
        y2("failed");
      }
    }, w2 = async () => {
      try {
        await navigator.clipboard.writeText(b2()), y2("copied");
      } catch {
        y2("idle");
      }
    };
    return (0, n.jsxs)("form", { className: "feedback-form", onSubmit: (e11) => {
      if (e11.preventDefault(), !h2.trim()) return void y2("missing");
      if (tD) return void j2(tD);
      1;
      w2();
    }, noValidate: true, children: [(0, n.jsxs)("fieldset", { children: [(0, n.jsx)("legend", { children: t10("What is your feedback about?") }), (0, n.jsx)("div", { className: "feedback-topics", children: tH.map((e11) => (0, n.jsxs)("label", { className: o2 === e11 ? "active" : "", children: [(0, n.jsx)("input", { checked: o2 === e11, name: `${r2}-topic`, onChange: () => l2(e11), type: "radio", value: e11 }), (0, n.jsx)("span", { children: t10(e11) })] }, e11)) })] }), (0, n.jsxs)("label", { className: "feedback-field", children: [(0, n.jsx)("span", { children: t10("Which language? (optional)") }), (0, n.jsxs)("select", { value: c2, onChange: (e11) => d2(e11.target.value), children: [(0, n.jsx)("option", { value: "", children: t10("Choose a language") }), i.map((e11) => (0, n.jsx)("option", { value: e11.code, children: a10(e11.code) === e11.native ? e11.native : `${e11.native} — ${a10(e11.code)}` }, e11.code))] })] }), (0, n.jsxs)("label", { className: "feedback-field", children: [(0, n.jsx)("span", { children: t10("Tell us what happened") }), (0, n.jsx)("textarea", { "aria-describedby": `${r2}-privacy`, "aria-invalid": "missing" === g2, maxLength: 1500, onChange: (e11) => {
      u2(e11.target.value), "missing" === g2 && y2("idle");
    }, placeholder: t10("For example: the clinic asked my son to interpret for me."), rows: 5, value: h2 }), (0, n.jsxs)("small", { className: "feedback-count", dir: "ltr", children: [h2.length, " / ", 1500] })] }), "missing" === g2 && (0, n.jsx)("p", { className: "feedback-error", role: "alert", children: t10("Please write a few words before sending.") }), (0, n.jsxs)("p", { className: "feedback-privacy", id: `${r2}-privacy`, children: [(0, n.jsx)(eo, { name: "lock", size: 15 }), (0, n.jsx)("span", { children: t10("Please do not include medical details, full names, birth dates or record numbers. Keystone does not save this form.") })] }), x2 && (0, n.jsxs)("p", { className: "feedback-warning", role: "status", children: [(0, n.jsx)(eo, { name: "warning", size: 15 }), t10("This looks like it may include personal details. Please remove them before sending.")] }), (0, n.jsxs)("label", { className: "feedback-field", children: [(0, n.jsx)("span", { children: t10("How can we reply? (optional)") }), (0, n.jsx)("input", { autoComplete: "email", inputMode: "email", onChange: (e11) => m2(e11.target.value), placeholder: t10("Email address"), type: "email", value: p2 })] }), (0, n.jsxs)("div", { className: "feedback-actions", children: [(0, n.jsxs)("button", { className: "primary-action", disabled: "sending" === g2, type: "submit", children: [(0, n.jsx)(eo, { name: "arrow", size: 16 }), tD ? t10("Send feedback") : t10("Copy my message")] }), !tD && "", ""] }), "delivered" === g2 && (0, n.jsxs)("p", { className: "feedback-done", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 16 }), t10("Thank you. Your feedback was sent.")] }), "failed" === g2 && (0, n.jsx)("p", { className: "feedback-error", role: "alert", children: t10("We could not send your feedback. Check your internet connection and try again.") }), "sent" === g2 && (0, n.jsxs)("p", { className: "feedback-done", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 16 }), t10("Your email app should open with your message. Press send there to share it with us.")] }), "copied" === g2 && (0, n.jsxs)("p", { className: "feedback-done", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 16 }), t10("Copied. Our feedback email will be listed on this page soon.")] })] });
  }
  function tO(e10) {
    let { eyebrow: t10, title: a10, summary: i2, children: r2 } = e10, { t: o2, language: l2 } = v(), c2 = (function() {
      let { language: e11 } = v();
      return (0, s.useCallback)((t11) => {
        let a11 = new Date(t11);
        return Number.isNaN(a11.getTime()) ? t11 : new Intl.DateTimeFormat(d(e11).bcp47, { dateStyle: "long" }).format(a11);
      }, [e11]);
    })();
    return (0, n.jsxs)("article", { className: "legal-page", children: [(0, n.jsx)(tT, { eyebrow: t10, title: a10, description: i2 }), (0, n.jsxs)("p", { className: "legal-meta", children: [o2("Effective date:"), " ", (0, n.jsx)("span", { children: c2("December 5, 2026") })] }), "en" !== l2 && (0, n.jsxs)("p", { className: "legal-translation-note", role: "note", children: [(0, n.jsx)(eo, { name: "globe", size: 16 }), o2("This page may have been translated automatically. If the translation differs from the English version, the English version applies.")] }), (0, n.jsx)("div", { className: "legal-body", children: r2 })] });
  }
  function tY() {
    let { t: e10 } = v();
    return (0, n.jsxs)("ul", { className: "contact-list", children: [(0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: e10("Operator") }), " ", (0, n.jsx)("span", { translate: "no", children: e10("The Keystone team") })] }), "", (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: e10("Contact us") }), " ", (0, n.jsx)("a", { href: "#/language-help", onClick: () => window.setTimeout(() => {
      var e11;
      return null == (e11 = document.getElementById("language-feedback")) ? void 0 : e11.scrollIntoView();
    }, 50), children: e10("Send us a message with the feedback form") })] }), "", (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: e10("Deaf or hard of hearing") }), " ", e10("Use your preferred relay service, or dial 711.")] })] });
  }
  function tU(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(tO, { eyebrow: a10("Privacy Policy"), title: a10("How Keystone handles your information"), summary: a10("Short version: your settings stay on your device, text you translate is not saved, and we never sell your information."), children: [(0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("About this policy") }), (0, n.jsx)("p", { children: a10("Keystone is a free tool that helps people understand medical instructions and find affordable care. It is not a healthcare provider and does not keep medical records. This policy explains what information Keystone handles, why, and the choices you have.") }), (0, n.jsx)("p", { children: a10("If a doctor, clinic, or health plan gave you Keystone, their own Notice of Privacy Practices may also apply.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Information that stays on your device") }), (0, n.jsx)("p", { children: a10("Keystone saves a few preferences in your browser’s local storage so the app works the way you set it up: your languages, your answers to the three welcome questions, your accessibility settings, whether you finished the tour, and when you agreed to the translation notice.") }), (0, n.jsx)("p", { children: a10("This information never leaves your device and is never sent to us. You can delete all of it at any time from Settings, or by clearing this site’s data in your browser.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Text you choose to translate") }), (0, n.jsx)("p", { children: a10("When you select “Simplify & Translate,” Keystone rewrites the text in plain English and translates it on your device. The text is not sent to Keystone’s server or to a translation company.") }), (0, n.jsx)("p", { children: a10("Depending on your browser, the translation is done by the translator built into Chrome or Edge, or by an open-source translation model (OPUS-MT) that runs in your browser. The first time you use a language, your browser downloads the files it needs from Google (for the built-in translator), Hugging Face, or jsDelivr. These downloads never include your text.") }), (0, n.jsx)("p", { children: a10("Before you translate, Keystone asks for your agreement and checks the text for personal details such as names, phone numbers, and record numbers, so you can remove them.") }), (0, n.jsx)("p", { children: a10("If your browser cannot translate into your language, Keystone offers to copy the plain-English version so you can paste it into Google Translate yourself. If you do, Google receives that text under its own privacy policy.") })] }), null, (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Technical information") }), (0, n.jsx)("p", { children: a10("Like every website, our hosting provider receives your IP address and basic request details, such as your browser type and the time of the request, so it can deliver the app and protect it from abuse. Standard server logs never include the text you translate.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("What we never do") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: a10("We do not sell or rent your information.") }), (0, n.jsx)("li", { children: a10("We do not show ads or share information for advertising.") }), (0, n.jsx)("li", { children: a10("We do not use tracking cookies, pixels, or analytics tools.") }), (0, n.jsx)("li", { children: a10("We do not create accounts or profiles about you.") })] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Service providers") }), (0, n.jsx)("p", { children: a10("We use these service providers, only to run Keystone:") }), (0, n.jsxs)("ul", { children: [(0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { translate: "no", children: "Figma, Inc." }), " — ", a10("hosts the Keystone website and server.")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { translate: "no", children: "Hugging Face, Inc." }), " —", " ", a10("hosts the open-source translation model files your browser downloads. It receives your IP address, never your text.")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { translate: "no", children: "jsDelivr" }), " —", " ", a10("delivers the translation software your browser downloads. It receives your IP address, never your text.")] }), null] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("HIPAA") }), (0, n.jsx)("p", { children: a10("Keystone is offered directly to the public, not on behalf of a doctor, hospital, or health plan, so HIPAA generally does not apply to it. We still follow HIPAA-style safeguards: we collect as little as possible and translate on your device, so we never receive what you translate.") }), (0, n.jsxs)("p", { children: [a10("If you live in Washington, Nevada, Connecticut, or another state with a consumer health data law, also read our Consumer Health Data Privacy Policy."), " ", (0, n.jsx)("button", { className: "text-link", onClick: () => t10("health-data"), type: "button", children: a10("Consumer Health Data Privacy Policy") })] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Your choices and rights") }), (0, n.jsx)("p", { children: a10("You can delete everything Keystone saved on your device from Settings. Depending on where you live, you may also have the right to ask what information we have about you, to correct or delete it, to withdraw consent, and to appeal our decision. Because Keystone does not keep information about you on its servers, there is usually nothing for us to provide, but we will always answer your request.") }), (0, n.jsx)("p", { children: a10("We will not treat you differently for using any of these rights.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Children") }), (0, n.jsx)("p", { children: a10("Keystone is not intended for children under 13, and we do not knowingly collect information from them. Teens should use Keystone with a parent or guardian.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Security and breach notification") }), (0, n.jsx)("p", { children: a10("Keystone uses encrypted connections, strict browser security settings, request limits, and keeps no copies of translated text. No system is perfectly secure. If a breach ever affects your information, we will notify you and the authorities as the law requires, including under the FTC Health Breach Notification Rule where it applies.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Changes to this policy") }), (0, n.jsx)("p", { children: a10("If we change this policy, we will post the new version here with a new effective date. If a change affects how your information is handled, we will tell you in the app and ask for your agreement again where required.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Contact us") }), (0, n.jsx)(tY, {})] })] });
  }
  function tG() {
    let { t: e10 } = v();
    return (0, n.jsxs)(tO, { eyebrow: e10("Consumer Health Data Privacy Policy"), title: e10("Your health data rights"), summary: e10("Required by the Washington My Health My Data Act and similar laws in Nevada, Connecticut, and other states."), children: [(0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Health data Keystone handles") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: e10("Health-related text you choose to translate, such as medical instructions, medicine names, or symptoms. Keystone receives this only when you ask for a translation, and does not keep it.") }), (0, n.jsx)("li", { children: e10("Your answers to the welcome questions, such as the kind of help you need and whether you have insurance. These stay on your device and are never sent to us.") })] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Why we use it") }), (0, n.jsx)("p", { children: e10("Only to give you the translation or personalized home page you asked for. We do not use health data for any other purpose.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Where it comes from") }), (0, n.jsx)("p", { children: e10("Only from you. We do not buy or receive health data from anyone else.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Who we share it with") }), (0, n.jsx)("p", { children: e10("Keystone does not receive or share the text you translate, because translation happens on your device. We do not share health data with any company, affiliate, or person. We do not sell health data.") }), null] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Your consent") }), (0, n.jsx)("p", { children: e10("Keystone asks for your agreement before your first translation. You can withdraw your agreement at any time by deleting your data in Settings; Keystone will ask again before the next translation.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Your rights") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: e10("Confirm whether we collect, share, or sell your health data.") }), (0, n.jsx)("li", { children: e10("Get a list of the third parties we shared it with.") }), (0, n.jsx)("li", { children: e10("Ask us to delete your health data.") }), (0, n.jsx)("li", { children: e10("Withdraw your consent.") }), (0, n.jsx)("li", { children: e10("Appeal if we deny your request.") })] }), (0, n.jsx)("p", { children: e10("To use these rights, send us a message with the feedback form and include a way to reach you. We will respond within 45 days. If we deny your request, reply with the word “Appeal” and we will review it again. If you are still not satisfied, you can contact your state’s Attorney General.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Location") }), (0, n.jsx)("p", { children: e10("Keystone does not use your location or set up geofences around health facilities.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Contact us") }), (0, n.jsx)(tY, {})] })] });
  }
  function tB() {
    let { t: e10 } = v();
    return (0, n.jsxs)(tO, { eyebrow: e10("Terms of Use"), title: e10("The rules for using Keystone"), summary: e10("Keystone helps you understand health information. It does not replace your doctor, pharmacist, interpreter, or emergency services."), children: [(0, n.jsxs)("p", { className: "us-notice legal-us-notice", children: [(0, n.jsx)(eo, { name: "globe", size: 16 }), " ", e10("Keystone is here to help people in the United States, so the phone numbers, programs and laws you'll find here are for the U.S.")] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("1. Agreement") }), (0, n.jsx)("p", { children: e10("By using Keystone you agree to these Terms and acknowledge the Privacy Policy. If you do not agree, please do not use Keystone.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("2. Not medical advice") }), (0, n.jsx)("p", { children: e10("Keystone provides general information and plain-language explanations. It does not diagnose, treat, or give medical advice, and using it does not create a doctor–patient relationship. Always follow the instructions of your own healthcare professionals.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("3. Emergencies") }), (0, n.jsx)("p", { children: e10("Keystone is not an emergency service. If you or someone else may be in danger, call 911 or your local emergency number right away.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("4. Translations can be wrong") }), (0, n.jsx)("p", { children: e10("Plain-language rewriting and machine translation can contain mistakes, especially for medicine names, doses, and timing. Keystone is not a certified translation or interpreting service. Confirm important details with your doctor or pharmacist, and never start, stop, or change a medicine based only on Keystone. You have the right to a free qualified interpreter at most hospitals and clinics.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("5. Using Keystone responsibly") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: e10("Use Keystone only for lawful, personal, non-commercial purposes.") }), (0, n.jsx)("li", { children: e10("Only enter information you have the right to share. Do not enter another person’s identifying details without their permission.") }), (0, n.jsx)("li", { children: e10("Do not try to overload, copy, scrape, reverse engineer, or get around the limits and protections of Keystone.") })] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("6. Other websites") }), (0, n.jsx)("p", { children: e10("Keystone links to government and nonprofit websites, such as HRSA, Medicaid.gov, Medicare.gov, CMS, and NeedyMeds. We do not control those sites, and their own terms and privacy policies apply.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("7. Availability") }), (0, n.jsx)("p", { children: e10("Keystone is free. We may change, limit, or stop any part of it at any time, including how many translations can be requested.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("8. Ownership") }), (0, n.jsx)("p", { children: e10("Keystone’s design, text, and software belong to its operator. The text you enter remains yours.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("9. No warranties") }), (0, n.jsx)("p", { children: e10("Keystone is provided “as is” and “as available,” without warranties of any kind, including accuracy, fitness for a particular purpose, or uninterrupted availability, to the fullest extent the law allows.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("10. Limitation of liability") }), (0, n.jsx)("p", { children: e10("To the fullest extent the law allows, the operator of Keystone is not liable for indirect, incidental, or consequential damages, or for decisions made based on information from Keystone. Nothing in these Terms limits rights that cannot be limited under applicable law.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("11. Governing law") }), (0, n.jsx)("p", { children: e10("These Terms are governed by the laws of the United States and of the state where the operator is based.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("12. Changes and contact") }), (0, n.jsx)("p", { children: e10("We will post any changes to these Terms here with a new effective date. Continuing to use Keystone after a change means you accept it.") }), (0, n.jsx)(tY, {})] })] });
  }
  function tq(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(tO, { eyebrow: a10("Accessibility Statement"), title: a10("Keystone is built to be usable by everyone"), summary: a10("We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we welcome feedback."), children: [(0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("What Keystone offers") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: a10("The interface in 15 written languages, with right-to-left layouts for Arabic and Urdu.") }), (0, n.jsx)("li", { children: a10("Larger text and higher contrast settings, and support for your device’s zoom and contrast settings.") }), (0, n.jsx)("li", { children: a10("Full keyboard use, visible focus, and labels for screen readers.") }), (0, n.jsx)("li", { children: a10("Reduced motion when your device asks for it.") }), (0, n.jsx)("li", { children: a10("Plain-language explanations and read-aloud where your device has a voice for the language.") })] }), (0, n.jsx)("button", { className: "text-link", onClick: () => t10("settings"), type: "button", children: a10("Open accessibility settings") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Known limitations") }), (0, n.jsxs)("ul", { children: [(0, n.jsx)("li", { children: a10("Some interface text is translated automatically and may read awkwardly.") }), (0, n.jsx)("li", { children: a10("Read-aloud depends on the voices installed on your device.") }), (0, n.jsx)("li", { children: a10("Keystone does not produce sign language video.") }), (0, n.jsx)("li", { children: a10("Websites we link to are run by others and may not meet the same standard.") })] })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: a10("Tell us about a barrier") }), (0, n.jsx)("p", { children: a10("If something in Keystone is hard to use, please tell us what happened and what device or assistive technology you use. We aim to reply within 5 business days.") }), (0, n.jsx)(tY, {})] })] });
  }
  let tV = [{ lang: "es", native: "Necesito un intérprete de español, por favor.", english: "I need a Spanish interpreter, please." }, { lang: "zh-CN", native: "我需要一名普通话口译员。", english: "I need a Mandarin Chinese interpreter." }, { lang: "vi", native: "Tôi cần một thông dịch viên tiếng Việt.", english: "I need a Vietnamese interpreter." }, { lang: "ar", native: "أحتاج إلى مترجم فوري للغة العربية.", english: "I need an Arabic interpreter.", rtl: true }, { lang: "fr", native: "J’ai besoin d’un interprète en français.", english: "I need a French interpreter." }, { lang: "ko", native: "한국어 통역사가 필요합니다.", english: "I need a Korean interpreter." }, { lang: "fil", native: "Kailangan ko ng interpreter sa Tagalog.", english: "I need a Tagalog interpreter." }, { lang: "ru", native: "Мне нужен переводчик с русского языка.", english: "I need a Russian interpreter." }, { lang: "ht", native: "Mwen bezwen yon entèprèt kreyòl ayisyen.", english: "I need a Haitian Creole interpreter." }, { lang: "pt", native: "Preciso de um intérprete de português.", english: "I need a Portuguese interpreter." }, { lang: "hi", native: "मुझे हिंदी दुभाषिए की ज़रूरत है।", english: "I need a Hindi interpreter." }, { lang: "ur", native: "مجھے اردو کے ترجمان کی ضرورت ہے۔", english: "I need an Urdu interpreter.", rtl: true }, { lang: "bn", native: "আমার একজন বাংলা দোভাষী প্রয়োজন।", english: "I need a Bengali interpreter." }, { lang: "ja", native: "日本語の通訳者が必要です。", english: "I need a Japanese interpreter." }, { lang: "en", native: "I am Deaf. I need an ASL interpreter.", english: "American Sign Language" }];
  function tZ() {
    let { t: e10 } = v();
    return (0, n.jsxs)(tO, { eyebrow: e10("Nondiscrimination and language help"), title: e10("You have the right to a free interpreter"), summary: e10("Keystone does not discriminate on the basis of race, color, national origin, language, sex, age, or disability."), children: [(0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Your rights at the hospital or clinic") }), (0, n.jsx)("p", { children: e10("Under federal law, including Section 1557 of the Affordable Care Act and Title VI of the Civil Rights Act, hospitals, clinics, and health plans that receive federal funding, including Medicare and Medicaid, must give you a qualified interpreter and translated documents free of charge when you need them.") }), (0, n.jsx)("p", { children: e10("You should not have to bring a family member, friend, or child to interpret. People who are Deaf or hard of hearing have the right to a qualified sign language interpreter under the Americans with Disabilities Act.") })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Show this to the front desk") }), (0, n.jsx)("p", { children: e10("Point to your language. Each card asks for a free interpreter.") }), (0, n.jsx)("div", { className: "interpreter-cards", children: tV.map((e11) => (0, n.jsxs)("div", { className: "interpreter-card", children: [(0, n.jsx)("strong", { lang: e11.lang, dir: e11.rtl ? "rtl" : "ltr", translate: "no", children: e11.native }), (0, n.jsx)("small", { lang: "en", translate: "no", children: e11.english })] }, e11.lang + e11.english)) })] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("Language help in Keystone") }), (0, n.jsx)("p", { children: e10("Keystone is free to use in 15 languages and translates medical instructions into each of them. Translations may contain mistakes, so check important details with your care team.") })] }), (0, n.jsxs)("section", { className: "feedback-section", id: "language-feedback", children: [(0, n.jsx)("h2", { children: e10("Tell us how it went") }), (0, n.jsx)("p", { children: e10("Did you get the language help you needed? Your feedback helps us improve Keystone and see where people are not getting interpreters. To make an official complaint, use the steps below.") }), (0, n.jsx)(tR, {})] }), (0, n.jsxs)("section", { children: [(0, n.jsx)("h2", { children: e10("If you were denied language help") }), (0, n.jsx)("p", { children: e10("You can file a civil rights complaint with the U.S. Department of Health and Human Services, Office for Civil Rights. Complaints can be filed online, by mail, or by phone, and you can ask for help in your language.") }), (0, n.jsxs)("ul", { className: "contact-list", children: [(0, n.jsx)("li", { children: (0, n.jsx)(tL, { href: "https://www.hhs.gov/ocr/complaints/index.html", children: e10("File a complaint with HHS OCR") }) }), (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: e10("Phone") }), " ", (0, n.jsx)("a", { href: "tel:18003681019", children: "1-800-368-1019" })] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: "TDD" }), " ", (0, n.jsx)("a", { href: "tel:18005377697", children: "1-800-537-7697" })] })] }), (0, n.jsx)("p", { children: e10("To report a problem with Keystone itself, contact us:") }), (0, n.jsx)(tY, {})] })] });
  }
  let t_ = [{ lang: "en", text: "Welcome to Keystone" }, { lang: "es", text: "Le damos la bienvenida a Keystone" }, { lang: "zh-CN", text: "欢迎使用 Keystone" }, { lang: "vi", text: "Chào mừng bạn đến với Keystone" }, { lang: "ar", text: "مرحبًا بك في Keystone", dir: "rtl" }, { lang: "fr", text: "Bienvenue sur Keystone" }, { lang: "ko", text: "Keystone에 오신 것을 환영합니다" }, { lang: "fil", text: "Maligayang pagdating sa Keystone" }, { lang: "ru", text: "Добро пожаловать в Keystone" }, { lang: "ht", text: "Byenveni nan Keystone" }, { lang: "pt", text: "Boas-vindas ao Keystone" }, { lang: "hi", text: "Keystone में आपका स्वागत है" }, { lang: "ur", text: "Keystone میں خوش آمدید", dir: "rtl" }, { lang: "bn", text: "Keystone-এ স্বাগতম" }, { lang: "ja", text: "Keystone へようこそ" }];
  function tQ() {
    let { t: e10 } = v(), [t10, a10] = (0, s.useState)(0), [i2, r2] = (0, s.useState)(false), [o2, l2] = (0, s.useState)(false);
    (0, s.useEffect)(() => {
      let e11 = window.matchMedia("(prefers-reduced-motion: reduce)"), t11 = () => l2(e11.matches);
      return t11(), e11.addEventListener("change", t11), () => e11.removeEventListener("change", t11);
    }, []);
    let c2 = !i2 && !o2;
    (0, s.useEffect)(() => {
      if (!c2) return;
      let e11 = window.setInterval(() => a10((e12) => (e12 + 1) % t_.length), 2200);
      return () => window.clearInterval(e11);
    }, [c2]);
    let d2 = t_[t10];
    return (0, n.jsxs)("div", { className: "welcome-greeting", children: [(0, n.jsx)("h2", { className: "sr-only", children: e10("Welcome to Keystone") }), (0, n.jsx)("div", { className: "welcome-greeting-stage", "aria-hidden": "true", children: o2 ? (0, n.jsx)("span", { className: "welcome-word is-still", children: e10("Welcome to Keystone") }) : (0, n.jsx)("span", { className: `welcome-word${i2 ? " is-still" : ""}`, dir: d2.dir, lang: d2.lang, children: d2.text }, t10) }), !o2 && (0, n.jsx)("button", { "aria-label": e10(i2 ? "Play animation" : "Pause animation"), "aria-pressed": i2, className: "welcome-greeting-toggle", onClick: () => r2((e11) => !e11), type: "button", children: (0, n.jsx)("svg", { "aria-hidden": "true", height: "9", viewBox: "0 0 12 12", width: "9", children: i2 ? (0, n.jsx)("path", { d: "M3 1.5v9l7.5-4.5z", fill: "currentColor" }) : (0, n.jsx)("path", { d: "M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z", fill: "currentColor" }) }) })] });
  }
  let tJ = ["Understanding medical instructions", "Finding affordable healthcare", "Getting health insurance", "Understanding or lowering medical bills", "Saving money on prescription medicines", "Helping a family member"], tX = ["Yes", "No", "I’m not sure", "Prefer not to say"], t0 = 0;
  function t1(e10) {
    let { largeText: t10, onLargeText: a10, onLanguage: r2, onComplete: o2, openLegal: l2 } = e10, { t: c2, language: d2, dir: h2 } = v(), u2 = k(), [p2, m2] = (0, s.useState)(t0), g2 = (e11) => {
      t0 = e11, m2(e11);
    }, [y2, x2] = (0, s.useState)(""), [f2, b2] = (0, s.useState)([]), [j2, w2] = (0, s.useState)([]), [N2, C2] = (0, s.useState)(null), [S2, M2] = (0, s.useState)(0), A2 = y2.trim().toLowerCase(), T2 = i.filter((e11) => `${e11.native} ${e11.english} ${u2(e11.code)} ${e11.code}`.toLowerCase().includes(A2));
    return (0, n.jsxs)("div", { className: "onboarding-shell", dir: h2, children: [(0, n.jsx)("header", { className: "onboarding-header", children: (0, n.jsx)(el, { tagline: c2("Healthcare that puts people first.") }) }), (0, n.jsxs)("main", { className: "onboarding-main", id: "main-content", tabIndex: -1, children: [0 === p2 && (0, n.jsxs)("section", { className: "onboarding-card welcome-step", children: [(0, n.jsxs)("div", { className: "onboarding-illustration", "aria-hidden": "true", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "heart", size: 30 }) }), (0, n.jsx)("i", {}), (0, n.jsx)("b", {})] }), (0, n.jsx)(tQ, {}), (0, n.jsx)("h1", { children: c2("Healthcare that puts people first.") }), (0, n.jsx)("h2", { children: c2("Understand your care. Find your options. Feel empowered.") }), (0, n.jsxs)("button", { className: "primary-action", onClick: () => g2(1), type: "button", children: [c2("Get Started"), " ", (0, n.jsx)(eo, { name: "arrow", size: 18 })] })] }), 1 === p2 && (0, n.jsxs)("section", { className: "onboarding-card language-step", children: [(0, n.jsx)("p", { className: "step-label", children: c2("Language") }), (0, n.jsx)("h1", { children: c2("What language would you like to use?") }), (0, n.jsx)("h2", { children: c2("You can change this at any time.") }), (0, n.jsxs)("div", { className: "language-search", children: [(0, n.jsx)(eo, { name: "globe" }), (0, n.jsx)("input", { "aria-label": c2("Search languages"), placeholder: c2("Search languages"), value: y2, onChange: (e11) => x2(e11.target.value) })] }), (0, n.jsx)("div", { className: "language-grid", role: "radiogroup", "aria-label": c2("Language"), children: T2.map((e11) => (0, n.jsxs)("button", { "aria-checked": d2 === e11.code, className: d2 === e11.code ? "selected" : "", lang: e11.bcp47, onClick: () => r2(e11.code), role: "radio", type: "button", children: [(0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: e11.native }), u2(e11.code) !== e11.native && (0, n.jsx)("small", { children: u2(e11.code) })] }), d2 === e11.code && (0, n.jsx)(eo, { name: "check", size: 17 })] }, e11.code)) }), (0, n.jsxs)("div", { className: "text-size-choice", role: "radiogroup", "aria-labelledby": "text-size-label", children: [(0, n.jsx)("span", { id: "text-size-label", children: c2("Text size") }), (0, n.jsxs)("button", { "aria-checked": !t10, className: t10 ? "" : "selected", onClick: () => a10(false), role: "radio", type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", className: "text-size-sample", children: "A" }), c2("Standard")] }), (0, n.jsxs)("button", { "aria-checked": t10, className: t10 ? "selected" : "", onClick: () => a10(true), role: "radio", type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", className: "text-size-sample large", children: "A" }), c2("Larger")] })] }), (0, n.jsxs)("div", { className: "onboarding-controls", children: [(0, n.jsxs)("button", { className: "plain-back", onClick: () => g2(0), type: "button", children: [(0, n.jsx)(eo, { name: "arrow" }), " ", c2("Back")] }), (0, n.jsxs)("button", { className: "primary-action", onClick: () => g2(2), type: "button", children: [c2("Continue"), " ", (0, n.jsx)(eo, { name: "arrow" })] })] })] }), 2 === p2 && (0, n.jsxs)("section", { className: "onboarding-card privacy-step", children: [(0, n.jsx)("p", { className: "step-label", children: c2("Privacy") }), (0, n.jsx)("h1", { children: c2("Your information stays on this device") }), (0, n.jsx)("h2", { children: c2("Keystone works without an account. Here is what that means for you.") }), (0, n.jsxs)("ul", { className: "privacy-points", children: [(0, n.jsxs)("li", { children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "lock", size: 19 }) }), c2("Your settings and answers are saved only in this browser. You can delete them at any time in Settings.")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "translate", size: 19 }) }), c2("Text you choose to translate is translated on your device and is not sent to us.")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "insurance", size: 19 }) }), c2("We do not use ads, tracking cookies, or analytics, and we never sell your information.")] }), (0, n.jsxs)("li", { children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "globe", size: 19 }) }), c2("Keystone is here to help people in the United States, so the phone numbers, programs and laws you'll find here are for the U.S.")] })] }), (0, n.jsx)("p", { className: "terms-line", children: c2("By continuing, you agree to the Terms of Use and acknowledge the Privacy Policy.") }), (0, n.jsxs)("div", { className: "legal-links", children: [(0, n.jsxs)("button", { onClick: () => l2("terms"), type: "button", children: [(0, n.jsx)(eo, { name: "scale", size: 16 }), " ", c2("Terms of Use")] }), (0, n.jsxs)("button", { onClick: () => l2("privacy"), type: "button", children: [(0, n.jsx)(eo, { name: "lock", size: 16 }), " ", c2("Privacy Policy")] })] }), (0, n.jsxs)("div", { className: "onboarding-controls", children: [(0, n.jsxs)("button", { className: "plain-back", onClick: () => g2(1), type: "button", children: [(0, n.jsx)(eo, { name: "arrow" }), " ", c2("Back")] }), (0, n.jsxs)("button", { className: "primary-action", onClick: () => g2(3), type: "button", children: [c2("Agree and continue"), " ", (0, n.jsx)(eo, { name: "arrow" })] })] })] }), 3 === p2 && (0, n.jsxs)("section", { className: "onboarding-card questionnaire-step", children: [0 === S2 && (0, n.jsxs)("div", { className: "survey-welcome", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "heart", size: 20 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: c2("Let’s make this feel personal") }), (0, n.jsx)("small", { children: c2("Three quick questions help us put the most useful support first. Your answers stay on this device.") })] })] }), (0, n.jsxs)("div", { className: `question-progress progress-${S2 + 1}`, children: [(0, n.jsxs)("span", { children: [c2("Question"), " ", S2 + 1, " ", c2("of"), " 3"] }), (0, n.jsx)("i", { children: (0, n.jsx)("b", {}) }), (0, n.jsx)("small", { children: c2("About a minute") })] }), 0 === S2 && (0, n.jsxs)("fieldset", { children: [(0, n.jsxs)("legend", { children: [(0, n.jsx)("h1", { children: c2("What would you like help with today?") }), (0, n.jsx)("h2", { children: c2("Choose all that apply. You can skip any question.") })] }), (0, n.jsx)("div", { className: "answer-list multi", children: tJ.map((e11, t11) => (0, n.jsxs)("button", { "aria-pressed": f2.includes(t11), className: f2.includes(t11) ? "selected" : "", onClick: () => b2(f2.includes(t11) ? f2.filter((e12) => e12 !== t11) : [...f2, t11]), type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: f2.includes(t11) && (0, n.jsx)(eo, { name: "check", size: 15 }) }), c2(e11)] }, e11)) })] }), 1 === S2 && (0, n.jsxs)("fieldset", { children: [(0, n.jsxs)("legend", { children: [(0, n.jsx)("h1", { children: c2("Do you currently have health insurance?") }), (0, n.jsx)("h2", { children: c2("Choose one. You can skip this question.") })] }), (0, n.jsx)("div", { className: "answer-list", role: "radiogroup", children: tX.map((e11, t11) => (0, n.jsxs)("button", { "aria-checked": N2 === t11, className: N2 === t11 ? "selected" : "", onClick: () => C2(N2 === t11 ? null : t11), role: "radio", type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true" }), c2(e11)] }, e11)) })] }), 2 === S2 && (0, n.jsxs)("fieldset", { children: [(0, n.jsxs)("legend", { children: [(0, n.jsx)("h1", { children: c2("What would you most like help with first?") }), (0, n.jsx)("h2", { children: c2("Choose all that apply. You can skip any question.") })] }), (0, n.jsx)("div", { className: "answer-list multi", children: (f2.length ? f2 : [0, 1, 3]).map((e11) => (0, n.jsxs)("button", { "aria-pressed": j2.includes(e11), className: j2.includes(e11) ? "selected" : "", onClick: () => w2(j2.includes(e11) ? j2.filter((t11) => t11 !== e11) : [...j2, e11]), type: "button", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: j2.includes(e11) && (0, n.jsx)(eo, { name: "check", size: 15 }) }), (0, n.jsx)("strong", { children: c2(tJ[e11]) })] }, e11)) })] }), (0, n.jsxs)("div", { className: "onboarding-controls", children: [(0, n.jsxs)("button", { className: "plain-back", onClick: () => 0 === S2 ? g2(2) : M2(S2 - 1), type: "button", children: [(0, n.jsx)(eo, { name: "arrow" }), " ", c2("Back")] }), S2 < 2 ? (0, n.jsxs)("button", { className: "primary-action", onClick: () => M2(S2 + 1), type: "button", children: [c2("Continue"), " ", (0, n.jsx)(eo, { name: "arrow" })] }) : (0, n.jsxs)("button", { className: "primary-action", onClick: () => {
      let e11;
      t0 = 0, o2(0 === (e11 = j2[0] ?? f2[0] ?? 0) || 5 === e11 ? "translate" : 1 === e11 ? "care" : 4 === e11 ? "prescriptions" : "financial", { needs: f2, coverage: N2, first: j2 });
    }, type: "button", children: [c2("Go to my home"), " ", (0, n.jsx)(eo, { name: "arrow" })] })] })] })] }), (0, n.jsxs)("footer", { className: "onboarding-footer", children: [(0, n.jsx)(el, { compact: true }), (0, n.jsx)("span", { children: c2("Healthcare that puts people first.") })] })] });
  }
  let t2 = (e10) => String(e10).padStart(2, "0");
  function t4(e10) {
    return e10.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  function t6(e10) {
    if (new TextEncoder().encode(e10).length <= 75) return e10;
    let t10 = [], a10 = "", n2 = 0;
    for (let s2 of e10) {
      let e11 = new TextEncoder().encode(s2).length;
      n2 + e11 > (t10.length ? 74 : 75) && (t10.push(a10), a10 = "", n2 = 0), a10 += s2, n2 += e11;
    }
    return t10.push(a10), t10.join("\r\n ");
  }
  let t8 = (e10) => `${e10.getFullYear()}${t2(e10.getMonth() + 1)}${t2(e10.getDate())}`, t5 = /(1-\d{3}-\d{3}-\d{4}|1-\d{3}-[A-Z]{3,}(?:-[A-Z]+)?|\b(?:988|211|911|711)\b)/g, t3 = { A: "2", B: "2", C: "2", D: "3", E: "3", F: "3", G: "4", H: "4", I: "4", J: "5", K: "5", L: "5", M: "6", N: "6", O: "6", P: "7", Q: "7", R: "7", S: "7", T: "8", U: "8", V: "8", W: "9", X: "9", Y: "9", Z: "9" };
  function t7(e10) {
    let { text: t10 } = e10, a10 = t10.split(t5);
    return 1 === a10.length ? (0, n.jsx)(n.Fragment, { children: t10 }) : (0, n.jsx)(n.Fragment, { children: a10.map((e11, t11) => {
      let a11;
      return t11 % 2 == 1 ? (0, n.jsx)("a", { className: "phone-link", dir: "ltr", href: `tel:${(a11 = e11.replace(/[A-Z]/g, (e12) => t3[e12] ?? "").replace(/\D/g, "")).length <= 3 ? a11 : `+${a11.slice(0, 11)}`}`, children: e11 }, t11) : (0, n.jsx)(s.Fragment, { children: e11 }, t11);
    }) });
  }
  let t9 = { coverage: { page: "coverage", label: "Health Insurance", back: "All insurance guides" }, costs: { page: "financial", label: "Paying for Care", back: "All ways to pay for care" }, medicines: { page: "prescriptions", label: "Prescription Savings", back: "All medicine savings guides" } }, ae = { label: "HealthCare.gov call center (Medicaid, CHIP and Marketplace)", phone: "1-800-318-2596", tel: "+18003182596", note: "Open 24 hours a day. Interpreters available. TTY: 1-855-889-4325." }, at = { label: "SHIP: free, unbiased Medicare counseling", phone: "1-877-839-2675", tel: "+18778392675", note: "Connects you to your state’s program. Counselors do not sell insurance." }, aa = { label: "Social Security", phone: "1-800-772-1213", tel: "+18007721213", note: "Monday to Friday, 8 a.m. to 7 p.m. local time. TTY: 1-800-325-0778." }, an = { label: "1-800-MEDICARE", phone: "1-800-633-4227", tel: "+18006334227", note: "Open 24 hours a day. TTY: 1-877-486-2048." }, as = { label: "No Surprises Help Desk (CMS)", phone: "1-800-985-3059", tel: "+18009853059", note: "Help with medical bill rights and complaints, in more than 350 languages." }, ai = [{ id: "medicaid", category: "coverage", icon: "insurance", title: "Apply for Medicaid", summary: "Free or low-cost health coverage for people with low income. Your state runs the program and decides who qualifies.", forWho: ["Adults and families with low income", "Pregnant people", "People with disabilities", "Older adults with limited income and savings"], steps: [{ title: "Check your state’s rules", detail: "Go to Medicaid.gov and choose your state. Income limits and programs are different in every state." }, { title: "Gather your information", detail: "Use the list below as a guide. You can still apply if you are missing something; the state will tell you what else it needs." }, { title: "Apply any day of the year", detail: "Apply online on your state’s website or HealthCare.gov, by phone, by mail, or in person at your state or county office. There is no deadline." }, { title: "Answer every letter quickly", detail: "Your state may ask for proof, like pay stubs. Send it before the date on the letter so your application is not closed." }, { title: "Get your decision and choose a plan", detail: "You will get a letter saying whether you qualify. In many states you then pick a health plan. Keep your Medicaid card and member number." }, { title: "Renew on time", detail: "Keep your address and phone number up to date so you get renewal forms. Starting in 2027, many adults must renew every 6 months." }], prepare: ["Names and birth dates for everyone applying", "Social Security numbers, if you have them", "Proof of income, such as recent pay stubs", "Immigration documents, if the application asks for them", "Current insurance information, if you have coverage"], goodToKnow: ["Starting January 1, 2027, many adults ages 19 to 64 who get Medicaid through their state’s expansion must show 80 hours a month of work, volunteering, school or job training, unless they qualify for an exemption. Ask your state what applies to you.", "Starting in January 2027, Medicaid can pay old bills from only 1 or 2 months before you apply, instead of 3. Apply as soon as you can.", "Since October 1, 2026, fewer immigrants qualify for full Medicaid. Emergency Medicaid is still available, and some states have their own programs.", "Applying is free. Never pay anyone to apply for you."], contacts: [ae], links: [{ label: "Find your state Medicaid office", href: "https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip" }, { label: "Apply through HealthCare.gov", href: "https://www.healthcare.gov/medicaid-chip/getting-medicaid-chip/" }], related: ["chip", "emergency-medicaid", "free-enrollment-help"] }, { id: "chip", category: "coverage", icon: "heart", title: "Get coverage for children (CHIP)", summary: "Free or low-cost health insurance for children and teens up to age 19. Some states also cover pregnant people.", forWho: ["Children and teens under 19", "Families who earn too much for Medicaid but cannot afford private insurance", "Pregnant people, in some states"], steps: [{ title: "Call or go online", detail: "Call 1-877-KIDS-NOW (1-877-543-7669) to talk with an enrollment specialist, or visit InsureKidsNow.gov and choose your state." }, { title: "Gather your information", detail: "Have your children’s birth dates, your household income, and Social Security numbers if you have them." }, { title: "Apply any day of the year", detail: "Enrollment is open all year. One application checks your children for both Medicaid and CHIP." }, { title: "Send any proof the state asks for", detail: "Answer letters by the date shown so your application keeps moving." }, { title: "Find a doctor and a dentist", detail: "Once approved, choose a doctor. The Dentist Locator on InsureKidsNow.gov finds dentists who take Medicaid and CHIP." }], prepare: ["Children’s birth dates", "Proof of household income", "Social Security numbers, if you have them", "Current insurance information, if any"], goodToKnow: ["Coverage includes check-ups, vaccines, doctor and dentist visits, hospital care, mental health care and prescriptions.", "Your children may qualify now even if they were turned down before.", "Some states charge a small monthly premium. Many families pay nothing."], contacts: [{ label: "Insure Kids Now", phone: "1-877-543-7669", tel: "+18775437669", note: "Also called 1-877-KIDS-NOW. Connects you to your state’s program." }], links: [{ label: "Go to InsureKidsNow.gov", href: "https://www.insurekidsnow.gov/" }], related: ["medicaid", "dental-care", "free-enrollment-help"] }, { id: "marketplace", category: "coverage", icon: "document", title: "Buy a plan on HealthCare.gov", summary: "If you cannot get insurance through a job, Medicaid or Medicare, you can buy a plan on the Health Insurance Marketplace. Many people get tax credits that lower the monthly cost.", forWho: ["People without job-based insurance", "Self-employed and gig workers", "Families who earn too much for Medicaid"], steps: [{ title: "Know the dates", detail: "In most states, Open Enrollment runs November 1 to January 15. Pick a plan by December 15 for coverage that starts January 1. Some states that run their own websites have different deadlines." }, { title: "Start at HealthCare.gov", detail: "Enter your ZIP code. If your state has its own website, HealthCare.gov will send you there." }, { title: "Fill out one application for your household", detail: "Include everyone in your tax household and your best estimate of next year’s income. The application also tells you if you qualify for Medicaid or CHIP." }, { title: "See your savings", detail: "A premium tax credit lowers your monthly payment. If your income is lower, Silver plans may also lower your deductible and copays." }, { title: "Compare plans carefully", detail: "Look at the monthly premium, the deductible, the most you could pay in a year, and whether your doctors and medicines are covered." }, { title: "Enroll and pay your first premium", detail: "Your coverage does not start until you pay the first month." }, { title: "Report changes during the year", detail: "If your income or household changes, update your application so your tax credit stays correct." }], prepare: ["Social Security numbers or immigration documents", "Pay stubs, W-2 forms or other income information", "Information about any job-based insurance you can get", "A list of your doctors and medicines"], goodToKnow: ["Missed Open Enrollment? Losing other coverage, moving, getting married or having a baby usually lets you enroll within 60 days.", "Extra tax credits that were available from 2021 to 2025 have ended, so many monthly prices went up. Compare plans again every year.", "Some lawfully present immigrants can no longer get tax credits for Marketplace plans. A free local helper can check what applies to you.", "Use only HealthCare.gov or your state’s official website. Some websites sell plans that are not full health insurance."], contacts: [ae], links: [{ label: "Go to HealthCare.gov", href: "https://www.healthcare.gov/" }, { label: "Find free local help", href: "https://localhelp.healthcare.gov/" }], related: ["lost-coverage", "free-enrollment-help", "medicaid"] }, { id: "lost-coverage", category: "coverage", icon: "warning", title: "Lost your health insurance?", summary: "Losing a job, turning 26, moving or losing Medicaid does not have to leave you uninsured. You have options, but the deadlines are short.", forWho: ["People who lost job-based insurance", "Young adults turning 26 on a parent’s plan", "People who lost Medicaid or CHIP"], steps: [{ title: "Write down the date your coverage ends", detail: "Most options give you 60 days from that date, so start right away." }, { title: "Check Medicaid if your income dropped", detail: "You can apply for Medicaid any day of the year. It may cost little or nothing." }, { title: "Look at Marketplace plans", detail: "Losing coverage opens a Special Enrollment Period. On HealthCare.gov you usually have 60 days before or after the loss to pick a plan." }, { title: "Compare with COBRA", detail: "If you lost a job, you may be able to keep the same plan through COBRA, but you usually pay the full price. You have at least 60 days to decide." }, { title: "Turning 65 or have Medicare questions?", detail: "See the Medicare guide. Special rules apply when job coverage ends." }, { title: "Choose before your deadline", detail: "Keep the letter or notice that shows when your old coverage ended. You may need it as proof." }], prepare: ["A letter or notice showing when your coverage ended", "Recent income information", "The COBRA notice from your employer, if you got one"], goodToKnow: ["Young adults can usually stay on a parent’s plan until age 26.", "If you lose Medicaid, you can still apply again if your situation changes."], contacts: [ae, { label: "U.S. Department of Labor (COBRA questions)", phone: "1-866-444-3272", tel: "+18664443272" }], links: [{ label: "Special Enrollment Periods", href: "https://www.healthcare.gov/coverage-outside-open-enrollment/special-enrollment-period/" }, { label: "About COBRA (Department of Labor)", href: "https://www.dol.gov/general/topic/health-plans/cobra" }], related: ["marketplace", "medicaid", "medicare"] }, { id: "medicare", category: "coverage", icon: "person", title: "Sign up for Medicare", summary: "Federal health insurance for people 65 and older, and for some younger people with disabilities or kidney failure.", forWho: ["People turning 65", "People who have received disability benefits for 24 months", "People with end-stage kidney disease or ALS"], steps: [{ title: "Check whether you are signed up automatically", detail: "If you already get Social Security benefits at least 4 months before you turn 65, you are enrolled in Part A and Part B automatically. Your card arrives by mail." }, { title: "Know your 7-month window", detail: "Your Initial Enrollment Period starts 3 months before the month you turn 65 and ends 3 months after it. Signing up late can mean a penalty that lasts for life." }, { title: "Apply through Social Security", detail: "Apply online at SSA.gov, call Social Security, or make an appointment at a local office." }, { title: "Choose how you get your coverage", detail: "Pick Original Medicare (Parts A and B) with a drug plan, or a Medicare Advantage plan. Compare plans on Medicare.gov." }, { title: "Add drug coverage when you first can", detail: "Join a Part D drug plan or an Advantage plan with drug coverage when you first get Medicare to avoid a late penalty." }, { title: "Review your plan every fall", detail: "Each year from October 15 to December 7 you can switch plans for the next year." }], prepare: ["Social Security number", "Birth certificate or other proof of age", "Information about any job-based insurance you or your spouse have"], goodToKnow: ["Still working with insurance from your job? You may be able to wait to sign up without a penalty. Check before you decide.", "Missed your window? You can sign up from January 1 to March 31, but a penalty may apply.", "In 2027, the most you will pay for covered Part D drugs in the year is $2,400.", "Limited income? See the guides for Medicare Savings Programs and Extra Help."], contacts: [aa, an, at], links: [{ label: "Sign up on SSA.gov", href: "https://www.ssa.gov/medicare/sign-up" }, { label: "Compare plans on Medicare.gov", href: "https://www.medicare.gov/plan-compare/" }], related: ["medicare-savings", "extra-help", "free-enrollment-help"] }, { id: "medicare-savings", category: "coverage", icon: "insurance", title: "Get help paying Medicare costs", summary: "If you have Medicare and limited income and savings, a Medicare Savings Program from your state can pay your Part B premium and sometimes your deductibles and copays.", forWho: ["People with Medicare who have limited income and savings"], steps: [{ title: "Check whether you might qualify", detail: "Limits are different in each state. Ask your state Medicaid office or a SHIP counselor. Apply even if you think you are a little over, because some income and savings do not count." }, { title: "Gather your documents", detail: "Use the list below as a guide." }, { title: "Apply through your state Medicaid office", detail: "Apply online, by phone or in person. You can apply for Extra Help with drug costs at the same time." }, { title: "Watch for your decision letter", detail: "If you qualify, your Part B premium will stop being taken from your Social Security check. This can take a few months." }], prepare: ["Your Medicare card", "Your Social Security benefit letter or pension statements", "Recent bank statements"], goodToKnow: ["If you qualify for a Medicare Savings Program, you also get Extra Help with drug costs automatically."], contacts: [at, an], links: [{ label: "Medicare Savings Programs on Medicare.gov", href: "https://www.medicare.gov/basics/costs/help/medicare-savings-programs" }, { label: "Find your state Medicaid office", href: "https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip" }], related: ["extra-help", "medicare", "free-enrollment-help"] }, { id: "emergency-medicaid", category: "coverage", icon: "phone", title: "Emergency Medicaid", summary: "If you meet your state’s Medicaid rules except for immigration status, Emergency Medicaid can pay for treatment of a medical emergency, including labor and delivery.", forWho: ["People who cannot get full Medicaid because of their immigration status", "Who live in the state and meet its income rules", "Who need or recently got emergency care"], steps: [{ title: "Get emergency care first", detail: "Call 911 or go to the nearest emergency room. Hospitals with emergency rooms must check and stabilize anyone with an emergency, even if they cannot pay." }, { title: "Ask for a financial counselor", detail: "Ask the hospital for help applying for Emergency Medicaid. Many hospitals help you apply while you are there." }, { title: "Apply as soon as you can", detail: "Apply at the hospital or with your state Medicaid office. Starting in 2027, coverage can only go back 1 or 2 months before you apply." }, { title: "Fill out the application", detail: "In most states you do not need a Social Security number for Emergency Medicaid. You may need proof of income and that you live in the state." }, { title: "Pregnant? Ask about prenatal care", detail: "Many states have programs that cover check-ups during pregnancy. Ask your state or a community health center." }, { title: "Keep copies and watch for letters", detail: "Answer any request for information by the date on the letter." }], prepare: ["Hospital name and dates of care", "Proof of income, if you have it", "Proof you live in the state, such as a lease or utility bill"], goodToKnow: ["Emergency Medicaid only pays for the emergency, not ongoing care.", "For bills it does not cover, also apply for the hospital’s financial assistance.", "If you are worried about how applying could affect an immigration case, talk with a nonprofit immigration legal service first."], links: [{ label: "Find your state Medicaid office", href: "https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip" }, { label: "Find free or low-cost immigration legal help", href: "https://www.immigrationadvocates.org/legaldirectory/" }], related: ["hospital-financial-assistance", "health-centers", "free-clinics"] }, { id: "va-health-care", category: "coverage", icon: "scale", title: "VA health care for veterans", summary: "Veterans may qualify for health care through the U.S. Department of Veterans Affairs.", forWho: ["People who served in the active military, naval or air service", "Who did not receive a dishonorable discharge"], steps: [{ title: "Check your eligibility", detail: "Read the eligibility page on VA.gov or call the VA for help." }, { title: "Gather your documents", detail: "Use the list below as a guide." }, { title: "Fill out the application", detail: "Complete VA Form 10-10EZ online at VA.gov, by phone, by mail, or in person at a VA medical center." }, { title: "Wait for your decision", detail: "Most decisions take less than a week. If you have not heard back after a week, call instead of applying again." }, { title: "Schedule your first visit", detail: "Once enrolled, choose a VA provider and make your first appointment." }], prepare: ["Discharge papers (DD214 or equivalent)", "Your most recent tax return", "Information about other health insurance"], goodToKnow: ["VA health care counts as health coverage."], contacts: [{ label: "VA health benefits hotline", phone: "1-877-222-8387", tel: "+18772228387", note: "Monday to Friday, 8 a.m. to 8 p.m. Eastern. TTY: 711." }], links: [{ label: "How to apply on VA.gov", href: "https://www.va.gov/health-care/how-to-apply/" }], related: ["marketplace", "medicare", "free-enrollment-help"] }, { id: "free-enrollment-help", category: "coverage", icon: "headphones", title: "Get free help applying", summary: "Trained helpers can walk you through applications for free, in person or by phone, and often in your language.", forWho: ["Anyone applying for Medicaid, CHIP, Marketplace plans or Medicare"], steps: [{ title: "Medicaid, CHIP or Marketplace plans", detail: "Go to localhelp.healthcare.gov, enter your ZIP code, and choose a free assister or navigator." }, { title: "Medicare", detail: "Call SHIP for free, unbiased help from a trained Medicare counselor." }, { title: "Ask a community health center", detail: "Many health centers have staff who help patients apply for coverage." }, { title: "Call 211", detail: "A free, confidential line that connects you to local help. Interpreters are available." }, { title: "Ask for an interpreter", detail: "Free language help is available on official phone lines. Say the name of your language." }, { title: "Protect yourself", detail: "Real helpers never charge to help you apply and never need your passwords. Hang up on calls you did not expect that pressure you to choose a plan." }], goodToKnow: ["Assisters and navigators are free. Insurance agents and brokers can also help, but they are paid by insurance companies."], contacts: [ae, at], links: [{ label: "Find local help", href: "https://localhelp.healthcare.gov/" }, { label: "Find your SHIP", href: "https://www.shiphelp.org/" }], related: ["medicaid", "marketplace", "medicare"] }, { id: "hospital-financial-assistance", category: "costs", icon: "heart", title: "Ask a hospital to lower or forgive a bill", summary: "Nonprofit hospitals must have a financial assistance program, sometimes called charity care. It can reduce or erase bills for people who qualify.", forWho: ["People with or without insurance", "People who received a hospital bill they cannot afford"], steps: [{ title: "Get the financial assistance policy", detail: "Nonprofit hospitals must post their policy, application and a plain-language summary on their website, and give paper copies for free." }, { title: "Check the income limits", detail: "The policy explains who gets free or discounted care. If you are not sure you qualify, apply anyway." }, { title: "Call the billing office", detail: "Say you are applying for financial assistance and ask them to hold the bill and pause collections while they review it." }, { title: "Fill out the application", detail: "Include proof of income and household size, and anything else the form asks for." }, { title: "Apply in time", detail: "Nonprofit hospitals must accept applications for at least 240 days after your first bill. Sooner is better." }, { title: "Follow up and keep copies", detail: "If something is missing, the hospital must tell you what. If you are approved, ask for a refund of anything you overpaid." }], prepare: ["Hospital bill or account number", "Recent income information", "Household size", "Insurance statement or denial, if you have one"], goodToKnow: ["You can ask for help even if the bill is overdue or already in collections.", "Ask for an interest-free payment plan for any amount left.", "Approval is not guaranteed, and for-profit hospitals may have different rules."], links: [{ label: "Read the official CMS guide", href: "https://www.cms.gov/medical-bill-rights/help/guides/financial-assistance" }], related: ["bill-review", "medical-debt", "emergency-medicaid"] }, { id: "health-centers", category: "costs", icon: "care", title: "Pay less at a community health center", summary: "Community health centers offer medical, dental and mental health care. They charge less if you earn less, and they serve you even if you cannot pay.", forWho: ["People with or without insurance", "People with low or changing income"], steps: [{ title: "Search the official directory", detail: "Enter your ZIP code or city on the HRSA website to see centers near you." }, { title: "Call the center", detail: "Ask what services they offer, whether they have an interpreter, and when they have openings." }, { title: "Ask about the sliding fee discount", detail: "Ask how much a visit costs at your income level and what proof of income to bring." }, { title: "Bring what they ask for", detail: "If you do not have insurance or identification, tell them when you call. You can usually still be seen." }, { title: "Ask about other help", detail: "Many centers also help patients apply for coverage and save on medicines." }], prepare: ["Proof of income, such as pay stubs", "Household size", "Insurance card, if you have one"], links: [{ label: "Find a health center", href: "https://findahealthcenter.hrsa.gov/" }], related: ["free-clinics", "dental-care", "mental-health-care"] }, { id: "free-clinics", category: "costs", icon: "care", title: "Find a free or charitable clinic", summary: "Free and charitable clinics give care at little or no cost, often run by volunteers. Many serve people without insurance.", forWho: ["People without insurance or with very limited coverage"], steps: [{ title: "Search for a clinic", detail: "Use the National Association of Free & Charitable Clinics directory." }, { title: "Call before you go", detail: "Hours, services and who they serve are different at each clinic. Some see patients by appointment only." }, { title: "Ask what to bring", detail: "Some clinics ask for proof of income or address." }, { title: "Ask about medicines and follow-up care", detail: "Many clinics can help with low-cost medicines and referrals." }], links: [{ label: "Find a free clinic", href: "https://nafcclinics.org/find-clinic/" }], related: ["health-centers", "patient-assistance", "dental-care"] }, { id: "good-faith-estimate", category: "costs", icon: "document", title: "No insurance? Get a price estimate first", summary: "If you do not have insurance, or choose not to use it, you have the right to a written estimate before planned care. You can challenge a bill that is much higher.", forWho: ["People paying for care themselves"], steps: [{ title: "Ask for a “good faith estimate”", detail: "Ask when you schedule. If you book at least 3 business days ahead, or ask for one, the provider usually must give you a written estimate." }, { title: "Read it and keep it", detail: "Check what services are listed. Ask questions before your visit." }, { title: "Compare your bill with the estimate", detail: "Look at each provider and facility separately." }, { title: "Call the billing office first", detail: "Ask why the bill is higher than the estimate." }, { title: "Start a dispute if needed", detail: "If a provider charged at least $400 more than its estimate, you can dispute within 120 days of the bill date. There is a $25 fee, and disputing will not raise your costs." }], prepare: ["Your good faith estimate", "Your bill"], goodToKnow: ["Estimates are not required for emergency care, or if you schedule less than 3 days ahead.", "People with Medicare or Medicaid do not get these estimates."], contacts: [as], links: [{ label: "Dispute a medical bill (CMS)", href: "https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-bill" }], related: ["bill-review", "hospital-financial-assistance", "surprise-bills"] }, { id: "surprise-bills", category: "costs", icon: "warning", title: "Have insurance? Stop surprise bills", summary: "The No Surprises Act protects you from most surprise out-of-network bills for emergency care and for some care at in-network hospitals.", forWho: ["People with health insurance from a job or a Marketplace plan"], steps: [{ title: "Compare the bill with your insurance statement", detail: "Your insurer sends an “explanation of benefits” that shows what you owe." }, { title: "Check whether you are protected", detail: "For emergency care, and for out-of-network doctors you did not choose at an in-network hospital, you usually only owe your in-network share." }, { title: "Call the provider and your insurer", detail: "Tell them you believe the bill is protected by the No Surprises Act. Ask them to hold the bill while you check." }, { title: "File a complaint if it is not fixed", detail: "Call the No Surprises Help Desk or submit a complaint online." }, { title: "Appeal denied claims", detail: "If your insurer denies a claim, you have the right to appeal. Ask how." }], prepare: ["The bill", "Your explanation of benefits", "Your insurance card"], goodToKnow: ["Ground ambulance bills are not covered by these protections, but some states have their own rules."], contacts: [as], links: [{ label: "Know your medical bill rights", href: "https://www.cms.gov/medical-bill-rights" }], related: ["bill-review", "good-faith-estimate", "medical-debt"] }, { id: "bill-review", category: "costs", icon: "bill", title: "Check and lower a medical bill", summary: "Medical bills often have mistakes, and many providers will lower a bill or set up a payment plan if you ask.", forWho: ["Anyone with a medical bill they do not understand or cannot afford"], steps: [{ title: "Ask for an itemized bill", detail: "It lists every charge. You have the right to ask for it." }, { title: "Look for mistakes", detail: "Check for charges listed twice, services you did not get, and the wrong dates or names." }, { title: "Compare with your insurance statement", detail: "If you have insurance, make sure the claim was sent and paid correctly." }, { title: "Call the billing office", detail: "Ask them to fix errors. Ask about discounts for paying yourself and about financial assistance." }, { title: "Ask for a payment plan", detail: "Ask for a monthly amount you can afford, with no interest." }, { title: "Get it in writing", detail: "Write down who you spoke with and when, and ask for any agreement in writing." }], prepare: ["Your bill", "Insurance statements, if you have them", "A notebook for call notes"], goodToKnow: ["Use Keystone’s Translate page to put confusing bill language into plain words."], contacts: [as], links: [{ label: "Explore medical bill rights", href: "https://www.cms.gov/medical-bill-rights" }], related: ["hospital-financial-assistance", "medical-debt", "good-faith-estimate"] }, { id: "medical-debt", category: "costs", icon: "scale", title: "Dealing with medical debt", summary: "If a medical bill went to collections, you still have options and rights.", forWho: ["People with unpaid medical bills or calls from debt collectors"], steps: [{ title: "Do not ignore letters", detail: "Open every letter. Deadlines matter, and ignoring a lawsuit can lead to a court judgment." }, { title: "Check that the debt is correct", detail: "Ask for an itemized bill. Make sure insurance was billed and the amount is right." }, { title: "Ask the hospital about financial assistance", detail: "You may still qualify, even after the bill went to collections." }, { title: "Respond to debt collectors in writing", detail: "If you think the debt is wrong, dispute it in writing within 30 days of the collector’s first notice and ask for proof." }, { title: "Check your credit reports", detail: "Get free reports at AnnualCreditReport.com and dispute any mistakes." }, { title: "Get free help", detail: "Contact the Consumer Financial Protection Bureau or a local legal aid office." }], goodToKnow: ["The three big credit bureaus do not report medical debts under $500, remove medical debts once they are paid, and wait a year before reporting unpaid ones.", "Some states have extra protections for medical debt."], contacts: [{ label: "Consumer Financial Protection Bureau", phone: "1-855-411-2372", tel: "+18554112372" }], links: [{ label: "Get your free credit reports", href: "https://www.annualcreditreport.com/" }, { label: "Submit a complaint to the CFPB", href: "https://www.consumerfinance.gov/complaint/" }], related: ["hospital-financial-assistance", "bill-review"] }, { id: "mental-health-care", category: "costs", icon: "headphones", title: "Affordable mental health and addiction care", summary: "Free and low-cost help is available for mental health and substance use, with or without insurance.", forWho: ["Anyone looking for counseling, therapy or addiction treatment"], steps: [{ title: "In a crisis, call or text 988", detail: "The 988 Suicide & Crisis Lifeline is free and open 24 hours a day. In danger, call 911." }, { title: "Call the SAMHSA National Helpline", detail: "Free, confidential treatment referrals 24 hours a day, in English and Spanish. They can find programs with sliding fees." }, { title: "Search FindTreatment.gov", detail: "Filter for programs that are free, use a sliding fee, or accept Medicaid or Medicare." }, { title: "Ask a community health center", detail: "Many offer counseling at prices based on income." }, { title: "Have insurance? Call the number on your card", detail: "Ask for a list of in-network mental health providers who are taking new patients." }], contacts: [{ label: "988 Suicide & Crisis Lifeline", phone: "988", tel: "988", note: "Call or text, 24/7." }, { label: "SAMHSA National Helpline", phone: "1-800-662-4357", tel: "+18006624357", note: "Free and confidential, 24/7. TTY: 1-800-487-4889." }], links: [{ label: "Search FindTreatment.gov", href: "https://findtreatment.gov/" }], related: ["health-centers", "free-clinics", "medicaid"] }, { id: "dental-care", category: "costs", icon: "heart", title: "Find low-cost dental care", summary: "Dental care can be expensive, but there are lower-cost places to go.", forWho: ["Children and adults who need affordable dental care"], steps: [{ title: "Check community health centers", detail: "Many have dentists and charge based on income." }, { title: "Try a dental school", detail: "Students treat patients under supervision, often at lower prices." }, { title: "Children: use Medicaid or CHIP", detail: "Both cover children’s dental care. Find a dentist with the Insure Kids Now Dentist Locator." }, { title: "Ask your state or local health department", detail: "Many run or know about low-cost dental programs." }], links: [{ label: "Finding low-cost dental care (NIH)", href: "https://www.nidcr.nih.gov/health-info/finding-dental-care" }, { label: "Find a health center", href: "https://findahealthcenter.hrsa.gov/" }], related: ["health-centers", "chip", "free-clinics"] }, { id: "extra-help", category: "medicines", icon: "pill", title: "Extra Help with Medicare drug costs", summary: "A Medicare program that lowers drug plan premiums, deductibles and copays for people with limited income and savings.", forWho: ["People with Medicare who have limited income and savings"], steps: [{ title: "Check whether you already have it", detail: "You get Extra Help automatically if you have full Medicaid, Supplemental Security Income, or help from your state paying your Part B premium." }, { title: "Check the limits", detail: "In 2026, the limits were $23,940 in yearly income and $18,090 in savings for one person, or $32,460 and $36,100 for a married couple. They usually go up each year." }, { title: "Apply with Social Security", detail: "Apply online at SSA.gov/extrahelp or call Social Security. It is free." }, { title: "Watch for your letter", detail: "Social Security will mail you a decision." }, { title: "Make sure you have a drug plan", detail: "Extra Help works with a Medicare drug plan. Join one if you do not have one." }], prepare: ["Bank statements", "Social Security or pension statements", "Your Medicare card"], goodToKnow: ["Your home and car do not count as savings.", "With Extra Help, you do not pay a late enrollment penalty for drug coverage."], contacts: [aa, an], links: [{ label: "Apply on SSA.gov", href: "https://www.ssa.gov/medicare/part-d-extra-help" }], related: ["medicare-savings", "pharmacy-savings", "medicare"] }, { id: "patient-assistance", category: "medicines", icon: "pill", title: "Free or low-cost medicine from drug companies", summary: "Many drug companies and nonprofits run programs that give medicine free or at low cost to people who qualify.", forWho: ["People without insurance, or whose insurance does not cover a medicine well"], steps: [{ title: "Find the exact name of your medicine", detail: "Use the name and strength printed on the prescription label." }, { title: "Search for programs", detail: "Search NeedyMeds or the Medicine Assistance Tool. You do not need to share personal information to search." }, { title: "Read the rules", detail: "Programs often have income limits and may ask about your insurance." }, { title: "Ask your doctor’s office to help", detail: "Many forms need your prescriber’s signature. Some offices have staff who do this." }, { title: "Send the application and keep copies", detail: "Write down when it is due to be renewed. Many programs must be renewed every year." }], prepare: ["Your prescription", "Proof of income", "Insurance information, if any"], goodToKnow: ["Never pay a company to sign you up for a program that is free."], links: [{ label: "Search NeedyMeds", href: "https://www.needymeds.org/" }, { label: "Search the Medicine Assistance Tool", href: "https://medicineassistancetool.org/" }], related: ["pharmacy-savings", "extra-help", "free-clinics"] }, { id: "pharmacy-savings", category: "medicines", icon: "bill", title: "Pay less at the pharmacy", summary: "A few questions at the pharmacy counter can lower what you pay.", forWho: ["Anyone who pays for prescriptions"], steps: [{ title: "Ask for a generic", detail: "Generic medicines work the same way and usually cost much less. Ask your doctor or pharmacist." }, { title: "Ask for the cash price", detail: "Sometimes paying without insurance costs less than your copay. Ask the pharmacist to check both." }, { title: "Compare pharmacies", detail: "Prices for the same medicine can be very different from one pharmacy to the next." }, { title: "Ask about a 90-day supply", detail: "Larger supplies or mail order can cost less for medicines you take every day." }, { title: "Have Medicare? Spread out your costs", detail: "The Medicare Prescription Payment Plan lets you pay drug costs in monthly amounts. Covered insulin costs no more than $35 a month." }], goodToKnow: ["Never stop or change a medicine to save money without talking to your doctor or pharmacist first."], links: [{ label: "Medicare help with drug costs", href: "https://www.medicare.gov/basics/costs/help/drug-costs" }], related: ["patient-assistance", "extra-help"] }];
  function ar(e10) {
    return ai.find((t10) => t10.id === e10);
  }
  let ao = ["home", "translate", "care", "coverage", "financial", "prescriptions", "settings", "privacy", "health-data", "terms", "accessibility", "language-help", "about", "medical-info", "account", "sign-in", ...eB.map((e10) => `guide/${e10}`)], al = ["privacy", "health-data", "terms", "accessibility", "language-help", "about"];
  function ac(e10) {
    return ao.includes(e10);
  }
  function ad(e10) {
    return `guide/${e10}`;
  }
  function ah(e10) {
    if (!e10.startsWith("guide/")) return null;
    let t10 = e10.slice(6);
    return eB.includes(t10) ? t10 : null;
  }
  let au = [{ label: "I have a low income", guide: "medicaid" }, { label: "It’s for my child", guide: "chip" }, { label: "I need to buy my own plan", guide: "marketplace" }, { label: "I lost my insurance", guide: "lost-coverage" }, { label: "I’m turning 65", guide: "medicare" }, { label: "I’m a veteran", guide: "va-health-care" }], ap = [{ label: "I got a hospital bill I can’t afford", guide: "hospital-financial-assistance" }, { label: "I don’t have insurance", guide: "health-centers" }, { label: "My bill looks wrong", guide: "bill-review" }, { label: "A bill went to collections", guide: "medical-debt" }, { label: "I need mental health care", guide: "mental-health-care" }, { label: "I need a dentist", guide: "dental-care" }];
  function am(e10) {
    let { items: t10, go: a10 } = e10, { t: s2 } = v();
    return (0, n.jsxs)("section", { className: "guide-shortcuts", "aria-labelledby": "shortcut-heading", children: [(0, n.jsx)("h2", { id: "shortcut-heading", children: s2("Where should I start?") }), (0, n.jsx)("div", { children: t10.map((e11) => (0, n.jsxs)("button", { onClick: () => a10(ad(e11.guide)), type: "button", children: [s2(e11.label), " ", (0, n.jsx)(eo, { name: "arrow", size: 15 })] }, e11.guide)) })] });
  }
  function ag(e10) {
    let { category: t10, go: a10, heading: s2, eyebrow: i2 } = e10, { t: r2 } = v();
    return (0, n.jsxs)("section", { className: "section-block", "aria-labelledby": `guides-${t10}`, children: [(0, n.jsx)("div", { className: "section-heading", children: (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: i2 }), (0, n.jsx)("h2", { id: `guides-${t10}`, children: s2 })] }) }), (0, n.jsx)("div", { className: "guide-grid", children: ai.filter((e11) => e11.category === t10).map((e11) => (0, n.jsx)(ay, { guide: e11, go: a10 }, e11.id)) })] });
  }
  function ay(e10) {
    let { guide: t10, go: a10 } = e10, { t: s2 } = v();
    return (0, n.jsxs)("button", { className: "guide-card", onClick: () => a10(ad(t10.id)), type: "button", children: [(0, n.jsx)("span", { className: "guide-card-icon", children: (0, n.jsx)(eo, { name: t10.icon, size: 22 }) }), (0, n.jsx)("strong", { children: s2(t10.title) }), (0, n.jsx)("small", { children: s2(t10.summary) }), (0, n.jsxs)("span", { className: "guide-card-cta", children: [s2("See the steps"), " ", (0, n.jsx)(eo, { name: "arrow", size: 15 })] })] });
  }
  function ax(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: a10("Health Insurance"), title: a10("Find health coverage that fits your life"), description: a10("Step-by-step guides for applying to Medicaid, CHIP, Medicare, Marketplace plans and more. Choose your situation to get started.") }), (0, n.jsx)(am, { items: au, go: t10 }), (0, n.jsx)(ag, { category: "coverage", go: t10, eyebrow: a10("Step-by-step guides"), heading: a10("Ways to get health insurance") }), (0, n.jsx)(af, { go: t10 }), (0, n.jsxs)("button", { className: "related-link", onClick: () => t10("financial"), type: "button", children: [(0, n.jsx)(eo, { name: "bill" }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Already have a bill?") }), (0, n.jsx)("small", { children: a10("See ways to lower, check or pay for a medical bill.") })] }), (0, n.jsx)(eo, { name: "arrow" })] })] });
  }
  function af(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)("section", { className: "bill-help-banner", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "headphones", size: 26 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: a10("Not sure which one fits you?") }), (0, n.jsx)("h2", { children: a10("Trained helpers will go through it with you for free, often in your language.") })] }), (0, n.jsxs)("button", { onClick: () => t10(ad("free-enrollment-help")), type: "button", children: [a10("Get free help"), " ", (0, n.jsx)(eo, { name: "arrow", size: 17 })] })] });
  }
  function ab(e10) {
    let { go: t10 } = e10;
    return (0, n.jsx)(am, { items: ap, go: t10 });
  }
  function aj() {
    let { t: e10 } = v(), [t10, a10] = (0, s.useState)(false), i2 = e10("Compare Medicare plans for next year and switch if a different plan suits you better. Medicare.gov or 1-800-633-4227.");
    return (0, n.jsxs)("div", { className: "guide-aside-card guide-reminder", children: [(0, n.jsx)("h2", { children: e10("Never miss Open Enrollment") }), (0, n.jsx)("p", { children: e10("Each year from October 15 to December 7 you can switch plans for the next year.") }), (0, n.jsxs)("button", { className: "secondary-action", onClick: () => {
      var t11, n2;
      let s2, r2, o2, l2, c2;
      t11 = [{ month: 10, day: 15, title: e10("Medicare Open Enrollment starts today"), description: i2 }, { month: 12, day: 7, title: e10("Last day of Medicare Open Enrollment"), description: i2 }], s2 = /* @__PURE__ */ new Date(), r2 = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Keystone//Reminders//EN", "CALSCALE:GREGORIAN"], t11.forEach((e11, t12) => {
        let a11 = (function(e12, t13) {
          let a12 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : /* @__PURE__ */ new Date(), n4 = new Date(a12.getFullYear(), e12 - 1, t13);
          return n4 >= new Date(a12.getFullYear(), a12.getMonth(), a12.getDate()) ? n4 : new Date(a12.getFullYear() + 1, e12 - 1, t13);
        })(e11.month, e11.day, s2), n3 = new Date(a11.getFullYear(), a11.getMonth(), a11.getDate() + 1);
        r2.push("BEGIN:VEVENT", `UID:medicare-open-enrollment-${t12}-${t8(a11)}@keystone`, `DTSTAMP:${s2.getUTCFullYear()}${t2(s2.getUTCMonth() + 1)}${t2(s2.getUTCDate())}T${t2(s2.getUTCHours())}${t2(s2.getUTCMinutes())}${t2(s2.getUTCSeconds())}Z`, `DTSTART;VALUE=DATE:${t8(a11)}`, `DTEND;VALUE=DATE:${t8(n3)}`, "RRULE:FREQ=YEARLY", `SUMMARY:${t4(e11.title)}`, `DESCRIPTION:${t4(e11.description)}`, "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${t4(e11.title)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT");
      }), r2.push("END:VCALENDAR"), n2 = r2.map(t6).join("\r\n") + "\r\n", o2 = new Blob([n2], { type: "text/calendar;charset=utf-8" }), l2 = URL.createObjectURL(o2), (c2 = document.createElement("a")).href = l2, c2.download = "medicare-open-enrollment.ics", document.body.appendChild(c2), c2.click(), c2.remove(), window.setTimeout(() => URL.revokeObjectURL(l2), 6e4), a10(true);
    }, type: "button", children: [(0, n.jsx)(eo, { name: "calendar", size: 18 }), " ", e10("Add the dates to my calendar")] }), t10 && (0, n.jsx)("small", { role: "status", children: e10("Open the file to add it. Your calendar will remind you every year.") })] });
  }
  function aw(e10) {
    let { id: t10, go: a10 } = e10, { t: i2 } = v(), r2 = (0, s.useRef)(null), o2 = ar(t10);
    if (!o2) return null;
    let l2 = t9[o2.category], [c2, ...d2] = o2.links;
    return (0, n.jsxs)("article", { className: "guide-page", children: [(0, n.jsxs)("button", { className: "plain-back guide-back", onClick: () => a10(l2.page), type: "button", children: [(0, n.jsx)(eo, { name: "arrow", size: 17 }), " ", i2(l2.back)] }), (0, n.jsx)(tT, { eyebrow: i2(l2.label), title: i2(o2.title), description: i2(o2.summary) }), (0, n.jsx)(ep, { className: "guide-listen", getText: () => {
      var e11;
      return `${i2(o2.title)}. ${i2(o2.summary)}
${(null == (e11 = r2.current) ? void 0 : e11.innerText) ?? ""}`;
    } }), (0, n.jsxs)("div", { className: "guide-layout", children: [(0, n.jsxs)("div", { className: "guide-main", ref: r2, children: [(0, n.jsxs)("section", { className: "guide-section", "aria-labelledby": "guide-who", children: [(0, n.jsx)("h2", { id: "guide-who", children: i2("Who this is for") }), (0, n.jsx)("ul", { className: "guide-who", children: o2.forWho.map((e11) => (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 15 }), i2(e11)] }, e11)) })] }), (0, n.jsxs)("section", { className: "guide-section application-steps guide-steps", "aria-labelledby": "guide-steps", children: [(0, n.jsx)("h2", { id: "guide-steps", children: i2("Step by step") }), (0, n.jsx)("ol", { children: o2.steps.map((e11) => (0, n.jsxs)("li", { children: [(0, n.jsx)("strong", { children: (0, n.jsx)(t7, { text: i2(e11.title) }) }), (0, n.jsx)("span", { children: (0, n.jsx)(t7, { text: i2(e11.detail) }) })] }, e11.title)) })] }), o2.prepare && (0, n.jsxs)("section", { className: "guide-section prepare-list", "aria-labelledby": "guide-prepare", children: [(0, n.jsx)("h2", { id: "guide-prepare", children: i2("What you may need") }), (0, n.jsx)("ul", { children: o2.prepare.map((e11) => (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 13 }), i2(e11)] }, e11)) })] }), o2.goodToKnow && (0, n.jsxs)("section", { className: "guide-section guide-notes", "aria-labelledby": "guide-notes", children: [(0, n.jsx)("h2", { id: "guide-notes", children: i2("Good to know") }), (0, n.jsx)("ul", { children: o2.goodToKnow.map((e11) => (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "sparkle", size: 15 }), (0, n.jsx)("span", { children: (0, n.jsx)(t7, { text: i2(e11) }) })] }, e11)) })] })] }), (0, n.jsxs)("aside", { className: "guide-aside", "aria-label": i2("Official websites and phone numbers"), children: [(0, n.jsxs)("div", { className: "guide-aside-card", children: [(0, n.jsx)("h2", { children: i2("Official websites") }), c2 && (0, n.jsx)(tL, { className: "primary-action guide-primary-link", href: c2.href, children: i2(c2.label) }), d2.map((e11) => (0, n.jsx)(tL, { className: "guide-secondary-link", href: e11.href, children: i2(e11.label) }, e11.href))] }), o2.contacts && o2.contacts.length > 0 && (0, n.jsxs)("div", { className: "guide-aside-card", children: [(0, n.jsx)("h2", { children: i2("Call for help") }), (0, n.jsx)("ul", { className: "guide-contacts", children: o2.contacts.map((e11) => (0, n.jsx)("li", { children: (0, n.jsxs)("a", { href: `tel:${e11.tel}`, children: [(0, n.jsx)(eo, { name: "phone", size: 17 }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: i2(e11.label) }), (0, n.jsx)("span", { className: "guide-phone", dir: "ltr", translate: "no", children: e11.phone }), e11.note && (0, n.jsx)("small", { children: i2(e11.note) })] })] }) }, e11.tel + e11.label)) })] }), "medicare" === o2.id && (0, n.jsx)(aj, {}), "free-enrollment-help" !== o2.id && "coverage" === o2.category && (0, n.jsxs)("button", { className: "guide-help-link", onClick: () => a10(ad("free-enrollment-help")), type: "button", children: [(0, n.jsx)(eo, { name: "headphones", size: 18 }), (0, n.jsx)("span", { children: i2("Get free help applying") }), (0, n.jsx)(eo, { name: "arrow", size: 16 })] }), (0, n.jsxs)("p", { className: "guide-checked", children: [(0, n.jsx)(eo, { name: "document", size: 14 }), (0, n.jsxs)("span", { children: [i2("Information checked in December 2026."), " ", i2("Rules and dates can change, so always confirm on the official website.")] })] })] })] }), o2.related && o2.related.length > 0 && (0, n.jsxs)("section", { className: "section-block guide-related", "aria-labelledby": "guide-related", children: [(0, n.jsx)("div", { className: "section-heading", children: (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: i2("Keep going") }), (0, n.jsx)("h2", { id: "guide-related", children: i2("Related guides") })] }) }), (0, n.jsx)("div", { className: "guide-grid", children: o2.related.map((e11) => {
      let t11 = ar(e11);
      return t11 ? (0, n.jsx)(ay, { guide: t11, go: a10 }, e11) : null;
    }) })] })] });
  }
  let av = "https://findahealthcenter.hrsa.gov/";
  function ak(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: a10("Find Care"), title: a10("Affordable care, closer to home"), description: a10("Explore trusted ways to find community-based healthcare. No insurance is required to start searching.") }), (0, n.jsxs)("section", { className: "search-panel find-care-actions", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)(eo, { name: "care", size: 22 }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Search the official health center directory") }), (0, n.jsx)("small", { children: a10("Enter your ZIP code or city on the HRSA website to see clinics near you.") })] })] }), (0, n.jsx)(tL, { className: "primary-action", href: av, children: a10("Search health centers") })] }), (0, n.jsxs)("div", { className: "trust-strip", children: [(0, n.jsx)(eo, { name: "heart", size: 18 }), (0, n.jsx)("span", { children: a10("Community health centers welcome everyone and adjust fees based on income and family size.") })] }), (0, n.jsxs)("section", { className: "section-block", children: [(0, n.jsx)("div", { className: "section-heading", children: (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: a10("Ways to get care") }), (0, n.jsx)("h2", { children: a10("Choose what fits your situation") })] }) }), (0, n.jsxs)("div", { className: "resource-list", children: [(0, n.jsxs)("a", { href: av, target: "_blank", rel: "noopener noreferrer", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "care" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Community health centers") }), (0, n.jsx)("p", { children: a10("Find nearby clinics offering primary, dental, and mental healthcare with prices adjusted to what you can afford.") }), (0, n.jsx)("small", { children: a10("Search the official HRSA directory") })] }), (0, n.jsx)(eo, { name: "external" }), (0, n.jsx)("span", { className: "sr-only", children: a10("(opens in a new tab)") })] }), (0, n.jsxs)("a", { href: "tel:211", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "phone" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Call 211 for local help") }), (0, n.jsx)("p", { children: a10("A free, confidential line that connects you to local health, food, housing, and utility help. Interpreters are available.") }), (0, n.jsx)("small", { children: a10("Dial 211 from most U.S. phones") })] }), (0, n.jsx)(eo, { name: "arrow" })] }), (0, n.jsxs)("button", { onClick: () => t10(ad("free-clinics")), type: "button", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "heart" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Free and charitable clinics") }), (0, n.jsx)("p", { children: a10("Volunteer-run clinics that give care at little or no cost, often for people without insurance.") }), (0, n.jsx)("small", { children: a10("See how to find one") })] }), (0, n.jsx)(eo, { name: "arrow" })] }), (0, n.jsxs)("button", { onClick: () => t10("coverage"), type: "button", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "document" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Get health insurance") }), (0, n.jsx)("p", { children: a10("Step-by-step help applying for Medicaid, CHIP, Medicare and Marketplace plans.") }), (0, n.jsx)("small", { children: a10("See insurance guides") })] }), (0, n.jsx)(eo, { name: "arrow" })] }), (0, n.jsxs)("button", { onClick: () => t10("financial"), type: "button", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "insurance" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Coverage and financial assistance") }), (0, n.jsx)("p", { children: a10("Learn about Medicaid, CHIP, hospital assistance, and help with medical bills.") }), (0, n.jsx)("small", { children: a10("Explore financial options") })] }), (0, n.jsx)(eo, { name: "arrow" })] }), (0, n.jsxs)("button", { onClick: () => t10("prescriptions"), type: "button", children: [(0, n.jsx)("span", { className: "resource-symbol", children: (0, n.jsx)(eo, { name: "pill" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h3", { children: a10("Prescription savings") }), (0, n.jsx)("p", { children: a10("Explore reputable programs that may help lower the cost of medications.") }), (0, n.jsx)("small", { children: a10("View savings resources") })] }), (0, n.jsx)(eo, { name: "arrow" })] })] })] })] });
  }
  function aN(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: a10("Paying for Care"), title: a10("You deserve care you can afford"), description: a10("Explore trusted information about coverage and financial help. Looking does not affect your eligibility, credit, or care.") }), (0, n.jsxs)("div", { className: "important-note", children: [(0, n.jsx)(eo, { name: "insurance", size: 20 }), (0, n.jsxs)("p", { children: [(0, n.jsx)("strong", { children: a10("No judgment. No assumptions.") }), " ", a10("These resources can help you understand options, but Keystone does not determine eligibility or enroll you in a program.")] })] }), (0, n.jsx)(ab, { go: t10 }), (0, n.jsx)(ag, { category: "costs", go: t10, eyebrow: a10("Step-by-step guides"), heading: a10("Ways to lower what you pay") }), (0, n.jsxs)("section", { className: "bill-help-banner", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "bill", size: 26 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: a10("Not sure what a charge means?") }), (0, n.jsx)("h2", { children: a10("Paste the confusing part of your bill to get it in plain language.") })] }), (0, n.jsxs)("button", { onClick: () => t10("translate"), type: "button", children: [a10("Simplify bill language"), " ", (0, n.jsx)(eo, { name: "arrow", size: 17 })] })] }), (0, n.jsxs)("button", { className: "related-link", onClick: () => t10("prescriptions"), type: "button", children: [(0, n.jsx)(eo, { name: "pill" }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Looking for help with medication costs?") }), (0, n.jsx)("small", { children: a10("Explore trusted prescription assistance and savings resources.") })] }), (0, n.jsx)(eo, { name: "arrow" })] }), (0, n.jsxs)("button", { className: "related-link", onClick: () => t10("coverage"), type: "button", children: [(0, n.jsx)(eo, { name: "insurance" }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: a10("Need health insurance?") }), (0, n.jsx)("small", { children: a10("Step-by-step guides for Medicaid, CHIP, Medicare and Marketplace plans.") })] }), (0, n.jsx)(eo, { name: "arrow" })] })] });
  }
  function aC(e10) {
    let { go: t10 } = e10, { t: a10 } = v();
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: a10("Prescription Savings"), title: a10("Find ways to lower medication costs"), description: a10("Compare trusted assistance options before you fill a prescription. Availability and eligibility vary by program.") }), (0, n.jsxs)("section", { className: "prescription-hero", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "pill", size: 28 }) }), (0, n.jsx)("h2", { children: a10("Start with the name of your medication") }), (0, n.jsx)("p", { children: a10("Use the exact name shown on your prescription label when you search. You do not need to share any personal information.") }), (0, n.jsx)("div", { children: (0, n.jsx)(tL, { href: "https://www.needymeds.org/", children: a10("Search savings on NeedyMeds") }) })] }), (0, n.jsxs)("aside", { children: [(0, n.jsx)(eo, { name: "heart", size: 22 }), (0, n.jsx)("strong", { children: a10("A helpful reminder") }), (0, n.jsx)("p", { children: a10("Ask your pharmacist whether a generic option or lower cash price is available. Never change a medication without speaking with your care team.") })] })] }), (0, n.jsx)(ag, { category: "medicines", go: t10, eyebrow: a10("Step-by-step guides"), heading: a10("Ways to save on medicines") })] });
  }
  let aS = "/keystone", aM = null, aA = false, aT = /* @__PURE__ */ new Set(), aL = () => aT.forEach((e10) => e10()), aI = { canPrompt: false, installed: false };
  function aP() {
    let e10 = aA || window.matchMedia("(display-mode: standalone)").matches || true === navigator.standalone, t10 = null !== aM;
    return (aI.installed !== e10 || aI.canPrompt !== t10) && (aI = { canPrompt: t10, installed: e10 }), aI;
  }
  let aE = { canPrompt: false, installed: false };
  function az() {
    let { t: e10 } = v(), { canPrompt: t10, installed: a10 } = (0, s.useSyncExternalStore)((e11) => (aT.add(e11), () => aT.delete(e11)), aP, () => aE), [i2, r2] = (0, s.useState)("desktop");
    (0, s.useEffect)(() => {
      let e11;
      return r2((e11 = navigator.userAgent, /iPad|iPhone|iPod/.test(e11) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1 ? "ios" : /Android/i.test(e11) ? "android" : /^((?!chrome|chromium|edg|android).)*safari/i.test(e11) ? "mac-safari" : "desktop"));
    }, []);
    let o2 = async () => {
      let e11 = aM;
      e11 && (aM = null, aL(), await e11.prompt(), await e11.userChoice.catch(() => void 0));
    }, l2 = "ios" === i2 ? [e10("Open Keystone in Safari."), e10("Tap the Share button (the square with an arrow pointing up)."), e10("Scroll down and tap “Add to Home Screen.”"), e10("Tap “Add.” Keystone appears on your home screen.")] : "android" === i2 ? [e10("Open Keystone in Chrome."), e10("Tap the menu button (three dots) in the top corner."), e10("Tap “Install app” or “Add to Home screen.”"), e10("Tap “Install.” Keystone appears with your other apps.")] : "mac-safari" === i2 ? [e10("In Safari, open the File menu."), e10("Choose “Add to Dock.”"), e10("Click “Add.” Keystone opens from your Dock like any app.")] : [e10("Open Keystone in Chrome or Microsoft Edge."), e10("Click the install icon at the right end of the address bar, or open the browser menu."), e10("Choose “Install Keystone.”")];
    return (0, n.jsxs)("section", { className: "settings-card install-card", id: "install-app", "aria-labelledby": "install-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "home" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "install-settings", children: e10("Get the Keystone app") }), (0, n.jsx)("p", { children: e10("Install Keystone on your phone or computer. It opens from your home screen like any app, and guides and emergency numbers still open without internet once you have visited them.") })] })] }), a10 ? (0, n.jsxs)("p", { className: "install-done", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 17 }), " ", e10("You are using the Keystone app.")] }) : (0, n.jsxs)(n.Fragment, { children: [t10 && (0, n.jsxs)("button", { className: "primary-action install-button", onClick: o2, type: "button", children: [(0, n.jsx)(eo, { name: "arrow", size: 17 }), " ", e10("Install Keystone")] }), (0, n.jsxs)("div", { className: "install-steps", children: [(0, n.jsx)("h3", { children: e10(t10 ? "Or add it yourself" : "How to add it") }), (0, n.jsx)("ol", { className: "application-steps-list", children: l2.map((e11) => (0, n.jsx)("li", { children: e11 }, e11)) })] })] }), (0, n.jsx)("p", { className: "install-note", children: e10("The app and the website are the same Keystone. Every update reaches both at the same time.") })] });
  }
  let aK = Object.values({ language: "Your app language", "target-language": "Your preferred translation language", "onboarding-complete": "Whether you finished the welcome steps", "onboarding-answers": "Your answers to the three welcome questions (topics, insurance, first need)", priority: "Which help to show first on your home page", "tour-complete": "Whether you finished the guided tour", "large-text": "Larger text setting", "high-contrast": "Higher contrast setting", "translation-consent": "When you agreed to the translation notice", "terms-accepted": "When you accepted the Terms of Use", "medical-info": "Your medical info card, if you made one", history: "Translations you saved to your account", "free-translations": "How many free translations you have used without an account", account: "Your account sign-in on this device, and the key that unlocks your saved info" }).map((e10) => e10);
  function a$(e10) {
    let { label: t10, description: a10, checked: s2, onChange: i2 } = e10;
    return (0, n.jsxs)("button", { "aria-checked": s2, className: "toggle-row", onClick: () => i2(!s2), role: "switch", type: "button", children: [(0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: t10 }), (0, n.jsx)("small", { children: a10 })] }), (0, n.jsx)("i", { className: s2 ? "on" : "", "aria-hidden": "true", children: (0, n.jsx)("b", {}) })] });
  }
  function aF(e10) {
    let { onLanguage: t10, largeText: a10, onLargeText: o2, highContrast: l2, onHighContrast: d2, startTour: p2, go: m2, onDeleteAll: y2 } = e10, { t: x2, language: f2 } = v(), [b2, j2] = (0, s.useState)("es"), [w2, k2] = (0, s.useState)(false), [N2, C2] = (0, s.useState)(0), S2 = tu();
    return (0, s.useEffect)(() => {
      let e11 = u("target-language");
      c(e11) && j2(e11), C2((function() {
        try {
          let t11 = 0;
          for (let a11 = 0; a11 < window.localStorage.length; a11 += 1) {
            var e12;
            (null == (e12 = window.localStorage.key(a11)) ? void 0 : e12.startsWith(h)) && (t11 += 1);
          }
          return t11;
        } catch {
          return 0;
        }
      })());
    }, [a10, l2, f2]), (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: x2("Settings"), title: x2("Make Keystone work for you"), description: x2("Manage your language, accessibility, and the information saved on this device.") }), (0, n.jsxs)("div", { className: "settings-layout", children: [S2.enabled && (0, n.jsxs)("section", { className: "settings-card account-summary", "aria-labelledby": "account-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "lock" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "account-settings", children: x2("Your Keystone account") }), (0, n.jsx)("p", { children: S2.session ? (0, n.jsxs)(n.Fragment, { children: [x2("Signed in as"), " ", (0, n.jsx)("bdi", { children: S2.session.email })] }) : x2("Optional. Save your translations and medical info, locked with your password.") })] })] }), (0, n.jsx)("div", { className: "account-actions", children: S2.session ? (0, n.jsx)("button", { className: "secondary-action", onClick: () => m2("account"), type: "button", children: x2("Manage my account") }) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)("button", { className: "primary-action", onClick: () => m2("account"), type: "button", children: x2("Create an account") }), (0, n.jsx)("button", { className: "secondary-action", onClick: () => m2("sign-in"), type: "button", children: x2("Sign in") })] }) })] }), (0, n.jsxs)("section", { className: "settings-card", "aria-labelledby": "language-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "globe" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "language-settings", children: x2("Language preferences") }), (0, n.jsx)("p", { children: x2("Choose the language you’re most comfortable with") })] })] }), (0, n.jsxs)("label", { className: "setting-field", children: [x2("App language"), (0, n.jsx)("select", { value: f2, onChange: (e11) => t10(e11.target.value), children: i.map((e11) => (0, n.jsx)("option", { value: e11.code, children: e11.native }, e11.code)) })] }), (0, n.jsxs)("label", { className: "setting-field", children: [x2("Medical translation language"), (0, n.jsx)("select", { value: b2, onChange: (e11) => {
      j2(e11.target.value), g("target-language", e11.target.value);
    }, children: r.map((e11) => (0, n.jsx)("option", { value: e11.code, children: e11.native }, e11.code)) })] })] }), (0, n.jsx)(az, {}), (0, n.jsxs)("section", { className: "settings-card", "aria-labelledby": "accessibility-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "settings" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "accessibility-settings", children: x2("Accessibility") }), (0, n.jsx)("p", { children: x2("Adjust how Keystone looks and feels") })] })] }), (0, n.jsx)(a$, { label: x2("Larger text"), description: x2("Increase text size across the app"), checked: a10, onChange: o2 }), (0, n.jsx)(a$, { label: x2("Higher contrast"), description: x2("Make text and controls more distinct"), checked: l2, onChange: d2 }), (0, n.jsx)("button", { className: "text-link", onClick: () => m2("accessibility"), type: "button", children: x2("Read the Accessibility Statement") })] }), (0, n.jsxs)("section", { className: "settings-card data-card", "aria-labelledby": "data-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "lock" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "data-settings", children: x2("Your data on this device") }), (0, n.jsx)("p", { children: x2("Keystone has no accounts. This is everything it can remember about you.") })] })] }), (0, n.jsx)("ul", { className: "stored-list", children: aK.map((e11) => (0, n.jsxs)("li", { children: [(0, n.jsx)(eo, { name: "check", size: 13 }), x2(e11)] }, e11)) }), (0, n.jsxs)("p", { className: "stored-count", children: [x2("Items saved in this browser right now:"), " ", (0, n.jsx)("strong", { children: N2 })] }), w2 ? (0, n.jsxs)("div", { className: "delete-confirm", role: "alert", children: [(0, n.jsx)("p", { children: x2("Delete everything Keystone saved in this browser? You will see the welcome steps again. This cannot be undone.") }), (0, n.jsxs)("div", { children: [(0, n.jsx)("button", { className: "secondary-action", onClick: () => k2(false), type: "button", children: x2("Cancel") }), (0, n.jsxs)("button", { className: "danger-action", onClick: y2, type: "button", children: [(0, n.jsx)(eo, { name: "trash", size: 17 }), " ", x2("Delete my data")] })] })] }) : (0, n.jsxs)("button", { className: "danger-action", onClick: () => k2(true), type: "button", children: [(0, n.jsx)(eo, { name: "trash", size: 17 }), " ", x2("Delete my data")] })] }), (0, n.jsxs)("section", { className: "settings-card tour-setting", "aria-labelledby": "tour-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "sparkle" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "tour-settings", children: x2("Take a Tour") }), (0, n.jsx)("p", { children: x2("Replay the short guided walkthrough anytime") })] })] }), (0, n.jsxs)("button", { className: "secondary-action", onClick: p2, type: "button", children: [(0, n.jsx)(eo, { name: "play", size: 17 }), " ", x2("Start walkthrough")] })] }), (0, n.jsxs)("section", { className: "settings-card legal-card", "aria-labelledby": "legal-settings", children: [(0, n.jsxs)("div", { className: "settings-title", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "scale" }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "legal-settings", children: x2("Privacy and legal") }), (0, n.jsx)("p", { children: x2("How Keystone handles your information, and your rights") })] })] }), (0, n.jsxs)("div", { className: "legal-link-list", children: [(0, n.jsxs)("button", { onClick: () => m2("privacy"), type: "button", children: [x2("Privacy Policy"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] }), (0, n.jsxs)("button", { onClick: () => m2("health-data"), type: "button", children: [x2("Consumer Health Data Privacy Policy"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] }), (0, n.jsxs)("button", { onClick: () => m2("terms"), type: "button", children: [x2("Terms of Use"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] }), (0, n.jsxs)("button", { onClick: () => m2("language-help"), type: "button", children: [x2("Nondiscrimination and language help"), " ", (0, n.jsx)(eo, { name: "arrow", size: 16 })] })] })] })] })] });
  }
  let aW = [[/\b(?:keep|remain) NPO\b/gi, "do not eat or drink"], [/\bbilateral edema\b/gi, "swelling caused by fluid buildup on both sides"], [/\bunilateral edema\b/gi, "swelling caused by fluid buildup on one side"], [/\bpatient experienced syncope\b/gi, "the patient fainted (passed out)"], [/\bpatient is afebrile\b/gi, "the patient does not have a fever"], [/\bpts?\b\.?(?=\s)/gi, "the patient"], [/\bis afebrile\b/gi, "does not have a fever"], [/\bis febrile\b/gi, "has a fever"], [/\bx\s?(\d+)\s?(days?|weeks?|months?|doses?)\b/gi, "for $1 $2"], [/\bhrs?\b/gi, "hours"], [/\bwks?\b/gi, "weeks"], [/\bNPO\b/g, "do not eat or drink"], [/\bSOB\b/g, "shortness of breath"], [/\bLOC\b/g, "loss of consciousness"], [/\bWNL\b/g, "within the expected range"], [/\bSTAT\b/g, "immediately"], [/\bIV\b/g, "through a vein"], [/\bIM\b/g, "into a muscle"], [/\bSQ\b/g, "under the skin"], [/\bsubq\b/gi, "under the skin"], [/\bp\.?o\.?\b/g, "by mouth"], [/\bPO\b/g, "by mouth"], [/\bprn\b/gi, "as needed"], [/\bb\.?i\.?d\.?\b/gi, "twice a day"], [/\bt\.?i\.?d\.?\b/gi, "three times a day"], [/\bq\.?i\.?d\.?\b/gi, "four times a day"], [/\bq\.?d\.?\b/gi, "once a day"], [/\bqhs\b/gi, "at bedtime"], [/\bq(\d+)h\b/gi, "every $1 hours"], [/\bac\b/g, "before meals"], [/\bpc\b/g, "after meals"], [/\btabs\b/gi, "tablets"], [/\btab\b/gi, "tablet"], [/\bcaps\b/gi, "capsules"], [/\bsyncope\b/gi, "fainting (passing out)"], [/\bpresyncope\b/gi, "feeling like you may faint"], [/\bdyspnea\b/gi, "shortness of breath"], [/\bedema\b/gi, "swelling caused by fluid buildup"], [/\berythema\b/gi, "skin redness"], [/\becchymosis\b/gi, "bruising"], [/\bparesthesia\b/gi, "tingling or a pins-and-needles feeling"], [/\bvertigo\b/gi, "a spinning sensation"], [/\bmalaise\b/gi, "an overall feeling of being unwell"], [/\bmyalgia\b/gi, "muscle pain"], [/\barthralgia\b/gi, "joint pain"], [/\bpalpitations\b/gi, "a feeling that the heart is pounding, fluttering, or racing"], [/\bdysuria\b/gi, "pain or burning when urinating"], [/\bhematuria\b/gi, "blood in the urine"], [/\bmelena\b/gi, "black, tar-like stool that may contain digested blood"], [/\bhematemesis\b/gi, "vomiting blood"], [/\bhypertension\b/gi, "high blood pressure"], [/\bhypotension\b/gi, "low blood pressure"], [/\btachycardia\b/gi, "a faster-than-expected heart rate"], [/\bbradycardia\b/gi, "a slower-than-expected heart rate"], [/\bhyperglycemia\b/gi, "high blood sugar"], [/\bhypoglycemia\b/gi, "low blood sugar"], [/\bafebrile\b/gi, "does not have a fever"], [/\bfebrile\b/gi, "having a fever"], [/\bemesis\b/gi, "vomiting"], [/\bidiopathic\b/gi, "with no known cause"], [/\bbilateral\b/gi, "on both sides"], [/\bunilateral\b/gi, "on one side"], [/\bproximal\b/gi, "closer to the center of the body"], [/\bdistal\b/gi, "farther from the center of the body"], [/\bacute\b/gi, "sudden or short-term"], [/\bchronic\b/gi, "ongoing or long-term"], [/\banticoagulant\b/gi, "medicine that reduces blood clotting (a blood thinner)"], [/\bdiuretic\b/gi, "medicine that helps the body remove extra salt and water (a water pill)"], [/\banalgesic\b/gi, "pain-relieving medicine"], [/\bantipyretic\b/gi, "fever-reducing medicine"], [/\bcontraindicated\b/gi, "not recommended because it may be unsafe"], [/\badverse reaction\b/gi, "an unwanted or harmful reaction"], [/\badminister\b/gi, "take"], [/\bprior to\b/gi, "before"], [/\bsubsequent to\b/gi, "after"], [/\bdiscontinue\b/gi, "stop"], [/\bcommence\b/gi, "start"], [/\butilize\b/gi, "use"], [/\borally\b/gi, "by mouth"], [/\bambulate\b/gi, "walk"], [/\bnotify\b/gi, "tell or contact"]], aD = /* @__PURE__ */ new Set(["I", "AED", "CPR", "ER", "ICU", "IV", "HIV", "COVID", "MRI", "CT", "EKG", "ECG", "OTC", "ADHD", "COPD", "UTI"]), aH = [[/[٠-٩]/g, 1632], [/[۰-۹]/g, 1776], [/[०-९]/g, 2406], [/[০-৯]/g, 2534], [/[０-９]/g, 65296]];
  function aR(e10) {
    return ((function(e11) {
      let t10 = e11;
      for (let [e12, a10] of aH) t10 = t10.replace(e12, (e13) => String(e13.charCodeAt(0) - a10));
      return t10;
    })(e10).match(/\d+(?:[.,]\d+)?/g) ?? []).map((e11) => e11.replace(",", ".")).sort();
  }
  async function aO(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2e3;
    try {
      var a10, n2;
      let s2 = await createImageBitmap(e10, { imageOrientation: "from-image" }), i2 = Math.min(1, t10 / Math.max(s2.width, s2.height)), r2 = document.createElement("canvas");
      return r2.width = Math.round(s2.width * i2), r2.height = Math.round(s2.height * i2), null == (a10 = r2.getContext("2d")) || a10.drawImage(s2, 0, 0, r2.width, r2.height), null == (n2 = s2.close) || n2.call(s2), r2;
    } catch {
      return e10;
    }
  }
  async function aY(e10, t10) {
    return Promise.race([(async () => {
      let a10 = await import("https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.esm.min.js"), n2 = "createWorker" in a10 ? a10 : a10.default, s2 = await n2.createWorker("eng", 1, { logger: (e11) => {
        "recognizing text" === e11.status && t10(e11.progress);
      } });
      try {
        let { data: t11 } = await s2.recognize(await aO(e10));
        return t11.text.replace(/\r/g, "").split(/\n{2,}/).map((e11) => e11.replace(/\s*\n\s*/g, " ").replace(/\s{2,}/g, " ").trim()).filter((e11) => /[A-Za-z0-9]/.test(e11)).join("\n");
      } finally {
        s2.terminate();
      }
    })(), new Promise((e11, t11) => window.setTimeout(() => t11(Error("timeout")), 12e4))]);
  }
  let aU = { es: "es", zh: "zh", vi: "vi", ar: "ar", fr: "fr", ko: "ko", ru: "ru", pt: "pt", hi: "hi", bn: "bn", ja: "ja" }, aG = { es: { id: "Xenova/opus-mt-en-es" }, fr: { id: "Xenova/opus-mt-en-fr" }, pt: { id: "Xenova/opus-mt-en-ROMANCE", prefix: ">>pt_BR<< " } };
  function aB(e10, t10) {
    return new Promise((a10, n2) => {
      let s2 = setTimeout(() => n2(Error("timeout")), t10);
      e10.then((e11) => {
        clearTimeout(s2), a10(e11);
      }, (e11) => {
        clearTimeout(s2), n2(e11);
      });
    });
  }
  function aq() {
    if ("u" > typeof self) return self.Translator;
  }
  function aV(e10) {
    return !!aG[e10] && "u" > typeof Worker && "u" > typeof WebAssembly;
  }
  async function aZ(e10) {
    let t10 = aq(), a10 = aU[e10];
    if (t10 && a10) try {
      let e11 = await aB(t10.availability({ sourceLanguage: "en", targetLanguage: a10 }), 4e3);
      if ("unavailable" !== e11) return "browser";
    } catch {
    }
    return aV(e10) ? "model" : "none";
  }
  async function a_(e10, t10, a10) {
    var n2, s2;
    let i2 = aq(), r2 = aU[t10];
    if (!i2 || !r2) throw Error("unavailable");
    let o2 = await (n2 = (e11) => i2.create({ sourceLanguage: "en", targetLanguage: r2, monitor(t11) {
      t11.addEventListener("downloadprogress", (t12) => {
        e11();
        let n3 = t12.loaded;
        "number" == typeof n3 && a10(n3);
      });
    } }), new Promise((e11, t11) => {
      let a11 = setTimeout(() => t11(Error("timeout")), 2e4);
      n2(() => {
        clearTimeout(a11), a11 = setTimeout(() => t11(Error("timeout")), 2e4);
      }).then((t12) => {
        clearTimeout(a11), e11(t12);
      }, (e12) => {
        clearTimeout(a11), t11(e12);
      });
    }));
    try {
      let t11 = [];
      for (let a11 of e10) t11.push(a11.trim() ? await aB(o2.translate(a11), 3e4) : a11);
      return t11;
    } finally {
      null == (s2 = o2.destroy) || s2.call(o2);
    }
  }
  let aQ = 0;
  function aJ() {
    return a || (a = new Worker("/keystone/translate-worker.js", { type: "module", name: "keystone-translate" })), a;
  }
  let aX = /* @__PURE__ */ new Set();
  async function a0(e10) {
    let t10, a10 = aG[e10];
    if (!(!a10 || aX.has(a10.id) || (null == (t10 = navigator.connection) ? void 0 : t10.saveData) || /(^|-)2g$/.test((null == t10 ? void 0 : t10.effectiveType) ?? "")) && await aZ(e10) === "model") {
      aX.add(a10.id);
      try {
        aJ().postMessage({ type: "warm", model: a10.id });
      } catch {
        aX.delete(a10.id);
      }
    }
  }
  let a1 = { email: "Email address", phone: "Phone number", ssn: "Social Security number", date: "Date (such as a birth date)", record: "Record or ID number", name: "Name" }, a2 = { not_configured: "Translation into this language is not available right now. Choose English for a plain-language version, or try again later.", rate_limited: "Too many requests. Please wait a few minutes and try again.", consent_required: "Please agree to the translation notice first.", forbidden: "Something went wrong. Please try again.", bad_request: "Something went wrong. Please try again.", service_error: "Something went wrong. Please try again." };
  function a4(e10) {
    let { onAgree: t10, onCancel: a10, openPrivacy: i2 } = e10, { t: r2, dir: o2 } = v(), [l2, c2] = (0, s.useState)(false), d2 = eb(a10);
    return (0, n.jsx)("div", { className: "modal-overlay", dir: o2, children: (0, n.jsxs)("div", { className: "consent-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "consent-title", "aria-describedby": "consent-points", ref: d2, children: [(0, n.jsx)("span", { className: "consent-icon", "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "lock", size: 22 }) }), (0, n.jsx)("h2", { id: "consent-title", children: r2("Before you translate") }), (0, n.jsxs)("ul", { id: "consent-points", children: [(0, n.jsx)("li", { children: r2("Keystone translates your text right here on your device. It is not sent to Keystone or to any translation company.") }), (0, n.jsx)("li", { children: r2("The first time you translate into a language, your browser downloads the translation files it needs. After that, they are saved on your device.") }), (0, n.jsx)("li", { children: r2("Leave out names, birth dates, addresses, phone numbers, and ID or record numbers.") }), (0, n.jsx)("li", { children: r2("Machine translation can make mistakes. Always confirm medicines, doses, and timing with your doctor or pharmacist.") })] }), (0, n.jsx)("button", { className: "text-link", onClick: i2, type: "button", children: r2("Read the Privacy Policy") }), (0, n.jsxs)("label", { className: "consent-check", children: [(0, n.jsx)("input", { checked: l2, "data-autofocus": true, onChange: (e11) => c2(e11.target.checked), type: "checkbox" }), (0, n.jsx)("span", { children: r2("I understand that machine translation can make mistakes.") })] }), (0, n.jsxs)("div", { className: "modal-actions", children: [(0, n.jsx)("button", { className: "secondary-action", onClick: a10, type: "button", children: r2("Cancel") }), (0, n.jsx)("button", { className: "primary-action", disabled: !l2, onClick: t10, type: "button", children: r2("Agree and translate") })] })] }) });
  }
  function a6(e10) {
    let { onClose: t10, onCreate: a10, onSignIn: s2 } = e10, { t: i2, dir: r2 } = v(), o2 = eb(t10);
    return (0, n.jsx)("div", { className: "modal-overlay", dir: r2, children: (0, n.jsxs)("div", { "aria-labelledby": "limit-title", "aria-modal": "true", className: "consent-modal", ref: o2, role: "dialog", children: [(0, n.jsx)("span", { className: "consent-icon", "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "lock", size: 24 }) }), (0, n.jsx)("h2", { id: "limit-title", children: i2("You have used your free translations") }), (0, n.jsx)("p", { children: i2("Create a free account to keep translating. Your translations are saved for you, locked with your password so no one else can read them.") }), (0, n.jsxs)("div", { className: "modal-actions", children: [(0, n.jsx)("button", { className: "secondary-action", onClick: s2, type: "button", children: i2("Sign in") }), (0, n.jsx)("button", { className: "primary-action", "data-autofocus": true, onClick: a10, type: "button", children: i2("Create a free account") })] }), (0, n.jsx)("button", { className: "text-link", onClick: t10, type: "button", children: i2("Not now") })] }) });
  }
  function a8(e10) {
    var t10;
    let { go: o2 } = e10, { t: l2, language: h2 } = v(), p2 = k(), [m2, y2] = (0, s.useState)(""), [x2, f2] = (0, s.useState)("es"), [b2, j2] = (0, s.useState)(null), [w2, N2] = (0, s.useState)(null), [C2, S2] = (0, s.useState)(false), [M2, A2] = (0, s.useState)(null), [T2, L2] = (0, s.useState)(false), [I2, P2] = (0, s.useState)("idle"), [E2, z2] = (0, s.useState)(0), [K2, $2] = (0, s.useState)(false), [F2, W2] = (0, s.useState)(false), [D2, H2] = (0, s.useState)([]), [R2, O2] = (0, s.useState)(false), Y2 = (0, s.useRef)(null), U2 = d(x2), G2 = (function(e11) {
      let [t11, a10] = (0, s.useState)(false);
      return (0, s.useEffect)(() => {
        if (!("speechSynthesis" in window)) return;
        let t12 = e11.split("-")[0].toLowerCase(), n2 = () => a10(window.speechSynthesis.getVoices().some((e12) => e12.lang.toLowerCase().replace("_", "-").startsWith(t12)));
        return n2(), window.speechSynthesis.addEventListener("voiceschanged", n2), () => window.speechSynthesis.removeEventListener("voiceschanged", n2);
      }, [e11]), t11;
    })(U2.bcp47);
    (0, s.useEffect)(() => {
      let e11 = u("target-language");
      c(e11) ? f2(e11) : c(h2) && "en" !== h2 ? f2(h2) : f2("es");
    }, [h2]), (0, s.useEffect)(() => {
      "en" !== x2 && a0(x2);
    }, [x2]);
    let B2 = tu(), q2 = B2.enabled && !B2.session, [V2, Z2] = (0, s.useState)(0), [_2, Q2] = (0, s.useState)(false);
    (0, s.useEffect)(() => Z2(tM()), []);
    let J2 = Math.max(0, 5 - V2), X2 = (e11) => {
      if (j2(e11), B2.session) {
        var t11;
        t11 = { targetLanguage: e11.targetLanguage, original: e11.original, plainEnglish: e11.plainEnglish, translated: e11.translated }, tp() && g("history", JSON.stringify([{ ...t11, at: (/* @__PURE__ */ new Date()).toISOString() }, ...tS()].slice(0, 50)));
      } else q2 && (g("free-translations", String(tM() + 1)), Z2(tM()));
      requestAnimationFrame(() => {
        var e12;
        return null == (e12 = document.getElementById("translation-results")) ? void 0 : e12.focus({ preventScroll: false });
      });
    }, ee2 = async (e11) => {
      var t11, n2, s2, i2;
      let r2, o3, l3 = e11.replace(/\r/g, "").replace(/([.!?])\s+(?=[A-Z0-9"“(])/g, "$1\n").split(/\n+/).map((e12) => e12.trim()).filter(Boolean), c2 = l3.map((e12) => {
        var t12;
        let a10;
        return (a10 = (t12 = (function(e13) {
          let t13 = e13;
          for (let [e14, a11] of aW) t13 = t13.replace(e14, a11);
          return t13.charAt(0).toUpperCase() + t13.slice(1);
        })(e12)).replace(/[^A-Za-z]/g, "")).length < 4 || a10.replace(/[^A-Z]/g, "").length / a10.length < 0.6 ? t12 : t12.toLowerCase().replace(/\b[a-z]+\b/g, (e13) => aD.has(e13.toUpperCase()) ? e13.toUpperCase() : e13).replace(/(\d)\s?([fc])\b/g, (e13, t13, a11) => `${t13} ${a11.toUpperCase()}`).replace(/\bml\b/g, "mL").replace(/(^\s*|[.!?]\s+)([a-z])/g, (e13, t13, a11) => t13 + a11.toUpperCase());
      }), d2 = { original: l3, detectedLanguage: "en", plainEnglish: c2, targetLanguage: x2 };
      if ("en" === x2) return void X2({ ...d2, translated: c2, numbersVerified: true, engine: "browser" });
      let h3 = await aZ(x2), u2 = [];
      for (; "none" !== h3; ) try {
        u2 = await (t11 = h3, n2 = (e12) => A2(e12 < 1 ? e12 : null), "browser" === t11 ? a_(c2, x2, n2) : (function(e12, t12, n3) {
          let s3 = aG[t12];
          if (!s3) return Promise.reject(Error("unavailable"));
          let i3 = ++aQ, r3 = aJ();
          return new Promise((t13, o4) => {
            let l4 = setTimeout(() => u3(), 6e4), c3 = () => {
              clearTimeout(l4), l4 = setTimeout(() => u3(), 6e4);
            }, d3 = () => {
              clearTimeout(l4), r3.removeEventListener("message", h4), r3.removeEventListener("error", u3);
            }, h4 = (e13) => {
              let a10 = e13.data;
              if ("progress" === a10.type) {
                if (a10.model !== s3.id) return;
                c3(), n3(a10.fraction);
                return;
              }
              a10.id === i3 && (c3(), "ready" === a10.type ? n3(1) : "done" === a10.type ? (d3(), t13(a10.lines)) : "error" === a10.type && (d3(), o4(Error(a10.message))));
            }, u3 = () => {
              d3(), null == a || a.terminate(), a = void 0, o4(Error("worker_failed"));
            };
            r3.addEventListener("message", h4), r3.addEventListener("error", u3), r3.postMessage({ id: i3, model: s3.id, prefix: s3.prefix ?? "", lines: e12 });
          });
        })(c2, x2, n2));
        break;
      } catch {
        h3 = "browser" === h3 && aV(x2) ? "model" : "none";
      } finally {
        A2(null);
      }
      X2({ ...d2, translated: u2, numbersVerified: !u2.length || (s2 = c2.join(" "), i2 = u2.join(" "), r2 = aR(s2), o3 = aR(i2), r2.length === o3.length && r2.every((e12, t12) => e12 === o3[t12])), engine: h3 });
    }, et2 = async (e11) => {
      S2(true), N2(null), j2(null), L2(false), $2(false);
      try {
        await ee2(e11);
      } catch {
        N2("service_error");
      } finally {
        S2(false), A2(null);
      }
    }, ea2 = async (e11) => {
      if (e11) {
        P2("reading"), z2(0), j2(null), N2(null);
        try {
          let t11 = (await aY(e11, z2)).slice(0, 3e3);
          if (!t11.trim()) throw Error("empty");
          y2(t11), H2([]), O2(false), P2("done"), requestAnimationFrame(() => {
            var e12;
            return null == (e12 = Y2.current) ? void 0 : e12.focus();
          });
        } catch {
          P2("failed");
        }
      }
    }, en2 = async () => {
      let e11 = (() => {
        if (!b2) return "";
        let e12 = (e13) => e13.map((e14, t12) => `${t12 + 1}. ${e14}`).join("\n"), t11 = [`${l2("Plain English")}:
${e12(b2.plainEnglish)}`];
        return "en" !== b2.targetLanguage && b2.translated.length && t11.push(`${U2.native}:
${e12(b2.translated)}`), t11.push(l2("Please confirm the medicine, dose, and timing with your pharmacist.")), t11.join("\n\n");
      })();
      try {
        if (navigator.share) return void await navigator.share({ title: l2("My medical instructions"), text: e11 });
        await navigator.clipboard.writeText(e11), $2(true);
      } catch {
      }
    }, es2 = function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t11 = (e11.textOverride ?? m2).trim();
      if (t11 && !C2) {
        var a10;
        if (!e11.skipIdentifierCheck && !R2) {
          let e12 = tW(t11);
          if (e12.length > 0) return void H2(e12);
        }
        if (q2 && tM() >= 5) return void Q2(true);
        if (!(null == (a10 = u("translation-consent")) ? void 0 : a10.startsWith("v2"))) return void W2(true);
        et2(t11);
      }
    }, ei2 = Array.from(new Set(D2.map((e11) => e11.kind))), er2 = b2 ? i.find((e11) => e11.google && b2.detectedLanguage.startsWith(e11.google.split("-")[0])) : void 0;
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(tT, { eyebrow: l2("Medical Translation"), title: l2("Understand your medical instructions"), description: l2("Paste instructions from your doctor, hospital, or pharmacy. Keystone rewrites them in plain language and translates them.") }), (0, n.jsxs)("div", { className: "privacy-note", children: [(0, n.jsx)(eo, { name: "lock", size: 18 }), (0, n.jsxs)("span", { children: [(0, n.jsx)("strong", { children: l2("Private by design.") }), " ", l2("Your text is translated right here on your device. It is never sent to Keystone or saved.")] })] }), (0, n.jsxs)("section", { className: "translation-workspace text-only", children: [(0, n.jsxs)("div", { className: "method-card type-method", children: [(0, n.jsxs)("div", { className: "method-title", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "document", size: 18 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { children: l2("Type or paste") }), (0, n.jsx)("p", { children: l2("Enter the instructions in English, exactly as they were given to you.") })] })] }), (0, n.jsx)("label", { htmlFor: "instruction-text", children: l2("Medical instructions") }), (0, n.jsx)("textarea", { "aria-describedby": "character-count identifier-tip", id: "instruction-text", maxLength: 3e3, placeholder: l2("Type or paste your medical instructions here…"), ref: Y2, spellCheck: false, autoComplete: "off", value: m2, onChange: (e11) => {
      y2(e11.target.value), j2(null), N2(null), H2([]), O2(false);
    } }), (0, n.jsxs)("small", { className: "character-count", id: "character-count", children: [m2.length.toLocaleString(), " / ", 3e3.toLocaleString()] }), (0, n.jsxs)("div", { className: "photo-row", children: [(0, n.jsxs)("label", { className: `secondary-action photo-button ${"reading" === I2 ? "busy" : ""}`, children: [(0, n.jsx)(eo, { name: "camera", size: 18 }), (0, n.jsx)("span", { children: "reading" === I2 ? l2("Reading your photo…") : l2("Use a photo of the label or paper") }), (0, n.jsx)("input", { accept: "image/*", disabled: "reading" === I2, onChange: (e11) => {
      var t11;
      ea2(null == (t11 = e11.target.files) ? void 0 : t11[0]), e11.target.value = "";
    }, type: "file" })] }), "reading" === I2 && (0, n.jsx)("span", { className: "translation-download-bar photo-bar", "aria-hidden": "true", children: (0, n.jsx)("span", { style: { width: `${Math.max(4, Math.round(100 * E2))}%` } }) }), (0, n.jsx)("p", { className: "photo-note", role: "status", children: "done" === I2 ? l2("Check that the text matches your paper and fix any mistakes before you continue.") : "failed" === I2 ? l2("Keystone could not read this photo. Try again in good light with the paper flat, or type the text.") : "reading" === I2 ? l2("The photo stays on your device. The first time can take a minute.") : "" })] })] }), (0, n.jsxs)("div", { className: "local-processing-note", id: "identifier-tip", children: [(0, n.jsx)(eo, { name: "insurance", size: 22 }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: l2("Leave out personal details") }), (0, n.jsx)("p", { children: l2("You only need the instructions. Keystone checks for names, phone numbers, birth dates, and record numbers, and offers to remove them.") })] })] })] }), D2.length > 0 && (0, n.jsxs)("section", { className: "identifier-review", role: "alert", "aria-labelledby": "identifier-title", children: [(0, n.jsx)("span", { "aria-hidden": "true", children: (0, n.jsx)(eo, { name: "warning", size: 22 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("h2", { id: "identifier-title", children: l2("This text may include personal details") }), (0, n.jsx)("p", { children: l2("Keystone found information that could identify you. Remove it first?") }), (0, n.jsx)("ul", { children: ei2.map((e11) => (0, n.jsx)("li", { children: l2(a1[e11]) }, e11)) }), (0, n.jsxs)("div", { className: "identifier-actions", children: [(0, n.jsx)("button", { className: "primary-action", onClick: () => {
      let e11 = (function(e12, t11) {
        let a10 = e12;
        for (let e13 of [...t11].sort((e14, t12) => t12.start - e14.start)) a10 = `${a10.slice(0, e13.start)}[removed]${a10.slice(e13.end)}`;
        return a10;
      })(m2, D2);
      y2(e11), H2([]), O2(true), es2({ skipIdentifierCheck: true, textOverride: e11 });
    }, type: "button", children: l2("Remove them for me") }), (0, n.jsx)("button", { className: "secondary-action", onClick: () => {
      var e11;
      H2([]), null == (e11 = Y2.current) || e11.focus();
    }, type: "button", children: l2("Edit myself") }), (0, n.jsx)("button", { className: "text-link", onClick: () => {
      H2([]), O2(true), es2({ skipIdentifierCheck: true });
    }, type: "button", children: l2("Continue anyway") })] })] })] }), (0, n.jsxs)("section", { className: "translation-submit", children: [(0, n.jsx)("label", { htmlFor: "output-language", children: l2("Translate into") }), (0, n.jsxs)("div", { className: "language-select", children: [(0, n.jsx)(eo, { name: "globe", size: 19 }), (0, n.jsx)("select", { id: "output-language", value: x2, onChange: (e11) => {
      var t11;
      f2(t11 = e11.target.value), g("target-language", t11), j2(null);
    }, children: r.map((e11) => (0, n.jsxs)("option", { value: e11.code, children: [e11.native, p2(e11.code) !== e11.native ? ` — ${p2(e11.code)}` : ""] }, e11.code)) }), (0, n.jsx)(eo, { name: "chevron", size: 16 })] }), (0, n.jsxs)("button", { className: "primary-action", disabled: !m2.trim() || C2, onClick: () => es2(), type: "button", children: [(0, n.jsx)(eo, { name: "sparkle", size: 18 }), " ", C2 ? l2("Translating…") : l2("Simplify & Translate")] }), q2 && (0, n.jsxs)("p", { className: "free-left", children: [l2("Free translations left without an account:"), " ", (0, n.jsx)("strong", { children: J2 }), " ", (0, n.jsx)("button", { className: "text-link", onClick: () => o2("account"), type: "button", children: l2("Create a free account") })] })] }), null !== M2 && (0, n.jsxs)("p", { className: "translation-download", role: "status", children: [(0, n.jsx)("span", { className: "translation-download-bar", "aria-hidden": "true", children: (0, n.jsx)("span", { style: { width: `${Math.round(100 * M2)}%` } }) }), l2("Downloading the translation files for this language. This happens only once."), " ", (0, n.jsxs)("span", { dir: "ltr", children: [Math.round(100 * M2), "%"] })] }), w2 && (0, n.jsxs)("p", { className: "translation-error", role: "alert", children: [(0, n.jsx)(eo, { name: "warning", size: 18 }), " ", l2(a2[w2])] }), (0, n.jsx)("section", { className: `results-panel ${b2 ? "visible" : ""}`, id: "translation-results", "aria-live": "polite", tabIndex: -1, children: b2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)("div", { className: "results-heading", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "check", size: 16 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("p", { children: l2("Translation complete") }), (0, n.jsx)("h2", { children: l2("Your instructions, made clearer") })] })] }), (0, n.jsx)("span", { lang: U2.bcp47, children: U2.native })] }), !b2.numbersVerified && (0, n.jsxs)("div", { className: "numbers-warning", role: "alert", children: [(0, n.jsx)(eo, { name: "warning", size: 20 }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: l2("Check the numbers carefully") }), (0, n.jsx)("p", { children: l2("Some numbers in the translation do not match the original. Confirm every dose, time, and number of days with your pharmacist.") })] })] }), (0, n.jsxs)("div", { className: `result-grid ${"en" === b2.targetLanguage ? "two" : ""}`, children: [(0, n.jsxs)("article", { children: [(0, n.jsxs)("p", { children: [l2("Original"), er2 && "en" !== er2.code ? ` · ${er2.native}` : ""] }), (0, n.jsx)("h3", { children: l2("What you entered") }), (0, n.jsx)("div", { lang: (null == er2 ? void 0 : er2.bcp47) ?? b2.detectedLanguage, dir: "auto", children: b2.original.map((e11, t11) => (0, n.jsx)("p", { children: e11 }, `${t11}-${e11}`)) })] }), (0, n.jsxs)("article", { className: "plain-result", children: [(0, n.jsx)("p", { children: l2("Plain English") }), (0, n.jsx)("h3", { children: l2("What this means for you") }), (0, n.jsx)("ol", { lang: "en", dir: "ltr", children: b2.plainEnglish.map((e11, t11) => (0, n.jsx)("li", { children: e11 }, `${t11}-${e11}`)) })] }), "en" !== b2.targetLanguage && "none" === b2.engine && (0, n.jsxs)("article", { className: "translated-result fallback-result", children: [(0, n.jsx)("p", { lang: U2.bcp47, children: U2.native }), (0, n.jsx)("h3", { children: l2("Translate the plain-English version") }), (0, n.jsx)("p", { className: "fallback-text", children: l2("This browser cannot translate into this language on your device. You can copy the plain-English version and paste it into Google Translate, a free website.") }), (0, n.jsxs)("a", { className: "primary-action", href: (t10 = U2.google ?? U2.code, `https://translate.google.com/?sl=en&tl=${encodeURIComponent(t10)}&op=translate`), onClick: () => {
      var e11;
      null == (e11 = navigator.clipboard) || e11.writeText(b2.plainEnglish.join("\n")).then(() => L2(true)).catch(() => void 0);
    }, rel: "noopener noreferrer", target: "_blank", children: [(0, n.jsx)(eo, { name: "external", size: 17 }), " ", l2("Copy and open Google Translate")] }), T2 && (0, n.jsxs)("small", { className: "fallback-copied", role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 15 }), " ", l2("Copied. Paste it into Google Translate.")] }), (0, n.jsx)("small", { className: "machine-note", children: l2("Google will receive the text you paste. Leave out personal details.") }), b2.targetLanguage in aU && (0, n.jsx)("small", { className: "machine-note", children: l2("Chrome or Edge on a computer can translate into this language right on the device.") })] }), "en" !== b2.targetLanguage && "none" !== b2.engine && (0, n.jsxs)("article", { className: "translated-result", children: [(0, n.jsx)("p", { lang: U2.bcp47, children: U2.native }), (0, n.jsx)("h3", { children: l2("Your translation") }), (0, n.jsx)("ol", { lang: U2.bcp47, dir: U2.rtl ? "rtl" : "ltr", children: b2.translated.map((e11, t11) => (0, n.jsx)("li", { children: e11 }, `${t11}-${e11}`)) }), G2 ? (0, n.jsxs)("button", { onClick: () => {
      if (!b2 || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      let e11 = new SpeechSynthesisUtterance(b2.translated.join(" "));
      e11.lang = U2.bcp47, e11.rate = 0.9, window.speechSynthesis.speak(e11);
    }, type: "button", children: [(0, n.jsx)(eo, { name: "headphones", size: 18 }), " ", l2("Listen")] }) : (0, n.jsx)("small", { className: "voice-note", children: l2("Read-aloud is not available for this language on this device.") }), (0, n.jsx)("small", { className: "machine-note", children: "browser" === b2.engine ? l2("Translated on your device by your browser's built-in translator. It may contain mistakes.") : "model" === b2.engine ? l2("Translated on your device by an open-source translation model. It may contain mistakes.") : l2("Translated automatically. It may contain mistakes.") })] })] }), (0, n.jsxs)("div", { className: "result-actions", children: [(0, n.jsxs)("button", { className: "secondary-action", onClick: () => {
      document.body.dataset.print = "results";
      let e11 = () => {
        delete document.body.dataset.print, window.removeEventListener("afterprint", e11);
      };
      window.addEventListener("afterprint", e11), window.print();
    }, type: "button", children: [(0, n.jsx)(eo, { name: "printer", size: 18 }), " ", l2("Print in large type")] }), (0, n.jsxs)("button", { className: "secondary-action", onClick: () => void en2(), type: "button", children: [(0, n.jsx)(eo, { name: "share", size: 18 }), " ", l2("Send to family or a caregiver")] }), K2 && (0, n.jsxs)("small", { role: "status", children: [(0, n.jsx)(eo, { name: "check", size: 15 }), " ", l2("Copied. Paste it into a text or email.")] })] }), (0, n.jsxs)("div", { className: "verification-note", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "care", size: 20 }) }), (0, n.jsxs)("div", { children: [(0, n.jsx)("strong", { children: l2("Please verify before you act") }), (0, n.jsx)("p", { children: l2("Ask your clinician or pharmacist to confirm that this summary matches your original instructions, especially the medicine, dose, timing, and warnings.") })] })] }), (0, n.jsx)("p", { className: "medical-disclaimer", children: l2("This explanation helps you understand your instructions but does not replace advice from your healthcare professional.") })] }) : (0, n.jsxs)("div", { className: "empty-result", children: [(0, n.jsx)("span", { children: (0, n.jsx)(eo, { name: "translate", size: 27 }) }), (0, n.jsx)("h2", { children: l2("Your clear explanation will appear here") }), (0, n.jsx)("p", { children: l2("Paste your instructions, choose a language, then select “Simplify & Translate.”") })] }) }), _2 && (0, n.jsx)(a6, { onClose: () => Q2(false), onCreate: () => {
      Q2(false), o2("account");
    }, onSignIn: () => {
      Q2(false), o2("sign-in");
    } }), F2 && (0, n.jsx)(a4, { onAgree: () => {
      g("translation-consent", `v2 ${(/* @__PURE__ */ new Date()).toISOString()}`), W2(false), es2({ skipIdentifierCheck: true });
    }, onCancel: () => W2(false), openPrivacy: () => {
      W2(false), o2("privacy");
    } })] });
  }
  let a5 = [{ page: "home", label: "Home", icon: "home" }, { page: "translate", label: "Translate", icon: "translate" }, { page: "care", label: "Find Care", icon: "care" }, { page: "coverage", label: "Health Insurance", short: "Insurance", icon: "insurance" }, { page: "financial", label: "Paying for Care", short: "Costs", icon: "bill" }, { page: "settings", label: "Settings", icon: "settings" }];
  function a3() {
    let e10 = window.location.hash.replace(/^#\/?/, "");
    return ac(e10) ? e10 : null;
  }
  function a7(e10) {
    let { page: t10, go: a10, onboarded: r2, priority: o2, onLanguage: l2, preferences: c2, setPreference: d2, onDeleteAll: h2, openEmergency: p2 } = e10, { t: m2, language: y2, dir: x2, machineStatus: f2 } = v(), b2 = (0, s.useRef)(null), [j2, w2] = (0, s.useState)(false);
    (0, s.useLayoutEffect)(() => {
      let e11 = b2.current;
      if (!e11) return;
      let t11 = e11.parentElement ?? e11, a11 = () => e11.scrollWidth <= e11.clientWidth + 1, n2 = () => {
        t11.classList.remove("nav-tight"), e11.classList.remove("nav-compact");
        let n3 = false;
        !a11() && (t11.classList.add("nav-tight"), a11() || (e11.classList.add("nav-compact"), n3 = true)), w2(n3);
      };
      n2();
      let s2 = new ResizeObserver(n2);
      return s2.observe(t11), () => s2.disconnect();
    }, [m2]);
    let k2 = (function(e11) {
      let t11 = ah(e11);
      if (t11) {
        let a11 = ar(t11);
        return a11 ? t9[a11.category].page : e11;
      }
      return "prescriptions" === e11 ? "financial" : e11;
    })(t10), [N2, C2] = (0, s.useState)(null);
    (0, s.useEffect)(() => {
      r2 && "true" !== u("tour-complete") && "home" === t10 && C2(0);
    }, [r2]);
    let S2 = (e11) => {
      C2(e11), a10(eU[e11].page);
    }, M2 = (0, n.jsx)("button", { "aria-label": m2("Larger text"), "aria-pressed": c2.largeText, className: `text-size-button ${c2.largeText ? "on" : ""}`, onClick: () => d2("largeText", !c2.largeText), title: m2("Larger text"), type: "button", children: (0, n.jsx)(eo, { name: "text-size", size: 20 }) }), A2 = (e11, t11) => (0, n.jsx)("select", { "aria-label": m2("Interface language"), className: t11, value: y2, onChange: (e12) => l2(e12.target.value), children: i.map((t12) => (0, n.jsx)("option", { value: t12.code, children: e11 ? t12.short : t12.native }, t12.code)) });
    return r2 ? (0, n.jsxs)("div", { className: `app ${null !== N2 ? "tour-active" : ""}`, dir: x2, children: [(0, n.jsx)("a", { className: "skip-link", href: "#main-content", children: m2("Skip to main content") }), (0, n.jsxs)("aside", { className: "sidebar", children: [(0, n.jsx)("div", { className: "sidebar-head", children: (0, n.jsx)(el, { label: m2("About Keystone"), onClick: () => a10("about"), tagline: m2("Healthcare that puts people first.") }) }), (0, n.jsx)("nav", { "aria-label": m2("Primary navigation"), className: j2 ? "nav-compact" : void 0, ref: b2, children: a5.map((e11) => (0, n.jsxs)("button", { "aria-current": k2 === e11.page ? "page" : void 0, className: k2 === e11.page ? "active" : "", title: j2 ? m2(e11.label) : void 0, "data-tour": e11.page, onClick: () => a10(e11.page), type: "button", children: [(0, n.jsx)(eo, { name: e11.icon, size: 18 }), (0, n.jsx)("span", { children: m2(e11.label) })] }, e11.page)) }), (0, n.jsxs)("div", { className: "sidebar-bottom", children: [(0, n.jsxs)("button", { "aria-label": m2("Emergency help"), className: "emergency-button", onClick: () => p2(), type: "button", children: [(0, n.jsx)(eo, { name: "phone", size: 16 }), (0, n.jsx)("span", { children: m2("Emergency help") })] }), M2, (0, n.jsxs)("label", { className: "sidebar-language", children: [(0, n.jsx)(eo, { name: "globe", size: 17 }), A2(false, "language-full"), A2(true, "language-short")] })] })] }), (0, n.jsxs)("header", { className: "mobile-header", children: [(0, n.jsx)(el, { label: m2("About Keystone"), onClick: () => a10("about") }), (0, n.jsxs)("div", { className: "mobile-header-actions", children: [(0, n.jsxs)("button", { "aria-label": m2("Emergency help"), className: "mobile-emergency-button", onClick: () => p2(), type: "button", children: [(0, n.jsx)(eo, { name: "phone", size: 17 }), (0, n.jsx)("span", { children: "911" })] }), M2, (0, n.jsxs)("label", { children: [(0, n.jsx)(eo, { name: "globe", size: 17 }), A2(true)] })] })] }), (0, n.jsx)("nav", { className: "mobile-tabs", "aria-label": m2("Mobile navigation"), children: a5.map((e11) => (0, n.jsxs)("button", { "aria-current": k2 === e11.page ? "page" : void 0, className: k2 === e11.page ? "active" : "", "data-tour": e11.page, onClick: () => a10(e11.page), type: "button", children: [(0, n.jsx)(eo, { name: e11.icon, size: 19 }), (0, n.jsx)("span", { children: m2(e11.short ?? e11.label) })] }, e11.page)) }), (0, n.jsxs)("main", { className: "app-main", id: "main-content", tabIndex: -1, children: ["unavailable" === f2 && (0, n.jsxs)("div", { className: "machine-banner", role: "status", children: [(0, n.jsx)(eo, { name: "globe", size: 16 }), (0, n.jsx)("span", { children: m2("Some parts of Keystone are not translated into your language yet, so they appear in English.") })] }), (0, n.jsx)(a9, { page: t10, go: a10, priority: o2, onLanguage: l2, preferences: c2, setPreference: d2, startTour: () => S2(0), onDeleteAll: h2 }), (0, n.jsxs)("footer", { className: "app-footer", children: [(0, n.jsxs)("div", { children: [(0, n.jsx)(el, { compact: true }), (0, n.jsx)("span", { children: m2("Healthcare that puts people first.") })] }), (0, n.jsxs)("nav", { "aria-label": m2("Legal and help"), children: [(0, n.jsx)("button", { onClick: () => a10("privacy"), type: "button", children: m2("Privacy Policy") }), (0, n.jsx)("button", { onClick: () => a10("health-data"), type: "button", children: m2("Consumer Health Data Privacy Policy") }), (0, n.jsx)("button", { onClick: () => a10("terms"), type: "button", children: m2("Terms of Use") }), (0, n.jsx)("button", { onClick: () => a10("accessibility"), type: "button", children: m2("Accessibility") }), (0, n.jsx)("button", { onClick: () => a10("language-help"), type: "button", children: m2("Language help") }), (0, n.jsx)("button", { onClick: () => p2("cpr"), type: "button", children: m2("CPR guide") }), (0, n.jsx)("button", { onClick: () => {
      a10("settings"), window.setTimeout(() => {
        var e11;
        return null == (e11 = document.getElementById("install-app")) ? void 0 : e11.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 350);
    }, type: "button", children: m2("Get the app") })] }), (0, n.jsx)("p", { children: m2("Keystone is not a medical provider and does not give medical advice. In an emergency, call 911.") })] })] }), null !== N2 && (0, n.jsx)(eG, { step: N2, close: () => {
      g("tour-complete", "true"), C2(null), a10("home");
    }, back: () => S2(Math.max(0, N2 - 1)), next: () => S2(Math.min(eU.length - 1, N2 + 1)) })] }) : (0, n.jsxs)("div", { className: "app standalone", dir: x2, children: [(0, n.jsx)("a", { className: "skip-link", href: "#main-content", children: m2("Skip to main content") }), (0, n.jsxs)("header", { className: "standalone-header", children: [(0, n.jsx)(el, { label: m2("About Keystone"), onClick: () => a10("about"), tagline: m2("Healthcare that puts people first.") }), (0, n.jsxs)("button", { className: "secondary-action", onClick: () => a10("home"), type: "button", children: [(0, n.jsx)(eo, { name: "arrow", size: 16 }), " ", m2("Back")] })] }), (0, n.jsx)("main", { className: "app-main", id: "main-content", tabIndex: -1, children: (0, n.jsx)(a9, { page: t10, go: a10 }) })] });
  }
  function a9(e10) {
    let { page: t10, go: a10, priority: s2 = "translate", onLanguage: i2, preferences: r2, setPreference: o2, startTour: l2, onDeleteAll: c2 } = e10;
    switch (t10) {
      case "translate":
        return (0, n.jsx)(a8, { go: a10 });
      case "care":
        return (0, n.jsx)(ak, { go: a10 });
      case "coverage":
        return (0, n.jsx)(ax, { go: a10 });
      case "financial":
        return (0, n.jsx)(aN, { go: a10 });
      case "prescriptions":
        return (0, n.jsx)(aC, { go: a10 });
      case "settings":
        return (0, n.jsx)(aF, { onLanguage: i2 ?? (() => void 0), largeText: (null == r2 ? void 0 : r2.largeText) ?? false, onLargeText: (e11) => null == o2 ? void 0 : o2("largeText", e11), highContrast: (null == r2 ? void 0 : r2.highContrast) ?? false, onHighContrast: (e11) => null == o2 ? void 0 : o2("highContrast", e11), startTour: l2 ?? (() => void 0), go: a10, onDeleteAll: c2 ?? (() => void 0) });
      case "privacy":
        return (0, n.jsx)(tU, { go: a10 });
      case "health-data":
        return (0, n.jsx)(tG, {});
      case "terms":
        return (0, n.jsx)(tB, {});
      case "accessibility":
        return (0, n.jsx)(tq, { go: a10 });
      case "language-help":
        return (0, n.jsx)(tZ, {});
      case "about":
        return (0, n.jsx)(e4, { go: a10 });
      case "medical-info":
        return (0, n.jsx)(tE, {});
      case "account":
        return (0, n.jsx)(t$, { go: a10 });
      case "sign-in":
        return (0, n.jsx)(t$, { go: a10, start: "sign-in" });
      default: {
        let e11 = ah(t10);
        if (e11) return (0, n.jsx)(aw, { id: e11, go: a10 });
        return (0, n.jsx)(tA, { go: a10, priority: s2 });
      }
    }
  }
  e.s(["default", 0, function() {
    (0, s.useEffect)(() => {
      let e11 = (e12) => {
        e12.preventDefault(), aM = e12, aL();
      }, t11 = () => {
        aM = null, aA = true, aL();
      };
      return window.addEventListener("beforeinstallprompt", e11), window.addEventListener("appinstalled", t11), "serviceWorker" in navigator && window.self === window.top && navigator.serviceWorker.register(`${aS}/sw.js`, { scope: `${aS}/` }).then(() => navigator.serviceWorker.ready).then((e12) => {
        var t12;
        let a11 = performance.getEntriesByType("resource").map((e13) => e13.name).filter((e13) => e13.startsWith(window.location.origin));
        null == (t12 = e12.active) || t12.postMessage({ type: "CACHE_URLS", urls: [window.location.href, ...a11] });
      }).catch(() => void 0), () => {
        window.removeEventListener("beforeinstallprompt", e11), window.removeEventListener("appinstalled", t11);
      };
    }, []);
    let [e10, t10] = (0, s.useState)(false), [a10, r2] = (0, s.useState)("en"), [o2, c2] = (0, s.useState)(false), [p2, m2] = (0, s.useState)("translate"), [y2, x2] = (0, s.useState)("home"), [f2, b2] = (0, s.useState)({ largeText: false, highContrast: false }), [j2, v2] = (0, s.useState)(null);
    (0, s.useEffect)(() => {
      let e11 = u("language");
      if (l(e11)) r2(e11);
      else {
        var a11;
        let e12 = (null == (a11 = navigator.language) ? void 0 : a11.toLowerCase()) ?? "en", t11 = i.find((t12) => e12.startsWith(t12.bcp47.split("-")[0].toLowerCase()));
        t11 && r2(t11.code);
      }
      c2("true" === u("onboarding-complete"));
      let n2 = u("priority");
      n2 && ac(n2) && m2(n2), b2({ largeText: "true" === u("large-text"), highContrast: "true" === u("high-contrast") }), x2(a3() ?? "home"), "#/cpr" === window.location.hash && v2("cpr"), t10(true);
      let s2 = () => {
        "#/cpr" === window.location.hash && v2("cpr"), x2(a3() ?? "home");
      };
      return window.addEventListener("hashchange", s2), () => window.removeEventListener("hashchange", s2);
    }, []), (0, s.useEffect)(() => {
      let e11 = document.documentElement, t11 = d(a10);
      e11.lang = t11.bcp47, e11.dir = t11.rtl ? "rtl" : "ltr", e11.classList.toggle("text-large", f2.largeText), e11.classList.toggle("contrast-high", f2.highContrast);
    }, [a10, f2]);
    let k2 = (0, s.useCallback)((e11) => {
      x2(e11);
      let t11 = "home" === e11 ? "" : `#/${e11}`;
      window.location.hash !== t11 && window.history.pushState(null, "", t11 || window.location.pathname + window.location.search), window.scrollTo({ top: 0, behavior: "smooth" }), requestAnimationFrame(() => {
        var e12;
        return null == (e12 = document.getElementById("main-content")) ? void 0 : e12.focus({ preventScroll: true });
      });
    }, []), N2 = (e11) => {
      r2(e11), g("language", e11);
    }, C2 = (e11, t11) => {
      b2((a11) => ({ ...a11, [e11]: t11 })), g("largeText" === e11 ? "large-text" : "high-contrast", String(t11));
    };
    return e10 ? (0, n.jsxs)(w, { language: a10, children: [o2 || al.includes(y2) ? (0, n.jsx)(a7, { page: y2, go: k2, onboarded: o2, priority: p2, onLanguage: N2, preferences: f2, setPreference: C2, onDeleteAll: () => {
      try {
        let e11 = [];
        for (let t11 = 0; t11 < window.localStorage.length; t11 += 1) {
          let a11 = window.localStorage.key(t11);
          a11 && (a11.startsWith(h) || a11.startsWith("anthropos-")) && e11.push(a11);
        }
        e11.forEach((e12) => window.localStorage.removeItem(e12)), window.sessionStorage.clear();
      } catch {
      }
      r2("en"), c2(false), m2("translate"), b2({ largeText: false, highContrast: false }), k2("home");
    }, openEmergency: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "numbers";
      return v2(e11);
    } }) : (0, n.jsx)(t1, { largeText: f2.largeText, onLargeText: (e11) => C2("largeText", e11), onLanguage: N2, openLegal: k2, onComplete: (e11, t11) => {
      m2(e11), c2(true), g("priority", e11), g("onboarding-answers", JSON.stringify(t11)), g("onboarding-complete", "true"), g("terms-accepted", (/* @__PURE__ */ new Date()).toISOString()), k2("home");
    } }), j2 && (0, n.jsx)(eW, { initialView: j2, onClose: () => {
      v2(null), "#/cpr" === window.location.hash && window.history.replaceState(null, "", window.location.pathname);
    } })] }) : (0, n.jsx)("div", { className: "app-loading", "aria-busy": "true", children: (0, n.jsx)(el, {}) });
  }], 10164);
}]);
