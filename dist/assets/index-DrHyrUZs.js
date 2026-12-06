(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const v of document.querySelectorAll('link[rel="modulepreload"]')) f(v);
  new MutationObserver((v) => {
    for (const h of v)
      if (h.type === "childList")
        for (const j of h.addedNodes)
          j.tagName === "LINK" && j.rel === "modulepreload" && f(j);
  }).observe(document, { childList: !0, subtree: !0 });
  function d(v) {
    const h = {};
    return (
      v.integrity && (h.integrity = v.integrity),
      v.referrerPolicy && (h.referrerPolicy = v.referrerPolicy),
      v.crossOrigin === "use-credentials"
        ? (h.credentials = "include")
        : v.crossOrigin === "anonymous"
          ? (h.credentials = "omit")
          : (h.credentials = "same-origin"),
      h
    );
  }
  function f(v) {
    if (v.ep) return;
    v.ep = !0;
    const h = d(v);
    fetch(v.href, h);
  }
})();
function Qv(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default")
    ? c.default
    : c;
}
var mr = { exports: {} },
  Eu = {};
var vv;
function ip() {
  if (vv) return Eu;
  vv = 1;
  var c = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function d(f, v, h) {
    var j = null;
    if (
      (h !== void 0 && (j = "" + h),
      v.key !== void 0 && (j = "" + v.key),
      "key" in v)
    ) {
      h = {};
      for (var O in v) O !== "key" && (h[O] = v[O]);
    } else h = v;
    return (
      (v = h.ref),
      { $$typeof: c, type: f, key: j, ref: v !== void 0 ? v : null, props: h }
    );
  }
  return ((Eu.Fragment = r), (Eu.jsx = d), (Eu.jsxs = d), Eu);
}
var yv;
function cp() {
  return (yv || ((yv = 1), (mr.exports = ip())), mr.exports);
}
var i = cp(),
  vr = { exports: {} },
  se = {};
var gv;
function sp() {
  if (gv) return se;
  gv = 1;
  var c = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    d = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    v = Symbol.for("react.profiler"),
    h = Symbol.for("react.consumer"),
    j = Symbol.for("react.context"),
    O = Symbol.for("react.forward_ref"),
    E = Symbol.for("react.suspense"),
    M = Symbol.for("react.memo"),
    z = Symbol.for("react.lazy"),
    g = Symbol.for("react.activity"),
    U = Symbol.for("react.view_transition"),
    G = Symbol.iterator;
  function V(p) {
    return p === null || typeof p != "object"
      ? null
      : ((p = (G && p[G]) || p["@@iterator"]),
        typeof p == "function" ? p : null);
  }
  var W = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    w = Object.assign,
    J = {};
  function K(p, B, P) {
    ((this.props = p),
      (this.context = B),
      (this.refs = J),
      (this.updater = P || W));
  }
  ((K.prototype.isReactComponent = {}),
    (K.prototype.setState = function (p, B) {
      if (typeof p != "object" && typeof p != "function" && p != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, p, B, "setState");
    }),
    (K.prototype.forceUpdate = function (p) {
      this.updater.enqueueForceUpdate(this, p, "forceUpdate");
    }));
  function Q() {}
  Q.prototype = K.prototype;
  function q(p, B, P) {
    ((this.props = p),
      (this.context = B),
      (this.refs = J),
      (this.updater = P || W));
  }
  var H = (q.prototype = new Q());
  ((H.constructor = q), w(H, K.prototype), (H.isPureReactComponent = !0));
  var D = Array.isArray;
  function L() {}
  var k = { H: null, A: null, T: null, S: null },
    Ce = Object.prototype.hasOwnProperty;
  function ue(p, B, P) {
    var ee = P.ref;
    return {
      $$typeof: c,
      type: p,
      key: B,
      ref: ee !== void 0 ? ee : null,
      props: P,
    };
  }
  function de(p, B) {
    return ue(p.type, B, p.props);
  }
  function fe(p) {
    return typeof p == "object" && p !== null && p.$$typeof === c;
  }
  function Be(p) {
    var B = { "=": "=0", ":": "=2" };
    return (
      "$" +
      p.replace(/[=:]/g, function (P) {
        return B[P];
      })
    );
  }
  var Wt = /\/+/g;
  function qe(p, B) {
    return typeof p == "object" && p !== null && p.key != null
      ? Be("" + p.key)
      : B.toString(36);
  }
  function Z(p) {
    switch (p.status) {
      case "fulfilled":
        return p.value;
      case "rejected":
        throw p.reason;
      default:
        switch (
          (typeof p.status == "string"
            ? p.then(L, L)
            : ((p.status = "pending"),
              p.then(
                function (B) {
                  p.status === "pending" &&
                    ((p.status = "fulfilled"), (p.value = B));
                },
                function (B) {
                  p.status === "pending" &&
                    ((p.status = "rejected"), (p.reason = B));
                },
              )),
          p.status)
        ) {
          case "fulfilled":
            return p.value;
          case "rejected":
            throw p.reason;
        }
    }
    throw p;
  }
  function ae(p, B, P, ee, be) {
    var Se = typeof p;
    (Se === "undefined" || Se === "boolean") && (p = null);
    var xe = !1;
    if (p === null) xe = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (p.$$typeof) {
            case c:
            case r:
              xe = !0;
              break;
            case z:
              return ((xe = p._init), ae(xe(p._payload), B, P, ee, be));
          }
      }
    if (xe)
      return (
        (be = be(p)),
        (xe = ee === "" ? "." + qe(p, 0) : ee),
        D(be)
          ? ((P = ""),
            xe != null && (P = xe.replace(Wt, "$&/") + "/"),
            ae(be, B, P, "", function (ml) {
              return ml;
            }))
          : be != null &&
            (fe(be) &&
              (be = de(
                be,
                P +
                  (be.key == null || (p && p.key === be.key)
                    ? ""
                    : ("" + be.key).replace(Wt, "$&/") + "/") +
                  xe,
              )),
            B.push(be)),
        1
      );
    xe = 0;
    var I = ee === "" ? "." : ee + ":";
    if (D(p))
      for (var ce = 0; ce < p.length; ce++)
        ((ee = p[ce]), (Se = I + qe(ee, ce)), (xe += ae(ee, B, P, Se, be)));
    else if (((ce = V(p)), typeof ce == "function"))
      for (p = ce.call(p), ce = 0; !(ee = p.next()).done; )
        ((ee = ee.value),
          (Se = I + qe(ee, ce++)),
          (xe += ae(ee, B, P, Se, be)));
    else if (Se === "object") {
      if (typeof p.then == "function") return ae(Z(p), B, P, ee, be);
      throw (
        (B = String(p)),
        Error(
          "Objects are not valid as a React child (found: " +
            (B === "[object Object]"
              ? "object with keys {" + Object.keys(p).join(", ") + "}"
              : B) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return xe;
  }
  function ie(p, B, P) {
    if (p == null) return p;
    var ee = [],
      be = 0;
    return (
      ae(p, ee, "", "", function (Se) {
        return B.call(P, Se, be++);
      }),
      ee
    );
  }
  function R(p) {
    if (p._status === -1) {
      var B = p._result,
        P = B();
      (P.then(
        function (ee) {
          (p._status === 0 || p._status === -1) &&
            ((p._status = 1),
            (p._result = ee),
            P.status === void 0 && ((P.status = "fulfilled"), (P.value = ee)));
        },
        function (ee) {
          (p._status === 0 || p._status === -1) &&
            ((p._status = 2),
            (p._result = ee),
            P.status === void 0 && ((P.status = "rejected"), (P.reason = ee)));
        },
      ),
        p._status === -1 && ((p._status = 0), (p._result = P)));
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var le =
    typeof reportError == "function"
      ? reportError
      : function (p) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var B = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof p == "object" &&
                p !== null &&
                typeof p.message == "string"
                  ? String(p.message)
                  : String(p),
              error: p,
            });
            if (!window.dispatchEvent(B)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", p);
            return;
          }
          console.error(p);
        };
  function Ve(p) {
    var B = k.T,
      P = {};
    ((P.types = B !== null ? B.types : null), (k.T = P));
    try {
      var ee = p(),
        be = k.S;
      (be !== null && be(P, ee),
        typeof ee == "object" &&
          ee !== null &&
          typeof ee.then == "function" &&
          ee.then(L, le));
    } catch (Se) {
      le(Se);
    } finally {
      (B !== null && P.types !== null && (B.types = P.types), (k.T = B));
    }
  }
  function Pe(p) {
    var B = k.T;
    if (B !== null) {
      var P = B.types;
      P === null ? (B.types = [p]) : P.indexOf(p) === -1 && P.push(p);
    } else Ve(Pe.bind(null, p));
  }
  var Rt = {
    map: ie,
    forEach: function (p, B, P) {
      ie(
        p,
        function () {
          B.apply(this, arguments);
        },
        P,
      );
    },
    count: function (p) {
      var B = 0;
      return (
        ie(p, function () {
          B++;
        }),
        B
      );
    },
    toArray: function (p) {
      return (
        ie(p, function (B) {
          return B;
        }) || []
      );
    },
    only: function (p) {
      if (!fe(p))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return p;
    },
  };
  return (
    (se.Activity = g),
    (se.Children = Rt),
    (se.Component = K),
    (se.Fragment = d),
    (se.Profiler = v),
    (se.PureComponent = q),
    (se.StrictMode = f),
    (se.Suspense = E),
    (se.ViewTransition = U),
    (se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k),
    (se.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (p) {
        return k.H.useMemoCache(p);
      },
    }),
    (se.addTransitionType = Pe),
    (se.cache = function (p) {
      return function () {
        return p.apply(null, arguments);
      };
    }),
    (se.cacheSignal = function () {
      return null;
    }),
    (se.cloneElement = function (p, B, P) {
      if (p == null)
        throw Error(
          "The argument must be a React element, but you passed " + p + ".",
        );
      var ee = w({}, p.props),
        be = p.key;
      if (B != null)
        for (Se in (B.key !== void 0 && (be = "" + B.key), B))
          !Ce.call(B, Se) ||
            Se === "key" ||
            Se === "__self" ||
            Se === "__source" ||
            (Se === "ref" && B.ref === void 0) ||
            (ee[Se] = B[Se]);
      var Se = arguments.length - 2;
      if (Se === 1) ee.children = P;
      else if (1 < Se) {
        for (var xe = Array(Se), I = 0; I < Se; I++) xe[I] = arguments[I + 2];
        ee.children = xe;
      }
      return ue(p.type, be, ee);
    }),
    (se.createContext = function (p) {
      return (
        (p = {
          $$typeof: j,
          _currentValue: p,
          _currentValue2: p,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (p.Provider = p),
        (p.Consumer = { $$typeof: h, _context: p }),
        p
      );
    }),
    (se.createElement = function (p, B, P) {
      var ee,
        be = {},
        Se = null;
      if (B != null)
        for (ee in (B.key !== void 0 && (Se = "" + B.key), B))
          Ce.call(B, ee) &&
            ee !== "key" &&
            ee !== "__self" &&
            ee !== "__source" &&
            (be[ee] = B[ee]);
      var xe = arguments.length - 2;
      if (xe === 1) be.children = P;
      else if (1 < xe) {
        for (var I = Array(xe), ce = 0; ce < xe; ce++)
          I[ce] = arguments[ce + 2];
        be.children = I;
      }
      if (p && p.defaultProps)
        for (ee in ((xe = p.defaultProps), xe))
          be[ee] === void 0 && (be[ee] = xe[ee]);
      return ue(p, Se, be);
    }),
    (se.createRef = function () {
      return { current: null };
    }),
    (se.forwardRef = function (p) {
      return { $$typeof: O, render: p };
    }),
    (se.isValidElement = fe),
    (se.lazy = function (p) {
      return { $$typeof: z, _payload: { _status: -1, _result: p }, _init: R };
    }),
    (se.memo = function (p, B) {
      return { $$typeof: M, type: p, compare: B === void 0 ? null : B };
    }),
    (se.startTransition = Ve),
    (se.unstable_useCacheRefresh = function () {
      return k.H.useCacheRefresh();
    }),
    (se.use = function (p) {
      return k.H.use(p);
    }),
    (se.useActionState = function (p, B, P) {
      return k.H.useActionState(p, B, P);
    }),
    (se.useCallback = function (p, B) {
      return k.H.useCallback(p, B);
    }),
    (se.useContext = function (p) {
      return k.H.useContext(p);
    }),
    (se.useDebugValue = function () {}),
    (se.useDeferredValue = function (p, B) {
      return k.H.useDeferredValue(p, B);
    }),
    (se.useEffect = function (p, B) {
      return k.H.useEffect(p, B);
    }),
    (se.useEffectEvent = function (p) {
      return k.H.useEffectEvent(p);
    }),
    (se.useId = function () {
      return k.H.useId();
    }),
    (se.useImperativeHandle = function (p, B, P) {
      return k.H.useImperativeHandle(p, B, P);
    }),
    (se.useInsertionEffect = function (p, B) {
      return k.H.useInsertionEffect(p, B);
    }),
    (se.useLayoutEffect = function (p, B) {
      return k.H.useLayoutEffect(p, B);
    }),
    (se.useMemo = function (p, B) {
      return k.H.useMemo(p, B);
    }),
    (se.useOptimistic = function (p, B) {
      return k.H.useOptimistic(p, B);
    }),
    (se.useReducer = function (p, B, P) {
      return k.H.useReducer(p, B, P);
    }),
    (se.useRef = function (p) {
      return k.H.useRef(p);
    }),
    (se.useState = function (p) {
      return k.H.useState(p);
    }),
    (se.useSyncExternalStore = function (p, B, P) {
      return k.H.useSyncExternalStore(p, B, P);
    }),
    (se.useTransition = function () {
      return k.H.useTransition();
    }),
    (se.version = "19.3.1"),
    se
  );
}
var pv;
function Ec() {
  return (pv || ((pv = 1), (vr.exports = sp())), vr.exports);
}
var Y = Ec();
const fp = Qv(Y);
var yr = { exports: {} },
  Tu = {},
  gr = { exports: {} },
  pr = {};
var bv;
function rp() {
  return (
    bv ||
      ((bv = 1),
      (function (c) {
        function r(Z, ae) {
          var ie = Z.length;
          Z.push(ae);
          e: for (; 0 < ie; ) {
            var R = (ie - 1) >>> 1,
              le = Z[R];
            if (0 < v(le, ae)) ((Z[R] = ae), (Z[ie] = le), (ie = R));
            else break e;
          }
        }
        function d(Z) {
          return Z.length === 0 ? null : Z[0];
        }
        function f(Z) {
          if (Z.length === 0) return null;
          var ae = Z[0],
            ie = Z.pop();
          if (ie !== ae) {
            Z[0] = ie;
            e: for (var R = 0, le = Z.length, Ve = le >>> 1; R < Ve; ) {
              var Pe = 2 * (R + 1) - 1,
                Rt = Z[Pe],
                p = Pe + 1,
                B = Z[p];
              if (0 > v(Rt, ie))
                p < le && 0 > v(B, Rt)
                  ? ((Z[R] = B), (Z[p] = ie), (R = p))
                  : ((Z[R] = Rt), (Z[Pe] = ie), (R = Pe));
              else if (p < le && 0 > v(B, ie))
                ((Z[R] = B), (Z[p] = ie), (R = p));
              else break e;
            }
          }
          return ae;
        }
        function v(Z, ae) {
          var ie = Z.sortIndex - ae.sortIndex;
          return ie !== 0 ? ie : Z.id - ae.id;
        }
        if (
          ((c.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var h = performance;
          c.unstable_now = function () {
            return h.now();
          };
        } else {
          var j = Date,
            O = j.now();
          c.unstable_now = function () {
            return j.now() - O;
          };
        }
        var E = [],
          M = [],
          z = 1,
          g = null,
          U = 3,
          G = !1,
          V = !1,
          W = !1,
          w = !1,
          J = typeof setTimeout == "function" ? setTimeout : null,
          K = typeof clearTimeout == "function" ? clearTimeout : null,
          Q = typeof setImmediate < "u" ? setImmediate : null;
        function q(Z) {
          for (var ae = d(M); ae !== null; ) {
            if (ae.callback === null) f(M);
            else if (ae.startTime <= Z)
              (f(M), (ae.sortIndex = ae.expirationTime), r(E, ae));
            else break;
            ae = d(M);
          }
        }
        function H(Z) {
          if (((W = !1), q(Z), !V))
            if (d(E) !== null) ((V = !0), D || ((D = !0), fe()));
            else {
              var ae = d(M);
              ae !== null && qe(H, ae.startTime - Z);
            }
        }
        var D = !1,
          L = -1,
          k = 5,
          Ce = -1;
        function ue() {
          return w ? !0 : !(c.unstable_now() - Ce < k);
        }
        function de() {
          if (((w = !1), D)) {
            var Z = c.unstable_now();
            Ce = Z;
            var ae = !0;
            try {
              e: {
                ((V = !1), W && ((W = !1), K(L), (L = -1)), (G = !0));
                var ie = U;
                try {
                  t: {
                    for (
                      q(Z), g = d(E);
                      g !== null && !(g.expirationTime > Z && ue());
                    ) {
                      var R = g.callback;
                      if (typeof R == "function") {
                        ((g.callback = null), (U = g.priorityLevel));
                        var le = R(g.expirationTime <= Z);
                        if (((Z = c.unstable_now()), typeof le == "function")) {
                          ((g.callback = le), q(Z), (ae = !0));
                          break t;
                        }
                        (g === d(E) && f(E), q(Z));
                      } else f(E);
                      g = d(E);
                    }
                    if (g !== null) ae = !0;
                    else {
                      var Ve = d(M);
                      (Ve !== null && qe(H, Ve.startTime - Z), (ae = !1));
                    }
                  }
                  break e;
                } finally {
                  ((g = null), (U = ie), (G = !1));
                }
                ae = void 0;
              }
            } finally {
              ae ? fe() : (D = !1);
            }
          }
        }
        var fe;
        if (typeof Q == "function")
          fe = function () {
            Q(de);
          };
        else if (typeof MessageChannel < "u") {
          var Be = new MessageChannel(),
            Wt = Be.port2;
          ((Be.port1.onmessage = de),
            (fe = function () {
              Wt.postMessage(null);
            }));
        } else
          fe = function () {
            J(de, 0);
          };
        function qe(Z, ae) {
          L = J(function () {
            Z(c.unstable_now());
          }, ae);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (Z) {
            Z.callback = null;
          }),
          (c.unstable_forceFrameRate = function (Z) {
            0 > Z || 125 < Z
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (k = 0 < Z ? Math.floor(1e3 / Z) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return U;
          }),
          (c.unstable_next = function (Z) {
            switch (U) {
              case 1:
              case 2:
              case 3:
                var ae = 3;
                break;
              default:
                ae = U;
            }
            var ie = U;
            U = ae;
            try {
              return Z();
            } finally {
              U = ie;
            }
          }),
          (c.unstable_requestPaint = function () {
            w = !0;
          }),
          (c.unstable_runWithPriority = function (Z, ae) {
            switch (Z) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                Z = 3;
            }
            var ie = U;
            U = Z;
            try {
              return ae();
            } finally {
              U = ie;
            }
          }),
          (c.unstable_scheduleCallback = function (Z, ae, ie) {
            var R = c.unstable_now();
            switch (
              (typeof ie == "object" && ie !== null
                ? ((ie = ie.delay),
                  (ie = typeof ie == "number" && 0 < ie ? R + ie : R))
                : (ie = R),
              Z)
            ) {
              case 1:
                var le = -1;
                break;
              case 2:
                le = 250;
                break;
              case 5:
                le = 1073741823;
                break;
              case 4:
                le = 1e4;
                break;
              default:
                le = 5e3;
            }
            return (
              (le = ie + le),
              (Z = {
                id: z++,
                callback: ae,
                priorityLevel: Z,
                startTime: ie,
                expirationTime: le,
                sortIndex: -1,
              }),
              ie > R
                ? ((Z.sortIndex = ie),
                  r(M, Z),
                  d(E) === null &&
                    Z === d(M) &&
                    (W ? (K(L), (L = -1)) : (W = !0), qe(H, ie - R)))
                : ((Z.sortIndex = le),
                  r(E, Z),
                  V || G || ((V = !0), D || ((D = !0), fe()))),
              Z
            );
          }),
          (c.unstable_shouldYield = ue),
          (c.unstable_wrapCallback = function (Z) {
            var ae = U;
            return function () {
              var ie = U;
              U = ae;
              try {
                return Z.apply(this, arguments);
              } finally {
                U = ie;
              }
            };
          }));
      })(pr)),
    pr
  );
}
var Sv;
function op() {
  return (Sv || ((Sv = 1), (gr.exports = rp())), gr.exports);
}
var br = { exports: {} },
  ct = {};
var Nv;
function dp() {
  if (Nv) return ct;
  Nv = 1;
  var c = Ec();
  function r(z) {
    var g = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var U = 2; U < arguments.length; U++)
        g += "&args[]=" + encodeURIComponent(arguments[U]);
    }
    return (
      "Minified React error #" +
      z +
      "; visit " +
      g +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d() {}
  var f = {
      d: {
        f: d,
        r: function () {
          throw Error(r(522));
        },
        D: d,
        C: d,
        L: d,
        m: d,
        X: d,
        S: d,
        M: d,
      },
      p: 0,
      findDOMNode: null,
    },
    v = Symbol.for("react.portal"),
    h = Symbol.for("react.recoverable"),
    j = Symbol.for("react.optimistic_key");
  function O(z, g, U) {
    var G =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: v,
      key: G == null ? null : G === j ? j : "" + G,
      children: z,
      containerInfo: g,
      implementation: U,
    };
  }
  var E = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(z, g) {
    if (z === "font") return "";
    if (typeof g == "string") return g === "use-credentials" ? g : "";
  }
  return (
    (ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (ct.browser = function (z) {
      return { $$typeof: h, _reason: z };
    }),
    (ct.createPortal = function (z, g) {
      var U =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
        throw Error(r(299));
      return O(z, g, null, U);
    }),
    (ct.flushSync = function (z) {
      var g = E.T,
        U = f.p;
      try {
        if (((E.T = null), (f.p = 2), z)) return z();
      } finally {
        ((E.T = g), (f.p = U), f.d.f());
      }
    }),
    (ct.preconnect = function (z, g) {
      typeof z == "string" &&
        (g
          ? ((g = g.crossOrigin),
            (g =
              typeof g == "string"
                ? g === "use-credentials"
                  ? g
                  : ""
                : void 0))
          : (g = null),
        f.d.C(z, g));
    }),
    (ct.prefetchDNS = function (z) {
      typeof z == "string" && f.d.D(z);
    }),
    (ct.preinit = function (z, g) {
      if (typeof z == "string" && g && typeof g.as == "string") {
        var U = g.as,
          G = M(U, g.crossOrigin),
          V = typeof g.integrity == "string" ? g.integrity : void 0,
          W = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        U === "style"
          ? f.d.S(z, typeof g.precedence == "string" ? g.precedence : void 0, {
              crossOrigin: G,
              integrity: V,
              fetchPriority: W,
            })
          : U === "script" &&
            f.d.X(z, {
              crossOrigin: G,
              integrity: V,
              fetchPriority: W,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
      }
    }),
    (ct.preinitModule = function (z, g) {
      if (typeof z == "string")
        if (typeof g == "object" && g !== null) {
          if (g.as == null || g.as === "script") {
            var U = M(g.as, g.crossOrigin);
            f.d.M(z, {
              crossOrigin: U,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
              fetchPriority:
                typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
            });
          }
        } else g == null && f.d.M(z);
    }),
    (ct.preload = function (z, g) {
      if (
        typeof z == "string" &&
        typeof g == "object" &&
        g !== null &&
        typeof g.as == "string"
      ) {
        var U = g.as,
          G = M(U, g.crossOrigin);
        f.d.L(z, U, {
          crossOrigin: G,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority:
            typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy:
            typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet:
            typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0,
        });
      }
    }),
    (ct.preloadModule = function (z, g) {
      if (typeof z == "string")
        if (g) {
          var U = M(g.as, g.crossOrigin);
          f.d.m(z, {
            as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
            crossOrigin: U,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority:
              typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          });
        } else f.d.m(z);
    }),
    (ct.requestFormReset = function (z) {
      f.d.r(z);
    }),
    (ct.unstable_batchedUpdates = function (z, g) {
      return z(g);
    }),
    (ct.useFormState = function (z, g, U) {
      return E.H.useFormState(z, g, U);
    }),
    (ct.useFormStatus = function () {
      return E.H.useHostTransitionStatus();
    }),
    (ct.version = "19.3.1"),
    ct
  );
}
var xv;
function hp() {
  if (xv) return br.exports;
  xv = 1;
  function c() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return (c(), (br.exports = dp()), br.exports);
}
var jv;
function mp() {
  if (jv) return Tu;
  jv = 1;
  var c = op(),
    r = Ec(),
    d = hp();
  function f(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function v(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function h(e) {
    for (var t = e, l = t; l && !l.alternate; )
      ((t = l), (t.flags & 4098) !== 0 && (e = t.return), (l = t.return));
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function j(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function O(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function E(e) {
    if (h(e) !== e) throw Error(f(188));
  }
  function M(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = h(e)), t === null)) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return (E(n), e);
          if (u === a) return (E(n), t);
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) ((l = n), (a = u));
      else {
        for (var s = !1, o = n.child; o; ) {
          if (o === l) {
            ((s = !0), (l = n), (a = u));
            break;
          }
          if (o === a) {
            ((s = !0), (a = n), (l = u));
            break;
          }
          o = o.sibling;
        }
        if (!s) {
          for (o = u.child; o; ) {
            if (o === l) {
              ((s = !0), (l = u), (a = n));
              break;
            }
            if (o === a) {
              ((s = !0), (a = u), (l = n));
              break;
            }
            o = o.sibling;
          }
          if (!s) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? e : t;
  }
  function z(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = z(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, l, a, n, u) {
    for (; e !== null; ) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, u)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          g(e.child, t, l, a, n, u))
      )
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function U(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function G(e) {
    var t = !1;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27));
    )
      e = e.return;
    return t;
  }
  function V(e) {
    var t = [null, null],
      l = U(e);
    return (l === null || W(t, e, l.child, { foundSelf: !1 }), t);
  }
  function W(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return ((e[1] = l), !0);
        e[0] = l;
      } else if (
        (l.tag !== 22 || l.memoizedState === null) &&
        W(e, t, l.child, a)
      )
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function w(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var J = null,
    K = null;
  function Q(e, t, l) {
    return e === l ? !0 : e === t ? ((J = e), !0) : !1;
  }
  function q(e, t, l) {
    return e === l ? ((K = e), !1) : e === t ? (K !== null && (J = e), !0) : !1;
  }
  function H(e) {
    if (e === null) return null;
    do e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function D(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var u = t; u; u = l(u)) n++;
    for (; 0 < a - n; ) ((e = l(e)), a--);
    for (; 0 < n - a; ) ((t = l(t)), n--);
    for (; a--; ) {
      if (e === t || (t !== null && e === t.alternate)) return e;
      ((e = l(e)), (t = l(t)));
    }
    return null;
  }
  var L = Object.assign,
    k = Symbol.for("react.element"),
    Ce = Symbol.for("react.transitional.element"),
    ue = Symbol.for("react.portal"),
    de = Symbol.for("react.fragment"),
    fe = Symbol.for("react.strict_mode"),
    Be = Symbol.for("react.profiler"),
    Wt = Symbol.for("react.consumer"),
    qe = Symbol.for("react.context"),
    Z = Symbol.for("react.forward_ref"),
    ae = Symbol.for("react.suspense"),
    ie = Symbol.for("react.suspense_list"),
    R = Symbol.for("react.memo"),
    le = Symbol.for("react.lazy"),
    Ve = Symbol.for("react.activity"),
    Pe = Symbol.for("react.legacy_hidden"),
    Rt = Symbol.for("react.memo_cache_sentinel"),
    p = Symbol.for("react.view_transition"),
    B = Symbol.for("react.recoverable"),
    P = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (P && e[P]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case de:
        return "Fragment";
      case Be:
        return "Profiler";
      case fe:
        return "StrictMode";
      case ae:
        return "Suspense";
      case ie:
        return "SuspenseList";
      case Ve:
        return "Activity";
      case p:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ue:
          return "Portal";
        case qe:
          return e.displayName || "Context";
        case Wt:
          return (e._context.displayName || "Context") + ".Consumer";
        case Z:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case R:
          return (
            (t = e.displayName || null),
            t !== null ? t : Se(e.type) || "Memo"
          );
        case le:
          ((t = e._payload), (e = e._init));
          try {
            return Se(e(t));
          } catch {}
      }
    return null;
  }
  var xe = Array.isArray,
    I = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ce = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ml = { pending: !1, data: null, method: null, action: null },
    Mc = [],
    Ra = -1;
  function It(e) {
    return { current: e };
  }
  function et(e) {
    0 > Ra || ((e.current = Mc[Ra]), (Mc[Ra] = null), Ra--);
  }
  function De(e, t) {
    (Ra++, (Mc[Ra] = e.current), (e.current = t));
  }
  var Pt = It(null),
    Cn = It(null),
    Ml = It(null),
    Du = It(null);
  function Mu(e, t) {
    switch ((De(Ml, t), De(Cn, e), De(Pt, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Em(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Em(t)), (e = Tm(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (et(Pt), De(Pt, e));
  }
  function Ua() {
    (et(Pt), et(Cn), et(Ml));
  }
  function Rc(e) {
    var t = e.memoizedState;
    (t !== null && ((xn._currentValue = t.memoizedState), De(Du, e)),
      (t = Pt.current));
    var l = Tm(t, e.type);
    t !== l && (De(Cn, e), De(Pt, l));
  }
  function Ru(e) {
    (Cn.current === e && (et(Pt), et(Cn)),
      Du.current === e && (et(Du), (xn._currentValue = ml)));
  }
  var Uc, Qr;
  function Rl(e) {
    if (Uc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((Uc = (t && t[1]) || ""),
          (Qr =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Uc +
      e +
      Qr
    );
  }
  var wc = !1;
  function Hc(e, t) {
    if (!e || wc) return "";
    wc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var C = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(C.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(C, []);
                } catch (X) {
                  var b = X;
                }
                Reflect.construct(e, [], C);
              } else {
                try {
                  C.call();
                } catch (X) {
                  b = X;
                }
                C = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  (Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (C = !0),
                    new e());
                } finally {
                  C &&
                    (T !== void 0
                      ? Object.defineProperty(e.prototype, "props", T)
                      : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                b = X;
              }
              (C = e()) &&
                typeof C.catch == "function" &&
                C.catch(function () {});
            }
          } catch (X) {
            if (X && b && typeof X.stack == "string") return [X.stack, b.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        s = u[0],
        o = u[1];
      if (s && o) {
        var m = s.split(`
`),
          N = o.split(`
`);
        for (
          n = a = 0;
          a < m.length && !m[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < N.length && !N[n].includes("DetermineComponentFrameRoot"); )
          n++;
        if (a === m.length || n === N.length)
          for (
            a = m.length - 1, n = N.length - 1;
            1 <= a && 0 <= n && m[a] !== N[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || m[a] !== N[n])) {
                  var _ =
                    `
` + m[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      _.includes("<anonymous>") &&
                      (_ = _.replace("<anonymous>", e.displayName)),
                    _
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((wc = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Rl(l) : "";
  }
  function ry(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Rl(e.type);
      case 16:
        return Rl("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Rl("Suspense Fallback")
          : Rl("Suspense");
      case 19:
        return Rl("SuspenseList");
      case 0:
      case 15:
        return Hc(e.type, !1);
      case 11:
        return Hc(e.type.render, !1);
      case 1:
        return Hc(e.type, !0);
      case 31:
        return Rl("Activity");
      case 30:
        return Rl("ViewTransition");
      default:
        return "";
    }
  }
  function Zr(e) {
    try {
      var t = "",
        l = null;
      do ((t += ry(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Bc = Object.prototype.hasOwnProperty,
    qc = c.unstable_scheduleCallback,
    Yc = c.unstable_cancelCallback,
    oy = c.unstable_shouldYield,
    dy = c.unstable_requestPaint,
    Nt = c.unstable_now,
    hy = c.unstable_getCurrentPriorityLevel,
    Kr = c.unstable_ImmediatePriority,
    Jr = c.unstable_UserBlockingPriority,
    Uu = c.unstable_NormalPriority,
    my = c.unstable_LowPriority,
    kr = c.unstable_IdlePriority,
    vy = c.log,
    yy = c.unstable_setDisableYieldValue,
    Dn = null,
    xt = null;
  function Ul(e) {
    if (
      (typeof vy == "function" && yy(e),
      xt && typeof xt.setStrictMode == "function")
    )
      try {
        xt.setStrictMode(Dn, e);
      } catch {}
  }
  var jt = Math.clz32 ? Math.clz32 : by,
    gy = Math.log,
    py = Math.LN2;
  function by(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((gy(e) / py) | 0)) | 0);
  }
  var wu = 256,
    Hu = 262144,
    Bu = 4194304;
  function fa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function qu(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var o = a & 134217727;
    return (
      o !== 0
        ? ((a = o & ~u),
          a !== 0
            ? (n = fa(a))
            : ((s &= o),
              s !== 0
                ? (n = fa(s))
                : l || ((l = o & ~e), l !== 0 && (n = fa(l)))))
        : ((o = a & ~u),
          o !== 0
            ? (n = fa(o))
            : s !== 0
              ? (n = fa(s))
              : l || ((l = a & ~e), l !== 0 && (n = fa(l)))),
      n === 0
        ? 0
        : t !== 0 &&
            t !== n &&
            (t & u) === 0 &&
            ((u = n & -n),
            (l = t & -t),
            u >= l || (u === 32 && (l & 4194048) !== 0))
          ? t
          : n
    );
  }
  function Mn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Fr(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - jt(l),
          n = 1 << a;
        ((t |= e[a]), (l &= ~n));
      }
    return t;
  }
  function Sy(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function $r() {
    var e = Bu;
    return ((Bu <<= 1), (Bu & 62914560) === 0 && (Bu = 4194304), e);
  }
  function Lc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Rn(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Ny(e, t, l, a, n, u) {
    var s = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var o = e.entanglements,
      m = e.expirationTimes,
      N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var _ = 31 - jt(l),
        C = 1 << _;
      ((o[_] = 0), (m[_] = -1));
      var b = N[_];
      if (b !== null)
        for (N[_] = null, _ = 0; _ < b.length; _++) {
          var T = b[_];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~C;
    }
    (a !== 0 && Wr(e, a, 0),
      u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~t)));
  }
  function Wr(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - jt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function Ir(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l; ) {
      var a = 31 - jt(l),
        n = 1 << a;
      ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
    }
  }
  function Pr(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : Gc(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function Gc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Vc(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function eo() {
    var e = ce.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : sv(e.type));
  }
  function to(e, t) {
    var l = ce.p;
    try {
      return ((ce.p = e), t());
    } finally {
      ce.p = l;
    }
  }
  var vl = Math.random().toString(36).slice(2),
    tt = "__reactFiber$" + vl,
    vt = "__reactProps$" + vl,
    wa = "__reactContainer$" + vl,
    lo = "__reactEvents$" + vl,
    xy = "__reactListeners$" + vl,
    jy = "__reactHandles$" + vl,
    ao = "__reactResources$" + vl,
    Un = "__reactMarker$" + vl,
    Yu = "__reactLoad$" + vl;
  function Lu(e) {
    (delete e[tt], delete e[vt], delete e[xy], delete e[jy]);
  }
  function ra(e) {
    var t;
    if ((t = e[tt])) return t;
    for (var l = e.parentNode; l; ) {
      if ((t = l[wa] || l[tt])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = Vm(e); e !== null; ) {
            if ((l = e[tt])) return l;
            e = Vm(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function Ha(e) {
    if ((e = e[tt] || e[wa])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function wn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(f(33));
  }
  function Ba(e) {
    var t = e[ao];
    return (
      t ||
        (t = e[ao] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function ke(e) {
    e[Un] = !0;
  }
  function no(e) {
    e[Yu] = void 0;
  }
  var uo = new Set(),
    io = {};
  function oa(e, t) {
    (qa(e, t), qa(e + "Capture", t));
  }
  function qa(e, t) {
    for (io[e] = t, e = 0; e < t.length; e++) uo.add(t[e]);
  }
  var Ey = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    co = {},
    so = {};
  function Ty(e) {
    return Bc.call(so, e)
      ? !0
      : Bc.call(co, e)
        ? !1
        : Ey.test(e)
          ? (so[e] = !0)
          : ((co[e] = !0), !1);
  }
  var Ne = !1;
  function fo() {
    var e = Ne;
    return ((Ne = !1), e);
  }
  function Gu(e, t, l) {
    if (Ty(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Vu(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function yl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Et(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ro(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function _y(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        u = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (s) {
            ((l = "" + s), u.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (s) {
            l = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Xc(e) {
    if (!e._valueTracker) {
      var t = ro(e) ? "checked" : "value";
      e._valueTracker = _y(e, t, "" + e[t]);
    }
  }
  function oo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      a = "";
    return (
      e && (a = ro(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  var Oy = /[\n"\\]/g;
  function Ut(e) {
    return e.replace(Oy, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Qc(e, t, l, a, n, u, s, o) {
    ((e.name = ""),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Et(t))
          : e.value !== "" + Et(t) && (e.value = "" + Et(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null
        ? s === "number" && e.value == t
          ? Zc(e, Et(e.value))
          : Zc(e, Et(t))
        : l != null
          ? Zc(e, Et(l))
          : a != null && e.removeAttribute("value"),
      n == null && u != null && (e.defaultChecked = !!u),
      n != null &&
        (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (e.name = "" + Et(o))
        : e.removeAttribute("name"));
  }
  function ho(e, t, l, a, n, u, s, o) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (e.type = u),
      t != null || l != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || t != null)) {
        Xc(e);
        return;
      }
      ((l = l != null ? "" + Et(l) : ""),
        (t = t != null ? "" + Et(t) : l),
        o || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = o ? e.checked : !!a),
      (e.defaultChecked = !!a),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (e.name = s),
      Xc(e));
  }
  function Zc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ya(e, t, l, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        ((n = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== n && (e[l].selected = n),
          n && a && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + Et(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function mo(e, t, l) {
    if (
      t != null &&
      ((t = "" + Et(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Et(l) : "";
  }
  function vo(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (xe(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = Et(t)),
      (e.defaultValue = l),
      (a = e.textContent),
      a === l && a !== "" && a !== null && (e.value = a),
      Xc(e));
  }
  function La(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ay = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function yo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || Ay.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function go(e, t, l) {
    if (t != null && typeof t != "object") throw Error(f(62));
    if (((e = e.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""),
          (Ne = !0));
      for (var n in t)
        ((a = t[n]),
          t.hasOwnProperty(n) && l[n] !== a && (yo(e, n, a), (Ne = !0)));
    } else for (var u in t) t.hasOwnProperty(u) && yo(e, u, t[u]);
  }
  function Kc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var zy = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Cy =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Xu(e) {
    return Cy.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function el() {}
  var Jc = null;
  function kc(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Ga = null,
    Va = null;
  function po(e) {
    var t = Ha(e);
    if (t && (e = t.stateNode)) {
      var l = e[vt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Qc(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + Ut("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[vt] || null;
                if (!n) throw Error(f(90));
                Qc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((a = l[t]), a.form === e.form && oo(a));
          }
          break e;
        case "textarea":
          mo(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && Ya(e, !!l.multiple, t, !1));
      }
    }
  }
  var Fc = !1;
  function bo(e, t, l) {
    if (Fc) return e(t, l);
    Fc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((Fc = !1),
        (Ga !== null || Va !== null) &&
          (Xi(), Ga && ((t = Ga), (e = Va), (Va = Ga = null), po(t), e)))
      )
        for (t = 0; t < e.length; t++) po(e[t]);
    }
  }
  function Hn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[vt] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(f(231, t, typeof l));
    return l;
  }
  var gl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    $c = !1;
  if (gl)
    try {
      var Bn = {};
      (Object.defineProperty(Bn, "passive", {
        get: function () {
          $c = !0;
        },
      }),
        window.addEventListener("test", Bn, Bn),
        window.removeEventListener("test", Bn, Bn));
    } catch {
      $c = !1;
    }
  var wl = null,
    Wc = null,
    Qu = null;
  function So() {
    if (Qu) return Qu;
    var e,
      t = Wc,
      l = t.length,
      a,
      n = "value" in wl ? wl.value : wl.textContent,
      u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++);
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[u - a]; a++);
    return (Qu = n.slice(e, 1 < a ? 1 - a : void 0));
  }
  function Zu(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Ku() {
    return !0;
  }
  function No() {
    return !1;
  }
  function rt(e) {
    function t(l, a, n, u, s) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = s),
        (this.currentTarget = null));
      for (var o in e)
        e.hasOwnProperty(o) && ((l = e[o]), (this[o] = l ? l(u) : u[o]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Ku
          : No),
        (this.isPropagationStopped = No),
        this
      );
    }
    return (
      L(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = Ku));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = Ku));
        },
        persist: function () {},
        isPersistent: Ku,
      }),
      t
    );
  }
  var Hl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ju = rt(Hl),
    qn = L({}, Hl, { view: 0, detail: 0 }),
    Dy = rt(qn),
    Ic,
    Pc,
    Yn,
    ku = L({}, qn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: ts,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Yn &&
              (Yn && e.type === "mousemove"
                ? ((Ic = e.screenX - Yn.screenX), (Pc = e.screenY - Yn.screenY))
                : (Pc = Ic = 0),
              (Yn = e)),
            Ic);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Pc;
      },
    }),
    xo = rt(ku),
    My = L({}, ku, { dataTransfer: 0 }),
    Ry = rt(My),
    Uy = L({}, qn, { relatedTarget: 0 }),
    es = rt(Uy),
    wy = L({}, Hl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Hy = rt(wy),
    By = L({}, Hl, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    qy = rt(By),
    Yy = L({}, Hl, { data: 0 }),
    jo = rt(Yy),
    Ly = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Gy = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Vy = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Xy(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Vy[e])
        ? !!t[e]
        : !1;
  }
  function ts() {
    return Xy;
  }
  var Qy = L({}, qn, {
      key: function (e) {
        if (e.key) {
          var t = Ly[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Zu(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? Gy[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ts,
      charCode: function (e) {
        return e.type === "keypress" ? Zu(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Zu(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Zy = rt(Qy),
    Ky = L({}, ku, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Eo = rt(Ky),
    Jy = L({}, Hl, { submitter: 0 }),
    ky = rt(Jy),
    Fy = L({}, qn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ts,
    }),
    $y = rt(Fy),
    Wy = L({}, Hl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Iy = rt(Wy),
    Py = L({}, ku, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    e0 = rt(Py),
    t0 = L({}, Hl, { newState: 0, oldState: 0, source: 0 }),
    l0 = rt(t0),
    a0 = [9, 13, 27, 32],
    ls = gl && "CompositionEvent" in window,
    Ln = null;
  gl && "documentMode" in document && (Ln = document.documentMode);
  var n0 = gl && "TextEvent" in window && !Ln,
    To = gl && (!ls || (Ln && 8 < Ln && 11 >= Ln)),
    _o = " ",
    Oo = !1;
  function Ao(e, t) {
    switch (e) {
      case "keyup":
        return a0.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zo(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Xa = !1;
  function u0(e, t) {
    switch (e) {
      case "compositionend":
        return zo(t);
      case "keypress":
        return t.which !== 32 ? null : ((Oo = !0), _o);
      case "textInput":
        return ((e = t.data), e === _o && Oo ? null : e);
      default:
        return null;
    }
  }
  function i0(e, t) {
    if (Xa)
      return e === "compositionend" || (!ls && Ao(e, t))
        ? ((e = So()), (Qu = Wc = wl = null), (Xa = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return To && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var c0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Co(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!c0[e.type] : t === "textarea";
  }
  function Do(e, t, l, a) {
    (Ga ? (Va ? Va.push(a) : (Va = [a])) : (Ga = a),
      (t = Fi(t, "onChange")),
      0 < t.length &&
        ((l = new Ju("onChange", "change", null, l, a)),
        e.push({ event: l, listeners: t })));
  }
  var Gn = null,
    Vn = null;
  function s0(e) {
    pm(e, 0);
  }
  function Fu(e) {
    var t = wn(e);
    if (oo(t)) return e;
  }
  function Mo(e, t) {
    if (e === "change") return t;
  }
  var Ro = !1;
  if (gl) {
    var as;
    if (gl) {
      var ns = "oninput" in document;
      if (!ns) {
        var Uo = document.createElement("div");
        (Uo.setAttribute("oninput", "return;"),
          (ns = typeof Uo.oninput == "function"));
      }
      as = ns;
    } else as = !1;
    Ro = as && (!document.documentMode || 9 < document.documentMode);
  }
  function wo() {
    Gn && (Gn.detachEvent("onpropertychange", Ho), (Vn = Gn = null));
  }
  function Ho(e) {
    if (e.propertyName === "value" && Fu(Vn)) {
      var t = [];
      (Do(t, Vn, e, kc(e)), bo(s0, t));
    }
  }
  function f0(e, t, l) {
    e === "focusin"
      ? (wo(), (Gn = t), (Vn = l), Gn.attachEvent("onpropertychange", Ho))
      : e === "focusout" && wo();
  }
  function r0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Fu(Vn);
  }
  function o0(e, t) {
    if (e === "click") return Fu(t);
  }
  function d0(e, t) {
    if (e === "input" || e === "change") return Fu(t);
  }
  function h0(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Tt = typeof Object.is == "function" ? Object.is : h0;
  function Xn(e, t) {
    if (Tt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Bc.call(t, n) || !Tt(e[n], t[n])) return !1;
    }
    return !0;
  }
  function us(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Bo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function qo(e, t) {
    var l = Bo(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (((a = e + l.textContent.length), e <= t && a >= t))
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Bo(l);
    }
  }
  function Yo(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Yo(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Lo(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = us(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = us(e.document);
    }
    return t;
  }
  function is(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var m0 = gl && "documentMode" in document && 11 >= document.documentMode,
    Qa = null,
    cs = null,
    Qn = null,
    ss = !1;
  function Go(e, t, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ss ||
      Qa == null ||
      Qa !== us(a) ||
      ((a = Qa),
      "selectionStart" in a && is(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Qn && Xn(Qn, a)) ||
        ((Qn = a),
        (a = Fi(cs, "onSelect")),
        0 < a.length &&
          ((t = new Ju("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: a }),
          (t.target = Qa))));
  }
  function da(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var Za = {
      animationend: da("Animation", "AnimationEnd"),
      animationiteration: da("Animation", "AnimationIteration"),
      animationstart: da("Animation", "AnimationStart"),
      transitionrun: da("Transition", "TransitionRun"),
      transitionstart: da("Transition", "TransitionStart"),
      transitioncancel: da("Transition", "TransitionCancel"),
      transitionend: da("Transition", "TransitionEnd"),
    },
    fs = {},
    Vo = {};
  gl &&
    ((Vo = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Za.animationend.animation,
      delete Za.animationiteration.animation,
      delete Za.animationstart.animation),
    "TransitionEvent" in window || delete Za.transitionend.transition);
  function ha(e) {
    if (fs[e]) return fs[e];
    if (!Za[e]) return e;
    var t = Za[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in Vo) return (fs[e] = t[l]);
    return e;
  }
  var Xo = ha("animationend"),
    Qo = ha("animationiteration"),
    Zo = ha("animationstart"),
    v0 = ha("transitionrun"),
    y0 = ha("transitionstart"),
    g0 = ha("transitioncancel"),
    Ko = ha("transitionend"),
    Jo = new Map(),
    rs =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  rs.push("scrollEnd");
  function Qt(e, t) {
    (Jo.set(e, t), oa(t, [e]));
  }
  var p0 = 0;
  function pl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = kt.identifierPrefix;
    var l = p0++;
    return ((e = "_" + e + "t_" + l.toString(32) + "_"), (t.autoName = e));
  }
  function ko(e) {
    if (e == null || typeof e == "string") return e;
    var t = null,
      l = dn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function bl(e, t) {
    return (
      (e = ko(e)),
      (t = ko(t)),
      t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
    );
  }
  var $u =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    wt = [],
    Ka = 0,
    os = 0;
  function Wu() {
    for (var e = Ka, t = (os = Ka = 0); t < e; ) {
      var l = wt[t];
      wt[t++] = null;
      var a = wt[t];
      wt[t++] = null;
      var n = wt[t];
      wt[t++] = null;
      var u = wt[t];
      if (((wt[t++] = null), a !== null && n !== null)) {
        var s = a.pending;
        (s === null ? (n.next = n) : ((n.next = s.next), (s.next = n)),
          (a.pending = n));
      }
      u !== 0 && Fo(l, n, u);
    }
  }
  function Iu(e, t, l, a) {
    ((wt[Ka++] = e),
      (wt[Ka++] = t),
      (wt[Ka++] = l),
      (wt[Ka++] = a),
      (os |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function ds(e, t, l, a) {
    return (Iu(e, t, l, a), Pu(e));
  }
  function ma(e, t) {
    return (Iu(e, null, null, t), Pu(e));
  }
  function Fo(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      ((u.childLanes |= l),
        (a = u.alternate),
        a !== null && (a.childLanes |= l),
        u.tag === 22 &&
          ((e = u.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = u),
        (u = u.return));
    return e.tag === 3
      ? ((u = e.stateNode),
        n &&
          t !== null &&
          ((n = 31 - jt(l)),
          (e = u.hiddenUpdates),
          (a = e[n]),
          a === null ? (e[n] = [t]) : a.push(t),
          (t.lane = l | 536870912)),
        u)
      : null;
  }
  function Pu(e) {
    if (50 < du) throw ((du = 0), (Vi = null), Error(f(185)));
    for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ja = {};
  function b0(e, t, l, a) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function yt(e, t, l, a) {
    return new b0(e, t, l, a);
  }
  function hs(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Sl(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = yt(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 1206910976),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function $o(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function ei(e, t, l, a, n, u) {
    var s = 0;
    if (((a = e), typeof a == "function")) hs(a) && (s = 1);
    else if (typeof a == "string")
      s = Jg(e, l, Pt.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (a) {
        case Ve:
          return (
            (e = yt(31, l, t, n)),
            (e.elementType = Ve),
            (e.lanes = u),
            e
          );
        case de:
          return va(l.children, n, u, t);
        case fe:
          ((s = 8), (n |= 24));
          break;
        case Be:
          return (
            (e = yt(12, l, t, n | 2)),
            (e.elementType = Be),
            (e.lanes = u),
            e
          );
        case ae:
          return (
            (e = yt(13, l, t, n)),
            (e.elementType = ae),
            (e.lanes = u),
            e
          );
        case ie:
          return (
            (e = yt(19, l, t, n)),
            (e.elementType = ie),
            (e.lanes = u),
            e
          );
        case Pe:
        case p:
          return (
            (e = n | 32),
            (e = yt(30, l, t, e)),
            (e.elementType = p),
            (e.lanes = u),
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            e
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case qe:
                s = 10;
                break e;
              case Wt:
                s = 9;
                break e;
              case Z:
                s = 11;
                break e;
              case R:
                s = 14;
                break e;
              case le:
                ((s = 16), (a = null));
                break e;
            }
          ((s = 29),
            (l = Error(f(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = yt(s, l, t, n)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = u),
      t
    );
  }
  function va(e, t, l, a) {
    return ((e = yt(7, e, a, t)), (e.lanes = l), e);
  }
  function ms(e, t, l) {
    return ((e = yt(6, e, null, t)), (e.lanes = l), e);
  }
  function Wo(e) {
    var t = yt(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function vs(e, t, l) {
    return (
      (t = yt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Io = new WeakMap();
  function Ht(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Io.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: Zr(t) }), Io.set(e, t), t);
    }
    return { value: e, source: t, stack: Zr(t) };
  }
  var ka = [],
    Fa = 0,
    ti = null,
    Zn = 0,
    Bt = [],
    qt = 0,
    Bl = null,
    tl = 1,
    ll = "";
  function Nl(e, t) {
    ((ka[Fa++] = Zn), (ka[Fa++] = ti), (ti = e), (Zn = t));
  }
  function Po(e, t, l) {
    ((Bt[qt++] = tl), (Bt[qt++] = ll), (Bt[qt++] = Bl), (Bl = e));
    var a = tl;
    e = ll;
    var n = 32 - jt(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var u = 32 - jt(t) + n;
    if (30 < u) {
      var s = n - (n % 5);
      ((u = (a & ((1 << s) - 1)).toString(32)),
        (a >>= s),
        (n -= s),
        (tl = (1 << (32 - jt(t) + n)) | (l << n) | a),
        (ll = u + e));
    } else ((tl = (1 << u) | (l << n) | a), (ll = e));
  }
  function li(e) {
    e.return !== null && (Nl(e, 1), Po(e, 1, 0));
  }
  function ys(e) {
    for (; e === ti; )
      ((ti = ka[--Fa]), (ka[Fa] = null), (Zn = ka[--Fa]), (ka[Fa] = null));
    for (; e === Bl; )
      ((Bl = Bt[--qt]),
        (Bt[qt] = null),
        (ll = Bt[--qt]),
        (Bt[qt] = null),
        (tl = Bt[--qt]),
        (Bt[qt] = null));
  }
  function ed(e, t) {
    ((Bt[qt++] = tl),
      (Bt[qt++] = ll),
      (Bt[qt++] = Bl),
      (tl = t.id),
      (ll = t.overflow),
      (Bl = e));
  }
  var Fe = null,
    Me = null,
    he = !1,
    ql = null,
    Yt = !1,
    gs = Error(f(519));
  function Yl(e) {
    var t = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Kn(Ht(t, e)), gs);
  }
  function td(e) {
    var t = e.stateNode,
      l = e.type,
      a = e.memoizedProps;
    switch (((t[tt] = e), (t[vt] = a), l)) {
      case "dialog":
        (ve("cancel", t), ve("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        ve("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < mu.length; l++) ve(mu[l], t);
        break;
      case "source":
        ve("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (ve("error", t), ve("load", t));
        break;
      case "details":
        ve("toggle", t);
        break;
      case "input":
        (ve("invalid", t),
          ho(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        ve("invalid", t);
        break;
      case "textarea":
        (ve("invalid", t), vo(t, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      xm(t.textContent, l)
        ? (a.popover != null && (ve("beforetoggle", t), ve("toggle", t)),
          a.onScroll != null && ve("scroll", t),
          a.onScrollEnd != null && ve("scrollend", t),
          a.onClick != null && (t.onclick = el),
          (t = !0))
        : (t = !1),
      t || Yl(e, !0));
  }
  function ai(e) {
    for (Fe = e.return; Fe; )
      switch (Fe.tag) {
        case 5:
        case 31:
        case 13:
          Yt = !1;
          return;
        case 27:
        case 3:
          Yt = !0;
          return;
        default:
          Fe = Fe.return;
      }
  }
  function $a(e) {
    if (e !== Fe) return !1;
    if (!he) return (ai(e), (he = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || kf(e.type, e.memoizedProps))),
        (l = !l)),
      l && Me && Yl(e),
      ai(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      Me = Gm(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      Me = Gm(e);
    } else
      t === 27
        ? ((t = Me), ta(e.type) ? ((e = ar), (ar = null), (Me = e)) : (Me = t))
        : (Me = Fe ? Gt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function ya() {
    ((Me = Fe = null), (he = !1));
  }
  function ps() {
    var e = ql;
    return (
      e !== null &&
        (bt === null ? (bt = e) : bt.push.apply(bt, e), (ql = null)),
      e
    );
  }
  function Kn(e) {
    ql === null ? (ql = [e]) : ql.push(e);
  }
  var bs = It(null),
    ga = null,
    xl = null;
  function Ll(e, t, l) {
    (De(bs, t._currentValue), (t._currentValue = l));
  }
  function jl(e) {
    ((e._currentValue = bs.current), et(bs));
  }
  function ni(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function Ss(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var s = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var o = u;
          u = n;
          for (var m = 0; m < t.length; m++)
            if (o.context === t[m]) {
              ((u.lanes |= l),
                (o = u.alternate),
                o !== null && (o.lanes |= l),
                ni(u.return, l, e),
                a || (s = null));
              break e;
            }
          u = o.next;
        }
      } else if (n.tag === 18) {
        if (((s = n.return), s === null)) throw Error(f(341));
        ((s.lanes |= l),
          (u = s.alternate),
          u !== null && (u.lanes |= l),
          ni(s, l, e),
          (s = null));
      } else
        n.tag === 13 &&
        n.memoizedState !== null &&
        n.memoizedState.dehydrated === null
          ? ((n.lanes |= l),
            (s = n.alternate),
            s !== null && (s.lanes |= l),
            ni(n.return, l, e),
            (s = n.child),
            (s = s !== null ? s.sibling : null))
          : (s = n.child);
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (((n = s.sibling), n !== null)) {
            ((n.return = s.return), (s = n));
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function pa(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(f(387));
        if (((s = s.memoizedProps), s !== null)) {
          var o = n.type;
          Tt(n.pendingProps.value, s.value) ||
            (e !== null ? e.push(o) : (e = [o]));
        }
      } else if (n === Du.current) {
        if (((s = n.alternate), s === null)) throw Error(f(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (e !== null ? e.push(xn) : (e = [xn]));
      }
      n = n.return;
    }
    return (e !== null && Ss(t, e, l, a), (t.flags |= 262144), e !== null);
  }
  function ui(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Tt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function ba(e) {
    ((ga = e),
      (xl = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function lt(e) {
    return ld(ga, e);
  }
  function ii(e, t) {
    return (ga === null && ba(e), ld(e, t));
  }
  function ld(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), xl === null)) {
      if (e === null) throw Error(f(308));
      ((xl = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else xl = xl.next = t;
    return l;
  }
  var S0 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  e.push(a);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                }));
            };
          },
    N0 = c.unstable_scheduleCallback,
    x0 = c.unstable_NormalPriority,
    Xe = {
      $$typeof: qe,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ns() {
    return { controller: new S0(), data: new Map(), refCount: 0 };
  }
  function Jn(e) {
    (e.refCount--,
      e.refCount === 0 &&
        N0(x0, function () {
          e.controller.abort();
        }));
  }
  function ad(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (
        l === null && (l = e.transitionTypes = []), e = 0;
        e < t.length;
        e++
      ) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var kn = null;
  function j0(e) {
    var t = e.transitionTypes;
    return ((e.transitionTypes = null), t);
  }
  var Fn = null,
    xs = 0,
    Sa = 0,
    Wa = null;
  function E0(e, t) {
    if (Fn === null) {
      var l = (Fn = []);
      ((xs = 0),
        (Sa = Yf()),
        (Wa = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (xs++, t.then(nd, nd), t);
  }
  function nd() {
    if (--xs === 0 && ((kn = null), Fn !== null)) {
      Wa !== null && (Wa.status = "fulfilled");
      var e = Fn;
      ((Fn = null), (Sa = 0), (Wa = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function T0(e, t) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var n = 0; n < l.length; n++) (0, l[n])(t);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var ud = I.S;
  I.S = function (e, t) {
    if (
      ((Wh = Nt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        E0(e, t),
      kn !== null)
    )
      for (var l = yn; l !== null; ) (ad(l, kn), (l = l.next));
    if (((l = e.types), l !== null)) {
      for (var a = yn; a !== null; ) (ad(a, l), (a = a.next));
      if (Sa !== 0) {
        ((a = kn), a === null && (a = kn = []));
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    ud !== null && ud(e, t);
  };
  var Na = It(null);
  function js() {
    var e = Na.current;
    return e !== null ? e : ze.pooledCache;
  }
  function ci(e, t) {
    t === null ? De(Na, Na.current) : De(Na, t.pool);
  }
  function id() {
    var e = js();
    return e === null ? null : { parent: Xe._currentValue, pool: e };
  }
  var Ia = Error(f(460)),
    Es = Error(f(474)),
    si = Error(f(542)),
    fi = { then: function () {} };
  function cd(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function sd(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(el, el), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw (
          (e = t.reason),
          rd(e),
          e === void 0 && !("reason" in t) ? Error(f(600)) : e
        );
      default:
        if (typeof t.status == "string") t.then(el, el);
        else {
          if (((e = ze), e !== null && 100 < e.shellSuspendCounter))
            throw Error(f(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), rd(e), e);
        }
        throw ((ja = t), Ia);
    }
  }
  function xa(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((ja = l), Ia)
        : l;
    }
  }
  var ja = null;
  function fd() {
    if (ja === null) throw Error(f(459));
    var e = ja;
    return ((ja = null), e);
  }
  function rd(e) {
    if (e === Ia || e === si) throw Error(f(483));
  }
  var Pa = null,
    $n = 0;
  function ri(e) {
    var t = $n;
    return (($n += 1), Pa === null && (Pa = []), sd(Pa, e, t));
  }
  function Gl(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function oi(e, t) {
    throw t.$$typeof === k
      ? Error(f(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          f(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function od(e) {
    function t(S, y) {
      if (e) {
        var x = S.deletions;
        x === null ? ((S.deletions = [y]), (S.flags |= 16)) : x.push(y);
      }
    }
    function l(S, y) {
      if (!e) return null;
      for (; y !== null; ) (t(S, y), (y = y.sibling));
      return null;
    }
    function a(S) {
      for (var y = new Map(); S !== null; )
        (S.key === null ? y.set(S.index, S) : y.set(S.key, S), (S = S.sibling));
      return y;
    }
    function n(S, y) {
      return ((S = Sl(S, y)), (S.index = 0), (S.sibling = null), S);
    }
    function u(S, y, x) {
      return (
        (S.index = x),
        e
          ? ((x = S.alternate),
            x !== null
              ? ((x = x.index), x < y ? ((S.flags |= 2), y) : x)
              : ((S.flags |= 134217730), y))
          : ((S.flags |= 1048576), y)
      );
    }
    function s(S) {
      return (e && S.alternate === null && (S.flags |= 134217730), S);
    }
    function o(S, y, x, A) {
      return y === null || y.tag !== 6
        ? ((y = ms(x, S.mode, A)), (y.return = S), y)
        : ((y = n(y, x)), (y.return = S), y);
    }
    function m(S, y, x, A) {
      var F = x.type;
      return F === de
        ? ((S = _(S, y, x.props.children, A, x.key)), Gl(S, x), S)
        : y !== null &&
            (y.elementType === F ||
              (typeof F == "object" &&
                F !== null &&
                F.$$typeof === le &&
                xa(F) === y.type))
          ? ((y = n(y, x.props)), Gl(y, x), (y.return = S), y)
          : ((y = ei(x.type, x.key, x.props, null, S.mode, A)),
            Gl(y, x),
            (y.return = S),
            y);
    }
    function N(S, y, x, A) {
      return y === null ||
        y.tag !== 4 ||
        y.stateNode.containerInfo !== x.containerInfo ||
        y.stateNode.implementation !== x.implementation
        ? ((y = vs(x, S.mode, A)), (y.return = S), y)
        : ((y = n(y, x.children || [])), (y.return = S), y);
    }
    function _(S, y, x, A, F) {
      return y === null || y.tag !== 7
        ? ((y = va(x, S.mode, A, F)), (y.return = S), y)
        : ((y = n(y, x)), (y.return = S), y);
    }
    function C(S, y, x) {
      if (
        (typeof y == "string" && y !== "") ||
        typeof y == "number" ||
        typeof y == "bigint"
      )
        return ((y = ms("" + y, S.mode, x)), (y.return = S), y);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ce:
            return (
              (x = ei(y.type, y.key, y.props, null, S.mode, x)),
              Gl(x, y),
              (x.return = S),
              x
            );
          case ue:
            return ((y = vs(y, S.mode, x)), (y.return = S), y);
          case le:
            return ((y = xa(y)), C(S, y, x));
        }
        if (xe(y) || ee(y))
          return ((y = va(y, S.mode, x, null)), (y.return = S), y);
        if (typeof y.then == "function") return C(S, ri(y), x);
        if (y.$$typeof === qe) return C(S, ii(S, y), x);
        oi(S, y);
      }
      return null;
    }
    function b(S, y, x, A) {
      var F = y !== null ? y.key : null;
      if (
        (typeof x == "string" && x !== "") ||
        typeof x == "number" ||
        typeof x == "bigint"
      )
        return F !== null ? null : o(S, y, "" + x, A);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ce:
            return x.key === F ? m(S, y, x, A) : null;
          case ue:
            return x.key === F ? N(S, y, x, A) : null;
          case le:
            return ((x = xa(x)), b(S, y, x, A));
        }
        if (xe(x) || ee(x)) return F !== null ? null : _(S, y, x, A, null);
        if (typeof x.then == "function") return b(S, y, ri(x), A);
        if (x.$$typeof === qe) return b(S, y, ii(S, x), A);
        oi(S, x);
      }
      return null;
    }
    function T(S, y, x, A, F) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return ((S = S.get(x) || null), o(y, S, "" + A, F));
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Ce:
            return (
              (S = S.get(A.key === null ? x : A.key) || null),
              m(y, S, A, F)
            );
          case ue:
            return (
              (S = S.get(A.key === null ? x : A.key) || null),
              N(y, S, A, F)
            );
          case le:
            return ((A = xa(A)), T(S, y, x, A, F));
        }
        if (xe(A) || ee(A))
          return ((S = S.get(x) || null), _(y, S, A, F, null));
        if (typeof A.then == "function") return T(S, y, x, ri(A), F);
        if (A.$$typeof === qe) return T(S, y, x, ii(y, A), F);
        oi(y, A);
      }
      return null;
    }
    function X(S, y, x, A) {
      for (
        var F = null, ge = null, te = y, ne = (y = 0), Ke = null;
        te !== null && ne < x.length;
        ne++
      ) {
        te.index > ne ? ((Ke = te), (te = null)) : (Ke = te.sibling);
        var pe = b(S, te, x[ne], A);
        if (pe === null) {
          te === null && (te = Ke);
          break;
        }
        (e && te && pe.alternate === null && t(S, te),
          (y = u(pe, y, ne)),
          ge === null ? (F = pe) : (ge.sibling = pe),
          (ge = pe),
          (te = Ke));
      }
      if (ne === x.length) return (l(S, te), he && Nl(S, ne), F);
      if (te === null) {
        for (; ne < x.length; ne++)
          ((te = C(S, x[ne], A)),
            te !== null &&
              ((y = u(te, y, ne)),
              ge === null ? (F = te) : (ge.sibling = te),
              (ge = te)));
        return (he && Nl(S, ne), F);
      }
      for (te = a(te); ne < x.length; ne++)
        ((Ke = T(te, S, ne, x[ne], A)),
          Ke !== null &&
            (e &&
              ((pe = Ke.alternate),
              pe !== null && te.delete(pe.key === null ? ne : pe.key)),
            (y = u(Ke, y, ne)),
            ge === null ? (F = Ke) : (ge.sibling = Ke),
            (ge = Ke)));
      return (
        e &&
          te.forEach(function (ia) {
            return t(S, ia);
          }),
        he && Nl(S, ne),
        F
      );
    }
    function $(S, y, x, A) {
      if (x == null) throw Error(f(151));
      for (
        var F = null, ge = null, te = y, ne = (y = 0), Ke = null, pe = x.next();
        te !== null && !pe.done;
        ne++, pe = x.next()
      ) {
        te.index > ne ? ((Ke = te), (te = null)) : (Ke = te.sibling);
        var ia = b(S, te, pe.value, A);
        if (ia === null) {
          te === null && (te = Ke);
          break;
        }
        (e && te && ia.alternate === null && t(S, te),
          (y = u(ia, y, ne)),
          ge === null ? (F = ia) : (ge.sibling = ia),
          (ge = ia),
          (te = Ke));
      }
      if (pe.done) return (l(S, te), he && Nl(S, ne), F);
      if (te === null) {
        for (; !pe.done; ne++, pe = x.next())
          ((pe = C(S, pe.value, A)),
            pe !== null &&
              ((y = u(pe, y, ne)),
              ge === null ? (F = pe) : (ge.sibling = pe),
              (ge = pe)));
        return (he && Nl(S, ne), F);
      }
      for (te = a(te); !pe.done; ne++, pe = x.next())
        ((pe = T(te, S, ne, pe.value, A)),
          pe !== null &&
            (e &&
              ((Ke = pe.alternate),
              Ke !== null && te.delete(Ke.key === null ? ne : Ke.key)),
            (y = u(pe, y, ne)),
            ge === null ? (F = pe) : (ge.sibling = pe),
            (ge = pe)));
      return (
        e &&
          te.forEach(function (up) {
            return t(S, up);
          }),
        he && Nl(S, ne),
        F
      );
    }
    function oe(S, y, x, A) {
      if (
        (typeof x == "object" &&
          x !== null &&
          x.type === de &&
          x.key === null &&
          x.props.ref === void 0 &&
          (x = x.props.children),
        typeof x == "object" && x !== null)
      ) {
        switch (x.$$typeof) {
          case Ce:
            e: {
              for (var F = x.key; y !== null; ) {
                if (y.key === F) {
                  if (((F = x.type), F === de)) {
                    if (y.tag === 7) {
                      (l(S, y.sibling),
                        (A = n(y, x.props.children)),
                        Gl(A, x),
                        (A.return = S),
                        (S = A));
                      break e;
                    }
                  } else if (
                    y.elementType === F ||
                    (typeof F == "object" &&
                      F !== null &&
                      F.$$typeof === le &&
                      xa(F) === y.type)
                  ) {
                    (l(S, y.sibling),
                      (A = n(y, x.props)),
                      Gl(A, x),
                      (A.return = S),
                      (S = A));
                    break e;
                  }
                  l(S, y);
                  break;
                } else t(S, y);
                y = y.sibling;
              }
              x.type === de
                ? ((A = va(x.props.children, S.mode, A, x.key)),
                  Gl(A, x),
                  (A.return = S),
                  (S = A))
                : ((A = ei(x.type, x.key, x.props, null, S.mode, A)),
                  Gl(A, x),
                  (A.return = S),
                  (S = A));
            }
            return s(S);
          case ue:
            e: {
              for (F = x.key; y !== null; ) {
                if (y.key === F)
                  if (
                    y.tag === 4 &&
                    y.stateNode.containerInfo === x.containerInfo &&
                    y.stateNode.implementation === x.implementation
                  ) {
                    (l(S, y.sibling),
                      (A = n(y, x.children || [])),
                      (A.return = S),
                      (S = A));
                    break e;
                  } else {
                    l(S, y);
                    break;
                  }
                else t(S, y);
                y = y.sibling;
              }
              ((A = vs(x, S.mode, A)), (A.return = S), (S = A));
            }
            return s(S);
          case le:
            return ((x = xa(x)), oe(S, y, x, A));
        }
        if (xe(x)) return X(S, y, x, A);
        if (ee(x)) {
          if (((F = ee(x)), typeof F != "function")) throw Error(f(150));
          return ((x = F.call(x)), $(S, y, x, A));
        }
        if (typeof x.then == "function") return oe(S, y, ri(x), A);
        if (x.$$typeof === qe) return oe(S, y, ii(S, x), A);
        oi(S, x);
      }
      return (typeof x == "string" && x !== "") ||
        typeof x == "number" ||
        typeof x == "bigint"
        ? ((x = "" + x),
          y !== null && y.tag === 6
            ? (l(S, y.sibling), (A = n(y, x)), (A.return = S), (S = A))
            : (l(S, y), (A = ms(x, S.mode, A)), (A.return = S), (S = A)),
          s(S))
        : l(S, y);
    }
    return function (S, y, x, A) {
      try {
        $n = 0;
        var F = oe(S, y, x, A);
        return ((Pa = null), F);
      } catch (te) {
        if (te === Ia || te === si) throw te;
        var ge = yt(29, te, null, S.mode);
        return ((ge.lanes = A), (ge.return = S), ge);
      }
    };
  }
  var Ea = od(!0),
    dd = od(!1),
    Vl = !1;
  function Ts(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function _s(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Xl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ql(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (je & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (a.pending = t),
        (t = Pu(e)),
        Fo(e, null, l),
        t
      );
    }
    return (Iu(e, a, t, l), Pu(e));
  }
  function Wn(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Ir(e, l));
    }
  }
  function Os(e, t) {
    var l = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        u = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (u === null ? (n = u = s) : (u = u.next = s), (l = l.next));
        } while (l !== null);
        u === null ? (n = u = t) : (u = u.next = t);
      } else n = u = t;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var As = !1;
  function In() {
    if (As) {
      var e = Wa;
      if (e !== null) throw e;
    }
  }
  function Pn(e, t, l, a) {
    As = !1;
    var n = e.updateQueue;
    Vl = !1;
    var u = n.firstBaseUpdate,
      s = n.lastBaseUpdate,
      o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var m = o,
        N = m.next;
      ((m.next = null), s === null ? (u = N) : (s.next = N), (s = m));
      var _ = e.alternate;
      _ !== null &&
        ((_ = _.updateQueue),
        (o = _.lastBaseUpdate),
        o !== s &&
          (o === null ? (_.firstBaseUpdate = N) : (o.next = N),
          (_.lastBaseUpdate = m)));
    }
    if (u !== null) {
      var C = n.baseState;
      ((s = 0), (_ = N = m = null), (o = u));
      do {
        var b = o.lane & -536870913,
          T = b !== o.lane;
        if (T ? (ye & b) === b : (a & b) === b) {
          (b !== 0 && b === Sa && (As = !0),
            _ !== null &&
              (_ = _.next =
                {
                  lane: 0,
                  tag: o.tag,
                  payload: o.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var X = e,
              $ = o;
            b = t;
            var oe = l;
            switch ($.tag) {
              case 1:
                if (((X = $.payload), typeof X == "function")) {
                  C = X.call(oe, C, b);
                  break e;
                }
                C = X;
                break e;
              case 3:
                X.flags = (X.flags & -65537) | 128;
              case 0:
                if (
                  ((X = $.payload),
                  (b = typeof X == "function" ? X.call(oe, C, b) : X),
                  b == null)
                )
                  break e;
                C = L({}, C, b);
                break e;
              case 2:
                Vl = !0;
            }
          }
          ((b = o.callback),
            b !== null &&
              ((e.flags |= 64),
              T && (e.flags |= 8192),
              (T = n.callbacks),
              T === null ? (n.callbacks = [b]) : T.push(b)));
        } else
          ((T = {
            lane: b,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          }),
            _ === null ? ((N = _ = T), (m = C)) : (_ = _.next = T),
            (s |= b));
        if (((o = o.next), o === null)) {
          if (((o = n.shared.pending), o === null)) break;
          ((T = o),
            (o = T.next),
            (T.next = null),
            (n.lastBaseUpdate = T),
            (n.shared.pending = null));
        }
      } while (!0);
      (_ === null && (m = C),
        (n.baseState = m),
        (n.firstBaseUpdate = N),
        (n.lastBaseUpdate = _),
        u === null && (n.shared.lanes = 0),
        (Wl |= s),
        (e.lanes = s),
        (e.memoizedState = C));
    }
  }
  function hd(e, t) {
    if (typeof e != "function") throw Error(f(191, e));
    e.call(t);
  }
  function md(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) hd(l[e], t);
  }
  var Zl = It(null),
    di = It(0);
  function vd(e, t) {
    ((e = Al), De(di, e), De(Zl, t), (Al = e | t.baseLanes));
  }
  function zs() {
    (De(di, Al), De(Zl, Zl.current));
  }
  function Cs() {
    ((Al = di.current), et(Zl), et(di));
  }
  var at = It(null),
    ft = null;
  function Kl(e) {
    var t = e.alternate;
    (De(nt, nt.current & 1),
      De(at, e),
      ft === null &&
        (t === null || Zl.current !== null || t.memoizedState !== null) &&
        (ft = e));
  }
  function Ds(e) {
    (De(nt, nt.current), De(at, e), ft === null && (ft = e));
  }
  function yd(e) {
    e.tag === 22
      ? (De(nt, nt.current), De(at, e), ft === null && (ft = e))
      : Jl();
  }
  function Jl() {
    (De(nt, nt.current), De(at, at.current));
  }
  function _t(e) {
    (et(at), ft === e && (ft = null), et(nt));
  }
  var nt = It(0);
  function eu(e, t) {
    (De(at, at.current), De(nt, t));
  }
  function Ms(e) {
    (et(nt), et(at), ft === e && (ft = null));
  }
  function hi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || tr(l) || lr(l)))
          return t;
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== "independent"
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var El = 0,
    re = null,
    Ae = null,
    Qe = null,
    mi = !1,
    en = !1,
    Ta = !1,
    vi = 0,
    tu = 0,
    tn = null,
    _0 = 0;
  function Ye() {
    throw Error(f(321));
  }
  function Rs(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Tt(e[l], t[l])) return !1;
    return !0;
  }
  function Us(e, t, l, a, n, u) {
    return (
      (El = u),
      (re = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (I.H = e === null || e.memoizedState === null ? Pd : eh),
      (Ta = !1),
      (u = l(a, n)),
      (Ta = !1),
      en && (u = pd(t, l, a, n)),
      gd(e),
      u
    );
  }
  function gd(e) {
    I.H = xi;
    var t = Ae !== null && Ae.next !== null;
    if (((El = 0), (Qe = Ae = re = null), (mi = !1), (tu = 0), (tn = null), t))
      throw Error(f(300));
    e === null ||
      Ze ||
      ((e = e.dependencies), e !== null && ui(e) && (Ze = !0));
  }
  function pd(e, t, l, a) {
    re = e;
    var n = 0;
    do {
      if ((en && (tn = null), (tu = 0), (en = !1), 25 <= n))
        throw Error(f(301));
      if (((n += 1), (Qe = Ae = null), e.updateQueue != null)) {
        var u = e.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((I.H = U0), (u = t(l, a)));
    } while (en);
    return u;
  }
  function O0() {
    var e = I.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? lu(t) : t),
      (e = e.useState()[0]),
      (Ae !== null ? Ae.memoizedState : null) !== e && (re.flags |= 1024),
      t
    );
  }
  function ws() {
    var e = vi !== 0;
    return ((vi = 0), e);
  }
  function Hs(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function Bs(e) {
    if (mi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      mi = !1;
    }
    ((El = 0), (Qe = Ae = re = null), (en = !1), (tu = vi = 0), (tn = null));
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Qe === null ? (re.memoizedState = Qe = e) : (Qe = Qe.next = e), Qe);
  }
  function Ge() {
    if (Ae === null) {
      var e = re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ae.next;
    var t = Qe === null ? re.memoizedState : Qe.next;
    if (t !== null) ((Qe = t), (Ae = e));
    else {
      if (e === null)
        throw re.alternate === null ? Error(f(467)) : Error(f(310));
      ((Ae = e),
        (e = {
          memoizedState: Ae.memoizedState,
          baseState: Ae.baseState,
          baseQueue: Ae.baseQueue,
          queue: Ae.queue,
          next: null,
        }),
        Qe === null ? (re.memoizedState = Qe = e) : (Qe = Qe.next = e));
    }
    return Qe;
  }
  function yi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function lu(e) {
    var t = tu;
    return (
      (tu += 1),
      tn === null && (tn = []),
      (e = sd(tn, e, t)),
      (t = re),
      (Qe === null ? t.memoizedState : Qe.next) === null &&
        ((t = t.alternate),
        (I.H = t === null || t.memoizedState === null ? Pd : eh)),
      e
    );
  }
  function gi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return lu(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === qe) return lt(e);
    }
    throw Error(f(438, String(e)));
  }
  function qs(e) {
    var t = null,
      l = re.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var a = re.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = yi()), (re.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = Rt;
    return (t.index++, l);
  }
  function Tl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function pi(e) {
    var t = Ge();
    return Ys(t, Ae, e);
  }
  function Ys(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var s = n.next;
        ((n.next = u.next), (u.next = s));
      }
      ((t.baseQueue = n = u), (a.pending = null));
    }
    if (((u = e.baseState), n === null)) e.memoizedState = u;
    else {
      t = n.next;
      var o = (s = null),
        m = null,
        N = t,
        _ = !1;
      do {
        var C = N.lane & -536870913;
        if (C !== N.lane ? (ye & C) === C : (El & C) === C) {
          var b = N.revertLane;
          if (b === 0)
            (m !== null &&
              (m = m.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: N.action,
                  hasEagerState: N.hasEagerState,
                  eagerState: N.eagerState,
                  next: null,
                }),
              C === Sa && (_ = !0));
          else if ((El & b) === b) {
            ((N = N.next), b === Sa && (_ = !0));
            continue;
          } else
            ((C = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null,
            }),
              m === null ? ((o = m = C), (s = u)) : (m = m.next = C),
              (re.lanes |= b),
              (Wl |= b));
          ((C = N.action),
            Ta && l(u, C),
            (u = N.hasEagerState ? N.eagerState : l(u, C)));
        } else
          ((b = {
            lane: C,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null,
          }),
            m === null ? ((o = m = b), (s = u)) : (m = m.next = b),
            (re.lanes |= C),
            (Wl |= C));
        N = N.next;
      } while (N !== null && N !== t);
      if (
        (m === null ? (s = u) : (m.next = o),
        !Tt(u, e.memoizedState) && ((Ze = !0), _ && ((l = Wa), l !== null)))
      )
        throw l;
      ((e.memoizedState = u),
        (e.baseState = s),
        (e.baseQueue = m),
        (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function Ls(e) {
    var t = Ge(),
      l = t.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch,
      n = l.pending,
      u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = (n = n.next);
      do ((u = e(u, s.action)), (s = s.next));
      while (s !== n);
      (Tt(u, t.memoizedState) || (Ze = !0),
        (t.memoizedState = u),
        t.baseQueue === null && (t.baseState = u),
        (l.lastRenderedState = u));
    }
    return [u, a];
  }
  function bd(e, t, l) {
    var a = re,
      n = Ge(),
      u = he;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = t();
    var s = !Tt((Ae || n).memoizedState, l);
    if (
      (s && ((n.memoizedState = l), (Ze = !0)),
      (n = n.queue),
      Xs(xd.bind(null, a, n, e), [e]),
      (e =
        n.getSnapshot !== t ||
        s ||
        (Qe !== null && (Qe.memoizedState.tag & 1) !== 0)),
      ln(e ? 9 : 8, { destroy: void 0 }, Nd.bind(null, a, n, l, t), null),
      e)
    ) {
      if (((a.flags |= 2048), ze === null)) throw Error(f(349));
      u || (El & 127) !== 0 || Sd(a, t, l);
    }
    return l;
  }
  function Sd(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = re.updateQueue),
      t === null
        ? ((t = yi()), (re.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function Nd(e, t, l, a) {
    ((t.value = l), (t.getSnapshot = a), jd(t) && Ed(e));
  }
  function xd(e, t, l) {
    return l(function () {
      jd(t) && Ed(e);
    });
  }
  function jd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Tt(e, l);
    } catch {
      return !0;
    }
  }
  function Ed(e) {
    var t = ma(e, 2);
    t !== null && St(t, e, 2);
  }
  function Gs(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Ta)) {
        Ul(!0);
        try {
          l();
        } finally {
          Ul(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tl,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Td(e, t, l, a) {
    return ((e.baseState = l), Ys(e, Ae, typeof a == "function" ? a : Tl));
  }
  function A0(e, t, l, a, n) {
    if (Ni(e)) throw Error(f(485));
    if (((e = t.action), e !== null)) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          u.listeners.push(s);
        },
      };
      (I.T !== null ? l(!0) : (u.isTransition = !1),
        a(u),
        (l = t.pending),
        l === null
          ? ((u.next = t.pending = u), _d(t, u))
          : ((u.next = l.next), (t.pending = l.next = u)));
    }
  }
  function _d(e, t) {
    var l = t.action,
      a = t.payload,
      n = e.state;
    if (t.isTransition) {
      var u = I.T,
        s = {};
      ((s.types = u !== null ? u.types : null), (I.T = s));
      try {
        var o = l(n, a),
          m = I.S;
        (m !== null && m(s, o), Od(e, t, o));
      } catch (N) {
        Vs(e, t, N);
      } finally {
        (u !== null && s.types !== null && (u.types = s.types), (I.T = u));
      }
    } else
      try {
        ((u = l(n, a)), Od(e, t, u));
      } catch (N) {
        Vs(e, t, N);
      }
  }
  function Od(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            Ad(e, t, a);
          },
          function (a) {
            return Vs(e, t, a);
          },
        )
      : Ad(e, t, l);
  }
  function Ad(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      zd(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), _d(e, l))));
  }
  function Vs(e, t, l) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = l), zd(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function zd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Cd(e, t) {
    return t;
  }
  function Dd(e, t) {
    if (he) {
      var l = ze.formState;
      if (l !== null) {
        e: {
          var a = re;
          if (he) {
            if (Me) {
              t: {
                for (var n = Me, u = Yt; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (((n = Gt(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((Me = Gt(n.nextSibling)), (a = n.data === "F!"));
                break e;
              }
            }
            Yl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return (
      (l = ot()),
      (l.memoizedState = l.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cd,
        lastRenderedState: t,
      }),
      (l.queue = a),
      (l = $d.bind(null, re, a)),
      (a.dispatch = l),
      (a = Gs(!1)),
      (u = ks.bind(null, re, !1, a.queue)),
      (a = ot()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = n),
      (l = A0.bind(null, re, n, u, l)),
      (n.dispatch = l),
      (a.memoizedState = e),
      [t, l, !1]
    );
  }
  function Md(e) {
    var t = Ge();
    return Rd(t, Ae, e);
  }
  function Rd(e, t, l) {
    if (
      ((t = Ys(e, t, Cd)[0]),
      (e = pi(Tl)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = lu(t);
      } catch (s) {
        throw s === Ia ? si : s;
      }
    else a = t;
    t = Ge();
    var n = t.queue,
      u = n.dispatch;
    return (
      l !== t.memoizedState &&
        ((re.flags |= 2048),
        ln(9, { destroy: void 0 }, z0.bind(null, n, l), null)),
      [a, u, e]
    );
  }
  function z0(e, t) {
    e.action = t;
  }
  function Ud(e) {
    var t = Ge(),
      l = Ae;
    if (l !== null) return Rd(t, l, e);
    (Ge(), (t = t.memoizedState), (l = Ge()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = e), [t, a, !1]);
  }
  function ln(e, t, l, a) {
    return (
      (e = { tag: e, create: l, deps: a, inst: t, next: null }),
      (t = re.updateQueue),
      t === null && ((t = yi()), (re.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function wd() {
    return Ge().memoizedState;
  }
  function bi(e, t, l, a) {
    var n = ot();
    ((re.flags |= e),
      (n.memoizedState = ln(
        1 | t,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Si(e, t, l, a) {
    var n = Ge();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ae !== null && a !== null && Rs(a, Ae.memoizedState.deps)
      ? (n.memoizedState = ln(t, u, l, a))
      : ((re.flags |= e), (n.memoizedState = ln(1 | t, u, l, a)));
  }
  function Hd(e, t) {
    bi(8390656, 8, e, t);
  }
  function Xs(e, t) {
    Si(2048, 8, e, t);
  }
  function C0(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null) ((t = yi()), (re.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function Bd(e) {
    var t = Ge().memoizedState;
    return (
      C0({ ref: t, nextImpl: e }),
      function () {
        if ((je & 2) !== 0) throw Error(f(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function qd(e, t) {
    return Si(4, 2, e, t);
  }
  function Yd(e, t) {
    return Si(4, 4, e, t);
  }
  function Ld(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Gd(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), Si(4, 4, Ld.bind(null, t, e), l));
  }
  function Qs() {}
  function Vd(e, t) {
    var l = Ge();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Rs(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
  }
  function Xd(e, t) {
    var l = Ge();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Rs(t, a[1])) return a[0];
    if (((a = e()), Ta)) {
      Ul(!0);
      try {
        e();
      } finally {
        Ul(!1);
      }
    }
    return ((l.memoizedState = [a, t]), a);
  }
  function Zs(e, t, l) {
    return l === void 0 || ((El & 1073741824) !== 0 && (ye & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = Ph()), (re.lanes |= e), (Wl |= e), l);
  }
  function Qd(e, t, l, a) {
    return Tt(l, t)
      ? l
      : Zl.current !== null
        ? ((e = Zs(e, l, a)), Tt(e, t) || (Ze = !0), e)
        : (El & 106) === 0 || ((El & 1073741824) !== 0 && (ye & 261930) === 0)
          ? ((Ze = !0), (e.memoizedState = l))
          : ((e = Ph()), (re.lanes |= e), (Wl |= e), t);
  }
  function Zd(e, t, l, a, n) {
    var u = ce.p;
    ce.p = u !== 0 && 8 > u ? u : 8;
    var s = I.T,
      o = {};
    ((o.types = s !== null ? s.types : null), (I.T = o), ks(e, !1, t, l));
    try {
      var m = n(),
        N = I.S;
      if (
        (N !== null && N(o, m),
        m !== null && typeof m == "object" && typeof m.then == "function")
      ) {
        var _ = T0(m, a);
        au(e, t, _, Ct(e));
      } else au(e, t, a, Ct(e));
    } catch (C) {
      au(e, t, { then: function () {}, status: "rejected", reason: C }, Ct());
    } finally {
      ((ce.p = u),
        s !== null && o.types !== null && (s.types = o.types),
        (I.T = s));
    }
  }
  function D0() {}
  function Ks(e, t, l, a) {
    if (e.tag !== 5) throw Error(f(476));
    var n = Kd(e).queue;
    Zd(
      e,
      n,
      t,
      ml,
      l === null
        ? D0
        : function () {
            return (Jd(e), l(a));
          },
    );
  }
  function Kd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ml,
      baseState: ml,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tl,
        lastRenderedState: ml,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Tl,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Jd(e) {
    var t = Kd(e);
    (t.next === null && (t = e.alternate.memoizedState),
      au(e, t.next.queue, {}, Ct()));
  }
  function Js() {
    return lt(xn);
  }
  function kd() {
    return Ge().memoizedState;
  }
  function Fd() {
    return Ge().memoizedState;
  }
  function M0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ct();
          e = Xl(l);
          var a = Ql(t, e, l);
          (a !== null && (St(a, t, l), Wn(a, t, l)),
            (t = { cache: Ns() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function R0(e, t, l) {
    var a = Ct();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Ni(e)
        ? Wd(t, l)
        : ((l = ds(e, t, l, a)), l !== null && (St(l, e, a), Id(l, t, a))));
  }
  function $d(e, t, l) {
    var a = Ct();
    au(e, t, l, a);
  }
  function au(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Ni(e)) Wd(t, n);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = t.lastRenderedReducer), u !== null)
      )
        try {
          var s = t.lastRenderedState,
            o = u(s, l);
          if (((n.hasEagerState = !0), (n.eagerState = o), Tt(o, s)))
            return (Iu(e, t, n, 0), ze === null && Wu(), !1);
        } catch {}
      if (((l = ds(e, t, n, a)), l !== null))
        return (St(l, e, a), Id(l, t, a), !0);
    }
    return !1;
  }
  function ks(e, t, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Yf(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Ni(e))
    ) {
      if (t) throw Error(f(479));
    } else ((t = ds(e, l, a, 2)), t !== null && St(t, e, 2));
  }
  function Ni(e) {
    var t = e.alternate;
    return e === re || (t !== null && t === re);
  }
  function Wd(e, t) {
    en = mi = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function Id(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Ir(e, l));
    }
  }
  var xi = {
      readContext: lt,
      use: gi,
      useCallback: Ye,
      useContext: Ye,
      useEffect: Ye,
      useImperativeHandle: Ye,
      useLayoutEffect: Ye,
      useInsertionEffect: Ye,
      useMemo: Ye,
      useReducer: Ye,
      useRef: Ye,
      useState: Ye,
      useDebugValue: Ye,
      useDeferredValue: Ye,
      useTransition: Ye,
      useSyncExternalStore: Ye,
      useId: Ye,
      useHostTransitionStatus: Ye,
      useFormState: Ye,
      useActionState: Ye,
      useOptimistic: Ye,
      useMemoCache: Ye,
      useCacheRefresh: Ye,
      useEffectEvent: Ye,
    },
    Pd = {
      readContext: lt,
      use: gi,
      useCallback: function (e, t) {
        return ((ot().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: lt,
      useEffect: Hd,
      useImperativeHandle: function (e, t, l) {
        ((l = l != null ? l.concat([e]) : null),
          bi(4194308, 4, Ld.bind(null, t, e), l));
      },
      useLayoutEffect: function (e, t) {
        return bi(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        bi(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = ot();
        t = t === void 0 ? null : t;
        var a = e();
        if (Ta) {
          Ul(!0);
          try {
            e();
          } finally {
            Ul(!1);
          }
        }
        return ((l.memoizedState = [a, t]), a);
      },
      useReducer: function (e, t, l) {
        var a = ot();
        if (l !== void 0) {
          var n = l(t);
          if (Ta) {
            Ul(!0);
            try {
              l(t);
            } finally {
              Ul(!1);
            }
          }
        } else n = t;
        return (
          (a.memoizedState = a.baseState = n),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (a.queue = e),
          (e = e.dispatch = R0.bind(null, re, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = ot();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Gs(e);
        var t = e.queue,
          l = $d.bind(null, re, t);
        return ((t.dispatch = l), [e.memoizedState, l]);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = ot();
        return Zs(l, e, t);
      },
      useTransition: function () {
        var e = Gs(!1);
        return (
          (e = Zd.bind(null, re, e.queue, !0, !1)),
          (ot().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var a = re,
          n = ot();
        if (he) {
          if (l === void 0) throw Error(f(407));
          l = l();
        } else {
          if (((l = t()), ze === null)) throw Error(f(349));
          (ye & 127) !== 0 || Sd(a, t, l);
        }
        n.memoizedState = l;
        var u = { value: l, getSnapshot: t };
        return (
          (n.queue = u),
          Hd(xd.bind(null, a, u, e), [e]),
          (a.flags |= 2048),
          ln(9, { destroy: void 0 }, Nd.bind(null, a, u, l, t), null),
          l
        );
      },
      useId: function () {
        var e = ot(),
          t = ze.identifierPrefix;
        if (he) {
          var l = ll,
            a = tl;
          ((l = (a & ~(1 << (32 - jt(a) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = vi++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_"));
        } else ((l = _0++), (t = "_" + t + "r_" + l.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Js,
      useFormState: Dd,
      useActionState: Dd,
      useOptimistic: function (e) {
        var t = ot();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = ks.bind(null, re, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: qs,
      useCacheRefresh: function () {
        return (ot().memoizedState = M0.bind(null, re));
      },
      useEffectEvent: function (e) {
        var t = ot(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((je & 2) !== 0) throw Error(f(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    eh = {
      readContext: lt,
      use: gi,
      useCallback: Vd,
      useContext: lt,
      useEffect: Xs,
      useImperativeHandle: Gd,
      useInsertionEffect: qd,
      useLayoutEffect: Yd,
      useMemo: Xd,
      useReducer: pi,
      useRef: wd,
      useState: function () {
        return pi(Tl);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = Ge();
        return Qd(l, Ae.memoizedState, e, t);
      },
      useTransition: function () {
        var e = pi(Tl)[0],
          t = Ge().memoizedState;
        return [typeof e == "boolean" ? e : lu(e), t];
      },
      useSyncExternalStore: bd,
      useId: kd,
      useHostTransitionStatus: Js,
      useFormState: Md,
      useActionState: Md,
      useOptimistic: function (e, t) {
        var l = Ge();
        return Td(l, Ae, e, t);
      },
      useMemoCache: qs,
      useCacheRefresh: Fd,
      useEffectEvent: Bd,
    },
    U0 = {
      readContext: lt,
      use: gi,
      useCallback: Vd,
      useContext: lt,
      useEffect: Xs,
      useImperativeHandle: Gd,
      useInsertionEffect: qd,
      useLayoutEffect: Yd,
      useMemo: Xd,
      useReducer: Ls,
      useRef: wd,
      useState: function () {
        return Ls(Tl);
      },
      useDebugValue: Qs,
      useDeferredValue: function (e, t) {
        var l = Ge();
        return Ae === null ? Zs(l, e, t) : Qd(l, Ae.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ls(Tl)[0],
          t = Ge().memoizedState;
        return [typeof e == "boolean" ? e : lu(e), t];
      },
      useSyncExternalStore: bd,
      useId: kd,
      useHostTransitionStatus: Js,
      useFormState: Ud,
      useActionState: Ud,
      useOptimistic: function (e, t) {
        var l = Ge();
        return Ae !== null
          ? Td(l, Ae, e, t)
          : ((l.baseState = e), [e, l.queue.dispatch]);
      },
      useMemoCache: qs,
      useCacheRefresh: Fd,
      useEffectEvent: Bd,
    };
  function Fs(e, t, l, a) {
    ((t = e.memoizedState),
      (l = l(a, t)),
      (l = l == null ? t : L({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var $s = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var a = Ct(),
        n = Xl(a);
      ((n.payload = t),
        l != null && (n.callback = l),
        (t = Ql(e, n, a)),
        t !== null && (St(t, e, a), Wn(t, e, a)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var a = Ct(),
        n = Xl(a);
      ((n.tag = 1),
        (n.payload = t),
        l != null && (n.callback = l),
        (t = Ql(e, n, a)),
        t !== null && (St(t, e, a), Wn(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = Ct(),
        a = Xl(l);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = Ql(e, a, l)),
        t !== null && (St(t, e, l), Wn(t, e, l)));
    },
  };
  function th(e, t, l, a, n, u, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, u, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Xn(l, a) || !Xn(n, u)
          : !0
    );
  }
  function lh(e, t, l, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, a),
      t.state !== e && $s.enqueueReplaceState(t, t.state, null));
  }
  function _a(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t) a !== "ref" && (l[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = L({}, l));
      for (var n in e) l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function ah(e) {
    $u(e);
  }
  function nh(e) {
    console.error(e);
  }
  function uh(e) {
    $u(e);
  }
  function ji(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function ih(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Ws(e, t, l) {
    return (
      (l = Xl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        ji(e, t);
      }),
      l
    );
  }
  function ch(e) {
    return ((e = Xl(e)), (e.tag = 3), e);
  }
  function sh(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((e.payload = function () {
        return n(u);
      }),
        (e.callback = function () {
          ih(t, l, a);
        }));
    }
    var s = l.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (ih(t, l, a),
          typeof n != "function" &&
            (Il === null ? (Il = new Set([this])) : Il.add(this)));
        var o = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: o !== null ? o : "",
        });
      });
  }
  function w0(e, t, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && pa(t, l, n, !0),
        (l = at.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return (
              ft === null ? Qi() : l.alternate === null && Le === 0 && (Le = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === fi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                  Hf(e, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === fi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                  Hf(e, a, n)),
              !1
            );
        }
        throw Error(f(435, l.tag));
      }
      return (Hf(e, a, n), Qi(), !1);
    }
    if (he)
      return (
        (t = at.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            a !== gs && ((e = Error(f(422), { cause: a })), Kn(Ht(e, l))))
          : (a !== gs && ((t = Error(f(423), { cause: a })), Kn(Ht(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (a = Ht(a, l)),
            (n = Ws(e.stateNode, a, n)),
            Os(e, n),
            Le !== 4 && (Le = 2)),
        !1
      );
    var u = Error(f(520), { cause: a });
    if (
      ((u = Ht(u, l)),
      ou === null ? (ou = [u]) : ou.push(u),
      Le !== 4 && (Le = 2),
      t === null)
    )
      return !0;
    ((a = Ht(a, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = n & -n),
            (l.lanes |= e),
            (e = Ws(l.stateNode, a, e)),
            Os(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (u = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Il === null || !Il.has(u)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = ch(n)),
              sh(n, e, l, a),
              Os(l, n),
              !1
            );
          break;
        case 22:
          if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Is = Error(f(461)),
    Ze = !1;
  function Je(e, t, l, a) {
    t.child = e === null ? dd(t, null, l, a) : Ea(t, e.child, l, a);
  }
  function fh(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var o in a) o !== "ref" && (s[o] = a[o]);
    } else s = a;
    return (
      ba(t),
      (a = Us(e, t, l, s, u, n)),
      (o = ws()),
      e !== null && !Ze
        ? (Hs(e, t, n), _l(e, t, n))
        : (he && o && li(t), (t.flags |= 1), Je(e, t, a, n), t.child)
    );
  }
  function rh(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" &&
        !hs(u) &&
        u.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = u), oh(e, t, u, a, n))
        : ((e = ei(l.type, null, a, t, t.mode, n)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((u = e.child), !cf(e, n))) {
      var s = u.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Xn), l(s, a) && e.ref === t.ref)
      )
        return _l(e, t, n);
    }
    return (
      (t.flags |= 1),
      (e = Sl(u, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function oh(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Xn(u, a) && e.ref === t.ref)
        if (((Ze = !1), (t.pendingProps = a = u), cf(e, n)))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else return ((t.lanes = e.lanes), _l(e, t, n));
    }
    return Ps(e, t, l, a, n);
  }
  function dh(e, t, l, a) {
    var n = a.children,
      u = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | l : l), e !== null)) {
          for (a = t.child = e.child, n = 0; a !== null; )
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~u;
        } else ((a = 0), (t.child = null));
        return hh(e, t, u, l, a);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && ci(t, u !== null ? u.cachePool : null),
          u !== null ? vd(t, u) : zs(),
          yd(t));
      else
        return (
          (a = t.lanes = 536870912),
          hh(e, t, u !== null ? u.baseLanes | l : l, l, a)
        );
    } else
      u !== null
        ? (ci(t, u.cachePool), vd(t, u), Jl(), (t.memoizedState = null))
        : (e !== null && ci(t, null), zs(), Jl());
    return (Je(e, t, n, l), t.child);
  }
  function nu(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function hh(e, t, l, a, n) {
    var u = js();
    return (
      (u = u === null ? null : { parent: Xe._currentValue, pool: u }),
      (t.memoizedState = { baseLanes: l, cachePool: u }),
      e !== null && ci(t, null),
      zs(),
      yd(t),
      e !== null && pa(e, t, a, !0),
      (t.childLanes = n),
      null
    );
  }
  function Ei(e, t) {
    return (
      (t = Ti({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function mh(e, t, l) {
    return (
      Ea(t, e.child, null, l),
      (e = Ei(t, t.pendingProps)),
      (e.flags |= 2),
      _t(t),
      (t.memoizedState = null),
      e
    );
  }
  function H0(e, t, l) {
    var a = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (he) {
        if (a.mode === "hidden")
          return (
            (e = Ei(t, a)),
            (t.lanes = 536870912),
            (e.memoizedState = { baseLanes: 0, cachePool: null }),
            nu(null, e)
          );
        if (
          (Ds(t),
          (e = Me)
            ? ((e = Lm(e, Yt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Bl !== null ? { id: tl, overflow: ll } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Wo(e)),
                (l.return = t),
                (t.child = l),
                (Fe = t),
                (Me = null)))
            : (e = null),
          e === null)
        )
          throw Yl(t);
        return ((t.lanes = 536870912), null);
      }
      return Ei(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var s = u.dehydrated;
      if ((Ds(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = mh(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(f(558));
      else if (
        (Ze || pa(e, t, l, !1), (n = (l & e.childLanes) !== 0), Ze || n)
      ) {
        if (Zl.current === null) {
          if (
            ((a = ze),
            a !== null && ((s = Pr(a, l)), s !== 0 && s !== u.retryLane))
          )
            throw ((u.retryLane = s), ma(e, s), St(a, e, s), Is);
          Qi();
        }
        t = mh(e, t, l);
      } else
        ((e = u.treeContext),
          (Me = Gt(s.nextSibling)),
          (Fe = t),
          (he = !0),
          (ql = null),
          (Yt = !1),
          e !== null && ed(t, e),
          (t = Ei(t, a)),
          (t.flags |= 134221824));
      return t;
    }
    return (
      (e = Sl(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function an(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(f(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Ps(e, t, l, a, n) {
    return (
      ba(t),
      (l = Us(e, t, l, a, void 0, n)),
      (a = ws()),
      e !== null && !Ze
        ? (Hs(e, t, n), _l(e, t, n))
        : (he && a && li(t), (t.flags |= 1), Je(e, t, l, n), t.child)
    );
  }
  function vh(e, t, l, a, n, u) {
    return (
      ba(t),
      (t.updateQueue = null),
      (l = pd(t, a, l, n)),
      gd(e),
      (a = ws()),
      e !== null && !Ze
        ? (Hs(e, t, u), _l(e, t, u))
        : (he && a && li(t), (t.flags |= 1), Je(e, t, l, u), t.child)
    );
  }
  function yh(e, t, l, a, n) {
    if ((ba(t), t.stateNode === null)) {
      var u = Ja,
        s = l.contextType;
      (typeof s == "object" && s !== null && (u = lt(s)),
        (u = new l(a, u)),
        (t.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = $s),
        (t.stateNode = u),
        (u._reactInternals = t),
        (u = t.stateNode),
        (u.props = a),
        (u.state = t.memoizedState),
        (u.refs = {}),
        Ts(t),
        (s = l.contextType),
        (u.context = typeof s == "object" && s !== null ? lt(s) : Ja),
        (u.state = t.memoizedState),
        (s = l.getDerivedStateFromProps),
        typeof s == "function" && (Fs(t, l, s, a), (u.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((s = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          s !== u.state && $s.enqueueReplaceState(u, u.state, null),
          Pn(t, a, u, n),
          In(),
          (u.state = t.memoizedState)),
        typeof u.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      u = t.stateNode;
      var o = t.memoizedProps,
        m = _a(l, o);
      u.props = m;
      var N = u.context,
        _ = l.contextType;
      ((s = Ja), typeof _ == "object" && _ !== null && (s = lt(_)));
      var C = l.getDerivedStateFromProps;
      ((_ =
        typeof C == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (o = t.pendingProps !== o),
        _ ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((o || N !== s) && lh(t, u, a, s)),
        (Vl = !1));
      var b = t.memoizedState;
      ((u.state = b),
        Pn(t, a, u, n),
        In(),
        (N = t.memoizedState),
        o || b !== N || Vl
          ? (typeof C == "function" && (Fs(t, l, C, a), (N = t.memoizedState)),
            (m = Vl || th(t, l, m, a, b, N, s))
              ? (_ ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = N)),
            (u.props = a),
            (u.state = N),
            (u.context = s),
            (a = m))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((u = t.stateNode),
        _s(e, t),
        (s = t.memoizedProps),
        (_ = _a(l, s)),
        (u.props = _),
        (C = t.pendingProps),
        (b = u.context),
        (N = l.contextType),
        (m = Ja),
        typeof N == "object" && N !== null && (m = lt(N)),
        (o = l.getDerivedStateFromProps),
        (N =
          typeof o == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s !== C || b !== m) && lh(t, u, a, m)),
        (Vl = !1),
        (b = t.memoizedState),
        (u.state = b),
        Pn(t, a, u, n),
        In());
      var T = t.memoizedState;
      s !== C ||
      b !== T ||
      Vl ||
      (e !== null && e.dependencies !== null && ui(e.dependencies))
        ? (typeof o == "function" && (Fs(t, l, o, a), (T = t.memoizedState)),
          (_ =
            Vl ||
            th(t, l, _, a, b, T, m) ||
            (e !== null && e.dependencies !== null && ui(e.dependencies)))
            ? (N ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(a, T, m),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, T, m)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (s === e.memoizedProps && b === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && b === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = T)),
          (u.props = a),
          (u.state = T),
          (u.context = m),
          (a = _))
        : (typeof u.componentDidUpdate != "function" ||
            (s === e.memoizedProps && b === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && b === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      an(e, t),
      (a = (t.flags & 128) !== 0),
      u || a
        ? ((u = t.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = Ea(t, e.child, null, n)),
              (t.child = Ea(t, null, l, n)))
            : Je(e, t, l, n),
          (t.memoizedState = u.state),
          (e = t.child))
        : (e = _l(e, t, n)),
      e
    );
  }
  function gh(e, t, l, a) {
    return (ya(), (t.flags |= 256), Je(e, t, l, a), t.child);
  }
  var ef = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function tf(e) {
    return { baseLanes: e, cachePool: id() };
  }
  function lf(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= zt), e);
  }
  function ph(e, t, l) {
    var a = t.pendingProps,
      n = !1,
      u = (t.flags & 128) !== 0,
      s;
    if (
      ((s = u) ||
        (s =
          e !== null && e.memoizedState === null ? !1 : (nt.current & 2) !== 0),
      s && ((n = !0), (t.flags &= -129)),
      (s = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (he) {
        if (
          (n ? Kl(t) : Jl(),
          (e = Me)
            ? ((e = Lm(e, Yt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Bl !== null ? { id: tl, overflow: ll } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Wo(e)),
                (l.return = t),
                (t.child = l),
                (Fe = t),
                (Me = null)))
            : (e = null),
          e === null)
        )
          throw Yl(t);
        return (lr(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      return (
        (u = a.children),
        (a = a.fallback),
        n
          ? (Jl(),
            (n = t.mode),
            (u = Ti({ mode: "hidden", children: u }, n)),
            (a = va(a, n, l, null)),
            (u.return = t),
            (a.return = t),
            (u.sibling = a),
            (t.child = u),
            (a = t.child),
            (a.memoizedState = tf(l)),
            (a.childLanes = lf(e, s, l)),
            (t.memoizedState = ef),
            nu(null, a))
          : (Kl(t), af(t, u))
      );
    }
    var o = e.memoizedState;
    if (o !== null) {
      var m = o.dehydrated;
      if (m !== null) return B0(e, t, u, s, a, m, o, l);
    }
    return n
      ? (Jl(),
        (n = a.fallback),
        (u = t.mode),
        (o = e.child),
        (m = o.sibling),
        (a = Sl(o, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = o.subtreeFlags & 1206910976),
        m !== null ? (n = Sl(m, n)) : ((n = va(n, u, l, null)), (n.flags |= 2)),
        (n.return = t),
        (a.return = t),
        (a.sibling = n),
        (t.child = a),
        nu(null, a),
        (a = t.child),
        (n = e.child.memoizedState),
        n === null
          ? (n = tf(l))
          : ((u = n.cachePool),
            u !== null
              ? ((o = Xe._currentValue),
                (u = u.parent !== o ? { parent: o, pool: o } : u))
              : (u = id()),
            (n = { baseLanes: n.baseLanes | l, cachePool: u })),
        (a.memoizedState = n),
        (a.childLanes = lf(e, s, l)),
        (t.memoizedState = ef),
        nu(e.child, a))
      : (Kl(t),
        (l = e.child),
        (e = l.sibling),
        (l = Sl(l, { mode: "visible", children: a.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((s = t.deletions),
          s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function af(e, t) {
    return (
      (t = Ti({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Ti(e, t) {
    return ((e = yt(22, e, null, t)), (e.lanes = 0), e);
  }
  function _i(e, t, l) {
    return (
      Ea(t, e.child, null, l),
      (e = af(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function B0(e, t, l, a, n, u, s, o) {
    if (l)
      return t.flags & 256
        ? (Kl(t), (t.flags &= -257), _i(e, t, o))
        : t.memoizedState !== null
          ? (Jl(), (t.child = e.child), (t.flags |= 128), null)
          : (Jl(),
            (u = n.fallback),
            (s = t.mode),
            (n = Ti({ mode: "visible", children: n.children }, s)),
            (u = va(u, s, o, null)),
            (u.flags |= 2),
            (n.return = t),
            (u.return = t),
            (n.sibling = u),
            (t.child = n),
            Ea(t, e.child, null, o),
            (n = t.child),
            (n.memoizedState = tf(o)),
            (n.childLanes = lf(e, a, o)),
            (t.memoizedState = ef),
            nu(null, n));
    if ((Kl(t), lr(u))) {
      if (((a = u.nextSibling && u.nextSibling.dataset), a)) var m = a.dgst;
      return (
        (a = m),
        a !== "" &&
          ((n = Error(f(419))),
          (n.stack = ""),
          (n.digest = a),
          Kn({ value: n, source: null, stack: null })),
        _i(e, t, o)
      );
    }
    if ((Ze || pa(e, t, o, !1), (a = (o & e.childLanes) !== 0), Ze || a)) {
      if (Zl.current !== null) return _i(e, t, o);
      if (
        ((a = ze), a !== null && ((n = Pr(a, o)), n !== 0 && n !== s.retryLane))
      )
        throw ((s.retryLane = n), ma(e, n), St(a, e, n), Is);
      return (tr(u) || Qi(), _i(e, t, o));
    }
    return tr(u)
      ? ((t.flags |= 192), (t.child = e.child), null)
      : ((e = s.treeContext),
        (Me = Gt(u.nextSibling)),
        (Fe = t),
        (he = !0),
        (ql = null),
        (Yt = !1),
        e !== null && ed(t, e),
        (t = af(t, n.children)),
        (t.flags |= 134221824),
        t);
  }
  function bh(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), ni(e.return, t, l));
  }
  function Sh(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      (l !== null && hi(l) === null && (t = e), (e = e.sibling));
    }
    return t;
  }
  function Oi(e, t, l, a, n, u) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: u,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = a),
        (s.tail = l),
        (s.tailMode = n),
        (s.treeForkCount = u));
  }
  function nf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      ((t.sibling = e.child), (e.child = t), (t = l));
    }
  }
  function uf(e, t, l) {
    var a = t.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    a = a.children;
    var s = nt.current;
    if (t.flags & 128) return (eu(t, s), null);
    var o = (s & 2) !== 0;
    if (
      (o ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
      eu(t, s),
      n === "backwards" && e !== null
        ? (nf(e), Je(e, t, a, l), nf(e))
        : Je(e, t, a, l),
      (a = he ? Zn : 0),
      !o && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && bh(e, l, t);
        else if (e.tag === 19) bh(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "backwards":
        ((l = Sh(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null), nf(t)),
          Oi(t, !0, n, null, u, a));
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (((e = n.alternate), e !== null && hi(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
        }
        Oi(t, !0, l, null, u, a);
        break;
      case "together":
        Oi(t, !1, null, null, void 0, a);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        ((l = Sh(t.child)),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Oi(t, !1, n, l, u, a));
    }
    return t.child;
  }
  function Nh(e, t, l) {
    var a = t.pendingProps;
    return (Ll(t, t.type, a.value), Je(e, t, a.children, l), t.child);
  }
  function _l(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Wl |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((pa(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(f(153));
    if (t.child !== null) {
      for (
        e = t.child, l = Sl(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = Sl(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function cf(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && ui(e)));
  }
  function q0(e, t, l) {
    switch (t.tag) {
      case 3:
        (Mu(t, t.stateNode.containerInfo),
          Ll(t, Xe, e.memoizedState.cache),
          ya());
        break;
      case 27:
      case 5:
        Rc(t);
        break;
      case 4:
        Mu(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ll(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Ds(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (Kl(t), (t.flags |= 128), null);
          a = pa(e, t, l, !1);
          var n = t.child.childLanes;
          return a || (l & n) !== 0
            ? ph(e, t, l)
            : (Kl(t), (e = _l(e, t, l)), e !== null ? e.sibling : null);
        }
        Kl(t);
        break;
      case 19:
        if (t.flags & 128) return uf(e, t, l);
        if (
          ((n = (e.flags & 128) !== 0),
          (a = (l & t.childLanes) !== 0),
          a || (pa(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
          n)
        ) {
          if (a) return uf(e, t, l);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          eu(t, nt.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), dh(e, t, l, t.pendingProps));
      case 24:
        Ll(t, Xe, e.memoizedState.cache);
    }
    return _l(e, t, l);
  }
  function xh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ze = !0;
      else {
        if (!cf(e, l) && (t.flags & 128) === 0) return ((Ze = !1), q0(e, t, l));
        Ze = (e.flags & 131072) !== 0;
      }
    else ((Ze = !1), he && (t.flags & 1048576) !== 0 && Po(t, Zn, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = xa(t.elementType)), (t.type = e), typeof e == "function"))
            hs(e)
              ? ((a = _a(e, a)), (t.tag = 1), (t = yh(null, t, e, a, l)))
              : ((t.tag = 0), (t = Ps(null, t, e, a, l)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === Z) {
                ((t.tag = 11), (t = fh(null, t, e, a, l)));
                break e;
              } else if (n === R) {
                ((t.tag = 14), (t = rh(null, t, e, a, l)));
                break e;
              } else if (n === qe) {
                ((t.tag = 10), (t.type = e), (t = Nh(null, t, l)));
                break e;
              }
            }
            throw ((t = Se(e) || e), Error(f(306, t, "")));
          }
        }
        return t;
      case 0:
        return Ps(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((a = t.type), (n = _a(a, t.pendingProps)), yh(e, t, a, n, l));
      case 3:
        e: {
          if ((Mu(t, t.stateNode.containerInfo), e === null))
            throw Error(f(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          ((n = u.element), _s(e, t), Pn(t, a, null, l));
          var s = t.memoizedState;
          if (
            ((a = s.cache),
            Ll(t, Xe, a),
            a !== u.cache && Ss(t, [Xe], l, !0),
            In(),
            (a = s.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: s.cache }),
              (t.updateQueue.baseState = u),
              (t.memoizedState = u),
              t.flags & 256)
            ) {
              t = gh(e, t, a, l);
              break e;
            } else if (a !== n) {
              ((n = Ht(Error(f(424)), t)), Kn(n), (t = gh(e, t, a, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  Me = Gt(e.firstChild),
                  Fe = t,
                  he = !0,
                  ql = null,
                  Yt = !0,
                  l = dd(t, null, a, l),
                  t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
          else {
            if ((ya(), a === n)) {
              t = _l(e, t, l);
              break e;
            }
            Je(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          an(e, t),
          e === null
            ? (l = Jm(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : he || (t.stateNode = _m(t.type, t.pendingProps, Ml.current, t))
            : (t.memoizedState = Jm(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Rc(t),
          e === null &&
            he &&
            ((a = t.stateNode = Xm(t.type, t.pendingProps, Ml.current)),
            (Fe = t),
            (Yt = !0),
            (n = Me),
            ta(t.type) ? ((ar = n), (Me = Gt(a.firstChild))) : (Me = n)),
          Je(e, t, t.pendingProps.children, l),
          an(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            he &&
            ((n = a = Me) &&
              ((a = Mg(a, t.type, t.pendingProps, Yt)),
              a !== null
                ? ((t.stateNode = a),
                  (Fe = t),
                  (Me = Gt(a.firstChild)),
                  (Yt = !1),
                  (n = !0))
                : (n = !1)),
            n || Yl(t)),
          Rc(t),
          (n = t.type),
          (u = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (a = u.children),
          kf(n, u) ? (a = null) : s !== null && kf(n, s) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((n = Us(e, t, O0, null, null, l)), (xn._currentValue = n)),
          an(e, t),
          Je(e, t, a, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            he &&
            ((e = l = Me) &&
              ((l = Rg(l, t.pendingProps, Yt)),
              l !== null
                ? ((t.stateNode = l), (Fe = t), (Me = null), (e = !0))
                : (e = !1)),
            e || Yl(t)),
          null
        );
      case 13:
        return ph(e, t, l);
      case 4:
        return (
          Mu(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Ea(t, null, a, l)) : Je(e, t, a, l),
          t.child
        );
      case 11:
        return fh(e, t, t.type, t.pendingProps, l);
      case 7:
        return ((a = t.pendingProps), an(e, t), Je(e, t, a, l), t.child);
      case 8:
        return (Je(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (Je(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return Nh(e, t, l);
      case 9:
        return (
          (n = t.type._context),
          (a = t.pendingProps.children),
          ba(t),
          (n = lt(n)),
          (a = a(n)),
          (t.flags |= 1),
          Je(e, t, a, l),
          t.child
        );
      case 14:
        return rh(e, t, t.type, t.pendingProps, l);
      case 15:
        return oh(e, t, t.type, t.pendingProps, l);
      case 19:
        return uf(e, t, l);
      case 31:
        return H0(e, t, l);
      case 22:
        return dh(e, t, l, t.pendingProps);
      case 24:
        return (
          ba(t),
          (a = lt(Xe)),
          e === null
            ? ((n = js()),
              n === null &&
                ((n = ze),
                (u = Ns()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= l),
                (n = u)),
              (t.memoizedState = { parent: a, cache: n }),
              Ts(t),
              Ll(t, Xe, n))
            : ((e.lanes & l) !== 0 && (_s(e, t), Pn(t, null, null, l), In()),
              (n = e.memoizedState),
              (u = t.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (t.memoizedState = n),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = n),
                  Ll(t, Xe, a))
                : ((a = u.cache),
                  Ll(t, Xe, a),
                  a !== n.cache && Ss(t, [Xe], l, !0))),
          Je(e, t, t.pendingProps.children, l),
          t.child
        );
      case 30:
        return (
          t.stateNode === null &&
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (a = t.pendingProps),
          a.name != null && a.name !== "auto"
            ? (t.flags |= e === null ? 18882560 : 18874368)
            : he && li(t),
          e !== null && e.memoizedProps.name !== a.name
            ? (t.flags |= 4194816)
            : an(e, t),
          Je(e, t, a.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(f(156, t.tag));
  }
  function Ol(e) {
    e.flags |= 4;
  }
  function sf(e, t, l, a, n) {
    var u;
    if (
      ((u = (e.mode & 32) !== 0) &&
        (u =
          l === null
            ? Wm(t, a)
            : Wm(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
      u)
    ) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (am()) e.flags |= 8192;
        else throw ((ja = fi), Es);
    } else e.flags &= -16777217;
  }
  function jh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Im(t)))
      if (am()) e.flags |= 8192;
      else throw ((ja = fi), Es);
  }
  function Ai(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? $r() : 536870912), (e.lanes |= t), (fn |= t)));
  }
  function uu(e, t) {
    if (!he)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
      }
  }
  function Re(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 1206910976),
          (a |= n.flags & 1206910976),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null; )
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = e),
          (n = n.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = l), t);
  }
  function Y0(e, t, l) {
    var a = t.pendingProps;
    switch ((ys(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Re(t), null);
      case 1:
        return (Re(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          jl(Xe),
          Ua(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            ($a(t)
              ? Ol(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), ps())),
          Re(t),
          null
        );
      case 26:
        var n = t.type,
          u = t.memoizedState;
        return (
          e === null
            ? (Ol(t),
              u !== null ? (Re(t), jh(t, u)) : (Re(t), sf(t, n, null, a, l)))
            : u
              ? u !== e.memoizedState
                ? (Ol(t), Re(t), jh(t, u))
                : (Re(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && Ol(t),
                Re(t),
                sf(t, n, e, a, l)),
          null
        );
      case 27:
        if (
          (Ru(t),
          (l = Ml.current),
          (n = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && Ol(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(f(166));
            return (Re(t), (t.subtreeFlags &= -33554433), null);
          }
          ((e = Pt.current),
            $a(t) ? td(t) : ((e = Xm(n, a, l)), (t.stateNode = e), Ol(t)));
        }
        return (Re(t), (t.subtreeFlags &= -33554433), null);
      case 5:
        if ((Ru(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && Ol(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(f(166));
            return (Re(t), (t.subtreeFlags &= -33554433), null);
          }
          if (((u = Pt.current), $a(t))) td(t);
          else {
            var s = yu(Ml.current);
            switch (u) {
              case 1:
                u = s.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                u = s.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    u = s.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    u = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((u = s.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof a.is == "string"
                        ? s.createElement("select", { is: a.is })
                        : s.createElement("select")),
                      a.multiple
                        ? (u.multiple = !0)
                        : a.size && (u.size = a.size));
                    break;
                  default:
                    u =
                      typeof a.is == "string"
                        ? s.createElement(n, { is: a.is })
                        : s.createElement(n);
                }
            }
            ((u[tt] = t), (u[vt] = a));
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6) u.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = u;
            e: switch ((it(u, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ol(t);
          }
        }
        return (
          Re(t),
          (t.subtreeFlags &= -33554433),
          sf(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && Ol(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(f(166));
          if (((e = Ml.current), $a(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (a = null),
              (n = Fe),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((e[tt] = t),
              (e = !!(
                e.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                xm(e.nodeValue, l)
              )),
              e || Yl(t, !0));
          } else
            ((e = yu(e).createTextNode(a)), (e[tt] = t), (t.stateNode = e));
        }
        return (Re(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = $a(t)), l !== null)) {
            if (e === null) {
              if (!a) throw Error(f(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(f(557));
              e[tt] = t;
            } else
              (ya(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Re(t), (e = !1));
          } else
            ((l = ps()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (_t(t), t) : (_t(t), null);
          if ((t.flags & 128) !== 0) throw Error(f(558));
        }
        return (Re(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((n = $a(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(f(318));
              if (
                ((n = t.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(f(317));
              n[tt] = t;
            } else
              (ya(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Re(t), (n = !1));
          } else
            ((n = ps()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return t.flags & 256 ? (_t(t), t) : (_t(t), null);
        }
        return (
          _t(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = a !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((a = t.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (u = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (u = a.memoizedState.cachePool.pool),
                u !== n && (a.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              Ai(t, t.updateQueue),
              Re(t),
              null)
        );
      case 4:
        return (
          Ua(),
          e === null && Xf(t.stateNode.containerInfo),
          (t.flags |= 67108864),
          Re(t),
          null
        );
      case 10:
        return (jl(t.type), Re(t), null);
      case 19:
        if ((Ms(t), (a = t.memoizedState), a === null)) return (Re(t), null);
        if (((n = (t.flags & 128) !== 0), (u = a.rendering), u === null))
          if (n) uu(a, !1);
          else {
            if (Le !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((u = hi(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      uu(a, !1),
                      e = u.updateQueue,
                      t.updateQueue = e,
                      Ai(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;
                  )
                    ($o(l, e), (l = l.sibling));
                  return (
                    eu(t, (nt.current & 1) | 2),
                    he && Nl(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              Nt() > Li &&
              ((t.flags |= 128), (n = !0), uu(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = hi(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Ai(t, e),
                uu(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !u.alternate &&
                  !he)
              )
                return (Re(t), null);
            } else
              2 * Nt() - a.renderingStartTime > Li &&
                l !== 536870912 &&
                ((t.flags |= 128), (n = !0), uu(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((e = a.last),
              e !== null ? (e.sibling = u) : (t.child = u),
              (a.last = u));
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return (
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = Nt()),
            (e.sibling = null),
            (u = nt.current),
            (u = n ? (u & 1) | 2 : u & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !l || he
              ? eu(t, u)
              : ((l = u), De(at, t), De(nt, l), ft === null && (ft = t)),
            he && Nl(t, a.treeForkCount),
            e
          );
        }
        return (Re(t), null);
      case 22:
      case 23:
        return (
          _t(t),
          Cs(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Re(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Re(t),
          (l = t.updateQueue),
          l !== null && Ai(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== l && (t.flags |= 2048),
          e !== null && et(Na),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          jl(Xe),
          Re(t),
          null
        );
      case 25:
        return null;
      case 30:
        return ((t.flags |= 33554432), Re(t), null);
    }
    throw Error(f(156, t.tag));
  }
  function L0(e, t) {
    switch ((ys(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          jl(Xe),
          Ua(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Ru(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((_t(t), t.alternate === null)) throw Error(f(340));
          ya();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (_t(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(f(340));
          ya();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (
          Ms(t),
          (e = t.flags),
          e & 65536
            ? ((t.flags = (e & -65537) | 128),
              (e = t.memoizedState),
              e !== null && ((e.rendering = null), (e.tail = null)),
              (t.flags |= 4),
              t)
            : null
        );
      case 4:
        return (Ua(), null);
      case 10:
        return (jl(t.type), null);
      case 22:
      case 23:
        return (
          _t(t),
          Cs(),
          e !== null && et(Na),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (jl(Xe), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Eh(e, t) {
    switch ((ys(t), t.tag)) {
      case 3:
        (jl(Xe), Ua());
        break;
      case 26:
      case 27:
      case 5:
        Ru(t);
        break;
      case 4:
        Ua();
        break;
      case 31:
        t.memoizedState !== null && _t(t);
        break;
      case 13:
        _t(t);
        break;
      case 19:
        Ms(t);
        break;
      case 10:
        jl(t.type);
        break;
      case 22:
      case 23:
        (_t(t), Cs(), e !== null && et(Na));
        break;
      case 24:
        jl(Xe);
    }
  }
  function iu(e, t) {
    try {
      var l = t.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create,
              s = l.inst;
            ((a = u()), (s.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      _e(t, t.return, o);
    }
  }
  function kl(e, t, l) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst,
              o = s.destroy;
            if (o !== void 0) {
              ((s.destroy = void 0), (n = t));
              var m = l,
                N = o;
              try {
                N();
              } catch (_) {
                _e(n, m, _);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      _e(t, t.return, _);
    }
  }
  function Th(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        md(t, l);
      } catch (a) {
        _e(e, e.return, a);
      }
    }
  }
  function _h(e, t, l) {
    ((l.props = _a(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      _e(e, t, a);
    }
  }
  function al(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode,
              u = pl(e.memoizedProps, n);
            ((n.ref === null || n.ref.name !== u) && (n.ref = Rm(u)),
              (a = n.ref));
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Dt(e);
              (g(e.child, !1, Cg, s, void 0, void 0), (e.stateNode = s));
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
      }
    } catch (o) {
      _e(e, t, o);
    }
  }
  function ut(e, t) {
    var l = e.ref,
      a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          _e(e, t, n);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          _e(e, t, n);
        }
      else l.current = null;
  }
  function zi(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    )
      for (var l = 0; l < t.length; l++) Ym(e.stateNode, t[l]);
  }
  function Oh(e) {
    for (
      var t = e.return;
      t !== null && (rf(t) && Ym(e.stateNode, t.stateNode), !ff(t));
    )
      t = t.return;
  }
  function cu(e) {
    for (
      var t = e.return;
      t !== null && (rf(t) && Dg(e.stateNode, t.stateNode), !ff(t));
    )
      t = t.return;
  }
  function ff(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function rf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function of(e) {
    var t = e.type,
      l = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function df(e, t, l) {
    try {
      var a = e.stateNode;
      (dg(a, e.type, l, t), (a[vt] = t));
    } catch (n) {
      _e(e, e.return, n);
    }
  }
  function Ah(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && ta(e.type)) ||
      e.tag === 4
    );
  }
  function hf(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ah(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && ta(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function mf(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(n, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            t.appendChild(n),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = el)),
        zi(e, a),
        (Ne = !0));
    else if (
      n !== 4 &&
      (n === 27 &&
        (zi(e, a), (a = null), ta(e.type) && ((l = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    )
      for (mf(e, t, l, a), e = e.sibling; e !== null; )
        (mf(e, t, l, a), (e = e.sibling));
  }
  function Ci(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((n = e.stateNode),
        t ? l.insertBefore(n, t) : l.appendChild(n),
        zi(e, a),
        (Ne = !0));
    else if (
      n !== 4 &&
      (n === 27 && (zi(e, a), (a = null), ta(e.type) && (l = e.stateNode)),
      (e = e.child),
      e !== null)
    )
      for (Ci(e, t, l, a), e = e.sibling; e !== null; )
        (Ci(e, t, l, a), (e = e.sibling));
  }
  function zh(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      (it(t, a, l), (t[tt] = e), (t[vt] = l));
    } catch (u) {
      _e(e, e.return, u);
    }
  }
  var Di = !1,
    Ot = null;
  function Ch(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Di = !0);
  }
  var nl = null;
  function Dh() {
    var e = nl;
    return ((nl = null), e);
  }
  var gt = 0;
  function nn(e, t, l, a, n) {
    return ((gt = 0), Mh(e.child, t, l, a, n));
  }
  function Mh(e, t, l, a, n) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var o = Wf(s);
          (a.push(o), o.view && (u = !0));
        } else u || (Wf(s).view && (u = !0));
        ((Di = !0), Dm(s, gt === 0 ? t : t + "_" + gt, l), gt++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && n) || (Mh(e.child, t, l, a, n) && (u = !0)));
      e = e.sibling;
    }
    return u;
  }
  function ul(e, t) {
    for (; e !== null; )
      (e.tag === 5
        ? Mm(e.stateNode, e.memoizedProps)
        : (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && t) || ul(e.child, t)),
        (e = e.sibling));
  }
  function Mi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (Mi(e),
          e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
        ) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(f(544));
          var l = t.name;
          ((t = bl(t.default, t.share)),
            t !== "none" && (nn(e, l, t, null, !1) || ul(e.child, !1)));
        }
        e = e.sibling;
      }
  }
  function vf(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode,
        a = e.memoizedProps,
        n = pl(a, l),
        u = bl(a.default, l.paired ? a.share : a.enter);
      u !== "none"
        ? nn(e, n, u, null, !1)
          ? (Mi(e), l.paired || t || hn(e, a.onEnter))
          : ul(e.child, !1)
        : Mi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (vf(e, t), (e = e.sibling));
    else Mi(e);
  }
  function yf(e) {
    if (Ot !== null && Ot.size !== 0) {
      var t = Ot;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps,
                a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var u = bl(l.default, l.share);
                  if (
                    (u !== "none" &&
                      (nn(e, a, u, null, !1)
                        ? ((u = e.stateNode),
                          (n.paired = u),
                          (u.paired = n),
                          hn(e, l.onShare))
                        : ul(e.child, !1)),
                    t.delete(a),
                    t.size === 0)
                  )
                    break;
                }
              }
            }
            yf(e);
          }
          e = e.sibling;
        }
    }
  }
  function gf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps,
        l = pl(t, e.stateNode),
        a = Ot !== null ? Ot.get(l) : void 0,
        n = bl(t.default, a !== void 0 ? t.share : t.exit);
      (n !== "none" &&
        (nn(e, l, n, null, !1)
          ? a !== void 0
            ? ((n = e.stateNode),
              (a.paired = n),
              (n.paired = a),
              Ot.delete(l),
              hn(e, t.onShare))
            : hn(e, t.onExit)
          : ul(e.child, !1)),
        Ot !== null && yf(e));
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (gf(e), (e = e.sibling));
    else Ot !== null && yf(e);
  }
  function Rh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          l = pl(t, e.stateNode);
        ((t = bl(t.default, t.update)),
          (e.flags &= -5),
          t !== "none" && nn(e, l, t, (e.memoizedState = []), !1));
      } else (e.subtreeFlags & 33554432) !== 0 && Rh(e);
      e = e.sibling;
    }
  }
  function pf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && ((t.paired = null), ul(e.child, !1));
          }
          pf(e);
        }
        e = e.sibling;
      }
  }
  function Ri(e) {
    if (e.tag === 30) ((e.stateNode.paired = null), ul(e.child, !1), pf(e));
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; ) (Ri(e), (e = e.sibling));
    else pf(e);
  }
  function Uh(e) {
    for (e = e.child; e !== null; )
      (e.tag === 30
        ? ul(e.child, !1)
        : (e.subtreeFlags & 33554432) !== 0 && Uh(e),
        (e = e.sibling));
  }
  function bf(e, t, l, a, n, u, s) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (u !== null && gt < u.length) {
          var N = u[gt],
            _ = Wf(m);
          (N.view || _.view) && (o = !0);
          var C;
          if ((C = (e.flags & 4) === 0))
            if (_.clip) C = !0;
            else {
              C = N.rect;
              var b = _.rect;
              C =
                C.y !== b.y ||
                C.x !== b.x ||
                C.height !== b.height ||
                C.width !== b.width;
            }
          (C && (e.flags |= 4),
            _.abs
              ? (_ = !N.abs)
              : ((N = N.rect),
                (_ = _.rect),
                (_ = N.height !== _.height || N.width !== _.width)),
            _ && (e.flags |= 32));
        } else e.flags |= 32;
        ((e.flags & 4) !== 0 && Dm(m, gt === 0 ? l : l + "_" + gt, n),
          (o && (e.flags & 4) !== 0) ||
            (nl === null && (nl = []),
            nl.push(m, gt === 0 ? a : a + "_" + gt, t.memoizedProps)),
          gt++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          (t.tag === 30 && s
            ? (e.flags |= t.flags & 32)
            : bf(e, t.child, l, a, n, u, s) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function wh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps,
          a = e.stateNode,
          n = pl(l, a),
          u = bl(l.default, l.update),
          s;
        ((s = e.memoizedState), (e.memoizedState = null), (a = e));
        var o = e.child;
        ((gt = 0),
          (n = bf(a, o, n, n, u, s, !1)),
          (e.flags & 4) !== 0 && n && hn(e, l.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && wh(e);
      e = e.sibling;
    }
  }
  var $e = !1,
    Ee = !1,
    il = !1,
    Sf = !1,
    Hh = typeof WeakSet == "function" ? WeakSet : Set,
    We = null,
    cl = !1,
    su = !1,
    Ui = !1,
    Nf = !1;
  function G0(e, t, l) {
    if (((e = e.containerInfo), (Kf = jn), (e = Lo(e)), is(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset,
              s = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, s.nodeType);
            } catch {
              a = null;
              break e;
            }
            var o = 0,
              m = -1,
              N = -1,
              _ = 0,
              C = 0,
              b = e,
              T = null;
            t: for (;;) {
              for (
                var X;
                b !== a || (u !== 0 && b.nodeType !== 3) || (m = o + u),
                  b !== s || (n !== 0 && b.nodeType !== 3) || (N = o + n),
                  b.nodeType === 3 && (o += b.nodeValue.length),
                  (X = b.firstChild) !== null;
              )
                ((T = b), (b = X));
              for (;;) {
                if (b === e) break t;
                if (
                  (T === a && ++_ === u && (m = o),
                  T === s && ++C === n && (N = o),
                  (X = b.nextSibling) !== null)
                )
                  break;
                ((b = T), (T = b.parentNode));
              }
              b = X;
            }
            a = m === -1 || N === -1 ? null : { start: m, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Jf = { focusedElem: e, selectionRange: a },
        jn = !1,
        l = (l & 335544064) === l,
        We = t,
        t = l ? 9270 : 1024;
      We !== null;
    ) {
      if (((e = We), l && ((a = e.deletions), a !== null)))
        for (u = 0; u < a.length; u++) l && gf(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0) (l && Ch(e), wi(l));
      else {
        if (e.tag === 22) {
          if (((a = e.alternate), e.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && l && gf(a), wi(l));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (l && Ch(e), wi(l));
            continue;
          }
        }
        ((a = e.child),
          (e.subtreeFlags & t) !== 0 && a !== null
            ? ((a.return = e), (We = a))
            : (l && Rh(e), wi(l)));
      }
    }
    Ot = null;
  }
  function wi(e) {
    for (; We !== null; ) {
      var t = We,
        l = e,
        a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
            var u = t.stateNode;
            try {
              var s = _a(t.type, n);
              ((l = u.getSnapshotBeforeUpdate(s, a)),
                (u.__reactInternalSnapshotBeforeUpdate = l));
            } catch (o) {
              _e(t, t.return, o);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((a = t.stateNode.containerInfo), (l = a.nodeType), l === 9))
              er(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  er(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l &&
            a !== null &&
            ((l = pl(a.memoizedProps, a.stateNode)),
            (n = t.memoizedProps),
            (n = bl(n.default, n.update)),
            n !== "none" && nn(a, l, n, (a.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (((a = t.sibling), a !== null)) {
        ((a.return = t.return), (We = a));
        break;
      }
      We = t.return;
    }
  }
  function Bh(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (sl(e, l), a & 4 && iu(5, l));
        break;
      case 1:
        if ((sl(e, l), a & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              _e(l, l.return, s);
            }
          else {
            var n = _a(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              _e(l, l.return, s);
            }
          }
        (a & 64 && Th(l), a & 512 && al(l, l.return));
        break;
      case 3:
        if ((sl(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            md(e, t);
          } catch (s) {
            _e(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && zh(l);
      case 26:
      case 5:
        (sl(e, l), t === null && a & 4 && of(l), a & 512 && al(l, l.return));
        break;
      case 12:
        sl(e, l);
        break;
      case 31:
        (sl(e, l), a & 4 && Gh(e, l));
        break;
      case 13:
        (sl(e, l),
          a & 4 && Vh(e, l),
          a & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = P0.bind(null, l)), Ug(e, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || $e), !a)) {
          var u = (t !== null && t.memoizedState !== null) || Ee;
          ((t = $e),
            (n = Ee),
            ($e = a),
            (Ee = u) && !n
              ? ((a = 2),
                (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                Jt(e, l, a))
              : sl(e, l),
            ($e = t),
            (Ee = n));
        }
        break;
      case 30:
        (sl(e, l), a & 512 && al(l, l.return));
        break;
      case 7:
        a & 512 && al(l, l.return);
      default:
        sl(e, l);
    }
  }
  function xf(e, t) {
    for (e = e.child; e !== null; ) (qh(e, t), (e = e.sibling));
  }
  function qh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var n = e.stateNode,
              u = e.memoizedProps.style,
              s = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display =
              s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (m) {
          _e(e, e.return, m);
        }
        jf(e, t);
        break;
      case 6:
        try {
          ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (Ne = !0));
        } catch (m) {
          _e(e, e.return, m);
        }
        break;
      case 18:
        try {
          var o = e.stateNode;
          t ? Cm(o, !0) : Cm(e.stateNode, !1);
        } catch (m) {
          _e(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && xf(e, t);
        break;
      default:
        xf(e, t);
    }
  }
  function jf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e,
            a = t;
          switch (l.tag) {
            case 4:
              qh(l, a);
              break e;
            case 22:
              l.memoizedState === null && jf(l, a);
              break e;
            default:
              jf(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Yh(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Yh(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && Lu(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var we = null,
    pt = !1;
  function Zt(e, t, l) {
    for (l = l.child; l !== null; ) (Lh(e, t, l), (l = l.sibling));
  }
  function Lh(e, t, l) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(Dn, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (Ee || ut(l, t),
          Zt(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode &&
              !Ee &&
              ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        (Ee || ut(l, t), cu(l));
        var a = we,
          n = pt;
        (ta(l.type) && ((we = l.stateNode), (pt = !1)),
          Zt(e, t, l),
          Qm(l.stateNode, l.type, l.memoizedProps),
          (we = a),
          (pt = n));
        break;
      case 5:
        (Ee || ut(l, t), cu(l));
      case 6:
        if (
          (l.tag === 6 && cu(l),
          (a = we),
          (n = pt),
          (we = null),
          Zt(e, t, l),
          (we = a),
          (pt = n),
          we !== null)
        )
          if (pt)
            try {
              ((we.nodeType === 9
                ? we.body
                : we.nodeName === "HTML"
                  ? we.ownerDocument.body
                  : we
              ).removeChild(l.stateNode),
                (Ne = !0));
            } catch (u) {
              _e(l, t, u);
            }
          else
            try {
              (we.removeChild(l.stateNode), (Ne = !0));
            } catch (u) {
              _e(l, t, u);
            }
        break;
      case 18:
        we !== null &&
          (pt
            ? ((e = we),
              zm(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              En(e))
            : zm(we, l.stateNode));
        break;
      case 4:
        ((a = we),
          (n = pt),
          (we = l.stateNode.containerInfo),
          (pt = !0),
          Zt(e, t, l),
          (we = a),
          (pt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (kl(2, l, t), Ee || kl(4, l, t), Zt(e, t, l));
        break;
      case 1:
        (Ee ||
          (ut(l, t),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && _h(l, t, a)),
          Zt(e, t, l));
        break;
      case 21:
        Zt(e, t, l);
        break;
      case 22:
        ((Ee = (a = Ee) || l.memoizedState !== null), Zt(e, t, l), (Ee = a));
        break;
      case 30:
        (ut(l, t), Zt(e, t, l));
        break;
      case 7:
        (Ee || ut(l, t), Zt(e, t, l));
        break;
      default:
        Zt(e, t, l);
    }
  }
  function Gh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        En(e);
      } catch (l) {
        _e(t, t.return, l);
      }
    }
  }
  function Vh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        En(e);
      } catch (l) {
        _e(t, t.return, l);
      }
  }
  function V0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Hh()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Hh()),
          t
        );
      default:
        throw Error(f(435, e.tag));
    }
  }
  function Hi(e, t) {
    var l = V0(e);
    t.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = eg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function dt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n],
          s = e,
          o = t,
          m = o;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (ta(m.type)) {
                ((we = m.stateNode), (pt = !1));
                break e;
              }
              break;
            case 5:
              ((we = m.stateNode), (pt = !1));
              break e;
            case 3:
            case 4:
              ((we = m.stateNode.containerInfo), (pt = !0));
              break e;
          }
          m = m.return;
        }
        if (we === null) throw Error(f(160));
        (Lh(s, o, u),
          (we = null),
          (pt = !1),
          (s = u.alternate),
          s !== null && (s.return = null),
          (u.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) (Xh(t, e, l), (t = t.sibling));
  }
  var Kt = null;
  function Xh(e, t, l) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          n & 4 &&
          ((a = e.updateQueue), (a = a !== null ? a.events : null), a !== null)
        )
          for (var u = 0; u < a.length; u++) {
            var s = a[u];
            s.ref.impl = s.nextImpl;
          }
        (dt(t, e, l),
          ht(e),
          n & 4 && (kl(3, e, e.return), iu(3, e), kl(5, e, e.return)));
        break;
      case 1:
        (dt(t, e, l),
          ht(e),
          n & 512 && (Ee || a === null || ut(a, a.return)),
          n & 64 &&
            $e &&
            ((e = e.updateQueue),
            e !== null &&
              ((t = e.callbacks),
              t !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? t : l.concat(t))))));
        break;
      case 26:
        if (
          ((u = Kt),
          dt(t, e, l),
          ht(e),
          n & 512 && (Ee || a === null || ut(a, a.return)),
          n & 4)
        )
          if (
            ((n = a !== null ? a.memoizedState : null),
            (l = e.memoizedState),
            a === null)
          )
            if (l === null)
              if (e.stateNode === null)
                if ($e)
                  e.stateNode = _m(e.type, e.memoizedProps, t.containerInfo, e);
                else {
                  e: {
                    ((t = e.type),
                      (l = e.memoizedProps),
                      (n = u.ownerDocument || u));
                    t: switch (t) {
                      case "title":
                        ((a = n.getElementsByTagName("title")[0]),
                          (!a ||
                            a[Un] ||
                            a[tt] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = n.createElement(t)),
                            n.head.insertBefore(
                              a,
                              n.querySelector("head > title"),
                            )),
                          it(a, t, l),
                          (a[tt] = e),
                          ke(a),
                          (t = a));
                        break e;
                      case "link":
                        if (
                          (u = $m("link", "href", n).get(t + (l.href || "")))
                        ) {
                          for (s = 0; s < u.length; s++)
                            if (
                              ((a = u[s]),
                              a.getAttribute("href") ===
                                (l.href == null || l.href === ""
                                  ? null
                                  : l.href) &&
                                a.getAttribute("rel") ===
                                  (l.rel == null ? null : l.rel) &&
                                a.getAttribute("title") ===
                                  (l.title == null ? null : l.title) &&
                                a.getAttribute("crossorigin") ===
                                  (l.crossOrigin == null
                                    ? null
                                    : l.crossOrigin))
                            ) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          it(a, t, l),
                          n.head.appendChild(a));
                        break;
                      case "meta":
                        if (
                          (u = $m("meta", "content", n).get(
                            t + (l.content || ""),
                          ))
                        ) {
                          for (s = 0; s < u.length; s++)
                            if (
                              ((a = u[s]),
                              a.getAttribute("content") ===
                                (l.content == null ? null : "" + l.content) &&
                                a.getAttribute("name") ===
                                  (l.name == null ? null : l.name) &&
                                a.getAttribute("property") ===
                                  (l.property == null ? null : l.property) &&
                                a.getAttribute("http-equiv") ===
                                  (l.httpEquiv == null ? null : l.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (l.charSet == null ? null : l.charSet))
                            ) {
                              u.splice(s, 1);
                              break t;
                            }
                        }
                        ((a = n.createElement(t)),
                          it(a, t, l),
                          n.head.appendChild(a));
                        break;
                      default:
                        throw Error(f(468, t));
                    }
                    ((a[tt] = e), ke(a), (t = a));
                  }
                  e.stateNode = t;
                }
              else $e || cr(u, e.type, e.stateNode);
            else e.stateNode = Fm(u, l, e.memoizedProps);
          else
            n !== l
              ? (n === null
                  ? ((t = a.stateNode),
                    t === null || Ee || t.parentNode.removeChild(t))
                  : n.count--,
                l === null
                  ? $e || cr(u, e.type, e.stateNode)
                  : Fm(u, l, e.memoizedProps))
              : l === null &&
                e.stateNode !== null &&
                df(e, e.memoizedProps, a.memoizedProps);
        break;
      case 27:
        (dt(t, e, l),
          ht(e),
          n & 512 && (Ee || a === null || ut(a, a.return)),
          a !== null && n & 4 && df(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((u = il),
          (il = !1),
          dt(t, e, l),
          (il = u),
          ht(e),
          n & 512 && (Ee || a === null || ut(a, a.return)),
          e.flags & 32)
        ) {
          t = e.stateNode;
          try {
            (La(t, ""), (Ne = !0));
          } catch (_) {
            _e(e, e.return, _);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((t = e.memoizedProps), df(e, t, a !== null ? a.memoizedProps : t)),
          n & 1024 && (Sf = !0));
        break;
      case 6:
        if ((dt(t, e, l), ht(e), n & 4)) {
          if (e.stateNode === null) throw Error(f(162));
          ((t = e.memoizedProps), (l = e.stateNode));
          try {
            ((l.nodeValue = t), (Ne = !0));
          } catch (_) {
            _e(e, e.return, _);
          }
        }
        break;
      case 3:
        if (
          ((Ne = !1),
          (Wi = null),
          (u = Kt),
          (Kt = gu(t.containerInfo)),
          dt(t, e, l),
          (Kt = u),
          ht(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            En(t.containerInfo);
          } catch (_) {
            _e(e, e.return, _);
          }
        (Sf && ((Sf = !1), Qh(e)), (Ne = !1));
        break;
      case 4:
        ((n = il),
          (il = $e),
          (a = fo()),
          (u = Kt),
          (Kt = gu(e.stateNode.containerInfo)),
          dt(t, e, l),
          ht(e),
          (Kt = u),
          Ne && su && (Ui = !0),
          (Ne = a),
          (il = n));
        break;
      case 12:
        (dt(t, e, l), ht(e));
        break;
      case 31:
        (dt(t, e, l),
          ht(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Hi(e, t))));
        break;
      case 13:
        (dt(t, e, l),
          ht(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Yi = Nt()),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Hi(e, t))));
        break;
      case 22:
        ((u = e.memoizedState !== null),
          (s = a !== null && a.memoizedState !== null));
        var o = $e,
          m = Ee,
          N = il;
        (($e = o || u),
          (il = N || u),
          (Ee = m || s),
          dt(t, e, l),
          (Ee = m),
          (il = N),
          ($e = o),
          ht(e),
          n & 8192 &&
            ((t = e.stateNode),
            (t._visibility = u ? t._visibility & -2 : t._visibility | 1),
            !u ||
              a === null ||
              s ||
              $e ||
              Ee ||
              ((t = s || Ee),
              (l = $e),
              (a = Ee),
              ($e = u || $e),
              (Ee = t),
              Fl(e, 2),
              ($e = l),
              (Ee = a)),
            (!u && il) || xf(e, u)),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null &&
              ((l = t.retryQueue),
              l !== null && ((t.retryQueue = null), Hi(e, l)))));
        break;
      case 19:
        (dt(t, e, l),
          ht(e),
          n & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), Hi(e, t))));
        break;
      case 30:
        (n & 512 && (Ee || a === null || ut(a, a.return)),
          (n = fo()),
          (u = su),
          (s = (l & 335544064) === l),
          (o = e.memoizedProps),
          (su = s && bl(o.default, o.update) !== "none"),
          dt(t, e, l),
          ht(e),
          s && a !== null && Ne && (e.flags |= 4),
          (su = u),
          (Ne = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (Ee || a === null || ut(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = e));
      default:
        (dt(t, e, l), ht(e));
    }
  }
  function ht(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Ah(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (rf(n)) {
            var u = n.stateNode;
            a === null ? (a = [u]) : a.push(u);
          }
          if (ff(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var o = l.stateNode,
              m = hf(e);
            Ci(e, m, o, s);
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (La(N, ""), (l.flags &= -33));
            var _ = hf(e);
            Ci(e, _, N, s);
            break;
          case 3:
          case 4:
            var C = l.stateNode.containerInfo,
              b = hf(e);
            mf(e, b, C, s);
            break;
          default:
            throw Error(f(161));
        }
      } catch (T) {
        _e(e, e.return, T);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Qh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        (Qh(t),
          t.tag === 5 &&
            t.flags & 1024 &&
            ((t = t.stateNode), (jn = !0), t.reset(), (jn = !1)),
          (e = e.sibling));
      }
  }
  function un(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; ) (Zh(t, e), (t = t.sibling));
    else wh(t);
  }
  function Zh(e, t) {
    var l = e.alternate;
    if (l === null) vf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (((Nf = cl = !1), Dh(), un(t, e), !cl && !Ui)) {
            if (((e = nl), e !== null))
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                (Mm(l, e[a + 2]),
                  (l = l.ownerDocument.documentElement),
                  l !== null &&
                    l.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((e = t.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.documentElement
                  : e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "" &&
                ((e.style.viewTransitionName = "none"),
                e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                e.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (Nf = !0));
          }
          nl = null;
          break;
        case 5:
          un(t, e);
          break;
        case 4:
          ((a = cl), (cl = !1), un(t, e), cl && (Ui = !0), (cl = a));
          break;
        case 22:
          e.memoizedState === null &&
            (l.memoizedState !== null ? vf(e, !1) : un(t, e));
          break;
        case 30:
          ((a = cl), (n = Dh()), (cl = !1), un(t, e), cl && (e.flags |= 4));
          var u = e.memoizedProps,
            s = e.stateNode;
          ((t = pl(u, s)), (s = pl(l.memoizedProps, s)));
          var o = bl(u.default, u.update);
          (o === "none"
            ? (t = !1)
            : ((u = l.memoizedState),
              (l.memoizedState = null),
              (l = e.child),
              (gt = 0),
              (t = bf(e, l, t, s, o, u, !0)),
              gt !== (u === null ? 0 : u.length) && (e.flags |= 32)),
            (e.flags & 4) !== 0 && t
              ? (hn(e, e.memoizedProps.onUpdate), (nl = n))
              : n !== null && (n.push.apply(n, nl), (nl = n)),
            (cl = (e.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          un(t, e);
      }
  }
  function sl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) (Bh(e, t.alternate, t), (t = t.sibling));
  }
  function Fl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e,
        a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (kl(4, l, l.return), Fl(l, a));
          break;
        case 1:
          ut(l, l.return);
          var n = l.stateNode;
          (typeof n.componentWillUnmount == "function" && _h(l, l.return, n),
            Fl(l, a));
          break;
        case 27:
          (a & 2) !== 0 && Qm(l.stateNode, l.type, l.memoizedProps);
        case 5:
          (ut(l, l.return), (l.tag !== 5 && l.tag !== 27) || cu(l), Fl(l, a));
          break;
        case 6:
          cu(l);
          break;
        case 26:
          (ut(l, l.return),
            (n = l.stateNode),
            l.memoizedState !== null ||
              n === null ||
              Ee ||
              n.parentNode.removeChild(n),
            Fl(l, a));
          break;
        case 22:
          l.memoizedState === null && Fl(l, a);
          break;
        case 30:
          (ut(l, l.return), Fl(l, a));
          break;
        case 7:
          ut(l, l.return);
        default:
          Fl(l, a);
      }
      e = e.sibling;
    }
  }
  function Jt(e, t, l) {
    for (
      l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child;
      t !== null;
    ) {
      var a = t.alternate,
        n = e,
        u = t,
        s = u.flags,
        o = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Jt(n, u, l), iu(4, u));
          break;
        case 1:
          if (
            (Jt(n, u, l),
            (a = u),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (_) {
              _e(a, a.return, _);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var m = a.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  hd(N[n], m);
            } catch (_) {
              _e(a, a.return, _);
            }
          }
          (o && s & 64 && Th(u), al(u, u.return));
          break;
        case 27:
          (l & 2) !== 0 && zh(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || Oh(u),
            Jt(n, u, l),
            o && a === null && s & 4 && of(u),
            al(u, u.return));
          break;
        case 6:
          Oh(u);
          break;
        case 26:
          ((m = u.stateNode),
            u.memoizedState !== null ||
              m === null ||
              $e ||
              cr(gu(m.ownerDocument), u.type, m),
            Jt(n, u, l),
            o && a === null && s & 4 && of(u),
            al(u, u.return));
          break;
        case 12:
          Jt(n, u, l);
          break;
        case 31:
          (Jt(n, u, l), o && s & 4 && Gh(n, u));
          break;
        case 13:
          (Jt(n, u, l), o && s & 4 && Vh(n, u));
          break;
        case 22:
          (u.memoizedState === null && Jt(n, u, l), al(u, u.return));
          break;
        case 30:
          (Jt(n, u, l), al(u, u.return));
          break;
        case 7:
          al(u, u.return);
        default:
          Jt(n, u, l);
      }
      t = t.sibling;
    }
  }
  function Ef(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && Jn(l)));
  }
  function Tf(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Jn(e)));
  }
  function Lt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; ) (Kh(e, t, l, a), (t = t.sibling));
    else n && Uh(t);
  }
  function Kh(e, t, l, a) {
    var n = (l & 335544064) === l;
    n &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null &&
      Ri(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Lt(e, t, l, a), u & 2048 && iu(9, t));
        break;
      case 1:
        Lt(e, t, l, a);
        break;
      case 3:
        (Lt(e, t, l, a),
          n &&
            Nf &&
            ((e = e.containerInfo),
            (e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            e.style.viewTransitionName === "root" &&
              (e.style.viewTransitionName = ""),
            (e = e.ownerDocument.documentElement),
            e !== null &&
              e.style.viewTransitionName === "none" &&
              (e.style.viewTransitionName = "")),
          u & 2048 &&
            ((u = null),
            t.alternate !== null && (u = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== u && (t.refCount++, u != null && Jn(u))));
        break;
      case 12:
        if (u & 2048) {
          (Lt(e, t, l, a), (u = t.stateNode));
          try {
            var s = t.memoizedProps,
              o = s.id,
              m = s.onPostCommit;
            typeof m == "function" &&
              m(
                o,
                t.alternate === null ? "mount" : "update",
                u.passiveEffectDuration,
                -0,
              );
          } catch (N) {
            _e(t, t.return, N);
          }
        } else Lt(e, t, l, a);
        break;
      case 31:
        Lt(e, t, l, a);
        break;
      case 13:
        Lt(e, t, l, a);
        break;
      case 23:
        break;
      case 22:
        ((s = t.stateNode),
          (o = t.alternate),
          t.memoizedState !== null
            ? (n && o !== null && o.memoizedState === null && Ri(o),
              s._visibility & 2 ? Lt(e, t, l, a) : fu(e, t))
            : (n && o !== null && o.memoizedState !== null && Ri(t),
              s._visibility & 2
                ? Lt(e, t, l, a)
                : ((s._visibility |= 2),
                  cn(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && Ef(o, t));
        break;
      case 24:
        (Lt(e, t, l, a), u & 2048 && Tf(t.alternate, t));
        break;
      case 30:
        (n &&
          ((u = t.alternate), u !== null && (ul(u.child, !0), ul(t.child, !0))),
          Lt(e, t, l, a));
        break;
      default:
        Lt(e, t, l, a);
    }
  }
  function cn(e, t, l, a, n) {
    for (
      n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var u = e,
        s = t,
        o = l,
        m = a,
        N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (cn(u, s, o, m, n), iu(8, s));
          break;
        case 23:
          break;
        case 22:
          var _ = s.stateNode;
          (s.memoizedState !== null
            ? _._visibility & 2
              ? cn(u, s, o, m, n)
              : fu(u, s)
            : ((_._visibility |= 2), cn(u, s, o, m, n)),
            n && N & 2048 && Ef(s.alternate, s));
          break;
        case 24:
          (cn(u, s, o, m, n), n && N & 2048 && Tf(s.alternate, s));
          break;
        default:
          cn(u, s, o, m, n);
      }
      t = t.sibling;
    }
  }
  function fu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e,
          a = t,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (fu(l, a), n & 2048 && Ef(a.alternate, a));
            break;
          case 24:
            (fu(l, a), n & 2048 && Tf(a.alternate, a));
            break;
          default:
            fu(l, a);
        }
        t = t.sibling;
      }
  }
  var Oa = 8192;
  function Aa(e, t, l) {
    if (e.subtreeFlags & Oa)
      for (e = e.child; e !== null; ) (Jh(e, t, l), (e = e.sibling));
  }
  function Jh(e, t, l) {
    switch (e.tag) {
      case 26:
        (Aa(e, t, l),
          e.flags & Oa &&
            (e.memoizedState !== null
              ? kg(l, Kt, e.memoizedState, e.memoizedProps)
              : ((e = e.stateNode), (t & 335544128) === t && ev(l, e))));
        break;
      case 5:
        (Aa(e, t, l),
          e.flags & Oa &&
            ((e = e.stateNode), (t & 335544128) === t && ev(l, e)));
        break;
      case 3:
      case 4:
        var a = Kt;
        ((Kt = gu(e.stateNode.containerInfo)), Aa(e, t, l), (Kt = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Oa), (Oa = 16777216), Aa(e, t, l), (Oa = a))
            : Aa(e, t, l));
        break;
      case 30:
        if (
          (e.flags & Oa) !== 0 &&
          ((a = e.memoizedProps.name), a != null && a !== "auto")
        ) {
          var n = e.stateNode;
          ((n.paired = null), Ot === null && (Ot = new Map()), Ot.set(a, n));
        }
        Aa(e, t, l);
        break;
      default:
        Aa(e, t, l);
    }
  }
  function kh(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function ru(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((We = a), $h(a, e));
        }
      kh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (Fh(e), (e = e.sibling));
  }
  function Fh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (ru(e), e.flags & 2048 && kl(9, e, e.return));
        break;
      case 3:
        ru(e);
        break;
      case 12:
        ru(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Bi(e))
          : ru(e);
        break;
      default:
        ru(e);
    }
  }
  function Bi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((We = a), $h(a, e));
        }
      kh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (kl(8, t, t.return), Bi(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Bi(t)));
          break;
        default:
          Bi(t);
      }
      e = e.sibling;
    }
  }
  function $h(e, t) {
    for (; We !== null; ) {
      var l = We;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Jn(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (We = a));
      else
        e: for (l = e; We !== null; ) {
          a = We;
          var n = a.sibling,
            u = a.return;
          if ((Yh(a), a === l)) {
            We = null;
            break e;
          }
          if (n !== null) {
            ((n.return = u), (We = n));
            break e;
          }
          We = u;
        }
    }
  }
  var X0 = {
      getCacheForType: function (e) {
        var t = lt(Xe),
          l = t.data.get(e);
        return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
      },
      cacheSignal: function () {
        return lt(Xe).controller.signal;
      },
    },
    Q0 = typeof WeakMap == "function" ? WeakMap : Map,
    je = 0,
    ze = null,
    me = null,
    ye = 0,
    Te = 0,
    At = null,
    $l = !1,
    sn = !1,
    _f = !1,
    Al = 0,
    Le = 0,
    Wl = 0,
    za = 0,
    qi = 0,
    zt = 0,
    fn = 0,
    ou = null,
    bt = null,
    Of = !1,
    Yi = 0,
    Wh = 0,
    Li = 1 / 0,
    Gi = null,
    Il = null,
    He = 0,
    kt = null,
    Ca = null,
    fl = 0,
    Af = 0,
    zf = null,
    Ih = null,
    rn = null,
    on = null,
    dn = null,
    du = 0,
    Vi = null;
  function Ct() {
    return (je & 2) !== 0 && ye !== 0 ? ye & -ye : I.T !== null ? Yf() : eo();
  }
  function Ph() {
    if (zt === 0)
      if ((ye & 536870912) === 0 || he) {
        var e = Hu;
        ((Hu <<= 1), (Hu & 3932160) === 0 && (Hu = 262144), (zt = e));
      } else zt = 536870912;
    return ((e = at.current), e !== null && (e.flags |= 32), zt);
  }
  function hn(e, t) {
    if (t != null) {
      var l = e.stateNode,
        a = l.ref;
      (a === null && (a = l.ref = Rm(pl(e.memoizedProps, l))),
        on === null && (on = []),
        on.push(t.bind(null, a)));
    }
  }
  function St(e, t, l) {
    (((e === ze && (Te === 2 || Te === 9)) || e.cancelPendingCommit !== null) &&
      (mn(e, 0), Pl(e, ye, zt, !1)),
      Rn(e, l),
      ((je & 2) === 0 || e !== ze) &&
        (e === ze &&
          ((je & 2) === 0 && (za |= l), Le === 4 && Pl(e, ye, zt, !1)),
        rl(e)));
  }
  function em(e, t, l) {
    if ((je & 6) !== 0) throw Error(f(327));
    var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Mn(e, t),
      n = a ? J0(e, t) : Df(e, t, !0),
      u = a;
    do {
      if (n === 0) {
        sn && !a && Pl(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), u && !Z0(l))) {
          ((n = Df(e, t, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = t), e.errorRecoveryDisabledLanes & u)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var o = e;
              n = ou;
              var m = o.current.memoizedState.isDehydrated;
              if (
                (m && (mn(o, s).flags |= 256),
                (s = Df(o, s, !1)),
                s !== 2 && s !== 6)
              ) {
                if (_f && !m) {
                  ((o.errorRecoveryDisabledLanes |= u), (za |= u), (n = 4));
                  break e;
                }
                ((u = bt),
                  (bt = n),
                  u !== null &&
                    (bt === null ? (bt = u) : bt.push.apply(bt, u)));
              }
              n = s;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (mn(e, 0), Pl(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (u = n), u)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              Pl(a, t, zt, !$l);
              break e;
            case 2:
              bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((t & 62914560) === t && ((n = Yi + 300 - Nt()), 10 < n)) {
            if ((Pl(a, t, zt, !$l), qu(a, 0, !0) !== 0)) break e;
            ((fl = t),
              (a.timeoutHandle = $f(
                tm.bind(
                  null,
                  a,
                  l,
                  bt,
                  Gi,
                  Of,
                  t,
                  zt,
                  za,
                  fn,
                  $l,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          tm(a, l, bt, Gi, Of, t, zt, za, fn, $l, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    rl(e);
  }
  function tm(e, t, l, a, n, u, s, o, m, N, _, C, b, T) {
    e.timeoutHandle = -1;
    var X = t.subtreeFlags,
      $ = (u & 335544064) === u;
    if (
      ((C = null),
      ($ || X & 8192 || (X & 16785408) === 16785408) &&
        ((C = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: el,
        }),
        (Ot = null),
        Jh(t, u, C),
        $ &&
          ((X = C),
          ($ = e.containerInfo),
          ($ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition),
          $ != null &&
            (X.count++,
            (X.waitingForViewTransition = !0),
            (X = Su.bind(X)),
            $.finished.then(X, X))),
        (X =
          (u & 62914560) === u
            ? Yi - Nt()
            : (u & 4194048) === u
              ? Wh - Nt()
              : 0),
        (X = Fg(C, X)),
        X !== null))
    ) {
      ((fl = u),
        (e.cancelPendingCommit = X(
          fm.bind(null, e, t, u, l, a, n, s, o, m, N, _, C, null, b, T),
        )),
        Pl(e, u, s, !N));
      return;
    }
    fm(e, t, u, l, a, n, s, o, m, N, _, C);
  }
  function Z0(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!Tt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Pl(e, t, l, a) {
    ((t = Fr(e, t)),
      (t &= ~qi),
      (t &= ~za),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var n = t; 0 < n; ) {
      var u = 31 - jt(n),
        s = 1 << u;
      ((a[u] = -1), (n &= ~s));
    }
    l !== 0 && Wr(e, l, t);
  }
  function Xi() {
    return (je & 6) === 0 ? (hu(0), !1) : !0;
  }
  function Cf() {
    if (me !== null) {
      if (Te === 0) var e = me.return;
      else ((e = me), (xl = ga = null), Bs(e), (Pa = null), ($n = 0), (e = me));
      for (; e !== null; ) (Eh(e.alternate, e), (e = e.return));
      me = null;
    }
  }
  function mn(e, t) {
    var l = e.timeoutHandle;
    return (
      l !== -1 && ((e.timeoutHandle = -1), vg(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (fl = 0),
      Cf(),
      (ze = e),
      (me = l = Sl(e.current, null)),
      (ye = t),
      (Te = 0),
      (At = null),
      ($l = !1),
      (sn = Mn(e, t)),
      (_f = !1),
      (fn = zt = qi = za = Wl = Le = 0),
      (bt = ou = null),
      (Of = !1),
      (Al = Fr(e, t)),
      Wu(),
      l
    );
  }
  function lm(e, t) {
    ((re = null),
      (I.H = xi),
      t === Ia || t === si
        ? ((t = fd()), (Te = 3))
        : t === Es
          ? ((t = fd()), (Te = 4))
          : (Te =
              t === Is
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (At = t),
      me === null && ((Le = 1), ji(e, Ht(t, e.current))));
  }
  function am() {
    var e = at.current;
    return e === null
      ? !0
      : (ye & 4194048) === ye
        ? ft === null
        : (ye & 62914560) === ye || (ye & 536870912) !== 0
          ? e === ft
          : !1;
  }
  function nm() {
    var e = I.H;
    return ((I.H = xi), e === null ? xi : e);
  }
  function um() {
    var e = I.A;
    return ((I.A = X0), e);
  }
  function Qi() {
    ((Le = 4),
      $l || ((ye & 4194048) !== ye && at.current !== null) || (sn = !0),
      ((Wl & 134217727) === 0 && (za & 134217727) === 0) ||
        ze === null ||
        Pl(ze, ye, zt, !1));
  }
  function Df(e, t, l) {
    var a = je;
    je |= 2;
    var n = nm(),
      u = um();
    ((ze !== e || ye !== t) && ((Gi = null), mn(e, t)), (t = !1));
    var s = Le;
    e: do
      try {
        if (Te !== 0 && me !== null) {
          var o = me,
            m = At;
          switch (Te) {
            case 8:
              (Cf(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              at.current === null && (t = !0);
              var N = Te;
              if (((Te = 0), (At = null), vn(e, o, m, N), l && sn)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((N = Te), (Te = 0), (At = null), vn(e, o, m, N));
          }
        }
        (K0(), (s = Le));
        break;
      } catch (_) {
        lm(e, _);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (xl = ga = null),
      (je = a),
      (I.H = n),
      (I.A = u),
      me === null && ((ze = null), (ye = 0), Wu()),
      s
    );
  }
  function K0() {
    for (; me !== null; ) im(me);
  }
  function J0(e, t) {
    var l = je;
    je |= 2;
    var a = nm(),
      n = um();
    ze !== e || ye !== t
      ? ((Gi = null), (Li = Nt() + 500), mn(e, t))
      : (sn = Mn(e, t));
    e: do
      try {
        if (Te !== 0 && me !== null) {
          t = me;
          var u = At;
          t: switch (Te) {
            case 1:
              ((Te = 0), (At = null), vn(e, t, u, 1));
              break;
            case 2:
            case 9:
              if (cd(u)) {
                ((Te = 0), (At = null), cm(t));
                break;
              }
              ((t = function () {
                ((Te !== 2 && Te !== 9) || ze !== e || (Te = 7), rl(e));
              }),
                u.then(t, t));
              break e;
            case 3:
              Te = 7;
              break e;
            case 4:
              Te = 5;
              break e;
            case 7:
              cd(u)
                ? ((Te = 0), (At = null), cm(t))
                : ((Te = 0), (At = null), vn(e, t, u, 7));
              break;
            case 5:
              var s = null;
              switch (me.tag) {
                case 26:
                  s = me.memoizedState;
                case 5:
                case 27:
                  var o = me;
                  if (s ? Im(s) : o.stateNode.complete) {
                    ((Te = 0), (At = null));
                    var m = o.sibling;
                    if (m !== null) me = m;
                    else {
                      var N = o.return;
                      N !== null ? ((me = N), Zi(N)) : (me = null);
                    }
                    break t;
                  }
              }
              ((Te = 0), (At = null), vn(e, t, u, 5));
              break;
            case 6:
              ((Te = 0), (At = null), vn(e, t, u, 6));
              break;
            case 8:
              (Cf(), (Le = 6));
              break e;
            default:
              throw Error(f(462));
          }
        }
        k0();
        break;
      } catch (_) {
        lm(e, _);
      }
    while (!0);
    return (
      (xl = ga = null),
      (I.H = a),
      (I.A = n),
      (je = l),
      me !== null ? 0 : ((ze = null), (ye = 0), Wu(), Le)
    );
  }
  function k0() {
    for (; me !== null && !oy(); ) im(me);
  }
  function im(e) {
    var t = xh(e.alternate, e, Al);
    ((e.memoizedProps = e.pendingProps), t === null ? Zi(e) : (me = t));
  }
  function cm(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = vh(l, t, t.pendingProps, t.type, void 0, ye);
        break;
      case 11:
        t = vh(l, t, t.pendingProps, t.type.render, t.ref, ye);
        break;
      case 5:
        Bs(t);
        var a = t;
        a === Fe &&
          (he
            ? (ai(a), a.tag === 5 && a.stateNode != null && (Me = a.stateNode))
            : (ai(a), (he = !0)));
      default:
        (Eh(l, t), (t = me = $o(t, Al)), (t = xh(l, t, Al)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? Zi(e) : (me = t));
  }
  function vn(e, t, l, a) {
    ((xl = ga = null), Bs(t), (Pa = null), ($n = 0));
    var n = t.return;
    try {
      if (w0(e, n, t, l, ye)) {
        ((Le = 1), ji(e, Ht(l, e.current)), (me = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw ((me = n), u);
      ((Le = 1), ji(e, Ht(l, e.current)), (me = null));
      return;
    }
    t.flags & 32768
      ? (he || a === 1
          ? (e = !0)
          : sn || (ye & 536870912) !== 0
            ? (e = !1)
            : (($l = e = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = at.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        sm(t, e))
      : Zi(t);
  }
  function Zi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        sm(t, $l);
        return;
      }
      e = t.return;
      var l = Y0(t.alternate, t, Al);
      if (l !== null) {
        me = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    Le === 0 && (Le = 5);
  }
  function sm(e, t) {
    do {
      var l = L0(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (me = l));
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        me = e;
        return;
      }
      me = e = l;
    } while (e !== null);
    ((Le = 6), (me = null));
  }
  function fm(e, t, l, a, n, u, s, o, m, N, _, C) {
    e.cancelPendingCommit = null;
    do Ki();
    while (He !== 0);
    if ((je & 6) !== 0) throw Error(f(327));
    if (t !== null) {
      if (t === e.current) throw Error(f(177));
      (e === ze && ((me = ze = null), (ye = 0)),
        (Ca = t),
        (kt = e),
        (fl = l),
        (zf = n),
        (Ih = a),
        F0(e, t, l, s, o, m, C));
    }
  }
  function F0(e, t, l, a, n, u, s) {
    var o = t.lanes | t.childLanes;
    if (
      ((Af = o),
      (o |= os),
      Ny(e, l, o, a, n, u),
      (on = null),
      (l & 335544064) === l
        ? ((dn = j0(e)), (a = 10262))
        : ((dn = null), (a = 10256)),
      (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          tg(Uu, function () {
            return (wf(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (Di = !1),
      (a = (t.flags & 13878) !== 0),
      (t.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = I.T), (I.T = null), (n = ce.p), (ce.p = 2), (u = je), (je |= 4));
      try {
        G0(e, t, l);
      } finally {
        ((je = u), (ce.p = n), (I.T = a));
      }
    }
    ((He = 1),
      Di
        ? (rn = Ng(s, e.containerInfo, dn, Mf, Rf, W0, Uf, wf, $0))
        : (Mf(), Rf(), Uf()));
  }
  function $0(e) {
    if (He !== 0) {
      var t = kt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function W0() {
    He === 3 && ((He = 0), Zh(Ca, kt), (He = 4));
  }
  function Mf() {
    if (He === 1) {
      He = 0;
      var e = kt,
        t = Ca,
        l = fl,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = I.T), (I.T = null));
        var n = ce.p;
        ce.p = 2;
        var u = je;
        je |= 4;
        try {
          ((su = Ui = !1), Xh(t, e, l), (l = Jf));
          var s = Lo(e.containerInfo),
            o = l.focusedElem,
            m = l.selectionRange;
          if (
            s !== o &&
            o &&
            o.ownerDocument &&
            Yo(o.ownerDocument.documentElement, o)
          ) {
            if (m !== null && is(o)) {
              var N = m.start,
                _ = m.end;
              if ((_ === void 0 && (_ = N), "selectionStart" in o))
                ((o.selectionStart = N),
                  (o.selectionEnd = Math.min(_, o.value.length)));
              else {
                var C = o.ownerDocument || document,
                  b = (C && C.defaultView) || window;
                if (b.getSelection) {
                  var T = b.getSelection(),
                    X = o.textContent.length,
                    $ = Math.min(m.start, X),
                    oe = m.end === void 0 ? $ : Math.min(m.end, X);
                  !T.extend && $ > oe && ((s = oe), (oe = $), ($ = s));
                  var S = qo(o, $),
                    y = qo(o, oe);
                  if (
                    S &&
                    y &&
                    (T.rangeCount !== 1 ||
                      T.anchorNode !== S.node ||
                      T.anchorOffset !== S.offset ||
                      T.focusNode !== y.node ||
                      T.focusOffset !== y.offset)
                  ) {
                    var x = C.createRange();
                    (x.setStart(S.node, S.offset),
                      T.removeAllRanges(),
                      $ > oe
                        ? (T.addRange(x), T.extend(y.node, y.offset))
                        : (x.setEnd(y.node, y.offset), T.addRange(x)));
                  }
                }
              }
            }
            for (C = [], T = o; (T = T.parentNode); )
              T.nodeType === 1 &&
                C.push({ element: T, left: T.scrollLeft, top: T.scrollTop });
            for (
              typeof o.focus == "function" && o.focus(), o = 0;
              o < C.length;
              o++
            ) {
              var A = C[o];
              ((A.element.scrollLeft = A.left), (A.element.scrollTop = A.top));
            }
          }
          ((jn = !!Kf), (Jf = Kf = null));
        } finally {
          ((je = u), (ce.p = n), (I.T = a));
        }
      }
      ((e.current = t), (He = 2));
    }
  }
  function Rf() {
    if (He === 2) {
      He = 0;
      var e = kt,
        t = Ca,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = I.T), (I.T = null));
        var a = ce.p;
        ce.p = 2;
        var n = je;
        je |= 4;
        try {
          Bh(e, t.alternate, t);
        } finally {
          ((je = n), (ce.p = a), (I.T = l));
        }
      }
      He = 3;
    }
  }
  function Uf() {
    if (He === 4 || He === 3) {
      He = 0;
      var e = rn;
      ((rn = null), dy());
      var t = kt,
        l = Ca,
        a = fl,
        n = Ih,
        u = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
          ? (He = 5)
          : ((He = 0), (Ca = kt = null), rm(t, t.pendingLanes)),
        (u = t.pendingLanes),
        u === 0 && (Il = null),
        Vc(a),
        (l = l.stateNode),
        xt && typeof xt.onCommitFiberRoot == "function")
      )
        try {
          xt.onCommitFiberRoot(Dn, l, void 0, (l.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((l = I.T), (u = ce.p), (ce.p = 2), (I.T = null));
        try {
          for (var s = t.onRecoverableError, o = 0; o < n.length; o++) {
            var m = n[o];
            s(m.value, { componentStack: m.stack });
          }
        } finally {
          ((I.T = l), (ce.p = u));
        }
      }
      if (
        ((n = on),
        (s = dn),
        (dn = null),
        n !== null && ((on = null), s === null && (s = []), e !== null))
      )
        for (m = 0; m < n.length; m++)
          ((l = (0, n[m])(s)), l !== void 0 && e.finished.finally(l));
      ((fl & 3) !== 0 && Ki(),
        rl(t),
        (u = t.pendingLanes),
        (a & 261930) !== 0 && (u & 42) !== 0
          ? t === Vi
            ? du++
            : ((du = 0), (Vi = t))
          : ((du = 0), (Vi = null)),
        hu(0));
    }
  }
  function rm(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Jn(t)));
  }
  function Ki() {
    return (
      rn !== null && (rn.skipTransition(), (rn = null)),
      Mf(),
      Rf(),
      Uf(),
      wf()
    );
  }
  function wf() {
    if (He !== 5) return !1;
    var e = kt,
      t = Af;
    Af = 0;
    var l = Vc(fl),
      a = I.T,
      n = ce.p;
    try {
      ((ce.p = 32 > l ? 32 : l), (I.T = null), (l = zf), (zf = null));
      var u = kt,
        s = fl;
      if (((He = 0), (Ca = kt = null), (fl = 0), (je & 6) !== 0))
        throw Error(f(331));
      var o = je;
      if (
        ((je |= 4),
        Fh(u.current),
        Kh(u, u.current, s, l),
        (je = o),
        hu(0, !1),
        xt && typeof xt.onPostCommitFiberRoot == "function")
      )
        try {
          xt.onPostCommitFiberRoot(Dn, u);
        } catch {}
      return !0;
    } finally {
      ((ce.p = n), (I.T = a), rm(e, t));
    }
  }
  function om(e, t, l) {
    ((t = Ht(l, t)),
      (t = Ws(e.stateNode, t, 2)),
      (e = Ql(e, t, 2)),
      e !== null && (Rn(e, 2), rl(e)));
  }
  function _e(e, t, l) {
    if (e.tag === 3) om(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          om(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Il === null || !Il.has(a)))
          ) {
            ((e = Ht(l, e)),
              (l = ch(2)),
              (a = Ql(t, l, 2)),
              a !== null && (sh(l, a, t, e), Rn(a, 2), rl(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Hf(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Q0();
      var n = new Set();
      a.set(t, n);
    } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
    n.has(l) ||
      ((_f = !0), n.add(l), (e = I0.bind(null, e, t, l)), t.then(e, e));
  }
  function I0(e, t, l) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      ze === e &&
        (ye & l) === l &&
        ((Le === 4 ||
          (Le === 3 && (ye & 62914560) === ye && 300 > Nt() - Yi)) &&
        (je & 2) === 0
          ? mn(e, 0)
          : (qi |= l),
        fn === ye && (fn = 0)),
      rl(e));
  }
  function dm(e, t) {
    (t === 0 && (t = $r()), (e = ma(e, t)), e !== null && (Rn(e, t), rl(e)));
  }
  function P0(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), dm(e, l));
  }
  function eg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    (a !== null && a.delete(t), dm(e, l));
  }
  function tg(e, t) {
    return qc(e, t);
  }
  var yn = null,
    gn = null,
    Bf = !1,
    Ji = !1,
    qf = !1,
    ea = 0;
  function rl(e) {
    (e !== gn &&
      e.next === null &&
      (gn === null ? (yn = gn = e) : (gn = gn.next = e)),
      (Ji = !0),
      Bf || ((Bf = !0), ag()));
  }
  function hu(e, t) {
    if (!qf && Ji) {
      qf = !0;
      do
        for (var l = !1, a = yn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var s = a.suspendedLanes,
                o = a.pingedLanes;
              ((u = (1 << (31 - jt(42 | e) + 1)) - 1),
                (u &= n & ~(s & ~o)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((l = !0), ym(a, u));
          } else
            ((u = ye),
              (u = qu(
                a,
                a === ze ? u : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Mn(a, u) || ((l = !0), ym(a, u)));
          a = a.next;
        }
      while (l);
      qf = !1;
    }
  }
  function lg() {
    hm();
  }
  function hm() {
    Ji = Bf = !1;
    var e = 0;
    ea !== 0 && mg() && (e = ea);
    for (var t = Nt(), l = null, a = yn; a !== null; ) {
      var n = a.next,
        u = mm(a, t);
      (u === 0
        ? ((a.next = null),
          l === null ? (yn = n) : (l.next = n),
          n === null && (gn = l))
        : ((l = a), (e !== 0 || (u & 3) !== 0) && (Ji = !0)),
        (a = n));
    }
    ((He !== 0 && He !== 5) || hu(e), ea !== 0 && (ea = 0));
  }
  function mm(e, t) {
    for (
      var l = e.suspendedLanes,
        a = e.pingedLanes,
        n = e.expirationTimes,
        u = e.pendingLanes & -62914561;
      0 < u;
    ) {
      var s = 31 - jt(u),
        o = 1 << s,
        m = n[s];
      (m === -1
        ? ((o & l) === 0 || (o & a) !== 0) && (n[s] = Sy(o, t))
        : m <= t && (e.expiredLanes |= o),
        (u &= ~o));
    }
    if (
      ((t = ze),
      (l = ye),
      (l = qu(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (a = e.callbackNode),
      l === 0 ||
        (e === t && (Te === 2 || Te === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Yc(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Mn(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((a !== null && Yc(a), Vc(l))) {
        case 2:
        case 8:
          l = Jr;
          break;
        case 32:
          l = Uu;
          break;
        case 268435456:
          l = kr;
          break;
        default:
          l = Uu;
      }
      return (
        (a = vm.bind(null, e)),
        (l = qc(l, a)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      a !== null && a !== null && Yc(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function vm(e, t) {
    if (He !== 0 && He !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (Ki() && e.callbackNode !== l) return null;
    var a = ye;
    return (
      (a = qu(
        e,
        e === ze ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (em(e, a, t),
          mm(e, Nt()),
          e.callbackNode != null && e.callbackNode === l
            ? vm.bind(null, e)
            : null)
    );
  }
  function ym(e, t) {
    if (Ki()) return null;
    em(e, t, !0);
  }
  function ag() {
    yg(function () {
      (je & 6) !== 0 ? qc(Kr, lg) : hm();
    });
  }
  function Yf() {
    if (ea === 0) {
      var e = Sa;
      (e === 0 && ((e = wu), (wu <<= 1), (wu & 261888) === 0 && (wu = 256)),
        (ea = e));
    }
    return ea;
  }
  function gm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Xu(e);
  }
  function ng(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = gm((n[vt] || null).action),
        s = a.submitter;
      s &&
        ((t = (t = s[vt] || null)
          ? gm(t.formAction)
          : s.getAttribute("formAction")),
        t !== null && ((u = t), (s = null)));
      var o = new Ju("action", "action", null, a, n);
      e.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (ea !== 0) {
                  var m = new FormData(n, s);
                  Ks(
                    l,
                    { pending: !0, data: m, method: n.method, action: u },
                    null,
                    m,
                  );
                }
              } else
                typeof u == "function" &&
                  (o.preventDefault(),
                  (m = new FormData(n, s)),
                  Ks(
                    l,
                    { pending: !0, data: m, method: n.method, action: u },
                    u,
                    m,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var Lf = 0; Lf < rs.length; Lf++) {
    var Gf = rs[Lf],
      ug = Gf.toLowerCase(),
      ig = Gf[0].toUpperCase() + Gf.slice(1);
    Qt(ug, "on" + ig);
  }
  (Qt(Xo, "onAnimationEnd"),
    Qt(Qo, "onAnimationIteration"),
    Qt(Zo, "onAnimationStart"),
    Qt("dblclick", "onDoubleClick"),
    Qt("focusin", "onFocus"),
    Qt("focusout", "onBlur"),
    Qt(v0, "onTransitionRun"),
    Qt(y0, "onTransitionStart"),
    Qt(g0, "onTransitionCancel"),
    Qt(Ko, "onTransitionEnd"),
    qa("onMouseEnter", ["mouseout", "mouseover"]),
    qa("onMouseLeave", ["mouseout", "mouseover"]),
    qa("onPointerEnter", ["pointerout", "pointerover"]),
    qa("onPointerLeave", ["pointerout", "pointerover"]),
    oa(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    oa(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    oa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    oa(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    oa(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    oa(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var mu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    cg = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(mu),
    );
  function pm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l],
        n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var o = a[s],
              m = o.instance,
              N = o.currentTarget;
            if (((o = o.listener), m !== u && n.isPropagationStopped()))
              break e;
            ((u = o), (n.currentTarget = N));
            try {
              u(n);
            } catch (_) {
              $u(_);
            }
            ((n.currentTarget = null), (u = m));
          }
        else
          for (s = 0; s < a.length; s++) {
            if (
              ((o = a[s]),
              (m = o.instance),
              (N = o.currentTarget),
              (o = o.listener),
              m !== u && n.isPropagationStopped())
            )
              break e;
            ((u = o), (n.currentTarget = N));
            try {
              u(n);
            } catch (_) {
              $u(_);
            }
            ((n.currentTarget = null), (u = m));
          }
      }
    }
  }
  function ve(e, t) {
    var l = t[lo];
    l === void 0 && (l = t[lo] = new Set());
    var a = e + "__bubble";
    l.has(a) || (bm(t, e, 2, !1), l.add(a));
  }
  function Vf(e, t, l) {
    var a = 0;
    (t && (a |= 4), bm(l, e, a, t));
  }
  var ki = "_reactListening" + Math.random().toString(36).slice(2);
  function Xf(e) {
    if (!e[ki]) {
      ((e[ki] = !0),
        uo.forEach(function (l) {
          l !== "selectionchange" && (cg.has(l) || Vf(l, !1, e), Vf(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ki] || ((t[ki] = !0), Vf("selectionchange", !1, t));
    }
  }
  function bm(e, t, l, a) {
    switch (sv(t)) {
      case 2:
        var n = Pg;
        break;
      case 8:
        n = ep;
        break;
      default:
        n = fr;
    }
    ((l = n.bind(null, t, l, e)),
      (n = void 0),
      !$c ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: n })
          : e.addEventListener(t, l, !0)
        : n !== void 0
          ? e.addEventListener(t, l, { passive: n })
          : e.addEventListener(t, l, !1));
  }
  function Qf(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var m = s.tag;
              if ((m === 3 || m === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; o !== null; ) {
            if (((s = ra(o)), s === null)) return;
            if (((m = s.tag), m === 5 || m === 6 || m === 26 || m === 27)) {
              a = u = s;
              continue e;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    bo(function () {
      var N = u,
        _ = kc(l),
        C = [];
      e: {
        var b = Jo.get(e);
        if (b !== void 0) {
          var T = Ju,
            X = e;
          switch (e) {
            case "keypress":
              if (Zu(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = Zy;
              break;
            case "focusin":
              ((X = "focus"), (T = es));
              break;
            case "focusout":
              ((X = "blur"), (T = es));
              break;
            case "beforeblur":
            case "afterblur":
              T = es;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              T = xo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Ry;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = $y;
              break;
            case Xo:
            case Qo:
            case Zo:
              T = Hy;
              break;
            case Ko:
              T = Iy;
              break;
            case "scroll":
            case "scrollend":
              T = Dy;
              break;
            case "wheel":
              T = e0;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = qy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Eo;
              break;
            case "submit":
              T = ky;
              break;
            case "toggle":
            case "beforetoggle":
              T = l0;
          }
          var $ = (t & 4) !== 0,
            oe = !$ && (e === "scroll" || e === "scrollend"),
            S = $ ? (b !== null ? b + "Capture" : null) : b;
          $ = [];
          for (var y = N, x; y !== null; ) {
            var A = y;
            if (
              ((x = A.stateNode),
              (A = A.tag),
              (A !== 5 && A !== 26 && A !== 27) ||
                x === null ||
                S === null ||
                ((A = Hn(y, S)), A != null && $.push(vu(y, A, x))),
              oe)
            )
              break;
            y = y.return;
          }
          0 < $.length &&
            ((b = new T(b, X, null, l, _)), C.push({ event: b, listeners: $ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((T = e === "mouseover" || e === "pointerover"),
            (b = e === "mouseout" || e === "pointerout"),
            T &&
              l !== Jc &&
              (X = l.relatedTarget || l.fromElement) &&
              (ra(X) || X[wa]))
          )
            break e;
          (b || T) &&
            ((X =
              _.window === _
                ? _
                : (T = _.ownerDocument)
                  ? T.defaultView || T.parentWindow
                  : window),
            b
              ? ((T = l.relatedTarget || l.toElement),
                (b = N),
                (T = T ? ra(T) : null),
                T !== null &&
                  ((oe = h(T)),
                  ($ = T.tag),
                  T !== oe || ($ !== 5 && $ !== 27 && $ !== 6)) &&
                  (T = null))
              : ((b = null), (T = N)),
            b !== T &&
              (($ = xo),
              (A = "onMouseLeave"),
              (S = "onMouseEnter"),
              (y = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                (($ = Eo),
                (A = "onPointerLeave"),
                (S = "onPointerEnter"),
                (y = "pointer")),
              (oe = b == null ? X : wn(b)),
              (x = T == null ? X : wn(T)),
              (X = new $(A, y + "leave", b, l, _)),
              (X.target = oe),
              (X.relatedTarget = x),
              (A = null),
              ra(_) === N &&
                (($ = new $(S, y + "enter", T, l, _)),
                ($.target = x),
                ($.relatedTarget = oe),
                (A = $)),
              (oe = A),
              ($ = b && T ? D(b, T, sg) : null),
              b !== null && Sm(C, X, b, $, !1),
              T !== null && oe !== null && Sm(C, oe, T, $, !0)));
        }
        e: {
          if (
            ((b = N ? wn(N) : window),
            (T = b.nodeName && b.nodeName.toLowerCase()),
            T === "select" || (T === "input" && b.type === "file"))
          )
            var F = Mo;
          else if (Co(b))
            if (Ro) F = d0;
            else {
              F = r0;
              var ge = f0;
            }
          else
            ((T = b.nodeName),
              !T ||
              T.toLowerCase() !== "input" ||
              (b.type !== "checkbox" && b.type !== "radio")
                ? N && Kc(N.elementType) && (F = Mo)
                : (F = o0));
          if (F && (F = F(e, N))) {
            Do(C, F, l, _);
            break e;
          }
          ge && ge(e, b, N);
        }
        switch (((ge = N ? wn(N) : window), e)) {
          case "focusin":
            (Co(ge) || ge.contentEditable === "true") &&
              ((Qa = ge), (cs = N), (Qn = null));
            break;
          case "focusout":
            Qn = cs = Qa = null;
            break;
          case "mousedown":
            ss = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ss = !1), Go(C, l, _));
            break;
          case "selectionchange":
            if (m0) break;
          case "keydown":
          case "keyup":
            Go(C, l, _);
        }
        var te;
        if (ls)
          e: {
            switch (e) {
              case "compositionstart":
                var ne = "onCompositionStart";
                break e;
              case "compositionend":
                ne = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ne = "onCompositionUpdate";
                break e;
            }
            ne = void 0;
          }
        else
          Xa
            ? Ao(e, l) && (ne = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (ne = "onCompositionStart");
        (ne &&
          (To &&
            l.locale !== "ko" &&
            (Xa || ne !== "onCompositionStart"
              ? ne === "onCompositionEnd" && Xa && (te = So())
              : ((wl = _),
                (Wc = "value" in wl ? wl.value : wl.textContent),
                (Xa = !0))),
          (ge = Fi(N, ne)),
          0 < ge.length &&
            ((ne = new jo(ne, e, null, l, _)),
            C.push({ event: ne, listeners: ge }),
            te
              ? (ne.data = te)
              : ((te = zo(l)), te !== null && (ne.data = te)))),
          (te = n0 ? u0(e, l) : i0(e, l)) &&
            ((ne = Fi(N, "onBeforeInput")),
            0 < ne.length &&
              ((ge = new jo("onBeforeInput", "beforeinput", null, l, _)),
              C.push({ event: ge, listeners: ne }),
              (ge.data = te))),
          ng(C, e, N, l, _));
      }
      pm(C, t);
    });
  }
  function vu(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function Fi(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = Hn(e, l)),
          n != null && a.unshift(vu(e, n, u)),
          (n = Hn(e, t)),
          n != null && a.push(vu(e, n, u))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function sg(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Sm(e, t, l, a, n) {
    for (var u = t._reactName, s = []; l !== null && l !== a; ) {
      var o = l,
        m = o.alternate,
        N = o.stateNode;
      if (((o = o.tag), m !== null && m === a)) break;
      ((o !== 5 && o !== 26 && o !== 27) ||
        N === null ||
        ((m = N),
        n
          ? ((N = Hn(l, u)), N != null && s.unshift(vu(l, N, m)))
          : n || ((N = Hn(l, u)), N != null && s.push(vu(l, N, m)))),
        (l = l.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var fg = /\r\n?/g,
    rg = /\u0000|\uFFFD/g;
  function Nm(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        fg,
        `
`,
      )
      .replace(rg, "");
  }
  function xm(e, t) {
    return ((t = Nm(t)), Nm(e) === t);
  }
  function Oe(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || (t === "textarea" && a === "") || La(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && La(e, "" + a);
        else return;
        break;
      case "className":
        Vu(e, "class", a);
        break;
      case "tabIndex":
        Vu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Vu(e, l, a);
        break;
      case "style":
        go(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          Vu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((a = Xu(a)), e.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (l === "formAction"
              ? (t !== "input" && Oe(e, t, "name", n.name, n, null),
                Oe(e, t, "formEncType", n.formEncType, n, null),
                Oe(e, t, "formMethod", n.formMethod, n, null),
                Oe(e, t, "formTarget", n.formTarget, n, null))
              : (Oe(e, t, "encType", n.encType, n, null),
                Oe(e, t, "method", n.method, n, null),
                Oe(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((a = Xu(a)), e.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (e.onclick = el);
        return;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = Xu(a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(l)
          : e.setAttribute(l, a);
        break;
      case "popover":
        (ve("beforetoggle", e), ve("toggle", e), Gu(e, "popover", a));
        break;
      case "xlinkActuate":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        yl(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        yl(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        yl(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        yl(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Gu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")
        )
          ((l = zy.get(l) || l), Gu(e, l, a));
        else return;
    }
    Ne = !0;
  }
  function Zf(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        go(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") La(e, a);
        else if (typeof a == "number" || typeof a == "bigint") La(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = el);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!io.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (u = l.slice(2, n ? l.length - 7 : void 0)),
              (t = e[vt] || null),
              (t = t != null ? t[l] : null),
              typeof t == "function" && e.removeEventListener(u, t, n),
              typeof a == "function")
            ) {
              (typeof t != "function" &&
                t !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(u, a, n));
              break e;
            }
            ((Ne = !0),
              l in e
                ? (e[l] = a)
                : a === !0
                  ? e.setAttribute(l, "")
                  : Gu(e, l, a));
          }
        return;
    }
    Ne = !0;
  }
  function it(e, t, l) {
    switch (t) {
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
        (ve("error", e), ve("load", e));
        var a = !1,
          n = !1,
          u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var s = l[u];
            if (s != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, t));
                default:
                  Oe(e, t, u, s, l, null);
              }
          }
        (n && Oe(e, t, "srcSet", l.srcSet, l, null),
          a && Oe(e, t, "src", l.src, l, null));
        return;
      case "input":
        ve("invalid", e);
        var o = (u = s = n = null),
          m = null,
          N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  s = _;
                  break;
                case "checked":
                  m = _;
                  break;
                case "defaultChecked":
                  N = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  o = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null) throw Error(f(137, t));
                  break;
                default:
                  Oe(e, t, a, _, l, null);
              }
          }
        ho(e, u, o, m, N, s, n, !1);
        return;
      case "select":
        (ve("invalid", e), (a = s = u = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((o = l[n]), o != null))
            switch (n) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                s = o;
                break;
              case "multiple":
                a = o;
              default:
                Oe(e, t, n, o, l, null);
            }
        ((t = u),
          (l = s),
          (e.multiple = !!a),
          t != null ? Ya(e, !!a, t, !1) : l != null && Ya(e, !!a, l, !0));
        return;
      case "textarea":
        (ve("invalid", e), (u = n = a = null));
        for (s in l)
          if (l.hasOwnProperty(s) && ((o = l[s]), o != null))
            switch (s) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(f(91));
                break;
              default:
                Oe(e, t, s, o, l, null);
            }
        vo(e, a, n, u);
        return;
      case "option":
        for (m in l)
          l.hasOwnProperty(m) &&
            ((a = l[m]), a != null) &&
            (m === "selected"
              ? (e.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : Oe(e, t, m, a, l, null));
        return;
      case "dialog":
        (ve("beforetoggle", e),
          ve("toggle", e),
          ve("cancel", e),
          ve("close", e));
        break;
      case "iframe":
      case "object":
        ve("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < mu.length; a++) ve(mu[a], e);
        break;
      case "image":
        (ve("error", e), ve("load", e));
        break;
      case "details":
        ve("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (ve("error", e), ve("load", e));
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
        for (N in l)
          if (l.hasOwnProperty(N) && ((a = l[N]), a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, t));
              default:
                Oe(e, t, N, a, l, null);
            }
        return;
      default:
        if (Kc(t)) {
          for (_ in l)
            l.hasOwnProperty(_) &&
              ((a = l[_]), a !== void 0 && Zf(e, t, _, a, l, void 0));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && ((a = l[o]), a != null && Oe(e, t, o, a, l, null));
  }
  var og = {};
  function dg(e, t, l, a) {
    switch (t) {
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
        var n = null,
          u = null,
          s = null,
          o = null,
          m = null,
          N = null,
          _ = null;
        for (T in l) {
          var C = l[T];
          if (l.hasOwnProperty(T) && C != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = C;
              default:
                a.hasOwnProperty(T) || Oe(e, t, T, null, a, C);
            }
        }
        for (var b in a) {
          var T = a[b];
          if (((C = l[b]), a.hasOwnProperty(b) && (T != null || C != null)))
            switch (b) {
              case "type":
                (T !== C && (Ne = !0), (u = T));
                break;
              case "name":
                (T !== C && (Ne = !0), (n = T));
                break;
              case "checked":
                (T !== C && (Ne = !0), (N = T));
                break;
              case "defaultChecked":
                (T !== C && (Ne = !0), (_ = T));
                break;
              case "value":
                (T !== C && (Ne = !0), (s = T));
                break;
              case "defaultValue":
                (T !== C && (Ne = !0), (o = T));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(f(137, t));
                break;
              default:
                T !== C && Oe(e, t, b, T, a, C);
            }
        }
        Qc(e, s, o, m, N, _, u, n);
        return;
      case "select":
        T = s = o = b = null;
        for (u in l)
          if (((m = l[u]), l.hasOwnProperty(u) && m != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = m;
              default:
                a.hasOwnProperty(u) || Oe(e, t, u, null, a, m);
            }
        for (n in a)
          if (
            ((u = a[n]),
            (m = l[n]),
            a.hasOwnProperty(n) && (u != null || m != null))
          )
            switch (n) {
              case "value":
                (u !== m && (Ne = !0), (b = u));
                break;
              case "defaultValue":
                (u !== m && (Ne = !0), (o = u));
                break;
              case "multiple":
                (u !== m && (Ne = !0), (s = u));
              default:
                u !== m && Oe(e, t, n, u, a, m);
            }
        ((t = o),
          (l = s),
          (a = T),
          b != null
            ? Ya(e, !!l, b, !1)
            : !!a != !!l &&
              (t != null ? Ya(e, !!l, t, !0) : Ya(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        T = b = null;
        for (o in l)
          if (
            ((n = l[o]),
            l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
          )
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                Oe(e, t, o, null, a, n);
            }
        for (s in a)
          if (
            ((n = a[s]),
            (u = l[s]),
            a.hasOwnProperty(s) && (n != null || u != null))
          )
            switch (s) {
              case "value":
                (n !== u && (Ne = !0), (b = n));
                break;
              case "defaultValue":
                (n !== u && (Ne = !0), (T = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Oe(e, t, s, n, a, u);
            }
        mo(e, b, T);
        return;
      case "option":
        for (var X in l)
          ((b = l[X]),
            l.hasOwnProperty(X) &&
              b != null &&
              !a.hasOwnProperty(X) &&
              (X === "selected" ? (e.selected = !1) : Oe(e, t, X, null, a, b)));
        for (m in a)
          ((b = a[m]),
            (T = l[m]),
            a.hasOwnProperty(m) &&
              b !== T &&
              (b != null || T != null) &&
              (m === "selected"
                ? (b !== T && (Ne = !0),
                  (e.selected =
                    b && typeof b != "function" && typeof b != "symbol"))
                : Oe(e, t, m, b, a, T)));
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
        for (var $ in l)
          ((b = l[$]),
            l.hasOwnProperty($) &&
              b != null &&
              !a.hasOwnProperty($) &&
              Oe(e, t, $, null, a, b));
        for (N in a)
          if (
            ((b = a[N]),
            (T = l[N]),
            a.hasOwnProperty(N) && b !== T && (b != null || T != null))
          )
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(f(137, t));
                break;
              default:
                Oe(e, t, N, b, a, T);
            }
        return;
      default:
        if (Kc(t)) {
          for (var oe in l)
            ((b = l[oe]),
              l.hasOwnProperty(oe) &&
                b !== void 0 &&
                !a.hasOwnProperty(oe) &&
                Zf(e, t, oe, void 0, a, b));
          for (_ in a)
            ((b = a[_]),
              (T = l[_]),
              !a.hasOwnProperty(_) ||
                b === T ||
                (b === void 0 && T === void 0) ||
                Zf(e, t, _, b, a, T));
          return;
        }
    }
    for (var S in l)
      ((b = l[S]),
        l.hasOwnProperty(S) &&
          b != null &&
          !a.hasOwnProperty(S) &&
          Oe(e, t, S, null, a, b));
    for (C in a)
      ((b = a[C]),
        (T = l[C]),
        !a.hasOwnProperty(C) ||
          b === T ||
          (b == null && T == null) ||
          Oe(e, t, C, b, a, T));
  }
  function jm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function hg() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          u = n.transferSize,
          s = n.initiatorType,
          o = n.duration;
        if (u && o && jm(s)) {
          for (s = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a],
              N = m.startTime;
            if (N > o) break;
            var _ = m.transferSize,
              C = m.initiatorType;
            _ &&
              jm(C) &&
              ((m = m.responseEnd), (s += _ * (m < o ? 1 : (o - N) / (m - N))));
          }
          if ((--a, (t += (8 * (u + s)) / (n.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Kf = null,
    Jf = null;
  function yu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Em(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Tm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function _m(e, t, l, a) {
    return (
      (l = yu(l).createElement(e)),
      (l[tt] = a),
      (l[vt] = t),
      it(l, e, t),
      ke(l),
      l
    );
  }
  function kf(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ff = null;
  function mg() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Ff
        ? !1
        : ((Ff = e), !0)
      : ((Ff = null), !1);
  }
  var $f = typeof setTimeout == "function" ? setTimeout : void 0,
    vg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Om = typeof Promise == "function" ? Promise : void 0,
    Am =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : $f,
    yg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Om < "u"
          ? function (e) {
              return Om.resolve(null).then(e).catch(gg);
            }
          : $f;
  function gg(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ta(e) {
    return e === "head";
  }
  function zm(e, t) {
    var l = t,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((e.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (e.removeChild(n), En(t));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") nr(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), nr(l));
          for (var u = l.firstChild; u; ) {
            var s = u.nextSibling,
              o = u.nodeName;
            (u[Un] ||
              o === "SCRIPT" ||
              o === "STYLE" ||
              (o === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(u),
              (u = s));
          }
        } else l === "body" && nr(e.ownerDocument.body);
      l = n;
    } while (l);
    En(t);
  }
  function Cm(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = a;
    } while (l);
  }
  function Dm(e, t, l) {
    if (
      ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
      (e.style.viewTransitionName = t),
      l != null && (e.style.viewTransitionClass = l),
      (l = getComputedStyle(e)),
      l.display === "inline")
    ) {
      if (((t = e.getClientRects()), t.length === 1)) var a = 1;
      else
        for (var n = (a = 0); n < t.length; n++) {
          var u = t[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 &&
        ((e = e.style),
        (e.display = t.length === 1 ? "inline-block" : "block"),
        (e.marginTop = "-" + l.paddingTop),
        (e.marginBottom = "-" + l.paddingBottom));
    }
  }
  function Mm(e, t) {
    ((e = e.style), (t = t.style));
    var l =
      t != null
        ? t.hasOwnProperty("viewTransitionName")
          ? t.viewTransitionName
          : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
        : null;
    ((e.viewTransitionName =
      l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      (l =
        t != null
          ? t.hasOwnProperty("viewTransitionClass")
            ? t.viewTransitionClass
            : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
          : null),
      (e.viewTransitionClass =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
      e.display === "inline-block" &&
        (t == null
          ? (e.display = e.margin = "")
          : ((l = t.display),
            (e.display = l == null || typeof l == "boolean" ? "" : l),
            (l = t.margin),
            l != null
              ? (e.margin = l)
              : ((l = t.hasOwnProperty("marginTop")
                  ? t.marginTop
                  : t["margin-top"]),
                (e.marginTop = l == null || typeof l == "boolean" ? "" : l),
                (t = t.hasOwnProperty("marginBottom")
                  ? t.marginBottom
                  : t["margin-bottom"]),
                (e.marginBottom =
                  t == null || typeof t == "boolean" ? "" : t)))));
  }
  function pg(e, t, l) {
    return (
      (l = l.ownerDocument.defaultView),
      {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip:
          t.clipPath !== "none" ||
          t.overflow !== "visible" ||
          t.filter !== "none" ||
          t.mask !== "none" ||
          t.mask !== "none" ||
          t.borderRadius !== "0px",
        view:
          0 <= e.bottom &&
          0 <= e.right &&
          e.top <= l.innerHeight &&
          e.left <= l.innerWidth,
      }
    );
  }
  function Wf(e) {
    var t = e.getBoundingClientRect(),
      l = getComputedStyle(e);
    return pg(t, l, e);
  }
  function bg(e) {
    return e.documentElement.clientHeight;
  }
  function Sg(e) {
    (this.addEventListener("load", e), this.addEventListener("error", e));
  }
  function Ng(e, t, l, a, n, u, s, o, m) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var _ = N.startViewTransition({
        update: function () {
          var b = N.defaultView,
            T = b.navigation && b.navigation.transition,
            X = N.fonts.status;
          a();
          var $ = [];
          if (
            (X === "loaded" &&
              (bg(N), N.fonts.status === "loading" && $.push(N.fonts.ready)),
            (X = $.length),
            e !== null)
          )
            for (var oe = e.suspenseyImages, S = 0, y = 0; y < oe.length; y++) {
              var x = oe[y];
              if (!x.complete) {
                var A = x.getBoundingClientRect();
                if (
                  0 < A.bottom &&
                  0 < A.right &&
                  A.top < b.innerHeight &&
                  A.left < b.innerWidth
                ) {
                  if (((S += Pm(x)), S > Ii)) {
                    $.length = X;
                    break;
                  }
                  ((x = new Promise(Sg.bind(x))), $.push(x));
                }
              }
            }
          if (0 < $.length)
            return (
              (b = Promise.race([
                Promise.all($),
                new Promise(function (F) {
                  return setTimeout(F, 500);
                }),
              ]).then(n, n)),
              (T ? Promise.allSettled([T.finished, b]) : b).then(u, u)
            );
          if ((n(), T)) return T.finished.then(u, u);
          u();
        },
        types: l,
      });
      N.__reactViewTransition = _;
      var C = [];
      return (
        _.ready.then(
          function () {
            for (
              var b = N.documentElement.getAnimations({ subtree: !0 }), T = 0;
              T < b.length;
              T++
            ) {
              var X = b[T],
                $ = X.effect,
                oe = $.pseudoElement;
              if (oe != null && oe.startsWith("::view-transition")) {
                (C.push(X), (X = $.getKeyframes()));
                for (var S = (oe = void 0), y = !0, x = 0; x < X.length; x++) {
                  var A = X[x],
                    F = A.width;
                  if (oe === void 0) oe = F;
                  else if (oe !== F) {
                    y = !1;
                    break;
                  }
                  if (((F = A.height), S === void 0)) S = F;
                  else if (S !== F) {
                    y = !1;
                    break;
                  }
                  (delete A.width,
                    delete A.height,
                    A.transform === "none" && delete A.transform);
                }
                y &&
                  oe !== void 0 &&
                  S !== void 0 &&
                  ($.setKeyframes(X),
                  (y = getComputedStyle($.target, $.pseudoElement)),
                  y.width !== oe || y.height !== S) &&
                  ((y = X[0]),
                  (y.width = oe),
                  (y.height = S),
                  (y = X[X.length - 1]),
                  (y.width = oe),
                  (y.height = S),
                  $.setKeyframes(X));
              }
            }
            s();
          },
          function (b) {
            N.__reactViewTransition === _ && (N.__reactViewTransition = null);
            try {
              (typeof b == "object" &&
                b !== null &&
                b.name === "InvalidStateError" &&
                (b.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  b.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  b.message ===
                    "Skipping view transition because viewport size changed." ||
                  b.message ===
                    "Transition was aborted because of invalid state") &&
                (b = null),
                b !== null && m(b));
            } finally {
              (a(), n(), s());
            }
          },
        ),
        _.finished.finally(function () {
          for (var b = 0; b < C.length; b++) C[b].cancel();
          (N.__reactViewTransition === _ && (N.__reactViewTransition = null),
            o());
        }),
        _
      );
    } catch {
      return (a(), n(), s(), null);
    }
  }
  function Da(e, t) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + e + "(" + t + ")"));
  }
  ((Da.prototype.animate = function (e, t) {
    return (
      (t = typeof t == "number" ? { duration: t } : L({}, t)),
      (t.pseudoElement = this._selector),
      this._scope.animate(e, t)
    );
  }),
    (Da.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          l = e.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n].effect;
        u !== null && u.target === e && u.pseudoElement === t && a.push(l[n]);
      }
      return a;
    }),
    (Da.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function Rm(e) {
    return {
      name: e,
      group: new Da("group", e),
      imagePair: new Da("image-pair", e),
      old: new Da("old", e),
      new: new Da("new", e),
    };
  }
  function Dt(e) {
    ((this._fragmentFiber = e),
      (this._observers = this._eventListeners = null));
  }
  Dt.prototype.addEventListener = function (e, t, l) {
    var a = null,
      n = null;
    if (
      !(
        l != null &&
        typeof l != "boolean" &&
        ((a = l.signal || null), a !== null && a.aborted)
      )
    ) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (wm(u, e, t, l) === -1) {
        var s = this,
          o = t;
        (l != null &&
          typeof l != "boolean" &&
          l.once === !0 &&
          (o = function (m) {
            (s.removeEventListener(e, t, l),
              typeof t == "function" ? t.call(this, m) : t.handleEvent(m));
          }),
          a !== null &&
            ((n = s.removeEventListener.bind(s, e, t, l)),
            a.addEventListener("abort", n, { once: !0 }),
            (n = a.removeEventListener.bind(a, "abort", n))),
          (a = pn(l)),
          u.push({
            type: e,
            listener: t,
            optionsOrUseCapture: l,
            attachedListener: o,
            cleanup: n,
          }),
          g(this._fragmentFiber.child, !1, xg, e, o, a));
      }
      this._eventListeners = u;
    }
  };
  function xg(e, t, l, a) {
    return (w(e).addEventListener(t, l, a), !1);
  }
  Dt.prototype.removeEventListener = function (e, t, l) {
    var a = this._eventListeners;
    if (a !== null && ((t = wm(a, e, t, l)), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var u = n.cleanup;
      ((n = pn(n.optionsOrUseCapture)),
        g(this._fragmentFiber.child, !1, jg, e, l, n),
        a.splice(t, 1),
        u !== null && u());
    }
  };
  function jg(e, t, l, a) {
    return (w(e).removeEventListener(t, l, a), !1);
  }
  function pn(e) {
    return e != null &&
      typeof e != "boolean" &&
      (e.once === !0 || e.signal instanceof AbortSignal)
      ? { capture: e.capture, passive: e.passive }
      : e;
  }
  function Um(e) {
    return e == null
      ? "c=0"
      : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
  }
  function wm(e, t, l, a) {
    if (e.length === 0) return -1;
    a = Um(a);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === t && u.listener === l && Um(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  ((Dt.prototype.dispatchEvent = function (e) {
    var t = U(this._fragmentFiber);
    if (t === null) return !0;
    t = w(t);
    var l = this._eventListeners;
    if ((l !== null && 0 < l.length) || !e.bubbles) {
      var a =
        t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            pn(u.optionsOrUseCapture),
          );
        }
      if ((t.appendChild(a), (e = a.dispatchEvent(e)), l))
        for (n = 0; n < l.length; n++)
          ((u = l[n]),
            a.removeEventListener(
              u.type,
              u.attachedListener,
              pn(u.optionsOrUseCapture),
            ));
      return (t.removeChild(a), e);
    }
    return t.dispatchEvent(e);
  }),
    (Dt.prototype.focus = function (e) {
      g(this._fragmentFiber.child, !0, Hm, e, void 0, void 0);
    }));
  function Hm(e, t) {
    return e.tag === 6 ? !1 : ((e = w(e)), wg(e, t));
  }
  Dt.prototype.focusLast = function (e) {
    var t = [];
    g(this._fragmentFiber.child, !0, If, t, void 0, void 0);
    for (var l = t.length - 1; 0 <= l && !Hm(t[l], e); l--);
  };
  function If(e, t) {
    return (t.push(e), !1);
  }
  Dt.prototype.blur = function () {
    var e = U(this._fragmentFiber);
    e !== null &&
      ((e = w(e)),
      (e = yu(e).activeElement),
      e !== null && g(this._fragmentFiber.child, !1, Eg, e, void 0, void 0));
  };
  function Eg(e, t) {
    return e.tag === 6
      ? !1
      : ((e = w(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Dt.prototype.observeUsing = function (e) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(e),
      g(this._fragmentFiber.child, !1, Tg, e, void 0, void 0));
  };
  function Tg(e, t) {
    return (e.tag === 6 || ((e = w(e)), t.observe(e)), !1);
  }
  Dt.prototype.unobserveUsing = function (e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      (t.delete(e), g(this._fragmentFiber.child, !1, _g, e, void 0, void 0));
      for (var l = (t = 0); l < Ft.length; l++) {
        var a = Ft[l];
        a.fragmentInstance === this && a.observer === e
          ? e.unobserve(a.instance)
          : (Ft[t++] = a);
      }
      Ft.length = t;
    }
  };
  function _g(e, t) {
    return (e.tag === 6 || ((e = w(e)), t.unobserve(e)), !1);
  }
  var Ft = [],
    Pf = !1;
  function Og(e, t, l) {
    (Ft.push({ fragmentInstance: e, observer: t, instance: l }),
      Pf ||
        ((Pf = !0),
        Hg(function () {
          Pf = !1;
          var a = Ft;
          Ft = [];
          for (var n = 0; n < a.length; n++) {
            var u = a[n];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  Dt.prototype.getClientRects = function () {
    var e = [];
    return (g(this._fragmentFiber.child, !1, Ag, e, void 0, void 0), e);
  };
  function Ag(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      (l.selectNodeContents(e), t.push.apply(t, l.getClientRects()));
    } else ((e = w(e)), t.push.apply(t, e.getClientRects()));
    return !1;
  }
  ((Dt.prototype.getRootNode = function (e) {
    var t = U(this._fragmentFiber);
    return t === null ? this : w(t).getRootNode(e);
  }),
    (Dt.prototype.compareDocumentPosition = function (e) {
      var t = U(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      g(this._fragmentFiber.child, !1, If, l, void 0, void 0);
      var a = w(t);
      if (l.length === 0) {
        if (((l = a), G(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null; ) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (l = t);
        }
        t = this._fragmentFiber;
        var n = (a = l.compareDocumentPosition(e));
        return (
          l === e
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = V(t)[1]),
              l === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = w(l).compareDocumentPosition(e)),
                  (n =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((t = w(l[0])), (n = w(l[l.length - 1])));
      var u = G(this._fragmentFiber) ? t.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var s = t.compareDocumentPosition(e),
        o = n.compareDocumentPosition(e),
        m =
          s & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          o & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (o =
          a &&
          u &&
          s & Node.DOCUMENT_POSITION_FOLLOWING &&
          o & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (a && t === e) || (u && n === e) || m || o
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && t === e) || (!u && n === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : s),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        zg(t, this._fragmentFiber, l[0], l[l.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function zg(e, t, l, a, n) {
    var u = ra(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((l = !!u))
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              l = !0;
              break e;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return (
          (u = n.ownerDocument),
          n === u || n === u.documentElement || n === u.body
        );
      e: {
        for (u = t, t = U(t); u !== null; ) {
          if (
            !(
              (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
              (u !== t && u.alternate !== t)
            )
          ) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING
      ? ((t = !!u) &&
          !(t = u === l) &&
          ((t = D(l, u, H)),
          t === null
            ? (t = !1)
            : (g(t, !0, Q, u, l), (u = J), (J = null), (t = u !== null))),
        t)
      : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!u) &&
            !(t = u === a) &&
            ((t = D(a, u, H)),
            t === null
              ? (t = !1)
              : (g(t, !0, q, u, a), (u = J), (K = J = null), (t = u !== null))),
          t)
        : !1;
  }
  function Bm(e, t) {
    var l = e.ownerDocument.createRange();
    (l.selectNodeContents(e),
      (e = l.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + e.left,
        t
          ? window.scrollY + e.top
          : window.scrollY + e.bottom - window.innerHeight,
      ));
  }
  Dt.prototype.scrollIntoView = function (e) {
    if (typeof e == "object") throw Error(f(566));
    var t = [];
    g(this._fragmentFiber.child, !1, If, t, void 0, void 0);
    var l = e !== !1;
    if (t.length === 0) {
      var a = V(this._fragmentFiber);
      if (
        ((a = l ? a[1] || a[0] || U(this._fragmentFiber) : a[0] || a[1]),
        a === null)
      )
        return;
      if (a.tag === 6) {
        ((e = w(a)), Bm(e, l));
        return;
      }
      if (((a = w(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((l = "host" in a ? a.host : null),
            l !== null && l.scrollIntoView(e));
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      (n.tag === 6 ? ((n = w(n)), Bm(n, l)) : w(n).scrollIntoView(e),
        (a += l ? -1 : 1));
    }
  };
  function Cg(e, t) {
    return ((e = w(e)), qm(e, t), !1);
  }
  function qm(e, t) {
    (e.reactFragments == null && (e.reactFragments = new Set()),
      e.reactFragments.add(t));
  }
  function Ym(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          pn(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (u) {
          for (var s = 0, o = 0; o < Ft.length; o++) {
            var m = Ft[o];
            (m.fragmentInstance !== t ||
              m.observer !== u ||
              m.instance !== e) &&
              (Ft[s++] = m);
          }
          ((Ft.length = s), u.observe(e));
        }),
      qm(e, t));
  }
  function Dg(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          pn(n.optionsOrUseCapture),
        );
      }
    e.nodeType !== 3 &&
      ((l = t._observers),
      l !== null &&
        l.forEach(function (u) {
          typeof u.rootMargin == "string" ? Og(t, u, e) : u.unobserve(e);
        }),
      e.reactFragments != null && e.reactFragments.delete(t));
  }
  function er(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (er(l), Lu(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function Mg(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Un])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((u = e.getAttribute("rel")),
                u === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                e.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((u = e.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u) return e;
      } else return e;
      if (((e = Gt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Rg(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = Gt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Lm(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Gt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function tr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function lr(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Ug(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function Gt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var ar = null;
  function Gm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return Gt(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Vm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function wg(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      (e.ownerDocument.addEventListener("focus", l, !0),
        (e.focus || HTMLElement.prototype.focus).call(e, t));
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Hg(e) {
    Am(function () {
      Am(function (t) {
        return e(t);
      });
    });
  }
  function Xm(e, t, l) {
    switch (((t = yu(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(f(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(f(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(f(454));
        return e;
      default:
        throw Error(f(451));
    }
  }
  function Qm(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Oe(e, t, a, null, og, n);
    }
    (l.dangerouslySetInnerHTML != null && (e.textContent = ""),
      e.onclick === el && (e.onclick = null),
      Lu(e));
  }
  function nr(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    Lu(e);
  }
  var Vt = new Map(),
    Zm = new Set();
  function gu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var zl = ce.d;
  ce.d = { f: Bg, r: qg, D: Yg, C: Lg, L: Gg, m: Vg, X: Qg, S: Xg, M: Zg };
  function Bg() {
    var e = zl.f(),
      t = Xi();
    return e || t;
  }
  function qg(e) {
    var t = Ha(e);
    t !== null && t.tag === 5 && t.type === "form" ? Jd(t) : zl.r(e);
  }
  var bn = typeof document > "u" ? null : document;
  function Km(e, t, l) {
    var a = bn;
    if (a && typeof t == "string" && t) {
      var n = Ut(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        Zm.has(n) ||
          (Zm.add(n),
          (e = { rel: e, crossOrigin: l, href: t }),
          a.querySelector(n) === null &&
            ((t = a.createElement("link")),
            it(t, "link", e),
            ke(t),
            a.head.appendChild(t))));
    }
  }
  function Yg(e) {
    (zl.D(e), Km("dns-prefetch", e, null));
  }
  function Lg(e, t) {
    (zl.C(e, t), Km("preconnect", e, t));
  }
  function Gg(e, t, l) {
    zl.L(e, t, l);
    var a = bn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Ut(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + Ut(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + Ut(l.imageSizes) + '"]'))
        : (n += '[href="' + Ut(e) + '"]');
      var u = n;
      switch (t) {
        case "style":
          u = Sn(e);
          break;
        case "script":
          u = Nn(e);
      }
      if (
        !(
          Vt.has(u) ||
          ((e = L(
            {
              rel: "preload",
              href: t === "image" && l && l.imageSrcSet ? void 0 : e,
              as: t,
            },
            l,
          )),
          Vt.set(u, e),
          a.querySelector(n) !== null ||
            (t === "style" && a.querySelector(pu(u))) ||
            (t === "script" && a.querySelector(bu(u))))
        )
      ) {
        var s = a.createElement("link");
        (it(s, "link", e),
          t === "style" &&
            ((s[Yu] = !0),
            (s.onload = s.onerror =
              function () {
                no(s);
              })),
          ke(s),
          a.head.appendChild(s));
      }
    }
  }
  function Vg(e, t) {
    zl.m(e, t);
    var l = bn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        n =
          'link[rel="modulepreload"][as="' + Ut(a) + '"][href="' + Ut(e) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Nn(e);
      }
      if (
        !Vt.has(u) &&
        ((e = L({ rel: "modulepreload", href: e }, t)),
        Vt.set(u, e),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(bu(u))) return;
        }
        ((a = l.createElement("link")),
          it(a, "link", e),
          ke(a),
          l.head.appendChild(a));
      }
    }
  }
  function Xg(e, t, l) {
    zl.S(e, t, l);
    var a = bn;
    if (a && e) {
      var n = Ba(a).hoistableStyles,
        u = Sn(e);
      t = t || "default";
      var s = n.get(u);
      if (!s) {
        var o = { loading: 0, preload: null };
        if ((s = a.querySelector(pu(u)))) o.loading = 5;
        else {
          ((e = L({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = Vt.get(u)) && ur(e, l));
          var m = (s = a.createElement("link"));
          (ke(m),
            it(m, "link", e),
            (m._p = new Promise(function (N, _) {
              ((m.onload = N), (m.onerror = _));
            })),
            m.addEventListener("load", function () {
              o.loading |= 1;
            }),
            m.addEventListener("error", function () {
              o.loading |= 2;
            }),
            (o.loading |= 4),
            $i(s, t, a));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: o }),
          n.set(u, s));
      }
    }
  }
  function Qg(e, t) {
    zl.X(e, t);
    var l = bn;
    if (l && e) {
      var a = Ba(l).hoistableScripts,
        n = Nn(e),
        u = a.get(n);
      u ||
        ((u = l.querySelector(bu(n))),
        u ||
          ((e = L({ src: e, async: !0 }, t)),
          (t = Vt.get(n)) && ir(e, t),
          (u = l.createElement("script")),
          ke(u),
          it(u, "link", e),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Zg(e, t) {
    zl.M(e, t);
    var l = bn;
    if (l && e) {
      var a = Ba(l).hoistableScripts,
        n = Nn(e),
        u = a.get(n);
      u ||
        ((u = l.querySelector(bu(n))),
        u ||
          ((e = L({ src: e, async: !0, type: "module" }, t)),
          (t = Vt.get(n)) && ir(e, t),
          (u = l.createElement("script")),
          ke(u),
          it(u, "link", e),
          l.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Jm(e, t, l, a) {
    var n = (n = Ml.current) ? gu(n) : null;
    if (!n) throw Error(f(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((l = Sn(l.href)),
            (t = Ba(n).hoistableStyles),
            (a = t.get(l)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              t.set(l, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = Sn(l.href);
          var u = Ba(n).hoistableStyles,
            s = u.get(e);
          if (
            (s ||
              ((n = n.ownerDocument || n),
              (s = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(e, s),
              (u = n.querySelector(pu(e)))
                ? u._p || ((s.instance = u), (s.state.loading = 5))
                : ((u = Vt.get(e)),
                  u ||
                    ((u = {
                      rel: "preload",
                      as: "style",
                      href: l.href,
                      crossOrigin: l.crossOrigin,
                      integrity: l.integrity,
                      media: l.media,
                      hrefLang: l.hrefLang,
                      referrerPolicy: l.referrerPolicy,
                    }),
                    Vt.set(e, u)),
                  Kg(n, e, u, s.state))),
            t && a === null)
          )
            throw Error(f(528, ""));
          return s;
        }
        if (t && a !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((l = Nn(l)),
              (t = Ba(n).hoistableScripts),
              (a = t.get(l)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                t.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, e));
    }
  }
  function Sn(e) {
    return 'href="' + Ut(e) + '"';
  }
  function pu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function km(e) {
    return L({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Kg(e, t, l, a) {
    if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
      if (t[Yu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((t = e.createElement("link")),
        (t[Yu] = !0),
        (t.onload = t.onerror = no.bind(null, t)),
        it(t, "link", l),
        ke(t),
        e.head.appendChild(t));
    ((a.preload = t),
      t.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function Nn(e) {
    return '[src="' + Ut(e) + '"]';
  }
  function bu(e) {
    return "script[async]" + e;
  }
  function Fm(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + Ut(l.href) + '"]');
          if (a) return ((t.instance = a), ke(a), a);
          var n = L({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            ke(a),
            it(a, "style", n),
            $i(a, l.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          n = Sn(l.href);
          var u = e.querySelector(pu(n));
          if (u) return ((t.state.loading |= 4), (t.instance = u), ke(u), u);
          ((a = km(l)),
            (n = Vt.get(n)) && ur(a, n),
            (u = (e.ownerDocument || e).createElement("link")),
            ke(u));
          var s = u;
          return (
            (s._p = new Promise(function (o, m) {
              ((s.onload = o), (s.onerror = m));
            })),
            it(u, "link", a),
            (t.state.loading |= 4),
            $i(u, l.precedence, e),
            (t.instance = u)
          );
        case "script":
          return (
            (u = Nn(l.src)),
            (n = e.querySelector(bu(u)))
              ? ((t.instance = n), ke(n), n)
              : ((a = l),
                (n = Vt.get(u)) && ((a = L({}, l)), ir(a, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                ke(n),
                it(n, "link", a),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), $i(a, l.precedence, e));
    return t.instance;
  }
  function $i(e, t, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        s = 0;
      s < a.length;
      s++
    ) {
      var o = a[s];
      if (o.dataset.precedence === t) u = o;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(e, u.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function ur(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function ir(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var Wi = null;
  function $m(e, t, l) {
    if (Wi === null) {
      var a = new Map(),
        n = (Wi = new Map());
      n.set(l, a);
    } else ((n = Wi), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), l = l.getElementsByTagName(e), n = 0;
      n < l.length;
      n++
    ) {
      var u = l[n];
      if (
        !(
          u[Un] ||
          u[tt] ||
          (e === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = u.getAttribute(t) || "";
        s = e + s;
        var o = a.get(s);
        o ? o.push(u) : a.set(s, [u]);
      }
    }
    return a;
  }
  function cr(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Jg(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Wm(e, t) {
    return (
      e === "img" &&
      t.src != null &&
      t.src !== "" &&
      t.onLoad == null &&
      t.loading !== "lazy"
    );
  }
  function Im(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Pm(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function ev(e, t) {
    typeof t.decode == "function" &&
      (e.imgCount++,
      t.complete || ((e.imgBytes += Pm(t)), e.suspenseyImages.push(t)),
      (e = $g.bind(e)),
      t.decode().then(e, e));
  }
  function kg(e, t, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = Sn(a.href),
          u = t.querySelector(pu(n));
        if (u) {
          ((t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Su.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = u),
            ke(u));
          return;
        }
        ((u = t.ownerDocument || t),
          (a = km(a)),
          (n = Vt.get(n)) && ur(a, n),
          (u = u.createElement("link")),
          ke(u));
        var s = u;
        ((s._p = new Promise(function (o, m) {
          ((s.onload = o), (s.onerror = m));
        })),
          it(u, "link", a),
          (l.instance = u));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = Su.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var Ii = 0;
  function Fg(e, t) {
    return (
      e.stylesheets && e.count === 0 && ec(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((e.stylesheets && ec(e, e.stylesheets), e.unsuspend)) {
                var u = e.unsuspend;
                ((e.unsuspend = null), u());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Ii === 0 && (Ii = 62500 * hg());
            var n = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && ec(e, e.stylesheets), e.unsuspend))
                ) {
                  var u = e.unsuspend;
                  ((e.unsuspend = null), u());
                }
              },
              (e.imgBytes > Ii ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = l),
              function () {
                ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function tv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ec(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        ((e.unsuspend = null), t());
      }
    }
  }
  function Su() {
    (this.count--, tv(this));
  }
  function $g() {
    (this.imgCount--, tv(this));
  }
  var Pi = null;
  function ec(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Pi = new Map()),
        t.forEach(Wg, e),
        (Pi = null),
        Su.call(e)));
  }
  function Wg(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Pi.get(e);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), Pi.set(e, l));
        for (
          var n = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < n.length;
          u++
        ) {
          var s = n[u];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (l.set(s.dataset.precedence, s), (a = s));
        }
        a && l.set(null, a);
      }
      ((n = t.instance),
        (s = n.getAttribute("data-precedence")),
        (u = l.get(s) || a),
        u === a && l.set(null, n),
        l.set(s, n),
        this.count++,
        (a = Su.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var xn = {
    $$typeof: qe,
    Provider: null,
    Consumer: null,
    _currentValue: ml,
    _currentValue2: ml,
    _threadCount: 0,
  };
  function Ig(e, t, l, a, n, u, s, o, m) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Lc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Lc(0)),
      (this.hiddenUpdates = Lc(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = m),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function lv(e, t, l, a, n, u, s, o, m, N, _, C) {
    return (
      (e = new Ig(e, t, l, s, m, N, _, C, o)),
      (t = 1),
      u === !0 && (t |= 24),
      (u = yt(3, null, null, t)),
      (e.current = u),
      (u.stateNode = e),
      (t = Ns()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (u.memoizedState = { element: a, isDehydrated: l, cache: t }),
      Ts(u),
      e
    );
  }
  function av(e) {
    return e ? ((e = Ja), e) : Ja;
  }
  function nv(e, t, l, a, n, u) {
    ((n = av(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = Xl(t)),
      (a.payload = { element: l }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (l = Ql(e, a, t)),
      l !== null && (St(l, e, t), Wn(l, e, t)));
  }
  function uv(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function sr(e, t) {
    (uv(e, t), (e = e.alternate) && uv(e, t));
  }
  function iv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ma(e, 67108864);
      (t !== null && St(t, e, 67108864), sr(e, 67108864));
    }
  }
  function cv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ct();
      t = Gc(t);
      var l = ma(e, t);
      (l !== null && St(l, e, t), sr(e, t));
    }
  }
  var jn = !0;
  function Pg(e, t, l, a) {
    var n = I.T;
    I.T = null;
    var u = ce.p;
    try {
      ((ce.p = 2), fr(e, t, l, a));
    } finally {
      ((ce.p = u), (I.T = n));
    }
  }
  function ep(e, t, l, a) {
    var n = I.T;
    I.T = null;
    var u = ce.p;
    try {
      ((ce.p = 8), fr(e, t, l, a));
    } finally {
      ((ce.p = u), (I.T = n));
    }
  }
  function fr(e, t, l, a) {
    if (jn) {
      var n = rr(a);
      if (n === null) (Qf(e, t, a, tc, l), fv(e, a));
      else if (lp(n, e, t, l, a)) a.stopPropagation();
      else if ((fv(e, a), t & 4 && -1 < tp.indexOf(e))) {
        for (; n !== null; ) {
          var u = Ha(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var s = fa(u.pendingLanes);
                  if (s !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; s; ) {
                      var m = 1 << (31 - jt(s));
                      ((o.entanglements[1] |= m), (s &= ~m));
                    }
                    (rl(u), (je & 6) === 0 && ((Li = Nt() + 500), hu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((o = ma(u, 2)), o !== null && St(o, u, 2), Xi(), sr(u, 2));
            }
          if (((u = rr(a)), u === null && Qf(e, t, a, tc, l), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else Qf(e, t, a, null, l);
    }
  }
  function rr(e) {
    return ((e = kc(e)), or(e));
  }
  var tc = null;
  function or(e) {
    if (((tc = null), (e = ra(e)), e !== null)) {
      var t = h(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = j(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = O(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((tc = e), null);
  }
  function sv(e) {
    switch (e) {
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
        switch (hy()) {
          case Kr:
            return 2;
          case Jr:
            return 8;
          case Uu:
          case my:
            return 32;
          case kr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var dr = !1,
    la = null,
    aa = null,
    na = null,
    Nu = new Map(),
    xu = new Map(),
    ua = [],
    tp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function fv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        la = null;
        break;
      case "dragenter":
      case "dragleave":
        aa = null;
        break;
      case "mouseover":
      case "mouseout":
        na = null;
        break;
      case "pointerover":
      case "pointerout":
        Nu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xu.delete(t.pointerId);
    }
  }
  function ju(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        t !== null && ((t = Ha(t)), t !== null && iv(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e);
  }
  function lp(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ((la = ju(la, e, t, l, a, n)), !0);
      case "dragenter":
        return ((aa = ju(aa, e, t, l, a, n)), !0);
      case "mouseover":
        return ((na = ju(na, e, t, l, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (Nu.set(u, ju(Nu.get(u) || null, e, t, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (u = n.pointerId),
          xu.set(u, ju(xu.get(u) || null, e, t, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function rv(e) {
    var t = ra(e.target);
    if (t !== null) {
      var l = h(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = j(l)), t !== null)) {
            ((e.blockedOn = t),
              to(e.priority, function () {
                cv(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = O(l)), t !== null)) {
            ((e.blockedOn = t),
              to(e.priority, function () {
                cv(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function lc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = rr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Jc = a), l.target.dispatchEvent(a), (Jc = null));
      } else return ((t = Ha(l)), t !== null && iv(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function ov(e, t, l) {
    lc(e) && l.delete(t);
  }
  function ap() {
    ((dr = !1),
      la !== null && lc(la) && (la = null),
      aa !== null && lc(aa) && (aa = null),
      na !== null && lc(na) && (na = null),
      Nu.forEach(ov),
      xu.forEach(ov));
  }
  function ac(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      dr ||
        ((dr = !0),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, ap)));
  }
  var nc = null;
  function dv(e) {
    nc !== e &&
      ((nc = e),
      c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
        nc === e && (nc = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            a = e[t + 1],
            n = e[t + 2];
          if (typeof a != "function") {
            if (or(a || l) === null) continue;
            break;
          }
          var u = Ha(l);
          u !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Ks(u, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function En(e) {
    function t(m) {
      return ac(m, e);
    }
    (la !== null && ac(la, e),
      aa !== null && ac(aa, e),
      na !== null && ac(na, e),
      Nu.forEach(t),
      xu.forEach(t));
    for (var l = 0; l < ua.length; l++) {
      var a = ua[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ua.length && ((l = ua[0]), l.blockedOn === null); )
      (rv(l), l.blockedOn === null && ua.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          u = l[a + 1],
          s = n[vt] || null;
        if (typeof u == "function") s || dv(l);
        else if (s) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (s = u[vt] || null))) o = s.formAction;
            else if (or(n) !== null) continue;
          } else o = s.action;
          (typeof o == "function" ? (l[a + 1] = o) : (l.splice(a, 3), (a -= 3)),
            dv(l));
        }
      }
  }
  function hv() {
    function e(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (n = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function hr(e) {
    this._internalRoot = e;
  }
  ((uc.prototype.render = hr.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(f(409));
      var l = t.current,
        a = Ct();
      nv(l, a, e, t, null, null);
    }),
    (uc.prototype.unmount = hr.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (nv(e.current, 2, null, e, null, null), Xi(), (t[wa] = null));
        }
      }));
  function uc(e) {
    this._internalRoot = e;
  }
  uc.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = eo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ua.length && t !== 0 && t < ua[l].priority; l++);
      (ua.splice(l, 0, e), l === 0 && rv(e));
    }
  };
  var mv = r.version;
  if (mv !== "19.3.1") throw Error(f(527, mv, "19.3.1"));
  ce.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(f(188))
        : ((e = Object.keys(e).join(",")), Error(f(268, e)));
    return (
      (e = M(t)),
      (e = e !== null ? z(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var np = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: I,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber)
      try {
        ((Dn = ic.inject(np)), (xt = ic));
      } catch {}
  }
  return (
    (Tu.createRoot = function (e, t) {
      if (!v(e)) throw Error(f(299));
      var l = !1,
        a = "",
        n = ah,
        u = nh,
        s = uh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = lv(e, 1, !1, null, null, l, a, null, n, u, s, hv)),
        (e[wa] = t.current),
        Xf(e),
        new hr(t)
      );
    }),
    (Tu.hydrateRoot = function (e, t, l) {
      if (!v(e)) throw Error(f(299));
      var a = !1,
        n = "",
        u = ah,
        s = nh,
        o = uh,
        m = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (s = l.onCaughtError),
          l.onRecoverableError !== void 0 && (o = l.onRecoverableError),
          l.formState !== void 0 && (m = l.formState)),
        (t = lv(e, 1, !0, t, l ?? null, a, n, m, u, s, o, hv)),
        (t.context = av(null)),
        (l = t.current),
        (a = Ct()),
        (a = Gc(a)),
        (n = Xl(a)),
        (n.callback = null),
        Ql(l, n, a),
        (l = a),
        (t.current.lanes = l),
        Rn(t, l),
        rl(t),
        (e[wa] = t.current),
        Xf(e),
        new uc(t)
      );
    }),
    (Tu.version = "19.3.1"),
    Tu
  );
}
var Ev;
function vp() {
  if (Ev) return yr.exports;
  Ev = 1;
  function c() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return (c(), (yr.exports = mp()), yr.exports);
}
var yp = vp();
const gp = Qv(yp);
var Sr = { exports: {} },
  Nr = {};
var Tv;
function pp() {
  if (Tv) return Nr;
  Tv = 1;
  var c = Ec();
  function r(E, M) {
    return (E === M && (E !== 0 || 1 / E === 1 / M)) || (E !== E && M !== M);
  }
  var d = typeof Object.is == "function" ? Object.is : r,
    f = c.useSyncExternalStore,
    v = c.useRef,
    h = c.useEffect,
    j = c.useMemo,
    O = c.useDebugValue;
  return (
    (Nr.useSyncExternalStoreWithSelector = function (E, M, z, g, U) {
      var G = v(null);
      if (G.current === null) {
        var V = { hasValue: !1, value: null };
        G.current = V;
      } else V = G.current;
      G = j(
        function () {
          function w(H) {
            if (!J) {
              if (((J = !0), (K = H), (H = g(H)), U !== void 0 && V.hasValue)) {
                var D = V.value;
                if (U(D, H)) return (Q = D);
              }
              return (Q = H);
            }
            if (((D = Q), d(K, H))) return D;
            var L = g(H);
            return U !== void 0 && U(D, L) ? ((K = H), D) : ((K = H), (Q = L));
          }
          var J = !1,
            K,
            Q,
            q = z === void 0 ? null : z;
          return [
            function () {
              return w(M());
            },
            q === null
              ? void 0
              : function () {
                  return w(q());
                },
          ];
        },
        [M, z, g, U],
      );
      var W = f(E, G[0], G[1]);
      return (
        h(
          function () {
            ((V.hasValue = !0), (V.value = W));
          },
          [W],
        ),
        O(W),
        W
      );
    }),
    Nr
  );
}
var _v;
function bp() {
  return (_v || ((_v = 1), (Sr.exports = pp())), Sr.exports);
}
var Sp = bp();
function Np(c) {
  c();
}
function xp() {
  let c = null,
    r = null;
  return {
    clear() {
      ((c = null), (r = null));
    },
    notify() {
      Np(() => {
        let d = c;
        for (; d; ) (d.callback(), (d = d.next));
      });
    },
    get() {
      const d = [];
      let f = c;
      for (; f; ) (d.push(f), (f = f.next));
      return d;
    },
    subscribe(d) {
      let f = !0;
      const v = (r = { callback: d, next: null, prev: r });
      return (
        v.prev ? (v.prev.next = v) : (c = v),
        function () {
          !f ||
            c === null ||
            ((f = !1),
            v.next ? (v.next.prev = v.prev) : (r = v.prev),
            v.prev ? (v.prev.next = v.next) : (c = v.next));
        }
      );
    },
  };
}
const Ov = { notify() {}, get: () => [] };
function jp(c, r) {
  let d,
    f = Ov,
    v = 0,
    h = !1;
  function j(W) {
    z();
    const w = f.subscribe(W);
    let J = !1;
    return () => {
      J || ((J = !0), w(), g());
    };
  }
  function O() {
    f.notify();
  }
  function E() {
    V.onStateChange && V.onStateChange();
  }
  function M() {
    return h;
  }
  function z() {
    (v++, d || ((d = c.subscribe(E)), (f = xp())));
  }
  function g() {
    (v--, d && v === 0 && (d(), (d = void 0), f.clear(), (f = Ov)));
  }
  function U() {
    h || ((h = !0), z());
  }
  function G() {
    h && ((h = !1), g());
  }
  const V = {
    addNestedSub: j,
    notifyNestedSubs: O,
    handleChangeWrapper: E,
    isSubscribed: M,
    trySubscribe: U,
    tryUnsubscribe: G,
    getListeners: () => f,
  };
  return V;
}
const Ep = () =>
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  Tp = Ep(),
  _p = () => typeof navigator < "u" && navigator.product === "ReactNative",
  Op = _p(),
  Ap = () => (Tp || Op ? Y.useLayoutEffect : Y.useEffect),
  zp = Ap(),
  Cp = Symbol.for("react-redux-context"),
  Dp = typeof globalThis < "u" ? globalThis : {};
function Mp() {
  if (!Y.createContext) return {};
  const c = (Dp[Cp] ??= new Map());
  let r = c.get(Y.createContext);
  return (r || ((r = Y.createContext(null)), c.set(Y.createContext, r)), r);
}
const sa = Mp();
function Rp(c) {
  const { children: r, context: d, serverState: f, store: v } = c,
    h = Y.useMemo(() => {
      const E = jp(v);
      return {
        store: v,
        subscription: E,
        getServerState: f != null ? () => f : void 0,
      };
    }, [v, f]),
    j = Y.useMemo(() => v.getState(), [v]);
  zp(() => {
    const { subscription: E } = h;
    return (
      (E.onStateChange = E.notifyNestedSubs),
      E.trySubscribe(),
      j !== v.getState() && E.notifyNestedSubs(),
      () => {
        (E.tryUnsubscribe(), (E.onStateChange = void 0));
      }
    );
  }, [h, j]);
  const O = d || sa;
  return Y.createElement(O.Provider, { value: h }, r);
}
function Yr(c = sa) {
  return function () {
    return Y.useContext(c);
  };
}
const Zv = Yr();
function Kv(c = sa) {
  const r = c === sa ? Zv : Yr(c),
    d = () => {
      const { store: f } = r();
      return f;
    };
  return (Object.assign(d, { withTypes: () => d }), d);
}
const Up = Kv();
function wp(c = sa) {
  const r = c === sa ? Up : Kv(c),
    d = () => r().dispatch;
  return (Object.assign(d, { withTypes: () => d }), d);
}
const Jv = wp(),
  Hp = (c, r) => c === r;
function Bp(c = sa) {
  const r = c === sa ? Zv : Yr(c),
    d = (f, v = {}) => {
      const { equalityFn: h = Hp } =
          typeof v == "function" ? { equalityFn: v } : v,
        j = r(),
        { store: O, subscription: E, getServerState: M } = j;
      Y.useRef(!0);
      const z = Y.useCallback(
          {
            [f.name](U) {
              return f(U);
            },
          }[f.name],
          [f],
        ),
        g = Sp.useSyncExternalStoreWithSelector(
          E.addNestedSub,
          O.getState,
          M || O.getState,
          z,
          h,
        );
      return (Y.useDebugValue(g), g);
    };
  return (Object.assign(d, { withTypes: () => d }), d);
}
const qp = Bp();
function st(c) {
  return `Minified Redux error #${c}; visit https://redux.js.org/Errors?code=${c} for the full message or use the non-minified dev environment for full errors. `;
}
var Yp = (typeof Symbol == "function" && Symbol.observable) || "@@observable",
  Av = Yp,
  xr = () => Math.random().toString(36).substring(7).split("").join("."),
  Lp = {
    INIT: `@@redux/INIT${xr()}`,
    REPLACE: `@@redux/REPLACE${xr()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${xr()}`,
  },
  yc = Lp;
function Lr(c) {
  if (typeof c != "object" || c === null) return !1;
  let r = c;
  for (; Object.getPrototypeOf(r) !== null; ) r = Object.getPrototypeOf(r);
  return Object.getPrototypeOf(c) === r || Object.getPrototypeOf(c) === null;
}
function kv(c, r, d) {
  if (typeof c != "function") throw new Error(st(2));
  if (
    (typeof r == "function" && typeof d == "function") ||
    (typeof d == "function" && typeof arguments[3] == "function")
  )
    throw new Error(st(0));
  if (
    (typeof r == "function" && typeof d > "u" && ((d = r), (r = void 0)),
    typeof d < "u")
  ) {
    if (typeof d != "function") throw new Error(st(1));
    return d(kv)(c, r);
  }
  let f = c,
    v = r,
    h = new Map(),
    j = h,
    O = 0,
    E = !1;
  function M() {
    j === h &&
      ((j = new Map()),
      h.forEach((w, J) => {
        j.set(J, w);
      }));
  }
  function z() {
    if (E) throw new Error(st(3));
    return v;
  }
  function g(w) {
    if (typeof w != "function") throw new Error(st(4));
    if (E) throw new Error(st(5));
    let J = !0;
    M();
    const K = O++;
    return (
      j.set(K, w),
      function () {
        if (J) {
          if (E) throw new Error(st(6));
          ((J = !1), M(), j.delete(K), (h = null));
        }
      }
    );
  }
  function U(w) {
    if (!Lr(w)) throw new Error(st(7));
    if (typeof w.type > "u") throw new Error(st(8));
    if (typeof w.type != "string") throw new Error(st(17));
    if (E) throw new Error(st(9));
    try {
      ((E = !0), (v = f(v, w)));
    } finally {
      E = !1;
    }
    return (
      (h = j).forEach((K) => {
        K();
      }),
      w
    );
  }
  function G(w) {
    if (typeof w != "function") throw new Error(st(10));
    ((f = w), U({ type: yc.REPLACE }));
  }
  function V() {
    const w = g;
    return {
      subscribe(J) {
        if (typeof J != "object" || J === null) throw new Error(st(11));
        function K() {
          const q = J;
          q.next && q.next(z());
        }
        return (K(), { unsubscribe: w(K) });
      },
      [Av]() {
        return this;
      },
    };
  }
  return (
    U({ type: yc.INIT }),
    { dispatch: U, subscribe: g, getState: z, replaceReducer: G, [Av]: V }
  );
}
function Gp(c) {
  Object.keys(c).forEach((r) => {
    const d = c[r];
    if (typeof d(void 0, { type: yc.INIT }) > "u") throw new Error(st(12));
    if (typeof d(void 0, { type: yc.PROBE_UNKNOWN_ACTION() }) > "u")
      throw new Error(st(13));
  });
}
function Vp(c) {
  const r = Object.keys(c),
    d = {};
  for (let h = 0; h < r.length; h++) {
    const j = r[h];
    typeof c[j] == "function" && (d[j] = c[j]);
  }
  const f = Object.keys(d);
  let v;
  try {
    Gp(d);
  } catch (h) {
    v = h;
  }
  return function (j = {}, O) {
    if (v) throw v;
    let E = !1;
    const M = {};
    for (let z = 0; z < f.length; z++) {
      const g = f[z],
        U = d[g],
        G = j[g],
        V = U(G, O);
      if (typeof V > "u") throw (O && O.type, new Error(st(14)));
      ((M[g] = V), (E = E || V !== G));
    }
    return ((E = E || f.length !== Object.keys(j).length), E ? M : j);
  };
}
function gc(...c) {
  return c.length === 0
    ? (r) => r
    : c.length === 1
      ? c[0]
      : c.reduce(
          (r, d) =>
            (...f) =>
              r(d(...f)),
        );
}
function Xp(...c) {
  return (r) => (d, f) => {
    const v = r(d, f);
    let h = () => {
      throw new Error(st(15));
    };
    const j = { getState: v.getState, dispatch: (E, ...M) => h(E, ...M) },
      O = c.map((E) => E(j));
    return ((h = gc(...O)(v.dispatch)), { ...v, dispatch: h });
  };
}
function Qp(c) {
  return Lr(c) && "type" in c && typeof c.type == "string";
}
var Fv = Symbol.for("immer-nothing"),
  zv = Symbol.for("immer-draftable"),
  mt = Symbol.for("immer-state");
function $t(c, ...r) {
  throw new Error(
    `[Immer] minified error nr: ${c}. Full error at: https://bit.ly/3cXEKWf`,
  );
}
var Mt = Object,
  An = Mt.getPrototypeOf,
  pc = "constructor",
  Tc = "prototype",
  zr = "configurable",
  bc = "enumerable",
  hc = "writable",
  Ou = "value",
  Dl = (c) => !!c && !!c[mt];
function Xt(c) {
  return c ? $v(c) || Oc(c) || !!c[zv] || !!c[pc]?.[zv] || Ac(c) || Cu(c) : !1;
}
var Zp = Mt[Tc][pc].toString(),
  Cv = new WeakMap();
function $v(c) {
  if (!c || !Gr(c)) return !1;
  const r = An(c);
  if (r === null || r === Mt[Tc]) return !0;
  const d = Mt.hasOwnProperty.call(r, pc) && r[pc];
  if (d === Object) return !0;
  if (!Tn(d)) return !1;
  let f = Cv.get(d);
  return (
    f === void 0 && ((f = Function.toString.call(d)), Cv.set(d, f)),
    f === Zp
  );
}
function _c(c, r, d = !0) {
  zn(c) === 0
    ? (d ? Reflect.ownKeys(c) : Mt.keys(c)).forEach((v) => {
        r(v, c[v], c);
      })
    : c.forEach((f, v) => r(v, f, c));
}
function zn(c) {
  const r = c[mt];
  return r ? r.type_ : Oc(c) ? 1 : Ac(c) ? 2 : Cu(c) ? 3 : 0;
}
var jr = (c, r, d = zn(c)) =>
    d === 2 ? c.has(r) : Mt[Tc].hasOwnProperty.call(c, r),
  Cr = (c, r, d = zn(c)) => (d === 2 ? c.get(r) : c[r]),
  Sc = (c, r, d, f = zn(c)) => {
    f === 2 ? c.set(r, d) : f === 3 ? c.add(d) : (c[r] = d);
  };
function Kp(c, r) {
  return c === r ? c !== 0 || 1 / c === 1 / r : c !== c && r !== r;
}
var Oc = Array.isArray,
  Ac = (c) => c instanceof Map,
  Cu = (c) => c instanceof Set,
  Gr = (c) => typeof c == "object",
  Tn = (c) => typeof c == "function",
  Er = (c) => typeof c == "boolean";
function Jp(c) {
  const r = +c;
  return Number.isInteger(r) && String(r) === c;
}
var Cl = (c) => c.copy_ || c.base_,
  Vr = (c) => (c.modified_ ? c.copy_ : c.base_);
function Dr(c, r) {
  if (Ac(c)) return new Map(c);
  if (Cu(c)) return new Set(c);
  if (Oc(c)) return Array[Tc].slice.call(c);
  const d = $v(c);
  if (r === !0 || (r === "class_only" && !d)) {
    const f = Mt.getOwnPropertyDescriptors(c);
    delete f[mt];
    let v = Reflect.ownKeys(f);
    for (let h = 0; h < v.length; h++) {
      const j = v[h],
        O = f[j];
      (O[hc] === !1 && ((O[hc] = !0), (O[zr] = !0)),
        (O.get || O.set) &&
          (f[j] = { [zr]: !0, [hc]: !0, [bc]: O[bc], [Ou]: c[j] }));
    }
    return Mt.create(An(c), f);
  } else {
    const f = An(c);
    if (f !== null && d) return { ...c };
    const v = Mt.create(f);
    return Mt.assign(v, c);
  }
}
function Xr(c, r = !1) {
  return (
    zc(c) ||
      Dl(c) ||
      !Xt(c) ||
      (zn(c) > 1 &&
        Mt.defineProperties(c, { set: cc, add: cc, clear: cc, delete: cc }),
      Mt.freeze(c),
      r &&
        _c(
          c,
          (d, f) => {
            Xr(f, !0);
          },
          !1,
        )),
    c
  );
}
function kp() {
  $t(2);
}
var cc = { [Ou]: kp };
function zc(c) {
  return c === null || !Gr(c) ? !0 : Mt.isFrozen(c);
}
var Nc = "MapSet",
  Mr = "Patches",
  Dv = "ArrayMethods",
  Wv = {};
function Ma(c) {
  const r = Wv[c];
  return (r || $t(0, c), r);
}
var Mv = (c) => !!Wv[c],
  Au,
  Iv = () => Au,
  Fp = (c, r) => ({
    drafts_: [],
    parent_: c,
    immer_: r,
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0,
    handledSet_: new Set(),
    processedForPatches_: new Set(),
    mapSetPlugin_: Mv(Nc) ? Ma(Nc) : void 0,
    arrayMethodsPlugin_: Mv(Dv) ? Ma(Dv) : void 0,
  });
function Rv(c, r) {
  r &&
    ((c.patchPlugin_ = Ma(Mr)),
    (c.patches_ = []),
    (c.inversePatches_ = []),
    (c.patchListener_ = r));
}
function Rr(c) {
  (Ur(c), c.drafts_.forEach($p), (c.drafts_ = null));
}
function Ur(c) {
  c === Au && (Au = c.parent_);
}
var Uv = (c) => (Au = Fp(Au, c));
function $p(c) {
  c.type_ === 0 || c.type_ === 1 ? c.revoke_() : (c.revoked_ = !0);
}
function wv(c, r) {
  r.unfinalizedDrafts_ = r.drafts_.length;
  const d = r.drafts_[0].draft_;
  if (c !== void 0 && c !== d) {
    (d[mt].modified_ && (Rr(r), $t(4)), Xt(c) && (c = Hv(r, c)));
    const { patchPlugin_: v } = r;
    v && v.generateReplacementPatches_(d[mt].base_, c, r);
  } else c = Hv(r, d);
  return (
    Wp(r, c, !0),
    Rr(r),
    r.patches_ && r.patchListener_(r.patches_, r.inversePatches_),
    c !== Fv ? c : void 0
  );
}
function Hv(c, r) {
  if (zc(r)) return r;
  const d = r[mt];
  if (!d) return xc(r, c.handledSet_, c);
  if (!Cc(d, c)) return r;
  if (!d.modified_) return d.base_;
  if (!d.finalized_) {
    const { callbacks_: f } = d;
    if (f) for (; f.length > 0; ) f.pop()(c);
    ty(d, c);
  }
  return d.copy_;
}
function Wp(c, r, d = !1) {
  !c.parent_ && c.immer_.autoFreeze_ && c.canAutoFreeze_ && Xr(r, d);
}
function Pv(c) {
  ((c.finalized_ = !0), c.scope_.unfinalizedDrafts_--);
}
var Cc = (c, r) => c.scope_ === r,
  Ip = [];
function ey(c, r, d, f) {
  const v = Cl(c),
    h = c.type_;
  if (f !== void 0 && Cr(v, f, h) === r) {
    Sc(v, f, d, h);
    return;
  }
  if (!c.draftLocations_) {
    const O = (c.draftLocations_ = new Map());
    _c(v, (E, M) => {
      if (Dl(M)) {
        const z = O.get(M) || [];
        (z.push(E), O.set(M, z));
      }
    });
  }
  const j = c.draftLocations_.get(r) ?? Ip;
  for (const O of j) Sc(v, O, d, h);
}
function Pp(c, r, d) {
  c.callbacks_.push(function (v) {
    const h = r;
    if (!h || !Cc(h, v)) return;
    v.mapSetPlugin_?.fixSetContents(h);
    const j = Vr(h);
    (ey(c, h.draft_ ?? h, j, d), ty(h, v));
  });
}
function ty(c, r) {
  if (
    c.modified_ &&
    !c.finalized_ &&
    (c.type_ === 3 ||
      (c.type_ === 1 && c.allIndicesReassigned_) ||
      (c.assigned_?.size ?? 0) > 0)
  ) {
    const { patchPlugin_: f } = r;
    if (f) {
      const v = f.getPath(c);
      v && f.generatePatches_(c, v, r);
    }
    Pv(c);
  }
}
function eb(c, r, d) {
  const { scope_: f } = c;
  if (Dl(d)) {
    const v = d[mt];
    Cc(v, f) &&
      v.callbacks_.push(function () {
        mc(c);
        const j = Vr(v);
        ey(c, d, j, r);
      });
  } else
    Xt(d) &&
      c.callbacks_.push(function () {
        const h = Cl(c);
        c.type_ === 3
          ? h.has(d) && xc(d, f.handledSet_, f)
          : Cr(h, r, c.type_) === d &&
            f.drafts_.length > 1 &&
            (c.assigned_.get(r) ?? !1) === !0 &&
            c.copy_ &&
            xc(Cr(c.copy_, r, c.type_), f.handledSet_, f);
      });
}
function xc(c, r, d) {
  if (
    (!d.immer_.autoFreeze_ && d.unfinalizedDrafts_ < 1) ||
    Dl(c) ||
    r.has(c) ||
    !Xt(c) ||
    zc(c)
  )
    return c;
  r.add(c);
  const f = zn(c),
    v = f === 3 ? new Set(c) : c;
  return (
    f === 3 && c.clear(),
    _c(v, (h, j) => {
      if (Dl(j)) {
        const O = j[mt];
        if (Cc(O, d)) {
          const E = Vr(O);
          (Sc(c, h, E, f), Pv(O));
        } else f === 3 && c.add(j);
      } else (Xt(j) && xc(j, r, d), f === 3 && c.add(j));
    }),
    c
  );
}
function tb(c, r) {
  const d = Oc(c),
    f = {
      type_: d ? 1 : 0,
      scope_: r ? r.scope_ : Iv(),
      modified_: !1,
      finalized_: !1,
      assigned_: void 0,
      parent_: r,
      base_: c,
      draft_: null,
      copy_: null,
      revoke_: null,
      isManual_: !1,
      callbacks_: void 0,
    };
  let v = f,
    h = jc;
  d && ((v = [f]), (h = zu));
  const { revoke: j, proxy: O } = Proxy.revocable(v, h);
  return ((f.draft_ = O), (f.revoke_ = j), [O, f]);
}
var jc = {
    get(c, r) {
      if (r === mt) return c;
      let d = c.scope_.arrayMethodsPlugin_;
      const f = c.type_ === 1 && typeof r == "string";
      if (f && d?.isArrayOperationMethod(r))
        return d.createMethodInterceptor(c, r);
      const v = Cl(c);
      if (!jr(v, r, c.type_)) return ab(c, v, r);
      const h = v[r];
      if (
        c.finalized_ ||
        !Xt(h) ||
        (f &&
          c.operationMethod &&
          d?.isMutatingArrayMethod(c.operationMethod) &&
          Jp(r))
      )
        return h;
      if (h === Tr(c.base_, r) || lb(c, r, h)) {
        mc(c);
        const j = c.type_ === 1 ? +r : r,
          O = Hr(c.scope_, h, c, j);
        return (c.copy_[j] = O);
      }
      return h;
    },
    has(c, r) {
      return r in Cl(c);
    },
    ownKeys(c) {
      return Reflect.ownKeys(Cl(c));
    },
    set(c, r, d) {
      const f = ly(Cl(c), r);
      if (f?.set) return (f.set.call(c.draft_, d), !0);
      if (!c.modified_) {
        const v = Tr(Cl(c), r),
          h = v?.[mt];
        if (h && h.base_ === d)
          return ((c.copy_[r] = d), c.assigned_.delete(r), !0);
        if (Kp(d, v) && (d !== void 0 || jr(c.base_, r, c.type_))) return !0;
        (mc(c), wr(c));
      }
      return (
        (c.copy_[r] === d && (d !== void 0 || jr(c.copy_, r, c.type_))) ||
          (Number.isNaN(d) && Number.isNaN(c.copy_[r])) ||
          ((c.copy_[r] = d), c.assigned_.set(r, !0), eb(c, r, d)),
        !0
      );
    },
    deleteProperty(c, r) {
      return (
        mc(c),
        Tr(c.base_, r) !== void 0 || r in c.base_
          ? (c.assigned_.set(r, !1), wr(c))
          : c.assigned_.delete(r),
        c.copy_ && delete c.copy_[r],
        !0
      );
    },
    getOwnPropertyDescriptor(c, r) {
      const d = Cl(c),
        f = Reflect.getOwnPropertyDescriptor(d, r);
      return (
        f && {
          [hc]: !0,
          [zr]: c.type_ !== 1 || r !== "length",
          [bc]: f[bc],
          [Ou]: d[r],
        }
      );
    },
    defineProperty() {
      $t(11);
    },
    getPrototypeOf(c) {
      return An(c.base_);
    },
    setPrototypeOf() {
      $t(12);
    },
  },
  zu = {};
for (let c in jc) {
  let r = jc[c];
  zu[c] = function () {
    const d = arguments;
    return ((d[0] = d[0][0]), r.apply(this, d));
  };
}
zu.deleteProperty = function (c, r) {
  return zu.set.call(this, c, r, void 0);
};
zu.set = function (c, r, d) {
  return jc.set.call(this, c[0], r, d, c[0]);
};
function Tr(c, r) {
  const d = c[mt];
  return (d ? Cl(d) : c)[r];
}
function lb(c, r, d) {
  return c.type_ !== 1 || !c.allIndicesReassigned_ || !Xt(d) || d[mt]
    ? !1
    : c.baseRefs_.has(d);
}
function ab(c, r, d) {
  const f = ly(r, d);
  return f ? (Ou in f ? f[Ou] : f.get?.call(c.draft_)) : void 0;
}
function ly(c, r) {
  if (!(r in c)) return;
  let d = An(c);
  for (; d; ) {
    const f = Object.getOwnPropertyDescriptor(d, r);
    if (f) return f;
    d = An(d);
  }
}
function wr(c) {
  c.modified_ || ((c.modified_ = !0), c.parent_ && wr(c.parent_));
}
function mc(c) {
  c.copy_ ||
    ((c.assigned_ = new Map()),
    (c.copy_ = Dr(c.base_, c.scope_.immer_.useStrictShallowCopy_)));
}
var nb = class {
  constructor(c) {
    ((this.autoFreeze_ = !0),
      (this.useStrictShallowCopy_ = !1),
      (this.useStrictIteration_ = !1),
      (this.produce = (d, f, v) => {
        if (Tn(d) && !Tn(f)) {
          const j = f;
          f = d;
          const O = this;
          return function (M = j, ...z) {
            return O.produce(M, (g) => f.call(this, g, ...z));
          };
        }
        (Tn(f) || $t(6), v !== void 0 && !Tn(v) && $t(7));
        let h;
        if (Xt(d)) {
          const j = Uv(this),
            O = Hr(j, d, void 0);
          let E = !0;
          try {
            ((h = f(O)), (E = !1));
          } finally {
            E ? Rr(j) : Ur(j);
          }
          return (Rv(j, v), wv(h, j));
        } else if (!d || !Gr(d)) {
          if (
            ((h = f(d)),
            h === void 0 && (h = d),
            h === Fv && (h = void 0),
            this.autoFreeze_ && Xr(h, !0),
            v)
          ) {
            const j = [],
              O = [];
            (Ma(Mr).generateReplacementPatches_(d, h, {
              patches_: j,
              inversePatches_: O,
            }),
              v(j, O));
          }
          return h;
        } else $t(1, d);
      }),
      (this.produceWithPatches = (d, f) => {
        if (Tn(d))
          return (O, ...E) => this.produceWithPatches(O, (M) => d(M, ...E));
        let v, h;
        return [
          this.produce(d, f, (O, E) => {
            ((v = O), (h = E));
          }),
          v,
          h,
        ];
      }),
      Er(c?.autoFreeze) && this.setAutoFreeze(c.autoFreeze));
    const r = c?.useStrictShallowCopy;
    ((Er(r) || r === "class_only") && this.setUseStrictShallowCopy(r),
      Er(c?.useStrictIteration) &&
        this.setUseStrictIteration(c.useStrictIteration));
  }
  createDraft(c) {
    (Xt(c) || $t(8), Dl(c) && (c = ub(c)));
    const r = Uv(this),
      d = Hr(r, c, void 0);
    return ((d[mt].isManual_ = !0), Ur(r), d);
  }
  finishDraft(c, r) {
    const d = c && c[mt];
    (!d || !d.isManual_) && $t(9);
    const { scope_: f } = d;
    return (Rv(f, r), wv(void 0, f));
  }
  setAutoFreeze(c) {
    this.autoFreeze_ = c;
  }
  setUseStrictShallowCopy(c) {
    this.useStrictShallowCopy_ = c;
  }
  setUseStrictIteration(c) {
    this.useStrictIteration_ = c;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(c, r) {
    let d;
    for (d = r.length - 1; d >= 0; d--) {
      const v = r[d];
      if (v.path.length === 0 && v.op === "replace") {
        c = v.value;
        break;
      }
    }
    d > -1 && (r = r.slice(d + 1));
    const f = Ma(Mr).applyPatches_;
    return Dl(c) ? f(c, r) : this.produce(c, (v) => f(v, r));
  }
};
function Hr(c, r, d, f) {
  const [v, h] = Ac(r)
    ? Ma(Nc).proxyMap_(r, d)
    : Cu(r)
      ? Ma(Nc).proxySet_(r, d)
      : tb(r, d);
  return (
    (d?.scope_ ?? Iv()).drafts_.push(h),
    (h.callbacks_ = d?.callbacks_ ?? []),
    (h.key_ = f),
    d && f !== void 0
      ? Pp(d, h, f)
      : h.callbacks_.push(function (E) {
          E.mapSetPlugin_?.fixSetContents(h);
          const { patchPlugin_: M } = E;
          h.modified_ && M && M.generatePatches_(h, [], E);
        }),
    v
  );
}
function ub(c) {
  return (Dl(c) || $t(10, c), ay(c));
}
function ay(c) {
  if (!Xt(c) || zc(c)) return c;
  const r = c[mt];
  let d,
    f = !0;
  if (r) {
    if (!r.modified_) return r.base_;
    ((r.finalized_ = !0),
      (d = Dr(c, r.scope_.immer_.useStrictShallowCopy_)),
      (f = r.scope_.immer_.shouldUseStrictIteration()));
  } else d = Dr(c, !0);
  const v = d;
  return (
    Cu(d) && (d = new Set()),
    _c(
      v,
      (h, j) => {
        Sc(d, h, ay(j));
      },
      f,
    ),
    r && (r.finalized_ = !1),
    d
  );
}
var ib = globalThis.Iterator;
ib?.from;
var cb = new nb(),
  ny = cb.produce;
function uy(c) {
  return ({ dispatch: d, getState: f }) =>
    (v) =>
    (h) =>
      typeof h == "function" ? h(d, f, c) : v(h);
}
var sb = uy(),
  fb = uy;
const rb =
  typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    : function () {
        if (arguments.length !== 0)
          return typeof arguments[0] == "object"
            ? gc
            : gc.apply(null, arguments);
      };
function Bv(c, r) {
  function d(...f) {
    if (r) {
      let v = r(...f);
      if (!v) throw new Error(hl(0));
      return {
        type: c,
        payload: v.payload,
        ...("meta" in v && { meta: v.meta }),
        ...("error" in v && { error: v.error }),
      };
    }
    return { type: c, payload: f[0] };
  }
  return (
    (d.toString = () => `${c}`),
    (d.type = c),
    (d.match = (f) => f != null && f.type === c && Qp(f)),
    d
  );
}
var iy = class _u extends Array {
  constructor(...r) {
    (super(...r), Object.setPrototypeOf(this, _u.prototype));
  }
  static get [Symbol.species]() {
    return _u;
  }
  concat(...r) {
    return super.concat.apply(this, r);
  }
  prepend(...r) {
    return r.length === 1 && Array.isArray(r[0])
      ? new _u(...r[0].concat(this))
      : new _u(...r.concat(this));
  }
};
function qv(c) {
  return Xt(c) ? ny(c, () => {}) : c;
}
function sc(c, r, d) {
  return c.has(r) ? c.get(r) : c.set(r, d(r)).get(r);
}
function ob(c) {
  return typeof c == "boolean";
}
const db = () =>
    function (r) {
      const {
        thunk: d = !0,
        immutableCheck: f = !0,
        serializableCheck: v = !0,
        actionCreatorCheck: h = !0,
      } = r ?? {};
      let j = new iy();
      return (d && (ob(d) ? j.push(sb) : j.push(fb(d.extraArgument))), j);
    },
  hb = "RTK_autoBatch",
  Yv = (c) => (r) => {
    setTimeout(r, c);
  },
  mb = (c, r, d) => (f) => {
    let v = !1,
      h,
      j;
    const O = () => {
      v || ((v = !0), r?.(h), clearTimeout(j), f());
    };
    ((h = c(O)), (j = setTimeout(O, d)));
  },
  vb =
    (c = { type: "raf" }) =>
    (r) =>
    (...d) => {
      const f = r(...d);
      let v = !0,
        h = !1,
        j = !1;
      const O = new Set(),
        E =
          c.type === "tick"
            ? queueMicrotask
            : c.type === "raf"
              ? typeof window < "u" && window.requestAnimationFrame
                ? mb(
                    window.requestAnimationFrame,
                    window.cancelAnimationFrame,
                    100,
                  )
                : Yv(10)
              : c.type === "callback"
                ? c.queueNotification
                : Yv(c.timeout),
        M = () => {
          ((j = !1), h && ((h = !1), O.forEach((z) => z())));
        };
      return Object.assign({}, f, {
        subscribe(z) {
          const g = () => v && z(),
            U = f.subscribe(g);
          return (
            O.add(z),
            () => {
              (U(), O.delete(z));
            }
          );
        },
        dispatch(z) {
          try {
            return (
              (v = !z?.meta?.[hb]),
              (h = !v),
              h && (j || ((j = !0), E(M))),
              f.dispatch(z)
            );
          } finally {
            v = !0;
          }
        },
      });
    },
  yb = (c) =>
    function (d) {
      const { autoBatch: f = !0 } = d ?? {};
      let v = new iy(c);
      return (f && v.push(vb(typeof f == "object" ? f : void 0)), v);
    };
function gb(c) {
  const r = db(),
    {
      reducer: d = void 0,
      middleware: f,
      devTools: v = !0,
      preloadedState: h = void 0,
      enhancers: j = void 0,
    } = c || {};
  let O;
  if (typeof d == "function") O = d;
  else if (Lr(d)) O = Vp(d);
  else throw new Error(hl(1));
  let E;
  typeof f == "function" ? (E = f(r)) : (E = r());
  let M = gc;
  v && (M = rb({ trace: !1, ...(typeof v == "object" && v) }));
  const z = Xp(...E),
    g = yb(z);
  let U = typeof j == "function" ? j(g) : g();
  const G = M(...U);
  return kv(O, h, G);
}
function cy(c) {
  const r = {},
    d = [];
  let f;
  const v = {
    addCase(h, j) {
      const O = typeof h == "string" ? h : h.type;
      if (!O) throw new Error(hl(28));
      if (O in r) throw new Error(hl(29));
      return ((r[O] = j), v);
    },
    addAsyncThunk(h, j) {
      return (
        j.pending && (r[h.pending.type] = j.pending),
        j.rejected && (r[h.rejected.type] = j.rejected),
        j.fulfilled && (r[h.fulfilled.type] = j.fulfilled),
        j.settled && d.push({ matcher: h.settled, reducer: j.settled }),
        v
      );
    },
    addMatcher(h, j) {
      return (d.push({ matcher: h, reducer: j }), v);
    },
    addDefaultCase(h) {
      return ((f = h), v);
    },
  };
  return (c(v), [r, d, f]);
}
function pb(c) {
  return typeof c == "function";
}
function bb(c, r) {
  let [d, f, v] = cy(r),
    h;
  if (pb(c)) h = () => qv(c());
  else {
    const E = qv(c);
    h = () => E;
  }
  function j(E, M, z) {
    if (Dl(E)) {
      const g = M(E, z);
      return g === void 0 ? E : g;
    } else {
      if (Xt(E)) return ny(E, (g) => M(g, z));
      {
        const g = M(E, z);
        if (g === void 0) {
          if (E === null) return E;
          throw new Error(hl(9));
        }
        return g;
      }
    }
  }
  function O(E = h(), M) {
    const z = d[M.type];
    let g;
    for (const { matcher: U, reducer: G } of f) U(M) && G && (g ??= []).push(G);
    if (!z && !g) return v ? j(E, v, M) : E;
    if ((z && (E = j(E, z, M)), g)) for (const U of g) E = j(E, U, M);
    return E;
  }
  return ((O.getInitialState = h), O);
}
const Sb = Symbol.for("rtk-slice-createasyncthunk");
function Nb(c, r) {
  return `${c}/${r}`;
}
function xb({ creators: c } = {}) {
  const r = c?.asyncThunk?.[Sb];
  return function (f) {
    const { name: v, reducerPath: h = v } = f;
    if (!v) throw new Error(hl(11));
    const j =
        (typeof f.reducers == "function" ? f.reducers(Tb()) : f.reducers) || {},
      O = Object.keys(j),
      E = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: [],
      },
      M = {
        addCase(Q, q) {
          const H = typeof Q == "string" ? Q : Q.type;
          if (!H) throw new Error(hl(12));
          if (H in E.sliceCaseReducersByType) throw new Error(hl(13));
          return ((E.sliceCaseReducersByType[H] = q), M);
        },
        addMatcher(Q, q) {
          return (E.sliceMatchers.push({ matcher: Q, reducer: q }), M);
        },
        exposeAction(Q, q) {
          return ((E.actionCreators[Q] = q), M);
        },
        exposeCaseReducer(Q, q) {
          return ((E.sliceCaseReducersByName[Q] = q), M);
        },
      };
    O.forEach((Q) => {
      const q = j[Q],
        H = {
          reducerName: Q,
          type: Nb(v, Q),
          createNotation: typeof f.reducers == "function",
        };
      Ob(q) ? zb(H, q, M, r) : _b(H, q, M);
    });
    function z() {
      const [Q = {}, q = [], H = void 0] =
          typeof f.extraReducers == "function"
            ? cy(f.extraReducers)
            : [f.extraReducers],
        D = { ...Q, ...E.sliceCaseReducersByType };
      return bb(f.initialState, (L) => {
        for (let k in D) L.addCase(k, D[k]);
        for (let k of E.sliceMatchers) L.addMatcher(k.matcher, k.reducer);
        for (let k of q) L.addMatcher(k.matcher, k.reducer);
        H && L.addDefaultCase(H);
      });
    }
    const g = (Q) => Q,
      U = new Map(),
      G = new WeakMap();
    let V;
    function W(Q, q) {
      return (V || (V = z()), V(Q, q));
    }
    function w() {
      return (V || (V = z()), V.getInitialState());
    }
    function J(Q, q = !1) {
      function H(L) {
        let k = L[Q];
        return (typeof k > "u" && q && (k = sc(G, H, w)), k);
      }
      function D(L = g) {
        return sc(
          sc(U, q, () => new WeakMap()),
          L,
          () => {
            const k = {};
            for (const [Ce, ue] of Object.entries(f.selectors ?? {}))
              k[Ce] = jb(ue, L, () => sc(G, L, w), q);
            return k;
          },
        );
      }
      return {
        reducerPath: Q,
        getSelectors: D,
        get selectors() {
          return D(H);
        },
        selectSlice: H,
      };
    }
    const K = {
      name: v,
      reducer: W,
      actions: E.actionCreators,
      caseReducers: E.sliceCaseReducersByName,
      getInitialState: w,
      ...J(h),
      injectInto(Q, { reducerPath: q, ...H } = {}) {
        const D = q ?? h;
        return (
          Q.inject({ reducerPath: D, reducer: W }, H),
          { ...K, ...J(D, !0) }
        );
      },
    };
    return K;
  };
}
function jb(c, r, d, f) {
  function v(h, ...j) {
    let O = r(h);
    return (typeof O > "u" && f && (O = d()), c(O, ...j));
  }
  return ((v.unwrapped = c), v);
}
const Eb = xb();
function Tb() {
  function c(r, d) {
    return { _reducerDefinitionType: "asyncThunk", payloadCreator: r, ...d };
  }
  return (
    (c.withTypes = () => c),
    {
      reducer(r) {
        return Object.assign(
          {
            [r.name](...d) {
              return r(...d);
            },
          }[r.name],
          { _reducerDefinitionType: "reducer" },
        );
      },
      preparedReducer(r, d) {
        return {
          _reducerDefinitionType: "reducerWithPrepare",
          prepare: r,
          reducer: d,
        };
      },
      asyncThunk: c,
    }
  );
}
function _b({ type: c, reducerName: r, createNotation: d }, f, v) {
  let h, j;
  if ("reducer" in f) {
    if (d && !Ab(f)) throw new Error(hl(17));
    ((h = f.reducer), (j = f.prepare));
  } else h = f;
  v.addCase(c, h)
    .exposeCaseReducer(r, h)
    .exposeAction(r, j ? Bv(c, j) : Bv(c));
}
function Ob(c) {
  return c._reducerDefinitionType === "asyncThunk";
}
function Ab(c) {
  return c._reducerDefinitionType === "reducerWithPrepare";
}
function zb({ type: c, reducerName: r }, d, f, v) {
  if (!v) throw new Error(hl(18));
  const {
      payloadCreator: h,
      fulfilled: j,
      pending: O,
      rejected: E,
      settled: M,
      options: z,
    } = d,
    g = v(c, h, z);
  (f.exposeAction(r, g),
    j && f.addCase(g.fulfilled, j),
    O && f.addCase(g.pending, O),
    E && f.addCase(g.rejected, E),
    M && f.addMatcher(g.settled, M),
    f.exposeCaseReducer(r, {
      fulfilled: j || fc,
      pending: O || fc,
      rejected: E || fc,
      settled: M || fc,
    }));
}
function fc() {}
function hl(c) {
  return `Minified Redux Toolkit error #${c}; visit https://redux-toolkit.js.org/Errors?code=${c} for the full message or use the non-minified dev environment for full errors. `;
}
function Cb() {
  try {
    const c = JSON.parse(
      localStorage.getItem("datenexa-admin-profile") || "null",
    );
    return c?.role === "admin" ? vc(c) : null;
  } catch {
    return null;
  }
}
function vc(c) {
  try {
    const r = JSON.parse(
      localStorage.getItem("datenexa-admin-preferences") || "null",
    );
    return r?.email === c?.email ? { ...c, ...r } : c;
  } catch {
    return c;
  }
}
const sy = Eb({
    name: "auth",
    initialState: { user: Cb(), status: "checking" },
    reducers: {
      setChecking(c) {
        c.status = "checking";
      },
      setAdmin(c, r) {
        ((c.user = r.payload), (c.status = "ready"));
      },
      updateAdminProfile(c, r) {
        c.user && (c.user = { ...c.user, ...r.payload });
      },
      clearAdmin(c) {
        ((c.user = null), (c.status = "ready"));
      },
    },
  }),
  {
    setChecking: Db,
    setAdmin: _r,
    updateAdminProfile: Mb,
    clearAdmin: Or,
  } = sy.actions,
  Rb = sy.reducer,
  Lv = "http://localhost:5001".replace(/\/$/, "");
async function Ue(c, r = {}) {
  let d;
  try {
    d = await fetch(`${Lv}${c}`, {
      ...r,
      credentials: "include",
      headers: { "Content-Type": "application/json", ...r.headers },
    });
  } catch {
    throw new Error(
      `Could not connect to the DateNexa backend at ${Lv}. Start the backend and check its .env settings.`,
    );
  }
  const f = await d.json().catch(() => ({}));
  if (!d.ok || f.success === !1)
    throw new Error(f.message || "Request failed. Please try again.");
  return f;
}
function Ie(c) {
  return c?.message || "Something went wrong. Please try again.";
}
const ca = (c) =>
    `৳${Number(c || 0).toLocaleString("en-BD", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`,
  Gv = (c) =>
    c
      ? new Date(c).toLocaleString("en-BD", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      : "—",
  fy = (c = "") =>
    c
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (r) => r.toUpperCase());
function Ub({ section: c = "payments" }) {
  const [r, d] = Y.useState(null),
    [f, v] = Y.useState([]),
    [h, j] = Y.useState([]),
    [O, E] = Y.useState(null),
    [M, z] = Y.useState(c),
    [g, U] = Y.useState(""),
    [G, V] = Y.useState(1),
    [W, w] = Y.useState({ page: 1, pages: 1, total: 0, pageSize: 10 }),
    [J, K] = Y.useState({
      commissionPercent: 10,
      providerFeePercent: 0,
      taxPercent: 0,
    }),
    [Q, q] = Y.useState(""),
    [H, D] = Y.useState(""),
    [L, k] = Y.useState(!1),
    [Ce, ue] = Y.useState(""),
    [de, fe] = Y.useState(""),
    [Be, Wt] = Y.useState(0);
  (Y.useEffect(() => {
    (z(c), V(1));
  }, [c]),
    Y.useEffect(() => {
      let R = !0;
      (k(!0), ue(""));
      const le =
          M === "refunds"
            ? "&status=REFUND_PENDING,REFUNDED"
            : M === "disputes"
              ? "&status=DISPUTED"
              : "",
        Ve = [
          Ue("/api/admin/payments/overview"),
          Ue(`/api/admin/payments?page=${G}&q=${encodeURIComponent(g)}${le}`),
          Ue(`/api/admin/withdrawals?page=${G}`),
          Ue("/api/admin/commission-settings"),
        ];
      return (
        Promise.all(Ve)
          .then(([Pe, Rt, p, B]) => {
            R &&
              (d(Pe.summary),
              v(Rt.payments || []),
              j(p.withdrawals || []),
              w(M === "withdrawals" ? p.pagination : Rt.pagination),
              K(B.settings || J),
              E(
                (P) =>
                  (Rt.payments || []).find((ee) => ee.id === P?.id) ||
                  (Rt.payments || [])[0] ||
                  null,
              ));
          })
          .catch((Pe) => {
            R && ue(Ie(Pe));
          })
          .finally(() => {
            R && k(!1);
          }),
        () => {
          R = !1;
        }
      );
    }, [G, g, M, Be]));
  async function qe(R) {
    if (O) {
      if ((ue(""), fe(""), ["verify", "hold"].includes(R) && !Q.trim())) {
        ue(
          R === "verify"
            ? "Enter the provider transaction ID or verification reference."
            : "Enter the provider custody confirmation reference.",
        );
        return;
      }
      if (
        !(
          R === "hold" &&
          !window.confirm(
            "Only continue if the payment provider confirms these funds are held.",
          )
        ) &&
        !(
          R === "verify" &&
          !window.confirm(
            "Have you checked this transaction with the payment provider?",
          )
        )
      ) {
        k(!0);
        try {
          const le = await Ue(`/api/admin/payments/${O.id}/action`, {
            method: "PATCH",
            headers: { "Idempotency-Key": crypto.randomUUID() },
            body: JSON.stringify({
              action: R,
              evidenceReference: Q.trim(),
              note: H.trim(),
              providerCustodyConfirmed: R === "hold",
            }),
          });
          (fe(
            R === "verify"
              ? "Provider check recorded. Payment is verified; funds have not been held."
              : `Payment marked ${fy(le.payment.status)}.`,
          ),
            q(""),
            D(""),
            Wt((Ve) => Ve + 1));
        } catch (le) {
          ue(Ie(le));
        } finally {
          k(!1);
        }
      }
    }
  }
  async function Z(R, le) {
    (ue(""), fe(""));
    const Ve = Q.trim();
    if (
      !(
        le === "mark_paid" &&
        (!Ve ||
          !window.confirm(
            "Confirm the bKash, Nagad, or bank transfer was actually sent.",
          ))
      )
    ) {
      k(!0);
      try {
        (await Ue(`/api/admin/withdrawals/${R.id}/action`, {
          method: "PATCH",
          headers: { "Idempotency-Key": crypto.randomUUID() },
          body: JSON.stringify({
            action: le,
            payoutReference: Ve,
            confirmManualTransfer: le === "mark_paid",
            note: H.trim(),
          }),
        }),
          fe(
            le === "mark_paid"
              ? "Manual payout and reference recorded."
              : `Withdrawal ${le === "approve" ? "approved" : "rejected"}.`,
          ),
          q(""),
          D(""),
          Wt((Pe) => Pe + 1));
      } catch (Pe) {
        ue(Ie(Pe));
      } finally {
        k(!1);
      }
    }
  }
  async function ae(R) {
    const le = R.destinationDetails || {},
      Ve = [
        R.method,
        le.bankName,
        le.accountName,
        le.accountNumber || R.destinationMasked,
        le.branch,
        le.routingNumber,
      ]
        .filter(Boolean)
        .join(" · ");
    try {
      (await navigator.clipboard.writeText(Ve),
        fe("Partner payout destination copied."));
    } catch {
      ue(
        "Could not copy automatically. Open the partner destination and copy it manually.",
      );
    }
  }
  const ie =
    {
      payments: "Payment Management",
      withdrawals: "Withdrawals",
      refunds: "Refund Requests",
      disputes: "Disputes",
      reports: "Payment Reports",
    }[M] || "Payment Management";
  return i.jsxs("div", {
    className: "payment-page",
    children: [
      i.jsxs("header", {
        className: "payment-title-row",
        children: [
          i.jsxs("div", {
            children: [
              i.jsx("span", {
                className: "eyebrow",
                children: "DATENEXA FINANCE",
              }),
              i.jsx("h1", { children: ie }),
              i.jsx("p", {
                children:
                  "Review recorded transactions and audited manual actions.",
              }),
            ],
          }),
          i.jsxs("span", {
            className: "integration-pill",
            children: [i.jsx("i", {}), " Booking custody disabled"],
          }),
        ],
      }),
      Ce &&
        i.jsx("div", {
          className: "form-message error",
          role: "alert",
          children: Ce,
        }),
      de &&
        i.jsx("div", {
          className: "form-message success",
          role: "status",
          children: de,
        }),
      i.jsxs("div", {
        className: "payment-stat-grid",
        children: [
          i.jsx(rc, {
            icon: "▣",
            label: "Pending verification",
            value: r?.pendingVerification ?? "—",
            tone: "purple",
          }),
          i.jsx(rc, {
            icon: "↗",
            label: "Pending wallet top-ups",
            value: r?.pendingTopUps ?? "—",
            tone: "amber",
          }),
          i.jsx(rc, {
            icon: "৳",
            label: "Client wallet available",
            value: ca((r?.walletAvailablePaisa || 0) / 100),
            tone: "green",
          }),
          i.jsx(rc, {
            icon: "⬟",
            label: "Legacy payment records marked held",
            value: ca(r?.paymentHeld),
            tone: "amber",
          }),
        ],
      }),
      i.jsxs("div", {
        className: "payment-main-grid",
        children: [
          i.jsxs("section", {
            className: "panel finance-table-panel",
            children: [
              i.jsxs("div", {
                className: "finance-panel-head",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("h2", {
                        children:
                          M === "withdrawals"
                            ? "Withdrawal requests"
                            : M === "disputes"
                              ? "Disputed payments"
                              : M === "refunds"
                                ? "Refund requests"
                                : "Recent transactions",
                      }),
                      i.jsxs("p", {
                        children: [
                          W.total || 0,
                          " saved records · newest first",
                        ],
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "finance-search",
                    children: [
                      i.jsx("span", { children: "⌕" }),
                      i.jsx("input", {
                        value: g,
                        placeholder: "Search transaction or booking",
                        onChange: (R) => {
                          (U(R.target.value), V(1));
                        },
                      }),
                    ],
                  }),
                ],
              }),
              i.jsx("div", {
                className: "finance-tabs",
                children: [
                  ["payments", "Payments"],
                  ["withdrawals", "Withdrawals"],
                  ["refunds", "Refunds"],
                  ["disputes", "Disputes"],
                  ["reports", "Reports"],
                ].map(([R, le]) =>
                  i.jsx(
                    "button",
                    {
                      className: M === R ? "active" : "",
                      onClick: () => {
                        (z(R), V(1));
                      },
                      children: le,
                    },
                    R,
                  ),
                ),
              }),
              i.jsx("div", {
                className: "table-wrap",
                children: i.jsxs("table", {
                  children: [
                    i.jsx("thead", {
                      children: i.jsx("tr", {
                        children:
                          M === "withdrawals"
                            ? i.jsxs(i.Fragment, {
                                children: [
                                  i.jsx("th", { children: "PARTNER" }),
                                  i.jsx("th", { children: "DESTINATION" }),
                                  i.jsx("th", { children: "AMOUNT" }),
                                  i.jsx("th", { children: "STATUS" }),
                                  i.jsx("th", { children: "REQUESTED" }),
                                  i.jsx("th", { children: "ACTION" }),
                                ],
                              })
                            : i.jsxs(i.Fragment, {
                                children: [
                                  i.jsx("th", { children: "REFERENCE" }),
                                  i.jsx("th", { children: "MEMBER" }),
                                  i.jsx("th", { children: "TYPE" }),
                                  i.jsx("th", { children: "AMOUNT" }),
                                  i.jsx("th", { children: "STATUS" }),
                                  i.jsx("th", { children: "DATE" }),
                                  i.jsx("th", { children: "ACTION" }),
                                ],
                              }),
                      }),
                    }),
                    i.jsxs("tbody", {
                      children: [
                        M === "withdrawals"
                          ? h.map((R) =>
                              i.jsxs(
                                "tr",
                                {
                                  children: [
                                    i.jsx("td", {
                                      children: i.jsxs("div", {
                                        className: "finance-member",
                                        children: [
                                          R.partner?.avatar
                                            ? i.jsx("img", {
                                                src: R.partner.avatar,
                                                alt: "",
                                              })
                                            : i.jsx("span", {
                                                children:
                                                  R.partner?.name?.[0] || "P",
                                              }),
                                          R.partner?.name || "Partner",
                                        ],
                                      }),
                                    }),
                                    i.jsxs("td", {
                                      children: [
                                        i.jsxs("div", {
                                          children: [
                                            R.method,
                                            " · ",
                                            R.destinationMasked,
                                          ],
                                        }),
                                        R.destinationDetails &&
                                          i.jsxs(i.Fragment, {
                                            children: [
                                              i.jsxs("small", {
                                                children: [
                                                  R.destinationDetails
                                                    .bankName ||
                                                    R.destinationDetails
                                                      .accountName ||
                                                    "",
                                                  " ",
                                                  R.destinationDetails
                                                    .accountNumber || "",
                                                ],
                                              }),
                                              i.jsx("button", {
                                                className: "view-payment",
                                                onClick: () => ae(R),
                                                children: "Copy destination",
                                              }),
                                            ],
                                          }),
                                      ],
                                    }),
                                    i.jsx("td", { children: ca(R.amount) }),
                                    i.jsx("td", {
                                      children: i.jsx(Vv, { value: R.status }),
                                    }),
                                    i.jsx("td", { children: Gv(R.createdAt) }),
                                    i.jsxs("td", {
                                      className: "finance-actions",
                                      children: [
                                        R.status === "PENDING" &&
                                          i.jsxs(i.Fragment, {
                                            children: [
                                              i.jsx("button", {
                                                className: "approve",
                                                onClick: () => Z(R, "approve"),
                                                disabled: L,
                                                children: "Approve",
                                              }),
                                              i.jsx("button", {
                                                className: "reject",
                                                onClick: () => Z(R, "reject"),
                                                disabled: L,
                                                children: "Reject",
                                              }),
                                            ],
                                          }),
                                        R.status === "APPROVED" &&
                                          i.jsx("button", {
                                            onClick: () => Z(R, "mark_paid"),
                                            disabled: L,
                                            children: "Record payout",
                                          }),
                                      ],
                                    }),
                                  ],
                                },
                                R.id,
                              ),
                            )
                          : f.map((R) =>
                              i.jsxs(
                                "tr",
                                {
                                  className: O?.id === R.id ? "selected" : "",
                                  onClick: () => E(R),
                                  children: [
                                    i.jsx("td", {
                                      children:
                                        R.providerTransactionId ||
                                        R.bookingReference,
                                    }),
                                    i.jsx("td", {
                                      children: i.jsxs("div", {
                                        className: "finance-member",
                                        children: [
                                          R.payer?.avatar
                                            ? i.jsx("img", {
                                                src: R.payer.avatar,
                                                alt: "",
                                              })
                                            : i.jsx("span", {
                                                children:
                                                  R.payer?.name?.[0] || "M",
                                              }),
                                          R.payer?.name || "Member",
                                        ],
                                      }),
                                    }),
                                    i.jsx("td", { children: R.method }),
                                    i.jsx("td", { children: ca(R.amount) }),
                                    i.jsx("td", {
                                      children: i.jsx(Vv, { value: R.status }),
                                    }),
                                    i.jsx("td", { children: Gv(R.createdAt) }),
                                    i.jsx("td", {
                                      children: i.jsx("button", {
                                        className: "view-payment",
                                        onClick: (le) => {
                                          (le.stopPropagation(), E(R));
                                        },
                                        children: "View",
                                      }),
                                    }),
                                  ],
                                },
                                R.id,
                              ),
                            ),
                        !L &&
                          !Ce &&
                          (M === "withdrawals" ? h.length : f.length) === 0 &&
                          i.jsx("tr", {
                            children: i.jsxs("td", {
                              colSpan: "7",
                              className: "finance-empty",
                              children: [
                                i.jsx("span", { children: "▣" }),
                                i.jsxs("strong", {
                                  children: [
                                    "No saved ",
                                    M === "withdrawals"
                                      ? "withdrawal requests"
                                      : "payment records",
                                    " yet",
                                  ],
                                }),
                                i.jsx("small", {
                                  children:
                                    "This view uses database records. No sample transactions are being shown.",
                                }),
                              ],
                            }),
                          }),
                        L &&
                          i.jsx("tr", {
                            children: i.jsx("td", {
                              colSpan: "7",
                              className: "finance-loading",
                              children: "Loading finance records…",
                            }),
                          }),
                      ],
                    }),
                  ],
                }),
              }),
              i.jsxs("div", {
                className: "finance-pagination",
                children: [
                  i.jsx("span", {
                    children: W.total
                      ? `${(G - 1) * W.pageSize + 1}–${Math.min(G * W.pageSize, W.total)} of ${W.total}`
                      : "0 records",
                  }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("button", {
                        disabled: G <= 1 || L,
                        onClick: () => V((R) => Math.max(1, R - 1)),
                        children: "Previous",
                      }),
                      i.jsxs("span", {
                        children: ["Page ", W.page, " / ", W.pages],
                      }),
                      i.jsx("button", {
                        disabled: G >= W.pages || L,
                        onClick: () => V((R) => Math.min(W.pages, R + 1)),
                        children: "Next",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          i.jsxs("aside", {
            className: "panel verify-panel",
            children: [
              i.jsxs("div", {
                className: "verify-panel-head",
                children: [
                  i.jsx("span", { children: "⬡" }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("h2", {
                        children:
                          M === "withdrawals"
                            ? "Manual payout"
                            : "Review payment",
                      }),
                      i.jsx("p", {
                        children: "All changes are recorded in admin activity.",
                      }),
                    ],
                  }),
                ],
              }),
              M === "withdrawals"
                ? i.jsxs("div", {
                    className: "verify-panel-body",
                    children: [
                      i.jsx("p", {
                        className: "finance-hint",
                        children:
                          "Approve reserves the partner’s available wallet balance. Then send the payout manually to the destination shown in the table and use “Record payout” with the real transfer reference. Rejecting returns the reserved amount to their available balance.",
                      }),
                      i.jsxs("label", {
                        className: "finance-label",
                        children: [
                          "Payout transfer reference",
                          i.jsx("input", {
                            value: Q,
                            onChange: (R) => q(R.target.value),
                            placeholder: "Enter actual payout reference",
                          }),
                        ],
                      }),
                      i.jsxs("label", {
                        className: "finance-label",
                        children: [
                          "Admin note",
                          i.jsx("textarea", {
                            value: H,
                            onChange: (R) => D(R.target.value),
                            placeholder: "Optional note",
                            rows: "2",
                          }),
                        ],
                      }),
                      h
                        .filter((R) => R.status === "APPROVED")
                        .slice(0, 3)
                        .map((R) =>
                          i.jsxs(
                            "div",
                            {
                              className: "withdrawal-short",
                              children: [
                                i.jsxs("span", {
                                  children: [
                                    R.partner?.name,
                                    " · ",
                                    ca(R.amount),
                                  ],
                                }),
                                i.jsx("button", {
                                  onClick: () => Z(R, "mark_paid"),
                                  disabled: L,
                                  children: "Record paid",
                                }),
                              ],
                            },
                            R.id,
                          ),
                        ),
                    ],
                  })
                : O
                  ? i.jsxs("div", {
                      className: "verify-panel-body",
                      children: [
                        i.jsxs("div", {
                          className: "verify-detail",
                          children: [
                            i.jsx("span", {
                              children: "Transaction reference",
                            }),
                            i.jsx("strong", {
                              children:
                                O.providerTransactionId || "Not provided",
                            }),
                            i.jsx("span", { children: "Booking reference" }),
                            i.jsx("strong", { children: O.bookingReference }),
                            i.jsx("span", { children: "Amount" }),
                            i.jsx("strong", { children: ca(O.amount) }),
                            i.jsx("span", { children: "Payment method" }),
                            i.jsx("strong", { children: O.method }),
                          ],
                        }),
                        O.proofUrl &&
                          i.jsx("a", {
                            className: "proof-link",
                            href: O.proofUrl,
                            target: "_blank",
                            rel: "noreferrer",
                            children: "Open uploaded payment proof ↗",
                          }),
                        i.jsxs("label", {
                          className: "finance-label",
                          children: [
                            "Provider check / custody reference",
                            i.jsx("input", {
                              value: Q,
                              onChange: (R) => q(R.target.value),
                              placeholder: "Required for verify or hold",
                            }),
                          ],
                        }),
                        i.jsxs("label", {
                          className: "finance-label",
                          children: [
                            "Admin review note",
                            i.jsx("textarea", {
                              value: H,
                              onChange: (R) => D(R.target.value),
                              placeholder: "Optional audit note",
                              rows: "2",
                            }),
                          ],
                        }),
                        i.jsxs("div", {
                          className: "finance-action-stack",
                          children: [
                            O.status === "PENDING_VERIFICATION" &&
                              i.jsxs(i.Fragment, {
                                children: [
                                  i.jsx("button", {
                                    className: "approve",
                                    disabled: L,
                                    onClick: () => qe("verify"),
                                    children: "✓ Verify provider payment",
                                  }),
                                  i.jsx("button", {
                                    className: "reject",
                                    disabled: L,
                                    onClick: () => qe("reject"),
                                    children: "× Reject payment",
                                  }),
                                ],
                              }),
                            O.status === "VERIFIED" &&
                              i.jsx("button", {
                                className: "hold",
                                disabled: !0,
                                title:
                                  "No approved provider adapter is configured",
                                children: "Provider hold disabled",
                              }),
                            ["HELD", "RELEASE_PENDING"].includes(O.status) &&
                              i.jsx("button", {
                                className: "dispute",
                                disabled: L,
                                onClick: () => qe("dispute"),
                                children: "Flag dispute",
                              }),
                            i.jsx("small", {
                              children:
                                "Verification records an external provider check. A database status does not hold, move, or release money.",
                            }),
                          ],
                        }),
                      ],
                    })
                  : i.jsx("div", {
                      className: "verify-panel-body",
                      children: i.jsx("p", {
                        className: "finance-hint",
                        children:
                          "Choose a saved payment record to inspect it. Provider integration is pending, so the dashboard will not claim a live payment or escrow.",
                      }),
                    }),
            ],
          }),
        ],
      }),
      i.jsxs("div", {
        className: "payment-lower-grid",
        children: [
          i.jsxs("section", {
            className: "panel workflow-panel",
            children: [
              i.jsxs("div", {
                className: "finance-panel-head",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("h2", { children: "Payment workflow" }),
                      i.jsx("p", {
                        children: "Provider-confirmed stages only",
                      }),
                    ],
                  }),
                  i.jsx("span", {
                    className: "pending-chip",
                    children: "Integration pending",
                  }),
                ],
              }),
              i.jsx("div", {
                className: "workflow-steps",
                children: [
                  "Client booking",
                  "Provider payment",
                  "Admin verify",
                  "Provider hold",
                  "Service complete",
                  "Both confirm",
                  "Provider settlement",
                  "Manual payout",
                ].map((R, le) =>
                  i.jsxs(
                    "div",
                    {
                      className: "workflow-step",
                      children: [
                        i.jsx("i", { children: le + 1 }),
                        i.jsx("span", { children: R }),
                      ],
                    },
                    R,
                  ),
                ),
              }),
              i.jsx("p", {
                className: "workflow-footnote",
                children:
                  "Partner discovery and booking requests are available. Payment, custody, and settlement remain disabled until an approved marketplace provider is integrated.",
              }),
            ],
          }),
          i.jsxs("section", {
            className: "panel earnings-panel",
            children: [
              i.jsx("div", {
                className: "finance-panel-head",
                children: i.jsxs("div", {
                  children: [
                    i.jsx("h2", { children: "Partner earnings" }),
                    i.jsx("p", {
                      children: "Calculated from saved payment records",
                    }),
                  ],
                }),
              }),
              i.jsx("strong", {
                className: "earnings-total",
                children: ca(r?.totalEarnings),
              }),
              i.jsxs("div", {
                className: "earning-line",
                children: [
                  i.jsx("span", { children: "Platform commission" }),
                  i.jsx("b", { children: ca(r?.platformCommission) }),
                ],
              }),
              i.jsxs("div", {
                className: "earning-line",
                children: [
                  i.jsx("span", { children: "Awaiting withdrawal requests" }),
                  i.jsx("b", { children: r?.withdrawalsPending ?? 0 }),
                ],
              }),
            ],
          }),
          i.jsxs("section", {
            className: "panel commission-panel",
            children: [
              i.jsx("div", {
                className: "finance-panel-head",
                children: i.jsxs("div", {
                  children: [
                    i.jsx("h2", { children: "Commission rules" }),
                    i.jsx("p", { children: "Fixed business model" }),
                  ],
                }),
              }),
              i.jsxs("div", {
                className: "earning-line",
                children: [
                  i.jsx("span", { children: "DateNexa commission" }),
                  i.jsx("b", { children: "10%" }),
                ],
              }),
              i.jsxs("div", {
                className: "earning-line",
                children: [
                  i.jsx("span", { children: "Partner share" }),
                  i.jsx("b", { children: "90%" }),
                ],
              }),
              i.jsx("p", {
                className: "finance-hint",
                children:
                  "For a ৳2,000 booking: ৳200 commission and ৳1,800 partner earnings. Values are fixed by the DateNexa model.",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function rc({ icon: c, label: r, value: d, tone: f }) {
  return i.jsxs("article", {
    className: `payment-stat-card ${f}`,
    children: [
      i.jsx("span", { className: "stat-symbol", children: c }),
      i.jsxs("div", {
        children: [
          i.jsx("span", { children: r }),
          i.jsx("strong", { children: d }),
        ],
      }),
    ],
  });
}
function Vv({ value: c }) {
  return i.jsx("span", {
    className: `payment-status status-${String(c || "").toLowerCase()}`,
    children: fy(c),
  });
}
function wb() {
  const [c, r] = Y.useState([]),
    [d, f] = Y.useState({}),
    [v, h] = Y.useState(!1),
    [j, O] = Y.useState(""),
    [E, M] = Y.useState(""),
    [z, g] = Y.useState(0);
  Y.useEffect(() => {
    let G = !0;
    return (
      Ue("/api/admin/partners/applications")
        .then((V) => {
          G && r(V.applications || []);
        })
        .catch((V) => {
          G && O(Ie(V));
        }),
      () => {
        G = !1;
      }
    );
  }, [z]);
  async function U(G, V) {
    const W = (d[G.id] || "").trim();
    if (!W) {
      O("Enter a reason for each partner decision.");
      return;
    }
    (h(!0), O(""), M(""));
    try {
      (await Ue(`/api/admin/partners/${G.id}/review`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({ action: V, reason: W }),
      }),
        M(`Partner application ${V}d.`),
        g((w) => w + 1));
    } catch (w) {
      O(Ie(w));
    } finally {
      h(!1);
    }
  }
  return i.jsxs("section", {
    className: "panel",
    style: { padding: 24 },
    children: [
      i.jsx("div", {
        className: "finance-panel-head",
        children: i.jsxs("div", {
          children: [
            i.jsx("h2", { children: "Partner applications" }),
            i.jsx("p", {
              children: "Review each application and record a decision reason.",
            }),
          ],
        }),
      }),
      j &&
        i.jsx("div", {
          className: "form-message error",
          role: "alert",
          children: j,
        }),
      E &&
        i.jsx("div", {
          className: "form-message success",
          role: "status",
          children: E,
        }),
      c.length === 0
        ? i.jsx("p", {
            className: "finance-empty",
            children: "No partner applications are awaiting review.",
          })
        : i.jsx("div", {
            className: "table-wrap",
            children: i.jsxs("table", {
              children: [
                i.jsx("thead", {
                  children: i.jsxs("tr", {
                    children: [
                      i.jsx("th", { children: "APPLICANT" }),
                      i.jsx("th", { children: "PROFILE" }),
                      i.jsx("th", { children: "SERVICES" }),
                      i.jsx("th", { children: "REVIEW REASON" }),
                      i.jsx("th", { children: "DECISION" }),
                    ],
                  }),
                }),
                i.jsx("tbody", {
                  children: c.map((G) =>
                    i.jsxs(
                      "tr",
                      {
                        children: [
                          i.jsxs("td", {
                            children: [
                              i.jsx("strong", { children: G.name }),
                              i.jsx("br", {}),
                              i.jsxs("small", { children: ["@", G.username] }),
                            ],
                          }),
                          i.jsx("td", { children: G.bio || "No bio supplied" }),
                          i.jsx("td", {
                            children: G.services.length
                              ? G.services
                                  .map(
                                    (V) =>
                                      `${V.name} · ৳${(V.pricePaisa / 100).toLocaleString("en-BD")}`,
                                  )
                                  .join(", ")
                              : "No services supplied",
                          }),
                          i.jsx("td", {
                            children: i.jsx("textarea", {
                              "aria-label": `Review reason for ${G.name}`,
                              maxLength: 1e3,
                              value: d[G.id] || "",
                              onChange: (V) =>
                                f({ ...d, [G.id]: V.target.value }),
                            }),
                          }),
                          i.jsx("td", {
                            children: i.jsxs("div", {
                              className: "finance-actions",
                              children: [
                                i.jsx("button", {
                                  className: "approve",
                                  disabled: v,
                                  onClick: () => U(G, "approve"),
                                  children: "Approve",
                                }),
                                i.jsx("button", {
                                  className: "reject",
                                  disabled: v,
                                  onClick: () => U(G, "reject"),
                                  children: "Reject",
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      G.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
    ],
  });
}
const oc = (c) =>
  `৳${(Number(c || 0) / 100).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function Hb() {
  const [c, r] = Y.useState([]),
    [d, f] = Y.useState(!1),
    [v, h] = Y.useState(""),
    [j, O] = Y.useState(""),
    [E, M] = Y.useState(0),
    [z, g] = Y.useState(null),
    [U, G] = Y.useState(null),
    [V, W] = Y.useState({
      amount: "",
      reference: "",
      reason: "",
      confirmed: !1,
    }),
    [w, J] = Y.useState("");
  Y.useEffect(() => {
    let D = !0;
    return (
      Ue("/api/admin/topups?status=pending")
        .then((L) => {
          D && r(L.topUps || []);
        })
        .catch((L) => {
          D && h(Ie(L));
        }),
      () => {
        D = !1;
      }
    );
  }, [E]);
  function K(D, L) {
    (W({
      amount: (D.amountPaisa / 100).toFixed(2),
      reference: D.transactionReference || "",
      reason: "",
      confirmed: !1,
    }),
      G({ item: D, action: L }),
      h(""));
  }
  async function Q(D) {
    D.preventDefault();
    const { item: L, action: k } = U || {};
    if (!L) return;
    const Ce =
        k === "approve"
          ? "Admin checked the receiving account and confirmed the actual transfer amount."
          : V.reason.trim(),
      ue = V.reference.trim(),
      de = Number(V.amount),
      fe = Math.round(de * 100);
    if (
      k === "approve" &&
      (!V.confirmed ||
        !Number.isFinite(de) ||
        de < 1 ||
        de > 1e6 ||
        fe !== de * 100 ||
        !ue)
    ) {
      h(
        "Confirm the payment was received, enter the actual amount, and check the transaction reference.",
      );
      return;
    }
    if (k === "reject" && !Ce) {
      h("Enter a reason for rejecting this request.");
      return;
    }
    (f(!0), h(""), O(""));
    try {
      (await Ue(`/api/admin/topups/${L.id}/review`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          action: k,
          evidenceReference: ue,
          reason: Ce,
          verifiedExternally: k === "approve",
          verifiedAmountPaisa: fe,
        }),
      }),
        O(
          k === "approve"
            ? `${oc(fe)} received and credited to the client wallet.`
            : "Top-up request rejected.",
        ),
        G(null),
        M((Be) => Be + 1));
    } catch (Be) {
      h(Ie(Be));
    } finally {
      f(!1);
    }
  }
  async function q(D, L) {
    if (D)
      try {
        (await navigator.clipboard.writeText(String(D)),
          J(L),
          window.setTimeout(() => J(""), 1600));
      } catch {
        h(
          "Could not copy automatically. Select the text in the details popup and copy it.",
        );
      }
  }
  const H = (D) =>
    [
      ["Client", D.client?.name || D.client?.username || "Client"],
      ["Amount (BDT)", oc(D.amountPaisa)],
      ["Payment method", D.method],
      ["Sender number / account", D.senderNumber],
      ["Transaction ID / reference", D.transactionReference],
      ["Booking", D.bookingReference || "Wallet top-up"],
      [
        "Submitted",
        D.createdAt ? new Date(D.createdAt).toLocaleString("en-BD") : "—",
      ],
    ].filter(([, L]) => L);
  return i.jsxs("section", {
    className: "panel",
    style: { padding: 24 },
    children: [
      i.jsx("div", {
        className: "finance-panel-head",
        children: i.jsxs("div", {
          children: [
            i.jsx("h2", { children: "Manual wallet top-ups" }),
            i.jsx("p", {
              children:
                "Open a request to review and copy the client’s transfer details. Verify the actual amount you received before crediting.",
            }),
          ],
        }),
      }),
      v &&
        i.jsx("div", {
          className: "form-message error",
          role: "alert",
          children: v,
        }),
      j &&
        i.jsx("div", {
          className: "form-message success",
          role: "status",
          children: j,
        }),
      c.length === 0
        ? i.jsx("p", {
            className: "finance-empty",
            children: "No top-up requests are pending review.",
          })
        : i.jsx("div", {
            className: "table-wrap",
            children: i.jsxs("table", {
              children: [
                i.jsx("thead", {
                  children: i.jsxs("tr", {
                    children: [
                      i.jsx("th", { children: "CLIENT" }),
                      i.jsx("th", { children: "TYPE" }),
                      i.jsx("th", { children: "REQUESTED AMOUNT" }),
                      i.jsx("th", { children: "METHOD / REFERENCE" }),
                      i.jsx("th", { children: "PROOF" }),
                      i.jsx("th", { children: "DECISION" }),
                    ],
                  }),
                }),
                i.jsx("tbody", {
                  children: c.map((D) =>
                    i.jsxs(
                      "tr",
                      {
                        children: [
                          i.jsx("td", {
                            children: i.jsx("button", {
                              type: "button",
                              className: "link-button",
                              onClick: () => g(D),
                              children:
                                D.client?.name ||
                                D.client?.username ||
                                "Client",
                            }),
                          }),
                          i.jsx("td", {
                            children: i.jsx("button", {
                              type: "button",
                              className: "link-button",
                              onClick: () => g(D),
                              children: i.jsx("strong", {
                                children: D.bookingReference || "Wallet top-up",
                              }),
                            }),
                          }),
                          i.jsx("td", {
                            children: i.jsx("button", {
                              type: "button",
                              className: "link-button",
                              onClick: () => g(D),
                              children: oc(D.amountPaisa),
                            }),
                          }),
                          i.jsx("td", {
                            children: i.jsxs("button", {
                              type: "button",
                              className: "link-button",
                              onClick: () => g(D),
                              children: [
                                D.method,
                                i.jsx("br", {}),
                                i.jsxs("small", {
                                  children: [
                                    D.transactionReference,
                                    D.senderNumber
                                      ? ` · ${D.senderNumber}`
                                      : "",
                                  ],
                                }),
                                i.jsx("br", {}),
                                i.jsx("small", {
                                  children: "View & copy details",
                                }),
                              ],
                            }),
                          }),
                          i.jsx("td", {
                            children: D.proofUrl
                              ? i.jsx("a", {
                                  href: D.proofUrl,
                                  target: "_blank",
                                  rel: "noreferrer",
                                  children: "Open proof ↗",
                                })
                              : i.jsx("span", { children: "Not provided" }),
                          }),
                          i.jsx("td", {
                            children: i.jsxs("div", {
                              className: "finance-actions",
                              children: [
                                i.jsx("button", {
                                  className: "approve",
                                  disabled: d,
                                  onClick: () => K(D, "approve"),
                                  children: "Verify & credit",
                                }),
                                i.jsx("button", {
                                  className: "reject",
                                  disabled: d,
                                  onClick: () => K(D, "reject"),
                                  children: "Reject",
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      D.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
      z &&
        i.jsx("div", {
          className: "modal-backdrop",
          onMouseDown: (D) => {
            D.target === D.currentTarget && g(null);
          },
          children: i.jsxs("section", {
            className: "modal-card",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "topup-details-title",
            children: [
              i.jsxs("header", {
                className: "modal-header",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("p", {
                        className: "eyebrow",
                        children: "Manual wallet top-up",
                      }),
                      i.jsx("h2", {
                        id: "topup-details-title",
                        children: "Transfer details",
                      }),
                    ],
                  }),
                  i.jsx("button", {
                    type: "button",
                    className: "icon-button",
                    "aria-label": "Close details",
                    onClick: () => g(null),
                    children: "×",
                  }),
                ],
              }),
              i.jsx("div", {
                className: "detail-list",
                children: H(z).map(([D, L]) =>
                  i.jsxs(
                    "div",
                    {
                      className: "detail-row",
                      children: [
                        i.jsxs("div", {
                          children: [
                            i.jsx("span", { children: D }),
                            i.jsx("strong", { children: L }),
                          ],
                        }),
                        i.jsx("button", {
                          type: "button",
                          className: "secondary-button",
                          onClick: () => q(L, D),
                          children: w === D ? "Copied" : "Copy",
                        }),
                      ],
                    },
                    D,
                  ),
                ),
              }),
              i.jsx("button", {
                type: "button",
                className: "primary-button",
                onClick: () =>
                  q(
                    H(z).map(([D, L]) => `${D}: ${L}`).join(`
`),
                    "all",
                  ),
                children:
                  w === "all" ? "Copied all details" : "Copy all details",
              }),
            ],
          }),
        }),
      U &&
        i.jsx("div", {
          className: "modal-backdrop",
          onMouseDown: (D) => {
            D.target === D.currentTarget && !d && G(null);
          },
          children: i.jsxs("section", {
            className: "modal-card",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "review-topup-title",
            children: [
              i.jsxs("header", {
                className: "modal-header",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("p", {
                        className: "eyebrow",
                        children:
                          U.action === "approve"
                            ? "Manual verification"
                            : "Request review",
                      }),
                      i.jsx("h2", {
                        id: "review-topup-title",
                        children:
                          U.action === "approve"
                            ? "Enter amount received"
                            : "Reject top-up",
                      }),
                    ],
                  }),
                  i.jsx("button", {
                    type: "button",
                    className: "icon-button",
                    "aria-label": "Close review",
                    onClick: () => G(null),
                    children: "×",
                  }),
                ],
              }),
              U.action === "approve" &&
                i.jsxs(i.Fragment, {
                  children: [
                    i.jsxs("p", {
                      className: "finance-hint",
                      children: [
                        "Client requested ",
                        oc(U.item.amountPaisa),
                        ". Enter the exact amount that arrived in your receiving account; only this amount will be credited.",
                      ],
                    }),
                    i.jsxs("label", {
                      className: "settings-field",
                      children: [
                        "Actual amount received (BDT)",
                        i.jsx("input", {
                          type: "number",
                          min: "1",
                          max: "1000000",
                          step: "0.01",
                          value: V.amount,
                          onChange: (D) => W({ ...V, amount: D.target.value }),
                        }),
                      ],
                    }),
                    i.jsxs("label", {
                      className: "settings-field",
                      children: [
                        "Transaction / verification reference",
                        i.jsx("input", {
                          value: V.reference,
                          maxLength: 160,
                          onChange: (D) =>
                            W({ ...V, reference: D.target.value }),
                        }),
                      ],
                    }),
                    i.jsxs("label", {
                      className: "confirm-row",
                      children: [
                        i.jsx("input", {
                          type: "checkbox",
                          checked: V.confirmed,
                          onChange: (D) =>
                            W({ ...V, confirmed: D.target.checked }),
                        }),
                        i.jsx("span", {
                          children:
                            "I checked the receiving account and confirmed this amount was received.",
                        }),
                      ],
                    }),
                  ],
                }),
              U.action === "reject" &&
                i.jsxs("label", {
                  className: "settings-field",
                  children: [
                    "Reason for rejection",
                    i.jsx("textarea", {
                      value: V.reason,
                      maxLength: 1e3,
                      onChange: (D) => W({ ...V, reason: D.target.value }),
                    }),
                  ],
                }),
              v &&
                i.jsx("div", {
                  className: "form-message error",
                  role: "alert",
                  children: v,
                }),
              i.jsxs("form", {
                onSubmit: Q,
                className: "review-actions",
                children: [
                  i.jsx("button", {
                    type: "button",
                    className: "secondary-button",
                    disabled: d,
                    onClick: () => G(null),
                    children: "Cancel",
                  }),
                  i.jsx("button", {
                    type: "submit",
                    className: U.action === "approve" ? "approve" : "reject",
                    disabled: d || (U.action === "approve" && !V.confirmed),
                    children: d
                      ? "Saving…"
                      : U.action === "approve"
                        ? "Confirm & credit actual amount"
                        : "Confirm rejection",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function _n(c) {
  (window.history.pushState({}, "", c),
    window.dispatchEvent(new PopStateEvent("popstate")));
}
function Bb() {
  const [c, r] = Y.useState(window.location.pathname);
  return (
    Y.useEffect(() => {
      const d = () => r(window.location.pathname);
      return (
        window.addEventListener("popstate", d),
        () => window.removeEventListener("popstate", d)
      );
    }, []),
    c
  );
}
function dl({ to: c, children: r, className: d = "" }) {
  return i.jsx("a", {
    className: d,
    href: c,
    onClick: (f) => {
      (f.preventDefault(), _n(c));
    },
    children: r,
  });
}
function qb() {
  const c = Jv(),
    { user: r, status: d } = qp((h) => h.auth),
    f = Bb();
  (Y.useEffect(() => {
    let h = !0;
    return (
      c(Db()),
      Ue("/api/admin/auth/me")
        .then((j) => {
          h && j.success ? c(_r(vc(j.user))) : h && c(Or());
        })
        .catch(() => {
          h && c(Or());
        }),
      () => {
        h = !1;
      }
    );
  }, [c]),
    Y.useEffect(() => {
      (d !== "checking" &&
        f.startsWith("/dashboard") &&
        (!r || r.role !== "admin") &&
        _n("/login"),
        d !== "checking" &&
          r?.role === "admin" &&
          ["/login", "/register", "/"].includes(f) &&
          _n("/dashboard"));
    }, [f, d, r]));
  const v = async () => {
    try {
      await Ue("/api/auth/logout", { method: "POST" });
    } catch {}
    (c(Or()), _n("/login"));
  };
  return f.startsWith("/dashboard")
    ? d === "checking" || !r || r.role !== "admin"
      ? i.jsx(Xv, {})
      : i.jsx(Yb, { path: f, user: r, onSignOut: v })
    : d === "checking" ||
        (r?.role === "admin" && ["/login", "/register", "/"].includes(f))
      ? i.jsx(Xv, {})
      : f === "/register"
        ? i.jsx(dc, {
            title: "Create your admin account",
            subtitle: "Private setup for the DateNexa administrator.",
            onSubmit: async (h) => {
              const j = await Ue("/api/admin/auth/register", {
                method: "POST",
                body: JSON.stringify(h),
              });
              (c(_r(vc(j.user))), _n("/dashboard"));
            },
            fields: ["name", "email", "password", "setupKey"],
            submitLabel: "Create admin account",
            footer: i.jsxs("p", {
              children: [
                "Already set up? ",
                i.jsx(dl, { to: "/login", children: "Sign in" }),
              ],
            }),
          })
        : f === "/forgot-password"
          ? i.jsx(dc, {
              title: "Reset your password",
              subtitle: "We will email you a secure, one time reset link.",
              onSubmit: async (h) =>
                (
                  await Ue("/api/admin/auth/forgot-password", {
                    method: "POST",
                    body: JSON.stringify(h),
                  })
                ).message,
              fields: ["email"],
              submitLabel: "Send reset link",
              footer: i.jsx("p", {
                children: i.jsx(dl, {
                  to: "/login",
                  children: "Back to sign in",
                }),
              }),
            })
          : f === "/reset-password"
            ? i.jsx(dc, {
                title: "Choose a new password",
                subtitle:
                  "Reset links expire after a short time and can only be used once.",
                onSubmit: async (h) => {
                  const j =
                      new URLSearchParams(window.location.hash.slice(1)).get(
                        "token",
                      ) || "",
                    O = await Ue("/api/auth/reset-password", {
                      method: "POST",
                      body: JSON.stringify({
                        ...h,
                        token: j,
                        confirmPassword: h.confirmPassword,
                      }),
                    });
                  return (
                    window.history.replaceState({}, "", "/login"),
                    O.message
                  );
                },
                fields: ["password", "confirmPassword"],
                submitLabel: "Update password",
                footer: i.jsx("p", {
                  children: i.jsx(dl, {
                    to: "/login",
                    children: "Back to sign in",
                  }),
                }),
              })
            : i.jsx(dc, {
                title: "Welcome back",
                subtitle: "Sign in to manage your DateNexa website.",
                onSubmit: async (h) => {
                  const j = await Ue("/api/admin/auth/login", {
                    method: "POST",
                    body: JSON.stringify(h),
                  });
                  (c(_r(vc(j.user))), _n("/dashboard"));
                },
                fields: ["email", "password"],
                submitLabel: "Sign in to dashboard",
                footer: i.jsxs("div", {
                  className: "auth-links",
                  children: [
                    i.jsx(dl, {
                      to: "/forgot-password",
                      children: "Forgot password?",
                    }),
                    i.jsxs("span", {
                      children: [
                        "First time? ",
                        i.jsx(dl, {
                          to: "/register",
                          children: "Set up admin",
                        }),
                      ],
                    }),
                  ],
                }),
              });
}
function Xv() {
  return i.jsxs("div", {
    className: "loading-screen",
    children: [
      i.jsx("span", { className: "spinner" }),
      "Checking administrator access",
    ],
  });
}
function dc({
  title: c,
  subtitle: r,
  fields: d,
  submitLabel: f,
  onSubmit: v,
  footer: h,
}) {
  const [j, O] = Y.useState({}),
    [E, M] = Y.useState({}),
    [z, g] = Y.useState(""),
    [U, G] = Y.useState(""),
    [V, W] = Y.useState(!1),
    w = {
      name: "Full name",
      email: "Admin email",
      password: "Password",
      confirmPassword: "Confirm password",
      setupKey: "Admin setup key",
    },
    J = async (K) => {
      (K.preventDefault(), g(""), G(""), W(!0));
      try {
        const Q = await v(j);
        Q && G(Q);
      } catch (Q) {
        g(Ie(Q));
      } finally {
        W(!1);
      }
    };
  return i.jsxs("main", {
    className: "auth-screen",
    children: [
      i.jsxs("section", {
        className: "auth-art",
        children: [
          i.jsxs("div", {
            className: "brand brand-light",
            children: [
              i.jsx("span", { className: "brand-mark", children: "D" }),
              i.jsxs("span", {
                children: [
                  "DateNexa",
                  i.jsx("span", { className: "brand-dot", children: "." }),
                ],
              }),
            ],
          }),
          i.jsxs("div", {
            className: "art-copy",
            children: [
              i.jsx("span", {
                className: "eyebrow",
                children: "ADMIN CONTROL CENTER",
              }),
              i.jsxs("h1", {
                children: [
                  "Your platform,",
                  i.jsx("br", {}),
                  i.jsx("em", { children: "in good hands." }),
                ],
              }),
              i.jsx("p", {
                children:
                  "One secure place to manage your DateNexa community and website.",
              }),
            ],
          }),
          i.jsx("div", { className: "art-orbit orbit-one" }),
          i.jsx("div", { className: "art-orbit orbit-two" }),
          i.jsxs("div", {
            className: "art-foot",
            children: [
              "PRIVATE ADMIN ACCESS ",
              i.jsx("span", { children: "•" }),
              " DATENEXA",
            ],
          }),
        ],
      }),
      i.jsx("section", {
        className: "auth-panel",
        children: i.jsxs("div", {
          className: "auth-card",
          children: [
            i.jsxs("div", {
              className: "mobile-brand brand",
              children: [
                i.jsx("span", { className: "brand-mark", children: "D" }),
                i.jsxs("span", {
                  children: [
                    "DateNexa",
                    i.jsx("span", { className: "brand-dot", children: "." }),
                  ],
                }),
              ],
            }),
            i.jsx("span", { className: "eyebrow", children: "ADMIN PORTAL" }),
            i.jsx("h2", { children: c }),
            i.jsx("p", { className: "auth-subtitle", children: r }),
            i.jsxs("form", {
              onSubmit: J,
              className: "auth-form",
              children: [
                d.map((K) => {
                  const Q =
                    K.toLowerCase().includes("password") || K === "setupKey";
                  return i.jsxs(
                    "label",
                    {
                      children: [
                        w[K],
                        i.jsxs("div", {
                          className: Q ? "secret-input-wrap" : void 0,
                          children: [
                            i.jsx("input", {
                              required: !0,
                              type: Q
                                ? E[K]
                                  ? "text"
                                  : "password"
                                : K === "email"
                                  ? "email"
                                  : "text",
                              autoComplete:
                                K === "password"
                                  ? "current-password"
                                  : K === "confirmPassword"
                                    ? "new-password"
                                    : K === "setupKey"
                                      ? "off"
                                      : K === "email"
                                        ? "email"
                                        : "name",
                              minLength: K === "password" ? 10 : void 0,
                              value: j[K] || "",
                              onChange: (q) => O({ ...j, [K]: q.target.value }),
                              placeholder:
                                K === "setupKey"
                                  ? "Enter the key supplied by your server admin"
                                  : `Enter your ${w[K].toLowerCase()}`,
                            }),
                            Q &&
                              i.jsx("button", {
                                type: "button",
                                className: "password-toggle",
                                "aria-label": E[K]
                                  ? `Hide ${w[K].toLowerCase()}`
                                  : `Show ${w[K].toLowerCase()}`,
                                title: E[K] ? "Hide" : "Show",
                                onClick: () => M({ ...E, [K]: !E[K] }),
                                children: i.jsx(Zb, { hidden: !!E[K] }),
                              }),
                          ],
                        }),
                      ],
                    },
                    K,
                  );
                }),
                z &&
                  i.jsx("div", {
                    className: "form-message error",
                    role: "alert",
                    children: z,
                  }),
                U &&
                  i.jsx("div", {
                    className: "form-message success",
                    role: "status",
                    children: U,
                  }),
                i.jsxs("button", {
                  className: "primary-button",
                  disabled: V,
                  children: [
                    V ? "Please wait…" : f,
                    i.jsx("span", { children: "↗" }),
                  ],
                }),
              ],
            }),
            i.jsx("div", { className: "auth-footer", children: h }),
            i.jsxs("p", {
              className: "secure-note",
              children: [
                i.jsx("span", { children: "◈" }),
                " Protected with secure server sessions",
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const Ar = [
  { path: "/dashboard", label: "Overview", icon: "◫" },
  { path: "/dashboard/users", label: "Members", icon: "♙" },
  { path: "/dashboard/partners", label: "Partner applications", icon: "♡" },
  { path: "/dashboard/topups", label: "Wallet top-ups", icon: "৳" },
  { path: "/dashboard/payments", label: "Payments", icon: "▣" },
  { path: "/dashboard/withdrawals", label: "Withdrawals", icon: "↗" },
  { path: "/dashboard/refunds", label: "Refunds", icon: "↶" },
  { path: "/dashboard/disputes", label: "Disputes", icon: "◉" },
  { path: "/dashboard/reports", label: "Reports", icon: "▥" },
  { path: "/dashboard/attention", label: "Attention", icon: "✦" },
  { path: "/dashboard/settings", label: "Website settings", icon: "⚙" },
];
function Yb({ path: c, user: r, onSignOut: d }) {
  const f = Ar.find((h) => h.path === c) || Ar[0],
    v = r.displayName || r.name || "Admin";
  return i.jsxs("div", {
    className: "dashboard-shell",
    children: [
      i.jsxs("aside", {
        className: "sidebar",
        children: [
          i.jsxs(dl, {
            to: "/dashboard",
            className: "brand",
            children: [
              i.jsx("span", { className: "brand-mark", children: "D" }),
              i.jsxs("span", {
                children: [
                  "DateNexa",
                  i.jsx("span", { className: "brand-dot", children: "." }),
                ],
              }),
            ],
          }),
          i.jsx("div", { className: "side-label", children: "WORKSPACE" }),
          i.jsx("nav", {
            children: Ar.map((h) =>
              i.jsxs(
                dl,
                {
                  to: h.path,
                  className: `nav-link ${f.path === h.path ? "active" : ""}`,
                  children: [
                    i.jsx("span", { className: "nav-icon", children: h.icon }),
                    h.label,
                    f.path === h.path &&
                      i.jsx("span", { className: "nav-current" }),
                  ],
                },
                h.path,
              ),
            ),
          }),
          i.jsxs("div", {
            className: "sidebar-bottom",
            children: [
              i.jsx("div", {
                className: "side-label",
                children: "ADMINISTRATOR",
              }),
              i.jsxs("div", {
                className: "admin-chip",
                children: [
                  i.jsx(Br, { user: r }),
                  i.jsxs("div", {
                    className: "admin-meta",
                    children: [
                      i.jsx("strong", { children: v }),
                      i.jsx("span", { children: "Site administrator" }),
                    ],
                  }),
                ],
              }),
              i.jsxs("button", {
                className: "logout-button",
                onClick: d,
                children: [
                  i.jsx(Kb, {}),
                  i.jsx("span", { children: "Sign out" }),
                ],
              }),
            ],
          }),
        ],
      }),
      i.jsxs("main", {
        className: "main-area",
        children: [
          i.jsxs("header", {
            className: "topbar",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", {
                    className: "breadcrumb",
                    children: "DateNexa /",
                  }),
                  " ",
                  i.jsx("strong", { children: f.label }),
                ],
              }),
              i.jsxs("div", {
                className: "topbar-right",
                children: [
                  i.jsx("span", { className: "live-dot" }),
                  " Live admin session",
                  " ",
                  i.jsx(Br, { user: r, small: !0 }),
                ],
              }),
            ],
          }),
          i.jsx("section", {
            className: "page-content",
            children:
              c === "/dashboard/users"
                ? i.jsx(Gb, {})
                : c === "/dashboard/partners"
                  ? i.jsx(wb, {})
                  : c === "/dashboard/topups"
                    ? i.jsx(Hb, {})
                    : c === "/dashboard/settings"
                      ? i.jsx(Qb, { user: r })
                      : c === "/dashboard/attention"
                        ? i.jsx(Xb, {})
                        : c.startsWith("/dashboard/payments") ||
                            [
                              "/dashboard/withdrawals",
                              "/dashboard/refunds",
                              "/dashboard/disputes",
                              "/dashboard/reports",
                            ].includes(c)
                          ? i.jsx(Ub, { section: c.split("/").pop() })
                          : i.jsx(Lb, { user: r }),
          }),
        ],
      }),
    ],
  });
}
function Dc({ eyebrow: c, title: r, description: d }) {
  return i.jsxs("div", {
    className: "page-heading",
    children: [
      i.jsxs("div", {
        children: [
          i.jsx("span", { className: "eyebrow", children: c }),
          i.jsx("h1", { children: r }),
          i.jsx("p", { children: d }),
        ],
      }),
      i.jsx("span", { className: "date-pill", children: "◷   All time" }),
    ],
  });
}
function Lb({ user: c }) {
  const [r, d] = Y.useState(null),
    [f, v] = Y.useState("");
  return (
    Y.useEffect(() => {
      Ue("/api/admin/overview")
        .then(d)
        .catch((h) => v(Ie(h)));
    }, []),
    i.jsxs(i.Fragment, {
      children: [
        i.jsx(Dc, {
          eyebrow: "YOUR PLATFORM AT A GLANCE",
          title: `Good to see you, ${(c.displayName || c.name || "Admin").split(" ")[0]}.`,
          description:
            "Here is what is happening across your DateNexa community.",
        }),
        f && i.jsx("div", { className: "form-message error", children: f }),
        i.jsx("div", {
          className: "stat-grid",
          children: [
            {
              label: "Total members",
              value: r?.stats?.users,
              icon: "♙",
              tone: "rose",
              note: "Registered accounts",
            },
            {
              label: "Client accounts",
              value: r?.stats?.clients,
              icon: "◉",
              tone: "green",
              note: "Client dashboard access",
            },
            {
              label: "Partner accounts",
              value: r?.stats?.partners,
              icon: "♡",
              tone: "violet",
              note: "Partner account type",
            },
            {
              label: "Pending partners",
              value: r?.stats?.pendingPartners,
              icon: "◷",
              tone: "rose",
              note: "Awaiting Admin review",
            },
            {
              label: "Verified members",
              value: r?.stats?.verifiedUsers,
              icon: "✓",
              tone: "green",
              note: "Email verified",
            },
            {
              label: "Joined this month",
              value: r?.stats?.newUsers,
              icon: "↗",
              tone: "violet",
              note: "Last 30 days",
            },
          ].map((h) =>
            i.jsxs(
              "article",
              {
                className: "stat-card",
                children: [
                  i.jsxs("div", {
                    className: "stat-top",
                    children: [
                      i.jsx("span", { children: h.label }),
                      i.jsx("span", {
                        className: `stat-icon ${h.tone}`,
                        children: h.icon,
                      }),
                    ],
                  }),
                  i.jsx("strong", {
                    className: "stat-value",
                    children: r ? Number(h.value || 0).toLocaleString() : "—",
                  }),
                  i.jsx("span", { className: "stat-note", children: h.note }),
                ],
              },
              h.label,
            ),
          ),
        }),
        i.jsxs("div", {
          className: "content-grid",
          children: [
            i.jsxs("section", {
              className: "panel recent-panel",
              children: [
                i.jsxs("div", {
                  className: "panel-heading",
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx("h2", { children: "Recently joined" }),
                        i.jsx("p", {
                          children: "The latest 10 members in your community",
                        }),
                      ],
                    }),
                    i.jsxs(dl, {
                      to: "/dashboard/users",
                      className: "text-link",
                      children: [
                        "View all members ",
                        i.jsx("span", { children: "→" }),
                      ],
                    }),
                  ],
                }),
                i.jsx("div", {
                  className: "table-wrap",
                  children: i.jsxs("table", {
                    children: [
                      i.jsx("thead", {
                        children: i.jsxs("tr", {
                          children: [
                            i.jsx("th", { children: "MEMBER" }),
                            i.jsx("th", { children: "EMAIL" }),
                            i.jsx("th", { children: "STATUS" }),
                            i.jsx("th", { children: "JOINED" }),
                          ],
                        }),
                      }),
                      i.jsx("tbody", {
                        children: r?.recentUsers?.length
                          ? r.recentUsers.map((h) =>
                              i.jsxs(
                                "tr",
                                {
                                  children: [
                                    i.jsx("td", {
                                      children: i.jsxs("div", {
                                        className: "member-cell",
                                        children: [
                                          h.avatar
                                            ? i.jsx("img", {
                                                className:
                                                  "member-avatar photo",
                                                src: h.avatar,
                                                alt: "",
                                              })
                                            : i.jsx("span", {
                                                className: "member-avatar",
                                                children: h.name
                                                  .slice(0, 1)
                                                  .toUpperCase(),
                                              }),
                                          i.jsx("strong", { children: h.name }),
                                        ],
                                      }),
                                    }),
                                    i.jsx("td", { children: h.email }),
                                    i.jsx("td", {
                                      children: i.jsx("span", {
                                        className: `status-badge ${h.verified ? "verified" : "pending"}`,
                                        children: h.verified
                                          ? "Verified"
                                          : "Pending",
                                      }),
                                    }),
                                    i.jsx("td", { children: On(h.createdAt) }),
                                  ],
                                },
                                h.id,
                              ),
                            )
                          : i.jsx("tr", {
                              children: i.jsx("td", {
                                colSpan: "4",
                                className: "empty-state",
                                children: r
                                  ? "No members yet."
                                  : "Loading members…",
                              }),
                            }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            i.jsxs("section", {
              className: "panel quick-panel",
              children: [
                i.jsx("div", {
                  className: "panel-heading",
                  children: i.jsxs("div", {
                    children: [
                      i.jsx("h2", { children: "Quick access" }),
                      i.jsx("p", { children: "Common admin tasks" }),
                    ],
                  }),
                }),
                i.jsxs(dl, {
                  to: "/dashboard/users",
                  className: "quick-link",
                  children: [
                    i.jsx("span", {
                      className: "quick-icon rose",
                      children: "♙",
                    }),
                    i.jsxs("span", {
                      children: [
                        i.jsx("strong", { children: "Browse members" }),
                        i.jsx("small", {
                          children: "Search registered accounts",
                        }),
                      ],
                    }),
                    i.jsx("b", { children: "→" }),
                  ],
                }),
                i.jsxs(dl, {
                  to: "/dashboard/settings",
                  className: "quick-link",
                  children: [
                    i.jsx("span", {
                      className: "quick-icon violet",
                      children: "⚙",
                    }),
                    i.jsxs("span", {
                      children: [
                        i.jsx("strong", { children: "Website settings" }),
                        i.jsx("small", {
                          children: "Manage site notice and status",
                        }),
                      ],
                    }),
                    i.jsx("b", { children: "→" }),
                  ],
                }),
                i.jsxs("div", {
                  className: "security-callout",
                  children: [
                    i.jsx("span", { children: "✦" }),
                    i.jsxs("div", {
                      children: [
                        i.jsx("strong", {
                          children: "Your admin area is private",
                        }),
                        i.jsx("p", {
                          children:
                            "Every dashboard request is checked by the server.",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function Gb() {
  const [c, r] = Y.useState(""),
    [d, f] = Y.useState("all"),
    [v, h] = Y.useState([]),
    [j, O] = Y.useState({ all: 0, verified: 0, unverified: 0 }),
    [E, M] = Y.useState({ page: 1, pages: 1, total: 0, pageSize: 10 }),
    [z, g] = Y.useState(1),
    [U, G] = Y.useState(!0),
    [V, W] = Y.useState(""),
    [w, J] = Y.useState(null),
    [K, Q] = Y.useState(0);
  return (
    Y.useEffect(() => {
      let q = !0;
      (G(!0), W(""));
      const H = new URLSearchParams({ page: String(z) });
      return (
        c && H.set("q", c),
        d !== "all" && H.set("verification", d),
        Ue(`/api/admin/users?${H}`)
          .then((D) => {
            q && (h(D.users || []), O(D.counts || j), M(D.pagination || E));
          })
          .catch((D) => {
            q && W(Ie(D));
          })
          .finally(() => {
            q && G(!1);
          }),
        () => {
          q = !1;
        }
      );
    }, [c, d, K, z]),
    i.jsxs(i.Fragment, {
      children: [
        i.jsx(Dc, {
          eyebrow: "COMMUNITY MANAGEMENT",
          title: "Members",
          description:
            "Open a member profile to review their account details and identity documents.",
        }),
        i.jsxs("section", {
          className: "panel users-panel",
          children: [
            i.jsxs("div", {
              className: "list-toolbar",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("h2", { children: "Members" }),
                    i.jsx("p", {
                      children:
                        "Showing 10 members per page · click a row to open the full profile",
                    }),
                  ],
                }),
                i.jsxs("div", {
                  className: "search-box",
                  children: [
                    i.jsx("span", { children: "⌕" }),
                    i.jsx("input", {
                      placeholder: "Search name, username or email",
                      value: c,
                      onChange: (q) => {
                        (r(q.target.value), g(1));
                      },
                    }),
                  ],
                }),
              ],
            }),
            i.jsx("div", {
              className: "member-filter-tabs",
              role: "tablist",
              "aria-label": "Filter members by identity status",
              children: [
                { id: "unverified", label: "Unverified", count: j.unverified },
                { id: "verified", label: "Verified", count: j.verified },
                { id: "all", label: "All members", count: j.all },
              ].map((q) =>
                i.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": d === q.id,
                    className: d === q.id ? "selected" : "",
                    onClick: () => {
                      (f(q.id), g(1));
                    },
                    children: [
                      q.label,
                      i.jsx("span", {
                        children: Number(q.count || 0).toLocaleString(),
                      }),
                    ],
                  },
                  q.id,
                ),
              ),
            }),
            V && i.jsx("div", { className: "form-message error", children: V }),
            i.jsx("div", {
              className: "table-wrap",
              children: i.jsxs("table", {
                children: [
                  i.jsx("thead", {
                    children: i.jsxs("tr", {
                      children: [
                        i.jsx("th", { children: "MEMBER" }),
                        i.jsx("th", { children: "USERNAME" }),
                        i.jsx("th", { children: "EMAIL" }),
                        i.jsx("th", { children: "IDENTITY" }),
                        i.jsx("th", { children: "ACCOUNT EMAIL" }),
                        i.jsx("th", { children: "JOINED" }),
                      ],
                    }),
                  }),
                  i.jsxs("tbody", {
                    children: [
                      v.map((q) =>
                        i.jsxs(
                          "tr",
                          {
                            className: "member-row",
                            tabIndex: 0,
                            onClick: () => J(q.id),
                            onKeyDown: (H) => {
                              (H.key === "Enter" || H.key === " ") &&
                                (H.preventDefault(), J(q.id));
                            },
                            children: [
                              i.jsx("td", {
                                children: i.jsxs("div", {
                                  className: "member-cell",
                                  children: [
                                    q.avatar
                                      ? i.jsx("img", {
                                          className: "member-avatar photo",
                                          src: q.avatar,
                                          alt: "",
                                        })
                                      : i.jsx("span", {
                                          className: "member-avatar",
                                          children: q.name
                                            .slice(0, 1)
                                            .toUpperCase(),
                                        }),
                                    i.jsx("strong", { children: q.name }),
                                  ],
                                }),
                              }),
                              i.jsxs("td", { children: ["@", q.username] }),
                              i.jsx("td", { children: q.email }),
                              i.jsx("td", {
                                children: i.jsx("span", {
                                  className: `status-badge identity-badge ${q.identityVerified ? "verified" : "pending"}`,
                                  children: q.identityVerified
                                    ? "Verified"
                                    : "Unverified",
                                }),
                              }),
                              i.jsx("td", {
                                children: i.jsx("span", {
                                  className: `email-badge ${q.emailVerified ? "email-confirmed" : ""}`,
                                  children: q.emailVerified
                                    ? "Confirmed"
                                    : "Pending",
                                }),
                              }),
                              i.jsx("td", { children: On(q.createdAt) }),
                            ],
                          },
                          q.id,
                        ),
                      ),
                      U &&
                        i.jsx("tr", {
                          children: i.jsx("td", {
                            colSpan: "6",
                            className: "empty-state",
                            children: "Loading members…",
                          }),
                        }),
                      !U &&
                        !V &&
                        v.length === 0 &&
                        i.jsx("tr", {
                          children: i.jsx("td", {
                            colSpan: "6",
                            className: "empty-state",
                            children: "No members match this filter.",
                          }),
                        }),
                    ],
                  }),
                ],
              }),
            }),
            i.jsxs("div", {
              className: "table-pagination",
              children: [
                i.jsx("span", {
                  children: E.total
                    ? `${(E.page - 1) * E.pageSize + 1}–${Math.min(E.page * E.pageSize, E.total)} of ${E.total} members`
                    : "0 members",
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("button", {
                      type: "button",
                      disabled: z <= 1 || U,
                      onClick: () => g((q) => Math.max(1, q - 1)),
                      children: "Previous",
                    }),
                    i.jsxs("span", {
                      children: ["Page ", E.page, " of ", E.pages],
                    }),
                    i.jsx("button", {
                      type: "button",
                      disabled: z >= E.pages || U,
                      onClick: () => g((q) => Math.min(E.pages, q + 1)),
                      children: "Next",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        w &&
          i.jsx(Vb, {
            userId: w,
            onClose: () => J(null),
            onReviewed: () => Q((q) => q + 1),
          }),
      ],
    })
  );
}
function Vb({ userId: c, onClose: r, onReviewed: d }) {
  const [f, v] = Y.useState(null),
    [h, j] = Y.useState(null),
    [O, E] = Y.useState(!0),
    [M, z] = Y.useState(""),
    [g, U] = Y.useState(""),
    [G, V] = Y.useState(!1),
    [W, w] = Y.useState(""),
    [J, K] = Y.useState(!1),
    [Q, q] = Y.useState("");
  Y.useEffect(() => {
    let ue = !0;
    return (
      E(!0),
      v(null),
      j(null),
      z(""),
      U(""),
      Ue(`/api/admin/users/${encodeURIComponent(c)}`)
        .then(async (de) => {
          if (ue && (v(de), de.verification))
            try {
              const fe = await Ue(
                `/api/admin/users/${encodeURIComponent(c)}/verification`,
              );
              ue && (j(fe.verification), U(fe.verification.reviewNote || ""));
            } catch (fe) {
              ue && z(Ie(fe));
            }
        })
        .catch((de) => {
          ue && z(Ie(de));
        })
        .finally(() => {
          ue && E(!1);
        }),
      () => {
        ue = !1;
      }
    );
  }, [c]);
  const H = f?.member,
    D = H?.identityVerified ? "verified" : "unverified",
    L = async (ue) => {
      const de = ue.target.value;
      (V(!0), z(""), q(""));
      try {
        const fe = await Ue(
          `/api/admin/users/${encodeURIComponent(c)}/verification`,
          {
            method: "PATCH",
            body: JSON.stringify({ status: de, reviewNote: g }),
          },
        );
        (v((Be) => ({
          ...Be,
          member: { ...Be.member, identityVerified: fe.identityVerified },
          verification: fe.verification || Be.verification,
        })),
          j(
            (Be) =>
              Be && {
                ...Be,
                status: de,
                reviewNote: g,
                reviewedAt:
                  fe.verification?.reviewedAt || new Date().toISOString(),
              },
          ),
          q(
            de === "verified"
              ? "Identity verified and updated in the database."
              : "Identity status updated to unverified.",
          ),
          d());
      } catch (fe) {
        z(Ie(fe));
      } finally {
        V(!1);
      }
    },
    k = async (ue) => {
      (ue.preventDefault(), K(!0), z(""), q(""));
      try {
        const de = await Ue(
          `/api/admin/users/${encodeURIComponent(c)}/verification/nid-fingerprint`,
          { method: "PUT", body: JSON.stringify({ nidNumber: W }) },
        );
        (j(
          (fe) =>
            fe && {
              ...fe,
              hasNidFingerprint: de.hasNidFingerprint,
              status: de.status,
              reviewNote: de.reviewNote || fe.reviewNote,
            },
        ),
          de.duplicateNid
            ? (U(de.reviewNote),
              v((fe) => ({
                ...fe,
                member: { ...fe.member, identityVerified: !1 },
              })),
              q("Duplicate NID detected. This member was marked unverified."))
            : q(
                de.message ||
                  "NID fingerprint registered for duplicate checks.",
              ),
          w(""),
          d());
      } catch (de) {
        z(Ie(de));
      } finally {
        K(!1);
      }
    },
    Ce = H?.location
      ? [
          H.location.thana,
          H.location.city,
          H.location.district,
          H.location.division,
          H.location.country,
        ]
          .filter(Boolean)
          .join(", ")
      : "";
  return i.jsx("div", {
    className: "member-overlay",
    role: "presentation",
    onMouseDown: (ue) => {
      ue.target === ue.currentTarget && r();
    },
    children: i.jsxs("section", {
      className: "member-detail",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Member details",
      children: [
        i.jsxs("header", {
          className: "member-detail-header",
          children: [
            i.jsxs("div", {
              children: [
                i.jsx("span", {
                  className: "eyebrow",
                  children: "MEMBER PROFILE",
                }),
                i.jsx("h2", {
                  children: O ? "Loading member…" : H?.name || "Member details",
                }),
              ],
            }),
            i.jsx("button", {
              className: "detail-close",
              onClick: r,
              "aria-label": "Close member details",
              children: "×",
            }),
          ],
        }),
        M &&
          i.jsx("div", {
            className: "form-message error detail-feedback",
            children: M,
          }),
        O &&
          i.jsx("div", {
            className: "detail-loading",
            children: "Loading member data…",
          }),
        H &&
          i.jsxs("div", {
            className: "member-detail-body",
            children: [
              i.jsxs("div", {
                className: "member-profile-hero",
                children: [
                  H.profilePhoto
                    ? i.jsx("img", {
                        src: H.profilePhoto,
                        alt: `${H.name} profile`,
                      })
                    : i.jsx("div", {
                        className: "member-detail-avatar",
                        children: H.name.slice(0, 1).toUpperCase(),
                      }),
                  i.jsxs("div", {
                    children: [
                      i.jsx("h3", { children: H.name }),
                      i.jsxs("p", { children: ["@", H.username] }),
                      i.jsx("span", {
                        className: `status-badge identity-badge ${H.identityVerified ? "verified" : "pending"}`,
                        children: H.identityVerified
                          ? "Identity verified"
                          : "Identity unverified",
                      }),
                    ],
                  }),
                ],
              }),
              H.coverPhoto &&
                i.jsx("img", {
                  className: "member-cover",
                  src: H.coverPhoto,
                  alt: "Profile cover",
                }),
              i.jsxs("div", {
                className: "detail-section",
                children: [
                  i.jsx("h3", { children: "Account details" }),
                  i.jsxs("div", {
                    className: "detail-grid",
                    children: [
                      i.jsx(ol, { label: "Email", value: H.email }),
                      i.jsx(ol, { label: "Phone", value: H.phone }),
                      i.jsx(ol, { label: "Date of birth", value: On(H.dob) }),
                      i.jsx(ol, { label: "Gender", value: H.gender }),
                      i.jsx(ol, {
                        label: "Relationship",
                        value: H.relationship,
                      }),
                      i.jsx(ol, { label: "Joined", value: On(H.createdAt) }),
                      i.jsx(ol, {
                        label: "Email account",
                        value: H.isVerified ? "Verified" : "Unverified",
                      }),
                      i.jsx(ol, { label: "Location", value: Ce }),
                      i.jsx(ol, {
                        label: "Location source",
                        value: H.location?.source,
                      }),
                      i.jsx(ol, {
                        label: "Last profile update",
                        value: On(H.updatedAt),
                      }),
                    ],
                  }),
                ],
              }),
              i.jsxs("div", {
                className: "detail-section",
                children: [
                  i.jsx("h3", { children: "Identity documents" }),
                  h
                    ? i.jsxs(i.Fragment, {
                        children: [
                          i.jsxs("div", {
                            className: "identity-image-grid",
                            children: [
                              i.jsxs("figure", {
                                children: [
                                  i.jsx("img", {
                                    src: h.nidImage.dataUrl,
                                    alt: "Member submitted identity document",
                                  }),
                                  i.jsxs("figcaption", {
                                    children: ["NID · ", h.nidImage.fileName],
                                  }),
                                ],
                              }),
                              i.jsxs("figure", {
                                children: [
                                  i.jsx("img", {
                                    src: h.faceImage.dataUrl,
                                    alt: "Member submitted selfie",
                                  }),
                                  i.jsxs("figcaption", {
                                    children: [
                                      "Selfie · ",
                                      h.faceImage.fileName,
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          i.jsxs("p", {
                            className: "submitted-meta",
                            children: [
                              "Submitted name: ",
                              i.jsx("strong", { children: h.submittedName }),
                              " · DOB: ",
                              h.submittedBirthday,
                              " · Gender:",
                              " ",
                              h.submittedGender,
                              " ·",
                              " ",
                              On(h.submittedAt),
                            ],
                          }),
                          h.hasNidFingerprint
                            ? i.jsx("p", {
                                className: "detail-muted",
                                children:
                                  "NID fingerprint registered. Duplicate numbers will be detected.",
                              })
                            : i.jsxs("form", {
                                className: "nid-fingerprint-form",
                                onSubmit: k,
                                children: [
                                  i.jsxs("label", {
                                    className: "review-label",
                                    children: [
                                      "Legacy NID number",
                                      i.jsx("input", {
                                        type: "text",
                                        inputMode: "numeric",
                                        autoComplete: "off",
                                        maxLength: 24,
                                        required: !0,
                                        value: W,
                                        onChange: (ue) =>
                                          w(
                                            ue.target.value.replace(
                                              /[^0-9০-৯\s-]/g,
                                              "",
                                            ),
                                          ),
                                        placeholder:
                                          "Enter the number printed on the NID",
                                      }),
                                      i.jsx("span", {
                                        children:
                                          "The raw number is not saved; only a protected fingerprint is stored for duplicate checks.",
                                      }),
                                    ],
                                  }),
                                  i.jsx("button", {
                                    className: "primary-button compact",
                                    disabled: J || !W.trim(),
                                    children: J
                                      ? "Checking…"
                                      : "Check and register NID",
                                  }),
                                ],
                              }),
                        ],
                      })
                    : i.jsx("p", {
                        className: "detail-muted",
                        children: f.verification
                          ? "Loading private documents…"
                          : "This member has not submitted an ID and selfie yet.",
                      }),
                ],
              }),
              i.jsxs("div", {
                className: "detail-section review-section",
                children: [
                  i.jsx("h3", { children: "Verification review" }),
                  i.jsxs("label", {
                    className: "review-label",
                    children: [
                      "Identity status",
                      i.jsxs("select", {
                        value: D,
                        onChange: L,
                        disabled: G,
                        children: [
                          i.jsx("option", {
                            value: "unverified",
                            children: "Unverified",
                          }),
                          i.jsx("option", {
                            value: "verified",
                            children: "Verified",
                          }),
                        ],
                      }),
                      i.jsx("span", {
                        children:
                          "Select a status to save it to the member database.",
                      }),
                    ],
                  }),
                  i.jsxs("label", {
                    className: "review-label",
                    children: [
                      "Review note",
                      i.jsx("textarea", {
                        rows: "2",
                        maxLength: "500",
                        value: g,
                        onChange: (ue) => U(ue.target.value),
                        placeholder: "Optional review note",
                      }),
                    ],
                  }),
                  Q &&
                    i.jsx("div", {
                      className: "form-message success",
                      children: Q,
                    }),
                ],
              }),
            ],
          }),
      ],
    }),
  });
}
function ol({ label: c, value: r }) {
  return i.jsxs("div", {
    className: "detail-field",
    children: [
      i.jsx("span", { children: c }),
      i.jsx("strong", { children: r || "—" }),
    ],
  });
}
function Xb() {
  const [c, r] = Y.useState([]),
    [d, f] = Y.useState(!0),
    [v, h] = Y.useState(!1),
    [j, O] = Y.useState(""),
    [E, M] = Y.useState("");
  Y.useEffect(() => {
    Ue("/api/attention/admin")
      .then((w) => r(w.messages || []))
      .catch((w) => O(Ie(w)))
      .finally(() => f(!1));
  }, []);
  const z = (w, J) => r((K) => K.map((Q, q) => (q === w ? { ...Q, ...J } : Q))),
    g = (w, J) =>
      r((K) => {
        const Q = [...K],
          q = w + J;
        return q < 0 || q >= Q.length ? K : (([Q[w], Q[q]] = [Q[q], Q[w]]), Q);
      }),
    U = () => {
      (r((w) => [...w, { id: `new-${Date.now()}`, text: "", enabled: !0 }]),
        M(""),
        O(""));
    },
    G = (w) => r((J) => J.filter((K, Q) => Q !== w)),
    V = async (w) => {
      (w.preventDefault(), h(!0), M(""), O(""));
      try {
        const J = await Ue("/api/attention/admin", {
          method: "PUT",
          body: JSON.stringify({
            messages: c.map(({ text: K, enabled: Q }) => ({
              text: K,
              enabled: Q,
            })),
          }),
        });
        (r(J.messages || []),
          M(
            "Attention messages saved. The website ticker will update on its next load.",
          ));
      } catch (J) {
        O(Ie(J));
      } finally {
        h(!1);
      }
    },
    W = c.filter((w) => w.enabled && w.text.trim());
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(Dc, {
        eyebrow: "PUBLIC WEBSITE MESSAGES",
        title: "Attention",
        description: "Control the scrolling notice bar shown across DateNexa.",
      }),
      i.jsxs("div", {
        className: "attention-preview-panel",
        children: [
          i.jsxs("div", {
            className: "attention-preview-label",
            children: [
              i.jsx("span", { className: "live-dot" }),
              " LIVE PREVIEW",
            ],
          }),
          i.jsx("div", {
            className: "attention-preview",
            children: W.length
              ? i.jsx("div", {
                  className: "attention-preview-track",
                  children: [...W, ...W].map((w, J) =>
                    i.jsxs(
                      "span",
                      { children: [w.text, i.jsx("i", { children: "✦" })] },
                      `${w.id}-${J}`,
                    ),
                  ),
                })
              : i.jsx("p", {
                  children:
                    "The ticker is hidden while all messages are disabled.",
                }),
          }),
        ],
      }),
      i.jsxs("form", {
        className: "panel attention-panel",
        onSubmit: V,
        children: [
          i.jsxs("div", {
            className: "panel-heading",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("h2", { children: "Attention messages" }),
                  i.jsx("p", {
                    children:
                      "Add the notices your visitors should see in the ticker.",
                  }),
                ],
              }),
              i.jsxs("span", {
                className: "saved-lock",
                children: [c.length, " / 20"],
              }),
            ],
          }),
          d
            ? i.jsx("p", {
                className: "empty-state",
                children: "Loading attention messages…",
              })
            : i.jsxs(i.Fragment, {
                children: [
                  i.jsx("div", {
                    className: "attention-list",
                    children: c.map((w, J) =>
                      i.jsxs(
                        "article",
                        {
                          className: `attention-item ${w.enabled ? "" : "disabled"}`,
                          children: [
                            i.jsxs("div", {
                              className: "attention-item-top",
                              children: [
                                i.jsx("span", {
                                  className: "attention-number",
                                  children: String(J + 1).padStart(2, "0"),
                                }),
                                i.jsxs("div", {
                                  className: "attention-item-actions",
                                  children: [
                                    i.jsx("button", {
                                      type: "button",
                                      className: "order-button",
                                      "aria-label": "Move message up",
                                      title: "Move up",
                                      disabled: J === 0,
                                      onClick: () => g(J, -1),
                                      children: "↑",
                                    }),
                                    i.jsx("button", {
                                      type: "button",
                                      className: "order-button",
                                      "aria-label": "Move message down",
                                      title: "Move down",
                                      disabled: J === c.length - 1,
                                      onClick: () => g(J, 1),
                                      children: "↓",
                                    }),
                                    i.jsxs("button", {
                                      type: "button",
                                      className: `message-state ${w.enabled ? "enabled" : ""}`,
                                      role: "switch",
                                      "aria-checked": w.enabled,
                                      onClick: () =>
                                        z(J, { enabled: !w.enabled }),
                                      children: [
                                        i.jsx("span", {}),
                                        w.enabled ? "Visible" : "Hidden",
                                      ],
                                    }),
                                    i.jsx("button", {
                                      type: "button",
                                      className: "delete-message",
                                      "aria-label": "Delete message",
                                      title: "Delete message",
                                      onClick: () => G(J),
                                      children: "×",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            i.jsx("textarea", {
                              required: !0,
                              rows: "2",
                              maxLength: "240",
                              value: w.text,
                              onChange: (K) => z(J, { text: K.target.value }),
                              placeholder:
                                "Write an important message for your visitors…",
                            }),
                            i.jsxs("span", {
                              className: "attention-count",
                              children: [w.text.length, " / 240"],
                            }),
                          ],
                        },
                        w.id,
                      ),
                    ),
                  }),
                  c.length < 20 &&
                    i.jsxs("button", {
                      type: "button",
                      className: "add-attention",
                      onClick: U,
                      children: [
                        i.jsx("span", { children: "＋" }),
                        " Add attention message",
                      ],
                    }),
                  j &&
                    i.jsx("div", {
                      className: "form-message error attention-feedback",
                      children: j,
                    }),
                  E &&
                    i.jsx("div", {
                      className: "form-message success attention-feedback",
                      children: E,
                    }),
                  i.jsxs("div", {
                    className: "settings-actions attention-save",
                    children: [
                      i.jsx("span", {
                        children:
                          "Changes are saved to MongoDB and appear in the public ticker.",
                      }),
                      i.jsxs("button", {
                        className: "primary-button compact",
                        disabled: v,
                        children: [
                          v ? "Saving…" : "Save messages",
                          " ",
                          i.jsx("span", { children: "→" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
function Qb({ user: c }) {
  const r = Jv(),
    [d, f] = Y.useState({
      displayName: c.displayName || c.name || "",
      avatar: c.avatar || "",
    }),
    [v, h] = Y.useState(""),
    [j, O] = Y.useState(""),
    [E, M] = Y.useState({
      siteName: "DateNexa",
      maintenanceMode: !1,
      maintenanceMessage: "",
      announcement: "",
    }),
    [z, g] = Y.useState(!0),
    [U, G] = Y.useState(!1),
    [V, W] = Y.useState(""),
    [w, J] = Y.useState("");
  Y.useEffect(() => {
    Ue("/api/admin/settings")
      .then((H) =>
        M({
          siteName: H.settings.siteName || "DateNexa",
          maintenanceMode: !!H.settings.maintenanceMode,
          maintenanceMessage: H.settings.maintenanceMessage || "",
          announcement: H.settings.announcement || "",
        }),
      )
      .catch((H) => J(Ie(H)))
      .finally(() => g(!1));
  }, []);
  const K = async (H) => {
      (H.preventDefault(), G(!0), W(""), J(""));
      try {
        const D = await Ue("/api/admin/settings", {
          method: "PUT",
          body: JSON.stringify(E),
        });
        (M({ ...E, ...D.settings }), W("Website settings saved to MongoDB."));
      } catch (D) {
        J(Ie(D));
      } finally {
        G(!1);
      }
    },
    Q = (H) => {
      (H.preventDefault(), O(""), h(""));
      const D = d.displayName.trim();
      if (D.length < 2 || D.length > 60) {
        O("Name must be between 2 and 60 characters.");
        return;
      }
      (r(Mb({ displayName: D, avatar: d.avatar })),
        h("Your profile is saved on this device."));
    },
    q = async (H) => {
      const D = H.target.files?.[0];
      if (((H.target.value = ""), !!D)) {
        if ((O(""), h(""), !D.type.startsWith("image/"))) {
          O("Choose an image file.");
          return;
        }
        if (D.size > 8 * 1024 * 1024) {
          O("Choose an image smaller than 8 MB.");
          return;
        }
        try {
          const L = await createImageBitmap(D),
            k = 256,
            Ce = Math.max(k / L.width, k / L.height),
            ue = document.createElement("canvas");
          ((ue.width = k),
            (ue.height = k),
            ue
              .getContext("2d")
              .drawImage(
                L,
                (k - L.width * Ce) / 2,
                (k - L.height * Ce) / 2,
                L.width * Ce,
                L.height * Ce,
              ),
            L.close(),
            f({ ...d, avatar: ue.toDataURL("image/jpeg", 0.78) }));
        } catch {
          O("That image could not be opened. Try another file.");
        }
      }
    };
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(Dc, {
        eyebrow: "DATENEXA CONFIGURATION",
        title: "Website settings",
        description: "Manage your profile and the DateNexa site controls.",
      }),
      i.jsxs("form", {
        className: "panel profile-panel",
        onSubmit: Q,
        children: [
          i.jsxs("div", {
            className: "panel-heading",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("h2", { children: "Admin profile" }),
                  i.jsx("p", {
                    children:
                      "Update the name and photo shown in your dashboard.",
                  }),
                ],
              }),
              i.jsx("span", {
                className: "saved-lock",
                children: "◈   Private to your browser",
              }),
            ],
          }),
          i.jsxs("div", {
            className: "profile-editor",
            children: [
              i.jsx(Br, {
                user: { ...c, displayName: d.displayName, avatar: d.avatar },
                large: !0,
              }),
              i.jsxs("div", {
                className: "profile-fields",
                children: [
                  i.jsxs("label", {
                    className: "settings-field profile-name-field",
                    children: [
                      "Display name",
                      i.jsx("input", {
                        maxLength: "60",
                        required: !0,
                        value: d.displayName,
                        onChange: (H) =>
                          f({ ...d, displayName: H.target.value }),
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "profile-buttons",
                    children: [
                      i.jsxs("label", {
                        className: "upload-button",
                        children: [
                          "Upload photo",
                          i.jsx("input", {
                            type: "file",
                            accept: "image/*",
                            onChange: q,
                          }),
                        ],
                      }),
                      d.avatar &&
                        i.jsx("button", {
                          type: "button",
                          className: "remove-photo",
                          onClick: () => f({ ...d, avatar: "" }),
                          children: "Remove photo",
                        }),
                      i.jsx("span", { children: "Square crop · up to 8 MB" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          j &&
            i.jsx("div", {
              className: "form-message error profile-message",
              children: j,
            }),
          v &&
            i.jsx("div", {
              className: "form-message success profile-message",
              children: v,
            }),
          i.jsxs("div", {
            className: "settings-actions",
            children: [
              i.jsx("span", {
                children:
                  "Profile name and photo are saved locally on this device.",
              }),
              i.jsxs("button", {
                className: "primary-button compact",
                children: ["Save profile ", i.jsx("span", { children: "→" })],
              }),
            ],
          }),
        ],
      }),
      i.jsxs("form", {
        className: "panel settings-panel",
        onSubmit: K,
        children: [
          i.jsxs("div", {
            className: "panel-heading",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("h2", { children: "Site controls" }),
                  i.jsx("p", {
                    children:
                      "Changes are saved in your MongoDB adminDashboard record.",
                  }),
                ],
              }),
              i.jsx("span", {
                className: "saved-lock",
                children: "◈   Admin only",
              }),
            ],
          }),
          z
            ? i.jsx("p", {
                className: "empty-state",
                children: "Loading settings…",
              })
            : i.jsxs(i.Fragment, {
                children: [
                  i.jsxs("label", {
                    className: "settings-field",
                    children: [
                      "Website name",
                      i.jsx("input", {
                        maxLength: "80",
                        required: !0,
                        value: E.siteName,
                        onChange: (H) => M({ ...E, siteName: H.target.value }),
                      }),
                    ],
                  }),
                  i.jsxs("label", {
                    className: "settings-field",
                    children: [
                      "Announcement",
                      " ",
                      i.jsx("span", {
                        className: "field-hint",
                        children:
                          "Shown wherever website announcements are connected",
                      }),
                      i.jsx("textarea", {
                        rows: "3",
                        maxLength: "500",
                        value: E.announcement,
                        onChange: (H) =>
                          M({ ...E, announcement: H.target.value }),
                        placeholder: "Share an update with your members",
                      }),
                    ],
                  }),
                  i.jsxs("label", {
                    className: "settings-field",
                    children: [
                      "Maintenance message",
                      i.jsx("textarea", {
                        rows: "3",
                        maxLength: "500",
                        value: E.maintenanceMessage,
                        onChange: (H) =>
                          M({ ...E, maintenanceMessage: H.target.value }),
                      }),
                    ],
                  }),
                  i.jsxs("div", {
                    className: "maintenance-row",
                    children: [
                      i.jsxs("div", {
                        children: [
                          i.jsx("strong", { children: "Maintenance mode" }),
                          i.jsx("p", {
                            children:
                              "Mark the website as temporarily under maintenance.",
                          }),
                        ],
                      }),
                      i.jsx("button", {
                        type: "button",
                        role: "switch",
                        "aria-checked": E.maintenanceMode,
                        className: `toggle ${E.maintenanceMode ? "on" : ""}`,
                        onClick: () =>
                          M({ ...E, maintenanceMode: !E.maintenanceMode }),
                        children: i.jsx("span", {}),
                      }),
                    ],
                  }),
                  w &&
                    i.jsx("div", {
                      className: "form-message error",
                      children: w,
                    }),
                  V &&
                    i.jsx("div", {
                      className: "form-message success",
                      children: V,
                    }),
                  i.jsxs("div", {
                    className: "settings-actions",
                    children: [
                      i.jsx("span", {
                        children:
                          "Only the administrator can update these settings.",
                      }),
                      i.jsxs("button", {
                        className: "primary-button compact",
                        disabled: U,
                        children: [
                          U ? "Saving…" : "Save changes",
                          " ",
                          i.jsx("span", { children: "→" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
function On(c) {
  return c
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(c))
    : "—";
}
function Zb({ hidden: c }) {
  return i.jsxs("svg", {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      i.jsx("path", {
        d: "M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z",
      }),
      i.jsx("circle", { cx: "12", cy: "12", r: "2.6" }),
      c && i.jsx("path", { d: "m4 4 16 16" }),
    ],
  });
}
function Br({ user: c, small: r = !1, large: d = !1 }) {
  const f = c.displayName || c.name || c.email || "A";
  return i.jsx("div", {
    className: `avatar${r ? " small" : ""}${d ? " large" : ""}`,
    children: c.avatar
      ? i.jsx("img", { src: c.avatar, alt: `${f} profile` })
      : f.slice(0, 1).toUpperCase(),
  });
}
function Kb() {
  return i.jsxs("svg", {
    viewBox: "0 0 24 24",
    width: "17",
    height: "17",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      i.jsx("path", { d: "M10 17l5-5-5-5M15 12H3" }),
      i.jsx("path", { d: "M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" }),
    ],
  });
}
const qr = gb({ reducer: { auth: Rb } });
qr.subscribe(() => {
  const c = qr.getState().auth.user;
  try {
    c?.role === "admin"
      ? (localStorage.setItem("datenexa-admin-profile", JSON.stringify(c)),
        (c.displayName || c.avatar) &&
          localStorage.setItem(
            "datenexa-admin-preferences",
            JSON.stringify({
              email: c.email,
              displayName: c.displayName,
              avatar: c.avatar || "",
            }),
          ))
      : localStorage.removeItem("datenexa-admin-profile");
  } catch {}
});
gp.createRoot(document.getElementById("root")).render(
  i.jsx(fp.StrictMode, {
    children: i.jsx(Rp, { store: qr, children: i.jsx(qb, {}) }),
  }),
);
