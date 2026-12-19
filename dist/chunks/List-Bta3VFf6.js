function _s(e, t) {
  for (var r = 0; r < t.length; r++) {
    const n = t[r];
    if (typeof n != "string" && !Array.isArray(n)) {
      for (const o in n)
        if (o !== "default" && !(o in e)) {
          const i = Object.getOwnPropertyDescriptor(n, o);
          i && Object.defineProperty(e, o, i.get ? i : {
            enumerable: !0,
            get: () => n[o]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function Qa(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function xt(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var r = function n() {
      return this instanceof n ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    r.prototype = t.prototype;
  } else r = {};
  return Object.defineProperty(r, "__esModule", { value: !0 }), Object.keys(e).forEach(function(n) {
    var o = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(r, n, o.get ? o : {
      enumerable: !0,
      get: function() {
        return e[n];
      }
    });
  }), r;
}
var Xn = { exports: {} }, cr = {}, Jn = { exports: {} }, ne = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qo;
function Ts() {
  if (Qo) return ne;
  Qo = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), i = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), m = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), g = Symbol.iterator;
  function b(d) {
    return d === null || typeof d != "object" ? null : (d = g && d[g] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var x = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _ = Object.assign, u = {};
  function C(d, T, I) {
    this.props = d, this.context = T, this.refs = u, this.updater = I || x;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(d, T) {
    if (typeof d != "object" && typeof d != "function" && d != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, d, T, "setState");
  }, C.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function k() {
  }
  k.prototype = C.prototype;
  function D(d, T, I) {
    this.props = d, this.context = T, this.refs = u, this.updater = I || x;
  }
  var j = D.prototype = new k();
  j.constructor = D, _(j, C.prototype), j.isPureReactComponent = !0;
  var $ = Array.isArray, h = Object.prototype.hasOwnProperty, N = { current: null }, B = { key: !0, ref: !0, __self: !0, __source: !0 };
  function se(d, T, I) {
    var A, F = {}, z = null, U = null;
    if (T != null) for (A in T.ref !== void 0 && (U = T.ref), T.key !== void 0 && (z = "" + T.key), T) h.call(T, A) && !B.hasOwnProperty(A) && (F[A] = T[A]);
    var Y = arguments.length - 2;
    if (Y === 1) F.children = I;
    else if (1 < Y) {
      for (var L = Array(Y), G = 0; G < Y; G++) L[G] = arguments[G + 2];
      F.children = L;
    }
    if (d && d.defaultProps) for (A in Y = d.defaultProps, Y) F[A] === void 0 && (F[A] = Y[A]);
    return { $$typeof: e, type: d, key: z, ref: U, props: F, _owner: N.current };
  }
  function be(d, T) {
    return { $$typeof: e, type: d.type, key: T, ref: d.ref, props: d.props, _owner: d._owner };
  }
  function ue(d) {
    return typeof d == "object" && d !== null && d.$$typeof === e;
  }
  function pe(d) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(I) {
      return T[I];
    });
  }
  var te = /\/+/g;
  function Q(d, T) {
    return typeof d == "object" && d !== null && d.key != null ? pe("" + d.key) : T.toString(36);
  }
  function ee(d, T, I, A, F) {
    var z = typeof d;
    (z === "undefined" || z === "boolean") && (d = null);
    var U = !1;
    if (d === null) U = !0;
    else switch (z) {
      case "string":
      case "number":
        U = !0;
        break;
      case "object":
        switch (d.$$typeof) {
          case e:
          case t:
            U = !0;
        }
    }
    if (U) return U = d, F = F(U), d = A === "" ? "." + Q(U, 0) : A, $(F) ? (I = "", d != null && (I = d.replace(te, "$&/") + "/"), ee(F, T, I, "", function(G) {
      return G;
    })) : F != null && (ue(F) && (F = be(F, I + (!F.key || U && U.key === F.key ? "" : ("" + F.key).replace(te, "$&/") + "/") + d)), T.push(F)), 1;
    if (U = 0, A = A === "" ? "." : A + ":", $(d)) for (var Y = 0; Y < d.length; Y++) {
      z = d[Y];
      var L = A + Q(z, Y);
      U += ee(z, T, I, L, F);
    }
    else if (L = b(d), typeof L == "function") for (d = L.call(d), Y = 0; !(z = d.next()).done; ) z = z.value, L = A + Q(z, Y++), U += ee(z, T, I, L, F);
    else if (z === "object") throw T = String(d), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return U;
  }
  function oe(d, T, I) {
    if (d == null) return d;
    var A = [], F = 0;
    return ee(d, A, "", "", function(z) {
      return T.call(I, z, F++);
    }), A;
  }
  function ae(d) {
    if (d._status === -1) {
      var T = d._result;
      T = T(), T.then(function(I) {
        (d._status === 0 || d._status === -1) && (d._status = 1, d._result = I);
      }, function(I) {
        (d._status === 0 || d._status === -1) && (d._status = 2, d._result = I);
      }), d._status === -1 && (d._status = 0, d._result = T);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var W = { current: null }, me = { transition: null }, qe = { ReactCurrentDispatcher: W, ReactCurrentBatchConfig: me, ReactCurrentOwner: N };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ne.Children = { map: oe, forEach: function(d, T, I) {
    oe(d, function() {
      T.apply(this, arguments);
    }, I);
  }, count: function(d) {
    var T = 0;
    return oe(d, function() {
      T++;
    }), T;
  }, toArray: function(d) {
    return oe(d, function(T) {
      return T;
    }) || [];
  }, only: function(d) {
    if (!ue(d)) throw Error("React.Children.only expected to receive a single React element child.");
    return d;
  } }, ne.Component = C, ne.Fragment = r, ne.Profiler = o, ne.PureComponent = D, ne.StrictMode = n, ne.Suspense = p, ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qe, ne.act = O, ne.cloneElement = function(d, T, I) {
    if (d == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + d + ".");
    var A = _({}, d.props), F = d.key, z = d.ref, U = d._owner;
    if (T != null) {
      if (T.ref !== void 0 && (z = T.ref, U = N.current), T.key !== void 0 && (F = "" + T.key), d.type && d.type.defaultProps) var Y = d.type.defaultProps;
      for (L in T) h.call(T, L) && !B.hasOwnProperty(L) && (A[L] = T[L] === void 0 && Y !== void 0 ? Y[L] : T[L]);
    }
    var L = arguments.length - 2;
    if (L === 1) A.children = I;
    else if (1 < L) {
      Y = Array(L);
      for (var G = 0; G < L; G++) Y[G] = arguments[G + 2];
      A.children = Y;
    }
    return { $$typeof: e, type: d.type, key: F, ref: z, props: A, _owner: U };
  }, ne.createContext = function(d) {
    return d = { $$typeof: s, _currentValue: d, _currentValue2: d, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, d.Provider = { $$typeof: i, _context: d }, d.Consumer = d;
  }, ne.createElement = se, ne.createFactory = function(d) {
    var T = se.bind(null, d);
    return T.type = d, T;
  }, ne.createRef = function() {
    return { current: null };
  }, ne.forwardRef = function(d) {
    return { $$typeof: c, render: d };
  }, ne.isValidElement = ue, ne.lazy = function(d) {
    return { $$typeof: v, _payload: { _status: -1, _result: d }, _init: ae };
  }, ne.memo = function(d, T) {
    return { $$typeof: m, type: d, compare: T === void 0 ? null : T };
  }, ne.startTransition = function(d) {
    var T = me.transition;
    me.transition = {};
    try {
      d();
    } finally {
      me.transition = T;
    }
  }, ne.unstable_act = O, ne.useCallback = function(d, T) {
    return W.current.useCallback(d, T);
  }, ne.useContext = function(d) {
    return W.current.useContext(d);
  }, ne.useDebugValue = function() {
  }, ne.useDeferredValue = function(d) {
    return W.current.useDeferredValue(d);
  }, ne.useEffect = function(d, T) {
    return W.current.useEffect(d, T);
  }, ne.useId = function() {
    return W.current.useId();
  }, ne.useImperativeHandle = function(d, T, I) {
    return W.current.useImperativeHandle(d, T, I);
  }, ne.useInsertionEffect = function(d, T) {
    return W.current.useInsertionEffect(d, T);
  }, ne.useLayoutEffect = function(d, T) {
    return W.current.useLayoutEffect(d, T);
  }, ne.useMemo = function(d, T) {
    return W.current.useMemo(d, T);
  }, ne.useReducer = function(d, T, I) {
    return W.current.useReducer(d, T, I);
  }, ne.useRef = function(d) {
    return W.current.useRef(d);
  }, ne.useState = function(d) {
    return W.current.useState(d);
  }, ne.useSyncExternalStore = function(d, T, I) {
    return W.current.useSyncExternalStore(d, T, I);
  }, ne.useTransition = function() {
    return W.current.useTransition();
  }, ne.version = "18.3.1", ne;
}
var pr = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
pr.exports;
var ea;
function Rs() {
  return ea || (ea = 1, function(e, t) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var r = "18.3.1", n = Symbol.for("react.element"), o = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), m = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.suspense_list"), x = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), u = Symbol.for("react.offscreen"), C = Symbol.iterator, k = "@@iterator";
      function D(a) {
        if (a === null || typeof a != "object")
          return null;
        var l = C && a[C] || a[k];
        return typeof l == "function" ? l : null;
      }
      var j = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, $ = {
        transition: null
      }, h = {
        current: null,
        // Used to reproduce behavior of `batchedUpdates` in legacy mode.
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1
      }, N = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, B = {}, se = null;
      function be(a) {
        se = a;
      }
      B.setExtraStackFrame = function(a) {
        se = a;
      }, B.getCurrentStack = null, B.getStackAddendum = function() {
        var a = "";
        se && (a += se);
        var l = B.getCurrentStack;
        return l && (a += l() || ""), a;
      };
      var ue = !1, pe = !1, te = !1, Q = !1, ee = !1, oe = {
        ReactCurrentDispatcher: j,
        ReactCurrentBatchConfig: $,
        ReactCurrentOwner: N
      };
      oe.ReactDebugCurrentFrame = B, oe.ReactCurrentActQueue = h;
      function ae(a) {
        {
          for (var l = arguments.length, E = new Array(l > 1 ? l - 1 : 0), S = 1; S < l; S++)
            E[S - 1] = arguments[S];
          me("warn", a, E);
        }
      }
      function W(a) {
        {
          for (var l = arguments.length, E = new Array(l > 1 ? l - 1 : 0), S = 1; S < l; S++)
            E[S - 1] = arguments[S];
          me("error", a, E);
        }
      }
      function me(a, l, E) {
        {
          var S = oe.ReactDebugCurrentFrame, M = S.getStackAddendum();
          M !== "" && (l += "%s", E = E.concat([M]));
          var X = E.map(function(K) {
            return String(K);
          });
          X.unshift("Warning: " + l), Function.prototype.apply.call(console[a], console, X);
        }
      }
      var qe = {};
      function O(a, l) {
        {
          var E = a.constructor, S = E && (E.displayName || E.name) || "ReactClass", M = S + "." + l;
          if (qe[M])
            return;
          W("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", l, S), qe[M] = !0;
        }
      }
      var d = {
        /**
         * Checks whether or not this composite component is mounted.
         * @param {ReactClass} publicInstance The instance we want to test.
         * @return {boolean} True if mounted, false otherwise.
         * @protected
         * @final
         */
        isMounted: function(a) {
          return !1;
        },
        /**
         * Forces an update. This should only be invoked when it is known with
         * certainty that we are **not** in a DOM transaction.
         *
         * You may want to call this when you know that some deeper aspect of the
         * component's state has changed but `setState` was not called.
         *
         * This will not invoke `shouldComponentUpdate`, but it will invoke
         * `componentWillUpdate` and `componentDidUpdate`.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueForceUpdate: function(a, l, E) {
          O(a, "forceUpdate");
        },
        /**
         * Replaces all of the state. Always use this or `setState` to mutate state.
         * You should treat `this.state` as immutable.
         *
         * There is no guarantee that `this.state` will be immediately updated, so
         * accessing `this.state` after calling this method may return the old value.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} completeState Next state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueReplaceState: function(a, l, E, S) {
          O(a, "replaceState");
        },
        /**
         * Sets a subset of the state. This only exists because _pendingState is
         * internal. This provides a merging strategy that is not available to deep
         * properties which is confusing. TODO: Expose pendingState or don't use it
         * during the merge.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} partialState Next partial state to be merged with state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} Name of the calling function in the public API.
         * @internal
         */
        enqueueSetState: function(a, l, E, S) {
          O(a, "setState");
        }
      }, T = Object.assign, I = {};
      Object.freeze(I);
      function A(a, l, E) {
        this.props = a, this.context = l, this.refs = I, this.updater = E || d;
      }
      A.prototype.isReactComponent = {}, A.prototype.setState = function(a, l) {
        if (typeof a != "object" && typeof a != "function" && a != null)
          throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, l, "setState");
      }, A.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      {
        var F = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        }, z = function(a, l) {
          Object.defineProperty(A.prototype, a, {
            get: function() {
              ae("%s(...) is deprecated in plain JavaScript React classes. %s", l[0], l[1]);
            }
          });
        };
        for (var U in F)
          F.hasOwnProperty(U) && z(U, F[U]);
      }
      function Y() {
      }
      Y.prototype = A.prototype;
      function L(a, l, E) {
        this.props = a, this.context = l, this.refs = I, this.updater = E || d;
      }
      var G = L.prototype = new Y();
      G.constructor = L, T(G, A.prototype), G.isPureReactComponent = !0;
      function $e() {
        var a = {
          current: null
        };
        return Object.seal(a), a;
      }
      var R = Array.isArray;
      function Oe(a) {
        return R(a);
      }
      function Ke(a) {
        {
          var l = typeof Symbol == "function" && Symbol.toStringTag, E = l && a[Symbol.toStringTag] || a.constructor.name || "Object";
          return E;
        }
      }
      function He(a) {
        try {
          return ct(a), !1;
        } catch {
          return !0;
        }
      }
      function ct(a) {
        return "" + a;
      }
      function pt(a) {
        if (He(a))
          return W("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ke(a)), ct(a);
      }
      function Nt(a, l, E) {
        var S = a.displayName;
        if (S)
          return S;
        var M = l.displayName || l.name || "";
        return M !== "" ? E + "(" + M + ")" : E;
      }
      function mt(a) {
        return a.displayName || "Context";
      }
      function Xe(a) {
        if (a == null)
          return null;
        if (typeof a.tag == "number" && W("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof a == "function")
          return a.displayName || a.name || null;
        if (typeof a == "string")
          return a;
        switch (a) {
          case i:
            return "Fragment";
          case o:
            return "Portal";
          case c:
            return "Profiler";
          case s:
            return "StrictMode";
          case g:
            return "Suspense";
          case b:
            return "SuspenseList";
        }
        if (typeof a == "object")
          switch (a.$$typeof) {
            case m:
              var l = a;
              return mt(l) + ".Consumer";
            case p:
              var E = a;
              return mt(E._context) + ".Provider";
            case v:
              return Nt(a, a.render, "ForwardRef");
            case x:
              var S = a.displayName || null;
              return S !== null ? S : Xe(a.type) || "Memo";
            case _: {
              var M = a, X = M._payload, K = M._init;
              try {
                return Xe(K(X));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var st = Object.prototype.hasOwnProperty, bt = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, Dt, yt, tt;
      tt = {};
      function Ot(a) {
        if (st.call(a, "ref")) {
          var l = Object.getOwnPropertyDescriptor(a, "ref").get;
          if (l && l.isReactWarning)
            return !1;
        }
        return a.ref !== void 0;
      }
      function Et(a) {
        if (st.call(a, "key")) {
          var l = Object.getOwnPropertyDescriptor(a, "key").get;
          if (l && l.isReactWarning)
            return !1;
        }
        return a.key !== void 0;
      }
      function nr(a, l) {
        var E = function() {
          Dt || (Dt = !0, W("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", l));
        };
        E.isReactWarning = !0, Object.defineProperty(a, "key", {
          get: E,
          configurable: !0
        });
      }
      function J(a, l) {
        var E = function() {
          yt || (yt = !0, W("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", l));
        };
        E.isReactWarning = !0, Object.defineProperty(a, "ref", {
          get: E,
          configurable: !0
        });
      }
      function wt(a) {
        if (typeof a.ref == "string" && N.current && a.__self && N.current.stateNode !== a.__self) {
          var l = Xe(N.current.type);
          tt[l] || (W('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', l, a.ref), tt[l] = !0);
        }
      }
      var Pt = function(a, l, E, S, M, X, K) {
        var Z = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: n,
          // Built-in properties that belong on the element
          type: a,
          key: l,
          ref: E,
          props: K,
          // Record the component responsible for creating this element.
          _owner: X
        };
        return Z._store = {}, Object.defineProperty(Z._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: !1
        }), Object.defineProperty(Z, "_self", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: S
        }), Object.defineProperty(Z, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: M
        }), Object.freeze && (Object.freeze(Z.props), Object.freeze(Z)), Z;
      };
      function Ft(a, l, E) {
        var S, M = {}, X = null, K = null, Z = null, ce = null;
        if (l != null) {
          Ot(l) && (K = l.ref, wt(l)), Et(l) && (pt(l.key), X = "" + l.key), Z = l.__self === void 0 ? null : l.__self, ce = l.__source === void 0 ? null : l.__source;
          for (S in l)
            st.call(l, S) && !bt.hasOwnProperty(S) && (M[S] = l[S]);
        }
        var Re = arguments.length - 2;
        if (Re === 1)
          M.children = E;
        else if (Re > 1) {
          for (var Se = Array(Re), xe = 0; xe < Re; xe++)
            Se[xe] = arguments[xe + 2];
          Object.freeze && Object.freeze(Se), M.children = Se;
        }
        if (a && a.defaultProps) {
          var Pe = a.defaultProps;
          for (S in Pe)
            M[S] === void 0 && (M[S] = Pe[S]);
        }
        if (X || K) {
          var Ne = typeof a == "function" ? a.displayName || a.name || "Unknown" : a;
          X && nr(M, Ne), K && J(M, Ne);
        }
        return Pt(a, X, K, Z, ce, N.current, M);
      }
      function Pr(a, l) {
        var E = Pt(a.type, l, a.ref, a._self, a._source, a._owner, a.props);
        return E;
      }
      function En(a, l, E) {
        if (a == null)
          throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var S, M = T({}, a.props), X = a.key, K = a.ref, Z = a._self, ce = a._source, Re = a._owner;
        if (l != null) {
          Ot(l) && (K = l.ref, Re = N.current), Et(l) && (pt(l.key), X = "" + l.key);
          var Se;
          a.type && a.type.defaultProps && (Se = a.type.defaultProps);
          for (S in l)
            st.call(l, S) && !bt.hasOwnProperty(S) && (l[S] === void 0 && Se !== void 0 ? M[S] = Se[S] : M[S] = l[S]);
        }
        var xe = arguments.length - 2;
        if (xe === 1)
          M.children = E;
        else if (xe > 1) {
          for (var Pe = Array(xe), Ne = 0; Ne < xe; Ne++)
            Pe[Ne] = arguments[Ne + 2];
          M.children = Pe;
        }
        return Pt(a.type, X, K, Z, ce, Re, M);
      }
      function _t(a) {
        return typeof a == "object" && a !== null && a.$$typeof === n;
      }
      var $r = ".", _n = ":";
      function or(a) {
        var l = /[=:]/g, E = {
          "=": "=0",
          ":": "=2"
        }, S = a.replace(l, function(M) {
          return E[M];
        });
        return "$" + S;
      }
      var ar = !1, Tt = /\/+/g;
      function Lt(a) {
        return a.replace(Tt, "$&/");
      }
      function $t(a, l) {
        return typeof a == "object" && a !== null && a.key != null ? (pt(a.key), or("" + a.key)) : l.toString(36);
      }
      function kt(a, l, E, S, M) {
        var X = typeof a;
        (X === "undefined" || X === "boolean") && (a = null);
        var K = !1;
        if (a === null)
          K = !0;
        else
          switch (X) {
            case "string":
            case "number":
              K = !0;
              break;
            case "object":
              switch (a.$$typeof) {
                case n:
                case o:
                  K = !0;
              }
          }
        if (K) {
          var Z = a, ce = M(Z), Re = S === "" ? $r + $t(Z, 0) : S;
          if (Oe(ce)) {
            var Se = "";
            Re != null && (Se = Lt(Re) + "/"), kt(ce, l, Se, "", function(Es) {
              return Es;
            });
          } else ce != null && (_t(ce) && (ce.key && (!Z || Z.key !== ce.key) && pt(ce.key), ce = Pr(
            ce,
            // Keep both the (mapped) and old keys if they differ, just as
            // traverseAllChildren used to do for objects as children
            E + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
            (ce.key && (!Z || Z.key !== ce.key) ? (
              // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
              // eslint-disable-next-line react-internal/safe-string-coercion
              Lt("" + ce.key) + "/"
            ) : "") + Re
          )), l.push(ce));
          return 1;
        }
        var xe, Pe, Ne = 0, Ve = S === "" ? $r : S + _n;
        if (Oe(a))
          for (var zr = 0; zr < a.length; zr++)
            xe = a[zr], Pe = Ve + $t(xe, zr), Ne += kt(xe, l, E, Pe, M);
        else {
          var Dn = D(a);
          if (typeof Dn == "function") {
            var Xo = a;
            Dn === Xo.entries && (ar || ae("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), ar = !0);
            for (var gs = Dn.call(Xo), Jo, bs = 0; !(Jo = gs.next()).done; )
              xe = Jo.value, Pe = Ve + $t(xe, bs++), Ne += kt(xe, l, E, Pe, M);
          } else if (X === "object") {
            var Zo = String(a);
            throw new Error("Objects are not valid as a React child (found: " + (Zo === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : Zo) + "). If you meant to render a collection of children, use an array instead.");
          }
        }
        return Ne;
      }
      function zt(a, l, E) {
        if (a == null)
          return a;
        var S = [], M = 0;
        return kt(a, S, "", "", function(X) {
          return l.call(E, X, M++);
        }), S;
      }
      function kr(a) {
        var l = 0;
        return zt(a, function() {
          l++;
        }), l;
      }
      function Tn(a, l, E) {
        zt(a, function() {
          l.apply(this, arguments);
        }, E);
      }
      function Ar(a) {
        return zt(a, function(l) {
          return l;
        }) || [];
      }
      function Mr(a) {
        if (!_t(a))
          throw new Error("React.Children.only expected to receive a single React element child.");
        return a;
      }
      function Rn(a) {
        var l = {
          $$typeof: m,
          // As a workaround to support multiple concurrent renderers, we categorize
          // some renderers as primary and others as secondary. We only expect
          // there to be two concurrent renderers at most: React Native (primary) and
          // Fabric (secondary); React DOM (primary) and React ART (secondary).
          // Secondary renderers store their context values on separate fields.
          _currentValue: a,
          _currentValue2: a,
          // Used to track how many concurrent renderers this context currently
          // supports within in a single renderer. Such as parallel server rendering.
          _threadCount: 0,
          // These are circular
          Provider: null,
          Consumer: null,
          // Add these to use same hidden class in VM as ServerContext
          _defaultValue: null,
          _globalName: null
        };
        l.Provider = {
          $$typeof: p,
          _context: l
        };
        var E = !1, S = !1, M = !1;
        {
          var X = {
            $$typeof: m,
            _context: l
          };
          Object.defineProperties(X, {
            Provider: {
              get: function() {
                return S || (S = !0, W("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?")), l.Provider;
              },
              set: function(K) {
                l.Provider = K;
              }
            },
            _currentValue: {
              get: function() {
                return l._currentValue;
              },
              set: function(K) {
                l._currentValue = K;
              }
            },
            _currentValue2: {
              get: function() {
                return l._currentValue2;
              },
              set: function(K) {
                l._currentValue2 = K;
              }
            },
            _threadCount: {
              get: function() {
                return l._threadCount;
              },
              set: function(K) {
                l._threadCount = K;
              }
            },
            Consumer: {
              get: function() {
                return E || (E = !0, W("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?")), l.Consumer;
              }
            },
            displayName: {
              get: function() {
                return l.displayName;
              },
              set: function(K) {
                M || (ae("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", K), M = !0);
              }
            }
          }), l.Consumer = X;
        }
        return l._currentRenderer = null, l._currentRenderer2 = null, l;
      }
      var At = -1, Vt = 0, ir = 1, Sn = 2;
      function xn(a) {
        if (a._status === At) {
          var l = a._result, E = l();
          if (E.then(function(X) {
            if (a._status === Vt || a._status === At) {
              var K = a;
              K._status = ir, K._result = X;
            }
          }, function(X) {
            if (a._status === Vt || a._status === At) {
              var K = a;
              K._status = Sn, K._result = X;
            }
          }), a._status === At) {
            var S = a;
            S._status = Vt, S._result = E;
          }
        }
        if (a._status === ir) {
          var M = a._result;
          return M === void 0 && W(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, M), "default" in M || W(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, M), M.default;
        } else
          throw a._result;
      }
      function Cn(a) {
        var l = {
          // We use these fields to store the result.
          _status: At,
          _result: a
        }, E = {
          $$typeof: _,
          _payload: l,
          _init: xn
        };
        {
          var S, M;
          Object.defineProperties(E, {
            defaultProps: {
              configurable: !0,
              get: function() {
                return S;
              },
              set: function(X) {
                W("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), S = X, Object.defineProperty(E, "defaultProps", {
                  enumerable: !0
                });
              }
            },
            propTypes: {
              configurable: !0,
              get: function() {
                return M;
              },
              set: function(X) {
                W("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), M = X, Object.defineProperty(E, "propTypes", {
                  enumerable: !0
                });
              }
            }
          });
        }
        return E;
      }
      function On(a) {
        a != null && a.$$typeof === x ? W("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof a != "function" ? W("forwardRef requires a render function but was given %s.", a === null ? "null" : typeof a) : a.length !== 0 && a.length !== 2 && W("forwardRef render functions accept exactly two parameters: props and ref. %s", a.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."), a != null && (a.defaultProps != null || a.propTypes != null) && W("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
        var l = {
          $$typeof: v,
          render: a
        };
        {
          var E;
          Object.defineProperty(l, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return E;
            },
            set: function(S) {
              E = S, !a.name && !a.displayName && (a.displayName = S);
            }
          });
        }
        return l;
      }
      var f;
      f = Symbol.for("react.module.reference");
      function w(a) {
        return !!(typeof a == "string" || typeof a == "function" || a === i || a === c || ee || a === s || a === g || a === b || Q || a === u || ue || pe || te || typeof a == "object" && a !== null && (a.$$typeof === _ || a.$$typeof === x || a.$$typeof === p || a.$$typeof === m || a.$$typeof === v || // This needs to include all possible module reference object
        // types supported by any Flight configuration anywhere since
        // we don't know which Flight build this will end up being used
        // with.
        a.$$typeof === f || a.getModuleId !== void 0));
      }
      function V(a, l) {
        w(a) || W("memo: The first argument must be a component. Instead received: %s", a === null ? "null" : typeof a);
        var E = {
          $$typeof: x,
          type: a,
          compare: l === void 0 ? null : l
        };
        {
          var S;
          Object.defineProperty(E, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return S;
            },
            set: function(M) {
              S = M, !a.name && !a.displayName && (a.displayName = M);
            }
          });
        }
        return E;
      }
      function q() {
        var a = j.current;
        return a === null && W(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`), a;
      }
      function le(a) {
        var l = q();
        if (a._context !== void 0) {
          var E = a._context;
          E.Consumer === a ? W("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?") : E.Provider === a && W("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
        }
        return l.useContext(a);
      }
      function Ee(a) {
        var l = q();
        return l.useState(a);
      }
      function ie(a, l, E) {
        var S = q();
        return S.useReducer(a, l, E);
      }
      function re(a) {
        var l = q();
        return l.useRef(a);
      }
      function ze(a, l) {
        var E = q();
        return E.useEffect(a, l);
      }
      function we(a, l) {
        var E = q();
        return E.useInsertionEffect(a, l);
      }
      function ke(a, l) {
        var E = q();
        return E.useLayoutEffect(a, l);
      }
      function Je(a, l) {
        var E = q();
        return E.useCallback(a, l);
      }
      function Rt(a, l) {
        var E = q();
        return E.useMemo(a, l);
      }
      function ht(a, l, E) {
        var S = q();
        return S.useImperativeHandle(a, l, E);
      }
      function We(a, l) {
        {
          var E = q();
          return E.useDebugValue(a, l);
        }
      }
      function sr() {
        var a = q();
        return a.useTransition();
      }
      function wn(a) {
        var l = q();
        return l.useDeferredValue(a);
      }
      function Pn() {
        var a = q();
        return a.useId();
      }
      function Qi(a, l, E) {
        var S = q();
        return S.useSyncExternalStore(a, l, E);
      }
      var ur = 0, Po, $o, ko, Ao, Mo, Io, jo;
      function No() {
      }
      No.__reactDisabledLog = !0;
      function es() {
        {
          if (ur === 0) {
            Po = console.log, $o = console.info, ko = console.warn, Ao = console.error, Mo = console.group, Io = console.groupCollapsed, jo = console.groupEnd;
            var a = {
              configurable: !0,
              enumerable: !0,
              value: No,
              writable: !0
            };
            Object.defineProperties(console, {
              info: a,
              log: a,
              warn: a,
              error: a,
              group: a,
              groupCollapsed: a,
              groupEnd: a
            });
          }
          ur++;
        }
      }
      function ts() {
        {
          if (ur--, ur === 0) {
            var a = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: T({}, a, {
                value: Po
              }),
              info: T({}, a, {
                value: $o
              }),
              warn: T({}, a, {
                value: ko
              }),
              error: T({}, a, {
                value: Ao
              }),
              group: T({}, a, {
                value: Mo
              }),
              groupCollapsed: T({}, a, {
                value: Io
              }),
              groupEnd: T({}, a, {
                value: jo
              })
            });
          }
          ur < 0 && W("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var $n = oe.ReactCurrentDispatcher, kn;
      function Ir(a, l, E) {
        {
          if (kn === void 0)
            try {
              throw Error();
            } catch (M) {
              var S = M.stack.trim().match(/\n( *(at )?)/);
              kn = S && S[1] || "";
            }
          return `
` + kn + a;
        }
      }
      var An = !1, jr;
      {
        var rs = typeof WeakMap == "function" ? WeakMap : Map;
        jr = new rs();
      }
      function Do(a, l) {
        if (!a || An)
          return "";
        {
          var E = jr.get(a);
          if (E !== void 0)
            return E;
        }
        var S;
        An = !0;
        var M = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var X;
        X = $n.current, $n.current = null, es();
        try {
          if (l) {
            var K = function() {
              throw Error();
            };
            if (Object.defineProperty(K.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(K, []);
              } catch (Ve) {
                S = Ve;
              }
              Reflect.construct(a, [], K);
            } else {
              try {
                K.call();
              } catch (Ve) {
                S = Ve;
              }
              a.call(K.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (Ve) {
              S = Ve;
            }
            a();
          }
        } catch (Ve) {
          if (Ve && S && typeof Ve.stack == "string") {
            for (var Z = Ve.stack.split(`
`), ce = S.stack.split(`
`), Re = Z.length - 1, Se = ce.length - 1; Re >= 1 && Se >= 0 && Z[Re] !== ce[Se]; )
              Se--;
            for (; Re >= 1 && Se >= 0; Re--, Se--)
              if (Z[Re] !== ce[Se]) {
                if (Re !== 1 || Se !== 1)
                  do
                    if (Re--, Se--, Se < 0 || Z[Re] !== ce[Se]) {
                      var xe = `
` + Z[Re].replace(" at new ", " at ");
                      return a.displayName && xe.includes("<anonymous>") && (xe = xe.replace("<anonymous>", a.displayName)), typeof a == "function" && jr.set(a, xe), xe;
                    }
                  while (Re >= 1 && Se >= 0);
                break;
              }
          }
        } finally {
          An = !1, $n.current = X, ts(), Error.prepareStackTrace = M;
        }
        var Pe = a ? a.displayName || a.name : "", Ne = Pe ? Ir(Pe) : "";
        return typeof a == "function" && jr.set(a, Ne), Ne;
      }
      function ns(a, l, E) {
        return Do(a, !1);
      }
      function os(a) {
        var l = a.prototype;
        return !!(l && l.isReactComponent);
      }
      function Nr(a, l, E) {
        if (a == null)
          return "";
        if (typeof a == "function")
          return Do(a, os(a));
        if (typeof a == "string")
          return Ir(a);
        switch (a) {
          case g:
            return Ir("Suspense");
          case b:
            return Ir("SuspenseList");
        }
        if (typeof a == "object")
          switch (a.$$typeof) {
            case v:
              return ns(a.render);
            case x:
              return Nr(a.type, l, E);
            case _: {
              var S = a, M = S._payload, X = S._init;
              try {
                return Nr(X(M), l, E);
              } catch {
              }
            }
          }
        return "";
      }
      var Fo = {}, Lo = oe.ReactDebugCurrentFrame;
      function Dr(a) {
        if (a) {
          var l = a._owner, E = Nr(a.type, a._source, l ? l.type : null);
          Lo.setExtraStackFrame(E);
        } else
          Lo.setExtraStackFrame(null);
      }
      function as(a, l, E, S, M) {
        {
          var X = Function.call.bind(st);
          for (var K in a)
            if (X(a, K)) {
              var Z = void 0;
              try {
                if (typeof a[K] != "function") {
                  var ce = Error((S || "React class") + ": " + E + " type `" + K + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof a[K] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw ce.name = "Invariant Violation", ce;
                }
                Z = a[K](l, K, S, E, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (Re) {
                Z = Re;
              }
              Z && !(Z instanceof Error) && (Dr(M), W("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", S || "React class", E, K, typeof Z), Dr(null)), Z instanceof Error && !(Z.message in Fo) && (Fo[Z.message] = !0, Dr(M), W("Failed %s type: %s", E, Z.message), Dr(null));
            }
        }
      }
      function Bt(a) {
        if (a) {
          var l = a._owner, E = Nr(a.type, a._source, l ? l.type : null);
          be(E);
        } else
          be(null);
      }
      var Mn;
      Mn = !1;
      function zo() {
        if (N.current) {
          var a = Xe(N.current.type);
          if (a)
            return `

Check the render method of \`` + a + "`.";
        }
        return "";
      }
      function is(a) {
        if (a !== void 0) {
          var l = a.fileName.replace(/^.*[\\\/]/, ""), E = a.lineNumber;
          return `

Check your code at ` + l + ":" + E + ".";
        }
        return "";
      }
      function ss(a) {
        return a != null ? is(a.__source) : "";
      }
      var Vo = {};
      function us(a) {
        var l = zo();
        if (!l) {
          var E = typeof a == "string" ? a : a.displayName || a.name;
          E && (l = `

Check the top-level render call using <` + E + ">.");
        }
        return l;
      }
      function Bo(a, l) {
        if (!(!a._store || a._store.validated || a.key != null)) {
          a._store.validated = !0;
          var E = us(l);
          if (!Vo[E]) {
            Vo[E] = !0;
            var S = "";
            a && a._owner && a._owner !== N.current && (S = " It was passed a child from " + Xe(a._owner.type) + "."), Bt(a), W('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', E, S), Bt(null);
          }
        }
      }
      function Wo(a, l) {
        if (typeof a == "object") {
          if (Oe(a))
            for (var E = 0; E < a.length; E++) {
              var S = a[E];
              _t(S) && Bo(S, l);
            }
          else if (_t(a))
            a._store && (a._store.validated = !0);
          else if (a) {
            var M = D(a);
            if (typeof M == "function" && M !== a.entries)
              for (var X = M.call(a), K; !(K = X.next()).done; )
                _t(K.value) && Bo(K.value, l);
          }
        }
      }
      function Uo(a) {
        {
          var l = a.type;
          if (l == null || typeof l == "string")
            return;
          var E;
          if (typeof l == "function")
            E = l.propTypes;
          else if (typeof l == "object" && (l.$$typeof === v || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          l.$$typeof === x))
            E = l.propTypes;
          else
            return;
          if (E) {
            var S = Xe(l);
            as(E, a.props, "prop", S, a);
          } else if (l.PropTypes !== void 0 && !Mn) {
            Mn = !0;
            var M = Xe(l);
            W("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", M || "Unknown");
          }
          typeof l.getDefaultProps == "function" && !l.getDefaultProps.isReactClassApproved && W("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function cs(a) {
        {
          for (var l = Object.keys(a.props), E = 0; E < l.length; E++) {
            var S = l[E];
            if (S !== "children" && S !== "key") {
              Bt(a), W("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", S), Bt(null);
              break;
            }
          }
          a.ref !== null && (Bt(a), W("Invalid attribute `ref` supplied to `React.Fragment`."), Bt(null));
        }
      }
      function Yo(a, l, E) {
        var S = w(a);
        if (!S) {
          var M = "";
          (a === void 0 || typeof a == "object" && a !== null && Object.keys(a).length === 0) && (M += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var X = ss(l);
          X ? M += X : M += zo();
          var K;
          a === null ? K = "null" : Oe(a) ? K = "array" : a !== void 0 && a.$$typeof === n ? (K = "<" + (Xe(a.type) || "Unknown") + " />", M = " Did you accidentally export a JSX literal instead of a component?") : K = typeof a, W("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", K, M);
        }
        var Z = Ft.apply(this, arguments);
        if (Z == null)
          return Z;
        if (S)
          for (var ce = 2; ce < arguments.length; ce++)
            Wo(arguments[ce], a);
        return a === i ? cs(Z) : Uo(Z), Z;
      }
      var qo = !1;
      function ls(a) {
        var l = Yo.bind(null, a);
        return l.type = a, qo || (qo = !0, ae("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.")), Object.defineProperty(l, "type", {
          enumerable: !1,
          get: function() {
            return ae("Factory.type is deprecated. Access the class directly before passing it to createFactory."), Object.defineProperty(this, "type", {
              value: a
            }), a;
          }
        }), l;
      }
      function fs(a, l, E) {
        for (var S = En.apply(this, arguments), M = 2; M < arguments.length; M++)
          Wo(arguments[M], S.type);
        return Uo(S), S;
      }
      function ds(a, l) {
        var E = $.transition;
        $.transition = {};
        var S = $.transition;
        $.transition._updatedFibers = /* @__PURE__ */ new Set();
        try {
          a();
        } finally {
          if ($.transition = E, E === null && S._updatedFibers) {
            var M = S._updatedFibers.size;
            M > 10 && ae("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), S._updatedFibers.clear();
          }
        }
      }
      var Ko = !1, Fr = null;
      function ps(a) {
        if (Fr === null)
          try {
            var l = ("require" + Math.random()).slice(0, 7), E = e && e[l];
            Fr = E.call(e, "timers").setImmediate;
          } catch {
            Fr = function(M) {
              Ko === !1 && (Ko = !0, typeof MessageChannel > "u" && W("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
              var X = new MessageChannel();
              X.port1.onmessage = M, X.port2.postMessage(void 0);
            };
          }
        return Fr(a);
      }
      var Wt = 0, Go = !1;
      function Ho(a) {
        {
          var l = Wt;
          Wt++, h.current === null && (h.current = []);
          var E = h.isBatchingLegacy, S;
          try {
            if (h.isBatchingLegacy = !0, S = a(), !E && h.didScheduleLegacyUpdate) {
              var M = h.current;
              M !== null && (h.didScheduleLegacyUpdate = !1, Nn(M));
            }
          } catch (Pe) {
            throw Lr(l), Pe;
          } finally {
            h.isBatchingLegacy = E;
          }
          if (S !== null && typeof S == "object" && typeof S.then == "function") {
            var X = S, K = !1, Z = {
              then: function(Pe, Ne) {
                K = !0, X.then(function(Ve) {
                  Lr(l), Wt === 0 ? In(Ve, Pe, Ne) : Pe(Ve);
                }, function(Ve) {
                  Lr(l), Ne(Ve);
                });
              }
            };
            return !Go && typeof Promise < "u" && Promise.resolve().then(function() {
            }).then(function() {
              K || (Go = !0, W("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
            }), Z;
          } else {
            var ce = S;
            if (Lr(l), Wt === 0) {
              var Re = h.current;
              Re !== null && (Nn(Re), h.current = null);
              var Se = {
                then: function(Pe, Ne) {
                  h.current === null ? (h.current = [], In(ce, Pe, Ne)) : Pe(ce);
                }
              };
              return Se;
            } else {
              var xe = {
                then: function(Pe, Ne) {
                  Pe(ce);
                }
              };
              return xe;
            }
          }
        }
      }
      function Lr(a) {
        a !== Wt - 1 && W("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Wt = a;
      }
      function In(a, l, E) {
        {
          var S = h.current;
          if (S !== null)
            try {
              Nn(S), ps(function() {
                S.length === 0 ? (h.current = null, l(a)) : In(a, l, E);
              });
            } catch (M) {
              E(M);
            }
          else
            l(a);
        }
      }
      var jn = !1;
      function Nn(a) {
        if (!jn) {
          jn = !0;
          var l = 0;
          try {
            for (; l < a.length; l++) {
              var E = a[l];
              do
                E = E(!0);
              while (E !== null);
            }
            a.length = 0;
          } catch (S) {
            throw a = a.slice(l + 1), S;
          } finally {
            jn = !1;
          }
        }
      }
      var ms = Yo, ys = fs, hs = ls, vs = {
        map: zt,
        forEach: Tn,
        count: kr,
        toArray: Ar,
        only: Mr
      };
      t.Children = vs, t.Component = A, t.Fragment = i, t.Profiler = c, t.PureComponent = L, t.StrictMode = s, t.Suspense = g, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, t.act = Ho, t.cloneElement = ys, t.createContext = Rn, t.createElement = ms, t.createFactory = hs, t.createRef = $e, t.forwardRef = On, t.isValidElement = _t, t.lazy = Cn, t.memo = V, t.startTransition = ds, t.unstable_act = Ho, t.useCallback = Je, t.useContext = le, t.useDebugValue = We, t.useDeferredValue = wn, t.useEffect = ze, t.useId = Pn, t.useImperativeHandle = ht, t.useInsertionEffect = we, t.useLayoutEffect = ke, t.useMemo = Rt, t.useReducer = ie, t.useRef = re, t.useState = Ee, t.useSyncExternalStore = Qi, t.useTransition = sr, t.version = r, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(pr, pr.exports)), pr.exports;
}
process.env.NODE_ENV === "production" ? Jn.exports = Ts() : Jn.exports = Rs();
var P = Jn.exports;
const Ht = /* @__PURE__ */ Qa(P), Zn = /* @__PURE__ */ _s({
  __proto__: null,
  default: Ht
}, [P]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ta;
function Ss() {
  if (ta) return cr;
  ta = 1;
  var e = P, t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, i = { key: !0, ref: !0, __self: !0, __source: !0 };
  function s(c, p, m) {
    var v, g = {}, b = null, x = null;
    m !== void 0 && (b = "" + m), p.key !== void 0 && (b = "" + p.key), p.ref !== void 0 && (x = p.ref);
    for (v in p) n.call(p, v) && !i.hasOwnProperty(v) && (g[v] = p[v]);
    if (c && c.defaultProps) for (v in p = c.defaultProps, p) g[v] === void 0 && (g[v] = p[v]);
    return { $$typeof: t, type: c, key: b, ref: x, props: g, _owner: o.current };
  }
  return cr.Fragment = r, cr.jsx = s, cr.jsxs = s, cr;
}
var lr = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ra;
function xs() {
  return ra || (ra = 1, process.env.NODE_ENV !== "production" && function() {
    var e = P, t = Symbol.for("react.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), c = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), x = Symbol.for("react.offscreen"), _ = Symbol.iterator, u = "@@iterator";
    function C(f) {
      if (f === null || typeof f != "object")
        return null;
      var w = _ && f[_] || f[u];
      return typeof w == "function" ? w : null;
    }
    var k = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function D(f) {
      {
        for (var w = arguments.length, V = new Array(w > 1 ? w - 1 : 0), q = 1; q < w; q++)
          V[q - 1] = arguments[q];
        j("error", f, V);
      }
    }
    function j(f, w, V) {
      {
        var q = k.ReactDebugCurrentFrame, le = q.getStackAddendum();
        le !== "" && (w += "%s", V = V.concat([le]));
        var Ee = V.map(function(ie) {
          return String(ie);
        });
        Ee.unshift("Warning: " + w), Function.prototype.apply.call(console[f], console, Ee);
      }
    }
    var $ = !1, h = !1, N = !1, B = !1, se = !1, be;
    be = Symbol.for("react.module.reference");
    function ue(f) {
      return !!(typeof f == "string" || typeof f == "function" || f === n || f === i || se || f === o || f === m || f === v || B || f === x || $ || h || N || typeof f == "object" && f !== null && (f.$$typeof === b || f.$$typeof === g || f.$$typeof === s || f.$$typeof === c || f.$$typeof === p || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      f.$$typeof === be || f.getModuleId !== void 0));
    }
    function pe(f, w, V) {
      var q = f.displayName;
      if (q)
        return q;
      var le = w.displayName || w.name || "";
      return le !== "" ? V + "(" + le + ")" : V;
    }
    function te(f) {
      return f.displayName || "Context";
    }
    function Q(f) {
      if (f == null)
        return null;
      if (typeof f.tag == "number" && D("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof f == "function")
        return f.displayName || f.name || null;
      if (typeof f == "string")
        return f;
      switch (f) {
        case n:
          return "Fragment";
        case r:
          return "Portal";
        case i:
          return "Profiler";
        case o:
          return "StrictMode";
        case m:
          return "Suspense";
        case v:
          return "SuspenseList";
      }
      if (typeof f == "object")
        switch (f.$$typeof) {
          case c:
            var w = f;
            return te(w) + ".Consumer";
          case s:
            var V = f;
            return te(V._context) + ".Provider";
          case p:
            return pe(f, f.render, "ForwardRef");
          case g:
            var q = f.displayName || null;
            return q !== null ? q : Q(f.type) || "Memo";
          case b: {
            var le = f, Ee = le._payload, ie = le._init;
            try {
              return Q(ie(Ee));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var ee = Object.assign, oe = 0, ae, W, me, qe, O, d, T;
    function I() {
    }
    I.__reactDisabledLog = !0;
    function A() {
      {
        if (oe === 0) {
          ae = console.log, W = console.info, me = console.warn, qe = console.error, O = console.group, d = console.groupCollapsed, T = console.groupEnd;
          var f = {
            configurable: !0,
            enumerable: !0,
            value: I,
            writable: !0
          };
          Object.defineProperties(console, {
            info: f,
            log: f,
            warn: f,
            error: f,
            group: f,
            groupCollapsed: f,
            groupEnd: f
          });
        }
        oe++;
      }
    }
    function F() {
      {
        if (oe--, oe === 0) {
          var f = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: ee({}, f, {
              value: ae
            }),
            info: ee({}, f, {
              value: W
            }),
            warn: ee({}, f, {
              value: me
            }),
            error: ee({}, f, {
              value: qe
            }),
            group: ee({}, f, {
              value: O
            }),
            groupCollapsed: ee({}, f, {
              value: d
            }),
            groupEnd: ee({}, f, {
              value: T
            })
          });
        }
        oe < 0 && D("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var z = k.ReactCurrentDispatcher, U;
    function Y(f, w, V) {
      {
        if (U === void 0)
          try {
            throw Error();
          } catch (le) {
            var q = le.stack.trim().match(/\n( *(at )?)/);
            U = q && q[1] || "";
          }
        return `
` + U + f;
      }
    }
    var L = !1, G;
    {
      var $e = typeof WeakMap == "function" ? WeakMap : Map;
      G = new $e();
    }
    function R(f, w) {
      if (!f || L)
        return "";
      {
        var V = G.get(f);
        if (V !== void 0)
          return V;
      }
      var q;
      L = !0;
      var le = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var Ee;
      Ee = z.current, z.current = null, A();
      try {
        if (w) {
          var ie = function() {
            throw Error();
          };
          if (Object.defineProperty(ie.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(ie, []);
            } catch (We) {
              q = We;
            }
            Reflect.construct(f, [], ie);
          } else {
            try {
              ie.call();
            } catch (We) {
              q = We;
            }
            f.call(ie.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (We) {
            q = We;
          }
          f();
        }
      } catch (We) {
        if (We && q && typeof We.stack == "string") {
          for (var re = We.stack.split(`
`), ze = q.stack.split(`
`), we = re.length - 1, ke = ze.length - 1; we >= 1 && ke >= 0 && re[we] !== ze[ke]; )
            ke--;
          for (; we >= 1 && ke >= 0; we--, ke--)
            if (re[we] !== ze[ke]) {
              if (we !== 1 || ke !== 1)
                do
                  if (we--, ke--, ke < 0 || re[we] !== ze[ke]) {
                    var Je = `
` + re[we].replace(" at new ", " at ");
                    return f.displayName && Je.includes("<anonymous>") && (Je = Je.replace("<anonymous>", f.displayName)), typeof f == "function" && G.set(f, Je), Je;
                  }
                while (we >= 1 && ke >= 0);
              break;
            }
        }
      } finally {
        L = !1, z.current = Ee, F(), Error.prepareStackTrace = le;
      }
      var Rt = f ? f.displayName || f.name : "", ht = Rt ? Y(Rt) : "";
      return typeof f == "function" && G.set(f, ht), ht;
    }
    function Oe(f, w, V) {
      return R(f, !1);
    }
    function Ke(f) {
      var w = f.prototype;
      return !!(w && w.isReactComponent);
    }
    function He(f, w, V) {
      if (f == null)
        return "";
      if (typeof f == "function")
        return R(f, Ke(f));
      if (typeof f == "string")
        return Y(f);
      switch (f) {
        case m:
          return Y("Suspense");
        case v:
          return Y("SuspenseList");
      }
      if (typeof f == "object")
        switch (f.$$typeof) {
          case p:
            return Oe(f.render);
          case g:
            return He(f.type, w, V);
          case b: {
            var q = f, le = q._payload, Ee = q._init;
            try {
              return He(Ee(le), w, V);
            } catch {
            }
          }
        }
      return "";
    }
    var ct = Object.prototype.hasOwnProperty, pt = {}, Nt = k.ReactDebugCurrentFrame;
    function mt(f) {
      if (f) {
        var w = f._owner, V = He(f.type, f._source, w ? w.type : null);
        Nt.setExtraStackFrame(V);
      } else
        Nt.setExtraStackFrame(null);
    }
    function Xe(f, w, V, q, le) {
      {
        var Ee = Function.call.bind(ct);
        for (var ie in f)
          if (Ee(f, ie)) {
            var re = void 0;
            try {
              if (typeof f[ie] != "function") {
                var ze = Error((q || "React class") + ": " + V + " type `" + ie + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof f[ie] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw ze.name = "Invariant Violation", ze;
              }
              re = f[ie](w, ie, q, V, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (we) {
              re = we;
            }
            re && !(re instanceof Error) && (mt(le), D("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", q || "React class", V, ie, typeof re), mt(null)), re instanceof Error && !(re.message in pt) && (pt[re.message] = !0, mt(le), D("Failed %s type: %s", V, re.message), mt(null));
          }
      }
    }
    var st = Array.isArray;
    function bt(f) {
      return st(f);
    }
    function Dt(f) {
      {
        var w = typeof Symbol == "function" && Symbol.toStringTag, V = w && f[Symbol.toStringTag] || f.constructor.name || "Object";
        return V;
      }
    }
    function yt(f) {
      try {
        return tt(f), !1;
      } catch {
        return !0;
      }
    }
    function tt(f) {
      return "" + f;
    }
    function Ot(f) {
      if (yt(f))
        return D("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Dt(f)), tt(f);
    }
    var Et = k.ReactCurrentOwner, nr = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, J, wt;
    function Pt(f) {
      if (ct.call(f, "ref")) {
        var w = Object.getOwnPropertyDescriptor(f, "ref").get;
        if (w && w.isReactWarning)
          return !1;
      }
      return f.ref !== void 0;
    }
    function Ft(f) {
      if (ct.call(f, "key")) {
        var w = Object.getOwnPropertyDescriptor(f, "key").get;
        if (w && w.isReactWarning)
          return !1;
      }
      return f.key !== void 0;
    }
    function Pr(f, w) {
      typeof f.ref == "string" && Et.current;
    }
    function En(f, w) {
      {
        var V = function() {
          J || (J = !0, D("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", w));
        };
        V.isReactWarning = !0, Object.defineProperty(f, "key", {
          get: V,
          configurable: !0
        });
      }
    }
    function _t(f, w) {
      {
        var V = function() {
          wt || (wt = !0, D("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", w));
        };
        V.isReactWarning = !0, Object.defineProperty(f, "ref", {
          get: V,
          configurable: !0
        });
      }
    }
    var $r = function(f, w, V, q, le, Ee, ie) {
      var re = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: f,
        key: w,
        ref: V,
        props: ie,
        // Record the component responsible for creating this element.
        _owner: Ee
      };
      return re._store = {}, Object.defineProperty(re._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(re, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: q
      }), Object.defineProperty(re, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: le
      }), Object.freeze && (Object.freeze(re.props), Object.freeze(re)), re;
    };
    function _n(f, w, V, q, le) {
      {
        var Ee, ie = {}, re = null, ze = null;
        V !== void 0 && (Ot(V), re = "" + V), Ft(w) && (Ot(w.key), re = "" + w.key), Pt(w) && (ze = w.ref, Pr(w, le));
        for (Ee in w)
          ct.call(w, Ee) && !nr.hasOwnProperty(Ee) && (ie[Ee] = w[Ee]);
        if (f && f.defaultProps) {
          var we = f.defaultProps;
          for (Ee in we)
            ie[Ee] === void 0 && (ie[Ee] = we[Ee]);
        }
        if (re || ze) {
          var ke = typeof f == "function" ? f.displayName || f.name || "Unknown" : f;
          re && En(ie, ke), ze && _t(ie, ke);
        }
        return $r(f, re, ze, le, q, Et.current, ie);
      }
    }
    var or = k.ReactCurrentOwner, ar = k.ReactDebugCurrentFrame;
    function Tt(f) {
      if (f) {
        var w = f._owner, V = He(f.type, f._source, w ? w.type : null);
        ar.setExtraStackFrame(V);
      } else
        ar.setExtraStackFrame(null);
    }
    var Lt;
    Lt = !1;
    function $t(f) {
      return typeof f == "object" && f !== null && f.$$typeof === t;
    }
    function kt() {
      {
        if (or.current) {
          var f = Q(or.current.type);
          if (f)
            return `

Check the render method of \`` + f + "`.";
        }
        return "";
      }
    }
    function zt(f) {
      return "";
    }
    var kr = {};
    function Tn(f) {
      {
        var w = kt();
        if (!w) {
          var V = typeof f == "string" ? f : f.displayName || f.name;
          V && (w = `

Check the top-level render call using <` + V + ">.");
        }
        return w;
      }
    }
    function Ar(f, w) {
      {
        if (!f._store || f._store.validated || f.key != null)
          return;
        f._store.validated = !0;
        var V = Tn(w);
        if (kr[V])
          return;
        kr[V] = !0;
        var q = "";
        f && f._owner && f._owner !== or.current && (q = " It was passed a child from " + Q(f._owner.type) + "."), Tt(f), D('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', V, q), Tt(null);
      }
    }
    function Mr(f, w) {
      {
        if (typeof f != "object")
          return;
        if (bt(f))
          for (var V = 0; V < f.length; V++) {
            var q = f[V];
            $t(q) && Ar(q, w);
          }
        else if ($t(f))
          f._store && (f._store.validated = !0);
        else if (f) {
          var le = C(f);
          if (typeof le == "function" && le !== f.entries)
            for (var Ee = le.call(f), ie; !(ie = Ee.next()).done; )
              $t(ie.value) && Ar(ie.value, w);
        }
      }
    }
    function Rn(f) {
      {
        var w = f.type;
        if (w == null || typeof w == "string")
          return;
        var V;
        if (typeof w == "function")
          V = w.propTypes;
        else if (typeof w == "object" && (w.$$typeof === p || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        w.$$typeof === g))
          V = w.propTypes;
        else
          return;
        if (V) {
          var q = Q(w);
          Xe(V, f.props, "prop", q, f);
        } else if (w.PropTypes !== void 0 && !Lt) {
          Lt = !0;
          var le = Q(w);
          D("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", le || "Unknown");
        }
        typeof w.getDefaultProps == "function" && !w.getDefaultProps.isReactClassApproved && D("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function At(f) {
      {
        for (var w = Object.keys(f.props), V = 0; V < w.length; V++) {
          var q = w[V];
          if (q !== "children" && q !== "key") {
            Tt(f), D("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", q), Tt(null);
            break;
          }
        }
        f.ref !== null && (Tt(f), D("Invalid attribute `ref` supplied to `React.Fragment`."), Tt(null));
      }
    }
    var Vt = {};
    function ir(f, w, V, q, le, Ee) {
      {
        var ie = ue(f);
        if (!ie) {
          var re = "";
          (f === void 0 || typeof f == "object" && f !== null && Object.keys(f).length === 0) && (re += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var ze = zt();
          ze ? re += ze : re += kt();
          var we;
          f === null ? we = "null" : bt(f) ? we = "array" : f !== void 0 && f.$$typeof === t ? (we = "<" + (Q(f.type) || "Unknown") + " />", re = " Did you accidentally export a JSX literal instead of a component?") : we = typeof f, D("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", we, re);
        }
        var ke = _n(f, w, V, le, Ee);
        if (ke == null)
          return ke;
        if (ie) {
          var Je = w.children;
          if (Je !== void 0)
            if (q)
              if (bt(Je)) {
                for (var Rt = 0; Rt < Je.length; Rt++)
                  Mr(Je[Rt], f);
                Object.freeze && Object.freeze(Je);
              } else
                D("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Mr(Je, f);
        }
        if (ct.call(w, "key")) {
          var ht = Q(f), We = Object.keys(w).filter(function(Pn) {
            return Pn !== "key";
          }), sr = We.length > 0 ? "{key: someKey, " + We.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Vt[ht + sr]) {
            var wn = We.length > 0 ? "{" + We.join(": ..., ") + ": ...}" : "{}";
            D(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, sr, ht, wn, ht), Vt[ht + sr] = !0;
          }
        }
        return f === n ? At(ke) : Rn(ke), ke;
      }
    }
    function Sn(f, w, V) {
      return ir(f, w, V, !0);
    }
    function xn(f, w, V) {
      return ir(f, w, V, !1);
    }
    var Cn = xn, On = Sn;
    lr.Fragment = n, lr.jsx = Cn, lr.jsxs = On;
  }()), lr;
}
process.env.NODE_ENV === "production" ? Xn.exports = Ss() : Xn.exports = xs();
var Le = Xn.exports;
const yr = {
  black: "#000",
  white: "#fff"
}, Ut = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, Yt = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, qt = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, Kt = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, Gt = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
}, fr = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, Cs = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
};
function hr(e) {
  let t = "https://mui.com/production-error/?code=" + e;
  for (let r = 1; r < arguments.length; r += 1)
    t += "&args[]=" + encodeURIComponent(arguments[r]);
  return "Minified MUI error #" + e + "; visit " + t + " for the full message.";
}
const Os = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hr
}, Symbol.toStringTag, { value: "Module" })), ei = "$$material";
function H() {
  return H = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, H.apply(null, arguments);
}
function Ge(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function ws(e) {
  if (e.sheet)
    return e.sheet;
  for (var t = 0; t < document.styleSheets.length; t++)
    if (document.styleSheets[t].ownerNode === e)
      return document.styleSheets[t];
}
function Ps(e) {
  var t = document.createElement("style");
  return t.setAttribute("data-emotion", e.key), e.nonce !== void 0 && t.setAttribute("nonce", e.nonce), t.appendChild(document.createTextNode("")), t.setAttribute("data-s", ""), t;
}
var $s = /* @__PURE__ */ function() {
  function e(r) {
    var n = this;
    this._insertTag = function(o) {
      var i;
      n.tags.length === 0 ? n.insertionPoint ? i = n.insertionPoint.nextSibling : n.prepend ? i = n.container.firstChild : i = n.before : i = n.tags[n.tags.length - 1].nextSibling, n.container.insertBefore(o, i), n.tags.push(o);
    }, this.isSpeedy = r.speedy === void 0 ? !0 : r.speedy, this.tags = [], this.ctr = 0, this.nonce = r.nonce, this.key = r.key, this.container = r.container, this.prepend = r.prepend, this.insertionPoint = r.insertionPoint, this.before = null;
  }
  var t = e.prototype;
  return t.hydrate = function(n) {
    n.forEach(this._insertTag);
  }, t.insert = function(n) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(Ps(this));
    var o = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var i = ws(o);
      try {
        i.insertRule(n, i.cssRules.length);
      } catch {
      }
    } else
      o.appendChild(document.createTextNode(n));
    this.ctr++;
  }, t.flush = function() {
    this.tags.forEach(function(n) {
      var o;
      return (o = n.parentNode) == null ? void 0 : o.removeChild(n);
    }), this.tags = [], this.ctr = 0;
  }, e;
}(), Ue = "-ms-", Zr = "-moz-", fe = "-webkit-", ti = "comm", fo = "rule", po = "decl", ks = "@import", ri = "@keyframes", As = "@layer", Ms = Math.abs, on = String.fromCharCode, Is = Object.assign;
function js(e, t) {
  return Be(e, 0) ^ 45 ? (((t << 2 ^ Be(e, 0)) << 2 ^ Be(e, 1)) << 2 ^ Be(e, 2)) << 2 ^ Be(e, 3) : 0;
}
function ni(e) {
  return e.trim();
}
function Ns(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function de(e, t, r) {
  return e.replace(t, r);
}
function Qn(e, t) {
  return e.indexOf(t);
}
function Be(e, t) {
  return e.charCodeAt(t) | 0;
}
function vr(e, t, r) {
  return e.slice(t, r);
}
function lt(e) {
  return e.length;
}
function mo(e) {
  return e.length;
}
function Vr(e, t) {
  return t.push(e), e;
}
function Ds(e, t) {
  return e.map(t).join("");
}
var an = 1, Zt = 1, oi = 0, Ze = 0, De = 0, Qt = "";
function sn(e, t, r, n, o, i, s) {
  return { value: e, root: t, parent: r, type: n, props: o, children: i, line: an, column: Zt, length: s, return: "" };
}
function dr(e, t) {
  return Is(sn("", null, null, "", null, null, 0), e, { length: -e.length }, t);
}
function Fs() {
  return De;
}
function Ls() {
  return De = Ze > 0 ? Be(Qt, --Ze) : 0, Zt--, De === 10 && (Zt = 1, an--), De;
}
function et() {
  return De = Ze < oi ? Be(Qt, Ze++) : 0, Zt++, De === 10 && (Zt = 1, an++), De;
}
function dt() {
  return Be(Qt, Ze);
}
function Kr() {
  return Ze;
}
function Er(e, t) {
  return vr(Qt, e, t);
}
function gr(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function ai(e) {
  return an = Zt = 1, oi = lt(Qt = e), Ze = 0, [];
}
function ii(e) {
  return Qt = "", e;
}
function Gr(e) {
  return ni(Er(Ze - 1, eo(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function zs(e) {
  for (; (De = dt()) && De < 33; )
    et();
  return gr(e) > 2 || gr(De) > 3 ? "" : " ";
}
function Vs(e, t) {
  for (; --t && et() && !(De < 48 || De > 102 || De > 57 && De < 65 || De > 70 && De < 97); )
    ;
  return Er(e, Kr() + (t < 6 && dt() == 32 && et() == 32));
}
function eo(e) {
  for (; et(); )
    switch (De) {
      case e:
        return Ze;
      case 34:
      case 39:
        e !== 34 && e !== 39 && eo(De);
        break;
      case 40:
        e === 41 && eo(e);
        break;
      case 92:
        et();
        break;
    }
  return Ze;
}
function Bs(e, t) {
  for (; et() && e + De !== 57; )
    if (e + De === 84 && dt() === 47)
      break;
  return "/*" + Er(t, Ze - 1) + "*" + on(e === 47 ? e : et());
}
function Ws(e) {
  for (; !gr(dt()); )
    et();
  return Er(e, Ze);
}
function Us(e) {
  return ii(Hr("", null, null, null, [""], e = ai(e), 0, [0], e));
}
function Hr(e, t, r, n, o, i, s, c, p) {
  for (var m = 0, v = 0, g = s, b = 0, x = 0, _ = 0, u = 1, C = 1, k = 1, D = 0, j = "", $ = o, h = i, N = n, B = j; C; )
    switch (_ = D, D = et()) {
      case 40:
        if (_ != 108 && Be(B, g - 1) == 58) {
          Qn(B += de(Gr(D), "&", "&\f"), "&\f") != -1 && (k = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        B += Gr(D);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        B += zs(_);
        break;
      case 92:
        B += Vs(Kr() - 1, 7);
        continue;
      case 47:
        switch (dt()) {
          case 42:
          case 47:
            Vr(Ys(Bs(et(), Kr()), t, r), p);
            break;
          default:
            B += "/";
        }
        break;
      case 123 * u:
        c[m++] = lt(B) * k;
      case 125 * u:
      case 59:
      case 0:
        switch (D) {
          case 0:
          case 125:
            C = 0;
          case 59 + v:
            k == -1 && (B = de(B, /\f/g, "")), x > 0 && lt(B) - g && Vr(x > 32 ? oa(B + ";", n, r, g - 1) : oa(de(B, " ", "") + ";", n, r, g - 2), p);
            break;
          case 59:
            B += ";";
          default:
            if (Vr(N = na(B, t, r, m, v, o, c, j, $ = [], h = [], g), i), D === 123)
              if (v === 0)
                Hr(B, t, N, N, $, i, g, c, h);
              else
                switch (b === 99 && Be(B, 3) === 110 ? 100 : b) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    Hr(e, N, N, n && Vr(na(e, N, N, 0, 0, o, c, j, o, $ = [], g), h), o, h, g, c, n ? $ : h);
                    break;
                  default:
                    Hr(B, N, N, N, [""], h, 0, c, h);
                }
        }
        m = v = x = 0, u = k = 1, j = B = "", g = s;
        break;
      case 58:
        g = 1 + lt(B), x = _;
      default:
        if (u < 1) {
          if (D == 123)
            --u;
          else if (D == 125 && u++ == 0 && Ls() == 125)
            continue;
        }
        switch (B += on(D), D * u) {
          case 38:
            k = v > 0 ? 1 : (B += "\f", -1);
            break;
          case 44:
            c[m++] = (lt(B) - 1) * k, k = 1;
            break;
          case 64:
            dt() === 45 && (B += Gr(et())), b = dt(), v = g = lt(j = B += Ws(Kr())), D++;
            break;
          case 45:
            _ === 45 && lt(B) == 2 && (u = 0);
        }
    }
  return i;
}
function na(e, t, r, n, o, i, s, c, p, m, v) {
  for (var g = o - 1, b = o === 0 ? i : [""], x = mo(b), _ = 0, u = 0, C = 0; _ < n; ++_)
    for (var k = 0, D = vr(e, g + 1, g = Ms(u = s[_])), j = e; k < x; ++k)
      (j = ni(u > 0 ? b[k] + " " + D : de(D, /&\f/g, b[k]))) && (p[C++] = j);
  return sn(e, t, r, o === 0 ? fo : c, p, m, v);
}
function Ys(e, t, r) {
  return sn(e, t, r, ti, on(Fs()), vr(e, 2, -2), 0);
}
function oa(e, t, r, n) {
  return sn(e, t, r, po, vr(e, 0, n), vr(e, n + 1, -1), n);
}
function Xt(e, t) {
  for (var r = "", n = mo(e), o = 0; o < n; o++)
    r += t(e[o], o, e, t) || "";
  return r;
}
function qs(e, t, r, n) {
  switch (e.type) {
    case As:
      if (e.children.length) break;
    case ks:
    case po:
      return e.return = e.return || e.value;
    case ti:
      return "";
    case ri:
      return e.return = e.value + "{" + Xt(e.children, n) + "}";
    case fo:
      e.value = e.props.join(",");
  }
  return lt(r = Xt(e.children, n)) ? e.return = e.value + "{" + r + "}" : "";
}
function Ks(e) {
  var t = mo(e);
  return function(r, n, o, i) {
    for (var s = "", c = 0; c < t; c++)
      s += e[c](r, n, o, i) || "";
    return s;
  };
}
function Gs(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function si(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(r) {
    return t[r] === void 0 && (t[r] = e(r)), t[r];
  };
}
var Hs = function(t, r, n) {
  for (var o = 0, i = 0; o = i, i = dt(), o === 38 && i === 12 && (r[n] = 1), !gr(i); )
    et();
  return Er(t, Ze);
}, Xs = function(t, r) {
  var n = -1, o = 44;
  do
    switch (gr(o)) {
      case 0:
        o === 38 && dt() === 12 && (r[n] = 1), t[n] += Hs(Ze - 1, r, n);
        break;
      case 2:
        t[n] += Gr(o);
        break;
      case 4:
        if (o === 44) {
          t[++n] = dt() === 58 ? "&\f" : "", r[n] = t[n].length;
          break;
        }
      default:
        t[n] += on(o);
    }
  while (o = et());
  return t;
}, Js = function(t, r) {
  return ii(Xs(ai(t), r));
}, aa = /* @__PURE__ */ new WeakMap(), Zs = function(t) {
  if (!(t.type !== "rule" || !t.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  t.length < 1)) {
    for (var r = t.value, n = t.parent, o = t.column === n.column && t.line === n.line; n.type !== "rule"; )
      if (n = n.parent, !n) return;
    if (!(t.props.length === 1 && r.charCodeAt(0) !== 58 && !aa.get(n)) && !o) {
      aa.set(t, !0);
      for (var i = [], s = Js(r, i), c = n.props, p = 0, m = 0; p < s.length; p++)
        for (var v = 0; v < c.length; v++, m++)
          t.props[m] = i[p] ? s[p].replace(/&\f/g, c[v]) : c[v] + " " + s[p];
    }
  }
}, Qs = function(t) {
  if (t.type === "decl") {
    var r = t.value;
    // charcode for l
    r.charCodeAt(0) === 108 && // charcode for b
    r.charCodeAt(2) === 98 && (t.return = "", t.value = "");
  }
};
function ui(e, t) {
  switch (js(e, t)) {
    case 5103:
      return fe + "print-" + e + e;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return fe + e + e;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return fe + e + Zr + e + Ue + e + e;
    case 6828:
    case 4268:
      return fe + e + Ue + e + e;
    case 6165:
      return fe + e + Ue + "flex-" + e + e;
    case 5187:
      return fe + e + de(e, /(\w+).+(:[^]+)/, fe + "box-$1$2" + Ue + "flex-$1$2") + e;
    case 5443:
      return fe + e + Ue + "flex-item-" + de(e, /flex-|-self/, "") + e;
    case 4675:
      return fe + e + Ue + "flex-line-pack" + de(e, /align-content|flex-|-self/, "") + e;
    case 5548:
      return fe + e + Ue + de(e, "shrink", "negative") + e;
    case 5292:
      return fe + e + Ue + de(e, "basis", "preferred-size") + e;
    case 6060:
      return fe + "box-" + de(e, "-grow", "") + fe + e + Ue + de(e, "grow", "positive") + e;
    case 4554:
      return fe + de(e, /([^-])(transform)/g, "$1" + fe + "$2") + e;
    case 6187:
      return de(de(de(e, /(zoom-|grab)/, fe + "$1"), /(image-set)/, fe + "$1"), e, "") + e;
    case 5495:
    case 3959:
      return de(e, /(image-set\([^]*)/, fe + "$1$`$1");
    case 4968:
      return de(de(e, /(.+:)(flex-)?(.*)/, fe + "box-pack:$3" + Ue + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + fe + e + e;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return de(e, /(.+)-inline(.+)/, fe + "$1$2") + e;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (lt(e) - 1 - t > 6) switch (Be(e, t + 1)) {
        case 109:
          if (Be(e, t + 4) !== 45) break;
        case 102:
          return de(e, /(.+:)(.+)-([^]+)/, "$1" + fe + "$2-$3$1" + Zr + (Be(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
        case 115:
          return ~Qn(e, "stretch") ? ui(de(e, "stretch", "fill-available"), t) + e : e;
      }
      break;
    case 4949:
      if (Be(e, t + 1) !== 115) break;
    case 6444:
      switch (Be(e, lt(e) - 3 - (~Qn(e, "!important") && 10))) {
        case 107:
          return de(e, ":", ":" + fe) + e;
        case 101:
          return de(e, /(.+:)([^;!]+)(;|!.+)?/, "$1" + fe + (Be(e, 14) === 45 ? "inline-" : "") + "box$3$1" + fe + "$2$3$1" + Ue + "$2box$3") + e;
      }
      break;
    case 5936:
      switch (Be(e, t + 11)) {
        case 114:
          return fe + e + Ue + de(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        case 108:
          return fe + e + Ue + de(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        case 45:
          return fe + e + Ue + de(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
      return fe + e + Ue + e + e;
  }
  return e;
}
var eu = function(t, r, n, o) {
  if (t.length > -1 && !t.return) switch (t.type) {
    case po:
      t.return = ui(t.value, t.length);
      break;
    case ri:
      return Xt([dr(t, {
        value: de(t.value, "@", "@" + fe)
      })], o);
    case fo:
      if (t.length) return Ds(t.props, function(i) {
        switch (Ns(i, /(::plac\w+|:read-\w+)/)) {
          case ":read-only":
          case ":read-write":
            return Xt([dr(t, {
              props: [de(i, /:(read-\w+)/, ":" + Zr + "$1")]
            })], o);
          case "::placeholder":
            return Xt([dr(t, {
              props: [de(i, /:(plac\w+)/, ":" + fe + "input-$1")]
            }), dr(t, {
              props: [de(i, /:(plac\w+)/, ":" + Zr + "$1")]
            }), dr(t, {
              props: [de(i, /:(plac\w+)/, Ue + "input-$1")]
            })], o);
        }
        return "";
      });
  }
}, tu = [eu], ci = function(t) {
  var r = t.key;
  if (r === "css") {
    var n = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(n, function(u) {
      var C = u.getAttribute("data-emotion");
      C.indexOf(" ") !== -1 && (document.head.appendChild(u), u.setAttribute("data-s", ""));
    });
  }
  var o = t.stylisPlugins || tu, i = {}, s, c = [];
  s = t.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + r + ' "]'),
    function(u) {
      for (var C = u.getAttribute("data-emotion").split(" "), k = 1; k < C.length; k++)
        i[C[k]] = !0;
      c.push(u);
    }
  );
  var p, m = [Zs, Qs];
  {
    var v, g = [qs, Gs(function(u) {
      v.insert(u);
    })], b = Ks(m.concat(o, g)), x = function(C) {
      return Xt(Us(C), b);
    };
    p = function(C, k, D, j) {
      v = D, x(C ? C + "{" + k.styles + "}" : k.styles), j && (_.inserted[k.name] = !0);
    };
  }
  var _ = {
    key: r,
    sheet: new $s({
      key: r,
      container: s,
      nonce: t.nonce,
      speedy: t.speedy,
      prepend: t.prepend,
      insertionPoint: t.insertionPoint
    }),
    nonce: t.nonce,
    inserted: i,
    registered: {},
    insert: p
  };
  return _.sheet.hydrate(c), _;
}, to = { exports: {} }, ye = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ia;
function ru() {
  if (ia) return ye;
  ia = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, i = e ? Symbol.for("react.profiler") : 60114, s = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, m = e ? Symbol.for("react.concurrent_mode") : 60111, v = e ? Symbol.for("react.forward_ref") : 60112, g = e ? Symbol.for("react.suspense") : 60113, b = e ? Symbol.for("react.suspense_list") : 60120, x = e ? Symbol.for("react.memo") : 60115, _ = e ? Symbol.for("react.lazy") : 60116, u = e ? Symbol.for("react.block") : 60121, C = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, D = e ? Symbol.for("react.scope") : 60119;
  function j(h) {
    if (typeof h == "object" && h !== null) {
      var N = h.$$typeof;
      switch (N) {
        case t:
          switch (h = h.type, h) {
            case p:
            case m:
            case n:
            case i:
            case o:
            case g:
              return h;
            default:
              switch (h = h && h.$$typeof, h) {
                case c:
                case v:
                case _:
                case x:
                case s:
                  return h;
                default:
                  return N;
              }
          }
        case r:
          return N;
      }
    }
  }
  function $(h) {
    return j(h) === m;
  }
  return ye.AsyncMode = p, ye.ConcurrentMode = m, ye.ContextConsumer = c, ye.ContextProvider = s, ye.Element = t, ye.ForwardRef = v, ye.Fragment = n, ye.Lazy = _, ye.Memo = x, ye.Portal = r, ye.Profiler = i, ye.StrictMode = o, ye.Suspense = g, ye.isAsyncMode = function(h) {
    return $(h) || j(h) === p;
  }, ye.isConcurrentMode = $, ye.isContextConsumer = function(h) {
    return j(h) === c;
  }, ye.isContextProvider = function(h) {
    return j(h) === s;
  }, ye.isElement = function(h) {
    return typeof h == "object" && h !== null && h.$$typeof === t;
  }, ye.isForwardRef = function(h) {
    return j(h) === v;
  }, ye.isFragment = function(h) {
    return j(h) === n;
  }, ye.isLazy = function(h) {
    return j(h) === _;
  }, ye.isMemo = function(h) {
    return j(h) === x;
  }, ye.isPortal = function(h) {
    return j(h) === r;
  }, ye.isProfiler = function(h) {
    return j(h) === i;
  }, ye.isStrictMode = function(h) {
    return j(h) === o;
  }, ye.isSuspense = function(h) {
    return j(h) === g;
  }, ye.isValidElementType = function(h) {
    return typeof h == "string" || typeof h == "function" || h === n || h === m || h === i || h === o || h === g || h === b || typeof h == "object" && h !== null && (h.$$typeof === _ || h.$$typeof === x || h.$$typeof === s || h.$$typeof === c || h.$$typeof === v || h.$$typeof === C || h.$$typeof === k || h.$$typeof === D || h.$$typeof === u);
  }, ye.typeOf = j, ye;
}
var he = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sa;
function nu() {
  return sa || (sa = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, i = e ? Symbol.for("react.profiler") : 60114, s = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, m = e ? Symbol.for("react.concurrent_mode") : 60111, v = e ? Symbol.for("react.forward_ref") : 60112, g = e ? Symbol.for("react.suspense") : 60113, b = e ? Symbol.for("react.suspense_list") : 60120, x = e ? Symbol.for("react.memo") : 60115, _ = e ? Symbol.for("react.lazy") : 60116, u = e ? Symbol.for("react.block") : 60121, C = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, D = e ? Symbol.for("react.scope") : 60119;
    function j(R) {
      return typeof R == "string" || typeof R == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      R === n || R === m || R === i || R === o || R === g || R === b || typeof R == "object" && R !== null && (R.$$typeof === _ || R.$$typeof === x || R.$$typeof === s || R.$$typeof === c || R.$$typeof === v || R.$$typeof === C || R.$$typeof === k || R.$$typeof === D || R.$$typeof === u);
    }
    function $(R) {
      if (typeof R == "object" && R !== null) {
        var Oe = R.$$typeof;
        switch (Oe) {
          case t:
            var Ke = R.type;
            switch (Ke) {
              case p:
              case m:
              case n:
              case i:
              case o:
              case g:
                return Ke;
              default:
                var He = Ke && Ke.$$typeof;
                switch (He) {
                  case c:
                  case v:
                  case _:
                  case x:
                  case s:
                    return He;
                  default:
                    return Oe;
                }
            }
          case r:
            return Oe;
        }
      }
    }
    var h = p, N = m, B = c, se = s, be = t, ue = v, pe = n, te = _, Q = x, ee = r, oe = i, ae = o, W = g, me = !1;
    function qe(R) {
      return me || (me = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), O(R) || $(R) === p;
    }
    function O(R) {
      return $(R) === m;
    }
    function d(R) {
      return $(R) === c;
    }
    function T(R) {
      return $(R) === s;
    }
    function I(R) {
      return typeof R == "object" && R !== null && R.$$typeof === t;
    }
    function A(R) {
      return $(R) === v;
    }
    function F(R) {
      return $(R) === n;
    }
    function z(R) {
      return $(R) === _;
    }
    function U(R) {
      return $(R) === x;
    }
    function Y(R) {
      return $(R) === r;
    }
    function L(R) {
      return $(R) === i;
    }
    function G(R) {
      return $(R) === o;
    }
    function $e(R) {
      return $(R) === g;
    }
    he.AsyncMode = h, he.ConcurrentMode = N, he.ContextConsumer = B, he.ContextProvider = se, he.Element = be, he.ForwardRef = ue, he.Fragment = pe, he.Lazy = te, he.Memo = Q, he.Portal = ee, he.Profiler = oe, he.StrictMode = ae, he.Suspense = W, he.isAsyncMode = qe, he.isConcurrentMode = O, he.isContextConsumer = d, he.isContextProvider = T, he.isElement = I, he.isForwardRef = A, he.isFragment = F, he.isLazy = z, he.isMemo = U, he.isPortal = Y, he.isProfiler = L, he.isStrictMode = G, he.isSuspense = $e, he.isValidElementType = j, he.typeOf = $;
  }()), he;
}
process.env.NODE_ENV === "production" ? to.exports = ru() : to.exports = nu();
var ou = to.exports, li = ou, au = {
  $$typeof: !0,
  render: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0
}, iu = {
  $$typeof: !0,
  compare: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0,
  type: !0
}, fi = {};
fi[li.ForwardRef] = au;
fi[li.Memo] = iu;
var su = !0;
function di(e, t, r) {
  var n = "";
  return r.split(" ").forEach(function(o) {
    e[o] !== void 0 ? t.push(e[o] + ";") : o && (n += o + " ");
  }), n;
}
var yo = function(t, r, n) {
  var o = t.key + "-" + r.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (n === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  su === !1) && t.registered[o] === void 0 && (t.registered[o] = r.styles);
}, ho = function(t, r, n) {
  yo(t, r, n);
  var o = t.key + "-" + r.name;
  if (t.inserted[r.name] === void 0) {
    var i = r;
    do
      t.insert(r === i ? "." + o : "", i, t.sheet, !0), i = i.next;
    while (i !== void 0);
  }
};
function uu(e) {
  for (var t = 0, r, n = 0, o = e.length; o >= 4; ++n, o -= 4)
    r = e.charCodeAt(n) & 255 | (e.charCodeAt(++n) & 255) << 8 | (e.charCodeAt(++n) & 255) << 16 | (e.charCodeAt(++n) & 255) << 24, r = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16), r ^= /* k >>> r: */
    r >>> 24, t = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  switch (o) {
    case 3:
      t ^= (e.charCodeAt(n + 2) & 255) << 16;
    case 2:
      t ^= (e.charCodeAt(n + 1) & 255) << 8;
    case 1:
      t ^= e.charCodeAt(n) & 255, t = /* Math.imul(h, m): */
      (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  }
  return t ^= t >>> 13, t = /* Math.imul(h, m): */
  (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
var cu = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, lu = /[A-Z]|^ms/g, fu = /_EMO_([^_]+?)_([^]*?)_EMO_/g, pi = function(t) {
  return t.charCodeAt(1) === 45;
}, ua = function(t) {
  return t != null && typeof t != "boolean";
}, Fn = /* @__PURE__ */ si(function(e) {
  return pi(e) ? e : e.replace(lu, "-$&").toLowerCase();
}), ca = function(t, r) {
  switch (t) {
    case "animation":
    case "animationName":
      if (typeof r == "string")
        return r.replace(fu, function(n, o, i) {
          return ft = {
            name: o,
            styles: i,
            next: ft
          }, o;
        });
  }
  return cu[t] !== 1 && !pi(t) && typeof r == "number" && r !== 0 ? r + "px" : r;
};
function br(e, t, r) {
  if (r == null)
    return "";
  var n = r;
  if (n.__emotion_styles !== void 0)
    return n;
  switch (typeof r) {
    case "boolean":
      return "";
    case "object": {
      var o = r;
      if (o.anim === 1)
        return ft = {
          name: o.name,
          styles: o.styles,
          next: ft
        }, o.name;
      var i = r;
      if (i.styles !== void 0) {
        var s = i.next;
        if (s !== void 0)
          for (; s !== void 0; )
            ft = {
              name: s.name,
              styles: s.styles,
              next: ft
            }, s = s.next;
        var c = i.styles + ";";
        return c;
      }
      return du(e, t, r);
    }
    case "function": {
      if (e !== void 0) {
        var p = ft, m = r(e);
        return ft = p, br(e, t, m);
      }
      break;
    }
  }
  var v = r;
  if (t == null)
    return v;
  var g = t[v];
  return g !== void 0 ? g : v;
}
function du(e, t, r) {
  var n = "";
  if (Array.isArray(r))
    for (var o = 0; o < r.length; o++)
      n += br(e, t, r[o]) + ";";
  else
    for (var i in r) {
      var s = r[i];
      if (typeof s != "object") {
        var c = s;
        t != null && t[c] !== void 0 ? n += i + "{" + t[c] + "}" : ua(c) && (n += Fn(i) + ":" + ca(i, c) + ";");
      } else if (Array.isArray(s) && typeof s[0] == "string" && (t == null || t[s[0]] === void 0))
        for (var p = 0; p < s.length; p++)
          ua(s[p]) && (n += Fn(i) + ":" + ca(i, s[p]) + ";");
      else {
        var m = br(e, t, s);
        switch (i) {
          case "animation":
          case "animationName": {
            n += Fn(i) + ":" + m + ";";
            break;
          }
          default:
            n += i + "{" + m + "}";
        }
      }
    }
  return n;
}
var la = /label:\s*([^\s;{]+)\s*(;|$)/g, ft;
function _r(e, t, r) {
  if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0)
    return e[0];
  var n = !0, o = "";
  ft = void 0;
  var i = e[0];
  if (i == null || i.raw === void 0)
    n = !1, o += br(r, t, i);
  else {
    var s = i;
    o += s[0];
  }
  for (var c = 1; c < e.length; c++)
    if (o += br(r, t, e[c]), n) {
      var p = i;
      o += p[c];
    }
  la.lastIndex = 0;
  for (var m = "", v; (v = la.exec(o)) !== null; )
    m += "-" + v[1];
  var g = uu(o) + m;
  return {
    name: g,
    styles: o,
    next: ft
  };
}
var pu = function(t) {
  return t();
}, mi = Zn.useInsertionEffect ? Zn.useInsertionEffect : !1, yi = mi || pu, fa = mi || P.useLayoutEffect, hi = /* @__PURE__ */ P.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ ci({
    key: "css"
  }) : null
), mu = hi.Provider, vo = function(t) {
  return /* @__PURE__ */ P.forwardRef(function(r, n) {
    var o = P.useContext(hi);
    return t(r, o, n);
  });
}, Tr = /* @__PURE__ */ P.createContext({}), go = {}.hasOwnProperty, ro = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", yu = function(t, r) {
  var n = {};
  for (var o in r)
    go.call(r, o) && (n[o] = r[o]);
  return n[ro] = t, n;
}, hu = function(t) {
  var r = t.cache, n = t.serialized, o = t.isStringTag;
  return yo(r, n, o), yi(function() {
    return ho(r, n, o);
  }), null;
}, vu = /* @__PURE__ */ vo(function(e, t, r) {
  var n = e.css;
  typeof n == "string" && t.registered[n] !== void 0 && (n = t.registered[n]);
  var o = e[ro], i = [n], s = "";
  typeof e.className == "string" ? s = di(t.registered, i, e.className) : e.className != null && (s = e.className + " ");
  var c = _r(i, void 0, P.useContext(Tr));
  s += t.key + "-" + c.name;
  var p = {};
  for (var m in e)
    go.call(e, m) && m !== "css" && m !== ro && (p[m] = e[m]);
  return p.className = s, r && (p.ref = r), /* @__PURE__ */ P.createElement(P.Fragment, null, /* @__PURE__ */ P.createElement(hu, {
    cache: t,
    serialized: c,
    isStringTag: typeof o == "string"
  }), /* @__PURE__ */ P.createElement(o, p));
}), gu = vu, Ln = { exports: {} }, da;
function vi() {
  return da || (da = 1, function(e) {
    function t() {
      return e.exports = t = Object.assign ? Object.assign.bind() : function(r) {
        for (var n = 1; n < arguments.length; n++) {
          var o = arguments[n];
          for (var i in o) ({}).hasOwnProperty.call(o, i) && (r[i] = o[i]);
        }
        return r;
      }, e.exports.__esModule = !0, e.exports.default = e.exports, t.apply(null, arguments);
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }(Ln)), Ln.exports;
}
vi();
var pa = function(t, r) {
  var n = arguments;
  if (r == null || !go.call(r, "css"))
    return P.createElement.apply(void 0, n);
  var o = n.length, i = new Array(o);
  i[0] = gu, i[1] = yu(t, r);
  for (var s = 2; s < o; s++)
    i[s] = n[s];
  return P.createElement.apply(null, i);
};
(function(e) {
  var t;
  t || (t = e.JSX || (e.JSX = {}));
})(pa || (pa = {}));
var bu = /* @__PURE__ */ vo(function(e, t) {
  var r = e.styles, n = _r([r], void 0, P.useContext(Tr)), o = P.useRef();
  return fa(function() {
    var i = t.key + "-global", s = new t.sheet.constructor({
      key: i,
      nonce: t.sheet.nonce,
      container: t.sheet.container,
      speedy: t.sheet.isSpeedy
    }), c = !1, p = document.querySelector('style[data-emotion="' + i + " " + n.name + '"]');
    return t.sheet.tags.length && (s.before = t.sheet.tags[0]), p !== null && (c = !0, p.setAttribute("data-emotion", i), s.hydrate([p])), o.current = [s, c], function() {
      s.flush();
    };
  }, [t]), fa(function() {
    var i = o.current, s = i[0], c = i[1];
    if (c) {
      i[1] = !1;
      return;
    }
    if (n.next !== void 0 && ho(t, n.next, !0), s.tags.length) {
      var p = s.tags[s.tags.length - 1].nextElementSibling;
      s.before = p, s.flush();
    }
    t.insert("", n, s, !1);
  }, [t, n.name]), null;
});
function gi() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return _r(t);
}
function un() {
  var e = gi.apply(void 0, arguments), t = "animation-" + e.name;
  return {
    name: t,
    styles: "@keyframes " + t + "{" + e.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var Eu = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, _u = /* @__PURE__ */ si(
  function(e) {
    return Eu.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  }
  /* Z+1 */
), Tu = _u, Ru = function(t) {
  return t !== "theme";
}, ma = function(t) {
  return typeof t == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  t.charCodeAt(0) > 96 ? Tu : Ru;
}, ya = function(t, r, n) {
  var o;
  if (r) {
    var i = r.shouldForwardProp;
    o = t.__emotion_forwardProp && i ? function(s) {
      return t.__emotion_forwardProp(s) && i(s);
    } : i;
  }
  return typeof o != "function" && n && (o = t.__emotion_forwardProp), o;
}, Su = function(t) {
  var r = t.cache, n = t.serialized, o = t.isStringTag;
  return yo(r, n, o), yi(function() {
    return ho(r, n, o);
  }), null;
}, xu = function e(t, r) {
  var n = t.__emotion_real === t, o = n && t.__emotion_base || t, i, s;
  r !== void 0 && (i = r.label, s = r.target);
  var c = ya(t, r, n), p = c || ma(o), m = !p("as");
  return function() {
    var v = arguments, g = n && t.__emotion_styles !== void 0 ? t.__emotion_styles.slice(0) : [];
    if (i !== void 0 && g.push("label:" + i + ";"), v[0] == null || v[0].raw === void 0)
      g.push.apply(g, v);
    else {
      var b = v[0];
      g.push(b[0]);
      for (var x = v.length, _ = 1; _ < x; _++)
        g.push(v[_], b[_]);
    }
    var u = vo(function(C, k, D) {
      var j = m && C.as || o, $ = "", h = [], N = C;
      if (C.theme == null) {
        N = {};
        for (var B in C)
          N[B] = C[B];
        N.theme = P.useContext(Tr);
      }
      typeof C.className == "string" ? $ = di(k.registered, h, C.className) : C.className != null && ($ = C.className + " ");
      var se = _r(g.concat(h), k.registered, N);
      $ += k.key + "-" + se.name, s !== void 0 && ($ += " " + s);
      var be = m && c === void 0 ? ma(j) : p, ue = {};
      for (var pe in C)
        m && pe === "as" || be(pe) && (ue[pe] = C[pe]);
      return ue.className = $, D && (ue.ref = D), /* @__PURE__ */ P.createElement(P.Fragment, null, /* @__PURE__ */ P.createElement(Su, {
        cache: k,
        serialized: se,
        isStringTag: typeof j == "string"
      }), /* @__PURE__ */ P.createElement(j, ue));
    });
    return u.displayName = i !== void 0 ? i : "Styled(" + (typeof o == "string" ? o : o.displayName || o.name || "Component") + ")", u.defaultProps = t.defaultProps, u.__emotion_real = u, u.__emotion_base = o, u.__emotion_styles = g, u.__emotion_forwardProp = c, Object.defineProperty(u, "toString", {
      value: function() {
        return "." + s;
      }
    }), u.withComponent = function(C, k) {
      var D = e(C, H({}, r, k, {
        shouldForwardProp: ya(u, k, !0)
      }));
      return D.apply(void 0, g);
    }, u;
  };
}, Cu = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], no = xu.bind(null);
Cu.forEach(function(e) {
  no[e] = no(e);
});
var oo = { exports: {} }, Br = { exports: {} }, ve = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ha;
function Ou() {
  if (ha) return ve;
  ha = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, i = e ? Symbol.for("react.profiler") : 60114, s = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, m = e ? Symbol.for("react.concurrent_mode") : 60111, v = e ? Symbol.for("react.forward_ref") : 60112, g = e ? Symbol.for("react.suspense") : 60113, b = e ? Symbol.for("react.suspense_list") : 60120, x = e ? Symbol.for("react.memo") : 60115, _ = e ? Symbol.for("react.lazy") : 60116, u = e ? Symbol.for("react.block") : 60121, C = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, D = e ? Symbol.for("react.scope") : 60119;
  function j(h) {
    if (typeof h == "object" && h !== null) {
      var N = h.$$typeof;
      switch (N) {
        case t:
          switch (h = h.type, h) {
            case p:
            case m:
            case n:
            case i:
            case o:
            case g:
              return h;
            default:
              switch (h = h && h.$$typeof, h) {
                case c:
                case v:
                case _:
                case x:
                case s:
                  return h;
                default:
                  return N;
              }
          }
        case r:
          return N;
      }
    }
  }
  function $(h) {
    return j(h) === m;
  }
  return ve.AsyncMode = p, ve.ConcurrentMode = m, ve.ContextConsumer = c, ve.ContextProvider = s, ve.Element = t, ve.ForwardRef = v, ve.Fragment = n, ve.Lazy = _, ve.Memo = x, ve.Portal = r, ve.Profiler = i, ve.StrictMode = o, ve.Suspense = g, ve.isAsyncMode = function(h) {
    return $(h) || j(h) === p;
  }, ve.isConcurrentMode = $, ve.isContextConsumer = function(h) {
    return j(h) === c;
  }, ve.isContextProvider = function(h) {
    return j(h) === s;
  }, ve.isElement = function(h) {
    return typeof h == "object" && h !== null && h.$$typeof === t;
  }, ve.isForwardRef = function(h) {
    return j(h) === v;
  }, ve.isFragment = function(h) {
    return j(h) === n;
  }, ve.isLazy = function(h) {
    return j(h) === _;
  }, ve.isMemo = function(h) {
    return j(h) === x;
  }, ve.isPortal = function(h) {
    return j(h) === r;
  }, ve.isProfiler = function(h) {
    return j(h) === i;
  }, ve.isStrictMode = function(h) {
    return j(h) === o;
  }, ve.isSuspense = function(h) {
    return j(h) === g;
  }, ve.isValidElementType = function(h) {
    return typeof h == "string" || typeof h == "function" || h === n || h === m || h === i || h === o || h === g || h === b || typeof h == "object" && h !== null && (h.$$typeof === _ || h.$$typeof === x || h.$$typeof === s || h.$$typeof === c || h.$$typeof === v || h.$$typeof === C || h.$$typeof === k || h.$$typeof === D || h.$$typeof === u);
  }, ve.typeOf = j, ve;
}
var ge = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var va;
function wu() {
  return va || (va = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, o = e ? Symbol.for("react.strict_mode") : 60108, i = e ? Symbol.for("react.profiler") : 60114, s = e ? Symbol.for("react.provider") : 60109, c = e ? Symbol.for("react.context") : 60110, p = e ? Symbol.for("react.async_mode") : 60111, m = e ? Symbol.for("react.concurrent_mode") : 60111, v = e ? Symbol.for("react.forward_ref") : 60112, g = e ? Symbol.for("react.suspense") : 60113, b = e ? Symbol.for("react.suspense_list") : 60120, x = e ? Symbol.for("react.memo") : 60115, _ = e ? Symbol.for("react.lazy") : 60116, u = e ? Symbol.for("react.block") : 60121, C = e ? Symbol.for("react.fundamental") : 60117, k = e ? Symbol.for("react.responder") : 60118, D = e ? Symbol.for("react.scope") : 60119;
    function j(R) {
      return typeof R == "string" || typeof R == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      R === n || R === m || R === i || R === o || R === g || R === b || typeof R == "object" && R !== null && (R.$$typeof === _ || R.$$typeof === x || R.$$typeof === s || R.$$typeof === c || R.$$typeof === v || R.$$typeof === C || R.$$typeof === k || R.$$typeof === D || R.$$typeof === u);
    }
    function $(R) {
      if (typeof R == "object" && R !== null) {
        var Oe = R.$$typeof;
        switch (Oe) {
          case t:
            var Ke = R.type;
            switch (Ke) {
              case p:
              case m:
              case n:
              case i:
              case o:
              case g:
                return Ke;
              default:
                var He = Ke && Ke.$$typeof;
                switch (He) {
                  case c:
                  case v:
                  case _:
                  case x:
                  case s:
                    return He;
                  default:
                    return Oe;
                }
            }
          case r:
            return Oe;
        }
      }
    }
    var h = p, N = m, B = c, se = s, be = t, ue = v, pe = n, te = _, Q = x, ee = r, oe = i, ae = o, W = g, me = !1;
    function qe(R) {
      return me || (me = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), O(R) || $(R) === p;
    }
    function O(R) {
      return $(R) === m;
    }
    function d(R) {
      return $(R) === c;
    }
    function T(R) {
      return $(R) === s;
    }
    function I(R) {
      return typeof R == "object" && R !== null && R.$$typeof === t;
    }
    function A(R) {
      return $(R) === v;
    }
    function F(R) {
      return $(R) === n;
    }
    function z(R) {
      return $(R) === _;
    }
    function U(R) {
      return $(R) === x;
    }
    function Y(R) {
      return $(R) === r;
    }
    function L(R) {
      return $(R) === i;
    }
    function G(R) {
      return $(R) === o;
    }
    function $e(R) {
      return $(R) === g;
    }
    ge.AsyncMode = h, ge.ConcurrentMode = N, ge.ContextConsumer = B, ge.ContextProvider = se, ge.Element = be, ge.ForwardRef = ue, ge.Fragment = pe, ge.Lazy = te, ge.Memo = Q, ge.Portal = ee, ge.Profiler = oe, ge.StrictMode = ae, ge.Suspense = W, ge.isAsyncMode = qe, ge.isConcurrentMode = O, ge.isContextConsumer = d, ge.isContextProvider = T, ge.isElement = I, ge.isForwardRef = A, ge.isFragment = F, ge.isLazy = z, ge.isMemo = U, ge.isPortal = Y, ge.isProfiler = L, ge.isStrictMode = G, ge.isSuspense = $e, ge.isValidElementType = j, ge.typeOf = $;
  }()), ge;
}
var ga;
function bi() {
  return ga || (ga = 1, process.env.NODE_ENV === "production" ? Br.exports = Ou() : Br.exports = wu()), Br.exports;
}
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var zn, ba;
function Pu() {
  if (ba) return zn;
  ba = 1;
  var e = Object.getOwnPropertySymbols, t = Object.prototype.hasOwnProperty, r = Object.prototype.propertyIsEnumerable;
  function n(i) {
    if (i == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(i);
  }
  function o() {
    try {
      if (!Object.assign)
        return !1;
      var i = new String("abc");
      if (i[5] = "de", Object.getOwnPropertyNames(i)[0] === "5")
        return !1;
      for (var s = {}, c = 0; c < 10; c++)
        s["_" + String.fromCharCode(c)] = c;
      var p = Object.getOwnPropertyNames(s).map(function(v) {
        return s[v];
      });
      if (p.join("") !== "0123456789")
        return !1;
      var m = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(v) {
        m[v] = v;
      }), Object.keys(Object.assign({}, m)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return zn = o() ? Object.assign : function(i, s) {
    for (var c, p = n(i), m, v = 1; v < arguments.length; v++) {
      c = Object(arguments[v]);
      for (var g in c)
        t.call(c, g) && (p[g] = c[g]);
      if (e) {
        m = e(c);
        for (var b = 0; b < m.length; b++)
          r.call(c, m[b]) && (p[m[b]] = c[m[b]]);
      }
    }
    return p;
  }, zn;
}
var Vn, Ea;
function bo() {
  if (Ea) return Vn;
  Ea = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Vn = e, Vn;
}
var Bn, _a;
function Ei() {
  return _a || (_a = 1, Bn = Function.call.bind(Object.prototype.hasOwnProperty)), Bn;
}
var Wn, Ta;
function $u() {
  if (Ta) return Wn;
  Ta = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = bo(), r = {}, n = Ei();
    e = function(i) {
      var s = "Warning: " + i;
      typeof console < "u" && console.error(s);
      try {
        throw new Error(s);
      } catch {
      }
    };
  }
  function o(i, s, c, p, m) {
    if (process.env.NODE_ENV !== "production") {
      for (var v in i)
        if (n(i, v)) {
          var g;
          try {
            if (typeof i[v] != "function") {
              var b = Error(
                (p || "React class") + ": " + c + " type `" + v + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof i[v] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw b.name = "Invariant Violation", b;
            }
            g = i[v](s, v, p, c, null, t);
          } catch (_) {
            g = _;
          }
          if (g && !(g instanceof Error) && e(
            (p || "React class") + ": type specification of " + c + " `" + v + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof g + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), g instanceof Error && !(g.message in r)) {
            r[g.message] = !0;
            var x = m ? m() : "";
            e(
              "Failed " + c + " type: " + g.message + (x ?? "")
            );
          }
        }
    }
  }
  return o.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (r = {});
  }, Wn = o, Wn;
}
var Un, Ra;
function ku() {
  if (Ra) return Un;
  Ra = 1;
  var e = bi(), t = Pu(), r = bo(), n = Ei(), o = $u(), i = function() {
  };
  process.env.NODE_ENV !== "production" && (i = function(c) {
    var p = "Warning: " + c;
    typeof console < "u" && console.error(p);
    try {
      throw new Error(p);
    } catch {
    }
  });
  function s() {
    return null;
  }
  return Un = function(c, p) {
    var m = typeof Symbol == "function" && Symbol.iterator, v = "@@iterator";
    function g(O) {
      var d = O && (m && O[m] || O[v]);
      if (typeof d == "function")
        return d;
    }
    var b = "<<anonymous>>", x = {
      array: k("array"),
      bigint: k("bigint"),
      bool: k("boolean"),
      func: k("function"),
      number: k("number"),
      object: k("object"),
      string: k("string"),
      symbol: k("symbol"),
      any: D(),
      arrayOf: j,
      element: $(),
      elementType: h(),
      instanceOf: N,
      node: ue(),
      objectOf: se,
      oneOf: B,
      oneOfType: be,
      shape: te,
      exact: Q
    };
    function _(O, d) {
      return O === d ? O !== 0 || 1 / O === 1 / d : O !== O && d !== d;
    }
    function u(O, d) {
      this.message = O, this.data = d && typeof d == "object" ? d : {}, this.stack = "";
    }
    u.prototype = Error.prototype;
    function C(O) {
      if (process.env.NODE_ENV !== "production")
        var d = {}, T = 0;
      function I(F, z, U, Y, L, G, $e) {
        if (Y = Y || b, G = G || U, $e !== r) {
          if (p) {
            var R = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw R.name = "Invariant Violation", R;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var Oe = Y + ":" + U;
            !d[Oe] && // Avoid spamming the console because they are often not actionable except for lib authors
            T < 3 && (i(
              "You are manually calling a React.PropTypes validation function for the `" + G + "` prop on `" + Y + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), d[Oe] = !0, T++);
          }
        }
        return z[U] == null ? F ? z[U] === null ? new u("The " + L + " `" + G + "` is marked as required " + ("in `" + Y + "`, but its value is `null`.")) : new u("The " + L + " `" + G + "` is marked as required in " + ("`" + Y + "`, but its value is `undefined`.")) : null : O(z, U, Y, L, G);
      }
      var A = I.bind(null, !1);
      return A.isRequired = I.bind(null, !0), A;
    }
    function k(O) {
      function d(T, I, A, F, z, U) {
        var Y = T[I], L = ae(Y);
        if (L !== O) {
          var G = W(Y);
          return new u(
            "Invalid " + F + " `" + z + "` of type " + ("`" + G + "` supplied to `" + A + "`, expected ") + ("`" + O + "`."),
            { expectedType: O }
          );
        }
        return null;
      }
      return C(d);
    }
    function D() {
      return C(s);
    }
    function j(O) {
      function d(T, I, A, F, z) {
        if (typeof O != "function")
          return new u("Property `" + z + "` of component `" + A + "` has invalid PropType notation inside arrayOf.");
        var U = T[I];
        if (!Array.isArray(U)) {
          var Y = ae(U);
          return new u("Invalid " + F + " `" + z + "` of type " + ("`" + Y + "` supplied to `" + A + "`, expected an array."));
        }
        for (var L = 0; L < U.length; L++) {
          var G = O(U, L, A, F, z + "[" + L + "]", r);
          if (G instanceof Error)
            return G;
        }
        return null;
      }
      return C(d);
    }
    function $() {
      function O(d, T, I, A, F) {
        var z = d[T];
        if (!c(z)) {
          var U = ae(z);
          return new u("Invalid " + A + " `" + F + "` of type " + ("`" + U + "` supplied to `" + I + "`, expected a single ReactElement."));
        }
        return null;
      }
      return C(O);
    }
    function h() {
      function O(d, T, I, A, F) {
        var z = d[T];
        if (!e.isValidElementType(z)) {
          var U = ae(z);
          return new u("Invalid " + A + " `" + F + "` of type " + ("`" + U + "` supplied to `" + I + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return C(O);
    }
    function N(O) {
      function d(T, I, A, F, z) {
        if (!(T[I] instanceof O)) {
          var U = O.name || b, Y = qe(T[I]);
          return new u("Invalid " + F + " `" + z + "` of type " + ("`" + Y + "` supplied to `" + A + "`, expected ") + ("instance of `" + U + "`."));
        }
        return null;
      }
      return C(d);
    }
    function B(O) {
      if (!Array.isArray(O))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? i(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : i("Invalid argument supplied to oneOf, expected an array.")), s;
      function d(T, I, A, F, z) {
        for (var U = T[I], Y = 0; Y < O.length; Y++)
          if (_(U, O[Y]))
            return null;
        var L = JSON.stringify(O, function($e, R) {
          var Oe = W(R);
          return Oe === "symbol" ? String(R) : R;
        });
        return new u("Invalid " + F + " `" + z + "` of value `" + String(U) + "` " + ("supplied to `" + A + "`, expected one of " + L + "."));
      }
      return C(d);
    }
    function se(O) {
      function d(T, I, A, F, z) {
        if (typeof O != "function")
          return new u("Property `" + z + "` of component `" + A + "` has invalid PropType notation inside objectOf.");
        var U = T[I], Y = ae(U);
        if (Y !== "object")
          return new u("Invalid " + F + " `" + z + "` of type " + ("`" + Y + "` supplied to `" + A + "`, expected an object."));
        for (var L in U)
          if (n(U, L)) {
            var G = O(U, L, A, F, z + "." + L, r);
            if (G instanceof Error)
              return G;
          }
        return null;
      }
      return C(d);
    }
    function be(O) {
      if (!Array.isArray(O))
        return process.env.NODE_ENV !== "production" && i("Invalid argument supplied to oneOfType, expected an instance of array."), s;
      for (var d = 0; d < O.length; d++) {
        var T = O[d];
        if (typeof T != "function")
          return i(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + me(T) + " at index " + d + "."
          ), s;
      }
      function I(A, F, z, U, Y) {
        for (var L = [], G = 0; G < O.length; G++) {
          var $e = O[G], R = $e(A, F, z, U, Y, r);
          if (R == null)
            return null;
          R.data && n(R.data, "expectedType") && L.push(R.data.expectedType);
        }
        var Oe = L.length > 0 ? ", expected one of type [" + L.join(", ") + "]" : "";
        return new u("Invalid " + U + " `" + Y + "` supplied to " + ("`" + z + "`" + Oe + "."));
      }
      return C(I);
    }
    function ue() {
      function O(d, T, I, A, F) {
        return ee(d[T]) ? null : new u("Invalid " + A + " `" + F + "` supplied to " + ("`" + I + "`, expected a ReactNode."));
      }
      return C(O);
    }
    function pe(O, d, T, I, A) {
      return new u(
        (O || "React class") + ": " + d + " type `" + T + "." + I + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + A + "`."
      );
    }
    function te(O) {
      function d(T, I, A, F, z) {
        var U = T[I], Y = ae(U);
        if (Y !== "object")
          return new u("Invalid " + F + " `" + z + "` of type `" + Y + "` " + ("supplied to `" + A + "`, expected `object`."));
        for (var L in O) {
          var G = O[L];
          if (typeof G != "function")
            return pe(A, F, z, L, W(G));
          var $e = G(U, L, A, F, z + "." + L, r);
          if ($e)
            return $e;
        }
        return null;
      }
      return C(d);
    }
    function Q(O) {
      function d(T, I, A, F, z) {
        var U = T[I], Y = ae(U);
        if (Y !== "object")
          return new u("Invalid " + F + " `" + z + "` of type `" + Y + "` " + ("supplied to `" + A + "`, expected `object`."));
        var L = t({}, T[I], O);
        for (var G in L) {
          var $e = O[G];
          if (n(O, G) && typeof $e != "function")
            return pe(A, F, z, G, W($e));
          if (!$e)
            return new u(
              "Invalid " + F + " `" + z + "` key `" + G + "` supplied to `" + A + "`.\nBad object: " + JSON.stringify(T[I], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(O), null, "  ")
            );
          var R = $e(U, G, A, F, z + "." + G, r);
          if (R)
            return R;
        }
        return null;
      }
      return C(d);
    }
    function ee(O) {
      switch (typeof O) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !O;
        case "object":
          if (Array.isArray(O))
            return O.every(ee);
          if (O === null || c(O))
            return !0;
          var d = g(O);
          if (d) {
            var T = d.call(O), I;
            if (d !== O.entries) {
              for (; !(I = T.next()).done; )
                if (!ee(I.value))
                  return !1;
            } else
              for (; !(I = T.next()).done; ) {
                var A = I.value;
                if (A && !ee(A[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function oe(O, d) {
      return O === "symbol" ? !0 : d ? d["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && d instanceof Symbol : !1;
    }
    function ae(O) {
      var d = typeof O;
      return Array.isArray(O) ? "array" : O instanceof RegExp ? "object" : oe(d, O) ? "symbol" : d;
    }
    function W(O) {
      if (typeof O > "u" || O === null)
        return "" + O;
      var d = ae(O);
      if (d === "object") {
        if (O instanceof Date)
          return "date";
        if (O instanceof RegExp)
          return "regexp";
      }
      return d;
    }
    function me(O) {
      var d = W(O);
      switch (d) {
        case "array":
        case "object":
          return "an " + d;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + d;
        default:
          return d;
      }
    }
    function qe(O) {
      return !O.constructor || !O.constructor.name ? b : O.constructor.name;
    }
    return x.checkPropTypes = o, x.resetWarningCache = o.resetWarningCache, x.PropTypes = x, x;
  }, Un;
}
var Yn, Sa;
function Au() {
  if (Sa) return Yn;
  Sa = 1;
  var e = bo();
  function t() {
  }
  function r() {
  }
  return r.resetWarningCache = t, Yn = function() {
    function n(s, c, p, m, v, g) {
      if (g !== e) {
        var b = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw b.name = "Invariant Violation", b;
      }
    }
    n.isRequired = n;
    function o() {
      return n;
    }
    var i = {
      array: n,
      bigint: n,
      bool: n,
      func: n,
      number: n,
      object: n,
      string: n,
      symbol: n,
      any: n,
      arrayOf: o,
      element: n,
      elementType: n,
      instanceOf: o,
      node: n,
      objectOf: o,
      oneOf: o,
      oneOfType: o,
      shape: o,
      exact: o,
      checkPropTypes: r,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, Yn;
}
if (process.env.NODE_ENV !== "production") {
  var Mu = bi(), Iu = !0;
  oo.exports = ku()(Mu.isElement, Iu);
} else
  oo.exports = Au()();
var ju = oo.exports;
const y = /* @__PURE__ */ Qa(ju);
function Nu(e, t) {
  const r = ci({
    key: "css",
    prepend: e
  });
  if (t) {
    const n = r.insert;
    r.insert = (...o) => (o[1].styles.match(/^@layer\s+[^{]*$/) || (o[1].styles = `@layer mui {${o[1].styles}}`), n(...o));
  }
  return r;
}
const qn = /* @__PURE__ */ new Map();
function _i(e) {
  const {
    injectFirst: t,
    enableCssLayer: r,
    children: n
  } = e, o = P.useMemo(() => {
    const i = `${t}-${r}`;
    if (typeof document == "object" && qn.has(i))
      return qn.get(i);
    const s = Nu(t, r);
    return qn.set(i, s), s;
  }, [t, r]);
  return t || r ? /* @__PURE__ */ Le.jsx(mu, {
    value: o,
    children: n
  }) : n;
}
process.env.NODE_ENV !== "production" && (_i.propTypes = {
  /**
   * Your component tree.
   */
  children: y.node,
  /**
   * If true, MUI styles are wrapped in CSS `@layer mui` rule.
   * It helps to override MUI styles when using CSS Modules, Tailwind CSS, plain CSS, or any other styling solution.
   */
  enableCssLayer: y.bool,
  /**
   * By default, the styles are injected last in the <head> element of the page.
   * As a result, they gain more specificity than any other style sheet.
   * If you want to override MUI's styles, set this prop.
   */
  injectFirst: y.bool
});
function Du(e) {
  return e == null || Object.keys(e).length === 0;
}
function Ti(e) {
  const {
    styles: t,
    defaultTheme: r = {}
  } = e, n = typeof t == "function" ? (o) => t(Du(o) ? r : o) : t;
  return /* @__PURE__ */ Le.jsx(bu, {
    styles: n
  });
}
process.env.NODE_ENV !== "production" && (Ti.propTypes = {
  defaultTheme: y.object,
  styles: y.oneOfType([y.array, y.string, y.object, y.func])
});
/**
 * @mui/styled-engine v5.18.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function Ri(e, t) {
  const r = no(e, t);
  return process.env.NODE_ENV !== "production" ? (...n) => {
    const o = typeof e == "string" ? `"${e}"` : "component";
    return n.length === 0 ? console.error([`MUI: Seems like you called \`styled(${o})()\` without a \`style\` argument.`, 'You must provide a `styles` argument: `styled("div")(styleYouForgotToPass)`.'].join(`
`)) : n.some((i) => i === void 0) && console.error(`MUI: the styled(${o})(...args) API requires all its args to be defined.`), r(...n);
  } : r;
}
const Fu = (e, t) => {
  Array.isArray(e.__emotion_styles) && (e.__emotion_styles = t(e.__emotion_styles));
}, xa = [];
function Lu(e) {
  return xa[0] = e, _r(xa);
}
const zu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  GlobalStyles: Ti,
  StyledEngineProvider: _i,
  ThemeContext: Tr,
  css: gi,
  default: Ri,
  internal_processStyles: Fu,
  internal_serializeStyles: Lu,
  keyframes: un
}, Symbol.toStringTag, { value: "Module" }));
function St(e) {
  if (typeof e != "object" || e === null)
    return !1;
  const t = Object.getPrototypeOf(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function Si(e) {
  if (/* @__PURE__ */ P.isValidElement(e) || !St(e))
    return e;
  const t = {};
  return Object.keys(e).forEach((r) => {
    t[r] = Si(e[r]);
  }), t;
}
function ut(e, t, r = {
  clone: !0
}) {
  const n = r.clone ? H({}, e) : e;
  return St(e) && St(t) && Object.keys(t).forEach((o) => {
    /* @__PURE__ */ P.isValidElement(t[o]) ? n[o] = t[o] : St(t[o]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(e, o) && St(e[o]) ? n[o] = ut(e[o], t[o], r) : r.clone ? n[o] = St(t[o]) ? Si(t[o]) : t[o] : n[o] = t[o];
  }), n;
}
const Vu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ut,
  isPlainObject: St
}, Symbol.toStringTag, { value: "Module" })), Bu = ["values", "unit", "step"], Wu = (e) => {
  const t = Object.keys(e).map((r) => ({
    key: r,
    val: e[r]
  })) || [];
  return t.sort((r, n) => r.val - n.val), t.reduce((r, n) => H({}, r, {
    [n.key]: n.val
  }), {});
};
function xi(e) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: t = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: r = "px",
    step: n = 5
  } = e, o = Ge(e, Bu), i = Wu(t), s = Object.keys(i);
  function c(b) {
    return `@media (min-width:${typeof t[b] == "number" ? t[b] : b}${r})`;
  }
  function p(b) {
    return `@media (max-width:${(typeof t[b] == "number" ? t[b] : b) - n / 100}${r})`;
  }
  function m(b, x) {
    const _ = s.indexOf(x);
    return `@media (min-width:${typeof t[b] == "number" ? t[b] : b}${r}) and (max-width:${(_ !== -1 && typeof t[s[_]] == "number" ? t[s[_]] : x) - n / 100}${r})`;
  }
  function v(b) {
    return s.indexOf(b) + 1 < s.length ? m(b, s[s.indexOf(b) + 1]) : c(b);
  }
  function g(b) {
    const x = s.indexOf(b);
    return x === 0 ? c(s[1]) : x === s.length - 1 ? p(s[x]) : m(b, s[s.indexOf(b) + 1]).replace("@media", "@media not all and");
  }
  return H({
    keys: s,
    values: i,
    up: c,
    down: p,
    between: m,
    only: v,
    not: g,
    unit: r
  }, o);
}
const Uu = {
  borderRadius: 4
}, Ct = process.env.NODE_ENV !== "production" ? y.oneOfType([y.number, y.string, y.object, y.array]) : {};
function mr(e, t) {
  return t ? ut(e, t, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : e;
}
const Eo = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, Ca = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (e) => `@media (min-width:${Eo[e]}px)`
};
function vt(e, t, r) {
  const n = e.theme || {};
  if (Array.isArray(t)) {
    const i = n.breakpoints || Ca;
    return t.reduce((s, c, p) => (s[i.up(i.keys[p])] = r(t[p]), s), {});
  }
  if (typeof t == "object") {
    const i = n.breakpoints || Ca;
    return Object.keys(t).reduce((s, c) => {
      if (Object.keys(i.values || Eo).indexOf(c) !== -1) {
        const p = i.up(c);
        s[p] = r(t[c], c);
      } else {
        const p = c;
        s[p] = t[p];
      }
      return s;
    }, {});
  }
  return r(t);
}
function Ci(e = {}) {
  var t;
  return ((t = e.keys) == null ? void 0 : t.reduce((n, o) => {
    const i = e.up(o);
    return n[i] = {}, n;
  }, {})) || {};
}
function ao(e, t) {
  return e.reduce((r, n) => {
    const o = r[n];
    return (!o || Object.keys(o).length === 0) && delete r[n], r;
  }, t);
}
function Td(e, ...t) {
  const r = Ci(e), n = [r, ...t].reduce((o, i) => ut(o, i), {});
  return ao(Object.keys(r), n);
}
function Yu(e, t) {
  if (typeof e != "object")
    return {};
  const r = {}, n = Object.keys(t);
  return Array.isArray(e) ? n.forEach((o, i) => {
    i < e.length && (r[o] = !0);
  }) : n.forEach((o) => {
    e[o] != null && (r[o] = !0);
  }), r;
}
function Rd({
  values: e,
  breakpoints: t,
  base: r
}) {
  const n = r || Yu(e, t), o = Object.keys(n);
  if (o.length === 0)
    return e;
  let i;
  return o.reduce((s, c, p) => (Array.isArray(e) ? (s[c] = e[p] != null ? e[p] : e[i], i = p) : typeof e == "object" ? (s[c] = e[c] != null ? e[c] : e[i], i = c) : s[c] = e, s), {});
}
function Fe(e) {
  if (typeof e != "string")
    throw new Error(process.env.NODE_ENV !== "production" ? "MUI: `capitalize(string)` expects a string argument." : hr(7));
  return e.charAt(0).toUpperCase() + e.slice(1);
}
const qu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fe
}, Symbol.toStringTag, { value: "Module" }));
function cn(e, t, r = !0) {
  if (!t || typeof t != "string")
    return null;
  if (e && e.vars && r) {
    const n = `vars.${t}`.split(".").reduce((o, i) => o && o[i] ? o[i] : null, e);
    if (n != null)
      return n;
  }
  return t.split(".").reduce((n, o) => n && n[o] != null ? n[o] : null, e);
}
function Qr(e, t, r, n = r) {
  let o;
  return typeof e == "function" ? o = e(r) : Array.isArray(e) ? o = e[r] || n : o = cn(e, r) || n, t && (o = t(o, n, e)), o;
}
function Ie(e) {
  const {
    prop: t,
    cssProperty: r = e.prop,
    themeKey: n,
    transform: o
  } = e, i = (s) => {
    if (s[t] == null)
      return null;
    const c = s[t], p = s.theme, m = cn(p, n) || {};
    return vt(s, c, (g) => {
      let b = Qr(m, o, g);
      return g === b && typeof g == "string" && (b = Qr(m, o, `${t}${g === "default" ? "" : Fe(g)}`, g)), r === !1 ? b : {
        [r]: b
      };
    });
  };
  return i.propTypes = process.env.NODE_ENV !== "production" ? {
    [t]: Ct
  } : {}, i.filterProps = [t], i;
}
function Ku(e) {
  const t = {};
  return (r) => (t[r] === void 0 && (t[r] = e(r)), t[r]);
}
const Gu = {
  m: "margin",
  p: "padding"
}, Hu = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, Oa = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, Xu = Ku((e) => {
  if (e.length > 2)
    if (Oa[e])
      e = Oa[e];
    else
      return [e];
  const [t, r] = e.split(""), n = Gu[t], o = Hu[r] || "";
  return Array.isArray(o) ? o.map((i) => n + i) : [n + o];
}), ln = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], fn = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"], Ju = [...ln, ...fn];
function Rr(e, t, r, n) {
  var o;
  const i = (o = cn(e, t, !1)) != null ? o : r;
  return typeof i == "number" ? (s) => typeof s == "string" ? s : (process.env.NODE_ENV !== "production" && typeof s != "number" && console.error(`MUI: Expected ${n} argument to be a number or a string, got ${s}.`), i * s) : Array.isArray(i) ? (s) => typeof s == "string" ? s : (process.env.NODE_ENV !== "production" && (Number.isInteger(s) ? s > i.length - 1 && console.error([`MUI: The value provided (${s}) overflows.`, `The supported values are: ${JSON.stringify(i)}.`, `${s} > ${i.length - 1}, you need to add the missing values.`].join(`
`)) : console.error([`MUI: The \`theme.${t}\` array type cannot be combined with non integer values.You should either use an integer value that can be used as index, or define the \`theme.${t}\` as a number.`].join(`
`))), i[s]) : typeof i == "function" ? i : (process.env.NODE_ENV !== "production" && console.error([`MUI: The \`theme.${t}\` value (${i}) is invalid.`, "It should be a number, an array or a function."].join(`
`)), () => {
  });
}
function Oi(e) {
  return Rr(e, "spacing", 8, "spacing");
}
function Sr(e, t) {
  if (typeof t == "string" || t == null)
    return t;
  const r = Math.abs(t), n = e(r);
  return t >= 0 ? n : typeof n == "number" ? -n : `-${n}`;
}
function Zu(e, t) {
  return (r) => e.reduce((n, o) => (n[o] = Sr(t, r), n), {});
}
function Qu(e, t, r, n) {
  if (t.indexOf(r) === -1)
    return null;
  const o = Xu(r), i = Zu(o, n), s = e[r];
  return vt(e, s, i);
}
function wi(e, t) {
  const r = Oi(e.theme);
  return Object.keys(e).map((n) => Qu(e, t, n, r)).reduce(mr, {});
}
function Ae(e) {
  return wi(e, ln);
}
Ae.propTypes = process.env.NODE_ENV !== "production" ? ln.reduce((e, t) => (e[t] = Ct, e), {}) : {};
Ae.filterProps = ln;
function Me(e) {
  return wi(e, fn);
}
Me.propTypes = process.env.NODE_ENV !== "production" ? fn.reduce((e, t) => (e[t] = Ct, e), {}) : {};
Me.filterProps = fn;
process.env.NODE_ENV !== "production" && Ju.reduce((e, t) => (e[t] = Ct, e), {});
function ec(e = 8) {
  if (e.mui)
    return e;
  const t = Oi({
    spacing: e
  }), r = (...n) => (process.env.NODE_ENV !== "production" && (n.length <= 4 || console.error(`MUI: Too many arguments provided, expected between 0 and 4, got ${n.length}`)), (n.length === 0 ? [1] : n).map((i) => {
    const s = t(i);
    return typeof s == "number" ? `${s}px` : s;
  }).join(" "));
  return r.mui = !0, r;
}
function dn(...e) {
  const t = e.reduce((n, o) => (o.filterProps.forEach((i) => {
    n[i] = o;
  }), n), {}), r = (n) => Object.keys(n).reduce((o, i) => t[i] ? mr(o, t[i](n)) : o, {});
  return r.propTypes = process.env.NODE_ENV !== "production" ? e.reduce((n, o) => Object.assign(n, o.propTypes), {}) : {}, r.filterProps = e.reduce((n, o) => n.concat(o.filterProps), []), r;
}
function ot(e) {
  return typeof e != "number" ? e : `${e}px solid`;
}
function it(e, t) {
  return Ie({
    prop: e,
    themeKey: "borders",
    transform: t
  });
}
const tc = it("border", ot), rc = it("borderTop", ot), nc = it("borderRight", ot), oc = it("borderBottom", ot), ac = it("borderLeft", ot), ic = it("borderColor"), sc = it("borderTopColor"), uc = it("borderRightColor"), cc = it("borderBottomColor"), lc = it("borderLeftColor"), fc = it("outline", ot), dc = it("outlineColor"), pn = (e) => {
  if (e.borderRadius !== void 0 && e.borderRadius !== null) {
    const t = Rr(e.theme, "shape.borderRadius", 4, "borderRadius"), r = (n) => ({
      borderRadius: Sr(t, n)
    });
    return vt(e, e.borderRadius, r);
  }
  return null;
};
pn.propTypes = process.env.NODE_ENV !== "production" ? {
  borderRadius: Ct
} : {};
pn.filterProps = ["borderRadius"];
dn(tc, rc, nc, oc, ac, ic, sc, uc, cc, lc, pn, fc, dc);
const mn = (e) => {
  if (e.gap !== void 0 && e.gap !== null) {
    const t = Rr(e.theme, "spacing", 8, "gap"), r = (n) => ({
      gap: Sr(t, n)
    });
    return vt(e, e.gap, r);
  }
  return null;
};
mn.propTypes = process.env.NODE_ENV !== "production" ? {
  gap: Ct
} : {};
mn.filterProps = ["gap"];
const yn = (e) => {
  if (e.columnGap !== void 0 && e.columnGap !== null) {
    const t = Rr(e.theme, "spacing", 8, "columnGap"), r = (n) => ({
      columnGap: Sr(t, n)
    });
    return vt(e, e.columnGap, r);
  }
  return null;
};
yn.propTypes = process.env.NODE_ENV !== "production" ? {
  columnGap: Ct
} : {};
yn.filterProps = ["columnGap"];
const hn = (e) => {
  if (e.rowGap !== void 0 && e.rowGap !== null) {
    const t = Rr(e.theme, "spacing", 8, "rowGap"), r = (n) => ({
      rowGap: Sr(t, n)
    });
    return vt(e, e.rowGap, r);
  }
  return null;
};
hn.propTypes = process.env.NODE_ENV !== "production" ? {
  rowGap: Ct
} : {};
hn.filterProps = ["rowGap"];
const pc = Ie({
  prop: "gridColumn"
}), mc = Ie({
  prop: "gridRow"
}), yc = Ie({
  prop: "gridAutoFlow"
}), hc = Ie({
  prop: "gridAutoColumns"
}), vc = Ie({
  prop: "gridAutoRows"
}), gc = Ie({
  prop: "gridTemplateColumns"
}), bc = Ie({
  prop: "gridTemplateRows"
}), Ec = Ie({
  prop: "gridTemplateAreas"
}), _c = Ie({
  prop: "gridArea"
});
dn(mn, yn, hn, pc, mc, yc, hc, vc, gc, bc, Ec, _c);
function Jt(e, t) {
  return t === "grey" ? t : e;
}
const Tc = Ie({
  prop: "color",
  themeKey: "palette",
  transform: Jt
}), Rc = Ie({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: Jt
}), Sc = Ie({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: Jt
});
dn(Tc, Rc, Sc);
function Qe(e) {
  return e <= 1 && e !== 0 ? `${e * 100}%` : e;
}
const xc = Ie({
  prop: "width",
  transform: Qe
}), _o = (e) => {
  if (e.maxWidth !== void 0 && e.maxWidth !== null) {
    const t = (r) => {
      var n, o;
      const i = ((n = e.theme) == null || (n = n.breakpoints) == null || (n = n.values) == null ? void 0 : n[r]) || Eo[r];
      return i ? ((o = e.theme) == null || (o = o.breakpoints) == null ? void 0 : o.unit) !== "px" ? {
        maxWidth: `${i}${e.theme.breakpoints.unit}`
      } : {
        maxWidth: i
      } : {
        maxWidth: Qe(r)
      };
    };
    return vt(e, e.maxWidth, t);
  }
  return null;
};
_o.filterProps = ["maxWidth"];
const Cc = Ie({
  prop: "minWidth",
  transform: Qe
}), Oc = Ie({
  prop: "height",
  transform: Qe
}), wc = Ie({
  prop: "maxHeight",
  transform: Qe
}), Pc = Ie({
  prop: "minHeight",
  transform: Qe
});
Ie({
  prop: "size",
  cssProperty: "width",
  transform: Qe
});
Ie({
  prop: "size",
  cssProperty: "height",
  transform: Qe
});
const $c = Ie({
  prop: "boxSizing"
});
dn(xc, _o, Cc, Oc, wc, Pc, $c);
const xr = {
  // borders
  border: {
    themeKey: "borders",
    transform: ot
  },
  borderTop: {
    themeKey: "borders",
    transform: ot
  },
  borderRight: {
    themeKey: "borders",
    transform: ot
  },
  borderBottom: {
    themeKey: "borders",
    transform: ot
  },
  borderLeft: {
    themeKey: "borders",
    transform: ot
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: ot
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: pn
  },
  // palette
  color: {
    themeKey: "palette",
    transform: Jt
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: Jt
  },
  backgroundColor: {
    themeKey: "palette",
    transform: Jt
  },
  // spacing
  p: {
    style: Me
  },
  pt: {
    style: Me
  },
  pr: {
    style: Me
  },
  pb: {
    style: Me
  },
  pl: {
    style: Me
  },
  px: {
    style: Me
  },
  py: {
    style: Me
  },
  padding: {
    style: Me
  },
  paddingTop: {
    style: Me
  },
  paddingRight: {
    style: Me
  },
  paddingBottom: {
    style: Me
  },
  paddingLeft: {
    style: Me
  },
  paddingX: {
    style: Me
  },
  paddingY: {
    style: Me
  },
  paddingInline: {
    style: Me
  },
  paddingInlineStart: {
    style: Me
  },
  paddingInlineEnd: {
    style: Me
  },
  paddingBlock: {
    style: Me
  },
  paddingBlockStart: {
    style: Me
  },
  paddingBlockEnd: {
    style: Me
  },
  m: {
    style: Ae
  },
  mt: {
    style: Ae
  },
  mr: {
    style: Ae
  },
  mb: {
    style: Ae
  },
  ml: {
    style: Ae
  },
  mx: {
    style: Ae
  },
  my: {
    style: Ae
  },
  margin: {
    style: Ae
  },
  marginTop: {
    style: Ae
  },
  marginRight: {
    style: Ae
  },
  marginBottom: {
    style: Ae
  },
  marginLeft: {
    style: Ae
  },
  marginX: {
    style: Ae
  },
  marginY: {
    style: Ae
  },
  marginInline: {
    style: Ae
  },
  marginInlineStart: {
    style: Ae
  },
  marginInlineEnd: {
    style: Ae
  },
  marginBlock: {
    style: Ae
  },
  marginBlockStart: {
    style: Ae
  },
  marginBlockEnd: {
    style: Ae
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (e) => ({
      "@media print": {
        display: e
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: mn
  },
  rowGap: {
    style: hn
  },
  columnGap: {
    style: yn
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: Qe
  },
  maxWidth: {
    style: _o
  },
  minWidth: {
    transform: Qe
  },
  height: {
    transform: Qe
  },
  maxHeight: {
    transform: Qe
  },
  minHeight: {
    transform: Qe
  },
  boxSizing: {},
  // typography
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function kc(...e) {
  const t = e.reduce((n, o) => n.concat(Object.keys(o)), []), r = new Set(t);
  return e.every((n) => r.size === Object.keys(n).length);
}
function Ac(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Pi() {
  function e(r, n, o, i) {
    const s = {
      [r]: n,
      theme: o
    }, c = i[r];
    if (!c)
      return {
        [r]: n
      };
    const {
      cssProperty: p = r,
      themeKey: m,
      transform: v,
      style: g
    } = c;
    if (n == null)
      return null;
    if (m === "typography" && n === "inherit")
      return {
        [r]: n
      };
    const b = cn(o, m) || {};
    return g ? g(s) : vt(s, n, (_) => {
      let u = Qr(b, v, _);
      return _ === u && typeof _ == "string" && (u = Qr(b, v, `${r}${_ === "default" ? "" : Fe(_)}`, _)), p === !1 ? u : {
        [p]: u
      };
    });
  }
  function t(r) {
    var n;
    const {
      sx: o,
      theme: i = {},
      nested: s
    } = r || {};
    if (!o)
      return null;
    const c = (n = i.unstable_sxConfig) != null ? n : xr;
    function p(m) {
      let v = m;
      if (typeof m == "function")
        v = m(i);
      else if (typeof m != "object")
        return m;
      if (!v)
        return null;
      const g = Ci(i.breakpoints), b = Object.keys(g);
      let x = g;
      return Object.keys(v).forEach((_) => {
        const u = Ac(v[_], i);
        if (u != null)
          if (typeof u == "object")
            if (c[_])
              x = mr(x, e(_, u, i, c));
            else {
              const C = vt({
                theme: i
              }, u, (k) => ({
                [_]: k
              }));
              kc(C, u) ? x[_] = t({
                sx: u,
                theme: i,
                nested: !0
              }) : x = mr(x, C);
            }
          else
            x = mr(x, e(_, u, i, c));
      }), !s && i.modularCssLayers ? {
        "@layer sx": ao(b, x)
      } : ao(b, x);
    }
    return Array.isArray(o) ? o.map(p) : p(o);
  }
  return t;
}
const Cr = Pi();
Cr.filterProps = ["sx"];
function $i(e, t) {
  const r = this;
  return r.vars && typeof r.getColorSchemeSelector == "function" ? {
    [r.getColorSchemeSelector(e).replace(/(\[[^\]]+\])/, "*:where($1)")]: t
  } : r.palette.mode === e ? t : {};
}
const Mc = ["breakpoints", "palette", "spacing", "shape"];
function To(e = {}, ...t) {
  const {
    breakpoints: r = {},
    palette: n = {},
    spacing: o,
    shape: i = {}
  } = e, s = Ge(e, Mc), c = xi(r), p = ec(o);
  let m = ut({
    breakpoints: c,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: H({
      mode: "light"
    }, n),
    spacing: p,
    shape: H({}, Uu, i)
  }, s);
  return m.applyStyles = $i, m = t.reduce((v, g) => ut(v, g), m), m.unstable_sxConfig = H({}, xr, s == null ? void 0 : s.unstable_sxConfig), m.unstable_sx = function(g) {
    return Cr({
      sx: g,
      theme: this
    });
  }, m;
}
const Ic = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: To,
  private_createBreakpoints: xi,
  unstable_applyStyles: $i
}, Symbol.toStringTag, { value: "Module" }));
function jc(e) {
  return Object.keys(e).length === 0;
}
function Nc(e = null) {
  const t = P.useContext(Tr);
  return !t || jc(t) ? e : t;
}
const Dc = To();
function Fc(e = Dc) {
  return Nc(e);
}
const Lc = ["sx"], zc = (e) => {
  var t, r;
  const n = {
    systemProps: {},
    otherProps: {}
  }, o = (t = e == null || (r = e.theme) == null ? void 0 : r.unstable_sxConfig) != null ? t : xr;
  return Object.keys(e).forEach((i) => {
    o[i] ? n.systemProps[i] = e[i] : n.otherProps[i] = e[i];
  }), n;
};
function Ro(e) {
  const {
    sx: t
  } = e, r = Ge(e, Lc), {
    systemProps: n,
    otherProps: o
  } = zc(r);
  let i;
  return Array.isArray(t) ? i = [n, ...t] : typeof t == "function" ? i = (...s) => {
    const c = t(...s);
    return St(c) ? H({}, n, c) : n;
  } : i = H({}, n, t), H({}, o, {
    sx: i
  });
}
const Vc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cr,
  extendSxProp: Ro,
  unstable_createStyleFunctionSx: Pi,
  unstable_defaultSxConfig: xr
}, Symbol.toStringTag, { value: "Module" })), wa = (e) => e, Bc = () => {
  let e = wa;
  return {
    configure(t) {
      e = t;
    },
    generate(t) {
      return e(t);
    },
    reset() {
      e = wa;
    }
  };
}, ki = Bc();
function Ai(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Ai(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Ye() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Ai(e)) && (n && (n += " "), n += t);
  return n;
}
const Wc = ["className", "component"];
function Uc(e = {}) {
  const {
    themeId: t,
    defaultTheme: r,
    defaultClassName: n = "MuiBox-root",
    generateClassName: o
  } = e, i = Ri("div", {
    shouldForwardProp: (c) => c !== "theme" && c !== "sx" && c !== "as"
  })(Cr);
  return /* @__PURE__ */ P.forwardRef(function(p, m) {
    const v = Fc(r), g = Ro(p), {
      className: b,
      component: x = "div"
    } = g, _ = Ge(g, Wc);
    return /* @__PURE__ */ Le.jsx(i, H({
      as: x,
      ref: m,
      className: Ye(b, o ? o(n) : n),
      theme: t && v[t] || v
    }, _));
  });
}
const Yc = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function It(e, t, r = "Mui") {
  const n = Yc[t];
  return n ? `${r}-${n}` : `${ki.generate(e)}-${t}`;
}
function jt(e, t, r = "Mui") {
  const n = {};
  return t.forEach((o) => {
    n[o] = It(e, o, r);
  }), n;
}
var io = { exports: {} }, _e = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pa;
function qc() {
  if (Pa) return _e;
  Pa = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), i = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), m = Symbol.for("react.suspense_list"), v = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), b = Symbol.for("react.view_transition"), x = Symbol.for("react.client.reference");
  function _(u) {
    if (typeof u == "object" && u !== null) {
      var C = u.$$typeof;
      switch (C) {
        case e:
          switch (u = u.type, u) {
            case r:
            case o:
            case n:
            case p:
            case m:
            case b:
              return u;
            default:
              switch (u = u && u.$$typeof, u) {
                case s:
                case c:
                case g:
                case v:
                  return u;
                case i:
                  return u;
                default:
                  return C;
              }
          }
        case t:
          return C;
      }
    }
  }
  return _e.ContextConsumer = i, _e.ContextProvider = s, _e.Element = e, _e.ForwardRef = c, _e.Fragment = r, _e.Lazy = g, _e.Memo = v, _e.Portal = t, _e.Profiler = o, _e.StrictMode = n, _e.Suspense = p, _e.SuspenseList = m, _e.isContextConsumer = function(u) {
    return _(u) === i;
  }, _e.isContextProvider = function(u) {
    return _(u) === s;
  }, _e.isElement = function(u) {
    return typeof u == "object" && u !== null && u.$$typeof === e;
  }, _e.isForwardRef = function(u) {
    return _(u) === c;
  }, _e.isFragment = function(u) {
    return _(u) === r;
  }, _e.isLazy = function(u) {
    return _(u) === g;
  }, _e.isMemo = function(u) {
    return _(u) === v;
  }, _e.isPortal = function(u) {
    return _(u) === t;
  }, _e.isProfiler = function(u) {
    return _(u) === o;
  }, _e.isStrictMode = function(u) {
    return _(u) === n;
  }, _e.isSuspense = function(u) {
    return _(u) === p;
  }, _e.isSuspenseList = function(u) {
    return _(u) === m;
  }, _e.isValidElementType = function(u) {
    return typeof u == "string" || typeof u == "function" || u === r || u === o || u === n || u === p || u === m || u === b || typeof u == "object" && u !== null && (u.$$typeof === g || u.$$typeof === v || u.$$typeof === s || u.$$typeof === i || u.$$typeof === c || u.$$typeof === x || u.getModuleId !== void 0);
  }, _e.typeOf = _, _e;
}
var Te = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $a;
function Kc() {
  return $a || ($a = 1, process.env.NODE_ENV !== "production" && function() {
    function e(u) {
      if (typeof u == "object" && u !== null) {
        var C = u.$$typeof;
        switch (C) {
          case t:
            switch (u = u.type, u) {
              case n:
              case i:
              case o:
              case m:
              case v:
              case x:
                return u;
              default:
                switch (u = u && u.$$typeof, u) {
                  case c:
                  case p:
                  case b:
                  case g:
                    return u;
                  case s:
                    return u;
                  default:
                    return C;
                }
            }
          case r:
            return C;
        }
      }
    }
    var t = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), c = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), x = Symbol.for("react.view_transition"), _ = Symbol.for("react.client.reference");
    Te.ContextConsumer = s, Te.ContextProvider = c, Te.Element = t, Te.ForwardRef = p, Te.Fragment = n, Te.Lazy = b, Te.Memo = g, Te.Portal = r, Te.Profiler = i, Te.StrictMode = o, Te.Suspense = m, Te.SuspenseList = v, Te.isContextConsumer = function(u) {
      return e(u) === s;
    }, Te.isContextProvider = function(u) {
      return e(u) === c;
    }, Te.isElement = function(u) {
      return typeof u == "object" && u !== null && u.$$typeof === t;
    }, Te.isForwardRef = function(u) {
      return e(u) === p;
    }, Te.isFragment = function(u) {
      return e(u) === n;
    }, Te.isLazy = function(u) {
      return e(u) === b;
    }, Te.isMemo = function(u) {
      return e(u) === g;
    }, Te.isPortal = function(u) {
      return e(u) === r;
    }, Te.isProfiler = function(u) {
      return e(u) === i;
    }, Te.isStrictMode = function(u) {
      return e(u) === o;
    }, Te.isSuspense = function(u) {
      return e(u) === m;
    }, Te.isSuspenseList = function(u) {
      return e(u) === v;
    }, Te.isValidElementType = function(u) {
      return typeof u == "string" || typeof u == "function" || u === n || u === i || u === o || u === m || u === v || u === x || typeof u == "object" && u !== null && (u.$$typeof === b || u.$$typeof === g || u.$$typeof === c || u.$$typeof === s || u.$$typeof === p || u.$$typeof === _ || u.getModuleId !== void 0);
    }, Te.typeOf = e;
  }()), Te;
}
process.env.NODE_ENV === "production" ? io.exports = qc() : io.exports = Kc();
var ka = io.exports;
const Gc = /^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;
function Mi(e) {
  const t = `${e}`.match(Gc);
  return t && t[1] || "";
}
function Ii(e, t = "") {
  return e.displayName || e.name || Mi(e) || t;
}
function Aa(e, t, r) {
  const n = Ii(t);
  return e.displayName || (n !== "" ? `${r}(${n})` : r);
}
function Hc(e) {
  if (e != null) {
    if (typeof e == "string")
      return e;
    if (typeof e == "function")
      return Ii(e, "Component");
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ka.ForwardRef:
          return Aa(e, e.render, "ForwardRef");
        case ka.Memo:
          return Aa(e, e.type, "memo");
        default:
          return;
      }
  }
}
const Xc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hc,
  getFunctionName: Mi
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t) {
  const r = H({}, t);
  return Object.keys(e).forEach((n) => {
    if (n.toString().match(/^(components|slots)$/))
      r[n] = H({}, e[n], r[n]);
    else if (n.toString().match(/^(componentsProps|slotProps)$/)) {
      const o = e[n] || {}, i = t[n];
      r[n] = {}, !i || !Object.keys(i) ? r[n] = o : !o || !Object.keys(o) ? r[n] = i : (r[n] = H({}, i), Object.keys(o).forEach((s) => {
        r[n][s] = en(o[s], i[s]);
      }));
    } else r[n] === void 0 && (r[n] = e[n]);
  }), r;
}
const Jc = typeof window < "u" ? P.useLayoutEffect : P.useEffect;
function Zc(e, t = Number.MIN_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER) {
  return Math.max(t, Math.min(e, r));
}
const Qc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zc
}, Symbol.toStringTag, { value: "Module" }));
function el(e, t) {
  return process.env.NODE_ENV === "production" ? () => null : function(...n) {
    return e(...n) || t(...n);
  };
}
function tl(e) {
  const {
    prototype: t = {}
  } = e;
  return !!t.isReactComponent;
}
function rl(e, t, r, n, o) {
  const i = e[t], s = o || t;
  if (i == null || // When server-side rendering React doesn't warn either.
  // This is not an accurate check for SSR.
  // This is only in place for emotion compat.
  // TODO: Revisit once https://github.com/facebook/react/issues/20047 is resolved.
  typeof window > "u")
    return null;
  let c;
  return typeof i == "function" && !tl(i) && (c = "Did you accidentally provide a plain function component instead?"), c !== void 0 ? new Error(`Invalid ${n} \`${s}\` supplied to \`${r}\`. Expected an element type that can hold a ref. ${c} For more information see https://mui.com/r/caveat-with-refs-guide`) : null;
}
const nl = el(y.elementType, rl), ol = y.oneOfType([y.func, y.object]);
function Sd(...e) {
  return e.reduce((t, r) => r == null ? t : function(...o) {
    t.apply(this, o), r.apply(this, o);
  }, () => {
  });
}
function xd(e, t = 166) {
  let r;
  function n(...o) {
    const i = () => {
      e.apply(this, o);
    };
    clearTimeout(r), r = setTimeout(i, t);
  }
  return n.clear = () => {
    clearTimeout(r);
  }, n;
}
function Cd(e, t) {
  var r, n;
  return /* @__PURE__ */ P.isValidElement(e) && t.indexOf(
    // For server components `muiName` is avaialble in element.type._payload.value.muiName
    // relevant info - https://github.com/facebook/react/blob/2807d781a08db8e9873687fccc25c0f12b4fb3d4/packages/react/src/ReactLazy.js#L45
    // eslint-disable-next-line no-underscore-dangle
    (r = e.type.muiName) != null ? r : (n = e.type) == null || (n = n._payload) == null || (n = n.value) == null ? void 0 : n.muiName
  ) !== -1;
}
function al(e) {
  return e && e.ownerDocument || document;
}
function Od(e) {
  return al(e).defaultView || window;
}
function il(e, t) {
  typeof e == "function" ? e(t) : e && (e.current = t);
}
let Ma = 0;
function sl(e) {
  const [t, r] = P.useState(e), n = e || t;
  return P.useEffect(() => {
    t == null && (Ma += 1, r(`mui-${Ma}`));
  }, [t]), n;
}
const Ia = Zn.useId;
function wd(e) {
  if (Ia !== void 0) {
    const t = Ia();
    return e ?? t;
  }
  return sl(e);
}
function Pd({
  controlled: e,
  default: t,
  name: r,
  state: n = "value"
}) {
  const {
    current: o
  } = P.useRef(e !== void 0), [i, s] = P.useState(t), c = o ? e : i;
  if (process.env.NODE_ENV !== "production") {
    P.useEffect(() => {
      o !== (e !== void 0) && console.error([`MUI: A component is changing the ${o ? "" : "un"}controlled ${n} state of ${r} to be ${o ? "un" : ""}controlled.`, "Elements should not switch from uncontrolled to controlled (or vice versa).", `Decide between using a controlled or uncontrolled ${r} element for the lifetime of the component.`, "The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.", "More info: https://fb.me/react-controlled-components"].join(`
`));
    }, [n, r, e]);
    const {
      current: m
    } = P.useRef(t);
    P.useEffect(() => {
      !o && !Object.is(m, t) && console.error([`MUI: A component is changing the default ${n} state of an uncontrolled ${r} after being initialized. To suppress this warning opt to use a controlled ${r}.`].join(`
`));
    }, [JSON.stringify(t)]);
  }
  const p = P.useCallback((m) => {
    o || s(m);
  }, []);
  return [c, p];
}
function Wr(e) {
  const t = P.useRef(e);
  return Jc(() => {
    t.current = e;
  }), P.useRef((...r) => (
    // @ts-expect-error hide `this`
    (0, t.current)(...r)
  )).current;
}
function ja(...e) {
  return P.useMemo(() => e.every((t) => t == null) ? null : (t) => {
    e.forEach((r) => {
      il(r, t);
    });
  }, e);
}
const Na = {};
function ul(e, t) {
  const r = P.useRef(Na);
  return r.current === Na && (r.current = e(t)), r;
}
const cl = [];
function ll(e) {
  P.useEffect(e, cl);
}
class vn {
  constructor() {
    this.currentId = null, this.clear = () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    }, this.disposeEffect = () => this.clear;
  }
  static create() {
    return new vn();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(t, r) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, r();
    }, t);
  }
}
function fl() {
  const e = ul(vn.create).current;
  return ll(e.disposeEffect), e;
}
let gn = !0, so = !1;
const dl = new vn(), pl = {
  text: !0,
  search: !0,
  url: !0,
  tel: !0,
  email: !0,
  password: !0,
  number: !0,
  date: !0,
  month: !0,
  week: !0,
  time: !0,
  datetime: !0,
  "datetime-local": !0
};
function ml(e) {
  const {
    type: t,
    tagName: r
  } = e;
  return !!(r === "INPUT" && pl[t] && !e.readOnly || r === "TEXTAREA" && !e.readOnly || e.isContentEditable);
}
function yl(e) {
  e.metaKey || e.altKey || e.ctrlKey || (gn = !0);
}
function Kn() {
  gn = !1;
}
function hl() {
  this.visibilityState === "hidden" && so && (gn = !0);
}
function vl(e) {
  e.addEventListener("keydown", yl, !0), e.addEventListener("mousedown", Kn, !0), e.addEventListener("pointerdown", Kn, !0), e.addEventListener("touchstart", Kn, !0), e.addEventListener("visibilitychange", hl, !0);
}
function gl(e) {
  const {
    target: t
  } = e;
  try {
    return t.matches(":focus-visible");
  } catch {
  }
  return gn || ml(t);
}
function bl() {
  const e = P.useCallback((o) => {
    o != null && vl(o.ownerDocument);
  }, []), t = P.useRef(!1);
  function r() {
    return t.current ? (so = !0, dl.start(100, () => {
      so = !1;
    }), t.current = !1, !0) : !1;
  }
  function n(o) {
    return gl(o) ? (t.current = !0, !0) : !1;
  }
  return {
    isFocusVisibleRef: t,
    onFocus: n,
    onBlur: r,
    ref: e
  };
}
function Or(e, t, r = void 0) {
  const n = {};
  return Object.keys(e).forEach(
    // `Object.keys(slots)` can't be wider than `T` because we infer `T` from `slots`.
    // @ts-expect-error https://github.com/microsoft/TypeScript/pull/12253#issuecomment-263132208
    (o) => {
      n[o] = e[o].reduce((i, s) => {
        if (s) {
          const c = t(s);
          c !== "" && i.push(c), r && r[s] && i.push(r[s]);
        }
        return i;
      }, []).join(" ");
    }
  ), n;
}
function $d(e) {
  return typeof e == "string";
}
const El = /* @__PURE__ */ P.createContext(void 0);
process.env.NODE_ENV !== "production" && (y.node, y.object);
function _l(e) {
  const {
    theme: t,
    name: r,
    props: n
  } = e;
  if (!t || !t.components || !t.components[r])
    return n;
  const o = t.components[r];
  return o.defaultProps ? en(o.defaultProps, n) : !o.styleOverrides && !o.variants ? en(o, n) : n;
}
function Tl({
  props: e,
  name: t
}) {
  const r = P.useContext(El);
  return _l({
    props: e,
    name: t,
    theme: {
      components: r
    }
  });
}
function Rl(e, t) {
  return H({
    toolbar: {
      minHeight: 56,
      [e.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [e.up("sm")]: {
        minHeight: 64
      }
    }
  }, t);
}
var je = {}, ji = { exports: {} };
(function(e) {
  function t(r) {
    return r && r.__esModule ? r : {
      default: r
    };
  }
  e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
})(ji);
var Ni = ji.exports;
const Sl = /* @__PURE__ */ xt(Os), xl = /* @__PURE__ */ xt(Qc);
var Di = Ni;
Object.defineProperty(je, "__esModule", {
  value: !0
});
var Ur = je.alpha = Vi;
je.blend = Dl;
je.colorChannel = void 0;
var Cl = je.darken = xo;
je.decomposeColor = at;
je.emphasize = Bi;
var Da = je.getContrastRatio = Al;
je.getLuminance = tn;
je.hexToRgb = Fi;
je.hslToRgb = zi;
var Ol = je.lighten = Co;
je.private_safeAlpha = Ml;
je.private_safeColorChannel = void 0;
je.private_safeDarken = Il;
je.private_safeEmphasize = Nl;
je.private_safeLighten = jl;
je.recomposeColor = er;
je.rgbToHex = kl;
var Fa = Di(Sl), wl = Di(xl);
function So(e, t = 0, r = 1) {
  return process.env.NODE_ENV !== "production" && (e < t || e > r) && console.error(`MUI: The value provided ${e} is out of range [${t}, ${r}].`), (0, wl.default)(e, t, r);
}
function Fi(e) {
  e = e.slice(1);
  const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
  let r = e.match(t);
  return r && r[0].length === 1 && (r = r.map((n) => n + n)), r ? `rgb${r.length === 4 ? "a" : ""}(${r.map((n, o) => o < 3 ? parseInt(n, 16) : Math.round(parseInt(n, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function Pl(e) {
  const t = e.toString(16);
  return t.length === 1 ? `0${t}` : t;
}
function at(e) {
  if (e.type)
    return e;
  if (e.charAt(0) === "#")
    return at(Fi(e));
  const t = e.indexOf("("), r = e.substring(0, t);
  if (["rgb", "rgba", "hsl", "hsla", "color"].indexOf(r) === -1)
    throw new Error(process.env.NODE_ENV !== "production" ? `MUI: Unsupported \`${e}\` color.
The following formats are supported: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color().` : (0, Fa.default)(9, e));
  let n = e.substring(t + 1, e.length - 1), o;
  if (r === "color") {
    if (n = n.split(" "), o = n.shift(), n.length === 4 && n[3].charAt(0) === "/" && (n[3] = n[3].slice(1)), ["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].indexOf(o) === -1)
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: unsupported \`${o}\` color space.
The following color spaces are supported: srgb, display-p3, a98-rgb, prophoto-rgb, rec-2020.` : (0, Fa.default)(10, o));
  } else
    n = n.split(",");
  return n = n.map((i) => parseFloat(i)), {
    type: r,
    values: n,
    colorSpace: o
  };
}
const Li = (e) => {
  const t = at(e);
  return t.values.slice(0, 3).map((r, n) => t.type.indexOf("hsl") !== -1 && n !== 0 ? `${r}%` : r).join(" ");
};
je.colorChannel = Li;
const $l = (e, t) => {
  try {
    return Li(e);
  } catch {
    return t && process.env.NODE_ENV !== "production" && console.warn(t), e;
  }
};
je.private_safeColorChannel = $l;
function er(e) {
  const {
    type: t,
    colorSpace: r
  } = e;
  let {
    values: n
  } = e;
  return t.indexOf("rgb") !== -1 ? n = n.map((o, i) => i < 3 ? parseInt(o, 10) : o) : t.indexOf("hsl") !== -1 && (n[1] = `${n[1]}%`, n[2] = `${n[2]}%`), t.indexOf("color") !== -1 ? n = `${r} ${n.join(" ")}` : n = `${n.join(", ")}`, `${t}(${n})`;
}
function kl(e) {
  if (e.indexOf("#") === 0)
    return e;
  const {
    values: t
  } = at(e);
  return `#${t.map((r, n) => Pl(n === 3 ? Math.round(255 * r) : r)).join("")}`;
}
function zi(e) {
  e = at(e);
  const {
    values: t
  } = e, r = t[0], n = t[1] / 100, o = t[2] / 100, i = n * Math.min(o, 1 - o), s = (m, v = (m + r / 30) % 12) => o - i * Math.max(Math.min(v - 3, 9 - v, 1), -1);
  let c = "rgb";
  const p = [Math.round(s(0) * 255), Math.round(s(8) * 255), Math.round(s(4) * 255)];
  return e.type === "hsla" && (c += "a", p.push(t[3])), er({
    type: c,
    values: p
  });
}
function tn(e) {
  e = at(e);
  let t = e.type === "hsl" || e.type === "hsla" ? at(zi(e)).values : e.values;
  return t = t.map((r) => (e.type !== "color" && (r /= 255), r <= 0.03928 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
}
function Al(e, t) {
  const r = tn(e), n = tn(t);
  return (Math.max(r, n) + 0.05) / (Math.min(r, n) + 0.05);
}
function Vi(e, t) {
  return e = at(e), t = So(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, er(e);
}
function Ml(e, t, r) {
  try {
    return Vi(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function xo(e, t) {
  if (e = at(e), t = So(t), e.type.indexOf("hsl") !== -1)
    e.values[2] *= 1 - t;
  else if (e.type.indexOf("rgb") !== -1 || e.type.indexOf("color") !== -1)
    for (let r = 0; r < 3; r += 1)
      e.values[r] *= 1 - t;
  return er(e);
}
function Il(e, t, r) {
  try {
    return xo(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function Co(e, t) {
  if (e = at(e), t = So(t), e.type.indexOf("hsl") !== -1)
    e.values[2] += (100 - e.values[2]) * t;
  else if (e.type.indexOf("rgb") !== -1)
    for (let r = 0; r < 3; r += 1)
      e.values[r] += (255 - e.values[r]) * t;
  else if (e.type.indexOf("color") !== -1)
    for (let r = 0; r < 3; r += 1)
      e.values[r] += (1 - e.values[r]) * t;
  return er(e);
}
function jl(e, t, r) {
  try {
    return Co(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function Bi(e, t = 0.15) {
  return tn(e) > 0.5 ? xo(e, t) : Co(e, t);
}
function Nl(e, t, r) {
  try {
    return Bi(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function Dl(e, t, r, n = 1) {
  const o = (p, m) => Math.round((p ** (1 / n) * (1 - r) + m ** (1 / n) * r) ** n), i = at(e), s = at(t), c = [o(i.values[0], s.values[0]), o(i.values[1], s.values[1]), o(i.values[2], s.values[2])];
  return er({
    type: "rgb",
    values: c
  });
}
const Fl = ["mode", "contrastThreshold", "tonalOffset"], La = {
  // The colors used to style the text.
  text: {
    // The most important text.
    primary: "rgba(0, 0, 0, 0.87)",
    // Secondary text.
    secondary: "rgba(0, 0, 0, 0.6)",
    // Disabled text have even lower visual prominence.
    disabled: "rgba(0, 0, 0, 0.38)"
  },
  // The color used to divide different elements.
  divider: "rgba(0, 0, 0, 0.12)",
  // The background colors used to style the surfaces.
  // Consistency between these values is important.
  background: {
    paper: yr.white,
    default: yr.white
  },
  // The colors used to style the action elements.
  action: {
    // The color of an active action like an icon button.
    active: "rgba(0, 0, 0, 0.54)",
    // The color of an hovered action.
    hover: "rgba(0, 0, 0, 0.04)",
    hoverOpacity: 0.04,
    // The color of a selected action.
    selected: "rgba(0, 0, 0, 0.08)",
    selectedOpacity: 0.08,
    // The color of a disabled action.
    disabled: "rgba(0, 0, 0, 0.26)",
    // The background color of a disabled action.
    disabledBackground: "rgba(0, 0, 0, 0.12)",
    disabledOpacity: 0.38,
    focus: "rgba(0, 0, 0, 0.12)",
    focusOpacity: 0.12,
    activatedOpacity: 0.12
  }
}, Gn = {
  text: {
    primary: yr.white,
    secondary: "rgba(255, 255, 255, 0.7)",
    disabled: "rgba(255, 255, 255, 0.5)",
    icon: "rgba(255, 255, 255, 0.5)"
  },
  divider: "rgba(255, 255, 255, 0.12)",
  background: {
    paper: "#121212",
    default: "#121212"
  },
  action: {
    active: yr.white,
    hover: "rgba(255, 255, 255, 0.08)",
    hoverOpacity: 0.08,
    selected: "rgba(255, 255, 255, 0.16)",
    selectedOpacity: 0.16,
    disabled: "rgba(255, 255, 255, 0.3)",
    disabledBackground: "rgba(255, 255, 255, 0.12)",
    disabledOpacity: 0.38,
    focus: "rgba(255, 255, 255, 0.12)",
    focusOpacity: 0.12,
    activatedOpacity: 0.24
  }
};
function za(e, t, r, n) {
  const o = n.light || n, i = n.dark || n * 1.5;
  e[t] || (e.hasOwnProperty(r) ? e[t] = e[r] : t === "light" ? e.light = Ol(e.main, o) : t === "dark" && (e.dark = Cl(e.main, i)));
}
function Ll(e = "light") {
  return e === "dark" ? {
    main: qt[200],
    light: qt[50],
    dark: qt[400]
  } : {
    main: qt[700],
    light: qt[400],
    dark: qt[800]
  };
}
function zl(e = "light") {
  return e === "dark" ? {
    main: Yt[200],
    light: Yt[50],
    dark: Yt[400]
  } : {
    main: Yt[500],
    light: Yt[300],
    dark: Yt[700]
  };
}
function Vl(e = "light") {
  return e === "dark" ? {
    main: Ut[500],
    light: Ut[300],
    dark: Ut[700]
  } : {
    main: Ut[700],
    light: Ut[400],
    dark: Ut[800]
  };
}
function Bl(e = "light") {
  return e === "dark" ? {
    main: Kt[400],
    light: Kt[300],
    dark: Kt[700]
  } : {
    main: Kt[700],
    light: Kt[500],
    dark: Kt[900]
  };
}
function Wl(e = "light") {
  return e === "dark" ? {
    main: Gt[400],
    light: Gt[300],
    dark: Gt[700]
  } : {
    main: Gt[800],
    light: Gt[500],
    dark: Gt[900]
  };
}
function Ul(e = "light") {
  return e === "dark" ? {
    main: fr[400],
    light: fr[300],
    dark: fr[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: fr[500],
    dark: fr[900]
  };
}
function Yl(e) {
  const {
    mode: t = "light",
    contrastThreshold: r = 3,
    tonalOffset: n = 0.2
  } = e, o = Ge(e, Fl), i = e.primary || Ll(t), s = e.secondary || zl(t), c = e.error || Vl(t), p = e.info || Bl(t), m = e.success || Wl(t), v = e.warning || Ul(t);
  function g(u) {
    const C = Da(u, Gn.text.primary) >= r ? Gn.text.primary : La.text.primary;
    if (process.env.NODE_ENV !== "production") {
      const k = Da(u, C);
      k < 3 && console.error([`MUI: The contrast ratio of ${k}:1 for ${C} on ${u}`, "falls below the WCAG recommended absolute minimum contrast ratio of 3:1.", "https://www.w3.org/TR/2008/REC-WCAG20-20081211/#visual-audio-contrast-contrast"].join(`
`));
    }
    return C;
  }
  const b = ({
    color: u,
    name: C,
    mainShade: k = 500,
    lightShade: D = 300,
    darkShade: j = 700
  }) => {
    if (u = H({}, u), !u.main && u[k] && (u.main = u[k]), !u.hasOwnProperty("main"))
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: The color${C ? ` (${C})` : ""} provided to augmentColor(color) is invalid.
The color object needs to have a \`main\` property or a \`${k}\` property.` : hr(11, C ? ` (${C})` : "", k));
    if (typeof u.main != "string")
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: The color${C ? ` (${C})` : ""} provided to augmentColor(color) is invalid.
\`color.main\` should be a string, but \`${JSON.stringify(u.main)}\` was provided instead.

Did you intend to use one of the following approaches?

import { green } from "@mui/material/colors";

const theme1 = createTheme({ palette: {
  primary: green,
} });

const theme2 = createTheme({ palette: {
  primary: { main: green[500] },
} });` : hr(12, C ? ` (${C})` : "", JSON.stringify(u.main)));
    return za(u, "light", D, n), za(u, "dark", j, n), u.contrastText || (u.contrastText = g(u.main)), u;
  }, x = {
    dark: Gn,
    light: La
  };
  return process.env.NODE_ENV !== "production" && (x[t] || console.error(`MUI: The palette mode \`${t}\` is not supported.`)), ut(H({
    // A collection of common colors.
    common: H({}, yr),
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: t,
    // The colors used to represent primary interface elements for a user.
    primary: b({
      color: i,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: b({
      color: s,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: b({
      color: c,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: b({
      color: v,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: b({
      color: p,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: b({
      color: m,
      name: "success"
    }),
    // The grey colors.
    grey: Cs,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: r,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: g,
    // Generate a rich color object.
    augmentColor: b,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: n
  }, x[t]), o);
}
const ql = ["fontFamily", "fontSize", "fontWeightLight", "fontWeightRegular", "fontWeightMedium", "fontWeightBold", "htmlFontSize", "allVariants", "pxToRem"];
function Kl(e) {
  return Math.round(e * 1e5) / 1e5;
}
const Va = {
  textTransform: "uppercase"
}, Ba = '"Roboto", "Helvetica", "Arial", sans-serif';
function Gl(e, t) {
  const r = typeof t == "function" ? t(e) : t, {
    fontFamily: n = Ba,
    // The default font size of the Material Specification.
    fontSize: o = 14,
    // px
    fontWeightLight: i = 300,
    fontWeightRegular: s = 400,
    fontWeightMedium: c = 500,
    fontWeightBold: p = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: m = 16,
    // Apply the CSS properties to all the variants.
    allVariants: v,
    pxToRem: g
  } = r, b = Ge(r, ql);
  process.env.NODE_ENV !== "production" && (typeof o != "number" && console.error("MUI: `fontSize` is required to be a number."), typeof m != "number" && console.error("MUI: `htmlFontSize` is required to be a number."));
  const x = o / 14, _ = g || ((k) => `${k / m * x}rem`), u = (k, D, j, $, h) => H({
    fontFamily: n,
    fontWeight: k,
    fontSize: _(D),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: j
  }, n === Ba ? {
    letterSpacing: `${Kl($ / D)}em`
  } : {}, h, v), C = {
    h1: u(i, 96, 1.167, -1.5),
    h2: u(i, 60, 1.2, -0.5),
    h3: u(s, 48, 1.167, 0),
    h4: u(s, 34, 1.235, 0.25),
    h5: u(s, 24, 1.334, 0),
    h6: u(c, 20, 1.6, 0.15),
    subtitle1: u(s, 16, 1.75, 0.15),
    subtitle2: u(c, 14, 1.57, 0.1),
    body1: u(s, 16, 1.5, 0.15),
    body2: u(s, 14, 1.43, 0.15),
    button: u(c, 14, 1.75, 0.4, Va),
    caption: u(s, 12, 1.66, 0.4),
    overline: u(s, 12, 2.66, 1, Va),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return ut(H({
    htmlFontSize: m,
    pxToRem: _,
    fontFamily: n,
    fontSize: o,
    fontWeightLight: i,
    fontWeightRegular: s,
    fontWeightMedium: c,
    fontWeightBold: p
  }, C), b, {
    clone: !1
    // No need to clone deep
  });
}
const Hl = 0.2, Xl = 0.14, Jl = 0.12;
function Ce(...e) {
  return [`${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,${Hl})`, `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,${Xl})`, `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,${Jl})`].join(",");
}
const Zl = ["none", Ce(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), Ce(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), Ce(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), Ce(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), Ce(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), Ce(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), Ce(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), Ce(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), Ce(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), Ce(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), Ce(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), Ce(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), Ce(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), Ce(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), Ce(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), Ce(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), Ce(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), Ce(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), Ce(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), Ce(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), Ce(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), Ce(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), Ce(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), Ce(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], Ql = ["duration", "easing", "delay"], ef = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, tf = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Wa(e) {
  return `${Math.round(e)}ms`;
}
function rf(e) {
  if (!e)
    return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function nf(e) {
  const t = H({}, ef, e.easing), r = H({}, tf, e.duration);
  return H({
    getAutoHeightDuration: rf,
    create: (o = ["all"], i = {}) => {
      const {
        duration: s = r.standard,
        easing: c = t.easeInOut,
        delay: p = 0
      } = i, m = Ge(i, Ql);
      if (process.env.NODE_ENV !== "production") {
        const v = (b) => typeof b == "string", g = (b) => !isNaN(parseFloat(b));
        !v(o) && !Array.isArray(o) && console.error('MUI: Argument "props" must be a string or Array.'), !g(s) && !v(s) && console.error(`MUI: Argument "duration" must be a number or a string but found ${s}.`), v(c) || console.error('MUI: Argument "easing" must be a string.'), !g(p) && !v(p) && console.error('MUI: Argument "delay" must be a number or a string.'), typeof i != "object" && console.error(["MUI: Secong argument of transition.create must be an object.", "Arguments should be either `create('prop1', options)` or `create(['prop1', 'prop2'], options)`"].join(`
`)), Object.keys(m).length !== 0 && console.error(`MUI: Unrecognized argument(s) [${Object.keys(m).join(",")}].`);
      }
      return (Array.isArray(o) ? o : [o]).map((v) => `${v} ${typeof s == "string" ? s : Wa(s)} ${c} ${typeof p == "string" ? p : Wa(p)}`).join(",");
    }
  }, e, {
    easing: t,
    duration: r
  });
}
const of = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
}, af = ["breakpoints", "mixins", "spacing", "palette", "transitions", "typography", "shape"];
function Wi(e = {}, ...t) {
  const {
    mixins: r = {},
    palette: n = {},
    transitions: o = {},
    typography: i = {}
  } = e, s = Ge(e, af);
  if (e.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateCssVars` is the closest identifier for checking that the `options` is a result of `extendTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  e.generateCssVars === void 0)
    throw new Error(process.env.NODE_ENV !== "production" ? "MUI: `vars` is a private field used for CSS variables support.\nPlease use another name." : hr(18));
  const c = Yl(n), p = To(e);
  let m = ut(p, {
    mixins: Rl(p.breakpoints, r),
    palette: c,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: Zl.slice(),
    typography: Gl(c, i),
    transitions: nf(o),
    zIndex: H({}, of)
  });
  if (m = ut(m, s), m = t.reduce((v, g) => ut(v, g), m), process.env.NODE_ENV !== "production") {
    const v = ["active", "checked", "completed", "disabled", "error", "expanded", "focused", "focusVisible", "required", "selected"], g = (b, x) => {
      let _;
      for (_ in b) {
        const u = b[_];
        if (v.indexOf(_) !== -1 && Object.keys(u).length > 0) {
          if (process.env.NODE_ENV !== "production") {
            const C = It("", _);
            console.error([`MUI: The \`${x}\` component increases the CSS specificity of the \`${_}\` internal state.`, "You can not override it like this: ", JSON.stringify(b, null, 2), "", `Instead, you need to use the '&.${C}' syntax:`, JSON.stringify({
              root: {
                [`&.${C}`]: u
              }
            }, null, 2), "", "https://mui.com/r/state-classes-guide"].join(`
`));
          }
          b[_] = {};
        }
      }
    };
    Object.keys(m.components).forEach((b) => {
      const x = m.components[b].styleOverrides;
      x && b.indexOf("Mui") === 0 && g(x, b);
    });
  }
  return m.unstable_sxConfig = H({}, xr, s == null ? void 0 : s.unstable_sxConfig), m.unstable_sx = function(g) {
    return Cr({
      sx: g,
      theme: this
    });
  }, m;
}
const sf = Wi();
var wr = {}, Hn = { exports: {} }, Ua;
function uf() {
  return Ua || (Ua = 1, function(e) {
    function t(r, n) {
      if (r == null) return {};
      var o = {};
      for (var i in r) if ({}.hasOwnProperty.call(r, i)) {
        if (n.indexOf(i) !== -1) continue;
        o[i] = r[i];
      }
      return o;
    }
    e.exports = t, e.exports.__esModule = !0, e.exports.default = e.exports;
  }(Hn)), Hn.exports;
}
const cf = /* @__PURE__ */ xt(zu), lf = /* @__PURE__ */ xt(Vu), ff = /* @__PURE__ */ xt(qu), df = /* @__PURE__ */ xt(Xc), pf = /* @__PURE__ */ xt(Ic), mf = /* @__PURE__ */ xt(Vc);
var tr = Ni;
Object.defineProperty(wr, "__esModule", {
  value: !0
});
var yf = wr.default = Pf;
wr.shouldForwardProp = Xr;
wr.systemDefaultTheme = void 0;
var rt = tr(vi()), uo = tr(uf()), rn = Sf(cf), hf = lf, vf = tr(ff), gf = tr(df), bf = tr(pf), Ef = tr(mf);
const _f = ["ownerState"], Tf = ["variants"], Rf = ["name", "slot", "skipVariantsResolver", "skipSx", "overridesResolver"];
function Ui(e) {
  if (typeof WeakMap != "function") return null;
  var t = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap();
  return (Ui = function(n) {
    return n ? r : t;
  })(e);
}
function Sf(e, t) {
  if (e && e.__esModule) return e;
  if (e === null || typeof e != "object" && typeof e != "function") return { default: e };
  var r = Ui(t);
  if (r && r.has(e)) return r.get(e);
  var n = { __proto__: null }, o = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var i in e) if (i !== "default" && Object.prototype.hasOwnProperty.call(e, i)) {
    var s = o ? Object.getOwnPropertyDescriptor(e, i) : null;
    s && (s.get || s.set) ? Object.defineProperty(n, i, s) : n[i] = e[i];
  }
  return n.default = e, r && r.set(e, n), n;
}
function xf(e) {
  return Object.keys(e).length === 0;
}
function Cf(e) {
  return typeof e == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  e.charCodeAt(0) > 96;
}
function Xr(e) {
  return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
}
function Ya(e, t) {
  return t && e && typeof e == "object" && e.styles && !e.styles.startsWith("@layer") && (e.styles = `@layer ${t}{${String(e.styles)}}`), e;
}
const Of = wr.systemDefaultTheme = (0, bf.default)(), qa = (e) => e && e.charAt(0).toLowerCase() + e.slice(1);
function Yr({
  defaultTheme: e,
  theme: t,
  themeId: r
}) {
  return xf(t) ? e : t[r] || t;
}
function wf(e) {
  return e ? (t, r) => r[e] : null;
}
function Jr(e, t, r) {
  let {
    ownerState: n
  } = t, o = (0, uo.default)(t, _f);
  const i = typeof e == "function" ? e((0, rt.default)({
    ownerState: n
  }, o)) : e;
  if (Array.isArray(i))
    return i.flatMap((s) => Jr(s, (0, rt.default)({
      ownerState: n
    }, o), r));
  if (i && typeof i == "object" && Array.isArray(i.variants)) {
    const {
      variants: s = []
    } = i;
    let p = (0, uo.default)(i, Tf);
    return s.forEach((m) => {
      let v = !0;
      if (typeof m.props == "function" ? v = m.props((0, rt.default)({
        ownerState: n
      }, o, n)) : Object.keys(m.props).forEach((g) => {
        (n == null ? void 0 : n[g]) !== m.props[g] && o[g] !== m.props[g] && (v = !1);
      }), v) {
        Array.isArray(p) || (p = [p]);
        const g = typeof m.style == "function" ? m.style((0, rt.default)({
          ownerState: n
        }, o, n)) : m.style;
        p.push(r ? Ya((0, rn.internal_serializeStyles)(g), r) : g);
      }
    }), p;
  }
  return r ? Ya((0, rn.internal_serializeStyles)(i), r) : i;
}
function Pf(e = {}) {
  const {
    themeId: t,
    defaultTheme: r = Of,
    rootShouldForwardProp: n = Xr,
    slotShouldForwardProp: o = Xr
  } = e, i = (s) => (0, Ef.default)((0, rt.default)({}, s, {
    theme: Yr((0, rt.default)({}, s, {
      defaultTheme: r,
      themeId: t
    }))
  }));
  return i.__mui_systemSx = !0, (s, c = {}) => {
    (0, rn.internal_processStyles)(s, (N) => N.filter((B) => !(B != null && B.__mui_systemSx)));
    const {
      name: p,
      slot: m,
      skipVariantsResolver: v,
      skipSx: g,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: b = wf(qa(m))
    } = c, x = (0, uo.default)(c, Rf), _ = p && p.startsWith("Mui") || m ? "components" : "custom", u = v !== void 0 ? v : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      m && m !== "Root" && m !== "root" || !1
    ), C = g || !1;
    let k;
    process.env.NODE_ENV !== "production" && p && (k = `${p}-${qa(m || "Root")}`);
    let D = Xr;
    m === "Root" || m === "root" ? D = n : m ? D = o : Cf(s) && (D = void 0);
    const j = (0, rn.default)(s, (0, rt.default)({
      shouldForwardProp: D,
      label: k
    }, x)), $ = (N) => typeof N == "function" && N.__emotion_real !== N || (0, hf.isPlainObject)(N) ? (B) => {
      const se = Yr({
        theme: B.theme,
        defaultTheme: r,
        themeId: t
      });
      return Jr(N, (0, rt.default)({}, B, {
        theme: se
      }), se.modularCssLayers ? _ : void 0);
    } : N, h = (N, ...B) => {
      let se = $(N);
      const be = B ? B.map($) : [];
      p && b && be.push((te) => {
        const Q = Yr((0, rt.default)({}, te, {
          defaultTheme: r,
          themeId: t
        }));
        if (!Q.components || !Q.components[p] || !Q.components[p].styleOverrides)
          return null;
        const ee = Q.components[p].styleOverrides, oe = {};
        return Object.entries(ee).forEach(([ae, W]) => {
          oe[ae] = Jr(W, (0, rt.default)({}, te, {
            theme: Q
          }), Q.modularCssLayers ? "theme" : void 0);
        }), b(te, oe);
      }), p && !u && be.push((te) => {
        var Q;
        const ee = Yr((0, rt.default)({}, te, {
          defaultTheme: r,
          themeId: t
        })), oe = ee == null || (Q = ee.components) == null || (Q = Q[p]) == null ? void 0 : Q.variants;
        return Jr({
          variants: oe
        }, (0, rt.default)({}, te, {
          theme: ee
        }), ee.modularCssLayers ? "theme" : void 0);
      }), C || be.push(i);
      const ue = be.length - B.length;
      if (Array.isArray(N) && ue > 0) {
        const te = new Array(ue).fill("");
        se = [...N, ...te], se.raw = [...N.raw, ...te];
      }
      const pe = j(se, ...be);
      if (process.env.NODE_ENV !== "production") {
        let te;
        p && (te = `${p}${(0, vf.default)(m || "")}`), te === void 0 && (te = `Styled(${(0, gf.default)(s)})`), pe.displayName = te;
      }
      return s.muiName && (pe.muiName = s.muiName), pe;
    };
    return j.withConfig && (h.withConfig = j.withConfig), h;
  };
}
function $f(e) {
  return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
}
const Yi = (e) => $f(e) && e !== "classes", gt = yf({
  themeId: ei,
  defaultTheme: sf,
  rootShouldForwardProp: Yi
});
process.env.NODE_ENV !== "production" && (y.node, y.object.isRequired);
function rr(e) {
  return Tl(e);
}
function kf(e) {
  return It("MuiSvgIcon", e);
}
jt("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const Af = ["children", "className", "color", "component", "fontSize", "htmlColor", "inheritViewBox", "titleAccess", "viewBox"], Mf = (e) => {
  const {
    color: t,
    fontSize: r,
    classes: n
  } = e, o = {
    root: ["root", t !== "inherit" && `color${Fe(t)}`, `fontSize${Fe(r)}`]
  };
  return Or(o, kf, n);
}, If = gt("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.root, r.color !== "inherit" && t[`color${Fe(r.color)}`], t[`fontSize${Fe(r.fontSize)}`]];
  }
})(({
  theme: e,
  ownerState: t
}) => {
  var r, n, o, i, s, c, p, m, v, g, b, x, _;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    // the <svg> will define the property that has `currentColor`
    // for example heroicons uses fill="none" and stroke="currentColor"
    fill: t.hasSvgAsChild ? void 0 : "currentColor",
    flexShrink: 0,
    transition: (r = e.transitions) == null || (n = r.create) == null ? void 0 : n.call(r, "fill", {
      duration: (o = e.transitions) == null || (o = o.duration) == null ? void 0 : o.shorter
    }),
    fontSize: {
      inherit: "inherit",
      small: ((i = e.typography) == null || (s = i.pxToRem) == null ? void 0 : s.call(i, 20)) || "1.25rem",
      medium: ((c = e.typography) == null || (p = c.pxToRem) == null ? void 0 : p.call(c, 24)) || "1.5rem",
      large: ((m = e.typography) == null || (v = m.pxToRem) == null ? void 0 : v.call(m, 35)) || "2.1875rem"
    }[t.fontSize],
    // TODO v5 deprecate, v6 remove for sx
    color: (g = (b = (e.vars || e).palette) == null || (b = b[t.color]) == null ? void 0 : b.main) != null ? g : {
      action: (x = (e.vars || e).palette) == null || (x = x.action) == null ? void 0 : x.active,
      disabled: (_ = (e.vars || e).palette) == null || (_ = _.action) == null ? void 0 : _.disabled,
      inherit: void 0
    }[t.color]
  };
}), nn = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = rr({
    props: t,
    name: "MuiSvgIcon"
  }), {
    children: o,
    className: i,
    color: s = "inherit",
    component: c = "svg",
    fontSize: p = "medium",
    htmlColor: m,
    inheritViewBox: v = !1,
    titleAccess: g,
    viewBox: b = "0 0 24 24"
  } = n, x = Ge(n, Af), _ = /* @__PURE__ */ P.isValidElement(o) && o.type === "svg", u = H({}, n, {
    color: s,
    component: c,
    fontSize: p,
    instanceFontSize: t.fontSize,
    inheritViewBox: v,
    viewBox: b,
    hasSvgAsChild: _
  }), C = {};
  v || (C.viewBox = b);
  const k = Mf(u);
  return /* @__PURE__ */ Le.jsxs(If, H({
    as: c,
    className: Ye(k.root, i),
    focusable: "false",
    color: m,
    "aria-hidden": g ? void 0 : !0,
    role: g ? "img" : void 0,
    ref: r
  }, C, x, _ && o.props, {
    ownerState: u,
    children: [_ ? o.props.children : o, g ? /* @__PURE__ */ Le.jsx("title", {
      children: g
    }) : null]
  }));
});
process.env.NODE_ENV !== "production" && (nn.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Node passed into the SVG element.
   */
  children: y.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * You can use the `htmlColor` prop to apply a color attribute to the SVG element.
   * @default 'inherit'
   */
  color: y.oneOfType([y.oneOf(["inherit", "action", "disabled", "primary", "secondary", "error", "info", "success", "warning"]), y.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: y.elementType,
  /**
   * The fontSize applied to the icon. Defaults to 24px, but can be configure to inherit font size.
   * @default 'medium'
   */
  fontSize: y.oneOfType([y.oneOf(["inherit", "large", "medium", "small"]), y.string]),
  /**
   * Applies a color attribute to the SVG element.
   */
  htmlColor: y.string,
  /**
   * If `true`, the root node will inherit the custom `component`'s viewBox and the `viewBox`
   * prop will be ignored.
   * Useful when you want to reference a custom `component` and have `SvgIcon` pass that
   * `component`'s viewBox to the root node.
   * @default false
   */
  inheritViewBox: y.bool,
  /**
   * The shape-rendering attribute. The behavior of the different options is described on the
   * [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/shape-rendering).
   * If you are having issues with blurry icons you should investigate this prop.
   */
  shapeRendering: y.string,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object]),
  /**
   * Provides a human-readable title for the element that contains it.
   * https://www.w3.org/TR/SVG-access/#Equivalent
   */
  titleAccess: y.string,
  /**
   * Allows you to redefine what the coordinates without units mean inside an SVG element.
   * For example, if the SVG element is 500 (width) by 200 (height),
   * and you pass viewBox="0 0 50 20",
   * this means that the coordinates inside the SVG will go from the top left corner (0,0)
   * to bottom right (50,20) and each unit will be worth 10px.
   * @default '0 0 24 24'
   */
  viewBox: y.string
});
nn.muiName = "SvgIcon";
function kd(e, t) {
  function r(n, o) {
    return /* @__PURE__ */ Le.jsx(nn, H({
      "data-testid": `${t}Icon`,
      ref: o
    }, n, {
      children: e
    }));
  }
  return process.env.NODE_ENV !== "production" && (r.displayName = `${t}Icon`), r.muiName = nn.muiName, /* @__PURE__ */ P.memo(/* @__PURE__ */ P.forwardRef(r));
}
function co(e, t) {
  return co = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(r, n) {
    return r.__proto__ = n, r;
  }, co(e, t);
}
function jf(e, t) {
  e.prototype = Object.create(t.prototype), e.prototype.constructor = e, co(e, t);
}
const Ka = Ht.createContext(null);
function Nf(e) {
  if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function Oo(e, t) {
  var r = function(i) {
    return t && P.isValidElement(i) ? t(i) : i;
  }, n = /* @__PURE__ */ Object.create(null);
  return e && P.Children.map(e, function(o) {
    return o;
  }).forEach(function(o) {
    n[o.key] = r(o);
  }), n;
}
function Df(e, t) {
  e = e || {}, t = t || {};
  function r(v) {
    return v in t ? t[v] : e[v];
  }
  var n = /* @__PURE__ */ Object.create(null), o = [];
  for (var i in e)
    i in t ? o.length && (n[i] = o, o = []) : o.push(i);
  var s, c = {};
  for (var p in t) {
    if (n[p])
      for (s = 0; s < n[p].length; s++) {
        var m = n[p][s];
        c[n[p][s]] = r(m);
      }
    c[p] = r(p);
  }
  for (s = 0; s < o.length; s++)
    c[o[s]] = r(o[s]);
  return c;
}
function Mt(e, t, r) {
  return r[t] != null ? r[t] : e.props[t];
}
function Ff(e, t) {
  return Oo(e.children, function(r) {
    return P.cloneElement(r, {
      onExited: t.bind(null, r),
      in: !0,
      appear: Mt(r, "appear", e),
      enter: Mt(r, "enter", e),
      exit: Mt(r, "exit", e)
    });
  });
}
function Lf(e, t, r) {
  var n = Oo(e.children), o = Df(t, n);
  return Object.keys(o).forEach(function(i) {
    var s = o[i];
    if (P.isValidElement(s)) {
      var c = i in t, p = i in n, m = t[i], v = P.isValidElement(m) && !m.props.in;
      p && (!c || v) ? o[i] = P.cloneElement(s, {
        onExited: r.bind(null, s),
        in: !0,
        exit: Mt(s, "exit", e),
        enter: Mt(s, "enter", e)
      }) : !p && c && !v ? o[i] = P.cloneElement(s, {
        in: !1
      }) : p && c && P.isValidElement(m) && (o[i] = P.cloneElement(s, {
        onExited: r.bind(null, s),
        in: m.props.in,
        exit: Mt(s, "exit", e),
        enter: Mt(s, "enter", e)
      }));
    }
  }), o;
}
var zf = Object.values || function(e) {
  return Object.keys(e).map(function(t) {
    return e[t];
  });
}, Vf = {
  component: "div",
  childFactory: function(t) {
    return t;
  }
}, wo = /* @__PURE__ */ function(e) {
  jf(t, e);
  function t(n, o) {
    var i;
    i = e.call(this, n, o) || this;
    var s = i.handleExited.bind(Nf(i));
    return i.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: s,
      firstRender: !0
    }, i;
  }
  var r = t.prototype;
  return r.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, r.componentWillUnmount = function() {
    this.mounted = !1;
  }, t.getDerivedStateFromProps = function(o, i) {
    var s = i.children, c = i.handleExited, p = i.firstRender;
    return {
      children: p ? Ff(o, c) : Lf(o, s, c),
      firstRender: !1
    };
  }, r.handleExited = function(o, i) {
    var s = Oo(this.props.children);
    o.key in s || (o.props.onExited && o.props.onExited(i), this.mounted && this.setState(function(c) {
      var p = H({}, c.children);
      return delete p[o.key], {
        children: p
      };
    }));
  }, r.render = function() {
    var o = this.props, i = o.component, s = o.childFactory, c = Ge(o, ["component", "childFactory"]), p = this.state.contextValue, m = zf(this.state.children).map(s);
    return delete c.appear, delete c.enter, delete c.exit, i === null ? /* @__PURE__ */ Ht.createElement(Ka.Provider, {
      value: p
    }, m) : /* @__PURE__ */ Ht.createElement(Ka.Provider, {
      value: p
    }, /* @__PURE__ */ Ht.createElement(i, c, m));
  }, t;
}(Ht.Component);
wo.propTypes = process.env.NODE_ENV !== "production" ? {
  /**
   * `<TransitionGroup>` renders a `<div>` by default. You can change this
   * behavior by providing a `component` prop.
   * If you use React v16+ and would like to avoid a wrapping `<div>` element
   * you can pass in `component={null}`. This is useful if the wrapping div
   * borks your css styles.
   */
  component: y.any,
  /**
   * A set of `<Transition>` components, that are toggled `in` and out as they
   * leave. the `<TransitionGroup>` will inject specific transition props, so
   * remember to spread them through if you are wrapping the `<Transition>` as
   * with our `<Fade>` example.
   *
   * While this component is meant for multiple `Transition` or `CSSTransition`
   * children, sometimes you may want to have a single transition child with
   * content that you want to be transitioned out and in when you change it
   * (e.g. routes, images etc.) In that case you can change the `key` prop of
   * the transition child as you change its content, this will cause
   * `TransitionGroup` to transition the child out and back in.
   */
  children: y.node,
  /**
   * A convenience prop that enables or disables appear animations
   * for all children. Note that specifying this will override any defaults set
   * on individual children Transitions.
   */
  appear: y.bool,
  /**
   * A convenience prop that enables or disables enter animations
   * for all children. Note that specifying this will override any defaults set
   * on individual children Transitions.
   */
  enter: y.bool,
  /**
   * A convenience prop that enables or disables exit animations
   * for all children. Note that specifying this will override any defaults set
   * on individual children Transitions.
   */
  exit: y.bool,
  /**
   * You may need to apply reactive updates to a child as it is exiting.
   * This is generally done by using `cloneElement` however in the case of an exiting
   * child the element has already been removed and not accessible to the consumer.
   *
   * If you do need to update a child as it leaves you can provide a `childFactory`
   * to wrap every child, even the ones that are leaving.
   *
   * @type Function(child: ReactElement) -> ReactElement
   */
  childFactory: y.func
} : {};
wo.defaultProps = Vf;
function qi(e) {
  const {
    className: t,
    classes: r,
    pulsate: n = !1,
    rippleX: o,
    rippleY: i,
    rippleSize: s,
    in: c,
    onExited: p,
    timeout: m
  } = e, [v, g] = P.useState(!1), b = Ye(t, r.ripple, r.rippleVisible, n && r.ripplePulsate), x = {
    width: s,
    height: s,
    top: -(s / 2) + i,
    left: -(s / 2) + o
  }, _ = Ye(r.child, v && r.childLeaving, n && r.childPulsate);
  return !c && !v && g(!0), P.useEffect(() => {
    if (!c && p != null) {
      const u = setTimeout(p, m);
      return () => {
        clearTimeout(u);
      };
    }
  }, [p, c, m]), /* @__PURE__ */ Le.jsx("span", {
    className: b,
    style: x,
    children: /* @__PURE__ */ Le.jsx("span", {
      className: _
    })
  });
}
process.env.NODE_ENV !== "production" && (qi.propTypes = {
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object.isRequired,
  className: y.string,
  /**
   * @ignore - injected from TransitionGroup
   */
  in: y.bool,
  /**
   * @ignore - injected from TransitionGroup
   */
  onExited: y.func,
  /**
   * If `true`, the ripple pulsates, typically indicating the keyboard focus state of an element.
   */
  pulsate: y.bool,
  /**
   * Diameter of the ripple.
   */
  rippleSize: y.number,
  /**
   * Horizontal position of the ripple center.
   */
  rippleX: y.number,
  /**
   * Vertical position of the ripple center.
   */
  rippleY: y.number,
  /**
   * exit delay
   */
  timeout: y.number.isRequired
});
const nt = jt("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), Bf = ["center", "classes", "className"];
let bn = (e) => e, Ga, Ha, Xa, Ja;
const lo = 550, Wf = 80, Uf = un(Ga || (Ga = bn`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`)), Yf = un(Ha || (Ha = bn`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`)), qf = un(Xa || (Xa = bn`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`)), Kf = gt("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), Gf = gt(qi, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})(Ja || (Ja = bn`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`), nt.rippleVisible, Uf, lo, ({
  theme: e
}) => e.transitions.easing.easeInOut, nt.ripplePulsate, ({
  theme: e
}) => e.transitions.duration.shorter, nt.child, nt.childLeaving, Yf, lo, ({
  theme: e
}) => e.transitions.easing.easeInOut, nt.childPulsate, qf, ({
  theme: e
}) => e.transitions.easing.easeInOut), Ki = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = rr({
    props: t,
    name: "MuiTouchRipple"
  }), {
    center: o = !1,
    classes: i = {},
    className: s
  } = n, c = Ge(n, Bf), [p, m] = P.useState([]), v = P.useRef(0), g = P.useRef(null);
  P.useEffect(() => {
    g.current && (g.current(), g.current = null);
  }, [p]);
  const b = P.useRef(!1), x = fl(), _ = P.useRef(null), u = P.useRef(null), C = P.useCallback(($) => {
    const {
      pulsate: h,
      rippleX: N,
      rippleY: B,
      rippleSize: se,
      cb: be
    } = $;
    m((ue) => [...ue, /* @__PURE__ */ Le.jsx(Gf, {
      classes: {
        ripple: Ye(i.ripple, nt.ripple),
        rippleVisible: Ye(i.rippleVisible, nt.rippleVisible),
        ripplePulsate: Ye(i.ripplePulsate, nt.ripplePulsate),
        child: Ye(i.child, nt.child),
        childLeaving: Ye(i.childLeaving, nt.childLeaving),
        childPulsate: Ye(i.childPulsate, nt.childPulsate)
      },
      timeout: lo,
      pulsate: h,
      rippleX: N,
      rippleY: B,
      rippleSize: se
    }, v.current)]), v.current += 1, g.current = be;
  }, [i]), k = P.useCallback(($ = {}, h = {}, N = () => {
  }) => {
    const {
      pulsate: B = !1,
      center: se = o || h.pulsate,
      fakeElement: be = !1
      // For test purposes
    } = h;
    if (($ == null ? void 0 : $.type) === "mousedown" && b.current) {
      b.current = !1;
      return;
    }
    ($ == null ? void 0 : $.type) === "touchstart" && (b.current = !0);
    const ue = be ? null : u.current, pe = ue ? ue.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let te, Q, ee;
    if (se || $ === void 0 || $.clientX === 0 && $.clientY === 0 || !$.clientX && !$.touches)
      te = Math.round(pe.width / 2), Q = Math.round(pe.height / 2);
    else {
      const {
        clientX: oe,
        clientY: ae
      } = $.touches && $.touches.length > 0 ? $.touches[0] : $;
      te = Math.round(oe - pe.left), Q = Math.round(ae - pe.top);
    }
    if (se)
      ee = Math.sqrt((2 * pe.width ** 2 + pe.height ** 2) / 3), ee % 2 === 0 && (ee += 1);
    else {
      const oe = Math.max(Math.abs((ue ? ue.clientWidth : 0) - te), te) * 2 + 2, ae = Math.max(Math.abs((ue ? ue.clientHeight : 0) - Q), Q) * 2 + 2;
      ee = Math.sqrt(oe ** 2 + ae ** 2);
    }
    $ != null && $.touches ? _.current === null && (_.current = () => {
      C({
        pulsate: B,
        rippleX: te,
        rippleY: Q,
        rippleSize: ee,
        cb: N
      });
    }, x.start(Wf, () => {
      _.current && (_.current(), _.current = null);
    })) : C({
      pulsate: B,
      rippleX: te,
      rippleY: Q,
      rippleSize: ee,
      cb: N
    });
  }, [o, C, x]), D = P.useCallback(() => {
    k({}, {
      pulsate: !0
    });
  }, [k]), j = P.useCallback(($, h) => {
    if (x.clear(), ($ == null ? void 0 : $.type) === "touchend" && _.current) {
      _.current(), _.current = null, x.start(0, () => {
        j($, h);
      });
      return;
    }
    _.current = null, m((N) => N.length > 0 ? N.slice(1) : N), g.current = h;
  }, [x]);
  return P.useImperativeHandle(r, () => ({
    pulsate: D,
    start: k,
    stop: j
  }), [D, k, j]), /* @__PURE__ */ Le.jsx(Kf, H({
    className: Ye(nt.root, i.root, s),
    ref: u
  }, c, {
    children: /* @__PURE__ */ Le.jsx(wo, {
      component: null,
      exit: !0,
      children: p
    })
  }));
});
process.env.NODE_ENV !== "production" && (Ki.propTypes = {
  /**
   * If `true`, the ripple starts at the center of the component
   * rather than at the point of interaction.
   */
  center: y.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string
});
function Hf(e) {
  return It("MuiButtonBase", e);
}
const Xf = jt("MuiButtonBase", ["root", "disabled", "focusVisible"]), Jf = ["action", "centerRipple", "children", "className", "component", "disabled", "disableRipple", "disableTouchRipple", "focusRipple", "focusVisibleClassName", "LinkComponent", "onBlur", "onClick", "onContextMenu", "onDragLeave", "onFocus", "onFocusVisible", "onKeyDown", "onKeyUp", "onMouseDown", "onMouseLeave", "onMouseUp", "onTouchEnd", "onTouchMove", "onTouchStart", "tabIndex", "TouchRippleProps", "touchRippleRef", "type"], Zf = (e) => {
  const {
    disabled: t,
    focusVisible: r,
    focusVisibleClassName: n,
    classes: o
  } = e, s = Or({
    root: ["root", t && "disabled", r && "focusVisible"]
  }, Hf, o);
  return r && n && (s.root += ` ${n}`), s;
}, Qf = gt("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (e, t) => t.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${Xf.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Gi = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = rr({
    props: t,
    name: "MuiButtonBase"
  }), {
    action: o,
    centerRipple: i = !1,
    children: s,
    className: c,
    component: p = "button",
    disabled: m = !1,
    disableRipple: v = !1,
    disableTouchRipple: g = !1,
    focusRipple: b = !1,
    LinkComponent: x = "a",
    onBlur: _,
    onClick: u,
    onContextMenu: C,
    onDragLeave: k,
    onFocus: D,
    onFocusVisible: j,
    onKeyDown: $,
    onKeyUp: h,
    onMouseDown: N,
    onMouseLeave: B,
    onMouseUp: se,
    onTouchEnd: be,
    onTouchMove: ue,
    onTouchStart: pe,
    tabIndex: te = 0,
    TouchRippleProps: Q,
    touchRippleRef: ee,
    type: oe
  } = n, ae = Ge(n, Jf), W = P.useRef(null), me = P.useRef(null), qe = ja(me, ee), {
    isFocusVisibleRef: O,
    onFocus: d,
    onBlur: T,
    ref: I
  } = bl(), [A, F] = P.useState(!1);
  m && A && F(!1), P.useImperativeHandle(o, () => ({
    focusVisible: () => {
      F(!0), W.current.focus();
    }
  }), []);
  const [z, U] = P.useState(!1);
  P.useEffect(() => {
    U(!0);
  }, []);
  const Y = z && !v && !m;
  P.useEffect(() => {
    A && b && !v && z && me.current.pulsate();
  }, [v, b, A, z]);
  function L(J, wt, Pt = g) {
    return Wr((Ft) => (wt && wt(Ft), !Pt && me.current && me.current[J](Ft), !0));
  }
  const G = L("start", N), $e = L("stop", C), R = L("stop", k), Oe = L("stop", se), Ke = L("stop", (J) => {
    A && J.preventDefault(), B && B(J);
  }), He = L("start", pe), ct = L("stop", be), pt = L("stop", ue), Nt = L("stop", (J) => {
    T(J), O.current === !1 && F(!1), _ && _(J);
  }, !1), mt = Wr((J) => {
    W.current || (W.current = J.currentTarget), d(J), O.current === !0 && (F(!0), j && j(J)), D && D(J);
  }), Xe = () => {
    const J = W.current;
    return p && p !== "button" && !(J.tagName === "A" && J.href);
  }, st = P.useRef(!1), bt = Wr((J) => {
    b && !st.current && A && me.current && J.key === " " && (st.current = !0, me.current.stop(J, () => {
      me.current.start(J);
    })), J.target === J.currentTarget && Xe() && J.key === " " && J.preventDefault(), $ && $(J), J.target === J.currentTarget && Xe() && J.key === "Enter" && !m && (J.preventDefault(), u && u(J));
  }), Dt = Wr((J) => {
    b && J.key === " " && me.current && A && !J.defaultPrevented && (st.current = !1, me.current.stop(J, () => {
      me.current.pulsate(J);
    })), h && h(J), u && J.target === J.currentTarget && Xe() && J.key === " " && !J.defaultPrevented && u(J);
  });
  let yt = p;
  yt === "button" && (ae.href || ae.to) && (yt = x);
  const tt = {};
  yt === "button" ? (tt.type = oe === void 0 ? "button" : oe, tt.disabled = m) : (!ae.href && !ae.to && (tt.role = "button"), m && (tt["aria-disabled"] = m));
  const Ot = ja(r, I, W);
  process.env.NODE_ENV !== "production" && P.useEffect(() => {
    Y && !me.current && console.error(["MUI: The `component` prop provided to ButtonBase is invalid.", "Please make sure the children prop is rendered in this custom component."].join(`
`));
  }, [Y]);
  const Et = H({}, n, {
    centerRipple: i,
    component: p,
    disabled: m,
    disableRipple: v,
    disableTouchRipple: g,
    focusRipple: b,
    tabIndex: te,
    focusVisible: A
  }), nr = Zf(Et);
  return /* @__PURE__ */ Le.jsxs(Qf, H({
    as: yt,
    className: Ye(nr.root, c),
    ownerState: Et,
    onBlur: Nt,
    onClick: u,
    onContextMenu: $e,
    onFocus: mt,
    onKeyDown: bt,
    onKeyUp: Dt,
    onMouseDown: G,
    onMouseLeave: Ke,
    onMouseUp: Oe,
    onDragLeave: R,
    onTouchEnd: ct,
    onTouchMove: pt,
    onTouchStart: He,
    ref: Ot,
    tabIndex: m ? -1 : te,
    type: oe
  }, tt, ae, {
    children: [s, Y ? (
      /* TouchRipple is only needed client-side, x2 boost on the server. */
      /* @__PURE__ */ Le.jsx(Ki, H({
        ref: qe,
        center: i
      }, Q))
    ) : null]
  }));
});
process.env.NODE_ENV !== "production" && (Gi.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * A ref for imperative actions.
   * It currently only supports `focusVisible()` action.
   */
  action: ol,
  /**
   * If `true`, the ripples are centered.
   * They won't start at the cursor interaction position.
   * @default false
   */
  centerRipple: y.bool,
  /**
   * The content of the component.
   */
  children: y.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: nl,
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled: y.bool,
  /**
   * If `true`, the ripple effect is disabled.
   *
   * ⚠️ Without a ripple there is no styling for :focus-visible by default. Be sure
   * to highlight the element by applying separate styles with the `.Mui-focusVisible` class.
   * @default false
   */
  disableRipple: y.bool,
  /**
   * If `true`, the touch ripple effect is disabled.
   * @default false
   */
  disableTouchRipple: y.bool,
  /**
   * If `true`, the base button will have a keyboard focus ripple.
   * @default false
   */
  focusRipple: y.bool,
  /**
   * This prop can help identify which element has keyboard focus.
   * The class name will be applied when the element gains the focus through keyboard interaction.
   * It's a polyfill for the [CSS :focus-visible selector](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo).
   * The rationale for using this feature [is explained here](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md).
   * A [polyfill can be used](https://github.com/WICG/focus-visible) to apply a `focus-visible` class to other components
   * if needed.
   */
  focusVisibleClassName: y.string,
  /**
   * @ignore
   */
  href: y.any,
  /**
   * The component used to render a link when the `href` prop is provided.
   * @default 'a'
   */
  LinkComponent: y.elementType,
  /**
   * @ignore
   */
  onBlur: y.func,
  /**
   * @ignore
   */
  onClick: y.func,
  /**
   * @ignore
   */
  onContextMenu: y.func,
  /**
   * @ignore
   */
  onDragLeave: y.func,
  /**
   * @ignore
   */
  onFocus: y.func,
  /**
   * Callback fired when the component is focused with a keyboard.
   * We trigger a `onFocus` callback too.
   */
  onFocusVisible: y.func,
  /**
   * @ignore
   */
  onKeyDown: y.func,
  /**
   * @ignore
   */
  onKeyUp: y.func,
  /**
   * @ignore
   */
  onMouseDown: y.func,
  /**
   * @ignore
   */
  onMouseLeave: y.func,
  /**
   * @ignore
   */
  onMouseUp: y.func,
  /**
   * @ignore
   */
  onTouchEnd: y.func,
  /**
   * @ignore
   */
  onTouchMove: y.func,
  /**
   * @ignore
   */
  onTouchStart: y.func,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object]),
  /**
   * @default 0
   */
  tabIndex: y.number,
  /**
   * Props applied to the `TouchRipple` element.
   */
  TouchRippleProps: y.object,
  /**
   * A ref that points to the `TouchRipple` element.
   */
  touchRippleRef: y.oneOfType([y.func, y.shape({
    current: y.shape({
      pulsate: y.func.isRequired,
      start: y.func.isRequired,
      stop: y.func.isRequired
    })
  })]),
  /**
   * @ignore
   */
  type: y.oneOfType([y.oneOf(["button", "reset", "submit"]), y.string])
});
function ed(e) {
  return It("MuiTypography", e);
}
jt("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const td = ["align", "className", "component", "gutterBottom", "noWrap", "paragraph", "variant", "variantMapping"], rd = (e) => {
  const {
    align: t,
    gutterBottom: r,
    noWrap: n,
    paragraph: o,
    variant: i,
    classes: s
  } = e, c = {
    root: ["root", i, e.align !== "inherit" && `align${Fe(t)}`, r && "gutterBottom", n && "noWrap", o && "paragraph"]
  };
  return Or(c, ed, s);
}, nd = gt("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.root, r.variant && t[r.variant], r.align !== "inherit" && t[`align${Fe(r.align)}`], r.noWrap && t.noWrap, r.gutterBottom && t.gutterBottom, r.paragraph && t.paragraph];
  }
})(({
  theme: e,
  ownerState: t
}) => H({
  margin: 0
}, t.variant === "inherit" && {
  // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
  font: "inherit"
}, t.variant !== "inherit" && e.typography[t.variant], t.align !== "inherit" && {
  textAlign: t.align
}, t.noWrap && {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
}, t.gutterBottom && {
  marginBottom: "0.35em"
}, t.paragraph && {
  marginBottom: 16
})), Za = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, od = {
  primary: "primary.main",
  textPrimary: "text.primary",
  secondary: "secondary.main",
  textSecondary: "text.secondary",
  error: "error.main"
}, ad = (e) => od[e] || e, id = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = rr({
    props: t,
    name: "MuiTypography"
  }), o = ad(n.color), i = Ro(H({}, n, {
    color: o
  })), {
    align: s = "inherit",
    className: c,
    component: p,
    gutterBottom: m = !1,
    noWrap: v = !1,
    paragraph: g = !1,
    variant: b = "body1",
    variantMapping: x = Za
  } = i, _ = Ge(i, td), u = H({}, i, {
    align: s,
    color: o,
    className: c,
    component: p,
    gutterBottom: m,
    noWrap: v,
    paragraph: g,
    variant: b,
    variantMapping: x
  }), C = p || (g ? "p" : x[b] || Za[b]) || "span", k = rd(u);
  return /* @__PURE__ */ Le.jsx(nd, H({
    as: C,
    ref: r,
    ownerState: u,
    className: Ye(k.root, c)
  }, _));
});
process.env.NODE_ENV !== "production" && (id.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Set the text-align on the component.
   * @default 'inherit'
   */
  align: y.oneOf(["center", "inherit", "justify", "left", "right"]),
  /**
   * The content of the component.
   */
  children: y.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: y.elementType,
  /**
   * If `true`, the text will have a bottom margin.
   * @default false
   */
  gutterBottom: y.bool,
  /**
   * If `true`, the text will not wrap, but instead will truncate with a text overflow ellipsis.
   *
   * Note that text overflow can only happen with block or inline-block level elements
   * (the element needs to have a width in order to overflow).
   * @default false
   */
  noWrap: y.bool,
  /**
   * If `true`, the element will be a paragraph element.
   * @default false
   */
  paragraph: y.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object]),
  /**
   * Applies the theme typography styles.
   * @default 'body1'
   */
  variant: y.oneOfType([y.oneOf(["body1", "body2", "button", "caption", "h1", "h2", "h3", "h4", "h5", "h6", "inherit", "overline", "subtitle1", "subtitle2"]), y.string]),
  /**
   * The component maps the variant prop to a range of different HTML element types.
   * For instance, subtitle1 to `<h6>`.
   * If you wish to change that mapping, you can provide your own.
   * Alternatively, you can use the `component` prop.
   * @default {
   *   h1: 'h1',
   *   h2: 'h2',
   *   h3: 'h3',
   *   h4: 'h4',
   *   h5: 'h5',
   *   h6: 'h6',
   *   subtitle1: 'h6',
   *   subtitle2: 'h6',
   *   body1: 'p',
   *   body2: 'p',
   *   inherit: 'p',
   * }
   */
  variantMapping: y.object
});
const sd = jt("MuiBox", ["root"]), ud = Wi(), cd = Uc({
  themeId: ei,
  defaultTheme: ud,
  defaultClassName: sd.root,
  generateClassName: ki.generate
});
process.env.NODE_ENV !== "production" && (cd.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  children: y.node,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: y.elementType,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object])
});
function ld(e) {
  return It("MuiButton", e);
}
const qr = jt("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge"]), Hi = /* @__PURE__ */ P.createContext({});
process.env.NODE_ENV !== "production" && (Hi.displayName = "ButtonGroupContext");
const Xi = /* @__PURE__ */ P.createContext(void 0);
process.env.NODE_ENV !== "production" && (Xi.displayName = "ButtonGroupButtonContext");
const fd = ["children", "color", "component", "className", "disabled", "disableElevation", "disableFocusRipple", "endIcon", "focusVisibleClassName", "fullWidth", "size", "startIcon", "type", "variant"], dd = (e) => {
  const {
    color: t,
    disableElevation: r,
    fullWidth: n,
    size: o,
    variant: i,
    classes: s
  } = e, c = {
    root: ["root", i, `${i}${Fe(t)}`, `size${Fe(o)}`, `${i}Size${Fe(o)}`, `color${Fe(t)}`, r && "disableElevation", n && "fullWidth"],
    label: ["label"],
    startIcon: ["icon", "startIcon", `iconSize${Fe(o)}`],
    endIcon: ["icon", "endIcon", `iconSize${Fe(o)}`]
  }, p = Or(c, ld, s);
  return H({}, s, p);
}, Ji = (e) => H({}, e.size === "small" && {
  "& > *:nth-of-type(1)": {
    fontSize: 18
  }
}, e.size === "medium" && {
  "& > *:nth-of-type(1)": {
    fontSize: 20
  }
}, e.size === "large" && {
  "& > *:nth-of-type(1)": {
    fontSize: 22
  }
}), pd = gt(Gi, {
  shouldForwardProp: (e) => Yi(e) || e === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.root, t[r.variant], t[`${r.variant}${Fe(r.color)}`], t[`size${Fe(r.size)}`], t[`${r.variant}Size${Fe(r.size)}`], r.color === "inherit" && t.colorInherit, r.disableElevation && t.disableElevation, r.fullWidth && t.fullWidth];
  }
})(({
  theme: e,
  ownerState: t
}) => {
  var r, n;
  const o = e.palette.mode === "light" ? e.palette.grey[300] : e.palette.grey[800], i = e.palette.mode === "light" ? e.palette.grey.A100 : e.palette.grey[700];
  return H({}, e.typography.button, {
    minWidth: 64,
    padding: "6px 16px",
    borderRadius: (e.vars || e).shape.borderRadius,
    transition: e.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: e.transitions.duration.short
    }),
    "&:hover": H({
      textDecoration: "none",
      backgroundColor: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / ${e.vars.palette.action.hoverOpacity})` : Ur(e.palette.text.primary, e.palette.action.hoverOpacity),
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }, t.variant === "text" && t.color !== "inherit" && {
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Ur(e.palette[t.color].main, e.palette.action.hoverOpacity),
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }, t.variant === "outlined" && t.color !== "inherit" && {
      border: `1px solid ${(e.vars || e).palette[t.color].main}`,
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : Ur(e.palette[t.color].main, e.palette.action.hoverOpacity),
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }, t.variant === "contained" && {
      backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedHoverBg : i,
      boxShadow: (e.vars || e).shadows[4],
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        boxShadow: (e.vars || e).shadows[2],
        backgroundColor: (e.vars || e).palette.grey[300]
      }
    }, t.variant === "contained" && t.color !== "inherit" && {
      backgroundColor: (e.vars || e).palette[t.color].dark,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (e.vars || e).palette[t.color].main
      }
    }),
    "&:active": H({}, t.variant === "contained" && {
      boxShadow: (e.vars || e).shadows[8]
    }),
    [`&.${qr.focusVisible}`]: H({}, t.variant === "contained" && {
      boxShadow: (e.vars || e).shadows[6]
    }),
    [`&.${qr.disabled}`]: H({
      color: (e.vars || e).palette.action.disabled
    }, t.variant === "outlined" && {
      border: `1px solid ${(e.vars || e).palette.action.disabledBackground}`
    }, t.variant === "contained" && {
      color: (e.vars || e).palette.action.disabled,
      boxShadow: (e.vars || e).shadows[0],
      backgroundColor: (e.vars || e).palette.action.disabledBackground
    })
  }, t.variant === "text" && {
    padding: "6px 8px"
  }, t.variant === "text" && t.color !== "inherit" && {
    color: (e.vars || e).palette[t.color].main
  }, t.variant === "outlined" && {
    padding: "5px 15px",
    border: "1px solid currentColor"
  }, t.variant === "outlined" && t.color !== "inherit" && {
    color: (e.vars || e).palette[t.color].main,
    border: e.vars ? `1px solid rgba(${e.vars.palette[t.color].mainChannel} / 0.5)` : `1px solid ${Ur(e.palette[t.color].main, 0.5)}`
  }, t.variant === "contained" && {
    color: e.vars ? (
      // this is safe because grey does not change between default light/dark mode
      e.vars.palette.text.primary
    ) : (r = (n = e.palette).getContrastText) == null ? void 0 : r.call(n, e.palette.grey[300]),
    backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedBg : o,
    boxShadow: (e.vars || e).shadows[2]
  }, t.variant === "contained" && t.color !== "inherit" && {
    color: (e.vars || e).palette[t.color].contrastText,
    backgroundColor: (e.vars || e).palette[t.color].main
  }, t.color === "inherit" && {
    color: "inherit",
    borderColor: "currentColor"
  }, t.size === "small" && t.variant === "text" && {
    padding: "4px 5px",
    fontSize: e.typography.pxToRem(13)
  }, t.size === "large" && t.variant === "text" && {
    padding: "8px 11px",
    fontSize: e.typography.pxToRem(15)
  }, t.size === "small" && t.variant === "outlined" && {
    padding: "3px 9px",
    fontSize: e.typography.pxToRem(13)
  }, t.size === "large" && t.variant === "outlined" && {
    padding: "7px 21px",
    fontSize: e.typography.pxToRem(15)
  }, t.size === "small" && t.variant === "contained" && {
    padding: "4px 10px",
    fontSize: e.typography.pxToRem(13)
  }, t.size === "large" && t.variant === "contained" && {
    padding: "8px 22px",
    fontSize: e.typography.pxToRem(15)
  }, t.fullWidth && {
    width: "100%"
  });
}, ({
  ownerState: e
}) => e.disableElevation && {
  boxShadow: "none",
  "&:hover": {
    boxShadow: "none"
  },
  [`&.${qr.focusVisible}`]: {
    boxShadow: "none"
  },
  "&:active": {
    boxShadow: "none"
  },
  [`&.${qr.disabled}`]: {
    boxShadow: "none"
  }
}), md = gt("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.startIcon, t[`iconSize${Fe(r.size)}`]];
  }
})(({
  ownerState: e
}) => H({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4
}, e.size === "small" && {
  marginLeft: -2
}, Ji(e))), yd = gt("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.endIcon, t[`iconSize${Fe(r.size)}`]];
  }
})(({
  ownerState: e
}) => H({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8
}, e.size === "small" && {
  marginRight: -2
}, Ji(e))), hd = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = P.useContext(Hi), o = P.useContext(Xi), i = en(n, t), s = rr({
    props: i,
    name: "MuiButton"
  }), {
    children: c,
    color: p = "primary",
    component: m = "button",
    className: v,
    disabled: g = !1,
    disableElevation: b = !1,
    disableFocusRipple: x = !1,
    endIcon: _,
    focusVisibleClassName: u,
    fullWidth: C = !1,
    size: k = "medium",
    startIcon: D,
    type: j,
    variant: $ = "text"
  } = s, h = Ge(s, fd), N = H({}, s, {
    color: p,
    component: m,
    disabled: g,
    disableElevation: b,
    disableFocusRipple: x,
    fullWidth: C,
    size: k,
    type: j,
    variant: $
  }), B = dd(N), se = D && /* @__PURE__ */ Le.jsx(md, {
    className: B.startIcon,
    ownerState: N,
    children: D
  }), be = _ && /* @__PURE__ */ Le.jsx(yd, {
    className: B.endIcon,
    ownerState: N,
    children: _
  }), ue = o || "";
  return /* @__PURE__ */ Le.jsxs(pd, H({
    ownerState: N,
    className: Ye(n.className, B.root, v, ue),
    component: m,
    disabled: g,
    focusRipple: !x,
    focusVisibleClassName: Ye(B.focusVisible, u),
    ref: r,
    type: j
  }, h, {
    classes: B,
    children: [se, c, be]
  }));
});
process.env.NODE_ENV !== "production" && (hd.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: y.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'primary'
   */
  color: y.oneOfType([y.oneOf(["inherit", "primary", "secondary", "success", "error", "info", "warning"]), y.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: y.elementType,
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled: y.bool,
  /**
   * If `true`, no elevation is used.
   * @default false
   */
  disableElevation: y.bool,
  /**
   * If `true`, the  keyboard focus ripple is disabled.
   * @default false
   */
  disableFocusRipple: y.bool,
  /**
   * If `true`, the ripple effect is disabled.
   *
   * ⚠️ Without a ripple there is no styling for :focus-visible by default. Be sure
   * to highlight the element by applying separate styles with the `.Mui-focusVisible` class.
   * @default false
   */
  disableRipple: y.bool,
  /**
   * Element placed after the children.
   */
  endIcon: y.node,
  /**
   * @ignore
   */
  focusVisibleClassName: y.string,
  /**
   * If `true`, the button will take up the full width of its container.
   * @default false
   */
  fullWidth: y.bool,
  /**
   * The URL to link to when the button is clicked.
   * If defined, an `a` element will be used as the root node.
   */
  href: y.string,
  /**
   * The size of the component.
   * `small` is equivalent to the dense button styling.
   * @default 'medium'
   */
  size: y.oneOfType([y.oneOf(["small", "medium", "large"]), y.string]),
  /**
   * Element placed before the children.
   */
  startIcon: y.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object]),
  /**
   * @ignore
   */
  type: y.oneOfType([y.oneOf(["button", "reset", "submit"]), y.string]),
  /**
   * The variant to use.
   * @default 'text'
   */
  variant: y.oneOfType([y.oneOf(["contained", "outlined", "text"]), y.string])
});
const Zi = /* @__PURE__ */ P.createContext({});
process.env.NODE_ENV !== "production" && (Zi.displayName = "ListContext");
function vd(e) {
  return It("MuiList", e);
}
jt("MuiList", ["root", "padding", "dense", "subheader"]);
const gd = ["children", "className", "component", "dense", "disablePadding", "subheader"], bd = (e) => {
  const {
    classes: t,
    disablePadding: r,
    dense: n,
    subheader: o
  } = e;
  return Or({
    root: ["root", !r && "padding", n && "dense", o && "subheader"]
  }, vd, t);
}, Ed = gt("ul", {
  name: "MuiList",
  slot: "Root",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.root, !r.disablePadding && t.padding, r.dense && t.dense, r.subheader && t.subheader];
  }
})(({
  ownerState: e
}) => H({
  listStyle: "none",
  margin: 0,
  padding: 0,
  position: "relative"
}, !e.disablePadding && {
  paddingTop: 8,
  paddingBottom: 8
}, e.subheader && {
  paddingTop: 0
})), _d = /* @__PURE__ */ P.forwardRef(function(t, r) {
  const n = rr({
    props: t,
    name: "MuiList"
  }), {
    children: o,
    className: i,
    component: s = "ul",
    dense: c = !1,
    disablePadding: p = !1,
    subheader: m
  } = n, v = Ge(n, gd), g = P.useMemo(() => ({
    dense: c
  }), [c]), b = H({}, n, {
    component: s,
    dense: c,
    disablePadding: p
  }), x = bd(b);
  return /* @__PURE__ */ Le.jsx(Zi.Provider, {
    value: g,
    children: /* @__PURE__ */ Le.jsxs(Ed, H({
      as: s,
      className: Ye(x.root, i),
      ref: r,
      ownerState: b
    }, v, {
      children: [m, o]
    }))
  });
});
process.env.NODE_ENV !== "production" && (_d.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: y.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: y.object,
  /**
   * @ignore
   */
  className: y.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: y.elementType,
  /**
   * If `true`, compact vertical padding designed for keyboard and mouse input is used for
   * the list and list items.
   * The prop is available to descendant components as the `dense` context.
   * @default false
   */
  dense: y.bool,
  /**
   * If `true`, vertical padding is removed from the list.
   * @default false
   */
  disablePadding: y.bool,
  /**
   * The content of the subheader, normally `ListSubheader`.
   */
  subheader: y.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: y.oneOfType([y.arrayOf(y.oneOfType([y.func, y.object, y.bool])), y.func, y.object])
});
export {
  Cd as $,
  sf as A,
  Qa as B,
  jf as C,
  Ka as D,
  jt as E,
  rr as F,
  Ti as G,
  gt as H,
  Ur as I,
  Jc as J,
  il as K,
  Od as L,
  Wr as M,
  xd as N,
  hr as O,
  y as P,
  ol as Q,
  Ht as R,
  nl as S,
  ei as T,
  kd as U,
  Pd as V,
  Gi as W,
  Yi as X,
  al as Y,
  Sd as Z,
  Ge as _,
  Fu as a,
  id as a0,
  fl as a1,
  ka as a2,
  _d as a3,
  wd as a4,
  $f as a5,
  Ol as a6,
  Cl as a7,
  cd as a8,
  hd as a9,
  ki as aa,
  bl as ab,
  gi as ac,
  un as ad,
  Zi as ae,
  xt as af,
  Ni as ag,
  H as b,
  Fe as c,
  To as d,
  St as e,
  Cr as f,
  Hc as g,
  el as h,
  Lu as i,
  Le as j,
  $d as k,
  Ye as l,
  ja as m,
  P as n,
  Ro as o,
  vt as p,
  Rd as q,
  en as r,
  Ri as s,
  Oi as t,
  Fc as u,
  ut as v,
  Td as w,
  Or as x,
  It as y,
  Sr as z
};
