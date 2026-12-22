(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, [78418, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "appBootstrap", { enumerable: true, get: function() {
    return a;
  } });
  let r = e.r(74592), l = e.r(84850);
  function a(e2) {
    var t2, n2;
    let a2 = (0, r.getAssetPrefix)();
    t2 = self.__next_s, n2 = () => {
      e2(a2);
    }, t2 && t2.length ? t2.reduce((e3, t3) => {
      let [n3, r2] = t3;
      return e3.then(() => new Promise((e4, t4) => {
        let a3 = document.createElement("script");
        r2 && (0, l.setAttributesFromProps)(a3, r2), n3 ? (a3.src = n3, a3.onload = () => e4(), a3.onerror = t4) : r2 && (a3.innerHTML = r2.children, setTimeout(e4)), document.head.appendChild(a3);
      }));
    }, Promise.resolve()).catch((e3) => {
      console.error(e3);
    }).then(() => {
      n2();
    }) : n2();
  }
  window.next = { version: "16.4.2", appDir: true }, ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 408, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true }), e.r(4416), ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 70681, (e, t, n) => {
  let r, l, a, o;
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "hydrate", { enumerable: true, get: function() {
    return U;
  } });
  let i = e.r(36437), u = e.r(88261);
  e.r(408);
  let s = i._(e.r(87649)), c = i._(e.r(80528)), f = e.r(37382), d = e.r(56213), p = e.r(94e3), m = e.r(41047), h = e.r(94063), g = e.r(32589), v = e.r(33605), y = i._(e.r(39743)), b = e.r(32995);
  e.r(37302);
  let w = e.r(72583), k = e.r(96960), S = e.r(73199), E = e.r(27257), x = f.createFromReadableStream, _ = f.createFromFetch, N = document, P = self.__next_instant_test ? self.__next_instant_test : void 0, C = new TextEncoder(), T = false, z = false, O = null;
  function L(e2) {
    if (0 === e2[0]) a = [];
    else if (1 === e2[0]) {
      if (!a) throw Error("Unexpected server data: missing bootstrap script.");
      o ? o.enqueue(C.encode(e2[1])) : a.push(e2[1]);
    } else if (2 === e2[0]) O = e2[1];
    else if (3 === e2[0]) {
      if (!a) throw Error("Unexpected server data: missing bootstrap script.");
      let n2 = atob(e2[1]), r2 = new Uint8Array(n2.length);
      for (var t2 = 0; t2 < n2.length; t2++) r2[t2] = n2.charCodeAt(t2);
      o ? o.enqueue(r2) : a.push(r2);
    }
  }
  let M = function() {
    o && !z && (o.close(), z = true, a = void 0), T = true;
  };
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", M, false) : setTimeout(M);
  let R = self.__next_f = self.__next_f || [];
  R.forEach(L), R.length = 0, R.push = L;
  let I = new ReadableStream({ start(e2) {
    a && (a.forEach((t2) => {
      e2.enqueue("string" == typeof t2 ? C.encode(t2) : t2);
    }), T && !z) && (null === e2.desiredSize || e2.desiredSize < 0 ? P || e2.error(Error("The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection.")) : e2.close(), z = true, a = void 0), o = e2;
  } });
  if (P) l = Promise.resolve(_(P, { callServer: h.callServer, findSourceMapURL: g.findSourceMapURL, debugChannel: r, unstable_allowPartialStream: true })).then(async (e2) => (0, w.createInitialRSCPayloadFromFallbackPrerender)(await P, e2));
  else if (window.__NEXT_CLIENT_RESUME) {
    let e2 = window.__NEXT_CLIENT_RESUME;
    l = Promise.resolve(_(e2, { callServer: h.callServer, findSourceMapURL: g.findSourceMapURL, debugChannel: r })).then(async (t2) => (0, w.createInitialRSCPayloadFromFallbackPrerender)(await e2, t2));
  } else l = x(I, { callServer: h.callServer, findSourceMapURL: g.findSourceMapURL, debugChannel: r, startTime: 0 });
  function F(e2) {
    let { initialRSCPayload: t2, actionQueue: n2, webSocket: r2, staticIndicatorState: l2 } = e2;
    return (0, u.jsx)(y.default, { actionQueue: n2, globalErrorState: t2.G, webSocket: r2, staticIndicatorState: l2 });
  }
  let D = c.default.StrictMode;
  function A(e2) {
    let { children: t2 } = e2;
    return t2;
  }
  let j = { onDefaultTransitionIndicator: function() {
    return () => {
    };
  }, onRecoverableError: p.onRecoverableError, onCaughtError: m.onCaughtError, onUncaughtError: m.onUncaughtError };
  async function U(e2, t2) {
    let n2, r2, a2 = await l;
    a2.b ? (0, S.setNavigationBuildId)(a2.b) : (0, S.setNavigationBuildId)((0, k.getDeploymentId)()), (0, E.initializeRouterTransitionModules)(e2);
    let o2 = Date.now(), i2 = (0, v.createMutableActionQueue)((0, b.createInitialRouterState)({ navigatedAt: o2, initialRSCPayload: a2, initialFlightStreamForCache: null, location: window.location })), f2 = (0, u.jsx)(D, { children: (0, u.jsx)(d.HeadManagerContext.Provider, { value: { appDir: true }, children: (0, u.jsx)(A, { children: (0, u.jsx)(F, { initialRSCPayload: a2, actionQueue: i2, webSocket: r2, staticIndicatorState: n2 }) }) }) });
    "__next_error__" === document.documentElement.id ? s.default.createRoot(N, j).render(f2) : c.default.startTransition(() => {
      s.default.hydrateRoot(N, f2, { ...j, formState: O });
    });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 62582, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true }), e.r(69980);
  let r = e.r(78418);
  e.r(94e3), window.next.turbopack = true, self.__webpack_hash__ = "";
  let l = e.r(65601);
  (0, r.appBootstrap)((t2) => {
    let { hydrate: n2 } = e.r(70681);
    n2(l, t2);
  }), ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 74592, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "getAssetPrefix", { enumerable: true, get: function() {
    return l;
  } });
  let r = e.r(92944);
  function l() {
    let e2 = document.currentScript;
    if (!(e2 instanceof HTMLScriptElement)) throw new r.InvariantError(`Expected document.currentScript to be a <script> element. Received ${e2} instead.`);
    let { pathname: t2 } = new URL(e2.src), n2 = t2.indexOf("/_next/");
    if (-1 === n2) throw new r.InvariantError(`Expected document.currentScript src to contain '/_next/'. Received ${e2.src} instead.`);
    return t2.slice(0, n2);
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 32763, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "AppRouterAnnouncer", { enumerable: true, get: function() {
    return o;
  } });
  let r = e.r(80528), l = e.r(20738), a = "next-route-announcer";
  function o(e2) {
    let { tree: t2 } = e2, [n2, o2] = (0, r.useState)(null);
    (0, r.useEffect)(() => (o2((function() {
      var e3;
      let t3 = document.getElementsByName(a)[0];
      if (null == t3 || null == (e3 = t3.shadowRoot) ? void 0 : e3.childNodes[0]) return t3.shadowRoot.childNodes[0];
      {
        let e4 = document.createElement(a);
        e4.style.cssText = "position:absolute";
        let t4 = document.createElement("div");
        return t4.ariaLive = "assertive", t4.id = "__next-route-announcer__", t4.role = "alert", t4.style.cssText = "position:absolute;border:0;height:1px;margin:-1px;padding:0;width:1px;clip:rect(0 0 0 0);overflow:hidden;white-space:nowrap;word-wrap:normal", e4.attachShadow({ mode: "open" }).appendChild(t4), document.body.appendChild(e4), t4;
      }
    })()), () => {
      let e3 = document.getElementsByTagName(a)[0];
      (null == e3 ? void 0 : e3.isConnected) && document.body.removeChild(e3);
    }), []);
    let [i, u] = (0, r.useState)(""), s = (0, r.useRef)(void 0);
    return (0, r.useEffect)(() => {
      let e3 = "";
      if (document.title) e3 = document.title;
      else {
        let t3 = document.querySelector("h1");
        t3 && (e3 = t3.innerText || t3.textContent || "");
      }
      void 0 !== s.current && s.current !== e3 && u(e3), s.current = e3;
    }, [t2]), n2 ? (0, l.createPortal)(i, n2) : null;
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 39743, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "default", { enumerable: true, get: function() {
    return D;
  } });
  let r = e.r(36437), l = e.r(56421), a = e.r(88261), o = l._(e.r(80528)), i = e.r(37302), u = e.r(72388), s = e.r(80212), c = e.r(54261), f = e.r(40156), d = e.r(25058), p = e.r(32763), m = e.r(80630), h = e.r(58147), g = e.r(53300), v = e.r(72937), y = e.r(54379), b = e.r(52590), w = e.r(33605), k = e.r(69105), S = e.r(46632), E = e.r(74174), x = e.r(98324), _ = r._(e.r(28695)), N = r._(e.r(23101)), P = e.r(71849);
  e.r(96960);
  let C = {};
  function T() {
    var e2, t2;
    if (void 0 === window.navigation) return false;
    let n2 = null == (e2 = window.navigation.activation) ? void 0 : e2.entry, r2 = window.navigation.currentEntry;
    return null != n2 && null != r2 && n2.key !== r2.key && (null == (t2 = window.history.state) ? void 0 : t2.__NA) === true;
  }
  let z = false, O = false;
  function L(e2) {
    if (e2) {
      if (!e2.__NA) return void window.location.reload();
      (0, k.traverse)(window.location.href, e2.__PRIVATE_NEXTJS_INTERNALS_TREE);
    }
  }
  function M(e2) {
    let { appRouterState: t2 } = e2;
    return (0, o.useInsertionEffect)(() => {
      let { tree: e3, pushRef: n2, canonicalUrl: r2, renderedSearch: l2 } = t2;
      if (!z && (z = true, T())) return void (0, d.setLastCommittedTree)(e3);
      let a2 = { ...n2.preserveCustomHistoryState ? window.history.state : {}, __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: { tree: e3, renderedSearch: l2 } };
      n2.pendingPush && (0, u.createHrefFromUrl)(new URL(window.location.href)) !== r2 ? (n2.pendingPush = false, window.history.pushState(a2, "", r2)) : window.history.replaceState(a2, "", r2), (0, d.setLastCommittedTree)(e3);
    }, [t2]), (0, o.useEffect)(() => {
      (0, x.pingVisibleLinks)(t2.nextUrl, t2.root);
    }, [t2.nextUrl, t2.root]), null;
  }
  function R(e2) {
    null == e2 && (e2 = {});
    let t2 = window.history.state, n2 = null == t2 ? void 0 : t2.__NA;
    n2 && (e2.__NA = n2);
    let r2 = null == t2 ? void 0 : t2.__PRIVATE_NEXTJS_INTERNALS_TREE;
    return r2 && (e2.__PRIVATE_NEXTJS_INTERNALS_TREE = r2), e2;
  }
  function I(e2) {
    let { headRenderTree: t2 } = e2, n2 = t2.data.rsc, r2 = t2.data.prefetchRsc, l2 = null !== r2 ? r2 : n2;
    return (0, o.useDeferredValue)(n2, l2);
  }
  function F(e2) {
    let { actionQueue: t2, globalError: n2, webSocket: r2, staticIndicatorState: l2 } = e2, u2 = (0, f.useActionQueue)(t2), { canonicalUrl: d2 } = u2, { searchParams: b2, pathname: x2 } = (0, o.useMemo)(() => {
      let e3 = new URL(d2, "u" < typeof window ? "http://n" : window.location.href);
      return { searchParams: e3.searchParams, pathname: (0, v.hasBasePath)(e3.pathname) ? (0, g.removeBasePath)(e3.pathname) : e3.pathname };
    }, [d2]);
    (0, o.useEffect)(() => {
      let e3 = (0, y.extractSourcePageFromFlightRouterState)(u2.tree);
      void 0 !== e3 ? window.next.__internal_src_page = e3 : delete window.next.__internal_src_page;
    }, [u2.tree]), (0, o.useEffect)(() => {
      function e3(e4) {
        var t3;
        e4.persisted && (null == (t3 = window.history.state) ? void 0 : t3.__PRIVATE_NEXTJS_INTERNALS_TREE) && (C.pendingMpaPath = void 0, (0, k.restore)(new URL(window.location.href), window.history.state.__PRIVATE_NEXTJS_INTERNALS_TREE));
      }
      return window.addEventListener("pageshow", e3), () => {
        window.removeEventListener("pageshow", e3);
      };
    }, []), (0, o.useEffect)(() => {
      function e3(e4) {
        let t3 = "reason" in e4 ? e4.reason : e4.error;
        if ((0, E.isRedirectError)(t3)) {
          e4.preventDefault();
          let n3 = (0, S.getURLFromRedirectError)(t3);
          "push" === (0, S.getRedirectTypeFromError)(t3) ? w.publicAppRouterInstance.push(n3, {}) : w.publicAppRouterInstance.replace(n3, {});
        }
      }
      return window.addEventListener("error", e3), window.addEventListener("unhandledrejection", e3), () => {
        window.removeEventListener("error", e3), window.removeEventListener("unhandledrejection", e3);
      };
    }, []);
    let { pushRef: N2 } = u2;
    if (N2.mpaNavigation) {
      if (C.pendingMpaPath !== d2) {
        let e3 = window.location;
        N2.pendingPush ? e3.assign(d2) : e3.replace(d2), C.pendingMpaPath = d2;
      }
      throw h.unresolvedThenable;
    }
    (0, o.useEffect)(() => {
      let e3 = window.history.pushState.bind(window.history), t3 = window.history.replaceState.bind(window.history), n3 = (e4) => {
        var t4;
        let n4 = window.location.href, r4 = null == (t4 = window.history.state) ? void 0 : t4.__PRIVATE_NEXTJS_INTERNALS_TREE;
        (0, k.restore)(new URL(e4 ?? n4, n4), r4);
      };
      window.history.pushState = function(t4, r4, l3) {
        return (null == t4 ? void 0 : t4.__NA) || (null == t4 ? void 0 : t4._N) || (t4 = R(t4), l3 && n3(l3)), e3(t4, r4, l3);
      }, window.history.replaceState = function(e4, r4, l3) {
        return (null == e4 ? void 0 : e4.__NA) || (null == e4 ? void 0 : e4._N) || (e4 = R(e4), l3 && n3(l3)), t3(e4, r4, l3);
      };
      let r3 = (e4) => L(e4.state);
      return window.addEventListener("popstate", r3), !O && (O = true, T() && L(window.history.state)), () => {
        window.history.pushState = e3, window.history.replaceState = t3, window.removeEventListener("popstate", r3);
      };
    }, []);
    let { root: z2, tree: F2, nextUrl: D2, scrollRef: A, previousNextUrl: j } = u2, U = (0, o.useMemo)(() => (0, y.getSelectedParams)(F2), [F2]), B = (0, o.useMemo)(() => ({ parentTree: F2, parentRenderTree: z2.tree, parentSegmentPath: null, parentParams: {}, parentLoadingData: null, debugNameContext: "/", url: d2, isActive: true }), [F2, z2, d2]), V = (0, o.useMemo)(() => ({ tree: F2, scrollRef: A, nextUrl: D2, previousNextUrl: j }), [F2, A, D2, j]), H = (0, a.jsx)(I, { headRenderTree: z2.head }, (0, s.createHeadKey)(z2.head.varyPath)), $ = (0, a.jsxs)(m.RedirectBoundary, { children: [H, (0, a.jsx)(P.RootLayoutBoundary, { children: z2.tree.data.rsc }), (0, a.jsx)(p.AppRouterAnnouncer, { tree: F2 })] });
    return $ = (0, a.jsx)(_.default, { errorComponent: n2[0], errorStyles: n2[1], children: $ }), (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(M, { appRouterState: u2 }), null, (0, a.jsx)(c.NavigationPromisesContext.Provider, { value: null, children: (0, a.jsx)(c.PathParamsContext.Provider, { value: U, children: (0, a.jsx)(c.PathnameContext.Provider, { value: x2, children: (0, a.jsx)(c.SearchParamsContext.Provider, { value: b2, children: (0, a.jsx)(i.GlobalLayoutRouterContext.Provider, { value: V, children: (0, a.jsx)(i.AppRouterContext.Provider, { value: w.publicAppRouterInstance, children: (0, a.jsx)(i.LayoutRouterContext.Provider, { value: B, children: $ }) }) }) }) }) }) })] });
  }
  function D(e2) {
    let { actionQueue: t2, globalErrorState: n2, webSocket: r2, staticIndicatorState: l2 } = e2;
    (0, b.useNavFailureHandler)();
    let o2 = (0, a.jsx)(F, { actionQueue: t2, globalError: n2, webSocket: r2, staticIndicatorState: l2 });
    return (0, a.jsx)(_.default, { errorComponent: N.default, children: o2 });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 14940, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { GracefulDegradeBoundary: function() {
    return i;
  }, default: function() {
    return u;
  } };
  for (var l in r) Object.defineProperty(n, l, { enumerable: true, get: r[l] });
  let a = e.r(88261), o = e.r(80528);
  class i extends o.Component {
    constructor(e2) {
      super(e2), this.state = { hasError: false }, this.rootHtml = "", this.htmlAttributes = {}, this.htmlRef = (0, o.createRef)();
    }
    static getDerivedStateFromError(e2) {
      return { hasError: true };
    }
    componentDidMount() {
      let e2 = this.htmlRef.current;
      this.state.hasError && e2 && Object.entries(this.htmlAttributes).forEach((t2) => {
        let [n2, r2] = t2;
        e2.setAttribute(n2, r2);
      });
    }
    render() {
      let { hasError: e2 } = this.state;
      return ("u" > typeof window && !this.rootHtml && (this.rootHtml = document.documentElement.innerHTML, this.htmlAttributes = (function(e3) {
        let t2 = {};
        for (let n2 = 0; n2 < e3.attributes.length; n2++) {
          let r2 = e3.attributes[n2];
          t2[r2.name] = r2.value;
        }
        return t2;
      })(document.documentElement)), e2) ? (0, a.jsx)("html", { ref: this.htmlRef, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: this.rootHtml } }) : this.props.children;
    }
  }
  let u = i;
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 28695, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "default", { enumerable: true, get: function() {
    return s;
  } });
  let r = e.r(36437), l = e.r(88261);
  e.r(80528);
  let a = r._(e.r(14940)), o = e.r(59588), i = e.r(43752), u = "u" > typeof window && (0, i.isBot)(window.navigator.userAgent);
  function s(e2) {
    let { children: t2, errorComponent: n2, errorStyles: r2, errorScripts: i2 } = e2;
    return u ? (0, l.jsx)(a.default, { children: t2 }) : (0, l.jsx)(o.ErrorBoundary, { errorComponent: n2, errorStyles: r2, errorScripts: i2, children: t2 });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 32995, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "createInitialRouterState", { enumerable: true, get: function() {
    return d;
  } });
  let r = e.r(72388), l = e.r(54379), a = e.r(57216), o = e.r(49925), i = e.r(26893), u = e.r(46238), s = e.r(65370), c = e.r(41926), f = e.r(78203);
  function d(e2) {
    let { navigatedAt: t2, initialRSCPayload: n2, initialFlightStreamForCache: d2, location: p } = e2, { c: m, t: h, q: g, i: v, S: y, s: b, l: w, r: k, p: S, d: E } = n2, x = m.join("/"), _ = (0, a.transportNodeToFlightRouterState)(h.t, g), N = p ? (0, r.createHrefFromUrl)(p) : x, P = (0, u.createNavigationSeed)(t2, null, h, null, true, null, g, null, E ?? s.UnknownDynamicStaleTime), C = P.root, T = (0, o.createInitialRenderTreeForHydration)(t2, C, P.dynamicStaleAt);
    return null !== p && ((0, f.discoverKnownRoute)(Date.now(), p.pathname, p.search, null, null, C, v, N, P.renderedSearch, y, false), void 0 !== b ? void 0 !== w && null != d2 ? Promise.resolve(w).then(async (e3) => {
      if (0 === e3) return void d2.cancel();
      let t3 = await (0, c.decodeStageUntilBoundary)(d2, e3, void 0);
      null !== t3 && (0, i.spawnStaticStageCacheWrite)(Date.now(), t3, true, null, _, g, i.segmentCacheMap);
    }).catch(() => {
    }) : ((0, i.spawnStaticStageCacheWrite)(Date.now(), { t: h, r: k, s: b }, false, null, _, g, i.segmentCacheMap), null == d2 || d2.cancel()) : null == d2 || d2.cancel(), null != S && (0, i.writeRuntimePrefetchStreamIntoCache)(Date.now(), S, _, g, i.segmentCacheMap).catch(() => {
    })), { tree: T.tree.route, root: (0, i.createRootRouteTree)(T.tree.node, T.head.node), pushRef: { pendingPush: false, mpaNavigation: false, preserveCustomHistoryState: true }, scrollRef: { scrollRef: null, forceScroll: false, onlyHashChange: false, hashFragment: null }, canonicalUrl: N, renderedSearch: g, nextUrl: ((0, l.extractPathFromFlightRouterState)(_) || (null == p ? void 0 : p.pathname)) ?? null, previousNextUrl: null, debugInfo: null };
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 41047, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true });
  var r = { onCaughtError: function() {
    return d;
  }, onUncaughtError: function() {
    return p;
  } };
  for (var l in r) Object.defineProperty(n, l, { enumerable: true, get: r[l] });
  let a = e.r(36437), o = e.r(391), i = e.r(68546), u = e.r(30227), s = e.r(59588), c = a._(e.r(23101)), f = { decorateDevError: (e2) => e2, handleClientError: () => {
  }, originConsoleError: console.error.bind(console) };
  function d(e2, t2) {
    var n2;
    let r2, l2, a2 = null == (n2 = t2.errorBoundary) ? void 0 : n2.constructor;
    if (r2 = r2 || a2 === s.ErrorBoundaryHandler && t2.errorBoundary.props.errorComponent === c.default) return m(e2, l2);
    (0, i.isBailoutToCSRError)(e2) || (0, o.isNextRouterError)(e2) || f.originConsoleError(e2);
  }
  function p(e2) {
    m(e2);
  }
  function m(e2) {
    arguments.length > 1 && void 0 !== arguments[1] && arguments[1], (0, i.isBailoutToCSRError)(e2) || (0, o.isNextRouterError)(e2) || (0, u.reportGlobalError)(e2);
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 94e3, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true });
  var r = { isRecoverableError: function() {
    return c;
  }, onRecoverableError: function() {
    return f;
  } };
  for (var l in r) Object.defineProperty(n, l, { enumerable: true, get: r[l] });
  let a = e.r(36437), o = e.r(68546), i = a._(e.r(39494)), u = e.r(30227), s = /* @__PURE__ */ new WeakSet();
  function c(e2) {
    return s.has(e2);
  }
  let f = (e2) => {
    let t2 = (0, i.default)(e2) && "cause" in e2 ? e2.cause : e2;
    (0, o.isBailoutToCSRError)(t2) || (0, u.reportGlobalError)(t2);
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 30227, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "reportGlobalError", { enumerable: true, get: function() {
    return r;
  } });
  let r = "function" == typeof reportError ? reportError : (e2) => {
    globalThis.console.error(e2);
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 69980, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true });
  let r = (0, e.r(96960).getDeploymentId)();
  globalThis.NEXT_DEPLOYMENT_ID = r, ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 71881, (e, t, n) => {
  var r, l = e.i(57684), a = e.r(41320), o = e.r(80528), i = e.r(20738);
  function u(e10) {
    var t10 = "https://react.dev/errors/" + e10;
    if (1 < arguments.length) {
      t10 += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n10 = 2; n10 < arguments.length; n10++) t10 += "&args[]=" + encodeURIComponent(arguments[n10]);
    }
    return "Minified React error #" + e10 + "; visit " + t10 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e10) {
    return !(!e10 || 1 !== e10.nodeType && 9 !== e10.nodeType && 11 !== e10.nodeType);
  }
  function c(e10) {
    for (var t10 = e10, n10 = t10; n10 && !n10.alternate; ) 0 != (4098 & (t10 = n10).flags) && (e10 = t10.return), n10 = t10.return;
    for (; t10.return; ) t10 = t10.return;
    return 3 === t10.tag ? e10 : null;
  }
  function f(e10) {
    if (13 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10) return t10.dehydrated;
    }
    return null;
  }
  function d(e10) {
    if (31 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10) return t10.dehydrated;
    }
    return null;
  }
  function p(e10) {
    if (c(e10) !== e10) throw Error(u(188));
  }
  function m(e10, t10, n10, r10, l10, a10) {
    for (; null !== e10; ) {
      if ((5 === e10.tag || 27 === e10.tag || 6 === e10.tag) && n10(e10, r10, l10, a10) || (22 !== e10.tag || null === e10.memoizedState) && (t10 || 5 !== e10.tag && 27 !== e10.tag) && m(e10.child, t10, n10, r10, l10, a10)) return true;
      e10 = e10.sibling;
    }
    return false;
  }
  function h(e10) {
    for (e10 = e10.return; null !== e10; ) {
      if (3 === e10.tag || 5 === e10.tag || 27 === e10.tag) return e10;
      e10 = e10.return;
    }
    return null;
  }
  function g(e10) {
    var t10 = false;
    for (e10 = e10.return; null !== e10 && (4 === e10.tag && (t10 = true), 3 !== e10.tag && 5 !== e10.tag && 27 !== e10.tag); ) e10 = e10.return;
    return t10;
  }
  function v(e10) {
    var t10 = [null, null], n10 = h(e10);
    return null === n10 || (function e11(t11, n11, r10, l10) {
      for (; null !== r10; ) {
        if (r10 === n11) l10.foundSelf = true;
        else if (5 === r10.tag || 27 === r10.tag || 6 === r10.tag) {
          if (l10.foundSelf) return t11[1] = r10, true;
          t11[0] = r10;
        } else if ((22 !== r10.tag || null === r10.memoizedState) && e11(t11, n11, r10.child, l10)) return true;
        r10 = r10.sibling;
      }
      return false;
    })(t10, e10, n10.child, { foundSelf: false }), t10;
  }
  function y(e10) {
    switch (e10.tag) {
      case 5:
      case 27:
      case 6:
        return e10.stateNode;
      case 3:
        return e10.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var b = null, w = null;
  function k(e10, t10, n10) {
    return e10 === n10 || e10 === t10 && (b = e10, true);
  }
  function S(e10, t10, n10) {
    return e10 === n10 ? (w = e10, false) : e10 === t10 && (null !== w && (b = e10), true);
  }
  function E(e10) {
    if (null === e10) return null;
    do
      e10 = null === e10 ? null : e10.return;
    while (e10 && 5 !== e10.tag && 27 !== e10.tag && 3 !== e10.tag);
    return e10 || null;
  }
  function x(e10, t10, n10) {
    for (var r10 = 0, l10 = e10; l10; l10 = n10(l10)) r10++;
    l10 = 0;
    for (var a10 = t10; a10; a10 = n10(a10)) l10++;
    for (; 0 < r10 - l10; ) e10 = n10(e10), r10--;
    for (; 0 < l10 - r10; ) t10 = n10(t10), l10--;
    for (; r10--; ) {
      if (e10 === t10 || null !== t10 && e10 === t10.alternate) return e10;
      e10 = n10(e10), t10 = n10(t10);
    }
    return null;
  }
  var _ = Object.assign, N = /* @__PURE__ */ Symbol.for("react.element"), P = /* @__PURE__ */ Symbol.for("react.transitional.element"), C = /* @__PURE__ */ Symbol.for("react.portal"), T = /* @__PURE__ */ Symbol.for("react.fragment"), z = /* @__PURE__ */ Symbol.for("react.strict_mode"), O = /* @__PURE__ */ Symbol.for("react.profiler"), L = /* @__PURE__ */ Symbol.for("react.consumer"), M = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), D = /* @__PURE__ */ Symbol.for("react.memo"), A = /* @__PURE__ */ Symbol.for("react.lazy");
  /* @__PURE__ */ Symbol.for("react.scope");
  var j = /* @__PURE__ */ Symbol.for("react.activity"), U = /* @__PURE__ */ Symbol.for("react.legacy_hidden");
  /* @__PURE__ */ Symbol.for("react.tracing_marker");
  var B = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), V = /* @__PURE__ */ Symbol.for("react.view_transition"), H = /* @__PURE__ */ Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function Q(e10) {
    return null === e10 || "object" != typeof e10 ? null : "function" == typeof (e10 = $ && e10[$] || e10["@@iterator"]) ? e10 : null;
  }
  var W = /* @__PURE__ */ Symbol.for("react.client.reference"), q = Array.isArray, K = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = { pending: false, data: null, method: null, action: null }, G = [], J = -1;
  function Z(e10) {
    return { current: e10 };
  }
  function ee(e10) {
    0 > J || (e10.current = G[J], G[J] = null, J--);
  }
  function et(e10, t10) {
    G[++J] = e10.current, e10.current = t10;
  }
  var en = Z(null), er = Z(null), el = Z(null), ea = Z(null);
  function eo(e10, t10) {
    switch (et(el, t10), et(er, e10), et(en, null), t10.nodeType) {
      case 9:
      case 11:
        e10 = (e10 = t10.documentElement) && (e10 = e10.namespaceURI) ? cb(e10) : 0;
        break;
      default:
        if (e10 = t10.tagName, t10 = t10.namespaceURI) e10 = cw(t10 = cb(t10), e10);
        else switch (e10) {
          case "svg":
            e10 = 1;
            break;
          case "math":
            e10 = 2;
            break;
          default:
            e10 = 0;
        }
    }
    ee(en), et(en, e10);
  }
  function ei() {
    ee(en), ee(er), ee(el);
  }
  function eu(e10) {
    var t10 = e10.memoizedState;
    null !== t10 && (fF._currentValue = t10.memoizedState, et(ea, e10));
    var n10 = cw(t10 = en.current, e10.type);
    t10 !== n10 && (et(er, e10), et(en, n10));
  }
  function es(e10) {
    er.current === e10 && (ee(en), ee(er)), ea.current === e10 && (ee(ea), fF._currentValue = X);
  }
  function ec(e10) {
    if (void 0 === tZ) try {
      throw Error();
    } catch (e11) {
      var t10 = e11.stack.trim().match(/\n( *(at )?)/);
      tZ = t10 && t10[1] || "", t0 = -1 < e11.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e11.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
    return "\n" + tZ + e10 + t0;
  }
  var ef = false;
  function ed(e10, t10) {
    if (!e10 || ef) return "";
    ef = true;
    var n10 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r10 = { DetermineComponentFrameRoot: function() {
        try {
          if (t10) {
            var n11 = function() {
              throw Error();
            };
            if (Object.defineProperty(n11.prototype, "props", { set: function() {
              throw Error();
            } }), "object" == typeof Reflect && Reflect.construct) {
              try {
                Reflect.construct(n11, []);
              } catch (e11) {
                var r11 = e11;
              }
              Reflect.construct(e10, [], n11);
            } else {
              try {
                n11.call();
              } catch (e11) {
                r11 = e11;
              }
              n11 = false;
              try {
                var l11 = Object.getOwnPropertyDescriptor(e10.prototype, "props");
                Object.defineProperty(e10.prototype, "props", { configurable: true, set: function() {
                  throw Error();
                } }), n11 = true, new e10();
              } finally {
                n11 && (void 0 !== l11 ? Object.defineProperty(e10.prototype, "props", l11) : delete e10.prototype.props);
              }
            }
          } else {
            try {
              throw Error();
            } catch (e11) {
              r11 = e11;
            }
            (n11 = e10()) && "function" == typeof n11.catch && n11.catch(function() {
            });
          }
        } catch (e11) {
          if (e11 && r11 && "string" == typeof e11.stack) return [e11.stack, r11.stack];
        }
        return [null, null];
      } };
      r10.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l10 = Object.getOwnPropertyDescriptor(r10.DetermineComponentFrameRoot, "name");
      l10 && l10.configurable && Object.defineProperty(r10.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var a10 = r10.DetermineComponentFrameRoot(), o10 = a10[0], i10 = a10[1];
      if (o10 && i10) {
        var u10 = o10.split("\n"), s10 = i10.split("\n");
        for (l10 = r10 = 0; r10 < u10.length && !u10[r10].includes("DetermineComponentFrameRoot"); ) r10++;
        for (; l10 < s10.length && !s10[l10].includes("DetermineComponentFrameRoot"); ) l10++;
        if (r10 === u10.length || l10 === s10.length) for (r10 = u10.length - 1, l10 = s10.length - 1; 1 <= r10 && 0 <= l10 && u10[r10] !== s10[l10]; ) l10--;
        for (; 1 <= r10 && 0 <= l10; r10--, l10--) if (u10[r10] !== s10[l10]) {
          if (1 !== r10 || 1 !== l10) do
            if (r10--, l10--, 0 > l10 || u10[r10] !== s10[l10]) {
              var c10 = "\n" + u10[r10].replace(" at new ", " at ");
              return e10.displayName && c10.includes("<anonymous>") && (c10 = c10.replace("<anonymous>", e10.displayName)), c10;
            }
          while (1 <= r10 && 0 <= l10);
          break;
        }
      }
    } finally {
      ef = false, Error.prepareStackTrace = n10;
    }
    return (n10 = e10 ? e10.displayName || e10.name : "") ? ec(n10) : "";
  }
  function ep(e10) {
    try {
      var t10 = "", n10 = null;
      do
        t10 += (function(e11, t11) {
          switch (e11.tag) {
            case 26:
            case 27:
            case 5:
              return ec(e11.type);
            case 16:
              return ec("Lazy");
            case 13:
              return e11.child !== t11 && null !== t11 ? ec("Suspense Fallback") : ec("Suspense");
            case 19:
              return ec("SuspenseList");
            case 0:
            case 15:
              return ed(e11.type, false);
            case 11:
              return ed(e11.type.render, false);
            case 1:
              return ed(e11.type, true);
            case 31:
              return ec("Activity");
            case 30:
              return ec("ViewTransition");
            default:
              return "";
          }
        })(e10, n10), n10 = e10, e10 = e10.return;
      while (e10);
      return t10;
    } catch (e11) {
      return "\nError generating stack: " + e11.message + "\n" + e11.stack;
    }
  }
  var em = Object.prototype.hasOwnProperty, eh = a.unstable_scheduleCallback, eg = a.unstable_cancelCallback, ev = a.unstable_shouldYield, ey = a.unstable_requestPaint, eb = a.unstable_now, ew = a.unstable_getCurrentPriorityLevel, ek = a.unstable_ImmediatePriority, eS = a.unstable_UserBlockingPriority, eE = a.unstable_NormalPriority, ex = a.unstable_LowPriority, e_ = a.unstable_IdlePriority, eN = (a.log, a.unstable_setDisableYieldValue, null), eP = null, eC = Math.clz32 ? Math.clz32 : function(e10) {
    return 0 == (e10 >>>= 0) ? 32 : 31 - (eT(e10) / ez | 0) | 0;
  }, eT = Math.log, ez = Math.LN2, eO = 256, eL = 262144, eM = 4194304;
  function eR(e10) {
    var t10 = 42 & e10;
    if (0 !== t10) return t10;
    switch (e10 & -e10) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e10 & -e10;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return 3932160 & e10;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return 62914560 & e10;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e10;
    }
  }
  function eI(e10, t10, n10) {
    var r10 = e10.pendingLanes;
    if (0 === r10) return 0;
    var l10 = 0, a10 = e10.suspendedLanes, o10 = e10.pingedLanes;
    e10 = e10.warmLanes;
    var i10 = 134217727 & r10;
    return 0 !== i10 ? 0 != (r10 = i10 & ~a10) ? l10 = eR(r10) : 0 != (o10 &= i10) ? l10 = eR(o10) : n10 || 0 != (n10 = i10 & ~e10) && (l10 = eR(n10)) : 0 != (i10 = r10 & ~a10) ? l10 = eR(i10) : 0 !== o10 ? l10 = eR(o10) : n10 || 0 != (n10 = r10 & ~e10) && (l10 = eR(n10)), 0 === l10 ? 0 : 0 !== t10 && t10 !== l10 && 0 == (t10 & a10) && ((a10 = l10 & -l10) >= (n10 = t10 & -t10) || 32 === a10 && 0 != (4194048 & n10)) ? t10 : l10;
  }
  function eF(e10, t10) {
    return 0 == (e10.pendingLanes & ~(e10.suspendedLanes & ~e10.pingedLanes) & t10);
  }
  function eD(e10, t10) {
    0 != (8 & t10) && (t10 |= 32 & t10);
    var n10 = e10.entangledLanes;
    if (0 !== n10) for (e10 = e10.entanglements, n10 &= t10; 0 < n10; ) {
      var r10 = 31 - eC(n10), l10 = 1 << r10;
      t10 |= e10[r10], n10 &= ~l10;
    }
    return t10;
  }
  function eA() {
    var e10 = eM;
    return 0 == (62914560 & (eM <<= 1)) && (eM = 4194304), e10;
  }
  function ej(e10) {
    for (var t10 = [], n10 = 0; 31 > n10; n10++) t10.push(e10);
    return t10;
  }
  function eU(e10, t10) {
    e10.pendingLanes |= t10, 268435456 !== t10 && (e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.warmLanes = 0);
  }
  function eB(e10, t10, n10) {
    e10.pendingLanes |= t10, e10.suspendedLanes &= ~t10;
    var r10 = 31 - eC(t10);
    e10.entangledLanes |= t10, e10.entanglements[r10] = 1073741824 | e10.entanglements[r10] | 261930 & n10;
  }
  function eV(e10, t10) {
    var n10 = e10.entangledLanes |= t10;
    for (e10 = e10.entanglements; n10; ) {
      var r10 = 31 - eC(n10), l10 = 1 << r10;
      l10 & t10 | e10[r10] & t10 && (e10[r10] |= t10), n10 &= ~l10;
    }
  }
  function eH(e10, t10) {
    var n10 = t10 & -t10;
    return 0 != ((n10 = 0 != (42 & n10) ? 1 : e$(n10)) & (e10.suspendedLanes | t10)) ? 0 : n10;
  }
  function e$(e10) {
    switch (e10) {
      case 2:
        e10 = 1;
        break;
      case 8:
        e10 = 4;
        break;
      case 32:
        e10 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e10 = 128;
        break;
      case 268435456:
        e10 = 134217728;
        break;
      default:
        e10 = 0;
    }
    return e10;
  }
  function eQ(e10) {
    return 2 < (e10 &= -e10) ? 8 < e10 ? 0 != (134217727 & e10) ? 32 : 268435456 : 8 : 2;
  }
  function eW() {
    var e10 = Y.p;
    return 0 !== e10 ? e10 : void 0 === (e10 = window.event) ? 32 : fG(e10.type);
  }
  function eq(e10, t10) {
    var n10 = Y.p;
    try {
      return Y.p = e10, t10();
    } finally {
      Y.p = n10;
    }
  }
  var eK = Math.random().toString(36).slice(2), eY = "__reactFiber$" + eK, eX = "__reactProps$" + eK, eG = "__reactContainer$" + eK, eJ = "__reactEvents$" + eK, eZ = "__reactListeners$" + eK, e0 = "__reactHandles$" + eK, e1 = "__reactResources$" + eK, e2 = "__reactMarker$" + eK, e3 = "__reactLoad$" + eK;
  function e4(e10) {
    delete e10[eY], delete e10[eX], delete e10[eZ], delete e10[e0];
  }
  function e8(e10) {
    var t10;
    if (t10 = e10[eY]) return t10;
    for (var n10 = e10.parentNode; n10; ) {
      if (t10 = n10[eG] || n10[eY]) {
        if (n10 = t10.alternate, null !== t10.child || null !== n10 && null !== n10.child) for (e10 = fn(e10); null !== e10; ) {
          if (n10 = e10[eY]) return n10;
          e10 = fn(e10);
        }
        return t10;
      }
      n10 = (e10 = n10).parentNode;
    }
    return null;
  }
  function e6(e10) {
    if (e10 = e10[eY] || e10[eG]) {
      var t10 = e10.tag;
      if (5 === t10 || 6 === t10 || 13 === t10 || 31 === t10 || 26 === t10 || 27 === t10 || 3 === t10) return e10;
    }
    return null;
  }
  function e5(e10) {
    var t10 = e10.tag;
    if (5 === t10 || 26 === t10 || 27 === t10 || 6 === t10) return e10.stateNode;
    throw Error(u(33));
  }
  function e7(e10) {
    var t10 = e10[e1];
    return t10 || (t10 = e10[e1] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t10;
  }
  function e9(e10) {
    e10[e2] = true;
  }
  function te(e10) {
    e10[e3] = void 0;
  }
  var tt = /* @__PURE__ */ new Set(), tn = {};
  function tr(e10, t10) {
    tl(e10, t10), tl(e10 + "Capture", t10);
  }
  function tl(e10, t10) {
    for (tn[e10] = t10, e10 = 0; e10 < t10.length; e10++) tt.add(t10[e10]);
  }
  var ta = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), to = {}, ti = {}, tu = false;
  function ts() {
    var e10 = tu;
    return tu = false, e10;
  }
  function tc(e10, t10, n10) {
    if (em.call(ti, t10) || !em.call(to, t10) && (ta.test(t10) ? ti[t10] = true : (to[t10] = true, false))) if (null === n10) e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case "undefined":
        case "function":
        case "symbol":
          e10.removeAttribute(t10);
          return;
        case "boolean":
          var r10 = t10.toLowerCase().slice(0, 5);
          if ("data-" !== r10 && "aria-" !== r10) return void e10.removeAttribute(t10);
      }
      e10.setAttribute(t10, n10);
    }
  }
  function tf(e10, t10, n10) {
    if (null === n10) e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(t10);
          return;
      }
      e10.setAttribute(t10, n10);
    }
  }
  function td(e10, t10, n10, r10) {
    if (null === r10) e10.removeAttribute(n10);
    else {
      switch (typeof r10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(n10);
          return;
      }
      e10.setAttributeNS(t10, n10, r10);
    }
  }
  function tp(e10) {
    switch (typeof e10) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
      case "object":
        return e10;
      default:
        return "";
    }
  }
  function tm(e10) {
    var t10 = e10.type;
    return (e10 = e10.nodeName) && "input" === e10.toLowerCase() && ("checkbox" === t10 || "radio" === t10);
  }
  function th(e10) {
    if (!e10._valueTracker) {
      var t10 = tm(e10) ? "checked" : "value";
      e10._valueTracker = (function(e11, t11, n10) {
        var r10 = Object.getOwnPropertyDescriptor(e11.constructor.prototype, t11);
        if (!e11.hasOwnProperty(t11) && void 0 !== r10 && "function" == typeof r10.get && "function" == typeof r10.set) {
          var l10 = r10.get, a10 = r10.set;
          return Object.defineProperty(e11, t11, { configurable: true, get: function() {
            return l10.call(this);
          }, set: function(e12) {
            n10 = "" + e12, a10.call(this, e12);
          } }), Object.defineProperty(e11, t11, { enumerable: r10.enumerable }), { getValue: function() {
            return n10;
          }, setValue: function(e12) {
            n10 = "" + e12;
          }, stopTracking: function() {
            e11._valueTracker = null, delete e11[t11];
          } };
        }
      })(e10, t10, "" + e10[t10]);
    }
  }
  function tg(e10) {
    if (!e10) return false;
    var t10 = e10._valueTracker;
    if (!t10) return true;
    var n10 = t10.getValue(), r10 = "";
    return e10 && (r10 = tm(e10) ? e10.checked ? "true" : "false" : e10.value), (e10 = r10) !== n10 && (t10.setValue(e10), true);
  }
  var tv = /[\n"\\]/g;
  function ty(e10) {
    return e10.replace(tv, function(e11) {
      return "\\" + e11.charCodeAt(0).toString(16) + " ";
    });
  }
  function tb(e10, t10, n10, r10, l10, a10, o10, i10) {
    e10.name = "", null != o10 && "function" != typeof o10 && "symbol" != typeof o10 && "boolean" != typeof o10 ? e10.type = o10 : e10.removeAttribute("type"), null != t10 ? "number" === o10 ? (0 === t10 && "" === e10.value || e10.value != t10) && (e10.value = "" + tp(t10)) : e10.value !== "" + tp(t10) && (e10.value = "" + tp(t10)) : "submit" !== o10 && "reset" !== o10 || e10.removeAttribute("value"), null != t10 ? "number" === o10 && e10.value == t10 ? tk(e10, tp(e10.value)) : tk(e10, tp(t10)) : null != n10 ? tk(e10, tp(n10)) : null != r10 && e10.removeAttribute("value"), null == l10 && null != a10 && (e10.defaultChecked = !!a10), null != l10 && (e10.checked = l10 && "function" != typeof l10 && "symbol" != typeof l10), null != i10 && "function" != typeof i10 && "symbol" != typeof i10 && "boolean" != typeof i10 ? e10.name = "" + tp(i10) : e10.removeAttribute("name");
  }
  function tw(e10, t10, n10, r10, l10, a10, o10, i10) {
    if (null != a10 && "function" != typeof a10 && "symbol" != typeof a10 && "boolean" != typeof a10 && (e10.type = a10), null != t10 || null != n10) {
      if (("submit" === a10 || "reset" === a10) && null == t10) return void th(e10);
      n10 = null != n10 ? "" + tp(n10) : "", t10 = null != t10 ? "" + tp(t10) : n10, i10 || t10 === e10.value || (e10.value = t10), e10.defaultValue = t10;
    }
    r10 = "function" != typeof (r10 = null != r10 ? r10 : l10) && "symbol" != typeof r10 && !!r10, e10.checked = i10 ? e10.checked : !!r10, e10.defaultChecked = !!r10, null != o10 && "function" != typeof o10 && "symbol" != typeof o10 && "boolean" != typeof o10 && (e10.name = o10), th(e10);
  }
  function tk(e10, t10) {
    e10.defaultValue !== "" + t10 && (e10.defaultValue = "" + t10);
  }
  function tS(e10, t10, n10, r10) {
    if (e10 = e10.options, t10) {
      t10 = {};
      for (var l10 = 0; l10 < n10.length; l10++) t10["$" + n10[l10]] = true;
      for (n10 = 0; n10 < e10.length; n10++) l10 = t10.hasOwnProperty("$" + e10[n10].value), e10[n10].selected !== l10 && (e10[n10].selected = l10), l10 && r10 && (e10[n10].defaultSelected = true);
    } else {
      for (n10 = "" + tp(n10), t10 = null, l10 = 0; l10 < e10.length; l10++) {
        if (e10[l10].value === n10) {
          e10[l10].selected = true, r10 && (e10[l10].defaultSelected = true);
          return;
        }
        null !== t10 || e10[l10].disabled || (t10 = e10[l10]);
      }
      null !== t10 && (t10.selected = true);
    }
  }
  function tE(e10, t10, n10) {
    if (null != t10 && ((t10 = "" + tp(t10)) !== e10.value && (e10.value = t10), null == n10)) {
      e10.defaultValue !== t10 && (e10.defaultValue = t10);
      return;
    }
    e10.defaultValue = null != n10 ? "" + tp(n10) : "";
  }
  function tx(e10, t10, n10, r10) {
    if (null == t10) {
      if (null != r10) {
        if (null != n10) throw Error(u(92));
        if (q(r10)) {
          if (1 < r10.length) throw Error(u(93));
          r10 = r10[0];
        }
        n10 = r10;
      }
      null == n10 && (n10 = ""), t10 = n10;
    }
    e10.defaultValue = n10 = tp(t10), (r10 = e10.textContent) === n10 && "" !== r10 && null !== r10 && (e10.value = r10), th(e10);
  }
  function t_(e10, t10) {
    if (t10) {
      var n10 = e10.firstChild;
      if (n10 && n10 === e10.lastChild && 3 === n10.nodeType) {
        n10.nodeValue = t10;
        return;
      }
    }
    e10.textContent = t10;
  }
  var tN = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function tP(e10, t10, n10) {
    var r10 = 0 === t10.indexOf("--");
    null == n10 || "boolean" == typeof n10 || "" === n10 ? r10 ? e10.setProperty(t10, "") : "float" === t10 ? e10.cssFloat = "" : e10[t10] = "" : r10 ? e10.setProperty(t10, n10) : "number" != typeof n10 || 0 === n10 || tN.has(t10) ? "float" === t10 ? e10.cssFloat = n10 : e10[t10] = ("" + n10).trim() : e10[t10] = n10 + "px";
  }
  function tC(e10, t10, n10) {
    if (null != t10 && "object" != typeof t10) throw Error(u(62));
    if (e10 = e10.style, null != n10) {
      for (var r10 in n10) !n10.hasOwnProperty(r10) || null != t10 && t10.hasOwnProperty(r10) || (0 === r10.indexOf("--") ? e10.setProperty(r10, "") : "float" === r10 ? e10.cssFloat = "" : e10[r10] = "", tu = true);
      for (var l10 in t10) r10 = t10[l10], t10.hasOwnProperty(l10) && n10[l10] !== r10 && (tP(e10, l10, r10), tu = true);
    } else for (var a10 in t10) t10.hasOwnProperty(a10) && tP(e10, a10, t10[a10]);
  }
  function tT(e10) {
    if (-1 === e10.indexOf("-")) return false;
    switch (e10) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var tz = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), tO = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tL(e10) {
    return tO.test("" + e10) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e10;
  }
  function tM() {
  }
  var tR = null;
  function tI(e10) {
    return (e10 = e10.target || e10.srcElement || window).correspondingUseElement && (e10 = e10.correspondingUseElement), 3 === e10.nodeType ? e10.parentNode : e10;
  }
  var tF = null, tD = null;
  function tA(e10) {
    var t10 = e6(e10);
    if (t10 && (e10 = t10.stateNode)) {
      var n10 = e10[eX] || null;
      switch (e10 = t10.stateNode, t10.type) {
        case "input":
          if (tb(e10, n10.value, n10.defaultValue, n10.defaultValue, n10.checked, n10.defaultChecked, n10.type, n10.name), t10 = n10.name, "radio" === n10.type && null != t10) {
            for (n10 = e10; n10.parentNode; ) n10 = n10.parentNode;
            for (n10 = n10.querySelectorAll('input[name="' + ty("" + t10) + '"][type="radio"]'), t10 = 0; t10 < n10.length; t10++) {
              var r10 = n10[t10];
              if (r10 !== e10 && r10.form === e10.form) {
                var l10 = r10[eX] || null;
                if (!l10) throw Error(u(90));
                tb(r10, l10.value, l10.defaultValue, l10.defaultValue, l10.checked, l10.defaultChecked, l10.type, l10.name);
              }
            }
            for (t10 = 0; t10 < n10.length; t10++) (r10 = n10[t10]).form === e10.form && tg(r10);
          }
          break;
        case "textarea":
          tE(e10, n10.value, n10.defaultValue);
          break;
        case "select":
          null != (t10 = n10.value) && tS(e10, !!n10.multiple, t10, false);
      }
    }
  }
  var tj = false;
  function tU(e10, t10, n10) {
    if (tj) return e10(t10, n10);
    tj = true;
    try {
      return e10(t10);
    } finally {
      if (tj = false, (null !== tF || null !== tD) && (sf(), tF && (t10 = tF, e10 = tD, tD = tF = null, tA(t10), e10))) for (t10 = 0; t10 < e10.length; t10++) tA(e10[t10]);
    }
  }
  function tB(e10, t10) {
    var n10 = e10.stateNode;
    if (null === n10) return null;
    var r10 = n10[eX] || null;
    if (null === r10) return null;
    switch (n10 = r10[t10], t10) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r10 = !r10.disabled) || (r10 = "button" !== (e10 = e10.type) && "input" !== e10 && "select" !== e10 && "textarea" !== e10), e10 = !r10;
        break;
      default:
        e10 = false;
    }
    if (e10) return null;
    if (n10 && "function" != typeof n10) throw Error(u(231, t10, typeof n10));
    return n10;
  }
  var tV = "u" > typeof window && void 0 !== window.document && void 0 !== window.document.createElement, tH = false;
  if (tV) try {
    var t$ = {};
    Object.defineProperty(t$, "passive", { get: function() {
      tH = true;
    } }), window.addEventListener("test", t$, t$), window.removeEventListener("test", t$, t$);
  } catch (e10) {
    tH = false;
  }
  var tQ = null, tW = null, tq = null;
  function tK() {
    if (tq) return tq;
    var e10, t10, n10 = tW, r10 = n10.length, l10 = "value" in tQ ? tQ.value : tQ.textContent, a10 = l10.length;
    for (e10 = 0; e10 < r10 && n10[e10] === l10[e10]; e10++) ;
    var o10 = r10 - e10;
    for (t10 = 1; t10 <= o10 && n10[r10 - t10] === l10[a10 - t10]; t10++) ;
    return tq = l10.slice(e10, 1 < t10 ? 1 - t10 : void 0);
  }
  function tY(e10) {
    var t10 = e10.keyCode;
    return "charCode" in e10 ? 0 === (e10 = e10.charCode) && 13 === t10 && (e10 = 13) : e10 = t10, 10 === e10 && (e10 = 13), 32 <= e10 || 13 === e10 ? e10 : 0;
  }
  function tX() {
    return true;
  }
  function tG() {
    return false;
  }
  function tJ(e10) {
    function t10(t11, n10, r10, l10, a10) {
      for (var o10 in this._reactName = t11, this._targetInst = r10, this.type = n10, this.nativeEvent = l10, this.target = a10, this.currentTarget = null, e10) e10.hasOwnProperty(o10) && (t11 = e10[o10], this[o10] = t11 ? t11(l10) : l10[o10]);
      return this.isDefaultPrevented = (null != l10.defaultPrevented ? l10.defaultPrevented : false === l10.returnValue) ? tX : tG, this.isPropagationStopped = tG, this;
    }
    return _(t10.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e11 = this.nativeEvent;
      e11 && (e11.preventDefault ? e11.preventDefault() : "unknown" != typeof e11.returnValue && (e11.returnValue = false), this.isDefaultPrevented = tX);
    }, stopPropagation: function() {
      var e11 = this.nativeEvent;
      e11 && (e11.stopPropagation ? e11.stopPropagation() : "unknown" != typeof e11.cancelBubble && (e11.cancelBubble = true), this.isPropagationStopped = tX);
    }, persist: function() {
    }, isPersistent: tX }), t10;
  }
  var tZ, t0, t1, t2, t3, t4 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e10) {
    return e10.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, t8 = tJ(t4), t6 = _({}, t4, { view: 0, detail: 0 }), t5 = tJ(t6), t7 = _({}, t6, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ns, button: 0, buttons: 0, relatedTarget: function(e10) {
    return void 0 === e10.relatedTarget ? e10.fromElement === e10.srcElement ? e10.toElement : e10.fromElement : e10.relatedTarget;
  }, movementX: function(e10) {
    return "movementX" in e10 ? e10.movementX : (e10 !== t3 && (t3 && "mousemove" === e10.type ? (t1 = e10.screenX - t3.screenX, t2 = e10.screenY - t3.screenY) : t2 = t1 = 0, t3 = e10), t1);
  }, movementY: function(e10) {
    return "movementY" in e10 ? e10.movementY : t2;
  } }), t9 = tJ(t7), ne = tJ(_({}, t7, { dataTransfer: 0 })), nt = tJ(_({}, t6, { relatedTarget: 0 })), nn = tJ(_({}, t4, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), nr = tJ(_({}, t4, { clipboardData: function(e10) {
    return "clipboardData" in e10 ? e10.clipboardData : window.clipboardData;
  } })), nl = tJ(_({}, t4, { data: 0 })), na = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, no = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, ni = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function nu(e10) {
    var t10 = this.nativeEvent;
    return t10.getModifierState ? t10.getModifierState(e10) : !!(e10 = ni[e10]) && !!t10[e10];
  }
  function ns() {
    return nu;
  }
  var nc = tJ(_({}, t6, { key: function(e10) {
    if (e10.key) {
      var t10 = na[e10.key] || e10.key;
      if ("Unidentified" !== t10) return t10;
    }
    return "keypress" === e10.type ? 13 === (e10 = tY(e10)) ? "Enter" : String.fromCharCode(e10) : "keydown" === e10.type || "keyup" === e10.type ? no[e10.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ns, charCode: function(e10) {
    return "keypress" === e10.type ? tY(e10) : 0;
  }, keyCode: function(e10) {
    return "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  }, which: function(e10) {
    return "keypress" === e10.type ? tY(e10) : "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  } })), nf = tJ(_({}, t7, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), nd = tJ(_({}, t4, { submitter: 0 })), np = tJ(_({}, t6, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ns })), nm = tJ(_({}, t4, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), nh = tJ(_({}, t7, { deltaX: function(e10) {
    return "deltaX" in e10 ? e10.deltaX : "wheelDeltaX" in e10 ? -e10.wheelDeltaX : 0;
  }, deltaY: function(e10) {
    return "deltaY" in e10 ? e10.deltaY : "wheelDeltaY" in e10 ? -e10.wheelDeltaY : "wheelDelta" in e10 ? -e10.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), ng = tJ(_({}, t4, { newState: 0, oldState: 0, source: 0 })), nv = [9, 13, 27, 32], ny = tV && "CompositionEvent" in window, nb = null;
  tV && "documentMode" in document && (nb = document.documentMode);
  var nw = tV && "TextEvent" in window && !nb, nk = tV && (!ny || nb && 8 < nb && 11 >= nb), nS = false;
  function nE(e10, t10) {
    switch (e10) {
      case "keyup":
        return -1 !== nv.indexOf(t10.keyCode);
      case "keydown":
        return 229 !== t10.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function nx(e10) {
    return "object" == typeof (e10 = e10.detail) && "data" in e10 ? e10.data : null;
  }
  var n_ = false, nN = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function nP(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return "input" === t10 ? !!nN[e10.type] : "textarea" === t10;
  }
  function nC(e10, t10, n10, r10) {
    tF ? tD ? tD.push(r10) : tD = [r10] : tF = r10, 0 < (t10 = cl(t10, "onChange")).length && (n10 = new t8("onChange", "change", null, n10, r10), e10.push({ event: n10, listeners: t10 }));
  }
  var nT = null, nz = null;
  function nO(e10) {
    s6(e10, 0);
  }
  function nL(e10) {
    if (tg(e5(e10))) return e10;
  }
  function nM(e10, t10) {
    if ("change" === e10) return t10;
  }
  var nR = false;
  if (tV) {
    if (tV) {
      var nI = "oninput" in document;
      if (!nI) {
        var nF = document.createElement("div");
        nF.setAttribute("oninput", "return;"), nI = "function" == typeof nF.oninput;
      }
      r = nI;
    } else r = false;
    nR = r && (!document.documentMode || 9 < document.documentMode);
  }
  function nD() {
    nT && (nT.detachEvent("onpropertychange", nA), nz = nT = null);
  }
  function nA(e10) {
    if ("value" === e10.propertyName && nL(nz)) {
      var t10 = [];
      nC(t10, nz, e10, tI(e10)), tU(nO, t10);
    }
  }
  function nj(e10, t10, n10) {
    "focusin" === e10 ? (nD(), nT = t10, nz = n10, nT.attachEvent("onpropertychange", nA)) : "focusout" === e10 && nD();
  }
  function nU(e10) {
    if ("selectionchange" === e10 || "keyup" === e10 || "keydown" === e10) return nL(nz);
  }
  function nB(e10, t10) {
    if ("click" === e10) return nL(t10);
  }
  function nV(e10, t10) {
    if ("input" === e10 || "change" === e10) return nL(t10);
  }
  var nH = "function" == typeof Object.is ? Object.is : function(e10, t10) {
    return e10 === t10 && (0 !== e10 || 1 / e10 == 1 / t10) || e10 != e10 && t10 != t10;
  };
  function n$(e10, t10) {
    if (nH(e10, t10)) return true;
    if ("object" != typeof e10 || null === e10 || "object" != typeof t10 || null === t10) return false;
    var n10 = Object.keys(e10), r10 = Object.keys(t10);
    if (n10.length !== r10.length) return false;
    for (r10 = 0; r10 < n10.length; r10++) {
      var l10 = n10[r10];
      if (!em.call(t10, l10) || !nH(e10[l10], t10[l10])) return false;
    }
    return true;
  }
  function nQ(e10) {
    if (void 0 === (e10 = e10 || ("u" > typeof document ? document : void 0))) return null;
    try {
      return e10.activeElement || e10.body;
    } catch (t10) {
      return e10.body;
    }
  }
  function nW(e10) {
    for (; e10 && e10.firstChild; ) e10 = e10.firstChild;
    return e10;
  }
  function nq(e10, t10) {
    var n10, r10 = nW(e10);
    for (e10 = 0; r10; ) {
      if (3 === r10.nodeType) {
        if (n10 = e10 + r10.textContent.length, e10 <= t10 && n10 >= t10) return { node: r10, offset: t10 - e10 };
        e10 = n10;
      }
      e: {
        for (; r10; ) {
          if (r10.nextSibling) {
            r10 = r10.nextSibling;
            break e;
          }
          r10 = r10.parentNode;
        }
        r10 = void 0;
      }
      r10 = nW(r10);
    }
  }
  function nK(e10) {
    e10 = null != e10 && null != e10.ownerDocument && null != e10.ownerDocument.defaultView ? e10.ownerDocument.defaultView : window;
    for (var t10 = nQ(e10.document); t10 instanceof e10.HTMLIFrameElement; ) {
      try {
        var n10 = "string" == typeof t10.contentWindow.location.href;
      } catch (e11) {
        n10 = false;
      }
      if (n10) e10 = t10.contentWindow;
      else break;
      t10 = nQ(e10.document);
    }
    return t10;
  }
  function nY(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t10 && ("input" === t10 && ("text" === e10.type || "search" === e10.type || "tel" === e10.type || "url" === e10.type || "password" === e10.type) || "textarea" === t10 || "true" === e10.contentEditable);
  }
  var nX = tV && "documentMode" in document && 11 >= document.documentMode, nG = null, nJ = null, nZ = null, n0 = false;
  function n1(e10, t10, n10) {
    var r10 = n10.window === n10 ? n10.document : 9 === n10.nodeType ? n10 : n10.ownerDocument;
    n0 || null == nG || nG !== nQ(r10) || (r10 = "selectionStart" in (r10 = nG) && nY(r10) ? { start: r10.selectionStart, end: r10.selectionEnd } : { anchorNode: (r10 = (r10.ownerDocument && r10.ownerDocument.defaultView || window).getSelection()).anchorNode, anchorOffset: r10.anchorOffset, focusNode: r10.focusNode, focusOffset: r10.focusOffset }, nZ && n$(nZ, r10) || (nZ = r10, 0 < (r10 = cl(nJ, "onSelect")).length && (t10 = new t8("onSelect", "select", null, t10, n10), e10.push({ event: t10, listeners: r10 }), t10.target = nG)));
  }
  function n2(e10, t10) {
    var n10 = {};
    return n10[e10.toLowerCase()] = t10.toLowerCase(), n10["Webkit" + e10] = "webkit" + t10, n10["Moz" + e10] = "moz" + t10, n10;
  }
  var n3 = { animationcancel: n2("Animation", "AnimationCancel"), animationend: n2("Animation", "AnimationEnd"), animationiteration: n2("Animation", "AnimationIteration"), animationstart: n2("Animation", "AnimationStart"), transitionrun: n2("Transition", "TransitionRun"), transitionstart: n2("Transition", "TransitionStart"), transitioncancel: n2("Transition", "TransitionCancel"), transitionend: n2("Transition", "TransitionEnd") }, n4 = {}, n8 = {};
  function n6(e10) {
    if (n4[e10]) return n4[e10];
    if (!n3[e10]) return e10;
    var t10, n10 = n3[e10];
    for (t10 in n10) if (n10.hasOwnProperty(t10) && t10 in n8) return n4[e10] = n10[t10];
    return e10;
  }
  tV && (n8 = document.createElement("div").style, "AnimationEvent" in window || (delete n3.animationcancel.animation, delete n3.animationend.animation, delete n3.animationiteration.animation, delete n3.animationstart.animation), "TransitionEvent" in window || delete n3.transitionend.transition);
  var n5 = n6("animationcancel"), n7 = n6("animationend"), n9 = n6("animationiteration"), re = n6("animationstart"), rt = n6("transitionrun"), rn = n6("transitionstart"), rr = n6("transitioncancel"), rl = n6("transitionend"), ra = /* @__PURE__ */ new Map(), ro = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ri(e10, t10) {
    ra.set(e10, t10), tr(t10, [e10]);
  }
  ro.push("scrollEnd");
  var ru = 0;
  function rs(e10, t10) {
    return null != e10.name && "auto" !== e10.name ? e10.name : null !== t10.autoName ? t10.autoName : t10.autoName = e10 = "_" + (e10 = u3.identifierPrefix) + "t_" + (ru++).toString(32) + "_";
  }
  function rc(e10) {
    if (null == e10 || "string" == typeof e10) return e10;
    var t10 = null, n10 = st;
    if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
      var l10 = e10[n10[r10]];
      if (null != l10) {
        if ("none" === l10) return "none";
        t10 = null == t10 ? l10 : t10 + " " + l10;
      }
    }
    return null == t10 ? e10.default : t10;
  }
  function rf(e10, t10) {
    return e10 = rc(e10), null == (t10 = rc(t10)) ? "auto" === e10 ? null : e10 : "auto" === t10 ? null : t10;
  }
  var rd = "function" == typeof reportError ? reportError : function(e10) {
    if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
      var t10 = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: "object" == typeof e10 && null !== e10 && "string" == typeof e10.message ? String(e10.message) : String(e10), error: e10 });
      if (!window.dispatchEvent(t10)) return;
    } else if ("object" == typeof l.default && "function" == typeof l.default.emit) return void l.default.emit("uncaughtException", e10);
    console.error(e10);
  }, rp = [], rm = 0, rh = 0;
  function rg() {
    for (var e10 = rm, t10 = rh = rm = 0; t10 < e10; ) {
      var n10 = rp[t10];
      rp[t10++] = null;
      var r10 = rp[t10];
      rp[t10++] = null;
      var l10 = rp[t10];
      rp[t10++] = null;
      var a10 = rp[t10];
      if (rp[t10++] = null, null !== r10 && null !== l10) {
        var o10 = r10.pending;
        null === o10 ? l10.next = l10 : (l10.next = o10.next, o10.next = l10), r10.pending = l10;
      }
      0 !== a10 && rw(n10, l10, a10);
    }
  }
  function rv(e10, t10, n10, r10) {
    rp[rm++] = e10, rp[rm++] = t10, rp[rm++] = n10, rp[rm++] = r10, rh |= r10, e10.lanes |= r10, null !== (e10 = e10.alternate) && (e10.lanes |= r10);
  }
  function ry(e10, t10, n10, r10) {
    return rv(e10, t10, n10, r10), rk(e10);
  }
  function rb(e10, t10) {
    return rv(e10, null, null, t10), rk(e10);
  }
  function rw(e10, t10, n10) {
    e10.lanes |= n10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= n10);
    for (var l10 = false, a10 = e10.return; null !== a10; ) a10.childLanes |= n10, null !== (r10 = a10.alternate) && (r10.childLanes |= n10), 22 === a10.tag && (null === (e10 = a10.stateNode) || 1 & e10._visibility || (l10 = true)), e10 = a10, a10 = a10.return;
    return 3 === e10.tag ? (a10 = e10.stateNode, l10 && null !== t10 && (l10 = 31 - eC(n10), null === (r10 = (e10 = a10.hiddenUpdates)[l10]) ? e10[l10] = [t10] : r10.push(t10), t10.lane = 536870912 | n10), a10) : null;
  }
  function rk(e10) {
    if (50 < sn) throw sn = 0, sr = null, Error(u(185));
    for (var t10 = e10.return; null !== t10; ) t10 = (e10 = t10).return;
    return 3 === e10.tag ? e10.stateNode : null;
  }
  var rS = {};
  function rE(e10, t10, n10, r10) {
    this.tag = e10, this.key = n10, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t10, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r10, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rx(e10, t10, n10, r10) {
    return new rE(e10, t10, n10, r10);
  }
  function r_(e10) {
    return !(!(e10 = e10.prototype) || !e10.isReactComponent);
  }
  function rN(e10, t10) {
    var n10 = e10.alternate;
    return null === n10 ? ((n10 = rx(e10.tag, t10, e10.key, e10.mode)).elementType = e10.elementType, n10.type = e10.type, n10.stateNode = e10.stateNode, n10.alternate = e10, e10.alternate = n10) : (n10.pendingProps = t10, n10.type = e10.type, n10.flags = 0, n10.subtreeFlags = 0, n10.deletions = null), n10.flags = 1206910976 & e10.flags, n10.childLanes = e10.childLanes, n10.lanes = e10.lanes, n10.child = e10.child, n10.memoizedProps = e10.memoizedProps, n10.memoizedState = e10.memoizedState, n10.updateQueue = e10.updateQueue, t10 = e10.dependencies, n10.dependencies = null === t10 ? null : { lanes: t10.lanes, firstContext: t10.firstContext }, n10.sibling = e10.sibling, n10.index = e10.index, n10.ref = e10.ref, n10.refCleanup = e10.refCleanup, n10;
  }
  function rP(e10, t10) {
    e10.flags &= 1206910978;
    var n10 = e10.alternate;
    return null === n10 ? (e10.childLanes = 0, e10.lanes = t10, e10.child = null, e10.subtreeFlags = 0, e10.memoizedProps = null, e10.memoizedState = null, e10.updateQueue = null, e10.dependencies = null, e10.stateNode = null) : (e10.childLanes = n10.childLanes, e10.lanes = n10.lanes, e10.child = n10.child, e10.subtreeFlags = 0, e10.deletions = null, e10.memoizedProps = n10.memoizedProps, e10.memoizedState = n10.memoizedState, e10.updateQueue = n10.updateQueue, e10.type = n10.type, e10.dependencies = null === (t10 = n10.dependencies) ? null : { lanes: t10.lanes, firstContext: t10.firstContext }), e10;
  }
  function rC(e10, t10, n10, r10, l10, a10) {
    var o10 = 0;
    if ("function" == typeof (r10 = e10)) r_(r10) && (o10 = 1);
    else if ("string" == typeof r10) o10 = !(function(e11, t11, n11) {
      if (1 === n11 || null != t11.itemProp) return false;
      switch (e11) {
        case "meta":
        case "title":
          return true;
        case "style":
          if ("string" != typeof t11.precedence || "string" != typeof t11.href || "" === t11.href) break;
          return true;
        case "link":
          if ("string" != typeof t11.rel || "string" != typeof t11.href || "" === t11.href || t11.onLoad || t11.onError) break;
          if ("stylesheet" === t11.rel) return e11 = t11.disabled, "string" == typeof t11.precedence && null == e11;
          return true;
        case "script":
          if (t11.async && "function" != typeof t11.async && "symbol" != typeof t11.async && !t11.onLoad && !t11.onError && t11.src && "string" == typeof t11.src) return true;
      }
      return false;
    })(e10, n10, en.current) ? "html" === e10 || "head" === e10 || "body" === e10 ? 27 : 5 : 26;
    else e: switch (r10) {
      case j:
        return (e10 = rx(31, n10, t10, l10)).elementType = j, e10.lanes = a10, e10;
      case T:
        return rT(n10.children, l10, a10, t10);
      case z:
        o10 = 8, l10 |= 24;
        break;
      case O:
        return (e10 = rx(12, n10, t10, 2 | l10)).elementType = O, e10.lanes = a10, e10;
      case I:
        return (e10 = rx(13, n10, t10, l10)).elementType = I, e10.lanes = a10, e10;
      case F:
        return (e10 = rx(19, n10, t10, l10)).elementType = F, e10.lanes = a10, e10;
      case U:
      case V:
        return (e10 = rx(30, n10, t10, e10 = 32 | l10)).elementType = V, e10.lanes = a10, e10.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e10;
      default:
        if ("object" == typeof r10 && null !== r10) switch (r10.$$typeof) {
          case M:
            o10 = 10;
            break e;
          case L:
            o10 = 9;
            break e;
          case R:
            o10 = 11;
            break e;
          case D:
            o10 = 14;
            break e;
          case A:
            o10 = 16, r10 = null;
            break e;
        }
        o10 = 29, n10 = Error(u(130, null === e10 ? "null" : typeof e10, "")), r10 = null;
    }
    return (t10 = rx(o10, n10, t10, l10)).elementType = e10, t10.type = r10, t10.lanes = a10, t10;
  }
  function rT(e10, t10, n10, r10) {
    return (e10 = rx(7, e10, r10, t10)).lanes = n10, e10;
  }
  function rz(e10, t10, n10) {
    return (e10 = rx(6, e10, null, t10)).lanes = n10, e10;
  }
  function rO(e10) {
    var t10 = rx(18, null, null, 0);
    return t10.stateNode = e10, t10;
  }
  function rL(e10, t10, n10) {
    return (t10 = rx(4, null !== e10.children ? e10.children : [], e10.key, t10)).lanes = n10, t10.stateNode = { containerInfo: e10.containerInfo, pendingChildren: null, implementation: e10.implementation }, t10;
  }
  var rM = /* @__PURE__ */ new WeakMap();
  function rR(e10, t10) {
    if ("object" == typeof e10 && null !== e10) {
      var n10 = rM.get(e10);
      return void 0 !== n10 ? n10 : (t10 = { value: e10, source: t10, stack: ep(t10) }, rM.set(e10, t10), t10);
    }
    return { value: e10, source: t10, stack: ep(t10) };
  }
  var rI = [], rF = 0, rD = null, rA = 0, rj = [], rU = 0, rB = null, rV = 1, rH = "";
  function r$(e10, t10) {
    rI[rF++] = rA, rI[rF++] = rD, rD = e10, rA = t10;
  }
  function rQ(e10, t10, n10) {
    rj[rU++] = rV, rj[rU++] = rH, rj[rU++] = rB, rB = e10;
    var r10 = rV;
    e10 = rH;
    var l10 = 32 - eC(r10) - 1;
    r10 &= ~(1 << l10), n10 += 1;
    var a10 = 32 - eC(t10) + l10;
    if (30 < a10) {
      var o10 = l10 - l10 % 5;
      a10 = (r10 & (1 << o10) - 1).toString(32), r10 >>= o10, l10 -= o10, rV = 1 << 32 - eC(t10) + l10 | n10 << l10 | r10, rH = a10 + e10;
    } else rV = 1 << a10 | n10 << l10 | r10, rH = e10;
  }
  function rW(e10) {
    null !== e10.return && (r$(e10, 1), rQ(e10, 1, 0));
  }
  function rq(e10) {
    for (; e10 === rD; ) rD = rI[--rF], rI[rF] = null, rA = rI[--rF], rI[rF] = null;
    for (; e10 === rB; ) rB = rj[--rU], rj[rU] = null, rH = rj[--rU], rj[rU] = null, rV = rj[--rU], rj[rU] = null;
  }
  function rK(e10, t10) {
    rj[rU++] = rV, rj[rU++] = rH, rj[rU++] = rB, rV = t10.id, rH = t10.overflow, rB = e10;
  }
  var rY = null, rX = null, rG = false, rJ = null, rZ = false, r0 = Error(u(519));
  function r1(e10) {
    var t10 = Error(u(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", ""));
    throw r5(rR(t10, e10)), r0;
  }
  function r2(e10) {
    var t10 = e10.stateNode, n10 = e10.type, r10 = e10.memoizedProps;
    switch (t10[eY] = e10, t10[eX] = r10, n10) {
      case "dialog":
        s5("cancel", t10), s5("close", t10);
        break;
      case "iframe":
      case "object":
      case "embed":
        s5("load", t10);
        break;
      case "video":
      case "audio":
        for (n10 = 0; n10 < s4.length; n10++) s5(s4[n10], t10);
        break;
      case "source":
        s5("error", t10);
        break;
      case "img":
      case "image":
      case "link":
        s5("error", t10), s5("load", t10);
        break;
      case "details":
        s5("toggle", t10);
        break;
      case "input":
        s5("invalid", t10), tw(t10, r10.value, r10.defaultValue, r10.checked, r10.defaultChecked, r10.type, r10.name, true);
        break;
      case "select":
        s5("invalid", t10);
        break;
      case "textarea":
        s5("invalid", t10), tx(t10, r10.value, r10.defaultValue, r10.children);
    }
    "string" != typeof (n10 = r10.children) && "number" != typeof n10 && "bigint" != typeof n10 || t10.textContent === "" + n10 || true === r10.suppressHydrationWarning || cc(t10.textContent, n10) ? (null != r10.popover && (s5("beforetoggle", t10), s5("toggle", t10)), null != r10.onScroll && s5("scroll", t10), null != r10.onScrollEnd && s5("scrollend", t10), null != r10.onClick && (t10.onclick = tM), t10 = true) : t10 = false, t10 || r1(e10, true);
  }
  function r3(e10) {
    for (rY = e10.return; rY; ) switch (rY.tag) {
      case 5:
      case 31:
      case 13:
        rZ = false;
        return;
      case 27:
      case 3:
        rZ = true;
        return;
      default:
        rY = rY.return;
    }
  }
  function r4(e10) {
    if (e10 !== rY) return false;
    if (!rG) return r3(e10), rG = true, false;
    var t10, n10 = e10.tag;
    if ((t10 = 3 !== n10 && 27 !== n10) && ((t10 = 5 === n10) && (t10 = "form" === (t10 = e10.type) || "button" === t10 || cS(e10.type, e10.memoizedProps)), t10 = !t10), t10 && rX && r1(e10), r3(e10), 13 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null)) throw Error(u(317));
      rX = ft(e10);
    } else if (31 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null)) throw Error(u(317));
      rX = ft(e10);
    } else 27 === n10 ? (n10 = rX, cz(e10.type) ? (e10 = fe, fe = null, rX = e10) : rX = n10) : rX = rY ? c9(e10.stateNode.nextSibling) : null;
    return true;
  }
  function r8() {
    rX = rY = null, rG = false;
  }
  function r6() {
    var e10 = rJ;
    return null !== e10 && (null === uY ? uY = e10 : uY.push.apply(uY, e10), rJ = null), e10;
  }
  function r5(e10) {
    null === rJ ? rJ = [e10] : rJ.push(e10);
  }
  var r7 = Z(null), r9 = null, le = null;
  function lt(e10, t10, n10) {
    et(r7, t10._currentValue), t10._currentValue = n10;
  }
  function ln(e10) {
    e10._currentValue = r7.current, ee(r7);
  }
  function lr(e10, t10, n10) {
    for (; null !== e10; ) {
      var r10 = e10.alternate;
      if ((e10.childLanes & t10) !== t10 ? (e10.childLanes |= t10, null !== r10 && (r10.childLanes |= t10)) : null !== r10 && (r10.childLanes & t10) !== t10 && (r10.childLanes |= t10), e10 === n10) break;
      e10 = e10.return;
    }
  }
  function ll(e10, t10, n10, r10) {
    var l10 = e10.child;
    for (null !== l10 && (l10.return = e10); null !== l10; ) {
      var a10 = l10.dependencies;
      if (null !== a10) {
        var o10 = l10.child;
        a10 = a10.firstContext;
        e: for (; null !== a10; ) {
          var i10 = a10;
          a10 = l10;
          for (var s10 = 0; s10 < t10.length; s10++) if (i10.context === t10[s10]) {
            a10.lanes |= n10, null !== (i10 = a10.alternate) && (i10.lanes |= n10), lr(a10.return, n10, e10), r10 || (o10 = null);
            break e;
          }
          a10 = i10.next;
        }
      } else if (18 === l10.tag) {
        if (null === (o10 = l10.return)) throw Error(u(341));
        o10.lanes |= n10, null !== (a10 = o10.alternate) && (a10.lanes |= n10), lr(o10, n10, e10), o10 = null;
      } else 13 === l10.tag && null !== l10.memoizedState && null === l10.memoizedState.dehydrated ? (l10.lanes |= n10, null !== (o10 = l10.alternate) && (o10.lanes |= n10), lr(l10.return, n10, e10), o10 = null !== (o10 = l10.child) ? o10.sibling : null) : o10 = l10.child;
      if (null !== o10) o10.return = l10;
      else for (o10 = l10; null !== o10; ) {
        if (o10 === e10) {
          o10 = null;
          break;
        }
        if (null !== (l10 = o10.sibling)) {
          l10.return = o10.return, o10 = l10;
          break;
        }
        o10 = o10.return;
      }
      l10 = o10;
    }
  }
  function la(e10, t10, n10, r10) {
    e10 = null;
    for (var l10 = t10, a10 = false; null !== l10; ) {
      if (!a10) {
        if (0 != (524288 & l10.flags)) a10 = true;
        else if (0 != (262144 & l10.flags)) break;
      }
      if (10 === l10.tag) {
        var o10 = l10.alternate;
        if (null === o10) throw Error(u(387));
        if (null !== (o10 = o10.memoizedProps)) {
          var i10 = l10.type;
          nH(l10.pendingProps.value, o10.value) || (null !== e10 ? e10.push(i10) : e10 = [i10]);
        }
      } else if (l10 === ea.current) {
        if (null === (o10 = l10.alternate)) throw Error(u(387));
        o10.memoizedState.memoizedState !== l10.memoizedState.memoizedState && (null !== e10 ? e10.push(fF) : e10 = [fF]);
      }
      l10 = l10.return;
    }
    return null !== e10 && ll(t10, e10, n10, r10), t10.flags |= 262144, null !== e10;
  }
  function lo(e10) {
    for (e10 = e10.firstContext; null !== e10; ) {
      if (!nH(e10.context._currentValue, e10.memoizedValue)) return true;
      e10 = e10.next;
    }
    return false;
  }
  function li(e10) {
    r9 = e10, le = null, null !== (e10 = e10.dependencies) && (e10.firstContext = null);
  }
  function lu(e10) {
    return lc(r9, e10);
  }
  function ls(e10, t10) {
    return null === r9 && li(e10), lc(e10, t10);
  }
  function lc(e10, t10) {
    var n10 = t10._currentValue;
    if (t10 = { context: t10, memoizedValue: n10, next: null }, null === le) {
      if (null === e10) throw Error(u(308));
      le = t10, e10.dependencies = { lanes: 0, firstContext: t10 }, e10.flags |= 524288;
    } else le = le.next = t10;
    return n10;
  }
  var lf = "u" > typeof AbortController ? AbortController : function() {
    var e10 = [], t10 = this.signal = { aborted: false, addEventListener: function(t11, n10) {
      e10.push(n10);
    } };
    this.abort = function() {
      t10.aborted = true, e10.forEach(function(e11) {
        return e11();
      });
    };
  }, ld = a.unstable_scheduleCallback, lp = a.unstable_NormalPriority, lm = { $$typeof: M, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function lh() {
    return { controller: new lf(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function lg(e10) {
    e10.refCount--, 0 === e10.refCount && ld(lp, function() {
      e10.controller.abort();
    });
  }
  function lv(e10, t10) {
    if (0 != (4194048 & e10.pendingLanes)) {
      var n10 = e10.transitionTypes;
      for (null === n10 && (n10 = e10.transitionTypes = []), e10 = 0; e10 < t10.length; e10++) {
        var r10 = t10[e10];
        -1 === n10.indexOf(r10) && n10.push(r10);
      }
    }
  }
  var ly = null, lb = null, lw = 0, lk = 0, lS = null;
  function lE() {
    if (0 == --lw && (ly = null, null !== lb)) {
      null !== lS && (lS.status = "fulfilled");
      var e10 = lb;
      lb = null, lk = 0, lS = null;
      for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
    }
  }
  var lx = K.S;
  K.S = function(e10, t10) {
    if (uJ = eb(), "object" == typeof t10 && null !== t10 && "function" == typeof t10.then && (function(e11) {
      if (null === lb) {
        var t11 = lb = [];
        lw = 0, lk = s0(), lS = { status: "pending", value: void 0, then: function(e12) {
          t11.push(e12);
        } };
      }
      lw++, e11.then(lE, lE);
    })(t10), null !== ly) for (var n10 = sB; null !== n10; ) lv(n10, ly), n10 = n10.next;
    if (null !== (n10 = e10.types)) {
      for (var r10 = sB; null !== r10; ) lv(r10, n10), r10 = r10.next;
      if (0 !== lk) {
        null === (r10 = ly) && (r10 = ly = []);
        for (var l10 = 0; l10 < n10.length; l10++) {
          var a10 = n10[l10];
          -1 === r10.indexOf(a10) && r10.push(a10);
        }
      }
    }
    null !== lx && lx(e10, t10);
  };
  var l_ = Z(null);
  function lN() {
    var e10 = l_.current;
    return null !== e10 ? e10 : uM.pooledCache;
  }
  function lP(e10, t10) {
    null === t10 ? et(l_, l_.current) : et(l_, t10.pool);
  }
  function lC() {
    var e10 = lN();
    return null === e10 ? null : { parent: lm._currentValue, pool: e10 };
  }
  var lT = Error(u(460)), lz = Error(u(474)), lO = Error(u(542)), lL = { then: function() {
  } };
  function lM(e10) {
    return "fulfilled" === (e10 = e10.status) || "rejected" === e10;
  }
  function lR(e10, t10, n10) {
    switch (void 0 === (n10 = e10[n10]) ? e10.push(t10) : n10 !== t10 && (t10.then(tM, tM), t10 = n10), t10.status) {
      case "fulfilled":
        return t10.value;
      case "rejected":
        if (lA(e10 = t10.reason), void 0 === e10 && !("reason" in t10)) throw Error(u(600));
        throw e10;
      default:
        if ("string" == typeof t10.status) t10.then(tM, tM);
        else {
          if (null !== (e10 = uM) && 100 < e10.shellSuspendCounter) throw Error(u(482));
          (e10 = t10).status = "pending", e10.then(function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "fulfilled", n11.value = e11;
            }
          }, function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "rejected", n11.reason = e11;
            }
          });
        }
        switch (t10.status) {
          case "fulfilled":
            return t10.value;
          case "rejected":
            throw lA(e10 = t10.reason), e10;
        }
        throw lF = t10, lT;
    }
  }
  function lI(e10) {
    try {
      return (0, e10._init)(e10._payload);
    } catch (e11) {
      if (null !== e11 && "object" == typeof e11 && "function" == typeof e11.then) throw lF = e11, lT;
      throw e11;
    }
  }
  var lF = null;
  function lD() {
    if (null === lF) throw Error(u(459));
    var e10 = lF;
    return lF = null, e10;
  }
  function lA(e10) {
    if (e10 === lT || e10 === lO) throw Error(u(483));
  }
  var lj = null, lU = 0;
  function lB(e10) {
    var t10 = lU;
    return lU += 1, null === lj && (lj = []), lR(lj, e10, t10);
  }
  function lV(e10, t10) {
    e10.ref = void 0 !== (t10 = t10.props.ref) ? t10 : null;
  }
  function lH(e10, t10) {
    if (t10.$$typeof === N) throw Error(u(525));
    throw Error(u(31, "[object Object]" === (e10 = Object.prototype.toString.call(t10)) ? "object with keys {" + Object.keys(t10).join(", ") + "}" : e10));
  }
  function l$(e10) {
    function t10(t11, n11) {
      if (e10) {
        var r11 = t11.deletions;
        null === r11 ? (t11.deletions = [n11], t11.flags |= 16) : r11.push(n11);
      }
    }
    function n10(n11, r11) {
      if (!e10) return null;
      for (; null !== r11; ) t10(n11, r11), r11 = r11.sibling;
      return null;
    }
    function r10(e11) {
      for (var t11 = /* @__PURE__ */ new Map(); null !== e11; ) null === e11.key ? t11.set(e11.index, e11) : t11.set(e11.key, e11), e11 = e11.sibling;
      return t11;
    }
    function l10(e11, t11) {
      return (e11 = rN(e11, t11)).index = 0, e11.sibling = null, e11;
    }
    function a10(t11, n11, r11) {
      return (t11.index = r11, e10) ? null !== (r11 = t11.alternate) ? (r11 = r11.index) < n11 ? (t11.flags |= 2, n11) : r11 : (t11.flags |= 134217730, n11) : (t11.flags |= 1048576, n11);
    }
    function o10(t11) {
      return e10 && null === t11.alternate && (t11.flags |= 134217730), t11;
    }
    function i10(e11, t11, n11, r11) {
      return null === t11 || 6 !== t11.tag ? (t11 = rz(n11, e11.mode, r11)).return = e11 : (t11 = l10(t11, n11)).return = e11, t11;
    }
    function s10(e11, t11, n11, r11) {
      var a11 = n11.type;
      return a11 === T ? (lV(e11 = f10(e11, t11, n11.props.children, r11, n11.key), n11), e11) : (null !== t11 && (t11.elementType === a11 || "object" == typeof a11 && null !== a11 && a11.$$typeof === A && lI(a11) === t11.type) ? lV(t11 = l10(t11, n11.props), n11) : lV(t11 = rC(n11.type, n11.key, n11.props, null, e11.mode, r11), n11), t11.return = e11, t11);
    }
    function c10(e11, t11, n11, r11) {
      return null === t11 || 4 !== t11.tag || t11.stateNode.containerInfo !== n11.containerInfo || t11.stateNode.implementation !== n11.implementation ? (t11 = rL(n11, e11.mode, r11)).return = e11 : (t11 = l10(t11, n11.children || [])).return = e11, t11;
    }
    function f10(e11, t11, n11, r11, a11) {
      return null === t11 || 7 !== t11.tag ? (t11 = rT(n11, e11.mode, r11, a11)).return = e11 : (t11 = l10(t11, n11)).return = e11, t11;
    }
    function d2(e11, t11, n11) {
      if ("string" == typeof t11 && "" !== t11 || "number" == typeof t11 || "bigint" == typeof t11) return (t11 = rz("" + t11, e11.mode, n11)).return = e11, t11;
      if ("object" == typeof t11 && null !== t11) {
        switch (t11.$$typeof) {
          case P:
            return lV(n11 = rC(t11.type, t11.key, t11.props, null, e11.mode, n11), t11), n11.return = e11, n11;
          case C:
            return (t11 = rL(t11, e11.mode, n11)).return = e11, t11;
          case A:
            return d2(e11, t11 = lI(t11), n11);
        }
        if (q(t11) || Q(t11)) return (t11 = rT(t11, e11.mode, n11, null)).return = e11, t11;
        if ("function" == typeof t11.then) return d2(e11, lB(t11), n11);
        if (t11.$$typeof === M) return d2(e11, ls(e11, t11), n11);
        lH(e11, t11);
      }
      return null;
    }
    function p2(e11, t11, n11, r11) {
      var l11 = null !== t11 ? t11.key : null;
      if ("string" == typeof n11 && "" !== n11 || "number" == typeof n11 || "bigint" == typeof n11) return null !== l11 ? null : i10(e11, t11, "" + n11, r11);
      if ("object" == typeof n11 && null !== n11) {
        switch (n11.$$typeof) {
          case P:
            return n11.key === l11 ? s10(e11, t11, n11, r11) : null;
          case C:
            return n11.key === l11 ? c10(e11, t11, n11, r11) : null;
          case A:
            return p2(e11, t11, n11 = lI(n11), r11);
        }
        if (q(n11) || Q(n11)) return null !== l11 ? null : f10(e11, t11, n11, r11, null);
        if ("function" == typeof n11.then) return p2(e11, t11, lB(n11), r11);
        if (n11.$$typeof === M) return p2(e11, t11, ls(e11, n11), r11);
        lH(e11, n11);
      }
      return null;
    }
    function m2(e11, t11, n11, r11, l11) {
      if ("string" == typeof r11 && "" !== r11 || "number" == typeof r11 || "bigint" == typeof r11) return i10(t11, e11 = e11.get(n11) || null, "" + r11, l11);
      if ("object" == typeof r11 && null !== r11) {
        switch (r11.$$typeof) {
          case P:
            return s10(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, l11);
          case C:
            return c10(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, l11);
          case A:
            return m2(e11, t11, n11, r11 = lI(r11), l11);
        }
        if (q(r11) || Q(r11)) return f10(t11, e11 = e11.get(n11) || null, r11, l11, null);
        if ("function" == typeof r11.then) return m2(e11, t11, n11, lB(r11), l11);
        if (r11.$$typeof === M) return m2(e11, t11, n11, ls(t11, r11), l11);
        lH(t11, r11);
      }
      return null;
    }
    return function(i11, s11, c11, f11) {
      try {
        lU = 0;
        var h2 = (function i12(s12, c12, f12, h3) {
          if ("object" == typeof f12 && null !== f12 && f12.type === T && null === f12.key && void 0 === f12.props.ref && (f12 = f12.props.children), "object" == typeof f12 && null !== f12) {
            switch (f12.$$typeof) {
              case P:
                e: {
                  for (var g3 = f12.key; null !== c12; ) {
                    if (c12.key === g3) {
                      if ((g3 = f12.type) === T) {
                        if (7 === c12.tag) {
                          n10(s12, c12.sibling), lV(h3 = l10(c12, f12.props.children), f12), h3.return = s12, s12 = h3;
                          break e;
                        }
                      } else if (c12.elementType === g3 || "object" == typeof g3 && null !== g3 && g3.$$typeof === A && lI(g3) === c12.type) {
                        n10(s12, c12.sibling), lV(h3 = l10(c12, f12.props), f12), h3.return = s12, s12 = h3;
                        break e;
                      }
                      n10(s12, c12);
                      break;
                    }
                    t10(s12, c12), c12 = c12.sibling;
                  }
                  f12.type === T ? lV(h3 = rT(f12.props.children, s12.mode, h3, f12.key), f12) : lV(h3 = rC(f12.type, f12.key, f12.props, null, s12.mode, h3), f12), h3.return = s12, s12 = h3;
                }
                return o10(s12);
              case C:
                e: {
                  for (g3 = f12.key; null !== c12; ) {
                    if (c12.key === g3) if (4 === c12.tag && c12.stateNode.containerInfo === f12.containerInfo && c12.stateNode.implementation === f12.implementation) {
                      n10(s12, c12.sibling), (h3 = l10(c12, f12.children || [])).return = s12, s12 = h3;
                      break e;
                    } else {
                      n10(s12, c12);
                      break;
                    }
                    t10(s12, c12), c12 = c12.sibling;
                  }
                  (h3 = rL(f12, s12.mode, h3)).return = s12, s12 = h3;
                }
                return o10(s12);
              case A:
                return i12(s12, c12, f12 = lI(f12), h3);
            }
            if (q(f12)) return (function(l11, o11, i13, u10) {
              for (var s13 = null, c13 = null, f13 = o11, h4 = o11 = 0, g4 = null; null !== f13 && h4 < i13.length; h4++) {
                f13.index > h4 ? (g4 = f13, f13 = null) : g4 = f13.sibling;
                var v2 = p2(l11, f13, i13[h4], u10);
                if (null === v2) {
                  null === f13 && (f13 = g4);
                  break;
                }
                e10 && f13 && null === v2.alternate && t10(l11, f13), o11 = a10(v2, o11, h4), null === c13 ? s13 = v2 : c13.sibling = v2, c13 = v2, f13 = g4;
              }
              if (h4 === i13.length) return n10(l11, f13), rG && r$(l11, h4), s13;
              if (null === f13) {
                for (; h4 < i13.length; h4++) null !== (f13 = d2(l11, i13[h4], u10)) && (o11 = a10(f13, o11, h4), null === c13 ? s13 = f13 : c13.sibling = f13, c13 = f13);
                return rG && r$(l11, h4), s13;
              }
              for (f13 = r10(f13); h4 < i13.length; h4++) null !== (g4 = m2(f13, l11, h4, i13[h4], u10)) && (e10 && null !== (v2 = g4.alternate) && f13.delete(null === v2.key ? h4 : v2.key), o11 = a10(g4, o11, h4), null === c13 ? s13 = g4 : c13.sibling = g4, c13 = g4);
              return e10 && f13.forEach(function(e11) {
                return t10(l11, e11);
              }), rG && r$(l11, h4), s13;
            })(s12, c12, f12, h3);
            if (Q(f12)) {
              if ("function" != typeof (g3 = Q(f12))) throw Error(u(150));
              return (function(l11, o11, i13, s13) {
                if (null == i13) throw Error(u(151));
                for (var c13 = null, f13 = null, h4 = o11, g4 = o11 = 0, v2 = null, y2 = i13.next(); null !== h4 && !y2.done; g4++, y2 = i13.next()) {
                  h4.index > g4 ? (v2 = h4, h4 = null) : v2 = h4.sibling;
                  var b2 = p2(l11, h4, y2.value, s13);
                  if (null === b2) {
                    null === h4 && (h4 = v2);
                    break;
                  }
                  e10 && h4 && null === b2.alternate && t10(l11, h4), o11 = a10(b2, o11, g4), null === f13 ? c13 = b2 : f13.sibling = b2, f13 = b2, h4 = v2;
                }
                if (y2.done) return n10(l11, h4), rG && r$(l11, g4), c13;
                if (null === h4) {
                  for (; !y2.done; g4++, y2 = i13.next()) null !== (y2 = d2(l11, y2.value, s13)) && (o11 = a10(y2, o11, g4), null === f13 ? c13 = y2 : f13.sibling = y2, f13 = y2);
                  return rG && r$(l11, g4), c13;
                }
                for (h4 = r10(h4); !y2.done; g4++, y2 = i13.next()) null !== (y2 = m2(h4, l11, g4, y2.value, s13)) && (e10 && null !== (v2 = y2.alternate) && h4.delete(null === v2.key ? g4 : v2.key), o11 = a10(y2, o11, g4), null === f13 ? c13 = y2 : f13.sibling = y2, f13 = y2);
                return e10 && h4.forEach(function(e11) {
                  return t10(l11, e11);
                }), rG && r$(l11, g4), c13;
              })(s12, c12, f12 = g3.call(f12), h3);
            }
            if ("function" == typeof f12.then) return i12(s12, c12, lB(f12), h3);
            if (f12.$$typeof === M) return i12(s12, c12, ls(s12, f12), h3);
            lH(s12, f12);
          }
          return "string" == typeof f12 && "" !== f12 || "number" == typeof f12 || "bigint" == typeof f12 ? (f12 = "" + f12, null !== c12 && 6 === c12.tag ? (n10(s12, c12.sibling), (h3 = l10(c12, f12)).return = s12) : (n10(s12, c12), (h3 = rz(f12, s12.mode, h3)).return = s12), o10(s12 = h3)) : n10(s12, c12);
        })(i11, s11, c11, f11);
        return lj = null, h2;
      } catch (e11) {
        if (e11 === lT || e11 === lO) throw e11;
        var g2 = rx(29, e11, null, i11.mode);
        return g2.lanes = f11, g2.return = i11, g2;
      } finally {
      }
    };
  }
  var lQ = l$(true), lW = l$(false), lq = false;
  function lK(e10) {
    e10.updateQueue = { baseState: e10.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function lY(e10, t10) {
    e10 = e10.updateQueue, t10.updateQueue === e10 && (t10.updateQueue = { baseState: e10.baseState, firstBaseUpdate: e10.firstBaseUpdate, lastBaseUpdate: e10.lastBaseUpdate, shared: e10.shared, callbacks: null });
  }
  function lX(e10) {
    return { lane: e10, tag: 0, payload: null, callback: null, next: null };
  }
  function lG(e10, t10, n10) {
    var r10 = e10.updateQueue;
    if (null === r10) return null;
    if (r10 = r10.shared, 0 != (2 & uL)) {
      var l10 = r10.pending;
      return null === l10 ? t10.next = t10 : (t10.next = l10.next, l10.next = t10), r10.pending = t10, t10 = rk(e10), rw(e10, null, n10), t10;
    }
    return rv(e10, r10, t10, n10), rk(e10);
  }
  function lJ(e10, t10, n10) {
    if (null !== (t10 = t10.updateQueue) && (t10 = t10.shared, 0 != (4194048 & n10))) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, n10 |= r10, t10.lanes = n10, eV(e10, n10);
    }
  }
  function lZ(e10, t10) {
    var n10 = e10.updateQueue, r10 = e10.alternate;
    if (null !== r10 && n10 === (r10 = r10.updateQueue)) {
      var l10 = null, a10 = null;
      if (null !== (n10 = n10.firstBaseUpdate)) {
        do {
          var o10 = { lane: n10.lane, tag: n10.tag, payload: n10.payload, callback: null, next: null };
          null === a10 ? l10 = a10 = o10 : a10 = a10.next = o10, n10 = n10.next;
        } while (null !== n10);
        null === a10 ? l10 = a10 = t10 : a10 = a10.next = t10;
      } else l10 = a10 = t10;
      n10 = { baseState: r10.baseState, firstBaseUpdate: l10, lastBaseUpdate: a10, shared: r10.shared, callbacks: r10.callbacks }, e10.updateQueue = n10;
      return;
    }
    null === (e10 = n10.lastBaseUpdate) ? n10.firstBaseUpdate = t10 : e10.next = t10, n10.lastBaseUpdate = t10;
  }
  var l0 = false;
  function l1() {
    if (l0) {
      var e10 = lS;
      if (null !== e10) throw e10;
    }
  }
  function l2(e10, t10, n10, r10) {
    l0 = false;
    var l10 = e10.updateQueue;
    lq = false;
    var a10 = l10.firstBaseUpdate, o10 = l10.lastBaseUpdate, i10 = l10.shared.pending;
    if (null !== i10) {
      l10.shared.pending = null;
      var u10 = i10, s10 = u10.next;
      u10.next = null, null === o10 ? a10 = s10 : o10.next = s10, o10 = u10;
      var c10 = e10.alternate;
      null !== c10 && (i10 = (c10 = c10.updateQueue).lastBaseUpdate) !== o10 && (null === i10 ? c10.firstBaseUpdate = s10 : i10.next = s10, c10.lastBaseUpdate = u10);
    }
    if (null !== a10) {
      var f10 = l10.baseState;
      for (o10 = 0, c10 = s10 = u10 = null, i10 = a10; ; ) {
        var d2 = -536870913 & i10.lane, p2 = d2 !== i10.lane;
        if (p2 ? (uI & d2) === d2 : (r10 & d2) === d2) {
          0 !== d2 && d2 === lk && (l0 = true), null !== c10 && (c10 = c10.next = { lane: 0, tag: i10.tag, payload: i10.payload, callback: null, next: null });
          e: {
            var m2 = e10, h2 = i10;
            switch (d2 = t10, h2.tag) {
              case 1:
                if ("function" == typeof (m2 = h2.payload)) {
                  f10 = m2.call(n10, f10, d2);
                  break e;
                }
                f10 = m2;
                break e;
              case 3:
                m2.flags = -65537 & m2.flags | 128;
              case 0:
                if (null == (d2 = "function" == typeof (m2 = h2.payload) ? m2.call(n10, f10, d2) : m2)) break e;
                f10 = _({}, f10, d2);
                break e;
              case 2:
                lq = true;
            }
          }
          null !== (d2 = i10.callback) && (e10.flags |= 64, p2 && (e10.flags |= 8192), null === (p2 = l10.callbacks) ? l10.callbacks = [d2] : p2.push(d2));
        } else p2 = { lane: d2, tag: i10.tag, payload: i10.payload, callback: i10.callback, next: null }, null === c10 ? (s10 = c10 = p2, u10 = f10) : c10 = c10.next = p2, o10 |= d2;
        if (null === (i10 = i10.next)) if (null === (i10 = l10.shared.pending)) break;
        else i10 = (p2 = i10).next, p2.next = null, l10.lastBaseUpdate = p2, l10.shared.pending = null;
      }
      null === c10 && (u10 = f10), l10.baseState = u10, l10.firstBaseUpdate = s10, l10.lastBaseUpdate = c10, null === a10 && (l10.shared.lanes = 0), uH |= o10, e10.lanes = o10, e10.memoizedState = f10;
    }
  }
  function l3(e10, t10) {
    if ("function" != typeof e10) throw Error(u(191, e10));
    e10.call(t10);
  }
  function l4(e10, t10) {
    var n10 = e10.callbacks;
    if (null !== n10) for (e10.callbacks = null, e10 = 0; e10 < n10.length; e10++) l3(n10[e10], t10);
  }
  var l8 = Z(null), l6 = Z(0);
  function l5(e10, t10) {
    et(l6, e10 = uB), et(l8, t10), uB = e10 | t10.baseLanes;
  }
  function l7() {
    et(l6, uB), et(l8, l8.current);
  }
  function l9() {
    uB = l6.current, ee(l8), ee(l6);
  }
  var ae = Z(null), at = null;
  function an(e10) {
    var t10 = e10.alternate;
    et(ai, 1 & ai.current), et(ae, e10), null === at && (null === t10 || null !== l8.current ? at = e10 : null !== t10.memoizedState && (at = e10));
  }
  function ar(e10) {
    et(ai, ai.current), et(ae, e10), null === at && (at = e10);
  }
  function al(e10) {
    22 === e10.tag ? (et(ai, ai.current), et(ae, e10), null === at && (at = e10)) : aa();
  }
  function aa() {
    et(ai, ai.current), et(ae, ae.current);
  }
  function ao(e10) {
    ee(ae), at === e10 && (at = null), ee(ai);
  }
  var ai = Z(0);
  function au(e10, t10) {
    et(ae, ae.current), et(ai, t10);
  }
  function as(e10) {
    ee(ai), ee(ae), at === e10 && (at = null);
  }
  function ac(e10) {
    for (var t10 = e10; null !== t10; ) {
      if (13 === t10.tag) {
        var n10 = t10.memoizedState;
        if (null !== n10 && (null === (n10 = n10.dehydrated) || c5(n10) || c7(n10))) return t10;
      } else if (19 === t10.tag && "independent" !== t10.memoizedProps.revealOrder) {
        if (0 != (128 & t10.flags)) return t10;
      } else if (null !== t10.child) {
        t10.child.return = t10, t10 = t10.child;
        continue;
      }
      if (t10 === e10) break;
      for (; null === t10.sibling; ) {
        if (null === t10.return || t10.return === e10) return null;
        t10 = t10.return;
      }
      t10.sibling.return = t10.return, t10 = t10.sibling;
    }
    return null;
  }
  var af = 0, ad = null, ap = null, am = null, ah = false, ag = false, av = false, ay = 0, ab = 0, aw = null, ak = 0;
  function aS() {
    throw Error(u(321));
  }
  function aE(e10, t10) {
    if (null === t10) return false;
    for (var n10 = 0; n10 < t10.length && n10 < e10.length; n10++) if (!nH(e10[n10], t10[n10])) return false;
    return true;
  }
  function ax(e10, t10, n10, r10, l10, a10) {
    return af = a10, ad = t10, t10.memoizedState = null, t10.updateQueue = null, t10.lanes = 0, K.H = null === e10 || null === e10.memoizedState ? oz : oO, av = false, a10 = n10(r10, l10), av = false, ag && (a10 = aN(t10, n10, r10, l10)), a_(e10), a10;
  }
  function a_(e10) {
    K.H = oT;
    var t10 = null !== ap && null !== ap.next;
    if (af = 0, am = ap = ad = null, ah = false, ab = 0, aw = null, t10) throw Error(u(300));
    null === e10 || oq || null !== (e10 = e10.dependencies) && lo(e10) && (oq = true);
  }
  function aN(e10, t10, n10, r10) {
    ad = e10;
    var l10 = 0;
    do {
      if (ag && (aw = null), ab = 0, ag = false, 25 <= l10) throw Error(u(301));
      if (l10 += 1, am = ap = null, null != e10.updateQueue) {
        var a10 = e10.updateQueue;
        a10.lastEffect = null, a10.events = null, a10.stores = null, null != a10.memoCache && (a10.memoCache.index = 0);
      }
      K.H = oL, a10 = t10(n10, r10);
    } while (ag);
    return a10;
  }
  function aP() {
    var e10 = K.H, t10 = e10.useState()[0];
    return t10 = "function" == typeof t10.then ? aR(t10) : t10, e10 = e10.useState()[0], (null !== ap ? ap.memoizedState : null) !== e10 && (ad.flags |= 1024), t10;
  }
  function aC() {
    var e10 = 0 !== ay;
    return ay = 0, e10;
  }
  function aT(e10, t10, n10) {
    t10.updateQueue = e10.updateQueue, t10.flags &= -2053, e10.lanes &= ~n10;
  }
  function az(e10) {
    if (ah) {
      for (e10 = e10.memoizedState; null !== e10; ) {
        var t10 = e10.queue;
        null !== t10 && (t10.pending = null), e10 = e10.next;
      }
      ah = false;
    }
    af = 0, am = ap = ad = null, ag = false, ab = ay = 0, aw = null;
  }
  function aO() {
    var e10 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return null === am ? ad.memoizedState = am = e10 : am = am.next = e10, am;
  }
  function aL() {
    if (null === ap) {
      var e10 = ad.alternate;
      e10 = null !== e10 ? e10.memoizedState : null;
    } else e10 = ap.next;
    var t10 = null === am ? ad.memoizedState : am.next;
    if (null !== t10) am = t10, ap = e10;
    else {
      if (null === e10) {
        if (null === ad.alternate) throw Error(u(467));
        throw Error(u(310));
      }
      e10 = { memoizedState: (ap = e10).memoizedState, baseState: ap.baseState, baseQueue: ap.baseQueue, queue: ap.queue, next: null }, null === am ? ad.memoizedState = am = e10 : am = am.next = e10;
    }
    return am;
  }
  function aM() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function aR(e10) {
    var t10 = ab;
    return ab += 1, null === aw && (aw = []), e10 = lR(aw, e10, t10), t10 = ad, null === (null === am ? t10.memoizedState : am.next) && (K.H = null === (t10 = t10.alternate) || null === t10.memoizedState ? oz : oO), e10;
  }
  function aI(e10) {
    if (null !== e10 && "object" == typeof e10) {
      if ("function" == typeof e10.then) return aR(e10);
      if (e10.$$typeof === H) return;
      if (e10.$$typeof === M) return lu(e10);
    }
    throw Error(u(438, String(e10)));
  }
  function aF(e10) {
    var t10 = null, n10 = ad.updateQueue;
    if (null !== n10 && (t10 = n10.memoCache), null == t10) {
      var r10 = ad.alternate;
      null !== r10 && null !== (r10 = r10.updateQueue) && null != (r10 = r10.memoCache) && (t10 = { data: r10.data.map(function(e11) {
        return e11.slice();
      }), index: 0 });
    }
    if (null == t10 && (t10 = { data: [], index: 0 }), null === n10 && (n10 = aM(), ad.updateQueue = n10), n10.memoCache = t10, void 0 === (n10 = t10.data[t10.index])) for (n10 = t10.data[t10.index] = Array(e10), r10 = 0; r10 < e10; r10++) n10[r10] = B;
    return t10.index++, n10;
  }
  function aD(e10, t10) {
    return "function" == typeof t10 ? t10(e10) : t10;
  }
  function aA(e10) {
    return aj(aL(), ap, e10);
  }
  function aj(e10, t10, n10) {
    var r10 = e10.queue;
    if (null === r10) throw Error(u(311));
    r10.lastRenderedReducer = n10;
    var l10 = e10.baseQueue, a10 = r10.pending;
    if (null !== a10) {
      if (null !== l10) {
        var o10 = l10.next;
        l10.next = a10.next, a10.next = o10;
      }
      t10.baseQueue = l10 = a10, r10.pending = null;
    }
    if (a10 = e10.baseState, null === l10) e10.memoizedState = a10;
    else {
      t10 = l10.next;
      var i10 = o10 = null, s10 = null, c10 = t10, f10 = false;
      do {
        var d2 = -536870913 & c10.lane;
        if (d2 !== c10.lane ? (uI & d2) === d2 : (af & d2) === d2) {
          var p2 = c10.revertLane;
          if (0 === p2) null !== s10 && (s10 = s10.next = { lane: 0, revertLane: 0, gesture: null, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }), d2 === lk && (f10 = true);
          else if ((af & p2) === p2) {
            c10 = c10.next, p2 === lk && (f10 = true);
            continue;
          } else d2 = { lane: 0, revertLane: c10.revertLane, gesture: null, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }, null === s10 ? (i10 = s10 = d2, o10 = a10) : s10 = s10.next = d2, ad.lanes |= p2, uH |= p2;
          d2 = c10.action, av && n10(a10, d2), a10 = c10.hasEagerState ? c10.eagerState : n10(a10, d2);
        } else p2 = { lane: d2, revertLane: c10.revertLane, gesture: c10.gesture, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }, null === s10 ? (i10 = s10 = p2, o10 = a10) : s10 = s10.next = p2, ad.lanes |= d2, uH |= d2;
        c10 = c10.next;
      } while (null !== c10 && c10 !== t10);
      if (null === s10 ? o10 = a10 : s10.next = i10, !nH(a10, e10.memoizedState) && (oq = true, f10 && null !== (n10 = lS))) throw n10;
      e10.memoizedState = a10, e10.baseState = o10, e10.baseQueue = s10, r10.lastRenderedState = a10;
    }
    return null === l10 && (r10.lanes = 0), [e10.memoizedState, r10.dispatch];
  }
  function aU(e10) {
    var t10 = aL(), n10 = t10.queue;
    if (null === n10) throw Error(u(311));
    n10.lastRenderedReducer = e10;
    var r10 = n10.dispatch, l10 = n10.pending, a10 = t10.memoizedState;
    if (null !== l10) {
      n10.pending = null;
      var o10 = l10 = l10.next;
      do
        a10 = e10(a10, o10.action), o10 = o10.next;
      while (o10 !== l10);
      nH(a10, t10.memoizedState) || (oq = true), t10.memoizedState = a10, null === t10.baseQueue && (t10.baseState = a10), n10.lastRenderedState = a10;
    }
    return [a10, r10];
  }
  function aB(e10, t10, n10) {
    var r10 = ad, l10 = aL(), a10 = rG;
    if (a10) {
      if (void 0 === n10) throw Error(u(407));
      n10 = n10();
    } else n10 = t10();
    var o10 = !nH((ap || l10).memoizedState, n10);
    if (o10 && (l10.memoizedState = n10, oq = true), l10 = l10.queue, on(a$.bind(null, r10, l10, e10), [e10]), a5((e10 = l10.getSnapshot !== t10 || o10 || null !== am && 0 != (1 & am.memoizedState.tag)) ? 9 : 8, { destroy: void 0 }, aH.bind(null, r10, l10, n10, t10), null), e10) {
      if (r10.flags |= 2048, null === uM) throw Error(u(349));
      a10 || 0 != (127 & af) || aV(r10, t10, n10);
    }
    return n10;
  }
  function aV(e10, t10, n10) {
    e10.flags |= 16384, e10 = { getSnapshot: t10, value: n10 }, null === (t10 = ad.updateQueue) ? (t10 = aM(), ad.updateQueue = t10, t10.stores = [e10]) : null === (n10 = t10.stores) ? t10.stores = [e10] : n10.push(e10);
  }
  function aH(e10, t10, n10, r10) {
    t10.value = n10, t10.getSnapshot = r10, aQ(t10) && aW(e10);
  }
  function a$(e10, t10, n10) {
    return n10(function() {
      aQ(t10) && aW(e10);
    });
  }
  function aQ(e10) {
    var t10 = e10.getSnapshot;
    e10 = e10.value;
    try {
      var n10 = t10();
      return !nH(e10, n10);
    } catch (e11) {
      return true;
    }
  }
  function aW(e10) {
    var t10 = rb(e10, 2);
    null !== t10 && si(t10, e10, 2);
  }
  function aq(e10) {
    var t10 = aO();
    return "function" == typeof e10 && (e10 = e10()), t10.memoizedState = t10.baseState = e10, t10.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aD, lastRenderedState: e10 }, t10;
  }
  function aK(e10, t10, n10, r10) {
    return e10.baseState = n10, aj(e10, ap, "function" == typeof r10 ? r10 : aD);
  }
  function aY(e10, t10, n10, r10, l10) {
    if (oN(e10)) throw Error(u(485));
    if (null !== (e10 = t10.action)) {
      var a10 = { payload: l10, action: e10, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(e11) {
        a10.listeners.push(e11);
      } };
      null !== K.T ? n10(true) : a10.isTransition = false, r10(a10), null === (n10 = t10.pending) ? (a10.next = t10.pending = a10, aX(t10, a10)) : (a10.next = n10.next, t10.pending = n10.next = a10);
    }
  }
  function aX(e10, t10) {
    var n10 = t10.action, r10 = t10.payload, l10 = e10.state;
    if (t10.isTransition) {
      var a10 = K.T, o10 = {};
      o10.types = null !== a10 ? a10.types : null, K.T = o10;
      try {
        var i10 = n10(l10, r10), u10 = K.S;
        null !== u10 && u10(o10, i10), aG(e10, t10, i10);
      } catch (n11) {
        aZ(e10, t10, n11);
      } finally {
        null !== a10 && null !== o10.types && (a10.types = o10.types), K.T = a10;
      }
    } else try {
      a10 = n10(l10, r10), aG(e10, t10, a10);
    } catch (n11) {
      aZ(e10, t10, n11);
    }
  }
  function aG(e10, t10, n10) {
    null !== n10 && "object" == typeof n10 && "function" == typeof n10.then ? n10.then(function(n11) {
      aJ(e10, t10, n11);
    }, function(n11) {
      return aZ(e10, t10, n11);
    }) : aJ(e10, t10, n10);
  }
  function aJ(e10, t10, n10) {
    t10.status = "fulfilled", t10.value = n10, a0(t10), e10.state = n10, null !== (t10 = e10.pending) && ((n10 = t10.next) === t10 ? e10.pending = null : (n10 = n10.next, t10.next = n10, aX(e10, n10)));
  }
  function aZ(e10, t10, n10) {
    var r10 = e10.pending;
    if (e10.pending = null, null !== r10) {
      r10 = r10.next;
      do
        t10.status = "rejected", t10.reason = n10, a0(t10), t10 = t10.next;
      while (t10 !== r10);
    }
    e10.action = null;
  }
  function a0(e10) {
    e10 = e10.listeners;
    for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
  }
  function a1(e10, t10) {
    return t10;
  }
  function a2(e10, t10) {
    if (rG) {
      var n10 = uM.formState;
      if (null !== n10) {
        e: {
          var r10 = ad;
          if (rG) {
            if (rX) {
              t: {
                for (var l10 = rX, a10 = rZ; 8 !== l10.nodeType; ) if (!a10 || null === (l10 = c9(l10.nextSibling))) {
                  l10 = null;
                  break t;
                }
                l10 = "F!" === (a10 = l10.data) || "F" === a10 ? l10 : null;
              }
              if (l10) {
                rX = c9(l10.nextSibling), r10 = "F!" === l10.data;
                break e;
              }
            }
            r1(r10);
          }
          r10 = false;
        }
        r10 && (t10 = n10[0]);
      }
    }
    return (n10 = aO()).memoizedState = n10.baseState = t10, r10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: a1, lastRenderedState: t10 }, n10.queue = r10, n10 = oE.bind(null, ad, r10), r10.dispatch = n10, r10 = aq(false), a10 = o_.bind(null, ad, false, r10.queue), r10 = aO(), l10 = { state: t10, dispatch: null, action: e10, pending: null }, r10.queue = l10, n10 = aY.bind(null, ad, l10, a10, n10), l10.dispatch = n10, r10.memoizedState = e10, [t10, n10, false];
  }
  function a3(e10) {
    return a4(aL(), ap, e10);
  }
  function a4(e10, t10, n10) {
    if (t10 = aj(e10, t10, a1)[0], e10 = aA(aD)[0], "object" == typeof t10 && null !== t10 && "function" == typeof t10.then) try {
      var r10 = aR(t10);
    } catch (e11) {
      if (e11 === lT) throw lO;
      throw e11;
    }
    else r10 = t10;
    var l10 = (t10 = aL()).queue, a10 = l10.dispatch;
    return n10 !== t10.memoizedState && (ad.flags |= 2048, a5(9, { destroy: void 0 }, a8.bind(null, l10, n10), null)), [r10, a10, e10];
  }
  function a8(e10, t10) {
    e10.action = t10;
  }
  function a6(e10) {
    var t10 = aL(), n10 = ap;
    if (null !== n10) return a4(t10, n10, e10);
    aL(), t10 = t10.memoizedState;
    var r10 = (n10 = aL()).queue.dispatch;
    return n10.memoizedState = e10, [t10, r10, false];
  }
  function a5(e10, t10, n10, r10) {
    return e10 = { tag: e10, create: n10, deps: r10, inst: t10, next: null }, null === (t10 = ad.updateQueue) && (t10 = aM(), ad.updateQueue = t10), null === (n10 = t10.lastEffect) ? t10.lastEffect = e10.next = e10 : (r10 = n10.next, n10.next = e10, e10.next = r10, t10.lastEffect = e10), e10;
  }
  function a7() {
    return aL().memoizedState;
  }
  function a9(e10, t10, n10, r10) {
    var l10 = aO();
    ad.flags |= e10, l10.memoizedState = a5(1 | t10, { destroy: void 0 }, n10, void 0 === r10 ? null : r10);
  }
  function oe(e10, t10, n10, r10) {
    var l10 = aL();
    r10 = void 0 === r10 ? null : r10;
    var a10 = l10.memoizedState.inst;
    null !== ap && null !== r10 && aE(r10, ap.memoizedState.deps) ? l10.memoizedState = a5(t10, a10, n10, r10) : (ad.flags |= e10, l10.memoizedState = a5(1 | t10, a10, n10, r10));
  }
  function ot(e10, t10) {
    a9(8390656, 8, e10, t10);
  }
  function on(e10, t10) {
    oe(2048, 8, e10, t10);
  }
  function or(e10) {
    var t10 = aL().memoizedState, n10 = { ref: t10, nextImpl: e10 };
    ad.flags |= 4;
    var r10 = ad.updateQueue;
    if (null === r10) r10 = aM(), ad.updateQueue = r10, r10.events = [n10];
    else {
      var l10 = r10.events;
      null === l10 ? r10.events = [n10] : l10.push(n10);
    }
    return function() {
      if (0 != (2 & uL)) throw Error(u(440));
      return t10.impl.apply(void 0, arguments);
    };
  }
  function ol(e10, t10) {
    return oe(4, 2, e10, t10);
  }
  function oa(e10, t10) {
    return oe(4, 4, e10, t10);
  }
  function oo(e10, t10) {
    if ("function" == typeof t10) {
      var n10 = t10(e10 = e10());
      return function() {
        "function" == typeof n10 ? n10() : t10(null);
      };
    }
    if (null != t10) return t10.current = e10 = e10(), function() {
      t10.current = null;
    };
  }
  function oi(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, oe(4, 4, oo.bind(null, t10, e10), n10);
  }
  function ou() {
  }
  function os(e10, t10) {
    var n10 = aL();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    return null !== t10 && aE(t10, r10[1]) ? r10[0] : (n10.memoizedState = [e10, t10], e10);
  }
  function oc(e10, t10) {
    var n10 = aL();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    return null !== t10 && aE(t10, r10[1]) ? r10[0] : (n10.memoizedState = [r10 = e10(), t10], r10);
  }
  function of(e10, t10, n10) {
    return void 0 === n10 || 0 != (1073741824 & af) && 0 == (261930 & uI) ? e10.memoizedState = t10 : (e10.memoizedState = n10, e10 = sa(), ad.lanes |= e10, uH |= e10, n10);
  }
  function od(e10, t10, n10, r10) {
    return nH(n10, t10) ? n10 : null !== l8.current ? (nH(e10 = of(e10, n10, r10), t10) || (oq = true), e10) : 0 == (106 & af) || 0 != (1073741824 & af) && 0 == (261930 & uI) ? (oq = true, e10.memoizedState = n10) : (e10 = sa(), ad.lanes |= e10, uH |= e10, t10);
  }
  function op(e10, t10, n10, r10, l10) {
    var a10 = Y.p;
    Y.p = 0 !== a10 && 8 > a10 ? a10 : 8;
    var o10 = K.T, i10 = {};
    i10.types = null !== o10 ? o10.types : null, K.T = i10, o_(e10, false, t10, n10);
    try {
      var u10 = l10(), s10 = K.S;
      if (null !== s10 && s10(i10, u10), null !== u10 && "object" == typeof u10 && "function" == typeof u10.then) {
        var c10, f10, d2 = (c10 = [], f10 = { status: "pending", value: null, reason: null, then: function(e11) {
          c10.push(e11);
        } }, u10.then(function() {
          f10.status = "fulfilled", f10.value = r10;
          for (var e11 = 0; e11 < c10.length; e11++) (0, c10[e11])(r10);
        }, function(e11) {
          for (f10.status = "rejected", f10.reason = e11, e11 = 0; e11 < c10.length; e11++) (0, c10[e11])(void 0);
        }), f10);
        ox(e10, t10, d2, sl());
      } else ox(e10, t10, r10, sl());
    } catch (n11) {
      ox(e10, t10, { then: function() {
      }, status: "rejected", reason: n11 }, sl());
    } finally {
      Y.p = a10, null !== o10 && null !== i10.types && (o10.types = i10.types), K.T = o10;
    }
  }
  function om() {
  }
  function oh(e10, t10, n10, r10) {
    if (5 !== e10.tag) throw Error(u(476));
    var l10 = og(e10).queue;
    op(e10, l10, t10, X, null === n10 ? om : function() {
      return ov(e10), n10(r10);
    });
  }
  function og(e10) {
    var t10 = e10.memoizedState;
    if (null !== t10) return t10;
    var n10 = {};
    return (t10 = { memoizedState: X, baseState: X, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aD, lastRenderedState: X }, next: null }).next = { memoizedState: n10, baseState: n10, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aD, lastRenderedState: n10 }, next: null }, e10.memoizedState = t10, null !== (e10 = e10.alternate) && (e10.memoizedState = t10), t10;
  }
  function ov(e10) {
    var t10 = og(e10);
    null === t10.next && (t10 = e10.alternate.memoizedState), ox(e10, t10.next.queue, {}, sl());
  }
  function oy() {
    return lu(fF);
  }
  function ob() {
    return aL().memoizedState;
  }
  function ow() {
    return aL().memoizedState;
  }
  function ok(e10) {
    for (var t10 = e10.return; null !== t10; ) {
      switch (t10.tag) {
        case 24:
        case 3:
          var n10 = sl(), r10 = lG(t10, e10 = lX(n10), n10);
          null !== r10 && (si(r10, t10, n10), lJ(r10, t10, n10)), t10 = { cache: lh() }, e10.payload = t10;
          return;
      }
      t10 = t10.return;
    }
  }
  function oS(e10, t10, n10) {
    var r10 = sl();
    n10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null }, oN(e10) ? oP(t10, n10) : null !== (n10 = ry(e10, t10, n10, r10)) && (si(n10, e10, r10), oC(n10, t10, r10));
  }
  function oE(e10, t10, n10) {
    ox(e10, t10, n10, sl());
  }
  function ox(e10, t10, n10, r10) {
    var l10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null };
    if (oN(e10)) oP(t10, l10);
    else {
      var a10 = e10.alternate;
      if (0 === e10.lanes && (null === a10 || 0 === a10.lanes) && null !== (a10 = t10.lastRenderedReducer)) try {
        var o10 = t10.lastRenderedState, i10 = a10(o10, n10);
        if (l10.hasEagerState = true, l10.eagerState = i10, nH(i10, o10)) return rv(e10, t10, l10, 0), null === uM && rg(), false;
      } catch (e11) {
      } finally {
      }
      if (null !== (n10 = ry(e10, t10, l10, r10))) return si(n10, e10, r10), oC(n10, t10, r10), true;
    }
    return false;
  }
  function o_(e10, t10, n10, r10) {
    if (r10 = { lane: 2, revertLane: s0(), gesture: null, action: r10, hasEagerState: false, eagerState: null, next: null }, oN(e10)) {
      if (t10) throw Error(u(479));
    } else null !== (t10 = ry(e10, n10, r10, 2)) && si(t10, e10, 2);
  }
  function oN(e10) {
    var t10 = e10.alternate;
    return e10 === ad || null !== t10 && t10 === ad;
  }
  function oP(e10, t10) {
    ag = ah = true;
    var n10 = e10.pending;
    null === n10 ? t10.next = t10 : (t10.next = n10.next, n10.next = t10), e10.pending = t10;
  }
  function oC(e10, t10, n10) {
    if (0 != (4194048 & n10)) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, t10.lanes = n10 |= r10, eV(e10, n10);
    }
  }
  var oT = { readContext: lu, use: aI, useCallback: aS, useContext: aS, useEffect: aS, useImperativeHandle: aS, useLayoutEffect: aS, useInsertionEffect: aS, useMemo: aS, useReducer: aS, useRef: aS, useState: aS, useDebugValue: aS, useDeferredValue: aS, useTransition: aS, useSyncExternalStore: aS, useId: aS, useHostTransitionStatus: aS, useFormState: aS, useActionState: aS, useOptimistic: aS, useMemoCache: aS, useCacheRefresh: aS, useEffectEvent: aS }, oz = { readContext: lu, use: aI, useCallback: function(e10, t10) {
    return aO().memoizedState = [e10, void 0 === t10 ? null : t10], e10;
  }, useContext: lu, useEffect: ot, useImperativeHandle: function(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, a9(4194308, 4, oo.bind(null, t10, e10), n10);
  }, useLayoutEffect: function(e10, t10) {
    return a9(4194308, 4, e10, t10);
  }, useInsertionEffect: function(e10, t10) {
    a9(4, 2, e10, t10);
  }, useMemo: function(e10, t10) {
    var n10 = aO();
    t10 = void 0 === t10 ? null : t10;
    var r10 = e10();
    return n10.memoizedState = [r10, t10], r10;
  }, useReducer: function(e10, t10, n10) {
    var r10 = aO();
    if (void 0 !== n10) var l10 = n10(t10);
    else l10 = t10;
    return r10.memoizedState = r10.baseState = l10, r10.queue = e10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e10, lastRenderedState: l10 }, e10 = e10.dispatch = oS.bind(null, ad, e10), [r10.memoizedState, e10];
  }, useRef: function(e10) {
    return aO().memoizedState = { current: e10 };
  }, useState: function(e10) {
    var t10 = (e10 = aq(e10)).queue, n10 = oE.bind(null, ad, t10);
    return t10.dispatch = n10, [e10.memoizedState, n10];
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    return of(aO(), e10, t10);
  }, useTransition: function() {
    var e10 = aq(false);
    return e10 = op.bind(null, ad, e10.queue, true, false), aO().memoizedState = e10, [false, e10];
  }, useSyncExternalStore: function(e10, t10, n10) {
    var r10 = ad, l10 = aO();
    if (rG) {
      if (void 0 === n10) throw Error(u(407));
      n10 = n10();
    } else {
      if (n10 = t10(), null === uM) throw Error(u(349));
      0 != (127 & uI) || aV(r10, t10, n10);
    }
    l10.memoizedState = n10;
    var a10 = { value: n10, getSnapshot: t10 };
    return l10.queue = a10, ot(a$.bind(null, r10, a10, e10), [e10]), r10.flags |= 2048, a5(9, { destroy: void 0 }, aH.bind(null, r10, a10, n10, t10), null), n10;
  }, useId: function() {
    var e10 = aO(), t10 = uM.identifierPrefix;
    if (rG) {
      var n10 = rH, r10 = rV;
      t10 = "_" + t10 + "R_" + (n10 = (r10 & ~(1 << 32 - eC(r10) - 1)).toString(32) + n10), 0 < (n10 = ay++) && (t10 += "H" + n10.toString(32)), t10 += "_";
    } else t10 = "_" + t10 + "r_" + (n10 = ak++).toString(32) + "_";
    return e10.memoizedState = t10;
  }, useHostTransitionStatus: oy, useFormState: a2, useActionState: a2, useOptimistic: function(e10) {
    var t10 = aO();
    t10.memoizedState = t10.baseState = e10;
    var n10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t10.queue = n10, t10 = o_.bind(null, ad, true, n10), n10.dispatch = t10, [e10, t10];
  }, useMemoCache: aF, useCacheRefresh: function() {
    return aO().memoizedState = ok.bind(null, ad);
  }, useEffectEvent: function(e10) {
    var t10 = aO(), n10 = { impl: e10 };
    return t10.memoizedState = n10, function() {
      if (0 != (2 & uL)) throw Error(u(440));
      return n10.impl.apply(void 0, arguments);
    };
  } }, oO = { readContext: lu, use: aI, useCallback: os, useContext: lu, useEffect: on, useImperativeHandle: oi, useInsertionEffect: ol, useLayoutEffect: oa, useMemo: oc, useReducer: aA, useRef: a7, useState: function() {
    return aA(aD);
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    return od(aL(), ap.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = aA(aD)[0], t10 = aL().memoizedState;
    return ["boolean" == typeof e10 ? e10 : aR(e10), t10];
  }, useSyncExternalStore: aB, useId: ob, useHostTransitionStatus: oy, useFormState: a3, useActionState: a3, useOptimistic: function(e10, t10) {
    return aK(aL(), ap, e10, t10);
  }, useMemoCache: aF, useCacheRefresh: ow, useEffectEvent: or }, oL = { readContext: lu, use: aI, useCallback: os, useContext: lu, useEffect: on, useImperativeHandle: oi, useInsertionEffect: ol, useLayoutEffect: oa, useMemo: oc, useReducer: aU, useRef: a7, useState: function() {
    return aU(aD);
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    var n10 = aL();
    return null === ap ? of(n10, e10, t10) : od(n10, ap.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = aU(aD)[0], t10 = aL().memoizedState;
    return ["boolean" == typeof e10 ? e10 : aR(e10), t10];
  }, useSyncExternalStore: aB, useId: ob, useHostTransitionStatus: oy, useFormState: a6, useActionState: a6, useOptimistic: function(e10, t10) {
    var n10 = aL();
    return null !== ap ? aK(n10, ap, e10, t10) : (n10.baseState = e10, [e10, n10.queue.dispatch]);
  }, useMemoCache: aF, useCacheRefresh: ow, useEffectEvent: or };
  function oM(e10, t10, n10, r10) {
    n10 = null == (n10 = n10(r10, t10 = e10.memoizedState)) ? t10 : _({}, t10, n10), e10.memoizedState = n10, 0 === e10.lanes && (e10.updateQueue.baseState = n10);
  }
  var oR = { enqueueSetState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sl(), l10 = lX(r10);
    l10.payload = t10, null != n10 && (l10.callback = n10), null !== (t10 = lG(e10, l10, r10)) && (si(t10, e10, r10), lJ(t10, e10, r10));
  }, enqueueReplaceState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sl(), l10 = lX(r10);
    l10.tag = 1, l10.payload = t10, null != n10 && (l10.callback = n10), null !== (t10 = lG(e10, l10, r10)) && (si(t10, e10, r10), lJ(t10, e10, r10));
  }, enqueueForceUpdate: function(e10, t10) {
    e10 = e10._reactInternals;
    var n10 = sl(), r10 = lX(n10);
    r10.tag = 2, null != t10 && (r10.callback = t10), null !== (t10 = lG(e10, r10, n10)) && (si(t10, e10, n10), lJ(t10, e10, n10));
  } };
  function oI(e10, t10, n10, r10, l10, a10, o10) {
    return "function" == typeof (e10 = e10.stateNode).shouldComponentUpdate ? e10.shouldComponentUpdate(r10, a10, o10) : !t10.prototype || !t10.prototype.isPureReactComponent || !n$(n10, r10) || !n$(l10, a10);
  }
  function oF(e10, t10, n10, r10) {
    e10 = t10.state, "function" == typeof t10.componentWillReceiveProps && t10.componentWillReceiveProps(n10, r10), "function" == typeof t10.UNSAFE_componentWillReceiveProps && t10.UNSAFE_componentWillReceiveProps(n10, r10), t10.state !== e10 && oR.enqueueReplaceState(t10, t10.state, null);
  }
  function oD(e10, t10) {
    var n10 = t10;
    if ("ref" in t10) for (var r10 in n10 = {}, t10) "ref" !== r10 && (n10[r10] = t10[r10]);
    if (e10 = e10.defaultProps) for (var l10 in n10 === t10 && (n10 = _({}, n10)), e10) void 0 === n10[l10] && (n10[l10] = e10[l10]);
    return n10;
  }
  function oA(e10) {
    rd(e10);
  }
  function oj(e10) {
    console.error(e10);
  }
  function oU(e10) {
    rd(e10);
  }
  function oB(e10, t10) {
    try {
      (0, e10.onUncaughtError)(t10.value, { componentStack: t10.stack });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function oV(e10, t10, n10) {
    try {
      (0, e10.onCaughtError)(n10.value, { componentStack: n10.stack, errorBoundary: 1 === t10.tag ? t10.stateNode : null });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function oH(e10, t10, n10) {
    return (n10 = lX(n10)).tag = 3, n10.payload = { element: null }, n10.callback = function() {
      oB(e10, t10);
    }, n10;
  }
  function o$(e10) {
    return (e10 = lX(e10)).tag = 3, e10;
  }
  function oQ(e10, t10, n10, r10) {
    var l10 = n10.type.getDerivedStateFromError;
    if ("function" == typeof l10) {
      var a10 = r10.value;
      e10.payload = function() {
        return l10(a10);
      }, e10.callback = function() {
        oV(t10, n10, r10);
      };
    }
    var o10 = n10.stateNode;
    null !== o10 && "function" == typeof o10.componentDidCatch && (e10.callback = function() {
      oV(t10, n10, r10), "function" != typeof l10 && (null === u1 ? u1 = /* @__PURE__ */ new Set([this]) : u1.add(this));
      var e11 = r10.stack;
      this.componentDidCatch(r10.value, { componentStack: null !== e11 ? e11 : "" });
    });
  }
  var oW = Error(u(461)), oq = false;
  function oK(e10, t10, n10, r10) {
    t10.child = null === e10 ? lW(t10, null, n10, r10) : lQ(t10, e10.child, n10, r10);
  }
  function oY(e10, t10, n10, r10, l10) {
    n10 = n10.render;
    var a10 = t10.ref;
    if ("ref" in r10) {
      var o10 = {};
      for (var i10 in r10) "ref" !== i10 && (o10[i10] = r10[i10]);
    } else o10 = r10;
    return (li(t10), r10 = ax(e10, t10, n10, o10, a10, l10), i10 = aC(), null === e10 || oq) ? (rG && i10 && rW(t10), t10.flags |= 1, oK(e10, t10, r10, l10), t10.child) : (aT(e10, t10, l10), ip(e10, t10, l10));
  }
  function oX(e10, t10, n10, r10, l10) {
    if (null === e10) {
      var a10 = n10.type;
      return "function" != typeof a10 || r_(a10) || void 0 !== a10.defaultProps || null !== n10.compare ? ((e10 = rC(n10.type, null, r10, t10, t10.mode, l10)).ref = t10.ref, e10.return = t10, t10.child = e10) : (t10.tag = 15, t10.type = a10, oG(e10, t10, a10, r10, l10));
    }
    if (a10 = e10.child, !im(e10, l10)) {
      var o10 = a10.memoizedProps;
      if ((n10 = null !== (n10 = n10.compare) ? n10 : n$)(o10, r10) && e10.ref === t10.ref) return ip(e10, t10, l10);
    }
    return t10.flags |= 1, (e10 = rN(a10, r10)).ref = t10.ref, e10.return = t10, t10.child = e10;
  }
  function oG(e10, t10, n10, r10, l10) {
    if (null !== e10) {
      var a10 = e10.memoizedProps;
      if (n$(a10, r10) && e10.ref === t10.ref) if (oq = false, t10.pendingProps = r10 = a10, !im(e10, l10)) return t10.lanes = e10.lanes, ip(e10, t10, l10);
      else 0 != (131072 & e10.flags) && (oq = true);
    }
    return o4(e10, t10, n10, r10, l10);
  }
  function oJ(e10, t10, n10, r10) {
    var l10 = r10.children, a10 = null !== e10 ? e10.memoizedState : null;
    if (null === e10 && null === t10.stateNode && (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), "hidden" === r10.mode) {
      if (0 != (128 & t10.flags)) {
        if (a10 = null !== a10 ? a10.baseLanes | n10 : n10, null !== e10) {
          for (r10 = t10.child = e10.child, l10 = 0; null !== r10; ) l10 = l10 | r10.lanes | r10.childLanes, r10 = r10.sibling;
          r10 = l10 & ~a10;
        } else r10 = 0, t10.child = null;
        return o0(e10, t10, a10, n10, r10);
      }
      if (0 == (536870912 & n10)) return r10 = t10.lanes = 536870912, o0(e10, t10, null !== a10 ? a10.baseLanes | n10 : n10, n10, r10);
      t10.memoizedState = { baseLanes: 0, cachePool: null }, null !== e10 && lP(t10, null !== a10 ? a10.cachePool : null), null !== a10 ? l5(t10, a10) : l7(), al(t10);
    } else null !== a10 ? (lP(t10, a10.cachePool), l5(t10, a10), aa(), t10.memoizedState = null) : (null !== e10 && lP(t10, null), l7(), aa());
    return oK(e10, t10, l10, n10), t10.child;
  }
  function oZ(e10, t10) {
    return null !== e10 && 22 === e10.tag || null !== t10.stateNode || (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t10.sibling;
  }
  function o0(e10, t10, n10, r10, l10) {
    var a10 = lN();
    return t10.memoizedState = { baseLanes: n10, cachePool: a10 = null === a10 ? null : { parent: lm._currentValue, pool: a10 } }, null !== e10 && lP(t10, null), l7(), al(t10), null !== e10 && la(e10, t10, r10, true), t10.childLanes = l10, null;
  }
  function o1(e10, t10) {
    return (t10 = il({ mode: t10.mode, children: t10.children }, e10.mode)).ref = e10.ref, e10.child = t10, t10.return = e10, t10;
  }
  function o2(e10, t10, n10) {
    return lQ(t10, e10.child, null, n10), e10 = o1(t10, t10.pendingProps), e10.flags |= 2, ao(t10), t10.memoizedState = null, e10;
  }
  function o3(e10, t10) {
    var n10 = t10.ref;
    if (null === n10) null !== e10 && null !== e10.ref && (t10.flags |= 4194816);
    else {
      if ("function" != typeof n10 && "object" != typeof n10) throw Error(u(284));
      (null === e10 || e10.ref !== n10) && (t10.flags |= 4194816);
    }
  }
  function o4(e10, t10, n10, r10, l10) {
    return (li(t10), n10 = ax(e10, t10, n10, r10, void 0, l10), r10 = aC(), null === e10 || oq) ? (rG && r10 && rW(t10), t10.flags |= 1, oK(e10, t10, n10, l10), t10.child) : (aT(e10, t10, l10), ip(e10, t10, l10));
  }
  function o8(e10, t10, n10, r10, l10, a10) {
    return (li(t10), t10.updateQueue = null, n10 = aN(t10, r10, n10, l10), a_(e10), r10 = aC(), null === e10 || oq) ? (rG && r10 && rW(t10), t10.flags |= 1, oK(e10, t10, n10, a10), t10.child) : (aT(e10, t10, a10), ip(e10, t10, a10));
  }
  function o6(e10, t10, n10, r10, l10) {
    if (li(t10), null === t10.stateNode) {
      var a10 = rS, o10 = n10.contextType;
      "object" == typeof o10 && null !== o10 && (a10 = lu(o10)), t10.memoizedState = null !== (a10 = new n10(r10, a10)).state && void 0 !== a10.state ? a10.state : null, a10.updater = oR, t10.stateNode = a10, a10._reactInternals = t10, (a10 = t10.stateNode).props = r10, a10.state = t10.memoizedState, a10.refs = {}, lK(t10), o10 = n10.contextType, a10.context = "object" == typeof o10 && null !== o10 ? lu(o10) : rS, a10.state = t10.memoizedState, "function" == typeof (o10 = n10.getDerivedStateFromProps) && (oM(t10, n10, o10, r10), a10.state = t10.memoizedState), "function" == typeof n10.getDerivedStateFromProps || "function" == typeof a10.getSnapshotBeforeUpdate || "function" != typeof a10.UNSAFE_componentWillMount && "function" != typeof a10.componentWillMount || (o10 = a10.state, "function" == typeof a10.componentWillMount && a10.componentWillMount(), "function" == typeof a10.UNSAFE_componentWillMount && a10.UNSAFE_componentWillMount(), o10 !== a10.state && oR.enqueueReplaceState(a10, a10.state, null), l2(t10, r10, a10, l10), l1(), a10.state = t10.memoizedState), "function" == typeof a10.componentDidMount && (t10.flags |= 4194308), r10 = true;
    } else if (null === e10) {
      a10 = t10.stateNode;
      var i10 = t10.memoizedProps, u10 = oD(n10, i10);
      a10.props = u10;
      var s10 = a10.context, c10 = n10.contextType;
      o10 = rS, "object" == typeof c10 && null !== c10 && (o10 = lu(c10));
      var f10 = n10.getDerivedStateFromProps;
      c10 = "function" == typeof f10 || "function" == typeof a10.getSnapshotBeforeUpdate, i10 = t10.pendingProps !== i10, c10 || "function" != typeof a10.UNSAFE_componentWillReceiveProps && "function" != typeof a10.componentWillReceiveProps || (i10 || s10 !== o10) && oF(t10, a10, r10, o10), lq = false;
      var d2 = t10.memoizedState;
      a10.state = d2, l2(t10, r10, a10, l10), l1(), s10 = t10.memoizedState, i10 || d2 !== s10 || lq ? ("function" == typeof f10 && (oM(t10, n10, f10, r10), s10 = t10.memoizedState), (u10 = lq || oI(t10, n10, u10, r10, d2, s10, o10)) ? (c10 || "function" != typeof a10.UNSAFE_componentWillMount && "function" != typeof a10.componentWillMount || ("function" == typeof a10.componentWillMount && a10.componentWillMount(), "function" == typeof a10.UNSAFE_componentWillMount && a10.UNSAFE_componentWillMount()), "function" == typeof a10.componentDidMount && (t10.flags |= 4194308)) : ("function" == typeof a10.componentDidMount && (t10.flags |= 4194308), t10.memoizedProps = r10, t10.memoizedState = s10), a10.props = r10, a10.state = s10, a10.context = o10, r10 = u10) : ("function" == typeof a10.componentDidMount && (t10.flags |= 4194308), r10 = false);
    } else {
      a10 = t10.stateNode, lY(e10, t10), c10 = oD(n10, o10 = t10.memoizedProps), a10.props = c10, f10 = t10.pendingProps, d2 = a10.context, s10 = n10.contextType, u10 = rS, "object" == typeof s10 && null !== s10 && (u10 = lu(s10)), (s10 = "function" == typeof (i10 = n10.getDerivedStateFromProps) || "function" == typeof a10.getSnapshotBeforeUpdate) || "function" != typeof a10.UNSAFE_componentWillReceiveProps && "function" != typeof a10.componentWillReceiveProps || (o10 !== f10 || d2 !== u10) && oF(t10, a10, r10, u10), lq = false, d2 = t10.memoizedState, a10.state = d2, l2(t10, r10, a10, l10), l1();
      var p2 = t10.memoizedState;
      o10 !== f10 || d2 !== p2 || lq || null !== e10 && null !== e10.dependencies && lo(e10.dependencies) ? ("function" == typeof i10 && (oM(t10, n10, i10, r10), p2 = t10.memoizedState), (c10 = lq || oI(t10, n10, c10, r10, d2, p2, u10) || null !== e10 && null !== e10.dependencies && lo(e10.dependencies)) ? (s10 || "function" != typeof a10.UNSAFE_componentWillUpdate && "function" != typeof a10.componentWillUpdate || ("function" == typeof a10.componentWillUpdate && a10.componentWillUpdate(r10, p2, u10), "function" == typeof a10.UNSAFE_componentWillUpdate && a10.UNSAFE_componentWillUpdate(r10, p2, u10)), "function" == typeof a10.componentDidUpdate && (t10.flags |= 4), "function" == typeof a10.getSnapshotBeforeUpdate && (t10.flags |= 1024)) : ("function" != typeof a10.componentDidUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof a10.getSnapshotBeforeUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), t10.memoizedProps = r10, t10.memoizedState = p2), a10.props = r10, a10.state = p2, a10.context = u10, r10 = c10) : ("function" != typeof a10.componentDidUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof a10.getSnapshotBeforeUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), r10 = false);
    }
    return a10 = r10, o3(e10, t10), r10 = 0 != (128 & t10.flags), a10 || r10 ? (a10 = t10.stateNode, n10 = r10 && "function" != typeof n10.getDerivedStateFromError ? null : a10.render(), t10.flags |= 1, null !== e10 && r10 ? (t10.child = lQ(t10, e10.child, null, l10), t10.child = lQ(t10, null, n10, l10)) : oK(e10, t10, n10, l10), t10.memoizedState = a10.state, e10 = t10.child) : e10 = ip(e10, t10, l10), e10;
  }
  function o5(e10, t10, n10, r10) {
    return r8(), t10.flags |= 256, oK(e10, t10, n10, r10), t10.child;
  }
  var o7 = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function o9(e10) {
    return { baseLanes: e10, cachePool: lC() };
  }
  function ie(e10, t10, n10) {
    return e10 = null !== e10 ? e10.childLanes & ~n10 : 0, t10 && (e10 |= uW), e10;
  }
  function it(e10, t10, n10) {
    var r10, l10 = t10.pendingProps, a10 = false, o10 = 0 != (128 & t10.flags);
    if ((r10 = o10) || (r10 = (null === e10 || null !== e10.memoizedState) && 0 != (2 & ai.current)), r10 && (a10 = true, t10.flags &= -129), r10 = 0 != (32 & t10.flags), t10.flags &= -33, null === e10) {
      if (rG) {
        if (a10 ? an(t10) : aa(), (e10 = rX) ? null !== (e10 = null !== (e10 = c6(e10, rZ)) && "&" !== e10.data ? e10 : null) && (t10.memoizedState = { dehydrated: e10, treeContext: null !== rB ? { id: rV, overflow: rH } : null, retryLane: 536870912, hydrationErrors: null }, (n10 = rO(e10)).return = t10, t10.child = n10, rY = t10, rX = null) : e10 = null, null === e10) throw r1(t10);
        return c7(e10) ? t10.lanes = 32 : t10.lanes = 536870912, null;
      }
      return (o10 = l10.children, l10 = l10.fallback, a10) ? (aa(), o10 = il({ mode: "hidden", children: o10 }, a10 = t10.mode), l10 = rT(l10, a10, n10, null), o10.return = t10, l10.return = t10, o10.sibling = l10, t10.child = o10, (l10 = t10.child).memoizedState = o9(n10), l10.childLanes = ie(e10, r10, n10), t10.memoizedState = o7, oZ(null, l10)) : (an(t10), ir(t10, o10));
    }
    var i10 = e10.memoizedState;
    if (null !== i10) {
      var s10 = i10.dehydrated;
      if (null !== s10) {
        var c10 = e10, f10 = t10, d2 = o10, p2 = r10, m2 = l10, h2 = s10, g2 = i10, v2 = n10;
        if (d2) return 256 & f10.flags ? (an(f10), f10.flags &= -257, ia(c10, f10, v2)) : null !== f10.memoizedState ? (aa(), f10.child = c10.child, f10.flags |= 128, null) : (aa(), h2 = m2.fallback, g2 = f10.mode, m2 = il({ mode: "visible", children: m2.children }, g2), h2 = rT(h2, g2, v2, null), h2.flags |= 2, m2.return = f10, h2.return = f10, m2.sibling = h2, f10.child = m2, lQ(f10, c10.child, null, v2), (m2 = f10.child).memoizedState = o9(v2), m2.childLanes = ie(c10, p2, v2), f10.memoizedState = o7, oZ(null, m2));
        if (an(f10), c7(h2)) {
          if (p2 = h2.nextSibling && h2.nextSibling.dataset) var y2 = p2.dgst;
          return "" !== (p2 = y2) && ((m2 = Error(u(419))).stack = "", m2.digest = p2, r5({ value: m2, source: null, stack: null })), ia(c10, f10, v2);
        }
        if (oq || la(c10, f10, v2, false), p2 = 0 != (v2 & c10.childLanes), oq || p2) {
          if (null !== l8.current) return ia(c10, f10, v2);
          if (null !== (p2 = uM) && 0 !== (m2 = eH(p2, v2)) && m2 !== g2.retryLane) throw g2.retryLane = m2, rb(c10, m2), si(p2, c10, m2), oW;
          return c5(h2) || sy(), ia(c10, f10, v2);
        }
        return c5(h2) ? (f10.flags |= 192, f10.child = c10.child, null) : (c10 = g2.treeContext, rX = c9(h2.nextSibling), rY = f10, rG = true, rJ = null, rZ = false, null !== c10 && rK(f10, c10), f10 = ir(f10, m2.children), f10.flags |= 134221824, f10);
      }
    }
    return a10 ? (aa(), a10 = l10.fallback, o10 = t10.mode, s10 = (i10 = e10.child).sibling, (l10 = rN(i10, { mode: "hidden", children: l10.children })).subtreeFlags = 1206910976 & i10.subtreeFlags, null !== s10 ? a10 = rN(s10, a10) : (a10 = rT(a10, o10, n10, null), a10.flags |= 2), a10.return = t10, l10.return = t10, l10.sibling = a10, t10.child = l10, oZ(null, l10), l10 = t10.child, null === (a10 = e10.child.memoizedState) ? a10 = o9(n10) : (null !== (o10 = a10.cachePool) ? (i10 = lm._currentValue, o10 = o10.parent !== i10 ? { parent: i10, pool: i10 } : o10) : o10 = lC(), a10 = { baseLanes: a10.baseLanes | n10, cachePool: o10 }), l10.memoizedState = a10, l10.childLanes = ie(e10, r10, n10), t10.memoizedState = o7, oZ(e10.child, l10)) : (an(t10), e10 = (n10 = e10.child).sibling, (n10 = rN(n10, { mode: "visible", children: l10.children })).return = t10, n10.sibling = null, null !== e10 && (null === (r10 = t10.deletions) ? (t10.deletions = [e10], t10.flags |= 16) : r10.push(e10)), t10.child = n10, t10.memoizedState = null, n10);
  }
  function ir(e10, t10) {
    return (t10 = il({ mode: "visible", children: t10 }, e10.mode)).return = e10, e10.child = t10;
  }
  function il(e10, t10) {
    return (e10 = rx(22, e10, null, t10)).lanes = 0, e10;
  }
  function ia(e10, t10, n10) {
    return lQ(t10, e10.child, null, n10), e10 = ir(t10, t10.pendingProps.children), e10.flags |= 2, t10.memoizedState = null, e10;
  }
  function io(e10, t10, n10) {
    e10.lanes |= t10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= t10), lr(e10.return, t10, n10);
  }
  function ii(e10) {
    for (var t10 = null; null !== e10; ) {
      var n10 = e10.alternate;
      null !== n10 && null === ac(n10) && (t10 = e10), e10 = e10.sibling;
    }
    return t10;
  }
  function iu(e10, t10, n10, r10, l10, a10) {
    var o10 = e10.memoizedState;
    null === o10 ? e10.memoizedState = { isBackwards: t10, rendering: null, renderingStartTime: 0, last: r10, tail: n10, tailMode: l10, treeForkCount: a10 } : (o10.isBackwards = t10, o10.rendering = null, o10.renderingStartTime = 0, o10.last = r10, o10.tail = n10, o10.tailMode = l10, o10.treeForkCount = a10);
  }
  function is(e10) {
    var t10 = e10.child;
    for (e10.child = null; null !== t10; ) {
      var n10 = t10.sibling;
      t10.sibling = e10.child, e10.child = t10, t10 = n10;
    }
  }
  function ic(e10, t10, n10) {
    var r10 = t10.pendingProps, l10 = r10.revealOrder, a10 = r10.tail;
    r10 = r10.children;
    var o10 = ai.current;
    if (128 & t10.flags) return au(t10, o10), null;
    var i10 = 0 != (2 & o10);
    if (i10 ? (o10 = 1 & o10 | 2, t10.flags |= 128) : o10 &= 1, au(t10, o10), "backwards" === l10 && null !== e10 ? (is(e10), oK(e10, t10, r10, n10), is(e10)) : oK(e10, t10, r10, n10), r10 = rG ? rA : 0, !i10 && null !== e10 && 0 != (128 & e10.flags)) e: for (e10 = t10.child; null !== e10; ) {
      if (13 === e10.tag) null !== e10.memoizedState && io(e10, n10, t10);
      else if (19 === e10.tag) io(e10, n10, t10);
      else if (null !== e10.child) {
        e10.child.return = e10, e10 = e10.child;
        continue;
      }
      if (e10 === t10) break;
      for (; null === e10.sibling; ) {
        if (null === e10.return || e10.return === t10) break e;
        e10 = e10.return;
      }
      e10.sibling.return = e10.return, e10 = e10.sibling;
    }
    switch (l10) {
      case "backwards":
        null === (n10 = ii(t10.child)) ? (l10 = t10.child, t10.child = null) : (l10 = n10.sibling, n10.sibling = null, is(t10)), iu(t10, true, l10, null, a10, r10);
        break;
      case "unstable_legacy-backwards":
        for (n10 = null, l10 = t10.child, t10.child = null; null !== l10; ) {
          if (null !== (e10 = l10.alternate) && null === ac(e10)) {
            t10.child = l10;
            break;
          }
          e10 = l10.sibling, l10.sibling = n10, n10 = l10, l10 = e10;
        }
        iu(t10, true, n10, null, a10, r10);
        break;
      case "together":
        iu(t10, false, null, null, void 0, r10);
        break;
      case "independent":
        t10.memoizedState = null;
        break;
      default:
        null === (n10 = ii(t10.child)) ? (l10 = t10.child, t10.child = null) : (l10 = n10.sibling, n10.sibling = null), iu(t10, false, l10, n10, a10, r10);
    }
    return t10.child;
  }
  function id(e10, t10, n10) {
    var r10 = t10.pendingProps;
    return lt(t10, t10.type, r10.value), oK(e10, t10, r10.children, n10), t10.child;
  }
  function ip(e10, t10, n10) {
    if (null !== e10 && (t10.dependencies = e10.dependencies), uH |= t10.lanes, 0 == (n10 & t10.childLanes)) {
      if (null === e10) return null;
      else if (la(e10, t10, n10, false), 0 == (n10 & t10.childLanes)) return null;
    }
    if (null !== e10 && t10.child !== e10.child) throw Error(u(153));
    if (null !== t10.child) {
      for (n10 = rN(e10 = t10.child, e10.pendingProps), t10.child = n10, n10.return = t10; null !== e10.sibling; ) e10 = e10.sibling, (n10 = n10.sibling = rN(e10, e10.pendingProps)).return = t10;
      n10.sibling = null;
    }
    return t10.child;
  }
  function im(e10, t10) {
    return 0 != (e10.lanes & t10) || !!(null !== (e10 = e10.dependencies) && lo(e10));
  }
  function ih(e10, t10, n10) {
    if (null !== e10) if (e10.memoizedProps !== t10.pendingProps) oq = true;
    else {
      if (!im(e10, n10) && 0 == (128 & t10.flags)) return oq = false, (function(e11, t11, n11) {
        switch (t11.tag) {
          case 3:
            eo(t11, t11.stateNode.containerInfo), lt(t11, lm, e11.memoizedState.cache), r8();
            break;
          case 27:
          case 5:
            eu(t11);
            break;
          case 4:
            eo(t11, t11.stateNode.containerInfo);
            break;
          case 10:
            lt(t11, t11.type, t11.memoizedProps.value);
            break;
          case 31:
            if (null !== t11.memoizedState) return t11.flags |= 128, ar(t11), null;
            break;
          case 13:
            var r11 = t11.memoizedState;
            if (null !== r11) {
              if (null !== r11.dehydrated) return an(t11), t11.flags |= 128, null;
              r11 = la(e11, t11, n11, false);
              var l11 = t11.child.childLanes;
              if (r11 || 0 != (n11 & l11)) return it(e11, t11, n11);
              return an(t11), null !== (e11 = ip(e11, t11, n11)) ? e11.sibling : null;
            }
            an(t11);
            break;
          case 19:
            if (128 & t11.flags) return ic(e11, t11, n11);
            if (l11 = 0 != (128 & e11.flags), (r11 = 0 != (n11 & t11.childLanes)) || (la(e11, t11, n11, false), r11 = 0 != (n11 & t11.childLanes)), l11) {
              if (r11) return ic(e11, t11, n11);
              t11.flags |= 128;
            }
            if (null !== (l11 = t11.memoizedState) && (l11.rendering = null, l11.tail = null, l11.lastEffect = null), au(t11, ai.current), !r11) return null;
            break;
          case 22:
            return t11.lanes = 0, oJ(e11, t11, n11, t11.pendingProps);
          case 24:
            lt(t11, lm, e11.memoizedState.cache);
        }
        return ip(e11, t11, n11);
      })(e10, t10, n10);
      oq = 0 != (131072 & e10.flags);
    }
    else oq = false, rG && 0 != (1048576 & t10.flags) && rQ(t10, rA, t10.index);
    switch (t10.lanes = 0, t10.tag) {
      case 16:
        e: {
          var r10 = t10.pendingProps;
          if (e10 = lI(t10.elementType), t10.type = e10, "function" == typeof e10) r_(e10) ? (r10 = oD(e10, r10), t10.tag = 1, t10 = o6(null, t10, e10, r10, n10)) : (t10.tag = 0, t10 = o4(null, t10, e10, r10, n10));
          else {
            if (null != e10) {
              var l10 = e10.$$typeof;
              if (l10 === R) {
                t10.tag = 11, t10 = oY(null, t10, e10, r10, n10);
                break e;
              }
              if (l10 === D) {
                t10.tag = 14, t10 = oX(null, t10, e10, r10, n10);
                break e;
              }
              if (l10 === M) {
                t10.tag = 10, t10.type = e10, t10 = id(null, t10, n10);
                break e;
              }
            }
            throw Error(u(306, t10 = (function e11(t11) {
              if (null == t11) return null;
              if ("function" == typeof t11) return t11.$$typeof === W ? null : t11.displayName || t11.name || null;
              if ("string" == typeof t11) return t11;
              switch (t11) {
                case T:
                  return "Fragment";
                case O:
                  return "Profiler";
                case z:
                  return "StrictMode";
                case I:
                  return "Suspense";
                case F:
                  return "SuspenseList";
                case j:
                  return "Activity";
                case V:
                  return "ViewTransition";
              }
              if ("object" == typeof t11) switch (t11.$$typeof) {
                case C:
                  return "Portal";
                case M:
                  return t11.displayName || "Context";
                case L:
                  return (t11._context.displayName || "Context") + ".Consumer";
                case R:
                  var n11 = t11.render;
                  return (t11 = t11.displayName) || (t11 = "" !== (t11 = n11.displayName || n11.name || "") ? "ForwardRef(" + t11 + ")" : "ForwardRef"), t11;
                case D:
                  return null !== (n11 = t11.displayName || null) ? n11 : e11(t11.type) || "Memo";
                case A:
                  n11 = t11._payload, t11 = t11._init;
                  try {
                    return e11(t11(n11));
                  } catch (e12) {
                  }
              }
              return null;
            })(e10) || e10, ""));
          }
        }
        return t10;
      case 0:
        return o4(e10, t10, t10.type, t10.pendingProps, n10);
      case 1:
        return l10 = oD(r10 = t10.type, t10.pendingProps), o6(e10, t10, r10, l10, n10);
      case 3:
        e: {
          if (eo(t10, t10.stateNode.containerInfo), null === e10) throw Error(u(387));
          r10 = t10.pendingProps;
          var a10 = t10.memoizedState;
          l10 = a10.element, lY(e10, t10), l2(t10, r10, null, n10);
          var o10 = t10.memoizedState;
          if (lt(t10, lm, r10 = o10.cache), r10 !== a10.cache && ll(t10, [lm], n10, true), l1(), r10 = o10.element, a10.isDehydrated) if (a10 = { element: r10, isDehydrated: false, cache: o10.cache }, t10.updateQueue.baseState = a10, t10.memoizedState = a10, 256 & t10.flags) {
            t10 = o5(e10, t10, r10, n10);
            break e;
          } else if (r10 !== l10) {
            r5(l10 = rR(Error(u(424)), t10)), t10 = o5(e10, t10, r10, n10);
            break e;
          } else for (rX = c9((e10 = 9 === (e10 = t10.stateNode.containerInfo).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10).firstChild), rY = t10, rG = true, rJ = null, rZ = true, n10 = lW(t10, null, r10, n10), t10.child = n10; n10; ) n10.flags = -3 & n10.flags | 134221824, n10 = n10.sibling;
          else {
            if (r8(), r10 === l10) {
              t10 = ip(e10, t10, n10);
              break e;
            }
            oK(e10, t10, r10, n10);
          }
          t10 = t10.child;
        }
        return t10;
      case 26:
        return o3(e10, t10), null === e10 ? (n10 = fd(t10.type, null, t10.pendingProps, null)) ? t10.memoizedState = n10 : rG || (t10.stateNode = ck(t10.type, t10.pendingProps, el.current, t10)) : t10.memoizedState = fd(t10.type, e10.memoizedProps, t10.pendingProps, e10.memoizedState), null;
      case 27:
        return eu(t10), null === e10 && rG && (r10 = t10.stateNode = fr(t10.type, t10.pendingProps, el.current), rY = t10, rZ = true, l10 = rX, cz(t10.type) ? (fe = l10, rX = c9(r10.firstChild)) : rX = l10), oK(e10, t10, t10.pendingProps.children, n10), o3(e10, t10), null === e10 && (t10.flags |= 4194304), t10.child;
      case 5:
        return null === e10 && rG && ((l10 = r10 = rX) && (null !== (r10 = (function(e11, t11, n11, r11) {
          for (; 1 === e11.nodeType; ) {
            if (e11.nodeName.toLowerCase() !== t11.toLowerCase()) {
              if (!r11 && ("INPUT" !== e11.nodeName || "hidden" !== e11.type)) break;
            } else if (r11) {
              if (!e11[e2]) switch (t11) {
                case "meta":
                  if (!e11.hasAttribute("itemprop")) break;
                  return e11;
                case "link":
                  if ("stylesheet" === (l11 = e11.getAttribute("rel")) && e11.hasAttribute("data-precedence") || l11 !== n11.rel || e11.getAttribute("href") !== (null == n11.href || "" === n11.href ? null : n11.href) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin) || e11.getAttribute("title") !== (null == n11.title ? null : n11.title)) break;
                  return e11;
                case "style":
                  if (e11.hasAttribute("data-precedence")) break;
                  return e11;
                case "script":
                  if (((l11 = e11.getAttribute("src")) !== (null == n11.src ? null : n11.src) || e11.getAttribute("type") !== (null == n11.type ? null : n11.type) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin)) && l11 && e11.hasAttribute("async") && !e11.hasAttribute("itemprop")) break;
                  return e11;
                default:
                  return e11;
              }
            } else {
              if ("input" !== t11 || "hidden" !== e11.type) return e11;
              var l11 = null == n11.name ? null : "" + n11.name;
              if ("hidden" === n11.type && e11.getAttribute("name") === l11) return e11;
            }
            if (null === (e11 = c9(e11.nextSibling))) break;
          }
          return null;
        })(r10, t10.type, t10.pendingProps, rZ)) ? (t10.stateNode = r10, rY = t10, rX = c9(r10.firstChild), rZ = false, l10 = true) : l10 = false), l10 || r1(t10)), eu(t10), l10 = t10.type, a10 = t10.pendingProps, o10 = null !== e10 ? e10.memoizedProps : null, r10 = a10.children, cS(l10, a10) ? r10 = null : null !== o10 && cS(l10, o10) && (t10.flags |= 32), null !== t10.memoizedState && (fF._currentValue = l10 = ax(e10, t10, aP, null, null, n10)), o3(e10, t10), oK(e10, t10, r10, n10), t10.child;
      case 6:
        return null === e10 && rG && ((e10 = n10 = rX) && (null !== (n10 = (function(e11, t11, n11) {
          if ("" === t11) return null;
          for (; 3 !== e11.nodeType; ) if ((1 !== e11.nodeType || "INPUT" !== e11.nodeName || "hidden" !== e11.type) && !n11 || null === (e11 = c9(e11.nextSibling))) return null;
          return e11;
        })(n10, t10.pendingProps, rZ)) ? (t10.stateNode = n10, rY = t10, rX = null, e10 = true) : e10 = false), e10 || r1(t10)), null;
      case 13:
        return it(e10, t10, n10);
      case 4:
        return eo(t10, t10.stateNode.containerInfo), r10 = t10.pendingProps, null === e10 ? t10.child = lQ(t10, null, r10, n10) : oK(e10, t10, r10, n10), t10.child;
      case 11:
        return oY(e10, t10, t10.type, t10.pendingProps, n10);
      case 7:
        return r10 = t10.pendingProps, o3(e10, t10), oK(e10, t10, r10, n10), t10.child;
      case 8:
      case 12:
        return oK(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 10:
        return id(e10, t10, n10);
      case 9:
        return l10 = t10.type._context, r10 = t10.pendingProps.children, li(t10), r10 = r10(l10 = lu(l10)), t10.flags |= 1, oK(e10, t10, r10, n10), t10.child;
      case 14:
        return oX(e10, t10, t10.type, t10.pendingProps, n10);
      case 15:
        return oG(e10, t10, t10.type, t10.pendingProps, n10);
      case 19:
        return ic(e10, t10, n10);
      case 31:
        var i10 = e10, s10 = t10, c10 = n10, f10 = s10.pendingProps, d2 = 0 != (128 & s10.flags);
        if (s10.flags &= -129, null === i10) {
          if (rG) {
            if ("hidden" === f10.mode) return i10 = o1(s10, f10), s10.lanes = 536870912, i10.memoizedState = { baseLanes: 0, cachePool: null }, oZ(null, i10);
            if (ar(s10), (i10 = rX) ? null !== (i10 = null !== (i10 = c6(i10, rZ)) && "&" === i10.data ? i10 : null) && (s10.memoizedState = { dehydrated: i10, treeContext: null !== rB ? { id: rV, overflow: rH } : null, retryLane: 536870912, hydrationErrors: null }, (c10 = rO(i10)).return = s10, s10.child = c10, rY = s10, rX = null) : i10 = null, null === i10) throw r1(s10);
            return s10.lanes = 536870912, null;
          }
          return o1(s10, f10);
        }
        var p2 = i10.memoizedState;
        if (null !== p2) {
          var m2 = p2.dehydrated;
          if (ar(s10), d2) if (256 & s10.flags) s10.flags &= -257, s10 = o2(i10, s10, c10);
          else if (null !== s10.memoizedState) s10.child = i10.child, s10.flags |= 128, s10 = null;
          else throw Error(u(558));
          else if (oq || la(i10, s10, c10, false), d2 = 0 != (c10 & i10.childLanes), oq || d2) {
            if (null === l8.current) {
              if (null !== (f10 = uM) && 0 !== (m2 = eH(f10, c10)) && m2 !== p2.retryLane) throw p2.retryLane = m2, rb(i10, m2), si(f10, i10, m2), oW;
              sy();
            }
            s10 = o2(i10, s10, c10);
          } else i10 = p2.treeContext, rX = c9(m2.nextSibling), rY = s10, rG = true, rJ = null, rZ = false, null !== i10 && rK(s10, i10), s10 = o1(s10, f10), s10.flags |= 134221824;
          return s10;
        }
        return (i10 = rN(i10.child, { mode: f10.mode, children: f10.children })).ref = s10.ref, s10.child = i10, i10.return = s10, i10;
      case 22:
        return oJ(e10, t10, n10, t10.pendingProps);
      case 24:
        return li(t10), r10 = lu(lm), null === e10 ? (null === (l10 = lN()) && (l10 = uM, a10 = lh(), l10.pooledCache = a10, a10.refCount++, null !== a10 && (l10.pooledCacheLanes |= n10), l10 = a10), t10.memoizedState = { parent: r10, cache: l10 }, lK(t10), lt(t10, lm, l10)) : (0 != (e10.lanes & n10) && (lY(e10, t10), l2(t10, null, null, n10), l1()), l10 = e10.memoizedState, a10 = t10.memoizedState, l10.parent !== r10 ? (l10 = { parent: r10, cache: r10 }, t10.memoizedState = l10, 0 === t10.lanes && (t10.memoizedState = t10.updateQueue.baseState = l10), lt(t10, lm, r10)) : (lt(t10, lm, r10 = a10.cache), r10 !== l10.cache && ll(t10, [lm], n10, true))), oK(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 30:
        return null === t10.stateNode && (t10.stateNode = { autoName: null, paired: null, clones: null, ref: null }), null != (r10 = t10.pendingProps).name && "auto" !== r10.name ? t10.flags |= null === e10 ? 18882560 : 18874368 : rG && rW(t10), null !== e10 && e10.memoizedProps.name !== r10.name ? t10.flags |= 4194816 : o3(e10, t10), oK(e10, t10, r10.children, n10), t10.child;
      case 29:
        throw t10.pendingProps;
    }
    throw Error(u(156, t10.tag));
  }
  function ig(e10) {
    e10.flags |= 4;
  }
  function iv(e10, t10, n10, r10, l10) {
    var a10;
    if ((a10 = 0 != (32 & e10.mode)) && (a10 = null === n10 ? f_(t10, r10) : f_(t10, r10) && (r10.src !== n10.src || r10.srcSet !== n10.srcSet)), a10) {
      if (e10.flags |= 16777216, (335544128 & l10) === l10) if (e10.stateNode.complete) e10.flags |= 8192;
      else if (sh()) e10.flags |= 8192;
      else throw lF = lL, lz;
    } else e10.flags &= -16777217;
  }
  function iy(e10, t10) {
    if ("stylesheet" !== t10.type || 0 != (4 & t10.state.loading)) e10.flags &= -16777217;
    else if (e10.flags |= 16777216, !fN(t10)) if (sh()) e10.flags |= 8192;
    else throw lF = lL, lz;
  }
  function ib(e10, t10) {
    null !== t10 && (e10.flags |= 4), 16384 & e10.flags && (t10 = 22 !== e10.tag ? eA() : 536870912, e10.lanes |= t10, uq |= t10);
  }
  function iw(e10, t10) {
    if (!rG) switch (e10.tailMode) {
      case "visible":
        break;
      case "collapsed":
        for (var n10 = e10.tail, r10 = null; null !== n10; ) null !== n10.alternate && (r10 = n10), n10 = n10.sibling;
        null === r10 ? t10 || null === e10.tail ? e10.tail = null : e10.tail.sibling = null : r10.sibling = null;
        break;
      default:
        for (t10 = e10.tail, n10 = null; null !== t10; ) null !== t10.alternate && (n10 = t10), t10 = t10.sibling;
        null === n10 ? e10.tail = null : n10.sibling = null;
    }
  }
  function ik(e10) {
    var t10 = null !== e10.alternate && e10.alternate.child === e10.child, n10 = 0, r10 = 0;
    if (t10) for (var l10 = e10.child; null !== l10; ) n10 |= l10.lanes | l10.childLanes, r10 |= 1206910976 & l10.subtreeFlags, r10 |= 1206910976 & l10.flags, l10.return = e10, l10 = l10.sibling;
    else for (l10 = e10.child; null !== l10; ) n10 |= l10.lanes | l10.childLanes, r10 |= l10.subtreeFlags, r10 |= l10.flags, l10.return = e10, l10 = l10.sibling;
    return e10.subtreeFlags |= r10, e10.childLanes = n10, t10;
  }
  function iS(e10, t10) {
    switch (rq(t10), t10.tag) {
      case 3:
        ln(lm), ei();
        break;
      case 26:
      case 27:
      case 5:
        es(t10);
        break;
      case 4:
        ei();
        break;
      case 31:
        null !== t10.memoizedState && ao(t10);
        break;
      case 13:
        ao(t10);
        break;
      case 19:
        as(t10);
        break;
      case 10:
        ln(t10.type);
        break;
      case 22:
      case 23:
        ao(t10), l9(), null !== e10 && ee(l_);
        break;
      case 24:
        ln(lm);
    }
  }
  function iE(e10, t10) {
    try {
      var n10 = t10.updateQueue, r10 = null !== n10 ? n10.lastEffect : null;
      if (null !== r10) {
        var l10 = r10.next;
        n10 = l10;
        do {
          if ((n10.tag & e10) === e10) {
            r10 = void 0;
            var a10 = n10.create;
            n10.inst.destroy = r10 = a10();
          }
          n10 = n10.next;
        } while (n10 !== l10);
      }
    } catch (e11) {
      sI(t10, t10.return, e11);
    }
  }
  function ix(e10, t10, n10) {
    try {
      var r10 = t10.updateQueue, l10 = null !== r10 ? r10.lastEffect : null;
      if (null !== l10) {
        var a10 = l10.next;
        r10 = a10;
        do {
          if ((r10.tag & e10) === e10) {
            var o10 = r10.inst, i10 = o10.destroy;
            if (void 0 !== i10) {
              o10.destroy = void 0, l10 = t10;
              try {
                i10();
              } catch (e11) {
                sI(l10, n10, e11);
              }
            }
          }
          r10 = r10.next;
        } while (r10 !== a10);
      }
    } catch (e11) {
      sI(t10, t10.return, e11);
    }
  }
  function i_(e10) {
    var t10 = e10.updateQueue;
    if (null !== t10) {
      var n10 = e10.stateNode;
      try {
        l4(t10, n10);
      } catch (t11) {
        sI(e10, e10.return, t11);
      }
    }
  }
  function iN(e10, t10, n10) {
    n10.props = oD(e10.type, e10.memoizedProps), n10.state = e10.memoizedState;
    try {
      n10.componentWillUnmount();
    } catch (n11) {
      sI(e10, t10, n11);
    }
  }
  function iP(e10, t10) {
    try {
      var n10 = e10.ref;
      if (null !== n10) {
        switch (e10.tag) {
          case 26:
          case 27:
          case 5:
            var r10 = e10.stateNode;
            break;
          case 30:
            var l10 = e10.stateNode, a10 = rs(e10.memoizedProps, l10);
            (null === l10.ref || l10.ref.name !== a10) && (l10.ref = cU(a10)), r10 = l10.ref;
            break;
          case 7:
            if (null === e10.stateNode) {
              var o10 = new cB(e10);
              m(e10.child, false, c2, o10, void 0, void 0), e10.stateNode = o10;
            }
            r10 = e10.stateNode;
            break;
          default:
            r10 = e10.stateNode;
        }
        "function" == typeof n10 ? e10.refCleanup = n10(r10) : n10.current = r10;
      }
    } catch (n11) {
      sI(e10, t10, n11);
    }
  }
  function iC(e10, t10) {
    var n10 = e10.ref, r10 = e10.refCleanup;
    if (null !== n10) if ("function" == typeof r10) try {
      r10();
    } catch (n11) {
      sI(e10, t10, n11);
    } finally {
      e10.refCleanup = null, null != (e10 = e10.alternate) && (e10.refCleanup = null);
    }
    else if ("function" == typeof n10) try {
      n10(null);
    } catch (n11) {
      sI(e10, t10, n11);
    }
    else n10.current = null;
  }
  function iT(e10, t10) {
    if ((5 === e10.tag || 27 === e10.tag || 6 === e10.tag) && null === e10.alternate && null !== t10) for (var n10 = 0; n10 < t10.length; n10++) c4(e10.stateNode, t10[n10]);
  }
  function iz(e10) {
    for (var t10 = e10.return; null !== t10 && (iM(t10) && c4(e10.stateNode, t10.stateNode), !iL(t10)); ) t10 = t10.return;
  }
  function iO(e10) {
    for (var t10 = e10.return; null !== t10 && (iM(t10) && (function(e11, t11) {
      var n10 = t11._eventListeners;
      if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
        var l10 = n10[r10];
        e11.removeEventListener(l10.type, l10.attachedListener, c$(l10.optionsOrUseCapture));
      }
      3 !== e11.nodeType && (null !== (n10 = t11._observers) && n10.forEach(function(n11) {
        "string" == typeof n11.rootMargin ? (cJ.push({ fragmentInstance: t11, observer: n11, instance: e11 }), cZ || (cZ = true, (function(e12) {
          cP(function() {
            cP(function(t12) {
              return e12(t12);
            });
          });
        })(function() {
          cZ = false;
          var e12 = cJ;
          cJ = [];
          for (var t12 = 0; t12 < e12.length; t12++) {
            var n12 = e12[t12];
            n12.observer.unobserve(n12.instance);
          }
        }))) : n11.unobserve(e11);
      }), null != e11.reactFragments && e11.reactFragments.delete(t11));
    })(e10.stateNode, t10.stateNode), !iL(t10)); ) t10 = t10.return;
  }
  function iL(e10) {
    return 5 === e10.tag || 3 === e10.tag || 27 === e10.tag;
  }
  function iM(e10) {
    return e10 && 7 === e10.tag && null !== e10.stateNode;
  }
  function iR(e10) {
    var t10 = e10.type, n10 = e10.memoizedProps, r10 = e10.stateNode;
    try {
      switch (t10) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n10.autoFocus && r10.focus();
          break;
        case "img":
          n10.src ? r10.src = n10.src : n10.srcSet && (r10.srcset = n10.srcSet);
      }
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  function iI(e10, t10, n10) {
    try {
      var r10 = e10.stateNode;
      (function(e11, t11, n11, r11) {
        switch (t11) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "input":
            var l10 = null, a10 = null, o10 = null, i10 = null, s10 = null, c10 = null, f10 = null;
            for (m2 in n11) {
              var d2 = n11[m2];
              if (n11.hasOwnProperty(m2) && null != d2) switch (m2) {
                case "checked":
                case "value":
                  break;
                case "defaultValue":
                  s10 = d2;
                default:
                  r11.hasOwnProperty(m2) || cf(e11, t11, m2, null, r11, d2);
              }
            }
            for (var p2 in r11) {
              var m2 = r11[p2];
              if (d2 = n11[p2], r11.hasOwnProperty(p2) && (null != m2 || null != d2)) switch (p2) {
                case "type":
                  m2 !== d2 && (tu = true), a10 = m2;
                  break;
                case "name":
                  m2 !== d2 && (tu = true), l10 = m2;
                  break;
                case "checked":
                  m2 !== d2 && (tu = true), c10 = m2;
                  break;
                case "defaultChecked":
                  m2 !== d2 && (tu = true), f10 = m2;
                  break;
                case "value":
                  m2 !== d2 && (tu = true), o10 = m2;
                  break;
                case "defaultValue":
                  m2 !== d2 && (tu = true), i10 = m2;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != m2) throw Error(u(137, t11));
                  break;
                default:
                  m2 !== d2 && cf(e11, t11, p2, m2, r11, d2);
              }
            }
            tb(e11, o10, i10, s10, c10, f10, a10, l10);
            return;
          case "select":
            for (a10 in m2 = o10 = i10 = p2 = null, n11) if (s10 = n11[a10], n11.hasOwnProperty(a10) && null != s10) switch (a10) {
              case "value":
                break;
              case "multiple":
                m2 = s10;
              default:
                r11.hasOwnProperty(a10) || cf(e11, t11, a10, null, r11, s10);
            }
            for (l10 in r11) if (a10 = r11[l10], s10 = n11[l10], r11.hasOwnProperty(l10) && (null != a10 || null != s10)) switch (l10) {
              case "value":
                a10 !== s10 && (tu = true), p2 = a10;
                break;
              case "defaultValue":
                a10 !== s10 && (tu = true), i10 = a10;
                break;
              case "multiple":
                a10 !== s10 && (tu = true), o10 = a10;
              default:
                a10 !== s10 && cf(e11, t11, l10, a10, r11, s10);
            }
            t11 = i10, n11 = o10, r11 = m2, null != p2 ? tS(e11, !!n11, p2, false) : !!r11 != !!n11 && (null != t11 ? tS(e11, !!n11, t11, true) : tS(e11, !!n11, n11 ? [] : "", false));
            return;
          case "textarea":
            for (i10 in m2 = p2 = null, n11) if (l10 = n11[i10], n11.hasOwnProperty(i10) && null != l10 && !r11.hasOwnProperty(i10)) switch (i10) {
              case "value":
              case "children":
                break;
              default:
                cf(e11, t11, i10, null, r11, l10);
            }
            for (o10 in r11) if (l10 = r11[o10], a10 = n11[o10], r11.hasOwnProperty(o10) && (null != l10 || null != a10)) switch (o10) {
              case "value":
                l10 !== a10 && (tu = true), p2 = l10;
                break;
              case "defaultValue":
                l10 !== a10 && (tu = true), m2 = l10;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (null != l10) throw Error(u(91));
                break;
              default:
                l10 !== a10 && cf(e11, t11, o10, l10, r11, a10);
            }
            tE(e11, p2, m2);
            return;
          case "option":
            for (var h2 in n11) p2 = n11[h2], n11.hasOwnProperty(h2) && null != p2 && !r11.hasOwnProperty(h2) && ("selected" === h2 ? e11.selected = false : cf(e11, t11, h2, null, r11, p2));
            for (s10 in r11) p2 = r11[s10], m2 = n11[s10], r11.hasOwnProperty(s10) && p2 !== m2 && (null != p2 || null != m2) && ("selected" === s10 ? (p2 !== m2 && (tu = true), e11.selected = p2 && "function" != typeof p2 && "symbol" != typeof p2) : cf(e11, t11, s10, p2, r11, m2));
            return;
          case "img":
          case "link":
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
          case "menuitem":
            for (var g2 in n11) p2 = n11[g2], n11.hasOwnProperty(g2) && null != p2 && !r11.hasOwnProperty(g2) && cf(e11, t11, g2, null, r11, p2);
            for (c10 in r11) if (p2 = r11[c10], m2 = n11[c10], r11.hasOwnProperty(c10) && p2 !== m2 && (null != p2 || null != m2)) switch (c10) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != p2) throw Error(u(137, t11));
                break;
              default:
                cf(e11, t11, c10, p2, r11, m2);
            }
            return;
          default:
            if (tT(t11)) {
              for (var v2 in n11) p2 = n11[v2], n11.hasOwnProperty(v2) && void 0 !== p2 && !r11.hasOwnProperty(v2) && cd(e11, t11, v2, void 0, r11, p2);
              for (f10 in r11) p2 = r11[f10], m2 = n11[f10], r11.hasOwnProperty(f10) && p2 !== m2 && (void 0 !== p2 || void 0 !== m2) && cd(e11, t11, f10, p2, r11, m2);
              return;
            }
        }
        for (var y2 in n11) p2 = n11[y2], n11.hasOwnProperty(y2) && null != p2 && !r11.hasOwnProperty(y2) && cf(e11, t11, y2, null, r11, p2);
        for (d2 in r11) p2 = r11[d2], m2 = n11[d2], r11.hasOwnProperty(d2) && p2 !== m2 && (null != p2 || null != m2) && cf(e11, t11, d2, p2, r11, m2);
      })(r10, e10.type, n10, t10), r10[eX] = t10;
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  function iF(e10) {
    return 5 === e10.tag || 3 === e10.tag || 26 === e10.tag || 27 === e10.tag && cz(e10.type) || 4 === e10.tag;
  }
  function iD(e10) {
    e: for (; ; ) {
      for (; null === e10.sibling; ) {
        if (null === e10.return || iF(e10.return)) return null;
        e10 = e10.return;
      }
      for (e10.sibling.return = e10.return, e10 = e10.sibling; 5 !== e10.tag && 6 !== e10.tag && 18 !== e10.tag; ) {
        if (27 === e10.tag && cz(e10.type) || 2 & e10.flags || null === e10.child || 4 === e10.tag) continue e;
        e10.child.return = e10, e10 = e10.child;
      }
      if (!(2 & e10.flags)) return e10.stateNode;
    }
  }
  function iA(e10, t10, n10, r10) {
    var l10 = e10.tag;
    if (5 === l10 || 6 === l10) l10 = e10.stateNode, t10 ? n10.insertBefore(l10, t10) : n10.appendChild(l10), iT(e10, r10), tu = true;
    else if (4 !== l10 && (27 === l10 && (iT(e10, r10), r10 = null, cz(e10.type) && (n10 = e10.stateNode)), null !== (e10 = e10.child))) for (iA(e10, t10, n10, r10), e10 = e10.sibling; null !== e10; ) iA(e10, t10, n10, r10), e10 = e10.sibling;
  }
  function ij(e10) {
    var t10 = e10.stateNode, n10 = e10.memoizedProps;
    try {
      for (var r10 = e10.type, l10 = t10.attributes; l10.length; ) t10.removeAttributeNode(l10[0]);
      cp(t10, r10, n10), t10[eY] = e10, t10[eX] = n10;
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  var iU = false, iB = null;
  function iV(e10) {
    (30 === e10.tag || 0 != (33554432 & e10.subtreeFlags)) && (iU = true);
  }
  var iH = null;
  function i$() {
    var e10 = iH;
    return iH = null, e10;
  }
  var iQ = 0;
  function iW(e10, t10, n10, r10, l10) {
    return iQ = 0, (function e11(t11, n11, r11, l11, a10) {
      for (var o10 = false; null !== t11; ) {
        if (5 === t11.tag) {
          var i10 = t11.stateNode;
          if (null !== l11) {
            var u10 = cF(i10);
            l11.push(u10), u10.view && (o10 = true);
          } else o10 || cF(i10).view && (o10 = true);
          iU = true, cM(i10, 0 === iQ ? n11 : n11 + "_" + iQ, r11), iQ++;
        } else (22 !== t11.tag || null === t11.memoizedState) && (30 === t11.tag && a10 || e11(t11.child, n11, r11, l11, a10) && (o10 = true));
        t11 = t11.sibling;
      }
      return o10;
    })(e10.child, t10, n10, r10, l10);
  }
  function iq(e10, t10) {
    for (; null !== e10; ) 5 === e10.tag ? cR(e10.stateNode, e10.memoizedProps) : (22 !== e10.tag || null === e10.memoizedState) && (30 === e10.tag && t10 || iq(e10.child, t10)), e10 = e10.sibling;
  }
  function iK(e10) {
    if (0 != (18874368 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) {
      if ((22 !== e10.tag || null === e10.memoizedState) && (iK(e10), 30 === e10.tag && 0 != (18874368 & e10.flags) && e10.stateNode.paired)) {
        var t10 = e10.memoizedProps;
        if (null == t10.name || "auto" === t10.name) throw Error(u(544));
        var n10 = t10.name;
        "none" !== (t10 = rf(t10.default, t10.share)) && (iW(e10, n10, t10, null, false) || iq(e10.child, false));
      }
      e10 = e10.sibling;
    }
  }
  function iY(e10, t10) {
    if (30 === e10.tag) {
      var n10 = e10.stateNode, r10 = e10.memoizedProps, l10 = rs(r10, n10), a10 = rf(r10.default, n10.paired ? r10.share : r10.enter);
      "none" !== a10 ? iW(e10, l10, a10, null, false) ? (iK(e10), n10.paired || t10 || so(e10, r10.onEnter)) : iq(e10.child, false) : iK(e10);
    } else if (0 != (33554432 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) iY(e10, t10), e10 = e10.sibling;
    else iK(e10);
  }
  function iX(e10) {
    if (null !== iB && 0 !== iB.size) {
      var t10 = iB;
      if (0 != (18874368 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) {
        if (22 !== e10.tag || null === e10.memoizedState) {
          if (30 === e10.tag && 0 != (18874368 & e10.flags)) {
            var n10 = e10.memoizedProps, r10 = n10.name;
            if (null != r10 && "auto" !== r10) {
              var l10 = t10.get(r10);
              if (void 0 !== l10) {
                var a10 = rf(n10.default, n10.share);
                if ("none" !== a10 && (iW(e10, r10, a10, null, false) ? (l10.paired = a10 = e10.stateNode, a10.paired = l10, so(e10, n10.onShare)) : iq(e10.child, false)), t10.delete(r10), 0 === t10.size) break;
              }
            }
          }
          iX(e10);
        }
        e10 = e10.sibling;
      }
    }
  }
  function iG(e10) {
    if (30 === e10.tag) {
      var t10 = e10.memoizedProps, n10 = rs(t10, e10.stateNode), r10 = null !== iB ? iB.get(n10) : void 0, l10 = rf(t10.default, void 0 !== r10 ? t10.share : t10.exit);
      "none" !== l10 && (iW(e10, n10, l10, null, false) ? void 0 !== r10 ? (r10.paired = l10 = e10.stateNode, l10.paired = r10, iB.delete(n10), so(e10, t10.onShare)) : so(e10, t10.onExit) : iq(e10.child, false)), null !== iB && iX(e10);
    } else if (0 != (33554432 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) iG(e10), e10 = e10.sibling;
    else null !== iB && iX(e10);
  }
  function iJ(e10) {
    if (0 != (18874368 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) {
      if (22 !== e10.tag || null === e10.memoizedState) {
        if (30 === e10.tag && 0 != (18874368 & e10.flags)) {
          var t10 = e10.stateNode;
          null !== t10.paired && (t10.paired = null, iq(e10.child, false));
        }
        iJ(e10);
      }
      e10 = e10.sibling;
    }
  }
  function iZ(e10) {
    if (30 === e10.tag) e10.stateNode.paired = null, iq(e10.child, false), iJ(e10);
    else if (0 != (33554432 & e10.subtreeFlags)) for (e10 = e10.child; null !== e10; ) iZ(e10), e10 = e10.sibling;
    else iJ(e10);
  }
  function i0(e10, t10, n10, r10, l10, a10, o10) {
    for (var i10 = false; null !== t10; ) {
      if (5 === t10.tag) {
        var u10 = t10.stateNode;
        if (null !== a10 && iQ < a10.length) {
          var s10, c10 = a10[iQ], f10 = cF(u10);
          if ((c10.view || f10.view) && (i10 = true), s10 = 0 == (4 & e10.flags)) if (f10.clip) s10 = true;
          else {
            s10 = c10.rect;
            var d2 = f10.rect;
            s10 = s10.y !== d2.y || s10.x !== d2.x || s10.height !== d2.height || s10.width !== d2.width;
          }
          s10 && (e10.flags |= 4), f10.abs ? f10 = !c10.abs : (c10 = c10.rect, f10 = f10.rect, f10 = c10.height !== f10.height || c10.width !== f10.width), f10 && (e10.flags |= 32);
        } else e10.flags |= 32;
        0 != (4 & e10.flags) && cM(u10, 0 === iQ ? n10 : n10 + "_" + iQ, l10), i10 && 0 != (4 & e10.flags) || (null === iH && (iH = []), iH.push(u10, 0 === iQ ? r10 : r10 + "_" + iQ, t10.memoizedProps)), iQ++;
      } else (22 !== t10.tag || null === t10.memoizedState) && (30 === t10.tag && o10 ? e10.flags |= 32 & t10.flags : i0(e10, t10.child, n10, r10, l10, a10, o10) && (i10 = true));
      t10 = t10.sibling;
    }
    return i10;
  }
  var i1 = false, i2 = false, i3 = false, i4 = false, i8 = "function" == typeof WeakSet ? WeakSet : Set, i6 = null, i5 = false, i7 = false, i9 = false, ue = false;
  function ut(e10) {
    for (; null !== i6; ) {
      var t10 = i6, n10 = e10, r10 = t10.alternate, l10 = t10.flags;
      switch (t10.tag) {
        case 0:
        case 11:
        case 15:
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 1:
          if (0 != (1024 & l10) && null !== r10) {
            n10 = void 0, l10 = r10.memoizedProps, r10 = r10.memoizedState;
            var a10 = t10.stateNode;
            try {
              var o10 = oD(t10.type, l10);
              n10 = a10.getSnapshotBeforeUpdate(o10, r10), a10.__reactInternalSnapshotBeforeUpdate = n10;
            } catch (e11) {
              sI(t10, t10.return, e11);
            }
          }
          break;
        case 3:
          if (0 != (1024 & l10)) {
            if (9 === (n10 = (r10 = t10.stateNode.containerInfo).nodeType)) c8(r10);
            else if (1 === n10) switch (r10.nodeName) {
              case "HEAD":
              case "HTML":
              case "BODY":
                c8(r10);
                break;
              default:
                r10.textContent = "";
            }
          }
          break;
        case 30:
          n10 && null !== r10 && (n10 = rs(r10.memoizedProps, r10.stateNode), "none" !== (l10 = rf((l10 = t10.memoizedProps).default, l10.update)) && iW(r10, n10, l10, r10.memoizedState = [], true));
          break;
        default:
          if (0 != (1024 & l10)) throw Error(u(163));
      }
      if (null !== (r10 = t10.sibling)) {
        r10.return = t10.return, i6 = r10;
        break;
      }
      i6 = t10.return;
    }
  }
  function un(e10, t10, n10) {
    var r10 = n10.flags;
    switch (n10.tag) {
      case 0:
      case 11:
      case 15:
        uv(e10, n10), 4 & r10 && iE(5, n10);
        break;
      case 1:
        if (uv(e10, n10), 4 & r10) if (e10 = n10.stateNode, null === t10) try {
          e10.componentDidMount();
        } catch (e11) {
          sI(n10, n10.return, e11);
        }
        else {
          var l10 = oD(n10.type, t10.memoizedProps);
          t10 = t10.memoizedState;
          try {
            e10.componentDidUpdate(l10, t10, e10.__reactInternalSnapshotBeforeUpdate);
          } catch (e11) {
            sI(n10, n10.return, e11);
          }
        }
        64 & r10 && i_(n10), 512 & r10 && iP(n10, n10.return);
        break;
      case 3:
        if (uv(e10, n10), 64 & r10 && null !== (e10 = n10.updateQueue)) {
          if (t10 = null, null !== n10.child) switch (n10.child.tag) {
            case 27:
            case 5:
            case 1:
              t10 = n10.child.stateNode;
          }
          try {
            l4(e10, t10);
          } catch (e11) {
            sI(n10, n10.return, e11);
          }
        }
        break;
      case 27:
        null === t10 && 4 & r10 && ij(n10);
      case 26:
      case 5:
        uv(e10, n10), null === t10 && 4 & r10 && iR(n10), 512 & r10 && iP(n10, n10.return);
        break;
      case 12:
        uv(e10, n10);
        break;
      case 31:
        uv(e10, n10), 4 & r10 && uu(e10, n10);
        break;
      case 13:
        uv(e10, n10), 4 & r10 && us(e10, n10), 64 & r10 && null !== (e10 = n10.memoizedState) && null !== (e10 = e10.dehydrated) && (function(e11, t11) {
          var n11 = e11.ownerDocument;
          if ("$~" === e11.data) e11._reactRetry = t11;
          else if ("$?" !== e11.data || "loading" !== n11.readyState) t11();
          else {
            var r11 = function() {
              t11(), n11.removeEventListener("DOMContentLoaded", r11);
            };
            n11.addEventListener("DOMContentLoaded", r11), e11._reactRetry = r11;
          }
        })(e10, n10 = sj.bind(null, n10));
        break;
      case 22:
        if (!(r10 = null !== n10.memoizedState || i1)) {
          var a10 = null !== t10 && null !== t10.memoizedState || i2;
          t10 = i1, l10 = i2, i1 = r10, (i2 = a10) && !l10 ? (r10 = 2, 0 != (8772 & n10.subtreeFlags) && (r10 |= 1), (function e11(t11, n11, r11) {
            for (r11 = 0 != (8772 & n11.subtreeFlags) ? r11 : -2 & r11, n11 = n11.child; null !== n11; ) {
              var l11 = n11.alternate, a11 = t11, o10 = n11, i10 = o10.flags, u10 = 0 != (1 & r11);
              switch (o10.tag) {
                case 0:
                case 11:
                case 15:
                  e11(a11, o10, r11), iE(4, o10);
                  break;
                case 1:
                  if (e11(a11, o10, r11), "function" == typeof (a11 = (l11 = o10).stateNode).componentDidMount) try {
                    a11.componentDidMount();
                  } catch (e12) {
                    sI(l11, l11.return, e12);
                  }
                  if (null !== (a11 = (l11 = o10).updateQueue)) {
                    var s10 = l11.stateNode;
                    try {
                      var c10 = a11.shared.hiddenCallbacks;
                      if (null !== c10) for (a11.shared.hiddenCallbacks = null, a11 = 0; a11 < c10.length; a11++) l3(c10[a11], s10);
                    } catch (e12) {
                      sI(l11, l11.return, e12);
                    }
                  }
                  u10 && 64 & i10 && i_(o10), iP(o10, o10.return);
                  break;
                case 27:
                  0 != (2 & r11) && ij(o10);
                case 5:
                  5 !== o10.tag && 27 !== o10.tag || iz(o10), e11(a11, o10, r11), u10 && null === l11 && 4 & i10 && iR(o10), iP(o10, o10.return);
                  break;
                case 6:
                  iz(o10);
                  break;
                case 26:
                  s10 = o10.stateNode, null !== o10.memoizedState || null === s10 || i1 || fx(fu(s10.ownerDocument), o10.type, s10), e11(a11, o10, r11), u10 && null === l11 && 4 & i10 && iR(o10), iP(o10, o10.return);
                  break;
                case 12:
                  e11(a11, o10, r11);
                  break;
                case 31:
                  e11(a11, o10, r11), u10 && 4 & i10 && uu(a11, o10);
                  break;
                case 13:
                  e11(a11, o10, r11), u10 && 4 & i10 && us(a11, o10);
                  break;
                case 22:
                  null === o10.memoizedState && e11(a11, o10, r11), iP(o10, o10.return);
                  break;
                case 30:
                  e11(a11, o10, r11), iP(o10, o10.return);
                  break;
                case 7:
                  iP(o10, o10.return);
                default:
                  e11(a11, o10, r11);
              }
              n11 = n11.sibling;
            }
          })(e10, n10, r10)) : uv(e10, n10), i1 = t10, i2 = l10;
        }
        break;
      case 30:
        uv(e10, n10), 512 & r10 && iP(n10, n10.return);
        break;
      case 7:
        512 & r10 && iP(n10, n10.return);
      default:
        uv(e10, n10);
    }
  }
  function ur(e10, t10) {
    for (e10 = e10.child; null !== e10; ) (function e11(t11, n10) {
      switch (t11.tag) {
        case 5:
        case 26:
          try {
            var r10 = t11.stateNode;
            if (n10) {
              var l10 = r10.style;
              "function" == typeof l10.setProperty ? l10.setProperty("display", "none", "important") : l10.display = "none";
            } else {
              var a10 = t11.stateNode, o10 = t11.memoizedProps.style, i10 = null != o10 && o10.hasOwnProperty("display") ? o10.display : null;
              a10.style.display = null == i10 || "boolean" == typeof i10 ? "" : ("" + i10).trim();
            }
          } catch (e12) {
            sI(t11, t11.return, e12);
          }
          !(function t12(n11, r11) {
            if (67108864 & n11.subtreeFlags) for (n11 = n11.child; null !== n11; ) {
              e: {
                var l11 = n11;
                switch (l11.tag) {
                  case 4:
                    e11(l11, r11);
                    break e;
                  case 22:
                    null === l11.memoizedState && t12(l11, r11);
                    break e;
                  default:
                    t12(l11, r11);
                }
              }
              n11 = n11.sibling;
            }
          })(t11, n10);
          break;
        case 6:
          try {
            t11.stateNode.nodeValue = n10 ? "" : t11.memoizedProps, tu = true;
          } catch (e12) {
            sI(t11, t11.return, e12);
          }
          break;
        case 18:
          try {
            var u10 = t11.stateNode;
            n10 ? cL(u10, true) : cL(t11.stateNode, false);
          } catch (e12) {
            sI(t11, t11.return, e12);
          }
          break;
        case 22:
        case 23:
          null === t11.memoizedState && ur(t11, n10);
          break;
        default:
          ur(t11, n10);
      }
    })(e10, t10), e10 = e10.sibling;
  }
  var ul = null, ua = false;
  function uo(e10, t10, n10) {
    for (n10 = n10.child; null !== n10; ) ui(e10, t10, n10), n10 = n10.sibling;
  }
  function ui(e10, t10, n10) {
    if (eP && "function" == typeof eP.onCommitFiberUnmount) try {
      eP.onCommitFiberUnmount(eN, n10);
    } catch (e11) {
    }
    switch (n10.tag) {
      case 26:
        i2 || iC(n10, t10), uo(e10, t10, n10), n10.memoizedState ? n10.memoizedState.count-- : n10.stateNode && !i2 && (n10 = n10.stateNode).parentNode.removeChild(n10);
        break;
      case 27:
        i2 || iC(n10, t10), iO(n10);
        var r10 = ul, l10 = ua;
        cz(n10.type) && (ul = n10.stateNode, ua = false), uo(e10, t10, n10), fl(n10.stateNode, n10.type, n10.memoizedProps), ul = r10, ua = l10;
        break;
      case 5:
        i2 || iC(n10, t10), iO(n10);
      case 6:
        if (6 === n10.tag && iO(n10), r10 = ul, l10 = ua, ul = null, uo(e10, t10, n10), ul = r10, ua = l10, null !== ul) if (ua) try {
          (9 === ul.nodeType ? ul.body : "HTML" === ul.nodeName ? ul.ownerDocument.body : ul).removeChild(n10.stateNode), tu = true;
        } catch (e11) {
          sI(n10, t10, e11);
        }
        else try {
          ul.removeChild(n10.stateNode), tu = true;
        } catch (e11) {
          sI(n10, t10, e11);
        }
        break;
      case 18:
        null !== ul && (ua ? (cO(9 === (e10 = ul).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10, n10.stateNode), da(e10)) : cO(ul, n10.stateNode));
        break;
      case 4:
        r10 = ul, l10 = ua, ul = n10.stateNode.containerInfo, ua = true, uo(e10, t10, n10), ul = r10, ua = l10;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ix(2, n10, t10), i2 || ix(4, n10, t10), uo(e10, t10, n10);
        break;
      case 1:
        i2 || (iC(n10, t10), "function" == typeof (r10 = n10.stateNode).componentWillUnmount && iN(n10, t10, r10)), uo(e10, t10, n10);
        break;
      case 21:
      default:
        uo(e10, t10, n10);
        break;
      case 22:
        i2 = (r10 = i2) || null !== n10.memoizedState, uo(e10, t10, n10), i2 = r10;
        break;
      case 30:
        iC(n10, t10), uo(e10, t10, n10);
        break;
      case 7:
        i2 || iC(n10, t10), uo(e10, t10, n10);
    }
  }
  function uu(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState)) {
      e10 = e10.dehydrated;
      try {
        da(e10);
      } catch (e11) {
        sI(t10, t10.return, e11);
      }
    }
  }
  function us(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState) && null !== (e10 = e10.dehydrated)) try {
      da(e10);
    } catch (e11) {
      sI(t10, t10.return, e11);
    }
  }
  function uc(e10, t10) {
    var n10 = (function(e11) {
      switch (e11.tag) {
        case 31:
        case 13:
        case 19:
          var t11 = e11.stateNode;
          return null === t11 && (t11 = e11.stateNode = new i8()), t11;
        case 22:
          return null === (t11 = (e11 = e11.stateNode)._retryCache) && (t11 = e11._retryCache = new i8()), t11;
        default:
          throw Error(u(435, e11.tag));
      }
    })(e10);
    t10.forEach(function(t11) {
      if (!n10.has(t11)) {
        n10.add(t11);
        var r10 = sU.bind(null, e10, t11);
        t11.then(r10, r10);
      }
    });
  }
  function uf(e10, t10, n10) {
    var r10 = t10.deletions;
    if (null !== r10) for (var l10 = 0; l10 < r10.length; l10++) {
      var a10 = r10[l10], o10 = e10, i10 = t10, s10 = i10;
      e: for (; null !== s10; ) {
        switch (s10.tag) {
          case 27:
            if (cz(s10.type)) {
              ul = s10.stateNode, ua = false;
              break e;
            }
            break;
          case 5:
            ul = s10.stateNode, ua = false;
            break e;
          case 3:
          case 4:
            ul = s10.stateNode.containerInfo, ua = true;
            break e;
        }
        s10 = s10.return;
      }
      if (null === ul) throw Error(u(160));
      ui(o10, i10, a10), ul = null, ua = false, null !== (o10 = a10.alternate) && (o10.return = null), a10.return = null;
    }
    if (13886 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) up(t10, e10, n10), t10 = t10.sibling;
  }
  var ud = null;
  function up(e10, t10, n10) {
    var r10 = e10.alternate, l10 = e10.flags;
    switch (e10.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (4 & l10 && null !== (r10 = null !== (r10 = e10.updateQueue) ? r10.events : null)) for (var a10 = 0; a10 < r10.length; a10++) {
          var o10 = r10[a10];
          o10.ref.impl = o10.nextImpl;
        }
        uf(t10, e10, n10), um(e10), 4 & l10 && (ix(3, e10, e10.return), iE(3, e10), ix(5, e10, e10.return));
        break;
      case 1:
        uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), 64 & l10 && i1 && null !== (e10 = e10.updateQueue) && null !== (t10 = e10.callbacks) && (n10 = e10.shared.hiddenCallbacks, e10.shared.hiddenCallbacks = null === n10 ? t10 : n10.concat(t10));
        break;
      case 26:
        if (a10 = ud, uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), 4 & l10) if (l10 = null !== r10 ? r10.memoizedState : null, n10 = e10.memoizedState, null === r10) if (null === n10) if (null === e10.stateNode) if (i1) e10.stateNode = ck(e10.type, e10.memoizedProps, t10.containerInfo, e10);
        else {
          e: {
            t10 = e10.type, n10 = e10.memoizedProps, l10 = a10.ownerDocument || a10;
            t: switch (t10) {
              case "title":
                (!(r10 = l10.getElementsByTagName("title")[0]) || r10[e2] || r10[eY] || "http://www.w3.org/2000/svg" === r10.namespaceURI || r10.hasAttribute("itemprop")) && (r10 = l10.createElement(t10), l10.head.insertBefore(r10, l10.querySelector("head > title"))), cp(r10, t10, n10), r10[eY] = e10, e9(r10), t10 = r10;
                break e;
              case "link":
                if (a10 = fE("link", "href", l10).get(t10 + (n10.href || ""))) {
                  for (o10 = 0; o10 < a10.length; o10++) if ((r10 = a10[o10]).getAttribute("href") === (null == n10.href || "" === n10.href ? null : n10.href) && r10.getAttribute("rel") === (null == n10.rel ? null : n10.rel) && r10.getAttribute("title") === (null == n10.title ? null : n10.title) && r10.getAttribute("crossorigin") === (null == n10.crossOrigin ? null : n10.crossOrigin)) {
                    a10.splice(o10, 1);
                    break t;
                  }
                }
                cp(r10 = l10.createElement(t10), t10, n10), l10.head.appendChild(r10);
                break;
              case "meta":
                if (a10 = fE("meta", "content", l10).get(t10 + (n10.content || ""))) {
                  for (o10 = 0; o10 < a10.length; o10++) if ((r10 = a10[o10]).getAttribute("content") === (null == n10.content ? null : "" + n10.content) && r10.getAttribute("name") === (null == n10.name ? null : n10.name) && r10.getAttribute("property") === (null == n10.property ? null : n10.property) && r10.getAttribute("http-equiv") === (null == n10.httpEquiv ? null : n10.httpEquiv) && r10.getAttribute("charset") === (null == n10.charSet ? null : n10.charSet)) {
                    a10.splice(o10, 1);
                    break t;
                  }
                }
                cp(r10 = l10.createElement(t10), t10, n10), l10.head.appendChild(r10);
                break;
              default:
                throw Error(u(468, t10));
            }
            r10[eY] = e10, e9(r10), t10 = r10;
          }
          e10.stateNode = t10;
        }
        else i1 || fx(a10, e10.type, e10.stateNode);
        else e10.stateNode = fy(a10, n10, e10.memoizedProps);
        else l10 !== n10 ? (null === l10 ? null === (t10 = r10.stateNode) || i2 || t10.parentNode.removeChild(t10) : l10.count--, null === n10 ? i1 || fx(a10, e10.type, e10.stateNode) : fy(a10, n10, e10.memoizedProps)) : null === n10 && null !== e10.stateNode && iI(e10, e10.memoizedProps, r10.memoizedProps);
        break;
      case 27:
        uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), null !== r10 && 4 & l10 && iI(e10, e10.memoizedProps, r10.memoizedProps);
        break;
      case 5:
        if (a10 = i3, i3 = false, uf(t10, e10, n10), i3 = a10, um(e10), 512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), 32 & e10.flags) {
          t10 = e10.stateNode;
          try {
            t_(t10, ""), tu = true;
          } catch (t11) {
            sI(e10, e10.return, t11);
          }
        }
        4 & l10 && null != e10.stateNode && (t10 = e10.memoizedProps, iI(e10, t10, null !== r10 ? r10.memoizedProps : t10)), 1024 & l10 && (i4 = true);
        break;
      case 6:
        if (uf(t10, e10, n10), um(e10), 4 & l10) {
          if (null === e10.stateNode) throw Error(u(162));
          t10 = e10.memoizedProps, n10 = e10.stateNode;
          try {
            n10.nodeValue = t10, tu = true;
          } catch (t11) {
            sI(e10, e10.return, t11);
          }
        }
        break;
      case 3:
        if (tu = false, fS = null, a10 = ud, ud = fu(t10.containerInfo), uf(t10, e10, n10), ud = a10, um(e10), 4 & l10 && null !== r10 && r10.memoizedState.isDehydrated) try {
          da(t10.containerInfo);
        } catch (t11) {
          sI(e10, e10.return, t11);
        }
        i4 && (i4 = false, (function e11(t11) {
          if (1024 & t11.subtreeFlags) for (t11 = t11.child; null !== t11; ) {
            var n11 = t11;
            e11(n11), 5 === n11.tag && 1024 & n11.flags && (n11 = n11.stateNode, f$ = true, n11.reset(), f$ = false), t11 = t11.sibling;
          }
        })(e10)), tu = false;
        break;
      case 4:
        l10 = i3, i3 = i1, r10 = ts(), a10 = ud, ud = fu(e10.stateNode.containerInfo), uf(t10, e10, n10), um(e10), ud = a10, tu && i7 && (i9 = true), tu = r10, i3 = l10;
        break;
      case 12:
        uf(t10, e10, n10), um(e10);
        break;
      case 31:
      case 19:
        uf(t10, e10, n10), um(e10), 4 & l10 && null !== (t10 = e10.updateQueue) && (e10.updateQueue = null, uc(e10, t10));
        break;
      case 13:
        uf(t10, e10, n10), um(e10), 8192 & e10.child.flags && null !== e10.memoizedState != (null !== r10 && null !== r10.memoizedState) && (uG = eb()), 4 & l10 && null !== (t10 = e10.updateQueue) && (e10.updateQueue = null, uc(e10, t10));
        break;
      case 22:
        a10 = null !== e10.memoizedState, o10 = null !== r10 && null !== r10.memoizedState;
        var i10 = i1, s10 = i2, c10 = i3;
        i1 = i10 || a10, i3 = c10 || a10, i2 = s10 || o10, uf(t10, e10, n10), i2 = s10, i3 = c10, i1 = i10, um(e10), 8192 & l10 && ((t10 = e10.stateNode)._visibility = a10 ? -2 & t10._visibility : 1 | t10._visibility, !a10 || null === r10 || o10 || i1 || i2 || (t10 = o10 || i2, n10 = i1, r10 = i2, i1 = a10 || i1, i2 = t10, (function e11(t11, n11) {
          for (t11 = t11.child; null !== t11; ) {
            var r11 = t11;
            switch (r11.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                ix(4, r11, r11.return), e11(r11, n11);
                break;
              case 1:
                iC(r11, r11.return);
                var l11 = r11.stateNode;
                "function" == typeof l11.componentWillUnmount && iN(r11, r11.return, l11), e11(r11, n11);
                break;
              case 27:
                0 != (2 & n11) && fl(r11.stateNode, r11.type, r11.memoizedProps);
              case 5:
                iC(r11, r11.return), 5 !== r11.tag && 27 !== r11.tag || iO(r11), e11(r11, n11);
                break;
              case 6:
                iO(r11);
                break;
              case 26:
                iC(r11, r11.return), l11 = r11.stateNode, null !== r11.memoizedState || null === l11 || i2 || l11.parentNode.removeChild(l11), e11(r11, n11);
                break;
              case 22:
                null === r11.memoizedState && e11(r11, n11);
                break;
              case 30:
                iC(r11, r11.return), e11(r11, n11);
                break;
              case 7:
                iC(r11, r11.return);
              default:
                e11(r11, n11);
            }
            t11 = t11.sibling;
          }
        })(e10, 2), i1 = n10, i2 = r10), !a10 && i3 || ur(e10, a10)), 4 & l10 && null !== (t10 = e10.updateQueue) && null !== (n10 = t10.retryQueue) && (t10.retryQueue = null, uc(e10, n10));
        break;
      case 30:
        512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), l10 = ts(), a10 = i7, o10 = (335544064 & n10) === n10, i10 = e10.memoizedProps, i7 = o10 && "none" !== rf(i10.default, i10.update), uf(t10, e10, n10), um(e10), o10 && null !== r10 && tu && (e10.flags |= 4), i7 = a10, tu = l10;
        break;
      case 21:
        break;
      case 7:
        512 & l10 && (i2 || null === r10 || iC(r10, r10.return)), r10 && null !== r10.stateNode && (r10.stateNode._fragmentFiber = e10);
      default:
        uf(t10, e10, n10), um(e10);
    }
  }
  function um(e10) {
    var t10 = e10.flags;
    if (2 & t10) {
      try {
        for (var n10, r10 = e10.return; null !== r10; ) {
          if (iF(r10)) {
            n10 = r10;
            break;
          }
          r10 = r10.return;
        }
        r10 = null;
        for (var l10 = e10.return; null !== l10; ) {
          if (iM(l10)) {
            var a10 = l10.stateNode;
            null === r10 ? r10 = [a10] : r10.push(a10);
          }
          if (iL(l10)) break;
          l10 = l10.return;
        }
        var o10 = r10;
        if (null == n10) throw Error(u(160));
        switch (n10.tag) {
          case 27:
            var i10 = n10.stateNode, s10 = iD(e10);
            iA(e10, s10, i10, o10);
            break;
          case 5:
            var c10 = n10.stateNode;
            32 & n10.flags && (t_(c10, ""), n10.flags &= -33);
            var f10 = iD(e10);
            iA(e10, f10, c10, o10);
            break;
          case 3:
          case 4:
            var d2 = n10.stateNode.containerInfo, p2 = iD(e10);
            !(function e11(t11, n11, r11, l11) {
              var a11 = t11.tag;
              if (5 === a11 || 6 === a11) a11 = t11.stateNode, n11 ? (9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).insertBefore(a11, n11) : ((n11 = 9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).appendChild(a11), null != (r11 = r11._reactRootContainer) || null !== n11.onclick || (n11.onclick = tM)), iT(t11, l11), tu = true;
              else if (4 !== a11 && (27 === a11 && (iT(t11, l11), l11 = null, cz(t11.type) && (r11 = t11.stateNode, n11 = null)), null !== (t11 = t11.child))) for (e11(t11, n11, r11, l11), t11 = t11.sibling; null !== t11; ) e11(t11, n11, r11, l11), t11 = t11.sibling;
            })(e10, p2, d2, o10);
            break;
          default:
            throw Error(u(161));
        }
      } catch (t11) {
        sI(e10, e10.return, t11);
      }
      e10.flags &= -3;
    }
    4096 & t10 && (e10.flags &= -4097);
  }
  function uh(e10, t10) {
    if (9270 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) ug(t10, e10), t10 = t10.sibling;
    else !(function e11(t11, n10) {
      for (t11 = t11.child; null !== t11; ) {
        if (30 === t11.tag) {
          var r10 = t11.memoizedProps, l10 = t11.stateNode, a10 = rs(r10, l10), o10 = rf(r10.default, r10.update);
          if (n10) var i10 = null === (l10 = l10.clones) ? null : l10.map(cD);
          else i10 = t11.memoizedState, t11.memoizedState = null;
          l10 = t11;
          var u10 = t11.child;
          iQ = 0, a10 = i0(l10, u10, a10, a10, o10, i10, false), 0 != (4 & t11.flags) && a10 && (n10 || so(t11, r10.onUpdate));
        } else 0 != (33554432 & t11.subtreeFlags) && e11(t11, n10);
        t11 = t11.sibling;
      }
    })(t10, false);
  }
  function ug(e10, t10) {
    var n10 = e10.alternate;
    if (null === n10) iY(e10, false);
    else switch (e10.tag) {
      case 3:
        if (ue = i5 = false, i$(), uh(t10, e10), !i5 && !i9) {
          if (null !== (e10 = iH)) for (var r10 = 0; r10 < e10.length; r10 += 3) {
            n10 = e10[r10];
            var l10 = e10[r10 + 1];
            cR(n10, e10[r10 + 2]), null !== (n10 = n10.ownerDocument.documentElement) && n10.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + l10 + ")" });
          }
          null !== (e10 = 9 === (e10 = t10.containerInfo).nodeType ? e10.documentElement : e10.ownerDocument.documentElement) && "" === e10.style.viewTransitionName && (e10.style.viewTransitionName = "none", e10.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" }), e10.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition" })), ue = true;
        }
        iH = null;
        break;
      case 5:
      default:
        uh(t10, e10);
        break;
      case 4:
        r10 = i5, i5 = false, uh(t10, e10), i5 && (i9 = true), i5 = r10;
        break;
      case 22:
        null === e10.memoizedState && (null !== n10.memoizedState ? iY(e10, false) : uh(t10, e10));
        break;
      case 30:
        r10 = i5, l10 = i$(), i5 = false, uh(t10, e10), i5 && (e10.flags |= 4);
        var a10 = e10.memoizedProps, o10 = e10.stateNode;
        t10 = rs(a10, o10), o10 = rs(n10.memoizedProps, o10);
        var i10 = rf(a10.default, a10.update);
        "none" === i10 ? t10 = false : (a10 = n10.memoizedState, n10.memoizedState = null, n10 = e10.child, iQ = 0, t10 = i0(e10, n10, t10, o10, i10, a10, true), iQ !== (null === a10 ? 0 : a10.length) && (e10.flags |= 32)), 0 != (4 & e10.flags) && t10 ? (so(e10, e10.memoizedProps.onUpdate), iH = l10) : null !== l10 && (l10.push.apply(l10, iH), iH = l10), i5 = 0 != (32 & e10.flags) || r10;
    }
  }
  function uv(e10, t10) {
    if (8772 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) un(e10, t10.alternate, t10), t10 = t10.sibling;
  }
  function uy(e10, t10) {
    var n10 = null;
    null !== e10 && null !== e10.memoizedState && null !== e10.memoizedState.cachePool && (n10 = e10.memoizedState.cachePool.pool), e10 = null, null !== t10.memoizedState && null !== t10.memoizedState.cachePool && (e10 = t10.memoizedState.cachePool.pool), e10 !== n10 && (null != e10 && e10.refCount++, null != n10 && lg(n10));
  }
  function ub(e10, t10) {
    e10 = null, null !== t10.alternate && (e10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== e10 && (t10.refCount++, null != e10 && lg(e10));
  }
  function uw(e10, t10, n10, r10) {
    var l10 = (335544064 & n10) === n10;
    if (t10.subtreeFlags & (l10 ? 10262 : 10256)) for (t10 = t10.child; null !== t10; ) uk(e10, t10, n10, r10), t10 = t10.sibling;
    else l10 && (function e11(t11) {
      for (t11 = t11.child; null !== t11; ) 30 === t11.tag ? iq(t11.child, false) : 0 != (33554432 & t11.subtreeFlags) && e11(t11), t11 = t11.sibling;
    })(t10);
  }
  function uk(e10, t10, n10, r10) {
    var l10 = (335544064 & n10) === n10;
    l10 && null === t10.alternate && null !== t10.return && null !== t10.return.alternate && iZ(t10);
    var a10 = t10.flags;
    switch (t10.tag) {
      case 0:
      case 11:
      case 15:
        uw(e10, t10, n10, r10), 2048 & a10 && iE(9, t10);
        break;
      case 1:
      case 31:
      case 13:
      default:
        uw(e10, t10, n10, r10);
        break;
      case 3:
        uw(e10, t10, n10, r10), l10 && ue && ("root" === (e10 = 9 === (e10 = e10.containerInfo).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10).style.viewTransitionName && (e10.style.viewTransitionName = ""), null !== (e10 = e10.ownerDocument.documentElement) && "none" === e10.style.viewTransitionName && (e10.style.viewTransitionName = "")), 2048 & a10 && (a10 = null, null !== t10.alternate && (a10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== a10 && (t10.refCount++, null != a10 && lg(a10)));
        break;
      case 12:
        if (2048 & a10) {
          uw(e10, t10, n10, r10), a10 = t10.stateNode;
          try {
            var o10 = t10.memoizedProps, i10 = o10.id, u10 = o10.onPostCommit;
            "function" == typeof u10 && u10(i10, null === t10.alternate ? "mount" : "update", a10.passiveEffectDuration, -0);
          } catch (e11) {
            sI(t10, t10.return, e11);
          }
        } else uw(e10, t10, n10, r10);
        break;
      case 23:
        break;
      case 22:
        o10 = t10.stateNode, i10 = t10.alternate, null !== t10.memoizedState ? (l10 && null !== i10 && null === i10.memoizedState && iZ(i10), 2 & o10._visibility ? uw(e10, t10, n10, r10) : uS(e10, t10)) : (l10 && null !== i10 && null !== i10.memoizedState && iZ(t10), 2 & o10._visibility ? uw(e10, t10, n10, r10) : (o10._visibility |= 2, (function e11(t11, n11, r11, l11, a11) {
          for (a11 = a11 && 0 != (10256 & n11.subtreeFlags), n11 = n11.child; null !== n11; ) {
            var o11 = n11, i11 = o11.flags;
            switch (o11.tag) {
              case 0:
              case 11:
              case 15:
                e11(t11, o11, r11, l11, a11), iE(8, o11);
                break;
              case 23:
                break;
              case 22:
                var u11 = o11.stateNode;
                null !== o11.memoizedState ? 2 & u11._visibility ? e11(t11, o11, r11, l11, a11) : uS(t11, o11) : (u11._visibility |= 2, e11(t11, o11, r11, l11, a11)), a11 && 2048 & i11 && uy(o11.alternate, o11);
                break;
              case 24:
                e11(t11, o11, r11, l11, a11), a11 && 2048 & i11 && ub(o11.alternate, o11);
                break;
              default:
                e11(t11, o11, r11, l11, a11);
            }
            n11 = n11.sibling;
          }
        })(e10, t10, n10, r10, 0 != (10256 & t10.subtreeFlags)))), 2048 & a10 && uy(i10, t10);
        break;
      case 24:
        uw(e10, t10, n10, r10), 2048 & a10 && ub(t10.alternate, t10);
        break;
      case 30:
        l10 && null !== (a10 = t10.alternate) && (iq(a10.child, true), iq(t10.child, true)), uw(e10, t10, n10, r10);
    }
  }
  function uS(e10, t10) {
    if (10256 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) {
      var n10 = t10, r10 = n10.flags;
      switch (n10.tag) {
        case 22:
          uS(e10, n10), 2048 & r10 && uy(n10.alternate, n10);
          break;
        case 24:
          uS(e10, n10), 2048 & r10 && ub(n10.alternate, n10);
          break;
        default:
          uS(e10, n10);
      }
      t10 = t10.sibling;
    }
  }
  var uE = 8192;
  function ux(e10, t10, n10) {
    if (e10.subtreeFlags & uE) for (e10 = e10.child; null !== e10; ) u_(e10, t10, n10), e10 = e10.sibling;
  }
  function u_(e10, t10, n10) {
    switch (e10.tag) {
      case 26:
        ux(e10, t10, n10), e10.flags & uE && (null !== e10.memoizedState ? (function(e11, t11, n11, r11) {
          if ("stylesheet" === n11.type && ("string" != typeof r11.media || false !== matchMedia(r11.media).matches) && 0 == (4 & n11.state.loading)) {
            if (null === n11.instance) {
              var l11 = fp(r11.href), a10 = t11.querySelector(fm(l11));
              if (a10) {
                null !== (t11 = a10._p) && "object" == typeof t11 && "function" == typeof t11.then && (e11.count++, e11 = fO.bind(e11), t11.then(e11, e11)), n11.state.loading |= 4, n11.instance = a10, e9(a10);
                return;
              }
              a10 = t11.ownerDocument || t11, r11 = fh(r11), (l11 = fo.get(l11)) && fw(r11, l11), e9(a10 = a10.createElement("link"));
              var o10 = a10;
              o10._p = new Promise(function(e12, t12) {
                o10.onload = e12, o10.onerror = t12;
              }), cp(a10, "link", r11), n11.instance = a10;
            }
            null === e11.stylesheets && (e11.stylesheets = /* @__PURE__ */ new Map()), e11.stylesheets.set(n11, t11), (t11 = n11.state.preload) && 0 == (3 & n11.state.loading) && (e11.count++, n11 = fO.bind(e11), t11.addEventListener("load", n11), t11.addEventListener("error", n11));
          }
        })(n10, ud, e10.memoizedState, e10.memoizedProps) : (e10 = e10.stateNode, (335544128 & t10) === t10 && fC(n10, e10)));
        break;
      case 5:
        ux(e10, t10, n10), e10.flags & uE && (e10 = e10.stateNode, (335544128 & t10) === t10 && fC(n10, e10));
        break;
      case 3:
      case 4:
        var r10 = ud;
        ud = fu(e10.stateNode.containerInfo), ux(e10, t10, n10), ud = r10;
        break;
      case 22:
        null === e10.memoizedState && (null !== (r10 = e10.alternate) && null !== r10.memoizedState ? (r10 = uE, uE = 16777216, ux(e10, t10, n10), uE = r10) : ux(e10, t10, n10));
        break;
      case 30:
        if (0 != (e10.flags & uE) && null != (r10 = e10.memoizedProps.name) && "auto" !== r10) {
          var l10 = e10.stateNode;
          l10.paired = null, null === iB && (iB = /* @__PURE__ */ new Map()), iB.set(r10, l10);
        }
        ux(e10, t10, n10);
        break;
      default:
        ux(e10, t10, n10);
    }
  }
  function uN(e10) {
    var t10 = e10.alternate;
    if (null !== t10 && null !== (e10 = t10.child)) {
      t10.child = null;
      do
        t10 = e10.sibling, e10.sibling = null, e10 = t10;
      while (null !== e10);
    }
  }
  function uP(e10) {
    var t10 = e10.deletions;
    if (0 != (16 & e10.flags)) {
      if (null !== t10) for (var n10 = 0; n10 < t10.length; n10++) {
        var r10 = t10[n10];
        i6 = r10, uT(r10, e10);
      }
      uN(e10);
    }
    if (10256 & e10.subtreeFlags) for (e10 = e10.child; null !== e10; ) uC(e10), e10 = e10.sibling;
  }
  function uC(e10) {
    switch (e10.tag) {
      case 0:
      case 11:
      case 15:
        uP(e10), 2048 & e10.flags && ix(9, e10, e10.return);
        break;
      case 3:
      case 12:
      default:
        uP(e10);
        break;
      case 22:
        var t10 = e10.stateNode;
        null !== e10.memoizedState && 2 & t10._visibility && (null === e10.return || 13 !== e10.return.tag) ? (t10._visibility &= -3, (function e11(t11) {
          var n10 = t11.deletions;
          if (0 != (16 & t11.flags)) {
            if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
              var l10 = n10[r10];
              i6 = l10, uT(l10, t11);
            }
            uN(t11);
          }
          for (t11 = t11.child; null !== t11; ) {
            switch ((n10 = t11).tag) {
              case 0:
              case 11:
              case 15:
                ix(8, n10, n10.return), e11(n10);
                break;
              case 22:
                2 & (r10 = n10.stateNode)._visibility && (r10._visibility &= -3, e11(n10));
                break;
              default:
                e11(n10);
            }
            t11 = t11.sibling;
          }
        })(e10)) : uP(e10);
    }
  }
  function uT(e10, t10) {
    for (; null !== i6; ) {
      var n10 = i6;
      switch (n10.tag) {
        case 0:
        case 11:
        case 15:
          ix(8, n10, t10);
          break;
        case 23:
        case 22:
          if (null !== n10.memoizedState && null !== n10.memoizedState.cachePool) {
            var r10 = n10.memoizedState.cachePool.pool;
            null != r10 && r10.refCount++;
          }
          break;
        case 24:
          lg(n10.memoizedState.cache);
      }
      if (null !== (r10 = n10.child)) r10.return = n10, i6 = r10;
      else for (n10 = e10; null !== i6; ) {
        var l10 = (r10 = i6).sibling, a10 = r10.return;
        if (!(function e11(t11) {
          var n11 = t11.alternate;
          null !== n11 && (t11.alternate = null, e11(n11)), t11.child = null, t11.deletions = null, t11.sibling = null, 5 === t11.tag && null !== (n11 = t11.stateNode) && e4(n11), t11.stateNode = null, t11.return = null, t11.dependencies = null, t11.memoizedProps = null, t11.memoizedState = null, t11.pendingProps = null, t11.stateNode = null, t11.updateQueue = null;
        })(r10), r10 === n10) {
          i6 = null;
          break;
        }
        if (null !== l10) {
          l10.return = a10, i6 = l10;
          break;
        }
        i6 = a10;
      }
    }
  }
  var uz = { getCacheForType: function(e10) {
    var t10 = lu(lm), n10 = t10.data.get(e10);
    return void 0 === n10 && (n10 = e10(), t10.data.set(e10, n10)), n10;
  }, cacheSignal: function() {
    return lu(lm).controller.signal;
  } }, uO = "function" == typeof WeakMap ? WeakMap : Map, uL = 0, uM = null, uR = null, uI = 0, uF = 0, uD = null, uA = false, uj = false, uU = false, uB = 0, uV = 0, uH = 0, u$ = 0, uQ = 0, uW = 0, uq = 0, uK = null, uY = null, uX = false, uG = 0, uJ = 0, uZ = 1 / 0, u0 = null, u1 = null, u2 = 0, u3 = null, u4 = null, u8 = 0, u6 = 0, u5 = null, u7 = null, u9 = null, se = null, st = null, sn = 0, sr = null;
  function sl() {
    return 0 != (2 & uL) && 0 !== uI ? uI & -uI : null !== K.T ? s0() : eW();
  }
  function sa() {
    if (0 === uW) if (0 == (536870912 & uI) || rG) {
      var e10 = eL;
      0 == (3932160 & (eL <<= 1)) && (eL = 262144), uW = e10;
    } else uW = 536870912;
    return null !== (e10 = ae.current) && (e10.flags |= 32), uW;
  }
  function so(e10, t10) {
    if (null != t10) {
      var n10 = e10.stateNode, r10 = n10.ref;
      null === r10 && (r10 = n10.ref = cU(rs(e10.memoizedProps, n10))), null === se && (se = []), se.push(t10.bind(null, r10));
    }
  }
  function si(e10, t10, n10) {
    (e10 === uM && (2 === uF || 9 === uF) || null !== e10.cancelPendingCommit) && (sp(e10, 0), sc(e10, uI, uW, false)), eU(e10, n10), (0 == (2 & uL) || e10 !== uM) && (e10 === uM && (0 == (2 & uL) && (u$ |= n10), 4 === uV && sc(e10, uI, uW, false)), sq(e10));
  }
  function su(e10, t10, n10) {
    if (0 != (6 & uL)) throw Error(u(327));
    for (var r10 = !n10 && 0 == (127 & t10) && 0 == (t10 & e10.expiredLanes) || eF(e10, t10), l10 = r10 ? (function(e11, t11) {
      var n11 = uL;
      uL |= 2;
      var r11 = sg(), l11 = sv();
      uM !== e11 || uI !== t11 ? (u0 = null, uZ = eb() + 500, sp(e11, t11)) : uj = eF(e11, t11);
      e: for (; ; ) try {
        if (0 !== uF && null !== uR) {
          t11 = uR;
          var a11 = uD;
          t: switch (uF) {
            case 1:
              uF = 0, uD = null, sS(e11, t11, a11, 1);
              break;
            case 2:
            case 9:
              if (lM(a11)) {
                uF = 0, uD = null, sk(t11);
                break;
              }
              t11 = function() {
                2 !== uF && 9 !== uF || uM !== e11 || (uF = 7), sq(e11);
              }, a11.then(t11, t11);
              break e;
            case 3:
              uF = 7;
              break e;
            case 4:
              uF = 5;
              break e;
            case 7:
              lM(a11) ? (uF = 0, uD = null, sk(t11)) : (uF = 0, uD = null, sS(e11, t11, a11, 7));
              break;
            case 5:
              var o11 = null;
              switch (uR.tag) {
                case 26:
                  o11 = uR.memoizedState;
                case 5:
                case 27:
                  var i11 = uR;
                  if (o11 ? fN(o11) : i11.stateNode.complete) {
                    uF = 0, uD = null;
                    var s10 = i11.sibling;
                    if (null !== s10) uR = s10;
                    else {
                      var c10 = i11.return;
                      null !== c10 ? (uR = c10, sE(c10)) : uR = null;
                    }
                    break t;
                  }
              }
              uF = 0, uD = null, sS(e11, t11, a11, 5);
              break;
            case 6:
              uF = 0, uD = null, sS(e11, t11, a11, 6);
              break;
            case 8:
              sd(), uV = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        for (; null !== uR && !ev(); ) sw(uR);
        break;
      } catch (t12) {
        sm(e11, t12);
      }
      return (le = r9 = null, K.H = r11, K.A = l11, uL = n11, null !== uR) ? 0 : (uM = null, uI = 0, rg(), uV);
    })(e10, t10) : sb(e10, t10, true), a10 = r10; ; ) {
      if (0 === l10) uj && !r10 && sc(e10, t10, 0, false);
      else {
        if (n10 = e10.current.alternate, a10 && !(function(e11) {
          for (var t11 = e11; ; ) {
            var n11 = t11.tag;
            if ((0 === n11 || 11 === n11 || 15 === n11) && 16384 & t11.flags && null !== (n11 = t11.updateQueue) && null !== (n11 = n11.stores)) for (var r11 = 0; r11 < n11.length; r11++) {
              var l11 = n11[r11], a11 = l11.getSnapshot;
              l11 = l11.value;
              try {
                if (!nH(a11(), l11)) return false;
              } catch (e12) {
                return false;
              }
            }
            if (n11 = t11.child, 16384 & t11.subtreeFlags && null !== n11) n11.return = t11, t11 = n11;
            else {
              if (t11 === e11) break;
              for (; null === t11.sibling; ) {
                if (null === t11.return || t11.return === e11) return true;
                t11 = t11.return;
              }
              t11.sibling.return = t11.return, t11 = t11.sibling;
            }
          }
          return true;
        })(n10)) {
          l10 = sb(e10, t10, false), a10 = false;
          continue;
        }
        if (2 === l10) {
          if (a10 = t10, e10.errorRecoveryDisabledLanes & a10) var o10 = 0;
          else o10 = 0 != (o10 = -536870913 & e10.pendingLanes) ? o10 : 536870912 & o10 ? 536870912 : 0;
          if (0 !== o10) {
            t10 = o10;
            e: {
              l10 = uK;
              var i10 = e10.current.memoizedState.isDehydrated;
              if (i10 && (sp(e10, o10).flags |= 256), 6 === (o10 = sb(e10, o10, false))) i10 || (e10.errorRecoveryDisabledLanes = e10.errorRecoveryDisabledLanes | a10 | uW);
              else if (2 !== o10) {
                if (uU && !i10) {
                  e10.errorRecoveryDisabledLanes |= a10, u$ |= a10, l10 = 4;
                  break e;
                }
                a10 = uY, uY = l10, null !== a10 && (null === uY ? uY = a10 : uY.push.apply(uY, a10));
              }
              l10 = o10;
            }
            if (a10 = false, 2 !== l10) continue;
          }
        }
        if (1 === l10) {
          sp(e10, 0), sc(e10, t10, 0, true);
          break;
        }
        e: {
          switch (r10 = e10, a10 = l10) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((4194048 & t10) !== t10 && (62914560 & t10) !== t10) break;
            case 6:
              sc(r10, t10, uW, !uA);
              break e;
            case 2:
              uY = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((62914560 & t10) === t10 && 10 < (l10 = uG + 300 - eb())) {
            if (sc(r10, t10, uW, !uA), 0 !== eI(r10, 0, true)) break e;
            u8 = t10, r10.timeoutHandle = cx(ss.bind(null, r10, n10, uY, u0, uX, t10, uW, u$, uq, uA, a10, "Throttled", -0, 0), l10);
            break e;
          }
          ss(r10, n10, uY, u0, uX, t10, uW, u$, uq, uA, a10, null, -0, 0);
        }
      }
      break;
    }
    sq(e10);
  }
  function ss(e10, t10, n10, r10, l10, a10, o10, i10, u10, s10, c10, f10, d2, p2) {
    e10.timeoutHandle = -1;
    var m2, h2, g2 = t10.subtreeFlags, v2 = (335544064 & a10) === a10;
    if (f10 = null, (v2 || 8192 & g2 || 16785408 == (16785408 & g2)) && (iB = null, u_(t10, a10, f10 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: tM }), v2 && (g2 = f10, null != (v2 = (9 === (v2 = e10.containerInfo).nodeType ? v2 : v2.ownerDocument).__reactViewTransition) && (g2.count++, g2.waitingForViewTransition = true, g2 = fO.bind(g2), v2.finished.then(g2, g2))), null !== (m2 = f10, h2 = g2 = (62914560 & a10) === a10 ? uG - eb() : (4194048 & a10) === a10 ? uJ - eb() : 0, m2.stylesheets && 0 === m2.count && fR(m2, m2.stylesheets), g2 = 0 < m2.count || 0 < m2.imgCount ? function(e11) {
      var t11 = setTimeout(function() {
        if (m2.stylesheets && fR(m2, m2.stylesheets), m2.unsuspend) {
          var e12 = m2.unsuspend;
          m2.unsuspend = null, e12();
        }
      }, 6e4 + h2);
      0 < m2.imgBytes && 0 === fT && (fT = 62500 * (function() {
        if ("function" == typeof performance.getEntriesByType) {
          for (var e12 = 0, t12 = 0, n12 = performance.getEntriesByType("resource"), r11 = 0; r11 < n12.length; r11++) {
            var l11 = n12[r11], a11 = l11.transferSize, o11 = l11.initiatorType, i11 = l11.duration;
            if (a11 && i11 && ch(o11)) {
              for (o11 = 0, i11 = l11.responseEnd, r11 += 1; r11 < n12.length; r11++) {
                var u11 = n12[r11], s11 = u11.startTime;
                if (s11 > i11) break;
                var c11 = u11.transferSize, f11 = u11.initiatorType;
                c11 && ch(f11) && (o11 += c11 * ((u11 = u11.responseEnd) < i11 ? 1 : (i11 - s11) / (u11 - s11)));
              }
              if (--r11, t12 += 8 * (a11 + o11) / (l11.duration / 1e3), 10 < ++e12) break;
            }
          }
          if (0 < e12) return t12 / e12 / 1e6;
        }
        return navigator.connection && "number" == typeof (e12 = navigator.connection.downlink) ? e12 : 5;
      })());
      var n11 = setTimeout(function() {
        if (m2.waitingForImages = false, 0 === m2.count && (m2.stylesheets && fR(m2, m2.stylesheets), m2.unsuspend)) {
          var e12 = m2.unsuspend;
          m2.unsuspend = null, e12();
        }
      }, (m2.imgBytes > fT ? 50 : 800) + h2);
      return m2.unsuspend = e11, function() {
        m2.unsuspend = null, clearTimeout(t11), clearTimeout(n11);
      };
    } : null))) {
      u8 = a10, e10.cancelPendingCommit = g2(s_.bind(null, e10, t10, a10, n10, r10, l10, o10, i10, u10, s10, c10, f10, null, d2, p2)), sc(e10, a10, o10, !s10);
      return;
    }
    s_(e10, t10, a10, n10, r10, l10, o10, i10, u10, s10, c10, f10);
  }
  function sc(e10, t10, n10, r10) {
    t10 = eD(e10, t10) & ~uQ & ~u$, e10.suspendedLanes |= t10, e10.pingedLanes &= ~t10, r10 && (e10.warmLanes |= t10), r10 = e10.expirationTimes;
    for (var l10 = t10; 0 < l10; ) {
      var a10 = 31 - eC(l10), o10 = 1 << a10;
      r10[a10] = -1, l10 &= ~o10;
    }
    0 !== n10 && eB(e10, n10, t10);
  }
  function sf() {
    return 0 != (6 & uL) || (sK(0, false), false);
  }
  function sd() {
    if (null !== uR) {
      if (0 === uF) var e10 = uR.return;
      else e10 = uR, le = r9 = null, az(e10), lj = null, lU = 0, e10 = uR;
      for (; null !== e10; ) iS(e10.alternate, e10), e10 = e10.return;
      uR = null;
    }
  }
  function sp(e10, t10) {
    var n10 = e10.timeoutHandle;
    return -1 !== n10 && (e10.timeoutHandle = -1, c_(n10)), null !== (n10 = e10.cancelPendingCommit) && (e10.cancelPendingCommit = null, n10()), u8 = 0, sd(), uM = e10, uR = n10 = rN(e10.current, null), uI = t10, uF = 0, uD = null, uA = false, uj = eF(e10, t10), uU = false, uq = uW = uQ = u$ = uH = uV = 0, uY = uK = null, uX = false, uB = eD(e10, t10), rg(), n10;
  }
  function sm(e10, t10) {
    ad = null, K.H = oT, t10 === lT || t10 === lO ? (t10 = lD(), uF = 3) : t10 === lz ? (t10 = lD(), uF = 4) : uF = t10 === oW ? 8 : null !== t10 && "object" == typeof t10 && "function" == typeof t10.then ? 6 : 1, uD = t10, null === uR && (uV = 1, oB(e10, rR(t10, e10.current)));
  }
  function sh() {
    var e10 = ae.current;
    return null === e10 || ((4194048 & uI) === uI ? null === at : ((62914560 & uI) === uI || 0 != (536870912 & uI)) && e10 === at);
  }
  function sg() {
    var e10 = K.H;
    return K.H = oT, null === e10 ? oT : e10;
  }
  function sv() {
    var e10 = K.A;
    return K.A = uz, e10;
  }
  function sy() {
    uV = 4, uA || (4194048 & uI) !== uI && null !== ae.current || (uj = true), 0 == (134217727 & uH) && 0 == (134217727 & u$) || null === uM || sc(uM, uI, uW, false);
  }
  function sb(e10, t10, n10) {
    var r10 = uL;
    uL |= 2;
    var l10 = sg(), a10 = sv();
    (uM !== e10 || uI !== t10) && (u0 = null, sp(e10, t10)), t10 = false;
    var o10 = uV;
    e: for (; ; ) try {
      if (0 !== uF && null !== uR) {
        var i10 = uR, u10 = uD;
        switch (uF) {
          case 8:
            sd(), o10 = 6;
            break e;
          case 3:
          case 2:
          case 9:
          case 6:
            null === ae.current && (t10 = true);
            var s10 = uF;
            if (uF = 0, uD = null, sS(e10, i10, u10, s10), n10 && uj) {
              o10 = 0;
              break e;
            }
            break;
          default:
            s10 = uF, uF = 0, uD = null, sS(e10, i10, u10, s10);
        }
      }
      (function() {
        for (; null !== uR; ) sw(uR);
      })(), o10 = uV;
      break;
    } catch (t11) {
      sm(e10, t11);
    }
    return t10 && e10.shellSuspendCounter++, le = r9 = null, uL = r10, K.H = l10, K.A = a10, null === uR && (uM = null, uI = 0, rg()), o10;
  }
  function sw(e10) {
    var t10 = ih(e10.alternate, e10, uB);
    e10.memoizedProps = e10.pendingProps, null === t10 ? sE(e10) : uR = t10;
  }
  function sk(e10) {
    var t10 = e10, n10 = t10.alternate;
    switch (t10.tag) {
      case 15:
      case 0:
        t10 = o8(n10, t10, t10.pendingProps, t10.type, void 0, uI);
        break;
      case 11:
        t10 = o8(n10, t10, t10.pendingProps, t10.type.render, t10.ref, uI);
        break;
      case 5:
        az(t10);
        var r10 = t10;
        r10 === rY && (rG ? (r3(r10), 5 === r10.tag && null != r10.stateNode && (rX = r10.stateNode)) : (r3(r10), rG = true));
      default:
        iS(n10, t10), t10 = ih(n10, t10 = uR = rP(t10, uB), uB);
    }
    e10.memoizedProps = e10.pendingProps, null === t10 ? sE(e10) : uR = t10;
  }
  function sS(e10, t10, n10, r10) {
    le = r9 = null, az(t10), lj = null, lU = 0;
    var l10 = t10.return;
    try {
      if ((function(e11, t11, n11, r11, l11) {
        if (n11.flags |= 32768, null !== r11 && "object" == typeof r11 && "function" == typeof r11.then) {
          if (null !== (t11 = n11.alternate) && la(t11, n11, l11, true), null !== (n11 = ae.current)) {
            switch (n11.tag) {
              case 31:
              case 13:
              case 19:
                return null === at ? sy() : null === n11.alternate && 0 === uV && (uV = 3), n11.flags &= -257, n11.flags |= 65536, n11.lanes = l11, r11 === lL ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? n11.updateQueue = /* @__PURE__ */ new Set([r11]) : t11.add(r11), sF(e11, r11, l11)), false;
              case 22:
                return n11.flags |= 65536, r11 === lL ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? (t11 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r11]) }, n11.updateQueue = t11) : null === (n11 = t11.retryQueue) ? t11.retryQueue = /* @__PURE__ */ new Set([r11]) : n11.add(r11), sF(e11, r11, l11)), false;
            }
            throw Error(u(435, n11.tag));
          }
          return sF(e11, r11, l11), sy(), false;
        }
        if (rG) return null !== (t11 = ae.current) ? (0 == (65536 & t11.flags) && (t11.flags |= 256), t11.flags |= 65536, t11.lanes = l11, r11 !== r0 && r5(rR(e11 = Error(u(422), { cause: r11 }), n11))) : (r11 !== r0 && r5(rR(t11 = Error(u(423), { cause: r11 }), n11)), e11 = e11.current.alternate, e11.flags |= 65536, l11 &= -l11, e11.lanes |= l11, r11 = rR(r11, n11), l11 = oH(e11.stateNode, r11, l11), lZ(e11, l11), 4 !== uV && (uV = 2)), false;
        var a10 = Error(u(520), { cause: r11 });
        if (a10 = rR(a10, n11), null === uK ? uK = [a10] : uK.push(a10), 4 !== uV && (uV = 2), null === t11) return true;
        r11 = rR(r11, n11), n11 = t11;
        do {
          switch (n11.tag) {
            case 3:
              return n11.flags |= 65536, e11 = l11 & -l11, n11.lanes |= e11, e11 = oH(n11.stateNode, r11, e11), lZ(n11, e11), false;
            case 1:
              if (t11 = n11.type, a10 = n11.stateNode, 0 == (128 & n11.flags) && ("function" == typeof t11.getDerivedStateFromError || null !== a10 && "function" == typeof a10.componentDidCatch && (null === u1 || !u1.has(a10)))) return n11.flags |= 65536, l11 &= -l11, n11.lanes |= l11, oQ(l11 = o$(l11), e11, n11, r11), lZ(n11, l11), false;
              break;
            case 22:
              if (null !== n11.memoizedState) return n11.flags |= 65536, false;
          }
          n11 = n11.return;
        } while (null !== n11);
        return false;
      })(e10, l10, t10, n10, uI)) {
        uV = 1, oB(e10, rR(n10, e10.current)), uR = null;
        return;
      }
    } catch (t11) {
      if (null !== l10) throw uR = l10, t11;
      uV = 1, oB(e10, rR(n10, e10.current)), uR = null;
      return;
    }
    32768 & t10.flags ? (rG || 1 === r10 ? e10 = true : uj || 0 != (536870912 & uI) ? e10 = false : (uA = e10 = true, (2 === r10 || 9 === r10 || 3 === r10 || 6 === r10) && null !== (r10 = ae.current) && 13 === r10.tag && (r10.flags |= 16384)), sx(t10, e10)) : sE(t10);
  }
  function sE(e10) {
    var t10 = e10;
    do {
      if (0 != (32768 & t10.flags)) return void sx(t10, uA);
      e10 = t10.return;
      var n10 = (function(e11, t11, n11) {
        var r10 = t11.pendingProps;
        switch (rq(t11), t11.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
          case 1:
            return ik(t11), null;
          case 3:
            return n11 = t11.stateNode, r10 = null, null !== e11 && (r10 = e11.memoizedState.cache), t11.memoizedState.cache !== r10 && (t11.flags |= 2048), ln(lm), ei(), n11.pendingContext && (n11.context = n11.pendingContext, n11.pendingContext = null), (null === e11 || null === e11.child) && (r4(t11) ? ig(t11) : null === e11 || e11.memoizedState.isDehydrated && 0 == (256 & t11.flags) || (t11.flags |= 1024, r6())), ik(t11), null;
          case 26:
            var l10 = t11.type, a10 = t11.memoizedState;
            return null === e11 ? (ig(t11), null !== a10 ? (ik(t11), iy(t11, a10)) : (ik(t11), iv(t11, l10, null, r10, n11))) : a10 ? a10 !== e11.memoizedState ? (ig(t11), ik(t11), iy(t11, a10)) : (ik(t11), t11.flags &= -16777217) : ((e11 = e11.memoizedProps) !== r10 && ig(t11), ik(t11), iv(t11, l10, e11, r10, n11)), null;
          case 27:
            if (es(t11), n11 = el.current, l10 = t11.type, null !== e11 && null != t11.stateNode) e11.memoizedProps !== r10 && ig(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode) throw Error(u(166));
                return ik(t11), t11.subtreeFlags &= -33554433, null;
              }
              e11 = en.current, r4(t11) ? r2(t11) : (t11.stateNode = e11 = fr(l10, r10, n11), ig(t11));
            }
            return ik(t11), t11.subtreeFlags &= -33554433, null;
          case 5:
            if (es(t11), l10 = t11.type, null !== e11 && null != t11.stateNode) e11.memoizedProps !== r10 && ig(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode) throw Error(u(166));
                return ik(t11), t11.subtreeFlags &= -33554433, null;
              }
              if (a10 = en.current, r4(t11)) r2(t11);
              else {
                var o10 = cy(el.current);
                switch (a10) {
                  case 1:
                    a10 = o10.createElementNS("http://www.w3.org/2000/svg", l10);
                    break;
                  case 2:
                    a10 = o10.createElementNS("http://www.w3.org/1998/Math/MathML", l10);
                    break;
                  default:
                    switch (l10) {
                      case "svg":
                        a10 = o10.createElementNS("http://www.w3.org/2000/svg", l10);
                        break;
                      case "math":
                        a10 = o10.createElementNS("http://www.w3.org/1998/Math/MathML", l10);
                        break;
                      case "script":
                        (a10 = o10.createElement("div")).innerHTML = "<script><\/script>", a10 = a10.removeChild(a10.firstChild);
                        break;
                      case "select":
                        a10 = "string" == typeof r10.is ? o10.createElement("select", { is: r10.is }) : o10.createElement("select"), r10.multiple ? a10.multiple = true : r10.size && (a10.size = r10.size);
                        break;
                      default:
                        a10 = "string" == typeof r10.is ? o10.createElement(l10, { is: r10.is }) : o10.createElement(l10);
                    }
                }
                a10[eY] = t11, a10[eX] = r10;
                e: for (o10 = t11.child; null !== o10; ) {
                  if (5 === o10.tag || 6 === o10.tag) a10.appendChild(o10.stateNode);
                  else if (4 !== o10.tag && 27 !== o10.tag && null !== o10.child) {
                    o10.child.return = o10, o10 = o10.child;
                    continue;
                  }
                  if (o10 === t11) break;
                  for (; null === o10.sibling; ) {
                    if (null === o10.return || o10.return === t11) break e;
                    o10 = o10.return;
                  }
                  o10.sibling.return = o10.return, o10 = o10.sibling;
                }
                switch (t11.stateNode = a10, cp(a10, l10, r10), l10) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r10 = !!r10.autoFocus;
                    break;
                  case "img":
                    r10 = true;
                    break;
                  default:
                    r10 = false;
                }
                r10 && ig(t11);
              }
            }
            return ik(t11), t11.subtreeFlags &= -33554433, iv(t11, t11.type, null === e11 ? null : e11.memoizedProps, t11.pendingProps, n11), null;
          case 6:
            if (e11 && null != t11.stateNode) e11.memoizedProps !== r10 && ig(t11);
            else {
              if ("string" != typeof r10 && null === t11.stateNode) throw Error(u(166));
              if (e11 = el.current, r4(t11)) {
                if (e11 = t11.stateNode, n11 = t11.memoizedProps, r10 = null, null !== (l10 = rY)) switch (l10.tag) {
                  case 27:
                  case 5:
                    r10 = l10.memoizedProps;
                }
                e11[eY] = t11, (e11 = !!(e11.nodeValue === n11 || null !== r10 && true === r10.suppressHydrationWarning || cc(e11.nodeValue, n11))) || r1(t11, true);
              } else (e11 = cy(e11).createTextNode(r10))[eY] = t11, t11.stateNode = e11;
            }
            return ik(t11), null;
          case 31:
            if (n11 = t11.memoizedState, null === e11 || null !== e11.memoizedState) {
              if (r10 = r4(t11), null !== n11) {
                if (null === e11) {
                  if (!r10) throw Error(u(318));
                  if (!(e11 = null !== (e11 = t11.memoizedState) ? e11.dehydrated : null)) throw Error(u(557));
                  e11[eY] = t11;
                } else r8(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                ik(t11), e11 = false;
              } else n11 = r6(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = n11), e11 = true;
              if (!e11) {
                if (256 & t11.flags) return ao(t11), t11;
                return ao(t11), null;
              }
              if (0 != (128 & t11.flags)) throw Error(u(558));
            }
            return ik(t11), null;
          case 13:
            if (r10 = t11.memoizedState, null === e11 || null !== e11.memoizedState && null !== e11.memoizedState.dehydrated) {
              if (l10 = r4(t11), null !== r10 && null !== r10.dehydrated) {
                if (null === e11) {
                  if (!l10) throw Error(u(318));
                  if (!(l10 = null !== (l10 = t11.memoizedState) ? l10.dehydrated : null)) throw Error(u(317));
                  l10[eY] = t11;
                } else r8(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                ik(t11), l10 = false;
              } else l10 = r6(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = l10), l10 = true;
              if (!l10) {
                if (256 & t11.flags) return ao(t11), t11;
                return ao(t11), null;
              }
            }
            if (ao(t11), 0 != (128 & t11.flags)) return t11.lanes = n11, t11;
            return n11 = null !== r10, e11 = null !== e11 && null !== e11.memoizedState, n11 && (r10 = t11.child, l10 = null, null !== r10.alternate && null !== r10.alternate.memoizedState && null !== r10.alternate.memoizedState.cachePool && (l10 = r10.alternate.memoizedState.cachePool.pool), a10 = null, null !== r10.memoizedState && null !== r10.memoizedState.cachePool && (a10 = r10.memoizedState.cachePool.pool), a10 !== l10 && (r10.flags |= 2048)), n11 !== e11 && n11 && (t11.child.flags |= 8192), ib(t11, t11.updateQueue), ik(t11), null;
          case 4:
            return ei(), null === e11 && ce(t11.stateNode.containerInfo), t11.flags |= 67108864, ik(t11), null;
          case 10:
            return ln(t11.type), ik(t11), null;
          case 19:
            if (as(t11), null === (r10 = t11.memoizedState)) return ik(t11), null;
            if (l10 = 0 != (128 & t11.flags), null === (a10 = r10.rendering)) if (l10) iw(r10, false);
            else {
              if (0 !== uV || null !== e11 && 0 != (128 & e11.flags)) for (e11 = t11.child; null !== e11; ) {
                if (null !== (a10 = ac(e11))) {
                  for (t11.flags |= 128, iw(r10, false), t11.updateQueue = e11 = a10.updateQueue, ib(t11, e11), t11.subtreeFlags = 0, e11 = n11, n11 = t11.child; null !== n11; ) rP(n11, e11), n11 = n11.sibling;
                  return au(t11, 1 & ai.current | 2), rG && r$(t11, r10.treeForkCount), t11.child;
                }
                e11 = e11.sibling;
              }
              null !== r10.tail && eb() > uZ && (t11.flags |= 128, l10 = true, iw(r10, false), t11.lanes = 4194304);
            }
            else {
              if (!l10) if (null !== (e11 = ac(a10))) {
                if (t11.flags |= 128, l10 = true, t11.updateQueue = e11 = e11.updateQueue, ib(t11, e11), iw(r10, true), null === r10.tail && "collapsed" !== r10.tailMode && "visible" !== r10.tailMode && !a10.alternate && !rG) return ik(t11), null;
              } else 2 * eb() - r10.renderingStartTime > uZ && 536870912 !== n11 && (t11.flags |= 128, l10 = true, iw(r10, false), t11.lanes = 4194304);
              r10.isBackwards ? (a10.sibling = t11.child, t11.child = a10) : (null !== (e11 = r10.last) ? e11.sibling = a10 : t11.child = a10, r10.last = a10);
            }
            if (null !== r10.tail) {
              e11 = r10.tail;
              e: {
                for (n11 = e11; null !== n11; ) {
                  if (null !== n11.alternate) {
                    n11 = false;
                    break e;
                  }
                  n11 = n11.sibling;
                }
                n11 = true;
              }
              return r10.rendering = e11, r10.tail = e11.sibling, r10.renderingStartTime = eb(), e11.sibling = null, a10 = ai.current, a10 = l10 ? 1 & a10 | 2 : 1 & a10, "visible" === r10.tailMode || "collapsed" === r10.tailMode || !n11 || rG ? au(t11, a10) : (n11 = a10, et(ae, t11), et(ai, n11), null === at && (at = t11)), rG && r$(t11, r10.treeForkCount), e11;
            }
            return ik(t11), null;
          case 22:
          case 23:
            return ao(t11), l9(), r10 = null !== t11.memoizedState, null !== e11 ? null !== e11.memoizedState !== r10 && (t11.flags |= 8192) : r10 && (t11.flags |= 8192), r10 ? 0 != (536870912 & n11) && 0 == (128 & t11.flags) && (ik(t11), 6 & t11.subtreeFlags && (t11.flags |= 8192)) : ik(t11), null !== (n11 = t11.updateQueue) && ib(t11, n11.retryQueue), n11 = null, null !== e11 && null !== e11.memoizedState && null !== e11.memoizedState.cachePool && (n11 = e11.memoizedState.cachePool.pool), r10 = null, null !== t11.memoizedState && null !== t11.memoizedState.cachePool && (r10 = t11.memoizedState.cachePool.pool), r10 !== n11 && (t11.flags |= 2048), null !== e11 && ee(l_), null;
          case 24:
            return n11 = null, null !== e11 && (n11 = e11.memoizedState.cache), t11.memoizedState.cache !== n11 && (t11.flags |= 2048), ln(lm), ik(t11), null;
          case 25:
            return null;
          case 30:
            return t11.flags |= 33554432, ik(t11), null;
        }
        throw Error(u(156, t11.tag));
      })(t10.alternate, t10, uB);
      if (null !== n10) {
        uR = n10;
        return;
      }
      if (null !== (t10 = t10.sibling)) {
        uR = t10;
        return;
      }
      uR = t10 = e10;
    } while (null !== t10);
    0 === uV && (uV = 5);
  }
  function sx(e10, t10) {
    do {
      var n10 = (function(e11, t11) {
        switch (rq(t11), t11.tag) {
          case 1:
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 3:
            return ln(lm), ei(), 0 != (65536 & (e11 = t11.flags)) && 0 == (128 & e11) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 26:
          case 27:
          case 5:
            return es(t11), null;
          case 31:
            if (null !== t11.memoizedState) {
              if (ao(t11), null === t11.alternate) throw Error(u(340));
              r8();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 13:
            if (ao(t11), null !== (e11 = t11.memoizedState) && null !== e11.dehydrated) {
              if (null === t11.alternate) throw Error(u(340));
              r8();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 19:
            return as(t11), 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, null !== (e11 = t11.memoizedState) && (e11.rendering = null, e11.tail = null), t11.flags |= 4, t11) : null;
          case 4:
            return ei(), null;
          case 10:
            return ln(t11.type), null;
          case 22:
          case 23:
            return ao(t11), l9(), null !== e11 && ee(l_), 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 24:
            return ln(lm), null;
          default:
            return null;
        }
      })(e10.alternate, e10);
      if (null !== n10) {
        n10.flags &= 32767, uR = n10;
        return;
      }
      if (null !== (n10 = e10.return) && (n10.flags |= 32768, n10.subtreeFlags = 0, n10.deletions = null), !t10 && null !== (e10 = e10.sibling)) {
        uR = e10;
        return;
      }
      uR = e10 = n10;
    } while (null !== e10);
    uV = 6, uR = null;
  }
  function s_(e10, t10, n10, r10, l10, a10, o10, i10, s10, c10, f10, d2) {
    e10.cancelPendingCommit = null;
    do
      sL();
    while (0 !== u2);
    if (0 != (6 & uL)) throw Error(u(327));
    if (null !== t10) {
      if (t10 === e10.current) throw Error(u(177));
      e10 === uM && (uR = uM = null, uI = 0), u4 = t10, u3 = e10, u8 = n10, u5 = l10, u7 = r10, (function(e11, t11, n11, r11, l11, a11, o11) {
        var i11, u10 = t11.lanes | t11.childLanes;
        if (u6 = u10, !(function(e12, t12, n12, r12, l12, a12) {
          var o12 = e12.pendingLanes;
          e12.pendingLanes = n12, e12.suspendedLanes = 0, e12.pingedLanes = 0, e12.warmLanes = 0, e12.expiredLanes &= n12, e12.entangledLanes &= n12, e12.errorRecoveryDisabledLanes &= n12, e12.shellSuspendCounter = 0;
          var i12 = e12.entanglements, u11 = e12.expirationTimes, s11 = e12.hiddenUpdates;
          for (n12 = o12 & ~n12; 0 < n12; ) {
            var c11 = 31 - eC(n12), f11 = 1 << c11;
            i12[c11] = 0, u11[c11] = -1;
            var d3 = s11[c11];
            if (null !== d3) for (s11[c11] = null, c11 = 0; c11 < d3.length; c11++) {
              var p2 = d3[c11];
              null !== p2 && (p2.lane &= -536870913);
            }
            n12 &= ~f11;
          }
          0 !== r12 && eB(e12, r12, 0), 0 !== a12 && 0 === l12 && 0 !== e12.tag && (e12.suspendedLanes |= a12 & ~(o12 & ~t12));
        })(e11, n11, u10 |= rh, r11, l11, a11), se = null, (335544064 & n11) === n11 ? (i11 = e11.transitionTypes, e11.transitionTypes = null, st = i11, r11 = 10262) : (st = null, r11 = 10256), 0 != (t11.subtreeFlags & r11) || 0 != (t11.flags & r11) ? (e11.callbackNode = null, e11.callbackPriority = 0, eh(eE, function() {
          return sM(), null;
        })) : (e11.callbackNode = null, e11.callbackPriority = 0), iU = false, r11 = 0 != (13878 & t11.flags), 0 != (13878 & t11.subtreeFlags) || r11) {
          r11 = K.T, K.T = null, l11 = Y.p, Y.p = 2, a11 = uL, uL |= 4;
          try {
            !(function(e12, t12, n12) {
              if (e12 = e12.containerInfo, cg = f$, nY(e12 = nK(e12))) {
                if ("selectionStart" in e12) var r12 = { start: e12.selectionStart, end: e12.selectionEnd };
                else e: {
                  var l12 = (r12 = (r12 = e12.ownerDocument) && r12.defaultView || window).getSelection && r12.getSelection();
                  if (l12 && 0 !== l12.rangeCount) {
                    r12 = l12.anchorNode;
                    var a12, o12 = l12.anchorOffset, i12 = l12.focusNode;
                    l12 = l12.focusOffset;
                    try {
                      r12.nodeType, i12.nodeType;
                    } catch (e13) {
                      r12 = null;
                      break e;
                    }
                    var u11 = 0, s11 = -1, c11 = -1, f11 = 0, d3 = 0, p2 = e12, m2 = null;
                    t: for (; ; ) {
                      for (; p2 !== r12 || 0 !== o12 && 3 !== p2.nodeType || (s11 = u11 + o12), p2 !== i12 || 0 !== l12 && 3 !== p2.nodeType || (c11 = u11 + l12), 3 === p2.nodeType && (u11 += p2.nodeValue.length), null !== (a12 = p2.firstChild); ) m2 = p2, p2 = a12;
                      for (; ; ) {
                        if (p2 === e12) break t;
                        if (m2 === r12 && ++f11 === o12 && (s11 = u11), m2 === i12 && ++d3 === l12 && (c11 = u11), null !== (a12 = p2.nextSibling)) break;
                        m2 = (p2 = m2).parentNode;
                      }
                      p2 = a12;
                    }
                    r12 = -1 === s11 || -1 === c11 ? null : { start: s11, end: c11 };
                  } else r12 = null;
                }
                r12 = r12 || { start: 0, end: 0 };
              } else r12 = null;
              for (cv = { focusedElem: e12, selectionRange: r12 }, f$ = false, n12 = (335544064 & n12) === n12, i6 = t12, t12 = n12 ? 9270 : 1024; null !== i6; ) {
                if (e12 = i6, n12 && null !== (r12 = e12.deletions)) for (o12 = 0; o12 < r12.length; o12++) n12 && iG(r12[o12]);
                if (null === e12.alternate && 0 != (2 & e12.flags)) n12 && iV(e12), ut(n12);
                else {
                  if (22 === e12.tag) {
                    if (r12 = e12.alternate, null !== e12.memoizedState) {
                      null !== r12 && null === r12.memoizedState && n12 && iG(r12), ut(n12);
                      continue;
                    } else if (null !== r12 && null !== r12.memoizedState) {
                      n12 && iV(e12), ut(n12);
                      continue;
                    }
                  }
                  r12 = e12.child, 0 != (e12.subtreeFlags & t12) && null !== r12 ? (r12.return = e12, i6 = r12) : (n12 && (function e13(t13) {
                    for (t13 = t13.child; null !== t13; ) {
                      if (30 === t13.tag) {
                        var n13 = t13.memoizedProps, r13 = rs(n13, t13.stateNode);
                        n13 = rf(n13.default, n13.update), t13.flags &= -5, "none" !== n13 && iW(t13, r13, n13, t13.memoizedState = [], false);
                      } else 0 != (33554432 & t13.subtreeFlags) && e13(t13);
                      t13 = t13.sibling;
                    }
                  })(e12), ut(n12));
                }
              }
              iB = null;
            })(e11, t11, n11);
          } finally {
            uL = a11, Y.p = l11, K.T = r11;
          }
        }
        u2 = 1, iU ? u9 = (function(e12, t12, n12, r12, l12, a12, o12, i12, u11) {
          var s11 = 9 === t12.nodeType ? t12 : t12.ownerDocument;
          try {
            var c11 = s11.startViewTransition({ update: function() {
              var t13 = s11.defaultView, n13 = t13.navigation && t13.navigation.transition, o13 = s11.fonts.status;
              r12();
              var i13 = [];
              if ("loaded" === o13 && (s11.documentElement.clientHeight, "loading" === s11.fonts.status && i13.push(s11.fonts.ready)), o13 = i13.length, null !== e12) for (var u12 = e12.suspenseyImages, c12 = 0, f12 = 0; f12 < u12.length; f12++) {
                var d3 = u12[f12];
                if (!d3.complete) {
                  var p2 = d3.getBoundingClientRect();
                  if (0 < p2.bottom && 0 < p2.right && p2.top < t13.innerHeight && p2.left < t13.innerWidth) {
                    if ((c12 += fP(d3)) > fT) {
                      i13.length = o13;
                      break;
                    }
                    d3 = new Promise(cA.bind(d3)), i13.push(d3);
                  }
                }
              }
              return 0 < i13.length ? (t13 = Promise.race([Promise.all(i13), new Promise(function(e13) {
                return setTimeout(e13, 500);
              })]).then(l12, l12), (n13 ? Promise.allSettled([n13.finished, t13]) : t13).then(a12, a12)) : (l12(), n13) ? n13.finished.then(a12, a12) : void a12();
            }, types: n12 });
            s11.__reactViewTransition = c11;
            var f11 = [];
            return c11.ready.then(function() {
              for (var e13 = s11.documentElement.getAnimations({ subtree: true }), t13 = 0; t13 < e13.length; t13++) {
                var n13 = e13[t13], r13 = n13.effect, l13 = r13.pseudoElement;
                if (null != l13 && l13.startsWith("::view-transition")) {
                  f11.push(n13), n13 = r13.getKeyframes();
                  for (var a13 = l13 = void 0, i13 = true, u12 = 0; u12 < n13.length; u12++) {
                    var c12 = n13[u12], d3 = c12.width;
                    if (void 0 === l13) l13 = d3;
                    else if (l13 !== d3) {
                      i13 = false;
                      break;
                    }
                    if (d3 = c12.height, void 0 === a13) a13 = d3;
                    else if (a13 !== d3) {
                      i13 = false;
                      break;
                    }
                    delete c12.width, delete c12.height, "none" === c12.transform && delete c12.transform;
                  }
                  i13 && void 0 !== l13 && void 0 !== a13 && (r13.setKeyframes(n13), (i13 = getComputedStyle(r13.target, r13.pseudoElement)).width !== l13 || i13.height !== a13) && ((i13 = n13[0]).width = l13, i13.height = a13, (i13 = n13[n13.length - 1]).width = l13, i13.height = a13, r13.setKeyframes(n13));
                }
              }
              o12();
            }, function(e13) {
              s11.__reactViewTransition === c11 && (s11.__reactViewTransition = null);
              try {
                "object" == typeof e13 && null !== e13 && "InvalidStateError" === e13.name && ("View transition was skipped because document visibility state is hidden." === e13.message || "Skipping view transition because document visibility state has become hidden." === e13.message || "Skipping view transition because viewport size changed." === e13.message || "Transition was aborted because of invalid state" === e13.message) && (e13 = null), null !== e13 && u11(e13);
              } finally {
                r12(), l12(), o12();
              }
            }), c11.finished.finally(function() {
              for (var e13 = 0; e13 < f11.length; e13++) f11[e13].cancel();
              s11.__reactViewTransition === c11 && (s11.__reactViewTransition = null), i12();
            }), c11;
          } catch (e13) {
            return r12(), l12(), o12(), null;
          }
        })(o11, e11.containerInfo, st, sC, sT, sP, sz, sM, sN) : (sC(), sT(), sz());
      })(e10, t10, n10, o10, i10, s10, d2);
    }
  }
  function sN(e10) {
    0 !== u2 && (0, u3.onRecoverableError)(e10, { componentStack: null });
  }
  function sP() {
    3 === u2 && (u2 = 0, ug(u4, u3), u2 = 4);
  }
  function sC() {
    if (1 === u2) {
      u2 = 0;
      var e10 = u3, t10 = u4, n10 = u8, r10 = 0 != (13878 & t10.flags);
      if (0 != (13878 & t10.subtreeFlags) || r10) {
        r10 = K.T, K.T = null;
        var l10 = Y.p;
        Y.p = 2;
        var a10 = uL;
        uL |= 4;
        try {
          i7 = i9 = false, up(t10, e10, n10), n10 = cv;
          var o10 = nK(e10.containerInfo), i10 = n10.focusedElem, u10 = n10.selectionRange;
          if (o10 !== i10 && i10 && i10.ownerDocument && (function e11(t11, n11) {
            return !!t11 && !!n11 && (t11 === n11 || (!t11 || 3 !== t11.nodeType) && (n11 && 3 === n11.nodeType ? e11(t11, n11.parentNode) : "contains" in t11 ? t11.contains(n11) : !!t11.compareDocumentPosition && !!(16 & t11.compareDocumentPosition(n11))));
          })(i10.ownerDocument.documentElement, i10)) {
            if (null !== u10 && nY(i10)) {
              var s10 = u10.start, c10 = u10.end;
              if (void 0 === c10 && (c10 = s10), "selectionStart" in i10) i10.selectionStart = s10, i10.selectionEnd = Math.min(c10, i10.value.length);
              else {
                var f10 = i10.ownerDocument || document, d2 = f10 && f10.defaultView || window;
                if (d2.getSelection) {
                  var p2 = d2.getSelection(), m2 = i10.textContent.length, h2 = Math.min(u10.start, m2), g2 = void 0 === u10.end ? h2 : Math.min(u10.end, m2);
                  !p2.extend && h2 > g2 && (o10 = g2, g2 = h2, h2 = o10);
                  var v2 = nq(i10, h2), y2 = nq(i10, g2);
                  if (v2 && y2 && (1 !== p2.rangeCount || p2.anchorNode !== v2.node || p2.anchorOffset !== v2.offset || p2.focusNode !== y2.node || p2.focusOffset !== y2.offset)) {
                    var b2 = f10.createRange();
                    b2.setStart(v2.node, v2.offset), p2.removeAllRanges(), h2 > g2 ? (p2.addRange(b2), p2.extend(y2.node, y2.offset)) : (b2.setEnd(y2.node, y2.offset), p2.addRange(b2));
                  }
                }
              }
            }
            for (f10 = [], p2 = i10; p2 = p2.parentNode; ) 1 === p2.nodeType && f10.push({ element: p2, left: p2.scrollLeft, top: p2.scrollTop });
            for ("function" == typeof i10.focus && i10.focus(), i10 = 0; i10 < f10.length; i10++) {
              var w2 = f10[i10];
              w2.element.scrollLeft = w2.left, w2.element.scrollTop = w2.top;
            }
          }
          f$ = !!cg, cv = cg = null;
        } finally {
          uL = a10, Y.p = l10, K.T = r10;
        }
      }
      e10.current = t10, u2 = 2;
    }
  }
  function sT() {
    if (2 === u2) {
      u2 = 0;
      var e10 = u3, t10 = u4, n10 = 0 != (8772 & t10.flags);
      if (0 != (8772 & t10.subtreeFlags) || n10) {
        n10 = K.T, K.T = null;
        var r10 = Y.p;
        Y.p = 2;
        var l10 = uL;
        uL |= 4;
        try {
          un(e10, t10.alternate, t10);
        } finally {
          uL = l10, Y.p = r10, K.T = n10;
        }
      }
      u2 = 3;
    }
  }
  function sz() {
    if (4 === u2 || 3 === u2) {
      u2 = 0;
      var e10 = u9;
      u9 = null, ey();
      var t10 = u3, n10 = u4, r10 = u8, l10 = u7, a10 = (335544064 & r10) === r10 ? 10262 : 10256;
      if (0 != (n10.subtreeFlags & a10) || 0 != (n10.flags & a10) ? u2 = 5 : (u2 = 0, u4 = u3 = null, sO(t10, t10.pendingLanes)), 0 === (a10 = t10.pendingLanes) && (u1 = null), eQ(r10), n10 = n10.stateNode, eP && "function" == typeof eP.onCommitFiberRoot) try {
        eP.onCommitFiberRoot(eN, n10, void 0, 128 == (128 & n10.current.flags));
      } catch (e11) {
      }
      if (null !== l10) {
        n10 = K.T, a10 = Y.p, Y.p = 2, K.T = null;
        try {
          for (var o10 = t10.onRecoverableError, i10 = 0; i10 < l10.length; i10++) {
            var u10 = l10[i10];
            o10(u10.value, { componentStack: u10.stack });
          }
        } finally {
          K.T = n10, Y.p = a10;
        }
      }
      if (l10 = se, o10 = st, st = null, null !== l10 && (se = null, null === o10 && (o10 = []), null !== e10)) for (u10 = 0; u10 < l10.length; u10++) void 0 !== (n10 = (0, l10[u10])(o10)) && e10.finished.finally(n10);
      0 != (3 & u8) && sL(), sq(t10), a10 = t10.pendingLanes, 0 != (261930 & r10) && 0 != (42 & a10) ? t10 === sr ? sn++ : (sn = 0, sr = t10) : (sn = 0, sr = null), sK(0, false);
    }
  }
  function sO(e10, t10) {
    0 == (e10.pooledCacheLanes &= t10) && null != (t10 = e10.pooledCache) && (e10.pooledCache = null, lg(t10));
  }
  function sL() {
    return null !== u9 && (u9.skipTransition(), u9 = null), sC(), sT(), sz(), sM();
  }
  function sM() {
    if (5 !== u2) return false;
    var e10 = u3, t10 = u6;
    u6 = 0;
    var n10 = eQ(u8), r10 = K.T, l10 = Y.p;
    try {
      Y.p = 32 > n10 ? 32 : n10, K.T = null, n10 = u5, u5 = null;
      var a10 = u3, o10 = u8;
      if (u2 = 0, u4 = u3 = null, u8 = 0, 0 != (6 & uL)) throw Error(u(331));
      var i10 = uL;
      if (uL |= 4, uC(a10.current), uk(a10, a10.current, o10, n10), uL = i10, sK(0, false), eP && "function" == typeof eP.onPostCommitFiberRoot) try {
        eP.onPostCommitFiberRoot(eN, a10);
      } catch (e11) {
      }
      return true;
    } finally {
      Y.p = l10, K.T = r10, sO(e10, t10);
    }
  }
  function sR(e10, t10, n10) {
    t10 = rR(n10, t10), t10 = oH(e10.stateNode, t10, 2), null !== (e10 = lG(e10, t10, 2)) && (eU(e10, 2), sq(e10));
  }
  function sI(e10, t10, n10) {
    if (3 === e10.tag) sR(e10, e10, n10);
    else for (; null !== t10; ) {
      if (3 === t10.tag) {
        sR(t10, e10, n10);
        break;
      }
      if (1 === t10.tag) {
        var r10 = t10.stateNode;
        if ("function" == typeof t10.type.getDerivedStateFromError || "function" == typeof r10.componentDidCatch && (null === u1 || !u1.has(r10))) {
          e10 = rR(n10, e10), null !== (r10 = lG(t10, n10 = o$(2), 2)) && (oQ(n10, r10, t10, e10), eU(r10, 2), sq(r10));
          break;
        }
      }
      t10 = t10.return;
    }
  }
  function sF(e10, t10, n10) {
    var r10 = e10.pingCache;
    if (null === r10) {
      r10 = e10.pingCache = new uO();
      var l10 = /* @__PURE__ */ new Set();
      r10.set(t10, l10);
    } else void 0 === (l10 = r10.get(t10)) && (l10 = /* @__PURE__ */ new Set(), r10.set(t10, l10));
    l10.has(n10) || (uU = true, l10.add(n10), e10 = sD.bind(null, e10, t10, n10), t10.then(e10, e10));
  }
  function sD(e10, t10, n10) {
    var r10 = e10.pingCache;
    null !== r10 && r10.delete(t10), e10.pingedLanes |= e10.suspendedLanes & n10, e10.warmLanes &= ~n10, uM === e10 && (uI & n10) === n10 && ((4 === uV || 3 === uV && (62914560 & uI) === uI && 300 > eb() - uG) && 0 == (2 & uL) ? sp(e10, 0) : uQ |= n10, uq === uI && (uq = 0)), sq(e10);
  }
  function sA(e10, t10) {
    0 === t10 && (t10 = eA()), null !== (e10 = rb(e10, t10)) && (eU(e10, t10), sq(e10));
  }
  function sj(e10) {
    var t10 = e10.memoizedState, n10 = 0;
    null !== t10 && (n10 = t10.retryLane), sA(e10, n10);
  }
  function sU(e10, t10) {
    var n10 = 0;
    switch (e10.tag) {
      case 31:
      case 13:
        var r10 = e10.stateNode, l10 = e10.memoizedState;
        null !== l10 && (n10 = l10.retryLane);
        break;
      case 19:
        r10 = e10.stateNode;
        break;
      case 22:
        r10 = e10.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    null !== r10 && r10.delete(t10), sA(e10, n10);
  }
  var sB = null, sV = null, sH = false, s$ = false, sQ = false, sW = 0;
  function sq(e10) {
    e10 !== sV && null === e10.next && (null === sV ? sB = sV = e10 : sV = sV.next = e10), s$ = true, sH || (sH = true, cC(function() {
      0 != (6 & uL) ? eh(ek, sY) : sX();
    }));
  }
  function sK(e10, t10) {
    if (!sQ && s$) {
      sQ = true;
      do
        for (var n10 = false, r10 = sB; null !== r10; ) {
          if (!t10) if (0 !== e10) {
            var l10 = r10.pendingLanes;
            if (0 === l10) var a10 = 0;
            else {
              var o10 = r10.suspendedLanes, i10 = r10.pingedLanes;
              a10 = 201326741 & (a10 = (1 << 31 - eC(42 | e10) + 1) - 1 & (l10 & ~(o10 & ~i10))) ? 201326741 & a10 | 1 : a10 ? 2 | a10 : 0;
            }
            0 !== a10 && (n10 = true, sZ(r10, a10));
          } else a10 = uI, 0 == (3 & (a10 = eI(r10, r10 === uM ? a10 : 0, null !== r10.cancelPendingCommit || -1 !== r10.timeoutHandle))) || eF(r10, a10) || (n10 = true, sZ(r10, a10));
          r10 = r10.next;
        }
      while (n10);
      sQ = false;
    }
  }
  function sY() {
    sX();
  }
  function sX() {
    s$ = sH = false;
    var e10, t10 = 0;
    0 === sW || ((e10 = window.event) && "popstate" === e10.type ? e10 === cE || (cE = e10, 0) : (cE = null, 1)) || (t10 = sW);
    for (var n10 = eb(), r10 = null, l10 = sB; null !== l10; ) {
      var a10 = l10.next, o10 = sG(l10, n10);
      0 === o10 ? (l10.next = null, null === r10 ? sB = a10 : r10.next = a10, null === a10 && (sV = r10)) : (r10 = l10, (0 !== t10 || 0 != (3 & o10)) && (s$ = true)), l10 = a10;
    }
    0 !== u2 && 5 !== u2 || sK(t10, false), 0 !== sW && (sW = 0);
  }
  function sG(e10, t10) {
    for (var n10 = e10.suspendedLanes, r10 = e10.pingedLanes, l10 = e10.expirationTimes, a10 = -62914561 & e10.pendingLanes; 0 < a10; ) {
      var o10 = 31 - eC(a10), i10 = 1 << o10, u10 = l10[o10];
      -1 === u10 ? (0 == (i10 & n10) || 0 != (i10 & r10)) && (l10[o10] = (function(e11, t11) {
        switch (e11) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return t11 + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t11 + 5e3;
          default:
            return -1;
        }
      })(i10, t10)) : u10 <= t10 && (e10.expiredLanes |= i10), a10 &= ~i10;
    }
    if (t10 = uM, n10 = uI, n10 = eI(e10, e10 === t10 ? n10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle), r10 = e10.callbackNode, 0 === n10 || e10 === t10 && (2 === uF || 9 === uF) || null !== e10.cancelPendingCommit) return null !== r10 && null !== r10 && eg(r10), e10.callbackNode = null, e10.callbackPriority = 0;
    if (0 == (3 & n10) || eF(e10, n10)) {
      if ((t10 = n10 & -n10) === e10.callbackPriority) return t10;
      switch (null !== r10 && eg(r10), eQ(n10)) {
        case 2:
        case 8:
          n10 = eS;
          break;
        case 32:
        default:
          n10 = eE;
          break;
        case 268435456:
          n10 = e_;
      }
      return n10 = eh(n10, r10 = sJ.bind(null, e10)), e10.callbackPriority = t10, e10.callbackNode = n10, t10;
    }
    return null !== r10 && null !== r10 && eg(r10), e10.callbackPriority = 2, e10.callbackNode = null, 2;
  }
  function sJ(e10, t10) {
    if (0 !== u2 && 5 !== u2) return e10.callbackNode = null, e10.callbackPriority = 0, null;
    var n10 = e10.callbackNode;
    if (sL() && e10.callbackNode !== n10) return null;
    var r10 = uI;
    return 0 === (r10 = eI(e10, e10 === uM ? r10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle)) ? null : (su(e10, r10, t10), sG(e10, eb()), null != e10.callbackNode && e10.callbackNode === n10 ? sJ.bind(null, e10) : null);
  }
  function sZ(e10, t10) {
    if (sL()) return null;
    su(e10, t10, true);
  }
  function s0() {
    if (0 === sW) {
      var e10 = lk;
      0 === e10 && (e10 = eO, 0 == (261888 & (eO <<= 1)) && (eO = 256)), sW = e10;
    }
    return sW;
  }
  function s1(e10) {
    return null == e10 || "symbol" == typeof e10 || "boolean" == typeof e10 ? null : "function" == typeof e10 ? e10 : tL(e10);
  }
  for (var s2 = 0; s2 < ro.length; s2++) {
    var s3 = ro[s2];
    ri(s3.toLowerCase(), "on" + (s3[0].toUpperCase() + s3.slice(1)));
  }
  ri(n5, "onAnimationCancel"), ri(n7, "onAnimationEnd"), ri(n9, "onAnimationIteration"), ri(re, "onAnimationStart"), ri("dblclick", "onDoubleClick"), ri("focusin", "onFocus"), ri("focusout", "onBlur"), ri(rt, "onTransitionRun"), ri(rn, "onTransitionStart"), ri(rr, "onTransitionCancel"), ri(rl, "onTransitionEnd"), tl("onMouseEnter", ["mouseout", "mouseover"]), tl("onMouseLeave", ["mouseout", "mouseover"]), tl("onPointerEnter", ["pointerout", "pointerover"]), tl("onPointerLeave", ["pointerout", "pointerover"]), tr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), tr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), tr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), tr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), tr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), tr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var s4 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), s8 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(s4));
  function s6(e10, t10) {
    t10 = 0 != (4 & t10);
    for (var n10 = 0; n10 < e10.length; n10++) {
      var r10 = e10[n10], l10 = r10.event;
      r10 = r10.listeners;
      e: {
        var a10 = void 0;
        if (t10) for (var o10 = r10.length - 1; 0 <= o10; o10--) {
          var i10 = r10[o10], u10 = i10.instance, s10 = i10.currentTarget;
          if (i10 = i10.listener, u10 !== a10 && l10.isPropagationStopped()) break e;
          a10 = i10, l10.currentTarget = s10;
          try {
            a10(l10);
          } catch (e11) {
            rd(e11);
          }
          l10.currentTarget = null, a10 = u10;
        }
        else for (o10 = 0; o10 < r10.length; o10++) {
          if (u10 = (i10 = r10[o10]).instance, s10 = i10.currentTarget, i10 = i10.listener, u10 !== a10 && l10.isPropagationStopped()) break e;
          a10 = i10, l10.currentTarget = s10;
          try {
            a10(l10);
          } catch (e11) {
            rd(e11);
          }
          l10.currentTarget = null, a10 = u10;
        }
      }
    }
  }
  function s5(e10, t10) {
    var n10 = t10[eJ];
    void 0 === n10 && (n10 = t10[eJ] = /* @__PURE__ */ new Set());
    var r10 = e10 + "__bubble";
    n10.has(r10) || (ct(t10, e10, 2, false), n10.add(r10));
  }
  function s7(e10, t10, n10) {
    var r10 = 0;
    t10 && (r10 |= 4), ct(n10, e10, r10, t10);
  }
  var s9 = "_reactListening" + Math.random().toString(36).slice(2);
  function ce(e10) {
    if (!e10[s9]) {
      e10[s9] = true, tt.forEach(function(t11) {
        "selectionchange" !== t11 && (s8.has(t11) || s7(t11, false, e10), s7(t11, true, e10));
      });
      var t10 = 9 === e10.nodeType ? e10 : e10.ownerDocument;
      null === t10 || t10[s9] || (t10[s9] = true, s7("selectionchange", false, t10));
    }
  }
  function ct(e10, t10, n10, r10) {
    switch (fG(t10)) {
      case 2:
        var l10 = fQ;
        break;
      case 8:
        l10 = fW;
        break;
      default:
        l10 = fq;
    }
    n10 = l10.bind(null, t10, n10, e10), l10 = void 0, tH && ("touchstart" === t10 || "touchmove" === t10 || "wheel" === t10) && (l10 = true), r10 ? void 0 !== l10 ? e10.addEventListener(t10, n10, { capture: true, passive: l10 }) : e10.addEventListener(t10, n10, true) : void 0 !== l10 ? e10.addEventListener(t10, n10, { passive: l10 }) : e10.addEventListener(t10, n10, false);
  }
  function cn(e10, t10, n10, r10, l10) {
    var a10 = r10;
    if (0 == (1 & t10) && 0 == (2 & t10) && null !== r10) e: for (; ; ) {
      if (null === r10) return;
      var o10 = r10.tag;
      if (3 === o10 || 4 === o10) {
        var i10 = r10.stateNode.containerInfo;
        if (i10 === l10) break;
        if (4 === o10) for (o10 = r10.return; null !== o10; ) {
          var u10 = o10.tag;
          if ((3 === u10 || 4 === u10) && o10.stateNode.containerInfo === l10) return;
          o10 = o10.return;
        }
        for (; null !== i10; ) {
          if (null === (o10 = e8(i10))) return;
          if (5 === (u10 = o10.tag) || 6 === u10 || 26 === u10 || 27 === u10) {
            r10 = a10 = o10;
            continue e;
          }
          i10 = i10.parentNode;
        }
      }
      r10 = r10.return;
    }
    tU(function() {
      var r11 = a10, l11 = tI(n10), o11 = [];
      e: {
        var i11 = ra.get(e10);
        if (void 0 !== i11) {
          var u11 = t8, s10 = e10;
          switch (e10) {
            case "keypress":
              if (0 === tY(n10)) break e;
            case "keydown":
            case "keyup":
              u11 = nc;
              break;
            case "focusin":
              s10 = "focus", u11 = nt;
              break;
            case "focusout":
              s10 = "blur", u11 = nt;
              break;
            case "beforeblur":
            case "afterblur":
              u11 = nt;
              break;
            case "click":
              if (2 === n10.button) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              u11 = t9;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              u11 = ne;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              u11 = np;
              break;
            case n5:
            case n7:
            case n9:
            case re:
              u11 = nn;
              break;
            case rl:
              u11 = nm;
              break;
            case "scroll":
            case "scrollend":
              u11 = t5;
              break;
            case "wheel":
              u11 = nh;
              break;
            case "copy":
            case "cut":
            case "paste":
              u11 = nr;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              u11 = nf;
              break;
            case "submit":
              u11 = nd;
              break;
            case "toggle":
            case "beforetoggle":
              u11 = ng;
          }
          var f10 = 0 != (4 & t10), d2 = !f10 && ("scroll" === e10 || "scrollend" === e10 || "toggle" === e10 || "beforetoggle" === e10), p2 = f10 ? null !== i11 ? i11 + "Capture" : null : i11;
          f10 = [];
          for (var m2, h2 = r11; null !== h2; ) {
            var g2 = h2;
            if (m2 = g2.stateNode, 5 !== (g2 = g2.tag) && 26 !== g2 && 27 !== g2 || null === m2 || null === p2 || null != (g2 = tB(h2, p2)) && f10.push(cr(h2, g2, m2)), d2) break;
            h2 = h2.return;
          }
          0 < f10.length && (i11 = new u11(i11, s10, null, n10, l11), o11.push({ event: i11, listeners: f10 }));
        }
      }
      if (0 == (7 & t10)) {
        u11 = "mouseover" === e10 || "pointerover" === e10, i11 = "mouseout" === e10 || "pointerout" === e10, !(u11 && n10 !== tR && (s10 = n10.relatedTarget || n10.fromElement) && (e8(s10) || s10[eG])) && (i11 || u11) && (s10 = l11.window === l11 ? l11 : (u11 = l11.ownerDocument) ? u11.defaultView || u11.parentWindow : window, i11 ? (u11 = n10.relatedTarget || n10.toElement, i11 = r11, null !== (u11 = u11 ? e8(u11) : null) && (d2 = c(u11), f10 = u11.tag, u11 !== d2 || 5 !== f10 && 27 !== f10 && 6 !== f10) && (u11 = null)) : (i11 = null, u11 = r11), i11 !== u11 && (f10 = t9, g2 = "onMouseLeave", p2 = "onMouseEnter", h2 = "mouse", ("pointerout" === e10 || "pointerover" === e10) && (f10 = nf, g2 = "onPointerLeave", p2 = "onPointerEnter", h2 = "pointer"), d2 = null == i11 ? s10 : e5(i11), m2 = null == u11 ? s10 : e5(u11), (s10 = new f10(g2, h2 + "leave", i11, n10, l11)).target = d2, s10.relatedTarget = m2, g2 = null, e8(l11) === r11 && ((f10 = new f10(p2, h2 + "enter", u11, n10, l11)).target = m2, f10.relatedTarget = d2, g2 = f10), d2 = g2, f10 = i11 && u11 ? x(i11, u11, ca) : null, null !== i11 && co(o11, s10, i11, f10, false), null !== u11 && null !== d2 && co(o11, d2, u11, f10, true)));
        e: {
          if ("select" === (u11 = (i11 = r11 ? e5(r11) : window).nodeName && i11.nodeName.toLowerCase()) || "input" === u11 && "file" === i11.type) var v2, y2 = nM;
          else if (nP(i11)) if (nR) y2 = nV;
          else {
            y2 = nU;
            var b2 = nj;
          }
          else (u11 = i11.nodeName) && "input" === u11.toLowerCase() && ("checkbox" === i11.type || "radio" === i11.type) ? y2 = nB : r11 && tT(r11.elementType) && (y2 = nM);
          if (y2 && (y2 = y2(e10, r11))) {
            nC(o11, y2, n10, l11);
            break e;
          }
          b2 && b2(e10, i11, r11);
        }
        switch (b2 = r11 ? e5(r11) : window, e10) {
          case "focusin":
            (nP(b2) || "true" === b2.contentEditable) && (nG = b2, nJ = r11, nZ = null);
            break;
          case "focusout":
            nZ = nJ = nG = null;
            break;
          case "mousedown":
            n0 = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            n0 = false, n1(o11, n10, l11);
            break;
          case "selectionchange":
            if (nX) break;
          case "keydown":
          case "keyup":
            n1(o11, n10, l11);
        }
        if (ny) t: {
          switch (e10) {
            case "compositionstart":
              var w2 = "onCompositionStart";
              break t;
            case "compositionend":
              w2 = "onCompositionEnd";
              break t;
            case "compositionupdate":
              w2 = "onCompositionUpdate";
              break t;
          }
          w2 = void 0;
        }
        else n_ ? nE(e10, n10) && (w2 = "onCompositionEnd") : "keydown" === e10 && 229 === n10.keyCode && (w2 = "onCompositionStart");
        w2 && (nk && "ko" !== n10.locale && (n_ || "onCompositionStart" !== w2 ? "onCompositionEnd" === w2 && n_ && (v2 = tK()) : (tW = "value" in (tQ = l11) ? tQ.value : tQ.textContent, n_ = true)), 0 < (b2 = cl(r11, w2)).length && (w2 = new nl(w2, e10, null, n10, l11), o11.push({ event: w2, listeners: b2 }), v2 ? w2.data = v2 : null !== (v2 = nx(n10)) && (w2.data = v2))), (v2 = nw ? (function(e11, t11) {
          switch (e11) {
            case "compositionend":
              return nx(t11);
            case "keypress":
              if (32 !== t11.which) return null;
              return nS = true, " ";
            case "textInput":
              return " " === (e11 = t11.data) && nS ? null : e11;
            default:
              return null;
          }
        })(e10, n10) : (function(e11, t11) {
          if (n_) return "compositionend" === e11 || !ny && nE(e11, t11) ? (e11 = tK(), tq = tW = tQ = null, n_ = false, e11) : null;
          switch (e11) {
            case "paste":
            default:
              return null;
            case "keypress":
              if (!(t11.ctrlKey || t11.altKey || t11.metaKey) || t11.ctrlKey && t11.altKey) {
                if (t11.char && 1 < t11.char.length) return t11.char;
                if (t11.which) return String.fromCharCode(t11.which);
              }
              return null;
            case "compositionend":
              return nk && "ko" !== t11.locale ? null : t11.data;
          }
        })(e10, n10)) && 0 < (w2 = cl(r11, "onBeforeInput")).length && (b2 = new nl("onBeforeInput", "beforeinput", null, n10, l11), o11.push({ event: b2, listeners: w2 }), b2.data = v2);
        var k2 = e10;
        if ("submit" === k2 && r11 && r11.stateNode === l11) {
          var S2 = s1((l11[eX] || null).action), E2 = n10.submitter;
          E2 && null !== (k2 = (k2 = E2[eX] || null) ? s1(k2.formAction) : E2.getAttribute("formAction")) && (S2 = k2, E2 = null);
          var _2 = new t8("action", "action", null, n10, l11);
          o11.push({ event: _2, listeners: [{ instance: null, listener: function() {
            if (n10.defaultPrevented) {
              if (0 !== sW) {
                var e11 = new FormData(l11, E2);
                oh(r11, { pending: true, data: e11, method: l11.method, action: S2 }, null, e11);
              }
            } else "function" == typeof S2 && (_2.preventDefault(), oh(r11, { pending: true, data: e11 = new FormData(l11, E2), method: l11.method, action: S2 }, S2, e11));
          }, currentTarget: l11 }] });
        }
      }
      s6(o11, t10);
    });
  }
  function cr(e10, t10, n10) {
    return { instance: e10, listener: t10, currentTarget: n10 };
  }
  function cl(e10, t10) {
    for (var n10 = t10 + "Capture", r10 = []; null !== e10; ) {
      var l10 = e10, a10 = l10.stateNode;
      if (5 !== (l10 = l10.tag) && 26 !== l10 && 27 !== l10 || null === a10 || (null != (l10 = tB(e10, n10)) && r10.unshift(cr(e10, l10, a10)), null != (l10 = tB(e10, t10)) && r10.push(cr(e10, l10, a10))), 3 === e10.tag) return r10;
      e10 = e10.return;
    }
    return [];
  }
  function ca(e10) {
    if (null === e10) return null;
    do
      e10 = e10.return;
    while (e10 && 5 !== e10.tag && 27 !== e10.tag);
    return e10 || null;
  }
  function co(e10, t10, n10, r10, l10) {
    for (var a10 = t10._reactName, o10 = []; null !== n10 && n10 !== r10; ) {
      var i10 = n10, u10 = i10.alternate, s10 = i10.stateNode;
      if (i10 = i10.tag, null !== u10 && u10 === r10) break;
      5 !== i10 && 26 !== i10 && 27 !== i10 || null === s10 || (u10 = s10, l10 ? null != (s10 = tB(n10, a10)) && o10.unshift(cr(n10, s10, u10)) : l10 || null != (s10 = tB(n10, a10)) && o10.push(cr(n10, s10, u10))), n10 = n10.return;
    }
    0 !== o10.length && e10.push({ event: t10, listeners: o10 });
  }
  var ci = /\r\n?/g, cu = /\u0000|\uFFFD/g;
  function cs(e10) {
    return ("string" == typeof e10 ? e10 : "" + e10).replace(ci, "\n").replace(cu, "");
  }
  function cc(e10, t10) {
    return t10 = cs(t10), cs(e10) === t10;
  }
  function cf(e10, t10, n10, r10, l10, a10) {
    switch (n10) {
      case "children":
        if ("string" == typeof r10) "body" === t10 || "textarea" === t10 && "" === r10 || t_(e10, r10);
        else {
          if ("number" != typeof r10 && "bigint" != typeof r10) return;
          "body" !== t10 && t_(e10, "" + r10);
        }
        break;
      case "className":
        tf(e10, "class", r10);
        break;
      case "tabIndex":
        tf(e10, "tabindex", r10);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        tf(e10, n10, r10);
        break;
      case "style":
        tC(e10, r10, a10);
        return;
      case "data":
        if ("object" !== t10) {
          tf(e10, "data", r10);
          break;
        }
      case "src":
      case "href":
        if ("" === r10 && ("a" !== t10 || "href" !== n10) || null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = tL(r10), e10.setAttribute(n10, r10);
        break;
      case "action":
      case "formAction":
        if ("function" == typeof r10) {
          e10.setAttribute(n10, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        }
        if ("function" == typeof a10 && ("formAction" === n10 ? ("input" !== t10 && cf(e10, t10, "name", l10.name, l10, null), cf(e10, t10, "formEncType", l10.formEncType, l10, null), cf(e10, t10, "formMethod", l10.formMethod, l10, null), cf(e10, t10, "formTarget", l10.formTarget, l10, null)) : (cf(e10, t10, "encType", l10.encType, l10, null), cf(e10, t10, "method", l10.method, l10, null), cf(e10, t10, "target", l10.target, l10, null))), null == r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = tL(r10), e10.setAttribute(n10, r10);
        break;
      case "onClick":
        null != r10 && (e10.onclick = tM);
        return;
      case "onScroll":
        null != r10 && s5("scroll", e10);
        return;
      case "onScrollEnd":
        null != r10 && s5("scrollend", e10);
        return;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10)) throw Error(u(61));
          if (null != (n10 = r10.__html)) {
            if (null != l10.children) throw Error(u(60));
            (null != a10 ? a10.__html : void 0) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case "multiple":
        e10.multiple = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "muted":
        e10.muted = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
      case "autoFocus":
        break;
      case "xlinkHref":
        if (null == r10 || "function" == typeof r10 || "boolean" == typeof r10 || "symbol" == typeof r10) {
          e10.removeAttribute("xlink:href");
          break;
        }
        n10 = tL(r10), e10.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n10);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, "") : e10.removeAttribute(n10);
        break;
      case "capture":
      case "download":
        true === r10 ? e10.setAttribute(n10, "") : false !== r10 && null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 && !isNaN(r10) && 1 <= r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "rowSpan":
      case "start":
        null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || isNaN(r10) ? e10.removeAttribute(n10) : e10.setAttribute(n10, r10);
        break;
      case "popover":
        s5("beforetoggle", e10), s5("toggle", e10), tc(e10, "popover", r10);
        break;
      case "xlinkActuate":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:actuate", r10);
        break;
      case "xlinkArcrole":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:arcrole", r10);
        break;
      case "xlinkRole":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:role", r10);
        break;
      case "xlinkShow":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:show", r10);
        break;
      case "xlinkTitle":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:title", r10);
        break;
      case "xlinkType":
        td(e10, "http://www.w3.org/1999/xlink", "xlink:type", r10);
        break;
      case "xmlBase":
        td(e10, "http://www.w3.org/XML/1998/namespace", "xml:base", r10);
        break;
      case "xmlLang":
        td(e10, "http://www.w3.org/XML/1998/namespace", "xml:lang", r10);
        break;
      case "xmlSpace":
        td(e10, "http://www.w3.org/XML/1998/namespace", "xml:space", r10);
        break;
      case "is":
        tc(e10, "is", r10);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (2 < n10.length && ("o" === n10[0] || "O" === n10[0]) && ("n" === n10[1] || "N" === n10[1])) return;
        tc(e10, n10 = tz.get(n10) || n10, r10);
    }
    tu = true;
  }
  function cd(e10, t10, n10, r10, l10, a10) {
    switch (n10) {
      case "style":
        tC(e10, r10, a10);
        return;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10)) throw Error(u(61));
          if (null != (n10 = r10.__html)) {
            if (null != l10.children) throw Error(u(60));
            (null != a10 ? a10.__html : void 0) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case "children":
        if ("string" == typeof r10) t_(e10, r10);
        else {
          if ("number" != typeof r10 && "bigint" != typeof r10) return;
          t_(e10, "" + r10);
        }
        break;
      case "onScroll":
        null != r10 && s5("scroll", e10);
        return;
      case "onScrollEnd":
        null != r10 && s5("scrollend", e10);
        return;
      case "onClick":
        null != r10 && (e10.onclick = tM);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
      case "innerText":
      case "textContent":
        return;
      default:
        if (!tn.hasOwnProperty(n10)) e: {
          if ("o" === n10[0] && "n" === n10[1] && (l10 = n10.endsWith("Capture"), a10 = n10.slice(2, l10 ? n10.length - 7 : void 0), "function" == typeof (t10 = null != (t10 = e10[eX] || null) ? t10[n10] : null) && e10.removeEventListener(a10, t10, l10), "function" == typeof r10)) {
            "function" != typeof t10 && null !== t10 && (n10 in e10 ? e10[n10] = null : e10.hasAttribute(n10) && e10.removeAttribute(n10)), e10.addEventListener(a10, r10, l10);
            break e;
          }
          tu = true, n10 in e10 ? e10[n10] = r10 : true === r10 ? e10.setAttribute(n10, "") : tc(e10, n10, r10);
        }
        return;
    }
    tu = true;
  }
  function cp(e10, t10, n10) {
    switch (t10) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        s5("error", e10), s5("load", e10);
        var r10, l10 = false, a10 = false;
        for (r10 in n10) if (n10.hasOwnProperty(r10)) {
          var o10 = n10[r10];
          if (null != o10) switch (r10) {
            case "src":
              l10 = true;
              break;
            case "srcSet":
              a10 = true;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(u(137, t10));
            default:
              cf(e10, t10, r10, o10, n10, null);
          }
        }
        a10 && cf(e10, t10, "srcSet", n10.srcSet, n10, null), l10 && cf(e10, t10, "src", n10.src, n10, null);
        return;
      case "input":
        s5("invalid", e10);
        var i10 = r10 = o10 = a10 = null, s10 = null, c10 = null;
        for (l10 in n10) if (n10.hasOwnProperty(l10)) {
          var f10 = n10[l10];
          if (null != f10) switch (l10) {
            case "name":
              a10 = f10;
              break;
            case "type":
              o10 = f10;
              break;
            case "checked":
              s10 = f10;
              break;
            case "defaultChecked":
              c10 = f10;
              break;
            case "value":
              r10 = f10;
              break;
            case "defaultValue":
              i10 = f10;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (null != f10) throw Error(u(137, t10));
              break;
            default:
              cf(e10, t10, l10, f10, n10, null);
          }
        }
        tw(e10, r10, i10, s10, c10, o10, a10, false);
        return;
      case "select":
        for (a10 in s5("invalid", e10), l10 = o10 = r10 = null, n10) if (n10.hasOwnProperty(a10) && null != (i10 = n10[a10])) switch (a10) {
          case "value":
            r10 = i10;
            break;
          case "defaultValue":
            o10 = i10;
            break;
          case "multiple":
            l10 = i10;
          default:
            cf(e10, t10, a10, i10, n10, null);
        }
        t10 = r10, n10 = o10, e10.multiple = !!l10, null != t10 ? tS(e10, !!l10, t10, false) : null != n10 && tS(e10, !!l10, n10, true);
        return;
      case "textarea":
        for (o10 in s5("invalid", e10), r10 = a10 = l10 = null, n10) if (n10.hasOwnProperty(o10) && null != (i10 = n10[o10])) switch (o10) {
          case "value":
            l10 = i10;
            break;
          case "defaultValue":
            a10 = i10;
            break;
          case "children":
            r10 = i10;
            break;
          case "dangerouslySetInnerHTML":
            if (null != i10) throw Error(u(91));
            break;
          default:
            cf(e10, t10, o10, i10, n10, null);
        }
        tx(e10, l10, a10, r10);
        return;
      case "option":
        for (s10 in n10) n10.hasOwnProperty(s10) && null != (l10 = n10[s10]) && ("selected" === s10 ? e10.selected = l10 && "function" != typeof l10 && "symbol" != typeof l10 : cf(e10, t10, s10, l10, n10, null));
        return;
      case "dialog":
        s5("beforetoggle", e10), s5("toggle", e10), s5("cancel", e10), s5("close", e10);
        break;
      case "iframe":
      case "object":
        s5("load", e10);
        break;
      case "video":
      case "audio":
        for (l10 = 0; l10 < s4.length; l10++) s5(s4[l10], e10);
        break;
      case "image":
        s5("error", e10), s5("load", e10);
        break;
      case "details":
        s5("toggle", e10);
        break;
      case "embed":
      case "source":
      case "link":
        s5("error", e10), s5("load", e10);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (c10 in n10) if (n10.hasOwnProperty(c10) && null != (l10 = n10[c10])) switch (c10) {
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(u(137, t10));
          default:
            cf(e10, t10, c10, l10, n10, null);
        }
        return;
      default:
        if (tT(t10)) {
          for (f10 in n10) n10.hasOwnProperty(f10) && void 0 !== (l10 = n10[f10]) && cd(e10, t10, f10, l10, n10, void 0);
          return;
        }
    }
    for (i10 in n10) n10.hasOwnProperty(i10) && null != (l10 = n10[i10]) && cf(e10, t10, i10, l10, n10, null);
  }
  var cm = {};
  function ch(e10) {
    switch (e10) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return true;
      default:
        return false;
    }
  }
  var cg = null, cv = null;
  function cy(e10) {
    return 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  function cb(e10) {
    switch (e10) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function cw(e10, t10) {
    if (0 === e10) switch (t10) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
    return 1 === e10 && "foreignObject" === t10 ? 0 : e10;
  }
  function ck(e10, t10, n10, r10) {
    return (n10 = cy(n10).createElement(e10))[eY] = r10, n10[eX] = t10, cp(n10, e10, t10), e9(n10), n10;
  }
  function cS(e10, t10) {
    return "textarea" === e10 || "noscript" === e10 || "string" == typeof t10.children || "number" == typeof t10.children || "bigint" == typeof t10.children || "object" == typeof t10.dangerouslySetInnerHTML && null !== t10.dangerouslySetInnerHTML && null != t10.dangerouslySetInnerHTML.__html;
  }
  var cE = null, cx = "function" == typeof setTimeout ? setTimeout : void 0, c_ = "function" == typeof clearTimeout ? clearTimeout : void 0, cN = "function" == typeof Promise ? Promise : void 0, cP = "function" == typeof requestAnimationFrame ? requestAnimationFrame : cx, cC = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== cN ? function(e10) {
    return cN.resolve(null).then(e10).catch(cT);
  } : cx;
  function cT(e10) {
    setTimeout(function() {
      throw e10;
    });
  }
  function cz(e10) {
    return "head" === e10;
  }
  function cO(e10, t10) {
    var n10 = t10, r10 = 0;
    do {
      var l10 = n10.nextSibling;
      if (e10.removeChild(n10), l10 && 8 === l10.nodeType) if ("/$" === (n10 = l10.data) || "/&" === n10) {
        if (0 === r10) {
          e10.removeChild(l10), da(t10);
          return;
        }
        r10--;
      } else if ("$" === n10 || "$?" === n10 || "$~" === n10 || "$!" === n10 || "&" === n10) r10++;
      else if ("html" === n10) fa(e10.ownerDocument.documentElement);
      else if ("head" === n10) {
        fa(n10 = e10.ownerDocument.head);
        for (var a10 = n10.firstChild; a10; ) {
          var o10 = a10.nextSibling, i10 = a10.nodeName;
          a10[e2] || "SCRIPT" === i10 || "STYLE" === i10 || "LINK" === i10 && "stylesheet" === a10.rel.toLowerCase() || n10.removeChild(a10), a10 = o10;
        }
      } else "body" === n10 && fa(e10.ownerDocument.body);
      n10 = l10;
    } while (n10);
    da(t10);
  }
  function cL(e10, t10) {
    var n10 = e10;
    e10 = 0;
    do {
      var r10 = n10.nextSibling;
      if (1 === n10.nodeType ? t10 ? (n10._stashedDisplay = n10.style.display, n10.style.display = "none") : (n10.style.display = n10._stashedDisplay || "", "" === n10.getAttribute("style") && n10.removeAttribute("style")) : 3 === n10.nodeType && (t10 ? (n10._stashedText = n10.nodeValue, n10.nodeValue = "") : n10.nodeValue = n10._stashedText || ""), r10 && 8 === r10.nodeType) if ("/$" === (n10 = r10.data)) if (0 === e10) break;
      else e10--;
      else "$" !== n10 && "$?" !== n10 && "$~" !== n10 && "$!" !== n10 || e10++;
      n10 = r10;
    } while (n10);
  }
  function cM(e10, t10, n10) {
    if (t10 = CSS.escape(t10) !== t10 ? "r-" + btoa(t10).replace(/=/g, "") : t10, e10.style.viewTransitionName = t10, null != n10 && (e10.style.viewTransitionClass = n10), "inline" === (n10 = getComputedStyle(e10)).display) {
      if (1 === (t10 = e10.getClientRects()).length) var r10 = 1;
      else for (var l10 = r10 = 0; l10 < t10.length; l10++) {
        var a10 = t10[l10];
        0 < a10.width && 0 < a10.height && r10++;
      }
      1 === r10 && ((e10 = e10.style).display = 1 === t10.length ? "inline-block" : "block", e10.marginTop = "-" + n10.paddingTop, e10.marginBottom = "-" + n10.paddingBottom);
    }
  }
  function cR(e10, t10) {
    e10 = e10.style;
    var n10 = null != (t10 = t10.style) ? t10.hasOwnProperty("viewTransitionName") ? t10.viewTransitionName : t10.hasOwnProperty("view-transition-name") ? t10["view-transition-name"] : null : null;
    e10.viewTransitionName = null == n10 || "boolean" == typeof n10 ? "" : ("" + n10).trim(), n10 = null != t10 ? t10.hasOwnProperty("viewTransitionClass") ? t10.viewTransitionClass : t10.hasOwnProperty("view-transition-class") ? t10["view-transition-class"] : null : null, e10.viewTransitionClass = null == n10 || "boolean" == typeof n10 ? "" : ("" + n10).trim(), "inline-block" === e10.display && (null == t10 ? e10.display = e10.margin = "" : (n10 = t10.display, e10.display = null == n10 || "boolean" == typeof n10 ? "" : n10, null != (n10 = t10.margin) ? e10.margin = n10 : (n10 = t10.hasOwnProperty("marginTop") ? t10.marginTop : t10["margin-top"], e10.marginTop = null == n10 || "boolean" == typeof n10 ? "" : n10, t10 = t10.hasOwnProperty("marginBottom") ? t10.marginBottom : t10["margin-bottom"], e10.marginBottom = null == t10 || "boolean" == typeof t10 ? "" : t10)));
  }
  function cI(e10, t10, n10) {
    return n10 = n10.ownerDocument.defaultView, { rect: e10, abs: "absolute" === t10.position || "fixed" === t10.position, clip: "none" !== t10.clipPath || "visible" !== t10.overflow || "none" !== t10.filter || "none" !== t10.mask || "none" !== t10.mask || "0px" !== t10.borderRadius, view: 0 <= e10.bottom && 0 <= e10.right && e10.top <= n10.innerHeight && e10.left <= n10.innerWidth };
  }
  function cF(e10) {
    return cI(e10.getBoundingClientRect(), getComputedStyle(e10), e10);
  }
  function cD(e10) {
    var t10 = e10.getBoundingClientRect();
    return cI(t10 = new DOMRect(t10.x + 2e4, t10.y + 2e4, t10.width, t10.height), getComputedStyle(e10), e10);
  }
  function cA(e10) {
    this.addEventListener("load", e10), this.addEventListener("error", e10);
  }
  function cj(e10, t10) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e10 + "(" + t10 + ")";
  }
  function cU(e10) {
    return { name: e10, group: new cj("group", e10), imagePair: new cj("image-pair", e10), old: new cj("old", e10), new: new cj("new", e10) };
  }
  function cB(e10) {
    this._fragmentFiber = e10, this._observers = this._eventListeners = null;
  }
  function cV(e10, t10, n10, r10) {
    return y(e10).addEventListener(t10, n10, r10), false;
  }
  function cH(e10, t10, n10, r10) {
    return y(e10).removeEventListener(t10, n10, r10), false;
  }
  function c$(e10) {
    return null != e10 && "boolean" != typeof e10 && (true === e10.once || e10.signal instanceof AbortSignal) ? { capture: e10.capture, passive: e10.passive } : e10;
  }
  function cQ(e10) {
    return null == e10 ? "c=0" : "boolean" == typeof e10 ? "c=" + (e10 ? "1" : "0") : "c=" + (e10.capture ? "1" : "0");
  }
  function cW(e10, t10, n10, r10) {
    if (0 === e10.length) return -1;
    r10 = cQ(r10);
    for (var l10 = 0; l10 < e10.length; l10++) {
      var a10 = e10[l10];
      if (a10.type === t10 && a10.listener === n10 && cQ(a10.optionsOrUseCapture) === r10) return l10;
    }
    return -1;
  }
  function cq(e10, t10) {
    return 6 !== e10.tag && (function(e11, t11) {
      function n10() {
        r10 = true;
      }
      if (e11.ownerDocument.activeElement === e11) return true;
      var r10 = false;
      try {
        e11.ownerDocument.addEventListener("focus", n10, true), (e11.focus || HTMLElement.prototype.focus).call(e11, t11);
      } finally {
        e11.ownerDocument.removeEventListener("focus", n10, true);
      }
      return r10;
    })(e10 = y(e10), t10);
  }
  function cK(e10, t10) {
    return t10.push(e10), false;
  }
  function cY(e10, t10) {
    return 6 !== e10.tag && !!((e10 = y(e10)) === t10 || e10.contains(t10)) && (t10.blur(), true);
  }
  function cX(e10, t10) {
    return 6 !== e10.tag && (e10 = y(e10), t10.observe(e10), false);
  }
  function cG(e10, t10) {
    return 6 !== e10.tag && (e10 = y(e10), t10.unobserve(e10), false);
  }
  cj.prototype.animate = function(e10, t10) {
    return (t10 = "number" == typeof t10 ? { duration: t10 } : _({}, t10)).pseudoElement = this._selector, this._scope.animate(e10, t10);
  }, cj.prototype.getAnimations = function() {
    for (var e10 = this._scope, t10 = this._selector, n10 = e10.getAnimations({ subtree: true }), r10 = [], l10 = 0; l10 < n10.length; l10++) {
      var a10 = n10[l10].effect;
      null !== a10 && a10.target === e10 && a10.pseudoElement === t10 && r10.push(n10[l10]);
    }
    return r10;
  }, cj.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  }, cB.prototype.addEventListener = function(e10, t10, n10) {
    var r10 = null, l10 = null;
    if (null == n10 || "boolean" == typeof n10 || null === (r10 = n10.signal || null) || !r10.aborted) {
      null === this._eventListeners && (this._eventListeners = []);
      var a10 = this._eventListeners;
      if (-1 === cW(a10, e10, t10, n10)) {
        var o10 = this, i10 = t10;
        null != n10 && "boolean" != typeof n10 && true === n10.once && (i10 = function(r11) {
          o10.removeEventListener(e10, t10, n10), "function" == typeof t10 ? t10.call(this, r11) : t10.handleEvent(r11);
        }), null !== r10 && (l10 = o10.removeEventListener.bind(o10, e10, t10, n10), r10.addEventListener("abort", l10, { once: true }), l10 = r10.removeEventListener.bind(r10, "abort", l10)), r10 = c$(n10), a10.push({ type: e10, listener: t10, optionsOrUseCapture: n10, attachedListener: i10, cleanup: l10 }), m(this._fragmentFiber.child, false, cV, e10, i10, r10);
      }
      this._eventListeners = a10;
    }
  }, cB.prototype.removeEventListener = function(e10, t10, n10) {
    var r10 = this._eventListeners;
    if (null !== r10 && -1 !== (t10 = cW(r10, e10, t10, n10))) {
      var l10 = r10[t10];
      n10 = l10.attachedListener;
      var a10 = l10.cleanup;
      l10 = c$(l10.optionsOrUseCapture), m(this._fragmentFiber.child, false, cH, e10, n10, l10), r10.splice(t10, 1), null !== a10 && a10();
    }
  }, cB.prototype.dispatchEvent = function(e10) {
    var t10 = h(this._fragmentFiber);
    if (null === t10) return true;
    t10 = y(t10);
    var n10 = this._eventListeners;
    if (null !== n10 && 0 < n10.length || !e10.bubbles) {
      var r10 = 9 === t10.nodeType ? t10.createComment("") : document.createTextNode("");
      if (n10) for (var l10 = 0; l10 < n10.length; l10++) {
        var a10 = n10[l10];
        r10.addEventListener(a10.type, a10.attachedListener, c$(a10.optionsOrUseCapture));
      }
      if (t10.appendChild(r10), e10 = r10.dispatchEvent(e10), n10) for (l10 = 0; l10 < n10.length; l10++) a10 = n10[l10], r10.removeEventListener(a10.type, a10.attachedListener, c$(a10.optionsOrUseCapture));
      return t10.removeChild(r10), e10;
    }
    return t10.dispatchEvent(e10);
  }, cB.prototype.focus = function(e10) {
    m(this._fragmentFiber.child, true, cq, e10, void 0, void 0);
  }, cB.prototype.focusLast = function(e10) {
    var t10 = [];
    m(this._fragmentFiber.child, true, cK, t10, void 0, void 0);
    for (var n10 = t10.length - 1; 0 <= n10 && !cq(t10[n10], e10); n10--) ;
  }, cB.prototype.blur = function() {
    var e10 = h(this._fragmentFiber);
    null !== e10 && null !== (e10 = cy(e10 = y(e10)).activeElement) && m(this._fragmentFiber.child, false, cY, e10, void 0, void 0);
  }, cB.prototype.observeUsing = function(e10) {
    null === this._observers && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e10), m(this._fragmentFiber.child, false, cX, e10, void 0, void 0);
  }, cB.prototype.unobserveUsing = function(e10) {
    var t10 = this._observers;
    if (null !== t10 && t10.has(e10)) {
      t10.delete(e10), m(this._fragmentFiber.child, false, cG, e10, void 0, void 0);
      for (var n10 = t10 = 0; n10 < cJ.length; n10++) {
        var r10 = cJ[n10];
        r10.fragmentInstance === this && r10.observer === e10 ? e10.unobserve(r10.instance) : cJ[t10++] = r10;
      }
      cJ.length = t10;
    }
  };
  var cJ = [], cZ = false;
  function c0(e10, t10) {
    if (6 === e10.tag) {
      var n10 = (e10 = e10.stateNode).ownerDocument.createRange();
      n10.selectNodeContents(e10), t10.push.apply(t10, n10.getClientRects());
    } else e10 = y(e10), t10.push.apply(t10, e10.getClientRects());
    return false;
  }
  function c1(e10, t10) {
    var n10 = e10.ownerDocument.createRange();
    n10.selectNodeContents(e10), e10 = n10.getBoundingClientRect(), window.scrollTo(window.scrollX + e10.left, t10 ? window.scrollY + e10.top : window.scrollY + e10.bottom - window.innerHeight);
  }
  function c2(e10, t10) {
    return c3(e10 = y(e10), t10), false;
  }
  function c3(e10, t10) {
    null == e10.reactFragments && (e10.reactFragments = /* @__PURE__ */ new Set()), e10.reactFragments.add(t10);
  }
  function c4(e10, t10) {
    var n10 = t10._eventListeners;
    if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
      var l10 = n10[r10];
      e10.addEventListener(l10.type, l10.attachedListener, c$(l10.optionsOrUseCapture));
    }
    3 !== e10.nodeType && (null !== (n10 = t10._observers) && n10.forEach(function(n11) {
      for (var r11 = 0, l11 = 0; l11 < cJ.length; l11++) {
        var a10 = cJ[l11];
        (a10.fragmentInstance !== t10 || a10.observer !== n11 || a10.instance !== e10) && (cJ[r11++] = a10);
      }
      cJ.length = r11, n11.observe(e10);
    }), c3(e10, t10));
  }
  function c8(e10) {
    var t10 = e10.firstChild;
    for (t10 && 10 === t10.nodeType && (t10 = t10.nextSibling); t10; ) {
      var n10 = t10;
      switch (t10 = t10.nextSibling, n10.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          c8(n10), e4(n10);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if ("stylesheet" === n10.rel.toLowerCase()) continue;
      }
      e10.removeChild(n10);
    }
  }
  function c6(e10, t10) {
    for (; 8 !== e10.nodeType; ) if ((1 !== e10.nodeType || "INPUT" !== e10.nodeName || "hidden" !== e10.type) && !t10 || null === (e10 = c9(e10.nextSibling))) return null;
    return e10;
  }
  function c5(e10) {
    return "$?" === e10.data || "$~" === e10.data;
  }
  function c7(e10) {
    return "$!" === e10.data || "$?" === e10.data && "loading" !== e10.ownerDocument.readyState;
  }
  function c9(e10) {
    for (; null != e10; e10 = e10.nextSibling) {
      var t10 = e10.nodeType;
      if (1 === t10 || 3 === t10) break;
      if (8 === t10) {
        if ("$" === (t10 = e10.data) || "$!" === t10 || "$?" === t10 || "$~" === t10 || "&" === t10 || "F!" === t10 || "F" === t10) break;
        if ("/$" === t10 || "/&" === t10) return null;
      }
    }
    return e10;
  }
  cB.prototype.getClientRects = function() {
    var e10 = [];
    return m(this._fragmentFiber.child, false, c0, e10, void 0, void 0), e10;
  }, cB.prototype.getRootNode = function(e10) {
    var t10 = h(this._fragmentFiber);
    return null === t10 ? this : y(t10).getRootNode(e10);
  }, cB.prototype.compareDocumentPosition = function(e10) {
    var t10 = h(this._fragmentFiber);
    if (null === t10) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n10 = [];
    m(this._fragmentFiber.child, false, cK, n10, void 0, void 0);
    var r10 = y(t10);
    if (0 === n10.length) {
      if (n10 = r10, g(this._fragmentFiber)) {
        e: {
          for (t10 = this._fragmentFiber.return; null !== t10; ) {
            if (4 === t10.tag) {
              t10 = t10.stateNode.containerInfo;
              break e;
            }
            if (3 === t10.tag || 5 === t10.tag || 27 === t10.tag) break;
            t10 = t10.return;
          }
          t10 = null;
        }
        null != t10 && (n10 = t10);
      }
      t10 = this._fragmentFiber;
      var l10 = r10 = n10.compareDocumentPosition(e10);
      return n10 === e10 ? l10 = Node.DOCUMENT_POSITION_CONTAINS : r10 & Node.DOCUMENT_POSITION_CONTAINED_BY && (l10 = null === (n10 = v(t10)[1]) ? Node.DOCUMENT_POSITION_PRECEDING : 0 === (e10 = y(n10).compareDocumentPosition(e10)) || e10 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING), l10 | Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t10 = y(n10[0]), l10 = y(n10[n10.length - 1]);
    var a10 = g(this._fragmentFiber) ? t10.parentElement : r10;
    if (null == a10) return Node.DOCUMENT_POSITION_DISCONNECTED;
    r10 = a10.compareDocumentPosition(t10) & Node.DOCUMENT_POSITION_CONTAINED_BY, a10 = a10.compareDocumentPosition(l10) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o10 = t10.compareDocumentPosition(e10), i10 = l10.compareDocumentPosition(e10), u10 = o10 & Node.DOCUMENT_POSITION_CONTAINED_BY || i10 & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i10 = r10 && a10 && o10 & Node.DOCUMENT_POSITION_FOLLOWING && i10 & Node.DOCUMENT_POSITION_PRECEDING, (t10 = r10 && t10 === e10 || a10 && l10 === e10 || u10 || i10 ? Node.DOCUMENT_POSITION_CONTAINED_BY : (r10 || t10 !== e10) && (a10 || l10 !== e10) ? o10 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC) & Node.DOCUMENT_POSITION_DISCONNECTED || t10 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || (function(e11, t11, n11, r11, l11) {
      var a11 = e8(l11);
      if (e11 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (n11 = !!a11) e: {
          for (; null !== a11; ) {
            if (7 === a11.tag && (a11 === t11 || a11.alternate === t11)) {
              n11 = true;
              break e;
            }
            a11 = a11.return;
          }
          n11 = false;
        }
        return n11;
      }
      if (e11 & Node.DOCUMENT_POSITION_CONTAINS) {
        if (null === a11) {
          e: {
            for (a11 = t11.return; null !== a11; ) {
              if (3 === a11.tag) {
                a11 = a11.stateNode.containerInfo;
                break e;
              }
              a11 = a11.return;
            }
            a11 = null;
          }
          return null !== a11 && l11.contains(a11);
        }
        e: {
          for (a11 = t11, t11 = h(t11); null !== a11; ) {
            if ((5 === a11.tag || 3 === a11.tag || 27 === a11.tag) && (a11 === t11 || a11.alternate === t11)) {
              a11 = true;
              break e;
            }
            a11 = a11.return;
          }
          a11 = false;
        }
        return a11;
      }
      return e11 & Node.DOCUMENT_POSITION_PRECEDING ? ((t11 = !!a11) && !(t11 = a11 === n11) && (null === (t11 = x(n11, a11, E)) ? t11 = false : (m(t11, true, k, a11, n11), a11 = b, b = null, t11 = null !== a11)), t11) : !!(e11 & Node.DOCUMENT_POSITION_FOLLOWING) && ((t11 = !!a11) && !(t11 = a11 === r11) && (null === (t11 = x(r11, a11, E)) ? t11 = false : (m(t11, true, S, a11, r11), a11 = b, w = b = null, t11 = null !== a11)), t11);
    })(t10, this._fragmentFiber, n10[0], n10[n10.length - 1], e10) ? t10 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  }, cB.prototype.scrollIntoView = function(e10) {
    if ("object" == typeof e10) throw Error(u(566));
    var t10 = [];
    m(this._fragmentFiber.child, false, cK, t10, void 0, void 0);
    var n10 = false !== e10;
    if (0 === t10.length) {
      var r10 = v(this._fragmentFiber);
      if (null === (r10 = n10 ? r10[1] || r10[0] || h(this._fragmentFiber) : r10[0] || r10[1])) return;
      if (6 === r10.tag) return void c1(e10 = y(r10), n10);
      if (9 !== (r10 = y(r10)).nodeType) {
        if (11 === r10.nodeType) {
          null !== (n10 = "host" in r10 ? r10.host : null) && n10.scrollIntoView(e10);
          return;
        }
        r10.scrollIntoView(e10);
      }
    }
    for (r10 = n10 ? t10.length - 1 : 0; r10 !== (n10 ? -1 : t10.length); ) {
      var l10 = t10[r10];
      6 === l10.tag ? c1(l10 = y(l10), n10) : y(l10).scrollIntoView(e10), r10 += n10 ? -1 : 1;
    }
  };
  var fe = null;
  function ft(e10) {
    e10 = e10.nextSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("/$" === n10 || "/&" === n10) {
          if (0 === t10) return c9(e10.nextSibling);
          t10--;
        } else "$" !== n10 && "$!" !== n10 && "$?" !== n10 && "$~" !== n10 && "&" !== n10 || t10++;
      }
      e10 = e10.nextSibling;
    }
    return null;
  }
  function fn(e10) {
    e10 = e10.previousSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("$" === n10 || "$!" === n10 || "$?" === n10 || "$~" === n10 || "&" === n10) {
          if (0 === t10) return e10;
          t10--;
        } else "/$" !== n10 && "/&" !== n10 || t10++;
      }
      e10 = e10.previousSibling;
    }
    return null;
  }
  function fr(e10, t10, n10) {
    switch (t10 = cy(n10), e10) {
      case "html":
        if (!(e10 = t10.documentElement)) throw Error(u(452));
        return e10;
      case "head":
        if (!(e10 = t10.head)) throw Error(u(453));
        return e10;
      case "body":
        if (!(e10 = t10.body)) throw Error(u(454));
        return e10;
      default:
        throw Error(u(451));
    }
  }
  function fl(e10, t10, n10) {
    for (var r10 in n10) {
      var l10 = n10[r10];
      n10.hasOwnProperty(r10) && null != l10 && cf(e10, t10, r10, null, cm, l10);
    }
    null != n10.dangerouslySetInnerHTML && (e10.textContent = ""), e10.onclick === tM && (e10.onclick = null), e4(e10);
  }
  function fa(e10) {
    for (var t10 = e10.attributes; t10.length; ) e10.removeAttributeNode(t10[0]);
    e4(e10);
  }
  var fo = /* @__PURE__ */ new Map(), fi = /* @__PURE__ */ new Set();
  function fu(e10) {
    if ("function" == typeof e10.getRootNode) {
      var t10 = e10.getRootNode();
      if (9 === t10.nodeType || 11 === t10.nodeType) return t10;
    }
    return 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  var fs = Y.d;
  Y.d = { f: function() {
    var e10 = fs.f(), t10 = sf();
    return e10 || t10;
  }, r: function(e10) {
    var t10 = e6(e10);
    null !== t10 && 5 === t10.tag && "form" === t10.type ? ov(t10) : fs.r(e10);
  }, D: function(e10) {
    fs.D(e10), ff("dns-prefetch", e10, null);
  }, C: function(e10, t10) {
    fs.C(e10, t10), ff("preconnect", e10, t10);
  }, L: function(e10, t10, n10) {
    if (fs.L(e10, t10, n10), fc && e10 && t10) {
      var r10 = 'link[rel="preload"][as="' + ty(t10) + '"]';
      "image" === t10 && n10 && n10.imageSrcSet ? (r10 += '[imagesrcset="' + ty(n10.imageSrcSet) + '"]', "string" == typeof n10.imageSizes && (r10 += '[imagesizes="' + ty(n10.imageSizes) + '"]')) : r10 += '[href="' + ty(e10) + '"]';
      var l10 = r10;
      switch (t10) {
        case "style":
          l10 = fp(e10);
          break;
        case "script":
          l10 = fg(e10);
      }
      if (!(fo.has(l10) || (e10 = _({ rel: "preload", href: "image" === t10 && n10 && n10.imageSrcSet ? void 0 : e10, as: t10 }, n10), fo.set(l10, e10), null !== fc.querySelector(r10) || "style" === t10 && fc.querySelector(fm(l10)) || "script" === t10 && fc.querySelector(fv(l10))))) {
        var a10 = fc.createElement("link");
        cp(a10, "link", e10), "style" === t10 && (a10[e3] = true, a10.onload = a10.onerror = function() {
          te(a10);
        }), e9(a10), fc.head.appendChild(a10);
      }
    }
  }, m: function(e10, t10) {
    if (fs.m(e10, t10), fc && e10) {
      var n10 = t10 && "string" == typeof t10.as ? t10.as : "script", r10 = 'link[rel="modulepreload"][as="' + ty(n10) + '"][href="' + ty(e10) + '"]', l10 = r10;
      switch (n10) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          l10 = fg(e10);
      }
      if (!fo.has(l10) && (e10 = _({ rel: "modulepreload", href: e10 }, t10), fo.set(l10, e10), null === fc.querySelector(r10))) {
        switch (n10) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (fc.querySelector(fv(l10))) return;
        }
        cp(n10 = fc.createElement("link"), "link", e10), e9(n10), fc.head.appendChild(n10);
      }
    }
  }, X: function(e10, t10) {
    if (fs.X(e10, t10), fc && e10) {
      var n10 = e7(fc).hoistableScripts, r10 = fg(e10), l10 = n10.get(r10);
      l10 || ((l10 = fc.querySelector(fv(r10))) || (e10 = _({ src: e10, async: true }, t10), (t10 = fo.get(r10)) && fk(e10, t10), e9(l10 = fc.createElement("script")), cp(l10, "link", e10), fc.head.appendChild(l10)), l10 = { type: "script", instance: l10, count: 1, state: null }, n10.set(r10, l10));
    }
  }, S: function(e10, t10, n10) {
    if (fs.S(e10, t10, n10), fc && e10) {
      var r10 = e7(fc).hoistableStyles, l10 = fp(e10);
      t10 = t10 || "default";
      var a10 = r10.get(l10);
      if (!a10) {
        var o10 = { loading: 0, preload: null };
        if (a10 = fc.querySelector(fm(l10))) o10.loading = 5;
        else {
          e10 = _({ rel: "stylesheet", href: e10, "data-precedence": t10 }, n10), (n10 = fo.get(l10)) && fw(e10, n10);
          var i10 = a10 = fc.createElement("link");
          e9(i10), cp(i10, "link", e10), i10._p = new Promise(function(e11, t11) {
            i10.onload = e11, i10.onerror = t11;
          }), i10.addEventListener("load", function() {
            o10.loading |= 1;
          }), i10.addEventListener("error", function() {
            o10.loading |= 2;
          }), o10.loading |= 4, fb(a10, t10, fc);
        }
        a10 = { type: "stylesheet", instance: a10, count: 1, state: o10 }, r10.set(l10, a10);
      }
    }
  }, M: function(e10, t10) {
    if (fs.M(e10, t10), fc && e10) {
      var n10 = e7(fc).hoistableScripts, r10 = fg(e10), l10 = n10.get(r10);
      l10 || ((l10 = fc.querySelector(fv(r10))) || (e10 = _({ src: e10, async: true, type: "module" }, t10), (t10 = fo.get(r10)) && fk(e10, t10), e9(l10 = fc.createElement("script")), cp(l10, "link", e10), fc.head.appendChild(l10)), l10 = { type: "script", instance: l10, count: 1, state: null }, n10.set(r10, l10));
    }
  } };
  var fc = "u" < typeof document ? null : document;
  function ff(e10, t10, n10) {
    if (fc && "string" == typeof t10 && t10) {
      var r10 = ty(t10);
      r10 = 'link[rel="' + e10 + '"][href="' + r10 + '"]', "string" == typeof n10 && (r10 += '[crossorigin="' + n10 + '"]'), fi.has(r10) || (fi.add(r10), e10 = { rel: e10, crossOrigin: n10, href: t10 }, null === fc.querySelector(r10) && (cp(t10 = fc.createElement("link"), "link", e10), e9(t10), fc.head.appendChild(t10)));
    }
  }
  function fd(e10, t10, n10, r10) {
    var l10 = (l10 = el.current) ? fu(l10) : null;
    if (!l10) throw Error(u(446));
    switch (e10) {
      case "meta":
      case "title":
        return null;
      case "style":
        return "string" == typeof n10.precedence && "string" == typeof n10.href ? (n10 = fp(n10.href), (r10 = (t10 = e7(l10).hoistableStyles).get(n10)) || (r10 = { type: "style", instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if ("stylesheet" === n10.rel && "string" == typeof n10.href && "string" == typeof n10.precedence) {
          e10 = fp(n10.href);
          var a10 = e7(l10).hoistableStyles, o10 = a10.get(e10);
          if (o10 || (l10 = l10.ownerDocument || l10, o10 = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, a10.set(e10, o10), (a10 = l10.querySelector(fm(e10))) ? a10._p || (o10.instance = a10, o10.state.loading = 5) : ((a10 = fo.get(e10)) || (a10 = { rel: "preload", as: "style", href: n10.href, crossOrigin: n10.crossOrigin, integrity: n10.integrity, media: n10.media, hrefLang: n10.hrefLang, referrerPolicy: n10.referrerPolicy }, fo.set(e10, a10)), (function(e11, t11, n11, r11) {
            if (t11 = e11.querySelector('link[rel="preload"][as="style"][' + t11 + "]")) {
              if (true !== t11[e3]) {
                r11.loading = 1;
                return;
              }
            } else (t11 = e11.createElement("link"))[e3] = true, t11.onload = t11.onerror = te.bind(null, t11), cp(t11, "link", n11), e9(t11), e11.head.appendChild(t11);
            r11.preload = t11, t11.addEventListener("load", function() {
              return r11.loading |= 1;
            }), t11.addEventListener("error", function() {
              return r11.loading |= 2;
            });
          })(l10, e10, a10, o10.state))), t10 && null === r10) throw Error(u(528, ""));
          return o10;
        }
        if (t10 && null !== r10) throw Error(u(529, ""));
        return null;
      case "script":
        return t10 = n10.async, "string" == typeof (n10 = n10.src) && t10 && "function" != typeof t10 && "symbol" != typeof t10 ? (n10 = fg(n10), (r10 = (t10 = e7(l10).hoistableScripts).get(n10)) || (r10 = { type: "script", instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e10));
    }
  }
  function fp(e10) {
    return 'href="' + ty(e10) + '"';
  }
  function fm(e10) {
    return 'link[rel="stylesheet"][' + e10 + "]";
  }
  function fh(e10) {
    return _({}, e10, { "data-precedence": e10.precedence, precedence: null });
  }
  function fg(e10) {
    return '[src="' + ty(e10) + '"]';
  }
  function fv(e10) {
    return "script[async]" + e10;
  }
  function fy(e10, t10, n10) {
    if (t10.count++, null === t10.instance) switch (t10.type) {
      case "style":
        var r10 = e10.querySelector('style[data-href~="' + ty(n10.href) + '"]');
        if (r10) return t10.instance = r10, e9(r10), r10;
        var l10 = _({}, n10, { "data-href": n10.href, "data-precedence": n10.precedence, href: null, precedence: null });
        return e9(r10 = (e10.ownerDocument || e10).createElement("style")), cp(r10, "style", l10), fb(r10, n10.precedence, e10), t10.instance = r10;
      case "stylesheet":
        l10 = fp(n10.href);
        var a10 = e10.querySelector(fm(l10));
        if (a10) return t10.state.loading |= 4, t10.instance = a10, e9(a10), a10;
        r10 = fh(n10), (l10 = fo.get(l10)) && fw(r10, l10), e9(a10 = (e10.ownerDocument || e10).createElement("link"));
        var o10 = a10;
        return o10._p = new Promise(function(e11, t11) {
          o10.onload = e11, o10.onerror = t11;
        }), cp(a10, "link", r10), t10.state.loading |= 4, fb(a10, n10.precedence, e10), t10.instance = a10;
      case "script":
        if (a10 = fg(n10.src), l10 = e10.querySelector(fv(a10))) return t10.instance = l10, e9(l10), l10;
        return r10 = n10, (l10 = fo.get(a10)) && fk(r10 = _({}, n10), l10), e9(l10 = (e10 = e10.ownerDocument || e10).createElement("script")), cp(l10, "link", r10), e10.head.appendChild(l10), t10.instance = l10;
      case "void":
        return null;
      default:
        throw Error(u(443, t10.type));
    }
    return "stylesheet" === t10.type && 0 == (4 & t10.state.loading) && (r10 = t10.instance, t10.state.loading |= 4, fb(r10, n10.precedence, e10)), t10.instance;
  }
  function fb(e10, t10, n10) {
    for (var r10 = n10.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), l10 = r10.length ? r10[r10.length - 1] : null, a10 = l10, o10 = 0; o10 < r10.length; o10++) {
      var i10 = r10[o10];
      if (i10.dataset.precedence === t10) a10 = i10;
      else if (a10 !== l10) break;
    }
    a10 ? a10.parentNode.insertBefore(e10, a10.nextSibling) : (t10 = 9 === n10.nodeType ? n10.head : n10).insertBefore(e10, t10.firstChild);
  }
  function fw(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.title && (e10.title = t10.title);
  }
  function fk(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.integrity && (e10.integrity = t10.integrity);
  }
  var fS = null;
  function fE(e10, t10, n10) {
    if (null === fS) {
      var r10 = /* @__PURE__ */ new Map(), l10 = fS = /* @__PURE__ */ new Map();
      l10.set(n10, r10);
    } else (r10 = (l10 = fS).get(n10)) || (r10 = /* @__PURE__ */ new Map(), l10.set(n10, r10));
    if (r10.has(e10)) return r10;
    for (r10.set(e10, null), n10 = n10.getElementsByTagName(e10), l10 = 0; l10 < n10.length; l10++) {
      var a10 = n10[l10];
      if (!(a10[e2] || a10[eY] || "link" === e10 && "stylesheet" === a10.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== a10.namespaceURI) {
        var o10 = a10.getAttribute(t10) || "";
        o10 = e10 + o10;
        var i10 = r10.get(o10);
        i10 ? i10.push(a10) : r10.set(o10, [a10]);
      }
    }
    return r10;
  }
  function fx(e10, t10, n10) {
    (e10 = e10.ownerDocument || e10).head.insertBefore(n10, "title" === t10 ? e10.querySelector("head > title") : null);
  }
  function f_(e10, t10) {
    return "img" === e10 && null != t10.src && "" !== t10.src && null == t10.onLoad && "lazy" !== t10.loading;
  }
  function fN(e10) {
    return "stylesheet" !== e10.type || 0 != (3 & e10.state.loading);
  }
  function fP(e10) {
    return (e10.width || 100) * (e10.height || 100) * ("number" == typeof devicePixelRatio ? devicePixelRatio : 1) * 0.25;
  }
  function fC(e10, t10) {
    "function" == typeof t10.decode && (e10.imgCount++, t10.complete || (e10.imgBytes += fP(t10), e10.suspenseyImages.push(t10)), e10 = fL.bind(e10), t10.decode().then(e10, e10));
  }
  var fT = 0;
  function fz(e10) {
    if (0 === e10.count && (0 === e10.imgCount || !e10.waitingForImages)) {
      if (e10.stylesheets) fR(e10, e10.stylesheets);
      else if (e10.unsuspend) {
        var t10 = e10.unsuspend;
        e10.unsuspend = null, t10();
      }
    }
  }
  function fO() {
    this.count--, fz(this);
  }
  function fL() {
    this.imgCount--, fz(this);
  }
  var fM = null;
  function fR(e10, t10) {
    e10.stylesheets = null, null !== e10.unsuspend && (e10.count++, fM = /* @__PURE__ */ new Map(), t10.forEach(fI, e10), fM = null, fO.call(e10));
  }
  function fI(e10, t10) {
    if (!(4 & t10.state.loading)) {
      var n10 = fM.get(e10);
      if (n10) var r10 = n10.get(null);
      else {
        n10 = /* @__PURE__ */ new Map(), fM.set(e10, n10);
        for (var l10 = e10.querySelectorAll("link[data-precedence],style[data-precedence]"), a10 = 0; a10 < l10.length; a10++) {
          var o10 = l10[a10];
          ("LINK" === o10.nodeName || "not all" !== o10.getAttribute("media")) && (n10.set(o10.dataset.precedence, o10), r10 = o10);
        }
        r10 && n10.set(null, r10);
      }
      o10 = (l10 = t10.instance).getAttribute("data-precedence"), (a10 = n10.get(o10) || r10) === r10 && n10.set(null, l10), n10.set(o10, l10), this.count++, r10 = fO.bind(this), l10.addEventListener("load", r10), l10.addEventListener("error", r10), a10 ? a10.parentNode.insertBefore(l10, a10.nextSibling) : (e10 = 9 === e10.nodeType ? e10.head : e10).insertBefore(l10, e10.firstChild), t10.state.loading |= 4;
    }
  }
  var fF = { $$typeof: M, Provider: null, Consumer: null, _currentValue: X, _currentValue2: X, _threadCount: 0 };
  function fD(e10, t10, n10, r10, l10, a10, o10, i10, u10) {
    this.tag = 1, this.containerInfo = e10, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ej(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ej(0), this.hiddenUpdates = ej(null), this.identifierPrefix = r10, this.onUncaughtError = l10, this.onCaughtError = a10, this.onRecoverableError = o10, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = u10, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function fA(e10, t10, n10, r10, l10, a10, o10, i10, u10, s10, c10, f10) {
    return e10 = new fD(e10, t10, n10, o10, u10, s10, c10, f10, i10), t10 = 1, true === a10 && (t10 |= 24), a10 = rx(3, null, null, t10), e10.current = a10, a10.stateNode = e10, t10 = lh(), t10.refCount++, e10.pooledCache = t10, t10.refCount++, a10.memoizedState = { element: r10, isDehydrated: n10, cache: t10 }, lK(a10), e10;
  }
  function fj(e10, t10, n10, r10, l10, a10) {
    l10 = l10 ? rS : rS, null === r10.context ? r10.context = l10 : r10.pendingContext = l10, (r10 = lX(t10)).payload = { element: n10 }, null !== (a10 = void 0 === a10 ? null : a10) && (r10.callback = a10), null !== (n10 = lG(e10, r10, t10)) && (si(n10, e10, t10), lJ(n10, e10, t10));
  }
  function fU(e10, t10) {
    if (null !== (e10 = e10.memoizedState) && null !== e10.dehydrated) {
      var n10 = e10.retryLane;
      e10.retryLane = 0 !== n10 && n10 < t10 ? n10 : t10;
    }
  }
  function fB(e10, t10) {
    fU(e10, t10), (e10 = e10.alternate) && fU(e10, t10);
  }
  function fV(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = rb(e10, 67108864);
      null !== t10 && si(t10, e10, 67108864), fB(e10, 67108864);
    }
  }
  function fH(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = sl(), n10 = rb(e10, t10 = e$(t10));
      null !== n10 && si(n10, e10, t10), fB(e10, t10);
    }
  }
  var f$ = true;
  function fQ(e10, t10, n10, r10) {
    var l10 = K.T;
    K.T = null;
    var a10 = Y.p;
    try {
      Y.p = 2, fq(e10, t10, n10, r10);
    } finally {
      Y.p = a10, K.T = l10;
    }
  }
  function fW(e10, t10, n10, r10) {
    var l10 = K.T;
    K.T = null;
    var a10 = Y.p;
    try {
      Y.p = 8, fq(e10, t10, n10, r10);
    } finally {
      Y.p = a10, K.T = l10;
    }
  }
  function fq(e10, t10, n10, r10) {
    if (f$) {
      var l10 = fK(r10);
      if (null === l10) cn(e10, t10, r10, fY, n10), f6(e10, r10);
      else if ((function(e11, t11, n11, r11, l11) {
        switch (t11) {
          case "focusin":
            return fZ = f5(fZ, e11, t11, n11, r11, l11), true;
          case "dragenter":
            return f0 = f5(f0, e11, t11, n11, r11, l11), true;
          case "mouseover":
            return f1 = f5(f1, e11, t11, n11, r11, l11), true;
          case "pointerover":
            var a11 = l11.pointerId;
            return f2.set(a11, f5(f2.get(a11) || null, e11, t11, n11, r11, l11)), true;
          case "gotpointercapture":
            return a11 = l11.pointerId, f3.set(a11, f5(f3.get(a11) || null, e11, t11, n11, r11, l11)), true;
        }
        return false;
      })(l10, e10, t10, n10, r10)) r10.stopPropagation();
      else if (f6(e10, r10), 4 & t10 && -1 < f8.indexOf(e10)) {
        for (; null !== l10; ) {
          var a10 = e6(l10);
          if (null !== a10) switch (a10.tag) {
            case 3:
              if ((a10 = a10.stateNode).current.memoizedState.isDehydrated) {
                var o10 = eR(a10.pendingLanes);
                if (0 !== o10) {
                  var i10 = a10;
                  for (i10.pendingLanes |= 2, i10.entangledLanes |= 2; o10; ) {
                    var u10 = 1 << 31 - eC(o10);
                    i10.entanglements[1] |= u10, o10 &= ~u10;
                  }
                  sq(a10), 0 == (6 & uL) && (uZ = eb() + 500, sK(0, false));
                }
              }
              break;
            case 31:
            case 13:
              null !== (i10 = rb(a10, 2)) && si(i10, a10, 2), sf(), fB(a10, 2);
          }
          if (null === (a10 = fK(r10)) && cn(e10, t10, r10, fY, n10), a10 === l10) break;
          l10 = a10;
        }
        null !== l10 && r10.stopPropagation();
      } else cn(e10, t10, r10, null, n10);
    }
  }
  function fK(e10) {
    return fX(e10 = tI(e10));
  }
  var fY = null;
  function fX(e10) {
    if (fY = null, null !== (e10 = e8(e10))) {
      var t10 = c(e10);
      if (null === t10) e10 = null;
      else {
        var n10 = t10.tag;
        if (13 === n10) {
          if (null !== (e10 = f(t10))) return e10;
          e10 = null;
        } else if (31 === n10) {
          if (null !== (e10 = d(t10))) return e10;
          e10 = null;
        } else if (3 === n10) {
          if (t10.stateNode.current.memoizedState.isDehydrated) return 3 === t10.tag ? t10.stateNode.containerInfo : null;
          e10 = null;
        } else t10 !== e10 && (e10 = null);
      }
    }
    return fY = e10, null;
  }
  function fG(e10) {
    switch (e10) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ew()) {
          case ek:
            return 2;
          case eS:
            return 8;
          case eE:
          case ex:
            return 32;
          case e_:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fJ = false, fZ = null, f0 = null, f1 = null, f2 = /* @__PURE__ */ new Map(), f3 = /* @__PURE__ */ new Map(), f4 = [], f8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function f6(e10, t10) {
    switch (e10) {
      case "focusin":
      case "focusout":
        fZ = null;
        break;
      case "dragenter":
      case "dragleave":
        f0 = null;
        break;
      case "mouseover":
      case "mouseout":
        f1 = null;
        break;
      case "pointerover":
      case "pointerout":
        f2.delete(t10.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        f3.delete(t10.pointerId);
    }
  }
  function f5(e10, t10, n10, r10, l10, a10) {
    return null === e10 || e10.nativeEvent !== a10 ? (e10 = { blockedOn: t10, domEventName: n10, eventSystemFlags: r10, nativeEvent: a10, targetContainers: [l10] }, null !== t10 && null !== (t10 = e6(t10)) && fV(t10)) : (e10.eventSystemFlags |= r10, t10 = e10.targetContainers, null !== l10 && -1 === t10.indexOf(l10) && t10.push(l10)), e10;
  }
  function f7(e10) {
    var t10 = e8(e10.target);
    if (null !== t10) {
      var n10 = c(t10);
      if (null !== n10) {
        if (13 === (t10 = n10.tag)) {
          if (null !== (t10 = f(n10))) {
            e10.blockedOn = t10, eq(e10.priority, function() {
              fH(n10);
            });
            return;
          }
        } else if (31 === t10) {
          if (null !== (t10 = d(n10))) {
            e10.blockedOn = t10, eq(e10.priority, function() {
              fH(n10);
            });
            return;
          }
        } else if (3 === t10 && n10.stateNode.current.memoizedState.isDehydrated) {
          e10.blockedOn = 3 === n10.tag ? n10.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e10.blockedOn = null;
  }
  function f9(e10) {
    if (null !== e10.blockedOn) return false;
    for (var t10 = e10.targetContainers; 0 < t10.length; ) {
      var n10 = fK(e10.nativeEvent);
      if (null !== n10) return null !== (t10 = e6(n10)) && fV(t10), e10.blockedOn = n10, false;
      var r10 = new (n10 = e10.nativeEvent).constructor(n10.type, n10);
      tR = r10, n10.target.dispatchEvent(r10), tR = null, t10.shift();
    }
    return true;
  }
  function de(e10, t10, n10) {
    f9(e10) && n10.delete(t10);
  }
  function dt() {
    fJ = false, null !== fZ && f9(fZ) && (fZ = null), null !== f0 && f9(f0) && (f0 = null), null !== f1 && f9(f1) && (f1 = null), f2.forEach(de), f3.forEach(de);
  }
  function dn(e10, t10) {
    e10.blockedOn === t10 && (e10.blockedOn = null, fJ || (fJ = true, a.unstable_scheduleCallback(a.unstable_NormalPriority, dt)));
  }
  var dr = null;
  function dl(e10) {
    dr !== e10 && (dr = e10, a.unstable_scheduleCallback(a.unstable_NormalPriority, function() {
      dr === e10 && (dr = null);
      for (var t10 = 0; t10 < e10.length; t10 += 3) {
        var n10 = e10[t10], r10 = e10[t10 + 1], l10 = e10[t10 + 2];
        if ("function" != typeof r10) if (null === fX(r10 || n10)) continue;
        else break;
        var a10 = e6(n10);
        null !== a10 && (e10.splice(t10, 3), t10 -= 3, oh(a10, { pending: true, data: l10, method: n10.method, action: r10 }, r10, l10));
      }
    }));
  }
  function da(e10) {
    function t10(t11) {
      return dn(t11, e10);
    }
    null !== fZ && dn(fZ, e10), null !== f0 && dn(f0, e10), null !== f1 && dn(f1, e10), f2.forEach(t10), f3.forEach(t10);
    for (var n10 = 0; n10 < f4.length; n10++) {
      var r10 = f4[n10];
      r10.blockedOn === e10 && (r10.blockedOn = null);
    }
    for (; 0 < f4.length && null === (n10 = f4[0]).blockedOn; ) f7(n10), null === n10.blockedOn && f4.shift();
    if (null != (n10 = (e10.ownerDocument || e10).$$reactFormReplay)) for (r10 = 0; r10 < n10.length; r10 += 3) {
      var l10 = n10[r10], a10 = n10[r10 + 1], o10 = l10[eX] || null;
      if ("function" == typeof a10) o10 || dl(n10);
      else if (o10) {
        var i10 = null;
        if (a10 && a10.hasAttribute("formAction")) {
          if (l10 = a10, o10 = a10[eX] || null) i10 = o10.formAction;
          else if (null !== fX(l10)) continue;
        } else i10 = o10.action;
        "function" == typeof i10 ? n10[r10 + 1] = i10 : (n10.splice(r10, 3), r10 -= 3), dl(n10);
      }
    }
  }
  function di() {
    function e10(e11) {
      e11.canIntercept && "react-transition" === e11.info && e11.intercept({ handler: function() {
        return new Promise(function(e12) {
          return l10 = e12;
        });
      }, focusReset: "manual", scroll: "manual" });
    }
    function t10() {
      null !== l10 && (l10(), l10 = null), r10 || setTimeout(n10, 20);
    }
    function n10() {
      if (!r10 && !navigation.transition) {
        var e11 = navigation.currentEntry;
        e11 && null != e11.url && navigation.navigate(e11.url, { state: e11.getState(), info: "react-transition", history: "replace" });
      }
    }
    if ("object" == typeof navigation) {
      var r10 = false, l10 = null;
      return navigation.addEventListener("navigate", e10), navigation.addEventListener("navigatesuccess", t10), navigation.addEventListener("navigateerror", t10), setTimeout(n10, 100), function() {
        r10 = true, navigation.removeEventListener("navigate", e10), navigation.removeEventListener("navigatesuccess", t10), navigation.removeEventListener("navigateerror", t10), null !== l10 && (l10(), l10 = null);
      };
    }
  }
  function du(e10) {
    this._internalRoot = e10;
  }
  function ds(e10) {
    this._internalRoot = e10;
  }
  ds.prototype.render = du.prototype.render = function(e10) {
    var t10 = this._internalRoot;
    if (null === t10) throw Error(u(409));
    fj(t10.current, sl(), e10, t10, null, null);
  }, ds.prototype.unmount = du.prototype.unmount = function() {
    var e10 = this._internalRoot;
    if (null !== e10) {
      this._internalRoot = null;
      var t10 = e10.containerInfo;
      fj(e10.current, 2, null, e10, null, null), sf(), t10[eG] = null;
    }
  }, ds.prototype.unstable_scheduleHydration = function(e10) {
    if (e10) {
      var t10 = eW();
      e10 = { blockedOn: null, target: e10, priority: t10 };
      for (var n10 = 0; n10 < f4.length && 0 !== t10 && t10 < f4[n10].priority; n10++) ;
      f4.splice(n10, 0, e10), 0 === n10 && f7(e10);
    }
  };
  var dc = o.version;
  if ("19.3.0-canary-278794d7-20261002" !== dc) throw Error(u(527, dc, "19.3.0-canary-278794d7-20261002"));
  if (Y.findDOMNode = function(e10) {
    var t10 = e10._reactInternals;
    if (void 0 === t10) {
      if ("function" == typeof e10.render) throw Error(u(188));
      throw Error(u(268, e10 = Object.keys(e10).join(",")));
    }
    return null === (e10 = null !== (e10 = (function(e11) {
      var t11 = e11.alternate;
      if (!t11) {
        if (null === (t11 = c(e11))) throw Error(u(188));
        return t11 !== e11 ? null : e11;
      }
      for (var n10 = e11, r10 = t11; ; ) {
        var l10 = n10.return;
        if (null === l10) break;
        var a10 = l10.alternate;
        if (null === a10) {
          if (null !== (r10 = l10.return)) {
            n10 = r10;
            continue;
          }
          break;
        }
        if (l10.child === a10.child) {
          for (a10 = l10.child; a10; ) {
            if (a10 === n10) return p(l10), e11;
            if (a10 === r10) return p(l10), t11;
            a10 = a10.sibling;
          }
          throw Error(u(188));
        }
        if (n10.return !== r10.return) n10 = l10, r10 = a10;
        else {
          for (var o10 = false, i10 = l10.child; i10; ) {
            if (i10 === n10) {
              o10 = true, n10 = l10, r10 = a10;
              break;
            }
            if (i10 === r10) {
              o10 = true, r10 = l10, n10 = a10;
              break;
            }
            i10 = i10.sibling;
          }
          if (!o10) {
            for (i10 = a10.child; i10; ) {
              if (i10 === n10) {
                o10 = true, n10 = a10, r10 = l10;
                break;
              }
              if (i10 === r10) {
                o10 = true, r10 = a10, n10 = l10;
                break;
              }
              i10 = i10.sibling;
            }
            if (!o10) throw Error(u(189));
          }
        }
        if (n10.alternate !== r10) throw Error(u(190));
      }
      if (3 !== n10.tag) throw Error(u(188));
      return n10.stateNode.current === n10 ? e11 : t11;
    })(t10)) ? (function e11(t11) {
      var n10 = t11.tag;
      if (5 === n10 || 26 === n10 || 27 === n10 || 6 === n10) return t11;
      for (t11 = t11.child; null !== t11; ) {
        if (null !== (n10 = e11(t11))) return n10;
        t11 = t11.sibling;
      }
      return null;
    })(e10) : null) ? null : e10.stateNode;
  }, "u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var df = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!df.isDisabled && df.supportsFiber) try {
      eN = df.inject({ bundleType: 0, version: "19.3.0-canary-278794d7-20261002", rendererPackageName: "react-dom", currentDispatcherRef: K, reconcilerVersion: "19.3.0-canary-278794d7-20261002" }), eP = df;
    } catch (e10) {
    }
  }
  n.createRoot = function(e10, t10) {
    if (!s(e10)) throw Error(u(299));
    var n10 = false, r10 = "", l10 = oA, a10 = oj, o10 = oU;
    return null != t10 && (true === t10.unstable_strictMode && (n10 = true), void 0 !== t10.identifierPrefix && (r10 = t10.identifierPrefix), void 0 !== t10.onUncaughtError && (l10 = t10.onUncaughtError), void 0 !== t10.onCaughtError && (a10 = t10.onCaughtError), void 0 !== t10.onRecoverableError && (o10 = t10.onRecoverableError)), t10 = fA(e10, 1, false, null, null, n10, r10, null, l10, a10, o10, di), e10[eG] = t10.current, ce(e10), new du(t10);
  }, n.hydrateRoot = function(e10, t10, n10) {
    if (!s(e10)) throw Error(u(299));
    var r10, l10 = false, a10 = "", o10 = oA, i10 = oj, c10 = oU, f10 = null;
    return null != n10 && (true === n10.unstable_strictMode && (l10 = true), void 0 !== n10.identifierPrefix && (a10 = n10.identifierPrefix), void 0 !== n10.onUncaughtError && (o10 = n10.onUncaughtError), void 0 !== n10.onCaughtError && (i10 = n10.onCaughtError), void 0 !== n10.onRecoverableError && (c10 = n10.onRecoverableError), void 0 !== n10.formState && (f10 = n10.formState)), (t10 = fA(e10, 1, true, t10, null != n10 ? n10 : null, l10, a10, f10, o10, i10, c10, di)).context = (r10 = null, rS), n10 = t10.current, (a10 = lX(l10 = e$(l10 = sl()))).callback = null, lG(n10, a10, l10), n10 = l10, t10.current.lanes = n10, eU(t10, n10), sq(t10), e10[eG] = t10.current, ce(e10), new ds(t10);
  }, n.version = "19.3.0-canary-278794d7-20261002";
}, 87649, (e, t, n) => {
  e.i(57684), !(function e2() {
    if ("u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e2);
    } catch (e3) {
      console.error(e3);
    }
  })(), t.exports = e.r(71881);
}, 92712, (e, t, n) => {
  function r(e2, t2) {
    var n2 = e2.length;
    for (e2.push(t2); 0 < n2; ) {
      var r2 = n2 - 1 >>> 1, l2 = e2[r2];
      if (0 < o(l2, t2)) e2[r2] = t2, e2[n2] = l2, n2 = r2;
      else break;
    }
  }
  function l(e2) {
    return 0 === e2.length ? null : e2[0];
  }
  function a(e2) {
    if (0 === e2.length) return null;
    var t2 = e2[0], n2 = e2.pop();
    if (n2 !== t2) {
      e2[0] = n2;
      for (var r2 = 0, l2 = e2.length, a2 = l2 >>> 1; r2 < a2; ) {
        var i2 = 2 * (r2 + 1) - 1, u2 = e2[i2], s2 = i2 + 1, c2 = e2[s2];
        if (0 > o(u2, n2)) s2 < l2 && 0 > o(c2, u2) ? (e2[r2] = c2, e2[s2] = n2, r2 = s2) : (e2[r2] = u2, e2[i2] = n2, r2 = i2);
        else if (s2 < l2 && 0 > o(c2, n2)) e2[r2] = c2, e2[s2] = n2, r2 = s2;
        else break;
      }
    }
    return t2;
  }
  function o(e2, t2) {
    var n2 = e2.sortIndex - t2.sortIndex;
    return 0 !== n2 ? n2 : e2.id - t2.id;
  }
  if (n.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now) {
    var i, u = performance;
    n.unstable_now = function() {
      return u.now();
    };
  } else {
    var s = Date, c = s.now();
    n.unstable_now = function() {
      return s.now() - c;
    };
  }
  var f = [], d = [], p = 1, m = null, h = 3, g = false, v = false, y = false, b = false, w = "function" == typeof setTimeout ? setTimeout : null, k = "function" == typeof clearTimeout ? clearTimeout : null, S = "u" > typeof setImmediate ? setImmediate : null;
  function E(e2) {
    for (var t2 = l(d); null !== t2; ) {
      if (null === t2.callback) a(d);
      else if (t2.startTime <= e2) a(d), t2.sortIndex = t2.expirationTime, r(f, t2);
      else break;
      t2 = l(d);
    }
  }
  function x(e2) {
    if (y = false, E(e2), !v) if (null !== l(f)) v = true, _ || (_ = true, i());
    else {
      var t2 = l(d);
      null !== t2 && M(x, t2.startTime - e2);
    }
  }
  var _ = false, N = -1, P = 5, C = -1;
  function T() {
    return !!b || !(n.unstable_now() - C < P);
  }
  function z() {
    if (b = false, _) {
      var e2 = n.unstable_now();
      C = e2;
      var t2 = true;
      try {
        e: {
          v = false, y && (y = false, k(N), N = -1), g = true;
          var r2 = h;
          try {
            t: {
              for (E(e2), m = l(f); null !== m && !(m.expirationTime > e2 && T()); ) {
                var o2 = m.callback;
                if ("function" == typeof o2) {
                  m.callback = null, h = m.priorityLevel;
                  var u2 = o2(m.expirationTime <= e2);
                  if (e2 = n.unstable_now(), "function" == typeof u2) {
                    m.callback = u2, E(e2), t2 = true;
                    break t;
                  }
                  m === l(f) && a(f), E(e2);
                } else a(f);
                m = l(f);
              }
              if (null !== m) t2 = true;
              else {
                var s2 = l(d);
                null !== s2 && M(x, s2.startTime - e2), t2 = false;
              }
            }
            break e;
          } finally {
            m = null, h = r2, g = false;
          }
        }
      } finally {
        t2 ? i() : _ = false;
      }
    }
  }
  if ("function" == typeof S) i = function() {
    S(z);
  };
  else if ("u" > typeof MessageChannel) {
    var O = new MessageChannel(), L = O.port2;
    O.port1.onmessage = z, i = function() {
      L.postMessage(null);
    };
  } else i = function() {
    w(z, 0);
  };
  function M(e2, t2) {
    N = w(function() {
      e2(n.unstable_now());
    }, t2);
  }
  n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(e2) {
    e2.callback = null;
  }, n.unstable_forceFrameRate = function(e2) {
    0 > e2 || 125 < e2 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < e2 ? Math.floor(1e3 / e2) : 5;
  }, n.unstable_getCurrentPriorityLevel = function() {
    return h;
  }, n.unstable_next = function(e2) {
    switch (h) {
      case 1:
      case 2:
      case 3:
        var t2 = 3;
        break;
      default:
        t2 = h;
    }
    var n2 = h;
    h = t2;
    try {
      return e2();
    } finally {
      h = n2;
    }
  }, n.unstable_requestPaint = function() {
    b = true;
  }, n.unstable_runWithPriority = function(e2, t2) {
    switch (e2) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e2 = 3;
    }
    var n2 = h;
    h = e2;
    try {
      return t2();
    } finally {
      h = n2;
    }
  }, n.unstable_scheduleCallback = function(e2, t2, a2) {
    var o2 = n.unstable_now();
    switch (a2 = "object" == typeof a2 && null !== a2 && "number" == typeof (a2 = a2.delay) && 0 < a2 ? o2 + a2 : o2, e2) {
      case 1:
        var u2 = -1;
        break;
      case 2:
        u2 = 250;
        break;
      case 5:
        u2 = 1073741823;
        break;
      case 4:
        u2 = 1e4;
        break;
      default:
        u2 = 5e3;
    }
    return u2 = a2 + u2, e2 = { id: p++, callback: t2, priorityLevel: e2, startTime: a2, expirationTime: u2, sortIndex: -1 }, a2 > o2 ? (e2.sortIndex = a2, r(d, e2), null === l(f) && e2 === l(d) && (y ? (k(N), N = -1) : y = true, M(x, a2 - o2))) : (e2.sortIndex = u2, r(f, e2), v || g || (v = true, _ || (_ = true, i()))), e2;
  }, n.unstable_shouldYield = T, n.unstable_wrapCallback = function(e2) {
    var t2 = h;
    return function() {
      var n2 = h;
      h = t2;
      try {
        return e2.apply(this, arguments);
      } finally {
        h = n2;
      }
    };
  };
}, 41320, (e, t, n) => {
  e.i(57684), t.exports = e.r(92712);
}, 39494, (e, t, n) => {
  e.i(57684), Object.defineProperty(n, "__esModule", { value: true });
  var r = { default: function() {
    return o;
  }, getProperError: function() {
    return i;
  } };
  for (var l in r) Object.defineProperty(n, l, { enumerable: true, get: r[l] });
  let a = e.r(50685);
  function o(e2) {
    return "object" == typeof e2 && null !== e2 && "name" in e2 && "message" in e2;
  }
  function i(e2) {
    let t2;
    return o(e2) ? e2 : Error((0, a.isPlainObject)(e2) ? (t2 = /* @__PURE__ */ new WeakSet(), JSON.stringify(e2, (e3, n2) => {
      if ("object" == typeof n2 && null !== n2) {
        if (t2.has(n2)) return "[Circular]";
        t2.add(n2);
      }
      return n2;
    })) : e2 + "");
  }
}, 65601, (e, t, n) => {
  e.i(57684);
  {
    let e2 = {};
    t.exports = Array.isArray(e2) ? e2 : [e2];
  }
}, 50685, (e, t, n) => {
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { getObjectClassLabel: function() {
    return a;
  }, isPlainObject: function() {
    return o;
  } };
  for (var l in r) Object.defineProperty(n, l, { enumerable: true, get: r[l] });
  function a(e2) {
    return Object.prototype.toString.call(e2);
  }
  function o(e2) {
    if ("[object Object]" !== a(e2)) return false;
    let t2 = Object.getPrototypeOf(e2);
    return null === t2 || t2.hasOwnProperty("isPrototypeOf");
  }
}], 4416, (e, t, n) => {
  "trimStart" in String.prototype || (String.prototype.trimStart = String.prototype.trimLeft), "trimEnd" in String.prototype || (String.prototype.trimEnd = String.prototype.trimRight), "description" in Symbol.prototype || Object.defineProperty(Symbol.prototype, "description", { configurable: true, get: function() {
    var e2 = /\((.*)\)/.exec(this.toString());
    return e2 ? e2[1] : void 0;
  } }), Array.prototype.flat || (Array.prototype.flat = function(e2, t2) {
    return t2 = this.concat.apply([], this), e2 > 1 && t2.some(Array.isArray) ? t2.flat(e2 - 1) : t2;
  }, Array.prototype.flatMap = function(e2, t2) {
    return this.map(e2, t2).flat();
  }), Promise.prototype.finally || (Promise.prototype.finally = function(e2) {
    if ("function" != typeof e2) return this.then(e2, e2);
    var t2 = this.constructor || Promise;
    return this.then(function(n2) {
      return t2.resolve(e2()).then(function() {
        return n2;
      });
    }, function(n2) {
      return t2.resolve(e2()).then(function() {
        throw n2;
      });
    });
  }), Object.fromEntries || (Object.fromEntries = function(e2) {
    return Array.from(e2).reduce(function(e3, t2) {
      return e3[t2[0]] = t2[1], e3;
    }, {});
  }), Array.prototype.at || (Array.prototype.at = function(e2) {
    var t2 = Math.trunc(e2) || 0;
    if (t2 < 0 && (t2 += this.length), !(t2 < 0 || t2 >= this.length)) return this[t2];
  }), Object.hasOwn || (Object.hasOwn = function(e2, t2) {
    if (null == e2) throw TypeError("Cannot convert undefined or null to object");
    return Object.prototype.hasOwnProperty.call(Object(e2), t2);
  }), "canParse" in URL || (URL.canParse = function(e2, t2) {
    try {
      return new URL(e2, t2), true;
    } catch (e3) {
      return false;
    }
  });
}]);
