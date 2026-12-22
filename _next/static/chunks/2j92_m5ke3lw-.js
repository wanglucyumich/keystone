(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 50645, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "useRouterBFCache", { enumerable: true, get: function() {
      return l;
    } });
    let n = e.r(80528);
    function l(e2, t2, r2) {
      let [l2, a] = (0, n.useState)(() => ({ tree: e2, renderTree: t2, stateKey: r2, next: null }));
      if (l2.tree === e2) return l2;
      let u = { tree: e2, renderTree: t2, stateKey: r2, next: null }, o = 1, d = l2, i = u;
      for (; null !== d && o < 1; ) {
        if (d.stateKey === r2) {
          i.next = d.next;
          break;
        }
        {
          o++;
          let e3 = { tree: d.tree, renderTree: d.renderTree, stateKey: d.stateKey, next: null };
          i.next = e3, i = e3;
        }
        d = d.next;
      }
      return a(u), u;
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 46216, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { createClientParams: function() {
      return a.createRenderParamsFromClient;
    }, createClientSearchParams: function() {
      return u.createRenderSearchParamsFromClient;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let a = e.r(97063), u = e.r(96199);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 20794, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "ClientPageRoot", { enumerable: true, get: function() {
      return i;
    } });
    let n = e.r(88261), l = e.r(37302), a = e.r(80528), u = e.r(79270), o = e.r(54261), d = e.r(46216);
    function i(e2) {
      let t2, r2, { Component: i2, serverProvidedParams: s } = e2;
      if (null !== s) t2 = s.searchParams, r2 = s.params;
      else {
        let e3 = (0, a.use)(l.LayoutRouterContext);
        r2 = null !== e3 ? e3.parentParams : {}, t2 = (0, u.urlSearchParamsToParsedUrlQuery)((0, a.use)(o.SearchParamsContext));
      }
      let f = (0, d.createClientSearchParams)(t2), c = (0, d.createClientParams)(r2);
      return (0, n.jsx)(i2, { params: c, searchParams: f });
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 90567, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "ClientSegmentRoot", { enumerable: true, get: function() {
      return o;
    } });
    let n = e.r(88261), l = e.r(37302), a = e.r(80528), u = e.r(46216);
    function o(e2) {
      let t2, { Component: r2, slots: o2, serverProvidedParams: d } = e2;
      if (null !== d) t2 = d.params;
      else {
        let e3 = (0, a.use)(l.LayoutRouterContext);
        t2 = null !== e3 ? e3.parentParams : {};
      }
      let i = (0, u.createClientParams)(t2);
      return (0, n.jsx)(r2, { ...o2, params: i });
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 70100, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "HTTPAccessFallbackBoundary", { enumerable: true, get: function() {
      return s;
    } });
    let n = e.r(56421), l = e.r(88261), a = n._(e.r(80528)), u = e.r(35211), o = e.r(89266), d = e.r(37302);
    class i extends a.default.Component {
      constructor(e2) {
        super(e2), this.state = { triggeredStatus: void 0, previousPathname: e2.pathname };
      }
      componentDidCatch() {
      }
      static getDerivedStateFromError(e2) {
        if ((0, o.isHTTPAccessFallbackError)(e2)) return { triggeredStatus: (0, o.getAccessFallbackHTTPStatus)(e2) };
        throw e2;
      }
      static getDerivedStateFromProps(e2, t2) {
        return e2.pathname !== t2.previousPathname && t2.triggeredStatus ? { triggeredStatus: void 0, previousPathname: e2.pathname } : { triggeredStatus: t2.triggeredStatus, previousPathname: e2.pathname };
      }
      render() {
        let { notFound: e2, forbidden: t2, unauthorized: r2, children: n2 } = this.props, { triggeredStatus: a2 } = this.state, u2 = { [o.HTTPAccessErrorStatus.NOT_FOUND]: e2, [o.HTTPAccessErrorStatus.FORBIDDEN]: t2, [o.HTTPAccessErrorStatus.UNAUTHORIZED]: r2 };
        if (a2) {
          let d2 = a2 === o.HTTPAccessErrorStatus.NOT_FOUND && e2, i2 = a2 === o.HTTPAccessErrorStatus.FORBIDDEN && t2, s2 = a2 === o.HTTPAccessErrorStatus.UNAUTHORIZED && r2;
          return d2 || i2 || s2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("meta", { name: "robots", content: "noindex" }), false, u2[a2]] }) : n2;
        }
        return n2;
      }
    }
    function s(e2) {
      let { notFound: t2, forbidden: r2, unauthorized: n2, children: o2 } = e2, s2 = (0, u.useUntrackedPathname)(), f = (0, a.useContext)(d.MissingSlotContext);
      return t2 || r2 || n2 ? (0, l.jsx)(i, { pathname: s2, notFound: t2, forbidden: r2, unauthorized: n2, missingSlots: f, children: o2 }) : (0, l.jsx)(l.Fragment, { children: o2 });
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 1252, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { InstantValidationBoundaryContext: function() {
      return a.InstantValidationBoundaryContext;
    }, PlaceValidationBoundaryBelowThisLevel: function() {
      return a.PlaceValidationBoundaryBelowThisLevel;
    }, RenderValidationBoundaryAtThisLevel: function() {
      return a.RenderValidationBoundaryAtThisLevel;
    }, SlotMarker: function() {
      return a.SlotMarker;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let a = e.r(70363);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 70363, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true });
    var n = { InstantValidationBoundaryContext: function() {
      return a;
    }, PlaceValidationBoundaryBelowThisLevel: function() {
      return u;
    }, RenderValidationBoundaryAtThisLevel: function() {
      return o;
    }, SlotMarker: function() {
      return d;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let a = null, u = null, o = null, d = null;
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 57034, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true });
    var n = { LoadingBoundaryProvider: function() {
      return x;
    }, default: function() {
      return T;
    } };
    for (var l in n) Object.defineProperty(r, l, { enumerable: true, get: n[l] });
    let a = e.r(56421), u = e.r(88261), o = a._(e.r(80528)), d = e.r(37302), i = e.r(58147), s = e.r(59588), f = e.r(89499), c = e.r(80630), p = e.r(70100);
    e.r(1252);
    let y = e.r(80212), m = e.r(50645);
    e.r(33060);
    let b = e.r(54261), v = e.r(79270), P = e.r(49925);
    function h(e2, t2, r2) {
      let n2 = e2.getClientRects();
      if (0 === n2.length) return 0;
      let l2 = 1 / 0;
      for (let e3 = 0; e3 < n2.length; e3++) {
        let t3 = n2[e3];
        t3.top < l2 && (l2 = t3.top);
      }
      return l2 >= r2() && l2 <= t2 ? 1 : 2;
    }
    function g(e2) {
      let t2 = o.default.useRef(null);
      return (0, o.useLayoutEffect)(() => {
        let { scrollRef: r2, renderTree: n2 } = e2, l2 = r2.forceScroll ? r2.scrollRef : n2.data.scrollRef;
        if (null === l2 || !l2.current) return;
        let a2 = null, u2 = r2.hashFragment;
        if (u2) {
          if (null === (a2 = "top" === u2 ? document.body : document.getElementById(u2) ?? document.getElementsByName(u2)[0] ?? null)) {
            l2.current = false, r2.onlyHashChange = false, r2.hashFragment = null;
            return;
          }
        } else a2 = t2.current;
        if (null === a2) return;
        let o2 = false;
        (0, f.disableSmoothScrollDuringRouteTransition)(() => {
          let e3 = document.documentElement, t3 = null, r3 = null, n3 = null, d2 = () => {
            var r4;
            let l3, a3;
            return null === n3 && (r4 = t3, n3 = !Number.isFinite(a3 = Number.parseFloat(l3 = getComputedStyle(e3).scrollPaddingTop)) || a3 < 0 ? 0 : l3.endsWith("px") ? a3 : l3.endsWith("%") ? a3 / 100 * r4 : 0), n3;
          };
          (u2 || (t3 = e3.clientHeight, 0 !== (r3 = h(a2, t3, d2)))) && ((o2 = true, l2.current = false, u2) ? a2.scrollIntoView() : 1 !== r3 && (e3.scrollTop = 0, 2 === h(a2, t3, d2) && a2.scrollIntoView()));
        }, { dontForceLayout: true, onlyHashChange: r2.onlyHashChange }), o2 && (r2.onlyHashChange = false, r2.hashFragment = null);
      }, void 0), (0, u.jsx)(o.Fragment, { ref: t2, children: e2.children });
    }
    function j(e2) {
      let { children: t2, renderTree: r2 } = e2, n2 = (0, o.useContext)(d.GlobalLayoutRouterContext);
      if (!n2) throw Error("invariant global layout router not mounted");
      return (0, u.jsx)(g, { scrollRef: n2.scrollRef, renderTree: r2, children: t2 });
    }
    function _(e2) {
      let t2, { tree: r2, segmentPath: n2, debugNameContext: l2, renderTree: a2, params: s2, url: f2, isActive: c2 } = e2, p2 = (0, o.useContext)(d.GlobalLayoutRouterContext);
      if ((0, o.useContext)(b.NavigationPromisesContext), !p2) throw Error("invariant global layout router not mounted");
      let y2 = null !== a2.data.prefetchRsc ? a2.data.prefetchRsc : a2.data.rsc, m2 = (0, o.useDeferredValue)(a2.data.rsc, y2);
      if ((0, P.isDeferredRsc)(m2)) {
        let e3 = (0, o.use)(m2);
        null === e3 && (0, o.use)(i.unresolvedThenable), t2 = e3;
      } else null === m2 && (0, o.use)(i.unresolvedThenable), t2 = m2;
      let v2 = t2;
      return (0, u.jsx)(d.LayoutRouterContext.Provider, { value: { parentTree: r2, parentRenderTree: a2, parentSegmentPath: n2, parentParams: s2, parentLoadingData: null, debugNameContext: l2, url: f2, isActive: c2 }, children: v2 });
    }
    function x(e2) {
      let { loading: t2, children: r2 } = e2, n2 = (0, o.use)(d.LayoutRouterContext);
      return null === n2 ? r2 : (0, u.jsx)(d.LayoutRouterContext.Provider, { value: { parentTree: n2.parentTree, parentRenderTree: n2.parentRenderTree, parentSegmentPath: n2.parentSegmentPath, parentParams: n2.parentParams, parentLoadingData: t2, debugNameContext: n2.debugNameContext, url: n2.url, isActive: n2.isActive }, children: r2 });
    }
    function O(e2) {
      let { name: t2, loading: r2, children: n2 } = e2;
      if (null !== r2) {
        let e3 = r2[0], l2 = r2[1], a2 = r2[2];
        return (0, u.jsx)(o.Suspense, { name: t2, fallback: (0, u.jsxs)(u.Fragment, { children: [l2, a2, e3] }), children: n2 });
      }
      return (0, u.jsx)(u.Fragment, { children: n2 });
    }
    function T(e2) {
      var t2;
      let { parallelRouterKey: r2, error: n2, errorStyles: l2, errorScripts: a2, templateStyles: f2, templateScripts: b2, template: P2, notFound: h2, forbidden: g2, unauthorized: x2, segmentViewBoundaries: T2 } = e2, C = (0, o.useContext)(d.LayoutRouterContext);
      if (!C) throw Error("invariant expected layout router to be mounted");
      let { parentTree: M, parentRenderTree: R, parentSegmentPath: S, parentParams: F, parentLoadingData: B, url: A, isActive: E, debugNameContext: L } = C, H = M[0], D = null === S ? [r2] : S.concat([H, r2]), N = M[1][r2], w = null == (t2 = R.slots) ? void 0 : t2.get(r2);
      (void 0 === N || void 0 === w) && (0, o.use)(i.unresolvedThenable);
      let k = N[0], V = (0, y.createSegmentKey)(k), I = (0, m.useRouterBFCache)(N, w, V), K = [];
      do {
        let e3 = I.tree, t3 = I.renderTree, r3 = I.stateKey, o2 = e3[0], i2 = F;
        if (Array.isArray(o2)) {
          let e4 = o2[0], t4 = o2[1], r4 = o2[2], n3 = (0, v.getParamValueFromCacheKey)(t4, r4);
          null !== n3 && (i2 = { ...F, [e4]: n3 });
        }
        let y2 = (function(e4) {
          if ("/" === e4) return "/";
          if ("string" == typeof e4) if ("(__SLOT__)" === e4) return;
          else return e4 + "/";
          return e4[1] + "/";
        })(o2), m2 = y2 ?? L, T3 = void 0 === y2 ? void 0 : L, C2 = (0, u.jsxs)(j, { renderTree: t3, children: [(0, u.jsx)(s.ErrorBoundary, { errorComponent: n2, errorStyles: l2, errorScripts: a2, children: (0, u.jsx)(O, { name: T3, loading: B, children: (0, u.jsx)(p.HTTPAccessFallbackBoundary, { notFound: h2, forbidden: g2, unauthorized: x2, children: (0, u.jsxs)(c.RedirectBoundary, { children: [(0, u.jsx)(_, { url: A, tree: e3, params: i2, renderTree: t3, segmentPath: D, debugNameContext: m2, isActive: E && r3 === V }), null] }) }) }) }), null] }), M2 = (0, u.jsxs)(d.TemplateContext.Provider, { value: C2, children: [f2, b2, P2] }, r3);
        K.push(M2), I = I.next;
      } while (null !== I);
      return K;
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 98405, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "default", { enumerable: true, get: function() {
      return o;
    } });
    let n = e.r(56421), l = e.r(88261), a = n._(e.r(80528)), u = e.r(37302);
    function o() {
      let e2 = (0, a.useContext)(u.TemplateContext);
      return (0, l.jsx)(l.Fragment, { children: e2 });
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 97063, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "createRenderParamsFromClient", { enumerable: true, get: function() {
      return n;
    } });
    let n = e.r(61896).createRenderParamsFromClient;
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 61896, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "createRenderParamsFromClient", { enumerable: true, get: function() {
      return l;
    } });
    let n = /* @__PURE__ */ new WeakMap();
    function l(e2) {
      let t2 = n.get(e2);
      if (t2) return t2;
      let r2 = Promise.resolve(e2);
      return r2.status = "fulfilled", r2.value = e2, n.set(e2, r2), r2;
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 96199, (e, t, r) => {
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "createRenderSearchParamsFromClient", { enumerable: true, get: function() {
      return n;
    } });
    let n = e.r(53465).createRenderSearchParamsFromClient;
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 53465, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "createRenderSearchParamsFromClient", { enumerable: true, get: function() {
      return l;
    } });
    let n = /* @__PURE__ */ new WeakMap();
    function l(e2) {
      let t2 = n.get(e2);
      if (t2) return t2;
      let r2 = Promise.resolve(e2);
      return r2.status = "fulfilled", r2.value = e2, n.set(e2, r2), r2;
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
  }, 97576, (e, t, r) => {
    Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "IconMark", { enumerable: true, get: function() {
      return l;
    } });
    let n = e.r(88261), l = () => "u" > typeof window ? null : (0, n.jsx)("meta", { name: "«nxt-icon»" });
  }, 89499, (e, t, r) => {
    function n(e2) {
      let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (t2.onlyHashChange) return void e2();
      let r2 = document.documentElement;
      if ("smooth" !== r2.dataset.scrollBehavior) return void e2();
      let n2 = r2.style.scrollBehavior;
      r2.style.scrollBehavior = "auto", t2.dontForceLayout || r2.getClientRects(), e2(), r2.style.scrollBehavior = n2;
    }
    e.i(57684), Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", { enumerable: true, get: function() {
      return n;
    } });
  }]);
})();
