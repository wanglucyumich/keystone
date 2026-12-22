(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 62036, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true });
    var n = { default: function() {
      return m;
    }, useLinkStatus: function() {
      return b;
    } };
    for (var o in n) Object.defineProperty(r, o, { enumerable: true, get: n[o] });
    let u = e.r(56421), a = e.r(88261), i = u._(e.r(80528)), l = e.r(63700), c = e.r(37302), s = e.r(41418), f = e.r(96075), p = e.r(77688), d = e.r(51549), h = e.r(98324), g = e.r(83332), y = e.r(89620);
    function m(t2) {
      var r2;
      let n2, o2, u2, [m2, b2] = (0, i.useOptimistic)(h.IDLE_LINK_STATUS), P = (0, i.useRef)(null), { href: S, as: E, children: C, prefetch: _ = null, passHref: j, replace: O, shallow: T, scroll: x, onClick: L, onMouseEnter: N, onTouchStart: R, legacyBehavior: w = false, onNavigate: $, transitionTypes: A, ref: M, unstable_dynamicOnHover: U, ...I } = t2;
      n2 = C, w && ("string" == typeof n2 || "number" == typeof n2) && (n2 = (0, a.jsx)("a", { children: n2 }));
      let k = i.default.useContext(c.AppRouterContext), B = false !== _, F = false === _ ? "none" : true === _ ? "full" : "auto", K = "none" !== F ? "auto" === F ? y.FetchStrategy.PPR : y.FetchStrategy.Full : y.FetchStrategy.PPR, D = "string" == typeof (r2 = E || S) ? r2 : (0, l.formatUrl)(r2);
      if (w) {
        if ((null == n2 ? void 0 : n2.$$typeof) === /* @__PURE__ */ Symbol.for("react.lazy")) throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");
        o2 = i.default.Children.only(n2);
      }
      let z = w ? o2 && "object" == typeof o2 && o2.ref : M, W, q = i.default.useCallback((e2) => (null !== k && (P.current = (0, h.mountLinkInstance)(e2, D, k, K, B, b2, W)), () => {
        P.current && ((0, h.unmountLinkForCurrentNavigation)(P.current), P.current = null), (0, h.unmountPrefetchableInstance)(e2);
      }), [B, D, k, K, b2, W]), J = { ref: (0, s.useMergedRef)(q, z), onClick(t3) {
        w || "function" != typeof L || L(t3), w && o2.props && "function" == typeof o2.props.onClick && o2.props.onClick(t3), !k || t3.defaultPrevented || (function(t4, r3, n3, o3, u3, a2, i2) {
          let l2 = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : "none";
          if ("u" > typeof window) {
            let c2, { nodeName: s2 } = t4.currentTarget;
            if ("A" === s2.toUpperCase() && ((c2 = t4.currentTarget.getAttribute("target")) && "_self" !== c2 || t4.metaKey || t4.ctrlKey || t4.shiftKey || t4.altKey || t4.nativeEvent && 2 === t4.nativeEvent.which) || t4.currentTarget.hasAttribute("download")) return;
            if (!(0, g.isLocalURL)(r3)) {
              o3 && (t4.preventDefault(), location.replace(r3));
              return;
            }
            if (t4.preventDefault(), a2) {
              let e2 = false;
              if (a2({ preventDefault: () => {
                e2 = true;
              } }), e2) return;
            }
            let { navigate: f2 } = e.r(69105);
            f2(r3, o3 ? "replace" : "push", false === u3 ? d.ScrollBehavior.NoScroll : d.ScrollBehavior.Default, n3.current, i2, l2);
          }
        })(t3, D, P, O, x, $, A, F);
      }, onMouseEnter(e2) {
        w || "function" != typeof N || N(e2), w && o2.props && "function" == typeof o2.props.onMouseEnter && o2.props.onMouseEnter(e2), k && B && (0, h.onNavigationIntent)(e2.currentTarget, true === U);
      }, onTouchStart: function(e2) {
        w || "function" != typeof R || R(e2), w && o2.props && "function" == typeof o2.props.onTouchStart && o2.props.onTouchStart(e2), k && B && (0, h.onNavigationIntent)(e2.currentTarget, true === U);
      } };
      return (0, f.isAbsoluteUrl)(D) ? J.href = D : w && !j && ("a" !== o2.type || "href" in o2.props) || (J.href = (0, p.addBasePath)(D)), u2 = w ? i.default.cloneElement(o2, J) : (0, a.jsx)("a", { ...I, ...J, children: n2 }), (0, a.jsx)(v.Provider, { value: m2, children: u2 });
    }
    let v = (0, i.createContext)(h.IDLE_LINK_STATUS), b = () => (0, i.useContext)(v);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 41418, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "useMergedRef", { enumerable: true, get: function() {
      return o;
    } });
    let n = e.r(80528);
    function o(e2, t2) {
      let r2 = (0, n.useRef)(null), o2 = (0, n.useRef)(null);
      return (0, n.useCallback)((n2) => {
        if (null === n2) {
          let e3 = r2.current;
          e3 && (r2.current = null, e3());
          let t3 = o2.current;
          t3 && (o2.current = null, t3());
        } else e2 && (r2.current = u(e2, n2)), t2 && (o2.current = u(t2, n2));
      }, [e2, t2]);
    }
    function u(e2, t2) {
      if ("function" != typeof e2) return e2.current = t2, () => {
        e2.current = null;
      };
      {
        let r2 = e2(t2);
        return "function" == typeof r2 ? r2 : () => e2(null);
      }
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 63700, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true });
    var n = { formatUrl: function() {
      return i;
    }, formatWithValidation: function() {
      return c;
    }, urlObjectKeys: function() {
      return l;
    } };
    for (var o in n) Object.defineProperty(r, o, { enumerable: true, get: n[o] });
    let u = e.r(56421)._(e.r(33781)), a = /https?|ftp|gopher|file/;
    function i(e2) {
      let { auth: t2, hostname: r2 } = e2, n2 = e2.protocol || "", o2 = e2.pathname || "", i2 = e2.hash || "", l2 = e2.query || "", c2 = false;
      t2 = t2 ? encodeURIComponent(t2).replace(/%3A/i, ":") + "@" : "", e2.host ? c2 = t2 + e2.host : r2 && (c2 = t2 + (~r2.indexOf(":") ? `[${r2}]` : r2), e2.port && (c2 += ":" + e2.port)), l2 && "object" == typeof l2 && (l2 = String(u.urlQueryToSearchParams(l2)));
      let s = e2.search || l2 && `?${l2}` || "";
      return n2 && !n2.endsWith(":") && (n2 += ":"), e2.slashes || (!n2 || a.test(n2)) && false !== c2 ? (c2 = "//" + (c2 || ""), o2 && "/" !== o2[0] && (o2 = "/" + o2)) : c2 || (c2 = ""), i2 && "#" !== i2[0] && (i2 = "#" + i2), s && "?" !== s[0] && (s = "?" + s), o2 = o2.replace(/[?#]/g, encodeURIComponent), s = s.replace("#", "%23"), `${n2}${c2}${o2}${s}${i2}`;
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
    function c(e2) {
      return i(e2);
    }
  }, 83332, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "isLocalURL", { enumerable: true, get: function() {
      return u;
    } });
    let n = e.r(96075), o = e.r(72937);
    function u(e2) {
      if (!(0, n.isAbsoluteUrl)(e2)) return true;
      try {
        let t2 = (0, n.getLocationOrigin)(), r2 = new URL(e2, t2);
        return r2.origin === t2 && (0, o.hasBasePath)(r2.pathname);
      } catch (e3) {
        return false;
      }
    }
  }, 96075, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true });
    var n = { DecodeError: function() {
      return m;
    }, MiddlewareNotFoundError: function() {
      return S;
    }, MissingStaticPage: function() {
      return P;
    }, NormalizeError: function() {
      return v;
    }, PageNotFoundError: function() {
      return b;
    }, SP: function() {
      return g;
    }, ST: function() {
      return y;
    }, WEB_VITALS: function() {
      return u;
    }, execOnce: function() {
      return a;
    }, getDisplayName: function() {
      return f;
    }, getLocationOrigin: function() {
      return c;
    }, getURL: function() {
      return s;
    }, isAbsoluteUrl: function() {
      return l;
    }, isResSent: function() {
      return p;
    }, loadGetInitialProps: function() {
      return h;
    }, normalizeRepeatedSlashes: function() {
      return d;
    }, stringifyError: function() {
      return E;
    } };
    for (var o in n) Object.defineProperty(r, o, { enumerable: true, get: n[o] });
    let u = ["CLS", "FCP", "INP", "LCP", "TTFB"];
    function a(e2) {
      let t2, r2 = false;
      return function() {
        for (var n2 = arguments.length, o2 = Array(n2), u2 = 0; u2 < n2; u2++) o2[u2] = arguments[u2];
        return r2 || (r2 = true, t2 = e2(...o2)), t2;
      };
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/, l = (e2) => {
      let t2 = e2.charCodeAt(0);
      return !!(t2 >= 65 && t2 <= 90 || t2 >= 97 && t2 <= 122) && i.test(e2);
    };
    function c() {
      let { protocol: e2, hostname: t2, port: r2 } = window.location;
      return `${e2}//${t2}${r2 ? ":" + r2 : ""}`;
    }
    function s() {
      let { href: e2 } = window.location, t2 = c();
      return e2.substring(t2.length);
    }
    function f(e2) {
      return "string" == typeof e2 ? e2 : e2.displayName || e2.name || "Unknown";
    }
    function p(e2) {
      return e2.finished || e2.headersSent;
    }
    function d(e2) {
      let t2 = e2.split("?");
      return t2[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t2[1] ? `?${t2.slice(1).join("?")}` : "");
    }
    async function h(e2, t2) {
      let r2 = t2.res || t2.ctx && t2.ctx.res;
      if (!e2.getInitialProps) return t2.ctx && t2.Component ? { pageProps: await h(t2.Component, t2.ctx) } : {};
      let n2 = await e2.getInitialProps(t2);
      if (r2 && p(r2)) return n2;
      if (!n2) throw Error(`"${f(e2)}.getInitialProps()" should resolve to an object. But found "${n2}" instead.`);
      return n2;
    }
    let g = "u" > typeof performance, y = g && ["mark", "measure", "getEntriesByName"].every((e2) => "function" == typeof performance[e2]);
    class m extends Error {
    }
    class v extends Error {
    }
    class b extends Error {
      constructor(e2) {
        super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e2}`;
      }
    }
    class P extends Error {
      constructor(e2, t2) {
        super(), this.message = `Failed to load static file for page: ${e2} ${t2}`;
      }
    }
    class S extends Error {
      constructor() {
        super(), this.code = "ENOENT", this.message = "Cannot find the middleware module";
      }
    }
    function E(e2) {
      return JSON.stringify({ message: e2.message, stack: e2.stack });
    }
  }]);
})();
