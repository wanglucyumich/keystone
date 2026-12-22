(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 81978, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { cancelIdleCallback: function() {
      return a;
    }, requestIdleCallback: function() {
      return i;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let i = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e2) {
      let t2 = Date.now();
      return self.setTimeout(function() {
        e2({ didTimeout: false, timeRemaining: function() {
          return Math.max(0, 50 - (Date.now() - t2));
        } });
      }, 1);
    }, a = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e2) {
      return clearTimeout(e2);
    };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 77589, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { default: function() {
      return v;
    }, handleClientScriptLoad: function() {
      return _;
    }, initScriptLoader: function() {
      return h;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let i = e.r(36437), a = e.r(56421), u = e.r(88261), o = i._(e.r(20738)), c = a._(e.r(80528)), s = e.r(56213), d = e.r(84850), f = e.r(81978), p = e.r(68158), y = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set(), b = (e2) => {
      let { src: t2, id: r2, onLoad: n2 = () => {
      }, onReady: l2 = null, dangerouslySetInnerHTML: i2, children: a2 = "", strategy: u2 = "afterInteractive", onError: c2, stylesheets: s2 } = e2, f2 = r2 || t2;
      if (f2 && g.has(f2)) return;
      if (y.has(t2)) {
        g.add(f2), y.get(t2).then(n2, c2);
        return;
      }
      let p2 = () => {
        l2 && l2(), g.add(f2);
      }, b2 = document.createElement("script"), _2 = new Promise((e3, t3) => {
        b2.addEventListener("load", function(t4) {
          e3(), n2 && n2.call(this, t4), p2();
        }), b2.addEventListener("error", function(e4) {
          t3(e4);
        });
      }).catch(function(e3) {
        c2 && c2(e3);
      });
      i2 ? (b2.innerHTML = i2.__html || "", p2()) : a2 ? (b2.textContent = "string" == typeof a2 ? a2 : Array.isArray(a2) ? a2.join("") : "", p2()) : t2 && (b2.src = t2, y.set(t2, _2)), (0, d.setAttributesFromProps)(b2, e2), "worker" === u2 && b2.setAttribute("type", "text/partytown"), b2.setAttribute("data-nscript", u2), s2 && ((e3) => {
        if (o.default.preinit) return e3.forEach((e4) => {
          o.default.preinit(e4, { as: "style" });
        });
        if ("u" > typeof window) {
          let t3 = document.head;
          e3.forEach((e4) => {
            let r3 = document.createElement("link");
            r3.type = "text/css", r3.rel = "stylesheet", r3.href = e4, t3.appendChild(r3);
          });
        }
      })(s2), document.body.appendChild(b2);
    };
    function _(e2) {
      let { strategy: t2 = "afterInteractive" } = e2;
      "lazyOnload" === t2 ? window.addEventListener("load", () => {
        (0, f.requestIdleCallback)(() => b(e2));
      }) : b(e2);
    }
    function h(e2) {
      e2.forEach(_), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach((e3) => {
        let t2 = e3.id || e3.getAttribute("src");
        g.add(t2);
      });
    }
    function m(e2) {
      let { id: t2, src: r2 = "", onLoad: n2 = () => {
      }, onReady: l2 = null, strategy: i2 = "afterInteractive", onError: a2, stylesheets: d2, ...y2 } = e2, { updateScripts: _2, scripts: h2, getIsSsr: m2, appDir: v2, nonce: O } = (0, c.useContext)(s.HeadManagerContext);
      O = y2.nonce || O;
      let I = (0, c.useRef)(false);
      (0, c.useEffect)(() => {
        let e3 = t2 || r2;
        I.current || (l2 && e3 && g.has(e3) && l2(), I.current = true);
      }, [l2, t2, r2]);
      let E = (0, c.useRef)(false);
      if ((0, c.useEffect)(() => {
        if (!E.current) {
          if ("afterInteractive" === i2) b(e2);
          else "lazyOnload" === i2 && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => b(e2)) : window.addEventListener("load", () => {
            (0, f.requestIdleCallback)(() => b(e2));
          }));
          E.current = true;
        }
      }, [e2, i2]), ("beforeInteractive" === i2 || "worker" === i2) && (_2 ? (h2[i2] = (h2[i2] || []).concat([{ id: t2, src: r2, onLoad: n2, onReady: l2, onError: a2, ...y2, nonce: O }]), _2(h2)) : m2 && m2() ? g.add(t2 || r2) : m2 && !m2() && b({ ...e2, nonce: O })), v2) {
        if (d2 && d2.forEach((e3) => {
          o.default.preinit(e3, { as: "style" });
        }), "beforeInteractive" === i2) if (!r2) return y2.dangerouslySetInnerHTML && (y2.children = y2.dangerouslySetInnerHTML.__html, delete y2.dangerouslySetInnerHTML), (0, u.jsx)("script", { nonce: O, dangerouslySetInnerHTML: { __html: `(self.__next_s=self.__next_s||[]).push(${(0, p.htmlEscapeJsonString)(JSON.stringify([0, { ...y2, id: t2 }]))})` } });
        else return o.default.preload(r2, y2.integrity ? { as: "script", integrity: y2.integrity, nonce: O, crossOrigin: y2.crossOrigin } : { as: "script", nonce: O, crossOrigin: y2.crossOrigin }), (0, u.jsx)("script", { nonce: O, dangerouslySetInnerHTML: { __html: `(self.__next_s=self.__next_s||[]).push(${(0, p.htmlEscapeJsonString)(JSON.stringify([r2, { ...y2, id: t2 }]))})` } });
        "afterInteractive" === i2 && r2 && o.default.preload(r2, y2.integrity ? { as: "script", integrity: y2.integrity, nonce: O, crossOrigin: y2.crossOrigin } : { as: "script", nonce: O, crossOrigin: y2.crossOrigin });
      }
      return null;
    }
    Object.defineProperty(m, "__nextScript", { value: true });
    let v = m;
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 68158, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { ESCAPE_REGEX: function() {
      return a;
    }, htmlEscapeAttributeString: function() {
      return s;
    }, htmlEscapeJsonString: function() {
      return c;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let i = { "&": "\\u0026", ">": "\\u003e", "<": "\\u003c", "\u2028": "\\u2028", "\u2029": "\\u2029" }, a = /[&><\u2028\u2029]/g, u = { "&": "&amp;", '"': "&quot;", "'": "&#39;", "<": "&lt;", ">": "&gt;" }, o = /[&"'<>]/g;
    function c(e2) {
      return e2.replace(a, (e3) => i[e3]);
    }
    function s(e2) {
      return e2.replace(o, (e3) => u[e3]);
    }
  }]);
})();
