import { u as N0, j as he, G as bN, i as C0, P as s, a as EN, _ as Et, s as CN, b as P, c as gn, g as xN, d as WT, e as TN, f as RN, r as wN, h as Oy, k as xy, l as rn, m as ai, n as Q, o as kN, p as gT, q as p0, t as ON, v as Dy, w as DN, x as zn, y as Un, z as ST, A as YT, T as qT, B as NN, C as MN, R as my, D as QT, E as Vn, F as rr, H as ut, I as sv, J as Df, K as bT, L as Os, M as x0, N as GT, O as KT, Q as Mi, S as XT, U as _N, V as T0, W as LN, X as vo, Y as ri, Z as ET, $ as v0, a0 as R0, a1 as zN, a2 as M0, a3 as UN, a4 as ZT, a5 as AN, a6 as FN, a7 as PN, a8 as jN, a9 as HN } from "./chunks/List-Bta3VFf6.js";
function h0(f) {
  const v = C0(f);
  return f !== v && v.styles ? (v.styles.match(/^@layer\s+[^{]*$/) || (v.styles = `@layer global{${v.styles}}`), v) : f;
}
function JT({
  styles: f,
  themeId: v,
  defaultTheme: y = {}
}) {
  const C = N0(y), R = v && C[v] || C;
  let x = typeof f == "function" ? f(R) : f;
  return R.modularCssLayers && (Array.isArray(x) ? x = x.map((g) => h0(typeof g == "function" ? g(R) : g)) : x = h0(x)), /* @__PURE__ */ he.jsx(bN, {
    styles: x
  });
}
process.env.NODE_ENV !== "production" && (JT.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  defaultTheme: s.object,
  /**
   * @ignore
   */
  styles: s.oneOfType([s.array, s.func, s.number, s.object, s.string, s.bool]),
  /**
   * @ignore
   */
  themeId: s.string
});
const VN = ["ownerState"], BN = ["variants"], $N = ["name", "slot", "skipVariantsResolver", "skipSx", "overridesResolver"];
function IN(f) {
  return Object.keys(f).length === 0;
}
function WN(f) {
  return typeof f == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  f.charCodeAt(0) > 96;
}
function m0(f) {
  return f !== "ownerState" && f !== "theme" && f !== "sx" && f !== "as";
}
function CT(f, v) {
  return v && f && typeof f == "object" && f.styles && !f.styles.startsWith("@layer") && (f.styles = `@layer ${v}{${String(f.styles)}}`), f;
}
const YN = WT(), xT = (f) => f && f.charAt(0).toLowerCase() + f.slice(1);
function yy({
  defaultTheme: f,
  theme: v,
  themeId: y
}) {
  return IN(v) ? f : v[y] || v;
}
function qN(f) {
  return f ? (v, y) => y[f] : null;
}
function Ey(f, v, y) {
  let {
    ownerState: C
  } = v, R = Et(v, VN);
  const x = typeof f == "function" ? f(P({
    ownerState: C
  }, R)) : f;
  if (Array.isArray(x))
    return x.flatMap((g) => Ey(g, P({
      ownerState: C
    }, R), y));
  if (x && typeof x == "object" && Array.isArray(x.variants)) {
    const {
      variants: g = []
    } = x;
    let k = Et(x, BN);
    return g.forEach((D) => {
      let Y = !0;
      if (typeof D.props == "function" ? Y = D.props(P({
        ownerState: C
      }, R, C)) : Object.keys(D.props).forEach((z) => {
        (C == null ? void 0 : C[z]) !== D.props[z] && R[z] !== D.props[z] && (Y = !1);
      }), Y) {
        Array.isArray(k) || (k = [k]);
        const z = typeof D.style == "function" ? D.style(P({
          ownerState: C
        }, R, C)) : D.style;
        k.push(y ? CT(C0(z), y) : z);
      }
    }), k;
  }
  return y ? CT(C0(x), y) : x;
}
function QN(f = {}) {
  const {
    themeId: v,
    defaultTheme: y = YN,
    rootShouldForwardProp: C = m0,
    slotShouldForwardProp: R = m0
  } = f, x = (g) => RN(P({}, g, {
    theme: yy(P({}, g, {
      defaultTheme: y,
      themeId: v
    }))
  }));
  return x.__mui_systemSx = !0, (g, L = {}) => {
    EN(g, (ne) => ne.filter((Z) => !(Z != null && Z.__mui_systemSx)));
    const {
      name: k,
      slot: D,
      skipVariantsResolver: Y,
      skipSx: z,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: q = qN(xT(D))
    } = L, G = Et(L, $N), J = k && k.startsWith("Mui") || D ? "components" : "custom", se = Y !== void 0 ? Y : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      D && D !== "Root" && D !== "root" || !1
    ), ie = z || !1;
    let ve;
    process.env.NODE_ENV !== "production" && k && (ve = `${k}-${xT(D || "Root")}`);
    let me = m0;
    D === "Root" || D === "root" ? me = C : D ? me = R : WN(g) && (me = void 0);
    const j = CN(g, P({
      shouldForwardProp: me,
      label: ve
    }, G)), I = (ne) => typeof ne == "function" && ne.__emotion_real !== ne || TN(ne) ? (Z) => {
      const Ee = yy({
        theme: Z.theme,
        defaultTheme: y,
        themeId: v
      });
      return Ey(ne, P({}, Z, {
        theme: Ee
      }), Ee.modularCssLayers ? J : void 0);
    } : ne, ee = (ne, ...Z) => {
      let Ee = I(ne);
      const ke = Z ? Z.map(I) : [];
      k && q && ke.push((ye) => {
        const oe = yy(P({}, ye, {
          defaultTheme: y,
          themeId: v
        }));
        if (!oe.components || !oe.components[k] || !oe.components[k].styleOverrides)
          return null;
        const be = oe.components[k].styleOverrides, Se = {};
        return Object.entries(be).forEach(([xe, ze]) => {
          Se[xe] = Ey(ze, P({}, ye, {
            theme: oe
          }), oe.modularCssLayers ? "theme" : void 0);
        }), q(ye, Se);
      }), k && !se && ke.push((ye) => {
        var oe;
        const be = yy(P({}, ye, {
          defaultTheme: y,
          themeId: v
        })), Se = be == null || (oe = be.components) == null || (oe = oe[k]) == null ? void 0 : oe.variants;
        return Ey({
          variants: Se
        }, P({}, ye, {
          theme: be
        }), be.modularCssLayers ? "theme" : void 0);
      }), ie || ke.push(x);
      const Ue = ke.length - Z.length;
      if (Array.isArray(ne) && Ue > 0) {
        const ye = new Array(Ue).fill("");
        Ee = [...ne, ...ye], Ee.raw = [...ne.raw, ...ye];
      }
      const Le = j(Ee, ...ke);
      if (process.env.NODE_ENV !== "production") {
        let ye;
        k && (ye = `${k}${gn(D || "")}`), ye === void 0 && (ye = `Styled(${xN(g)})`), Le.displayName = ye;
      }
      return g.muiName && (Le.muiName = g.muiName), Le;
    };
    return j.withConfig && (ee.withConfig = j.withConfig), ee;
  };
}
const GN = QN();
function KN(f) {
  const {
    theme: v,
    name: y,
    props: C
  } = f;
  return !v || !v.components || !v.components[y] || !v.components[y].defaultProps ? C : wN(v.components[y].defaultProps, C);
}
function XN({
  props: f,
  name: v,
  defaultTheme: y,
  themeId: C
}) {
  let R = N0(y);
  return C && (R = R[C] || R), KN({
    theme: R,
    name: v,
    props: f
  });
}
function ZN(f) {
  const {
    prototype: v = {}
  } = f;
  return !!v.isReactComponent;
}
function eR(f, v, y, C, R) {
  const x = f[v], g = R || v;
  if (x == null || // When server-side rendering React doesn't warn either.
  // This is not an accurate check for SSR.
  // This is only in place for Emotion compat.
  // TODO: Revisit once https://github.com/facebook/react/issues/20047 is resolved.
  typeof window > "u")
    return null;
  let L;
  const k = x.type;
  return typeof k == "function" && !ZN(k) && (L = "Did you accidentally use a plain function component for an element instead?"), L !== void 0 ? new Error(`Invalid ${C} \`${g}\` supplied to \`${y}\`. Expected an element that can hold a ref. ${L} For more information see https://mui.com/r/caveat-with-refs-guide`) : null;
}
const fv = Oy(s.element, eR);
fv.isRequired = Oy(s.element.isRequired, eR);
const JN = "exact-prop: ​";
function tR(f) {
  return process.env.NODE_ENV === "production" ? f : P({}, f, {
    [JN]: (v) => {
      const y = Object.keys(v).filter((C) => !f.hasOwnProperty(C));
      return y.length > 0 ? new Error(`The following props are not supported: ${y.map((C) => `\`${C}\``).join(", ")}. Please remove them.`) : null;
    }
  });
}
function cv(f, v, y, C, R) {
  if (process.env.NODE_ENV === "production")
    return null;
  const x = f[v], g = R || v;
  return x == null ? null : x && x.nodeType !== 1 ? new Error(`Invalid ${C} \`${g}\` supplied to \`${y}\`. Expected an HTMLElement.`) : null;
}
function nR(f) {
  const v = f.documentElement.clientWidth;
  return Math.abs(window.innerWidth - v);
}
function eM(f) {
  const v = typeof f;
  switch (v) {
    case "number":
      return Number.isNaN(f) ? "NaN" : Number.isFinite(f) ? f !== Math.floor(f) ? "float" : "number" : "Infinity";
    case "object":
      return f === null ? "null" : f.constructor.name;
    default:
      return v;
  }
}
function tM(f) {
  return typeof f == "number" && isFinite(f) && Math.floor(f) === f;
}
const nM = Number.isInteger || tM;
function rR(f, v, y, C) {
  const R = f[v];
  if (R == null || !nM(R)) {
    const x = eM(R);
    return new RangeError(`Invalid ${C} \`${v}\` of type \`${x}\` supplied to \`${y}\`, expected \`integer\`.`);
  }
  return null;
}
function aR(f, v, ...y) {
  return f[v] === void 0 ? null : rR(f, v, ...y);
}
function w0() {
  return null;
}
aR.isRequired = rR;
w0.isRequired = w0;
const iR = process.env.NODE_ENV === "production" ? w0 : aR;
function rM(f, v, y) {
  return f === void 0 || xy(f) ? v : P({}, v, {
    ownerState: P({}, v.ownerState, y)
  });
}
function oR(f, v = []) {
  if (f === void 0)
    return {};
  const y = {};
  return Object.keys(f).filter((C) => C.match(/^on[A-Z]/) && typeof f[C] == "function" && !v.includes(C)).forEach((C) => {
    y[C] = f[C];
  }), y;
}
function TT(f) {
  if (f === void 0)
    return {};
  const v = {};
  return Object.keys(f).filter((y) => !(y.match(/^on[A-Z]/) && typeof f[y] == "function")).forEach((y) => {
    v[y] = f[y];
  }), v;
}
function aM(f) {
  const {
    getSlotProps: v,
    additionalProps: y,
    externalSlotProps: C,
    externalForwardedProps: R,
    className: x
  } = f;
  if (!v) {
    const G = rn(y == null ? void 0 : y.className, x, R == null ? void 0 : R.className, C == null ? void 0 : C.className), J = P({}, y == null ? void 0 : y.style, R == null ? void 0 : R.style, C == null ? void 0 : C.style), se = P({}, y, R, C);
    return G.length > 0 && (se.className = G), Object.keys(J).length > 0 && (se.style = J), {
      props: se,
      internalRef: void 0
    };
  }
  const g = oR(P({}, R, C)), L = TT(C), k = TT(R), D = v(g), Y = rn(D == null ? void 0 : D.className, y == null ? void 0 : y.className, x, R == null ? void 0 : R.className, C == null ? void 0 : C.className), z = P({}, D == null ? void 0 : D.style, y == null ? void 0 : y.style, R == null ? void 0 : R.style, C == null ? void 0 : C.style), q = P({}, D, y, k, L);
  return Y.length > 0 && (q.className = Y), Object.keys(z).length > 0 && (q.style = z), {
    props: q,
    internalRef: D.ref
  };
}
function iM(f, v, y) {
  return typeof f == "function" ? f(v, y) : f;
}
const oM = ["elementType", "externalSlotProps", "ownerState", "skipResolvingSlotProps"];
function Nf(f) {
  var v;
  const {
    elementType: y,
    externalSlotProps: C,
    ownerState: R,
    skipResolvingSlotProps: x = !1
  } = f, g = Et(f, oM), L = x ? {} : iM(C, R), {
    props: k,
    internalRef: D
  } = aM(P({}, g, {
    externalSlotProps: L
  })), Y = ai(D, L == null ? void 0 : L.ref, (v = f.additionalProps) == null ? void 0 : v.ref);
  return rM(y, P({}, k, {
    ref: Y
  }), R);
}
function dv(f) {
  if (parseInt(Q.version, 10) >= 19) {
    var v;
    return (f == null || (v = f.props) == null ? void 0 : v.ref) || null;
  }
  return (f == null ? void 0 : f.ref) || null;
}
const lM = /* @__PURE__ */ Q.createContext();
process.env.NODE_ENV !== "production" && (s.node, s.bool);
const uM = () => {
  const f = Q.useContext(lM);
  return f ?? !1;
}, sM = ["component", "direction", "spacing", "divider", "children", "className", "useFlexGap"], cM = WT(), fM = GN("div", {
  name: "MuiStack",
  slot: "Root",
  overridesResolver: (f, v) => v.root
});
function dM(f) {
  return XN({
    props: f,
    name: "MuiStack",
    defaultTheme: cM
  });
}
function pM(f, v) {
  const y = Q.Children.toArray(f).filter(Boolean);
  return y.reduce((C, R, x) => (C.push(R), x < y.length - 1 && C.push(/* @__PURE__ */ Q.cloneElement(v, {
    key: `separator-${x}`
  })), C), []);
}
const vM = (f) => ({
  row: "Left",
  "row-reverse": "Right",
  column: "Top",
  "column-reverse": "Bottom"
})[f], hM = ({
  ownerState: f,
  theme: v
}) => {
  let y = P({
    display: "flex",
    flexDirection: "column"
  }, gT({
    theme: v
  }, p0({
    values: f.direction,
    breakpoints: v.breakpoints.values
  }), (C) => ({
    flexDirection: C
  })));
  if (f.spacing) {
    const C = ON(v), R = Object.keys(v.breakpoints.values).reduce((k, D) => ((typeof f.spacing == "object" && f.spacing[D] != null || typeof f.direction == "object" && f.direction[D] != null) && (k[D] = !0), k), {}), x = p0({
      values: f.direction,
      base: R
    }), g = p0({
      values: f.spacing,
      base: R
    });
    typeof x == "object" && Object.keys(x).forEach((k, D, Y) => {
      if (!x[k]) {
        const q = D > 0 ? x[Y[D - 1]] : "column";
        x[k] = q;
      }
    }), y = Dy(y, gT({
      theme: v
    }, g, (k, D) => f.useFlexGap ? {
      gap: ST(C, k)
    } : {
      // The useFlexGap={false} implement relies on each child to give up control of the margin.
      // We need to reset the margin to avoid double spacing.
      "& > :not(style):not(style)": {
        margin: 0
      },
      "& > :not(style) ~ :not(style)": {
        [`margin${vM(D ? x[D] : f.direction)}`]: ST(C, k)
      }
    }));
  }
  return y = DN(v.breakpoints, y), y;
};
function mM(f = {}) {
  const {
    // This will allow adding custom styled fn (for example for custom sx style function)
    createStyledComponent: v = fM,
    useThemeProps: y = dM,
    componentName: C = "MuiStack"
  } = f, R = () => zn({
    root: ["root"]
  }, (k) => Un(C, k), {}), x = v(hM), g = /* @__PURE__ */ Q.forwardRef(function(k, D) {
    const Y = y(k), z = kN(Y), {
      component: q = "div",
      direction: G = "column",
      spacing: J = 0,
      divider: se,
      children: ie,
      className: ve,
      useFlexGap: me = !1
    } = z, j = Et(z, sM), I = {
      direction: G,
      spacing: J,
      useFlexGap: me
    }, ee = R();
    return /* @__PURE__ */ he.jsx(x, P({
      as: q,
      ownerState: I,
      ref: D,
      className: rn(ee.root, ve)
    }, j, {
      children: se ? pM(ie, se) : ie
    }));
  });
  return process.env.NODE_ENV !== "production" && (g.propTypes = {
    children: s.node,
    direction: s.oneOfType([s.oneOf(["column-reverse", "column", "row-reverse", "row"]), s.arrayOf(s.oneOf(["column-reverse", "column", "row-reverse", "row"])), s.object]),
    divider: s.node,
    spacing: s.oneOfType([s.arrayOf(s.oneOfType([s.number, s.string])), s.number, s.object, s.string]),
    sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object])
  }), g;
}
function _0() {
  const f = N0(YT);
  return process.env.NODE_ENV !== "production" && Q.useDebugValue(f), f[qT] || f;
}
const RT = (f) => {
  let v;
  return f < 1 ? v = 5.11916 * f ** 2 : v = 4.5 * Math.log(f + 1) + 2, (v / 100).toFixed(2);
};
var k0 = { exports: {} }, Ea = {}, gy = { exports: {} }, y0 = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wT;
function yM() {
  return wT || (wT = 1, function(f) {
    function v(W, de) {
      var pe = W.length;
      W.push(de);
      e: for (; 0 < pe; ) {
        var at = pe - 1 >>> 1, Xe = W[at];
        if (0 < R(Xe, de)) W[at] = de, W[pe] = Xe, pe = at;
        else break e;
      }
    }
    function y(W) {
      return W.length === 0 ? null : W[0];
    }
    function C(W) {
      if (W.length === 0) return null;
      var de = W[0], pe = W.pop();
      if (pe !== de) {
        W[0] = pe;
        e: for (var at = 0, Xe = W.length, Tt = Xe >>> 1; at < Tt; ) {
          var it = 2 * (at + 1) - 1, jt = W[it], mt = it + 1, Ht = W[mt];
          if (0 > R(jt, pe)) mt < Xe && 0 > R(Ht, jt) ? (W[at] = Ht, W[mt] = pe, at = mt) : (W[at] = jt, W[it] = pe, at = it);
          else if (mt < Xe && 0 > R(Ht, pe)) W[at] = Ht, W[mt] = pe, at = mt;
          else break e;
        }
      }
      return de;
    }
    function R(W, de) {
      var pe = W.sortIndex - de.sortIndex;
      return pe !== 0 ? pe : W.id - de.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var x = performance;
      f.unstable_now = function() {
        return x.now();
      };
    } else {
      var g = Date, L = g.now();
      f.unstable_now = function() {
        return g.now() - L;
      };
    }
    var k = [], D = [], Y = 1, z = null, q = 3, G = !1, J = !1, se = !1, ie = typeof setTimeout == "function" ? setTimeout : null, ve = typeof clearTimeout == "function" ? clearTimeout : null, me = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function j(W) {
      for (var de = y(D); de !== null; ) {
        if (de.callback === null) C(D);
        else if (de.startTime <= W) C(D), de.sortIndex = de.expirationTime, v(k, de);
        else break;
        de = y(D);
      }
    }
    function I(W) {
      if (se = !1, j(W), !J) if (y(k) !== null) J = !0, xe(ee);
      else {
        var de = y(D);
        de !== null && ze(I, de.startTime - W);
      }
    }
    function ee(W, de) {
      J = !1, se && (se = !1, ve(Ee), Ee = -1), G = !0;
      var pe = q;
      try {
        for (j(de), z = y(k); z !== null && (!(z.expirationTime > de) || W && !Le()); ) {
          var at = z.callback;
          if (typeof at == "function") {
            z.callback = null, q = z.priorityLevel;
            var Xe = at(z.expirationTime <= de);
            de = f.unstable_now(), typeof Xe == "function" ? z.callback = Xe : z === y(k) && C(k), j(de);
          } else C(k);
          z = y(k);
        }
        if (z !== null) var Tt = !0;
        else {
          var it = y(D);
          it !== null && ze(I, it.startTime - de), Tt = !1;
        }
        return Tt;
      } finally {
        z = null, q = pe, G = !1;
      }
    }
    var ne = !1, Z = null, Ee = -1, ke = 5, Ue = -1;
    function Le() {
      return !(f.unstable_now() - Ue < ke);
    }
    function ye() {
      if (Z !== null) {
        var W = f.unstable_now();
        Ue = W;
        var de = !0;
        try {
          de = Z(!0, W);
        } finally {
          de ? oe() : (ne = !1, Z = null);
        }
      } else ne = !1;
    }
    var oe;
    if (typeof me == "function") oe = function() {
      me(ye);
    };
    else if (typeof MessageChannel < "u") {
      var be = new MessageChannel(), Se = be.port2;
      be.port1.onmessage = ye, oe = function() {
        Se.postMessage(null);
      };
    } else oe = function() {
      ie(ye, 0);
    };
    function xe(W) {
      Z = W, ne || (ne = !0, oe());
    }
    function ze(W, de) {
      Ee = ie(function() {
        W(f.unstable_now());
      }, de);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, f.unstable_continueExecution = function() {
      J || G || (J = !0, xe(ee));
    }, f.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ke = 0 < W ? Math.floor(1e3 / W) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, f.unstable_getFirstCallbackNode = function() {
      return y(k);
    }, f.unstable_next = function(W) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var de = 3;
          break;
        default:
          de = q;
      }
      var pe = q;
      q = de;
      try {
        return W();
      } finally {
        q = pe;
      }
    }, f.unstable_pauseExecution = function() {
    }, f.unstable_requestPaint = function() {
    }, f.unstable_runWithPriority = function(W, de) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var pe = q;
      q = W;
      try {
        return de();
      } finally {
        q = pe;
      }
    }, f.unstable_scheduleCallback = function(W, de, pe) {
      var at = f.unstable_now();
      switch (typeof pe == "object" && pe !== null ? (pe = pe.delay, pe = typeof pe == "number" && 0 < pe ? at + pe : at) : pe = at, W) {
        case 1:
          var Xe = -1;
          break;
        case 2:
          Xe = 250;
          break;
        case 5:
          Xe = 1073741823;
          break;
        case 4:
          Xe = 1e4;
          break;
        default:
          Xe = 5e3;
      }
      return Xe = pe + Xe, W = { id: Y++, callback: de, priorityLevel: W, startTime: pe, expirationTime: Xe, sortIndex: -1 }, pe > at ? (W.sortIndex = pe, v(D, W), y(k) === null && W === y(D) && (se ? (ve(Ee), Ee = -1) : se = !0, ze(I, pe - at))) : (W.sortIndex = Xe, v(k, W), J || G || (J = !0, xe(ee))), W;
    }, f.unstable_shouldYield = Le, f.unstable_wrapCallback = function(W) {
      var de = q;
      return function() {
        var pe = q;
        q = de;
        try {
          return W.apply(this, arguments);
        } finally {
          q = pe;
        }
      };
    };
  }(y0)), y0;
}
var g0 = {};
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kT;
function gM() {
  return kT || (kT = 1, function(f) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var v = !1, y = 5;
      function C(ge, Be) {
        var st = ge.length;
        ge.push(Be), g(ge, Be, st);
      }
      function R(ge) {
        return ge.length === 0 ? null : ge[0];
      }
      function x(ge) {
        if (ge.length === 0)
          return null;
        var Be = ge[0], st = ge.pop();
        return st !== Be && (ge[0] = st, L(ge, st, 0)), Be;
      }
      function g(ge, Be, st) {
        for (var Mt = st; Mt > 0; ) {
          var Te = Mt - 1 >>> 1, et = ge[Te];
          if (k(et, Be) > 0)
            ge[Te] = Be, ge[Mt] = et, Mt = Te;
          else
            return;
        }
      }
      function L(ge, Be, st) {
        for (var Mt = st, Te = ge.length, et = Te >>> 1; Mt < et; ) {
          var ft = (Mt + 1) * 2 - 1, fn = ge[ft], Zt = ft + 1, ln = ge[Zt];
          if (k(fn, Be) < 0)
            Zt < Te && k(ln, fn) < 0 ? (ge[Mt] = ln, ge[Zt] = Be, Mt = Zt) : (ge[Mt] = fn, ge[ft] = Be, Mt = ft);
          else if (Zt < Te && k(ln, Be) < 0)
            ge[Mt] = ln, ge[Zt] = Be, Mt = Zt;
          else
            return;
        }
      }
      function k(ge, Be) {
        var st = ge.sortIndex - Be.sortIndex;
        return st !== 0 ? st : ge.id - Be.id;
      }
      var D = 1, Y = 2, z = 3, q = 4, G = 5;
      function J(ge, Be) {
      }
      var se = typeof performance == "object" && typeof performance.now == "function";
      if (se) {
        var ie = performance;
        f.unstable_now = function() {
          return ie.now();
        };
      } else {
        var ve = Date, me = ve.now();
        f.unstable_now = function() {
          return ve.now() - me;
        };
      }
      var j = 1073741823, I = -1, ee = 250, ne = 5e3, Z = 1e4, Ee = j, ke = [], Ue = [], Le = 1, ye = null, oe = z, be = !1, Se = !1, xe = !1, ze = typeof setTimeout == "function" ? setTimeout : null, W = typeof clearTimeout == "function" ? clearTimeout : null, de = typeof setImmediate < "u" ? setImmediate : null;
      typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function pe(ge) {
        for (var Be = R(Ue); Be !== null; ) {
          if (Be.callback === null)
            x(Ue);
          else if (Be.startTime <= ge)
            x(Ue), Be.sortIndex = Be.expirationTime, C(ke, Be);
          else
            return;
          Be = R(Ue);
        }
      }
      function at(ge) {
        if (xe = !1, pe(ge), !Se)
          if (R(ke) !== null)
            Se = !0, Sn(Xe);
          else {
            var Be = R(Ue);
            Be !== null && or(at, Be.startTime - ge);
          }
      }
      function Xe(ge, Be) {
        Se = !1, xe && (xe = !1, Ir()), be = !0;
        var st = oe;
        try {
          var Mt;
          if (!v) return Tt(ge, Be);
        } finally {
          ye = null, oe = st, be = !1;
        }
      }
      function Tt(ge, Be) {
        var st = Be;
        for (pe(st), ye = R(ke); ye !== null && !(ye.expirationTime > st && (!ge || ar())); ) {
          var Mt = ye.callback;
          if (typeof Mt == "function") {
            ye.callback = null, oe = ye.priorityLevel;
            var Te = ye.expirationTime <= st, et = Mt(Te);
            st = f.unstable_now(), typeof et == "function" ? ye.callback = et : ye === R(ke) && x(ke), pe(st);
          } else
            x(ke);
          ye = R(ke);
        }
        if (ye !== null)
          return !0;
        var ft = R(Ue);
        return ft !== null && or(at, ft.startTime - st), !1;
      }
      function it(ge, Be) {
        switch (ge) {
          case D:
          case Y:
          case z:
          case q:
          case G:
            break;
          default:
            ge = z;
        }
        var st = oe;
        oe = ge;
        try {
          return Be();
        } finally {
          oe = st;
        }
      }
      function jt(ge) {
        var Be;
        switch (oe) {
          case D:
          case Y:
          case z:
            Be = z;
            break;
          default:
            Be = oe;
            break;
        }
        var st = oe;
        oe = Be;
        try {
          return ge();
        } finally {
          oe = st;
        }
      }
      function mt(ge) {
        var Be = oe;
        return function() {
          var st = oe;
          oe = Be;
          try {
            return ge.apply(this, arguments);
          } finally {
            oe = st;
          }
        };
      }
      function Ht(ge, Be, st) {
        var Mt = f.unstable_now(), Te;
        if (typeof st == "object" && st !== null) {
          var et = st.delay;
          typeof et == "number" && et > 0 ? Te = Mt + et : Te = Mt;
        } else
          Te = Mt;
        var ft;
        switch (ge) {
          case D:
            ft = I;
            break;
          case Y:
            ft = ee;
            break;
          case G:
            ft = Ee;
            break;
          case q:
            ft = Z;
            break;
          case z:
          default:
            ft = ne;
            break;
        }
        var fn = Te + ft, Zt = {
          id: Le++,
          callback: Be,
          priorityLevel: ge,
          startTime: Te,
          expirationTime: fn,
          sortIndex: -1
        };
        return Te > Mt ? (Zt.sortIndex = Te, C(Ue, Zt), R(ke) === null && Zt === R(Ue) && (xe ? Ir() : xe = !0, or(at, Te - Mt))) : (Zt.sortIndex = fn, C(ke, Zt), !Se && !be && (Se = !0, Sn(Xe))), Zt;
      }
      function $t() {
      }
      function an() {
        !Se && !be && (Se = !0, Sn(Xe));
      }
      function cn() {
        return R(ke);
      }
      function Ze(ge) {
        ge.callback = null;
      }
      function Rt() {
        return oe;
      }
      var Ge = !1, nt = null, dt = -1, on = y, Bn = -1;
      function ar() {
        var ge = f.unstable_now() - Bn;
        return !(ge < on);
      }
      function dr() {
      }
      function ir(ge) {
        if (ge < 0 || ge > 125) {
          console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
          return;
        }
        ge > 0 ? on = Math.floor(1e3 / ge) : on = y;
      }
      var Ct = function() {
        if (nt !== null) {
          var ge = f.unstable_now();
          Bn = ge;
          var Be = !0, st = !0;
          try {
            st = nt(Be, ge);
          } finally {
            st ? Xt() : (Ge = !1, nt = null);
          }
        } else
          Ge = !1;
      }, Xt;
      if (typeof de == "function")
        Xt = function() {
          de(Ct);
        };
      else if (typeof MessageChannel < "u") {
        var Qt = new MessageChannel(), It = Qt.port2;
        Qt.port1.onmessage = Ct, Xt = function() {
          It.postMessage(null);
        };
      } else
        Xt = function() {
          ze(Ct, 0);
        };
      function Sn(ge) {
        nt = ge, Ge || (Ge = !0, Xt());
      }
      function or(ge, Be) {
        dt = ze(function() {
          ge(f.unstable_now());
        }, Be);
      }
      function Ir() {
        W(dt), dt = -1;
      }
      var vt = dr, xa = null;
      f.unstable_IdlePriority = G, f.unstable_ImmediatePriority = D, f.unstable_LowPriority = q, f.unstable_NormalPriority = z, f.unstable_Profiling = xa, f.unstable_UserBlockingPriority = Y, f.unstable_cancelCallback = Ze, f.unstable_continueExecution = an, f.unstable_forceFrameRate = ir, f.unstable_getCurrentPriorityLevel = Rt, f.unstable_getFirstCallbackNode = cn, f.unstable_next = jt, f.unstable_pauseExecution = $t, f.unstable_requestPaint = vt, f.unstable_runWithPriority = it, f.unstable_scheduleCallback = Ht, f.unstable_shouldYield = ar, f.unstable_wrapCallback = mt, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(g0)), g0;
}
var OT;
function lR() {
  return OT || (OT = 1, process.env.NODE_ENV === "production" ? gy.exports = yM() : gy.exports = gM()), gy.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var DT;
function SM() {
  if (DT) return Ea;
  DT = 1;
  var f = Q, v = lR();
  function y(n) {
    for (var r = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, o = 1; o < arguments.length; o++) r += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + n + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var C = /* @__PURE__ */ new Set(), R = {};
  function x(n, r) {
    g(n, r), g(n + "Capture", r);
  }
  function g(n, r) {
    for (R[n] = r, n = 0; n < r.length; n++) C.add(r[n]);
  }
  var L = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, D = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Y = {}, z = {};
  function q(n) {
    return k.call(z, n) ? !0 : k.call(Y, n) ? !1 : D.test(n) ? z[n] = !0 : (Y[n] = !0, !1);
  }
  function G(n, r, o, u) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof r) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u ? !1 : o !== null ? !o.acceptsBooleans : (n = n.toLowerCase().slice(0, 5), n !== "data-" && n !== "aria-");
      default:
        return !1;
    }
  }
  function J(n, r, o, u) {
    if (r === null || typeof r > "u" || G(n, r, o, u)) return !0;
    if (u) return !1;
    if (o !== null) switch (o.type) {
      case 3:
        return !r;
      case 4:
        return r === !1;
      case 5:
        return isNaN(r);
      case 6:
        return isNaN(r) || 1 > r;
    }
    return !1;
  }
  function se(n, r, o, u, d, h, b) {
    this.acceptsBooleans = r === 2 || r === 3 || r === 4, this.attributeName = u, this.attributeNamespace = d, this.mustUseProperty = o, this.propertyName = n, this.type = r, this.sanitizeURL = h, this.removeEmptyString = b;
  }
  var ie = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    ie[n] = new se(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var r = n[0];
    ie[r] = new se(r, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    ie[n] = new se(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    ie[n] = new se(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    ie[n] = new se(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    ie[n] = new se(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    ie[n] = new se(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    ie[n] = new se(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    ie[n] = new se(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var ve = /[\-:]([a-z])/g;
  function me(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var r = n.replace(
      ve,
      me
    );
    ie[r] = new se(r, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var r = n.replace(ve, me);
    ie[r] = new se(r, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var r = n.replace(ve, me);
    ie[r] = new se(r, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    ie[n] = new se(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), ie.xlinkHref = new se("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    ie[n] = new se(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function j(n, r, o, u) {
    var d = ie.hasOwnProperty(r) ? ie[r] : null;
    (d !== null ? d.type !== 0 : u || !(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (J(r, o, d, u) && (o = null), u || d === null ? q(r) && (o === null ? n.removeAttribute(r) : n.setAttribute(r, "" + o)) : d.mustUseProperty ? n[d.propertyName] = o === null ? d.type === 3 ? !1 : "" : o : (r = d.attributeName, u = d.attributeNamespace, o === null ? n.removeAttribute(r) : (d = d.type, o = d === 3 || d === 4 && o === !0 ? "" : "" + o, u ? n.setAttributeNS(u, r, o) : n.setAttribute(r, o))));
  }
  var I = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ee = Symbol.for("react.element"), ne = Symbol.for("react.portal"), Z = Symbol.for("react.fragment"), Ee = Symbol.for("react.strict_mode"), ke = Symbol.for("react.profiler"), Ue = Symbol.for("react.provider"), Le = Symbol.for("react.context"), ye = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), be = Symbol.for("react.suspense_list"), Se = Symbol.for("react.memo"), xe = Symbol.for("react.lazy"), ze = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function de(n) {
    return n === null || typeof n != "object" ? null : (n = W && n[W] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var pe = Object.assign, at;
  function Xe(n) {
    if (at === void 0) try {
      throw Error();
    } catch (o) {
      var r = o.stack.trim().match(/\n( *(at )?)/);
      at = r && r[1] || "";
    }
    return `
` + at + n;
  }
  var Tt = !1;
  function it(n, r) {
    if (!n || Tt) return "";
    Tt = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (r) if (r = function() {
        throw Error();
      }, Object.defineProperty(r.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(r, []);
        } catch (B) {
          var u = B;
        }
        Reflect.construct(n, [], r);
      } else {
        try {
          r.call();
        } catch (B) {
          u = B;
        }
        n.call(r.prototype);
      }
      else {
        try {
          throw Error();
        } catch (B) {
          u = B;
        }
        n();
      }
    } catch (B) {
      if (B && u && typeof B.stack == "string") {
        for (var d = B.stack.split(`
`), h = u.stack.split(`
`), b = d.length - 1, w = h.length - 1; 1 <= b && 0 <= w && d[b] !== h[w]; ) w--;
        for (; 1 <= b && 0 <= w; b--, w--) if (d[b] !== h[w]) {
          if (b !== 1 || w !== 1)
            do
              if (b--, w--, 0 > w || d[b] !== h[w]) {
                var O = `
` + d[b].replace(" at new ", " at ");
                return n.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", n.displayName)), O;
              }
            while (1 <= b && 0 <= w);
          break;
        }
      }
    } finally {
      Tt = !1, Error.prepareStackTrace = o;
    }
    return (n = n ? n.displayName || n.name : "") ? Xe(n) : "";
  }
  function jt(n) {
    switch (n.tag) {
      case 5:
        return Xe(n.type);
      case 16:
        return Xe("Lazy");
      case 13:
        return Xe("Suspense");
      case 19:
        return Xe("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = it(n.type, !1), n;
      case 11:
        return n = it(n.type.render, !1), n;
      case 1:
        return n = it(n.type, !0), n;
      default:
        return "";
    }
  }
  function mt(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case Z:
        return "Fragment";
      case ne:
        return "Portal";
      case ke:
        return "Profiler";
      case Ee:
        return "StrictMode";
      case oe:
        return "Suspense";
      case be:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case Le:
        return (n.displayName || "Context") + ".Consumer";
      case Ue:
        return (n._context.displayName || "Context") + ".Provider";
      case ye:
        var r = n.render;
        return n = n.displayName, n || (n = r.displayName || r.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case Se:
        return r = n.displayName || null, r !== null ? r : mt(n.type) || "Memo";
      case xe:
        r = n._payload, n = n._init;
        try {
          return mt(n(r));
        } catch {
        }
    }
    return null;
  }
  function Ht(n) {
    var r = n.type;
    switch (n.tag) {
      case 24:
        return "Cache";
      case 9:
        return (r.displayName || "Context") + ".Consumer";
      case 10:
        return (r._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return n = r.render, n = n.displayName || n.name || "", r.displayName || (n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return r;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return mt(r);
      case 8:
        return r === Ee ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof r == "function") return r.displayName || r.name || null;
        if (typeof r == "string") return r;
    }
    return null;
  }
  function $t(n) {
    switch (typeof n) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function an(n) {
    var r = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function cn(n) {
    var r = an(n) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(n.constructor.prototype, r), u = "" + n[r];
    if (!n.hasOwnProperty(r) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var d = o.get, h = o.set;
      return Object.defineProperty(n, r, { configurable: !0, get: function() {
        return d.call(this);
      }, set: function(b) {
        u = "" + b, h.call(this, b);
      } }), Object.defineProperty(n, r, { enumerable: o.enumerable }), { getValue: function() {
        return u;
      }, setValue: function(b) {
        u = "" + b;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[r];
      } };
    }
  }
  function Ze(n) {
    n._valueTracker || (n._valueTracker = cn(n));
  }
  function Rt(n) {
    if (!n) return !1;
    var r = n._valueTracker;
    if (!r) return !0;
    var o = r.getValue(), u = "";
    return n && (u = an(n) ? n.checked ? "true" : "false" : n.value), n = u, n !== o ? (r.setValue(n), !0) : !1;
  }
  function Ge(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function nt(n, r) {
    var o = r.checked;
    return pe({}, r, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? n._wrapperState.initialChecked });
  }
  function dt(n, r) {
    var o = r.defaultValue == null ? "" : r.defaultValue, u = r.checked != null ? r.checked : r.defaultChecked;
    o = $t(r.value != null ? r.value : o), n._wrapperState = { initialChecked: u, initialValue: o, controlled: r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null };
  }
  function on(n, r) {
    r = r.checked, r != null && j(n, "checked", r, !1);
  }
  function Bn(n, r) {
    on(n, r);
    var o = $t(r.value), u = r.type;
    if (o != null) u === "number" ? (o === 0 && n.value === "" || n.value != o) && (n.value = "" + o) : n.value !== "" + o && (n.value = "" + o);
    else if (u === "submit" || u === "reset") {
      n.removeAttribute("value");
      return;
    }
    r.hasOwnProperty("value") ? dr(n, r.type, o) : r.hasOwnProperty("defaultValue") && dr(n, r.type, $t(r.defaultValue)), r.checked == null && r.defaultChecked != null && (n.defaultChecked = !!r.defaultChecked);
  }
  function ar(n, r, o) {
    if (r.hasOwnProperty("value") || r.hasOwnProperty("defaultValue")) {
      var u = r.type;
      if (!(u !== "submit" && u !== "reset" || r.value !== void 0 && r.value !== null)) return;
      r = "" + n._wrapperState.initialValue, o || r === n.value || (n.value = r), n.defaultValue = r;
    }
    o = n.name, o !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, o !== "" && (n.name = o);
  }
  function dr(n, r, o) {
    (r !== "number" || Ge(n.ownerDocument) !== n) && (o == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + o && (n.defaultValue = "" + o));
  }
  var ir = Array.isArray;
  function Ct(n, r, o, u) {
    if (n = n.options, r) {
      r = {};
      for (var d = 0; d < o.length; d++) r["$" + o[d]] = !0;
      for (o = 0; o < n.length; o++) d = r.hasOwnProperty("$" + n[o].value), n[o].selected !== d && (n[o].selected = d), d && u && (n[o].defaultSelected = !0);
    } else {
      for (o = "" + $t(o), r = null, d = 0; d < n.length; d++) {
        if (n[d].value === o) {
          n[d].selected = !0, u && (n[d].defaultSelected = !0);
          return;
        }
        r !== null || n[d].disabled || (r = n[d]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function Xt(n, r) {
    if (r.dangerouslySetInnerHTML != null) throw Error(y(91));
    return pe({}, r, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function Qt(n, r) {
    var o = r.value;
    if (o == null) {
      if (o = r.children, r = r.defaultValue, o != null) {
        if (r != null) throw Error(y(92));
        if (ir(o)) {
          if (1 < o.length) throw Error(y(93));
          o = o[0];
        }
        r = o;
      }
      r == null && (r = ""), o = r;
    }
    n._wrapperState = { initialValue: $t(o) };
  }
  function It(n, r) {
    var o = $t(r.value), u = $t(r.defaultValue);
    o != null && (o = "" + o, o !== n.value && (n.value = o), r.defaultValue == null && n.defaultValue !== o && (n.defaultValue = o)), u != null && (n.defaultValue = "" + u);
  }
  function Sn(n) {
    var r = n.textContent;
    r === n._wrapperState.initialValue && r !== "" && r !== null && (n.value = r);
  }
  function or(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ir(n, r) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? or(r) : n === "http://www.w3.org/2000/svg" && r === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var vt, xa = function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(r, o, u, d) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(r, o, u, d);
      });
    } : n;
  }(function(n, r) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = r;
    else {
      for (vt = vt || document.createElement("div"), vt.innerHTML = "<svg>" + r.valueOf().toString() + "</svg>", r = vt.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; r.firstChild; ) n.appendChild(r.firstChild);
    }
  });
  function ge(n, r) {
    if (r) {
      var o = n.firstChild;
      if (o && o === n.lastChild && o.nodeType === 3) {
        o.nodeValue = r;
        return;
      }
    }
    n.textContent = r;
  }
  var Be = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, st = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Be).forEach(function(n) {
    st.forEach(function(r) {
      r = r + n.charAt(0).toUpperCase() + n.substring(1), Be[r] = Be[n];
    });
  });
  function Mt(n, r, o) {
    return r == null || typeof r == "boolean" || r === "" ? "" : o || typeof r != "number" || r === 0 || Be.hasOwnProperty(n) && Be[n] ? ("" + r).trim() : r + "px";
  }
  function Te(n, r) {
    n = n.style;
    for (var o in r) if (r.hasOwnProperty(o)) {
      var u = o.indexOf("--") === 0, d = Mt(o, r[o], u);
      o === "float" && (o = "cssFloat"), u ? n.setProperty(o, d) : n[o] = d;
    }
  }
  var et = pe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ft(n, r) {
    if (r) {
      if (et[n] && (r.children != null || r.dangerouslySetInnerHTML != null)) throw Error(y(137, n));
      if (r.dangerouslySetInnerHTML != null) {
        if (r.children != null) throw Error(y(60));
        if (typeof r.dangerouslySetInnerHTML != "object" || !("__html" in r.dangerouslySetInnerHTML)) throw Error(y(61));
      }
      if (r.style != null && typeof r.style != "object") throw Error(y(62));
    }
  }
  function fn(n, r) {
    if (n.indexOf("-") === -1) return typeof r.is == "string";
    switch (n) {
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
  var Zt = null;
  function ln(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var Dn = null, cl = null, _i = null;
  function Ns(n) {
    if (n = $e(n)) {
      if (typeof Dn != "function") throw Error(y(280));
      var r = n.stateNode;
      r && (r = Jt(r), Dn(n.stateNode, n.type, r));
    }
  }
  function pv(n) {
    cl ? _i ? _i.push(n) : _i = [n] : cl = n;
  }
  function vv() {
    if (cl) {
      var n = cl, r = _i;
      if (_i = cl = null, Ns(n), r) for (n = 0; n < r.length; n++) Ns(r[n]);
    }
  }
  function _f(n, r) {
    return n(r);
  }
  function Lf() {
  }
  var zf = !1;
  function Uf(n, r, o) {
    if (zf) return n(r, o);
    zf = !0;
    try {
      return _f(n, r, o);
    } finally {
      zf = !1, (cl !== null || _i !== null) && (Lf(), vv());
    }
  }
  function mo(n, r) {
    var o = n.stateNode;
    if (o === null) return null;
    var u = Jt(o);
    if (u === null) return null;
    o = u[r];
    e: switch (r) {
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
        (u = !u.disabled) || (n = n.type, u = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !u;
        break e;
      default:
        n = !1;
    }
    if (n) return null;
    if (o && typeof o != "function") throw Error(y(231, r, typeof o));
    return o;
  }
  var Li = !1;
  if (L) try {
    var Ta = {};
    Object.defineProperty(Ta, "passive", { get: function() {
      Li = !0;
    } }), window.addEventListener("test", Ta, Ta), window.removeEventListener("test", Ta, Ta);
  } catch {
    Li = !1;
  }
  function fl(n, r, o, u, d, h, b, w, O) {
    var B = Array.prototype.slice.call(arguments, 3);
    try {
      r.apply(o, B);
    } catch (le) {
      this.onError(le);
    }
  }
  var yo = !1, dl = null, pl = !1, lu = null, vl = { onError: function(n) {
    yo = !0, dl = n;
  } };
  function Ms(n, r, o, u, d, h, b, w, O) {
    yo = !1, dl = null, fl.apply(vl, arguments);
  }
  function _s(n, r, o, u, d, h, b, w, O) {
    if (Ms.apply(this, arguments), yo) {
      if (yo) {
        var B = dl;
        yo = !1, dl = null;
      } else throw Error(y(198));
      pl || (pl = !0, lu = B);
    }
  }
  function Ra(n) {
    var r = n, o = n;
    if (n.alternate) for (; r.return; ) r = r.return;
    else {
      n = r;
      do
        r = n, r.flags & 4098 && (o = r.return), n = r.return;
      while (n);
    }
    return r.tag === 3 ? o : null;
  }
  function lr(n) {
    if (n.tag === 13) {
      var r = n.memoizedState;
      if (r === null && (n = n.alternate, n !== null && (r = n.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function hv(n) {
    if (Ra(n) !== n) throw Error(y(188));
  }
  function jy(n) {
    var r = n.alternate;
    if (!r) {
      if (r = Ra(n), r === null) throw Error(y(188));
      return r !== n ? null : n;
    }
    for (var o = n, u = r; ; ) {
      var d = o.return;
      if (d === null) break;
      var h = d.alternate;
      if (h === null) {
        if (u = d.return, u !== null) {
          o = u;
          continue;
        }
        break;
      }
      if (d.child === h.child) {
        for (h = d.child; h; ) {
          if (h === o) return hv(d), n;
          if (h === u) return hv(d), r;
          h = h.sibling;
        }
        throw Error(y(188));
      }
      if (o.return !== u.return) o = d, u = h;
      else {
        for (var b = !1, w = d.child; w; ) {
          if (w === o) {
            b = !0, o = d, u = h;
            break;
          }
          if (w === u) {
            b = !0, u = d, o = h;
            break;
          }
          w = w.sibling;
        }
        if (!b) {
          for (w = h.child; w; ) {
            if (w === o) {
              b = !0, o = h, u = d;
              break;
            }
            if (w === u) {
              b = !0, u = h, o = d;
              break;
            }
            w = w.sibling;
          }
          if (!b) throw Error(y(189));
        }
      }
      if (o.alternate !== u) throw Error(y(190));
    }
    if (o.tag !== 3) throw Error(y(188));
    return o.stateNode.current === o ? n : r;
  }
  function Af(n) {
    return n = jy(n), n !== null ? mv(n) : null;
  }
  function mv(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var r = mv(n);
      if (r !== null) return r;
      n = n.sibling;
    }
    return null;
  }
  var yv = v.unstable_scheduleCallback, gv = v.unstable_cancelCallback, Sv = v.unstable_shouldYield, Hy = v.unstable_requestPaint, Vt = v.unstable_now, ht = v.unstable_getCurrentPriorityLevel, go = v.unstable_ImmediatePriority, Ff = v.unstable_UserBlockingPriority, uu = v.unstable_NormalPriority, bv = v.unstable_LowPriority, Pf = v.unstable_IdlePriority, su = null, wa = null;
  function Ev(n) {
    if (wa && typeof wa.onCommitFiberRoot == "function") try {
      wa.onCommitFiberRoot(su, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var ra = Math.clz32 ? Math.clz32 : jf, Vy = Math.log, By = Math.LN2;
  function jf(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (Vy(n) / By | 0) | 0;
  }
  var hl = 64, ka = 4194304;
  function So(n) {
    switch (n & -n) {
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
        return n & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return n & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return n;
    }
  }
  function bo(n, r) {
    var o = n.pendingLanes;
    if (o === 0) return 0;
    var u = 0, d = n.suspendedLanes, h = n.pingedLanes, b = o & 268435455;
    if (b !== 0) {
      var w = b & ~d;
      w !== 0 ? u = So(w) : (h &= b, h !== 0 && (u = So(h)));
    } else b = o & ~d, b !== 0 ? u = So(b) : h !== 0 && (u = So(h));
    if (u === 0) return 0;
    if (r !== 0 && r !== u && !(r & d) && (d = u & -u, h = r & -r, d >= h || d === 16 && (h & 4194240) !== 0)) return r;
    if (u & 4 && (u |= o & 16), r = n.entangledLanes, r !== 0) for (n = n.entanglements, r &= u; 0 < r; ) o = 31 - ra(r), d = 1 << o, u |= n[o], r &= ~d;
    return u;
  }
  function $y(n, r) {
    switch (n) {
      case 1:
      case 2:
      case 4:
        return r + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
        return r + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Hf(n, r) {
    for (var o = n.suspendedLanes, u = n.pingedLanes, d = n.expirationTimes, h = n.pendingLanes; 0 < h; ) {
      var b = 31 - ra(h), w = 1 << b, O = d[b];
      O === -1 ? (!(w & o) || w & u) && (d[b] = $y(w, r)) : O <= r && (n.expiredLanes |= w), h &= ~w;
    }
  }
  function Vf(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Ls() {
    var n = hl;
    return hl <<= 1, !(hl & 4194240) && (hl = 64), n;
  }
  function Bf(n) {
    for (var r = [], o = 0; 31 > o; o++) r.push(n);
    return r;
  }
  function Eo(n, r, o) {
    n.pendingLanes |= r, r !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, r = 31 - ra(r), n[r] = o;
  }
  function Iy(n, r) {
    var o = n.pendingLanes & ~r;
    n.pendingLanes = r, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= r, n.mutableReadLanes &= r, n.entangledLanes &= r, r = n.entanglements;
    var u = n.eventTimes;
    for (n = n.expirationTimes; 0 < o; ) {
      var d = 31 - ra(o), h = 1 << d;
      r[d] = 0, u[d] = -1, n[d] = -1, o &= ~h;
    }
  }
  function zs(n, r) {
    var o = n.entangledLanes |= r;
    for (n = n.entanglements; o; ) {
      var u = 31 - ra(o), d = 1 << u;
      d & r | n[u] & r && (n[u] |= r), o &= ~d;
    }
  }
  var zt = 0;
  function $f(n) {
    return n &= -n, 1 < n ? 4 < n ? n & 268435455 ? 16 : 536870912 : 4 : 1;
  }
  var Ut, If, Wf, ot, Yf, pr = !1, zi = [], aa = null, Ui = null, un = null, Yt = /* @__PURE__ */ new Map(), cu = /* @__PURE__ */ new Map(), $n = [], ia = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ii(n, r) {
    switch (n) {
      case "focusin":
      case "focusout":
        aa = null;
        break;
      case "dragenter":
      case "dragleave":
        Ui = null;
        break;
      case "mouseover":
      case "mouseout":
        un = null;
        break;
      case "pointerover":
      case "pointerout":
        Yt.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cu.delete(r.pointerId);
    }
  }
  function fu(n, r, o, u, d, h) {
    return n === null || n.nativeEvent !== h ? (n = { blockedOn: r, domEventName: o, eventSystemFlags: u, nativeEvent: h, targetContainers: [d] }, r !== null && (r = $e(r), r !== null && If(r)), n) : (n.eventSystemFlags |= u, r = n.targetContainers, d !== null && r.indexOf(d) === -1 && r.push(d), n);
  }
  function qf(n, r, o, u, d) {
    switch (r) {
      case "focusin":
        return aa = fu(aa, n, r, o, u, d), !0;
      case "dragenter":
        return Ui = fu(Ui, n, r, o, u, d), !0;
      case "mouseover":
        return un = fu(un, n, r, o, u, d), !0;
      case "pointerover":
        var h = d.pointerId;
        return Yt.set(h, fu(Yt.get(h) || null, n, r, o, u, d)), !0;
      case "gotpointercapture":
        return h = d.pointerId, cu.set(h, fu(cu.get(h) || null, n, r, o, u, d)), !0;
    }
    return !1;
  }
  function Qf(n) {
    var r = Mo(n.target);
    if (r !== null) {
      var o = Ra(r);
      if (o !== null) {
        if (r = o.tag, r === 13) {
          if (r = lr(o), r !== null) {
            n.blockedOn = r, Yf(n.priority, function() {
              Wf(o);
            });
            return;
          }
        } else if (r === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function du(n) {
    if (n.blockedOn !== null) return !1;
    for (var r = n.targetContainers; 0 < r.length; ) {
      var o = As(n.domEventName, n.eventSystemFlags, r[0], n.nativeEvent);
      if (o === null) {
        o = n.nativeEvent;
        var u = new o.constructor(o.type, o);
        Zt = u, o.target.dispatchEvent(u), Zt = null;
      } else return r = $e(o), r !== null && If(r), n.blockedOn = o, !1;
      r.shift();
    }
    return !0;
  }
  function Cv(n, r, o) {
    du(n) && o.delete(r);
  }
  function Wy() {
    pr = !1, aa !== null && du(aa) && (aa = null), Ui !== null && du(Ui) && (Ui = null), un !== null && du(un) && (un = null), Yt.forEach(Cv), cu.forEach(Cv);
  }
  function pu(n, r) {
    n.blockedOn === r && (n.blockedOn = null, pr || (pr = !0, v.unstable_scheduleCallback(v.unstable_NormalPriority, Wy)));
  }
  function Ai(n) {
    function r(d) {
      return pu(d, n);
    }
    if (0 < zi.length) {
      pu(zi[0], n);
      for (var o = 1; o < zi.length; o++) {
        var u = zi[o];
        u.blockedOn === n && (u.blockedOn = null);
      }
    }
    for (aa !== null && pu(aa, n), Ui !== null && pu(Ui, n), un !== null && pu(un, n), Yt.forEach(r), cu.forEach(r), o = 0; o < $n.length; o++) u = $n[o], u.blockedOn === n && (u.blockedOn = null);
    for (; 0 < $n.length && (o = $n[0], o.blockedOn === null); ) Qf(o), o.blockedOn === null && $n.shift();
  }
  var Co = I.ReactCurrentBatchConfig, xo = !0;
  function xv(n, r, o, u) {
    var d = zt, h = Co.transition;
    Co.transition = null;
    try {
      zt = 1, Us(n, r, o, u);
    } finally {
      zt = d, Co.transition = h;
    }
  }
  function Tv(n, r, o, u) {
    var d = zt, h = Co.transition;
    Co.transition = null;
    try {
      zt = 4, Us(n, r, o, u);
    } finally {
      zt = d, Co.transition = h;
    }
  }
  function Us(n, r, o, u) {
    if (xo) {
      var d = As(n, r, o, u);
      if (d === null) ec(n, r, u, vu, o), ii(n, u);
      else if (qf(d, n, r, o, u)) u.stopPropagation();
      else if (ii(n, u), r & 4 && -1 < ia.indexOf(n)) {
        for (; d !== null; ) {
          var h = $e(d);
          if (h !== null && Ut(h), h = As(n, r, o, u), h === null && ec(n, r, u, vu, o), h === d) break;
          d = h;
        }
        d !== null && u.stopPropagation();
      } else ec(n, r, u, null, o);
    }
  }
  var vu = null;
  function As(n, r, o, u) {
    if (vu = null, n = ln(u), n = Mo(n), n !== null) if (r = Ra(n), r === null) n = null;
    else if (o = r.tag, o === 13) {
      if (n = lr(r), n !== null) return n;
      n = null;
    } else if (o === 3) {
      if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
      n = null;
    } else r !== n && (n = null);
    return vu = n, null;
  }
  function Fs(n) {
    switch (n) {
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
      case "resize":
      case "seeked":
      case "submit":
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
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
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
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (ht()) {
          case go:
            return 1;
          case Ff:
            return 4;
          case uu:
          case bv:
            return 16;
          case Pf:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var oi = null, Ps = null, ml = null;
  function Gf() {
    if (ml) return ml;
    var n, r = Ps, o = r.length, u, d = "value" in oi ? oi.value : oi.textContent, h = d.length;
    for (n = 0; n < o && r[n] === d[n]; n++) ;
    var b = o - n;
    for (u = 1; u <= b && r[o - u] === d[h - u]; u++) ;
    return ml = d.slice(n, 1 < u ? 1 - u : void 0);
  }
  function js(n) {
    var r = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && r === 13 && (n = 13)) : n = r, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function Hs() {
    return !0;
  }
  function Vs() {
    return !1;
  }
  function kr(n) {
    function r(o, u, d, h, b) {
      this._reactName = o, this._targetInst = d, this.type = u, this.nativeEvent = h, this.target = b, this.currentTarget = null;
      for (var w in n) n.hasOwnProperty(w) && (o = n[w], this[w] = o ? o(h) : h[w]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Hs : Vs, this.isPropagationStopped = Vs, this;
    }
    return pe(r.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Hs);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Hs);
    }, persist: function() {
    }, isPersistent: Hs }), r;
  }
  var To = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bs = kr(To), yl = pe({}, To, { view: 0, detail: 0 }), Yy = kr(yl), Kf, In, Ro, hu = pe({}, yl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: td, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ro && (Ro && n.type === "mousemove" ? (Kf = n.screenX - Ro.screenX, In = n.screenY - Ro.screenY) : In = Kf = 0, Ro = n), Kf);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : In;
  } }), Xf = kr(hu), qy = pe({}, hu, { dataTransfer: 0 }), gl = kr(qy), Zf = pe({}, yl, { relatedTarget: 0 }), $s = kr(Zf), Qy = pe({}, To, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Gy = kr(Qy), Ky = pe({}, To, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), Rv = kr(Ky), Jf = pe({}, To, { data: 0 }), ed = kr(Jf), wv = {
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
    MozPrintableKey: "Unidentified"
  }, kv = {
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
    224: "Meta"
  }, Xy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function li(n) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(n) : (n = Xy[n]) ? !!r[n] : !1;
  }
  function td() {
    return li;
  }
  var nd = pe({}, yl, { key: function(n) {
    if (n.key) {
      var r = wv[n.key] || n.key;
      if (r !== "Unidentified") return r;
    }
    return n.type === "keypress" ? (n = js(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? kv[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: td, charCode: function(n) {
    return n.type === "keypress" ? js(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? js(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), rd = kr(nd), ad = pe({}, hu, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ov = kr(ad), Is = pe({}, yl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: td }), Dv = kr(Is), Or = pe({}, To, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ui = kr(Or), bn = pe({}, hu, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), si = kr(bn), id = [9, 13, 27, 32], Sl = L && "CompositionEvent" in window, mu = null;
  L && "documentMode" in document && (mu = document.documentMode);
  var yu = L && "TextEvent" in window && !mu, Nv = L && (!Sl || mu && 8 < mu && 11 >= mu), Mv = " ", Ws = !1;
  function _v(n, r) {
    switch (n) {
      case "keyup":
        return id.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Lv(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var bl = !1;
  function zv(n, r) {
    switch (n) {
      case "compositionend":
        return Lv(r);
      case "keypress":
        return r.which !== 32 ? null : (Ws = !0, Mv);
      case "textInput":
        return n = r.data, n === Mv && Ws ? null : n;
      default:
        return null;
    }
  }
  function Zy(n, r) {
    if (bl) return n === "compositionend" || !Sl && _v(n, r) ? (n = Gf(), ml = Ps = oi = null, bl = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length) return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return Nv && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var Jy = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Uv(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r === "input" ? !!Jy[n.type] : r === "textarea";
  }
  function od(n, r, o, u) {
    pv(u), r = xu(r, "onChange"), 0 < r.length && (o = new Bs("onChange", "change", null, o, u), n.push({ event: o, listeners: r }));
  }
  var Fa = null, wo = null;
  function Av(n) {
    Do(n, 0);
  }
  function gu(n) {
    var r = Da(n);
    if (Rt(r)) return n;
  }
  function eg(n, r) {
    if (n === "change") return r;
  }
  var Fv = !1;
  if (L) {
    var ld;
    if (L) {
      var ud = "oninput" in document;
      if (!ud) {
        var Pv = document.createElement("div");
        Pv.setAttribute("oninput", "return;"), ud = typeof Pv.oninput == "function";
      }
      ld = ud;
    } else ld = !1;
    Fv = ld && (!document.documentMode || 9 < document.documentMode);
  }
  function jv() {
    Fa && (Fa.detachEvent("onpropertychange", Hv), wo = Fa = null);
  }
  function Hv(n) {
    if (n.propertyName === "value" && gu(wo)) {
      var r = [];
      od(r, wo, n, ln(n)), Uf(Av, r);
    }
  }
  function tg(n, r, o) {
    n === "focusin" ? (jv(), Fa = r, wo = o, Fa.attachEvent("onpropertychange", Hv)) : n === "focusout" && jv();
  }
  function Vv(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return gu(wo);
  }
  function ng(n, r) {
    if (n === "click") return gu(r);
  }
  function Bv(n, r) {
    if (n === "input" || n === "change") return gu(r);
  }
  function rg(n, r) {
    return n === r && (n !== 0 || 1 / n === 1 / r) || n !== n && r !== r;
  }
  var Oa = typeof Object.is == "function" ? Object.is : rg;
  function Su(n, r) {
    if (Oa(n, r)) return !0;
    if (typeof n != "object" || n === null || typeof r != "object" || r === null) return !1;
    var o = Object.keys(n), u = Object.keys(r);
    if (o.length !== u.length) return !1;
    for (u = 0; u < o.length; u++) {
      var d = o[u];
      if (!k.call(r, d) || !Oa(n[d], r[d])) return !1;
    }
    return !0;
  }
  function $v(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Ys(n, r) {
    var o = $v(n);
    n = 0;
    for (var u; o; ) {
      if (o.nodeType === 3) {
        if (u = n + o.textContent.length, n <= r && u >= r) return { node: o, offset: r - n };
        n = u;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = $v(o);
    }
  }
  function Fi(n, r) {
    return n && r ? n === r ? !0 : n && n.nodeType === 3 ? !1 : r && r.nodeType === 3 ? Fi(n, r.parentNode) : "contains" in n ? n.contains(r) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function bu() {
    for (var n = window, r = Ge(); r instanceof n.HTMLIFrameElement; ) {
      try {
        var o = typeof r.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) n = r.contentWindow;
      else break;
      r = Ge(n.document);
    }
    return r;
  }
  function qs(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r && (r === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || r === "textarea" || n.contentEditable === "true");
  }
  function El(n) {
    var r = bu(), o = n.focusedElem, u = n.selectionRange;
    if (r !== o && o && o.ownerDocument && Fi(o.ownerDocument.documentElement, o)) {
      if (u !== null && qs(o)) {
        if (r = u.start, n = u.end, n === void 0 && (n = r), "selectionStart" in o) o.selectionStart = r, o.selectionEnd = Math.min(n, o.value.length);
        else if (n = (r = o.ownerDocument || document) && r.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var d = o.textContent.length, h = Math.min(u.start, d);
          u = u.end === void 0 ? h : Math.min(u.end, d), !n.extend && h > u && (d = u, u = h, h = d), d = Ys(o, h);
          var b = Ys(
            o,
            u
          );
          d && b && (n.rangeCount !== 1 || n.anchorNode !== d.node || n.anchorOffset !== d.offset || n.focusNode !== b.node || n.focusOffset !== b.offset) && (r = r.createRange(), r.setStart(d.node, d.offset), n.removeAllRanges(), h > u ? (n.addRange(r), n.extend(b.node, b.offset)) : (r.setEnd(b.node, b.offset), n.addRange(r)));
        }
      }
      for (r = [], n = o; n = n.parentNode; ) n.nodeType === 1 && r.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < r.length; o++) n = r[o], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var ag = L && "documentMode" in document && 11 >= document.documentMode, Cl = null, sd = null, Eu = null, cd = !1;
  function fd(n, r, o) {
    var u = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    cd || Cl == null || Cl !== Ge(u) || (u = Cl, "selectionStart" in u && qs(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = { anchorNode: u.anchorNode, anchorOffset: u.anchorOffset, focusNode: u.focusNode, focusOffset: u.focusOffset }), Eu && Su(Eu, u) || (Eu = u, u = xu(sd, "onSelect"), 0 < u.length && (r = new Bs("onSelect", "select", null, r, o), n.push({ event: r, listeners: u }), r.target = Cl)));
  }
  function Qs(n, r) {
    var o = {};
    return o[n.toLowerCase()] = r.toLowerCase(), o["Webkit" + n] = "webkit" + r, o["Moz" + n] = "moz" + r, o;
  }
  var ko = { animationend: Qs("Animation", "AnimationEnd"), animationiteration: Qs("Animation", "AnimationIteration"), animationstart: Qs("Animation", "AnimationStart"), transitionend: Qs("Transition", "TransitionEnd") }, Wn = {}, dd = {};
  L && (dd = document.createElement("div").style, "AnimationEvent" in window || (delete ko.animationend.animation, delete ko.animationiteration.animation, delete ko.animationstart.animation), "TransitionEvent" in window || delete ko.transitionend.transition);
  function Gs(n) {
    if (Wn[n]) return Wn[n];
    if (!ko[n]) return n;
    var r = ko[n], o;
    for (o in r) if (r.hasOwnProperty(o) && o in dd) return Wn[n] = r[o];
    return n;
  }
  var Iv = Gs("animationend"), Wv = Gs("animationiteration"), Yv = Gs("animationstart"), qv = Gs("transitionend"), pd = /* @__PURE__ */ new Map(), Ks = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function oa(n, r) {
    pd.set(n, r), x(r, [n]);
  }
  for (var vd = 0; vd < Ks.length; vd++) {
    var Oo = Ks[vd], ig = Oo.toLowerCase(), og = Oo[0].toUpperCase() + Oo.slice(1);
    oa(ig, "on" + og);
  }
  oa(Iv, "onAnimationEnd"), oa(Wv, "onAnimationIteration"), oa(Yv, "onAnimationStart"), oa("dblclick", "onDoubleClick"), oa("focusin", "onFocus"), oa("focusout", "onBlur"), oa(qv, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), x("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), x("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), x("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), x("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), x("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), x("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Cu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), hd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Cu));
  function Xs(n, r, o) {
    var u = n.type || "unknown-event";
    n.currentTarget = o, _s(u, r, void 0, n), n.currentTarget = null;
  }
  function Do(n, r) {
    r = (r & 4) !== 0;
    for (var o = 0; o < n.length; o++) {
      var u = n[o], d = u.event;
      u = u.listeners;
      e: {
        var h = void 0;
        if (r) for (var b = u.length - 1; 0 <= b; b--) {
          var w = u[b], O = w.instance, B = w.currentTarget;
          if (w = w.listener, O !== h && d.isPropagationStopped()) break e;
          Xs(d, w, B), h = O;
        }
        else for (b = 0; b < u.length; b++) {
          if (w = u[b], O = w.instance, B = w.currentTarget, w = w.listener, O !== h && d.isPropagationStopped()) break e;
          Xs(d, w, B), h = O;
        }
      }
    }
    if (pl) throw n = lu, pl = !1, lu = null, n;
  }
  function _t(n, r) {
    var o = r[wu];
    o === void 0 && (o = r[wu] = /* @__PURE__ */ new Set());
    var u = n + "__bubble";
    o.has(u) || (Qv(r, n, 2, !1), o.add(u));
  }
  function Zs(n, r, o) {
    var u = 0;
    r && (u |= 4), Qv(o, n, u, r);
  }
  var Js = "_reactListening" + Math.random().toString(36).slice(2);
  function xl(n) {
    if (!n[Js]) {
      n[Js] = !0, C.forEach(function(o) {
        o !== "selectionchange" && (hd.has(o) || Zs(o, !1, n), Zs(o, !0, n));
      });
      var r = n.nodeType === 9 ? n : n.ownerDocument;
      r === null || r[Js] || (r[Js] = !0, Zs("selectionchange", !1, r));
    }
  }
  function Qv(n, r, o, u) {
    switch (Fs(r)) {
      case 1:
        var d = xv;
        break;
      case 4:
        d = Tv;
        break;
      default:
        d = Us;
    }
    o = d.bind(null, r, o, n), d = void 0, !Li || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (d = !0), u ? d !== void 0 ? n.addEventListener(r, o, { capture: !0, passive: d }) : n.addEventListener(r, o, !0) : d !== void 0 ? n.addEventListener(r, o, { passive: d }) : n.addEventListener(r, o, !1);
  }
  function ec(n, r, o, u, d) {
    var h = u;
    if (!(r & 1) && !(r & 2) && u !== null) e: for (; ; ) {
      if (u === null) return;
      var b = u.tag;
      if (b === 3 || b === 4) {
        var w = u.stateNode.containerInfo;
        if (w === d || w.nodeType === 8 && w.parentNode === d) break;
        if (b === 4) for (b = u.return; b !== null; ) {
          var O = b.tag;
          if ((O === 3 || O === 4) && (O = b.stateNode.containerInfo, O === d || O.nodeType === 8 && O.parentNode === d)) return;
          b = b.return;
        }
        for (; w !== null; ) {
          if (b = Mo(w), b === null) return;
          if (O = b.tag, O === 5 || O === 6) {
            u = h = b;
            continue e;
          }
          w = w.parentNode;
        }
      }
      u = u.return;
    }
    Uf(function() {
      var B = h, le = ln(o), ce = [];
      e: {
        var ae = pd.get(n);
        if (ae !== void 0) {
          var De = Bs, Ae = n;
          switch (n) {
            case "keypress":
              if (js(o) === 0) break e;
            case "keydown":
            case "keyup":
              De = rd;
              break;
            case "focusin":
              Ae = "focus", De = $s;
              break;
            case "focusout":
              Ae = "blur", De = $s;
              break;
            case "beforeblur":
            case "afterblur":
              De = $s;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              De = Xf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              De = gl;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              De = Dv;
              break;
            case Iv:
            case Wv:
            case Yv:
              De = Gy;
              break;
            case qv:
              De = ui;
              break;
            case "scroll":
              De = Yy;
              break;
            case "wheel":
              De = si;
              break;
            case "copy":
            case "cut":
            case "paste":
              De = Rv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              De = Ov;
          }
          var je = (r & 4) !== 0, mn = !je && n === "scroll", U = je ? ae !== null ? ae + "Capture" : null : ae;
          je = [];
          for (var M = B, H; M !== null; ) {
            H = M;
            var ue = H.stateNode;
            if (H.tag === 5 && ue !== null && (H = ue, U !== null && (ue = mo(M, U), ue != null && je.push(Tl(M, ue, H)))), mn) break;
            M = M.return;
          }
          0 < je.length && (ae = new De(ae, Ae, null, o, le), ce.push({ event: ae, listeners: je }));
        }
      }
      if (!(r & 7)) {
        e: {
          if (ae = n === "mouseover" || n === "pointerover", De = n === "mouseout" || n === "pointerout", ae && o !== Zt && (Ae = o.relatedTarget || o.fromElement) && (Mo(Ae) || Ae[ci])) break e;
          if ((De || ae) && (ae = le.window === le ? le : (ae = le.ownerDocument) ? ae.defaultView || ae.parentWindow : window, De ? (Ae = o.relatedTarget || o.toElement, De = B, Ae = Ae ? Mo(Ae) : null, Ae !== null && (mn = Ra(Ae), Ae !== mn || Ae.tag !== 5 && Ae.tag !== 6) && (Ae = null)) : (De = null, Ae = B), De !== Ae)) {
            if (je = Xf, ue = "onMouseLeave", U = "onMouseEnter", M = "mouse", (n === "pointerout" || n === "pointerover") && (je = Ov, ue = "onPointerLeave", U = "onPointerEnter", M = "pointer"), mn = De == null ? ae : Da(De), H = Ae == null ? ae : Da(Ae), ae = new je(ue, M + "leave", De, o, le), ae.target = mn, ae.relatedTarget = H, ue = null, Mo(le) === B && (je = new je(U, M + "enter", Ae, o, le), je.target = H, je.relatedTarget = mn, ue = je), mn = ue, De && Ae) t: {
              for (je = De, U = Ae, M = 0, H = je; H; H = Pi(H)) M++;
              for (H = 0, ue = U; ue; ue = Pi(ue)) H++;
              for (; 0 < M - H; ) je = Pi(je), M--;
              for (; 0 < H - M; ) U = Pi(U), H--;
              for (; M--; ) {
                if (je === U || U !== null && je === U.alternate) break t;
                je = Pi(je), U = Pi(U);
              }
              je = null;
            }
            else je = null;
            De !== null && Gv(ce, ae, De, je, !1), Ae !== null && mn !== null && Gv(ce, mn, Ae, je, !0);
          }
        }
        e: {
          if (ae = B ? Da(B) : window, De = ae.nodeName && ae.nodeName.toLowerCase(), De === "select" || De === "input" && ae.type === "file") var Fe = eg;
          else if (Uv(ae)) if (Fv) Fe = Bv;
          else {
            Fe = Vv;
            var Ye = tg;
          }
          else (De = ae.nodeName) && De.toLowerCase() === "input" && (ae.type === "checkbox" || ae.type === "radio") && (Fe = ng);
          if (Fe && (Fe = Fe(n, B))) {
            od(ce, Fe, o, le);
            break e;
          }
          Ye && Ye(n, ae, B), n === "focusout" && (Ye = ae._wrapperState) && Ye.controlled && ae.type === "number" && dr(ae, "number", ae.value);
        }
        switch (Ye = B ? Da(B) : window, n) {
          case "focusin":
            (Uv(Ye) || Ye.contentEditable === "true") && (Cl = Ye, sd = B, Eu = null);
            break;
          case "focusout":
            Eu = sd = Cl = null;
            break;
          case "mousedown":
            cd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            cd = !1, fd(ce, o, le);
            break;
          case "selectionchange":
            if (ag) break;
          case "keydown":
          case "keyup":
            fd(ce, o, le);
        }
        var qe;
        if (Sl) e: {
          switch (n) {
            case "compositionstart":
              var Je = "onCompositionStart";
              break e;
            case "compositionend":
              Je = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Je = "onCompositionUpdate";
              break e;
          }
          Je = void 0;
        }
        else bl ? _v(n, o) && (Je = "onCompositionEnd") : n === "keydown" && o.keyCode === 229 && (Je = "onCompositionStart");
        Je && (Nv && o.locale !== "ko" && (bl || Je !== "onCompositionStart" ? Je === "onCompositionEnd" && bl && (qe = Gf()) : (oi = le, Ps = "value" in oi ? oi.value : oi.textContent, bl = !0)), Ye = xu(B, Je), 0 < Ye.length && (Je = new ed(Je, n, null, o, le), ce.push({ event: Je, listeners: Ye }), qe ? Je.data = qe : (qe = Lv(o), qe !== null && (Je.data = qe)))), (qe = yu ? zv(n, o) : Zy(n, o)) && (B = xu(B, "onBeforeInput"), 0 < B.length && (le = new ed("onBeforeInput", "beforeinput", null, o, le), ce.push({ event: le, listeners: B }), le.data = qe));
      }
      Do(ce, r);
    });
  }
  function Tl(n, r, o) {
    return { instance: n, listener: r, currentTarget: o };
  }
  function xu(n, r) {
    for (var o = r + "Capture", u = []; n !== null; ) {
      var d = n, h = d.stateNode;
      d.tag === 5 && h !== null && (d = h, h = mo(n, o), h != null && u.unshift(Tl(n, h, d)), h = mo(n, r), h != null && u.push(Tl(n, h, d))), n = n.return;
    }
    return u;
  }
  function Pi(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Gv(n, r, o, u, d) {
    for (var h = r._reactName, b = []; o !== null && o !== u; ) {
      var w = o, O = w.alternate, B = w.stateNode;
      if (O !== null && O === u) break;
      w.tag === 5 && B !== null && (w = B, d ? (O = mo(o, h), O != null && b.unshift(Tl(o, O, w))) : d || (O = mo(o, h), O != null && b.push(Tl(o, O, w)))), o = o.return;
    }
    b.length !== 0 && n.push({ event: r, listeners: b });
  }
  var Kv = /\r\n?/g, lg = /\u0000|\uFFFD/g;
  function Xv(n) {
    return (typeof n == "string" ? n : "" + n).replace(Kv, `
`).replace(lg, "");
  }
  function tc(n, r, o) {
    if (r = Xv(r), Xv(n) !== r && o) throw Error(y(425));
  }
  function ji() {
  }
  var Tu = null, No = null;
  function nc(n, r) {
    return n === "textarea" || n === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var rc = typeof setTimeout == "function" ? setTimeout : void 0, md = typeof clearTimeout == "function" ? clearTimeout : void 0, Zv = typeof Promise == "function" ? Promise : void 0, Rl = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zv < "u" ? function(n) {
    return Zv.resolve(null).then(n).catch(ac);
  } : rc;
  function ac(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function wl(n, r) {
    var o = r, u = 0;
    do {
      var d = o.nextSibling;
      if (n.removeChild(o), d && d.nodeType === 8) if (o = d.data, o === "/$") {
        if (u === 0) {
          n.removeChild(d), Ai(r);
          return;
        }
        u--;
      } else o !== "$" && o !== "$?" && o !== "$!" || u++;
      o = d;
    } while (o);
    Ai(r);
  }
  function Pa(n) {
    for (; n != null; n = n.nextSibling) {
      var r = n.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = n.data, r === "$" || r === "$!" || r === "$?") break;
        if (r === "/$") return null;
      }
    }
    return n;
  }
  function Jv(n) {
    n = n.previousSibling;
    for (var r = 0; n; ) {
      if (n.nodeType === 8) {
        var o = n.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (r === 0) return n;
          r--;
        } else o === "/$" && r++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  var Hi = Math.random().toString(36).slice(2), ja = "__reactFiber$" + Hi, Ru = "__reactProps$" + Hi, ci = "__reactContainer$" + Hi, wu = "__reactEvents$" + Hi, kl = "__reactListeners$" + Hi, ug = "__reactHandles$" + Hi;
  function Mo(n) {
    var r = n[ja];
    if (r) return r;
    for (var o = n.parentNode; o; ) {
      if (r = o[ci] || o[ja]) {
        if (o = r.alternate, r.child !== null || o !== null && o.child !== null) for (n = Jv(n); n !== null; ) {
          if (o = n[ja]) return o;
          n = Jv(n);
        }
        return r;
      }
      n = o, o = n.parentNode;
    }
    return null;
  }
  function $e(n) {
    return n = n[ja] || n[ci], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Da(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(y(33));
  }
  function Jt(n) {
    return n[Ru] || null;
  }
  var yt = [], la = -1;
  function ua(n) {
    return { current: n };
  }
  function Wt(n) {
    0 > la || (n.current = yt[la], yt[la] = null, la--);
  }
  function Ve(n, r) {
    la++, yt[la] = n.current, n.current = r;
  }
  var ur = {}, sn = ua(ur), Nn = ua(!1), Dr = ur;
  function Nr(n, r) {
    var o = n.type.contextTypes;
    if (!o) return ur;
    var u = n.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === r) return u.__reactInternalMemoizedMaskedChildContext;
    var d = {}, h;
    for (h in o) d[h] = r[h];
    return u && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = r, n.__reactInternalMemoizedMaskedChildContext = d), d;
  }
  function En(n) {
    return n = n.childContextTypes, n != null;
  }
  function Ol() {
    Wt(Nn), Wt(sn);
  }
  function eh(n, r, o) {
    if (sn.current !== ur) throw Error(y(168));
    Ve(sn, r), Ve(Nn, o);
  }
  function ku(n, r, o) {
    var u = n.stateNode;
    if (r = r.childContextTypes, typeof u.getChildContext != "function") return o;
    u = u.getChildContext();
    for (var d in u) if (!(d in r)) throw Error(y(108, Ht(n) || "Unknown", d));
    return pe({}, o, u);
  }
  function An(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || ur, Dr = sn.current, Ve(sn, n), Ve(Nn, Nn.current), !0;
  }
  function ic(n, r, o) {
    var u = n.stateNode;
    if (!u) throw Error(y(169));
    o ? (n = ku(n, r, Dr), u.__reactInternalMemoizedMergedChildContext = n, Wt(Nn), Wt(sn), Ve(sn, n)) : Wt(Nn), Ve(Nn, o);
  }
  var Ha = null, Dl = !1, fi = !1;
  function oc(n) {
    Ha === null ? Ha = [n] : Ha.push(n);
  }
  function Vi(n) {
    Dl = !0, oc(n);
  }
  function Va() {
    if (!fi && Ha !== null) {
      fi = !0;
      var n = 0, r = zt;
      try {
        var o = Ha;
        for (zt = 1; n < o.length; n++) {
          var u = o[n];
          do
            u = u(!0);
          while (u !== null);
        }
        Ha = null, Dl = !1;
      } catch (d) {
        throw Ha !== null && (Ha = Ha.slice(n + 1)), yv(go, Va), d;
      } finally {
        zt = r, fi = !1;
      }
    }
    return null;
  }
  var Bi = [], $i = 0, Ii = null, di = 0, Cn = [], sa = 0, Wr = null, Ba = 1, $a = "";
  function _o(n, r) {
    Bi[$i++] = di, Bi[$i++] = Ii, Ii = n, di = r;
  }
  function th(n, r, o) {
    Cn[sa++] = Ba, Cn[sa++] = $a, Cn[sa++] = Wr, Wr = n;
    var u = Ba;
    n = $a;
    var d = 32 - ra(u) - 1;
    u &= ~(1 << d), o += 1;
    var h = 32 - ra(r) + d;
    if (30 < h) {
      var b = d - d % 5;
      h = (u & (1 << b) - 1).toString(32), u >>= b, d -= b, Ba = 1 << 32 - ra(r) + d | o << d | u, $a = h + n;
    } else Ba = 1 << h | o << d | u, $a = n;
  }
  function lc(n) {
    n.return !== null && (_o(n, 1), th(n, 1, 0));
  }
  function uc(n) {
    for (; n === Ii; ) Ii = Bi[--$i], Bi[$i] = null, di = Bi[--$i], Bi[$i] = null;
    for (; n === Wr; ) Wr = Cn[--sa], Cn[sa] = null, $a = Cn[--sa], Cn[sa] = null, Ba = Cn[--sa], Cn[sa] = null;
  }
  var Mr = null, _r = null, Gt = !1, ca = null;
  function yd(n, r) {
    var o = ha(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = r, o.return = n, r = n.deletions, r === null ? (n.deletions = [o], n.flags |= 16) : r.push(o);
  }
  function nh(n, r) {
    switch (n.tag) {
      case 5:
        var o = n.type;
        return r = r.nodeType !== 1 || o.toLowerCase() !== r.nodeName.toLowerCase() ? null : r, r !== null ? (n.stateNode = r, Mr = n, _r = Pa(r.firstChild), !0) : !1;
      case 6:
        return r = n.pendingProps === "" || r.nodeType !== 3 ? null : r, r !== null ? (n.stateNode = r, Mr = n, _r = null, !0) : !1;
      case 13:
        return r = r.nodeType !== 8 ? null : r, r !== null ? (o = Wr !== null ? { id: Ba, overflow: $a } : null, n.memoizedState = { dehydrated: r, treeContext: o, retryLane: 1073741824 }, o = ha(18, null, null, 0), o.stateNode = r, o.return = n, n.child = o, Mr = n, _r = null, !0) : !1;
      default:
        return !1;
    }
  }
  function gd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Sd(n) {
    if (Gt) {
      var r = _r;
      if (r) {
        var o = r;
        if (!nh(n, r)) {
          if (gd(n)) throw Error(y(418));
          r = Pa(o.nextSibling);
          var u = Mr;
          r && nh(n, r) ? yd(u, o) : (n.flags = n.flags & -4097 | 2, Gt = !1, Mr = n);
        }
      } else {
        if (gd(n)) throw Error(y(418));
        n.flags = n.flags & -4097 | 2, Gt = !1, Mr = n;
      }
    }
  }
  function Mn(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    Mr = n;
  }
  function sc(n) {
    if (n !== Mr) return !1;
    if (!Gt) return Mn(n), Gt = !0, !1;
    var r;
    if ((r = n.tag !== 3) && !(r = n.tag !== 5) && (r = n.type, r = r !== "head" && r !== "body" && !nc(n.type, n.memoizedProps)), r && (r = _r)) {
      if (gd(n)) throw Ou(), Error(y(418));
      for (; r; ) yd(n, r), r = Pa(r.nextSibling);
    }
    if (Mn(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(y(317));
      e: {
        for (n = n.nextSibling, r = 0; n; ) {
          if (n.nodeType === 8) {
            var o = n.data;
            if (o === "/$") {
              if (r === 0) {
                _r = Pa(n.nextSibling);
                break e;
              }
              r--;
            } else o !== "$" && o !== "$!" && o !== "$?" || r++;
          }
          n = n.nextSibling;
        }
        _r = null;
      }
    } else _r = Mr ? Pa(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Ou() {
    for (var n = _r; n; ) n = Pa(n.nextSibling);
  }
  function Wi() {
    _r = Mr = null, Gt = !1;
  }
  function pi(n) {
    ca === null ? ca = [n] : ca.push(n);
  }
  var sg = I.ReactCurrentBatchConfig;
  function Lo(n, r, o) {
    if (n = o.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(y(309));
          var u = o.stateNode;
        }
        if (!u) throw Error(y(147, n));
        var d = u, h = "" + n;
        return r !== null && r.ref !== null && typeof r.ref == "function" && r.ref._stringRef === h ? r.ref : (r = function(b) {
          var w = d.refs;
          b === null ? delete w[h] : w[h] = b;
        }, r._stringRef = h, r);
      }
      if (typeof n != "string") throw Error(y(284));
      if (!o._owner) throw Error(y(290, n));
    }
    return n;
  }
  function cc(n, r) {
    throw n = Object.prototype.toString.call(r), Error(y(31, n === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : n));
  }
  function rh(n) {
    var r = n._init;
    return r(n._payload);
  }
  function zo(n) {
    function r(U, M) {
      if (n) {
        var H = U.deletions;
        H === null ? (U.deletions = [M], U.flags |= 16) : H.push(M);
      }
    }
    function o(U, M) {
      if (!n) return null;
      for (; M !== null; ) r(U, M), M = M.sibling;
      return null;
    }
    function u(U, M) {
      for (U = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? U.set(M.key, M) : U.set(M.index, M), M = M.sibling;
      return U;
    }
    function d(U, M) {
      return U = Ji(U, M), U.index = 0, U.sibling = null, U;
    }
    function h(U, M, H) {
      return U.index = H, n ? (H = U.alternate, H !== null ? (H = H.index, H < M ? (U.flags |= 2, M) : H) : (U.flags |= 2, M)) : (U.flags |= 1048576, M);
    }
    function b(U) {
      return n && U.alternate === null && (U.flags |= 2), U;
    }
    function w(U, M, H, ue) {
      return M === null || M.tag !== 6 ? (M = Kd(H, U.mode, ue), M.return = U, M) : (M = d(M, H), M.return = U, M);
    }
    function O(U, M, H, ue) {
      var Fe = H.type;
      return Fe === Z ? le(U, M, H.props.children, ue, H.key) : M !== null && (M.elementType === Fe || typeof Fe == "object" && Fe !== null && Fe.$$typeof === xe && rh(Fe) === M.type) ? (ue = d(M, H.props), ue.ref = Lo(U, M, H), ue.return = U, ue) : (ue = as(H.type, H.key, H.props, null, U.mode, ue), ue.ref = Lo(U, M, H), ue.return = U, ue);
    }
    function B(U, M, H, ue) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== H.containerInfo || M.stateNode.implementation !== H.implementation ? (M = $c(H, U.mode, ue), M.return = U, M) : (M = d(M, H.children || []), M.return = U, M);
    }
    function le(U, M, H, ue, Fe) {
      return M === null || M.tag !== 7 ? (M = Si(H, U.mode, ue, Fe), M.return = U, M) : (M = d(M, H), M.return = U, M);
    }
    function ce(U, M, H) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = Kd("" + M, U.mode, H), M.return = U, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case ee:
            return H = as(M.type, M.key, M.props, null, U.mode, H), H.ref = Lo(U, null, M), H.return = U, H;
          case ne:
            return M = $c(M, U.mode, H), M.return = U, M;
          case xe:
            var ue = M._init;
            return ce(U, ue(M._payload), H);
        }
        if (ir(M) || de(M)) return M = Si(M, U.mode, H, null), M.return = U, M;
        cc(U, M);
      }
      return null;
    }
    function ae(U, M, H, ue) {
      var Fe = M !== null ? M.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number") return Fe !== null ? null : w(U, M, "" + H, ue);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case ee:
            return H.key === Fe ? O(U, M, H, ue) : null;
          case ne:
            return H.key === Fe ? B(U, M, H, ue) : null;
          case xe:
            return Fe = H._init, ae(
              U,
              M,
              Fe(H._payload),
              ue
            );
        }
        if (ir(H) || de(H)) return Fe !== null ? null : le(U, M, H, ue, null);
        cc(U, H);
      }
      return null;
    }
    function De(U, M, H, ue, Fe) {
      if (typeof ue == "string" && ue !== "" || typeof ue == "number") return U = U.get(H) || null, w(M, U, "" + ue, Fe);
      if (typeof ue == "object" && ue !== null) {
        switch (ue.$$typeof) {
          case ee:
            return U = U.get(ue.key === null ? H : ue.key) || null, O(M, U, ue, Fe);
          case ne:
            return U = U.get(ue.key === null ? H : ue.key) || null, B(M, U, ue, Fe);
          case xe:
            var Ye = ue._init;
            return De(U, M, H, Ye(ue._payload), Fe);
        }
        if (ir(ue) || de(ue)) return U = U.get(H) || null, le(M, U, ue, Fe, null);
        cc(M, ue);
      }
      return null;
    }
    function Ae(U, M, H, ue) {
      for (var Fe = null, Ye = null, qe = M, Je = M = 0, jn = null; qe !== null && Je < H.length; Je++) {
        qe.index > Je ? (jn = qe, qe = null) : jn = qe.sibling;
        var Ot = ae(U, qe, H[Je], ue);
        if (Ot === null) {
          qe === null && (qe = jn);
          break;
        }
        n && qe && Ot.alternate === null && r(U, qe), M = h(Ot, M, Je), Ye === null ? Fe = Ot : Ye.sibling = Ot, Ye = Ot, qe = jn;
      }
      if (Je === H.length) return o(U, qe), Gt && _o(U, Je), Fe;
      if (qe === null) {
        for (; Je < H.length; Je++) qe = ce(U, H[Je], ue), qe !== null && (M = h(qe, M, Je), Ye === null ? Fe = qe : Ye.sibling = qe, Ye = qe);
        return Gt && _o(U, Je), Fe;
      }
      for (qe = u(U, qe); Je < H.length; Je++) jn = De(qe, U, Je, H[Je], ue), jn !== null && (n && jn.alternate !== null && qe.delete(jn.key === null ? Je : jn.key), M = h(jn, M, Je), Ye === null ? Fe = jn : Ye.sibling = jn, Ye = jn);
      return n && qe.forEach(function(no) {
        return r(U, no);
      }), Gt && _o(U, Je), Fe;
    }
    function je(U, M, H, ue) {
      var Fe = de(H);
      if (typeof Fe != "function") throw Error(y(150));
      if (H = Fe.call(H), H == null) throw Error(y(151));
      for (var Ye = Fe = null, qe = M, Je = M = 0, jn = null, Ot = H.next(); qe !== null && !Ot.done; Je++, Ot = H.next()) {
        qe.index > Je ? (jn = qe, qe = null) : jn = qe.sibling;
        var no = ae(U, qe, Ot.value, ue);
        if (no === null) {
          qe === null && (qe = jn);
          break;
        }
        n && qe && no.alternate === null && r(U, qe), M = h(no, M, Je), Ye === null ? Fe = no : Ye.sibling = no, Ye = no, qe = jn;
      }
      if (Ot.done) return o(
        U,
        qe
      ), Gt && _o(U, Je), Fe;
      if (qe === null) {
        for (; !Ot.done; Je++, Ot = H.next()) Ot = ce(U, Ot.value, ue), Ot !== null && (M = h(Ot, M, Je), Ye === null ? Fe = Ot : Ye.sibling = Ot, Ye = Ot);
        return Gt && _o(U, Je), Fe;
      }
      for (qe = u(U, qe); !Ot.done; Je++, Ot = H.next()) Ot = De(qe, U, Je, Ot.value, ue), Ot !== null && (n && Ot.alternate !== null && qe.delete(Ot.key === null ? Je : Ot.key), M = h(Ot, M, Je), Ye === null ? Fe = Ot : Ye.sibling = Ot, Ye = Ot);
      return n && qe.forEach(function(jh) {
        return r(U, jh);
      }), Gt && _o(U, Je), Fe;
    }
    function mn(U, M, H, ue) {
      if (typeof H == "object" && H !== null && H.type === Z && H.key === null && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case ee:
            e: {
              for (var Fe = H.key, Ye = M; Ye !== null; ) {
                if (Ye.key === Fe) {
                  if (Fe = H.type, Fe === Z) {
                    if (Ye.tag === 7) {
                      o(U, Ye.sibling), M = d(Ye, H.props.children), M.return = U, U = M;
                      break e;
                    }
                  } else if (Ye.elementType === Fe || typeof Fe == "object" && Fe !== null && Fe.$$typeof === xe && rh(Fe) === Ye.type) {
                    o(U, Ye.sibling), M = d(Ye, H.props), M.ref = Lo(U, Ye, H), M.return = U, U = M;
                    break e;
                  }
                  o(U, Ye);
                  break;
                } else r(U, Ye);
                Ye = Ye.sibling;
              }
              H.type === Z ? (M = Si(H.props.children, U.mode, ue, H.key), M.return = U, U = M) : (ue = as(H.type, H.key, H.props, null, U.mode, ue), ue.ref = Lo(U, M, H), ue.return = U, U = ue);
            }
            return b(U);
          case ne:
            e: {
              for (Ye = H.key; M !== null; ) {
                if (M.key === Ye) if (M.tag === 4 && M.stateNode.containerInfo === H.containerInfo && M.stateNode.implementation === H.implementation) {
                  o(U, M.sibling), M = d(M, H.children || []), M.return = U, U = M;
                  break e;
                } else {
                  o(U, M);
                  break;
                }
                else r(U, M);
                M = M.sibling;
              }
              M = $c(H, U.mode, ue), M.return = U, U = M;
            }
            return b(U);
          case xe:
            return Ye = H._init, mn(U, M, Ye(H._payload), ue);
        }
        if (ir(H)) return Ae(U, M, H, ue);
        if (de(H)) return je(U, M, H, ue);
        cc(U, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" ? (H = "" + H, M !== null && M.tag === 6 ? (o(U, M.sibling), M = d(M, H), M.return = U, U = M) : (o(U, M), M = Kd(H, U.mode, ue), M.return = U, U = M), b(U)) : o(U, M);
    }
    return mn;
  }
  var dn = zo(!0), Re = zo(!1), Yr = ua(null), Lr = null, Nl = null, bd = null;
  function Ed() {
    bd = Nl = Lr = null;
  }
  function Cd(n) {
    var r = Yr.current;
    Wt(Yr), n._currentValue = r;
  }
  function xd(n, r, o) {
    for (; n !== null; ) {
      var u = n.alternate;
      if ((n.childLanes & r) !== r ? (n.childLanes |= r, u !== null && (u.childLanes |= r)) : u !== null && (u.childLanes & r) !== r && (u.childLanes |= r), n === o) break;
      n = n.return;
    }
  }
  function en(n, r) {
    Lr = n, bd = Nl = null, n = n.dependencies, n !== null && n.firstContext !== null && (n.lanes & r && (Tn = !0), n.firstContext = null);
  }
  function fa(n) {
    var r = n._currentValue;
    if (bd !== n) if (n = { context: n, memoizedValue: r, next: null }, Nl === null) {
      if (Lr === null) throw Error(y(308));
      Nl = n, Lr.dependencies = { lanes: 0, firstContext: n };
    } else Nl = Nl.next = n;
    return r;
  }
  var Uo = null;
  function Td(n) {
    Uo === null ? Uo = [n] : Uo.push(n);
  }
  function Rd(n, r, o, u) {
    var d = r.interleaved;
    return d === null ? (o.next = o, Td(r)) : (o.next = d.next, d.next = o), r.interleaved = o, qr(n, u);
  }
  function qr(n, r) {
    n.lanes |= r;
    var o = n.alternate;
    for (o !== null && (o.lanes |= r), o = n, n = n.return; n !== null; ) n.childLanes |= r, o = n.alternate, o !== null && (o.childLanes |= r), o = n, n = n.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var Qr = !1;
  function wd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function ah(n, r) {
    n = n.updateQueue, r.updateQueue === n && (r.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function vi(n, r) {
    return { eventTime: n, lane: r, tag: 0, payload: null, callback: null, next: null };
  }
  function Yi(n, r, o) {
    var u = n.updateQueue;
    if (u === null) return null;
    if (u = u.shared, gt & 2) {
      var d = u.pending;
      return d === null ? r.next = r : (r.next = d.next, d.next = r), u.pending = r, qr(n, o);
    }
    return d = u.interleaved, d === null ? (r.next = r, Td(u)) : (r.next = d.next, d.next = r), u.interleaved = r, qr(n, o);
  }
  function fc(n, r, o) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (o & 4194240) !== 0)) {
      var u = r.lanes;
      u &= n.pendingLanes, o |= u, r.lanes = o, zs(n, o);
    }
  }
  function ih(n, r) {
    var o = n.updateQueue, u = n.alternate;
    if (u !== null && (u = u.updateQueue, o === u)) {
      var d = null, h = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var b = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          h === null ? d = h = b : h = h.next = b, o = o.next;
        } while (o !== null);
        h === null ? d = h = r : h = h.next = r;
      } else d = h = r;
      o = { baseState: u.baseState, firstBaseUpdate: d, lastBaseUpdate: h, shared: u.shared, effects: u.effects }, n.updateQueue = o;
      return;
    }
    n = o.lastBaseUpdate, n === null ? o.firstBaseUpdate = r : n.next = r, o.lastBaseUpdate = r;
  }
  function Du(n, r, o, u) {
    var d = n.updateQueue;
    Qr = !1;
    var h = d.firstBaseUpdate, b = d.lastBaseUpdate, w = d.shared.pending;
    if (w !== null) {
      d.shared.pending = null;
      var O = w, B = O.next;
      O.next = null, b === null ? h = B : b.next = B, b = O;
      var le = n.alternate;
      le !== null && (le = le.updateQueue, w = le.lastBaseUpdate, w !== b && (w === null ? le.firstBaseUpdate = B : w.next = B, le.lastBaseUpdate = O));
    }
    if (h !== null) {
      var ce = d.baseState;
      b = 0, le = B = O = null, w = h;
      do {
        var ae = w.lane, De = w.eventTime;
        if ((u & ae) === ae) {
          le !== null && (le = le.next = {
            eventTime: De,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var Ae = n, je = w;
            switch (ae = r, De = o, je.tag) {
              case 1:
                if (Ae = je.payload, typeof Ae == "function") {
                  ce = Ae.call(De, ce, ae);
                  break e;
                }
                ce = Ae;
                break e;
              case 3:
                Ae.flags = Ae.flags & -65537 | 128;
              case 0:
                if (Ae = je.payload, ae = typeof Ae == "function" ? Ae.call(De, ce, ae) : Ae, ae == null) break e;
                ce = pe({}, ce, ae);
                break e;
              case 2:
                Qr = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (n.flags |= 64, ae = d.effects, ae === null ? d.effects = [w] : ae.push(w));
        } else De = { eventTime: De, lane: ae, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, le === null ? (B = le = De, O = ce) : le = le.next = De, b |= ae;
        if (w = w.next, w === null) {
          if (w = d.shared.pending, w === null) break;
          ae = w, w = ae.next, ae.next = null, d.lastBaseUpdate = ae, d.shared.pending = null;
        }
      } while (!0);
      if (le === null && (O = ce), d.baseState = O, d.firstBaseUpdate = B, d.lastBaseUpdate = le, r = d.shared.interleaved, r !== null) {
        d = r;
        do
          b |= d.lane, d = d.next;
        while (d !== r);
      } else h === null && (d.shared.lanes = 0);
      Qa |= b, n.lanes = b, n.memoizedState = ce;
    }
  }
  function kd(n, r, o) {
    if (n = r.effects, r.effects = null, n !== null) for (r = 0; r < n.length; r++) {
      var u = n[r], d = u.callback;
      if (d !== null) {
        if (u.callback = null, u = o, typeof d != "function") throw Error(y(191, d));
        d.call(u);
      }
    }
  }
  var Nu = {}, Ia = ua(Nu), Mu = ua(Nu), _u = ua(Nu);
  function Ao(n) {
    if (n === Nu) throw Error(y(174));
    return n;
  }
  function Od(n, r) {
    switch (Ve(_u, r), Ve(Mu, n), Ve(Ia, Nu), n = r.nodeType, n) {
      case 9:
      case 11:
        r = (r = r.documentElement) ? r.namespaceURI : Ir(null, "");
        break;
      default:
        n = n === 8 ? r.parentNode : r, r = n.namespaceURI || null, n = n.tagName, r = Ir(r, n);
    }
    Wt(Ia), Ve(Ia, r);
  }
  function Fo() {
    Wt(Ia), Wt(Mu), Wt(_u);
  }
  function oh(n) {
    Ao(_u.current);
    var r = Ao(Ia.current), o = Ir(r, n.type);
    r !== o && (Ve(Mu, n), Ve(Ia, o));
  }
  function dc(n) {
    Mu.current === n && (Wt(Ia), Wt(Mu));
  }
  var tn = ua(0);
  function pc(n) {
    for (var r = n; r !== null; ) {
      if (r.tag === 13) {
        var o = r.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if (r.flags & 128) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === n) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === n) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  var Lu = [];
  function Ie() {
    for (var n = 0; n < Lu.length; n++) Lu[n]._workInProgressVersionPrimary = null;
    Lu.length = 0;
  }
  var ct = I.ReactCurrentDispatcher, wt = I.ReactCurrentBatchConfig, At = 0, kt = null, xn = null, Fn = null, vc = !1, zu = !1, Po = 0, re = 0;
  function xt() {
    throw Error(y(321));
  }
  function Qe(n, r) {
    if (r === null) return !1;
    for (var o = 0; o < r.length && o < n.length; o++) if (!Oa(n[o], r[o])) return !1;
    return !0;
  }
  function qi(n, r, o, u, d, h) {
    if (At = h, kt = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, ct.current = n === null || n.memoizedState === null ? Dc : Hu, n = o(u, d), zu) {
      h = 0;
      do {
        if (zu = !1, Po = 0, 25 <= h) throw Error(y(301));
        h += 1, Fn = xn = null, r.updateQueue = null, ct.current = Nc, n = o(u, d);
      } while (zu);
    }
    if (ct.current = $o, r = xn !== null && xn.next !== null, At = 0, Fn = xn = kt = null, vc = !1, r) throw Error(y(300));
    return n;
  }
  function Na() {
    var n = Po !== 0;
    return Po = 0, n;
  }
  function sr() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Fn === null ? kt.memoizedState = Fn = n : Fn = Fn.next = n, Fn;
  }
  function pn() {
    if (xn === null) {
      var n = kt.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = xn.next;
    var r = Fn === null ? kt.memoizedState : Fn.next;
    if (r !== null) Fn = r, xn = n;
    else {
      if (n === null) throw Error(y(310));
      xn = n, n = { memoizedState: xn.memoizedState, baseState: xn.baseState, baseQueue: xn.baseQueue, queue: xn.queue, next: null }, Fn === null ? kt.memoizedState = Fn = n : Fn = Fn.next = n;
    }
    return Fn;
  }
  function hi(n, r) {
    return typeof r == "function" ? r(n) : r;
  }
  function Qi(n) {
    var r = pn(), o = r.queue;
    if (o === null) throw Error(y(311));
    o.lastRenderedReducer = n;
    var u = xn, d = u.baseQueue, h = o.pending;
    if (h !== null) {
      if (d !== null) {
        var b = d.next;
        d.next = h.next, h.next = b;
      }
      u.baseQueue = d = h, o.pending = null;
    }
    if (d !== null) {
      h = d.next, u = u.baseState;
      var w = b = null, O = null, B = h;
      do {
        var le = B.lane;
        if ((At & le) === le) O !== null && (O = O.next = { lane: 0, action: B.action, hasEagerState: B.hasEagerState, eagerState: B.eagerState, next: null }), u = B.hasEagerState ? B.eagerState : n(u, B.action);
        else {
          var ce = {
            lane: le,
            action: B.action,
            hasEagerState: B.hasEagerState,
            eagerState: B.eagerState,
            next: null
          };
          O === null ? (w = O = ce, b = u) : O = O.next = ce, kt.lanes |= le, Qa |= le;
        }
        B = B.next;
      } while (B !== null && B !== h);
      O === null ? b = u : O.next = w, Oa(u, r.memoizedState) || (Tn = !0), r.memoizedState = u, r.baseState = b, r.baseQueue = O, o.lastRenderedState = u;
    }
    if (n = o.interleaved, n !== null) {
      d = n;
      do
        h = d.lane, kt.lanes |= h, Qa |= h, d = d.next;
      while (d !== n);
    } else d === null && (o.lanes = 0);
    return [r.memoizedState, o.dispatch];
  }
  function jo(n) {
    var r = pn(), o = r.queue;
    if (o === null) throw Error(y(311));
    o.lastRenderedReducer = n;
    var u = o.dispatch, d = o.pending, h = r.memoizedState;
    if (d !== null) {
      o.pending = null;
      var b = d = d.next;
      do
        h = n(h, b.action), b = b.next;
      while (b !== d);
      Oa(h, r.memoizedState) || (Tn = !0), r.memoizedState = h, r.baseQueue === null && (r.baseState = h), o.lastRenderedState = h;
    }
    return [h, u];
  }
  function hc() {
  }
  function mc(n, r) {
    var o = kt, u = pn(), d = r(), h = !Oa(u.memoizedState, d);
    if (h && (u.memoizedState = d, Tn = !0), u = u.queue, Uu(Sc.bind(null, o, u, n), [n]), u.getSnapshot !== r || h || Fn !== null && Fn.memoizedState.tag & 1) {
      if (o.flags |= 2048, Ho(9, gc.bind(null, o, u, d, r), void 0, null), _n === null) throw Error(y(349));
      At & 30 || yc(o, r, d);
    }
    return d;
  }
  function yc(n, r, o) {
    n.flags |= 16384, n = { getSnapshot: r, value: o }, r = kt.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, kt.updateQueue = r, r.stores = [n]) : (o = r.stores, o === null ? r.stores = [n] : o.push(n));
  }
  function gc(n, r, o, u) {
    r.value = o, r.getSnapshot = u, bc(r) && Ec(n);
  }
  function Sc(n, r, o) {
    return o(function() {
      bc(r) && Ec(n);
    });
  }
  function bc(n) {
    var r = n.getSnapshot;
    n = n.value;
    try {
      var o = r();
      return !Oa(n, o);
    } catch {
      return !0;
    }
  }
  function Ec(n) {
    var r = qr(n, 1);
    r !== null && yr(r, n, 1, -1);
  }
  function Cc(n) {
    var r = sr();
    return typeof n == "function" && (n = n()), r.memoizedState = r.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: hi, lastRenderedState: n }, r.queue = n, n = n.dispatch = Bo.bind(null, kt, n), [r.memoizedState, n];
  }
  function Ho(n, r, o, u) {
    return n = { tag: n, create: r, destroy: o, deps: u, next: null }, r = kt.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, kt.updateQueue = r, r.lastEffect = n.next = n) : (o = r.lastEffect, o === null ? r.lastEffect = n.next = n : (u = o.next, o.next = n, n.next = u, r.lastEffect = n)), n;
  }
  function xc() {
    return pn().memoizedState;
  }
  function Ml(n, r, o, u) {
    var d = sr();
    kt.flags |= n, d.memoizedState = Ho(1 | r, o, void 0, u === void 0 ? null : u);
  }
  function _l(n, r, o, u) {
    var d = pn();
    u = u === void 0 ? null : u;
    var h = void 0;
    if (xn !== null) {
      var b = xn.memoizedState;
      if (h = b.destroy, u !== null && Qe(u, b.deps)) {
        d.memoizedState = Ho(r, o, h, u);
        return;
      }
    }
    kt.flags |= n, d.memoizedState = Ho(1 | r, o, h, u);
  }
  function Tc(n, r) {
    return Ml(8390656, 8, n, r);
  }
  function Uu(n, r) {
    return _l(2048, 8, n, r);
  }
  function Rc(n, r) {
    return _l(4, 2, n, r);
  }
  function Au(n, r) {
    return _l(4, 4, n, r);
  }
  function Vo(n, r) {
    if (typeof r == "function") return n = n(), r(n), function() {
      r(null);
    };
    if (r != null) return n = n(), r.current = n, function() {
      r.current = null;
    };
  }
  function wc(n, r, o) {
    return o = o != null ? o.concat([n]) : null, _l(4, 4, Vo.bind(null, r, n), o);
  }
  function Fu() {
  }
  function kc(n, r) {
    var o = pn();
    r = r === void 0 ? null : r;
    var u = o.memoizedState;
    return u !== null && r !== null && Qe(r, u[1]) ? u[0] : (o.memoizedState = [n, r], n);
  }
  function Oc(n, r) {
    var o = pn();
    r = r === void 0 ? null : r;
    var u = o.memoizedState;
    return u !== null && r !== null && Qe(r, u[1]) ? u[0] : (n = n(), o.memoizedState = [n, r], n);
  }
  function Dd(n, r, o) {
    return At & 21 ? (Oa(o, r) || (o = Ls(), kt.lanes |= o, Qa |= o, n.baseState = !0), r) : (n.baseState && (n.baseState = !1, Tn = !0), n.memoizedState = o);
  }
  function Pu(n, r) {
    var o = zt;
    zt = o !== 0 && 4 > o ? o : 4, n(!0);
    var u = wt.transition;
    wt.transition = {};
    try {
      n(!1), r();
    } finally {
      zt = o, wt.transition = u;
    }
  }
  function Nd() {
    return pn().memoizedState;
  }
  function ju(n, r, o) {
    var u = Ga(n);
    if (o = { lane: u, action: o, hasEagerState: !1, eagerState: null, next: null }, zr(n)) lh(r, o);
    else if (o = Rd(n, r, o, u), o !== null) {
      var d = kn();
      yr(o, n, u, d), Bt(o, r, u);
    }
  }
  function Bo(n, r, o) {
    var u = Ga(n), d = { lane: u, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (zr(n)) lh(r, d);
    else {
      var h = n.alternate;
      if (n.lanes === 0 && (h === null || h.lanes === 0) && (h = r.lastRenderedReducer, h !== null)) try {
        var b = r.lastRenderedState, w = h(b, o);
        if (d.hasEagerState = !0, d.eagerState = w, Oa(w, b)) {
          var O = r.interleaved;
          O === null ? (d.next = d, Td(r)) : (d.next = O.next, O.next = d), r.interleaved = d;
          return;
        }
      } catch {
      } finally {
      }
      o = Rd(n, r, d, u), o !== null && (d = kn(), yr(o, n, u, d), Bt(o, r, u));
    }
  }
  function zr(n) {
    var r = n.alternate;
    return n === kt || r !== null && r === kt;
  }
  function lh(n, r) {
    zu = vc = !0;
    var o = n.pending;
    o === null ? r.next = r : (r.next = o.next, o.next = r), n.pending = r;
  }
  function Bt(n, r, o) {
    if (o & 4194240) {
      var u = r.lanes;
      u &= n.pendingLanes, o |= u, r.lanes = o, zs(n, o);
    }
  }
  var $o = { readContext: fa, useCallback: xt, useContext: xt, useEffect: xt, useImperativeHandle: xt, useInsertionEffect: xt, useLayoutEffect: xt, useMemo: xt, useReducer: xt, useRef: xt, useState: xt, useDebugValue: xt, useDeferredValue: xt, useTransition: xt, useMutableSource: xt, useSyncExternalStore: xt, useId: xt, unstable_isNewReconciler: !1 }, Dc = { readContext: fa, useCallback: function(n, r) {
    return sr().memoizedState = [n, r === void 0 ? null : r], n;
  }, useContext: fa, useEffect: Tc, useImperativeHandle: function(n, r, o) {
    return o = o != null ? o.concat([n]) : null, Ml(
      4194308,
      4,
      Vo.bind(null, r, n),
      o
    );
  }, useLayoutEffect: function(n, r) {
    return Ml(4194308, 4, n, r);
  }, useInsertionEffect: function(n, r) {
    return Ml(4, 2, n, r);
  }, useMemo: function(n, r) {
    var o = sr();
    return r = r === void 0 ? null : r, n = n(), o.memoizedState = [n, r], n;
  }, useReducer: function(n, r, o) {
    var u = sr();
    return r = o !== void 0 ? o(r) : r, u.memoizedState = u.baseState = r, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: r }, u.queue = n, n = n.dispatch = ju.bind(null, kt, n), [u.memoizedState, n];
  }, useRef: function(n) {
    var r = sr();
    return n = { current: n }, r.memoizedState = n;
  }, useState: Cc, useDebugValue: Fu, useDeferredValue: function(n) {
    return sr().memoizedState = n;
  }, useTransition: function() {
    var n = Cc(!1), r = n[0];
    return n = Pu.bind(null, n[1]), sr().memoizedState = n, [r, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, r, o) {
    var u = kt, d = sr();
    if (Gt) {
      if (o === void 0) throw Error(y(407));
      o = o();
    } else {
      if (o = r(), _n === null) throw Error(y(349));
      At & 30 || yc(u, r, o);
    }
    d.memoizedState = o;
    var h = { value: o, getSnapshot: r };
    return d.queue = h, Tc(Sc.bind(
      null,
      u,
      h,
      n
    ), [n]), u.flags |= 2048, Ho(9, gc.bind(null, u, h, o, r), void 0, null), o;
  }, useId: function() {
    var n = sr(), r = _n.identifierPrefix;
    if (Gt) {
      var o = $a, u = Ba;
      o = (u & ~(1 << 32 - ra(u) - 1)).toString(32) + o, r = ":" + r + "R" + o, o = Po++, 0 < o && (r += "H" + o.toString(32)), r += ":";
    } else o = re++, r = ":" + r + "r" + o.toString(32) + ":";
    return n.memoizedState = r;
  }, unstable_isNewReconciler: !1 }, Hu = {
    readContext: fa,
    useCallback: kc,
    useContext: fa,
    useEffect: Uu,
    useImperativeHandle: wc,
    useInsertionEffect: Rc,
    useLayoutEffect: Au,
    useMemo: Oc,
    useReducer: Qi,
    useRef: xc,
    useState: function() {
      return Qi(hi);
    },
    useDebugValue: Fu,
    useDeferredValue: function(n) {
      var r = pn();
      return Dd(r, xn.memoizedState, n);
    },
    useTransition: function() {
      var n = Qi(hi)[0], r = pn().memoizedState;
      return [n, r];
    },
    useMutableSource: hc,
    useSyncExternalStore: mc,
    useId: Nd,
    unstable_isNewReconciler: !1
  }, Nc = { readContext: fa, useCallback: kc, useContext: fa, useEffect: Uu, useImperativeHandle: wc, useInsertionEffect: Rc, useLayoutEffect: Au, useMemo: Oc, useReducer: jo, useRef: xc, useState: function() {
    return jo(hi);
  }, useDebugValue: Fu, useDeferredValue: function(n) {
    var r = pn();
    return xn === null ? r.memoizedState = n : Dd(r, xn.memoizedState, n);
  }, useTransition: function() {
    var n = jo(hi)[0], r = pn().memoizedState;
    return [n, r];
  }, useMutableSource: hc, useSyncExternalStore: mc, useId: Nd, unstable_isNewReconciler: !1 };
  function Ma(n, r) {
    if (n && n.defaultProps) {
      r = pe({}, r), n = n.defaultProps;
      for (var o in n) r[o] === void 0 && (r[o] = n[o]);
      return r;
    }
    return r;
  }
  function Md(n, r, o, u) {
    r = n.memoizedState, o = o(u, r), o = o == null ? r : pe({}, r, o), n.memoizedState = o, n.lanes === 0 && (n.updateQueue.baseState = o);
  }
  var Mc = { isMounted: function(n) {
    return (n = n._reactInternals) ? Ra(n) === n : !1;
  }, enqueueSetState: function(n, r, o) {
    n = n._reactInternals;
    var u = kn(), d = Ga(n), h = vi(u, d);
    h.payload = r, o != null && (h.callback = o), r = Yi(n, h, d), r !== null && (yr(r, n, d, u), fc(r, n, d));
  }, enqueueReplaceState: function(n, r, o) {
    n = n._reactInternals;
    var u = kn(), d = Ga(n), h = vi(u, d);
    h.tag = 1, h.payload = r, o != null && (h.callback = o), r = Yi(n, h, d), r !== null && (yr(r, n, d, u), fc(r, n, d));
  }, enqueueForceUpdate: function(n, r) {
    n = n._reactInternals;
    var o = kn(), u = Ga(n), d = vi(o, u);
    d.tag = 2, r != null && (d.callback = r), r = Yi(n, d, u), r !== null && (yr(r, n, u, o), fc(r, n, u));
  } };
  function uh(n, r, o, u, d, h, b) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(u, h, b) : r.prototype && r.prototype.isPureReactComponent ? !Su(o, u) || !Su(d, h) : !0;
  }
  function _c(n, r, o) {
    var u = !1, d = ur, h = r.contextType;
    return typeof h == "object" && h !== null ? h = fa(h) : (d = En(r) ? Dr : sn.current, u = r.contextTypes, h = (u = u != null) ? Nr(n, d) : ur), r = new r(o, h), n.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = Mc, n.stateNode = r, r._reactInternals = n, u && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = d, n.__reactInternalMemoizedMaskedChildContext = h), r;
  }
  function sh(n, r, o, u) {
    n = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(o, u), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(o, u), r.state !== n && Mc.enqueueReplaceState(r, r.state, null);
  }
  function Vu(n, r, o, u) {
    var d = n.stateNode;
    d.props = o, d.state = n.memoizedState, d.refs = {}, wd(n);
    var h = r.contextType;
    typeof h == "object" && h !== null ? d.context = fa(h) : (h = En(r) ? Dr : sn.current, d.context = Nr(n, h)), d.state = n.memoizedState, h = r.getDerivedStateFromProps, typeof h == "function" && (Md(n, r, h, o), d.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (r = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), r !== d.state && Mc.enqueueReplaceState(d, d.state, null), Du(n, o, d, u), d.state = n.memoizedState), typeof d.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Io(n, r) {
    try {
      var o = "", u = r;
      do
        o += jt(u), u = u.return;
      while (u);
      var d = o;
    } catch (h) {
      d = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: n, source: r, stack: d, digest: null };
  }
  function _d(n, r, o) {
    return { value: n, source: null, stack: o ?? null, digest: r ?? null };
  }
  function Ld(n, r) {
    try {
      console.error(r.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var Lc = typeof WeakMap == "function" ? WeakMap : Map;
  function ch(n, r, o) {
    o = vi(-1, o), o.tag = 3, o.payload = { element: null };
    var u = r.value;
    return o.callback = function() {
      Pl || (Pl = !0, qo = u), Ld(n, r);
    }, o;
  }
  function zd(n, r, o) {
    o = vi(-1, o), o.tag = 3;
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var d = r.value;
      o.payload = function() {
        return u(d);
      }, o.callback = function() {
        Ld(n, r);
      };
    }
    var h = n.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (o.callback = function() {
      Ld(n, r), typeof u != "function" && (Xi === null ? Xi = /* @__PURE__ */ new Set([this]) : Xi.add(this));
      var b = r.stack;
      this.componentDidCatch(r.value, { componentStack: b !== null ? b : "" });
    }), o;
  }
  function Ud(n, r, o) {
    var u = n.pingCache;
    if (u === null) {
      u = n.pingCache = new Lc();
      var d = /* @__PURE__ */ new Set();
      u.set(r, d);
    } else d = u.get(r), d === void 0 && (d = /* @__PURE__ */ new Set(), u.set(r, d));
    d.has(o) || (d.add(o), n = mg.bind(null, n, r, o), r.then(n, n));
  }
  function fh(n) {
    do {
      var r;
      if ((r = n.tag === 13) && (r = n.memoizedState, r = r !== null ? r.dehydrated !== null : !0), r) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function Gi(n, r, o, u, d) {
    return n.mode & 1 ? (n.flags |= 65536, n.lanes = d, n) : (n === r ? n.flags |= 65536 : (n.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (r = vi(-1, 1), r.tag = 2, Yi(o, r, 1))), o.lanes |= 1), n);
  }
  var Bu = I.ReactCurrentOwner, Tn = !1;
  function Yn(n, r, o, u) {
    r.child = n === null ? Re(r, null, o, u) : dn(r, n.child, o, u);
  }
  function Ur(n, r, o, u, d) {
    o = o.render;
    var h = r.ref;
    return en(r, d), u = qi(n, r, o, u, h, d), o = Na(), n !== null && !Tn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~d, pa(n, r, d)) : (Gt && o && lc(r), r.flags |= 1, Yn(n, r, u, d), r.child);
  }
  function Wo(n, r, o, u, d) {
    if (n === null) {
      var h = o.type;
      return typeof h == "function" && !Gd(h) && h.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (r.tag = 15, r.type = h, lt(n, r, h, u, d)) : (n = as(o.type, null, u, r, r.mode, d), n.ref = r.ref, n.return = r, r.child = n);
    }
    if (h = n.child, !(n.lanes & d)) {
      var b = h.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Su, o(b, u) && n.ref === r.ref) return pa(n, r, d);
    }
    return r.flags |= 1, n = Ji(h, u), n.ref = r.ref, n.return = r, r.child = n;
  }
  function lt(n, r, o, u, d) {
    if (n !== null) {
      var h = n.memoizedProps;
      if (Su(h, u) && n.ref === r.ref) if (Tn = !1, r.pendingProps = u = h, (n.lanes & d) !== 0) n.flags & 131072 && (Tn = !0);
      else return r.lanes = n.lanes, pa(n, r, d);
    }
    return dh(n, r, o, u, d);
  }
  function $u(n, r, o) {
    var u = r.pendingProps, d = u.children, h = n !== null ? n.memoizedState : null;
    if (u.mode === "hidden") if (!(r.mode & 1)) r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ve(Ul, Gr), Gr |= o;
    else {
      if (!(o & 1073741824)) return n = h !== null ? h.baseLanes | o : o, r.lanes = r.childLanes = 1073741824, r.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, r.updateQueue = null, Ve(Ul, Gr), Gr |= n, null;
      r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, u = h !== null ? h.baseLanes : o, Ve(Ul, Gr), Gr |= u;
    }
    else h !== null ? (u = h.baseLanes | o, r.memoizedState = null) : u = o, Ve(Ul, Gr), Gr |= u;
    return Yn(n, r, d, o), r.child;
  }
  function Ad(n, r) {
    var o = r.ref;
    (n === null && o !== null || n !== null && n.ref !== o) && (r.flags |= 512, r.flags |= 2097152);
  }
  function dh(n, r, o, u, d) {
    var h = En(o) ? Dr : sn.current;
    return h = Nr(r, h), en(r, d), o = qi(n, r, o, u, h, d), u = Na(), n !== null && !Tn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~d, pa(n, r, d)) : (Gt && u && lc(r), r.flags |= 1, Yn(n, r, o, d), r.child);
  }
  function ph(n, r, o, u, d) {
    if (En(o)) {
      var h = !0;
      An(r);
    } else h = !1;
    if (en(r, d), r.stateNode === null) da(n, r), _c(r, o, u), Vu(r, o, u, d), u = !0;
    else if (n === null) {
      var b = r.stateNode, w = r.memoizedProps;
      b.props = w;
      var O = b.context, B = o.contextType;
      typeof B == "object" && B !== null ? B = fa(B) : (B = En(o) ? Dr : sn.current, B = Nr(r, B));
      var le = o.getDerivedStateFromProps, ce = typeof le == "function" || typeof b.getSnapshotBeforeUpdate == "function";
      ce || typeof b.UNSAFE_componentWillReceiveProps != "function" && typeof b.componentWillReceiveProps != "function" || (w !== u || O !== B) && sh(r, b, u, B), Qr = !1;
      var ae = r.memoizedState;
      b.state = ae, Du(r, u, b, d), O = r.memoizedState, w !== u || ae !== O || Nn.current || Qr ? (typeof le == "function" && (Md(r, o, le, u), O = r.memoizedState), (w = Qr || uh(r, o, w, u, ae, O, B)) ? (ce || typeof b.UNSAFE_componentWillMount != "function" && typeof b.componentWillMount != "function" || (typeof b.componentWillMount == "function" && b.componentWillMount(), typeof b.UNSAFE_componentWillMount == "function" && b.UNSAFE_componentWillMount()), typeof b.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof b.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = u, r.memoizedState = O), b.props = u, b.state = O, b.context = B, u = w) : (typeof b.componentDidMount == "function" && (r.flags |= 4194308), u = !1);
    } else {
      b = r.stateNode, ah(n, r), w = r.memoizedProps, B = r.type === r.elementType ? w : Ma(r.type, w), b.props = B, ce = r.pendingProps, ae = b.context, O = o.contextType, typeof O == "object" && O !== null ? O = fa(O) : (O = En(o) ? Dr : sn.current, O = Nr(r, O));
      var De = o.getDerivedStateFromProps;
      (le = typeof De == "function" || typeof b.getSnapshotBeforeUpdate == "function") || typeof b.UNSAFE_componentWillReceiveProps != "function" && typeof b.componentWillReceiveProps != "function" || (w !== ce || ae !== O) && sh(r, b, u, O), Qr = !1, ae = r.memoizedState, b.state = ae, Du(r, u, b, d);
      var Ae = r.memoizedState;
      w !== ce || ae !== Ae || Nn.current || Qr ? (typeof De == "function" && (Md(r, o, De, u), Ae = r.memoizedState), (B = Qr || uh(r, o, B, u, ae, Ae, O) || !1) ? (le || typeof b.UNSAFE_componentWillUpdate != "function" && typeof b.componentWillUpdate != "function" || (typeof b.componentWillUpdate == "function" && b.componentWillUpdate(u, Ae, O), typeof b.UNSAFE_componentWillUpdate == "function" && b.UNSAFE_componentWillUpdate(u, Ae, O)), typeof b.componentDidUpdate == "function" && (r.flags |= 4), typeof b.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof b.componentDidUpdate != "function" || w === n.memoizedProps && ae === n.memoizedState || (r.flags |= 4), typeof b.getSnapshotBeforeUpdate != "function" || w === n.memoizedProps && ae === n.memoizedState || (r.flags |= 1024), r.memoizedProps = u, r.memoizedState = Ae), b.props = u, b.state = Ae, b.context = O, u = B) : (typeof b.componentDidUpdate != "function" || w === n.memoizedProps && ae === n.memoizedState || (r.flags |= 4), typeof b.getSnapshotBeforeUpdate != "function" || w === n.memoizedProps && ae === n.memoizedState || (r.flags |= 1024), u = !1);
    }
    return Iu(n, r, o, u, h, d);
  }
  function Iu(n, r, o, u, d, h) {
    Ad(n, r);
    var b = (r.flags & 128) !== 0;
    if (!u && !b) return d && ic(r, o, !1), pa(n, r, h);
    u = r.stateNode, Bu.current = r;
    var w = b && typeof o.getDerivedStateFromError != "function" ? null : u.render();
    return r.flags |= 1, n !== null && b ? (r.child = dn(r, n.child, null, h), r.child = dn(r, null, w, h)) : Yn(n, r, w, h), r.memoizedState = u.state, d && ic(r, o, !0), r.child;
  }
  function Ll(n) {
    var r = n.stateNode;
    r.pendingContext ? eh(n, r.pendingContext, r.pendingContext !== r.context) : r.context && eh(n, r.context, !1), Od(n, r.containerInfo);
  }
  function vh(n, r, o, u, d) {
    return Wi(), pi(d), r.flags |= 256, Yn(n, r, o, u), r.child;
  }
  var zc = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Fd(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function Uc(n, r, o) {
    var u = r.pendingProps, d = tn.current, h = !1, b = (r.flags & 128) !== 0, w;
    if ((w = b) || (w = n !== null && n.memoizedState === null ? !1 : (d & 2) !== 0), w ? (h = !0, r.flags &= -129) : (n === null || n.memoizedState !== null) && (d |= 1), Ve(tn, d & 1), n === null)
      return Sd(r), n = r.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? (r.mode & 1 ? n.data === "$!" ? r.lanes = 8 : r.lanes = 1073741824 : r.lanes = 1, null) : (b = u.children, n = u.fallback, h ? (u = r.mode, h = r.child, b = { mode: "hidden", children: b }, !(u & 1) && h !== null ? (h.childLanes = 0, h.pendingProps = b) : h = eo(b, u, 0, null), n = Si(n, u, o, null), h.return = r, n.return = r, h.sibling = n, r.child = h, r.child.memoizedState = Fd(o), r.memoizedState = zc, n) : Pd(r, b));
    if (d = n.memoizedState, d !== null && (w = d.dehydrated, w !== null)) return hh(n, r, b, u, w, d, o);
    if (h) {
      h = u.fallback, b = r.mode, d = n.child, w = d.sibling;
      var O = { mode: "hidden", children: u.children };
      return !(b & 1) && r.child !== d ? (u = r.child, u.childLanes = 0, u.pendingProps = O, r.deletions = null) : (u = Ji(d, O), u.subtreeFlags = d.subtreeFlags & 14680064), w !== null ? h = Ji(w, h) : (h = Si(h, b, o, null), h.flags |= 2), h.return = r, u.return = r, u.sibling = h, r.child = u, u = h, h = r.child, b = n.child.memoizedState, b = b === null ? Fd(o) : { baseLanes: b.baseLanes | o, cachePool: null, transitions: b.transitions }, h.memoizedState = b, h.childLanes = n.childLanes & ~o, r.memoizedState = zc, u;
    }
    return h = n.child, n = h.sibling, u = Ji(h, { mode: "visible", children: u.children }), !(r.mode & 1) && (u.lanes = o), u.return = r, u.sibling = null, n !== null && (o = r.deletions, o === null ? (r.deletions = [n], r.flags |= 16) : o.push(n)), r.child = u, r.memoizedState = null, u;
  }
  function Pd(n, r) {
    return r = eo({ mode: "visible", children: r }, n.mode, 0, null), r.return = n, n.child = r;
  }
  function Wu(n, r, o, u) {
    return u !== null && pi(u), dn(r, n.child, null, o), n = Pd(r, r.pendingProps.children), n.flags |= 2, r.memoizedState = null, n;
  }
  function hh(n, r, o, u, d, h, b) {
    if (o)
      return r.flags & 256 ? (r.flags &= -257, u = _d(Error(y(422))), Wu(n, r, b, u)) : r.memoizedState !== null ? (r.child = n.child, r.flags |= 128, null) : (h = u.fallback, d = r.mode, u = eo({ mode: "visible", children: u.children }, d, 0, null), h = Si(h, d, b, null), h.flags |= 2, u.return = r, h.return = r, u.sibling = h, r.child = u, r.mode & 1 && dn(r, n.child, null, b), r.child.memoizedState = Fd(b), r.memoizedState = zc, h);
    if (!(r.mode & 1)) return Wu(n, r, b, null);
    if (d.data === "$!") {
      if (u = d.nextSibling && d.nextSibling.dataset, u) var w = u.dgst;
      return u = w, h = Error(y(419)), u = _d(h, u, void 0), Wu(n, r, b, u);
    }
    if (w = (b & n.childLanes) !== 0, Tn || w) {
      if (u = _n, u !== null) {
        switch (b & -b) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        d = d & (u.suspendedLanes | b) ? 0 : d, d !== 0 && d !== h.retryLane && (h.retryLane = d, qr(n, d), yr(u, n, d, -1));
      }
      return Qd(), u = _d(Error(y(421))), Wu(n, r, b, u);
    }
    return d.data === "$?" ? (r.flags |= 128, r.child = n.child, r = yg.bind(null, n), d._reactRetry = r, null) : (n = h.treeContext, _r = Pa(d.nextSibling), Mr = r, Gt = !0, ca = null, n !== null && (Cn[sa++] = Ba, Cn[sa++] = $a, Cn[sa++] = Wr, Ba = n.id, $a = n.overflow, Wr = r), r = Pd(r, u.children), r.flags |= 4096, r);
  }
  function jd(n, r, o) {
    n.lanes |= r;
    var u = n.alternate;
    u !== null && (u.lanes |= r), xd(n.return, r, o);
  }
  function vr(n, r, o, u, d) {
    var h = n.memoizedState;
    h === null ? n.memoizedState = { isBackwards: r, rendering: null, renderingStartTime: 0, last: u, tail: o, tailMode: d } : (h.isBackwards = r, h.rendering = null, h.renderingStartTime = 0, h.last = u, h.tail = o, h.tailMode = d);
  }
  function Wa(n, r, o) {
    var u = r.pendingProps, d = u.revealOrder, h = u.tail;
    if (Yn(n, r, u.children, o), u = tn.current, u & 2) u = u & 1 | 2, r.flags |= 128;
    else {
      if (n !== null && n.flags & 128) e: for (n = r.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && jd(n, o, r);
        else if (n.tag === 19) jd(n, o, r);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === r) break e;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === r) break e;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      u &= 1;
    }
    if (Ve(tn, u), !(r.mode & 1)) r.memoizedState = null;
    else switch (d) {
      case "forwards":
        for (o = r.child, d = null; o !== null; ) n = o.alternate, n !== null && pc(n) === null && (d = o), o = o.sibling;
        o = d, o === null ? (d = r.child, r.child = null) : (d = o.sibling, o.sibling = null), vr(r, !1, d, o, h);
        break;
      case "backwards":
        for (o = null, d = r.child, r.child = null; d !== null; ) {
          if (n = d.alternate, n !== null && pc(n) === null) {
            r.child = d;
            break;
          }
          n = d.sibling, d.sibling = o, o = d, d = n;
        }
        vr(r, !0, o, null, h);
        break;
      case "together":
        vr(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function da(n, r) {
    !(r.mode & 1) && n !== null && (n.alternate = null, r.alternate = null, r.flags |= 2);
  }
  function pa(n, r, o) {
    if (n !== null && (r.dependencies = n.dependencies), Qa |= r.lanes, !(o & r.childLanes)) return null;
    if (n !== null && r.child !== n.child) throw Error(y(153));
    if (r.child !== null) {
      for (n = r.child, o = Ji(n, n.pendingProps), r.child = o, o.return = r; n.sibling !== null; ) n = n.sibling, o = o.sibling = Ji(n, n.pendingProps), o.return = r;
      o.sibling = null;
    }
    return r.child;
  }
  function Yu(n, r, o) {
    switch (r.tag) {
      case 3:
        Ll(r), Wi();
        break;
      case 5:
        oh(r);
        break;
      case 1:
        En(r.type) && An(r);
        break;
      case 4:
        Od(r, r.stateNode.containerInfo);
        break;
      case 10:
        var u = r.type._context, d = r.memoizedProps.value;
        Ve(Yr, u._currentValue), u._currentValue = d;
        break;
      case 13:
        if (u = r.memoizedState, u !== null)
          return u.dehydrated !== null ? (Ve(tn, tn.current & 1), r.flags |= 128, null) : o & r.child.childLanes ? Uc(n, r, o) : (Ve(tn, tn.current & 1), n = pa(n, r, o), n !== null ? n.sibling : null);
        Ve(tn, tn.current & 1);
        break;
      case 19:
        if (u = (o & r.childLanes) !== 0, n.flags & 128) {
          if (u) return Wa(n, r, o);
          r.flags |= 128;
        }
        if (d = r.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), Ve(tn, tn.current), u) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, $u(n, r, o);
    }
    return pa(n, r, o);
  }
  var va, Rn, mh, yh;
  va = function(n, r) {
    for (var o = r.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) n.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === r) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === r) return;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
  }, Rn = function() {
  }, mh = function(n, r, o, u) {
    var d = n.memoizedProps;
    if (d !== u) {
      n = r.stateNode, Ao(Ia.current);
      var h = null;
      switch (o) {
        case "input":
          d = nt(n, d), u = nt(n, u), h = [];
          break;
        case "select":
          d = pe({}, d, { value: void 0 }), u = pe({}, u, { value: void 0 }), h = [];
          break;
        case "textarea":
          d = Xt(n, d), u = Xt(n, u), h = [];
          break;
        default:
          typeof d.onClick != "function" && typeof u.onClick == "function" && (n.onclick = ji);
      }
      ft(o, u);
      var b;
      o = null;
      for (B in d) if (!u.hasOwnProperty(B) && d.hasOwnProperty(B) && d[B] != null) if (B === "style") {
        var w = d[B];
        for (b in w) w.hasOwnProperty(b) && (o || (o = {}), o[b] = "");
      } else B !== "dangerouslySetInnerHTML" && B !== "children" && B !== "suppressContentEditableWarning" && B !== "suppressHydrationWarning" && B !== "autoFocus" && (R.hasOwnProperty(B) ? h || (h = []) : (h = h || []).push(B, null));
      for (B in u) {
        var O = u[B];
        if (w = d != null ? d[B] : void 0, u.hasOwnProperty(B) && O !== w && (O != null || w != null)) if (B === "style") if (w) {
          for (b in w) !w.hasOwnProperty(b) || O && O.hasOwnProperty(b) || (o || (o = {}), o[b] = "");
          for (b in O) O.hasOwnProperty(b) && w[b] !== O[b] && (o || (o = {}), o[b] = O[b]);
        } else o || (h || (h = []), h.push(
          B,
          o
        )), o = O;
        else B === "dangerouslySetInnerHTML" ? (O = O ? O.__html : void 0, w = w ? w.__html : void 0, O != null && w !== O && (h = h || []).push(B, O)) : B === "children" ? typeof O != "string" && typeof O != "number" || (h = h || []).push(B, "" + O) : B !== "suppressContentEditableWarning" && B !== "suppressHydrationWarning" && (R.hasOwnProperty(B) ? (O != null && B === "onScroll" && _t("scroll", n), h || w === O || (h = [])) : (h = h || []).push(B, O));
      }
      o && (h = h || []).push("style", o);
      var B = h;
      (r.updateQueue = B) && (r.flags |= 4);
    }
  }, yh = function(n, r, o, u) {
    o !== u && (r.flags |= 4);
  };
  function qu(n, r) {
    if (!Gt) switch (n.tailMode) {
      case "hidden":
        r = n.tail;
        for (var o = null; r !== null; ) r.alternate !== null && (o = r), r = r.sibling;
        o === null ? n.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = n.tail;
        for (var u = null; o !== null; ) o.alternate !== null && (u = o), o = o.sibling;
        u === null ? r || n.tail === null ? n.tail = null : n.tail.sibling = null : u.sibling = null;
    }
  }
  function Pn(n) {
    var r = n.alternate !== null && n.alternate.child === n.child, o = 0, u = 0;
    if (r) for (var d = n.child; d !== null; ) o |= d.lanes | d.childLanes, u |= d.subtreeFlags & 14680064, u |= d.flags & 14680064, d.return = n, d = d.sibling;
    else for (d = n.child; d !== null; ) o |= d.lanes | d.childLanes, u |= d.subtreeFlags, u |= d.flags, d.return = n, d = d.sibling;
    return n.subtreeFlags |= u, n.childLanes = o, r;
  }
  function gh(n, r, o) {
    var u = r.pendingProps;
    switch (uc(r), r.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Pn(r), null;
      case 1:
        return En(r.type) && Ol(), Pn(r), null;
      case 3:
        return u = r.stateNode, Fo(), Wt(Nn), Wt(sn), Ie(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (n === null || n.child === null) && (sc(r) ? r.flags |= 4 : n === null || n.memoizedState.isDehydrated && !(r.flags & 256) || (r.flags |= 1024, ca !== null && (Qo(ca), ca = null))), Rn(n, r), Pn(r), null;
      case 5:
        dc(r);
        var d = Ao(_u.current);
        if (o = r.type, n !== null && r.stateNode != null) mh(n, r, o, u, d), n.ref !== r.ref && (r.flags |= 512, r.flags |= 2097152);
        else {
          if (!u) {
            if (r.stateNode === null) throw Error(y(166));
            return Pn(r), null;
          }
          if (n = Ao(Ia.current), sc(r)) {
            u = r.stateNode, o = r.type;
            var h = r.memoizedProps;
            switch (u[ja] = r, u[Ru] = h, n = (r.mode & 1) !== 0, o) {
              case "dialog":
                _t("cancel", u), _t("close", u);
                break;
              case "iframe":
              case "object":
              case "embed":
                _t("load", u);
                break;
              case "video":
              case "audio":
                for (d = 0; d < Cu.length; d++) _t(Cu[d], u);
                break;
              case "source":
                _t("error", u);
                break;
              case "img":
              case "image":
              case "link":
                _t(
                  "error",
                  u
                ), _t("load", u);
                break;
              case "details":
                _t("toggle", u);
                break;
              case "input":
                dt(u, h), _t("invalid", u);
                break;
              case "select":
                u._wrapperState = { wasMultiple: !!h.multiple }, _t("invalid", u);
                break;
              case "textarea":
                Qt(u, h), _t("invalid", u);
            }
            ft(o, h), d = null;
            for (var b in h) if (h.hasOwnProperty(b)) {
              var w = h[b];
              b === "children" ? typeof w == "string" ? u.textContent !== w && (h.suppressHydrationWarning !== !0 && tc(u.textContent, w, n), d = ["children", w]) : typeof w == "number" && u.textContent !== "" + w && (h.suppressHydrationWarning !== !0 && tc(
                u.textContent,
                w,
                n
              ), d = ["children", "" + w]) : R.hasOwnProperty(b) && w != null && b === "onScroll" && _t("scroll", u);
            }
            switch (o) {
              case "input":
                Ze(u), ar(u, h, !0);
                break;
              case "textarea":
                Ze(u), Sn(u);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (u.onclick = ji);
            }
            u = d, r.updateQueue = u, u !== null && (r.flags |= 4);
          } else {
            b = d.nodeType === 9 ? d : d.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = or(o)), n === "http://www.w3.org/1999/xhtml" ? o === "script" ? (n = b.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof u.is == "string" ? n = b.createElement(o, { is: u.is }) : (n = b.createElement(o), o === "select" && (b = n, u.multiple ? b.multiple = !0 : u.size && (b.size = u.size))) : n = b.createElementNS(n, o), n[ja] = r, n[Ru] = u, va(n, r, !1, !1), r.stateNode = n;
            e: {
              switch (b = fn(o, u), o) {
                case "dialog":
                  _t("cancel", n), _t("close", n), d = u;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _t("load", n), d = u;
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < Cu.length; d++) _t(Cu[d], n);
                  d = u;
                  break;
                case "source":
                  _t("error", n), d = u;
                  break;
                case "img":
                case "image":
                case "link":
                  _t(
                    "error",
                    n
                  ), _t("load", n), d = u;
                  break;
                case "details":
                  _t("toggle", n), d = u;
                  break;
                case "input":
                  dt(n, u), d = nt(n, u), _t("invalid", n);
                  break;
                case "option":
                  d = u;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!u.multiple }, d = pe({}, u, { value: void 0 }), _t("invalid", n);
                  break;
                case "textarea":
                  Qt(n, u), d = Xt(n, u), _t("invalid", n);
                  break;
                default:
                  d = u;
              }
              ft(o, d), w = d;
              for (h in w) if (w.hasOwnProperty(h)) {
                var O = w[h];
                h === "style" ? Te(n, O) : h === "dangerouslySetInnerHTML" ? (O = O ? O.__html : void 0, O != null && xa(n, O)) : h === "children" ? typeof O == "string" ? (o !== "textarea" || O !== "") && ge(n, O) : typeof O == "number" && ge(n, "" + O) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (R.hasOwnProperty(h) ? O != null && h === "onScroll" && _t("scroll", n) : O != null && j(n, h, O, b));
              }
              switch (o) {
                case "input":
                  Ze(n), ar(n, u, !1);
                  break;
                case "textarea":
                  Ze(n), Sn(n);
                  break;
                case "option":
                  u.value != null && n.setAttribute("value", "" + $t(u.value));
                  break;
                case "select":
                  n.multiple = !!u.multiple, h = u.value, h != null ? Ct(n, !!u.multiple, h, !1) : u.defaultValue != null && Ct(
                    n,
                    !!u.multiple,
                    u.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof d.onClick == "function" && (n.onclick = ji);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = !0;
                  break e;
                default:
                  u = !1;
              }
            }
            u && (r.flags |= 4);
          }
          r.ref !== null && (r.flags |= 512, r.flags |= 2097152);
        }
        return Pn(r), null;
      case 6:
        if (n && r.stateNode != null) yh(n, r, n.memoizedProps, u);
        else {
          if (typeof u != "string" && r.stateNode === null) throw Error(y(166));
          if (o = Ao(_u.current), Ao(Ia.current), sc(r)) {
            if (u = r.stateNode, o = r.memoizedProps, u[ja] = r, (h = u.nodeValue !== o) && (n = Mr, n !== null)) switch (n.tag) {
              case 3:
                tc(u.nodeValue, o, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && tc(u.nodeValue, o, (n.mode & 1) !== 0);
            }
            h && (r.flags |= 4);
          } else u = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(u), u[ja] = r, r.stateNode = u;
        }
        return Pn(r), null;
      case 13:
        if (Wt(tn), u = r.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (Gt && _r !== null && r.mode & 1 && !(r.flags & 128)) Ou(), Wi(), r.flags |= 98560, h = !1;
          else if (h = sc(r), u !== null && u.dehydrated !== null) {
            if (n === null) {
              if (!h) throw Error(y(318));
              if (h = r.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(y(317));
              h[ja] = r;
            } else Wi(), !(r.flags & 128) && (r.memoizedState = null), r.flags |= 4;
            Pn(r), h = !1;
          } else ca !== null && (Qo(ca), ca = null), h = !0;
          if (!h) return r.flags & 65536 ? r : null;
        }
        return r.flags & 128 ? (r.lanes = o, r) : (u = u !== null, u !== (n !== null && n.memoizedState !== null) && u && (r.child.flags |= 8192, r.mode & 1 && (n === null || tn.current & 1 ? hn === 0 && (hn = 3) : Qd())), r.updateQueue !== null && (r.flags |= 4), Pn(r), null);
      case 4:
        return Fo(), Rn(n, r), n === null && xl(r.stateNode.containerInfo), Pn(r), null;
      case 10:
        return Cd(r.type._context), Pn(r), null;
      case 17:
        return En(r.type) && Ol(), Pn(r), null;
      case 19:
        if (Wt(tn), h = r.memoizedState, h === null) return Pn(r), null;
        if (u = (r.flags & 128) !== 0, b = h.rendering, b === null) if (u) qu(h, !1);
        else {
          if (hn !== 0 || n !== null && n.flags & 128) for (n = r.child; n !== null; ) {
            if (b = pc(n), b !== null) {
              for (r.flags |= 128, qu(h, !1), u = b.updateQueue, u !== null && (r.updateQueue = u, r.flags |= 4), r.subtreeFlags = 0, u = o, o = r.child; o !== null; ) h = o, n = u, h.flags &= 14680066, b = h.alternate, b === null ? (h.childLanes = 0, h.lanes = n, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = b.childLanes, h.lanes = b.lanes, h.child = b.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = b.memoizedProps, h.memoizedState = b.memoizedState, h.updateQueue = b.updateQueue, h.type = b.type, n = b.dependencies, h.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), o = o.sibling;
              return Ve(tn, tn.current & 1 | 2), r.child;
            }
            n = n.sibling;
          }
          h.tail !== null && Vt() > Fl && (r.flags |= 128, u = !0, qu(h, !1), r.lanes = 4194304);
        }
        else {
          if (!u) if (n = pc(b), n !== null) {
            if (r.flags |= 128, u = !0, o = n.updateQueue, o !== null && (r.updateQueue = o, r.flags |= 4), qu(h, !0), h.tail === null && h.tailMode === "hidden" && !b.alternate && !Gt) return Pn(r), null;
          } else 2 * Vt() - h.renderingStartTime > Fl && o !== 1073741824 && (r.flags |= 128, u = !0, qu(h, !1), r.lanes = 4194304);
          h.isBackwards ? (b.sibling = r.child, r.child = b) : (o = h.last, o !== null ? o.sibling = b : r.child = b, h.last = b);
        }
        return h.tail !== null ? (r = h.tail, h.rendering = r, h.tail = r.sibling, h.renderingStartTime = Vt(), r.sibling = null, o = tn.current, Ve(tn, u ? o & 1 | 2 : o & 1), r) : (Pn(r), null);
      case 22:
      case 23:
        return qd(), u = r.memoizedState !== null, n !== null && n.memoizedState !== null !== u && (r.flags |= 8192), u && r.mode & 1 ? Gr & 1073741824 && (Pn(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : Pn(r), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(y(156, r.tag));
  }
  function Ac(n, r) {
    switch (uc(r), r.tag) {
      case 1:
        return En(r.type) && Ol(), n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 3:
        return Fo(), Wt(Nn), Wt(sn), Ie(), n = r.flags, n & 65536 && !(n & 128) ? (r.flags = n & -65537 | 128, r) : null;
      case 5:
        return dc(r), null;
      case 13:
        if (Wt(tn), n = r.memoizedState, n !== null && n.dehydrated !== null) {
          if (r.alternate === null) throw Error(y(340));
          Wi();
        }
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 19:
        return Wt(tn), null;
      case 4:
        return Fo(), null;
      case 10:
        return Cd(r.type._context), null;
      case 22:
      case 23:
        return qd(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Qu = !1, cr = !1, cg = typeof WeakSet == "function" ? WeakSet : Set, _e = null;
  function zl(n, r) {
    var o = n.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (u) {
      Kt(n, r, u);
    }
    else o.current = null;
  }
  function Fc(n, r, o) {
    try {
      o();
    } catch (u) {
      Kt(n, r, u);
    }
  }
  var Sh = !1;
  function bh(n, r) {
    if (Tu = xo, n = bu(), qs(n)) {
      if ("selectionStart" in n) var o = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        o = (o = n.ownerDocument) && o.defaultView || window;
        var u = o.getSelection && o.getSelection();
        if (u && u.rangeCount !== 0) {
          o = u.anchorNode;
          var d = u.anchorOffset, h = u.focusNode;
          u = u.focusOffset;
          try {
            o.nodeType, h.nodeType;
          } catch {
            o = null;
            break e;
          }
          var b = 0, w = -1, O = -1, B = 0, le = 0, ce = n, ae = null;
          t: for (; ; ) {
            for (var De; ce !== o || d !== 0 && ce.nodeType !== 3 || (w = b + d), ce !== h || u !== 0 && ce.nodeType !== 3 || (O = b + u), ce.nodeType === 3 && (b += ce.nodeValue.length), (De = ce.firstChild) !== null; )
              ae = ce, ce = De;
            for (; ; ) {
              if (ce === n) break t;
              if (ae === o && ++B === d && (w = b), ae === h && ++le === u && (O = b), (De = ce.nextSibling) !== null) break;
              ce = ae, ae = ce.parentNode;
            }
            ce = De;
          }
          o = w === -1 || O === -1 ? null : { start: w, end: O };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (No = { focusedElem: n, selectionRange: o }, xo = !1, _e = r; _e !== null; ) if (r = _e, n = r.child, (r.subtreeFlags & 1028) !== 0 && n !== null) n.return = r, _e = n;
    else for (; _e !== null; ) {
      r = _e;
      try {
        var Ae = r.alternate;
        if (r.flags & 1024) switch (r.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ae !== null) {
              var je = Ae.memoizedProps, mn = Ae.memoizedState, U = r.stateNode, M = U.getSnapshotBeforeUpdate(r.elementType === r.type ? je : Ma(r.type, je), mn);
              U.__reactInternalSnapshotBeforeUpdate = M;
            }
            break;
          case 3:
            var H = r.stateNode.containerInfo;
            H.nodeType === 1 ? H.textContent = "" : H.nodeType === 9 && H.documentElement && H.removeChild(H.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(y(163));
        }
      } catch (ue) {
        Kt(r, r.return, ue);
      }
      if (n = r.sibling, n !== null) {
        n.return = r.return, _e = n;
        break;
      }
      _e = r.return;
    }
    return Ae = Sh, Sh = !1, Ae;
  }
  function Gu(n, r, o) {
    var u = r.updateQueue;
    if (u = u !== null ? u.lastEffect : null, u !== null) {
      var d = u = u.next;
      do {
        if ((d.tag & n) === n) {
          var h = d.destroy;
          d.destroy = void 0, h !== void 0 && Fc(r, o, h);
        }
        d = d.next;
      } while (d !== u);
    }
  }
  function Ku(n, r) {
    if (r = r.updateQueue, r = r !== null ? r.lastEffect : null, r !== null) {
      var o = r = r.next;
      do {
        if ((o.tag & n) === n) {
          var u = o.create;
          o.destroy = u();
        }
        o = o.next;
      } while (o !== r);
    }
  }
  function Hd(n) {
    var r = n.ref;
    if (r !== null) {
      var o = n.stateNode;
      switch (n.tag) {
        case 5:
          n = o;
          break;
        default:
          n = o;
      }
      typeof r == "function" ? r(n) : r.current = n;
    }
  }
  function Pc(n) {
    var r = n.alternate;
    r !== null && (n.alternate = null, Pc(r)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (r = n.stateNode, r !== null && (delete r[ja], delete r[Ru], delete r[wu], delete r[kl], delete r[ug])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function Xu(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function mi(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || Xu(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Ya(n, r, o) {
    var u = n.tag;
    if (u === 5 || u === 6) n = n.stateNode, r ? o.nodeType === 8 ? o.parentNode.insertBefore(n, r) : o.insertBefore(n, r) : (o.nodeType === 8 ? (r = o.parentNode, r.insertBefore(n, o)) : (r = o, r.appendChild(n)), o = o._reactRootContainer, o != null || r.onclick !== null || (r.onclick = ji));
    else if (u !== 4 && (n = n.child, n !== null)) for (Ya(n, r, o), n = n.sibling; n !== null; ) Ya(n, r, o), n = n.sibling;
  }
  function qa(n, r, o) {
    var u = n.tag;
    if (u === 5 || u === 6) n = n.stateNode, r ? o.insertBefore(n, r) : o.appendChild(n);
    else if (u !== 4 && (n = n.child, n !== null)) for (qa(n, r, o), n = n.sibling; n !== null; ) qa(n, r, o), n = n.sibling;
  }
  var vn = null, hr = !1;
  function mr(n, r, o) {
    for (o = o.child; o !== null; ) Eh(n, r, o), o = o.sibling;
  }
  function Eh(n, r, o) {
    if (wa && typeof wa.onCommitFiberUnmount == "function") try {
      wa.onCommitFiberUnmount(su, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        cr || zl(o, r);
      case 6:
        var u = vn, d = hr;
        vn = null, mr(n, r, o), vn = u, hr = d, vn !== null && (hr ? (n = vn, o = o.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(o) : n.removeChild(o)) : vn.removeChild(o.stateNode));
        break;
      case 18:
        vn !== null && (hr ? (n = vn, o = o.stateNode, n.nodeType === 8 ? wl(n.parentNode, o) : n.nodeType === 1 && wl(n, o), Ai(n)) : wl(vn, o.stateNode));
        break;
      case 4:
        u = vn, d = hr, vn = o.stateNode.containerInfo, hr = !0, mr(n, r, o), vn = u, hr = d;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!cr && (u = o.updateQueue, u !== null && (u = u.lastEffect, u !== null))) {
          d = u = u.next;
          do {
            var h = d, b = h.destroy;
            h = h.tag, b !== void 0 && (h & 2 || h & 4) && Fc(o, r, b), d = d.next;
          } while (d !== u);
        }
        mr(n, r, o);
        break;
      case 1:
        if (!cr && (zl(o, r), u = o.stateNode, typeof u.componentWillUnmount == "function")) try {
          u.props = o.memoizedProps, u.state = o.memoizedState, u.componentWillUnmount();
        } catch (w) {
          Kt(o, r, w);
        }
        mr(n, r, o);
        break;
      case 21:
        mr(n, r, o);
        break;
      case 22:
        o.mode & 1 ? (cr = (u = cr) || o.memoizedState !== null, mr(n, r, o), cr = u) : mr(n, r, o);
        break;
      default:
        mr(n, r, o);
    }
  }
  function Ch(n) {
    var r = n.updateQueue;
    if (r !== null) {
      n.updateQueue = null;
      var o = n.stateNode;
      o === null && (o = n.stateNode = new cg()), r.forEach(function(u) {
        var d = Mh.bind(null, n, u);
        o.has(u) || (o.add(u), u.then(d, d));
      });
    }
  }
  function _a(n, r) {
    var o = r.deletions;
    if (o !== null) for (var u = 0; u < o.length; u++) {
      var d = o[u];
      try {
        var h = n, b = r, w = b;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 5:
              vn = w.stateNode, hr = !1;
              break e;
            case 3:
              vn = w.stateNode.containerInfo, hr = !0;
              break e;
            case 4:
              vn = w.stateNode.containerInfo, hr = !0;
              break e;
          }
          w = w.return;
        }
        if (vn === null) throw Error(y(160));
        Eh(h, b, d), vn = null, hr = !1;
        var O = d.alternate;
        O !== null && (O.return = null), d.return = null;
      } catch (B) {
        Kt(d, r, B);
      }
    }
    if (r.subtreeFlags & 12854) for (r = r.child; r !== null; ) Vd(r, n), r = r.sibling;
  }
  function Vd(n, r) {
    var o = n.alternate, u = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_a(r, n), Ar(n), u & 4) {
          try {
            Gu(3, n, n.return), Ku(3, n);
          } catch (je) {
            Kt(n, n.return, je);
          }
          try {
            Gu(5, n, n.return);
          } catch (je) {
            Kt(n, n.return, je);
          }
        }
        break;
      case 1:
        _a(r, n), Ar(n), u & 512 && o !== null && zl(o, o.return);
        break;
      case 5:
        if (_a(r, n), Ar(n), u & 512 && o !== null && zl(o, o.return), n.flags & 32) {
          var d = n.stateNode;
          try {
            ge(d, "");
          } catch (je) {
            Kt(n, n.return, je);
          }
        }
        if (u & 4 && (d = n.stateNode, d != null)) {
          var h = n.memoizedProps, b = o !== null ? o.memoizedProps : h, w = n.type, O = n.updateQueue;
          if (n.updateQueue = null, O !== null) try {
            w === "input" && h.type === "radio" && h.name != null && on(d, h), fn(w, b);
            var B = fn(w, h);
            for (b = 0; b < O.length; b += 2) {
              var le = O[b], ce = O[b + 1];
              le === "style" ? Te(d, ce) : le === "dangerouslySetInnerHTML" ? xa(d, ce) : le === "children" ? ge(d, ce) : j(d, le, ce, B);
            }
            switch (w) {
              case "input":
                Bn(d, h);
                break;
              case "textarea":
                It(d, h);
                break;
              case "select":
                var ae = d._wrapperState.wasMultiple;
                d._wrapperState.wasMultiple = !!h.multiple;
                var De = h.value;
                De != null ? Ct(d, !!h.multiple, De, !1) : ae !== !!h.multiple && (h.defaultValue != null ? Ct(
                  d,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Ct(d, !!h.multiple, h.multiple ? [] : "", !1));
            }
            d[Ru] = h;
          } catch (je) {
            Kt(n, n.return, je);
          }
        }
        break;
      case 6:
        if (_a(r, n), Ar(n), u & 4) {
          if (n.stateNode === null) throw Error(y(162));
          d = n.stateNode, h = n.memoizedProps;
          try {
            d.nodeValue = h;
          } catch (je) {
            Kt(n, n.return, je);
          }
        }
        break;
      case 3:
        if (_a(r, n), Ar(n), u & 4 && o !== null && o.memoizedState.isDehydrated) try {
          Ai(r.containerInfo);
        } catch (je) {
          Kt(n, n.return, je);
        }
        break;
      case 4:
        _a(r, n), Ar(n);
        break;
      case 13:
        _a(r, n), Ar(n), d = n.child, d.flags & 8192 && (h = d.memoizedState !== null, d.stateNode.isHidden = h, !h || d.alternate !== null && d.alternate.memoizedState !== null || (Id = Vt())), u & 4 && Ch(n);
        break;
      case 22:
        if (le = o !== null && o.memoizedState !== null, n.mode & 1 ? (cr = (B = cr) || le, _a(r, n), cr = B) : _a(r, n), Ar(n), u & 8192) {
          if (B = n.memoizedState !== null, (n.stateNode.isHidden = B) && !le && n.mode & 1) for (_e = n, le = n.child; le !== null; ) {
            for (ce = _e = le; _e !== null; ) {
              switch (ae = _e, De = ae.child, ae.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gu(4, ae, ae.return);
                  break;
                case 1:
                  zl(ae, ae.return);
                  var Ae = ae.stateNode;
                  if (typeof Ae.componentWillUnmount == "function") {
                    u = ae, o = ae.return;
                    try {
                      r = u, Ae.props = r.memoizedProps, Ae.state = r.memoizedState, Ae.componentWillUnmount();
                    } catch (je) {
                      Kt(u, o, je);
                    }
                  }
                  break;
                case 5:
                  zl(ae, ae.return);
                  break;
                case 22:
                  if (ae.memoizedState !== null) {
                    Zu(ce);
                    continue;
                  }
              }
              De !== null ? (De.return = ae, _e = De) : Zu(ce);
            }
            le = le.sibling;
          }
          e: for (le = null, ce = n; ; ) {
            if (ce.tag === 5) {
              if (le === null) {
                le = ce;
                try {
                  d = ce.stateNode, B ? (h = d.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (w = ce.stateNode, O = ce.memoizedProps.style, b = O != null && O.hasOwnProperty("display") ? O.display : null, w.style.display = Mt("display", b));
                } catch (je) {
                  Kt(n, n.return, je);
                }
              }
            } else if (ce.tag === 6) {
              if (le === null) try {
                ce.stateNode.nodeValue = B ? "" : ce.memoizedProps;
              } catch (je) {
                Kt(n, n.return, je);
              }
            } else if ((ce.tag !== 22 && ce.tag !== 23 || ce.memoizedState === null || ce === n) && ce.child !== null) {
              ce.child.return = ce, ce = ce.child;
              continue;
            }
            if (ce === n) break e;
            for (; ce.sibling === null; ) {
              if (ce.return === null || ce.return === n) break e;
              le === ce && (le = null), ce = ce.return;
            }
            le === ce && (le = null), ce.sibling.return = ce.return, ce = ce.sibling;
          }
        }
        break;
      case 19:
        _a(r, n), Ar(n), u & 4 && Ch(n);
        break;
      case 21:
        break;
      default:
        _a(
          r,
          n
        ), Ar(n);
    }
  }
  function Ar(n) {
    var r = n.flags;
    if (r & 2) {
      try {
        e: {
          for (var o = n.return; o !== null; ) {
            if (Xu(o)) {
              var u = o;
              break e;
            }
            o = o.return;
          }
          throw Error(y(160));
        }
        switch (u.tag) {
          case 5:
            var d = u.stateNode;
            u.flags & 32 && (ge(d, ""), u.flags &= -33);
            var h = mi(n);
            qa(n, h, d);
            break;
          case 3:
          case 4:
            var b = u.stateNode.containerInfo, w = mi(n);
            Ya(n, w, b);
            break;
          default:
            throw Error(y(161));
        }
      } catch (O) {
        Kt(n, n.return, O);
      }
      n.flags &= -3;
    }
    r & 4096 && (n.flags &= -4097);
  }
  function fg(n, r, o) {
    _e = n, Bd(n);
  }
  function Bd(n, r, o) {
    for (var u = (n.mode & 1) !== 0; _e !== null; ) {
      var d = _e, h = d.child;
      if (d.tag === 22 && u) {
        var b = d.memoizedState !== null || Qu;
        if (!b) {
          var w = d.alternate, O = w !== null && w.memoizedState !== null || cr;
          w = Qu;
          var B = cr;
          if (Qu = b, (cr = O) && !B) for (_e = d; _e !== null; ) b = _e, O = b.child, b.tag === 22 && b.memoizedState !== null ? $d(d) : O !== null ? (O.return = b, _e = O) : $d(d);
          for (; h !== null; ) _e = h, Bd(h), h = h.sibling;
          _e = d, Qu = w, cr = B;
        }
        xh(n);
      } else d.subtreeFlags & 8772 && h !== null ? (h.return = d, _e = h) : xh(n);
    }
  }
  function xh(n) {
    for (; _e !== null; ) {
      var r = _e;
      if (r.flags & 8772) {
        var o = r.alternate;
        try {
          if (r.flags & 8772) switch (r.tag) {
            case 0:
            case 11:
            case 15:
              cr || Ku(5, r);
              break;
            case 1:
              var u = r.stateNode;
              if (r.flags & 4 && !cr) if (o === null) u.componentDidMount();
              else {
                var d = r.elementType === r.type ? o.memoizedProps : Ma(r.type, o.memoizedProps);
                u.componentDidUpdate(d, o.memoizedState, u.__reactInternalSnapshotBeforeUpdate);
              }
              var h = r.updateQueue;
              h !== null && kd(r, h, u);
              break;
            case 3:
              var b = r.updateQueue;
              if (b !== null) {
                if (o = null, r.child !== null) switch (r.child.tag) {
                  case 5:
                    o = r.child.stateNode;
                    break;
                  case 1:
                    o = r.child.stateNode;
                }
                kd(r, b, o);
              }
              break;
            case 5:
              var w = r.stateNode;
              if (o === null && r.flags & 4) {
                o = w;
                var O = r.memoizedProps;
                switch (r.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    O.autoFocus && o.focus();
                    break;
                  case "img":
                    O.src && (o.src = O.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (r.memoizedState === null) {
                var B = r.alternate;
                if (B !== null) {
                  var le = B.memoizedState;
                  if (le !== null) {
                    var ce = le.dehydrated;
                    ce !== null && Ai(ce);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(y(163));
          }
          cr || r.flags & 512 && Hd(r);
        } catch (ae) {
          Kt(r, r.return, ae);
        }
      }
      if (r === n) {
        _e = null;
        break;
      }
      if (o = r.sibling, o !== null) {
        o.return = r.return, _e = o;
        break;
      }
      _e = r.return;
    }
  }
  function Zu(n) {
    for (; _e !== null; ) {
      var r = _e;
      if (r === n) {
        _e = null;
        break;
      }
      var o = r.sibling;
      if (o !== null) {
        o.return = r.return, _e = o;
        break;
      }
      _e = r.return;
    }
  }
  function $d(n) {
    for (; _e !== null; ) {
      var r = _e;
      try {
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            var o = r.return;
            try {
              Ku(4, r);
            } catch (O) {
              Kt(r, o, O);
            }
            break;
          case 1:
            var u = r.stateNode;
            if (typeof u.componentDidMount == "function") {
              var d = r.return;
              try {
                u.componentDidMount();
              } catch (O) {
                Kt(r, d, O);
              }
            }
            var h = r.return;
            try {
              Hd(r);
            } catch (O) {
              Kt(r, h, O);
            }
            break;
          case 5:
            var b = r.return;
            try {
              Hd(r);
            } catch (O) {
              Kt(r, b, O);
            }
        }
      } catch (O) {
        Kt(r, r.return, O);
      }
      if (r === n) {
        _e = null;
        break;
      }
      var w = r.sibling;
      if (w !== null) {
        w.return = r.return, _e = w;
        break;
      }
      _e = r.return;
    }
  }
  var dg = Math.ceil, Ki = I.ReactCurrentDispatcher, Yo = I.ReactCurrentOwner, qn = I.ReactCurrentBatchConfig, gt = 0, _n = null, wn = null, Qn = 0, Gr = 0, Ul = ua(0), hn = 0, Ju = null, Qa = 0, Al = 0, jc = 0, es = null, Fr = null, Id = 0, Fl = 1 / 0, Kr = null, Pl = !1, qo = null, Xi = null, Hc = !1, yi = null, ts = 0, Zi = 0, jl = null, ns = -1, fr = 0;
  function kn() {
    return gt & 6 ? Vt() : ns !== -1 ? ns : ns = Vt();
  }
  function Ga(n) {
    return n.mode & 1 ? gt & 2 && Qn !== 0 ? Qn & -Qn : sg.transition !== null ? (fr === 0 && (fr = Ls()), fr) : (n = zt, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Fs(n.type)), n) : 1;
  }
  function yr(n, r, o, u) {
    if (50 < Zi) throw Zi = 0, jl = null, Error(y(185));
    Eo(n, o, u), (!(gt & 2) || n !== _n) && (n === _n && (!(gt & 2) && (Al |= o), hn === 4 && La(n, Qn)), Pr(n, u), o === 1 && gt === 0 && !(r.mode & 1) && (Fl = Vt() + 500, Dl && Va()));
  }
  function Pr(n, r) {
    var o = n.callbackNode;
    Hf(n, r);
    var u = bo(n, n === _n ? Qn : 0);
    if (u === 0) o !== null && gv(o), n.callbackNode = null, n.callbackPriority = 0;
    else if (r = u & -u, n.callbackPriority !== r) {
      if (o != null && gv(o), r === 1) n.tag === 0 ? Vi(Wd.bind(null, n)) : oc(Wd.bind(null, n)), Rl(function() {
        !(gt & 6) && Va();
      }), o = null;
      else {
        switch ($f(u)) {
          case 1:
            o = go;
            break;
          case 4:
            o = Ff;
            break;
          case 16:
            o = uu;
            break;
          case 536870912:
            o = Pf;
            break;
          default:
            o = uu;
        }
        o = Lh(o, Vc.bind(null, n));
      }
      n.callbackPriority = r, n.callbackNode = o;
    }
  }
  function Vc(n, r) {
    if (ns = -1, fr = 0, gt & 6) throw Error(y(327));
    var o = n.callbackNode;
    if (Hl() && n.callbackNode !== o) return null;
    var u = bo(n, n === _n ? Qn : 0);
    if (u === 0) return null;
    if (u & 30 || u & n.expiredLanes || r) r = Bc(n, u);
    else {
      r = u;
      var d = gt;
      gt |= 2;
      var h = Rh();
      (_n !== n || Qn !== r) && (Kr = null, Fl = Vt() + 500, gi(n, r));
      do
        try {
          wh();
          break;
        } catch (w) {
          Th(n, w);
        }
      while (!0);
      Ed(), Ki.current = h, gt = d, wn !== null ? r = 0 : (_n = null, Qn = 0, r = hn);
    }
    if (r !== 0) {
      if (r === 2 && (d = Vf(n), d !== 0 && (u = d, r = rs(n, d))), r === 1) throw o = Ju, gi(n, 0), La(n, u), Pr(n, Vt()), o;
      if (r === 6) La(n, u);
      else {
        if (d = n.current.alternate, !(u & 30) && !pg(d) && (r = Bc(n, u), r === 2 && (h = Vf(n), h !== 0 && (u = h, r = rs(n, h))), r === 1)) throw o = Ju, gi(n, 0), La(n, u), Pr(n, Vt()), o;
        switch (n.finishedWork = d, n.finishedLanes = u, r) {
          case 0:
          case 1:
            throw Error(y(345));
          case 2:
            Ko(n, Fr, Kr);
            break;
          case 3:
            if (La(n, u), (u & 130023424) === u && (r = Id + 500 - Vt(), 10 < r)) {
              if (bo(n, 0) !== 0) break;
              if (d = n.suspendedLanes, (d & u) !== u) {
                kn(), n.pingedLanes |= n.suspendedLanes & d;
                break;
              }
              n.timeoutHandle = rc(Ko.bind(null, n, Fr, Kr), r);
              break;
            }
            Ko(n, Fr, Kr);
            break;
          case 4:
            if (La(n, u), (u & 4194240) === u) break;
            for (r = n.eventTimes, d = -1; 0 < u; ) {
              var b = 31 - ra(u);
              h = 1 << b, b = r[b], b > d && (d = b), u &= ~h;
            }
            if (u = d, u = Vt() - u, u = (120 > u ? 120 : 480 > u ? 480 : 1080 > u ? 1080 : 1920 > u ? 1920 : 3e3 > u ? 3e3 : 4320 > u ? 4320 : 1960 * dg(u / 1960)) - u, 10 < u) {
              n.timeoutHandle = rc(Ko.bind(null, n, Fr, Kr), u);
              break;
            }
            Ko(n, Fr, Kr);
            break;
          case 5:
            Ko(n, Fr, Kr);
            break;
          default:
            throw Error(y(329));
        }
      }
    }
    return Pr(n, Vt()), n.callbackNode === o ? Vc.bind(null, n) : null;
  }
  function rs(n, r) {
    var o = es;
    return n.current.memoizedState.isDehydrated && (gi(n, r).flags |= 256), n = Bc(n, r), n !== 2 && (r = Fr, Fr = o, r !== null && Qo(r)), n;
  }
  function Qo(n) {
    Fr === null ? Fr = n : Fr.push.apply(Fr, n);
  }
  function pg(n) {
    for (var r = n; ; ) {
      if (r.flags & 16384) {
        var o = r.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var u = 0; u < o.length; u++) {
          var d = o[u], h = d.getSnapshot;
          d = d.value;
          try {
            if (!Oa(h(), d)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (o = r.child, r.subtreeFlags & 16384 && o !== null) o.return = r, r = o;
      else {
        if (r === n) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === n) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function La(n, r) {
    for (r &= ~jc, r &= ~Al, n.suspendedLanes |= r, n.pingedLanes &= ~r, n = n.expirationTimes; 0 < r; ) {
      var o = 31 - ra(r), u = 1 << o;
      n[o] = -1, r &= ~u;
    }
  }
  function Wd(n) {
    if (gt & 6) throw Error(y(327));
    Hl();
    var r = bo(n, 0);
    if (!(r & 1)) return Pr(n, Vt()), null;
    var o = Bc(n, r);
    if (n.tag !== 0 && o === 2) {
      var u = Vf(n);
      u !== 0 && (r = u, o = rs(n, u));
    }
    if (o === 1) throw o = Ju, gi(n, 0), La(n, r), Pr(n, Vt()), o;
    if (o === 6) throw Error(y(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = r, Ko(n, Fr, Kr), Pr(n, Vt()), null;
  }
  function Yd(n, r) {
    var o = gt;
    gt |= 1;
    try {
      return n(r);
    } finally {
      gt = o, gt === 0 && (Fl = Vt() + 500, Dl && Va());
    }
  }
  function Go(n) {
    yi !== null && yi.tag === 0 && !(gt & 6) && Hl();
    var r = gt;
    gt |= 1;
    var o = qn.transition, u = zt;
    try {
      if (qn.transition = null, zt = 1, n) return n();
    } finally {
      zt = u, qn.transition = o, gt = r, !(gt & 6) && Va();
    }
  }
  function qd() {
    Gr = Ul.current, Wt(Ul);
  }
  function gi(n, r) {
    n.finishedWork = null, n.finishedLanes = 0;
    var o = n.timeoutHandle;
    if (o !== -1 && (n.timeoutHandle = -1, md(o)), wn !== null) for (o = wn.return; o !== null; ) {
      var u = o;
      switch (uc(u), u.tag) {
        case 1:
          u = u.type.childContextTypes, u != null && Ol();
          break;
        case 3:
          Fo(), Wt(Nn), Wt(sn), Ie();
          break;
        case 5:
          dc(u);
          break;
        case 4:
          Fo();
          break;
        case 13:
          Wt(tn);
          break;
        case 19:
          Wt(tn);
          break;
        case 10:
          Cd(u.type._context);
          break;
        case 22:
        case 23:
          qd();
      }
      o = o.return;
    }
    if (_n = n, wn = n = Ji(n.current, null), Qn = Gr = r, hn = 0, Ju = null, jc = Al = Qa = 0, Fr = es = null, Uo !== null) {
      for (r = 0; r < Uo.length; r++) if (o = Uo[r], u = o.interleaved, u !== null) {
        o.interleaved = null;
        var d = u.next, h = o.pending;
        if (h !== null) {
          var b = h.next;
          h.next = d, u.next = b;
        }
        o.pending = u;
      }
      Uo = null;
    }
    return n;
  }
  function Th(n, r) {
    do {
      var o = wn;
      try {
        if (Ed(), ct.current = $o, vc) {
          for (var u = kt.memoizedState; u !== null; ) {
            var d = u.queue;
            d !== null && (d.pending = null), u = u.next;
          }
          vc = !1;
        }
        if (At = 0, Fn = xn = kt = null, zu = !1, Po = 0, Yo.current = null, o === null || o.return === null) {
          hn = 1, Ju = r, wn = null;
          break;
        }
        e: {
          var h = n, b = o.return, w = o, O = r;
          if (r = Qn, w.flags |= 32768, O !== null && typeof O == "object" && typeof O.then == "function") {
            var B = O, le = w, ce = le.tag;
            if (!(le.mode & 1) && (ce === 0 || ce === 11 || ce === 15)) {
              var ae = le.alternate;
              ae ? (le.updateQueue = ae.updateQueue, le.memoizedState = ae.memoizedState, le.lanes = ae.lanes) : (le.updateQueue = null, le.memoizedState = null);
            }
            var De = fh(b);
            if (De !== null) {
              De.flags &= -257, Gi(De, b, w, h, r), De.mode & 1 && Ud(h, B, r), r = De, O = B;
              var Ae = r.updateQueue;
              if (Ae === null) {
                var je = /* @__PURE__ */ new Set();
                je.add(O), r.updateQueue = je;
              } else Ae.add(O);
              break e;
            } else {
              if (!(r & 1)) {
                Ud(h, B, r), Qd();
                break e;
              }
              O = Error(y(426));
            }
          } else if (Gt && w.mode & 1) {
            var mn = fh(b);
            if (mn !== null) {
              !(mn.flags & 65536) && (mn.flags |= 256), Gi(mn, b, w, h, r), pi(Io(O, w));
              break e;
            }
          }
          h = O = Io(O, w), hn !== 4 && (hn = 2), es === null ? es = [h] : es.push(h), h = b;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, r &= -r, h.lanes |= r;
                var U = ch(h, O, r);
                ih(h, U);
                break e;
              case 1:
                w = O;
                var M = h.type, H = h.stateNode;
                if (!(h.flags & 128) && (typeof M.getDerivedStateFromError == "function" || H !== null && typeof H.componentDidCatch == "function" && (Xi === null || !Xi.has(H)))) {
                  h.flags |= 65536, r &= -r, h.lanes |= r;
                  var ue = zd(h, w, r);
                  ih(h, ue);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Oh(o);
      } catch (Fe) {
        r = Fe, wn === o && o !== null && (wn = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Rh() {
    var n = Ki.current;
    return Ki.current = $o, n === null ? $o : n;
  }
  function Qd() {
    (hn === 0 || hn === 3 || hn === 2) && (hn = 4), _n === null || !(Qa & 268435455) && !(Al & 268435455) || La(_n, Qn);
  }
  function Bc(n, r) {
    var o = gt;
    gt |= 2;
    var u = Rh();
    (_n !== n || Qn !== r) && (Kr = null, gi(n, r));
    do
      try {
        vg();
        break;
      } catch (d) {
        Th(n, d);
      }
    while (!0);
    if (Ed(), gt = o, Ki.current = u, wn !== null) throw Error(y(261));
    return _n = null, Qn = 0, hn;
  }
  function vg() {
    for (; wn !== null; ) kh(wn);
  }
  function wh() {
    for (; wn !== null && !Sv(); ) kh(wn);
  }
  function kh(n) {
    var r = _h(n.alternate, n, Gr);
    n.memoizedProps = n.pendingProps, r === null ? Oh(n) : wn = r, Yo.current = null;
  }
  function Oh(n) {
    var r = n;
    do {
      var o = r.alternate;
      if (n = r.return, r.flags & 32768) {
        if (o = Ac(o, r), o !== null) {
          o.flags &= 32767, wn = o;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          hn = 6, wn = null;
          return;
        }
      } else if (o = gh(o, r, Gr), o !== null) {
        wn = o;
        return;
      }
      if (r = r.sibling, r !== null) {
        wn = r;
        return;
      }
      wn = r = n;
    } while (r !== null);
    hn === 0 && (hn = 5);
  }
  function Ko(n, r, o) {
    var u = zt, d = qn.transition;
    try {
      qn.transition = null, zt = 1, hg(n, r, o, u);
    } finally {
      qn.transition = d, zt = u;
    }
    return null;
  }
  function hg(n, r, o, u) {
    do
      Hl();
    while (yi !== null);
    if (gt & 6) throw Error(y(327));
    o = n.finishedWork;
    var d = n.finishedLanes;
    if (o === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, o === n.current) throw Error(y(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var h = o.lanes | o.childLanes;
    if (Iy(n, h), n === _n && (wn = _n = null, Qn = 0), !(o.subtreeFlags & 2064) && !(o.flags & 2064) || Hc || (Hc = !0, Lh(uu, function() {
      return Hl(), null;
    })), h = (o.flags & 15990) !== 0, o.subtreeFlags & 15990 || h) {
      h = qn.transition, qn.transition = null;
      var b = zt;
      zt = 1;
      var w = gt;
      gt |= 4, Yo.current = null, bh(n, o), Vd(o, n), El(No), xo = !!Tu, No = Tu = null, n.current = o, fg(o), Hy(), gt = w, zt = b, qn.transition = h;
    } else n.current = o;
    if (Hc && (Hc = !1, yi = n, ts = d), h = n.pendingLanes, h === 0 && (Xi = null), Ev(o.stateNode), Pr(n, Vt()), r !== null) for (u = n.onRecoverableError, o = 0; o < r.length; o++) d = r[o], u(d.value, { componentStack: d.stack, digest: d.digest });
    if (Pl) throw Pl = !1, n = qo, qo = null, n;
    return ts & 1 && n.tag !== 0 && Hl(), h = n.pendingLanes, h & 1 ? n === jl ? Zi++ : (Zi = 0, jl = n) : Zi = 0, Va(), null;
  }
  function Hl() {
    if (yi !== null) {
      var n = $f(ts), r = qn.transition, o = zt;
      try {
        if (qn.transition = null, zt = 16 > n ? 16 : n, yi === null) var u = !1;
        else {
          if (n = yi, yi = null, ts = 0, gt & 6) throw Error(y(331));
          var d = gt;
          for (gt |= 4, _e = n.current; _e !== null; ) {
            var h = _e, b = h.child;
            if (_e.flags & 16) {
              var w = h.deletions;
              if (w !== null) {
                for (var O = 0; O < w.length; O++) {
                  var B = w[O];
                  for (_e = B; _e !== null; ) {
                    var le = _e;
                    switch (le.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gu(8, le, h);
                    }
                    var ce = le.child;
                    if (ce !== null) ce.return = le, _e = ce;
                    else for (; _e !== null; ) {
                      le = _e;
                      var ae = le.sibling, De = le.return;
                      if (Pc(le), le === B) {
                        _e = null;
                        break;
                      }
                      if (ae !== null) {
                        ae.return = De, _e = ae;
                        break;
                      }
                      _e = De;
                    }
                  }
                }
                var Ae = h.alternate;
                if (Ae !== null) {
                  var je = Ae.child;
                  if (je !== null) {
                    Ae.child = null;
                    do {
                      var mn = je.sibling;
                      je.sibling = null, je = mn;
                    } while (je !== null);
                  }
                }
                _e = h;
              }
            }
            if (h.subtreeFlags & 2064 && b !== null) b.return = h, _e = b;
            else e: for (; _e !== null; ) {
              if (h = _e, h.flags & 2048) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Gu(9, h, h.return);
              }
              var U = h.sibling;
              if (U !== null) {
                U.return = h.return, _e = U;
                break e;
              }
              _e = h.return;
            }
          }
          var M = n.current;
          for (_e = M; _e !== null; ) {
            b = _e;
            var H = b.child;
            if (b.subtreeFlags & 2064 && H !== null) H.return = b, _e = H;
            else e: for (b = M; _e !== null; ) {
              if (w = _e, w.flags & 2048) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ku(9, w);
                }
              } catch (Fe) {
                Kt(w, w.return, Fe);
              }
              if (w === b) {
                _e = null;
                break e;
              }
              var ue = w.sibling;
              if (ue !== null) {
                ue.return = w.return, _e = ue;
                break e;
              }
              _e = w.return;
            }
          }
          if (gt = d, Va(), wa && typeof wa.onPostCommitFiberRoot == "function") try {
            wa.onPostCommitFiberRoot(su, n);
          } catch {
          }
          u = !0;
        }
        return u;
      } finally {
        zt = o, qn.transition = r;
      }
    }
    return !1;
  }
  function Dh(n, r, o) {
    r = Io(o, r), r = ch(n, r, 1), n = Yi(n, r, 1), r = kn(), n !== null && (Eo(n, 1, r), Pr(n, r));
  }
  function Kt(n, r, o) {
    if (n.tag === 3) Dh(n, n, o);
    else for (; r !== null; ) {
      if (r.tag === 3) {
        Dh(r, n, o);
        break;
      } else if (r.tag === 1) {
        var u = r.stateNode;
        if (typeof r.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (Xi === null || !Xi.has(u))) {
          n = Io(o, n), n = zd(r, n, 1), r = Yi(r, n, 1), n = kn(), r !== null && (Eo(r, 1, n), Pr(r, n));
          break;
        }
      }
      r = r.return;
    }
  }
  function mg(n, r, o) {
    var u = n.pingCache;
    u !== null && u.delete(r), r = kn(), n.pingedLanes |= n.suspendedLanes & o, _n === n && (Qn & o) === o && (hn === 4 || hn === 3 && (Qn & 130023424) === Qn && 500 > Vt() - Id ? gi(n, 0) : jc |= o), Pr(n, r);
  }
  function Nh(n, r) {
    r === 0 && (n.mode & 1 ? (r = ka, ka <<= 1, !(ka & 130023424) && (ka = 4194304)) : r = 1);
    var o = kn();
    n = qr(n, r), n !== null && (Eo(n, r, o), Pr(n, o));
  }
  function yg(n) {
    var r = n.memoizedState, o = 0;
    r !== null && (o = r.retryLane), Nh(n, o);
  }
  function Mh(n, r) {
    var o = 0;
    switch (n.tag) {
      case 13:
        var u = n.stateNode, d = n.memoizedState;
        d !== null && (o = d.retryLane);
        break;
      case 19:
        u = n.stateNode;
        break;
      default:
        throw Error(y(314));
    }
    u !== null && u.delete(r), Nh(n, o);
  }
  var _h;
  _h = function(n, r, o) {
    if (n !== null) if (n.memoizedProps !== r.pendingProps || Nn.current) Tn = !0;
    else {
      if (!(n.lanes & o) && !(r.flags & 128)) return Tn = !1, Yu(n, r, o);
      Tn = !!(n.flags & 131072);
    }
    else Tn = !1, Gt && r.flags & 1048576 && th(r, di, r.index);
    switch (r.lanes = 0, r.tag) {
      case 2:
        var u = r.type;
        da(n, r), n = r.pendingProps;
        var d = Nr(r, sn.current);
        en(r, o), d = qi(null, r, u, n, d, o);
        var h = Na();
        return r.flags |= 1, typeof d == "object" && d !== null && typeof d.render == "function" && d.$$typeof === void 0 ? (r.tag = 1, r.memoizedState = null, r.updateQueue = null, En(u) ? (h = !0, An(r)) : h = !1, r.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, wd(r), d.updater = Mc, r.stateNode = d, d._reactInternals = r, Vu(r, u, n, o), r = Iu(null, r, u, !0, h, o)) : (r.tag = 0, Gt && h && lc(r), Yn(null, r, d, o), r = r.child), r;
      case 16:
        u = r.elementType;
        e: {
          switch (da(n, r), n = r.pendingProps, d = u._init, u = d(u._payload), r.type = u, d = r.tag = Sg(u), n = Ma(u, n), d) {
            case 0:
              r = dh(null, r, u, n, o);
              break e;
            case 1:
              r = ph(null, r, u, n, o);
              break e;
            case 11:
              r = Ur(null, r, u, n, o);
              break e;
            case 14:
              r = Wo(null, r, u, Ma(u.type, n), o);
              break e;
          }
          throw Error(y(
            306,
            u,
            ""
          ));
        }
        return r;
      case 0:
        return u = r.type, d = r.pendingProps, d = r.elementType === u ? d : Ma(u, d), dh(n, r, u, d, o);
      case 1:
        return u = r.type, d = r.pendingProps, d = r.elementType === u ? d : Ma(u, d), ph(n, r, u, d, o);
      case 3:
        e: {
          if (Ll(r), n === null) throw Error(y(387));
          u = r.pendingProps, h = r.memoizedState, d = h.element, ah(n, r), Du(r, u, null, o);
          var b = r.memoizedState;
          if (u = b.element, h.isDehydrated) if (h = { element: u, isDehydrated: !1, cache: b.cache, pendingSuspenseBoundaries: b.pendingSuspenseBoundaries, transitions: b.transitions }, r.updateQueue.baseState = h, r.memoizedState = h, r.flags & 256) {
            d = Io(Error(y(423)), r), r = vh(n, r, u, o, d);
            break e;
          } else if (u !== d) {
            d = Io(Error(y(424)), r), r = vh(n, r, u, o, d);
            break e;
          } else for (_r = Pa(r.stateNode.containerInfo.firstChild), Mr = r, Gt = !0, ca = null, o = Re(r, null, u, o), r.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (Wi(), u === d) {
              r = pa(n, r, o);
              break e;
            }
            Yn(n, r, u, o);
          }
          r = r.child;
        }
        return r;
      case 5:
        return oh(r), n === null && Sd(r), u = r.type, d = r.pendingProps, h = n !== null ? n.memoizedProps : null, b = d.children, nc(u, d) ? b = null : h !== null && nc(u, h) && (r.flags |= 32), Ad(n, r), Yn(n, r, b, o), r.child;
      case 6:
        return n === null && Sd(r), null;
      case 13:
        return Uc(n, r, o);
      case 4:
        return Od(r, r.stateNode.containerInfo), u = r.pendingProps, n === null ? r.child = dn(r, null, u, o) : Yn(n, r, u, o), r.child;
      case 11:
        return u = r.type, d = r.pendingProps, d = r.elementType === u ? d : Ma(u, d), Ur(n, r, u, d, o);
      case 7:
        return Yn(n, r, r.pendingProps, o), r.child;
      case 8:
        return Yn(n, r, r.pendingProps.children, o), r.child;
      case 12:
        return Yn(n, r, r.pendingProps.children, o), r.child;
      case 10:
        e: {
          if (u = r.type._context, d = r.pendingProps, h = r.memoizedProps, b = d.value, Ve(Yr, u._currentValue), u._currentValue = b, h !== null) if (Oa(h.value, b)) {
            if (h.children === d.children && !Nn.current) {
              r = pa(n, r, o);
              break e;
            }
          } else for (h = r.child, h !== null && (h.return = r); h !== null; ) {
            var w = h.dependencies;
            if (w !== null) {
              b = h.child;
              for (var O = w.firstContext; O !== null; ) {
                if (O.context === u) {
                  if (h.tag === 1) {
                    O = vi(-1, o & -o), O.tag = 2;
                    var B = h.updateQueue;
                    if (B !== null) {
                      B = B.shared;
                      var le = B.pending;
                      le === null ? O.next = O : (O.next = le.next, le.next = O), B.pending = O;
                    }
                  }
                  h.lanes |= o, O = h.alternate, O !== null && (O.lanes |= o), xd(
                    h.return,
                    o,
                    r
                  ), w.lanes |= o;
                  break;
                }
                O = O.next;
              }
            } else if (h.tag === 10) b = h.type === r.type ? null : h.child;
            else if (h.tag === 18) {
              if (b = h.return, b === null) throw Error(y(341));
              b.lanes |= o, w = b.alternate, w !== null && (w.lanes |= o), xd(b, o, r), b = h.sibling;
            } else b = h.child;
            if (b !== null) b.return = h;
            else for (b = h; b !== null; ) {
              if (b === r) {
                b = null;
                break;
              }
              if (h = b.sibling, h !== null) {
                h.return = b.return, b = h;
                break;
              }
              b = b.return;
            }
            h = b;
          }
          Yn(n, r, d.children, o), r = r.child;
        }
        return r;
      case 9:
        return d = r.type, u = r.pendingProps.children, en(r, o), d = fa(d), u = u(d), r.flags |= 1, Yn(n, r, u, o), r.child;
      case 14:
        return u = r.type, d = Ma(u, r.pendingProps), d = Ma(u.type, d), Wo(n, r, u, d, o);
      case 15:
        return lt(n, r, r.type, r.pendingProps, o);
      case 17:
        return u = r.type, d = r.pendingProps, d = r.elementType === u ? d : Ma(u, d), da(n, r), r.tag = 1, En(u) ? (n = !0, An(r)) : n = !1, en(r, o), _c(r, u, d), Vu(r, u, d, o), Iu(null, r, u, !0, n, o);
      case 19:
        return Wa(n, r, o);
      case 22:
        return $u(n, r, o);
    }
    throw Error(y(156, r.tag));
  };
  function Lh(n, r) {
    return yv(n, r);
  }
  function gg(n, r, o, u) {
    this.tag = n, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ha(n, r, o, u) {
    return new gg(n, r, o, u);
  }
  function Gd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function Sg(n) {
    if (typeof n == "function") return Gd(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === ye) return 11;
      if (n === Se) return 14;
    }
    return 2;
  }
  function Ji(n, r) {
    var o = n.alternate;
    return o === null ? (o = ha(n.tag, r, n.key, n.mode), o.elementType = n.elementType, o.type = n.type, o.stateNode = n.stateNode, o.alternate = n, n.alternate = o) : (o.pendingProps = r, o.type = n.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = n.flags & 14680064, o.childLanes = n.childLanes, o.lanes = n.lanes, o.child = n.child, o.memoizedProps = n.memoizedProps, o.memoizedState = n.memoizedState, o.updateQueue = n.updateQueue, r = n.dependencies, o.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, o.sibling = n.sibling, o.index = n.index, o.ref = n.ref, o;
  }
  function as(n, r, o, u, d, h) {
    var b = 2;
    if (u = n, typeof n == "function") Gd(n) && (b = 1);
    else if (typeof n == "string") b = 5;
    else e: switch (n) {
      case Z:
        return Si(o.children, d, h, r);
      case Ee:
        b = 8, d |= 8;
        break;
      case ke:
        return n = ha(12, o, r, d | 2), n.elementType = ke, n.lanes = h, n;
      case oe:
        return n = ha(13, o, r, d), n.elementType = oe, n.lanes = h, n;
      case be:
        return n = ha(19, o, r, d), n.elementType = be, n.lanes = h, n;
      case ze:
        return eo(o, d, h, r);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case Ue:
            b = 10;
            break e;
          case Le:
            b = 9;
            break e;
          case ye:
            b = 11;
            break e;
          case Se:
            b = 14;
            break e;
          case xe:
            b = 16, u = null;
            break e;
        }
        throw Error(y(130, n == null ? n : typeof n, ""));
    }
    return r = ha(b, o, r, d), r.elementType = n, r.type = u, r.lanes = h, r;
  }
  function Si(n, r, o, u) {
    return n = ha(7, n, u, r), n.lanes = o, n;
  }
  function eo(n, r, o, u) {
    return n = ha(22, n, u, r), n.elementType = ze, n.lanes = o, n.stateNode = { isHidden: !1 }, n;
  }
  function Kd(n, r, o) {
    return n = ha(6, n, null, r), n.lanes = o, n;
  }
  function $c(n, r, o) {
    return r = ha(4, n.children !== null ? n.children : [], n.key, r), r.lanes = o, r.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, r;
  }
  function zh(n, r, o, u, d) {
    this.tag = r, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Bf(0), this.expirationTimes = Bf(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Bf(0), this.identifierPrefix = u, this.onRecoverableError = d, this.mutableSourceEagerHydrationData = null;
  }
  function Ic(n, r, o, u, d, h, b, w, O) {
    return n = new zh(n, r, o, w, O), r === 1 ? (r = 1, h === !0 && (r |= 8)) : r = 0, h = ha(3, null, null, r), n.current = h, h.stateNode = n, h.memoizedState = { element: u, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, wd(h), n;
  }
  function bg(n, r, o) {
    var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ne, key: u == null ? null : "" + u, children: n, containerInfo: r, implementation: o };
  }
  function Xd(n) {
    if (!n) return ur;
    n = n._reactInternals;
    e: {
      if (Ra(n) !== n || n.tag !== 1) throw Error(y(170));
      var r = n;
      do {
        switch (r.tag) {
          case 3:
            r = r.stateNode.context;
            break e;
          case 1:
            if (En(r.type)) {
              r = r.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        r = r.return;
      } while (r !== null);
      throw Error(y(171));
    }
    if (n.tag === 1) {
      var o = n.type;
      if (En(o)) return ku(n, o, r);
    }
    return r;
  }
  function Uh(n, r, o, u, d, h, b, w, O) {
    return n = Ic(o, u, !0, n, d, h, b, w, O), n.context = Xd(null), o = n.current, u = kn(), d = Ga(o), h = vi(u, d), h.callback = r ?? null, Yi(o, h, d), n.current.lanes = d, Eo(n, d, u), Pr(n, u), n;
  }
  function Wc(n, r, o, u) {
    var d = r.current, h = kn(), b = Ga(d);
    return o = Xd(o), r.context === null ? r.context = o : r.pendingContext = o, r = vi(h, b), r.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (r.callback = u), n = Yi(d, r, b), n !== null && (yr(n, d, b, h), fc(n, d, b)), b;
  }
  function Yc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function Zd(n, r) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var o = n.retryLane;
      n.retryLane = o !== 0 && o < r ? o : r;
    }
  }
  function qc(n, r) {
    Zd(n, r), (n = n.alternate) && Zd(n, r);
  }
  function Ah() {
    return null;
  }
  var Xo = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Jd(n) {
    this._internalRoot = n;
  }
  Qc.prototype.render = Jd.prototype.render = function(n) {
    var r = this._internalRoot;
    if (r === null) throw Error(y(409));
    Wc(n, r, null, null);
  }, Qc.prototype.unmount = Jd.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var r = n.containerInfo;
      Go(function() {
        Wc(null, n, null, null);
      }), r[ci] = null;
    }
  };
  function Qc(n) {
    this._internalRoot = n;
  }
  Qc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var r = ot();
      n = { blockedOn: null, target: n, priority: r };
      for (var o = 0; o < $n.length && r !== 0 && r < $n[o].priority; o++) ;
      $n.splice(o, 0, n), o === 0 && Qf(n);
    }
  };
  function ep(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function Gc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function Fh() {
  }
  function Eg(n, r, o, u, d) {
    if (d) {
      if (typeof u == "function") {
        var h = u;
        u = function() {
          var B = Yc(b);
          h.call(B);
        };
      }
      var b = Uh(r, u, n, 0, null, !1, !1, "", Fh);
      return n._reactRootContainer = b, n[ci] = b.current, xl(n.nodeType === 8 ? n.parentNode : n), Go(), b;
    }
    for (; d = n.lastChild; ) n.removeChild(d);
    if (typeof u == "function") {
      var w = u;
      u = function() {
        var B = Yc(O);
        w.call(B);
      };
    }
    var O = Ic(n, 0, !1, null, null, !1, !1, "", Fh);
    return n._reactRootContainer = O, n[ci] = O.current, xl(n.nodeType === 8 ? n.parentNode : n), Go(function() {
      Wc(r, O, o, u);
    }), O;
  }
  function is(n, r, o, u, d) {
    var h = o._reactRootContainer;
    if (h) {
      var b = h;
      if (typeof d == "function") {
        var w = d;
        d = function() {
          var O = Yc(b);
          w.call(O);
        };
      }
      Wc(r, b, n, d);
    } else b = Eg(o, r, n, d, u);
    return Yc(b);
  }
  Ut = function(n) {
    switch (n.tag) {
      case 3:
        var r = n.stateNode;
        if (r.current.memoizedState.isDehydrated) {
          var o = So(r.pendingLanes);
          o !== 0 && (zs(r, o | 1), Pr(r, Vt()), !(gt & 6) && (Fl = Vt() + 500, Va()));
        }
        break;
      case 13:
        Go(function() {
          var u = qr(n, 1);
          if (u !== null) {
            var d = kn();
            yr(u, n, 1, d);
          }
        }), qc(n, 1);
    }
  }, If = function(n) {
    if (n.tag === 13) {
      var r = qr(n, 134217728);
      if (r !== null) {
        var o = kn();
        yr(r, n, 134217728, o);
      }
      qc(n, 134217728);
    }
  }, Wf = function(n) {
    if (n.tag === 13) {
      var r = Ga(n), o = qr(n, r);
      if (o !== null) {
        var u = kn();
        yr(o, n, r, u);
      }
      qc(n, r);
    }
  }, ot = function() {
    return zt;
  }, Yf = function(n, r) {
    var o = zt;
    try {
      return zt = n, r();
    } finally {
      zt = o;
    }
  }, Dn = function(n, r, o) {
    switch (r) {
      case "input":
        if (Bn(n, o), r = o.name, o.type === "radio" && r != null) {
          for (o = n; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + r) + '][type="radio"]'), r = 0; r < o.length; r++) {
            var u = o[r];
            if (u !== n && u.form === n.form) {
              var d = Jt(u);
              if (!d) throw Error(y(90));
              Rt(u), Bn(u, d);
            }
          }
        }
        break;
      case "textarea":
        It(n, o);
        break;
      case "select":
        r = o.value, r != null && Ct(n, !!o.multiple, r, !1);
    }
  }, _f = Yd, Lf = Go;
  var Cg = { usingClientEntryPoint: !1, Events: [$e, Da, Jt, pv, vv, Yd] }, os = { findFiberByHostInstance: Mo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ph = { bundleType: os.bundleType, version: os.version, rendererPackageName: os.rendererPackageName, rendererConfig: os.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: I.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Af(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: os.findFiberByHostInstance || Ah, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var to = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!to.isDisabled && to.supportsFiber) try {
      su = to.inject(Ph), wa = to;
    } catch {
    }
  }
  return Ea.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cg, Ea.createPortal = function(n, r) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ep(r)) throw Error(y(200));
    return bg(n, r, null, o);
  }, Ea.createRoot = function(n, r) {
    if (!ep(n)) throw Error(y(299));
    var o = !1, u = "", d = Xo;
    return r != null && (r.unstable_strictMode === !0 && (o = !0), r.identifierPrefix !== void 0 && (u = r.identifierPrefix), r.onRecoverableError !== void 0 && (d = r.onRecoverableError)), r = Ic(n, 1, !1, null, null, o, !1, u, d), n[ci] = r.current, xl(n.nodeType === 8 ? n.parentNode : n), new Jd(r);
  }, Ea.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var r = n._reactInternals;
    if (r === void 0)
      throw typeof n.render == "function" ? Error(y(188)) : (n = Object.keys(n).join(","), Error(y(268, n)));
    return n = Af(r), n = n === null ? null : n.stateNode, n;
  }, Ea.flushSync = function(n) {
    return Go(n);
  }, Ea.hydrate = function(n, r, o) {
    if (!Gc(r)) throw Error(y(200));
    return is(null, n, r, !0, o);
  }, Ea.hydrateRoot = function(n, r, o) {
    if (!ep(n)) throw Error(y(405));
    var u = o != null && o.hydratedSources || null, d = !1, h = "", b = Xo;
    if (o != null && (o.unstable_strictMode === !0 && (d = !0), o.identifierPrefix !== void 0 && (h = o.identifierPrefix), o.onRecoverableError !== void 0 && (b = o.onRecoverableError)), r = Uh(r, null, n, 1, o ?? null, d, !1, h, b), n[ci] = r.current, xl(n), u) for (n = 0; n < u.length; n++) o = u[n], d = o._getVersion, d = d(o._source), r.mutableSourceEagerHydrationData == null ? r.mutableSourceEagerHydrationData = [o, d] : r.mutableSourceEagerHydrationData.push(
      o,
      d
    );
    return new Qc(r);
  }, Ea.render = function(n, r, o) {
    if (!Gc(r)) throw Error(y(200));
    return is(null, n, r, !1, o);
  }, Ea.unmountComponentAtNode = function(n) {
    if (!Gc(n)) throw Error(y(40));
    return n._reactRootContainer ? (Go(function() {
      is(null, null, n, !1, function() {
        n._reactRootContainer = null, n[ci] = null;
      });
    }), !0) : !1;
  }, Ea.unstable_batchedUpdates = Yd, Ea.unstable_renderSubtreeIntoContainer = function(n, r, o, u) {
    if (!Gc(o)) throw Error(y(200));
    if (n == null || n._reactInternals === void 0) throw Error(y(38));
    return is(n, r, o, !1, u);
  }, Ea.version = "18.3.1-next-f1338f8080-20240426", Ea;
}
var Ca = {};
/**
 * @license React
 * react-dom.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var NT;
function bM() {
  return NT || (NT = 1, process.env.NODE_ENV !== "production" && function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var f = Q, v = lR(), y = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, C = !1;
    function R(e) {
      C = e;
    }
    function x(e) {
      if (!C) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        L("warn", e, a);
      }
    }
    function g(e) {
      if (!C) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        L("error", e, a);
      }
    }
    function L(e, t, a) {
      {
        var i = y.ReactDebugCurrentFrame, l = i.getStackAddendum();
        l !== "" && (t += "%s", a = a.concat([l]));
        var c = a.map(function(p) {
          return String(p);
        });
        c.unshift("Warning: " + t), Function.prototype.apply.call(console[e], console, c);
      }
    }
    var k = 0, D = 1, Y = 2, z = 3, q = 4, G = 5, J = 6, se = 7, ie = 8, ve = 9, me = 10, j = 11, I = 12, ee = 13, ne = 14, Z = 15, Ee = 16, ke = 17, Ue = 18, Le = 19, ye = 21, oe = 22, be = 23, Se = 24, xe = 25, ze = !0, W = !1, de = !1, pe = !1, at = !1, Xe = !0, Tt = !0, it = !0, jt = !0, mt = /* @__PURE__ */ new Set(), Ht = {}, $t = {};
    function an(e, t) {
      cn(e, t), cn(e + "Capture", t);
    }
    function cn(e, t) {
      Ht[e] && g("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), Ht[e] = t;
      {
        var a = e.toLowerCase();
        $t[a] = e, e === "onDoubleClick" && ($t.ondblclick = e);
      }
      for (var i = 0; i < t.length; i++)
        mt.add(t[i]);
    }
    var Ze = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", Rt = Object.prototype.hasOwnProperty;
    function Ge(e) {
      {
        var t = typeof Symbol == "function" && Symbol.toStringTag, a = t && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function nt(e) {
      try {
        return dt(e), !1;
      } catch {
        return !0;
      }
    }
    function dt(e) {
      return "" + e;
    }
    function on(e, t) {
      if (nt(e))
        return g("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before before using it here.", t, Ge(e)), dt(e);
    }
    function Bn(e) {
      if (nt(e))
        return g("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ge(e)), dt(e);
    }
    function ar(e, t) {
      if (nt(e))
        return g("The provided `%s` prop is an unsupported type %s. This value must be coerced to a string before before using it here.", t, Ge(e)), dt(e);
    }
    function dr(e, t) {
      if (nt(e))
        return g("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before before using it here.", t, Ge(e)), dt(e);
    }
    function ir(e) {
      if (nt(e))
        return g("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before before using it here.", Ge(e)), dt(e);
    }
    function Ct(e) {
      if (nt(e))
        return g("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before before using it here.", Ge(e)), dt(e);
    }
    var Xt = 0, Qt = 1, It = 2, Sn = 3, or = 4, Ir = 5, vt = 6, xa = ":A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", ge = xa + "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040", Be = new RegExp("^[" + xa + "][" + ge + "]*$"), st = {}, Mt = {};
    function Te(e) {
      return Rt.call(Mt, e) ? !0 : Rt.call(st, e) ? !1 : Be.test(e) ? (Mt[e] = !0, !0) : (st[e] = !0, g("Invalid attribute name: `%s`", e), !1);
    }
    function et(e, t, a) {
      return t !== null ? t.type === Xt : a ? !1 : e.length > 2 && (e[0] === "o" || e[0] === "O") && (e[1] === "n" || e[1] === "N");
    }
    function ft(e, t, a, i) {
      if (a !== null && a.type === Xt)
        return !1;
      switch (typeof t) {
        case "function":
        case "symbol":
          return !0;
        case "boolean": {
          if (i)
            return !1;
          if (a !== null)
            return !a.acceptsBooleans;
          var l = e.toLowerCase().slice(0, 5);
          return l !== "data-" && l !== "aria-";
        }
        default:
          return !1;
      }
    }
    function fn(e, t, a, i) {
      if (t === null || typeof t > "u" || ft(e, t, a, i))
        return !0;
      if (i)
        return !1;
      if (a !== null)
        switch (a.type) {
          case Sn:
            return !t;
          case or:
            return t === !1;
          case Ir:
            return isNaN(t);
          case vt:
            return isNaN(t) || t < 1;
        }
      return !1;
    }
    function Zt(e) {
      return Dn.hasOwnProperty(e) ? Dn[e] : null;
    }
    function ln(e, t, a, i, l, c, p) {
      this.acceptsBooleans = t === It || t === Sn || t === or, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = a, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = p;
    }
    var Dn = {}, cl = [
      "children",
      "dangerouslySetInnerHTML",
      // TODO: This prevents the assignment of defaultValue to regular
      // elements (not just inputs). Now that ReactDOMInput assigns to the
      // defaultValue property -- do we need this?
      "defaultValue",
      "defaultChecked",
      "innerHTML",
      "suppressContentEditableWarning",
      "suppressHydrationWarning",
      "style"
    ];
    cl.forEach(function(e) {
      Dn[e] = new ln(
        e,
        Xt,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
      var t = e[0], a = e[1];
      Dn[t] = new ln(
        t,
        Qt,
        !1,
        // mustUseProperty
        a,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
      Dn[e] = new ln(
        e,
        It,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
      Dn[e] = new ln(
        e,
        It,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "allowFullScreen",
      "async",
      // Note: there is a special case that prevents it from being written to the DOM
      // on the client side because the browsers are inconsistent. Instead we call focus().
      "autoFocus",
      "autoPlay",
      "controls",
      "default",
      "defer",
      "disabled",
      "disablePictureInPicture",
      "disableRemotePlayback",
      "formNoValidate",
      "hidden",
      "loop",
      "noModule",
      "noValidate",
      "open",
      "playsInline",
      "readOnly",
      "required",
      "reversed",
      "scoped",
      "seamless",
      // Microdata
      "itemScope"
    ].forEach(function(e) {
      Dn[e] = new ln(
        e,
        Sn,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "checked",
      // Note: `option.selected` is not updated if `select.multiple` is
      // disabled with `removeAttribute`. We have special logic for handling this.
      "multiple",
      "muted",
      "selected"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      Dn[e] = new ln(
        e,
        Sn,
        !0,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "capture",
      "download"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      Dn[e] = new ln(
        e,
        or,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "cols",
      "rows",
      "size",
      "span"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      Dn[e] = new ln(
        e,
        vt,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["rowSpan", "start"].forEach(function(e) {
      Dn[e] = new ln(
        e,
        Ir,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var _i = /[\-\:]([a-z])/g, Ns = function(e) {
      return e[1].toUpperCase();
    };
    [
      "accent-height",
      "alignment-baseline",
      "arabic-form",
      "baseline-shift",
      "cap-height",
      "clip-path",
      "clip-rule",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "dominant-baseline",
      "enable-background",
      "fill-opacity",
      "fill-rule",
      "flood-color",
      "flood-opacity",
      "font-family",
      "font-size",
      "font-size-adjust",
      "font-stretch",
      "font-style",
      "font-variant",
      "font-weight",
      "glyph-name",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "horiz-adv-x",
      "horiz-origin-x",
      "image-rendering",
      "letter-spacing",
      "lighting-color",
      "marker-end",
      "marker-mid",
      "marker-start",
      "overline-position",
      "overline-thickness",
      "paint-order",
      "panose-1",
      "pointer-events",
      "rendering-intent",
      "shape-rendering",
      "stop-color",
      "stop-opacity",
      "strikethrough-position",
      "strikethrough-thickness",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "text-anchor",
      "text-decoration",
      "text-rendering",
      "underline-position",
      "underline-thickness",
      "unicode-bidi",
      "unicode-range",
      "units-per-em",
      "v-alphabetic",
      "v-hanging",
      "v-ideographic",
      "v-mathematical",
      "vector-effect",
      "vert-adv-y",
      "vert-origin-x",
      "vert-origin-y",
      "word-spacing",
      "writing-mode",
      "xmlns:xlink",
      "x-height"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(_i, Ns);
      Dn[t] = new ln(
        t,
        Qt,
        !1,
        // mustUseProperty
        e,
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xlink:actuate",
      "xlink:arcrole",
      "xlink:role",
      "xlink:show",
      "xlink:title",
      "xlink:type"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(_i, Ns);
      Dn[t] = new ln(
        t,
        Qt,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/1999/xlink",
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xml:base",
      "xml:lang",
      "xml:space"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(_i, Ns);
      Dn[t] = new ln(
        t,
        Qt,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        // sanitizeURL
        !1
      );
    }), ["tabIndex", "crossOrigin"].forEach(function(e) {
      Dn[e] = new ln(
        e,
        Qt,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var pv = "xlinkHref";
    Dn[pv] = new ln(
      "xlinkHref",
      Qt,
      !1,
      // mustUseProperty
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      // sanitizeURL
      !1
    ), ["src", "href", "action", "formAction"].forEach(function(e) {
      Dn[e] = new ln(
        e,
        Qt,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !0,
        // sanitizeURL
        !0
      );
    });
    var vv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*\:/i, _f = !1;
    function Lf(e) {
      !_f && vv.test(e) && (_f = !0, g("A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML try using dangerouslySetInnerHTML instead. React was passed %s.", JSON.stringify(e)));
    }
    function zf(e, t, a, i) {
      if (i.mustUseProperty) {
        var l = i.propertyName;
        return e[l];
      } else {
        on(a, t), i.sanitizeURL && Lf("" + a);
        var c = i.attributeName, p = null;
        if (i.type === or) {
          if (e.hasAttribute(c)) {
            var m = e.getAttribute(c);
            return m === "" ? !0 : fn(t, a, i, !1) ? m : m === "" + a ? a : m;
          }
        } else if (e.hasAttribute(c)) {
          if (fn(t, a, i, !1))
            return e.getAttribute(c);
          if (i.type === Sn)
            return a;
          p = e.getAttribute(c);
        }
        return fn(t, a, i, !1) ? p === null ? a : p : p === "" + a ? a : p;
      }
    }
    function Uf(e, t, a, i) {
      {
        if (!Te(t))
          return;
        if (!e.hasAttribute(t))
          return a === void 0 ? void 0 : null;
        var l = e.getAttribute(t);
        return on(a, t), l === "" + a ? a : l;
      }
    }
    function mo(e, t, a, i) {
      var l = Zt(t);
      if (!et(t, l, i)) {
        if (fn(t, a, l, i) && (a = null), i || l === null) {
          if (Te(t)) {
            var c = t;
            a === null ? e.removeAttribute(c) : (on(a, t), e.setAttribute(c, "" + a));
          }
          return;
        }
        var p = l.mustUseProperty;
        if (p) {
          var m = l.propertyName;
          if (a === null) {
            var S = l.type;
            e[m] = S === Sn ? !1 : "";
          } else
            e[m] = a;
          return;
        }
        var E = l.attributeName, T = l.attributeNamespace;
        if (a === null)
          e.removeAttribute(E);
        else {
          var _ = l.type, N;
          _ === Sn || _ === or && a === !0 ? N = "" : (on(a, E), N = "" + a, l.sanitizeURL && Lf(N.toString())), T ? e.setAttributeNS(T, E, N) : e.setAttribute(E, N);
        }
      }
    }
    var Li = Symbol.for("react.element"), Ta = Symbol.for("react.portal"), fl = Symbol.for("react.fragment"), yo = Symbol.for("react.strict_mode"), dl = Symbol.for("react.profiler"), pl = Symbol.for("react.provider"), lu = Symbol.for("react.context"), vl = Symbol.for("react.forward_ref"), Ms = Symbol.for("react.suspense"), _s = Symbol.for("react.suspense_list"), Ra = Symbol.for("react.memo"), lr = Symbol.for("react.lazy"), hv = Symbol.for("react.scope"), jy = Symbol.for("react.debug_trace_mode"), Af = Symbol.for("react.offscreen"), mv = Symbol.for("react.legacy_hidden"), yv = Symbol.for("react.cache"), gv = Symbol.for("react.tracing_marker"), Sv = Symbol.iterator, Hy = "@@iterator";
    function Vt(e) {
      if (e === null || typeof e != "object")
        return null;
      var t = Sv && e[Sv] || e[Hy];
      return typeof t == "function" ? t : null;
    }
    var ht = Object.assign, go = 0, Ff, uu, bv, Pf, su, wa, Ev;
    function ra() {
    }
    ra.__reactDisabledLog = !0;
    function Vy() {
      {
        if (go === 0) {
          Ff = console.log, uu = console.info, bv = console.warn, Pf = console.error, su = console.group, wa = console.groupCollapsed, Ev = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: ra,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        go++;
      }
    }
    function By() {
      {
        if (go--, go === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: ht({}, e, {
              value: Ff
            }),
            info: ht({}, e, {
              value: uu
            }),
            warn: ht({}, e, {
              value: bv
            }),
            error: ht({}, e, {
              value: Pf
            }),
            group: ht({}, e, {
              value: su
            }),
            groupCollapsed: ht({}, e, {
              value: wa
            }),
            groupEnd: ht({}, e, {
              value: Ev
            })
          });
        }
        go < 0 && g("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var jf = y.ReactCurrentDispatcher, hl;
    function ka(e, t, a) {
      {
        if (hl === void 0)
          try {
            throw Error();
          } catch (l) {
            var i = l.stack.trim().match(/\n( *(at )?)/);
            hl = i && i[1] || "";
          }
        return `
` + hl + e;
      }
    }
    var So = !1, bo;
    {
      var $y = typeof WeakMap == "function" ? WeakMap : Map;
      bo = new $y();
    }
    function Hf(e, t) {
      if (!e || So)
        return "";
      {
        var a = bo.get(e);
        if (a !== void 0)
          return a;
      }
      var i;
      So = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var c;
      c = jf.current, jf.current = null, Vy();
      try {
        if (t) {
          var p = function() {
            throw Error();
          };
          if (Object.defineProperty(p.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(p, []);
            } catch ($) {
              i = $;
            }
            Reflect.construct(e, [], p);
          } else {
            try {
              p.call();
            } catch ($) {
              i = $;
            }
            e.call(p.prototype);
          }
        } else {
          try {
            throw Error();
          } catch ($) {
            i = $;
          }
          e();
        }
      } catch ($) {
        if ($ && i && typeof $.stack == "string") {
          for (var m = $.stack.split(`
`), S = i.stack.split(`
`), E = m.length - 1, T = S.length - 1; E >= 1 && T >= 0 && m[E] !== S[T]; )
            T--;
          for (; E >= 1 && T >= 0; E--, T--)
            if (m[E] !== S[T]) {
              if (E !== 1 || T !== 1)
                do
                  if (E--, T--, T < 0 || m[E] !== S[T]) {
                    var _ = `
` + m[E].replace(" at new ", " at ");
                    return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), typeof e == "function" && bo.set(e, _), _;
                  }
                while (E >= 1 && T >= 0);
              break;
            }
        }
      } finally {
        So = !1, jf.current = c, By(), Error.prepareStackTrace = l;
      }
      var N = e ? e.displayName || e.name : "", V = N ? ka(N) : "";
      return typeof e == "function" && bo.set(e, V), V;
    }
    function Vf(e, t, a) {
      return Hf(e, !0);
    }
    function Ls(e, t, a) {
      return Hf(e, !1);
    }
    function Bf(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function Eo(e, t, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return Hf(e, Bf(e));
      if (typeof e == "string")
        return ka(e);
      switch (e) {
        case Ms:
          return ka("Suspense");
        case _s:
          return ka("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case vl:
            return Ls(e.render);
          case Ra:
            return Eo(e.type, t, a);
          case lr: {
            var i = e, l = i._payload, c = i._init;
            try {
              return Eo(c(l), t, a);
            } catch {
            }
          }
        }
      return "";
    }
    function Iy(e) {
      switch (e._debugOwner && e._debugOwner.type, e._debugSource, e.tag) {
        case G:
          return ka(e.type);
        case Ee:
          return ka("Lazy");
        case ee:
          return ka("Suspense");
        case Le:
          return ka("SuspenseList");
        case k:
        case Y:
        case Z:
          return Ls(e.type);
        case j:
          return Ls(e.type.render);
        case D:
          return Vf(e.type);
        default:
          return "";
      }
    }
    function zs(e) {
      try {
        var t = "", a = e;
        do
          t += Iy(a), a = a.return;
        while (a);
        return t;
      } catch (i) {
        return `
Error generating stack: ` + i.message + `
` + i.stack;
      }
    }
    function zt(e, t, a) {
      var i = e.displayName;
      if (i)
        return i;
      var l = t.displayName || t.name || "";
      return l !== "" ? a + "(" + l + ")" : a;
    }
    function $f(e) {
      return e.displayName || "Context";
    }
    function Ut(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && g("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case fl:
          return "Fragment";
        case Ta:
          return "Portal";
        case dl:
          return "Profiler";
        case yo:
          return "StrictMode";
        case Ms:
          return "Suspense";
        case _s:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case lu:
            var t = e;
            return $f(t) + ".Consumer";
          case pl:
            var a = e;
            return $f(a._context) + ".Provider";
          case vl:
            return zt(e, e.render, "ForwardRef");
          case Ra:
            var i = e.displayName || null;
            return i !== null ? i : Ut(e.type) || "Memo";
          case lr: {
            var l = e, c = l._payload, p = l._init;
            try {
              return Ut(p(c));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    function If(e, t, a) {
      var i = t.displayName || t.name || "";
      return e.displayName || (i !== "" ? a + "(" + i + ")" : a);
    }
    function Wf(e) {
      return e.displayName || "Context";
    }
    function ot(e) {
      var t = e.tag, a = e.type;
      switch (t) {
        case Se:
          return "Cache";
        case ve:
          var i = a;
          return Wf(i) + ".Consumer";
        case me:
          var l = a;
          return Wf(l._context) + ".Provider";
        case Ue:
          return "DehydratedFragment";
        case j:
          return If(a, a.render, "ForwardRef");
        case se:
          return "Fragment";
        case G:
          return a;
        case q:
          return "Portal";
        case z:
          return "Root";
        case J:
          return "Text";
        case Ee:
          return Ut(a);
        case ie:
          return a === yo ? "StrictMode" : "Mode";
        case oe:
          return "Offscreen";
        case I:
          return "Profiler";
        case ye:
          return "Scope";
        case ee:
          return "Suspense";
        case Le:
          return "SuspenseList";
        case xe:
          return "TracingMarker";
        case D:
        case k:
        case ke:
        case Y:
        case ne:
        case Z:
          if (typeof a == "function")
            return a.displayName || a.name || null;
          if (typeof a == "string")
            return a;
          break;
      }
      return null;
    }
    var Yf = y.ReactDebugCurrentFrame, pr = null, zi = !1;
    function aa() {
      {
        if (pr === null)
          return null;
        var e = pr._debugOwner;
        if (e !== null && typeof e < "u")
          return ot(e);
      }
      return null;
    }
    function Ui() {
      return pr === null ? "" : zs(pr);
    }
    function un() {
      Yf.getCurrentStack = null, pr = null, zi = !1;
    }
    function Yt(e) {
      Yf.getCurrentStack = e === null ? null : Ui, pr = e, zi = !1;
    }
    function cu() {
      return pr;
    }
    function $n(e) {
      zi = e;
    }
    function ia(e) {
      return "" + e;
    }
    function ii(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return Ct(e), e;
        default:
          return "";
      }
    }
    var fu = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    };
    function qf(e, t) {
      fu[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || g("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || g("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
    }
    function Qf(e) {
      var t = e.type, a = e.nodeName;
      return a && a.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function du(e) {
      return e._valueTracker;
    }
    function Cv(e) {
      e._valueTracker = null;
    }
    function Wy(e) {
      var t = "";
      return e && (Qf(e) ? t = e.checked ? "true" : "false" : t = e.value), t;
    }
    function pu(e) {
      var t = Qf(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      Ct(e[t]);
      var i = "" + e[t];
      if (!(e.hasOwnProperty(t) || typeof a > "u" || typeof a.get != "function" || typeof a.set != "function")) {
        var l = a.get, c = a.set;
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return l.call(this);
          },
          set: function(m) {
            Ct(m), i = "" + m, c.call(this, m);
          }
        }), Object.defineProperty(e, t, {
          enumerable: a.enumerable
        });
        var p = {
          getValue: function() {
            return i;
          },
          setValue: function(m) {
            Ct(m), i = "" + m;
          },
          stopTracking: function() {
            Cv(e), delete e[t];
          }
        };
        return p;
      }
    }
    function Ai(e) {
      du(e) || (e._valueTracker = pu(e));
    }
    function Co(e) {
      if (!e)
        return !1;
      var t = du(e);
      if (!t)
        return !0;
      var a = t.getValue(), i = Wy(e);
      return i !== a ? (t.setValue(i), !0) : !1;
    }
    function xo(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var xv = !1, Tv = !1, Us = !1, vu = !1;
    function As(e) {
      var t = e.type === "checkbox" || e.type === "radio";
      return t ? e.checked != null : e.value != null;
    }
    function Fs(e, t) {
      var a = e, i = t.checked, l = ht({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: i ?? a._wrapperState.initialChecked
      });
      return l;
    }
    function oi(e, t) {
      qf("input", t), t.checked !== void 0 && t.defaultChecked !== void 0 && !Tv && (g("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", aa() || "A component", t.type), Tv = !0), t.value !== void 0 && t.defaultValue !== void 0 && !xv && (g("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", aa() || "A component", t.type), xv = !0);
      var a = e, i = t.defaultValue == null ? "" : t.defaultValue;
      a._wrapperState = {
        initialChecked: t.checked != null ? t.checked : t.defaultChecked,
        initialValue: ii(t.value != null ? t.value : i),
        controlled: As(t)
      };
    }
    function Ps(e, t) {
      var a = e, i = t.checked;
      i != null && mo(a, "checked", i, !1);
    }
    function ml(e, t) {
      var a = e;
      {
        var i = As(t);
        !a._wrapperState.controlled && i && !vu && (g("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), vu = !0), a._wrapperState.controlled && !i && !Us && (g("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), Us = !0);
      }
      Ps(e, t);
      var l = ii(t.value), c = t.type;
      if (l != null)
        c === "number" ? (l === 0 && a.value === "" || // We explicitly want to coerce to number here if possible.
        // eslint-disable-next-line
        a.value != l) && (a.value = ia(l)) : a.value !== ia(l) && (a.value = ia(l));
      else if (c === "submit" || c === "reset") {
        a.removeAttribute("value");
        return;
      }
      t.hasOwnProperty("value") ? Vs(a, t.type, l) : t.hasOwnProperty("defaultValue") && Vs(a, t.type, ii(t.defaultValue)), t.checked == null && t.defaultChecked != null && (a.defaultChecked = !!t.defaultChecked);
    }
    function Gf(e, t, a) {
      var i = e;
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var l = t.type, c = l === "submit" || l === "reset";
        if (c && (t.value === void 0 || t.value === null))
          return;
        var p = ia(i._wrapperState.initialValue);
        a || p !== i.value && (i.value = p), i.defaultValue = p;
      }
      var m = i.name;
      m !== "" && (i.name = ""), i.defaultChecked = !i.defaultChecked, i.defaultChecked = !!i._wrapperState.initialChecked, m !== "" && (i.name = m);
    }
    function js(e, t) {
      var a = e;
      ml(a, t), Hs(a, t);
    }
    function Hs(e, t) {
      var a = t.name;
      if (t.type === "radio" && a != null) {
        for (var i = e; i.parentNode; )
          i = i.parentNode;
        on(a, "name");
        for (var l = i.querySelectorAll("input[name=" + JSON.stringify("" + a) + '][type="radio"]'), c = 0; c < l.length; c++) {
          var p = l[c];
          if (!(p === e || p.form !== e.form)) {
            var m = nm(p);
            if (!m)
              throw new Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
            Co(p), ml(p, m);
          }
        }
      }
    }
    function Vs(e, t, a) {
      // Focused number inputs synchronize on blur. See ChangeEventPlugin.js
      (t !== "number" || xo(e.ownerDocument) !== e) && (a == null ? e.defaultValue = ia(e._wrapperState.initialValue) : e.defaultValue !== ia(a) && (e.defaultValue = ia(a)));
    }
    var kr = !1, To = !1, Bs = !1;
    function yl(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? f.Children.forEach(t.children, function(a) {
        a != null && (typeof a == "string" || typeof a == "number" || To || (To = !0, g("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>.")));
      }) : t.dangerouslySetInnerHTML != null && (Bs || (Bs = !0, g("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected.")))), t.selected != null && !kr && (g("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), kr = !0);
    }
    function Yy(e, t) {
      t.value != null && e.setAttribute("value", ia(ii(t.value)));
    }
    var Kf = Array.isArray;
    function In(e) {
      return Kf(e);
    }
    var Ro;
    Ro = !1;
    function hu() {
      var e = aa();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    var Xf = ["value", "defaultValue"];
    function qy(e) {
      {
        qf("select", e);
        for (var t = 0; t < Xf.length; t++) {
          var a = Xf[t];
          if (e[a] != null) {
            var i = In(e[a]);
            e.multiple && !i ? g("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", a, hu()) : !e.multiple && i && g("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", a, hu());
          }
        }
      }
    }
    function gl(e, t, a, i) {
      var l = e.options;
      if (t) {
        for (var c = a, p = {}, m = 0; m < c.length; m++)
          p["$" + c[m]] = !0;
        for (var S = 0; S < l.length; S++) {
          var E = p.hasOwnProperty("$" + l[S].value);
          l[S].selected !== E && (l[S].selected = E), E && i && (l[S].defaultSelected = !0);
        }
      } else {
        for (var T = ia(ii(a)), _ = null, N = 0; N < l.length; N++) {
          if (l[N].value === T) {
            l[N].selected = !0, i && (l[N].defaultSelected = !0);
            return;
          }
          _ === null && !l[N].disabled && (_ = l[N]);
        }
        _ !== null && (_.selected = !0);
      }
    }
    function Zf(e, t) {
      return ht({}, t, {
        value: void 0
      });
    }
    function $s(e, t) {
      var a = e;
      qy(t), a._wrapperState = {
        wasMultiple: !!t.multiple
      }, t.value !== void 0 && t.defaultValue !== void 0 && !Ro && (g("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://reactjs.org/link/controlled-components"), Ro = !0);
    }
    function Qy(e, t) {
      var a = e;
      a.multiple = !!t.multiple;
      var i = t.value;
      i != null ? gl(a, !!t.multiple, i, !1) : t.defaultValue != null && gl(a, !!t.multiple, t.defaultValue, !0);
    }
    function Gy(e, t) {
      var a = e, i = a._wrapperState.wasMultiple;
      a._wrapperState.wasMultiple = !!t.multiple;
      var l = t.value;
      l != null ? gl(a, !!t.multiple, l, !1) : i !== !!t.multiple && (t.defaultValue != null ? gl(a, !!t.multiple, t.defaultValue, !0) : gl(a, !!t.multiple, t.multiple ? [] : "", !1));
    }
    function Ky(e, t) {
      var a = e, i = t.value;
      i != null && gl(a, !!t.multiple, i, !1);
    }
    var Rv = !1;
    function Jf(e, t) {
      var a = e;
      if (t.dangerouslySetInnerHTML != null)
        throw new Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
      var i = ht({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: ia(a._wrapperState.initialValue)
      });
      return i;
    }
    function ed(e, t) {
      var a = e;
      qf("textarea", t), t.value !== void 0 && t.defaultValue !== void 0 && !Rv && (g("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://reactjs.org/link/controlled-components", aa() || "A component"), Rv = !0);
      var i = t.value;
      if (i == null) {
        var l = t.children, c = t.defaultValue;
        if (l != null) {
          g("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
          {
            if (c != null)
              throw new Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (In(l)) {
              if (l.length > 1)
                throw new Error("<textarea> can only have at most one child.");
              l = l[0];
            }
            c = l;
          }
        }
        c == null && (c = ""), i = c;
      }
      a._wrapperState = {
        initialValue: ii(i)
      };
    }
    function wv(e, t) {
      var a = e, i = ii(t.value), l = ii(t.defaultValue);
      if (i != null) {
        var c = ia(i);
        c !== a.value && (a.value = c), t.defaultValue == null && a.defaultValue !== c && (a.defaultValue = c);
      }
      l != null && (a.defaultValue = ia(l));
    }
    function kv(e, t) {
      var a = e, i = a.textContent;
      i === a._wrapperState.initialValue && i !== "" && i !== null && (a.value = i);
    }
    function Xy(e, t) {
      wv(e, t);
    }
    var li = "http://www.w3.org/1999/xhtml", td = "http://www.w3.org/1998/Math/MathML", nd = "http://www.w3.org/2000/svg";
    function rd(e) {
      switch (e) {
        case "svg":
          return nd;
        case "math":
          return td;
        default:
          return li;
      }
    }
    function ad(e, t) {
      return e == null || e === li ? rd(t) : e === nd && t === "foreignObject" ? li : e;
    }
    var Ov = function(e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, a, i, l) {
        MSApp.execUnsafeLocalFunction(function() {
          return e(t, a, i, l);
        });
      } : e;
    }, Is, Dv = Ov(function(e, t) {
      if (e.namespaceURI === nd && !("innerHTML" in e)) {
        Is = Is || document.createElement("div"), Is.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>";
        for (var a = Is.firstChild; e.firstChild; )
          e.removeChild(e.firstChild);
        for (; a.firstChild; )
          e.appendChild(a.firstChild);
        return;
      }
      e.innerHTML = t;
    }), Or = 1, ui = 3, bn = 8, si = 9, id = 11, Sl = function(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === ui) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }, mu = {
      animation: ["animationDelay", "animationDirection", "animationDuration", "animationFillMode", "animationIterationCount", "animationName", "animationPlayState", "animationTimingFunction"],
      background: ["backgroundAttachment", "backgroundClip", "backgroundColor", "backgroundImage", "backgroundOrigin", "backgroundPositionX", "backgroundPositionY", "backgroundRepeat", "backgroundSize"],
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth", "borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth", "borderLeftColor", "borderLeftStyle", "borderLeftWidth", "borderRightColor", "borderRightStyle", "borderRightWidth", "borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderBlockEnd: ["borderBlockEndColor", "borderBlockEndStyle", "borderBlockEndWidth"],
      borderBlockStart: ["borderBlockStartColor", "borderBlockStartStyle", "borderBlockStartWidth"],
      borderBottom: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth"],
      borderColor: ["borderBottomColor", "borderLeftColor", "borderRightColor", "borderTopColor"],
      borderImage: ["borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth"],
      borderInlineEnd: ["borderInlineEndColor", "borderInlineEndStyle", "borderInlineEndWidth"],
      borderInlineStart: ["borderInlineStartColor", "borderInlineStartStyle", "borderInlineStartWidth"],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: ["borderBottomLeftRadius", "borderBottomRightRadius", "borderTopLeftRadius", "borderTopRightRadius"],
      borderRight: ["borderRightColor", "borderRightStyle", "borderRightWidth"],
      borderStyle: ["borderBottomStyle", "borderLeftStyle", "borderRightStyle", "borderTopStyle"],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth"],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: ["fontFamily", "fontFeatureSettings", "fontKerning", "fontLanguageOverride", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition", "fontWeight", "lineHeight"],
      fontVariant: ["fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition"],
      gap: ["columnGap", "rowGap"],
      grid: ["gridAutoColumns", "gridAutoFlow", "gridAutoRows", "gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      gridArea: ["gridColumnEnd", "gridColumnStart", "gridRowEnd", "gridRowStart"],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: ["gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: ["maskClip", "maskComposite", "maskImage", "maskMode", "maskOrigin", "maskPositionX", "maskPositionY", "maskRepeat", "maskSize"],
      maskPosition: ["maskPositionX", "maskPositionY"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      textDecoration: ["textDecorationColor", "textDecorationLine", "textDecorationStyle"],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      transition: ["transitionDelay", "transitionDuration", "transitionProperty", "transitionTimingFunction"],
      wordWrap: ["overflowWrap"]
    }, yu = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      // SVG-related properties
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0
    };
    function Nv(e, t) {
      return e + t.charAt(0).toUpperCase() + t.substring(1);
    }
    var Mv = ["Webkit", "ms", "Moz", "O"];
    Object.keys(yu).forEach(function(e) {
      Mv.forEach(function(t) {
        yu[Nv(t, e)] = yu[e];
      });
    });
    function Ws(e, t, a) {
      var i = t == null || typeof t == "boolean" || t === "";
      return i ? "" : !a && typeof t == "number" && t !== 0 && !(yu.hasOwnProperty(e) && yu[e]) ? t + "px" : (dr(t, e), ("" + t).trim());
    }
    var _v = /([A-Z])/g, Lv = /^ms-/;
    function bl(e) {
      return e.replace(_v, "-$1").toLowerCase().replace(Lv, "-ms-");
    }
    var zv = function() {
    };
    {
      var Zy = /^(?:webkit|moz|o)[A-Z]/, Jy = /^-ms-/, Uv = /-(.)/g, od = /;\s*$/, Fa = {}, wo = {}, Av = !1, gu = !1, eg = function(e) {
        return e.replace(Uv, function(t, a) {
          return a.toUpperCase();
        });
      }, Fv = function(e) {
        Fa.hasOwnProperty(e) && Fa[e] || (Fa[e] = !0, g(
          "Unsupported style property %s. Did you mean %s?",
          e,
          // As Andi Smith suggests
          // (http://www.andismith.com/blog/2012/02/modernizr-prefixed/), an `-ms` prefix
          // is converted to lowercase `ms`.
          eg(e.replace(Jy, "ms-"))
        ));
      }, ld = function(e) {
        Fa.hasOwnProperty(e) && Fa[e] || (Fa[e] = !0, g("Unsupported vendor-prefixed style property %s. Did you mean %s?", e, e.charAt(0).toUpperCase() + e.slice(1)));
      }, ud = function(e, t) {
        wo.hasOwnProperty(t) && wo[t] || (wo[t] = !0, g(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, e, t.replace(od, "")));
      }, Pv = function(e, t) {
        Av || (Av = !0, g("`NaN` is an invalid value for the `%s` css style property.", e));
      }, jv = function(e, t) {
        gu || (gu = !0, g("`Infinity` is an invalid value for the `%s` css style property.", e));
      };
      zv = function(e, t) {
        e.indexOf("-") > -1 ? Fv(e) : Zy.test(e) ? ld(e) : od.test(t) && ud(e, t), typeof t == "number" && (isNaN(t) ? Pv(e, t) : isFinite(t) || jv(e, t));
      };
    }
    var Hv = zv;
    function tg(e) {
      {
        var t = "", a = "";
        for (var i in e)
          if (e.hasOwnProperty(i)) {
            var l = e[i];
            if (l != null) {
              var c = i.indexOf("--") === 0;
              t += a + (c ? i : bl(i)) + ":", t += Ws(i, l, c), a = ";";
            }
          }
        return t || null;
      }
    }
    function Vv(e, t) {
      var a = e.style;
      for (var i in t)
        if (t.hasOwnProperty(i)) {
          var l = i.indexOf("--") === 0;
          l || Hv(i, t[i]);
          var c = Ws(i, t[i], l);
          i === "float" && (i = "cssFloat"), l ? a.setProperty(i, c) : a[i] = c;
        }
    }
    function ng(e) {
      return e == null || typeof e == "boolean" || e === "";
    }
    function Bv(e) {
      var t = {};
      for (var a in e)
        for (var i = mu[a] || [a], l = 0; l < i.length; l++)
          t[i[l]] = a;
      return t;
    }
    function rg(e, t) {
      {
        if (!t)
          return;
        var a = Bv(e), i = Bv(t), l = {};
        for (var c in a) {
          var p = a[c], m = i[c];
          if (m && p !== m) {
            var S = p + "," + m;
            if (l[S])
              continue;
            l[S] = !0, g("%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", ng(e[p]) ? "Removing" : "Updating", p, m);
          }
        }
      }
    }
    var Oa = {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0
      // NOTE: menuitem's close tag should be omitted, but that causes problems.
    }, Su = ht({
      menuitem: !0
    }, Oa), $v = "__html";
    function Ys(e, t) {
      if (t) {
        if (Su[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw new Error(e + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null)
            throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
          if (typeof t.dangerouslySetInnerHTML != "object" || !($v in t.dangerouslySetInnerHTML))
            throw new Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        }
        if (!t.suppressContentEditableWarning && t.contentEditable && t.children != null && g("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."), t.style != null && typeof t.style != "object")
          throw new Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      }
    }
    function Fi(e, t) {
      if (e.indexOf("-") === -1)
        return typeof t.is == "string";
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
    var bu = {
      // HTML
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      // SVG
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    }, qs = {
      "aria-current": 0,
      // state
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      // state
      "aria-hidden": 0,
      // state
      "aria-invalid": 0,
      // state
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      // Widget Attributes
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      // Live Region Attributes
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      // Drag-and-Drop Attributes
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      // Relationship Attributes
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0
    }, El = {}, ag = new RegExp("^(aria)-[" + ge + "]*$"), Cl = new RegExp("^(aria)[A-Z][" + ge + "]*$");
    function sd(e, t) {
      {
        if (Rt.call(El, t) && El[t])
          return !0;
        if (Cl.test(t)) {
          var a = "aria-" + t.slice(4).toLowerCase(), i = qs.hasOwnProperty(a) ? a : null;
          if (i == null)
            return g("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), El[t] = !0, !0;
          if (t !== i)
            return g("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, i), El[t] = !0, !0;
        }
        if (ag.test(t)) {
          var l = t.toLowerCase(), c = qs.hasOwnProperty(l) ? l : null;
          if (c == null)
            return El[t] = !0, !1;
          if (t !== c)
            return g("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, c), El[t] = !0, !0;
        }
      }
      return !0;
    }
    function Eu(e, t) {
      {
        var a = [];
        for (var i in t) {
          var l = sd(e, i);
          l || a.push(i);
        }
        var c = a.map(function(p) {
          return "`" + p + "`";
        }).join(", ");
        a.length === 1 ? g("Invalid aria prop %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", c, e) : a.length > 1 && g("Invalid aria props %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", c, e);
      }
    }
    function cd(e, t) {
      Fi(e, t) || Eu(e, t);
    }
    var fd = !1;
    function Qs(e, t) {
      {
        if (e !== "input" && e !== "textarea" && e !== "select")
          return;
        t != null && t.value === null && !fd && (fd = !0, e === "select" && t.multiple ? g("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : g("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
      }
    }
    var ko = function() {
    };
    {
      var Wn = {}, dd = /^on./, Gs = /^on[^A-Z]/, Iv = new RegExp("^(aria)-[" + ge + "]*$"), Wv = new RegExp("^(aria)[A-Z][" + ge + "]*$");
      ko = function(e, t, a, i) {
        if (Rt.call(Wn, t) && Wn[t])
          return !0;
        var l = t.toLowerCase();
        if (l === "onfocusin" || l === "onfocusout")
          return g("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Wn[t] = !0, !0;
        if (i != null) {
          var c = i.registrationNameDependencies, p = i.possibleRegistrationNames;
          if (c.hasOwnProperty(t))
            return !0;
          var m = p.hasOwnProperty(l) ? p[l] : null;
          if (m != null)
            return g("Invalid event handler property `%s`. Did you mean `%s`?", t, m), Wn[t] = !0, !0;
          if (dd.test(t))
            return g("Unknown event handler property `%s`. It will be ignored.", t), Wn[t] = !0, !0;
        } else if (dd.test(t))
          return Gs.test(t) && g("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Wn[t] = !0, !0;
        if (Iv.test(t) || Wv.test(t))
          return !0;
        if (l === "innerhtml")
          return g("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Wn[t] = !0, !0;
        if (l === "aria")
          return g("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Wn[t] = !0, !0;
        if (l === "is" && a !== null && a !== void 0 && typeof a != "string")
          return g("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof a), Wn[t] = !0, !0;
        if (typeof a == "number" && isNaN(a))
          return g("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Wn[t] = !0, !0;
        var S = Zt(t), E = S !== null && S.type === Xt;
        if (bu.hasOwnProperty(l)) {
          var T = bu[l];
          if (T !== t)
            return g("Invalid DOM property `%s`. Did you mean `%s`?", t, T), Wn[t] = !0, !0;
        } else if (!E && t !== l)
          return g("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, l), Wn[t] = !0, !0;
        return typeof a == "boolean" && ft(t, a, S, !1) ? (a ? g('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', a, t, t, a, t) : g('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.', a, t, t, a, t, t, t), Wn[t] = !0, !0) : E ? !0 : ft(t, a, S, !1) ? (Wn[t] = !0, !1) : ((a === "false" || a === "true") && S !== null && S.type === Sn && (g("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", a, t, a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".', t, a), Wn[t] = !0), !0);
      };
    }
    var Yv = function(e, t, a) {
      {
        var i = [];
        for (var l in t) {
          var c = ko(e, l, t[l], a);
          c || i.push(l);
        }
        var p = i.map(function(m) {
          return "`" + m + "`";
        }).join(", ");
        i.length === 1 ? g("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", p, e) : i.length > 1 && g("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", p, e);
      }
    };
    function qv(e, t, a) {
      Fi(e, t) || Yv(e, t, a);
    }
    var pd = 1, Ks = 2, oa = 4, vd = pd | Ks | oa, Oo = null;
    function ig(e) {
      Oo !== null && g("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Oo = e;
    }
    function og() {
      Oo === null && g("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Oo = null;
    }
    function Cu(e) {
      return e === Oo;
    }
    function hd(e) {
      var t = e.target || e.srcElement || window;
      return t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === ui ? t.parentNode : t;
    }
    var Xs = null, Do = null, _t = null;
    function Zs(e) {
      var t = $l(e);
      if (t) {
        if (typeof Xs != "function")
          throw new Error("setRestoreImplementation() needs to be called to handle a target for controlled events. This error is likely caused by a bug in React. Please file an issue.");
        var a = t.stateNode;
        if (a) {
          var i = nm(a);
          Xs(t.stateNode, t.type, i);
        }
      }
    }
    function Js(e) {
      Xs = e;
    }
    function xl(e) {
      Do ? _t ? _t.push(e) : _t = [e] : Do = e;
    }
    function Qv() {
      return Do !== null || _t !== null;
    }
    function ec() {
      if (Do) {
        var e = Do, t = _t;
        if (Do = null, _t = null, Zs(e), t)
          for (var a = 0; a < t.length; a++)
            Zs(t[a]);
      }
    }
    var Tl = function(e, t) {
      return e(t);
    }, xu = function() {
    }, Pi = !1;
    function Gv() {
      var e = Qv();
      e && (xu(), ec());
    }
    function Kv(e, t, a) {
      if (Pi)
        return e(t, a);
      Pi = !0;
      try {
        return Tl(e, t, a);
      } finally {
        Pi = !1, Gv();
      }
    }
    function lg(e, t, a) {
      Tl = e, xu = a;
    }
    function Xv(e) {
      return e === "button" || e === "input" || e === "select" || e === "textarea";
    }
    function tc(e, t, a) {
      switch (e) {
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
          return !!(a.disabled && Xv(t));
        default:
          return !1;
      }
    }
    function ji(e, t) {
      var a = e.stateNode;
      if (a === null)
        return null;
      var i = nm(a);
      if (i === null)
        return null;
      var l = i[t];
      if (tc(t, e.type, i))
        return null;
      if (l && typeof l != "function")
        throw new Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof l + "` type.");
      return l;
    }
    var Tu = !1;
    if (Ze)
      try {
        var No = {};
        Object.defineProperty(No, "passive", {
          get: function() {
            Tu = !0;
          }
        }), window.addEventListener("test", No, No), window.removeEventListener("test", No, No);
      } catch {
        Tu = !1;
      }
    function nc(e, t, a, i, l, c, p, m, S) {
      var E = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(a, E);
      } catch (T) {
        this.onError(T);
      }
    }
    var rc = nc;
    if (typeof window < "u" && typeof window.dispatchEvent == "function" && typeof document < "u" && typeof document.createEvent == "function") {
      var md = document.createElement("react");
      rc = function(t, a, i, l, c, p, m, S, E) {
        if (typeof document > "u" || document === null)
          throw new Error("The `document` global was defined when React was initialized, but is not defined anymore. This can happen in a test environment if a component schedules an update from an asynchronous callback, but the test has already finished running. To solve this, you can either unmount the component at the end of your test (and ensure that any asynchronous operations get canceled in `componentWillUnmount`), or you can change the test itself to be asynchronous.");
        var T = document.createEvent("Event"), _ = !1, N = !0, V = window.event, $ = Object.getOwnPropertyDescriptor(window, "event");
        function K() {
          md.removeEventListener(X, We, !1), typeof window.event < "u" && window.hasOwnProperty("event") && (window.event = V);
        }
        var we = Array.prototype.slice.call(arguments, 3);
        function We() {
          _ = !0, K(), a.apply(i, we), N = !1;
        }
        var He, bt = !1, pt = !1;
        function A(F) {
          if (He = F.error, bt = !0, He === null && F.colno === 0 && F.lineno === 0 && (pt = !0), F.defaultPrevented && He != null && typeof He == "object")
            try {
              He._suppressLogging = !0;
            } catch {
            }
        }
        var X = "react-" + (t || "invokeguardedcallback");
        if (window.addEventListener("error", A), md.addEventListener(X, We, !1), T.initEvent(X, !1, !1), md.dispatchEvent(T), $ && Object.defineProperty(window, "event", $), _ && N && (bt ? pt && (He = new Error("A cross-origin error was thrown. React doesn't have access to the actual error object in development. See https://reactjs.org/link/crossorigin-error for more information.")) : He = new Error(`An error was thrown inside one of your components, but React doesn't know what it was. This is likely due to browser flakiness. React does its best to preserve the "Pause on exceptions" behavior of the DevTools, which requires some DEV-mode only tricks. It's possible that these don't work in your browser. Try triggering the error in production mode, or switching to a modern browser. If you suspect that this is actually an issue with React, please file an issue.`), this.onError(He)), window.removeEventListener("error", A), !_)
          return K(), nc.apply(this, arguments);
      };
    }
    var Zv = rc, Rl = !1, ac = null, wl = !1, Pa = null, Jv = {
      onError: function(e) {
        Rl = !0, ac = e;
      }
    };
    function Hi(e, t, a, i, l, c, p, m, S) {
      Rl = !1, ac = null, Zv.apply(Jv, arguments);
    }
    function ja(e, t, a, i, l, c, p, m, S) {
      if (Hi.apply(this, arguments), Rl) {
        var E = wu();
        wl || (wl = !0, Pa = E);
      }
    }
    function Ru() {
      if (wl) {
        var e = Pa;
        throw wl = !1, Pa = null, e;
      }
    }
    function ci() {
      return Rl;
    }
    function wu() {
      if (Rl) {
        var e = ac;
        return Rl = !1, ac = null, e;
      } else
        throw new Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    }
    function kl(e) {
      return e._reactInternals;
    }
    function ug(e) {
      return e._reactInternals !== void 0;
    }
    function Mo(e, t) {
      e._reactInternals = t;
    }
    var $e = (
      /*                      */
      0
    ), Da = (
      /*                */
      1
    ), Jt = (
      /*                    */
      2
    ), yt = (
      /*                       */
      4
    ), la = (
      /*                */
      16
    ), ua = (
      /*                 */
      32
    ), Wt = (
      /*                     */
      64
    ), Ve = (
      /*                   */
      128
    ), ur = (
      /*            */
      256
    ), sn = (
      /*                          */
      512
    ), Nn = (
      /*                     */
      1024
    ), Dr = (
      /*                      */
      2048
    ), Nr = (
      /*                    */
      4096
    ), En = (
      /*                   */
      8192
    ), Ol = (
      /*             */
      16384
    ), eh = (
      /*               */
      32767
    ), ku = (
      /*                   */
      32768
    ), An = (
      /*                */
      65536
    ), ic = (
      /* */
      131072
    ), Ha = (
      /*                       */
      1048576
    ), Dl = (
      /*                    */
      2097152
    ), fi = (
      /*                 */
      4194304
    ), oc = (
      /*                */
      8388608
    ), Vi = (
      /*               */
      16777216
    ), Va = (
      /*              */
      33554432
    ), Bi = (
      // TODO: Remove Update flag from before mutation phase by re-landing Visibility
      // flag logic (see #20043)
      yt | Nn | 0
    ), $i = Jt | yt | la | ua | sn | Nr | En, Ii = yt | Wt | sn | En, di = Dr | la, Cn = fi | oc | Dl, sa = y.ReactCurrentOwner;
    function Wr(e) {
      var t = e, a = e;
      if (e.alternate)
        for (; t.return; )
          t = t.return;
      else {
        var i = t;
        do
          t = i, (t.flags & (Jt | Nr)) !== $e && (a = t.return), i = t.return;
        while (i);
      }
      return t.tag === z ? a : null;
    }
    function Ba(e) {
      if (e.tag === ee) {
        var t = e.memoizedState;
        if (t === null) {
          var a = e.alternate;
          a !== null && (t = a.memoizedState);
        }
        if (t !== null)
          return t.dehydrated;
      }
      return null;
    }
    function $a(e) {
      return e.tag === z ? e.stateNode.containerInfo : null;
    }
    function _o(e) {
      return Wr(e) === e;
    }
    function th(e) {
      {
        var t = sa.current;
        if (t !== null && t.tag === D) {
          var a = t, i = a.stateNode;
          i._warnedAboutRefsInRender || g("%s is accessing isMounted inside its render() function. render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", ot(a) || "A component"), i._warnedAboutRefsInRender = !0;
        }
      }
      var l = kl(e);
      return l ? Wr(l) === l : !1;
    }
    function lc(e) {
      if (Wr(e) !== e)
        throw new Error("Unable to find node on an unmounted component.");
    }
    function uc(e) {
      var t = e.alternate;
      if (!t) {
        var a = Wr(e);
        if (a === null)
          throw new Error("Unable to find node on an unmounted component.");
        return a !== e ? null : e;
      }
      for (var i = e, l = t; ; ) {
        var c = i.return;
        if (c === null)
          break;
        var p = c.alternate;
        if (p === null) {
          var m = c.return;
          if (m !== null) {
            i = l = m;
            continue;
          }
          break;
        }
        if (c.child === p.child) {
          for (var S = c.child; S; ) {
            if (S === i)
              return lc(c), e;
            if (S === l)
              return lc(c), t;
            S = S.sibling;
          }
          throw new Error("Unable to find node on an unmounted component.");
        }
        if (i.return !== l.return)
          i = c, l = p;
        else {
          for (var E = !1, T = c.child; T; ) {
            if (T === i) {
              E = !0, i = c, l = p;
              break;
            }
            if (T === l) {
              E = !0, l = c, i = p;
              break;
            }
            T = T.sibling;
          }
          if (!E) {
            for (T = p.child; T; ) {
              if (T === i) {
                E = !0, i = p, l = c;
                break;
              }
              if (T === l) {
                E = !0, l = p, i = c;
                break;
              }
              T = T.sibling;
            }
            if (!E)
              throw new Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
          }
        }
        if (i.alternate !== l)
          throw new Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
      }
      if (i.tag !== z)
        throw new Error("Unable to find node on an unmounted component.");
      return i.stateNode.current === i ? e : t;
    }
    function Mr(e) {
      var t = uc(e);
      return t !== null ? _r(t) : null;
    }
    function _r(e) {
      if (e.tag === G || e.tag === J)
        return e;
      for (var t = e.child; t !== null; ) {
        var a = _r(t);
        if (a !== null)
          return a;
        t = t.sibling;
      }
      return null;
    }
    function Gt(e) {
      var t = uc(e);
      return t !== null ? ca(t) : null;
    }
    function ca(e) {
      if (e.tag === G || e.tag === J)
        return e;
      for (var t = e.child; t !== null; ) {
        if (t.tag !== q) {
          var a = ca(t);
          if (a !== null)
            return a;
        }
        t = t.sibling;
      }
      return null;
    }
    var yd = v.unstable_scheduleCallback, nh = v.unstable_cancelCallback, gd = v.unstable_shouldYield, Sd = v.unstable_requestPaint, Mn = v.unstable_now, sc = v.unstable_getCurrentPriorityLevel, Ou = v.unstable_ImmediatePriority, Wi = v.unstable_UserBlockingPriority, pi = v.unstable_NormalPriority, sg = v.unstable_LowPriority, Lo = v.unstable_IdlePriority, cc = v.unstable_yieldValue, rh = v.unstable_setDisableYieldValue, zo = null, dn = null, Re = null, Yr = !1, Lr = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u";
    function Nl(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u")
        return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled)
        return !0;
      if (!t.supportsFiber)
        return g("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://reactjs.org/link/react-devtools"), !0;
      try {
        Tt && (e = ht({}, e, {
          getLaneLabelMap: Uo,
          injectProfilingHooks: fa
        })), zo = t.inject(e), dn = t;
      } catch (a) {
        g("React instrumentation encountered an error: %s.", a);
      }
      return !!t.checkDCE;
    }
    function bd(e, t) {
      if (dn && typeof dn.onScheduleFiberRoot == "function")
        try {
          dn.onScheduleFiberRoot(zo, e, t);
        } catch (a) {
          Yr || (Yr = !0, g("React instrumentation encountered an error: %s", a));
        }
    }
    function Ed(e, t) {
      if (dn && typeof dn.onCommitFiberRoot == "function")
        try {
          var a = (e.current.flags & Ve) === Ve;
          if (it) {
            var i;
            switch (t) {
              case vr:
                i = Ou;
                break;
              case Wa:
                i = Wi;
                break;
              case da:
                i = pi;
                break;
              case pa:
                i = Lo;
                break;
              default:
                i = pi;
                break;
            }
            dn.onCommitFiberRoot(zo, e, i, a);
          }
        } catch (l) {
          Yr || (Yr = !0, g("React instrumentation encountered an error: %s", l));
        }
    }
    function Cd(e) {
      if (dn && typeof dn.onPostCommitFiberRoot == "function")
        try {
          dn.onPostCommitFiberRoot(zo, e);
        } catch (t) {
          Yr || (Yr = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function xd(e) {
      if (dn && typeof dn.onCommitFiberUnmount == "function")
        try {
          dn.onCommitFiberUnmount(zo, e);
        } catch (t) {
          Yr || (Yr = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function en(e) {
      if (typeof cc == "function" && (rh(e), R(e)), dn && typeof dn.setStrictMode == "function")
        try {
          dn.setStrictMode(zo, e);
        } catch (t) {
          Yr || (Yr = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function fa(e) {
      Re = e;
    }
    function Uo() {
      {
        for (var e = /* @__PURE__ */ new Map(), t = 1, a = 0; a < Po; a++) {
          var i = lh(t);
          e.set(t, i), t *= 2;
        }
        return e;
      }
    }
    function Td(e) {
      Re !== null && typeof Re.markCommitStarted == "function" && Re.markCommitStarted(e);
    }
    function Rd() {
      Re !== null && typeof Re.markCommitStopped == "function" && Re.markCommitStopped();
    }
    function qr(e) {
      Re !== null && typeof Re.markComponentRenderStarted == "function" && Re.markComponentRenderStarted(e);
    }
    function Qr() {
      Re !== null && typeof Re.markComponentRenderStopped == "function" && Re.markComponentRenderStopped();
    }
    function wd(e) {
      Re !== null && typeof Re.markComponentPassiveEffectMountStarted == "function" && Re.markComponentPassiveEffectMountStarted(e);
    }
    function ah() {
      Re !== null && typeof Re.markComponentPassiveEffectMountStopped == "function" && Re.markComponentPassiveEffectMountStopped();
    }
    function vi(e) {
      Re !== null && typeof Re.markComponentPassiveEffectUnmountStarted == "function" && Re.markComponentPassiveEffectUnmountStarted(e);
    }
    function Yi() {
      Re !== null && typeof Re.markComponentPassiveEffectUnmountStopped == "function" && Re.markComponentPassiveEffectUnmountStopped();
    }
    function fc(e) {
      Re !== null && typeof Re.markComponentLayoutEffectMountStarted == "function" && Re.markComponentLayoutEffectMountStarted(e);
    }
    function ih() {
      Re !== null && typeof Re.markComponentLayoutEffectMountStopped == "function" && Re.markComponentLayoutEffectMountStopped();
    }
    function Du(e) {
      Re !== null && typeof Re.markComponentLayoutEffectUnmountStarted == "function" && Re.markComponentLayoutEffectUnmountStarted(e);
    }
    function kd() {
      Re !== null && typeof Re.markComponentLayoutEffectUnmountStopped == "function" && Re.markComponentLayoutEffectUnmountStopped();
    }
    function Nu(e, t, a) {
      Re !== null && typeof Re.markComponentErrored == "function" && Re.markComponentErrored(e, t, a);
    }
    function Ia(e, t, a) {
      Re !== null && typeof Re.markComponentSuspended == "function" && Re.markComponentSuspended(e, t, a);
    }
    function Mu(e) {
      Re !== null && typeof Re.markLayoutEffectsStarted == "function" && Re.markLayoutEffectsStarted(e);
    }
    function _u() {
      Re !== null && typeof Re.markLayoutEffectsStopped == "function" && Re.markLayoutEffectsStopped();
    }
    function Ao(e) {
      Re !== null && typeof Re.markPassiveEffectsStarted == "function" && Re.markPassiveEffectsStarted(e);
    }
    function Od() {
      Re !== null && typeof Re.markPassiveEffectsStopped == "function" && Re.markPassiveEffectsStopped();
    }
    function Fo(e) {
      Re !== null && typeof Re.markRenderStarted == "function" && Re.markRenderStarted(e);
    }
    function oh() {
      Re !== null && typeof Re.markRenderYielded == "function" && Re.markRenderYielded();
    }
    function dc() {
      Re !== null && typeof Re.markRenderStopped == "function" && Re.markRenderStopped();
    }
    function tn(e) {
      Re !== null && typeof Re.markRenderScheduled == "function" && Re.markRenderScheduled(e);
    }
    function pc(e, t) {
      Re !== null && typeof Re.markForceUpdateScheduled == "function" && Re.markForceUpdateScheduled(e, t);
    }
    function Lu(e, t) {
      Re !== null && typeof Re.markStateUpdateScheduled == "function" && Re.markStateUpdateScheduled(e, t);
    }
    var Ie = (
      /*                         */
      0
    ), ct = (
      /*                 */
      1
    ), wt = (
      /*                    */
      2
    ), At = (
      /*               */
      8
    ), kt = (
      /*              */
      16
    ), xn = Math.clz32 ? Math.clz32 : zu, Fn = Math.log, vc = Math.LN2;
    function zu(e) {
      var t = e >>> 0;
      return t === 0 ? 32 : 31 - (Fn(t) / vc | 0) | 0;
    }
    var Po = 31, re = (
      /*                        */
      0
    ), xt = (
      /*                          */
      0
    ), Qe = (
      /*                        */
      1
    ), qi = (
      /*    */
      2
    ), Na = (
      /*             */
      4
    ), sr = (
      /*            */
      8
    ), pn = (
      /*                     */
      16
    ), hi = (
      /*                */
      32
    ), Qi = (
      /*                       */
      4194240
    ), jo = (
      /*                        */
      64
    ), hc = (
      /*                        */
      128
    ), mc = (
      /*                        */
      256
    ), yc = (
      /*                        */
      512
    ), gc = (
      /*                        */
      1024
    ), Sc = (
      /*                        */
      2048
    ), bc = (
      /*                        */
      4096
    ), Ec = (
      /*                        */
      8192
    ), Cc = (
      /*                        */
      16384
    ), Ho = (
      /*                       */
      32768
    ), xc = (
      /*                       */
      65536
    ), Ml = (
      /*                       */
      131072
    ), _l = (
      /*                       */
      262144
    ), Tc = (
      /*                       */
      524288
    ), Uu = (
      /*                       */
      1048576
    ), Rc = (
      /*                       */
      2097152
    ), Au = (
      /*                            */
      130023424
    ), Vo = (
      /*                             */
      4194304
    ), wc = (
      /*                             */
      8388608
    ), Fu = (
      /*                             */
      16777216
    ), kc = (
      /*                             */
      33554432
    ), Oc = (
      /*                             */
      67108864
    ), Dd = Vo, Pu = (
      /*          */
      134217728
    ), Nd = (
      /*                          */
      268435455
    ), ju = (
      /*               */
      268435456
    ), Bo = (
      /*                        */
      536870912
    ), zr = (
      /*                   */
      1073741824
    );
    function lh(e) {
      {
        if (e & Qe)
          return "Sync";
        if (e & qi)
          return "InputContinuousHydration";
        if (e & Na)
          return "InputContinuous";
        if (e & sr)
          return "DefaultHydration";
        if (e & pn)
          return "Default";
        if (e & hi)
          return "TransitionHydration";
        if (e & Qi)
          return "Transition";
        if (e & Au)
          return "Retry";
        if (e & Pu)
          return "SelectiveHydration";
        if (e & ju)
          return "IdleHydration";
        if (e & Bo)
          return "Idle";
        if (e & zr)
          return "Offscreen";
      }
    }
    var Bt = -1, $o = jo, Dc = Vo;
    function Hu(e) {
      switch (Gi(e)) {
        case Qe:
          return Qe;
        case qi:
          return qi;
        case Na:
          return Na;
        case sr:
          return sr;
        case pn:
          return pn;
        case hi:
          return hi;
        case jo:
        case hc:
        case mc:
        case yc:
        case gc:
        case Sc:
        case bc:
        case Ec:
        case Cc:
        case Ho:
        case xc:
        case Ml:
        case _l:
        case Tc:
        case Uu:
        case Rc:
          return e & Qi;
        case Vo:
        case wc:
        case Fu:
        case kc:
        case Oc:
          return e & Au;
        case Pu:
          return Pu;
        case ju:
          return ju;
        case Bo:
          return Bo;
        case zr:
          return zr;
        default:
          return g("Should have found matching lanes. This is a bug in React."), e;
      }
    }
    function Nc(e, t) {
      var a = e.pendingLanes;
      if (a === re)
        return re;
      var i = re, l = e.suspendedLanes, c = e.pingedLanes, p = a & Nd;
      if (p !== re) {
        var m = p & ~l;
        if (m !== re)
          i = Hu(m);
        else {
          var S = p & c;
          S !== re && (i = Hu(S));
        }
      } else {
        var E = a & ~l;
        E !== re ? i = Hu(E) : c !== re && (i = Hu(c));
      }
      if (i === re)
        return re;
      if (t !== re && t !== i && // If we already suspended with a delay, then interrupting is fine. Don't
      // bother waiting until the root is complete.
      (t & l) === re) {
        var T = Gi(i), _ = Gi(t);
        if (
          // Tests whether the next lane is equal or lower priority than the wip
          // one. This works because the bits decrease in priority as you go left.
          T >= _ || // Default priority updates should not interrupt transition updates. The
          // only difference between default updates and transition updates is that
          // default updates do not support refresh transitions.
          T === pn && (_ & Qi) !== re
        )
          return t;
      }
      (i & Na) !== re && (i |= a & pn);
      var N = e.entangledLanes;
      if (N !== re)
        for (var V = e.entanglements, $ = i & N; $ > 0; ) {
          var K = Tn($), we = 1 << K;
          i |= V[K], $ &= ~we;
        }
      return i;
    }
    function Ma(e, t) {
      for (var a = e.eventTimes, i = Bt; t > 0; ) {
        var l = Tn(t), c = 1 << l, p = a[l];
        p > i && (i = p), t &= ~c;
      }
      return i;
    }
    function Md(e, t) {
      switch (e) {
        case Qe:
        case qi:
        case Na:
          return t + 250;
        case sr:
        case pn:
        case hi:
        case jo:
        case hc:
        case mc:
        case yc:
        case gc:
        case Sc:
        case bc:
        case Ec:
        case Cc:
        case Ho:
        case xc:
        case Ml:
        case _l:
        case Tc:
        case Uu:
        case Rc:
          return t + 5e3;
        case Vo:
        case wc:
        case Fu:
        case kc:
        case Oc:
          return Bt;
        case Pu:
        case ju:
        case Bo:
        case zr:
          return Bt;
        default:
          return g("Should have found matching lanes. This is a bug in React."), Bt;
      }
    }
    function Mc(e, t) {
      for (var a = e.pendingLanes, i = e.suspendedLanes, l = e.pingedLanes, c = e.expirationTimes, p = a; p > 0; ) {
        var m = Tn(p), S = 1 << m, E = c[m];
        E === Bt ? ((S & i) === re || (S & l) !== re) && (c[m] = Md(S, t)) : E <= t && (e.expiredLanes |= S), p &= ~S;
      }
    }
    function uh(e) {
      return Hu(e.pendingLanes);
    }
    function _c(e) {
      var t = e.pendingLanes & ~zr;
      return t !== re ? t : t & zr ? zr : re;
    }
    function sh(e) {
      return (e & Qe) !== re;
    }
    function Vu(e) {
      return (e & Nd) !== re;
    }
    function Io(e) {
      return (e & Au) === e;
    }
    function _d(e) {
      var t = Qe | Na | pn;
      return (e & t) === re;
    }
    function Ld(e) {
      return (e & Qi) === e;
    }
    function Lc(e, t) {
      var a = qi | Na | sr | pn;
      return (t & a) !== re;
    }
    function ch(e, t) {
      return (t & e.expiredLanes) !== re;
    }
    function zd(e) {
      return (e & Qi) !== re;
    }
    function Ud() {
      var e = $o;
      return $o <<= 1, ($o & Qi) === re && ($o = jo), e;
    }
    function fh() {
      var e = Dc;
      return Dc <<= 1, (Dc & Au) === re && (Dc = Vo), e;
    }
    function Gi(e) {
      return e & -e;
    }
    function Bu(e) {
      return Gi(e);
    }
    function Tn(e) {
      return 31 - xn(e);
    }
    function Yn(e) {
      return Tn(e);
    }
    function Ur(e, t) {
      return (e & t) !== re;
    }
    function Wo(e, t) {
      return (e & t) === t;
    }
    function lt(e, t) {
      return e | t;
    }
    function $u(e, t) {
      return e & ~t;
    }
    function Ad(e, t) {
      return e & t;
    }
    function dh(e) {
      return e;
    }
    function ph(e, t) {
      return e !== xt && e < t ? e : t;
    }
    function Iu(e) {
      for (var t = [], a = 0; a < Po; a++)
        t.push(e);
      return t;
    }
    function Ll(e, t, a) {
      e.pendingLanes |= t, t !== Bo && (e.suspendedLanes = re, e.pingedLanes = re);
      var i = e.eventTimes, l = Yn(t);
      i[l] = a;
    }
    function vh(e, t) {
      e.suspendedLanes |= t, e.pingedLanes &= ~t;
      for (var a = e.expirationTimes, i = t; i > 0; ) {
        var l = Tn(i), c = 1 << l;
        a[l] = Bt, i &= ~c;
      }
    }
    function zc(e, t, a) {
      e.pingedLanes |= e.suspendedLanes & t;
    }
    function Fd(e, t) {
      var a = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = re, e.pingedLanes = re, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t;
      for (var i = e.entanglements, l = e.eventTimes, c = e.expirationTimes, p = a; p > 0; ) {
        var m = Tn(p), S = 1 << m;
        i[m] = re, l[m] = Bt, c[m] = Bt, p &= ~S;
      }
    }
    function Uc(e, t) {
      for (var a = e.entangledLanes |= t, i = e.entanglements, l = a; l; ) {
        var c = Tn(l), p = 1 << c;
        // Is this one of the newly entangled lanes?
        p & t | // Is this lane transitively entangled with the newly entangled lanes?
        i[c] & t && (i[c] |= t), l &= ~p;
      }
    }
    function Pd(e, t) {
      var a = Gi(t), i;
      switch (a) {
        case Na:
          i = qi;
          break;
        case pn:
          i = sr;
          break;
        case jo:
        case hc:
        case mc:
        case yc:
        case gc:
        case Sc:
        case bc:
        case Ec:
        case Cc:
        case Ho:
        case xc:
        case Ml:
        case _l:
        case Tc:
        case Uu:
        case Rc:
        case Vo:
        case wc:
        case Fu:
        case kc:
        case Oc:
          i = hi;
          break;
        case Bo:
          i = ju;
          break;
        default:
          i = xt;
          break;
      }
      return (i & (e.suspendedLanes | t)) !== xt ? xt : i;
    }
    function Wu(e, t, a) {
      if (Lr)
        for (var i = e.pendingUpdatersLaneMap; a > 0; ) {
          var l = Yn(a), c = 1 << l, p = i[l];
          p.add(t), a &= ~c;
        }
    }
    function hh(e, t) {
      if (Lr)
        for (var a = e.pendingUpdatersLaneMap, i = e.memoizedUpdaters; t > 0; ) {
          var l = Yn(t), c = 1 << l, p = a[l];
          p.size > 0 && (p.forEach(function(m) {
            var S = m.alternate;
            (S === null || !i.has(S)) && i.add(m);
          }), p.clear()), t &= ~c;
        }
    }
    function jd(e, t) {
      return null;
    }
    var vr = Qe, Wa = Na, da = pn, pa = Bo, Yu = xt;
    function va() {
      return Yu;
    }
    function Rn(e) {
      Yu = e;
    }
    function mh(e, t) {
      var a = Yu;
      try {
        return Yu = e, t();
      } finally {
        Yu = a;
      }
    }
    function yh(e, t) {
      return e !== 0 && e < t ? e : t;
    }
    function qu(e, t) {
      return e > t ? e : t;
    }
    function Pn(e, t) {
      return e !== 0 && e < t;
    }
    function gh(e) {
      var t = Gi(e);
      return Pn(vr, t) ? Pn(Wa, t) ? Vu(t) ? da : pa : Wa : vr;
    }
    function Ac(e) {
      var t = e.current.memoizedState;
      return t.isDehydrated;
    }
    var Qu;
    function cr(e) {
      Qu = e;
    }
    function cg(e) {
      Qu(e);
    }
    var _e;
    function zl(e) {
      _e = e;
    }
    var Fc;
    function Sh(e) {
      Fc = e;
    }
    var bh;
    function Gu(e) {
      bh = e;
    }
    var Ku;
    function Hd(e) {
      Ku = e;
    }
    var Pc = !1, Xu = [], mi = null, Ya = null, qa = null, vn = /* @__PURE__ */ new Map(), hr = /* @__PURE__ */ new Map(), mr = [], Eh = [
      "mousedown",
      "mouseup",
      "touchcancel",
      "touchend",
      "touchstart",
      "auxclick",
      "dblclick",
      "pointercancel",
      "pointerdown",
      "pointerup",
      "dragend",
      "dragstart",
      "drop",
      "compositionend",
      "compositionstart",
      "keydown",
      "keypress",
      "keyup",
      "input",
      "textInput",
      // Intentionally camelCase
      "copy",
      "cut",
      "paste",
      "click",
      "change",
      "contextmenu",
      "reset",
      "submit"
    ];
    function Ch(e) {
      return Eh.indexOf(e) > -1;
    }
    function _a(e, t, a, i, l) {
      return {
        blockedOn: e,
        domEventName: t,
        eventSystemFlags: a,
        nativeEvent: l,
        targetContainers: [i]
      };
    }
    function Vd(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          mi = null;
          break;
        case "dragenter":
        case "dragleave":
          Ya = null;
          break;
        case "mouseover":
        case "mouseout":
          qa = null;
          break;
        case "pointerover":
        case "pointerout": {
          var a = t.pointerId;
          vn.delete(a);
          break;
        }
        case "gotpointercapture":
        case "lostpointercapture": {
          var i = t.pointerId;
          hr.delete(i);
          break;
        }
      }
    }
    function Ar(e, t, a, i, l, c) {
      if (e === null || e.nativeEvent !== c) {
        var p = _a(t, a, i, l, c);
        if (t !== null) {
          var m = $l(t);
          m !== null && _e(m);
        }
        return p;
      }
      e.eventSystemFlags |= i;
      var S = e.targetContainers;
      return l !== null && S.indexOf(l) === -1 && S.push(l), e;
    }
    function fg(e, t, a, i, l) {
      switch (t) {
        case "focusin": {
          var c = l;
          return mi = Ar(mi, e, t, a, i, c), !0;
        }
        case "dragenter": {
          var p = l;
          return Ya = Ar(Ya, e, t, a, i, p), !0;
        }
        case "mouseover": {
          var m = l;
          return qa = Ar(qa, e, t, a, i, m), !0;
        }
        case "pointerover": {
          var S = l, E = S.pointerId;
          return vn.set(E, Ar(vn.get(E) || null, e, t, a, i, S)), !0;
        }
        case "gotpointercapture": {
          var T = l, _ = T.pointerId;
          return hr.set(_, Ar(hr.get(_) || null, e, t, a, i, T)), !0;
        }
      }
      return !1;
    }
    function Bd(e) {
      var t = ss(e.target);
      if (t !== null) {
        var a = Wr(t);
        if (a !== null) {
          var i = a.tag;
          if (i === ee) {
            var l = Ba(a);
            if (l !== null) {
              e.blockedOn = l, Ku(e.priority, function() {
                Fc(a);
              });
              return;
            }
          } else if (i === z) {
            var c = a.stateNode;
            if (Ac(c)) {
              e.blockedOn = $a(a);
              return;
            }
          }
        }
      }
      e.blockedOn = null;
    }
    function xh(e) {
      for (var t = bh(), a = {
        blockedOn: null,
        target: e,
        priority: t
      }, i = 0; i < mr.length && Pn(t, mr[i].priority); i++)
        ;
      mr.splice(i, 0, a), i === 0 && Bd(a);
    }
    function Zu(e) {
      if (e.blockedOn !== null)
        return !1;
      for (var t = e.targetContainers; t.length > 0; ) {
        var a = t[0], i = Al(e.domEventName, e.eventSystemFlags, a, e.nativeEvent);
        if (i === null) {
          var l = e.nativeEvent, c = new l.constructor(l.type, l);
          ig(c), l.target.dispatchEvent(c), og();
        } else {
          var p = $l(i);
          return p !== null && _e(p), e.blockedOn = i, !1;
        }
        t.shift();
      }
      return !0;
    }
    function $d(e, t, a) {
      Zu(e) && a.delete(t);
    }
    function dg() {
      Pc = !1, mi !== null && Zu(mi) && (mi = null), Ya !== null && Zu(Ya) && (Ya = null), qa !== null && Zu(qa) && (qa = null), vn.forEach($d), hr.forEach($d);
    }
    function Ki(e, t) {
      e.blockedOn === t && (e.blockedOn = null, Pc || (Pc = !0, v.unstable_scheduleCallback(v.unstable_NormalPriority, dg)));
    }
    function Yo(e) {
      if (Xu.length > 0) {
        Ki(Xu[0], e);
        for (var t = 1; t < Xu.length; t++) {
          var a = Xu[t];
          a.blockedOn === e && (a.blockedOn = null);
        }
      }
      mi !== null && Ki(mi, e), Ya !== null && Ki(Ya, e), qa !== null && Ki(qa, e);
      var i = function(m) {
        return Ki(m, e);
      };
      vn.forEach(i), hr.forEach(i);
      for (var l = 0; l < mr.length; l++) {
        var c = mr[l];
        c.blockedOn === e && (c.blockedOn = null);
      }
      for (; mr.length > 0; ) {
        var p = mr[0];
        if (p.blockedOn !== null)
          break;
        Bd(p), p.blockedOn === null && mr.shift();
      }
    }
    var qn = y.ReactCurrentBatchConfig, gt = !0;
    function _n(e) {
      gt = !!e;
    }
    function wn() {
      return gt;
    }
    function Qn(e, t, a) {
      var i = jc(t), l;
      switch (i) {
        case vr:
          l = Gr;
          break;
        case Wa:
          l = Ul;
          break;
        case da:
        default:
          l = hn;
          break;
      }
      return l.bind(null, t, a, e);
    }
    function Gr(e, t, a, i) {
      var l = va(), c = qn.transition;
      qn.transition = null;
      try {
        Rn(vr), hn(e, t, a, i);
      } finally {
        Rn(l), qn.transition = c;
      }
    }
    function Ul(e, t, a, i) {
      var l = va(), c = qn.transition;
      qn.transition = null;
      try {
        Rn(Wa), hn(e, t, a, i);
      } finally {
        Rn(l), qn.transition = c;
      }
    }
    function hn(e, t, a, i) {
      gt && Ju(e, t, a, i);
    }
    function Ju(e, t, a, i) {
      var l = Al(e, t, a, i);
      if (l === null) {
        Dg(e, t, i, Qa, a), Vd(e, i);
        return;
      }
      if (fg(l, e, t, a, i)) {
        i.stopPropagation();
        return;
      }
      if (Vd(e, i), t & oa && Ch(e)) {
        for (; l !== null; ) {
          var c = $l(l);
          c !== null && cg(c);
          var p = Al(e, t, a, i);
          if (p === null && Dg(e, t, i, Qa, a), p === l)
            break;
          l = p;
        }
        l !== null && i.stopPropagation();
        return;
      }
      Dg(e, t, i, null, a);
    }
    var Qa = null;
    function Al(e, t, a, i) {
      Qa = null;
      var l = hd(i), c = ss(l);
      if (c !== null) {
        var p = Wr(c);
        if (p === null)
          c = null;
        else {
          var m = p.tag;
          if (m === ee) {
            var S = Ba(p);
            if (S !== null)
              return S;
            c = null;
          } else if (m === z) {
            var E = p.stateNode;
            if (Ac(E))
              return $a(p);
            c = null;
          } else p !== c && (c = null);
        }
      }
      return Qa = c, null;
    }
    function jc(e) {
      switch (e) {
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
        case "resize":
        case "seeked":
        case "submit":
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
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return vr;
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
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return Wa;
        case "message": {
          var t = sc();
          switch (t) {
            case Ou:
              return vr;
            case Wi:
              return Wa;
            case pi:
            case sg:
              return da;
            case Lo:
              return pa;
            default:
              return da;
          }
        }
        default:
          return da;
      }
    }
    function es(e, t, a) {
      return e.addEventListener(t, a, !1), a;
    }
    function Fr(e, t, a) {
      return e.addEventListener(t, a, !0), a;
    }
    function Id(e, t, a, i) {
      return e.addEventListener(t, a, {
        capture: !0,
        passive: i
      }), a;
    }
    function Fl(e, t, a, i) {
      return e.addEventListener(t, a, {
        passive: i
      }), a;
    }
    var Kr = null, Pl = null, qo = null;
    function Xi(e) {
      return Kr = e, Pl = ts(), !0;
    }
    function Hc() {
      Kr = null, Pl = null, qo = null;
    }
    function yi() {
      if (qo)
        return qo;
      var e, t = Pl, a = t.length, i, l = ts(), c = l.length;
      for (e = 0; e < a && t[e] === l[e]; e++)
        ;
      var p = a - e;
      for (i = 1; i <= p && t[a - i] === l[c - i]; i++)
        ;
      var m = i > 1 ? 1 - i : void 0;
      return qo = l.slice(e, m), qo;
    }
    function ts() {
      return "value" in Kr ? Kr.value : Kr.textContent;
    }
    function Zi(e) {
      var t, a = e.keyCode;
      return "charCode" in e ? (t = e.charCode, t === 0 && a === 13 && (t = 13)) : t = a, t === 10 && (t = 13), t >= 32 || t === 13 ? t : 0;
    }
    function jl() {
      return !0;
    }
    function ns() {
      return !1;
    }
    function fr(e) {
      function t(a, i, l, c, p) {
        this._reactName = a, this._targetInst = l, this.type = i, this.nativeEvent = c, this.target = p, this.currentTarget = null;
        for (var m in e)
          if (e.hasOwnProperty(m)) {
            var S = e[m];
            S ? this[m] = S(c) : this[m] = c[m];
          }
        var E = c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1;
        return E ? this.isDefaultPrevented = jl : this.isDefaultPrevented = ns, this.isPropagationStopped = ns, this;
      }
      return ht(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = jl);
        },
        stopPropagation: function() {
          var a = this.nativeEvent;
          a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = jl);
        },
        /**
         * We release all dispatched `SyntheticEvent`s after each event loop, adding
         * them back into the pool. This allows a way to hold onto a reference that
         * won't be added back into the pool.
         */
        persist: function() {
        },
        /**
         * Checks if this event should be released back into the pool.
         *
         * @return {boolean} True if this should not be released, false otherwise.
         */
        isPersistent: jl
      }), t;
    }
    var kn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Ga = fr(kn), yr = ht({}, kn, {
      view: 0,
      detail: 0
    }), Pr = fr(yr), Vc, rs, Qo;
    function pg(e) {
      e !== Qo && (Qo && e.type === "mousemove" ? (Vc = e.screenX - Qo.screenX, rs = e.screenY - Qo.screenY) : (Vc = 0, rs = 0), Qo = e);
    }
    var La = ht({}, yr, {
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
      getModifierState: Kt,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (pg(e), Vc);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : rs;
      }
    }), Wd = fr(La), Yd = ht({}, La, {
      dataTransfer: 0
    }), Go = fr(Yd), qd = ht({}, yr, {
      relatedTarget: 0
    }), gi = fr(qd), Th = ht({}, kn, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Rh = fr(Th), Qd = ht({}, kn, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), Bc = fr(Qd), vg = ht({}, kn, {
      data: 0
    }), wh = fr(vg), kh = wh, Oh = {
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
      MozPrintableKey: "Unidentified"
    }, Ko = {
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
      224: "Meta"
    };
    function hg(e) {
      if (e.key) {
        var t = Oh[e.key] || e.key;
        if (t !== "Unidentified")
          return t;
      }
      if (e.type === "keypress") {
        var a = Zi(e);
        return a === 13 ? "Enter" : String.fromCharCode(a);
      }
      return e.type === "keydown" || e.type === "keyup" ? Ko[e.keyCode] || "Unidentified" : "";
    }
    var Hl = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function Dh(e) {
      var t = this, a = t.nativeEvent;
      if (a.getModifierState)
        return a.getModifierState(e);
      var i = Hl[e];
      return i ? !!a[i] : !1;
    }
    function Kt(e) {
      return Dh;
    }
    var mg = ht({}, yr, {
      key: hg,
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Kt,
      // Legacy Interface
      charCode: function(e) {
        return e.type === "keypress" ? Zi(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Zi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), Nh = fr(mg), yg = ht({}, La, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), Mh = fr(yg), _h = ht({}, yr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Kt
    }), Lh = fr(_h), gg = ht({}, kn, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), ha = fr(gg), Gd = ht({}, La, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : (
          // Fallback to `wheelDeltaX` for Webkit and normalize (right is positive).
          "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        );
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : (
          // Fallback to `wheelDeltaY` for Webkit and normalize (down is positive).
          "wheelDeltaY" in e ? -e.wheelDeltaY : (
            // Fallback to `wheelDelta` for IE<9 and normalize (down is positive).
            "wheelDelta" in e ? -e.wheelDelta : 0
          )
        );
      },
      deltaZ: 0,
      // Browsers without "deltaMode" is reporting in raw wheel delta where one
      // notch on the scroll is always +/- 120, roughly equivalent to pixels.
      // A good approximation of DOM_DELTA_LINE (1) is 5% of viewport size or
      // ~40 pixels, for DOM_DELTA_SCREEN (2) it is 87.5% of viewport size.
      deltaMode: 0
    }), Sg = fr(Gd), Ji = [9, 13, 27, 32], as = 229, Si = Ze && "CompositionEvent" in window, eo = null;
    Ze && "documentMode" in document && (eo = document.documentMode);
    var Kd = Ze && "TextEvent" in window && !eo, $c = Ze && (!Si || eo && eo > 8 && eo <= 11), zh = 32, Ic = String.fromCharCode(zh);
    function bg() {
      an("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), an("onCompositionEnd", ["compositionend", "focusout", "keydown", "keypress", "keyup", "mousedown"]), an("onCompositionStart", ["compositionstart", "focusout", "keydown", "keypress", "keyup", "mousedown"]), an("onCompositionUpdate", ["compositionupdate", "focusout", "keydown", "keypress", "keyup", "mousedown"]);
    }
    var Xd = !1;
    function Uh(e) {
      return (e.ctrlKey || e.altKey || e.metaKey) && // ctrlKey && altKey is equivalent to AltGr, and is not a command.
      !(e.ctrlKey && e.altKey);
    }
    function Wc(e) {
      switch (e) {
        case "compositionstart":
          return "onCompositionStart";
        case "compositionend":
          return "onCompositionEnd";
        case "compositionupdate":
          return "onCompositionUpdate";
      }
    }
    function Yc(e, t) {
      return e === "keydown" && t.keyCode === as;
    }
    function Zd(e, t) {
      switch (e) {
        case "keyup":
          return Ji.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== as;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function qc(e) {
      var t = e.detail;
      return typeof t == "object" && "data" in t ? t.data : null;
    }
    function Ah(e) {
      return e.locale === "ko";
    }
    var Xo = !1;
    function Jd(e, t, a, i, l) {
      var c, p;
      if (Si ? c = Wc(t) : Xo ? Zd(t, i) && (c = "onCompositionEnd") : Yc(t, i) && (c = "onCompositionStart"), !c)
        return null;
      $c && !Ah(i) && (!Xo && c === "onCompositionStart" ? Xo = Xi(l) : c === "onCompositionEnd" && Xo && (p = yi()));
      var m = $h(a, c);
      if (m.length > 0) {
        var S = new wh(c, t, null, i, l);
        if (e.push({
          event: S,
          listeners: m
        }), p)
          S.data = p;
        else {
          var E = qc(i);
          E !== null && (S.data = E);
        }
      }
    }
    function Qc(e, t) {
      switch (e) {
        case "compositionend":
          return qc(t);
        case "keypress":
          var a = t.which;
          return a !== zh ? null : (Xd = !0, Ic);
        case "textInput":
          var i = t.data;
          return i === Ic && Xd ? null : i;
        default:
          return null;
      }
    }
    function ep(e, t) {
      if (Xo) {
        if (e === "compositionend" || !Si && Zd(e, t)) {
          var a = yi();
          return Hc(), Xo = !1, a;
        }
        return null;
      }
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!Uh(t)) {
            if (t.char && t.char.length > 1)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return $c && !Ah(t) ? null : t.data;
        default:
          return null;
      }
    }
    function Gc(e, t, a, i, l) {
      var c;
      if (Kd ? c = Qc(t, i) : c = ep(t, i), !c)
        return null;
      var p = $h(a, "onBeforeInput");
      if (p.length > 0) {
        var m = new kh("onBeforeInput", "beforeinput", null, i, l);
        e.push({
          event: m,
          listeners: p
        }), m.data = c;
      }
    }
    function Fh(e, t, a, i, l, c, p) {
      Jd(e, t, a, i, l), Gc(e, t, a, i, l);
    }
    var Eg = {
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
      week: !0
    };
    function is(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!Eg[e.type] : t === "textarea";
    }
    /**
     * Checks if an event is supported in the current execution environment.
     *
     * NOTE: This will not work correctly for non-generic events such as `change`,
     * `reset`, `load`, `error`, and `select`.
     *
     * Borrows from Modernizr.
     *
     * @param {string} eventNameSuffix Event name, e.g. "click".
     * @return {boolean} True if the event is supported.
     * @internal
     * @license Modernizr 3.0.0pre (Custom Build) | MIT
     */
    function Cg(e) {
      if (!Ze)
        return !1;
      var t = "on" + e, a = t in document;
      if (!a) {
        var i = document.createElement("div");
        i.setAttribute(t, "return;"), a = typeof i[t] == "function";
      }
      return a;
    }
    function os() {
      an("onChange", ["change", "click", "focusin", "focusout", "input", "keydown", "keyup", "selectionchange"]);
    }
    function Ph(e, t, a, i) {
      xl(i);
      var l = $h(t, "onChange");
      if (l.length > 0) {
        var c = new Ga("onChange", "change", null, a, i);
        e.push({
          event: c,
          listeners: l
        });
      }
    }
    var to = null, n = null;
    function r(e) {
      var t = e.nodeName && e.nodeName.toLowerCase();
      return t === "select" || t === "input" && e.type === "file";
    }
    function o(e) {
      var t = [];
      Ph(t, n, e, hd(e)), Kv(u, t);
    }
    function u(e) {
      G0(e, 0);
    }
    function d(e) {
      var t = tf(e);
      if (Co(t))
        return e;
    }
    function h(e, t) {
      if (e === "change")
        return t;
    }
    var b = !1;
    Ze && (b = Cg("input") && (!document.documentMode || document.documentMode > 9));
    function w(e, t) {
      to = e, n = t, to.attachEvent("onpropertychange", B);
    }
    function O() {
      to && (to.detachEvent("onpropertychange", B), to = null, n = null);
    }
    function B(e) {
      e.propertyName === "value" && d(n) && o(e);
    }
    function le(e, t, a) {
      e === "focusin" ? (O(), w(t, a)) : e === "focusout" && O();
    }
    function ce(e, t) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return d(n);
    }
    function ae(e) {
      var t = e.nodeName;
      return t && t.toLowerCase() === "input" && (e.type === "checkbox" || e.type === "radio");
    }
    function De(e, t) {
      if (e === "click")
        return d(t);
    }
    function Ae(e, t) {
      if (e === "input" || e === "change")
        return d(t);
    }
    function je(e) {
      var t = e._wrapperState;
      !t || !t.controlled || e.type !== "number" || Vs(e, "number", e.value);
    }
    function mn(e, t, a, i, l, c, p) {
      var m = a ? tf(a) : window, S, E;
      if (r(m) ? S = h : is(m) ? b ? S = Ae : (S = ce, E = le) : ae(m) && (S = De), S) {
        var T = S(t, a);
        if (T) {
          Ph(e, T, i, l);
          return;
        }
      }
      E && E(t, m, a), t === "focusout" && je(m);
    }
    function U() {
      cn("onMouseEnter", ["mouseout", "mouseover"]), cn("onMouseLeave", ["mouseout", "mouseover"]), cn("onPointerEnter", ["pointerout", "pointerover"]), cn("onPointerLeave", ["pointerout", "pointerover"]);
    }
    function M(e, t, a, i, l, c, p) {
      var m = t === "mouseover" || t === "pointerover", S = t === "mouseout" || t === "pointerout";
      if (m && !Cu(i)) {
        var E = i.relatedTarget || i.fromElement;
        if (E && (ss(E) || vp(E)))
          return;
      }
      if (!(!S && !m)) {
        var T;
        if (l.window === l)
          T = l;
        else {
          var _ = l.ownerDocument;
          _ ? T = _.defaultView || _.parentWindow : T = window;
        }
        var N, V;
        if (S) {
          var $ = i.relatedTarget || i.toElement;
          if (N = a, V = $ ? ss($) : null, V !== null) {
            var K = Wr(V);
            (V !== K || V.tag !== G && V.tag !== J) && (V = null);
          }
        } else
          N = null, V = a;
        if (N !== V) {
          var we = Wd, We = "onMouseLeave", He = "onMouseEnter", bt = "mouse";
          (t === "pointerout" || t === "pointerover") && (we = Mh, We = "onPointerLeave", He = "onPointerEnter", bt = "pointer");
          var pt = N == null ? T : tf(N), A = V == null ? T : tf(V), X = new we(We, bt + "leave", N, i, l);
          X.target = pt, X.relatedTarget = A;
          var F = null, fe = ss(l);
          if (fe === a) {
            var Me = new we(He, bt + "enter", V, i, l);
            Me.target = A, Me.relatedTarget = pt, F = Me;
          }
          ZR(e, X, F, N, V);
        }
      }
    }
    function H(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var ue = typeof Object.is == "function" ? Object.is : H;
    function Fe(e, t) {
      if (ue(e, t))
        return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length)
        return !1;
      for (var l = 0; l < a.length; l++) {
        var c = a[l];
        if (!Rt.call(t, c) || !ue(e[c], t[c]))
          return !1;
      }
      return !0;
    }
    function Ye(e) {
      for (; e && e.firstChild; )
        e = e.firstChild;
      return e;
    }
    function qe(e) {
      for (; e; ) {
        if (e.nextSibling)
          return e.nextSibling;
        e = e.parentNode;
      }
    }
    function Je(e, t) {
      for (var a = Ye(e), i = 0, l = 0; a; ) {
        if (a.nodeType === ui) {
          if (l = i + a.textContent.length, i <= t && l >= t)
            return {
              node: a,
              offset: t - i
            };
          i = l;
        }
        a = Ye(qe(a));
      }
    }
    function jn(e) {
      var t = e.ownerDocument, a = t && t.defaultView || window, i = a.getSelection && a.getSelection();
      if (!i || i.rangeCount === 0)
        return null;
      var l = i.anchorNode, c = i.anchorOffset, p = i.focusNode, m = i.focusOffset;
      try {
        l.nodeType, p.nodeType;
      } catch {
        return null;
      }
      return Ot(e, l, c, p, m);
    }
    function Ot(e, t, a, i, l) {
      var c = 0, p = -1, m = -1, S = 0, E = 0, T = e, _ = null;
      e: for (; ; ) {
        for (var N = null; T === t && (a === 0 || T.nodeType === ui) && (p = c + a), T === i && (l === 0 || T.nodeType === ui) && (m = c + l), T.nodeType === ui && (c += T.nodeValue.length), (N = T.firstChild) !== null; )
          _ = T, T = N;
        for (; ; ) {
          if (T === e)
            break e;
          if (_ === t && ++S === a && (p = c), _ === i && ++E === l && (m = c), (N = T.nextSibling) !== null)
            break;
          T = _, _ = T.parentNode;
        }
        T = N;
      }
      return p === -1 || m === -1 ? null : {
        start: p,
        end: m
      };
    }
    function no(e, t) {
      var a = e.ownerDocument || document, i = a && a.defaultView || window;
      if (i.getSelection) {
        var l = i.getSelection(), c = e.textContent.length, p = Math.min(t.start, c), m = t.end === void 0 ? p : Math.min(t.end, c);
        if (!l.extend && p > m) {
          var S = m;
          m = p, p = S;
        }
        var E = Je(e, p), T = Je(e, m);
        if (E && T) {
          if (l.rangeCount === 1 && l.anchorNode === E.node && l.anchorOffset === E.offset && l.focusNode === T.node && l.focusOffset === T.offset)
            return;
          var _ = a.createRange();
          _.setStart(E.node, E.offset), l.removeAllRanges(), p > m ? (l.addRange(_), l.extend(T.node, T.offset)) : (_.setEnd(T.node, T.offset), l.addRange(_));
        }
      }
    }
    function jh(e) {
      return e && e.nodeType === ui;
    }
    function P0(e, t) {
      return !e || !t ? !1 : e === t ? !0 : jh(e) ? !1 : jh(t) ? P0(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1;
    }
    function zR(e) {
      return e && e.ownerDocument && P0(e.ownerDocument.documentElement, e);
    }
    function UR(e) {
      try {
        return typeof e.contentWindow.location.href == "string";
      } catch {
        return !1;
      }
    }
    function j0() {
      for (var e = window, t = xo(); t instanceof e.HTMLIFrameElement; ) {
        if (UR(t))
          e = t.contentWindow;
        else
          return t;
        t = xo(e.document);
      }
      return t;
    }
    function xg(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function AR() {
      var e = j0();
      return {
        focusedElem: e,
        selectionRange: xg(e) ? PR(e) : null
      };
    }
    function FR(e) {
      var t = j0(), a = e.focusedElem, i = e.selectionRange;
      if (t !== a && zR(a)) {
        i !== null && xg(a) && jR(a, i);
        for (var l = [], c = a; c = c.parentNode; )
          c.nodeType === Or && l.push({
            element: c,
            left: c.scrollLeft,
            top: c.scrollTop
          });
        typeof a.focus == "function" && a.focus();
        for (var p = 0; p < l.length; p++) {
          var m = l[p];
          m.element.scrollLeft = m.left, m.element.scrollTop = m.top;
        }
      }
    }
    function PR(e) {
      var t;
      return "selectionStart" in e ? t = {
        start: e.selectionStart,
        end: e.selectionEnd
      } : t = jn(e), t || {
        start: 0,
        end: 0
      };
    }
    function jR(e, t) {
      var a = t.start, i = t.end;
      i === void 0 && (i = a), "selectionStart" in e ? (e.selectionStart = a, e.selectionEnd = Math.min(i, e.value.length)) : no(e, t);
    }
    var HR = Ze && "documentMode" in document && document.documentMode <= 11;
    function VR() {
      an("onSelect", ["focusout", "contextmenu", "dragend", "focusin", "keydown", "keyup", "mousedown", "mouseup", "selectionchange"]);
    }
    var Kc = null, Tg = null, tp = null, Rg = !1;
    function BR(e) {
      if ("selectionStart" in e && xg(e))
        return {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      var t = e.ownerDocument && e.ownerDocument.defaultView || window, a = t.getSelection();
      return {
        anchorNode: a.anchorNode,
        anchorOffset: a.anchorOffset,
        focusNode: a.focusNode,
        focusOffset: a.focusOffset
      };
    }
    function $R(e) {
      return e.window === e ? e.document : e.nodeType === si ? e : e.ownerDocument;
    }
    function H0(e, t, a) {
      var i = $R(a);
      if (!(Rg || Kc == null || Kc !== xo(i))) {
        var l = BR(Kc);
        if (!tp || !Fe(tp, l)) {
          tp = l;
          var c = $h(Tg, "onSelect");
          if (c.length > 0) {
            var p = new Ga("onSelect", "select", null, t, a);
            e.push({
              event: p,
              listeners: c
            }), p.target = Kc;
          }
        }
      }
    }
    function IR(e, t, a, i, l, c, p) {
      var m = a ? tf(a) : window;
      switch (t) {
        case "focusin":
          (is(m) || m.contentEditable === "true") && (Kc = m, Tg = a, tp = null);
          break;
        case "focusout":
          Kc = null, Tg = null, tp = null;
          break;
        case "mousedown":
          Rg = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Rg = !1, H0(e, i, l);
          break;
        case "selectionchange":
          if (HR)
            break;
        case "keydown":
        case "keyup":
          H0(e, i, l);
      }
    }
    function Hh(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    var Xc = {
      animationend: Hh("Animation", "AnimationEnd"),
      animationiteration: Hh("Animation", "AnimationIteration"),
      animationstart: Hh("Animation", "AnimationStart"),
      transitionend: Hh("Transition", "TransitionEnd")
    }, wg = {}, V0 = {};
    Ze && (V0 = document.createElement("div").style, "AnimationEvent" in window || (delete Xc.animationend.animation, delete Xc.animationiteration.animation, delete Xc.animationstart.animation), "TransitionEvent" in window || delete Xc.transitionend.transition);
    function Vh(e) {
      if (wg[e])
        return wg[e];
      if (!Xc[e])
        return e;
      var t = Xc[e];
      for (var a in t)
        if (t.hasOwnProperty(a) && a in V0)
          return wg[e] = t[a];
      return e;
    }
    var B0 = Vh("animationend"), $0 = Vh("animationiteration"), I0 = Vh("animationstart"), W0 = Vh("transitionend"), Y0 = /* @__PURE__ */ new Map(), q0 = ["abort", "auxClick", "cancel", "canPlay", "canPlayThrough", "click", "close", "contextMenu", "copy", "cut", "drag", "dragEnd", "dragEnter", "dragExit", "dragLeave", "dragOver", "dragStart", "drop", "durationChange", "emptied", "encrypted", "ended", "error", "gotPointerCapture", "input", "invalid", "keyDown", "keyPress", "keyUp", "load", "loadedData", "loadedMetadata", "loadStart", "lostPointerCapture", "mouseDown", "mouseMove", "mouseOut", "mouseOver", "mouseUp", "paste", "pause", "play", "playing", "pointerCancel", "pointerDown", "pointerMove", "pointerOut", "pointerOver", "pointerUp", "progress", "rateChange", "reset", "resize", "seeked", "seeking", "stalled", "submit", "suspend", "timeUpdate", "touchCancel", "touchEnd", "touchStart", "volumeChange", "scroll", "toggle", "touchMove", "waiting", "wheel"];
    function Vl(e, t) {
      Y0.set(e, t), an(t, [e]);
    }
    function WR() {
      for (var e = 0; e < q0.length; e++) {
        var t = q0[e], a = t.toLowerCase(), i = t[0].toUpperCase() + t.slice(1);
        Vl(a, "on" + i);
      }
      Vl(B0, "onAnimationEnd"), Vl($0, "onAnimationIteration"), Vl(I0, "onAnimationStart"), Vl("dblclick", "onDoubleClick"), Vl("focusin", "onFocus"), Vl("focusout", "onBlur"), Vl(W0, "onTransitionEnd");
    }
    function YR(e, t, a, i, l, c, p) {
      var m = Y0.get(t);
      if (m !== void 0) {
        var S = Ga, E = t;
        switch (t) {
          case "keypress":
            if (Zi(i) === 0)
              return;
          case "keydown":
          case "keyup":
            S = Nh;
            break;
          case "focusin":
            E = "focus", S = gi;
            break;
          case "focusout":
            E = "blur", S = gi;
            break;
          case "beforeblur":
          case "afterblur":
            S = gi;
            break;
          case "click":
            if (i.button === 2)
              return;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            S = Wd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            S = Go;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            S = Lh;
            break;
          case B0:
          case $0:
          case I0:
            S = Rh;
            break;
          case W0:
            S = ha;
            break;
          case "scroll":
            S = Pr;
            break;
          case "wheel":
            S = Sg;
            break;
          case "copy":
          case "cut":
          case "paste":
            S = Bc;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            S = Mh;
            break;
        }
        var T = (c & oa) !== 0;
        {
          var _ = !T && // TODO: ideally, we'd eventually add all events from
          // nonDelegatedEvents list in DOMPluginEventSystem.
          // Then we can remove this special list.
          // This is a breaking change that can wait until React 18.
          t === "scroll", N = KR(a, m, i.type, T, _);
          if (N.length > 0) {
            var V = new S(m, E, null, i, l);
            e.push({
              event: V,
              listeners: N
            });
          }
        }
      }
    }
    WR(), U(), os(), VR(), bg();
    function qR(e, t, a, i, l, c, p) {
      YR(e, t, a, i, l, c);
      var m = (c & vd) === 0;
      m && (M(e, t, a, i, l), mn(e, t, a, i, l), IR(e, t, a, i, l), Fh(e, t, a, i, l));
    }
    var np = ["abort", "canplay", "canplaythrough", "durationchange", "emptied", "encrypted", "ended", "error", "loadeddata", "loadedmetadata", "loadstart", "pause", "play", "playing", "progress", "ratechange", "resize", "seeked", "seeking", "stalled", "suspend", "timeupdate", "volumechange", "waiting"], kg = new Set(["cancel", "close", "invalid", "load", "scroll", "toggle"].concat(np));
    function Q0(e, t, a) {
      var i = e.type || "unknown-event";
      e.currentTarget = a, ja(i, t, void 0, e), e.currentTarget = null;
    }
    function QR(e, t, a) {
      var i;
      if (a)
        for (var l = t.length - 1; l >= 0; l--) {
          var c = t[l], p = c.instance, m = c.currentTarget, S = c.listener;
          if (p !== i && e.isPropagationStopped())
            return;
          Q0(e, S, m), i = p;
        }
      else
        for (var E = 0; E < t.length; E++) {
          var T = t[E], _ = T.instance, N = T.currentTarget, V = T.listener;
          if (_ !== i && e.isPropagationStopped())
            return;
          Q0(e, V, N), i = _;
        }
    }
    function G0(e, t) {
      for (var a = (t & oa) !== 0, i = 0; i < e.length; i++) {
        var l = e[i], c = l.event, p = l.listeners;
        QR(c, p, a);
      }
      Ru();
    }
    function GR(e, t, a, i, l) {
      var c = hd(a), p = [];
      qR(p, e, i, a, c, t), G0(p, t);
    }
    function nn(e, t) {
      kg.has(e) || g('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.', e);
      var a = !1, i = Rw(t), l = JR(e);
      i.has(l) || (K0(t, e, Ks, a), i.add(l));
    }
    function Og(e, t, a) {
      kg.has(e) && !t && g('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.', e);
      var i = 0;
      t && (i |= oa), K0(a, e, i, t);
    }
    var Bh = "_reactListening" + Math.random().toString(36).slice(2);
    function rp(e) {
      if (!e[Bh]) {
        e[Bh] = !0, mt.forEach(function(a) {
          a !== "selectionchange" && (kg.has(a) || Og(a, !1, e), Og(a, !0, e));
        });
        var t = e.nodeType === si ? e : e.ownerDocument;
        t !== null && (t[Bh] || (t[Bh] = !0, Og("selectionchange", !1, t)));
      }
    }
    function K0(e, t, a, i, l) {
      var c = Qn(e, t, a), p = void 0;
      Tu && (t === "touchstart" || t === "touchmove" || t === "wheel") && (p = !0), e = e, i ? p !== void 0 ? Id(e, t, c, p) : Fr(e, t, c) : p !== void 0 ? Fl(e, t, c, p) : es(e, t, c);
    }
    function X0(e, t) {
      return e === t || e.nodeType === bn && e.parentNode === t;
    }
    function Dg(e, t, a, i, l) {
      var c = i;
      if (!(t & pd) && !(t & Ks)) {
        var p = l;
        if (i !== null) {
          var m = i;
          e: for (; ; ) {
            if (m === null)
              return;
            var S = m.tag;
            if (S === z || S === q) {
              var E = m.stateNode.containerInfo;
              if (X0(E, p))
                break;
              if (S === q)
                for (var T = m.return; T !== null; ) {
                  var _ = T.tag;
                  if (_ === z || _ === q) {
                    var N = T.stateNode.containerInfo;
                    if (X0(N, p))
                      return;
                  }
                  T = T.return;
                }
              for (; E !== null; ) {
                var V = ss(E);
                if (V === null)
                  return;
                var $ = V.tag;
                if ($ === G || $ === J) {
                  m = c = V;
                  continue e;
                }
                E = E.parentNode;
              }
            }
            m = m.return;
          }
        }
      }
      Kv(function() {
        return GR(e, t, a, c);
      });
    }
    function ap(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function KR(e, t, a, i, l, c) {
      for (var p = t !== null ? t + "Capture" : null, m = i ? p : t, S = [], E = e, T = null; E !== null; ) {
        var _ = E, N = _.stateNode, V = _.tag;
        if (V === G && N !== null && (T = N, m !== null)) {
          var $ = ji(E, m);
          $ != null && S.push(ap(E, $, T));
        }
        if (l)
          break;
        E = E.return;
      }
      return S;
    }
    function $h(e, t) {
      for (var a = t + "Capture", i = [], l = e; l !== null; ) {
        var c = l, p = c.stateNode, m = c.tag;
        if (m === G && p !== null) {
          var S = p, E = ji(l, a);
          E != null && i.unshift(ap(l, E, S));
          var T = ji(l, t);
          T != null && i.push(ap(l, T, S));
        }
        l = l.return;
      }
      return i;
    }
    function Zc(e) {
      if (e === null)
        return null;
      do
        e = e.return;
      while (e && e.tag !== G);
      return e || null;
    }
    function XR(e, t) {
      for (var a = e, i = t, l = 0, c = a; c; c = Zc(c))
        l++;
      for (var p = 0, m = i; m; m = Zc(m))
        p++;
      for (; l - p > 0; )
        a = Zc(a), l--;
      for (; p - l > 0; )
        i = Zc(i), p--;
      for (var S = l; S--; ) {
        if (a === i || i !== null && a === i.alternate)
          return a;
        a = Zc(a), i = Zc(i);
      }
      return null;
    }
    function Z0(e, t, a, i, l) {
      for (var c = t._reactName, p = [], m = a; m !== null && m !== i; ) {
        var S = m, E = S.alternate, T = S.stateNode, _ = S.tag;
        if (E !== null && E === i)
          break;
        if (_ === G && T !== null) {
          var N = T;
          if (l) {
            var V = ji(m, c);
            V != null && p.unshift(ap(m, V, N));
          } else if (!l) {
            var $ = ji(m, c);
            $ != null && p.push(ap(m, $, N));
          }
        }
        m = m.return;
      }
      p.length !== 0 && e.push({
        event: t,
        listeners: p
      });
    }
    function ZR(e, t, a, i, l) {
      var c = i && l ? XR(i, l) : null;
      i !== null && Z0(e, t, i, c, !1), l !== null && a !== null && Z0(e, a, l, c, !0);
    }
    function JR(e, t) {
      return e + "__bubble";
    }
    var ma = !1, ip = "dangerouslySetInnerHTML", Ih = "suppressContentEditableWarning", Bl = "suppressHydrationWarning", J0 = "autoFocus", ls = "children", us = "style", Wh = "__html", Ng, Yh, op, eE, qh, tE, nE;
    Ng = {
      // There are working polyfills for <dialog>. Let people use it.
      dialog: !0,
      // Electron ships a custom <webview> tag to display external web content in
      // an isolated frame and process.
      // This tag is not present in non Electron environments such as JSDom which
      // is often used for testing purposes.
      // @see https://electronjs.org/docs/api/webview-tag
      webview: !0
    }, Yh = function(e, t) {
      cd(e, t), Qs(e, t), qv(e, t, {
        registrationNameDependencies: Ht,
        possibleRegistrationNames: $t
      });
    }, tE = Ze && !document.documentMode, op = function(e, t, a) {
      if (!ma) {
        var i = Qh(a), l = Qh(t);
        l !== i && (ma = !0, g("Prop `%s` did not match. Server: %s Client: %s", e, JSON.stringify(l), JSON.stringify(i)));
      }
    }, eE = function(e) {
      if (!ma) {
        ma = !0;
        var t = [];
        e.forEach(function(a) {
          t.push(a);
        }), g("Extra attributes from the server: %s", t);
      }
    }, qh = function(e, t) {
      t === !1 ? g("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : g("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
    }, nE = function(e, t) {
      var a = e.namespaceURI === li ? e.ownerDocument.createElement(e.tagName) : e.ownerDocument.createElementNS(e.namespaceURI, e.tagName);
      return a.innerHTML = t, a.innerHTML;
    };
    var e1 = /\r\n?/g, t1 = /\u0000|\uFFFD/g;
    function Qh(e) {
      ir(e);
      var t = typeof e == "string" ? e : "" + e;
      return t.replace(e1, `
`).replace(t1, "");
    }
    function Gh(e, t, a, i) {
      var l = Qh(t), c = Qh(e);
      if (c !== l && (i && (ma || (ma = !0, g('Text content did not match. Server: "%s" Client: "%s"', c, l))), a && ze))
        throw new Error("Text content does not match server-rendered HTML.");
    }
    function rE(e) {
      return e.nodeType === si ? e : e.ownerDocument;
    }
    function n1() {
    }
    function Kh(e) {
      e.onclick = n1;
    }
    function r1(e, t, a, i, l) {
      for (var c in i)
        if (i.hasOwnProperty(c)) {
          var p = i[c];
          if (c === us)
            p && Object.freeze(p), Vv(t, p);
          else if (c === ip) {
            var m = p ? p[Wh] : void 0;
            m != null && Dv(t, m);
          } else if (c === ls)
            if (typeof p == "string") {
              var S = e !== "textarea" || p !== "";
              S && Sl(t, p);
            } else typeof p == "number" && Sl(t, "" + p);
          else c === Ih || c === Bl || c === J0 || (Ht.hasOwnProperty(c) ? p != null && (typeof p != "function" && qh(c, p), c === "onScroll" && nn("scroll", t)) : p != null && mo(t, c, p, l));
        }
    }
    function a1(e, t, a, i) {
      for (var l = 0; l < t.length; l += 2) {
        var c = t[l], p = t[l + 1];
        c === us ? Vv(e, p) : c === ip ? Dv(e, p) : c === ls ? Sl(e, p) : mo(e, c, p, i);
      }
    }
    function i1(e, t, a, i) {
      var l, c = rE(a), p, m = i;
      if (m === li && (m = rd(e)), m === li) {
        if (l = Fi(e, t), !l && e !== e.toLowerCase() && g("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", e), e === "script") {
          var S = c.createElement("div");
          S.innerHTML = "<script><\/script>";
          var E = S.firstChild;
          p = S.removeChild(E);
        } else if (typeof t.is == "string")
          p = c.createElement(e, {
            is: t.is
          });
        else if (p = c.createElement(e), e === "select") {
          var T = p;
          t.multiple ? T.multiple = !0 : t.size && (T.size = t.size);
        }
      } else
        p = c.createElementNS(m, e);
      return m === li && !l && Object.prototype.toString.call(p) === "[object HTMLUnknownElement]" && !Rt.call(Ng, e) && (Ng[e] = !0, g("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", e)), p;
    }
    function o1(e, t) {
      return rE(t).createTextNode(e);
    }
    function l1(e, t, a, i) {
      var l = Fi(t, a);
      Yh(t, a);
      var c;
      switch (t) {
        case "dialog":
          nn("cancel", e), nn("close", e), c = a;
          break;
        case "iframe":
        case "object":
        case "embed":
          nn("load", e), c = a;
          break;
        case "video":
        case "audio":
          for (var p = 0; p < np.length; p++)
            nn(np[p], e);
          c = a;
          break;
        case "source":
          nn("error", e), c = a;
          break;
        case "img":
        case "image":
        case "link":
          nn("error", e), nn("load", e), c = a;
          break;
        case "details":
          nn("toggle", e), c = a;
          break;
        case "input":
          oi(e, a), c = Fs(e, a), nn("invalid", e);
          break;
        case "option":
          yl(e, a), c = a;
          break;
        case "select":
          $s(e, a), c = Zf(e, a), nn("invalid", e);
          break;
        case "textarea":
          ed(e, a), c = Jf(e, a), nn("invalid", e);
          break;
        default:
          c = a;
      }
      switch (Ys(t, c), r1(t, e, i, c, l), t) {
        case "input":
          Ai(e), Gf(e, a, !1);
          break;
        case "textarea":
          Ai(e), kv(e);
          break;
        case "option":
          Yy(e, a);
          break;
        case "select":
          Qy(e, a);
          break;
        default:
          typeof c.onClick == "function" && Kh(e);
          break;
      }
    }
    function u1(e, t, a, i, l) {
      Yh(t, i);
      var c = null, p, m;
      switch (t) {
        case "input":
          p = Fs(e, a), m = Fs(e, i), c = [];
          break;
        case "select":
          p = Zf(e, a), m = Zf(e, i), c = [];
          break;
        case "textarea":
          p = Jf(e, a), m = Jf(e, i), c = [];
          break;
        default:
          p = a, m = i, typeof p.onClick != "function" && typeof m.onClick == "function" && Kh(e);
          break;
      }
      Ys(t, m);
      var S, E, T = null;
      for (S in p)
        if (!(m.hasOwnProperty(S) || !p.hasOwnProperty(S) || p[S] == null))
          if (S === us) {
            var _ = p[S];
            for (E in _)
              _.hasOwnProperty(E) && (T || (T = {}), T[E] = "");
          } else S === ip || S === ls || S === Ih || S === Bl || S === J0 || (Ht.hasOwnProperty(S) ? c || (c = []) : (c = c || []).push(S, null));
      for (S in m) {
        var N = m[S], V = p != null ? p[S] : void 0;
        if (!(!m.hasOwnProperty(S) || N === V || N == null && V == null))
          if (S === us)
            if (N && Object.freeze(N), V) {
              for (E in V)
                V.hasOwnProperty(E) && (!N || !N.hasOwnProperty(E)) && (T || (T = {}), T[E] = "");
              for (E in N)
                N.hasOwnProperty(E) && V[E] !== N[E] && (T || (T = {}), T[E] = N[E]);
            } else
              T || (c || (c = []), c.push(S, T)), T = N;
          else if (S === ip) {
            var $ = N ? N[Wh] : void 0, K = V ? V[Wh] : void 0;
            $ != null && K !== $ && (c = c || []).push(S, $);
          } else S === ls ? (typeof N == "string" || typeof N == "number") && (c = c || []).push(S, "" + N) : S === Ih || S === Bl || (Ht.hasOwnProperty(S) ? (N != null && (typeof N != "function" && qh(S, N), S === "onScroll" && nn("scroll", e)), !c && V !== N && (c = [])) : (c = c || []).push(S, N));
      }
      return T && (rg(T, m[us]), (c = c || []).push(us, T)), c;
    }
    function s1(e, t, a, i, l) {
      a === "input" && l.type === "radio" && l.name != null && Ps(e, l);
      var c = Fi(a, i), p = Fi(a, l);
      switch (a1(e, t, c, p), a) {
        case "input":
          ml(e, l);
          break;
        case "textarea":
          wv(e, l);
          break;
        case "select":
          Gy(e, l);
          break;
      }
    }
    function c1(e) {
      {
        var t = e.toLowerCase();
        return bu.hasOwnProperty(t) && bu[t] || null;
      }
    }
    function f1(e, t, a, i, l, c, p) {
      var m, S;
      switch (m = Fi(t, a), Yh(t, a), t) {
        case "dialog":
          nn("cancel", e), nn("close", e);
          break;
        case "iframe":
        case "object":
        case "embed":
          nn("load", e);
          break;
        case "video":
        case "audio":
          for (var E = 0; E < np.length; E++)
            nn(np[E], e);
          break;
        case "source":
          nn("error", e);
          break;
        case "img":
        case "image":
        case "link":
          nn("error", e), nn("load", e);
          break;
        case "details":
          nn("toggle", e);
          break;
        case "input":
          oi(e, a), nn("invalid", e);
          break;
        case "option":
          yl(e, a);
          break;
        case "select":
          $s(e, a), nn("invalid", e);
          break;
        case "textarea":
          ed(e, a), nn("invalid", e);
          break;
      }
      Ys(t, a);
      {
        S = /* @__PURE__ */ new Set();
        for (var T = e.attributes, _ = 0; _ < T.length; _++) {
          var N = T[_].name.toLowerCase();
          switch (N) {
            case "value":
              break;
            case "checked":
              break;
            case "selected":
              break;
            default:
              S.add(T[_].name);
          }
        }
      }
      var V = null;
      for (var $ in a)
        if (a.hasOwnProperty($)) {
          var K = a[$];
          if ($ === ls)
            typeof K == "string" ? e.textContent !== K && (a[Bl] !== !0 && Gh(e.textContent, K, c, p), V = [ls, K]) : typeof K == "number" && e.textContent !== "" + K && (a[Bl] !== !0 && Gh(e.textContent, K, c, p), V = [ls, "" + K]);
          else if (Ht.hasOwnProperty($))
            K != null && (typeof K != "function" && qh($, K), $ === "onScroll" && nn("scroll", e));
          else if (p && // Convince Flow we've calculated it (it's DEV-only in this method.)
          typeof m == "boolean") {
            var we = void 0, We = Zt($);
            if (a[Bl] !== !0) {
              if (!($ === Ih || $ === Bl || // Controlled attributes are not validated
              // TODO: Only ignore them on controlled tags.
              $ === "value" || $ === "checked" || $ === "selected")) {
                if ($ === ip) {
                  var He = e.innerHTML, bt = K ? K[Wh] : void 0;
                  if (bt != null) {
                    var pt = nE(e, bt);
                    pt !== He && op($, He, pt);
                  }
                } else if ($ === us) {
                  if (S.delete($), tE) {
                    var A = tg(K);
                    we = e.getAttribute("style"), A !== we && op($, we, A);
                  }
                } else if (m && !at)
                  S.delete($.toLowerCase()), we = Uf(e, $, K), K !== we && op($, we, K);
                else if (!et($, We, m) && !fn($, K, We, m)) {
                  var X = !1;
                  if (We !== null)
                    S.delete(We.attributeName), we = zf(e, $, K, We);
                  else {
                    var F = i;
                    if (F === li && (F = rd(t)), F === li)
                      S.delete($.toLowerCase());
                    else {
                      var fe = c1($);
                      fe !== null && fe !== $ && (X = !0, S.delete(fe)), S.delete($);
                    }
                    we = Uf(e, $, K);
                  }
                  var Me = at;
                  !Me && K !== we && !X && op($, we, K);
                }
              }
            }
          }
        }
      switch (p && // $FlowFixMe - Should be inferred as not undefined.
      S.size > 0 && a[Bl] !== !0 && eE(S), t) {
        case "input":
          Ai(e), Gf(e, a, !0);
          break;
        case "textarea":
          Ai(e), kv(e);
          break;
        case "select":
        case "option":
          break;
        default:
          typeof a.onClick == "function" && Kh(e);
          break;
      }
      return V;
    }
    function d1(e, t, a) {
      var i = e.nodeValue !== t;
      return i;
    }
    function Mg(e, t) {
      {
        if (ma)
          return;
        ma = !0, g("Did not expect server HTML to contain a <%s> in <%s>.", t.nodeName.toLowerCase(), e.nodeName.toLowerCase());
      }
    }
    function _g(e, t) {
      {
        if (ma)
          return;
        ma = !0, g('Did not expect server HTML to contain the text node "%s" in <%s>.', t.nodeValue, e.nodeName.toLowerCase());
      }
    }
    function Lg(e, t, a) {
      {
        if (ma)
          return;
        ma = !0, g("Expected server HTML to contain a matching <%s> in <%s>.", t, e.nodeName.toLowerCase());
      }
    }
    function zg(e, t) {
      {
        if (t === "" || ma)
          return;
        ma = !0, g('Expected server HTML to contain a matching text node for "%s" in <%s>.', t, e.nodeName.toLowerCase());
      }
    }
    function p1(e, t, a) {
      switch (t) {
        case "input":
          js(e, a);
          return;
        case "textarea":
          Xy(e, a);
          return;
        case "select":
          Ky(e, a);
          return;
      }
    }
    var lp = function() {
    }, up = function() {
    };
    {
      var v1 = ["address", "applet", "area", "article", "aside", "base", "basefont", "bgsound", "blockquote", "body", "br", "button", "caption", "center", "col", "colgroup", "dd", "details", "dir", "div", "dl", "dt", "embed", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "iframe", "img", "input", "isindex", "li", "link", "listing", "main", "marquee", "menu", "menuitem", "meta", "nav", "noembed", "noframes", "noscript", "object", "ol", "p", "param", "plaintext", "pre", "script", "section", "select", "source", "style", "summary", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "title", "tr", "track", "ul", "wbr", "xmp"], aE = [
        "applet",
        "caption",
        "html",
        "table",
        "td",
        "th",
        "marquee",
        "object",
        "template",
        // https://html.spec.whatwg.org/multipage/syntax.html#html-integration-point
        // TODO: Distinguish by namespace here -- for <title>, including it here
        // errs on the side of fewer warnings
        "foreignObject",
        "desc",
        "title"
      ], h1 = aE.concat(["button"]), m1 = ["dd", "dt", "li", "option", "optgroup", "p", "rp", "rt"], iE = {
        current: null,
        formTag: null,
        aTagInScope: null,
        buttonTagInScope: null,
        nobrTagInScope: null,
        pTagInButtonScope: null,
        listItemTagAutoclosing: null,
        dlItemTagAutoclosing: null
      };
      up = function(e, t) {
        var a = ht({}, e || iE), i = {
          tag: t
        };
        return aE.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), h1.indexOf(t) !== -1 && (a.pTagInButtonScope = null), v1.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), a;
      };
      var y1 = function(e, t) {
        switch (t) {
          case "select":
            return e === "option" || e === "optgroup" || e === "#text";
          case "optgroup":
            return e === "option" || e === "#text";
          case "option":
            return e === "#text";
          case "tr":
            return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
          case "tbody":
          case "thead":
          case "tfoot":
            return e === "tr" || e === "style" || e === "script" || e === "template";
          case "colgroup":
            return e === "col" || e === "template";
          case "table":
            return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
          case "head":
            return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
          case "html":
            return e === "head" || e === "body" || e === "frameset";
          case "frameset":
            return e === "frame";
          case "#document":
            return e === "html";
        }
        switch (e) {
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
          case "rp":
          case "rt":
            return m1.indexOf(t) === -1;
          case "body":
          case "caption":
          case "col":
          case "colgroup":
          case "frameset":
          case "frame":
          case "head":
          case "html":
          case "tbody":
          case "td":
          case "tfoot":
          case "th":
          case "thead":
          case "tr":
            return t == null;
        }
        return !0;
      }, g1 = function(e, t) {
        switch (e) {
          case "address":
          case "article":
          case "aside":
          case "blockquote":
          case "center":
          case "details":
          case "dialog":
          case "dir":
          case "div":
          case "dl":
          case "fieldset":
          case "figcaption":
          case "figure":
          case "footer":
          case "header":
          case "hgroup":
          case "main":
          case "menu":
          case "nav":
          case "ol":
          case "p":
          case "section":
          case "summary":
          case "ul":
          case "pre":
          case "listing":
          case "table":
          case "hr":
          case "xmp":
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t.pTagInButtonScope;
          case "form":
            return t.formTag || t.pTagInButtonScope;
          case "li":
            return t.listItemTagAutoclosing;
          case "dd":
          case "dt":
            return t.dlItemTagAutoclosing;
          case "button":
            return t.buttonTagInScope;
          case "a":
            return t.aTagInScope;
          case "nobr":
            return t.nobrTagInScope;
        }
        return null;
      }, oE = {};
      lp = function(e, t, a) {
        a = a || iE;
        var i = a.current, l = i && i.tag;
        t != null && (e != null && g("validateDOMNesting: when childText is passed, childTag should be null"), e = "#text");
        var c = y1(e, l) ? null : i, p = c ? null : g1(e, a), m = c || p;
        if (m) {
          var S = m.tag, E = !!c + "|" + e + "|" + S;
          if (!oE[E]) {
            oE[E] = !0;
            var T = e, _ = "";
            if (e === "#text" ? /\S/.test(t) ? T = "Text nodes" : (T = "Whitespace text nodes", _ = " Make sure you don't have any extra whitespace between tags on each line of your source code.") : T = "<" + e + ">", c) {
              var N = "";
              S === "table" && e === "tr" && (N += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), g("validateDOMNesting(...): %s cannot appear as a child of <%s>.%s%s", T, S, _, N);
            } else
              g("validateDOMNesting(...): %s cannot appear as a descendant of <%s>.", T, S);
          }
        }
      };
    }
    var Xh = "suppressHydrationWarning", Zh = "$", Jh = "/$", sp = "$?", cp = "$!", S1 = "style", Ug = null, Ag = null;
    function b1(e) {
      var t, a, i = e.nodeType;
      switch (i) {
        case si:
        case id: {
          t = i === si ? "#document" : "#fragment";
          var l = e.documentElement;
          a = l ? l.namespaceURI : ad(null, "");
          break;
        }
        default: {
          var c = i === bn ? e.parentNode : e, p = c.namespaceURI || null;
          t = c.tagName, a = ad(p, t);
          break;
        }
      }
      {
        var m = t.toLowerCase(), S = up(null, m);
        return {
          namespace: a,
          ancestorInfo: S
        };
      }
    }
    function E1(e, t, a) {
      {
        var i = e, l = ad(i.namespace, t), c = up(i.ancestorInfo, t);
        return {
          namespace: l,
          ancestorInfo: c
        };
      }
    }
    function ez(e) {
      return e;
    }
    function C1(e) {
      Ug = wn(), Ag = AR();
      var t = null;
      return _n(!1), t;
    }
    function x1(e) {
      FR(Ag), _n(Ug), Ug = null, Ag = null;
    }
    function T1(e, t, a, i, l) {
      var c;
      {
        var p = i;
        if (lp(e, null, p.ancestorInfo), typeof t.children == "string" || typeof t.children == "number") {
          var m = "" + t.children, S = up(p.ancestorInfo, e);
          lp(null, m, S);
        }
        c = p.namespace;
      }
      var E = i1(e, t, a, c);
      return pp(l, E), Ig(E, t), E;
    }
    function R1(e, t) {
      e.appendChild(t);
    }
    function w1(e, t, a, i, l) {
      switch (l1(e, t, a, i), t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          return !!a.autoFocus;
        case "img":
          return !0;
        default:
          return !1;
      }
    }
    function k1(e, t, a, i, l, c) {
      {
        var p = c;
        if (typeof i.children != typeof a.children && (typeof i.children == "string" || typeof i.children == "number")) {
          var m = "" + i.children, S = up(p.ancestorInfo, t);
          lp(null, m, S);
        }
      }
      return u1(e, t, a, i);
    }
    function Fg(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function O1(e, t, a, i) {
      {
        var l = a;
        lp(null, e, l.ancestorInfo);
      }
      var c = o1(e, t);
      return pp(i, c), c;
    }
    function D1() {
      var e = window.event;
      return e === void 0 ? da : jc(e.type);
    }
    var Pg = typeof setTimeout == "function" ? setTimeout : void 0, N1 = typeof clearTimeout == "function" ? clearTimeout : void 0, jg = -1, lE = typeof Promise == "function" ? Promise : void 0, M1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof lE < "u" ? function(e) {
      return lE.resolve(null).then(e).catch(_1);
    } : Pg;
    function _1(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function L1(e, t, a, i) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          return;
        case "img": {
          a.src && (e.src = a.src);
          return;
        }
      }
    }
    function z1(e, t, a, i, l, c) {
      s1(e, t, a, i, l), Ig(e, l);
    }
    function uE(e) {
      Sl(e, "");
    }
    function U1(e, t, a) {
      e.nodeValue = a;
    }
    function A1(e, t) {
      e.appendChild(t);
    }
    function F1(e, t) {
      var a;
      e.nodeType === bn ? (a = e.parentNode, a.insertBefore(t, e)) : (a = e, a.appendChild(t));
      var i = e._reactRootContainer;
      i == null && a.onclick === null && Kh(a);
    }
    function P1(e, t, a) {
      e.insertBefore(t, a);
    }
    function j1(e, t, a) {
      e.nodeType === bn ? e.parentNode.insertBefore(t, a) : e.insertBefore(t, a);
    }
    function H1(e, t) {
      e.removeChild(t);
    }
    function V1(e, t) {
      e.nodeType === bn ? e.parentNode.removeChild(t) : e.removeChild(t);
    }
    function Hg(e, t) {
      var a = t, i = 0;
      do {
        var l = a.nextSibling;
        if (e.removeChild(a), l && l.nodeType === bn) {
          var c = l.data;
          if (c === Jh)
            if (i === 0) {
              e.removeChild(l), Yo(t);
              return;
            } else
              i--;
          else (c === Zh || c === sp || c === cp) && i++;
        }
        a = l;
      } while (a);
      Yo(t);
    }
    function B1(e, t) {
      e.nodeType === bn ? Hg(e.parentNode, t) : e.nodeType === Or && Hg(e, t), Yo(e);
    }
    function $1(e) {
      e = e;
      var t = e.style;
      typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
    }
    function I1(e) {
      e.nodeValue = "";
    }
    function W1(e, t) {
      e = e;
      var a = t[S1], i = a != null && a.hasOwnProperty("display") ? a.display : null;
      e.style.display = Ws("display", i);
    }
    function Y1(e, t) {
      e.nodeValue = t;
    }
    function q1(e) {
      e.nodeType === Or ? e.textContent = "" : e.nodeType === si && e.documentElement && e.removeChild(e.documentElement);
    }
    function Q1(e, t, a) {
      return e.nodeType !== Or || t.toLowerCase() !== e.nodeName.toLowerCase() ? null : e;
    }
    function G1(e, t) {
      return t === "" || e.nodeType !== ui ? null : e;
    }
    function K1(e) {
      return e.nodeType !== bn ? null : e;
    }
    function sE(e) {
      return e.data === sp;
    }
    function Vg(e) {
      return e.data === cp;
    }
    function X1(e) {
      var t = e.nextSibling && e.nextSibling.dataset, a, i, l;
      return t && (a = t.dgst, i = t.msg, l = t.stck), {
        message: i,
        digest: a,
        stack: l
      };
    }
    function Z1(e, t) {
      e._reactRetry = t;
    }
    function em(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === Or || t === ui)
          break;
        if (t === bn) {
          var a = e.data;
          if (a === Zh || a === cp || a === sp)
            break;
          if (a === Jh)
            return null;
        }
      }
      return e;
    }
    function fp(e) {
      return em(e.nextSibling);
    }
    function J1(e) {
      return em(e.firstChild);
    }
    function ew(e) {
      return em(e.firstChild);
    }
    function tw(e) {
      return em(e.nextSibling);
    }
    function nw(e, t, a, i, l, c, p) {
      pp(c, e), Ig(e, a);
      var m;
      {
        var S = l;
        m = S.namespace;
      }
      var E = (c.mode & ct) !== Ie;
      return f1(e, t, a, m, i, E, p);
    }
    function rw(e, t, a, i) {
      return pp(a, e), a.mode & ct, d1(e, t);
    }
    function aw(e, t) {
      pp(t, e);
    }
    function iw(e) {
      for (var t = e.nextSibling, a = 0; t; ) {
        if (t.nodeType === bn) {
          var i = t.data;
          if (i === Jh) {
            if (a === 0)
              return fp(t);
            a--;
          } else (i === Zh || i === cp || i === sp) && a++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function cE(e) {
      for (var t = e.previousSibling, a = 0; t; ) {
        if (t.nodeType === bn) {
          var i = t.data;
          if (i === Zh || i === cp || i === sp) {
            if (a === 0)
              return t;
            a--;
          } else i === Jh && a++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function ow(e) {
      Yo(e);
    }
    function lw(e) {
      Yo(e);
    }
    function uw(e) {
      return e !== "head" && e !== "body";
    }
    function sw(e, t, a, i) {
      var l = !0;
      Gh(t.nodeValue, a, i, l);
    }
    function cw(e, t, a, i, l, c) {
      if (t[Xh] !== !0) {
        var p = !0;
        Gh(i.nodeValue, l, c, p);
      }
    }
    function fw(e, t) {
      t.nodeType === Or ? Mg(e, t) : t.nodeType === bn || _g(e, t);
    }
    function dw(e, t) {
      {
        var a = e.parentNode;
        a !== null && (t.nodeType === Or ? Mg(a, t) : t.nodeType === bn || _g(a, t));
      }
    }
    function pw(e, t, a, i, l) {
      (l || t[Xh] !== !0) && (i.nodeType === Or ? Mg(a, i) : i.nodeType === bn || _g(a, i));
    }
    function vw(e, t, a) {
      Lg(e, t);
    }
    function hw(e, t) {
      zg(e, t);
    }
    function mw(e, t, a) {
      {
        var i = e.parentNode;
        i !== null && Lg(i, t);
      }
    }
    function yw(e, t) {
      {
        var a = e.parentNode;
        a !== null && zg(a, t);
      }
    }
    function gw(e, t, a, i, l, c) {
      (c || t[Xh] !== !0) && Lg(a, i);
    }
    function Sw(e, t, a, i, l) {
      (l || t[Xh] !== !0) && zg(a, i);
    }
    function bw(e) {
      g("An error occurred during hydration. The server HTML was replaced with client content in <%s>.", e.nodeName.toLowerCase());
    }
    function Ew(e) {
      rp(e);
    }
    var Jc = Math.random().toString(36).slice(2), ef = "__reactFiber$" + Jc, Bg = "__reactProps$" + Jc, dp = "__reactContainer$" + Jc, $g = "__reactEvents$" + Jc, Cw = "__reactListeners$" + Jc, xw = "__reactHandles$" + Jc;
    function Tw(e) {
      delete e[ef], delete e[Bg], delete e[$g], delete e[Cw], delete e[xw];
    }
    function pp(e, t) {
      t[ef] = e;
    }
    function tm(e, t) {
      t[dp] = e;
    }
    function fE(e) {
      e[dp] = null;
    }
    function vp(e) {
      return !!e[dp];
    }
    function ss(e) {
      var t = e[ef];
      if (t)
        return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[dp] || a[ef], t) {
          var i = t.alternate;
          if (t.child !== null || i !== null && i.child !== null)
            for (var l = cE(e); l !== null; ) {
              var c = l[ef];
              if (c)
                return c;
              l = cE(l);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function $l(e) {
      var t = e[ef] || e[dp];
      return t && (t.tag === G || t.tag === J || t.tag === ee || t.tag === z) ? t : null;
    }
    function tf(e) {
      if (e.tag === G || e.tag === J)
        return e.stateNode;
      throw new Error("getNodeFromInstance: Invalid argument.");
    }
    function nm(e) {
      return e[Bg] || null;
    }
    function Ig(e, t) {
      e[Bg] = t;
    }
    function Rw(e) {
      var t = e[$g];
      return t === void 0 && (t = e[$g] = /* @__PURE__ */ new Set()), t;
    }
    var dE = {}, pE = y.ReactDebugCurrentFrame;
    function rm(e) {
      if (e) {
        var t = e._owner, a = Eo(e.type, e._source, t ? t.type : null);
        pE.setExtraStackFrame(a);
      } else
        pE.setExtraStackFrame(null);
    }
    function bi(e, t, a, i, l) {
      {
        var c = Function.call.bind(Rt);
        for (var p in e)
          if (c(e, p)) {
            var m = void 0;
            try {
              if (typeof e[p] != "function") {
                var S = Error((i || "React class") + ": " + a + " type `" + p + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[p] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw S.name = "Invariant Violation", S;
              }
              m = e[p](t, p, i, a, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (E) {
              m = E;
            }
            m && !(m instanceof Error) && (rm(l), g("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", i || "React class", a, p, typeof m), rm(null)), m instanceof Error && !(m.message in dE) && (dE[m.message] = !0, rm(l), g("Failed %s type: %s", a, m.message), rm(null));
          }
      }
    }
    var Wg = [], am;
    am = [];
    var Zo = -1;
    function Il(e) {
      return {
        current: e
      };
    }
    function jr(e, t) {
      if (Zo < 0) {
        g("Unexpected pop.");
        return;
      }
      t !== am[Zo] && g("Unexpected Fiber popped."), e.current = Wg[Zo], Wg[Zo] = null, am[Zo] = null, Zo--;
    }
    function Hr(e, t, a) {
      Zo++, Wg[Zo] = e.current, am[Zo] = a, e.current = t;
    }
    var Yg;
    Yg = {};
    var za = {};
    Object.freeze(za);
    var Jo = Il(za), ro = Il(!1), qg = za;
    function nf(e, t, a) {
      return a && ao(t) ? qg : Jo.current;
    }
    function vE(e, t, a) {
      {
        var i = e.stateNode;
        i.__reactInternalMemoizedUnmaskedChildContext = t, i.__reactInternalMemoizedMaskedChildContext = a;
      }
    }
    function rf(e, t) {
      {
        var a = e.type, i = a.contextTypes;
        if (!i)
          return za;
        var l = e.stateNode;
        if (l && l.__reactInternalMemoizedUnmaskedChildContext === t)
          return l.__reactInternalMemoizedMaskedChildContext;
        var c = {};
        for (var p in i)
          c[p] = t[p];
        {
          var m = ot(e) || "Unknown";
          bi(i, c, "context", m);
        }
        return l && vE(e, t, c), c;
      }
    }
    function im() {
      return ro.current;
    }
    function ao(e) {
      {
        var t = e.childContextTypes;
        return t != null;
      }
    }
    function om(e) {
      jr(ro, e), jr(Jo, e);
    }
    function Qg(e) {
      jr(ro, e), jr(Jo, e);
    }
    function hE(e, t, a) {
      {
        if (Jo.current !== za)
          throw new Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
        Hr(Jo, t, e), Hr(ro, a, e);
      }
    }
    function mE(e, t, a) {
      {
        var i = e.stateNode, l = t.childContextTypes;
        if (typeof i.getChildContext != "function") {
          {
            var c = ot(e) || "Unknown";
            Yg[c] || (Yg[c] = !0, g("%s.childContextTypes is specified but there is no getChildContext() method on the instance. You can either define getChildContext() on %s or remove childContextTypes from it.", c, c));
          }
          return a;
        }
        var p = i.getChildContext();
        for (var m in p)
          if (!(m in l))
            throw new Error((ot(e) || "Unknown") + '.getChildContext(): key "' + m + '" is not defined in childContextTypes.');
        {
          var S = ot(e) || "Unknown";
          bi(l, p, "child context", S);
        }
        return ht({}, a, p);
      }
    }
    function lm(e) {
      {
        var t = e.stateNode, a = t && t.__reactInternalMemoizedMergedChildContext || za;
        return qg = Jo.current, Hr(Jo, a, e), Hr(ro, ro.current, e), !0;
      }
    }
    function yE(e, t, a) {
      {
        var i = e.stateNode;
        if (!i)
          throw new Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
        if (a) {
          var l = mE(e, t, qg);
          i.__reactInternalMemoizedMergedChildContext = l, jr(ro, e), jr(Jo, e), Hr(Jo, l, e), Hr(ro, a, e);
        } else
          jr(ro, e), Hr(ro, a, e);
      }
    }
    function ww(e) {
      {
        if (!_o(e) || e.tag !== D)
          throw new Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
        var t = e;
        do {
          switch (t.tag) {
            case z:
              return t.stateNode.context;
            case D: {
              var a = t.type;
              if (ao(a))
                return t.stateNode.__reactInternalMemoizedMergedChildContext;
              break;
            }
          }
          t = t.return;
        } while (t !== null);
        throw new Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    var Wl = 0, um = 1, el = null, Gg = !1, Kg = !1;
    function gE(e) {
      el === null ? el = [e] : el.push(e);
    }
    function kw(e) {
      Gg = !0, gE(e);
    }
    function SE() {
      Gg && Yl();
    }
    function Yl() {
      if (!Kg && el !== null) {
        Kg = !0;
        var e = 0, t = va();
        try {
          var a = !0, i = el;
          for (Rn(vr); e < i.length; e++) {
            var l = i[e];
            do
              l = l(a);
            while (l !== null);
          }
          el = null, Gg = !1;
        } catch (c) {
          throw el !== null && (el = el.slice(e + 1)), yd(Ou, Yl), c;
        } finally {
          Rn(t), Kg = !1;
        }
      }
      return null;
    }
    var af = [], of = 0, sm = null, cm = 0, Ka = [], Xa = 0, cs = null, tl = 1, nl = "";
    function Ow(e) {
      return ds(), (e.flags & Ha) !== $e;
    }
    function Dw(e) {
      return ds(), cm;
    }
    function Nw() {
      var e = nl, t = tl, a = t & ~Mw(t);
      return a.toString(32) + e;
    }
    function fs(e, t) {
      ds(), af[of++] = cm, af[of++] = sm, sm = e, cm = t;
    }
    function bE(e, t, a) {
      ds(), Ka[Xa++] = tl, Ka[Xa++] = nl, Ka[Xa++] = cs, cs = e;
      var i = tl, l = nl, c = fm(i) - 1, p = i & ~(1 << c), m = a + 1, S = fm(t) + c;
      if (S > 30) {
        var E = c - c % 5, T = (1 << E) - 1, _ = (p & T).toString(32), N = p >> E, V = c - E, $ = fm(t) + V, K = m << V, we = K | N, We = _ + l;
        tl = 1 << $ | we, nl = We;
      } else {
        var He = m << c, bt = He | p, pt = l;
        tl = 1 << S | bt, nl = pt;
      }
    }
    function Xg(e) {
      ds();
      var t = e.return;
      if (t !== null) {
        var a = 1, i = 0;
        fs(e, a), bE(e, a, i);
      }
    }
    function fm(e) {
      return 32 - xn(e);
    }
    function Mw(e) {
      return 1 << fm(e) - 1;
    }
    function Zg(e) {
      for (; e === sm; )
        sm = af[--of], af[of] = null, cm = af[--of], af[of] = null;
      for (; e === cs; )
        cs = Ka[--Xa], Ka[Xa] = null, nl = Ka[--Xa], Ka[Xa] = null, tl = Ka[--Xa], Ka[Xa] = null;
    }
    function _w() {
      return ds(), cs !== null ? {
        id: tl,
        overflow: nl
      } : null;
    }
    function Lw(e, t) {
      ds(), Ka[Xa++] = tl, Ka[Xa++] = nl, Ka[Xa++] = cs, tl = t.id, nl = t.overflow, cs = e;
    }
    function ds() {
      Sr() || g("Expected to be hydrating. This is a bug in React. Please file an issue.");
    }
    var gr = null, Za = null, Ei = !1, ps = !1, ql = null;
    function zw() {
      Ei && g("We should not be hydrating here. This is a bug in React. Please file a bug.");
    }
    function EE() {
      ps = !0;
    }
    function Uw() {
      return ps;
    }
    function Aw(e) {
      var t = e.stateNode.containerInfo;
      return Za = ew(t), gr = e, Ei = !0, ql = null, ps = !1, !0;
    }
    function Fw(e, t, a) {
      return Za = tw(t), gr = e, Ei = !0, ql = null, ps = !1, a !== null && Lw(e, a), !0;
    }
    function CE(e, t) {
      switch (e.tag) {
        case z: {
          fw(e.stateNode.containerInfo, t);
          break;
        }
        case G: {
          var a = (e.mode & ct) !== Ie;
          pw(
            e.type,
            e.memoizedProps,
            e.stateNode,
            t,
            // TODO: Delete this argument when we remove the legacy root API.
            a
          );
          break;
        }
        case ee: {
          var i = e.memoizedState;
          i.dehydrated !== null && dw(i.dehydrated, t);
          break;
        }
      }
    }
    function xE(e, t) {
      CE(e, t);
      var a = VD();
      a.stateNode = t, a.return = e;
      var i = e.deletions;
      i === null ? (e.deletions = [a], e.flags |= la) : i.push(a);
    }
    function Jg(e, t) {
      {
        if (ps)
          return;
        switch (e.tag) {
          case z: {
            var a = e.stateNode.containerInfo;
            switch (t.tag) {
              case G:
                var i = t.type;
                t.pendingProps, vw(a, i);
                break;
              case J:
                var l = t.pendingProps;
                hw(a, l);
                break;
            }
            break;
          }
          case G: {
            var c = e.type, p = e.memoizedProps, m = e.stateNode;
            switch (t.tag) {
              case G: {
                var S = t.type, E = t.pendingProps, T = (e.mode & ct) !== Ie;
                gw(
                  c,
                  p,
                  m,
                  S,
                  E,
                  // TODO: Delete this argument when we remove the legacy root API.
                  T
                );
                break;
              }
              case J: {
                var _ = t.pendingProps, N = (e.mode & ct) !== Ie;
                Sw(
                  c,
                  p,
                  m,
                  _,
                  // TODO: Delete this argument when we remove the legacy root API.
                  N
                );
                break;
              }
            }
            break;
          }
          case ee: {
            var V = e.memoizedState, $ = V.dehydrated;
            if ($ !== null) switch (t.tag) {
              case G:
                var K = t.type;
                t.pendingProps, mw($, K);
                break;
              case J:
                var we = t.pendingProps;
                yw($, we);
                break;
            }
            break;
          }
          default:
            return;
        }
      }
    }
    function TE(e, t) {
      t.flags = t.flags & ~Nr | Jt, Jg(e, t);
    }
    function RE(e, t) {
      switch (e.tag) {
        case G: {
          var a = e.type;
          e.pendingProps;
          var i = Q1(t, a);
          return i !== null ? (e.stateNode = i, gr = e, Za = J1(i), !0) : !1;
        }
        case J: {
          var l = e.pendingProps, c = G1(t, l);
          return c !== null ? (e.stateNode = c, gr = e, Za = null, !0) : !1;
        }
        case ee: {
          var p = K1(t);
          if (p !== null) {
            var m = {
              dehydrated: p,
              treeContext: _w(),
              retryLane: zr
            };
            e.memoizedState = m;
            var S = BD(p);
            return S.return = e, e.child = S, gr = e, Za = null, !0;
          }
          return !1;
        }
        default:
          return !1;
      }
    }
    function eS(e) {
      return (e.mode & ct) !== Ie && (e.flags & Ve) === $e;
    }
    function tS(e) {
      throw new Error("Hydration failed because the initial UI does not match what was rendered on the server.");
    }
    function nS(e) {
      if (Ei) {
        var t = Za;
        if (!t) {
          eS(e) && (Jg(gr, e), tS()), TE(gr, e), Ei = !1, gr = e;
          return;
        }
        var a = t;
        if (!RE(e, t)) {
          eS(e) && (Jg(gr, e), tS()), t = fp(a);
          var i = gr;
          if (!t || !RE(e, t)) {
            TE(gr, e), Ei = !1, gr = e;
            return;
          }
          xE(i, a);
        }
      }
    }
    function Pw(e, t, a) {
      var i = e.stateNode, l = !ps, c = nw(i, e.type, e.memoizedProps, t, a, e, l);
      return e.updateQueue = c, c !== null;
    }
    function jw(e) {
      var t = e.stateNode, a = e.memoizedProps, i = rw(t, a, e);
      if (i) {
        var l = gr;
        if (l !== null)
          switch (l.tag) {
            case z: {
              var c = l.stateNode.containerInfo, p = (l.mode & ct) !== Ie;
              sw(
                c,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                p
              );
              break;
            }
            case G: {
              var m = l.type, S = l.memoizedProps, E = l.stateNode, T = (l.mode & ct) !== Ie;
              cw(
                m,
                S,
                E,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                T
              );
              break;
            }
          }
      }
      return i;
    }
    function Hw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      aw(a, e);
    }
    function Vw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      return iw(a);
    }
    function wE(e) {
      for (var t = e.return; t !== null && t.tag !== G && t.tag !== z && t.tag !== ee; )
        t = t.return;
      gr = t;
    }
    function dm(e) {
      if (e !== gr)
        return !1;
      if (!Ei)
        return wE(e), Ei = !0, !1;
      if (e.tag !== z && (e.tag !== G || uw(e.type) && !Fg(e.type, e.memoizedProps))) {
        var t = Za;
        if (t)
          if (eS(e))
            kE(e), tS();
          else
            for (; t; )
              xE(e, t), t = fp(t);
      }
      return wE(e), e.tag === ee ? Za = Vw(e) : Za = gr ? fp(e.stateNode) : null, !0;
    }
    function Bw() {
      return Ei && Za !== null;
    }
    function kE(e) {
      for (var t = Za; t; )
        CE(e, t), t = fp(t);
    }
    function lf() {
      gr = null, Za = null, Ei = !1, ps = !1;
    }
    function OE() {
      ql !== null && (Ex(ql), ql = null);
    }
    function Sr() {
      return Ei;
    }
    function rS(e) {
      ql === null ? ql = [e] : ql.push(e);
    }
    var $w = y.ReactCurrentBatchConfig, Iw = null;
    function Ww() {
      return $w.transition;
    }
    var Ci = {
      recordUnsafeLifecycleWarnings: function(e, t) {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function(e, t) {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    };
    {
      var Yw = function(e) {
        for (var t = null, a = e; a !== null; )
          a.mode & At && (t = a), a = a.return;
        return t;
      }, vs = function(e) {
        var t = [];
        return e.forEach(function(a) {
          t.push(a);
        }), t.sort().join(", ");
      }, hp = [], mp = [], yp = [], gp = [], Sp = [], bp = [], hs = /* @__PURE__ */ new Set();
      Ci.recordUnsafeLifecycleWarnings = function(e, t) {
        hs.has(e.type) || (typeof t.componentWillMount == "function" && // Don't warn about react-lifecycles-compat polyfilled components.
        t.componentWillMount.__suppressDeprecationWarning !== !0 && hp.push(e), e.mode & At && typeof t.UNSAFE_componentWillMount == "function" && mp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && yp.push(e), e.mode & At && typeof t.UNSAFE_componentWillReceiveProps == "function" && gp.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && Sp.push(e), e.mode & At && typeof t.UNSAFE_componentWillUpdate == "function" && bp.push(e));
      }, Ci.flushPendingUnsafeLifecycleWarnings = function() {
        var e = /* @__PURE__ */ new Set();
        hp.length > 0 && (hp.forEach(function(N) {
          e.add(ot(N) || "Component"), hs.add(N.type);
        }), hp = []);
        var t = /* @__PURE__ */ new Set();
        mp.length > 0 && (mp.forEach(function(N) {
          t.add(ot(N) || "Component"), hs.add(N.type);
        }), mp = []);
        var a = /* @__PURE__ */ new Set();
        yp.length > 0 && (yp.forEach(function(N) {
          a.add(ot(N) || "Component"), hs.add(N.type);
        }), yp = []);
        var i = /* @__PURE__ */ new Set();
        gp.length > 0 && (gp.forEach(function(N) {
          i.add(ot(N) || "Component"), hs.add(N.type);
        }), gp = []);
        var l = /* @__PURE__ */ new Set();
        Sp.length > 0 && (Sp.forEach(function(N) {
          l.add(ot(N) || "Component"), hs.add(N.type);
        }), Sp = []);
        var c = /* @__PURE__ */ new Set();
        if (bp.length > 0 && (bp.forEach(function(N) {
          c.add(ot(N) || "Component"), hs.add(N.type);
        }), bp = []), t.size > 0) {
          var p = vs(t);
          g(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, p);
        }
        if (i.size > 0) {
          var m = vs(i);
          g(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state

Please update the following components: %s`, m);
        }
        if (c.size > 0) {
          var S = vs(c);
          g(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, S);
        }
        if (e.size > 0) {
          var E = vs(e);
          x(`componentWillMount has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, E);
        }
        if (a.size > 0) {
          var T = vs(a);
          x(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, T);
        }
        if (l.size > 0) {
          var _ = vs(l);
          x(`componentWillUpdate has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, _);
        }
      };
      var pm = /* @__PURE__ */ new Map(), DE = /* @__PURE__ */ new Set();
      Ci.recordLegacyContextWarning = function(e, t) {
        var a = Yw(e);
        if (a === null) {
          g("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.");
          return;
        }
        if (!DE.has(e.type)) {
          var i = pm.get(a);
          (e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], pm.set(a, i)), i.push(e));
        }
      }, Ci.flushLegacyContextWarning = function() {
        pm.forEach(function(e, t) {
          if (e.length !== 0) {
            var a = e[0], i = /* @__PURE__ */ new Set();
            e.forEach(function(c) {
              i.add(ot(c) || "Component"), DE.add(c.type);
            });
            var l = vs(i);
            try {
              Yt(a), g(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://reactjs.org/link/legacy-context`, l);
            } finally {
              un();
            }
          }
        });
      }, Ci.discardPendingWarnings = function() {
        hp = [], mp = [], yp = [], gp = [], Sp = [], bp = [], pm = /* @__PURE__ */ new Map();
      };
    }
    var aS, iS, oS, lS, uS, NE = function(e, t) {
    };
    aS = !1, iS = !1, oS = {}, lS = {}, uS = {}, NE = function(e, t) {
      if (!(e === null || typeof e != "object") && !(!e._store || e._store.validated || e.key != null)) {
        if (typeof e._store != "object")
          throw new Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
        e._store.validated = !0;
        var a = ot(t) || "Component";
        lS[a] || (lS[a] = !0, g('Each child in a list should have a unique "key" prop. See https://reactjs.org/link/warning-keys for more information.'));
      }
    };
    function qw(e) {
      return e.prototype && e.prototype.isReactComponent;
    }
    function Ep(e, t, a) {
      var i = a.ref;
      if (i !== null && typeof i != "function" && typeof i != "object") {
        if ((e.mode & At || Xe) && // We warn in ReactElement.js if owner and self are equal for string refs
        // because these cannot be automatically converted to an arrow function
        // using a codemod. Therefore, we don't have to warn about string refs again.
        !(a._owner && a._self && a._owner.stateNode !== a._self) && // Will already throw with "Function components cannot have string refs"
        !(a._owner && a._owner.tag !== D) && // Will already warn with "Function components cannot be given refs"
        !(typeof a.type == "function" && !qw(a.type)) && // Will already throw with "Element ref was specified as a string (someStringRef) but no owner was set"
        a._owner) {
          var l = ot(e) || "Component";
          oS[l] || (g('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. We recommend using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', l, i), oS[l] = !0);
        }
        if (a._owner) {
          var c = a._owner, p;
          if (c) {
            var m = c;
            if (m.tag !== D)
              throw new Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref");
            p = m.stateNode;
          }
          if (!p)
            throw new Error("Missing owner for string ref " + i + ". This error is likely caused by a bug in React. Please file an issue.");
          var S = p;
          ar(i, "ref");
          var E = "" + i;
          if (t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === E)
            return t.ref;
          var T = function(_) {
            var N = S.refs;
            _ === null ? delete N[E] : N[E] = _;
          };
          return T._stringRef = E, T;
        } else {
          if (typeof i != "string")
            throw new Error("Expected ref to be a function, a string, an object returned by React.createRef(), or null.");
          if (!a._owner)
            throw new Error("Element ref was specified as a string (" + i + `) but no owner was set. This could happen for one of the following reasons:
1. You may be adding a ref to a function component
2. You may be adding a ref to a component that was not created inside a component's render method
3. You have multiple copies of React loaded
See https://reactjs.org/link/refs-must-have-owner for more information.`);
        }
      }
      return i;
    }
    function vm(e, t) {
      var a = Object.prototype.toString.call(t);
      throw new Error("Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
    }
    function hm(e) {
      {
        var t = ot(e) || "Component";
        if (uS[t])
          return;
        uS[t] = !0, g("Functions are not valid as a React child. This may happen if you return a Component instead of <Component /> from render. Or maybe you meant to call this function rather than return it.");
      }
    }
    function ME(e) {
      var t = e._payload, a = e._init;
      return a(t);
    }
    function _E(e) {
      function t(A, X) {
        if (e) {
          var F = A.deletions;
          F === null ? (A.deletions = [X], A.flags |= la) : F.push(X);
        }
      }
      function a(A, X) {
        if (!e)
          return null;
        for (var F = X; F !== null; )
          t(A, F), F = F.sibling;
        return null;
      }
      function i(A, X) {
        for (var F = /* @__PURE__ */ new Map(), fe = X; fe !== null; )
          fe.key !== null ? F.set(fe.key, fe) : F.set(fe.index, fe), fe = fe.sibling;
        return F;
      }
      function l(A, X) {
        var F = Ts(A, X);
        return F.index = 0, F.sibling = null, F;
      }
      function c(A, X, F) {
        if (A.index = F, !e)
          return A.flags |= Ha, X;
        var fe = A.alternate;
        if (fe !== null) {
          var Me = fe.index;
          return Me < X ? (A.flags |= Jt, X) : Me;
        } else
          return A.flags |= Jt, X;
      }
      function p(A) {
        return e && A.alternate === null && (A.flags |= Jt), A;
      }
      function m(A, X, F, fe) {
        if (X === null || X.tag !== J) {
          var Me = r0(F, A.mode, fe);
          return Me.return = A, Me;
        } else {
          var Oe = l(X, F);
          return Oe.return = A, Oe;
        }
      }
      function S(A, X, F, fe) {
        var Me = F.type;
        if (Me === fl)
          return T(A, X, F.props.children, fe, F.key);
        if (X !== null && (X.elementType === Me || // Keep this check inline so it only runs on the false path:
        Fx(X, F) || // Lazy types should reconcile their resolved type.
        // We need to do this after the Hot Reloading check above,
        // because hot reloading has different semantics than prod because
        // it doesn't resuspend. So we can't let the call below suspend.
        typeof Me == "object" && Me !== null && Me.$$typeof === lr && ME(Me) === X.type)) {
          var Oe = l(X, F.props);
          return Oe.ref = Ep(A, X, F), Oe.return = A, Oe._debugSource = F._source, Oe._debugOwner = F._owner, Oe;
        }
        var Ke = n0(F, A.mode, fe);
        return Ke.ref = Ep(A, X, F), Ke.return = A, Ke;
      }
      function E(A, X, F, fe) {
        if (X === null || X.tag !== q || X.stateNode.containerInfo !== F.containerInfo || X.stateNode.implementation !== F.implementation) {
          var Me = a0(F, A.mode, fe);
          return Me.return = A, Me;
        } else {
          var Oe = l(X, F.children || []);
          return Oe.return = A, Oe;
        }
      }
      function T(A, X, F, fe, Me) {
        if (X === null || X.tag !== se) {
          var Oe = au(F, A.mode, fe, Me);
          return Oe.return = A, Oe;
        } else {
          var Ke = l(X, F);
          return Ke.return = A, Ke;
        }
      }
      function _(A, X, F) {
        if (typeof X == "string" && X !== "" || typeof X == "number") {
          var fe = r0("" + X, A.mode, F);
          return fe.return = A, fe;
        }
        if (typeof X == "object" && X !== null) {
          switch (X.$$typeof) {
            case Li: {
              var Me = n0(X, A.mode, F);
              return Me.ref = Ep(A, null, X), Me.return = A, Me;
            }
            case Ta: {
              var Oe = a0(X, A.mode, F);
              return Oe.return = A, Oe;
            }
            case lr: {
              var Ke = X._payload, rt = X._init;
              return _(A, rt(Ke), F);
            }
          }
          if (In(X) || Vt(X)) {
            var Pt = au(X, A.mode, F, null);
            return Pt.return = A, Pt;
          }
          vm(A, X);
        }
        return typeof X == "function" && hm(A), null;
      }
      function N(A, X, F, fe) {
        var Me = X !== null ? X.key : null;
        if (typeof F == "string" && F !== "" || typeof F == "number")
          return Me !== null ? null : m(A, X, "" + F, fe);
        if (typeof F == "object" && F !== null) {
          switch (F.$$typeof) {
            case Li:
              return F.key === Me ? S(A, X, F, fe) : null;
            case Ta:
              return F.key === Me ? E(A, X, F, fe) : null;
            case lr: {
              var Oe = F._payload, Ke = F._init;
              return N(A, X, Ke(Oe), fe);
            }
          }
          if (In(F) || Vt(F))
            return Me !== null ? null : T(A, X, F, fe, null);
          vm(A, F);
        }
        return typeof F == "function" && hm(A), null;
      }
      function V(A, X, F, fe, Me) {
        if (typeof fe == "string" && fe !== "" || typeof fe == "number") {
          var Oe = A.get(F) || null;
          return m(X, Oe, "" + fe, Me);
        }
        if (typeof fe == "object" && fe !== null) {
          switch (fe.$$typeof) {
            case Li: {
              var Ke = A.get(fe.key === null ? F : fe.key) || null;
              return S(X, Ke, fe, Me);
            }
            case Ta: {
              var rt = A.get(fe.key === null ? F : fe.key) || null;
              return E(X, rt, fe, Me);
            }
            case lr:
              var Pt = fe._payload, Dt = fe._init;
              return V(A, X, F, Dt(Pt), Me);
          }
          if (In(fe) || Vt(fe)) {
            var Ln = A.get(F) || null;
            return T(X, Ln, fe, Me, null);
          }
          vm(X, fe);
        }
        return typeof fe == "function" && hm(X), null;
      }
      function $(A, X, F) {
        {
          if (typeof A != "object" || A === null)
            return X;
          switch (A.$$typeof) {
            case Li:
            case Ta:
              NE(A, F);
              var fe = A.key;
              if (typeof fe != "string")
                break;
              if (X === null) {
                X = /* @__PURE__ */ new Set(), X.add(fe);
                break;
              }
              if (!X.has(fe)) {
                X.add(fe);
                break;
              }
              g("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", fe);
              break;
            case lr:
              var Me = A._payload, Oe = A._init;
              $(Oe(Me), X, F);
              break;
          }
        }
        return X;
      }
      function K(A, X, F, fe) {
        for (var Me = null, Oe = 0; Oe < F.length; Oe++) {
          var Ke = F[Oe];
          Me = $(Ke, Me, A);
        }
        for (var rt = null, Pt = null, Dt = X, Ln = 0, Nt = 0, On = null; Dt !== null && Nt < F.length; Nt++) {
          Dt.index > Nt ? (On = Dt, Dt = null) : On = Dt.sibling;
          var Br = N(A, Dt, F[Nt], fe);
          if (Br === null) {
            Dt === null && (Dt = On);
            break;
          }
          e && Dt && Br.alternate === null && t(A, Dt), Ln = c(Br, Ln, Nt), Pt === null ? rt = Br : Pt.sibling = Br, Pt = Br, Dt = On;
        }
        if (Nt === F.length) {
          if (a(A, Dt), Sr()) {
            var wr = Nt;
            fs(A, wr);
          }
          return rt;
        }
        if (Dt === null) {
          for (; Nt < F.length; Nt++) {
            var Aa = _(A, F[Nt], fe);
            Aa !== null && (Ln = c(Aa, Ln, Nt), Pt === null ? rt = Aa : Pt.sibling = Aa, Pt = Aa);
          }
          if (Sr()) {
            var ea = Nt;
            fs(A, ea);
          }
          return rt;
        }
        for (var ta = i(A, Dt); Nt < F.length; Nt++) {
          var $r = V(ta, A, Nt, F[Nt], fe);
          $r !== null && (e && $r.alternate !== null && ta.delete($r.key === null ? Nt : $r.key), Ln = c($r, Ln, Nt), Pt === null ? rt = $r : Pt.sibling = $r, Pt = $r);
        }
        if (e && ta.forEach(function(wf) {
          return t(A, wf);
        }), Sr()) {
          var sl = Nt;
          fs(A, sl);
        }
        return rt;
      }
      function we(A, X, F, fe) {
        var Me = Vt(F);
        if (typeof Me != "function")
          throw new Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
        {
          typeof Symbol == "function" && // $FlowFixMe Flow doesn't know about toStringTag
          F[Symbol.toStringTag] === "Generator" && (iS || g("Using Generators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. Keep in mind you might need to polyfill these features for older browsers."), iS = !0), F.entries === Me && (aS || g("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), aS = !0);
          var Oe = Me.call(F);
          if (Oe)
            for (var Ke = null, rt = Oe.next(); !rt.done; rt = Oe.next()) {
              var Pt = rt.value;
              Ke = $(Pt, Ke, A);
            }
        }
        var Dt = Me.call(F);
        if (Dt == null)
          throw new Error("An iterable object provided no iterator.");
        for (var Ln = null, Nt = null, On = X, Br = 0, wr = 0, Aa = null, ea = Dt.next(); On !== null && !ea.done; wr++, ea = Dt.next()) {
          On.index > wr ? (Aa = On, On = null) : Aa = On.sibling;
          var ta = N(A, On, ea.value, fe);
          if (ta === null) {
            On === null && (On = Aa);
            break;
          }
          e && On && ta.alternate === null && t(A, On), Br = c(ta, Br, wr), Nt === null ? Ln = ta : Nt.sibling = ta, Nt = ta, On = Aa;
        }
        if (ea.done) {
          if (a(A, On), Sr()) {
            var $r = wr;
            fs(A, $r);
          }
          return Ln;
        }
        if (On === null) {
          for (; !ea.done; wr++, ea = Dt.next()) {
            var sl = _(A, ea.value, fe);
            sl !== null && (Br = c(sl, Br, wr), Nt === null ? Ln = sl : Nt.sibling = sl, Nt = sl);
          }
          if (Sr()) {
            var wf = wr;
            fs(A, wf);
          }
          return Ln;
        }
        for (var Jp = i(A, On); !ea.done; wr++, ea = Dt.next()) {
          var po = V(Jp, A, wr, ea.value, fe);
          po !== null && (e && po.alternate !== null && Jp.delete(po.key === null ? wr : po.key), Br = c(po, Br, wr), Nt === null ? Ln = po : Nt.sibling = po, Nt = po);
        }
        if (e && Jp.forEach(function(SN) {
          return t(A, SN);
        }), Sr()) {
          var gN = wr;
          fs(A, gN);
        }
        return Ln;
      }
      function We(A, X, F, fe) {
        if (X !== null && X.tag === J) {
          a(A, X.sibling);
          var Me = l(X, F);
          return Me.return = A, Me;
        }
        a(A, X);
        var Oe = r0(F, A.mode, fe);
        return Oe.return = A, Oe;
      }
      function He(A, X, F, fe) {
        for (var Me = F.key, Oe = X; Oe !== null; ) {
          if (Oe.key === Me) {
            var Ke = F.type;
            if (Ke === fl) {
              if (Oe.tag === se) {
                a(A, Oe.sibling);
                var rt = l(Oe, F.props.children);
                return rt.return = A, rt._debugSource = F._source, rt._debugOwner = F._owner, rt;
              }
            } else if (Oe.elementType === Ke || // Keep this check inline so it only runs on the false path:
            Fx(Oe, F) || // Lazy types should reconcile their resolved type.
            // We need to do this after the Hot Reloading check above,
            // because hot reloading has different semantics than prod because
            // it doesn't resuspend. So we can't let the call below suspend.
            typeof Ke == "object" && Ke !== null && Ke.$$typeof === lr && ME(Ke) === Oe.type) {
              a(A, Oe.sibling);
              var Pt = l(Oe, F.props);
              return Pt.ref = Ep(A, Oe, F), Pt.return = A, Pt._debugSource = F._source, Pt._debugOwner = F._owner, Pt;
            }
            a(A, Oe);
            break;
          } else
            t(A, Oe);
          Oe = Oe.sibling;
        }
        if (F.type === fl) {
          var Dt = au(F.props.children, A.mode, fe, F.key);
          return Dt.return = A, Dt;
        } else {
          var Ln = n0(F, A.mode, fe);
          return Ln.ref = Ep(A, X, F), Ln.return = A, Ln;
        }
      }
      function bt(A, X, F, fe) {
        for (var Me = F.key, Oe = X; Oe !== null; ) {
          if (Oe.key === Me)
            if (Oe.tag === q && Oe.stateNode.containerInfo === F.containerInfo && Oe.stateNode.implementation === F.implementation) {
              a(A, Oe.sibling);
              var Ke = l(Oe, F.children || []);
              return Ke.return = A, Ke;
            } else {
              a(A, Oe);
              break;
            }
          else
            t(A, Oe);
          Oe = Oe.sibling;
        }
        var rt = a0(F, A.mode, fe);
        return rt.return = A, rt;
      }
      function pt(A, X, F, fe) {
        var Me = typeof F == "object" && F !== null && F.type === fl && F.key === null;
        if (Me && (F = F.props.children), typeof F == "object" && F !== null) {
          switch (F.$$typeof) {
            case Li:
              return p(He(A, X, F, fe));
            case Ta:
              return p(bt(A, X, F, fe));
            case lr:
              var Oe = F._payload, Ke = F._init;
              return pt(A, X, Ke(Oe), fe);
          }
          if (In(F))
            return K(A, X, F, fe);
          if (Vt(F))
            return we(A, X, F, fe);
          vm(A, F);
        }
        return typeof F == "string" && F !== "" || typeof F == "number" ? p(We(A, X, "" + F, fe)) : (typeof F == "function" && hm(A), a(A, X));
      }
      return pt;
    }
    var uf = _E(!0), LE = _E(!1);
    function Qw(e, t) {
      if (e !== null && t.child !== e.child)
        throw new Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        var a = t.child, i = Ts(a, a.pendingProps);
        for (t.child = i, i.return = t; a.sibling !== null; )
          a = a.sibling, i = i.sibling = Ts(a, a.pendingProps), i.return = t;
        i.sibling = null;
      }
    }
    function Gw(e, t) {
      for (var a = e.child; a !== null; )
        AD(a, t), a = a.sibling;
    }
    var sS = Il(null), cS;
    cS = {};
    var mm = null, sf = null, fS = null, ym = !1;
    function gm() {
      mm = null, sf = null, fS = null, ym = !1;
    }
    function zE() {
      ym = !0;
    }
    function UE() {
      ym = !1;
    }
    function AE(e, t, a) {
      Hr(sS, t._currentValue, e), t._currentValue = a, t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== cS && g("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = cS;
    }
    function dS(e, t) {
      var a = sS.current;
      jr(sS, t), e._currentValue = a;
    }
    function pS(e, t, a) {
      for (var i = e; i !== null; ) {
        var l = i.alternate;
        if (Wo(i.childLanes, t) ? l !== null && !Wo(l.childLanes, t) && (l.childLanes = lt(l.childLanes, t)) : (i.childLanes = lt(i.childLanes, t), l !== null && (l.childLanes = lt(l.childLanes, t))), i === a)
          break;
        i = i.return;
      }
      i !== a && g("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Kw(e, t, a) {
      Xw(e, t, a);
    }
    function Xw(e, t, a) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var l = void 0, c = i.dependencies;
        if (c !== null) {
          l = i.child;
          for (var p = c.firstContext; p !== null; ) {
            if (p.context === t) {
              if (i.tag === D) {
                var m = Bu(a), S = rl(Bt, m);
                S.tag = bm;
                var E = i.updateQueue;
                if (E !== null) {
                  var T = E.shared, _ = T.pending;
                  _ === null ? S.next = S : (S.next = _.next, _.next = S), T.pending = S;
                }
              }
              i.lanes = lt(i.lanes, a);
              var N = i.alternate;
              N !== null && (N.lanes = lt(N.lanes, a)), pS(i.return, a, e), c.lanes = lt(c.lanes, a);
              break;
            }
            p = p.next;
          }
        } else if (i.tag === me)
          l = i.type === e.type ? null : i.child;
        else if (i.tag === Ue) {
          var V = i.return;
          if (V === null)
            throw new Error("We just came from a parent so we must have had a parent. This is a bug in React.");
          V.lanes = lt(V.lanes, a);
          var $ = V.alternate;
          $ !== null && ($.lanes = lt($.lanes, a)), pS(V, a, e), l = i.sibling;
        } else
          l = i.child;
        if (l !== null)
          l.return = i;
        else
          for (l = i; l !== null; ) {
            if (l === e) {
              l = null;
              break;
            }
            var K = l.sibling;
            if (K !== null) {
              K.return = l.return, l = K;
              break;
            }
            l = l.return;
          }
        i = l;
      }
    }
    function cf(e, t) {
      mm = e, sf = null, fS = null;
      var a = e.dependencies;
      if (a !== null) {
        var i = a.firstContext;
        i !== null && (Ur(a.lanes, t) && Ap(), a.firstContext = null);
      }
    }
    function Hn(e) {
      ym && g("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      var t = e._currentValue;
      if (fS !== e) {
        var a = {
          context: e,
          memoizedValue: t,
          next: null
        };
        if (sf === null) {
          if (mm === null)
            throw new Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
          sf = a, mm.dependencies = {
            lanes: re,
            firstContext: a
          };
        } else
          sf = sf.next = a;
      }
      return t;
    }
    var ms = null;
    function vS(e) {
      ms === null ? ms = [e] : ms.push(e);
    }
    function Zw() {
      if (ms !== null) {
        for (var e = 0; e < ms.length; e++) {
          var t = ms[e], a = t.interleaved;
          if (a !== null) {
            t.interleaved = null;
            var i = a.next, l = t.pending;
            if (l !== null) {
              var c = l.next;
              l.next = i, a.next = c;
            }
            t.pending = a;
          }
        }
        ms = null;
      }
    }
    function FE(e, t, a, i) {
      var l = t.interleaved;
      return l === null ? (a.next = a, vS(t)) : (a.next = l.next, l.next = a), t.interleaved = a, Sm(e, i);
    }
    function Jw(e, t, a, i) {
      var l = t.interleaved;
      l === null ? (a.next = a, vS(t)) : (a.next = l.next, l.next = a), t.interleaved = a;
    }
    function ek(e, t, a, i) {
      var l = t.interleaved;
      return l === null ? (a.next = a, vS(t)) : (a.next = l.next, l.next = a), t.interleaved = a, Sm(e, i);
    }
    function ya(e, t) {
      return Sm(e, t);
    }
    var tk = Sm;
    function Sm(e, t) {
      e.lanes = lt(e.lanes, t);
      var a = e.alternate;
      a !== null && (a.lanes = lt(a.lanes, t)), a === null && (e.flags & (Jt | Nr)) !== $e && Lx(e);
      for (var i = e, l = e.return; l !== null; )
        l.childLanes = lt(l.childLanes, t), a = l.alternate, a !== null ? a.childLanes = lt(a.childLanes, t) : (l.flags & (Jt | Nr)) !== $e && Lx(e), i = l, l = l.return;
      if (i.tag === z) {
        var c = i.stateNode;
        return c;
      } else
        return null;
    }
    var PE = 0, jE = 1, bm = 2, hS = 3, Em = !1, mS, Cm;
    mS = !1, Cm = null;
    function yS(e) {
      var t = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          interleaved: null,
          lanes: re
        },
        effects: null
      };
      e.updateQueue = t;
    }
    function HE(e, t) {
      var a = t.updateQueue, i = e.updateQueue;
      if (a === i) {
        var l = {
          baseState: i.baseState,
          firstBaseUpdate: i.firstBaseUpdate,
          lastBaseUpdate: i.lastBaseUpdate,
          shared: i.shared,
          effects: i.effects
        };
        t.updateQueue = l;
      }
    }
    function rl(e, t) {
      var a = {
        eventTime: e,
        lane: t,
        tag: PE,
        payload: null,
        callback: null,
        next: null
      };
      return a;
    }
    function Ql(e, t, a) {
      var i = e.updateQueue;
      if (i === null)
        return null;
      var l = i.shared;
      if (Cm === l && !mS && (g("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback."), mS = !0), JO()) {
        var c = l.pending;
        return c === null ? t.next = t : (t.next = c.next, c.next = t), l.pending = t, tk(e, a);
      } else
        return ek(e, l, t, a);
    }
    function xm(e, t, a) {
      var i = t.updateQueue;
      if (i !== null) {
        var l = i.shared;
        if (zd(a)) {
          var c = l.lanes;
          c = Ad(c, e.pendingLanes);
          var p = lt(c, a);
          l.lanes = p, Uc(e, p);
        }
      }
    }
    function gS(e, t) {
      var a = e.updateQueue, i = e.alternate;
      if (i !== null) {
        var l = i.updateQueue;
        if (a === l) {
          var c = null, p = null, m = a.firstBaseUpdate;
          if (m !== null) {
            var S = m;
            do {
              var E = {
                eventTime: S.eventTime,
                lane: S.lane,
                tag: S.tag,
                payload: S.payload,
                callback: S.callback,
                next: null
              };
              p === null ? c = p = E : (p.next = E, p = E), S = S.next;
            } while (S !== null);
            p === null ? c = p = t : (p.next = t, p = t);
          } else
            c = p = t;
          a = {
            baseState: l.baseState,
            firstBaseUpdate: c,
            lastBaseUpdate: p,
            shared: l.shared,
            effects: l.effects
          }, e.updateQueue = a;
          return;
        }
      }
      var T = a.lastBaseUpdate;
      T === null ? a.firstBaseUpdate = t : T.next = t, a.lastBaseUpdate = t;
    }
    function nk(e, t, a, i, l, c) {
      switch (a.tag) {
        case jE: {
          var p = a.payload;
          if (typeof p == "function") {
            zE();
            var m = p.call(c, i, l);
            {
              if (e.mode & At) {
                en(!0);
                try {
                  p.call(c, i, l);
                } finally {
                  en(!1);
                }
              }
              UE();
            }
            return m;
          }
          return p;
        }
        case hS:
          e.flags = e.flags & ~An | Ve;
        case PE: {
          var S = a.payload, E;
          if (typeof S == "function") {
            zE(), E = S.call(c, i, l);
            {
              if (e.mode & At) {
                en(!0);
                try {
                  S.call(c, i, l);
                } finally {
                  en(!1);
                }
              }
              UE();
            }
          } else
            E = S;
          return E == null ? i : ht({}, i, E);
        }
        case bm:
          return Em = !0, i;
      }
      return i;
    }
    function Tm(e, t, a, i) {
      var l = e.updateQueue;
      Em = !1, Cm = l.shared;
      var c = l.firstBaseUpdate, p = l.lastBaseUpdate, m = l.shared.pending;
      if (m !== null) {
        l.shared.pending = null;
        var S = m, E = S.next;
        S.next = null, p === null ? c = E : p.next = E, p = S;
        var T = e.alternate;
        if (T !== null) {
          var _ = T.updateQueue, N = _.lastBaseUpdate;
          N !== p && (N === null ? _.firstBaseUpdate = E : N.next = E, _.lastBaseUpdate = S);
        }
      }
      if (c !== null) {
        var V = l.baseState, $ = re, K = null, we = null, We = null, He = c;
        do {
          var bt = He.lane, pt = He.eventTime;
          if (Wo(i, bt)) {
            if (We !== null) {
              var X = {
                eventTime: pt,
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: xt,
                tag: He.tag,
                payload: He.payload,
                callback: He.callback,
                next: null
              };
              We = We.next = X;
            }
            V = nk(e, l, He, V, t, a);
            var F = He.callback;
            if (F !== null && // If the update was already committed, we should not queue its
            // callback again.
            He.lane !== xt) {
              e.flags |= Wt;
              var fe = l.effects;
              fe === null ? l.effects = [He] : fe.push(He);
            }
          } else {
            var A = {
              eventTime: pt,
              lane: bt,
              tag: He.tag,
              payload: He.payload,
              callback: He.callback,
              next: null
            };
            We === null ? (we = We = A, K = V) : We = We.next = A, $ = lt($, bt);
          }
          if (He = He.next, He === null) {
            if (m = l.shared.pending, m === null)
              break;
            var Me = m, Oe = Me.next;
            Me.next = null, He = Oe, l.lastBaseUpdate = Me, l.shared.pending = null;
          }
        } while (!0);
        We === null && (K = V), l.baseState = K, l.firstBaseUpdate = we, l.lastBaseUpdate = We;
        var Ke = l.shared.interleaved;
        if (Ke !== null) {
          var rt = Ke;
          do
            $ = lt($, rt.lane), rt = rt.next;
          while (rt !== Ke);
        } else c === null && (l.shared.lanes = re);
        Qp($), e.lanes = $, e.memoizedState = V;
      }
      Cm = null;
    }
    function rk(e, t) {
      if (typeof e != "function")
        throw new Error("Invalid argument passed as callback. Expected a function. Instead " + ("received: " + e));
      e.call(t);
    }
    function VE() {
      Em = !1;
    }
    function Rm() {
      return Em;
    }
    function BE(e, t, a) {
      var i = t.effects;
      if (t.effects = null, i !== null)
        for (var l = 0; l < i.length; l++) {
          var c = i[l], p = c.callback;
          p !== null && (c.callback = null, rk(p, a));
        }
    }
    var Cp = {}, Gl = Il(Cp), xp = Il(Cp), wm = Il(Cp);
    function km(e) {
      if (e === Cp)
        throw new Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
      return e;
    }
    function $E() {
      var e = km(wm.current);
      return e;
    }
    function SS(e, t) {
      Hr(wm, t, e), Hr(xp, e, e), Hr(Gl, Cp, e);
      var a = b1(t);
      jr(Gl, e), Hr(Gl, a, e);
    }
    function ff(e) {
      jr(Gl, e), jr(xp, e), jr(wm, e);
    }
    function bS() {
      var e = km(Gl.current);
      return e;
    }
    function IE(e) {
      km(wm.current);
      var t = km(Gl.current), a = E1(t, e.type);
      t !== a && (Hr(xp, e, e), Hr(Gl, a, e));
    }
    function ES(e) {
      xp.current === e && (jr(Gl, e), jr(xp, e));
    }
    var ak = 0, WE = 1, YE = 1, Tp = 2, xi = Il(ak);
    function CS(e, t) {
      return (e & t) !== 0;
    }
    function df(e) {
      return e & WE;
    }
    function xS(e, t) {
      return e & WE | t;
    }
    function ik(e, t) {
      return e | t;
    }
    function Kl(e, t) {
      Hr(xi, t, e);
    }
    function pf(e) {
      jr(xi, e);
    }
    function ok(e, t) {
      var a = e.memoizedState;
      return a !== null ? a.dehydrated !== null : (e.memoizedProps, !0);
    }
    function Om(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === ee) {
          var a = t.memoizedState;
          if (a !== null) {
            var i = a.dehydrated;
            if (i === null || sE(i) || Vg(i))
              return t;
          }
        } else if (t.tag === Le && // revealOrder undefined can't be trusted because it don't
        // keep track of whether it suspended or not.
        t.memoizedProps.revealOrder !== void 0) {
          var l = (t.flags & Ve) !== $e;
          if (l)
            return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e)
          return null;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var ga = (
      /*   */
      0
    ), Gn = (
      /* */
      1
    ), io = (
      /*  */
      2
    ), Kn = (
      /*    */
      4
    ), br = (
      /*   */
      8
    ), TS = [];
    function RS() {
      for (var e = 0; e < TS.length; e++) {
        var t = TS[e];
        t._workInProgressVersionPrimary = null;
      }
      TS.length = 0;
    }
    function lk(e, t) {
      var a = t._getVersion, i = a(t._source);
      e.mutableSourceEagerHydrationData == null ? e.mutableSourceEagerHydrationData = [t, i] : e.mutableSourceEagerHydrationData.push(t, i);
    }
    var Ne = y.ReactCurrentDispatcher, Rp = y.ReactCurrentBatchConfig, wS, vf;
    wS = /* @__PURE__ */ new Set();
    var ys = re, Ft = null, Xn = null, Zn = null, Dm = !1, wp = !1, kp = 0, uk = 0, sk = 25, te = null, Ja = null, Xl = -1, kS = !1;
    function Lt() {
      {
        var e = te;
        Ja === null ? Ja = [e] : Ja.push(e);
      }
    }
    function Ce() {
      {
        var e = te;
        Ja !== null && (Xl++, Ja[Xl] !== e && ck(e));
      }
    }
    function hf(e) {
      e != null && !In(e) && g("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", te, typeof e);
    }
    function ck(e) {
      {
        var t = ot(Ft);
        if (!wS.has(t) && (wS.add(t), Ja !== null)) {
          for (var a = "", i = 30, l = 0; l <= Xl; l++) {
            for (var c = Ja[l], p = l === Xl ? e : c, m = l + 1 + ". " + c; m.length < i; )
              m += " ";
            m += p + `
`, a += m;
          }
          g(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://reactjs.org/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`, t, a);
        }
      }
    }
    function Vr() {
      throw new Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`);
    }
    function OS(e, t) {
      if (kS)
        return !1;
      if (t === null)
        return g("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", te), !1;
      e.length !== t.length && g(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, te, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!ue(e[a], t[a]))
          return !1;
      return !0;
    }
    function mf(e, t, a, i, l, c) {
      ys = c, Ft = t, Ja = e !== null ? e._debugHookTypes : null, Xl = -1, kS = e !== null && e.type !== t.type, t.memoizedState = null, t.updateQueue = null, t.lanes = re, e !== null && e.memoizedState !== null ? Ne.current = vC : Ja !== null ? Ne.current = pC : Ne.current = dC;
      var p = a(i, l);
      if (wp) {
        var m = 0;
        do {
          if (wp = !1, kp = 0, m >= sk)
            throw new Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
          m += 1, kS = !1, Xn = null, Zn = null, t.updateQueue = null, Xl = -1, Ne.current = hC, p = a(i, l);
        } while (wp);
      }
      Ne.current = Bm, t._debugHookTypes = Ja;
      var S = Xn !== null && Xn.next !== null;
      if (ys = re, Ft = null, Xn = null, Zn = null, te = null, Ja = null, Xl = -1, e !== null && (e.flags & Cn) !== (t.flags & Cn) && // Disable this warning in legacy mode, because legacy Suspense is weird
      // and creates false positives. To make this work in legacy mode, we'd
      // need to mark fibers that commit in an incomplete state, somehow. For
      // now I'll disable the warning that most of the bugs that would trigger
      // it are either exclusive to concurrent mode or exist in both.
      (e.mode & ct) !== Ie && g("Internal React error: Expected static flag was missing. Please notify the React team."), Dm = !1, S)
        throw new Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
      return p;
    }
    function yf() {
      var e = kp !== 0;
      return kp = 0, e;
    }
    function qE(e, t, a) {
      t.updateQueue = e.updateQueue, (t.mode & kt) !== Ie ? t.flags &= -50333701 : t.flags &= -2053, e.lanes = $u(e.lanes, a);
    }
    function QE() {
      if (Ne.current = Bm, Dm) {
        for (var e = Ft.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        Dm = !1;
      }
      ys = re, Ft = null, Xn = null, Zn = null, Ja = null, Xl = -1, te = null, lC = !1, wp = !1, kp = 0;
    }
    function oo() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return Zn === null ? Ft.memoizedState = Zn = e : Zn = Zn.next = e, Zn;
    }
    function ei() {
      var e;
      if (Xn === null) {
        var t = Ft.alternate;
        t !== null ? e = t.memoizedState : e = null;
      } else
        e = Xn.next;
      var a;
      if (Zn === null ? a = Ft.memoizedState : a = Zn.next, a !== null)
        Zn = a, a = Zn.next, Xn = e;
      else {
        if (e === null)
          throw new Error("Rendered more hooks than during the previous render.");
        Xn = e;
        var i = {
          memoizedState: Xn.memoizedState,
          baseState: Xn.baseState,
          baseQueue: Xn.baseQueue,
          queue: Xn.queue,
          next: null
        };
        Zn === null ? Ft.memoizedState = Zn = i : Zn = Zn.next = i;
      }
      return Zn;
    }
    function GE() {
      return {
        lastEffect: null,
        stores: null
      };
    }
    function DS(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function NS(e, t, a) {
      var i = oo(), l;
      a !== void 0 ? l = a(t) : l = t, i.memoizedState = i.baseState = l;
      var c = {
        pending: null,
        interleaved: null,
        lanes: re,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      };
      i.queue = c;
      var p = c.dispatch = vk.bind(null, Ft, c);
      return [i.memoizedState, p];
    }
    function MS(e, t, a) {
      var i = ei(), l = i.queue;
      if (l === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      l.lastRenderedReducer = e;
      var c = Xn, p = c.baseQueue, m = l.pending;
      if (m !== null) {
        if (p !== null) {
          var S = p.next, E = m.next;
          p.next = E, m.next = S;
        }
        c.baseQueue !== p && g("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), c.baseQueue = p = m, l.pending = null;
      }
      if (p !== null) {
        var T = p.next, _ = c.baseState, N = null, V = null, $ = null, K = T;
        do {
          var we = K.lane;
          if (Wo(ys, we)) {
            if ($ !== null) {
              var He = {
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: xt,
                action: K.action,
                hasEagerState: K.hasEagerState,
                eagerState: K.eagerState,
                next: null
              };
              $ = $.next = He;
            }
            if (K.hasEagerState)
              _ = K.eagerState;
            else {
              var bt = K.action;
              _ = e(_, bt);
            }
          } else {
            var We = {
              lane: we,
              action: K.action,
              hasEagerState: K.hasEagerState,
              eagerState: K.eagerState,
              next: null
            };
            $ === null ? (V = $ = We, N = _) : $ = $.next = We, Ft.lanes = lt(Ft.lanes, we), Qp(we);
          }
          K = K.next;
        } while (K !== null && K !== T);
        $ === null ? N = _ : $.next = V, ue(_, i.memoizedState) || Ap(), i.memoizedState = _, i.baseState = N, i.baseQueue = $, l.lastRenderedState = _;
      }
      var pt = l.interleaved;
      if (pt !== null) {
        var A = pt;
        do {
          var X = A.lane;
          Ft.lanes = lt(Ft.lanes, X), Qp(X), A = A.next;
        } while (A !== pt);
      } else p === null && (l.lanes = re);
      var F = l.dispatch;
      return [i.memoizedState, F];
    }
    function _S(e, t, a) {
      var i = ei(), l = i.queue;
      if (l === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      l.lastRenderedReducer = e;
      var c = l.dispatch, p = l.pending, m = i.memoizedState;
      if (p !== null) {
        l.pending = null;
        var S = p.next, E = S;
        do {
          var T = E.action;
          m = e(m, T), E = E.next;
        } while (E !== S);
        ue(m, i.memoizedState) || Ap(), i.memoizedState = m, i.baseQueue === null && (i.baseState = m), l.lastRenderedState = m;
      }
      return [m, c];
    }
    function tz(e, t, a) {
    }
    function nz(e, t, a) {
    }
    function LS(e, t, a) {
      var i = Ft, l = oo(), c, p = Sr();
      if (p) {
        if (a === void 0)
          throw new Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        c = a(), vf || c !== a() && (g("The result of getServerSnapshot should be cached to avoid an infinite loop"), vf = !0);
      } else {
        if (c = t(), !vf) {
          var m = t();
          ue(c, m) || (g("The result of getSnapshot should be cached to avoid an infinite loop"), vf = !0);
        }
        var S = ly();
        if (S === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Lc(S, ys) || KE(i, t, c);
      }
      l.memoizedState = c;
      var E = {
        value: c,
        getSnapshot: t
      };
      return l.queue = E, zm(ZE.bind(null, i, E, e), [e]), i.flags |= Dr, Op(Gn | br, XE.bind(null, i, E, c, t), void 0, null), c;
    }
    function Nm(e, t, a) {
      var i = Ft, l = ei(), c = t();
      if (!vf) {
        var p = t();
        ue(c, p) || (g("The result of getSnapshot should be cached to avoid an infinite loop"), vf = !0);
      }
      var m = l.memoizedState, S = !ue(m, c);
      S && (l.memoizedState = c, Ap());
      var E = l.queue;
      if (Np(ZE.bind(null, i, E, e), [e]), E.getSnapshot !== t || S || // Check if the susbcribe function changed. We can save some memory by
      // checking whether we scheduled a subscription effect above.
      Zn !== null && Zn.memoizedState.tag & Gn) {
        i.flags |= Dr, Op(Gn | br, XE.bind(null, i, E, c, t), void 0, null);
        var T = ly();
        if (T === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Lc(T, ys) || KE(i, t, c);
      }
      return c;
    }
    function KE(e, t, a) {
      e.flags |= Ol;
      var i = {
        getSnapshot: t,
        value: a
      }, l = Ft.updateQueue;
      if (l === null)
        l = GE(), Ft.updateQueue = l, l.stores = [i];
      else {
        var c = l.stores;
        c === null ? l.stores = [i] : c.push(i);
      }
    }
    function XE(e, t, a, i) {
      t.value = a, t.getSnapshot = i, JE(t) && eC(e);
    }
    function ZE(e, t, a) {
      var i = function() {
        JE(t) && eC(e);
      };
      return a(i);
    }
    function JE(e) {
      var t = e.getSnapshot, a = e.value;
      try {
        var i = t();
        return !ue(a, i);
      } catch {
        return !0;
      }
    }
    function eC(e) {
      var t = ya(e, Qe);
      t !== null && nr(t, e, Qe, Bt);
    }
    function Mm(e) {
      var t = oo();
      typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        interleaved: null,
        lanes: re,
        dispatch: null,
        lastRenderedReducer: DS,
        lastRenderedState: e
      };
      t.queue = a;
      var i = a.dispatch = hk.bind(null, Ft, a);
      return [t.memoizedState, i];
    }
    function zS(e) {
      return MS(DS);
    }
    function US(e) {
      return _S(DS);
    }
    function Op(e, t, a, i) {
      var l = {
        tag: e,
        create: t,
        destroy: a,
        deps: i,
        // Circular
        next: null
      }, c = Ft.updateQueue;
      if (c === null)
        c = GE(), Ft.updateQueue = c, c.lastEffect = l.next = l;
      else {
        var p = c.lastEffect;
        if (p === null)
          c.lastEffect = l.next = l;
        else {
          var m = p.next;
          p.next = l, l.next = m, c.lastEffect = l;
        }
      }
      return l;
    }
    function AS(e) {
      var t = oo();
      {
        var a = {
          current: e
        };
        return t.memoizedState = a, a;
      }
    }
    function _m(e) {
      var t = ei();
      return t.memoizedState;
    }
    function Dp(e, t, a, i) {
      var l = oo(), c = i === void 0 ? null : i;
      Ft.flags |= e, l.memoizedState = Op(Gn | t, a, void 0, c);
    }
    function Lm(e, t, a, i) {
      var l = ei(), c = i === void 0 ? null : i, p = void 0;
      if (Xn !== null) {
        var m = Xn.memoizedState;
        if (p = m.destroy, c !== null) {
          var S = m.deps;
          if (OS(c, S)) {
            l.memoizedState = Op(t, a, p, c);
            return;
          }
        }
      }
      Ft.flags |= e, l.memoizedState = Op(Gn | t, a, p, c);
    }
    function zm(e, t) {
      return (Ft.mode & kt) !== Ie ? Dp(Va | Dr | oc, br, e, t) : Dp(Dr | oc, br, e, t);
    }
    function Np(e, t) {
      return Lm(Dr, br, e, t);
    }
    function FS(e, t) {
      return Dp(yt, io, e, t);
    }
    function Um(e, t) {
      return Lm(yt, io, e, t);
    }
    function PS(e, t) {
      var a = yt;
      return a |= fi, (Ft.mode & kt) !== Ie && (a |= Vi), Dp(a, Kn, e, t);
    }
    function Am(e, t) {
      return Lm(yt, Kn, e, t);
    }
    function tC(e, t) {
      if (typeof t == "function") {
        var a = t, i = e();
        return a(i), function() {
          a(null);
        };
      } else if (t != null) {
        var l = t;
        l.hasOwnProperty("current") || g("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(l).join(", ") + "}");
        var c = e();
        return l.current = c, function() {
          l.current = null;
        };
      }
    }
    function jS(e, t, a) {
      typeof t != "function" && g("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null, l = yt;
      return l |= fi, (Ft.mode & kt) !== Ie && (l |= Vi), Dp(l, Kn, tC.bind(null, t, e), i);
    }
    function Fm(e, t, a) {
      typeof t != "function" && g("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null;
      return Lm(yt, Kn, tC.bind(null, t, e), i);
    }
    function fk(e, t) {
    }
    var Pm = fk;
    function HS(e, t) {
      var a = oo(), i = t === void 0 ? null : t;
      return a.memoizedState = [e, i], e;
    }
    function jm(e, t) {
      var a = ei(), i = t === void 0 ? null : t, l = a.memoizedState;
      if (l !== null && i !== null) {
        var c = l[1];
        if (OS(i, c))
          return l[0];
      }
      return a.memoizedState = [e, i], e;
    }
    function VS(e, t) {
      var a = oo(), i = t === void 0 ? null : t, l = e();
      return a.memoizedState = [l, i], l;
    }
    function Hm(e, t) {
      var a = ei(), i = t === void 0 ? null : t, l = a.memoizedState;
      if (l !== null && i !== null) {
        var c = l[1];
        if (OS(i, c))
          return l[0];
      }
      var p = e();
      return a.memoizedState = [p, i], p;
    }
    function BS(e) {
      var t = oo();
      return t.memoizedState = e, e;
    }
    function nC(e) {
      var t = ei(), a = Xn, i = a.memoizedState;
      return aC(t, i, e);
    }
    function rC(e) {
      var t = ei();
      if (Xn === null)
        return t.memoizedState = e, e;
      var a = Xn.memoizedState;
      return aC(t, a, e);
    }
    function aC(e, t, a) {
      var i = !_d(ys);
      if (i) {
        if (!ue(a, t)) {
          var l = Ud();
          Ft.lanes = lt(Ft.lanes, l), Qp(l), e.baseState = !0;
        }
        return t;
      } else
        return e.baseState && (e.baseState = !1, Ap()), e.memoizedState = a, a;
    }
    function dk(e, t, a) {
      var i = va();
      Rn(yh(i, Wa)), e(!0);
      var l = Rp.transition;
      Rp.transition = {};
      var c = Rp.transition;
      Rp.transition._updatedFibers = /* @__PURE__ */ new Set();
      try {
        e(!1), t();
      } finally {
        if (Rn(i), Rp.transition = l, l === null && c._updatedFibers) {
          var p = c._updatedFibers.size;
          p > 10 && x("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), c._updatedFibers.clear();
        }
      }
    }
    function $S() {
      var e = Mm(!1), t = e[0], a = e[1], i = dk.bind(null, a), l = oo();
      return l.memoizedState = i, [t, i];
    }
    function iC() {
      var e = zS(), t = e[0], a = ei(), i = a.memoizedState;
      return [t, i];
    }
    function oC() {
      var e = US(), t = e[0], a = ei(), i = a.memoizedState;
      return [t, i];
    }
    var lC = !1;
    function pk() {
      return lC;
    }
    function IS() {
      var e = oo(), t = ly(), a = t.identifierPrefix, i;
      if (Sr()) {
        var l = Nw();
        i = ":" + a + "R" + l;
        var c = kp++;
        c > 0 && (i += "H" + c.toString(32)), i += ":";
      } else {
        var p = uk++;
        i = ":" + a + "r" + p.toString(32) + ":";
      }
      return e.memoizedState = i, i;
    }
    function Vm() {
      var e = ei(), t = e.memoizedState;
      return t;
    }
    function vk(e, t, a) {
      typeof arguments[3] == "function" && g("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = nu(e), l = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (uC(e))
        sC(t, l);
      else {
        var c = FE(e, t, l, i);
        if (c !== null) {
          var p = Jr();
          nr(c, e, i, p), cC(c, t, i);
        }
      }
      fC(e, i);
    }
    function hk(e, t, a) {
      typeof arguments[3] == "function" && g("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = nu(e), l = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (uC(e))
        sC(t, l);
      else {
        var c = e.alternate;
        if (e.lanes === re && (c === null || c.lanes === re)) {
          var p = t.lastRenderedReducer;
          if (p !== null) {
            var m;
            m = Ne.current, Ne.current = Ti;
            try {
              var S = t.lastRenderedState, E = p(S, a);
              if (l.hasEagerState = !0, l.eagerState = E, ue(E, S)) {
                Jw(e, t, l, i);
                return;
              }
            } catch {
            } finally {
              Ne.current = m;
            }
          }
        }
        var T = FE(e, t, l, i);
        if (T !== null) {
          var _ = Jr();
          nr(T, e, i, _), cC(T, t, i);
        }
      }
      fC(e, i);
    }
    function uC(e) {
      var t = e.alternate;
      return e === Ft || t !== null && t === Ft;
    }
    function sC(e, t) {
      wp = Dm = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function cC(e, t, a) {
      if (zd(a)) {
        var i = t.lanes;
        i = Ad(i, e.pendingLanes);
        var l = lt(i, a);
        t.lanes = l, Uc(e, l);
      }
    }
    function fC(e, t, a) {
      Lu(e, t);
    }
    var Bm = {
      readContext: Hn,
      useCallback: Vr,
      useContext: Vr,
      useEffect: Vr,
      useImperativeHandle: Vr,
      useInsertionEffect: Vr,
      useLayoutEffect: Vr,
      useMemo: Vr,
      useReducer: Vr,
      useRef: Vr,
      useState: Vr,
      useDebugValue: Vr,
      useDeferredValue: Vr,
      useTransition: Vr,
      useMutableSource: Vr,
      useSyncExternalStore: Vr,
      useId: Vr,
      unstable_isNewReconciler: W
    }, dC = null, pC = null, vC = null, hC = null, lo = null, Ti = null, $m = null;
    {
      var WS = function() {
        g("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      }, tt = function() {
        g("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://reactjs.org/link/rules-of-hooks");
      };
      dC = {
        readContext: function(e) {
          return Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", Lt(), hf(t), HS(e, t);
        },
        useContext: function(e) {
          return te = "useContext", Lt(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", Lt(), hf(t), zm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", Lt(), hf(a), jS(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", Lt(), hf(t), FS(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", Lt(), hf(t), PS(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", Lt(), hf(t);
          var a = Ne.current;
          Ne.current = lo;
          try {
            return VS(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", Lt();
          var i = Ne.current;
          Ne.current = lo;
          try {
            return NS(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", Lt(), AS(e);
        },
        useState: function(e) {
          te = "useState", Lt();
          var t = Ne.current;
          Ne.current = lo;
          try {
            return Mm(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", Lt(), void 0;
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", Lt(), BS(e);
        },
        useTransition: function() {
          return te = "useTransition", Lt(), $S();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", Lt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", Lt(), LS(e, t, a);
        },
        useId: function() {
          return te = "useId", Lt(), IS();
        },
        unstable_isNewReconciler: W
      }, pC = {
        readContext: function(e) {
          return Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", Ce(), HS(e, t);
        },
        useContext: function(e) {
          return te = "useContext", Ce(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", Ce(), zm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", Ce(), jS(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", Ce(), FS(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", Ce(), PS(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", Ce();
          var a = Ne.current;
          Ne.current = lo;
          try {
            return VS(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", Ce();
          var i = Ne.current;
          Ne.current = lo;
          try {
            return NS(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", Ce(), AS(e);
        },
        useState: function(e) {
          te = "useState", Ce();
          var t = Ne.current;
          Ne.current = lo;
          try {
            return Mm(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", Ce(), void 0;
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", Ce(), BS(e);
        },
        useTransition: function() {
          return te = "useTransition", Ce(), $S();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", Ce(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", Ce(), LS(e, t, a);
        },
        useId: function() {
          return te = "useId", Ce(), IS();
        },
        unstable_isNewReconciler: W
      }, vC = {
        readContext: function(e) {
          return Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", Ce(), jm(e, t);
        },
        useContext: function(e) {
          return te = "useContext", Ce(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", Ce(), Np(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", Ce(), Fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", Ce(), Um(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", Ce(), Am(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", Ce();
          var a = Ne.current;
          Ne.current = Ti;
          try {
            return Hm(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", Ce();
          var i = Ne.current;
          Ne.current = Ti;
          try {
            return MS(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", Ce(), _m();
        },
        useState: function(e) {
          te = "useState", Ce();
          var t = Ne.current;
          Ne.current = Ti;
          try {
            return zS(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", Ce(), Pm();
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", Ce(), nC(e);
        },
        useTransition: function() {
          return te = "useTransition", Ce(), iC();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", Ce(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", Ce(), Nm(e, t);
        },
        useId: function() {
          return te = "useId", Ce(), Vm();
        },
        unstable_isNewReconciler: W
      }, hC = {
        readContext: function(e) {
          return Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", Ce(), jm(e, t);
        },
        useContext: function(e) {
          return te = "useContext", Ce(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", Ce(), Np(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", Ce(), Fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", Ce(), Um(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", Ce(), Am(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", Ce();
          var a = Ne.current;
          Ne.current = $m;
          try {
            return Hm(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", Ce();
          var i = Ne.current;
          Ne.current = $m;
          try {
            return _S(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", Ce(), _m();
        },
        useState: function(e) {
          te = "useState", Ce();
          var t = Ne.current;
          Ne.current = $m;
          try {
            return US(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", Ce(), Pm();
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", Ce(), rC(e);
        },
        useTransition: function() {
          return te = "useTransition", Ce(), oC();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", Ce(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", Ce(), Nm(e, t);
        },
        useId: function() {
          return te = "useId", Ce(), Vm();
        },
        unstable_isNewReconciler: W
      }, lo = {
        readContext: function(e) {
          return WS(), Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", tt(), Lt(), HS(e, t);
        },
        useContext: function(e) {
          return te = "useContext", tt(), Lt(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", tt(), Lt(), zm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", tt(), Lt(), jS(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", tt(), Lt(), FS(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", tt(), Lt(), PS(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", tt(), Lt();
          var a = Ne.current;
          Ne.current = lo;
          try {
            return VS(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", tt(), Lt();
          var i = Ne.current;
          Ne.current = lo;
          try {
            return NS(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", tt(), Lt(), AS(e);
        },
        useState: function(e) {
          te = "useState", tt(), Lt();
          var t = Ne.current;
          Ne.current = lo;
          try {
            return Mm(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", tt(), Lt(), void 0;
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", tt(), Lt(), BS(e);
        },
        useTransition: function() {
          return te = "useTransition", tt(), Lt(), $S();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", tt(), Lt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", tt(), Lt(), LS(e, t, a);
        },
        useId: function() {
          return te = "useId", tt(), Lt(), IS();
        },
        unstable_isNewReconciler: W
      }, Ti = {
        readContext: function(e) {
          return WS(), Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", tt(), Ce(), jm(e, t);
        },
        useContext: function(e) {
          return te = "useContext", tt(), Ce(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", tt(), Ce(), Np(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", tt(), Ce(), Fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", tt(), Ce(), Um(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", tt(), Ce(), Am(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", tt(), Ce();
          var a = Ne.current;
          Ne.current = Ti;
          try {
            return Hm(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", tt(), Ce();
          var i = Ne.current;
          Ne.current = Ti;
          try {
            return MS(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", tt(), Ce(), _m();
        },
        useState: function(e) {
          te = "useState", tt(), Ce();
          var t = Ne.current;
          Ne.current = Ti;
          try {
            return zS(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", tt(), Ce(), Pm();
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", tt(), Ce(), nC(e);
        },
        useTransition: function() {
          return te = "useTransition", tt(), Ce(), iC();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", tt(), Ce(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", tt(), Ce(), Nm(e, t);
        },
        useId: function() {
          return te = "useId", tt(), Ce(), Vm();
        },
        unstable_isNewReconciler: W
      }, $m = {
        readContext: function(e) {
          return WS(), Hn(e);
        },
        useCallback: function(e, t) {
          return te = "useCallback", tt(), Ce(), jm(e, t);
        },
        useContext: function(e) {
          return te = "useContext", tt(), Ce(), Hn(e);
        },
        useEffect: function(e, t) {
          return te = "useEffect", tt(), Ce(), Np(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return te = "useImperativeHandle", tt(), Ce(), Fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return te = "useInsertionEffect", tt(), Ce(), Um(e, t);
        },
        useLayoutEffect: function(e, t) {
          return te = "useLayoutEffect", tt(), Ce(), Am(e, t);
        },
        useMemo: function(e, t) {
          te = "useMemo", tt(), Ce();
          var a = Ne.current;
          Ne.current = Ti;
          try {
            return Hm(e, t);
          } finally {
            Ne.current = a;
          }
        },
        useReducer: function(e, t, a) {
          te = "useReducer", tt(), Ce();
          var i = Ne.current;
          Ne.current = Ti;
          try {
            return _S(e, t, a);
          } finally {
            Ne.current = i;
          }
        },
        useRef: function(e) {
          return te = "useRef", tt(), Ce(), _m();
        },
        useState: function(e) {
          te = "useState", tt(), Ce();
          var t = Ne.current;
          Ne.current = Ti;
          try {
            return US(e);
          } finally {
            Ne.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return te = "useDebugValue", tt(), Ce(), Pm();
        },
        useDeferredValue: function(e) {
          return te = "useDeferredValue", tt(), Ce(), rC(e);
        },
        useTransition: function() {
          return te = "useTransition", tt(), Ce(), oC();
        },
        useMutableSource: function(e, t, a) {
          return te = "useMutableSource", tt(), Ce(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return te = "useSyncExternalStore", tt(), Ce(), Nm(e, t);
        },
        useId: function() {
          return te = "useId", tt(), Ce(), Vm();
        },
        unstable_isNewReconciler: W
      };
    }
    var Zl = v.unstable_now, mC = 0, Im = -1, Mp = -1, Wm = -1, YS = !1, Ym = !1;
    function yC() {
      return YS;
    }
    function mk() {
      Ym = !0;
    }
    function yk() {
      YS = !1, Ym = !1;
    }
    function gk() {
      YS = Ym, Ym = !1;
    }
    function gC() {
      return mC;
    }
    function SC() {
      mC = Zl();
    }
    function qS(e) {
      Mp = Zl(), e.actualStartTime < 0 && (e.actualStartTime = Zl());
    }
    function bC(e) {
      Mp = -1;
    }
    function qm(e, t) {
      if (Mp >= 0) {
        var a = Zl() - Mp;
        e.actualDuration += a, t && (e.selfBaseDuration = a), Mp = -1;
      }
    }
    function uo(e) {
      if (Im >= 0) {
        var t = Zl() - Im;
        Im = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case z:
              var i = a.stateNode;
              i.effectDuration += t;
              return;
            case I:
              var l = a.stateNode;
              l.effectDuration += t;
              return;
          }
          a = a.return;
        }
      }
    }
    function QS(e) {
      if (Wm >= 0) {
        var t = Zl() - Wm;
        Wm = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case z:
              var i = a.stateNode;
              i !== null && (i.passiveEffectDuration += t);
              return;
            case I:
              var l = a.stateNode;
              l !== null && (l.passiveEffectDuration += t);
              return;
          }
          a = a.return;
        }
      }
    }
    function so() {
      Im = Zl();
    }
    function GS() {
      Wm = Zl();
    }
    function KS(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function Ri(e, t) {
      if (e && e.defaultProps) {
        var a = ht({}, t), i = e.defaultProps;
        for (var l in i)
          a[l] === void 0 && (a[l] = i[l]);
        return a;
      }
      return t;
    }
    var XS = {}, ZS, JS, eb, tb, nb, EC, Qm, rb, ab, ib, _p;
    {
      ZS = /* @__PURE__ */ new Set(), JS = /* @__PURE__ */ new Set(), eb = /* @__PURE__ */ new Set(), tb = /* @__PURE__ */ new Set(), rb = /* @__PURE__ */ new Set(), nb = /* @__PURE__ */ new Set(), ab = /* @__PURE__ */ new Set(), ib = /* @__PURE__ */ new Set(), _p = /* @__PURE__ */ new Set();
      var CC = /* @__PURE__ */ new Set();
      Qm = function(e, t) {
        if (!(e === null || typeof e == "function")) {
          var a = t + "_" + e;
          CC.has(a) || (CC.add(a), g("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e));
        }
      }, EC = function(e, t) {
        if (t === void 0) {
          var a = Ut(e) || "Component";
          nb.has(a) || (nb.add(a), g("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", a));
        }
      }, Object.defineProperty(XS, "_processChildContext", {
        enumerable: !1,
        value: function() {
          throw new Error("_processChildContext is not available in React 16+. This likely means you have multiple copies of React and are attempting to nest a React 15 tree inside a React 16 tree using unstable_renderSubtreeIntoContainer, which isn't supported. Try to make sure you have only one copy of React (and ideally, switch to ReactDOM.createPortal).");
        }
      }), Object.freeze(XS);
    }
    function ob(e, t, a, i) {
      var l = e.memoizedState, c = a(i, l);
      {
        if (e.mode & At) {
          en(!0);
          try {
            c = a(i, l);
          } finally {
            en(!1);
          }
        }
        EC(t, c);
      }
      var p = c == null ? l : ht({}, l, c);
      if (e.memoizedState = p, e.lanes === re) {
        var m = e.updateQueue;
        m.baseState = p;
      }
    }
    var lb = {
      isMounted: th,
      enqueueSetState: function(e, t, a) {
        var i = kl(e), l = Jr(), c = nu(i), p = rl(l, c);
        p.payload = t, a != null && (Qm(a, "setState"), p.callback = a);
        var m = Ql(i, p, c);
        m !== null && (nr(m, i, c, l), xm(m, i, c)), Lu(i, c);
      },
      enqueueReplaceState: function(e, t, a) {
        var i = kl(e), l = Jr(), c = nu(i), p = rl(l, c);
        p.tag = jE, p.payload = t, a != null && (Qm(a, "replaceState"), p.callback = a);
        var m = Ql(i, p, c);
        m !== null && (nr(m, i, c, l), xm(m, i, c)), Lu(i, c);
      },
      enqueueForceUpdate: function(e, t) {
        var a = kl(e), i = Jr(), l = nu(a), c = rl(i, l);
        c.tag = bm, t != null && (Qm(t, "forceUpdate"), c.callback = t);
        var p = Ql(a, c, l);
        p !== null && (nr(p, a, l, i), xm(p, a, l)), pc(a, l);
      }
    };
    function xC(e, t, a, i, l, c, p) {
      var m = e.stateNode;
      if (typeof m.shouldComponentUpdate == "function") {
        var S = m.shouldComponentUpdate(i, c, p);
        {
          if (e.mode & At) {
            en(!0);
            try {
              S = m.shouldComponentUpdate(i, c, p);
            } finally {
              en(!1);
            }
          }
          S === void 0 && g("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", Ut(t) || "Component");
        }
        return S;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !Fe(a, i) || !Fe(l, c) : !0;
    }
    function Sk(e, t, a) {
      var i = e.stateNode;
      {
        var l = Ut(t) || "Component", c = i.render;
        c || (t.prototype && typeof t.prototype.render == "function" ? g("%s(...): No `render` method found on the returned component instance: did you accidentally return an object from the constructor?", l) : g("%s(...): No `render` method found on the returned component instance: you may have forgotten to define `render`.", l)), i.getInitialState && !i.getInitialState.isReactClassApproved && !i.state && g("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", l), i.getDefaultProps && !i.getDefaultProps.isReactClassApproved && g("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", l), i.propTypes && g("propTypes was defined as an instance property on %s. Use a static property to define propTypes instead.", l), i.contextType && g("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", l), t.childContextTypes && !_p.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & At) === Ie && (_p.add(t), g(`%s uses the legacy childContextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() instead

.Learn more about this warning here: https://reactjs.org/link/legacy-context`, l)), t.contextTypes && !_p.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & At) === Ie && (_p.add(t), g(`%s uses the legacy contextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() with static contextType instead.

Learn more about this warning here: https://reactjs.org/link/legacy-context`, l)), i.contextTypes && g("contextTypes was defined as an instance property on %s. Use a static property to define contextTypes instead.", l), t.contextType && t.contextTypes && !ab.has(t) && (ab.add(t), g("%s declares both contextTypes and contextType static properties. The legacy contextTypes property will be ignored.", l)), typeof i.componentShouldUpdate == "function" && g("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", l), t.prototype && t.prototype.isPureReactComponent && typeof i.shouldComponentUpdate < "u" && g("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", Ut(t) || "A pure component"), typeof i.componentDidUnmount == "function" && g("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", l), typeof i.componentDidReceiveProps == "function" && g("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", l), typeof i.componentWillRecieveProps == "function" && g("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", l), typeof i.UNSAFE_componentWillRecieveProps == "function" && g("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", l);
        var p = i.props !== a;
        i.props !== void 0 && p && g("%s(...): When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", l, l), i.defaultProps && g("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", l, l), typeof i.getSnapshotBeforeUpdate == "function" && typeof i.componentDidUpdate != "function" && !eb.has(t) && (eb.add(t), g("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", Ut(t))), typeof i.getDerivedStateFromProps == "function" && g("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", l), typeof i.getDerivedStateFromError == "function" && g("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", l), typeof t.getSnapshotBeforeUpdate == "function" && g("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", l);
        var m = i.state;
        m && (typeof m != "object" || In(m)) && g("%s.state: must be set to an object or null", l), typeof i.getChildContext == "function" && typeof t.childContextTypes != "object" && g("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", l);
      }
    }
    function TC(e, t) {
      t.updater = lb, e.stateNode = t, Mo(t, e), t._reactInternalInstance = XS;
    }
    function RC(e, t, a) {
      var i = !1, l = za, c = za, p = t.contextType;
      if ("contextType" in t) {
        var m = (
          // Allow null for conditional declaration
          p === null || p !== void 0 && p.$$typeof === lu && p._context === void 0
        );
        if (!m && !ib.has(t)) {
          ib.add(t);
          var S = "";
          p === void 0 ? S = " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof p != "object" ? S = " However, it is set to a " + typeof p + "." : p.$$typeof === pl ? S = " Did you accidentally pass the Context.Provider instead?" : p._context !== void 0 ? S = " Did you accidentally pass the Context.Consumer instead?" : S = " However, it is set to an object with keys {" + Object.keys(p).join(", ") + "}.", g("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", Ut(t) || "Component", S);
        }
      }
      if (typeof p == "object" && p !== null)
        c = Hn(p);
      else {
        l = nf(e, t, !0);
        var E = t.contextTypes;
        i = E != null, c = i ? rf(e, l) : za;
      }
      var T = new t(a, c);
      if (e.mode & At) {
        en(!0);
        try {
          T = new t(a, c);
        } finally {
          en(!1);
        }
      }
      var _ = e.memoizedState = T.state !== null && T.state !== void 0 ? T.state : null;
      TC(e, T);
      {
        if (typeof t.getDerivedStateFromProps == "function" && _ === null) {
          var N = Ut(t) || "Component";
          JS.has(N) || (JS.add(N), g("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", N, T.state === null ? "null" : "undefined", N));
        }
        if (typeof t.getDerivedStateFromProps == "function" || typeof T.getSnapshotBeforeUpdate == "function") {
          var V = null, $ = null, K = null;
          if (typeof T.componentWillMount == "function" && T.componentWillMount.__suppressDeprecationWarning !== !0 ? V = "componentWillMount" : typeof T.UNSAFE_componentWillMount == "function" && (V = "UNSAFE_componentWillMount"), typeof T.componentWillReceiveProps == "function" && T.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? $ = "componentWillReceiveProps" : typeof T.UNSAFE_componentWillReceiveProps == "function" && ($ = "UNSAFE_componentWillReceiveProps"), typeof T.componentWillUpdate == "function" && T.componentWillUpdate.__suppressDeprecationWarning !== !0 ? K = "componentWillUpdate" : typeof T.UNSAFE_componentWillUpdate == "function" && (K = "UNSAFE_componentWillUpdate"), V !== null || $ !== null || K !== null) {
            var we = Ut(t) || "Component", We = typeof t.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            tb.has(we) || (tb.add(we), g(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://reactjs.org/link/unsafe-component-lifecycles`, we, We, V !== null ? `
  ` + V : "", $ !== null ? `
  ` + $ : "", K !== null ? `
  ` + K : ""));
          }
        }
      }
      return i && vE(e, l, c), T;
    }
    function bk(e, t) {
      var a = t.state;
      typeof t.componentWillMount == "function" && t.componentWillMount(), typeof t.UNSAFE_componentWillMount == "function" && t.UNSAFE_componentWillMount(), a !== t.state && (g("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", ot(e) || "Component"), lb.enqueueReplaceState(t, t.state, null));
    }
    function wC(e, t, a, i) {
      var l = t.state;
      if (typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== l) {
        {
          var c = ot(e) || "Component";
          ZS.has(c) || (ZS.add(c), g("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", c));
        }
        lb.enqueueReplaceState(t, t.state, null);
      }
    }
    function ub(e, t, a, i) {
      Sk(e, t, a);
      var l = e.stateNode;
      l.props = a, l.state = e.memoizedState, l.refs = {}, yS(e);
      var c = t.contextType;
      if (typeof c == "object" && c !== null)
        l.context = Hn(c);
      else {
        var p = nf(e, t, !0);
        l.context = rf(e, p);
      }
      {
        if (l.state === a) {
          var m = Ut(t) || "Component";
          rb.has(m) || (rb.add(m), g("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", m));
        }
        e.mode & At && Ci.recordLegacyContextWarning(e, l), Ci.recordUnsafeLifecycleWarnings(e, l);
      }
      l.state = e.memoizedState;
      var S = t.getDerivedStateFromProps;
      if (typeof S == "function" && (ob(e, t, S, a), l.state = e.memoizedState), typeof t.getDerivedStateFromProps != "function" && typeof l.getSnapshotBeforeUpdate != "function" && (typeof l.UNSAFE_componentWillMount == "function" || typeof l.componentWillMount == "function") && (bk(e, l), Tm(e, a, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function") {
        var E = yt;
        E |= fi, (e.mode & kt) !== Ie && (E |= Vi), e.flags |= E;
      }
    }
    function Ek(e, t, a, i) {
      var l = e.stateNode, c = e.memoizedProps;
      l.props = c;
      var p = l.context, m = t.contextType, S = za;
      if (typeof m == "object" && m !== null)
        S = Hn(m);
      else {
        var E = nf(e, t, !0);
        S = rf(e, E);
      }
      var T = t.getDerivedStateFromProps, _ = typeof T == "function" || typeof l.getSnapshotBeforeUpdate == "function";
      !_ && (typeof l.UNSAFE_componentWillReceiveProps == "function" || typeof l.componentWillReceiveProps == "function") && (c !== a || p !== S) && wC(e, l, a, S), VE();
      var N = e.memoizedState, V = l.state = N;
      if (Tm(e, a, l, i), V = e.memoizedState, c === a && N === V && !im() && !Rm()) {
        if (typeof l.componentDidMount == "function") {
          var $ = yt;
          $ |= fi, (e.mode & kt) !== Ie && ($ |= Vi), e.flags |= $;
        }
        return !1;
      }
      typeof T == "function" && (ob(e, t, T, a), V = e.memoizedState);
      var K = Rm() || xC(e, t, c, a, N, V, S);
      if (K) {
        if (!_ && (typeof l.UNSAFE_componentWillMount == "function" || typeof l.componentWillMount == "function") && (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function") {
          var we = yt;
          we |= fi, (e.mode & kt) !== Ie && (we |= Vi), e.flags |= we;
        }
      } else {
        if (typeof l.componentDidMount == "function") {
          var We = yt;
          We |= fi, (e.mode & kt) !== Ie && (We |= Vi), e.flags |= We;
        }
        e.memoizedProps = a, e.memoizedState = V;
      }
      return l.props = a, l.state = V, l.context = S, K;
    }
    function Ck(e, t, a, i, l) {
      var c = t.stateNode;
      HE(e, t);
      var p = t.memoizedProps, m = t.type === t.elementType ? p : Ri(t.type, p);
      c.props = m;
      var S = t.pendingProps, E = c.context, T = a.contextType, _ = za;
      if (typeof T == "object" && T !== null)
        _ = Hn(T);
      else {
        var N = nf(t, a, !0);
        _ = rf(t, N);
      }
      var V = a.getDerivedStateFromProps, $ = typeof V == "function" || typeof c.getSnapshotBeforeUpdate == "function";
      !$ && (typeof c.UNSAFE_componentWillReceiveProps == "function" || typeof c.componentWillReceiveProps == "function") && (p !== S || E !== _) && wC(t, c, i, _), VE();
      var K = t.memoizedState, we = c.state = K;
      if (Tm(t, i, c, l), we = t.memoizedState, p === S && K === we && !im() && !Rm() && !de)
        return typeof c.componentDidUpdate == "function" && (p !== e.memoizedProps || K !== e.memoizedState) && (t.flags |= yt), typeof c.getSnapshotBeforeUpdate == "function" && (p !== e.memoizedProps || K !== e.memoizedState) && (t.flags |= Nn), !1;
      typeof V == "function" && (ob(t, a, V, i), we = t.memoizedState);
      var We = Rm() || xC(t, a, m, i, K, we, _) || // TODO: In some cases, we'll end up checking if context has changed twice,
      // both before and after `shouldComponentUpdate` has been called. Not ideal,
      // but I'm loath to refactor this function. This only happens for memoized
      // components so it's not that common.
      de;
      return We ? (!$ && (typeof c.UNSAFE_componentWillUpdate == "function" || typeof c.componentWillUpdate == "function") && (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(i, we, _), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(i, we, _)), typeof c.componentDidUpdate == "function" && (t.flags |= yt), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= Nn)) : (typeof c.componentDidUpdate == "function" && (p !== e.memoizedProps || K !== e.memoizedState) && (t.flags |= yt), typeof c.getSnapshotBeforeUpdate == "function" && (p !== e.memoizedProps || K !== e.memoizedState) && (t.flags |= Nn), t.memoizedProps = i, t.memoizedState = we), c.props = i, c.state = we, c.context = _, We;
    }
    function gs(e, t) {
      return {
        value: e,
        source: t,
        stack: zs(t),
        digest: null
      };
    }
    function sb(e, t, a) {
      return {
        value: e,
        source: null,
        stack: a ?? null,
        digest: t ?? null
      };
    }
    function xk(e, t) {
      return !0;
    }
    function cb(e, t) {
      try {
        var a = xk(e, t);
        if (a === !1)
          return;
        var i = t.value, l = t.source, c = t.stack, p = c !== null ? c : "";
        if (i != null && i._suppressLogging) {
          if (e.tag === D)
            return;
          console.error(i);
        }
        var m = l ? ot(l) : null, S = m ? "The above error occurred in the <" + m + "> component:" : "The above error occurred in one of your React components:", E;
        if (e.tag === z)
          E = `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.`;
        else {
          var T = ot(e) || "Anonymous";
          E = "React will try to recreate this component tree from scratch " + ("using the error boundary you provided, " + T + ".");
        }
        var _ = S + `
` + p + `

` + ("" + E);
        console.error(_);
      } catch (N) {
        setTimeout(function() {
          throw N;
        });
      }
    }
    var Tk = typeof WeakMap == "function" ? WeakMap : Map;
    function kC(e, t, a) {
      var i = rl(Bt, a);
      i.tag = hS, i.payload = {
        element: null
      };
      var l = t.value;
      return i.callback = function() {
        mD(l), cb(e, t);
      }, i;
    }
    function fb(e, t, a) {
      var i = rl(Bt, a);
      i.tag = hS;
      var l = e.type.getDerivedStateFromError;
      if (typeof l == "function") {
        var c = t.value;
        i.payload = function() {
          return l(c);
        }, i.callback = function() {
          Px(e), cb(e, t);
        };
      }
      var p = e.stateNode;
      return p !== null && typeof p.componentDidCatch == "function" && (i.callback = function() {
        Px(e), cb(e, t), typeof l != "function" && vD(this);
        var S = t.value, E = t.stack;
        this.componentDidCatch(S, {
          componentStack: E !== null ? E : ""
        }), typeof l != "function" && (Ur(e.lanes, Qe) || g("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", ot(e) || "Unknown"));
      }), i;
    }
    function OC(e, t, a) {
      var i = e.pingCache, l;
      if (i === null ? (i = e.pingCache = new Tk(), l = /* @__PURE__ */ new Set(), i.set(t, l)) : (l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l))), !l.has(a)) {
        l.add(a);
        var c = yD.bind(null, e, t, a);
        Lr && Gp(e, a), t.then(c, c);
      }
    }
    function Rk(e, t, a, i) {
      var l = e.updateQueue;
      if (l === null) {
        var c = /* @__PURE__ */ new Set();
        c.add(a), e.updateQueue = c;
      } else
        l.add(a);
    }
    function wk(e, t) {
      var a = e.tag;
      if ((e.mode & ct) === Ie && (a === k || a === j || a === Z)) {
        var i = e.alternate;
        i ? (e.updateQueue = i.updateQueue, e.memoizedState = i.memoizedState, e.lanes = i.lanes) : (e.updateQueue = null, e.memoizedState = null);
      }
    }
    function DC(e) {
      var t = e;
      do {
        if (t.tag === ee && ok(t))
          return t;
        t = t.return;
      } while (t !== null);
      return null;
    }
    function NC(e, t, a, i, l) {
      if ((e.mode & ct) === Ie) {
        if (e === t)
          e.flags |= An;
        else {
          if (e.flags |= Ve, a.flags |= ic, a.flags &= -52805, a.tag === D) {
            var c = a.alternate;
            if (c === null)
              a.tag = ke;
            else {
              var p = rl(Bt, Qe);
              p.tag = bm, Ql(a, p, Qe);
            }
          }
          a.lanes = lt(a.lanes, Qe);
        }
        return e;
      }
      return e.flags |= An, e.lanes = l, e;
    }
    function kk(e, t, a, i, l) {
      if (a.flags |= ku, Lr && Gp(e, l), i !== null && typeof i == "object" && typeof i.then == "function") {
        var c = i;
        wk(a), Sr() && a.mode & ct && EE();
        var p = DC(t);
        if (p !== null) {
          p.flags &= ~ur, NC(p, t, a, e, l), p.mode & ct && OC(e, c, l), Rk(p, e, c);
          return;
        } else {
          if (!sh(l)) {
            OC(e, c, l), Ib();
            return;
          }
          var m = new Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
          i = m;
        }
      } else if (Sr() && a.mode & ct) {
        EE();
        var S = DC(t);
        if (S !== null) {
          (S.flags & An) === $e && (S.flags |= ur), NC(S, t, a, e, l), rS(gs(i, a));
          return;
        }
      }
      i = gs(i, a), oD(i);
      var E = t;
      do {
        switch (E.tag) {
          case z: {
            var T = i;
            E.flags |= An;
            var _ = Bu(l);
            E.lanes = lt(E.lanes, _);
            var N = kC(E, T, _);
            gS(E, N);
            return;
          }
          case D:
            var V = i, $ = E.type, K = E.stateNode;
            if ((E.flags & Ve) === $e && (typeof $.getDerivedStateFromError == "function" || K !== null && typeof K.componentDidCatch == "function" && !Dx(K))) {
              E.flags |= An;
              var we = Bu(l);
              E.lanes = lt(E.lanes, we);
              var We = fb(E, V, we);
              gS(E, We);
              return;
            }
            break;
        }
        E = E.return;
      } while (E !== null);
    }
    function Ok() {
      return null;
    }
    var Lp = y.ReactCurrentOwner, wi = !1, db, zp, pb, vb, hb, Ss, mb, Gm, Up;
    db = {}, zp = {}, pb = {}, vb = {}, hb = {}, Ss = !1, mb = {}, Gm = {}, Up = {};
    function Xr(e, t, a, i) {
      e === null ? t.child = LE(t, null, a, i) : t.child = uf(t, e.child, a, i);
    }
    function Dk(e, t, a, i) {
      t.child = uf(t, e.child, null, i), t.child = uf(t, null, a, i);
    }
    function MC(e, t, a, i, l) {
      if (t.type !== t.elementType) {
        var c = a.propTypes;
        c && bi(
          c,
          i,
          // Resolved props
          "prop",
          Ut(a)
        );
      }
      var p = a.render, m = t.ref, S, E;
      cf(t, l), qr(t);
      {
        if (Lp.current = t, $n(!0), S = mf(e, t, p, i, m, l), E = yf(), t.mode & At) {
          en(!0);
          try {
            S = mf(e, t, p, i, m, l), E = yf();
          } finally {
            en(!1);
          }
        }
        $n(!1);
      }
      return Qr(), e !== null && !wi ? (qE(e, t, l), al(e, t, l)) : (Sr() && E && Xg(t), t.flags |= Da, Xr(e, t, S, l), t.child);
    }
    function _C(e, t, a, i, l) {
      if (e === null) {
        var c = a.type;
        if (zD(c) && a.compare === null && // SimpleMemoComponent codepath doesn't resolve outer props either.
        a.defaultProps === void 0) {
          var p = c;
          return p = Rf(c), t.tag = Z, t.type = p, Sb(t, c), LC(e, t, p, i, l);
        }
        {
          var m = c.propTypes;
          if (m && bi(
            m,
            i,
            // Resolved props
            "prop",
            Ut(c)
          ), a.defaultProps !== void 0) {
            var S = Ut(c) || "Unknown";
            Up[S] || (g("%s: Support for defaultProps will be removed from memo components in a future major release. Use JavaScript default parameters instead.", S), Up[S] = !0);
          }
        }
        var E = t0(a.type, null, i, t, t.mode, l);
        return E.ref = t.ref, E.return = t, t.child = E, E;
      }
      {
        var T = a.type, _ = T.propTypes;
        _ && bi(
          _,
          i,
          // Resolved props
          "prop",
          Ut(T)
        );
      }
      var N = e.child, V = Rb(e, l);
      if (!V) {
        var $ = N.memoizedProps, K = a.compare;
        if (K = K !== null ? K : Fe, K($, i) && e.ref === t.ref)
          return al(e, t, l);
      }
      t.flags |= Da;
      var we = Ts(N, i);
      return we.ref = t.ref, we.return = t, t.child = we, we;
    }
    function LC(e, t, a, i, l) {
      if (t.type !== t.elementType) {
        var c = t.elementType;
        if (c.$$typeof === lr) {
          var p = c, m = p._payload, S = p._init;
          try {
            c = S(m);
          } catch {
            c = null;
          }
          var E = c && c.propTypes;
          E && bi(
            E,
            i,
            // Resolved (SimpleMemoComponent has no defaultProps)
            "prop",
            Ut(c)
          );
        }
      }
      if (e !== null) {
        var T = e.memoizedProps;
        if (Fe(T, i) && e.ref === t.ref && // Prevent bailout if the implementation changed due to hot reload.
        t.type === e.type)
          if (wi = !1, t.pendingProps = i = T, Rb(e, l))
            (e.flags & ic) !== $e && (wi = !0);
          else return t.lanes = e.lanes, al(e, t, l);
      }
      return yb(e, t, a, i, l);
    }
    function zC(e, t, a) {
      var i = t.pendingProps, l = i.children, c = e !== null ? e.memoizedState : null;
      if (i.mode === "hidden" || pe)
        if ((t.mode & ct) === Ie) {
          var p = {
            baseLanes: re,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = p, uy(t, a);
        } else if (Ur(a, zr)) {
          var _ = {
            baseLanes: re,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = _;
          var N = c !== null ? c.baseLanes : a;
          uy(t, N);
        } else {
          var m = null, S;
          if (c !== null) {
            var E = c.baseLanes;
            S = lt(E, a);
          } else
            S = a;
          t.lanes = t.childLanes = zr;
          var T = {
            baseLanes: S,
            cachePool: m,
            transitions: null
          };
          return t.memoizedState = T, t.updateQueue = null, uy(t, S), null;
        }
      else {
        var V;
        c !== null ? (V = lt(c.baseLanes, a), t.memoizedState = null) : V = a, uy(t, V);
      }
      return Xr(e, t, l, a), t.child;
    }
    function Nk(e, t, a) {
      var i = t.pendingProps;
      return Xr(e, t, i, a), t.child;
    }
    function Mk(e, t, a) {
      var i = t.pendingProps.children;
      return Xr(e, t, i, a), t.child;
    }
    function _k(e, t, a) {
      {
        t.flags |= yt;
        {
          var i = t.stateNode;
          i.effectDuration = 0, i.passiveEffectDuration = 0;
        }
      }
      var l = t.pendingProps, c = l.children;
      return Xr(e, t, c, a), t.child;
    }
    function UC(e, t) {
      var a = t.ref;
      (e === null && a !== null || e !== null && e.ref !== a) && (t.flags |= sn, t.flags |= Dl);
    }
    function yb(e, t, a, i, l) {
      if (t.type !== t.elementType) {
        var c = a.propTypes;
        c && bi(
          c,
          i,
          // Resolved props
          "prop",
          Ut(a)
        );
      }
      var p;
      {
        var m = nf(t, a, !0);
        p = rf(t, m);
      }
      var S, E;
      cf(t, l), qr(t);
      {
        if (Lp.current = t, $n(!0), S = mf(e, t, a, i, p, l), E = yf(), t.mode & At) {
          en(!0);
          try {
            S = mf(e, t, a, i, p, l), E = yf();
          } finally {
            en(!1);
          }
        }
        $n(!1);
      }
      return Qr(), e !== null && !wi ? (qE(e, t, l), al(e, t, l)) : (Sr() && E && Xg(t), t.flags |= Da, Xr(e, t, S, l), t.child);
    }
    function AC(e, t, a, i, l) {
      {
        switch (GD(t)) {
          case !1: {
            var c = t.stateNode, p = t.type, m = new p(t.memoizedProps, c.context), S = m.state;
            c.updater.enqueueSetState(c, S, null);
            break;
          }
          case !0: {
            t.flags |= Ve, t.flags |= An;
            var E = new Error("Simulated error coming from DevTools"), T = Bu(l);
            t.lanes = lt(t.lanes, T);
            var _ = fb(t, gs(E, t), T);
            gS(t, _);
            break;
          }
        }
        if (t.type !== t.elementType) {
          var N = a.propTypes;
          N && bi(
            N,
            i,
            // Resolved props
            "prop",
            Ut(a)
          );
        }
      }
      var V;
      ao(a) ? (V = !0, lm(t)) : V = !1, cf(t, l);
      var $ = t.stateNode, K;
      $ === null ? (Xm(e, t), RC(t, a, i), ub(t, a, i, l), K = !0) : e === null ? K = Ek(t, a, i, l) : K = Ck(e, t, a, i, l);
      var we = gb(e, t, a, K, V, l);
      {
        var We = t.stateNode;
        K && We.props !== i && (Ss || g("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", ot(t) || "a component"), Ss = !0);
      }
      return we;
    }
    function gb(e, t, a, i, l, c) {
      UC(e, t);
      var p = (t.flags & Ve) !== $e;
      if (!i && !p)
        return l && yE(t, a, !1), al(e, t, c);
      var m = t.stateNode;
      Lp.current = t;
      var S;
      if (p && typeof a.getDerivedStateFromError != "function")
        S = null, bC();
      else {
        qr(t);
        {
          if ($n(!0), S = m.render(), t.mode & At) {
            en(!0);
            try {
              m.render();
            } finally {
              en(!1);
            }
          }
          $n(!1);
        }
        Qr();
      }
      return t.flags |= Da, e !== null && p ? Dk(e, t, S, c) : Xr(e, t, S, c), t.memoizedState = m.state, l && yE(t, a, !0), t.child;
    }
    function FC(e) {
      var t = e.stateNode;
      t.pendingContext ? hE(e, t.pendingContext, t.pendingContext !== t.context) : t.context && hE(e, t.context, !1), SS(e, t.containerInfo);
    }
    function Lk(e, t, a) {
      if (FC(t), e === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      var i = t.pendingProps, l = t.memoizedState, c = l.element;
      HE(e, t), Tm(t, i, null, a);
      var p = t.memoizedState;
      t.stateNode;
      var m = p.element;
      if (l.isDehydrated) {
        var S = {
          element: m,
          isDehydrated: !1,
          cache: p.cache,
          pendingSuspenseBoundaries: p.pendingSuspenseBoundaries,
          transitions: p.transitions
        }, E = t.updateQueue;
        if (E.baseState = S, t.memoizedState = S, t.flags & ur) {
          var T = gs(new Error("There was an error while hydrating. Because the error happened outside of a Suspense boundary, the entire root will switch to client rendering."), t);
          return PC(e, t, m, a, T);
        } else if (m !== c) {
          var _ = gs(new Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t);
          return PC(e, t, m, a, _);
        } else {
          Aw(t);
          var N = LE(t, null, m, a);
          t.child = N;
          for (var V = N; V; )
            V.flags = V.flags & ~Jt | Nr, V = V.sibling;
        }
      } else {
        if (lf(), m === c)
          return al(e, t, a);
        Xr(e, t, m, a);
      }
      return t.child;
    }
    function PC(e, t, a, i, l) {
      return lf(), rS(l), t.flags |= ur, Xr(e, t, a, i), t.child;
    }
    function zk(e, t, a) {
      IE(t), e === null && nS(t);
      var i = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, m = Fg(i, l);
      return m ? p = null : c !== null && Fg(i, c) && (t.flags |= ua), UC(e, t), Xr(e, t, p, a), t.child;
    }
    function Uk(e, t) {
      return e === null && nS(t), null;
    }
    function Ak(e, t, a, i) {
      Xm(e, t);
      var l = t.pendingProps, c = a, p = c._payload, m = c._init, S = m(p);
      t.type = S;
      var E = t.tag = UD(S), T = Ri(S, l), _;
      switch (E) {
        case k:
          return Sb(t, S), t.type = S = Rf(S), _ = yb(null, t, S, T, i), _;
        case D:
          return t.type = S = Gb(S), _ = AC(null, t, S, T, i), _;
        case j:
          return t.type = S = Kb(S), _ = MC(null, t, S, T, i), _;
        case ne: {
          if (t.type !== t.elementType) {
            var N = S.propTypes;
            N && bi(
              N,
              T,
              // Resolved for outer only
              "prop",
              Ut(S)
            );
          }
          return _ = _C(
            null,
            t,
            S,
            Ri(S.type, T),
            // The inner type can have defaults too
            i
          ), _;
        }
      }
      var V = "";
      throw S !== null && typeof S == "object" && S.$$typeof === lr && (V = " Did you wrap a component in React.lazy() more than once?"), new Error("Element type is invalid. Received a promise that resolves to: " + S + ". " + ("Lazy element type must resolve to a class or function." + V));
    }
    function Fk(e, t, a, i, l) {
      Xm(e, t), t.tag = D;
      var c;
      return ao(a) ? (c = !0, lm(t)) : c = !1, cf(t, l), RC(t, a, i), ub(t, a, i, l), gb(null, t, a, !0, c, l);
    }
    function Pk(e, t, a, i) {
      Xm(e, t);
      var l = t.pendingProps, c;
      {
        var p = nf(t, a, !1);
        c = rf(t, p);
      }
      cf(t, i);
      var m, S;
      qr(t);
      {
        if (a.prototype && typeof a.prototype.render == "function") {
          var E = Ut(a) || "Unknown";
          db[E] || (g("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", E, E), db[E] = !0);
        }
        t.mode & At && Ci.recordLegacyContextWarning(t, null), $n(!0), Lp.current = t, m = mf(null, t, a, l, c, i), S = yf(), $n(!1);
      }
      if (Qr(), t.flags |= Da, typeof m == "object" && m !== null && typeof m.render == "function" && m.$$typeof === void 0) {
        var T = Ut(a) || "Unknown";
        zp[T] || (g("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", T, T, T), zp[T] = !0);
      }
      if (
        // Run these checks in production only if the flag is off.
        // Eventually we'll delete this branch altogether.
        typeof m == "object" && m !== null && typeof m.render == "function" && m.$$typeof === void 0
      ) {
        {
          var _ = Ut(a) || "Unknown";
          zp[_] || (g("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", _, _, _), zp[_] = !0);
        }
        t.tag = D, t.memoizedState = null, t.updateQueue = null;
        var N = !1;
        return ao(a) ? (N = !0, lm(t)) : N = !1, t.memoizedState = m.state !== null && m.state !== void 0 ? m.state : null, yS(t), TC(t, m), ub(t, a, l, i), gb(null, t, a, !0, N, i);
      } else {
        if (t.tag = k, t.mode & At) {
          en(!0);
          try {
            m = mf(null, t, a, l, c, i), S = yf();
          } finally {
            en(!1);
          }
        }
        return Sr() && S && Xg(t), Xr(null, t, m, i), Sb(t, a), t.child;
      }
    }
    function Sb(e, t) {
      {
        if (t && t.childContextTypes && g("%s(...): childContextTypes cannot be defined on a function component.", t.displayName || t.name || "Component"), e.ref !== null) {
          var a = "", i = aa();
          i && (a += `

Check the render method of \`` + i + "`.");
          var l = i || "", c = e._debugSource;
          c && (l = c.fileName + ":" + c.lineNumber), hb[l] || (hb[l] = !0, g("Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?%s", a));
        }
        if (t.defaultProps !== void 0) {
          var p = Ut(t) || "Unknown";
          Up[p] || (g("%s: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.", p), Up[p] = !0);
        }
        if (typeof t.getDerivedStateFromProps == "function") {
          var m = Ut(t) || "Unknown";
          vb[m] || (g("%s: Function components do not support getDerivedStateFromProps.", m), vb[m] = !0);
        }
        if (typeof t.contextType == "object" && t.contextType !== null) {
          var S = Ut(t) || "Unknown";
          pb[S] || (g("%s: Function components do not support contextType.", S), pb[S] = !0);
        }
      }
    }
    var bb = {
      dehydrated: null,
      treeContext: null,
      retryLane: xt
    };
    function Eb(e) {
      return {
        baseLanes: e,
        cachePool: Ok(),
        transitions: null
      };
    }
    function jk(e, t) {
      var a = null;
      return {
        baseLanes: lt(e.baseLanes, t),
        cachePool: a,
        transitions: e.transitions
      };
    }
    function Hk(e, t, a, i) {
      if (t !== null) {
        var l = t.memoizedState;
        if (l === null)
          return !1;
      }
      return CS(e, Tp);
    }
    function Vk(e, t) {
      return $u(e.childLanes, t);
    }
    function jC(e, t, a) {
      var i = t.pendingProps;
      KD(t) && (t.flags |= Ve);
      var l = xi.current, c = !1, p = (t.flags & Ve) !== $e;
      if (p || Hk(l, e) ? (c = !0, t.flags &= ~Ve) : (e === null || e.memoizedState !== null) && (l = ik(l, YE)), l = df(l), Kl(t, l), e === null) {
        nS(t);
        var m = t.memoizedState;
        if (m !== null) {
          var S = m.dehydrated;
          if (S !== null)
            return Yk(t, S);
        }
        var E = i.children, T = i.fallback;
        if (c) {
          var _ = Bk(t, E, T, a), N = t.child;
          return N.memoizedState = Eb(a), t.memoizedState = bb, _;
        } else
          return Cb(t, E);
      } else {
        var V = e.memoizedState;
        if (V !== null) {
          var $ = V.dehydrated;
          if ($ !== null)
            return qk(e, t, p, i, $, V, a);
        }
        if (c) {
          var K = i.fallback, we = i.children, We = Ik(e, t, we, K, a), He = t.child, bt = e.child.memoizedState;
          return He.memoizedState = bt === null ? Eb(a) : jk(bt, a), He.childLanes = Vk(e, a), t.memoizedState = bb, We;
        } else {
          var pt = i.children, A = $k(e, t, pt, a);
          return t.memoizedState = null, A;
        }
      }
    }
    function Cb(e, t, a) {
      var i = e.mode, l = {
        mode: "visible",
        children: t
      }, c = xb(l, i);
      return c.return = e, e.child = c, c;
    }
    function Bk(e, t, a, i) {
      var l = e.mode, c = e.child, p = {
        mode: "hidden",
        children: t
      }, m, S;
      return (l & ct) === Ie && c !== null ? (m = c, m.childLanes = re, m.pendingProps = p, e.mode & wt && (m.actualDuration = 0, m.actualStartTime = -1, m.selfBaseDuration = 0, m.treeBaseDuration = 0), S = au(a, l, i, null)) : (m = xb(p, l), S = au(a, l, i, null)), m.return = e, S.return = e, m.sibling = S, e.child = m, S;
    }
    function xb(e, t, a) {
      return Hx(e, t, re, null);
    }
    function HC(e, t) {
      return Ts(e, t);
    }
    function $k(e, t, a, i) {
      var l = e.child, c = l.sibling, p = HC(l, {
        mode: "visible",
        children: a
      });
      if ((t.mode & ct) === Ie && (p.lanes = i), p.return = t, p.sibling = null, c !== null) {
        var m = t.deletions;
        m === null ? (t.deletions = [c], t.flags |= la) : m.push(c);
      }
      return t.child = p, p;
    }
    function Ik(e, t, a, i, l) {
      var c = t.mode, p = e.child, m = p.sibling, S = {
        mode: "hidden",
        children: a
      }, E;
      if (
        // In legacy mode, we commit the primary tree as if it successfully
        // completed, even though it's in an inconsistent state.
        (c & ct) === Ie && // Make sure we're on the second pass, i.e. the primary child fragment was
        // already cloned. In legacy mode, the only case where this isn't true is
        // when DevTools forces us to display a fallback; we skip the first render
        // pass entirely and go straight to rendering the fallback. (In Concurrent
        // Mode, SuspenseList can also trigger this scenario, but this is a legacy-
        // only codepath.)
        t.child !== p
      ) {
        var T = t.child;
        E = T, E.childLanes = re, E.pendingProps = S, t.mode & wt && (E.actualDuration = 0, E.actualStartTime = -1, E.selfBaseDuration = p.selfBaseDuration, E.treeBaseDuration = p.treeBaseDuration), t.deletions = null;
      } else
        E = HC(p, S), E.subtreeFlags = p.subtreeFlags & Cn;
      var _;
      return m !== null ? _ = Ts(m, i) : (_ = au(i, c, l, null), _.flags |= Jt), _.return = t, E.return = t, E.sibling = _, t.child = E, _;
    }
    function Km(e, t, a, i) {
      i !== null && rS(i), uf(t, e.child, null, a);
      var l = t.pendingProps, c = l.children, p = Cb(t, c);
      return p.flags |= Jt, t.memoizedState = null, p;
    }
    function Wk(e, t, a, i, l) {
      var c = t.mode, p = {
        mode: "visible",
        children: a
      }, m = xb(p, c), S = au(i, c, l, null);
      return S.flags |= Jt, m.return = t, S.return = t, m.sibling = S, t.child = m, (t.mode & ct) !== Ie && uf(t, e.child, null, l), S;
    }
    function Yk(e, t, a) {
      return (e.mode & ct) === Ie ? (g("Cannot hydrate Suspense in legacy mode. Switch from ReactDOM.hydrate(element, container) to ReactDOMClient.hydrateRoot(container, <App />).render(element) or remove the Suspense components from the server rendered components."), e.lanes = Qe) : Vg(t) ? e.lanes = sr : e.lanes = zr, null;
    }
    function qk(e, t, a, i, l, c, p) {
      if (a)
        if (t.flags & ur) {
          t.flags &= ~ur;
          var A = sb(new Error("There was an error while hydrating this Suspense boundary. Switched to client rendering."));
          return Km(e, t, p, A);
        } else {
          if (t.memoizedState !== null)
            return t.child = e.child, t.flags |= Ve, null;
          var X = i.children, F = i.fallback, fe = Wk(e, t, X, F, p), Me = t.child;
          return Me.memoizedState = Eb(p), t.memoizedState = bb, fe;
        }
      else {
        if (zw(), (t.mode & ct) === Ie)
          return Km(
            e,
            t,
            p,
            // TODO: When we delete legacy mode, we should make this error argument
            // required — every concurrent mode path that causes hydration to
            // de-opt to client rendering should have an error message.
            null
          );
        if (Vg(l)) {
          var m, S, E;
          {
            var T = X1(l);
            m = T.digest, S = T.message, E = T.stack;
          }
          var _;
          S ? _ = new Error(S) : _ = new Error("The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.");
          var N = sb(_, m, E);
          return Km(e, t, p, N);
        }
        var V = Ur(p, e.childLanes);
        if (wi || V) {
          var $ = ly();
          if ($ !== null) {
            var K = Pd($, p);
            if (K !== xt && K !== c.retryLane) {
              c.retryLane = K;
              var we = Bt;
              ya(e, K), nr($, e, K, we);
            }
          }
          Ib();
          var We = sb(new Error("This Suspense boundary received an update before it finished hydrating. This caused the boundary to switch to client rendering. The usual way to fix this is to wrap the original update in startTransition."));
          return Km(e, t, p, We);
        } else if (sE(l)) {
          t.flags |= Ve, t.child = e.child;
          var He = gD.bind(null, e);
          return Z1(l, He), null;
        } else {
          Fw(t, l, c.treeContext);
          var bt = i.children, pt = Cb(t, bt);
          return pt.flags |= Nr, pt;
        }
      }
    }
    function VC(e, t, a) {
      e.lanes = lt(e.lanes, t);
      var i = e.alternate;
      i !== null && (i.lanes = lt(i.lanes, t)), pS(e.return, t, a);
    }
    function Qk(e, t, a) {
      for (var i = t; i !== null; ) {
        if (i.tag === ee) {
          var l = i.memoizedState;
          l !== null && VC(i, a, e);
        } else if (i.tag === Le)
          VC(i, a, e);
        else if (i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    function Gk(e) {
      for (var t = e, a = null; t !== null; ) {
        var i = t.alternate;
        i !== null && Om(i) === null && (a = t), t = t.sibling;
      }
      return a;
    }
    function Kk(e) {
      if (e !== void 0 && e !== "forwards" && e !== "backwards" && e !== "together" && !mb[e])
        if (mb[e] = !0, typeof e == "string")
          switch (e.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards": {
              g('"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.', e, e.toLowerCase());
              break;
            }
            case "forward":
            case "backward": {
              g('"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.', e, e.toLowerCase());
              break;
            }
            default:
              g('"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
              break;
          }
        else
          g('%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
    }
    function Xk(e, t) {
      e !== void 0 && !Gm[e] && (e !== "collapsed" && e !== "hidden" ? (Gm[e] = !0, g('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "collapsed" or "hidden"?', e)) : t !== "forwards" && t !== "backwards" && (Gm[e] = !0, g('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?', e)));
    }
    function BC(e, t) {
      {
        var a = In(e), i = !a && typeof Vt(e) == "function";
        if (a || i) {
          var l = a ? "array" : "iterable";
          return g("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", l, t, l), !1;
        }
      }
      return !0;
    }
    function Zk(e, t) {
      if ((t === "forwards" || t === "backwards") && e !== void 0 && e !== null && e !== !1)
        if (In(e)) {
          for (var a = 0; a < e.length; a++)
            if (!BC(e[a], a))
              return;
        } else {
          var i = Vt(e);
          if (typeof i == "function") {
            var l = i.call(e);
            if (l)
              for (var c = l.next(), p = 0; !c.done; c = l.next()) {
                if (!BC(c.value, p))
                  return;
                p++;
              }
          } else
            g('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?', t);
        }
    }
    function Tb(e, t, a, i, l) {
      var c = e.memoizedState;
      c === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: a,
        tailMode: l
      } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = i, c.tail = a, c.tailMode = l);
    }
    function $C(e, t, a) {
      var i = t.pendingProps, l = i.revealOrder, c = i.tail, p = i.children;
      Kk(l), Xk(c, l), Zk(p, l), Xr(e, t, p, a);
      var m = xi.current, S = CS(m, Tp);
      if (S)
        m = xS(m, Tp), t.flags |= Ve;
      else {
        var E = e !== null && (e.flags & Ve) !== $e;
        E && Qk(t, t.child, a), m = df(m);
      }
      if (Kl(t, m), (t.mode & ct) === Ie)
        t.memoizedState = null;
      else
        switch (l) {
          case "forwards": {
            var T = Gk(t.child), _;
            T === null ? (_ = t.child, t.child = null) : (_ = T.sibling, T.sibling = null), Tb(
              t,
              !1,
              // isBackwards
              _,
              T,
              c
            );
            break;
          }
          case "backwards": {
            var N = null, V = t.child;
            for (t.child = null; V !== null; ) {
              var $ = V.alternate;
              if ($ !== null && Om($) === null) {
                t.child = V;
                break;
              }
              var K = V.sibling;
              V.sibling = N, N = V, V = K;
            }
            Tb(
              t,
              !0,
              // isBackwards
              N,
              null,
              // last
              c
            );
            break;
          }
          case "together": {
            Tb(
              t,
              !1,
              // isBackwards
              null,
              // tail
              null,
              // last
              void 0
            );
            break;
          }
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function Jk(e, t, a) {
      SS(t, t.stateNode.containerInfo);
      var i = t.pendingProps;
      return e === null ? t.child = uf(t, null, i, a) : Xr(e, t, i, a), t.child;
    }
    var IC = !1;
    function eO(e, t, a) {
      var i = t.type, l = i._context, c = t.pendingProps, p = t.memoizedProps, m = c.value;
      {
        "value" in c || IC || (IC = !0, g("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"));
        var S = t.type.propTypes;
        S && bi(S, c, "prop", "Context.Provider");
      }
      if (AE(t, l, m), p !== null) {
        var E = p.value;
        if (ue(E, m)) {
          if (p.children === c.children && !im())
            return al(e, t, a);
        } else
          Kw(t, l, a);
      }
      var T = c.children;
      return Xr(e, t, T, a), t.child;
    }
    var WC = !1;
    function tO(e, t, a) {
      var i = t.type;
      i._context === void 0 ? i !== i.Consumer && (WC || (WC = !0, g("Rendering <Context> directly is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?"))) : i = i._context;
      var l = t.pendingProps, c = l.children;
      typeof c != "function" && g("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), cf(t, a);
      var p = Hn(i);
      qr(t);
      var m;
      return Lp.current = t, $n(!0), m = c(p), $n(!1), Qr(), t.flags |= Da, Xr(e, t, m, a), t.child;
    }
    function Ap() {
      wi = !0;
    }
    function Xm(e, t) {
      (t.mode & ct) === Ie && e !== null && (e.alternate = null, t.alternate = null, t.flags |= Jt);
    }
    function al(e, t, a) {
      return e !== null && (t.dependencies = e.dependencies), bC(), Qp(t.lanes), Ur(a, t.childLanes) ? (Qw(e, t), t.child) : null;
    }
    function nO(e, t, a) {
      {
        var i = t.return;
        if (i === null)
          throw new Error("Cannot swap the root fiber.");
        if (e.alternate = null, t.alternate = null, a.index = t.index, a.sibling = t.sibling, a.return = t.return, a.ref = t.ref, t === i.child)
          i.child = a;
        else {
          var l = i.child;
          if (l === null)
            throw new Error("Expected parent to have a child.");
          for (; l.sibling !== t; )
            if (l = l.sibling, l === null)
              throw new Error("Expected to find the previous sibling.");
          l.sibling = a;
        }
        var c = i.deletions;
        return c === null ? (i.deletions = [e], i.flags |= la) : c.push(e), a.flags |= Jt, a;
      }
    }
    function Rb(e, t) {
      var a = e.lanes;
      return !!Ur(a, t);
    }
    function rO(e, t, a) {
      switch (t.tag) {
        case z:
          FC(t), t.stateNode, lf();
          break;
        case G:
          IE(t);
          break;
        case D: {
          var i = t.type;
          ao(i) && lm(t);
          break;
        }
        case q:
          SS(t, t.stateNode.containerInfo);
          break;
        case me: {
          var l = t.memoizedProps.value, c = t.type._context;
          AE(t, c, l);
          break;
        }
        case I:
          {
            var p = Ur(a, t.childLanes);
            p && (t.flags |= yt);
            {
              var m = t.stateNode;
              m.effectDuration = 0, m.passiveEffectDuration = 0;
            }
          }
          break;
        case ee: {
          var S = t.memoizedState;
          if (S !== null) {
            if (S.dehydrated !== null)
              return Kl(t, df(xi.current)), t.flags |= Ve, null;
            var E = t.child, T = E.childLanes;
            if (Ur(a, T))
              return jC(e, t, a);
            Kl(t, df(xi.current));
            var _ = al(e, t, a);
            return _ !== null ? _.sibling : null;
          } else
            Kl(t, df(xi.current));
          break;
        }
        case Le: {
          var N = (e.flags & Ve) !== $e, V = Ur(a, t.childLanes);
          if (N) {
            if (V)
              return $C(e, t, a);
            t.flags |= Ve;
          }
          var $ = t.memoizedState;
          if ($ !== null && ($.rendering = null, $.tail = null, $.lastEffect = null), Kl(t, xi.current), V)
            break;
          return null;
        }
        case oe:
        case be:
          return t.lanes = re, zC(e, t, a);
      }
      return al(e, t, a);
    }
    function YC(e, t, a) {
      if (t._debugNeedsRemount && e !== null)
        return nO(e, t, t0(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes));
      if (e !== null) {
        var i = e.memoizedProps, l = t.pendingProps;
        if (i !== l || im() || // Force a re-render if the implementation changed due to hot reload:
        t.type !== e.type)
          wi = !0;
        else {
          var c = Rb(e, a);
          if (!c && // If this is the second pass of an error or suspense boundary, there
          // may not be work scheduled on `current`, so we check for this flag.
          (t.flags & Ve) === $e)
            return wi = !1, rO(e, t, a);
          (e.flags & ic) !== $e ? wi = !0 : wi = !1;
        }
      } else if (wi = !1, Sr() && Ow(t)) {
        var p = t.index, m = Dw();
        bE(t, m, p);
      }
      switch (t.lanes = re, t.tag) {
        case Y:
          return Pk(e, t, t.type, a);
        case Ee: {
          var S = t.elementType;
          return Ak(e, t, S, a);
        }
        case k: {
          var E = t.type, T = t.pendingProps, _ = t.elementType === E ? T : Ri(E, T);
          return yb(e, t, E, _, a);
        }
        case D: {
          var N = t.type, V = t.pendingProps, $ = t.elementType === N ? V : Ri(N, V);
          return AC(e, t, N, $, a);
        }
        case z:
          return Lk(e, t, a);
        case G:
          return zk(e, t, a);
        case J:
          return Uk(e, t);
        case ee:
          return jC(e, t, a);
        case q:
          return Jk(e, t, a);
        case j: {
          var K = t.type, we = t.pendingProps, We = t.elementType === K ? we : Ri(K, we);
          return MC(e, t, K, We, a);
        }
        case se:
          return Nk(e, t, a);
        case ie:
          return Mk(e, t, a);
        case I:
          return _k(e, t, a);
        case me:
          return eO(e, t, a);
        case ve:
          return tO(e, t, a);
        case ne: {
          var He = t.type, bt = t.pendingProps, pt = Ri(He, bt);
          if (t.type !== t.elementType) {
            var A = He.propTypes;
            A && bi(
              A,
              pt,
              // Resolved for outer only
              "prop",
              Ut(He)
            );
          }
          return pt = Ri(He.type, pt), _C(e, t, He, pt, a);
        }
        case Z:
          return LC(e, t, t.type, t.pendingProps, a);
        case ke: {
          var X = t.type, F = t.pendingProps, fe = t.elementType === X ? F : Ri(X, F);
          return Fk(e, t, X, fe, a);
        }
        case Le:
          return $C(e, t, a);
        case ye:
          break;
        case oe:
          return zC(e, t, a);
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function gf(e) {
      e.flags |= yt;
    }
    function qC(e) {
      e.flags |= sn, e.flags |= Dl;
    }
    var QC, wb, GC, KC;
    QC = function(e, t, a, i) {
      for (var l = t.child; l !== null; ) {
        if (l.tag === G || l.tag === J)
          R1(e, l.stateNode);
        else if (l.tag !== q) {
          if (l.child !== null) {
            l.child.return = l, l = l.child;
            continue;
          }
        }
        if (l === t)
          return;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            return;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }, wb = function(e, t) {
    }, GC = function(e, t, a, i, l) {
      var c = e.memoizedProps;
      if (c !== i) {
        var p = t.stateNode, m = bS(), S = k1(p, a, c, i, l, m);
        t.updateQueue = S, S && gf(t);
      }
    }, KC = function(e, t, a, i) {
      a !== i && gf(t);
    };
    function Fp(e, t) {
      if (!Sr())
        switch (e.tailMode) {
          case "hidden": {
            for (var a = e.tail, i = null; a !== null; )
              a.alternate !== null && (i = a), a = a.sibling;
            i === null ? e.tail = null : i.sibling = null;
            break;
          }
          case "collapsed": {
            for (var l = e.tail, c = null; l !== null; )
              l.alternate !== null && (c = l), l = l.sibling;
            c === null ? !t && e.tail !== null ? e.tail.sibling = null : e.tail = null : c.sibling = null;
            break;
          }
        }
    }
    function Er(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = re, i = $e;
      if (t) {
        if ((e.mode & wt) !== Ie) {
          for (var S = e.selfBaseDuration, E = e.child; E !== null; )
            a = lt(a, lt(E.lanes, E.childLanes)), i |= E.subtreeFlags & Cn, i |= E.flags & Cn, S += E.treeBaseDuration, E = E.sibling;
          e.treeBaseDuration = S;
        } else
          for (var T = e.child; T !== null; )
            a = lt(a, lt(T.lanes, T.childLanes)), i |= T.subtreeFlags & Cn, i |= T.flags & Cn, T.return = e, T = T.sibling;
        e.subtreeFlags |= i;
      } else {
        if ((e.mode & wt) !== Ie) {
          for (var l = e.actualDuration, c = e.selfBaseDuration, p = e.child; p !== null; )
            a = lt(a, lt(p.lanes, p.childLanes)), i |= p.subtreeFlags, i |= p.flags, l += p.actualDuration, c += p.treeBaseDuration, p = p.sibling;
          e.actualDuration = l, e.treeBaseDuration = c;
        } else
          for (var m = e.child; m !== null; )
            a = lt(a, lt(m.lanes, m.childLanes)), i |= m.subtreeFlags, i |= m.flags, m.return = e, m = m.sibling;
        e.subtreeFlags |= i;
      }
      return e.childLanes = a, t;
    }
    function aO(e, t, a) {
      if (Bw() && (t.mode & ct) !== Ie && (t.flags & Ve) === $e)
        return kE(t), lf(), t.flags |= ur | ku | An, !1;
      var i = dm(t);
      if (a !== null && a.dehydrated !== null)
        if (e === null) {
          if (!i)
            throw new Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
          if (Hw(t), Er(t), (t.mode & wt) !== Ie) {
            var l = a !== null;
            if (l) {
              var c = t.child;
              c !== null && (t.treeBaseDuration -= c.treeBaseDuration);
            }
          }
          return !1;
        } else {
          if (lf(), (t.flags & Ve) === $e && (t.memoizedState = null), t.flags |= yt, Er(t), (t.mode & wt) !== Ie) {
            var p = a !== null;
            if (p) {
              var m = t.child;
              m !== null && (t.treeBaseDuration -= m.treeBaseDuration);
            }
          }
          return !1;
        }
      else
        return OE(), !0;
    }
    function XC(e, t, a) {
      var i = t.pendingProps;
      switch (Zg(t), t.tag) {
        case Y:
        case Ee:
        case Z:
        case k:
        case j:
        case se:
        case ie:
        case I:
        case ve:
        case ne:
          return Er(t), null;
        case D: {
          var l = t.type;
          return ao(l) && om(t), Er(t), null;
        }
        case z: {
          var c = t.stateNode;
          if (ff(t), Qg(t), RS(), c.pendingContext && (c.context = c.pendingContext, c.pendingContext = null), e === null || e.child === null) {
            var p = dm(t);
            if (p)
              gf(t);
            else if (e !== null) {
              var m = e.memoizedState;
              // Check if this is a client root
              (!m.isDehydrated || // Check if we reverted to client rendering (e.g. due to an error)
              (t.flags & ur) !== $e) && (t.flags |= Nn, OE());
            }
          }
          return wb(e, t), Er(t), null;
        }
        case G: {
          ES(t);
          var S = $E(), E = t.type;
          if (e !== null && t.stateNode != null)
            GC(e, t, E, i, S), e.ref !== t.ref && qC(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              return Er(t), null;
            }
            var T = bS(), _ = dm(t);
            if (_)
              Pw(t, S, T) && gf(t);
            else {
              var N = T1(E, i, S, T, t);
              QC(N, t, !1, !1), t.stateNode = N, w1(N, E, i, S) && gf(t);
            }
            t.ref !== null && qC(t);
          }
          return Er(t), null;
        }
        case J: {
          var V = i;
          if (e && t.stateNode != null) {
            var $ = e.memoizedProps;
            KC(e, t, $, V);
          } else {
            if (typeof V != "string" && t.stateNode === null)
              throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
            var K = $E(), we = bS(), We = dm(t);
            We ? jw(t) && gf(t) : t.stateNode = O1(V, K, we, t);
          }
          return Er(t), null;
        }
        case ee: {
          pf(t);
          var He = t.memoizedState;
          if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            var bt = aO(e, t, He);
            if (!bt)
              return t.flags & An ? t : null;
          }
          if ((t.flags & Ve) !== $e)
            return t.lanes = a, (t.mode & wt) !== Ie && KS(t), t;
          var pt = He !== null, A = e !== null && e.memoizedState !== null;
          if (pt !== A && pt) {
            var X = t.child;
            if (X.flags |= En, (t.mode & ct) !== Ie) {
              var F = e === null && (t.memoizedProps.unstable_avoidThisFallback !== !0 || !0);
              F || CS(xi.current, YE) ? iD() : Ib();
            }
          }
          var fe = t.updateQueue;
          if (fe !== null && (t.flags |= yt), Er(t), (t.mode & wt) !== Ie && pt) {
            var Me = t.child;
            Me !== null && (t.treeBaseDuration -= Me.treeBaseDuration);
          }
          return null;
        }
        case q:
          return ff(t), wb(e, t), e === null && Ew(t.stateNode.containerInfo), Er(t), null;
        case me:
          var Oe = t.type._context;
          return dS(Oe, t), Er(t), null;
        case ke: {
          var Ke = t.type;
          return ao(Ke) && om(t), Er(t), null;
        }
        case Le: {
          pf(t);
          var rt = t.memoizedState;
          if (rt === null)
            return Er(t), null;
          var Pt = (t.flags & Ve) !== $e, Dt = rt.rendering;
          if (Dt === null)
            if (Pt)
              Fp(rt, !1);
            else {
              var Ln = lD() && (e === null || (e.flags & Ve) === $e);
              if (!Ln)
                for (var Nt = t.child; Nt !== null; ) {
                  var On = Om(Nt);
                  if (On !== null) {
                    Pt = !0, t.flags |= Ve, Fp(rt, !1);
                    var Br = On.updateQueue;
                    return Br !== null && (t.updateQueue = Br, t.flags |= yt), t.subtreeFlags = $e, Gw(t, a), Kl(t, xS(xi.current, Tp)), t.child;
                  }
                  Nt = Nt.sibling;
                }
              rt.tail !== null && Mn() > gx() && (t.flags |= Ve, Pt = !0, Fp(rt, !1), t.lanes = Dd);
            }
          else {
            if (!Pt) {
              var wr = Om(Dt);
              if (wr !== null) {
                t.flags |= Ve, Pt = !0;
                var Aa = wr.updateQueue;
                if (Aa !== null && (t.updateQueue = Aa, t.flags |= yt), Fp(rt, !0), rt.tail === null && rt.tailMode === "hidden" && !Dt.alternate && !Sr())
                  return Er(t), null;
              } else // The time it took to render last row is greater than the remaining
              // time we have to render. So rendering one more row would likely
              // exceed it.
              Mn() * 2 - rt.renderingStartTime > gx() && a !== zr && (t.flags |= Ve, Pt = !0, Fp(rt, !1), t.lanes = Dd);
            }
            if (rt.isBackwards)
              Dt.sibling = t.child, t.child = Dt;
            else {
              var ea = rt.last;
              ea !== null ? ea.sibling = Dt : t.child = Dt, rt.last = Dt;
            }
          }
          if (rt.tail !== null) {
            var ta = rt.tail;
            rt.rendering = ta, rt.tail = ta.sibling, rt.renderingStartTime = Mn(), ta.sibling = null;
            var $r = xi.current;
            return Pt ? $r = xS($r, Tp) : $r = df($r), Kl(t, $r), ta;
          }
          return Er(t), null;
        }
        case ye:
          break;
        case oe:
        case be: {
          $b(t);
          var sl = t.memoizedState, wf = sl !== null;
          if (e !== null) {
            var Jp = e.memoizedState, po = Jp !== null;
            po !== wf && // LegacyHidden doesn't do any hiding — it only pre-renders.
            !pe && (t.flags |= En);
          }
          return !wf || (t.mode & ct) === Ie ? Er(t) : Ur(fo, zr) && (Er(t), t.subtreeFlags & (Jt | yt) && (t.flags |= En)), null;
        }
        case Se:
          return null;
        case xe:
          return null;
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function iO(e, t, a) {
      switch (Zg(t), t.tag) {
        case D: {
          var i = t.type;
          ao(i) && om(t);
          var l = t.flags;
          return l & An ? (t.flags = l & ~An | Ve, (t.mode & wt) !== Ie && KS(t), t) : null;
        }
        case z: {
          t.stateNode, ff(t), Qg(t), RS();
          var c = t.flags;
          return (c & An) !== $e && (c & Ve) === $e ? (t.flags = c & ~An | Ve, t) : null;
        }
        case G:
          return ES(t), null;
        case ee: {
          pf(t);
          var p = t.memoizedState;
          if (p !== null && p.dehydrated !== null) {
            if (t.alternate === null)
              throw new Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            lf();
          }
          var m = t.flags;
          return m & An ? (t.flags = m & ~An | Ve, (t.mode & wt) !== Ie && KS(t), t) : null;
        }
        case Le:
          return pf(t), null;
        case q:
          return ff(t), null;
        case me:
          var S = t.type._context;
          return dS(S, t), null;
        case oe:
        case be:
          return $b(t), null;
        case Se:
          return null;
        default:
          return null;
      }
    }
    function ZC(e, t, a) {
      switch (Zg(t), t.tag) {
        case D: {
          var i = t.type.childContextTypes;
          i != null && om(t);
          break;
        }
        case z: {
          t.stateNode, ff(t), Qg(t), RS();
          break;
        }
        case G: {
          ES(t);
          break;
        }
        case q:
          ff(t);
          break;
        case ee:
          pf(t);
          break;
        case Le:
          pf(t);
          break;
        case me:
          var l = t.type._context;
          dS(l, t);
          break;
        case oe:
        case be:
          $b(t);
          break;
      }
    }
    var JC = null;
    JC = /* @__PURE__ */ new Set();
    var Zm = !1, Cr = !1, oO = typeof WeakSet == "function" ? WeakSet : Set, Pe = null, Sf = null, bf = null;
    function lO(e) {
      Hi(null, function() {
        throw e;
      }), wu();
    }
    var uO = function(e, t) {
      if (t.props = e.memoizedProps, t.state = e.memoizedState, e.mode & wt)
        try {
          so(), t.componentWillUnmount();
        } finally {
          uo(e);
        }
      else
        t.componentWillUnmount();
    };
    function ex(e, t) {
      try {
        Jl(Kn, e);
      } catch (a) {
        qt(e, t, a);
      }
    }
    function kb(e, t, a) {
      try {
        uO(e, a);
      } catch (i) {
        qt(e, t, i);
      }
    }
    function sO(e, t, a) {
      try {
        a.componentDidMount();
      } catch (i) {
        qt(e, t, i);
      }
    }
    function tx(e, t) {
      try {
        rx(e);
      } catch (a) {
        qt(e, t, a);
      }
    }
    function Ef(e, t) {
      var a = e.ref;
      if (a !== null)
        if (typeof a == "function") {
          var i;
          try {
            if (it && jt && e.mode & wt)
              try {
                so(), i = a(null);
              } finally {
                uo(e);
              }
            else
              i = a(null);
          } catch (l) {
            qt(e, t, l);
          }
          typeof i == "function" && g("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", ot(e));
        } else
          a.current = null;
    }
    function Jm(e, t, a) {
      try {
        a();
      } catch (i) {
        qt(e, t, i);
      }
    }
    var nx = !1;
    function cO(e, t) {
      C1(e.containerInfo), Pe = t, fO();
      var a = nx;
      return nx = !1, a;
    }
    function fO() {
      for (; Pe !== null; ) {
        var e = Pe, t = e.child;
        (e.subtreeFlags & Bi) !== $e && t !== null ? (t.return = e, Pe = t) : dO();
      }
    }
    function dO() {
      for (; Pe !== null; ) {
        var e = Pe;
        Yt(e);
        try {
          pO(e);
        } catch (a) {
          qt(e, e.return, a);
        }
        un();
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, Pe = t;
          return;
        }
        Pe = e.return;
      }
    }
    function pO(e) {
      var t = e.alternate, a = e.flags;
      if ((a & Nn) !== $e) {
        switch (Yt(e), e.tag) {
          case k:
          case j:
          case Z:
            break;
          case D: {
            if (t !== null) {
              var i = t.memoizedProps, l = t.memoizedState, c = e.stateNode;
              e.type === e.elementType && !Ss && (c.props !== e.memoizedProps && g("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", ot(e) || "instance"), c.state !== e.memoizedState && g("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", ot(e) || "instance"));
              var p = c.getSnapshotBeforeUpdate(e.elementType === e.type ? i : Ri(e.type, i), l);
              {
                var m = JC;
                p === void 0 && !m.has(e.type) && (m.add(e.type), g("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", ot(e)));
              }
              c.__reactInternalSnapshotBeforeUpdate = p;
            }
            break;
          }
          case z: {
            {
              var S = e.stateNode;
              q1(S.containerInfo);
            }
            break;
          }
          case G:
          case J:
          case q:
          case ke:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
        un();
      }
    }
    function ki(e, t, a) {
      var i = t.updateQueue, l = i !== null ? i.lastEffect : null;
      if (l !== null) {
        var c = l.next, p = c;
        do {
          if ((p.tag & e) === e) {
            var m = p.destroy;
            p.destroy = void 0, m !== void 0 && ((e & br) !== ga ? vi(t) : (e & Kn) !== ga && Du(t), (e & io) !== ga && Kp(!0), Jm(t, a, m), (e & io) !== ga && Kp(!1), (e & br) !== ga ? Yi() : (e & Kn) !== ga && kd());
          }
          p = p.next;
        } while (p !== c);
      }
    }
    function Jl(e, t) {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var l = i.next, c = l;
        do {
          if ((c.tag & e) === e) {
            (e & br) !== ga ? wd(t) : (e & Kn) !== ga && fc(t);
            var p = c.create;
            (e & io) !== ga && Kp(!0), c.destroy = p(), (e & io) !== ga && Kp(!1), (e & br) !== ga ? ah() : (e & Kn) !== ga && ih();
            {
              var m = c.destroy;
              if (m !== void 0 && typeof m != "function") {
                var S = void 0;
                (c.tag & Kn) !== $e ? S = "useLayoutEffect" : (c.tag & io) !== $e ? S = "useInsertionEffect" : S = "useEffect";
                var E = void 0;
                m === null ? E = " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof m.then == "function" ? E = `

It looks like you wrote ` + S + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + S + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://reactjs.org/link/hooks-data-fetching` : E = " You returned: " + m, g("%s must not return anything besides a function, which is used for clean-up.%s", S, E);
              }
            }
          }
          c = c.next;
        } while (c !== l);
      }
    }
    function vO(e, t) {
      if ((t.flags & yt) !== $e)
        switch (t.tag) {
          case I: {
            var a = t.stateNode.passiveEffectDuration, i = t.memoizedProps, l = i.id, c = i.onPostCommit, p = gC(), m = t.alternate === null ? "mount" : "update";
            yC() && (m = "nested-update"), typeof c == "function" && c(l, m, a, p);
            var S = t.return;
            e: for (; S !== null; ) {
              switch (S.tag) {
                case z:
                  var E = S.stateNode;
                  E.passiveEffectDuration += a;
                  break e;
                case I:
                  var T = S.stateNode;
                  T.passiveEffectDuration += a;
                  break e;
              }
              S = S.return;
            }
            break;
          }
        }
    }
    function hO(e, t, a, i) {
      if ((a.flags & Ii) !== $e)
        switch (a.tag) {
          case k:
          case j:
          case Z: {
            if (!Cr)
              if (a.mode & wt)
                try {
                  so(), Jl(Kn | Gn, a);
                } finally {
                  uo(a);
                }
              else
                Jl(Kn | Gn, a);
            break;
          }
          case D: {
            var l = a.stateNode;
            if (a.flags & yt && !Cr)
              if (t === null)
                if (a.type === a.elementType && !Ss && (l.props !== a.memoizedProps && g("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", ot(a) || "instance"), l.state !== a.memoizedState && g("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", ot(a) || "instance")), a.mode & wt)
                  try {
                    so(), l.componentDidMount();
                  } finally {
                    uo(a);
                  }
                else
                  l.componentDidMount();
              else {
                var c = a.elementType === a.type ? t.memoizedProps : Ri(a.type, t.memoizedProps), p = t.memoizedState;
                if (a.type === a.elementType && !Ss && (l.props !== a.memoizedProps && g("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", ot(a) || "instance"), l.state !== a.memoizedState && g("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", ot(a) || "instance")), a.mode & wt)
                  try {
                    so(), l.componentDidUpdate(c, p, l.__reactInternalSnapshotBeforeUpdate);
                  } finally {
                    uo(a);
                  }
                else
                  l.componentDidUpdate(c, p, l.__reactInternalSnapshotBeforeUpdate);
              }
            var m = a.updateQueue;
            m !== null && (a.type === a.elementType && !Ss && (l.props !== a.memoizedProps && g("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", ot(a) || "instance"), l.state !== a.memoizedState && g("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", ot(a) || "instance")), BE(a, m, l));
            break;
          }
          case z: {
            var S = a.updateQueue;
            if (S !== null) {
              var E = null;
              if (a.child !== null)
                switch (a.child.tag) {
                  case G:
                    E = a.child.stateNode;
                    break;
                  case D:
                    E = a.child.stateNode;
                    break;
                }
              BE(a, S, E);
            }
            break;
          }
          case G: {
            var T = a.stateNode;
            if (t === null && a.flags & yt) {
              var _ = a.type, N = a.memoizedProps;
              L1(T, _, N);
            }
            break;
          }
          case J:
            break;
          case q:
            break;
          case I: {
            {
              var V = a.memoizedProps, $ = V.onCommit, K = V.onRender, we = a.stateNode.effectDuration, We = gC(), He = t === null ? "mount" : "update";
              yC() && (He = "nested-update"), typeof K == "function" && K(a.memoizedProps.id, He, a.actualDuration, a.treeBaseDuration, a.actualStartTime, We);
              {
                typeof $ == "function" && $(a.memoizedProps.id, He, we, We), dD(a);
                var bt = a.return;
                e: for (; bt !== null; ) {
                  switch (bt.tag) {
                    case z:
                      var pt = bt.stateNode;
                      pt.effectDuration += we;
                      break e;
                    case I:
                      var A = bt.stateNode;
                      A.effectDuration += we;
                      break e;
                  }
                  bt = bt.return;
                }
              }
            }
            break;
          }
          case ee: {
            xO(e, a);
            break;
          }
          case Le:
          case ke:
          case ye:
          case oe:
          case be:
          case xe:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
      Cr || a.flags & sn && rx(a);
    }
    function mO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          if (e.mode & wt)
            try {
              so(), ex(e, e.return);
            } finally {
              uo(e);
            }
          else
            ex(e, e.return);
          break;
        }
        case D: {
          var t = e.stateNode;
          typeof t.componentDidMount == "function" && sO(e, e.return, t), tx(e, e.return);
          break;
        }
        case G: {
          tx(e, e.return);
          break;
        }
      }
    }
    function yO(e, t) {
      for (var a = null, i = e; ; ) {
        if (i.tag === G) {
          if (a === null) {
            a = i;
            try {
              var l = i.stateNode;
              t ? $1(l) : W1(i.stateNode, i.memoizedProps);
            } catch (p) {
              qt(e, e.return, p);
            }
          }
        } else if (i.tag === J) {
          if (a === null)
            try {
              var c = i.stateNode;
              t ? I1(c) : Y1(c, i.memoizedProps);
            } catch (p) {
              qt(e, e.return, p);
            }
        } else if (!((i.tag === oe || i.tag === be) && i.memoizedState !== null && i !== e)) {
          if (i.child !== null) {
            i.child.return = i, i = i.child;
            continue;
          }
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          a === i && (a = null), i = i.return;
        }
        a === i && (a = null), i.sibling.return = i.return, i = i.sibling;
      }
    }
    function rx(e) {
      var t = e.ref;
      if (t !== null) {
        var a = e.stateNode, i;
        switch (e.tag) {
          case G:
            i = a;
            break;
          default:
            i = a;
        }
        if (typeof t == "function") {
          var l;
          if (e.mode & wt)
            try {
              so(), l = t(i);
            } finally {
              uo(e);
            }
          else
            l = t(i);
          typeof l == "function" && g("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", ot(e));
        } else
          t.hasOwnProperty("current") || g("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", ot(e)), t.current = i;
      }
    }
    function gO(e) {
      var t = e.alternate;
      t !== null && (t.return = null), e.return = null;
    }
    function ax(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, ax(t));
      {
        if (e.child = null, e.deletions = null, e.sibling = null, e.tag === G) {
          var a = e.stateNode;
          a !== null && Tw(a);
        }
        e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
      }
    }
    function SO(e) {
      for (var t = e.return; t !== null; ) {
        if (ix(t))
          return t;
        t = t.return;
      }
      throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    function ix(e) {
      return e.tag === G || e.tag === z || e.tag === q;
    }
    function ox(e) {
      var t = e;
      e: for (; ; ) {
        for (; t.sibling === null; ) {
          if (t.return === null || ix(t.return))
            return null;
          t = t.return;
        }
        for (t.sibling.return = t.return, t = t.sibling; t.tag !== G && t.tag !== J && t.tag !== Ue; ) {
          if (t.flags & Jt || t.child === null || t.tag === q)
            continue e;
          t.child.return = t, t = t.child;
        }
        if (!(t.flags & Jt))
          return t.stateNode;
      }
    }
    function bO(e) {
      var t = SO(e);
      switch (t.tag) {
        case G: {
          var a = t.stateNode;
          t.flags & ua && (uE(a), t.flags &= ~ua);
          var i = ox(e);
          Db(e, i, a);
          break;
        }
        case z:
        case q: {
          var l = t.stateNode.containerInfo, c = ox(e);
          Ob(e, c, l);
          break;
        }
        default:
          throw new Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function Ob(e, t, a) {
      var i = e.tag, l = i === G || i === J;
      if (l) {
        var c = e.stateNode;
        t ? j1(a, c, t) : F1(a, c);
      } else if (i !== q) {
        var p = e.child;
        if (p !== null) {
          Ob(p, t, a);
          for (var m = p.sibling; m !== null; )
            Ob(m, t, a), m = m.sibling;
        }
      }
    }
    function Db(e, t, a) {
      var i = e.tag, l = i === G || i === J;
      if (l) {
        var c = e.stateNode;
        t ? P1(a, c, t) : A1(a, c);
      } else if (i !== q) {
        var p = e.child;
        if (p !== null) {
          Db(p, t, a);
          for (var m = p.sibling; m !== null; )
            Db(m, t, a), m = m.sibling;
        }
      }
    }
    var xr = null, Oi = !1;
    function EO(e, t, a) {
      {
        var i = t;
        e: for (; i !== null; ) {
          switch (i.tag) {
            case G: {
              xr = i.stateNode, Oi = !1;
              break e;
            }
            case z: {
              xr = i.stateNode.containerInfo, Oi = !0;
              break e;
            }
            case q: {
              xr = i.stateNode.containerInfo, Oi = !0;
              break e;
            }
          }
          i = i.return;
        }
        if (xr === null)
          throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
        lx(e, t, a), xr = null, Oi = !1;
      }
      gO(a);
    }
    function eu(e, t, a) {
      for (var i = a.child; i !== null; )
        lx(e, t, i), i = i.sibling;
    }
    function lx(e, t, a) {
      switch (xd(a), a.tag) {
        case G:
          Cr || Ef(a, t);
        case J: {
          {
            var i = xr, l = Oi;
            xr = null, eu(e, t, a), xr = i, Oi = l, xr !== null && (Oi ? V1(xr, a.stateNode) : H1(xr, a.stateNode));
          }
          return;
        }
        case Ue: {
          xr !== null && (Oi ? B1(xr, a.stateNode) : Hg(xr, a.stateNode));
          return;
        }
        case q: {
          {
            var c = xr, p = Oi;
            xr = a.stateNode.containerInfo, Oi = !0, eu(e, t, a), xr = c, Oi = p;
          }
          return;
        }
        case k:
        case j:
        case ne:
        case Z: {
          if (!Cr) {
            var m = a.updateQueue;
            if (m !== null) {
              var S = m.lastEffect;
              if (S !== null) {
                var E = S.next, T = E;
                do {
                  var _ = T, N = _.destroy, V = _.tag;
                  N !== void 0 && ((V & io) !== ga ? Jm(a, t, N) : (V & Kn) !== ga && (Du(a), a.mode & wt ? (so(), Jm(a, t, N), uo(a)) : Jm(a, t, N), kd())), T = T.next;
                } while (T !== E);
              }
            }
          }
          eu(e, t, a);
          return;
        }
        case D: {
          if (!Cr) {
            Ef(a, t);
            var $ = a.stateNode;
            typeof $.componentWillUnmount == "function" && kb(a, t, $);
          }
          eu(e, t, a);
          return;
        }
        case ye: {
          eu(e, t, a);
          return;
        }
        case oe: {
          if (
            // TODO: Remove this dead flag
            a.mode & ct
          ) {
            var K = Cr;
            Cr = K || a.memoizedState !== null, eu(e, t, a), Cr = K;
          } else
            eu(e, t, a);
          break;
        }
        default: {
          eu(e, t, a);
          return;
        }
      }
    }
    function CO(e) {
      e.memoizedState;
    }
    function xO(e, t) {
      var a = t.memoizedState;
      if (a === null) {
        var i = t.alternate;
        if (i !== null) {
          var l = i.memoizedState;
          if (l !== null) {
            var c = l.dehydrated;
            c !== null && lw(c);
          }
        }
      }
    }
    function ux(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var a = e.stateNode;
        a === null && (a = e.stateNode = new oO()), t.forEach(function(i) {
          var l = SD.bind(null, e, i);
          if (!a.has(i)) {
            if (a.add(i), Lr)
              if (Sf !== null && bf !== null)
                Gp(bf, Sf);
              else
                throw Error("Expected finished root and lanes to be set. This is a bug in React.");
            i.then(l, l);
          }
        });
      }
    }
    function TO(e, t, a) {
      Sf = a, bf = e, Yt(t), sx(t, e), Yt(t), Sf = null, bf = null;
    }
    function Di(e, t, a) {
      var i = t.deletions;
      if (i !== null)
        for (var l = 0; l < i.length; l++) {
          var c = i[l];
          try {
            EO(e, t, c);
          } catch (S) {
            qt(c, t, S);
          }
        }
      var p = cu();
      if (t.subtreeFlags & $i)
        for (var m = t.child; m !== null; )
          Yt(m), sx(m, e), m = m.sibling;
      Yt(p);
    }
    function sx(e, t, a) {
      var i = e.alternate, l = e.flags;
      switch (e.tag) {
        case k:
        case j:
        case ne:
        case Z: {
          if (Di(t, e), co(e), l & yt) {
            try {
              ki(io | Gn, e, e.return), Jl(io | Gn, e);
            } catch (Ke) {
              qt(e, e.return, Ke);
            }
            if (e.mode & wt) {
              try {
                so(), ki(Kn | Gn, e, e.return);
              } catch (Ke) {
                qt(e, e.return, Ke);
              }
              uo(e);
            } else
              try {
                ki(Kn | Gn, e, e.return);
              } catch (Ke) {
                qt(e, e.return, Ke);
              }
          }
          return;
        }
        case D: {
          Di(t, e), co(e), l & sn && i !== null && Ef(i, i.return);
          return;
        }
        case G: {
          Di(t, e), co(e), l & sn && i !== null && Ef(i, i.return);
          {
            if (e.flags & ua) {
              var c = e.stateNode;
              try {
                uE(c);
              } catch (Ke) {
                qt(e, e.return, Ke);
              }
            }
            if (l & yt) {
              var p = e.stateNode;
              if (p != null) {
                var m = e.memoizedProps, S = i !== null ? i.memoizedProps : m, E = e.type, T = e.updateQueue;
                if (e.updateQueue = null, T !== null)
                  try {
                    z1(p, T, E, S, m, e);
                  } catch (Ke) {
                    qt(e, e.return, Ke);
                  }
              }
            }
          }
          return;
        }
        case J: {
          if (Di(t, e), co(e), l & yt) {
            if (e.stateNode === null)
              throw new Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
            var _ = e.stateNode, N = e.memoizedProps, V = i !== null ? i.memoizedProps : N;
            try {
              U1(_, V, N);
            } catch (Ke) {
              qt(e, e.return, Ke);
            }
          }
          return;
        }
        case z: {
          if (Di(t, e), co(e), l & yt && i !== null) {
            var $ = i.memoizedState;
            if ($.isDehydrated)
              try {
                ow(t.containerInfo);
              } catch (Ke) {
                qt(e, e.return, Ke);
              }
          }
          return;
        }
        case q: {
          Di(t, e), co(e);
          return;
        }
        case ee: {
          Di(t, e), co(e);
          var K = e.child;
          if (K.flags & En) {
            var we = K.stateNode, We = K.memoizedState, He = We !== null;
            if (we.isHidden = He, He) {
              var bt = K.alternate !== null && K.alternate.memoizedState !== null;
              bt || aD();
            }
          }
          if (l & yt) {
            try {
              CO(e);
            } catch (Ke) {
              qt(e, e.return, Ke);
            }
            ux(e);
          }
          return;
        }
        case oe: {
          var pt = i !== null && i.memoizedState !== null;
          if (
            // TODO: Remove this dead flag
            e.mode & ct
          ) {
            var A = Cr;
            Cr = A || pt, Di(t, e), Cr = A;
          } else
            Di(t, e);
          if (co(e), l & En) {
            var X = e.stateNode, F = e.memoizedState, fe = F !== null, Me = e;
            if (X.isHidden = fe, fe && !pt && (Me.mode & ct) !== Ie) {
              Pe = Me;
              for (var Oe = Me.child; Oe !== null; )
                Pe = Oe, wO(Oe), Oe = Oe.sibling;
            }
            yO(Me, fe);
          }
          return;
        }
        case Le: {
          Di(t, e), co(e), l & yt && ux(e);
          return;
        }
        case ye:
          return;
        default: {
          Di(t, e), co(e);
          return;
        }
      }
    }
    function co(e) {
      var t = e.flags;
      if (t & Jt) {
        try {
          bO(e);
        } catch (a) {
          qt(e, e.return, a);
        }
        e.flags &= ~Jt;
      }
      t & Nr && (e.flags &= ~Nr);
    }
    function RO(e, t, a) {
      Sf = a, bf = t, Pe = e, cx(e, t, a), Sf = null, bf = null;
    }
    function cx(e, t, a) {
      for (var i = (e.mode & ct) !== Ie; Pe !== null; ) {
        var l = Pe, c = l.child;
        if (l.tag === oe && i) {
          var p = l.memoizedState !== null, m = p || Zm;
          if (m) {
            Nb(e, t, a);
            continue;
          } else {
            var S = l.alternate, E = S !== null && S.memoizedState !== null, T = E || Cr, _ = Zm, N = Cr;
            Zm = m, Cr = T, Cr && !N && (Pe = l, kO(l));
            for (var V = c; V !== null; )
              Pe = V, cx(
                V,
                // New root; bubble back up to here and stop.
                t,
                a
              ), V = V.sibling;
            Pe = l, Zm = _, Cr = N, Nb(e, t, a);
            continue;
          }
        }
        (l.subtreeFlags & Ii) !== $e && c !== null ? (c.return = l, Pe = c) : Nb(e, t, a);
      }
    }
    function Nb(e, t, a) {
      for (; Pe !== null; ) {
        var i = Pe;
        if ((i.flags & Ii) !== $e) {
          var l = i.alternate;
          Yt(i);
          try {
            hO(t, l, i, a);
          } catch (p) {
            qt(i, i.return, p);
          }
          un();
        }
        if (i === e) {
          Pe = null;
          return;
        }
        var c = i.sibling;
        if (c !== null) {
          c.return = i.return, Pe = c;
          return;
        }
        Pe = i.return;
      }
    }
    function wO(e) {
      for (; Pe !== null; ) {
        var t = Pe, a = t.child;
        switch (t.tag) {
          case k:
          case j:
          case ne:
          case Z: {
            if (t.mode & wt)
              try {
                so(), ki(Kn, t, t.return);
              } finally {
                uo(t);
              }
            else
              ki(Kn, t, t.return);
            break;
          }
          case D: {
            Ef(t, t.return);
            var i = t.stateNode;
            typeof i.componentWillUnmount == "function" && kb(t, t.return, i);
            break;
          }
          case G: {
            Ef(t, t.return);
            break;
          }
          case oe: {
            var l = t.memoizedState !== null;
            if (l) {
              fx(e);
              continue;
            }
            break;
          }
        }
        a !== null ? (a.return = t, Pe = a) : fx(e);
      }
    }
    function fx(e) {
      for (; Pe !== null; ) {
        var t = Pe;
        if (t === e) {
          Pe = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, Pe = a;
          return;
        }
        Pe = t.return;
      }
    }
    function kO(e) {
      for (; Pe !== null; ) {
        var t = Pe, a = t.child;
        if (t.tag === oe) {
          var i = t.memoizedState !== null;
          if (i) {
            dx(e);
            continue;
          }
        }
        a !== null ? (a.return = t, Pe = a) : dx(e);
      }
    }
    function dx(e) {
      for (; Pe !== null; ) {
        var t = Pe;
        Yt(t);
        try {
          mO(t);
        } catch (i) {
          qt(t, t.return, i);
        }
        if (un(), t === e) {
          Pe = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, Pe = a;
          return;
        }
        Pe = t.return;
      }
    }
    function OO(e, t, a, i) {
      Pe = t, DO(t, e, a, i);
    }
    function DO(e, t, a, i) {
      for (; Pe !== null; ) {
        var l = Pe, c = l.child;
        (l.subtreeFlags & di) !== $e && c !== null ? (c.return = l, Pe = c) : NO(e, t, a, i);
      }
    }
    function NO(e, t, a, i) {
      for (; Pe !== null; ) {
        var l = Pe;
        if ((l.flags & Dr) !== $e) {
          Yt(l);
          try {
            MO(t, l, a, i);
          } catch (p) {
            qt(l, l.return, p);
          }
          un();
        }
        if (l === e) {
          Pe = null;
          return;
        }
        var c = l.sibling;
        if (c !== null) {
          c.return = l.return, Pe = c;
          return;
        }
        Pe = l.return;
      }
    }
    function MO(e, t, a, i) {
      switch (t.tag) {
        case k:
        case j:
        case Z: {
          if (t.mode & wt) {
            GS();
            try {
              Jl(br | Gn, t);
            } finally {
              QS(t);
            }
          } else
            Jl(br | Gn, t);
          break;
        }
      }
    }
    function _O(e) {
      Pe = e, LO();
    }
    function LO() {
      for (; Pe !== null; ) {
        var e = Pe, t = e.child;
        if ((Pe.flags & la) !== $e) {
          var a = e.deletions;
          if (a !== null) {
            for (var i = 0; i < a.length; i++) {
              var l = a[i];
              Pe = l, AO(l, e);
            }
            {
              var c = e.alternate;
              if (c !== null) {
                var p = c.child;
                if (p !== null) {
                  c.child = null;
                  do {
                    var m = p.sibling;
                    p.sibling = null, p = m;
                  } while (p !== null);
                }
              }
            }
            Pe = e;
          }
        }
        (e.subtreeFlags & di) !== $e && t !== null ? (t.return = e, Pe = t) : zO();
      }
    }
    function zO() {
      for (; Pe !== null; ) {
        var e = Pe;
        (e.flags & Dr) !== $e && (Yt(e), UO(e), un());
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, Pe = t;
          return;
        }
        Pe = e.return;
      }
    }
    function UO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          e.mode & wt ? (GS(), ki(br | Gn, e, e.return), QS(e)) : ki(br | Gn, e, e.return);
          break;
        }
      }
    }
    function AO(e, t) {
      for (; Pe !== null; ) {
        var a = Pe;
        Yt(a), PO(a, t), un();
        var i = a.child;
        i !== null ? (i.return = a, Pe = i) : FO(e);
      }
    }
    function FO(e) {
      for (; Pe !== null; ) {
        var t = Pe, a = t.sibling, i = t.return;
        if (ax(t), t === e) {
          Pe = null;
          return;
        }
        if (a !== null) {
          a.return = i, Pe = a;
          return;
        }
        Pe = i;
      }
    }
    function PO(e, t) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          e.mode & wt ? (GS(), ki(br, e, t), QS(e)) : ki(br, e, t);
          break;
        }
      }
    }
    function jO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          try {
            Jl(Kn | Gn, e);
          } catch (a) {
            qt(e, e.return, a);
          }
          break;
        }
        case D: {
          var t = e.stateNode;
          try {
            t.componentDidMount();
          } catch (a) {
            qt(e, e.return, a);
          }
          break;
        }
      }
    }
    function HO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          try {
            Jl(br | Gn, e);
          } catch (t) {
            qt(e, e.return, t);
          }
          break;
        }
      }
    }
    function VO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z: {
          try {
            ki(Kn | Gn, e, e.return);
          } catch (a) {
            qt(e, e.return, a);
          }
          break;
        }
        case D: {
          var t = e.stateNode;
          typeof t.componentWillUnmount == "function" && kb(e, e.return, t);
          break;
        }
      }
    }
    function BO(e) {
      switch (e.tag) {
        case k:
        case j:
        case Z:
          try {
            ki(br | Gn, e, e.return);
          } catch (t) {
            qt(e, e.return, t);
          }
      }
    }
    if (typeof Symbol == "function" && Symbol.for) {
      var Pp = Symbol.for;
      Pp("selector.component"), Pp("selector.has_pseudo_class"), Pp("selector.role"), Pp("selector.test_id"), Pp("selector.text");
    }
    var $O = [];
    function IO() {
      $O.forEach(function(e) {
        return e();
      });
    }
    var WO = y.ReactCurrentActQueue;
    function YO(e) {
      {
        var t = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        ), a = typeof jest < "u";
        return a && t !== !1;
      }
    }
    function px() {
      {
        var e = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        );
        return !e && WO.current !== null && g("The current testing environment is not configured to support act(...)"), e;
      }
    }
    var qO = Math.ceil, Mb = y.ReactCurrentDispatcher, _b = y.ReactCurrentOwner, Tr = y.ReactCurrentBatchConfig, Ni = y.ReactCurrentActQueue, Jn = (
      /*             */
      0
    ), vx = (
      /*               */
      1
    ), Rr = (
      /*                */
      2
    ), ti = (
      /*                */
      4
    ), il = 0, jp = 1, bs = 2, ey = 3, Hp = 4, hx = 5, Lb = 6, St = Jn, Zr = null, yn = null, er = re, fo = re, zb = Il(re), tr = il, Vp = null, ty = re, Bp = re, ny = re, $p = null, Sa = null, Ub = 0, mx = 500, yx = 1 / 0, QO = 500, ol = null;
    function Ip() {
      yx = Mn() + QO;
    }
    function gx() {
      return yx;
    }
    var ry = !1, Ab = null, Cf = null, Es = !1, tu = null, Wp = re, Fb = [], Pb = null, GO = 50, Yp = 0, jb = null, Hb = !1, ay = !1, KO = 50, xf = 0, iy = null, qp = Bt, oy = re, Sx = !1;
    function ly() {
      return Zr;
    }
    function Jr() {
      return (St & (Rr | ti)) !== Jn ? Mn() : (qp !== Bt || (qp = Mn()), qp);
    }
    function nu(e) {
      var t = e.mode;
      if ((t & ct) === Ie)
        return Qe;
      if ((St & Rr) !== Jn && er !== re)
        return Bu(er);
      var a = Ww() !== Iw;
      if (a) {
        if (Tr.transition !== null) {
          var i = Tr.transition;
          i._updatedFibers || (i._updatedFibers = /* @__PURE__ */ new Set()), i._updatedFibers.add(e);
        }
        return oy === xt && (oy = Ud()), oy;
      }
      var l = va();
      if (l !== xt)
        return l;
      var c = D1();
      return c;
    }
    function XO(e) {
      var t = e.mode;
      return (t & ct) === Ie ? Qe : fh();
    }
    function nr(e, t, a, i) {
      ED(), Sx && g("useInsertionEffect must not schedule updates."), Hb && (ay = !0), Ll(e, a, i), (St & Rr) !== re && e === Zr ? TD(t) : (Lr && Wu(e, t, a), RD(t), e === Zr && ((St & Rr) === Jn && (Bp = lt(Bp, a)), tr === Hp && ru(e, er)), ba(e, i), a === Qe && St === Jn && (t.mode & ct) === Ie && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
      !Ni.isBatchingLegacy && (Ip(), SE()));
    }
    function ZO(e, t, a) {
      var i = e.current;
      i.lanes = t, Ll(e, t, a), ba(e, a);
    }
    function JO(e) {
      return (
        // TODO: Remove outdated deferRenderPhaseUpdateToNextBatch experiment. We
        // decided not to enable it.
        (St & Rr) !== Jn
      );
    }
    function ba(e, t) {
      var a = e.callbackNode;
      Mc(e, t);
      var i = Nc(e, e === Zr ? er : re);
      if (i === re) {
        a !== null && Ux(a), e.callbackNode = null, e.callbackPriority = xt;
        return;
      }
      var l = Gi(i), c = e.callbackPriority;
      if (c === l && // Special case related to `act`. If the currently scheduled task is a
      // Scheduler task, rather than an `act` task, cancel it and re-scheduled
      // on the `act` queue.
      !(Ni.current !== null && a !== qb)) {
        a == null && c !== Qe && g("Expected scheduled callback to exist. This error is likely caused by a bug in React. Please file an issue.");
        return;
      }
      a != null && Ux(a);
      var p;
      if (l === Qe)
        e.tag === Wl ? (Ni.isBatchingLegacy !== null && (Ni.didScheduleLegacyUpdate = !0), kw(Cx.bind(null, e))) : gE(Cx.bind(null, e)), Ni.current !== null ? Ni.current.push(Yl) : M1(function() {
          (St & (Rr | ti)) === Jn && Yl();
        }), p = null;
      else {
        var m;
        switch (gh(i)) {
          case vr:
            m = Ou;
            break;
          case Wa:
            m = Wi;
            break;
          case da:
            m = pi;
            break;
          case pa:
            m = Lo;
            break;
          default:
            m = pi;
            break;
        }
        p = Qb(m, bx.bind(null, e));
      }
      e.callbackPriority = l, e.callbackNode = p;
    }
    function bx(e, t) {
      if (yk(), qp = Bt, oy = re, (St & (Rr | ti)) !== Jn)
        throw new Error("Should not already be working.");
      var a = e.callbackNode, i = ul();
      if (i && e.callbackNode !== a)
        return null;
      var l = Nc(e, e === Zr ? er : re);
      if (l === re)
        return null;
      var c = !Lc(e, l) && !ch(e, l) && !t, p = c ? sD(e, l) : sy(e, l);
      if (p !== il) {
        if (p === bs) {
          var m = _c(e);
          m !== re && (l = m, p = Vb(e, m));
        }
        if (p === jp) {
          var S = Vp;
          throw Cs(e, re), ru(e, l), ba(e, Mn()), S;
        }
        if (p === Lb)
          ru(e, l);
        else {
          var E = !Lc(e, l), T = e.current.alternate;
          if (E && !tD(T)) {
            if (p = sy(e, l), p === bs) {
              var _ = _c(e);
              _ !== re && (l = _, p = Vb(e, _));
            }
            if (p === jp) {
              var N = Vp;
              throw Cs(e, re), ru(e, l), ba(e, Mn()), N;
            }
          }
          e.finishedWork = T, e.finishedLanes = l, eD(e, p, l);
        }
      }
      return ba(e, Mn()), e.callbackNode === a ? bx.bind(null, e) : null;
    }
    function Vb(e, t) {
      var a = $p;
      if (Ac(e)) {
        var i = Cs(e, t);
        i.flags |= ur, bw(e.containerInfo);
      }
      var l = sy(e, t);
      if (l !== bs) {
        var c = Sa;
        Sa = a, c !== null && Ex(c);
      }
      return l;
    }
    function Ex(e) {
      Sa === null ? Sa = e : Sa.push.apply(Sa, e);
    }
    function eD(e, t, a) {
      switch (t) {
        case il:
        case jp:
          throw new Error("Root did not complete. This is a bug in React.");
        case bs: {
          xs(e, Sa, ol);
          break;
        }
        case ey: {
          if (ru(e, a), Io(a) && // do not delay if we're inside an act() scope
          !Ax()) {
            var i = Ub + mx - Mn();
            if (i > 10) {
              var l = Nc(e, re);
              if (l !== re)
                break;
              var c = e.suspendedLanes;
              if (!Wo(c, a)) {
                Jr(), zc(e, c);
                break;
              }
              e.timeoutHandle = Pg(xs.bind(null, e, Sa, ol), i);
              break;
            }
          }
          xs(e, Sa, ol);
          break;
        }
        case Hp: {
          if (ru(e, a), Ld(a))
            break;
          if (!Ax()) {
            var p = Ma(e, a), m = p, S = Mn() - m, E = bD(S) - S;
            if (E > 10) {
              e.timeoutHandle = Pg(xs.bind(null, e, Sa, ol), E);
              break;
            }
          }
          xs(e, Sa, ol);
          break;
        }
        case hx: {
          xs(e, Sa, ol);
          break;
        }
        default:
          throw new Error("Unknown root exit status.");
      }
    }
    function tD(e) {
      for (var t = e; ; ) {
        if (t.flags & Ol) {
          var a = t.updateQueue;
          if (a !== null) {
            var i = a.stores;
            if (i !== null)
              for (var l = 0; l < i.length; l++) {
                var c = i[l], p = c.getSnapshot, m = c.value;
                try {
                  if (!ue(p(), m))
                    return !1;
                } catch {
                  return !1;
                }
              }
          }
        }
        var S = t.child;
        if (t.subtreeFlags & Ol && S !== null) {
          S.return = t, t = S;
          continue;
        }
        if (t === e)
          return !0;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return !0;
    }
    function ru(e, t) {
      t = $u(t, ny), t = $u(t, Bp), vh(e, t);
    }
    function Cx(e) {
      if (gk(), (St & (Rr | ti)) !== Jn)
        throw new Error("Should not already be working.");
      ul();
      var t = Nc(e, re);
      if (!Ur(t, Qe))
        return ba(e, Mn()), null;
      var a = sy(e, t);
      if (e.tag !== Wl && a === bs) {
        var i = _c(e);
        i !== re && (t = i, a = Vb(e, i));
      }
      if (a === jp) {
        var l = Vp;
        throw Cs(e, re), ru(e, t), ba(e, Mn()), l;
      }
      if (a === Lb)
        throw new Error("Root did not complete. This is a bug in React.");
      var c = e.current.alternate;
      return e.finishedWork = c, e.finishedLanes = t, xs(e, Sa, ol), ba(e, Mn()), null;
    }
    function nD(e, t) {
      t !== re && (Uc(e, lt(t, Qe)), ba(e, Mn()), (St & (Rr | ti)) === Jn && (Ip(), Yl()));
    }
    function Bb(e, t) {
      var a = St;
      St |= vx;
      try {
        return e(t);
      } finally {
        St = a, St === Jn && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
        !Ni.isBatchingLegacy && (Ip(), SE());
      }
    }
    function rD(e, t, a, i, l) {
      var c = va(), p = Tr.transition;
      try {
        return Tr.transition = null, Rn(vr), e(t, a, i, l);
      } finally {
        Rn(c), Tr.transition = p, St === Jn && Ip();
      }
    }
    function ll(e) {
      tu !== null && tu.tag === Wl && (St & (Rr | ti)) === Jn && ul();
      var t = St;
      St |= vx;
      var a = Tr.transition, i = va();
      try {
        return Tr.transition = null, Rn(vr), e ? e() : void 0;
      } finally {
        Rn(i), Tr.transition = a, St = t, (St & (Rr | ti)) === Jn && Yl();
      }
    }
    function xx() {
      return (St & (Rr | ti)) !== Jn;
    }
    function uy(e, t) {
      Hr(zb, fo, e), fo = lt(fo, t);
    }
    function $b(e) {
      fo = zb.current, jr(zb, e);
    }
    function Cs(e, t) {
      e.finishedWork = null, e.finishedLanes = re;
      var a = e.timeoutHandle;
      if (a !== jg && (e.timeoutHandle = jg, N1(a)), yn !== null)
        for (var i = yn.return; i !== null; ) {
          var l = i.alternate;
          ZC(l, i), i = i.return;
        }
      Zr = e;
      var c = Ts(e.current, null);
      return yn = c, er = fo = t, tr = il, Vp = null, ty = re, Bp = re, ny = re, $p = null, Sa = null, Zw(), Ci.discardPendingWarnings(), c;
    }
    function Tx(e, t) {
      do {
        var a = yn;
        try {
          if (gm(), QE(), un(), _b.current = null, a === null || a.return === null) {
            tr = jp, Vp = t, yn = null;
            return;
          }
          if (it && a.mode & wt && qm(a, !0), Tt)
            if (Qr(), t !== null && typeof t == "object" && typeof t.then == "function") {
              var i = t;
              Ia(a, i, er);
            } else
              Nu(a, t, er);
          kk(e, a.return, a, t, er), Ox(a);
        } catch (l) {
          t = l, yn === a && a !== null ? (a = a.return, yn = a) : a = yn;
          continue;
        }
        return;
      } while (!0);
    }
    function Rx() {
      var e = Mb.current;
      return Mb.current = Bm, e === null ? Bm : e;
    }
    function wx(e) {
      Mb.current = e;
    }
    function aD() {
      Ub = Mn();
    }
    function Qp(e) {
      ty = lt(e, ty);
    }
    function iD() {
      tr === il && (tr = ey);
    }
    function Ib() {
      (tr === il || tr === ey || tr === bs) && (tr = Hp), Zr !== null && (Vu(ty) || Vu(Bp)) && ru(Zr, er);
    }
    function oD(e) {
      tr !== Hp && (tr = bs), $p === null ? $p = [e] : $p.push(e);
    }
    function lD() {
      return tr === il;
    }
    function sy(e, t) {
      var a = St;
      St |= Rr;
      var i = Rx();
      if (Zr !== e || er !== t) {
        if (Lr) {
          var l = e.memoizedUpdaters;
          l.size > 0 && (Gp(e, er), l.clear()), hh(e, t);
        }
        ol = jd(), Cs(e, t);
      }
      Fo(t);
      do
        try {
          uD();
          break;
        } catch (c) {
          Tx(e, c);
        }
      while (!0);
      if (gm(), St = a, wx(i), yn !== null)
        throw new Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
      return dc(), Zr = null, er = re, tr;
    }
    function uD() {
      for (; yn !== null; )
        kx(yn);
    }
    function sD(e, t) {
      var a = St;
      St |= Rr;
      var i = Rx();
      if (Zr !== e || er !== t) {
        if (Lr) {
          var l = e.memoizedUpdaters;
          l.size > 0 && (Gp(e, er), l.clear()), hh(e, t);
        }
        ol = jd(), Ip(), Cs(e, t);
      }
      Fo(t);
      do
        try {
          cD();
          break;
        } catch (c) {
          Tx(e, c);
        }
      while (!0);
      return gm(), wx(i), St = a, yn !== null ? (oh(), il) : (dc(), Zr = null, er = re, tr);
    }
    function cD() {
      for (; yn !== null && !gd(); )
        kx(yn);
    }
    function kx(e) {
      var t = e.alternate;
      Yt(e);
      var a;
      (e.mode & wt) !== Ie ? (qS(e), a = Wb(t, e, fo), qm(e, !0)) : a = Wb(t, e, fo), un(), e.memoizedProps = e.pendingProps, a === null ? Ox(e) : yn = a, _b.current = null;
    }
    function Ox(e) {
      var t = e;
      do {
        var a = t.alternate, i = t.return;
        if ((t.flags & ku) === $e) {
          Yt(t);
          var l = void 0;
          if ((t.mode & wt) === Ie ? l = XC(a, t, fo) : (qS(t), l = XC(a, t, fo), qm(t, !1)), un(), l !== null) {
            yn = l;
            return;
          }
        } else {
          var c = iO(a, t);
          if (c !== null) {
            c.flags &= eh, yn = c;
            return;
          }
          if ((t.mode & wt) !== Ie) {
            qm(t, !1);
            for (var p = t.actualDuration, m = t.child; m !== null; )
              p += m.actualDuration, m = m.sibling;
            t.actualDuration = p;
          }
          if (i !== null)
            i.flags |= ku, i.subtreeFlags = $e, i.deletions = null;
          else {
            tr = Lb, yn = null;
            return;
          }
        }
        var S = t.sibling;
        if (S !== null) {
          yn = S;
          return;
        }
        t = i, yn = t;
      } while (t !== null);
      tr === il && (tr = hx);
    }
    function xs(e, t, a) {
      var i = va(), l = Tr.transition;
      try {
        Tr.transition = null, Rn(vr), fD(e, t, a, i);
      } finally {
        Tr.transition = l, Rn(i);
      }
      return null;
    }
    function fD(e, t, a, i) {
      do
        ul();
      while (tu !== null);
      if (CD(), (St & (Rr | ti)) !== Jn)
        throw new Error("Should not already be working.");
      var l = e.finishedWork, c = e.finishedLanes;
      if (Td(c), l === null)
        return Rd(), null;
      if (c === re && g("root.finishedLanes should not be empty during a commit. This is a bug in React."), e.finishedWork = null, e.finishedLanes = re, l === e.current)
        throw new Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
      e.callbackNode = null, e.callbackPriority = xt;
      var p = lt(l.lanes, l.childLanes);
      Fd(e, p), e === Zr && (Zr = null, yn = null, er = re), ((l.subtreeFlags & di) !== $e || (l.flags & di) !== $e) && (Es || (Es = !0, Pb = a, Qb(pi, function() {
        return ul(), null;
      })));
      var m = (l.subtreeFlags & (Bi | $i | Ii | di)) !== $e, S = (l.flags & (Bi | $i | Ii | di)) !== $e;
      if (m || S) {
        var E = Tr.transition;
        Tr.transition = null;
        var T = va();
        Rn(vr);
        var _ = St;
        St |= ti, _b.current = null, cO(e, l), SC(), TO(e, l, c), x1(e.containerInfo), e.current = l, Mu(c), RO(l, e, c), _u(), Sd(), St = _, Rn(T), Tr.transition = E;
      } else
        e.current = l, SC();
      var N = Es;
      if (Es ? (Es = !1, tu = e, Wp = c) : (xf = 0, iy = null), p = e.pendingLanes, p === re && (Cf = null), N || _x(e.current, !1), Ed(l.stateNode, i), Lr && e.memoizedUpdaters.clear(), IO(), ba(e, Mn()), t !== null)
        for (var V = e.onRecoverableError, $ = 0; $ < t.length; $++) {
          var K = t[$], we = K.stack, We = K.digest;
          V(K.value, {
            componentStack: we,
            digest: We
          });
        }
      if (ry) {
        ry = !1;
        var He = Ab;
        throw Ab = null, He;
      }
      return Ur(Wp, Qe) && e.tag !== Wl && ul(), p = e.pendingLanes, Ur(p, Qe) ? (mk(), e === jb ? Yp++ : (Yp = 0, jb = e)) : Yp = 0, Yl(), Rd(), null;
    }
    function ul() {
      if (tu !== null) {
        var e = gh(Wp), t = qu(da, e), a = Tr.transition, i = va();
        try {
          return Tr.transition = null, Rn(t), pD();
        } finally {
          Rn(i), Tr.transition = a;
        }
      }
      return !1;
    }
    function dD(e) {
      Fb.push(e), Es || (Es = !0, Qb(pi, function() {
        return ul(), null;
      }));
    }
    function pD() {
      if (tu === null)
        return !1;
      var e = Pb;
      Pb = null;
      var t = tu, a = Wp;
      if (tu = null, Wp = re, (St & (Rr | ti)) !== Jn)
        throw new Error("Cannot flush passive effects while already rendering.");
      Hb = !0, ay = !1, Ao(a);
      var i = St;
      St |= ti, _O(t.current), OO(t, t.current, a, e);
      {
        var l = Fb;
        Fb = [];
        for (var c = 0; c < l.length; c++) {
          var p = l[c];
          vO(t, p);
        }
      }
      Od(), _x(t.current, !0), St = i, Yl(), ay ? t === iy ? xf++ : (xf = 0, iy = t) : xf = 0, Hb = !1, ay = !1, Cd(t);
      {
        var m = t.current.stateNode;
        m.effectDuration = 0, m.passiveEffectDuration = 0;
      }
      return !0;
    }
    function Dx(e) {
      return Cf !== null && Cf.has(e);
    }
    function vD(e) {
      Cf === null ? Cf = /* @__PURE__ */ new Set([e]) : Cf.add(e);
    }
    function hD(e) {
      ry || (ry = !0, Ab = e);
    }
    var mD = hD;
    function Nx(e, t, a) {
      var i = gs(a, t), l = kC(e, i, Qe), c = Ql(e, l, Qe), p = Jr();
      c !== null && (Ll(c, Qe, p), ba(c, p));
    }
    function qt(e, t, a) {
      if (lO(a), Kp(!1), e.tag === z) {
        Nx(e, e, a);
        return;
      }
      var i = null;
      for (i = t; i !== null; ) {
        if (i.tag === z) {
          Nx(i, e, a);
          return;
        } else if (i.tag === D) {
          var l = i.type, c = i.stateNode;
          if (typeof l.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && !Dx(c)) {
            var p = gs(a, e), m = fb(i, p, Qe), S = Ql(i, m, Qe), E = Jr();
            S !== null && (Ll(S, Qe, E), ba(S, E));
            return;
          }
        }
        i = i.return;
      }
      g(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Likely causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, a);
    }
    function yD(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t);
      var l = Jr();
      zc(e, a), wD(e), Zr === e && Wo(er, a) && (tr === Hp || tr === ey && Io(er) && Mn() - Ub < mx ? Cs(e, re) : ny = lt(ny, a)), ba(e, l);
    }
    function Mx(e, t) {
      t === xt && (t = XO(e));
      var a = Jr(), i = ya(e, t);
      i !== null && (Ll(i, t, a), ba(i, a));
    }
    function gD(e) {
      var t = e.memoizedState, a = xt;
      t !== null && (a = t.retryLane), Mx(e, a);
    }
    function SD(e, t) {
      var a = xt, i;
      switch (e.tag) {
        case ee:
          i = e.stateNode;
          var l = e.memoizedState;
          l !== null && (a = l.retryLane);
          break;
        case Le:
          i = e.stateNode;
          break;
        default:
          throw new Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
      }
      i !== null && i.delete(t), Mx(e, a);
    }
    function bD(e) {
      return e < 120 ? 120 : e < 480 ? 480 : e < 1080 ? 1080 : e < 1920 ? 1920 : e < 3e3 ? 3e3 : e < 4320 ? 4320 : qO(e / 1960) * 1960;
    }
    function ED() {
      if (Yp > GO)
        throw Yp = 0, jb = null, new Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
      xf > KO && (xf = 0, iy = null, g("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."));
    }
    function CD() {
      Ci.flushLegacyContextWarning(), Ci.flushPendingUnsafeLifecycleWarnings();
    }
    function _x(e, t) {
      Yt(e), cy(e, Vi, VO), t && cy(e, Va, BO), cy(e, Vi, jO), t && cy(e, Va, HO), un();
    }
    function cy(e, t, a) {
      for (var i = e, l = null; i !== null; ) {
        var c = i.subtreeFlags & t;
        i !== l && i.child !== null && c !== $e ? i = i.child : ((i.flags & t) !== $e && a(i), i.sibling !== null ? i = i.sibling : i = l = i.return);
      }
    }
    var fy = null;
    function Lx(e) {
      {
        if ((St & Rr) !== Jn || !(e.mode & ct))
          return;
        var t = e.tag;
        if (t !== Y && t !== z && t !== D && t !== k && t !== j && t !== ne && t !== Z)
          return;
        var a = ot(e) || "ReactComponent";
        if (fy !== null) {
          if (fy.has(a))
            return;
          fy.add(a);
        } else
          fy = /* @__PURE__ */ new Set([a]);
        var i = pr;
        try {
          Yt(e), g("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously later calls tries to update the component. Move this work to useEffect instead.");
        } finally {
          i ? Yt(e) : un();
        }
      }
    }
    var Wb;
    {
      var xD = null;
      Wb = function(e, t, a) {
        var i = Vx(xD, t);
        try {
          return YC(e, t, a);
        } catch (c) {
          if (Uw() || c !== null && typeof c == "object" && typeof c.then == "function")
            throw c;
          if (gm(), QE(), ZC(e, t), Vx(t, i), t.mode & wt && qS(t), Hi(null, YC, null, e, t, a), ci()) {
            var l = wu();
            typeof l == "object" && l !== null && l._suppressLogging && typeof c == "object" && c !== null && !c._suppressLogging && (c._suppressLogging = !0);
          }
          throw c;
        }
      };
    }
    var zx = !1, Yb;
    Yb = /* @__PURE__ */ new Set();
    function TD(e) {
      if (zi && !pk())
        switch (e.tag) {
          case k:
          case j:
          case Z: {
            var t = yn && ot(yn) || "Unknown", a = t;
            if (!Yb.has(a)) {
              Yb.add(a);
              var i = ot(e) || "Unknown";
              g("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://reactjs.org/link/setstate-in-render", i, t, t);
            }
            break;
          }
          case D: {
            zx || (g("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), zx = !0);
            break;
          }
        }
    }
    function Gp(e, t) {
      if (Lr) {
        var a = e.memoizedUpdaters;
        a.forEach(function(i) {
          Wu(e, i, t);
        });
      }
    }
    var qb = {};
    function Qb(e, t) {
      {
        var a = Ni.current;
        return a !== null ? (a.push(t), qb) : yd(e, t);
      }
    }
    function Ux(e) {
      if (e !== qb)
        return nh(e);
    }
    function Ax() {
      return Ni.current !== null;
    }
    function RD(e) {
      {
        if (e.mode & ct) {
          if (!px())
            return;
        } else if (!YO() || St !== Jn || e.tag !== k && e.tag !== j && e.tag !== Z)
          return;
        if (Ni.current === null) {
          var t = pr;
          try {
            Yt(e), g(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`, ot(e));
          } finally {
            t ? Yt(e) : un();
          }
        }
      }
    }
    function wD(e) {
      e.tag !== Wl && px() && Ni.current === null && g(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`);
    }
    function Kp(e) {
      Sx = e;
    }
    var ni = null, Tf = null, kD = function(e) {
      ni = e;
    };
    function Rf(e) {
      {
        if (ni === null)
          return e;
        var t = ni(e);
        return t === void 0 ? e : t.current;
      }
    }
    function Gb(e) {
      return Rf(e);
    }
    function Kb(e) {
      {
        if (ni === null)
          return e;
        var t = ni(e);
        if (t === void 0) {
          if (e != null && typeof e.render == "function") {
            var a = Rf(e.render);
            if (e.render !== a) {
              var i = {
                $$typeof: vl,
                render: a
              };
              return e.displayName !== void 0 && (i.displayName = e.displayName), i;
            }
          }
          return e;
        }
        return t.current;
      }
    }
    function Fx(e, t) {
      {
        if (ni === null)
          return !1;
        var a = e.elementType, i = t.type, l = !1, c = typeof i == "object" && i !== null ? i.$$typeof : null;
        switch (e.tag) {
          case D: {
            typeof i == "function" && (l = !0);
            break;
          }
          case k: {
            (typeof i == "function" || c === lr) && (l = !0);
            break;
          }
          case j: {
            (c === vl || c === lr) && (l = !0);
            break;
          }
          case ne:
          case Z: {
            (c === Ra || c === lr) && (l = !0);
            break;
          }
          default:
            return !1;
        }
        if (l) {
          var p = ni(a);
          if (p !== void 0 && p === ni(i))
            return !0;
        }
        return !1;
      }
    }
    function Px(e) {
      {
        if (ni === null || typeof WeakSet != "function")
          return;
        Tf === null && (Tf = /* @__PURE__ */ new WeakSet()), Tf.add(e);
      }
    }
    var OD = function(e, t) {
      {
        if (ni === null)
          return;
        var a = t.staleFamilies, i = t.updatedFamilies;
        ul(), ll(function() {
          Xb(e.current, i, a);
        });
      }
    }, DD = function(e, t) {
      {
        if (e.context !== za)
          return;
        ul(), ll(function() {
          Xp(t, e, null, null);
        });
      }
    };
    function Xb(e, t, a) {
      {
        var i = e.alternate, l = e.child, c = e.sibling, p = e.tag, m = e.type, S = null;
        switch (p) {
          case k:
          case Z:
          case D:
            S = m;
            break;
          case j:
            S = m.render;
            break;
        }
        if (ni === null)
          throw new Error("Expected resolveFamily to be set during hot reload.");
        var E = !1, T = !1;
        if (S !== null) {
          var _ = ni(S);
          _ !== void 0 && (a.has(_) ? T = !0 : t.has(_) && (p === D ? T = !0 : E = !0));
        }
        if (Tf !== null && (Tf.has(e) || i !== null && Tf.has(i)) && (T = !0), T && (e._debugNeedsRemount = !0), T || E) {
          var N = ya(e, Qe);
          N !== null && nr(N, e, Qe, Bt);
        }
        l !== null && !T && Xb(l, t, a), c !== null && Xb(c, t, a);
      }
    }
    var ND = function(e, t) {
      {
        var a = /* @__PURE__ */ new Set(), i = new Set(t.map(function(l) {
          return l.current;
        }));
        return Zb(e.current, i, a), a;
      }
    };
    function Zb(e, t, a) {
      {
        var i = e.child, l = e.sibling, c = e.tag, p = e.type, m = null;
        switch (c) {
          case k:
          case Z:
          case D:
            m = p;
            break;
          case j:
            m = p.render;
            break;
        }
        var S = !1;
        m !== null && t.has(m) && (S = !0), S ? MD(e, a) : i !== null && Zb(i, t, a), l !== null && Zb(l, t, a);
      }
    }
    function MD(e, t) {
      {
        var a = _D(e, t);
        if (a)
          return;
        for (var i = e; ; ) {
          switch (i.tag) {
            case G:
              t.add(i.stateNode);
              return;
            case q:
              t.add(i.stateNode.containerInfo);
              return;
            case z:
              t.add(i.stateNode.containerInfo);
              return;
          }
          if (i.return === null)
            throw new Error("Expected to reach root first.");
          i = i.return;
        }
      }
    }
    function _D(e, t) {
      for (var a = e, i = !1; ; ) {
        if (a.tag === G)
          i = !0, t.add(a.stateNode);
        else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === e)
          return i;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e)
            return i;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
      return !1;
    }
    var Jb;
    {
      Jb = !1;
      try {
        var jx = Object.preventExtensions({});
      } catch {
        Jb = !0;
      }
    }
    function LD(e, t, a, i) {
      this.tag = e, this.key = a, this.elementType = null, this.type = null, this.stateNode = null, this.return = null, this.child = null, this.sibling = null, this.index = 0, this.ref = null, this.pendingProps = t, this.memoizedProps = null, this.updateQueue = null, this.memoizedState = null, this.dependencies = null, this.mode = i, this.flags = $e, this.subtreeFlags = $e, this.deletions = null, this.lanes = re, this.childLanes = re, this.alternate = null, this.actualDuration = Number.NaN, this.actualStartTime = Number.NaN, this.selfBaseDuration = Number.NaN, this.treeBaseDuration = Number.NaN, this.actualDuration = 0, this.actualStartTime = -1, this.selfBaseDuration = 0, this.treeBaseDuration = 0, this._debugSource = null, this._debugOwner = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, !Jb && typeof Object.preventExtensions == "function" && Object.preventExtensions(this);
    }
    var Ua = function(e, t, a, i) {
      return new LD(e, t, a, i);
    };
    function e0(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function zD(e) {
      return typeof e == "function" && !e0(e) && e.defaultProps === void 0;
    }
    function UD(e) {
      if (typeof e == "function")
        return e0(e) ? D : k;
      if (e != null) {
        var t = e.$$typeof;
        if (t === vl)
          return j;
        if (t === Ra)
          return ne;
      }
      return Y;
    }
    function Ts(e, t) {
      var a = e.alternate;
      a === null ? (a = Ua(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugSource = e._debugSource, a._debugOwner = e._debugOwner, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = $e, a.subtreeFlags = $e, a.deletions = null, a.actualDuration = 0, a.actualStartTime = -1), a.flags = e.flags & Cn, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue;
      var i = e.dependencies;
      switch (a.dependencies = i === null ? null : {
        lanes: i.lanes,
        firstContext: i.firstContext
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case Y:
        case k:
        case Z:
          a.type = Rf(e.type);
          break;
        case D:
          a.type = Gb(e.type);
          break;
        case j:
          a.type = Kb(e.type);
          break;
      }
      return a;
    }
    function AD(e, t) {
      e.flags &= Cn | Jt;
      var a = e.alternate;
      if (a === null)
        e.childLanes = re, e.lanes = t, e.child = null, e.subtreeFlags = $e, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0;
      else {
        e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = $e, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type;
        var i = a.dependencies;
        e.dependencies = i === null ? null : {
          lanes: i.lanes,
          firstContext: i.firstContext
        }, e.selfBaseDuration = a.selfBaseDuration, e.treeBaseDuration = a.treeBaseDuration;
      }
      return e;
    }
    function FD(e, t, a) {
      var i;
      return e === um ? (i = ct, t === !0 && (i |= At, i |= kt)) : i = Ie, Lr && (i |= wt), Ua(z, null, null, i);
    }
    function t0(e, t, a, i, l, c) {
      var p = Y, m = e;
      if (typeof e == "function")
        e0(e) ? (p = D, m = Gb(m)) : m = Rf(m);
      else if (typeof e == "string")
        p = G;
      else
        e: switch (e) {
          case fl:
            return au(a.children, l, c, t);
          case yo:
            p = ie, l |= At, (l & ct) !== Ie && (l |= kt);
            break;
          case dl:
            return PD(a, l, c, t);
          case Ms:
            return jD(a, l, c, t);
          case _s:
            return HD(a, l, c, t);
          case Af:
            return Hx(a, l, c, t);
          case mv:
          case hv:
          case yv:
          case gv:
          case jy:
          default: {
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case pl:
                  p = me;
                  break e;
                case lu:
                  p = ve;
                  break e;
                case vl:
                  p = j, m = Kb(m);
                  break e;
                case Ra:
                  p = ne;
                  break e;
                case lr:
                  p = Ee, m = null;
                  break e;
              }
            var S = "";
            {
              (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (S += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
              var E = i ? ot(i) : null;
              E && (S += `

Check the render method of \`` + E + "`.");
            }
            throw new Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) " + ("but got: " + (e == null ? e : typeof e) + "." + S));
          }
        }
      var T = Ua(p, a, t, l);
      return T.elementType = e, T.type = m, T.lanes = c, T._debugOwner = i, T;
    }
    function n0(e, t, a) {
      var i = null;
      i = e._owner;
      var l = e.type, c = e.key, p = e.props, m = t0(l, c, p, i, t, a);
      return m._debugSource = e._source, m._debugOwner = e._owner, m;
    }
    function au(e, t, a, i) {
      var l = Ua(se, e, i, t);
      return l.lanes = a, l;
    }
    function PD(e, t, a, i) {
      typeof e.id != "string" && g('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e.id);
      var l = Ua(I, e, i, t | wt);
      return l.elementType = dl, l.lanes = a, l.stateNode = {
        effectDuration: 0,
        passiveEffectDuration: 0
      }, l;
    }
    function jD(e, t, a, i) {
      var l = Ua(ee, e, i, t);
      return l.elementType = Ms, l.lanes = a, l;
    }
    function HD(e, t, a, i) {
      var l = Ua(Le, e, i, t);
      return l.elementType = _s, l.lanes = a, l;
    }
    function Hx(e, t, a, i) {
      var l = Ua(oe, e, i, t);
      l.elementType = Af, l.lanes = a;
      var c = {
        isHidden: !1
      };
      return l.stateNode = c, l;
    }
    function r0(e, t, a) {
      var i = Ua(J, e, null, t);
      return i.lanes = a, i;
    }
    function VD() {
      var e = Ua(G, null, null, Ie);
      return e.elementType = "DELETED", e;
    }
    function BD(e) {
      var t = Ua(Ue, null, null, Ie);
      return t.stateNode = e, t;
    }
    function a0(e, t, a) {
      var i = e.children !== null ? e.children : [], l = Ua(q, i, e.key, t);
      return l.lanes = a, l.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        // Used by persistent updates
        implementation: e.implementation
      }, l;
    }
    function Vx(e, t) {
      return e === null && (e = Ua(Y, null, null, Ie)), e.tag = t.tag, e.key = t.key, e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.return = t.return, e.child = t.child, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.pendingProps = t.pendingProps, e.memoizedProps = t.memoizedProps, e.updateQueue = t.updateQueue, e.memoizedState = t.memoizedState, e.dependencies = t.dependencies, e.mode = t.mode, e.flags = t.flags, e.subtreeFlags = t.subtreeFlags, e.deletions = t.deletions, e.lanes = t.lanes, e.childLanes = t.childLanes, e.alternate = t.alternate, e.actualDuration = t.actualDuration, e.actualStartTime = t.actualStartTime, e.selfBaseDuration = t.selfBaseDuration, e.treeBaseDuration = t.treeBaseDuration, e._debugSource = t._debugSource, e._debugOwner = t._debugOwner, e._debugNeedsRemount = t._debugNeedsRemount, e._debugHookTypes = t._debugHookTypes, e;
    }
    function $D(e, t, a, i, l) {
      this.tag = t, this.containerInfo = e, this.pendingChildren = null, this.current = null, this.pingCache = null, this.finishedWork = null, this.timeoutHandle = jg, this.context = null, this.pendingContext = null, this.callbackNode = null, this.callbackPriority = xt, this.eventTimes = Iu(re), this.expirationTimes = Iu(Bt), this.pendingLanes = re, this.suspendedLanes = re, this.pingedLanes = re, this.expiredLanes = re, this.mutableReadLanes = re, this.finishedLanes = re, this.entangledLanes = re, this.entanglements = Iu(re), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null, this.effectDuration = 0, this.passiveEffectDuration = 0;
      {
        this.memoizedUpdaters = /* @__PURE__ */ new Set();
        for (var c = this.pendingUpdatersLaneMap = [], p = 0; p < Po; p++)
          c.push(/* @__PURE__ */ new Set());
      }
      switch (t) {
        case um:
          this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
          break;
        case Wl:
          this._debugRootType = a ? "hydrate()" : "render()";
          break;
      }
    }
    function Bx(e, t, a, i, l, c, p, m, S, E) {
      var T = new $D(e, t, a, m, S), _ = FD(t, c);
      T.current = _, _.stateNode = T;
      {
        var N = {
          element: i,
          isDehydrated: a,
          cache: null,
          // not enabled yet
          transitions: null,
          pendingSuspenseBoundaries: null
        };
        _.memoizedState = N;
      }
      return yS(_), T;
    }
    var i0 = "18.3.1";
    function ID(e, t, a) {
      var i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
      return Bn(i), {
        // This tag allow us to uniquely identify this as a React Portal
        $$typeof: Ta,
        key: i == null ? null : "" + i,
        children: e,
        containerInfo: t,
        implementation: a
      };
    }
    var o0, l0;
    o0 = !1, l0 = {};
    function $x(e) {
      if (!e)
        return za;
      var t = kl(e), a = ww(t);
      if (t.tag === D) {
        var i = t.type;
        if (ao(i))
          return mE(t, i, a);
      }
      return a;
    }
    function WD(e, t) {
      {
        var a = kl(e);
        if (a === void 0) {
          if (typeof e.render == "function")
            throw new Error("Unable to find node on an unmounted component.");
          var i = Object.keys(e).join(",");
          throw new Error("Argument appears to not be a ReactComponent. Keys: " + i);
        }
        var l = Mr(a);
        if (l === null)
          return null;
        if (l.mode & At) {
          var c = ot(a) || "Component";
          if (!l0[c]) {
            l0[c] = !0;
            var p = pr;
            try {
              Yt(l), a.mode & At ? g("%s is deprecated in StrictMode. %s was passed an instance of %s which is inside StrictMode. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, c) : g("%s is deprecated in StrictMode. %s was passed an instance of %s which renders StrictMode children. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, c);
            } finally {
              p ? Yt(p) : un();
            }
          }
        }
        return l.stateNode;
      }
    }
    function Ix(e, t, a, i, l, c, p, m) {
      var S = !1, E = null;
      return Bx(e, t, S, E, a, i, l, c, p);
    }
    function Wx(e, t, a, i, l, c, p, m, S, E) {
      var T = !0, _ = Bx(a, i, T, e, l, c, p, m, S);
      _.context = $x(null);
      var N = _.current, V = Jr(), $ = nu(N), K = rl(V, $);
      return K.callback = t ?? null, Ql(N, K, $), ZO(_, $, V), _;
    }
    function Xp(e, t, a, i) {
      bd(t, e);
      var l = t.current, c = Jr(), p = nu(l);
      tn(p);
      var m = $x(a);
      t.context === null ? t.context = m : t.pendingContext = m, zi && pr !== null && !o0 && (o0 = !0, g(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, ot(pr) || "Unknown"));
      var S = rl(c, p);
      S.payload = {
        element: e
      }, i = i === void 0 ? null : i, i !== null && (typeof i != "function" && g("render(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", i), S.callback = i);
      var E = Ql(l, S, p);
      return E !== null && (nr(E, l, p, c), xm(E, l, p)), p;
    }
    function dy(e) {
      var t = e.current;
      if (!t.child)
        return null;
      switch (t.child.tag) {
        case G:
          return t.child.stateNode;
        default:
          return t.child.stateNode;
      }
    }
    function YD(e) {
      switch (e.tag) {
        case z: {
          var t = e.stateNode;
          if (Ac(t)) {
            var a = uh(t);
            nD(t, a);
          }
          break;
        }
        case ee: {
          ll(function() {
            var l = ya(e, Qe);
            if (l !== null) {
              var c = Jr();
              nr(l, e, Qe, c);
            }
          });
          var i = Qe;
          u0(e, i);
          break;
        }
      }
    }
    function Yx(e, t) {
      var a = e.memoizedState;
      a !== null && a.dehydrated !== null && (a.retryLane = ph(a.retryLane, t));
    }
    function u0(e, t) {
      Yx(e, t);
      var a = e.alternate;
      a && Yx(a, t);
    }
    function qD(e) {
      if (e.tag === ee) {
        var t = Pu, a = ya(e, t);
        if (a !== null) {
          var i = Jr();
          nr(a, e, t, i);
        }
        u0(e, t);
      }
    }
    function QD(e) {
      if (e.tag === ee) {
        var t = nu(e), a = ya(e, t);
        if (a !== null) {
          var i = Jr();
          nr(a, e, t, i);
        }
        u0(e, t);
      }
    }
    function qx(e) {
      var t = Gt(e);
      return t === null ? null : t.stateNode;
    }
    var Qx = function(e) {
      return null;
    };
    function GD(e) {
      return Qx(e);
    }
    var Gx = function(e) {
      return !1;
    };
    function KD(e) {
      return Gx(e);
    }
    var Kx = null, Xx = null, Zx = null, Jx = null, eT = null, tT = null, nT = null, rT = null, aT = null;
    {
      var iT = function(e, t, a) {
        var i = t[a], l = In(e) ? e.slice() : ht({}, e);
        return a + 1 === t.length ? (In(l) ? l.splice(i, 1) : delete l[i], l) : (l[i] = iT(e[i], t, a + 1), l);
      }, oT = function(e, t) {
        return iT(e, t, 0);
      }, lT = function(e, t, a, i) {
        var l = t[i], c = In(e) ? e.slice() : ht({}, e);
        if (i + 1 === t.length) {
          var p = a[i];
          c[p] = c[l], In(c) ? c.splice(l, 1) : delete c[l];
        } else
          c[l] = lT(
            // $FlowFixMe number or string is fine here
            e[l],
            t,
            a,
            i + 1
          );
        return c;
      }, uT = function(e, t, a) {
        if (t.length !== a.length) {
          x("copyWithRename() expects paths of the same length");
          return;
        } else
          for (var i = 0; i < a.length - 1; i++)
            if (t[i] !== a[i]) {
              x("copyWithRename() expects paths to be the same except for the deepest key");
              return;
            }
        return lT(e, t, a, 0);
      }, sT = function(e, t, a, i) {
        if (a >= t.length)
          return i;
        var l = t[a], c = In(e) ? e.slice() : ht({}, e);
        return c[l] = sT(e[l], t, a + 1, i), c;
      }, cT = function(e, t, a) {
        return sT(e, t, 0, a);
      }, s0 = function(e, t) {
        for (var a = e.memoizedState; a !== null && t > 0; )
          a = a.next, t--;
        return a;
      };
      Kx = function(e, t, a, i) {
        var l = s0(e, t);
        if (l !== null) {
          var c = cT(l.memoizedState, a, i);
          l.memoizedState = c, l.baseState = c, e.memoizedProps = ht({}, e.memoizedProps);
          var p = ya(e, Qe);
          p !== null && nr(p, e, Qe, Bt);
        }
      }, Xx = function(e, t, a) {
        var i = s0(e, t);
        if (i !== null) {
          var l = oT(i.memoizedState, a);
          i.memoizedState = l, i.baseState = l, e.memoizedProps = ht({}, e.memoizedProps);
          var c = ya(e, Qe);
          c !== null && nr(c, e, Qe, Bt);
        }
      }, Zx = function(e, t, a, i) {
        var l = s0(e, t);
        if (l !== null) {
          var c = uT(l.memoizedState, a, i);
          l.memoizedState = c, l.baseState = c, e.memoizedProps = ht({}, e.memoizedProps);
          var p = ya(e, Qe);
          p !== null && nr(p, e, Qe, Bt);
        }
      }, Jx = function(e, t, a) {
        e.pendingProps = cT(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = ya(e, Qe);
        i !== null && nr(i, e, Qe, Bt);
      }, eT = function(e, t) {
        e.pendingProps = oT(e.memoizedProps, t), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var a = ya(e, Qe);
        a !== null && nr(a, e, Qe, Bt);
      }, tT = function(e, t, a) {
        e.pendingProps = uT(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = ya(e, Qe);
        i !== null && nr(i, e, Qe, Bt);
      }, nT = function(e) {
        var t = ya(e, Qe);
        t !== null && nr(t, e, Qe, Bt);
      }, rT = function(e) {
        Qx = e;
      }, aT = function(e) {
        Gx = e;
      };
    }
    function XD(e) {
      var t = Mr(e);
      return t === null ? null : t.stateNode;
    }
    function ZD(e) {
      return null;
    }
    function JD() {
      return pr;
    }
    function eN(e) {
      var t = e.findFiberByHostInstance, a = y.ReactCurrentDispatcher;
      return Nl({
        bundleType: e.bundleType,
        version: e.version,
        rendererPackageName: e.rendererPackageName,
        rendererConfig: e.rendererConfig,
        overrideHookState: Kx,
        overrideHookStateDeletePath: Xx,
        overrideHookStateRenamePath: Zx,
        overrideProps: Jx,
        overridePropsDeletePath: eT,
        overridePropsRenamePath: tT,
        setErrorHandler: rT,
        setSuspenseHandler: aT,
        scheduleUpdate: nT,
        currentDispatcherRef: a,
        findHostInstanceByFiber: XD,
        findFiberByHostInstance: t || ZD,
        // React Refresh
        findHostInstancesForRefresh: ND,
        scheduleRefresh: OD,
        scheduleRoot: DD,
        setRefreshHandler: kD,
        // Enables DevTools to append owner stacks to error messages in DEV mode.
        getCurrentFiber: JD,
        // Enables DevTools to detect reconciler version rather than renderer version
        // which may not match for third party renderers.
        reconcilerVersion: i0
      });
    }
    var fT = typeof reportError == "function" ? (
      // In modern browsers, reportError will dispatch an error event,
      // emulating an uncaught JavaScript error.
      reportError
    ) : function(e) {
      console.error(e);
    };
    function c0(e) {
      this._internalRoot = e;
    }
    py.prototype.render = c0.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null)
        throw new Error("Cannot update an unmounted root.");
      {
        typeof arguments[1] == "function" ? g("render(...): does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : vy(arguments[1]) ? g("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : typeof arguments[1] < "u" && g("You passed a second argument to root.render(...) but it only accepts one argument.");
        var a = t.containerInfo;
        if (a.nodeType !== bn) {
          var i = qx(t.current);
          i && i.parentNode !== a && g("render(...): It looks like the React-rendered content of the root container was removed without using React. This is not supported and will cause errors. Instead, call root.unmount() to empty a root's container.");
        }
      }
      Xp(e, t, null, null);
    }, py.prototype.unmount = c0.prototype.unmount = function() {
      typeof arguments[0] == "function" && g("unmount(...): does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        xx() && g("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), ll(function() {
          Xp(null, e, null, null);
        }), fE(t);
      }
    };
    function tN(e, t) {
      if (!vy(e))
        throw new Error("createRoot(...): Target container is not a DOM element.");
      dT(e);
      var a = !1, i = !1, l = "", c = fT;
      t != null && (t.hydrate ? x("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t !== null && t.$$typeof === Li && g(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onRecoverableError !== void 0 && (c = t.onRecoverableError), t.transitionCallbacks !== void 0 && t.transitionCallbacks);
      var p = Ix(e, um, null, a, i, l, c);
      tm(p.current, e);
      var m = e.nodeType === bn ? e.parentNode : e;
      return rp(m), new c0(p);
    }
    function py(e) {
      this._internalRoot = e;
    }
    function nN(e) {
      e && xh(e);
    }
    py.prototype.unstable_scheduleHydration = nN;
    function rN(e, t, a) {
      if (!vy(e))
        throw new Error("hydrateRoot(...): Target container is not a DOM element.");
      dT(e), t === void 0 && g("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
      var i = a ?? null, l = a != null && a.hydratedSources || null, c = !1, p = !1, m = "", S = fT;
      a != null && (a.unstable_strictMode === !0 && (c = !0), a.identifierPrefix !== void 0 && (m = a.identifierPrefix), a.onRecoverableError !== void 0 && (S = a.onRecoverableError));
      var E = Wx(t, null, e, um, i, c, p, m, S);
      if (tm(E.current, e), rp(e), l)
        for (var T = 0; T < l.length; T++) {
          var _ = l[T];
          lk(E, _);
        }
      return new py(E);
    }
    function vy(e) {
      return !!(e && (e.nodeType === Or || e.nodeType === si || e.nodeType === id));
    }
    function Zp(e) {
      return !!(e && (e.nodeType === Or || e.nodeType === si || e.nodeType === id || e.nodeType === bn && e.nodeValue === " react-mount-point-unstable "));
    }
    function dT(e) {
      e.nodeType === Or && e.tagName && e.tagName.toUpperCase() === "BODY" && g("createRoot(): Creating roots directly with document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try using a container element created for your app."), vp(e) && (e._reactRootContainer ? g("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : g("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
    }
    var aN = y.ReactCurrentOwner, pT;
    pT = function(e) {
      if (e._reactRootContainer && e.nodeType !== bn) {
        var t = qx(e._reactRootContainer.current);
        t && t.parentNode !== e && g("render(...): It looks like the React-rendered content of this container was removed without using React. This is not supported and will cause errors. Instead, call ReactDOM.unmountComponentAtNode to empty a container.");
      }
      var a = !!e._reactRootContainer, i = f0(e), l = !!(i && $l(i));
      l && !a && g("render(...): Replacing React-rendered children with a new root component. If you intended to update the children of this node, you should instead have the existing children update their state and render the new components instead of calling ReactDOM.render."), e.nodeType === Or && e.tagName && e.tagName.toUpperCase() === "BODY" && g("render(): Rendering components directly into document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try rendering into a container element created for your app.");
    };
    function f0(e) {
      return e ? e.nodeType === si ? e.documentElement : e.firstChild : null;
    }
    function vT() {
    }
    function iN(e, t, a, i, l) {
      if (l) {
        if (typeof i == "function") {
          var c = i;
          i = function() {
            var N = dy(p);
            c.call(N);
          };
        }
        var p = Wx(
          t,
          i,
          e,
          Wl,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          vT
        );
        e._reactRootContainer = p, tm(p.current, e);
        var m = e.nodeType === bn ? e.parentNode : e;
        return rp(m), ll(), p;
      } else {
        for (var S; S = e.lastChild; )
          e.removeChild(S);
        if (typeof i == "function") {
          var E = i;
          i = function() {
            var N = dy(T);
            E.call(N);
          };
        }
        var T = Ix(
          e,
          Wl,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          vT
        );
        e._reactRootContainer = T, tm(T.current, e);
        var _ = e.nodeType === bn ? e.parentNode : e;
        return rp(_), ll(function() {
          Xp(t, T, a, i);
        }), T;
      }
    }
    function oN(e, t) {
      e !== null && typeof e != "function" && g("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e);
    }
    function hy(e, t, a, i, l) {
      pT(a), oN(l === void 0 ? null : l, "render");
      var c = a._reactRootContainer, p;
      if (!c)
        p = iN(a, t, e, l, i);
      else {
        if (p = c, typeof l == "function") {
          var m = l;
          l = function() {
            var S = dy(p);
            m.call(S);
          };
        }
        Xp(t, p, e, l);
      }
      return dy(p);
    }
    var hT = !1;
    function lN(e) {
      {
        hT || (hT = !0, g("findDOMNode is deprecated and will be removed in the next major release. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node"));
        var t = aN.current;
        if (t !== null && t.stateNode !== null) {
          var a = t.stateNode._warnedAboutRefsInRender;
          a || g("%s is accessing findDOMNode inside its render(). render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", Ut(t.type) || "A component"), t.stateNode._warnedAboutRefsInRender = !0;
        }
      }
      return e == null ? null : e.nodeType === Or ? e : WD(e, "findDOMNode");
    }
    function uN(e, t, a) {
      if (g("ReactDOM.hydrate is no longer supported in React 18. Use hydrateRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Zp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = vp(t) && t._reactRootContainer === void 0;
        i && g("You are calling ReactDOM.hydrate() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call hydrateRoot(container, element)?");
      }
      return hy(null, e, t, !0, a);
    }
    function sN(e, t, a) {
      if (g("ReactDOM.render is no longer supported in React 18. Use createRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Zp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = vp(t) && t._reactRootContainer === void 0;
        i && g("You are calling ReactDOM.render() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.render(element)?");
      }
      return hy(null, e, t, !1, a);
    }
    function cN(e, t, a, i) {
      if (g("ReactDOM.unstable_renderSubtreeIntoContainer() is no longer supported in React 18. Consider using a portal instead. Until you switch to the createRoot API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Zp(a))
        throw new Error("Target container is not a DOM element.");
      if (e == null || !ug(e))
        throw new Error("parentComponent must be a valid React Component");
      return hy(e, t, a, !1, i);
    }
    var mT = !1;
    function fN(e) {
      if (mT || (mT = !0, g("unmountComponentAtNode is deprecated and will be removed in the next major release. Switch to the createRoot API. Learn more: https://reactjs.org/link/switch-to-createroot")), !Zp(e))
        throw new Error("unmountComponentAtNode(...): Target container is not a DOM element.");
      {
        var t = vp(e) && e._reactRootContainer === void 0;
        t && g("You are calling ReactDOM.unmountComponentAtNode() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.unmount()?");
      }
      if (e._reactRootContainer) {
        {
          var a = f0(e), i = a && !$l(a);
          i && g("unmountComponentAtNode(): The node you're attempting to unmount was rendered by another copy of React.");
        }
        return ll(function() {
          hy(null, null, e, !1, function() {
            e._reactRootContainer = null, fE(e);
          });
        }), !0;
      } else {
        {
          var l = f0(e), c = !!(l && $l(l)), p = e.nodeType === Or && Zp(e.parentNode) && !!e.parentNode._reactRootContainer;
          c && g("unmountComponentAtNode(): The node you're attempting to unmount was rendered by React and is not a top-level container. %s", p ? "You may have accidentally passed in a React root node instead of its container." : "Instead, have the parent component update its state and rerender in order to remove this component.");
        }
        return !1;
      }
    }
    cr(YD), zl(qD), Sh(QD), Gu(va), Hd(mh), (typeof Map != "function" || // $FlowIssue Flow incorrectly thinks Map has no prototype
    Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || // $FlowIssue Flow incorrectly thinks Set has no prototype
    Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") && g("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), Js(p1), lg(Bb, rD, ll);
    function dN(e, t) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
      if (!vy(t))
        throw new Error("Target container is not a DOM element.");
      return ID(e, t, null, a);
    }
    function pN(e, t, a, i) {
      return cN(e, t, a, i);
    }
    var d0 = {
      usingClientEntryPoint: !1,
      // Keep in sync with ReactTestUtils.js.
      // This is an array for better minification.
      Events: [$l, tf, nm, xl, ec, Bb]
    };
    function vN(e, t) {
      return d0.usingClientEntryPoint || g('You are importing createRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), tN(e, t);
    }
    function hN(e, t, a) {
      return d0.usingClientEntryPoint || g('You are importing hydrateRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), rN(e, t, a);
    }
    function mN(e) {
      return xx() && g("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."), ll(e);
    }
    var yN = eN({
      findFiberByHostInstance: ss,
      bundleType: 1,
      version: i0,
      rendererPackageName: "react-dom"
    });
    if (!yN && Ze && window.top === window.self && (navigator.userAgent.indexOf("Chrome") > -1 && navigator.userAgent.indexOf("Edge") === -1 || navigator.userAgent.indexOf("Firefox") > -1)) {
      var yT = window.location.protocol;
      /^(https?|file):$/.test(yT) && console.info("%cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools" + (yT === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://reactjs.org/link/react-devtools-faq` : ""), "font-weight:bold");
    }
    Ca.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = d0, Ca.createPortal = dN, Ca.createRoot = vN, Ca.findDOMNode = lN, Ca.flushSync = mN, Ca.hydrate = uN, Ca.hydrateRoot = hN, Ca.render = sN, Ca.unmountComponentAtNode = fN, Ca.unstable_batchedUpdates = Bb, Ca.unstable_renderSubtreeIntoContainer = pN, Ca.version = i0, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  }()), Ca;
}
function uR() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
    if (process.env.NODE_ENV !== "production")
      throw new Error("^_^");
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uR);
    } catch (f) {
      console.error(f);
    }
  }
}
process.env.NODE_ENV === "production" ? (uR(), k0.exports = SM()) : k0.exports = bM();
var sR = k0.exports;
const Sy = /* @__PURE__ */ NN(sR), MT = {
  disabled: !1
};
var EM = process.env.NODE_ENV !== "production" ? s.oneOfType([s.number, s.shape({
  enter: s.number,
  exit: s.number,
  appear: s.number
}).isRequired]) : null;
process.env.NODE_ENV !== "production" && s.oneOfType([s.string, s.shape({
  enter: s.string,
  exit: s.string,
  active: s.string
}), s.shape({
  enter: s.string,
  enterDone: s.string,
  enterActive: s.string,
  exit: s.string,
  exitDone: s.string,
  exitActive: s.string
})]);
var CM = function(v) {
  return v.scrollTop;
}, rv = "unmounted", ws = "exited", ks = "entering", Of = "entered", O0 = "exiting", ho = /* @__PURE__ */ function(f) {
  MN(v, f);
  function v(C, R) {
    var x;
    x = f.call(this, C, R) || this;
    var g = R, L = g && !g.isMounting ? C.enter : C.appear, k;
    return x.appearStatus = null, C.in ? L ? (k = ws, x.appearStatus = ks) : k = Of : C.unmountOnExit || C.mountOnEnter ? k = rv : k = ws, x.state = {
      status: k
    }, x.nextCallback = null, x;
  }
  v.getDerivedStateFromProps = function(R, x) {
    var g = R.in;
    return g && x.status === rv ? {
      status: ws
    } : null;
  };
  var y = v.prototype;
  return y.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, y.componentDidUpdate = function(R) {
    var x = null;
    if (R !== this.props) {
      var g = this.state.status;
      this.props.in ? g !== ks && g !== Of && (x = ks) : (g === ks || g === Of) && (x = O0);
    }
    this.updateStatus(!1, x);
  }, y.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, y.getTimeouts = function() {
    var R = this.props.timeout, x, g, L;
    return x = g = L = R, R != null && typeof R != "number" && (x = R.exit, g = R.enter, L = R.appear !== void 0 ? R.appear : g), {
      exit: x,
      enter: g,
      appear: L
    };
  }, y.updateStatus = function(R, x) {
    if (R === void 0 && (R = !1), x !== null)
      if (this.cancelNextCallback(), x === ks) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var g = this.props.nodeRef ? this.props.nodeRef.current : Sy.findDOMNode(this);
          g && CM(g);
        }
        this.performEnter(R);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === ws && this.setState({
      status: rv
    });
  }, y.performEnter = function(R) {
    var x = this, g = this.props.enter, L = this.context ? this.context.isMounting : R, k = this.props.nodeRef ? [L] : [Sy.findDOMNode(this), L], D = k[0], Y = k[1], z = this.getTimeouts(), q = L ? z.appear : z.enter;
    if (!R && !g || MT.disabled) {
      this.safeSetState({
        status: Of
      }, function() {
        x.props.onEntered(D);
      });
      return;
    }
    this.props.onEnter(D, Y), this.safeSetState({
      status: ks
    }, function() {
      x.props.onEntering(D, Y), x.onTransitionEnd(q, function() {
        x.safeSetState({
          status: Of
        }, function() {
          x.props.onEntered(D, Y);
        });
      });
    });
  }, y.performExit = function() {
    var R = this, x = this.props.exit, g = this.getTimeouts(), L = this.props.nodeRef ? void 0 : Sy.findDOMNode(this);
    if (!x || MT.disabled) {
      this.safeSetState({
        status: ws
      }, function() {
        R.props.onExited(L);
      });
      return;
    }
    this.props.onExit(L), this.safeSetState({
      status: O0
    }, function() {
      R.props.onExiting(L), R.onTransitionEnd(g.exit, function() {
        R.safeSetState({
          status: ws
        }, function() {
          R.props.onExited(L);
        });
      });
    });
  }, y.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, y.safeSetState = function(R, x) {
    x = this.setNextCallback(x), this.setState(R, x);
  }, y.setNextCallback = function(R) {
    var x = this, g = !0;
    return this.nextCallback = function(L) {
      g && (g = !1, x.nextCallback = null, R(L));
    }, this.nextCallback.cancel = function() {
      g = !1;
    }, this.nextCallback;
  }, y.onTransitionEnd = function(R, x) {
    this.setNextCallback(x);
    var g = this.props.nodeRef ? this.props.nodeRef.current : Sy.findDOMNode(this), L = R == null && !this.props.addEndListener;
    if (!g || L) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var k = this.props.nodeRef ? [this.nextCallback] : [g, this.nextCallback], D = k[0], Y = k[1];
      this.props.addEndListener(D, Y);
    }
    R != null && setTimeout(this.nextCallback, R);
  }, y.render = function() {
    var R = this.state.status;
    if (R === rv)
      return null;
    var x = this.props, g = x.children;
    x.in, x.mountOnEnter, x.unmountOnExit, x.appear, x.enter, x.exit, x.timeout, x.addEndListener, x.onEnter, x.onEntering, x.onEntered, x.onExit, x.onExiting, x.onExited, x.nodeRef;
    var L = Et(x, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ my.createElement(QT.Provider, {
        value: null
      }, typeof g == "function" ? g(R, L) : my.cloneElement(my.Children.only(g), L))
    );
  }, v;
}(my.Component);
ho.contextType = QT;
ho.propTypes = process.env.NODE_ENV !== "production" ? {
  /**
   * A React reference to DOM element that need to transition:
   * https://stackoverflow.com/a/51127130/4671932
   *
   *   - When `nodeRef` prop is used, `node` is not passed to callback functions
   *      (e.g. `onEnter`) because user already has direct access to the node.
   *   - When changing `key` prop of `Transition` in a `TransitionGroup` a new
   *     `nodeRef` need to be provided to `Transition` with changed `key` prop
   *     (see
   *     [test/CSSTransition-test.js](https://github.com/reactjs/react-transition-group/blob/13435f897b3ab71f6e19d724f145596f5910581c/test/CSSTransition-test.js#L362-L437)).
   */
  nodeRef: s.shape({
    current: typeof Element > "u" ? s.any : function(f, v, y, C, R, x) {
      var g = f[v];
      return s.instanceOf(g && "ownerDocument" in g ? g.ownerDocument.defaultView.Element : Element)(f, v, y, C, R, x);
    }
  }),
  /**
   * A `function` child can be used instead of a React element. This function is
   * called with the current transition status (`'entering'`, `'entered'`,
   * `'exiting'`, `'exited'`), which can be used to apply context
   * specific props to a component.
   *
   * ```jsx
   * <Transition in={this.state.in} timeout={150}>
   *   {state => (
   *     <MyComponent className={`fade fade-${state}`} />
   *   )}
   * </Transition>
   * ```
   */
  children: s.oneOfType([s.func.isRequired, s.element.isRequired]).isRequired,
  /**
   * Show the component; triggers the enter or exit states
   */
  in: s.bool,
  /**
   * By default the child component is mounted immediately along with
   * the parent `Transition` component. If you want to "lazy mount" the component on the
   * first `in={true}` you can set `mountOnEnter`. After the first enter transition the component will stay
   * mounted, even on "exited", unless you also specify `unmountOnExit`.
   */
  mountOnEnter: s.bool,
  /**
   * By default the child component stays mounted after it reaches the `'exited'` state.
   * Set `unmountOnExit` if you'd prefer to unmount the component after it finishes exiting.
   */
  unmountOnExit: s.bool,
  /**
   * By default the child component does not perform the enter transition when
   * it first mounts, regardless of the value of `in`. If you want this
   * behavior, set both `appear` and `in` to `true`.
   *
   * > **Note**: there are no special appear states like `appearing`/`appeared`, this prop
   * > only adds an additional enter transition. However, in the
   * > `<CSSTransition>` component that first enter transition does result in
   * > additional `.appear-*` classes, that way you can choose to style it
   * > differently.
   */
  appear: s.bool,
  /**
   * Enable or disable enter transitions.
   */
  enter: s.bool,
  /**
   * Enable or disable exit transitions.
   */
  exit: s.bool,
  /**
   * The duration of the transition, in milliseconds.
   * Required unless `addEndListener` is provided.
   *
   * You may specify a single timeout for all transitions:
   *
   * ```jsx
   * timeout={500}
   * ```
   *
   * or individually:
   *
   * ```jsx
   * timeout={{
   *  appear: 500,
   *  enter: 300,
   *  exit: 500,
   * }}
   * ```
   *
   * - `appear` defaults to the value of `enter`
   * - `enter` defaults to `0`
   * - `exit` defaults to `0`
   *
   * @type {number | { enter?: number, exit?: number, appear?: number }}
   */
  timeout: function(v) {
    var y = EM;
    v.addEndListener || (y = y.isRequired);
    for (var C = arguments.length, R = new Array(C > 1 ? C - 1 : 0), x = 1; x < C; x++)
      R[x - 1] = arguments[x];
    return y.apply(void 0, [v].concat(R));
  },
  /**
   * Add a custom transition end trigger. Called with the transitioning
   * DOM node and a `done` callback. Allows for more fine grained transition end
   * logic. Timeouts are still used as a fallback if provided.
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * ```jsx
   * addEndListener={(node, done) => {
   *   // use the css transitionend event to mark the finish of a transition
   *   node.addEventListener('transitionend', done, false);
   * }}
   * ```
   */
  addEndListener: s.func,
  /**
   * Callback fired before the "entering" status is applied. An extra parameter
   * `isAppearing` is supplied to indicate if the enter stage is occurring on the initial mount
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * @type Function(node: HtmlElement, isAppearing: bool) -> void
   */
  onEnter: s.func,
  /**
   * Callback fired after the "entering" status is applied. An extra parameter
   * `isAppearing` is supplied to indicate if the enter stage is occurring on the initial mount
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * @type Function(node: HtmlElement, isAppearing: bool)
   */
  onEntering: s.func,
  /**
   * Callback fired after the "entered" status is applied. An extra parameter
   * `isAppearing` is supplied to indicate if the enter stage is occurring on the initial mount
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * @type Function(node: HtmlElement, isAppearing: bool) -> void
   */
  onEntered: s.func,
  /**
   * Callback fired before the "exiting" status is applied.
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * @type Function(node: HtmlElement) -> void
   */
  onExit: s.func,
  /**
   * Callback fired after the "exiting" status is applied.
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed.
   *
   * @type Function(node: HtmlElement) -> void
   */
  onExiting: s.func,
  /**
   * Callback fired after the "exited" status is applied.
   *
   * **Note**: when `nodeRef` prop is passed, `node` is not passed
   *
   * @type Function(node: HtmlElement) -> void
   */
  onExited: s.func
} : {};
function kf() {
}
ho.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: kf,
  onEntering: kf,
  onEntered: kf,
  onExit: kf,
  onExiting: kf,
  onExited: kf
};
ho.UNMOUNTED = rv;
ho.EXITED = ws;
ho.ENTERING = ks;
ho.ENTERED = Of;
ho.EXITING = O0;
const cR = (f) => f.scrollTop;
function Ty(f, v) {
  var y, C;
  const {
    timeout: R,
    easing: x,
    style: g = {}
  } = f;
  return {
    duration: (y = g.transitionDuration) != null ? y : typeof R == "number" ? R : R[v.mode] || 0,
    easing: (C = g.transitionTimingFunction) != null ? C : typeof x == "object" ? x[v.mode] : x,
    delay: g.transitionDelay
  };
}
function xM(f) {
  return Un("MuiPaper", f);
}
Vn("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const TM = ["className", "component", "elevation", "square", "variant"], RM = (f) => {
  const {
    square: v,
    elevation: y,
    variant: C,
    classes: R
  } = f, x = {
    root: ["root", C, !v && "rounded", C === "elevation" && `elevation${y}`]
  };
  return zn(x, xM, R);
}, wM = ut("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, v[y.variant], !y.square && v.rounded, y.variant === "elevation" && v[`elevation${y.elevation}`]];
  }
})(({
  theme: f,
  ownerState: v
}) => {
  var y;
  return P({
    backgroundColor: (f.vars || f).palette.background.paper,
    color: (f.vars || f).palette.text.primary,
    transition: f.transitions.create("box-shadow")
  }, !v.square && {
    borderRadius: f.shape.borderRadius
  }, v.variant === "outlined" && {
    border: `1px solid ${(f.vars || f).palette.divider}`
  }, v.variant === "elevation" && P({
    boxShadow: (f.vars || f).shadows[v.elevation]
  }, !f.vars && f.palette.mode === "dark" && {
    backgroundImage: `linear-gradient(${sv("#fff", RT(v.elevation))}, ${sv("#fff", RT(v.elevation))})`
  }, f.vars && {
    backgroundImage: (y = f.vars.overlays) == null ? void 0 : y[v.elevation]
  }));
}), fR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiPaper"
  }), {
    className: R,
    component: x = "div",
    elevation: g = 1,
    square: L = !1,
    variant: k = "elevation"
  } = C, D = Et(C, TM), Y = P({}, C, {
    component: x,
    elevation: g,
    square: L,
    variant: k
  }), z = RM(Y);
  return process.env.NODE_ENV !== "production" && _0().shadows[g] === void 0 && console.error([`MUI: The elevation provided <Paper elevation={${g}}> is not available in the theme.`, `Please make sure that \`theme.shadows[${g}]\` is defined.`].join(`
`)), /* @__PURE__ */ he.jsx(wM, P({
    as: x,
    ownerState: Y,
    className: rn(z.root, R),
    ref: y
  }, D));
});
process.env.NODE_ENV !== "production" && (fR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * Shadow depth, corresponds to `dp` in the spec.
   * It accepts values between 0 and 24 inclusive.
   * @default 1
   */
  elevation: Oy(iR, (f) => {
    const {
      elevation: v,
      variant: y
    } = f;
    return v > 0 && y === "outlined" ? new Error(`MUI: Combining \`elevation={${v}}\` with \`variant="${y}"\` has no effect. Either use \`elevation={0}\` or use a different \`variant\`.`) : null;
  }),
  /**
   * If `true`, rounded corners are disabled.
   * @default false
   */
  square: s.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The variant to use.
   * @default 'elevation'
   */
  variant: s.oneOfType([s.oneOf(["elevation", "outlined"]), s.string])
});
function kM(f) {
  return typeof f == "function" ? f() : f;
}
const Ry = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    children: C,
    container: R,
    disablePortal: x = !1
  } = v, [g, L] = Q.useState(null), k = ai(/* @__PURE__ */ Q.isValidElement(C) ? dv(C) : null, y);
  if (Df(() => {
    x || L(kM(R) || document.body);
  }, [R, x]), Df(() => {
    if (g && !x)
      return bT(y, g), () => {
        bT(y, null);
      };
  }, [y, g, x]), x) {
    if (/* @__PURE__ */ Q.isValidElement(C)) {
      const D = {
        ref: k
      };
      return /* @__PURE__ */ Q.cloneElement(C, D);
    }
    return /* @__PURE__ */ he.jsx(Q.Fragment, {
      children: C
    });
  }
  return /* @__PURE__ */ he.jsx(Q.Fragment, {
    children: g && /* @__PURE__ */ sR.createPortal(C, g)
  });
});
process.env.NODE_ENV !== "production" && (Ry.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The children to render into the `container`.
   */
  children: s.node,
  /**
   * An HTML element or function that returns one.
   * The `container` will have the portal children appended to it.
   *
   * You can also provide a callback, which is called in a React layout effect.
   * This lets you set the container from a ref, and also makes server-side rendering possible.
   *
   * By default, it uses the body of the top-level document object,
   * so it's simply `document.body` most of the time.
   */
  container: s.oneOfType([cv, s.func]),
  /**
   * The `children` will be under the DOM hierarchy of the parent component.
   * @default false
   */
  disablePortal: s.bool
});
process.env.NODE_ENV !== "production" && (Ry.propTypes = tR(Ry.propTypes));
const OM = ["onChange", "maxRows", "minRows", "style", "value"];
function by(f) {
  return parseInt(f, 10) || 0;
}
const DM = {
  shadow: {
    // Visibility needed to hide the extra text area on iPads
    visibility: "hidden",
    // Remove from the content flow
    position: "absolute",
    // Ignore the scrollbar width
    overflow: "hidden",
    height: 0,
    top: 0,
    left: 0,
    // Create a new layer, increase the isolation of the computed values
    transform: "translateZ(0)"
  }
};
function NM(f) {
  for (const v in f)
    return !1;
  return !0;
}
function _T(f) {
  return NM(f) || f.outerHeightStyle === 0 && !f.overflowing;
}
const dR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    onChange: C,
    maxRows: R,
    minRows: x = 1,
    style: g,
    value: L
  } = v, k = Et(v, OM), {
    current: D
  } = Q.useRef(L != null), Y = Q.useRef(null), z = ai(y, Y), q = Q.useRef(null), G = Q.useRef(null), J = Q.useCallback(() => {
    const j = Y.current, I = G.current;
    if (!j || !I)
      return;
    const ne = Os(j).getComputedStyle(j);
    if (ne.width === "0px")
      return {
        outerHeightStyle: 0,
        overflowing: !1
      };
    I.style.width = ne.width, I.value = j.value || v.placeholder || "x", I.value.slice(-1) === `
` && (I.value += " ");
    const Z = ne.boxSizing, Ee = by(ne.paddingBottom) + by(ne.paddingTop), ke = by(ne.borderBottomWidth) + by(ne.borderTopWidth), Ue = I.scrollHeight;
    I.value = "x";
    const Le = I.scrollHeight;
    let ye = Ue;
    x && (ye = Math.max(Number(x) * Le, ye)), R && (ye = Math.min(Number(R) * Le, ye)), ye = Math.max(ye, Le);
    const oe = ye + (Z === "border-box" ? Ee + ke : 0), be = Math.abs(ye - Ue) <= 1;
    return {
      outerHeightStyle: oe,
      overflowing: be
    };
  }, [R, x, v.placeholder]), se = x0(() => {
    const j = Y.current, I = J();
    if (!j || !I || _T(I))
      return !1;
    const ee = I.outerHeightStyle;
    return q.current != null && q.current !== ee;
  }), ie = Q.useCallback(() => {
    const j = Y.current, I = J();
    if (!j || !I || _T(I))
      return;
    const ee = I.outerHeightStyle;
    q.current !== ee && (q.current = ee, j.style.height = `${ee}px`), j.style.overflow = I.overflowing ? "hidden" : "";
  }, [J]), ve = Q.useRef(-1);
  Df(() => {
    const j = GT(ie), I = Y == null ? void 0 : Y.current;
    if (!I)
      return;
    const ee = Os(I);
    ee.addEventListener("resize", j);
    let ne;
    return typeof ResizeObserver < "u" && (ne = new ResizeObserver(() => {
      se() && (ne.unobserve(I), cancelAnimationFrame(ve.current), ie(), ve.current = requestAnimationFrame(() => {
        ne.observe(I);
      }));
    }), ne.observe(I)), () => {
      j.clear(), cancelAnimationFrame(ve.current), ee.removeEventListener("resize", j), ne && ne.disconnect();
    };
  }, [J, ie, se]), Df(() => {
    ie();
  });
  const me = (j) => {
    D || ie(), C && C(j);
  };
  return /* @__PURE__ */ he.jsxs(Q.Fragment, {
    children: [/* @__PURE__ */ he.jsx("textarea", P({
      value: L,
      onChange: me,
      ref: z,
      rows: x,
      style: g
    }, k)), /* @__PURE__ */ he.jsx("textarea", {
      "aria-hidden": !0,
      className: v.className,
      readOnly: !0,
      ref: G,
      tabIndex: -1,
      style: P({}, DM.shadow, g, {
        paddingTop: 0,
        paddingBottom: 0
      })
    })]
  });
});
process.env.NODE_ENV !== "production" && (dR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  className: s.string,
  /**
   * Maximum number of rows to display.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display.
   * @default 1
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * @ignore
   */
  onChange: s.func,
  /**
   * @ignore
   */
  placeholder: s.string,
  /**
   * @ignore
   */
  style: s.object,
  /**
   * @ignore
   */
  value: s.oneOfType([s.arrayOf(s.string), s.number, s.string])
});
function Ds({
  props: f,
  states: v,
  muiFormControl: y
}) {
  return v.reduce((C, R) => (C[R] = f[R], y && typeof f[R] > "u" && (C[R] = y[R]), C), {});
}
const Ny = /* @__PURE__ */ Q.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ny.displayName = "FormControlContext");
function ou() {
  return Q.useContext(Ny);
}
function pR(f) {
  return /* @__PURE__ */ he.jsx(JT, P({}, f, {
    defaultTheme: YT,
    themeId: qT
  }));
}
process.env.NODE_ENV !== "production" && (pR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The styles you want to apply globally.
   */
  styles: s.oneOfType([s.array, s.func, s.number, s.object, s.string, s.bool])
});
function LT(f) {
  return f != null && !(Array.isArray(f) && f.length === 0);
}
function wy(f, v = !1) {
  return f && (LT(f.value) && f.value !== "" || v && LT(f.defaultValue) && f.defaultValue !== "");
}
function MM(f) {
  return f.startAdornment;
}
function _M(f) {
  return Un("MuiInputBase", f);
}
const Mf = Vn("MuiInputBase", ["root", "formControl", "focused", "disabled", "adornedStart", "adornedEnd", "error", "sizeSmall", "multiline", "colorSecondary", "fullWidth", "hiddenLabel", "readOnly", "input", "inputSizeSmall", "inputMultiline", "inputTypeSearch", "inputAdornedStart", "inputAdornedEnd", "inputHiddenLabel"]), LM = ["aria-describedby", "autoComplete", "autoFocus", "className", "color", "components", "componentsProps", "defaultValue", "disabled", "disableInjectingGlobalStyles", "endAdornment", "error", "fullWidth", "id", "inputComponent", "inputProps", "inputRef", "margin", "maxRows", "minRows", "multiline", "name", "onBlur", "onChange", "onClick", "onFocus", "onKeyDown", "onKeyUp", "placeholder", "readOnly", "renderSuffix", "rows", "size", "slotProps", "slots", "startAdornment", "type", "value"], My = (f, v) => {
  const {
    ownerState: y
  } = f;
  return [v.root, y.formControl && v.formControl, y.startAdornment && v.adornedStart, y.endAdornment && v.adornedEnd, y.error && v.error, y.size === "small" && v.sizeSmall, y.multiline && v.multiline, y.color && v[`color${gn(y.color)}`], y.fullWidth && v.fullWidth, y.hiddenLabel && v.hiddenLabel];
}, _y = (f, v) => {
  const {
    ownerState: y
  } = f;
  return [v.input, y.size === "small" && v.inputSizeSmall, y.multiline && v.inputMultiline, y.type === "search" && v.inputTypeSearch, y.startAdornment && v.inputAdornedStart, y.endAdornment && v.inputAdornedEnd, y.hiddenLabel && v.inputHiddenLabel];
}, zM = (f) => {
  const {
    classes: v,
    color: y,
    disabled: C,
    error: R,
    endAdornment: x,
    focused: g,
    formControl: L,
    fullWidth: k,
    hiddenLabel: D,
    multiline: Y,
    readOnly: z,
    size: q,
    startAdornment: G,
    type: J
  } = f, se = {
    root: ["root", `color${gn(y)}`, C && "disabled", R && "error", k && "fullWidth", g && "focused", L && "formControl", q && q !== "medium" && `size${gn(q)}`, Y && "multiline", G && "adornedStart", x && "adornedEnd", D && "hiddenLabel", z && "readOnly"],
    input: ["input", C && "disabled", J === "search" && "inputTypeSearch", Y && "inputMultiline", q === "small" && "inputSizeSmall", D && "inputHiddenLabel", G && "inputAdornedStart", x && "inputAdornedEnd", z && "readOnly"]
  };
  return zn(se, _M, v);
}, Ly = ut("div", {
  name: "MuiInputBase",
  slot: "Root",
  overridesResolver: My
})(({
  theme: f,
  ownerState: v
}) => P({}, f.typography.body1, {
  color: (f.vars || f).palette.text.primary,
  lineHeight: "1.4375em",
  // 23px
  boxSizing: "border-box",
  // Prevent padding issue with fullWidth.
  position: "relative",
  cursor: "text",
  display: "inline-flex",
  alignItems: "center",
  [`&.${Mf.disabled}`]: {
    color: (f.vars || f).palette.text.disabled,
    cursor: "default"
  }
}, v.multiline && P({
  padding: "4px 0 5px"
}, v.size === "small" && {
  paddingTop: 1
}), v.fullWidth && {
  width: "100%"
})), zy = ut("input", {
  name: "MuiInputBase",
  slot: "Input",
  overridesResolver: _y
})(({
  theme: f,
  ownerState: v
}) => {
  const y = f.palette.mode === "light", C = P({
    color: "currentColor"
  }, f.vars ? {
    opacity: f.vars.opacity.inputPlaceholder
  } : {
    opacity: y ? 0.42 : 0.5
  }, {
    transition: f.transitions.create("opacity", {
      duration: f.transitions.duration.shorter
    })
  }), R = {
    opacity: "0 !important"
  }, x = f.vars ? {
    opacity: f.vars.opacity.inputPlaceholder
  } : {
    opacity: y ? 0.42 : 0.5
  };
  return P({
    font: "inherit",
    letterSpacing: "inherit",
    color: "currentColor",
    padding: "4px 0 5px",
    border: 0,
    boxSizing: "content-box",
    background: "none",
    height: "1.4375em",
    // Reset 23pxthe native input line-height
    margin: 0,
    // Reset for Safari
    WebkitTapHighlightColor: "transparent",
    display: "block",
    // Make the flex item shrink with Firefox
    minWidth: 0,
    width: "100%",
    // Fix IE11 width issue
    animationName: "mui-auto-fill-cancel",
    animationDuration: "10ms",
    "&::-webkit-input-placeholder": C,
    "&::-moz-placeholder": C,
    // Firefox 19+
    "&:-ms-input-placeholder": C,
    // IE11
    "&::-ms-input-placeholder": C,
    // Edge
    "&:focus": {
      outline: 0
    },
    // Reset Firefox invalid required input style
    "&:invalid": {
      boxShadow: "none"
    },
    "&::-webkit-search-decoration": {
      // Remove the padding when type=search.
      WebkitAppearance: "none"
    },
    // Show and hide the placeholder logic
    [`label[data-shrink=false] + .${Mf.formControl} &`]: {
      "&::-webkit-input-placeholder": R,
      "&::-moz-placeholder": R,
      // Firefox 19+
      "&:-ms-input-placeholder": R,
      // IE11
      "&::-ms-input-placeholder": R,
      // Edge
      "&:focus::-webkit-input-placeholder": x,
      "&:focus::-moz-placeholder": x,
      // Firefox 19+
      "&:focus:-ms-input-placeholder": x,
      // IE11
      "&:focus::-ms-input-placeholder": x
      // Edge
    },
    [`&.${Mf.disabled}`]: {
      opacity: 1,
      // Reset iOS opacity
      WebkitTextFillColor: (f.vars || f).palette.text.disabled
      // Fix opacity Safari bug
    },
    "&:-webkit-autofill": {
      animationDuration: "5000s",
      animationName: "mui-auto-fill"
    }
  }, v.size === "small" && {
    paddingTop: 1
  }, v.multiline && {
    height: "auto",
    resize: "none",
    padding: 0,
    paddingTop: 0
  }, v.type === "search" && {
    // Improve type search style.
    MozAppearance: "textfield"
  });
}), UM = /* @__PURE__ */ he.jsx(pR, {
  styles: {
    "@keyframes mui-auto-fill": {
      from: {
        display: "block"
      }
    },
    "@keyframes mui-auto-fill-cancel": {
      from: {
        display: "block"
      }
    }
  }
}), Uy = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C;
  const R = rr({
    props: v,
    name: "MuiInputBase"
  }), {
    "aria-describedby": x,
    autoComplete: g,
    autoFocus: L,
    className: k,
    components: D = {},
    componentsProps: Y = {},
    defaultValue: z,
    disabled: q,
    disableInjectingGlobalStyles: G,
    endAdornment: J,
    fullWidth: se = !1,
    id: ie,
    inputComponent: ve = "input",
    inputProps: me = {},
    inputRef: j,
    maxRows: I,
    minRows: ee,
    multiline: ne = !1,
    name: Z,
    onBlur: Ee,
    onChange: ke,
    onClick: Ue,
    onFocus: Le,
    onKeyDown: ye,
    onKeyUp: oe,
    placeholder: be,
    readOnly: Se,
    renderSuffix: xe,
    rows: ze,
    slotProps: W = {},
    slots: de = {},
    startAdornment: pe,
    type: at = "text",
    value: Xe
  } = R, Tt = Et(R, LM), it = me.value != null ? me.value : Xe, {
    current: jt
  } = Q.useRef(it != null), mt = Q.useRef(), Ht = Q.useCallback((vt) => {
    process.env.NODE_ENV !== "production" && vt && vt.nodeName !== "INPUT" && !vt.focus && console.error(["MUI: You have provided a `inputComponent` to the input component", "that does not correctly handle the `ref` prop.", "Make sure the `ref` prop is called with a HTMLInputElement."].join(`
`));
  }, []), $t = ai(mt, j, me.ref, Ht), [an, cn] = Q.useState(!1), Ze = ou();
  process.env.NODE_ENV !== "production" && Q.useEffect(() => {
    if (Ze)
      return Ze.registerEffect();
  }, [Ze]);
  const Rt = Ds({
    props: R,
    muiFormControl: Ze,
    states: ["color", "disabled", "error", "hiddenLabel", "size", "required", "filled"]
  });
  Rt.focused = Ze ? Ze.focused : an, Q.useEffect(() => {
    !Ze && q && an && (cn(!1), Ee && Ee());
  }, [Ze, q, an, Ee]);
  const Ge = Ze && Ze.onFilled, nt = Ze && Ze.onEmpty, dt = Q.useCallback((vt) => {
    wy(vt) ? Ge && Ge() : nt && nt();
  }, [Ge, nt]);
  Df(() => {
    jt && dt({
      value: it
    });
  }, [it, dt, jt]);
  const on = (vt) => {
    if (Rt.disabled) {
      vt.stopPropagation();
      return;
    }
    Le && Le(vt), me.onFocus && me.onFocus(vt), Ze && Ze.onFocus ? Ze.onFocus(vt) : cn(!0);
  }, Bn = (vt) => {
    Ee && Ee(vt), me.onBlur && me.onBlur(vt), Ze && Ze.onBlur ? Ze.onBlur(vt) : cn(!1);
  }, ar = (vt, ...xa) => {
    if (!jt) {
      const ge = vt.target || mt.current;
      if (ge == null)
        throw new Error(process.env.NODE_ENV !== "production" ? "MUI: Expected valid input target. Did you use a custom `inputComponent` and forget to forward refs? See https://mui.com/r/input-component-ref-interface for more info." : KT(1));
      dt({
        value: ge.value
      });
    }
    me.onChange && me.onChange(vt, ...xa), ke && ke(vt, ...xa);
  };
  Q.useEffect(() => {
    dt(mt.current);
  }, []);
  const dr = (vt) => {
    mt.current && vt.currentTarget === vt.target && mt.current.focus(), Ue && Ue(vt);
  };
  let ir = ve, Ct = me;
  ne && ir === "input" && (ze ? (process.env.NODE_ENV !== "production" && (ee || I) && console.warn("MUI: You can not use the `minRows` or `maxRows` props when the input `rows` prop is set."), Ct = P({
    type: void 0,
    minRows: ze,
    maxRows: ze
  }, Ct)) : Ct = P({
    type: void 0,
    maxRows: I,
    minRows: ee
  }, Ct), ir = dR);
  const Xt = (vt) => {
    dt(vt.animationName === "mui-auto-fill-cancel" ? mt.current : {
      value: "x"
    });
  };
  Q.useEffect(() => {
    Ze && Ze.setAdornedStart(!!pe);
  }, [Ze, pe]);
  const Qt = P({}, R, {
    color: Rt.color || "primary",
    disabled: Rt.disabled,
    endAdornment: J,
    error: Rt.error,
    focused: Rt.focused,
    formControl: Ze,
    fullWidth: se,
    hiddenLabel: Rt.hiddenLabel,
    multiline: ne,
    size: Rt.size,
    startAdornment: pe,
    type: at
  }), It = zM(Qt), Sn = de.root || D.Root || Ly, or = W.root || Y.root || {}, Ir = de.input || D.Input || zy;
  return Ct = P({}, Ct, (C = W.input) != null ? C : Y.input), /* @__PURE__ */ he.jsxs(Q.Fragment, {
    children: [!G && UM, /* @__PURE__ */ he.jsxs(Sn, P({}, or, !xy(Sn) && {
      ownerState: P({}, Qt, or.ownerState)
    }, {
      ref: y,
      onClick: dr
    }, Tt, {
      className: rn(It.root, or.className, k, Se && "MuiInputBase-readOnly"),
      children: [pe, /* @__PURE__ */ he.jsx(Ny.Provider, {
        value: null,
        children: /* @__PURE__ */ he.jsx(Ir, P({
          ownerState: Qt,
          "aria-invalid": Rt.error,
          "aria-describedby": x,
          autoComplete: g,
          autoFocus: L,
          defaultValue: z,
          disabled: Rt.disabled,
          id: ie,
          onAnimationStart: Xt,
          name: Z,
          placeholder: be,
          readOnly: Se,
          required: Rt.required,
          rows: ze,
          value: it,
          onKeyDown: ye,
          onKeyUp: oe,
          type: at
        }, Ct, !xy(Ir) && {
          as: ir,
          ownerState: P({}, Qt, Ct.ownerState)
        }, {
          ref: $t,
          className: rn(It.input, Ct.className, Se && "MuiInputBase-readOnly"),
          onBlur: Bn,
          onChange: ar,
          onFocus: on
        }))
      }), J, xe ? xe(P({}, Rt, {
        startAdornment: pe
      })) : null]
    }))]
  });
});
process.env.NODE_ENV !== "production" && (Uy.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  "aria-describedby": s.string,
  /**
   * This prop helps users to fill forms faster, especially on mobile devices.
   * The name can be confusing, as it's more like an autofill.
   * You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
   */
  autoComplete: s.string,
  /**
   * If `true`, the `input` element is focused during the first mount.
   */
  autoFocus: s.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * The prop defaults to the value (`'primary'`) inherited from the parent FormControl component.
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary", "error", "info", "success", "warning"]), s.string]),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Input: s.elementType,
    Root: s.elementType
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `slotProps` prop.
   * It's recommended to use the `slotProps` prop instead, as `componentsProps` will be deprecated in the future.
   *
   * @default {}
   */
  componentsProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the component is disabled.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  disabled: s.bool,
  /**
   * If `true`, GlobalStyles for the auto-fill keyframes will not be injected/removed on mount/unmount. Make sure to inject them at the top of your application.
   * This option is intended to help with boosting the initial rendering performance if you are loading a big amount of Input components at once.
   * @default false
   */
  disableInjectingGlobalStyles: s.bool,
  /**
   * End `InputAdornment` for this component.
   */
  endAdornment: s.node,
  /**
   * If `true`, the `input` will indicate an error.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  error: s.bool,
  /**
   * If `true`, the `input` will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * The component used for the `input` element.
   * Either a string to use a HTML element or a component.
   * @default 'input'
   */
  inputComponent: XT,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   * @default {}
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   * The prop defaults to the value (`'none'`) inherited from the parent FormControl component.
   */
  margin: s.oneOf(["dense", "none"]),
  /**
   * Maximum number of rows to display when multiline option is set to true.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display when multiline option is set to true.
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * If `true`, a [TextareaAutosize](/material-ui/react-textarea-autosize/) element is rendered.
   * @default false
   */
  multiline: s.bool,
  /**
   * Name attribute of the `input` element.
   */
  name: s.string,
  /**
   * Callback fired when the `input` is blurred.
   *
   * Notice that the first argument (event) might be undefined.
   */
  onBlur: s.func,
  /**
   * Callback fired when the value is changed.
   *
   * @param {React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * @ignore
   */
  onClick: s.func,
  /**
   * @ignore
   */
  onFocus: s.func,
  /**
   * Callback fired when the `input` doesn't satisfy its constraints.
   */
  onInvalid: s.func,
  /**
   * @ignore
   */
  onKeyDown: s.func,
  /**
   * @ignore
   */
  onKeyUp: s.func,
  /**
   * The short hint displayed in the `input` before the user enters a value.
   */
  placeholder: s.string,
  /**
   * It prevents the user from changing the value of the field
   * (not from interacting with the field).
   */
  readOnly: s.bool,
  /**
   * @ignore
   */
  renderSuffix: s.func,
  /**
   * If `true`, the `input` element is required.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  required: s.bool,
  /**
   * Number of rows to display when multiline option is set to true.
   */
  rows: s.oneOfType([s.number, s.string]),
  /**
   * The size of the component.
   */
  size: s.oneOfType([s.oneOf(["medium", "small"]), s.string]),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `componentsProps` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slotProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: s.shape({
    input: s.elementType,
    root: s.elementType
  }),
  /**
   * Start `InputAdornment` for this component.
   */
  startAdornment: s.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types).
   * @default 'text'
   */
  type: s.string,
  /**
   * The value of the `input` element, required for a controlled component.
   */
  value: s.any
});
function AM(f) {
  return Un("MuiInput", f);
}
const ev = P({}, Mf, Vn("MuiInput", ["root", "underline", "input"]));
function FM(f) {
  return Un("MuiOutlinedInput", f);
}
const iu = P({}, Mf, Vn("MuiOutlinedInput", ["root", "notchedOutline", "input"]));
function PM(f) {
  return Un("MuiFilledInput", f);
}
const Rs = P({}, Mf, Vn("MuiFilledInput", ["root", "underline", "input"])), jM = _N(/* @__PURE__ */ he.jsx("path", {
  d: "M7 10l5 5 5-5z"
}), "ArrowDropDown"), HM = ["addEndListener", "appear", "children", "easing", "in", "onEnter", "onEntered", "onEntering", "onExit", "onExited", "onExiting", "style", "timeout", "TransitionComponent"], VM = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, vR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = _0(), R = {
    enter: C.transitions.duration.enteringScreen,
    exit: C.transitions.duration.leavingScreen
  }, {
    addEndListener: x,
    appear: g = !0,
    children: L,
    easing: k,
    in: D,
    onEnter: Y,
    onEntered: z,
    onEntering: q,
    onExit: G,
    onExited: J,
    onExiting: se,
    style: ie,
    timeout: ve = R,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: me = ho
  } = v, j = Et(v, HM), I = Q.useRef(null), ee = ai(I, dv(L), y), ne = (be) => (Se) => {
    if (be) {
      const xe = I.current;
      Se === void 0 ? be(xe) : be(xe, Se);
    }
  }, Z = ne(q), Ee = ne((be, Se) => {
    cR(be);
    const xe = Ty({
      style: ie,
      timeout: ve,
      easing: k
    }, {
      mode: "enter"
    });
    be.style.webkitTransition = C.transitions.create("opacity", xe), be.style.transition = C.transitions.create("opacity", xe), Y && Y(be, Se);
  }), ke = ne(z), Ue = ne(se), Le = ne((be) => {
    const Se = Ty({
      style: ie,
      timeout: ve,
      easing: k
    }, {
      mode: "exit"
    });
    be.style.webkitTransition = C.transitions.create("opacity", Se), be.style.transition = C.transitions.create("opacity", Se), G && G(be);
  }), ye = ne(J), oe = (be) => {
    x && x(I.current, be);
  };
  return /* @__PURE__ */ he.jsx(me, P({
    appear: g,
    in: D,
    nodeRef: I,
    onEnter: Ee,
    onEntered: ke,
    onEntering: Z,
    onExit: Le,
    onExited: ye,
    onExiting: Ue,
    addEndListener: oe,
    timeout: ve
  }, j, {
    children: (be, Se) => /* @__PURE__ */ Q.cloneElement(L, P({
      style: P({
        opacity: 0,
        visibility: be === "exited" && !D ? "hidden" : void 0
      }, VM[be], ie, L.props.style),
      ref: ee
    }, Se))
  }));
});
process.env.NODE_ENV !== "production" && (vR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Add a custom transition end trigger. Called with the transitioning DOM
   * node and a done callback. Allows for more fine grained transition end
   * logic. Note: Timeouts are still used as a fallback if provided.
   */
  addEndListener: s.func,
  /**
   * Perform the enter transition when it first mounts if `in` is also `true`.
   * Set this to `false` to disable this behavior.
   * @default true
   */
  appear: s.bool,
  /**
   * A single child content element.
   */
  children: fv.isRequired,
  /**
   * The transition timing function.
   * You may specify a single easing or a object containing enter and exit values.
   */
  easing: s.oneOfType([s.shape({
    enter: s.string,
    exit: s.string
  }), s.string]),
  /**
   * If `true`, the component will transition in.
   */
  in: s.bool,
  /**
   * @ignore
   */
  onEnter: s.func,
  /**
   * @ignore
   */
  onEntered: s.func,
  /**
   * @ignore
   */
  onEntering: s.func,
  /**
   * @ignore
   */
  onExit: s.func,
  /**
   * @ignore
   */
  onExited: s.func,
  /**
   * @ignore
   */
  onExiting: s.func,
  /**
   * @ignore
   */
  style: s.object,
  /**
   * The duration for the transition, in milliseconds.
   * You may specify a single timeout for all transitions, or individually with an object.
   * @default {
   *   enter: theme.transitions.duration.enteringScreen,
   *   exit: theme.transitions.duration.leavingScreen,
   * }
   */
  timeout: s.oneOfType([s.number, s.shape({
    appear: s.number,
    enter: s.number,
    exit: s.number
  })])
});
function BM(f) {
  return Un("MuiBackdrop", f);
}
Vn("MuiBackdrop", ["root", "invisible"]);
const $M = ["children", "className", "component", "components", "componentsProps", "invisible", "open", "slotProps", "slots", "TransitionComponent", "transitionDuration"], IM = (f) => {
  const {
    classes: v,
    invisible: y
  } = f;
  return zn({
    root: ["root", y && "invisible"]
  }, BM, v);
}, WM = ut("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, y.invisible && v.invisible];
  }
})(({
  ownerState: f
}) => P({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent"
}, f.invisible && {
  backgroundColor: "transparent"
})), hR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x;
  const g = rr({
    props: v,
    name: "MuiBackdrop"
  }), {
    children: L,
    className: k,
    component: D = "div",
    components: Y = {},
    componentsProps: z = {},
    invisible: q = !1,
    open: G,
    slotProps: J = {},
    slots: se = {},
    TransitionComponent: ie = vR,
    transitionDuration: ve
  } = g, me = Et(g, $M), j = P({}, g, {
    component: D,
    invisible: q
  }), I = IM(j), ee = (C = J.root) != null ? C : z.root;
  return /* @__PURE__ */ he.jsx(ie, P({
    in: G,
    timeout: ve
  }, me, {
    children: /* @__PURE__ */ he.jsx(WM, P({
      "aria-hidden": !0
    }, ee, {
      as: (R = (x = se.root) != null ? x : Y.Root) != null ? R : D,
      className: rn(I.root, k, ee == null ? void 0 : ee.className),
      ownerState: P({}, j, ee == null ? void 0 : ee.ownerState),
      classes: I,
      ref: y,
      children: L
    }))
  }));
});
process.env.NODE_ENV !== "production" && (hR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Root: s.elementType
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `slotProps` prop.
   * It's recommended to use the `slotProps` prop instead, as `componentsProps` will be deprecated in the future.
   *
   * @default {}
   */
  componentsProps: s.shape({
    root: s.object
  }),
  /**
   * If `true`, the backdrop is invisible.
   * It can be used when rendering a popover or a custom select component.
   * @default false
   */
  invisible: s.bool,
  /**
   * If `true`, the component is shown.
   */
  open: s.bool.isRequired,
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `componentsProps` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slotProps: s.shape({
    root: s.object
  }),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: s.shape({
    root: s.elementType
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The component used for the transition.
   * [Follow this guide](/material-ui/transitions/#transitioncomponent-prop) to learn more about the requirements for this component.
   * @default Fade
   */
  TransitionComponent: s.elementType,
  /**
   * The duration for the transition, in milliseconds.
   * You may specify a single timeout for all transitions, or individually with an object.
   */
  transitionDuration: s.oneOfType([s.number, s.shape({
    appear: s.number,
    enter: s.number,
    exit: s.number
  })])
});
function YM(f) {
  return Un("PrivateSwitchBase", f);
}
Vn("PrivateSwitchBase", ["root", "checked", "disabled", "input", "edgeStart", "edgeEnd"]);
const qM = ["autoFocus", "checked", "checkedIcon", "className", "defaultChecked", "disabled", "disableFocusRipple", "edge", "icon", "id", "inputProps", "inputRef", "name", "onBlur", "onChange", "onFocus", "readOnly", "required", "tabIndex", "type", "value"], QM = (f) => {
  const {
    classes: v,
    checked: y,
    disabled: C,
    edge: R
  } = f, x = {
    root: ["root", y && "checked", C && "disabled", R && `edge${gn(R)}`],
    input: ["input"]
  };
  return zn(x, YM, v);
}, GM = ut(LN, {
  name: "MuiSwitchBase"
})(({
  ownerState: f
}) => P({
  padding: 9,
  borderRadius: "50%"
}, f.edge === "start" && {
  marginLeft: f.size === "small" ? -3 : -12
}, f.edge === "end" && {
  marginRight: f.size === "small" ? -3 : -12
})), KM = ut("input", {
  name: "MuiSwitchBase",
  shouldForwardProp: vo
})({
  cursor: "inherit",
  position: "absolute",
  opacity: 0,
  width: "100%",
  height: "100%",
  top: 0,
  left: 0,
  margin: 0,
  padding: 0,
  zIndex: 1
}), mR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    autoFocus: C,
    checked: R,
    checkedIcon: x,
    className: g,
    defaultChecked: L,
    disabled: k,
    disableFocusRipple: D = !1,
    edge: Y = !1,
    icon: z,
    id: q,
    inputProps: G,
    inputRef: J,
    name: se,
    onBlur: ie,
    onChange: ve,
    onFocus: me,
    readOnly: j,
    required: I = !1,
    tabIndex: ee,
    type: ne,
    value: Z
  } = v, Ee = Et(v, qM), [ke, Ue] = T0({
    controlled: R,
    default: !!L,
    name: "SwitchBase",
    state: "checked"
  }), Le = ou(), ye = (de) => {
    me && me(de), Le && Le.onFocus && Le.onFocus(de);
  }, oe = (de) => {
    ie && ie(de), Le && Le.onBlur && Le.onBlur(de);
  }, be = (de) => {
    if (de.nativeEvent.defaultPrevented)
      return;
    const pe = de.target.checked;
    Ue(pe), ve && ve(de, pe);
  };
  let Se = k;
  Le && typeof Se > "u" && (Se = Le.disabled);
  const xe = ne === "checkbox" || ne === "radio", ze = P({}, v, {
    checked: ke,
    disabled: Se,
    disableFocusRipple: D,
    edge: Y
  }), W = QM(ze);
  return /* @__PURE__ */ he.jsxs(GM, P({
    component: "span",
    className: rn(W.root, g),
    centerRipple: !0,
    focusRipple: !D,
    disabled: Se,
    tabIndex: null,
    role: void 0,
    onFocus: ye,
    onBlur: oe,
    ownerState: ze,
    ref: y
  }, Ee, {
    children: [/* @__PURE__ */ he.jsx(KM, P({
      autoFocus: C,
      checked: R,
      defaultChecked: L,
      className: W.input,
      disabled: Se,
      id: xe ? q : void 0,
      name: se,
      onChange: be,
      readOnly: j,
      ref: J,
      required: I,
      ownerState: ze,
      tabIndex: ee,
      type: ne
    }, ne === "checkbox" && Z === void 0 ? {} : {
      value: Z
    }, G)), ke ? x : z]
  }));
});
process.env.NODE_ENV !== "production" && (mR.propTypes = {
  /**
   * If `true`, the `input` element is focused during the first mount.
   */
  autoFocus: s.bool,
  /**
   * If `true`, the component is checked.
   */
  checked: s.bool,
  /**
   * The icon to display when the component is checked.
   */
  checkedIcon: s.node.isRequired,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * @ignore
   */
  defaultChecked: s.bool,
  /**
   * If `true`, the component is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the  keyboard focus ripple is disabled.
   * @default false
   */
  disableFocusRipple: s.bool,
  /**
   * If given, uses a negative margin to counteract the padding on one
   * side (this is often helpful for aligning the left or right
   * side of the icon with content above or below, without ruining the border
   * size and shape).
   * @default false
   */
  edge: s.oneOf(["end", "start", !1]),
  /**
   * The icon to display when the component is unchecked.
   */
  icon: s.node.isRequired,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /*
   * @ignore
   */
  name: s.string,
  /**
   * @ignore
   */
  onBlur: s.func,
  /**
   * Callback fired when the state is changed.
   *
   * @param {object} event The event source of the callback.
   * You can pull out the new checked state by accessing `event.target.checked` (boolean).
   */
  onChange: s.func,
  /**
   * @ignore
   */
  onFocus: s.func,
  /**
   * It prevents the user from changing the value of the field
   * (not from interacting with the field).
   */
  readOnly: s.bool,
  /**
   * If `true`, the `input` element is required.
   */
  required: s.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.object,
  /**
   * @ignore
   */
  tabIndex: s.oneOfType([s.number, s.string]),
  /**
   * The input component prop `type`.
   */
  type: s.string.isRequired,
  /**
   * The value of the component.
   */
  value: s.any
});
function XM(f) {
  const v = ri(f);
  return v.body === f ? Os(f).innerWidth > v.documentElement.clientWidth : f.scrollHeight > f.clientHeight;
}
function lv(f, v) {
  v ? f.setAttribute("aria-hidden", "true") : f.removeAttribute("aria-hidden");
}
function zT(f) {
  return parseInt(Os(f).getComputedStyle(f).paddingRight, 10) || 0;
}
function ZM(f) {
  const y = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].indexOf(f.tagName) !== -1, C = f.tagName === "INPUT" && f.getAttribute("type") === "hidden";
  return y || C;
}
function UT(f, v, y, C, R) {
  const x = [v, y, ...C];
  [].forEach.call(f.children, (g) => {
    const L = x.indexOf(g) === -1, k = !ZM(g);
    L && k && lv(g, R);
  });
}
function S0(f, v) {
  let y = -1;
  return f.some((C, R) => v(C) ? (y = R, !0) : !1), y;
}
function JM(f, v) {
  const y = [], C = f.container;
  if (!v.disableScrollLock) {
    if (XM(C)) {
      const g = nR(ri(C));
      y.push({
        value: C.style.paddingRight,
        property: "padding-right",
        el: C
      }), C.style.paddingRight = `${zT(C) + g}px`;
      const L = ri(C).querySelectorAll(".mui-fixed");
      [].forEach.call(L, (k) => {
        y.push({
          value: k.style.paddingRight,
          property: "padding-right",
          el: k
        }), k.style.paddingRight = `${zT(k) + g}px`;
      });
    }
    let x;
    if (C.parentNode instanceof DocumentFragment)
      x = ri(C).body;
    else {
      const g = C.parentElement, L = Os(C);
      x = (g == null ? void 0 : g.nodeName) === "HTML" && L.getComputedStyle(g).overflowY === "scroll" ? g : C;
    }
    y.push({
      value: x.style.overflow,
      property: "overflow",
      el: x
    }, {
      value: x.style.overflowX,
      property: "overflow-x",
      el: x
    }, {
      value: x.style.overflowY,
      property: "overflow-y",
      el: x
    }), x.style.overflow = "hidden";
  }
  return () => {
    y.forEach(({
      value: x,
      el: g,
      property: L
    }) => {
      x ? g.style.setProperty(L, x) : g.style.removeProperty(L);
    });
  };
}
function e_(f) {
  const v = [];
  return [].forEach.call(f.children, (y) => {
    y.getAttribute("aria-hidden") === "true" && v.push(y);
  }), v;
}
class t_ {
  constructor() {
    this.containers = void 0, this.modals = void 0, this.modals = [], this.containers = [];
  }
  add(v, y) {
    let C = this.modals.indexOf(v);
    if (C !== -1)
      return C;
    C = this.modals.length, this.modals.push(v), v.modalRef && lv(v.modalRef, !1);
    const R = e_(y);
    UT(y, v.mount, v.modalRef, R, !0);
    const x = S0(this.containers, (g) => g.container === y);
    return x !== -1 ? (this.containers[x].modals.push(v), C) : (this.containers.push({
      modals: [v],
      container: y,
      restore: null,
      hiddenSiblings: R
    }), C);
  }
  mount(v, y) {
    const C = S0(this.containers, (x) => x.modals.indexOf(v) !== -1), R = this.containers[C];
    R.restore || (R.restore = JM(R, y));
  }
  remove(v, y = !0) {
    const C = this.modals.indexOf(v);
    if (C === -1)
      return C;
    const R = S0(this.containers, (g) => g.modals.indexOf(v) !== -1), x = this.containers[R];
    if (x.modals.splice(x.modals.indexOf(v), 1), this.modals.splice(C, 1), x.modals.length === 0)
      x.restore && x.restore(), v.modalRef && lv(v.modalRef, y), UT(x.container, v.mount, v.modalRef, x.hiddenSiblings, !1), this.containers.splice(R, 1);
    else {
      const g = x.modals[x.modals.length - 1];
      g.modalRef && lv(g.modalRef, !1);
    }
    return C;
  }
  isTopModal(v) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === v;
  }
}
const n_ = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function r_(f) {
  const v = parseInt(f.getAttribute("tabindex") || "", 10);
  return Number.isNaN(v) ? f.contentEditable === "true" || (f.nodeName === "AUDIO" || f.nodeName === "VIDEO" || f.nodeName === "DETAILS") && f.getAttribute("tabindex") === null ? 0 : f.tabIndex : v;
}
function a_(f) {
  if (f.tagName !== "INPUT" || f.type !== "radio" || !f.name)
    return !1;
  const v = (C) => f.ownerDocument.querySelector(`input[type="radio"]${C}`);
  let y = v(`[name="${f.name}"]:checked`);
  return y || (y = v(`[name="${f.name}"]`)), y !== f;
}
function i_(f) {
  return !(f.disabled || f.tagName === "INPUT" && f.type === "hidden" || a_(f));
}
function o_(f) {
  const v = [], y = [];
  return Array.from(f.querySelectorAll(n_)).forEach((C, R) => {
    const x = r_(C);
    x === -1 || !i_(C) || (x === 0 ? v.push(C) : y.push({
      documentOrder: R,
      tabIndex: x,
      node: C
    }));
  }), y.sort((C, R) => C.tabIndex === R.tabIndex ? C.documentOrder - R.documentOrder : C.tabIndex - R.tabIndex).map((C) => C.node).concat(v);
}
function l_() {
  return !0;
}
function ky(f) {
  const {
    children: v,
    disableAutoFocus: y = !1,
    disableEnforceFocus: C = !1,
    disableRestoreFocus: R = !1,
    getTabbable: x = o_,
    isEnabled: g = l_,
    open: L
  } = f, k = Q.useRef(!1), D = Q.useRef(null), Y = Q.useRef(null), z = Q.useRef(null), q = Q.useRef(null), G = Q.useRef(!1), J = Q.useRef(null), se = ai(dv(v), J), ie = Q.useRef(null);
  Q.useEffect(() => {
    !L || !J.current || (G.current = !y);
  }, [y, L]), Q.useEffect(() => {
    if (!L || !J.current)
      return;
    const j = ri(J.current);
    return J.current.contains(j.activeElement) || (J.current.hasAttribute("tabIndex") || (process.env.NODE_ENV !== "production" && console.error(["MUI: The modal content node does not accept focus.", 'For the benefit of assistive technologies, the tabIndex of the node is being set to "-1".'].join(`
`)), J.current.setAttribute("tabIndex", "-1")), G.current && J.current.focus()), () => {
      R || (z.current && z.current.focus && (k.current = !0, z.current.focus()), z.current = null);
    };
  }, [L]), Q.useEffect(() => {
    if (!L || !J.current)
      return;
    const j = ri(J.current), I = (Z) => {
      ie.current = Z, !(C || !g() || Z.key !== "Tab") && j.activeElement === J.current && Z.shiftKey && (k.current = !0, Y.current && Y.current.focus());
    }, ee = () => {
      const Z = J.current;
      if (Z === null)
        return;
      if (!j.hasFocus() || !g() || k.current) {
        k.current = !1;
        return;
      }
      if (Z.contains(j.activeElement) || C && j.activeElement !== D.current && j.activeElement !== Y.current)
        return;
      if (j.activeElement !== q.current)
        q.current = null;
      else if (q.current !== null)
        return;
      if (!G.current)
        return;
      let Ee = [];
      if ((j.activeElement === D.current || j.activeElement === Y.current) && (Ee = x(J.current)), Ee.length > 0) {
        var ke, Ue;
        const Le = !!((ke = ie.current) != null && ke.shiftKey && ((Ue = ie.current) == null ? void 0 : Ue.key) === "Tab"), ye = Ee[0], oe = Ee[Ee.length - 1];
        typeof ye != "string" && typeof oe != "string" && (Le ? oe.focus() : ye.focus());
      } else
        Z.focus();
    };
    j.addEventListener("focusin", ee), j.addEventListener("keydown", I, !0);
    const ne = setInterval(() => {
      j.activeElement && j.activeElement.tagName === "BODY" && ee();
    }, 50);
    return () => {
      clearInterval(ne), j.removeEventListener("focusin", ee), j.removeEventListener("keydown", I, !0);
    };
  }, [y, C, R, g, L, x]);
  const ve = (j) => {
    z.current === null && (z.current = j.relatedTarget), G.current = !0, q.current = j.target;
    const I = v.props.onFocus;
    I && I(j);
  }, me = (j) => {
    z.current === null && (z.current = j.relatedTarget), G.current = !0;
  };
  return /* @__PURE__ */ he.jsxs(Q.Fragment, {
    children: [/* @__PURE__ */ he.jsx("div", {
      tabIndex: L ? 0 : -1,
      onFocus: me,
      ref: D,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ Q.cloneElement(v, {
      ref: se,
      onFocus: ve
    }), /* @__PURE__ */ he.jsx("div", {
      tabIndex: L ? 0 : -1,
      onFocus: me,
      ref: Y,
      "data-testid": "sentinelEnd"
    })]
  });
}
process.env.NODE_ENV !== "production" && (ky.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * A single child content element.
   */
  children: fv,
  /**
   * If `true`, the focus trap will not automatically shift focus to itself when it opens, and
   * replace it to the last focused element when it closes.
   * This also works correctly with any focus trap children that have the `disableAutoFocus` prop.
   *
   * Generally this should never be set to `true` as it makes the focus trap less
   * accessible to assistive technologies, like screen readers.
   * @default false
   */
  disableAutoFocus: s.bool,
  /**
   * If `true`, the focus trap will not prevent focus from leaving the focus trap while open.
   *
   * Generally this should never be set to `true` as it makes the focus trap less
   * accessible to assistive technologies, like screen readers.
   * @default false
   */
  disableEnforceFocus: s.bool,
  /**
   * If `true`, the focus trap will not restore focus to previously focused element once
   * focus trap is hidden or unmounted.
   * @default false
   */
  disableRestoreFocus: s.bool,
  /**
   * Returns an array of ordered tabbable nodes (i.e. in tab order) within the root.
   * For instance, you can provide the "tabbable" npm dependency.
   * @param {HTMLElement} root
   */
  getTabbable: s.func,
  /**
   * This prop extends the `open` prop.
   * It allows to toggle the open state without having to wait for a rerender when changing the `open` prop.
   * This prop should be memoized.
   * It can be used to support multiple focus trap mounted at the same time.
   * @default function defaultIsEnabled(): boolean {
   *   return true;
   * }
   */
  isEnabled: s.func,
  /**
   * If `true`, focus is locked.
   */
  open: s.bool.isRequired
});
process.env.NODE_ENV !== "production" && (ky.propTypes = tR(ky.propTypes));
function u_(f) {
  return typeof f == "function" ? f() : f;
}
function s_(f) {
  return f ? f.props.hasOwnProperty("in") : !1;
}
const c_ = new t_();
function f_(f) {
  const {
    container: v,
    disableEscapeKeyDown: y = !1,
    disableScrollLock: C = !1,
    // @ts-ignore internal logic - Base UI supports the manager as a prop too
    manager: R = c_,
    closeAfterTransition: x = !1,
    onTransitionEnter: g,
    onTransitionExited: L,
    children: k,
    onClose: D,
    open: Y,
    rootRef: z
  } = f, q = Q.useRef({}), G = Q.useRef(null), J = Q.useRef(null), se = ai(J, z), [ie, ve] = Q.useState(!Y), me = s_(k);
  let j = !0;
  (f["aria-hidden"] === "false" || f["aria-hidden"] === !1) && (j = !1);
  const I = () => ri(G.current), ee = () => (q.current.modalRef = J.current, q.current.mount = G.current, q.current), ne = () => {
    R.mount(ee(), {
      disableScrollLock: C
    }), J.current && (J.current.scrollTop = 0);
  }, Z = x0(() => {
    const xe = u_(v) || I().body;
    R.add(ee(), xe), J.current && ne();
  }), Ee = Q.useCallback(() => R.isTopModal(ee()), [R]), ke = x0((xe) => {
    G.current = xe, xe && (Y && Ee() ? ne() : J.current && lv(J.current, j));
  }), Ue = Q.useCallback(() => {
    R.remove(ee(), j);
  }, [j, R]);
  Q.useEffect(() => () => {
    Ue();
  }, [Ue]), Q.useEffect(() => {
    Y ? Z() : (!me || !x) && Ue();
  }, [Y, Ue, me, x, Z]);
  const Le = (xe) => (ze) => {
    var W;
    (W = xe.onKeyDown) == null || W.call(xe, ze), !(ze.key !== "Escape" || ze.which === 229 || // Wait until IME is settled.
    !Ee()) && (y || (ze.stopPropagation(), D && D(ze, "escapeKeyDown")));
  }, ye = (xe) => (ze) => {
    var W;
    (W = xe.onClick) == null || W.call(xe, ze), ze.target === ze.currentTarget && D && D(ze, "backdropClick");
  };
  return {
    getRootProps: (xe = {}) => {
      const ze = oR(f);
      delete ze.onTransitionEnter, delete ze.onTransitionExited;
      const W = P({}, ze, xe);
      return P({
        role: "presentation"
      }, W, {
        onKeyDown: Le(W),
        ref: se
      });
    },
    getBackdropProps: (xe = {}) => {
      const ze = xe;
      return P({
        "aria-hidden": !0
      }, ze, {
        onClick: ye(ze),
        open: Y
      });
    },
    getTransitionProps: () => {
      const xe = () => {
        ve(!1), g && g();
      }, ze = () => {
        ve(!0), L && L(), x && Ue();
      };
      return {
        onEnter: ET(xe, k == null ? void 0 : k.props.onEnter),
        onExited: ET(ze, k == null ? void 0 : k.props.onExited)
      };
    },
    rootRef: se,
    portalRef: ke,
    isTopModal: Ee,
    exited: ie,
    hasTransition: me
  };
}
function d_(f) {
  return Un("MuiModal", f);
}
Vn("MuiModal", ["root", "hidden", "backdrop"]);
const p_ = ["BackdropComponent", "BackdropProps", "classes", "className", "closeAfterTransition", "children", "container", "component", "components", "componentsProps", "disableAutoFocus", "disableEnforceFocus", "disableEscapeKeyDown", "disablePortal", "disableRestoreFocus", "disableScrollLock", "hideBackdrop", "keepMounted", "onBackdropClick", "onClose", "onTransitionEnter", "onTransitionExited", "open", "slotProps", "slots", "theme"], v_ = (f) => {
  const {
    open: v,
    exited: y,
    classes: C
  } = f;
  return zn({
    root: ["root", !v && y && "hidden"],
    backdrop: ["backdrop"]
  }, d_, C);
}, h_ = ut("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, !y.open && y.exited && v.hidden];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  position: "fixed",
  zIndex: (f.vars || f).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0
}, !v.open && v.exited && {
  visibility: "hidden"
})), m_ = ut(hR, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (f, v) => v.backdrop
})({
  zIndex: -1
}), yR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x, g, L, k;
  const D = rr({
    name: "MuiModal",
    props: v
  }), {
    BackdropComponent: Y = m_,
    BackdropProps: z,
    className: q,
    closeAfterTransition: G = !1,
    children: J,
    container: se,
    component: ie,
    components: ve = {},
    componentsProps: me = {},
    disableAutoFocus: j = !1,
    disableEnforceFocus: I = !1,
    disableEscapeKeyDown: ee = !1,
    disablePortal: ne = !1,
    disableRestoreFocus: Z = !1,
    disableScrollLock: Ee = !1,
    hideBackdrop: ke = !1,
    keepMounted: Ue = !1,
    onBackdropClick: Le,
    open: ye,
    slotProps: oe,
    slots: be
    // eslint-disable-next-line react/prop-types
  } = D, Se = Et(D, p_), xe = P({}, D, {
    closeAfterTransition: G,
    disableAutoFocus: j,
    disableEnforceFocus: I,
    disableEscapeKeyDown: ee,
    disablePortal: ne,
    disableRestoreFocus: Z,
    disableScrollLock: Ee,
    hideBackdrop: ke,
    keepMounted: Ue
  }), {
    getRootProps: ze,
    getBackdropProps: W,
    getTransitionProps: de,
    portalRef: pe,
    isTopModal: at,
    exited: Xe,
    hasTransition: Tt
  } = f_(P({}, xe, {
    rootRef: y
  })), it = P({}, xe, {
    exited: Xe
  }), jt = v_(it), mt = {};
  if (J.props.tabIndex === void 0 && (mt.tabIndex = "-1"), Tt) {
    const {
      onEnter: Ge,
      onExited: nt
    } = de();
    mt.onEnter = Ge, mt.onExited = nt;
  }
  const Ht = (C = (R = be == null ? void 0 : be.root) != null ? R : ve.Root) != null ? C : h_, $t = (x = (g = be == null ? void 0 : be.backdrop) != null ? g : ve.Backdrop) != null ? x : Y, an = (L = oe == null ? void 0 : oe.root) != null ? L : me.root, cn = (k = oe == null ? void 0 : oe.backdrop) != null ? k : me.backdrop, Ze = Nf({
    elementType: Ht,
    externalSlotProps: an,
    externalForwardedProps: Se,
    getSlotProps: ze,
    additionalProps: {
      ref: y,
      as: ie
    },
    ownerState: it,
    className: rn(q, an == null ? void 0 : an.className, jt == null ? void 0 : jt.root, !it.open && it.exited && (jt == null ? void 0 : jt.hidden))
  }), Rt = Nf({
    elementType: $t,
    externalSlotProps: cn,
    additionalProps: z,
    getSlotProps: (Ge) => W(P({}, Ge, {
      onClick: (nt) => {
        Le && Le(nt), Ge != null && Ge.onClick && Ge.onClick(nt);
      }
    })),
    className: rn(cn == null ? void 0 : cn.className, z == null ? void 0 : z.className, jt == null ? void 0 : jt.backdrop),
    ownerState: it
  });
  return !Ue && !ye && (!Tt || Xe) ? null : /* @__PURE__ */ he.jsx(Ry, {
    ref: pe,
    container: se,
    disablePortal: ne,
    children: /* @__PURE__ */ he.jsxs(Ht, P({}, Ze, {
      children: [!ke && Y ? /* @__PURE__ */ he.jsx($t, P({}, Rt)) : null, /* @__PURE__ */ he.jsx(ky, {
        disableEnforceFocus: I,
        disableAutoFocus: j,
        disableRestoreFocus: Z,
        isEnabled: at,
        open: ye,
        children: /* @__PURE__ */ Q.cloneElement(J, mt)
      })]
    }))
  });
});
process.env.NODE_ENV !== "production" && (yR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * A backdrop component. This prop enables custom backdrop rendering.
   * @deprecated Use `slots.backdrop` instead. While this prop currently works, it will be removed in the next major version.
   * Use the `slots.backdrop` prop to make your application ready for the next version of Material UI.
   * @default styled(Backdrop, {
   *   name: 'MuiModal',
   *   slot: 'Backdrop',
   *   overridesResolver: (props, styles) => {
   *     return styles.backdrop;
   *   },
   * })({
   *   zIndex: -1,
   * })
   */
  BackdropComponent: s.elementType,
  /**
   * Props applied to the [`Backdrop`](/material-ui/api/backdrop/) element.
   * @deprecated Use `slotProps.backdrop` instead.
   */
  BackdropProps: s.object,
  /**
   * A single child content element.
   */
  children: fv.isRequired,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * When set to true the Modal waits until a nested Transition is completed before closing.
   * @default false
   */
  closeAfterTransition: s.bool,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Backdrop: s.elementType,
    Root: s.elementType
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `slotProps` prop.
   * It's recommended to use the `slotProps` prop instead, as `componentsProps` will be deprecated in the future.
   *
   * @default {}
   */
  componentsProps: s.shape({
    backdrop: s.oneOfType([s.func, s.object]),
    root: s.oneOfType([s.func, s.object])
  }),
  /**
   * An HTML element or function that returns one.
   * The `container` will have the portal children appended to it.
   *
   * You can also provide a callback, which is called in a React layout effect.
   * This lets you set the container from a ref, and also makes server-side rendering possible.
   *
   * By default, it uses the body of the top-level document object,
   * so it's simply `document.body` most of the time.
   */
  container: s.oneOfType([cv, s.func]),
  /**
   * If `true`, the modal will not automatically shift focus to itself when it opens, and
   * replace it to the last focused element when it closes.
   * This also works correctly with any modal children that have the `disableAutoFocus` prop.
   *
   * Generally this should never be set to `true` as it makes the modal less
   * accessible to assistive technologies, like screen readers.
   * @default false
   */
  disableAutoFocus: s.bool,
  /**
   * If `true`, the modal will not prevent focus from leaving the modal while open.
   *
   * Generally this should never be set to `true` as it makes the modal less
   * accessible to assistive technologies, like screen readers.
   * @default false
   */
  disableEnforceFocus: s.bool,
  /**
   * If `true`, hitting escape will not fire the `onClose` callback.
   * @default false
   */
  disableEscapeKeyDown: s.bool,
  /**
   * The `children` will be under the DOM hierarchy of the parent component.
   * @default false
   */
  disablePortal: s.bool,
  /**
   * If `true`, the modal will not restore focus to previously focused element once
   * modal is hidden or unmounted.
   * @default false
   */
  disableRestoreFocus: s.bool,
  /**
   * Disable the scroll lock behavior.
   * @default false
   */
  disableScrollLock: s.bool,
  /**
   * If `true`, the backdrop is not rendered.
   * @default false
   */
  hideBackdrop: s.bool,
  /**
   * Always keep the children in the DOM.
   * This prop can be useful in SEO situation or
   * when you want to maximize the responsiveness of the Modal.
   * @default false
   */
  keepMounted: s.bool,
  /**
   * Callback fired when the backdrop is clicked.
   * @deprecated Use the `onClose` prop with the `reason` argument to handle the `backdropClick` events.
   */
  onBackdropClick: s.func,
  /**
   * Callback fired when the component requests to be closed.
   * The `reason` parameter can optionally be used to control the response to `onClose`.
   *
   * @param {object} event The event source of the callback.
   * @param {string} reason Can be: `"escapeKeyDown"`, `"backdropClick"`.
   */
  onClose: s.func,
  /**
   * A function called when a transition enters.
   */
  onTransitionEnter: s.func,
  /**
   * A function called when a transition has exited.
   */
  onTransitionExited: s.func,
  /**
   * If `true`, the component is shown.
   */
  open: s.bool.isRequired,
  /**
   * The props used for each slot inside the Modal.
   * @default {}
   */
  slotProps: s.shape({
    backdrop: s.oneOfType([s.func, s.object]),
    root: s.oneOfType([s.func, s.object])
  }),
  /**
   * The components used for each slot inside the Modal.
   * Either a string to use a HTML element or a component.
   * @default {}
   */
  slots: s.shape({
    backdrop: s.elementType,
    root: s.elementType
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object])
});
function y_(f) {
  return Un("MuiDivider", f);
}
Vn("MuiDivider", ["root", "absolute", "fullWidth", "inset", "middle", "flexItem", "light", "vertical", "withChildren", "withChildrenVertical", "textAlignRight", "textAlignLeft", "wrapper", "wrapperVertical"]);
const g_ = ["absolute", "children", "className", "component", "flexItem", "light", "orientation", "role", "textAlign", "variant"], S_ = (f) => {
  const {
    absolute: v,
    children: y,
    classes: C,
    flexItem: R,
    light: x,
    orientation: g,
    textAlign: L,
    variant: k
  } = f;
  return zn({
    root: ["root", v && "absolute", k, x && "light", g === "vertical" && "vertical", R && "flexItem", y && "withChildren", y && g === "vertical" && "withChildrenVertical", L === "right" && g !== "vertical" && "textAlignRight", L === "left" && g !== "vertical" && "textAlignLeft"],
    wrapper: ["wrapper", g === "vertical" && "wrapperVertical"]
  }, y_, C);
}, b_ = ut("div", {
  name: "MuiDivider",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, y.absolute && v.absolute, v[y.variant], y.light && v.light, y.orientation === "vertical" && v.vertical, y.flexItem && v.flexItem, y.children && v.withChildren, y.children && y.orientation === "vertical" && v.withChildrenVertical, y.textAlign === "right" && y.orientation !== "vertical" && v.textAlignRight, y.textAlign === "left" && y.orientation !== "vertical" && v.textAlignLeft];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  margin: 0,
  // Reset browser default style.
  flexShrink: 0,
  borderWidth: 0,
  borderStyle: "solid",
  borderColor: (f.vars || f).palette.divider,
  borderBottomWidth: "thin"
}, v.absolute && {
  position: "absolute",
  bottom: 0,
  left: 0,
  width: "100%"
}, v.light && {
  borderColor: f.vars ? `rgba(${f.vars.palette.dividerChannel} / 0.08)` : sv(f.palette.divider, 0.08)
}, v.variant === "inset" && {
  marginLeft: 72
}, v.variant === "middle" && v.orientation === "horizontal" && {
  marginLeft: f.spacing(2),
  marginRight: f.spacing(2)
}, v.variant === "middle" && v.orientation === "vertical" && {
  marginTop: f.spacing(1),
  marginBottom: f.spacing(1)
}, v.orientation === "vertical" && {
  height: "100%",
  borderBottomWidth: 0,
  borderRightWidth: "thin"
}, v.flexItem && {
  alignSelf: "stretch",
  height: "auto"
}), ({
  ownerState: f
}) => P({}, f.children && {
  display: "flex",
  whiteSpace: "nowrap",
  textAlign: "center",
  border: 0,
  borderTopStyle: "solid",
  borderLeftStyle: "solid",
  "&::before, &::after": {
    content: '""',
    alignSelf: "center"
  }
}), ({
  theme: f,
  ownerState: v
}) => P({}, v.children && v.orientation !== "vertical" && {
  "&::before, &::after": {
    width: "100%",
    borderTop: `thin solid ${(f.vars || f).palette.divider}`,
    borderTopStyle: "inherit"
  }
}), ({
  theme: f,
  ownerState: v
}) => P({}, v.children && v.orientation === "vertical" && {
  flexDirection: "column",
  "&::before, &::after": {
    height: "100%",
    borderLeft: `thin solid ${(f.vars || f).palette.divider}`,
    borderLeftStyle: "inherit"
  }
}), ({
  ownerState: f
}) => P({}, f.textAlign === "right" && f.orientation !== "vertical" && {
  "&::before": {
    width: "90%"
  },
  "&::after": {
    width: "10%"
  }
}, f.textAlign === "left" && f.orientation !== "vertical" && {
  "&::before": {
    width: "10%"
  },
  "&::after": {
    width: "90%"
  }
})), E_ = ut("span", {
  name: "MuiDivider",
  slot: "Wrapper",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.wrapper, y.orientation === "vertical" && v.wrapperVertical];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  display: "inline-block",
  paddingLeft: `calc(${f.spacing(1)} * 1.2)`,
  paddingRight: `calc(${f.spacing(1)} * 1.2)`
}, v.orientation === "vertical" && {
  paddingTop: `calc(${f.spacing(1)} * 1.2)`,
  paddingBottom: `calc(${f.spacing(1)} * 1.2)`
})), L0 = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiDivider"
  }), {
    absolute: R = !1,
    children: x,
    className: g,
    component: L = x ? "div" : "hr",
    flexItem: k = !1,
    light: D = !1,
    orientation: Y = "horizontal",
    role: z = L !== "hr" ? "separator" : void 0,
    textAlign: q = "center",
    variant: G = "fullWidth"
  } = C, J = Et(C, g_), se = P({}, C, {
    absolute: R,
    component: L,
    flexItem: k,
    light: D,
    orientation: Y,
    role: z,
    textAlign: q,
    variant: G
  }), ie = S_(se);
  return /* @__PURE__ */ he.jsx(b_, P({
    as: L,
    className: rn(ie.root, g),
    role: z,
    ref: y,
    ownerState: se
  }, J, {
    children: x ? /* @__PURE__ */ he.jsx(E_, {
      className: ie.wrapper,
      ownerState: se,
      children: x
    }) : null
  }));
});
L0.muiSkipListHighlight = !0;
process.env.NODE_ENV !== "production" && (L0.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Absolutely position the element.
   * @default false
   */
  absolute: s.bool,
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * If `true`, a vertical divider will have the correct height when used in flex container.
   * (By default, a vertical divider will have a calculated height of `0px` if it is the child of a flex container.)
   * @default false
   */
  flexItem: s.bool,
  /**
   * If `true`, the divider will have a lighter color.
   * @default false
   * @deprecated Use <Divider sx={{ opacity: 0.6 }} /> (or any opacity or color) instead. [How to migrate](/material-ui/migration/migrating-from-deprecated-apis/)
   */
  light: s.bool,
  /**
   * The component orientation.
   * @default 'horizontal'
   */
  orientation: s.oneOf(["horizontal", "vertical"]),
  /**
   * @ignore
   */
  role: s.string,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The text alignment.
   * @default 'center'
   */
  textAlign: s.oneOf(["center", "left", "right"]),
  /**
   * The variant to use.
   * @default 'fullWidth'
   */
  variant: s.oneOfType([s.oneOf(["fullWidth", "inset", "middle"]), s.string])
});
const C_ = ["disableUnderline", "components", "componentsProps", "fullWidth", "hiddenLabel", "inputComponent", "multiline", "slotProps", "slots", "type"], x_ = (f) => {
  const {
    classes: v,
    disableUnderline: y
  } = f, R = zn({
    root: ["root", !y && "underline"],
    input: ["input"]
  }, PM, v);
  return P({}, v, R);
}, T_ = ut(Ly, {
  shouldForwardProp: (f) => vo(f) || f === "classes",
  name: "MuiFilledInput",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [...My(f, v), !y.disableUnderline && v.underline];
  }
})(({
  theme: f,
  ownerState: v
}) => {
  var y;
  const C = f.palette.mode === "light", R = C ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)", x = C ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.09)", g = C ? "rgba(0, 0, 0, 0.09)" : "rgba(255, 255, 255, 0.13)", L = C ? "rgba(0, 0, 0, 0.12)" : "rgba(255, 255, 255, 0.12)";
  return P({
    position: "relative",
    backgroundColor: f.vars ? f.vars.palette.FilledInput.bg : x,
    borderTopLeftRadius: (f.vars || f).shape.borderRadius,
    borderTopRightRadius: (f.vars || f).shape.borderRadius,
    transition: f.transitions.create("background-color", {
      duration: f.transitions.duration.shorter,
      easing: f.transitions.easing.easeOut
    }),
    "&:hover": {
      backgroundColor: f.vars ? f.vars.palette.FilledInput.hoverBg : g,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: f.vars ? f.vars.palette.FilledInput.bg : x
      }
    },
    [`&.${Rs.focused}`]: {
      backgroundColor: f.vars ? f.vars.palette.FilledInput.bg : x
    },
    [`&.${Rs.disabled}`]: {
      backgroundColor: f.vars ? f.vars.palette.FilledInput.disabledBg : L
    }
  }, !v.disableUnderline && {
    "&::after": {
      borderBottom: `2px solid ${(y = (f.vars || f).palette[v.color || "primary"]) == null ? void 0 : y.main}`,
      left: 0,
      bottom: 0,
      // Doing the other way around crash on IE11 "''" https://github.com/cssinjs/jss/issues/242
      content: '""',
      position: "absolute",
      right: 0,
      transform: "scaleX(0)",
      transition: f.transitions.create("transform", {
        duration: f.transitions.duration.shorter,
        easing: f.transitions.easing.easeOut
      }),
      pointerEvents: "none"
      // Transparent to the hover style.
    },
    [`&.${Rs.focused}:after`]: {
      // translateX(0) is a workaround for Safari transform scale bug
      // See https://github.com/mui/material-ui/issues/31766
      transform: "scaleX(1) translateX(0)"
    },
    [`&.${Rs.error}`]: {
      "&::before, &::after": {
        borderBottomColor: (f.vars || f).palette.error.main
      }
    },
    "&::before": {
      borderBottom: `1px solid ${f.vars ? `rgba(${f.vars.palette.common.onBackgroundChannel} / ${f.vars.opacity.inputUnderline})` : R}`,
      left: 0,
      bottom: 0,
      // Doing the other way around crash on IE11 "''" https://github.com/cssinjs/jss/issues/242
      content: '"\\00a0"',
      position: "absolute",
      right: 0,
      transition: f.transitions.create("border-bottom-color", {
        duration: f.transitions.duration.shorter
      }),
      pointerEvents: "none"
      // Transparent to the hover style.
    },
    [`&:hover:not(.${Rs.disabled}, .${Rs.error}):before`]: {
      borderBottom: `1px solid ${(f.vars || f).palette.text.primary}`
    },
    [`&.${Rs.disabled}:before`]: {
      borderBottomStyle: "dotted"
    }
  }, v.startAdornment && {
    paddingLeft: 12
  }, v.endAdornment && {
    paddingRight: 12
  }, v.multiline && P({
    padding: "25px 12px 8px"
  }, v.size === "small" && {
    paddingTop: 21,
    paddingBottom: 4
  }, v.hiddenLabel && {
    paddingTop: 16,
    paddingBottom: 17
  }, v.hiddenLabel && v.size === "small" && {
    paddingTop: 8,
    paddingBottom: 9
  }));
}), R_ = ut(zy, {
  name: "MuiFilledInput",
  slot: "Input",
  overridesResolver: _y
})(({
  theme: f,
  ownerState: v
}) => P({
  paddingTop: 25,
  paddingRight: 12,
  paddingBottom: 8,
  paddingLeft: 12
}, !f.vars && {
  "&:-webkit-autofill": {
    WebkitBoxShadow: f.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
    WebkitTextFillColor: f.palette.mode === "light" ? null : "#fff",
    caretColor: f.palette.mode === "light" ? null : "#fff",
    borderTopLeftRadius: "inherit",
    borderTopRightRadius: "inherit"
  }
}, f.vars && {
  "&:-webkit-autofill": {
    borderTopLeftRadius: "inherit",
    borderTopRightRadius: "inherit"
  },
  [f.getColorSchemeSelector("dark")]: {
    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #266798 inset",
      WebkitTextFillColor: "#fff",
      caretColor: "#fff"
    }
  }
}, v.size === "small" && {
  paddingTop: 21,
  paddingBottom: 4
}, v.hiddenLabel && {
  paddingTop: 16,
  paddingBottom: 17
}, v.startAdornment && {
  paddingLeft: 0
}, v.endAdornment && {
  paddingRight: 0
}, v.hiddenLabel && v.size === "small" && {
  paddingTop: 8,
  paddingBottom: 9
}, v.multiline && {
  paddingTop: 0,
  paddingBottom: 0,
  paddingLeft: 0,
  paddingRight: 0
})), Ay = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x, g;
  const L = rr({
    props: v,
    name: "MuiFilledInput"
  }), {
    components: k = {},
    componentsProps: D,
    fullWidth: Y = !1,
    // declare here to prevent spreading to DOM
    inputComponent: z = "input",
    multiline: q = !1,
    slotProps: G,
    slots: J = {},
    type: se = "text"
  } = L, ie = Et(L, C_), ve = P({}, L, {
    fullWidth: Y,
    inputComponent: z,
    multiline: q,
    type: se
  }), me = x_(L), j = {
    root: {
      ownerState: ve
    },
    input: {
      ownerState: ve
    }
  }, I = G ?? D ? Dy(j, G ?? D) : j, ee = (C = (R = J.root) != null ? R : k.Root) != null ? C : T_, ne = (x = (g = J.input) != null ? g : k.Input) != null ? x : R_;
  return /* @__PURE__ */ he.jsx(Uy, P({
    slots: {
      root: ee,
      input: ne
    },
    componentsProps: I,
    fullWidth: Y,
    inputComponent: z,
    multiline: q,
    ref: y,
    type: se
  }, ie, {
    classes: me
  }));
});
process.env.NODE_ENV !== "production" && (Ay.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * This prop helps users to fill forms faster, especially on mobile devices.
   * The name can be confusing, as it's more like an autofill.
   * You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
   */
  autoComplete: s.string,
  /**
   * If `true`, the `input` element is focused during the first mount.
   */
  autoFocus: s.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * The prop defaults to the value (`'primary'`) inherited from the parent FormControl component.
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary"]), s.string]),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Input: s.elementType,
    Root: s.elementType
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `slotProps` prop.
   * It's recommended to use the `slotProps` prop instead, as `componentsProps` will be deprecated in the future.
   *
   * @default {}
   */
  componentsProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the component is disabled.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  disabled: s.bool,
  /**
   * If `true`, the input will not have an underline.
   */
  disableUnderline: s.bool,
  /**
   * End `InputAdornment` for this component.
   */
  endAdornment: s.node,
  /**
   * If `true`, the `input` will indicate an error.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  error: s.bool,
  /**
   * If `true`, the `input` will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * If `true`, the label is hidden.
   * This is used to increase density for a `FilledInput`.
   * Be sure to add `aria-label` to the `input` element.
   * @default false
   */
  hiddenLabel: s.bool,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * The component used for the `input` element.
   * Either a string to use a HTML element or a component.
   * @default 'input'
   */
  inputComponent: s.elementType,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   * @default {}
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   * The prop defaults to the value (`'none'`) inherited from the parent FormControl component.
   */
  margin: s.oneOf(["dense", "none"]),
  /**
   * Maximum number of rows to display when multiline option is set to true.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display when multiline option is set to true.
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * If `true`, a [TextareaAutosize](/material-ui/react-textarea-autosize/) element is rendered.
   * @default false
   */
  multiline: s.bool,
  /**
   * Name attribute of the `input` element.
   */
  name: s.string,
  /**
   * Callback fired when the value is changed.
   *
   * @param {React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * The short hint displayed in the `input` before the user enters a value.
   */
  placeholder: s.string,
  /**
   * It prevents the user from changing the value of the field
   * (not from interacting with the field).
   */
  readOnly: s.bool,
  /**
   * If `true`, the `input` element is required.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  required: s.bool,
  /**
   * Number of rows to display when multiline option is set to true.
   */
  rows: s.oneOfType([s.number, s.string]),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `componentsProps` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slotProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: s.shape({
    input: s.elementType,
    root: s.elementType
  }),
  /**
   * Start `InputAdornment` for this component.
   */
  startAdornment: s.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types).
   * @default 'text'
   */
  type: s.string,
  /**
   * The value of the `input` element, required for a controlled component.
   */
  value: s.any
});
Ay.muiName = "Input";
function w_(f) {
  return Un("MuiFormControl", f);
}
Vn("MuiFormControl", ["root", "marginNone", "marginNormal", "marginDense", "fullWidth", "disabled"]);
const k_ = ["children", "className", "color", "component", "disabled", "error", "focused", "fullWidth", "hiddenLabel", "margin", "required", "size", "variant"], O_ = (f) => {
  const {
    classes: v,
    margin: y,
    fullWidth: C
  } = f, R = {
    root: ["root", y !== "none" && `margin${gn(y)}`, C && "fullWidth"]
  };
  return zn(R, w_, v);
}, D_ = ut("div", {
  name: "MuiFormControl",
  slot: "Root",
  overridesResolver: ({
    ownerState: f
  }, v) => P({}, v.root, v[`margin${gn(f.margin)}`], f.fullWidth && v.fullWidth)
})(({
  ownerState: f
}) => P({
  display: "inline-flex",
  flexDirection: "column",
  position: "relative",
  // Reset fieldset default style.
  minWidth: 0,
  padding: 0,
  margin: 0,
  border: 0,
  verticalAlign: "top"
}, f.margin === "normal" && {
  marginTop: 16,
  marginBottom: 8
}, f.margin === "dense" && {
  marginTop: 8,
  marginBottom: 4
}, f.fullWidth && {
  width: "100%"
})), gR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiFormControl"
  }), {
    children: R,
    className: x,
    color: g = "primary",
    component: L = "div",
    disabled: k = !1,
    error: D = !1,
    focused: Y,
    fullWidth: z = !1,
    hiddenLabel: q = !1,
    margin: G = "none",
    required: J = !1,
    size: se = "medium",
    variant: ie = "outlined"
  } = C, ve = Et(C, k_), me = P({}, C, {
    color: g,
    component: L,
    disabled: k,
    error: D,
    fullWidth: z,
    hiddenLabel: q,
    margin: G,
    required: J,
    size: se,
    variant: ie
  }), j = O_(me), [I, ee] = Q.useState(() => {
    let oe = !1;
    return R && Q.Children.forEach(R, (be) => {
      if (!v0(be, ["Input", "Select"]))
        return;
      const Se = v0(be, ["Select"]) ? be.props.input : be;
      Se && MM(Se.props) && (oe = !0);
    }), oe;
  }), [ne, Z] = Q.useState(() => {
    let oe = !1;
    return R && Q.Children.forEach(R, (be) => {
      v0(be, ["Input", "Select"]) && (wy(be.props, !0) || wy(be.props.inputProps, !0)) && (oe = !0);
    }), oe;
  }), [Ee, ke] = Q.useState(!1);
  k && Ee && ke(!1);
  const Ue = Y !== void 0 && !k ? Y : Ee;
  let Le;
  if (process.env.NODE_ENV !== "production") {
    const oe = Q.useRef(!1);
    Le = () => (oe.current && console.error(["MUI: There are multiple `InputBase` components inside a FormControl.", "This creates visual inconsistencies, only use one `InputBase`."].join(`
`)), oe.current = !0, () => {
      oe.current = !1;
    });
  }
  const ye = Q.useMemo(() => ({
    adornedStart: I,
    setAdornedStart: ee,
    color: g,
    disabled: k,
    error: D,
    filled: ne,
    focused: Ue,
    fullWidth: z,
    hiddenLabel: q,
    size: se,
    onBlur: () => {
      ke(!1);
    },
    onEmpty: () => {
      Z(!1);
    },
    onFilled: () => {
      Z(!0);
    },
    onFocus: () => {
      ke(!0);
    },
    registerEffect: Le,
    required: J,
    variant: ie
  }), [I, g, k, D, ne, Ue, z, q, Le, J, se, ie]);
  return /* @__PURE__ */ he.jsx(Ny.Provider, {
    value: ye,
    children: /* @__PURE__ */ he.jsx(D_, P({
      as: L,
      ownerState: me,
      className: rn(j.root, x),
      ref: y
    }, ve, {
      children: R
    }))
  });
});
process.env.NODE_ENV !== "production" && (gR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'primary'
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary", "error", "info", "success", "warning"]), s.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * If `true`, the label, input and helper text should be displayed in a disabled state.
   * @default false
   */
  disabled: s.bool,
  /**
   * If `true`, the label is displayed in an error state.
   * @default false
   */
  error: s.bool,
  /**
   * If `true`, the component is displayed in focused state.
   */
  focused: s.bool,
  /**
   * If `true`, the component will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * If `true`, the label is hidden.
   * This is used to increase density for a `FilledInput`.
   * Be sure to add `aria-label` to the `input` element.
   * @default false
   */
  hiddenLabel: s.bool,
  /**
   * If `dense` or `normal`, will adjust vertical spacing of this and contained components.
   * @default 'none'
   */
  margin: s.oneOf(["dense", "none", "normal"]),
  /**
   * If `true`, the label will indicate that the `input` is required.
   * @default false
   */
  required: s.bool,
  /**
   * The size of the component.
   * @default 'medium'
   */
  size: s.oneOfType([s.oneOf(["medium", "small"]), s.string]),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The variant to use.
   * @default 'outlined'
   */
  variant: s.oneOf(["filled", "outlined", "standard"])
});
const SR = mM({
  createStyledComponent: ut("div", {
    name: "MuiStack",
    slot: "Root",
    overridesResolver: (f, v) => v.root
  }),
  useThemeProps: (f) => rr({
    props: f,
    name: "MuiStack"
  })
});
process.env.NODE_ENV !== "production" && (SR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * Defines the `flex-direction` style property.
   * It is applied for all screen sizes.
   * @default 'column'
   */
  direction: s.oneOfType([s.oneOf(["column-reverse", "column", "row-reverse", "row"]), s.arrayOf(s.oneOf(["column-reverse", "column", "row-reverse", "row"])), s.object]),
  /**
   * Add an element between each child.
   */
  divider: s.node,
  /**
   * Defines the space between immediate children.
   * @default 0
   */
  spacing: s.oneOfType([s.arrayOf(s.oneOfType([s.number, s.string])), s.number, s.object, s.string]),
  /**
   * The system prop, which allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * If `true`, the CSS flexbox `gap` is used instead of applying `margin` to children.
   *
   * While CSS `gap` removes the [known limitations](https://mui.com/joy-ui/react-stack/#limitations),
   * it is not fully supported in some browsers. We recommend checking https://caniuse.com/?search=flex%20gap before using this flag.
   *
   * To enable this flag globally, follow the [theme's default props](https://mui.com/material-ui/customization/theme-components/#default-props) configuration.
   * @default false
   */
  useFlexGap: s.bool
});
function N_(f) {
  return Un("MuiFormControlLabel", f);
}
const av = Vn("MuiFormControlLabel", ["root", "labelPlacementStart", "labelPlacementTop", "labelPlacementBottom", "disabled", "label", "error", "required", "asterisk"]), M_ = ["checked", "className", "componentsProps", "control", "disabled", "disableTypography", "inputRef", "label", "labelPlacement", "name", "onChange", "required", "slotProps", "value"], __ = (f) => {
  const {
    classes: v,
    disabled: y,
    labelPlacement: C,
    error: R,
    required: x
  } = f, g = {
    root: ["root", y && "disabled", `labelPlacement${gn(C)}`, R && "error", x && "required"],
    label: ["label", y && "disabled"],
    asterisk: ["asterisk", R && "error"]
  };
  return zn(g, N_, v);
}, L_ = ut("label", {
  name: "MuiFormControlLabel",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [{
      [`& .${av.label}`]: v.label
    }, v.root, v[`labelPlacement${gn(y.labelPlacement)}`]];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  display: "inline-flex",
  alignItems: "center",
  cursor: "pointer",
  // For correct alignment with the text.
  verticalAlign: "middle",
  WebkitTapHighlightColor: "transparent",
  marginLeft: -11,
  marginRight: 16,
  // used for row presentation of radio/checkbox
  [`&.${av.disabled}`]: {
    cursor: "default"
  }
}, v.labelPlacement === "start" && {
  flexDirection: "row-reverse",
  marginLeft: 16,
  // used for row presentation of radio/checkbox
  marginRight: -11
}, v.labelPlacement === "top" && {
  flexDirection: "column-reverse",
  marginLeft: 16
}, v.labelPlacement === "bottom" && {
  flexDirection: "column",
  marginLeft: 16
}, {
  [`& .${av.label}`]: {
    [`&.${av.disabled}`]: {
      color: (f.vars || f).palette.text.disabled
    }
  }
})), z_ = ut("span", {
  name: "MuiFormControlLabel",
  slot: "Asterisk",
  overridesResolver: (f, v) => v.asterisk
})(({
  theme: f
}) => ({
  [`&.${av.error}`]: {
    color: (f.vars || f).palette.error.main
  }
})), iv = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R;
  const x = rr({
    props: v,
    name: "MuiFormControlLabel"
  }), {
    className: g,
    componentsProps: L = {},
    control: k,
    disabled: D,
    disableTypography: Y,
    label: z,
    labelPlacement: q = "end",
    required: G,
    slotProps: J = {}
  } = x, se = Et(x, M_), ie = ou(), ve = (C = D ?? k.props.disabled) != null ? C : ie == null ? void 0 : ie.disabled, me = G ?? k.props.required, j = {
    disabled: ve,
    required: me
  };
  ["checked", "name", "onChange", "value", "inputRef"].forEach((ke) => {
    typeof k.props[ke] > "u" && typeof x[ke] < "u" && (j[ke] = x[ke]);
  });
  const I = Ds({
    props: x,
    muiFormControl: ie,
    states: ["error"]
  }), ee = P({}, x, {
    disabled: ve,
    labelPlacement: q,
    required: me,
    error: I.error
  }), ne = __(ee), Z = (R = J.typography) != null ? R : L.typography;
  let Ee = z;
  return Ee != null && Ee.type !== R0 && !Y && (Ee = /* @__PURE__ */ he.jsx(R0, P({
    component: "span"
  }, Z, {
    className: rn(ne.label, Z == null ? void 0 : Z.className),
    children: Ee
  }))), /* @__PURE__ */ he.jsxs(L_, P({
    className: rn(ne.root, g),
    ownerState: ee,
    ref: y
  }, se, {
    children: [/* @__PURE__ */ Q.cloneElement(k, j), me ? /* @__PURE__ */ he.jsxs(SR, {
      display: "block",
      children: [Ee, /* @__PURE__ */ he.jsxs(z_, {
        ownerState: ee,
        "aria-hidden": !0,
        className: ne.asterisk,
        children: [" ", "*"]
      })]
    }) : Ee]
  }));
});
process.env.NODE_ENV !== "production" && (iv.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * If `true`, the component appears selected.
   */
  checked: s.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The props used for each slot inside.
   * @default {}
   */
  componentsProps: s.shape({
    typography: s.object
  }),
  /**
   * A control element. For instance, it can be a `Radio`, a `Switch` or a `Checkbox`.
   */
  control: s.element.isRequired,
  /**
   * If `true`, the control is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the label is rendered as it is passed without an additional typography node.
   */
  disableTypography: s.bool,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * A text or an element to be used in an enclosing label element.
   */
  label: s.node,
  /**
   * The position of the label.
   * @default 'end'
   */
  labelPlacement: s.oneOf(["bottom", "end", "start", "top"]),
  /**
   * @ignore
   */
  name: s.string,
  /**
   * Callback fired when the state is changed.
   *
   * @param {React.SyntheticEvent} event The event source of the callback.
   * You can pull out the new checked state by accessing `event.target.checked` (boolean).
   */
  onChange: s.func,
  /**
   * If `true`, the label will indicate that the `input` is required.
   */
  required: s.bool,
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps: s.shape({
    typography: s.object
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The value of the component.
   */
  value: s.any
});
function U_(f) {
  return Un("MuiFormHelperText", f);
}
const AT = Vn("MuiFormHelperText", ["root", "error", "disabled", "sizeSmall", "sizeMedium", "contained", "focused", "filled", "required"]);
var FT;
const A_ = ["children", "className", "component", "disabled", "error", "filled", "focused", "margin", "required", "variant"], F_ = (f) => {
  const {
    classes: v,
    contained: y,
    size: C,
    disabled: R,
    error: x,
    filled: g,
    focused: L,
    required: k
  } = f, D = {
    root: ["root", R && "disabled", x && "error", C && `size${gn(C)}`, y && "contained", L && "focused", g && "filled", k && "required"]
  };
  return zn(D, U_, v);
}, P_ = ut("p", {
  name: "MuiFormHelperText",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, y.size && v[`size${gn(y.size)}`], y.contained && v.contained, y.filled && v.filled];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  color: (f.vars || f).palette.text.secondary
}, f.typography.caption, {
  textAlign: "left",
  marginTop: 3,
  marginRight: 0,
  marginBottom: 0,
  marginLeft: 0,
  [`&.${AT.disabled}`]: {
    color: (f.vars || f).palette.text.disabled
  },
  [`&.${AT.error}`]: {
    color: (f.vars || f).palette.error.main
  }
}, v.size === "small" && {
  marginTop: 4
}, v.contained && {
  marginLeft: 14,
  marginRight: 14
})), bR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiFormHelperText"
  }), {
    children: R,
    className: x,
    component: g = "p"
  } = C, L = Et(C, A_), k = ou(), D = Ds({
    props: C,
    muiFormControl: k,
    states: ["variant", "size", "disabled", "error", "filled", "focused", "required"]
  }), Y = P({}, C, {
    component: g,
    contained: D.variant === "filled" || D.variant === "outlined",
    variant: D.variant,
    size: D.size,
    disabled: D.disabled,
    error: D.error,
    filled: D.filled,
    focused: D.focused,
    required: D.required
  }), z = F_(Y);
  return /* @__PURE__ */ he.jsx(P_, P({
    as: g,
    ownerState: Y,
    className: rn(z.root, x),
    ref: y
  }, L, {
    children: R === " " ? (
      // notranslate needed while Google Translate will not fix zero-width space issue
      FT || (FT = /* @__PURE__ */ he.jsx("span", {
        className: "notranslate",
        children: "​"
      }))
    ) : R
  }));
});
process.env.NODE_ENV !== "production" && (bR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   *
   * If `' '` is provided, the component reserves one line height for displaying a future message.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * If `true`, the helper text should be displayed in a disabled state.
   */
  disabled: s.bool,
  /**
   * If `true`, helper text should be displayed in an error state.
   */
  error: s.bool,
  /**
   * If `true`, the helper text should use filled classes key.
   */
  filled: s.bool,
  /**
   * If `true`, the helper text should use focused classes key.
   */
  focused: s.bool,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   */
  margin: s.oneOf(["dense"]),
  /**
   * If `true`, the helper text should use required classes key.
   */
  required: s.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The variant to use.
   */
  variant: s.oneOfType([s.oneOf(["filled", "outlined", "standard"]), s.string])
});
function j_(f) {
  return Un("MuiFormLabel", f);
}
const uv = Vn("MuiFormLabel", ["root", "colorSecondary", "focused", "disabled", "error", "filled", "required", "asterisk"]), H_ = ["children", "className", "color", "component", "disabled", "error", "filled", "focused", "required"], V_ = (f) => {
  const {
    classes: v,
    color: y,
    focused: C,
    disabled: R,
    error: x,
    filled: g,
    required: L
  } = f, k = {
    root: ["root", `color${gn(y)}`, R && "disabled", x && "error", g && "filled", C && "focused", L && "required"],
    asterisk: ["asterisk", x && "error"]
  };
  return zn(k, j_, v);
}, B_ = ut("label", {
  name: "MuiFormLabel",
  slot: "Root",
  overridesResolver: ({
    ownerState: f
  }, v) => P({}, v.root, f.color === "secondary" && v.colorSecondary, f.filled && v.filled)
})(({
  theme: f,
  ownerState: v
}) => P({
  color: (f.vars || f).palette.text.secondary
}, f.typography.body1, {
  lineHeight: "1.4375em",
  padding: 0,
  position: "relative",
  [`&.${uv.focused}`]: {
    color: (f.vars || f).palette[v.color].main
  },
  [`&.${uv.disabled}`]: {
    color: (f.vars || f).palette.text.disabled
  },
  [`&.${uv.error}`]: {
    color: (f.vars || f).palette.error.main
  }
})), $_ = ut("span", {
  name: "MuiFormLabel",
  slot: "Asterisk",
  overridesResolver: (f, v) => v.asterisk
})(({
  theme: f
}) => ({
  [`&.${uv.error}`]: {
    color: (f.vars || f).palette.error.main
  }
})), ER = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiFormLabel"
  }), {
    children: R,
    className: x,
    component: g = "label"
  } = C, L = Et(C, H_), k = ou(), D = Ds({
    props: C,
    muiFormControl: k,
    states: ["color", "required", "focused", "disabled", "error", "filled"]
  }), Y = P({}, C, {
    color: D.color || "primary",
    component: g,
    disabled: D.disabled,
    error: D.error,
    filled: D.filled,
    focused: D.focused,
    required: D.required
  }), z = V_(Y);
  return /* @__PURE__ */ he.jsxs(B_, P({
    as: g,
    ownerState: Y,
    className: rn(z.root, x),
    ref: y
  }, L, {
    children: [R, D.required && /* @__PURE__ */ he.jsxs($_, {
      ownerState: Y,
      "aria-hidden": !0,
      className: z.asterisk,
      children: [" ", "*"]
    })]
  }));
});
process.env.NODE_ENV !== "production" && (ER.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   */
  color: s.oneOfType([s.oneOf(["error", "info", "primary", "secondary", "success", "warning"]), s.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: s.elementType,
  /**
   * If `true`, the label should be displayed in a disabled state.
   */
  disabled: s.bool,
  /**
   * If `true`, the label is displayed in an error state.
   */
  error: s.bool,
  /**
   * If `true`, the label should use filled classes key.
   */
  filled: s.bool,
  /**
   * If `true`, the input of this label is focused (used by `FormGroup` components).
   */
  focused: s.bool,
  /**
   * If `true`, the label will indicate that the `input` is required.
   */
  required: s.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object])
});
const I_ = ["addEndListener", "appear", "children", "easing", "in", "onEnter", "onEntered", "onEntering", "onExit", "onExited", "onExiting", "style", "timeout", "TransitionComponent"];
function D0(f) {
  return `scale(${f}, ${f ** 2})`;
}
const W_ = {
  entering: {
    opacity: 1,
    transform: D0(1)
  },
  entered: {
    opacity: 1,
    transform: "none"
  }
}, b0 = typeof navigator < "u" && /^((?!chrome|android).)*(safari|mobile)/i.test(navigator.userAgent) && /(os |version\/)15(.|_)4/i.test(navigator.userAgent), z0 = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    addEndListener: C,
    appear: R = !0,
    children: x,
    easing: g,
    in: L,
    onEnter: k,
    onEntered: D,
    onEntering: Y,
    onExit: z,
    onExited: q,
    onExiting: G,
    style: J,
    timeout: se = "auto",
    // eslint-disable-next-line react/prop-types
    TransitionComponent: ie = ho
  } = v, ve = Et(v, I_), me = zN(), j = Q.useRef(), I = _0(), ee = Q.useRef(null), ne = ai(ee, dv(x), y), Z = (Se) => (xe) => {
    if (Se) {
      const ze = ee.current;
      xe === void 0 ? Se(ze) : Se(ze, xe);
    }
  }, Ee = Z(Y), ke = Z((Se, xe) => {
    cR(Se);
    const {
      duration: ze,
      delay: W,
      easing: de
    } = Ty({
      style: J,
      timeout: se,
      easing: g
    }, {
      mode: "enter"
    });
    let pe;
    se === "auto" ? (pe = I.transitions.getAutoHeightDuration(Se.clientHeight), j.current = pe) : pe = ze, Se.style.transition = [I.transitions.create("opacity", {
      duration: pe,
      delay: W
    }), I.transitions.create("transform", {
      duration: b0 ? pe : pe * 0.666,
      delay: W,
      easing: de
    })].join(","), k && k(Se, xe);
  }), Ue = Z(D), Le = Z(G), ye = Z((Se) => {
    const {
      duration: xe,
      delay: ze,
      easing: W
    } = Ty({
      style: J,
      timeout: se,
      easing: g
    }, {
      mode: "exit"
    });
    let de;
    se === "auto" ? (de = I.transitions.getAutoHeightDuration(Se.clientHeight), j.current = de) : de = xe, Se.style.transition = [I.transitions.create("opacity", {
      duration: de,
      delay: ze
    }), I.transitions.create("transform", {
      duration: b0 ? de : de * 0.666,
      delay: b0 ? ze : ze || de * 0.333,
      easing: W
    })].join(","), Se.style.opacity = 0, Se.style.transform = D0(0.75), z && z(Se);
  }), oe = Z(q), be = (Se) => {
    se === "auto" && me.start(j.current || 0, Se), C && C(ee.current, Se);
  };
  return /* @__PURE__ */ he.jsx(ie, P({
    appear: R,
    in: L,
    nodeRef: ee,
    onEnter: ke,
    onEntered: Ue,
    onEntering: Ee,
    onExit: ye,
    onExited: oe,
    onExiting: Le,
    addEndListener: be,
    timeout: se === "auto" ? null : se
  }, ve, {
    children: (Se, xe) => /* @__PURE__ */ Q.cloneElement(x, P({
      style: P({
        opacity: 0,
        transform: D0(0.75),
        visibility: Se === "exited" && !L ? "hidden" : void 0
      }, W_[Se], J, x.props.style),
      ref: ne
    }, xe))
  }));
});
process.env.NODE_ENV !== "production" && (z0.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Add a custom transition end trigger. Called with the transitioning DOM
   * node and a done callback. Allows for more fine grained transition end
   * logic. Note: Timeouts are still used as a fallback if provided.
   */
  addEndListener: s.func,
  /**
   * Perform the enter transition when it first mounts if `in` is also `true`.
   * Set this to `false` to disable this behavior.
   * @default true
   */
  appear: s.bool,
  /**
   * A single child content element.
   */
  children: fv.isRequired,
  /**
   * The transition timing function.
   * You may specify a single easing or a object containing enter and exit values.
   */
  easing: s.oneOfType([s.shape({
    enter: s.string,
    exit: s.string
  }), s.string]),
  /**
   * If `true`, the component will transition in.
   */
  in: s.bool,
  /**
   * @ignore
   */
  onEnter: s.func,
  /**
   * @ignore
   */
  onEntered: s.func,
  /**
   * @ignore
   */
  onEntering: s.func,
  /**
   * @ignore
   */
  onExit: s.func,
  /**
   * @ignore
   */
  onExited: s.func,
  /**
   * @ignore
   */
  onExiting: s.func,
  /**
   * @ignore
   */
  style: s.object,
  /**
   * The duration for the transition, in milliseconds.
   * You may specify a single timeout for all transitions, or individually with an object.
   *
   * Set to 'auto' to automatically calculate transition time based on height.
   * @default 'auto'
   */
  timeout: s.oneOfType([s.oneOf(["auto"]), s.number, s.shape({
    appear: s.number,
    enter: s.number,
    exit: s.number
  })])
});
z0.muiSupportAuto = !0;
const Y_ = ["disableUnderline", "components", "componentsProps", "fullWidth", "inputComponent", "multiline", "slotProps", "slots", "type"], q_ = (f) => {
  const {
    classes: v,
    disableUnderline: y
  } = f, R = zn({
    root: ["root", !y && "underline"],
    input: ["input"]
  }, AM, v);
  return P({}, v, R);
}, Q_ = ut(Ly, {
  shouldForwardProp: (f) => vo(f) || f === "classes",
  name: "MuiInput",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [...My(f, v), !y.disableUnderline && v.underline];
  }
})(({
  theme: f,
  ownerState: v
}) => {
  let C = f.palette.mode === "light" ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)";
  return f.vars && (C = `rgba(${f.vars.palette.common.onBackgroundChannel} / ${f.vars.opacity.inputUnderline})`), P({
    position: "relative"
  }, v.formControl && {
    "label + &": {
      marginTop: 16
    }
  }, !v.disableUnderline && {
    "&::after": {
      borderBottom: `2px solid ${(f.vars || f).palette[v.color].main}`,
      left: 0,
      bottom: 0,
      // Doing the other way around crash on IE11 "''" https://github.com/cssinjs/jss/issues/242
      content: '""',
      position: "absolute",
      right: 0,
      transform: "scaleX(0)",
      transition: f.transitions.create("transform", {
        duration: f.transitions.duration.shorter,
        easing: f.transitions.easing.easeOut
      }),
      pointerEvents: "none"
      // Transparent to the hover style.
    },
    [`&.${ev.focused}:after`]: {
      // translateX(0) is a workaround for Safari transform scale bug
      // See https://github.com/mui/material-ui/issues/31766
      transform: "scaleX(1) translateX(0)"
    },
    [`&.${ev.error}`]: {
      "&::before, &::after": {
        borderBottomColor: (f.vars || f).palette.error.main
      }
    },
    "&::before": {
      borderBottom: `1px solid ${C}`,
      left: 0,
      bottom: 0,
      // Doing the other way around crash on IE11 "''" https://github.com/cssinjs/jss/issues/242
      content: '"\\00a0"',
      position: "absolute",
      right: 0,
      transition: f.transitions.create("border-bottom-color", {
        duration: f.transitions.duration.shorter
      }),
      pointerEvents: "none"
      // Transparent to the hover style.
    },
    [`&:hover:not(.${ev.disabled}, .${ev.error}):before`]: {
      borderBottom: `2px solid ${(f.vars || f).palette.text.primary}`,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        borderBottom: `1px solid ${C}`
      }
    },
    [`&.${ev.disabled}:before`]: {
      borderBottomStyle: "dotted"
    }
  });
}), G_ = ut(zy, {
  name: "MuiInput",
  slot: "Input",
  overridesResolver: _y
})({}), Fy = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x, g;
  const L = rr({
    props: v,
    name: "MuiInput"
  }), {
    disableUnderline: k,
    components: D = {},
    componentsProps: Y,
    fullWidth: z = !1,
    inputComponent: q = "input",
    multiline: G = !1,
    slotProps: J,
    slots: se = {},
    type: ie = "text"
  } = L, ve = Et(L, Y_), me = q_(L), I = {
    root: {
      ownerState: {
        disableUnderline: k
      }
    }
  }, ee = J ?? Y ? Dy(J ?? Y, I) : I, ne = (C = (R = se.root) != null ? R : D.Root) != null ? C : Q_, Z = (x = (g = se.input) != null ? g : D.Input) != null ? x : G_;
  return /* @__PURE__ */ he.jsx(Uy, P({
    slots: {
      root: ne,
      input: Z
    },
    slotProps: ee,
    fullWidth: z,
    inputComponent: q,
    multiline: G,
    ref: y,
    type: ie
  }, ve, {
    classes: me
  }));
});
process.env.NODE_ENV !== "production" && (Fy.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * This prop helps users to fill forms faster, especially on mobile devices.
   * The name can be confusing, as it's more like an autofill.
   * You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
   */
  autoComplete: s.string,
  /**
   * If `true`, the `input` element is focused during the first mount.
   */
  autoFocus: s.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * The prop defaults to the value (`'primary'`) inherited from the parent FormControl component.
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary"]), s.string]),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Input: s.elementType,
    Root: s.elementType
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `slotProps` prop.
   * It's recommended to use the `slotProps` prop instead, as `componentsProps` will be deprecated in the future.
   *
   * @default {}
   */
  componentsProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the component is disabled.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  disabled: s.bool,
  /**
   * If `true`, the `input` will not have an underline.
   */
  disableUnderline: s.bool,
  /**
   * End `InputAdornment` for this component.
   */
  endAdornment: s.node,
  /**
   * If `true`, the `input` will indicate an error.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  error: s.bool,
  /**
   * If `true`, the `input` will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * The component used for the `input` element.
   * Either a string to use a HTML element or a component.
   * @default 'input'
   */
  inputComponent: s.elementType,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   * @default {}
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   * The prop defaults to the value (`'none'`) inherited from the parent FormControl component.
   */
  margin: s.oneOf(["dense", "none"]),
  /**
   * Maximum number of rows to display when multiline option is set to true.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display when multiline option is set to true.
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * If `true`, a [TextareaAutosize](/material-ui/react-textarea-autosize/) element is rendered.
   * @default false
   */
  multiline: s.bool,
  /**
   * Name attribute of the `input` element.
   */
  name: s.string,
  /**
   * Callback fired when the value is changed.
   *
   * @param {React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * The short hint displayed in the `input` before the user enters a value.
   */
  placeholder: s.string,
  /**
   * It prevents the user from changing the value of the field
   * (not from interacting with the field).
   */
  readOnly: s.bool,
  /**
   * If `true`, the `input` element is required.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  required: s.bool,
  /**
   * Number of rows to display when multiline option is set to true.
   */
  rows: s.oneOfType([s.number, s.string]),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `componentsProps` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slotProps: s.shape({
    input: s.object,
    root: s.object
  }),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: s.shape({
    input: s.elementType,
    root: s.elementType
  }),
  /**
   * Start `InputAdornment` for this component.
   */
  startAdornment: s.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types).
   * @default 'text'
   */
  type: s.string,
  /**
   * The value of the `input` element, required for a controlled component.
   */
  value: s.any
});
Fy.muiName = "Input";
function K_(f) {
  return Un("MuiInputLabel", f);
}
Vn("MuiInputLabel", ["root", "focused", "disabled", "error", "required", "asterisk", "formControl", "sizeSmall", "shrink", "animated", "standard", "filled", "outlined"]);
const X_ = ["disableAnimation", "margin", "shrink", "variant", "className"], Z_ = (f) => {
  const {
    classes: v,
    formControl: y,
    size: C,
    shrink: R,
    disableAnimation: x,
    variant: g,
    required: L
  } = f, k = {
    root: ["root", y && "formControl", !x && "animated", R && "shrink", C && C !== "normal" && `size${gn(C)}`, g],
    asterisk: [L && "asterisk"]
  }, D = zn(k, K_, v);
  return P({}, v, D);
}, J_ = ut(ER, {
  shouldForwardProp: (f) => vo(f) || f === "classes",
  name: "MuiInputLabel",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [{
      [`& .${uv.asterisk}`]: v.asterisk
    }, v.root, y.formControl && v.formControl, y.size === "small" && v.sizeSmall, y.shrink && v.shrink, !y.disableAnimation && v.animated, y.focused && v.focused, v[y.variant]];
  }
})(({
  theme: f,
  ownerState: v
}) => P({
  display: "block",
  transformOrigin: "top left",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: "100%"
}, v.formControl && {
  position: "absolute",
  left: 0,
  top: 0,
  // slight alteration to spec spacing to match visual spec result
  transform: "translate(0, 20px) scale(1)"
}, v.size === "small" && {
  // Compensation for the `Input.inputSizeSmall` style.
  transform: "translate(0, 17px) scale(1)"
}, v.shrink && {
  transform: "translate(0, -1.5px) scale(0.75)",
  transformOrigin: "top left",
  maxWidth: "133%"
}, !v.disableAnimation && {
  transition: f.transitions.create(["color", "transform", "max-width"], {
    duration: f.transitions.duration.shorter,
    easing: f.transitions.easing.easeOut
  })
}, v.variant === "filled" && P({
  // Chrome's autofill feature gives the input field a yellow background.
  // Since the input field is behind the label in the HTML tree,
  // the input field is drawn last and hides the label with an opaque background color.
  // zIndex: 1 will raise the label above opaque background-colors of input.
  zIndex: 1,
  pointerEvents: "none",
  transform: "translate(12px, 16px) scale(1)",
  maxWidth: "calc(100% - 24px)"
}, v.size === "small" && {
  transform: "translate(12px, 13px) scale(1)"
}, v.shrink && P({
  userSelect: "none",
  pointerEvents: "auto",
  transform: "translate(12px, 7px) scale(0.75)",
  maxWidth: "calc(133% - 24px)"
}, v.size === "small" && {
  transform: "translate(12px, 4px) scale(0.75)"
})), v.variant === "outlined" && P({
  // see comment above on filled.zIndex
  zIndex: 1,
  pointerEvents: "none",
  transform: "translate(14px, 16px) scale(1)",
  maxWidth: "calc(100% - 24px)"
}, v.size === "small" && {
  transform: "translate(14px, 9px) scale(1)"
}, v.shrink && {
  userSelect: "none",
  pointerEvents: "auto",
  // Theoretically, we should have (8+5)*2/0.75 = 34px
  // but it feels a better when it bleeds a bit on the left, so 32px.
  maxWidth: "calc(133% - 32px)",
  transform: "translate(14px, -9px) scale(0.75)"
}))), CR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    name: "MuiInputLabel",
    props: v
  }), {
    disableAnimation: R = !1,
    shrink: x,
    className: g
  } = C, L = Et(C, X_), k = ou();
  let D = x;
  typeof D > "u" && k && (D = k.filled || k.focused || k.adornedStart);
  const Y = Ds({
    props: C,
    muiFormControl: k,
    states: ["size", "variant", "required", "focused"]
  }), z = P({}, C, {
    disableAnimation: R,
    formControl: k,
    shrink: D,
    size: Y.size,
    variant: Y.variant,
    required: Y.required,
    focused: Y.focused
  }), q = Z_(z);
  return /* @__PURE__ */ he.jsx(J_, P({
    "data-shrink": D,
    ownerState: z,
    ref: y,
    className: rn(q.root, g)
  }, L, {
    classes: q
  }));
});
process.env.NODE_ENV !== "production" && (CR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   */
  color: s.oneOfType([s.oneOf(["error", "info", "primary", "secondary", "success", "warning"]), s.string]),
  /**
   * If `true`, the transition animation is disabled.
   * @default false
   */
  disableAnimation: s.bool,
  /**
   * If `true`, the component is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the label is displayed in an error state.
   */
  error: s.bool,
  /**
   * If `true`, the `input` of this label is focused.
   */
  focused: s.bool,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   */
  margin: s.oneOf(["dense"]),
  /**
   * if `true`, the label will indicate that the `input` is required.
   */
  required: s.bool,
  /**
   * If `true`, the label is shrunk.
   */
  shrink: s.bool,
  /**
   * The size of the component.
   * @default 'normal'
   */
  size: s.oneOfType([s.oneOf(["normal", "small"]), s.string]),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The variant to use.
   */
  variant: s.oneOf(["filled", "outlined", "standard"])
});
const eL = ["actions", "autoFocus", "autoFocusItem", "children", "className", "disabledItemsFocusable", "disableListWrap", "onKeyDown", "variant"];
function E0(f, v, y) {
  return f === v ? f.firstChild : v && v.nextElementSibling ? v.nextElementSibling : y ? null : f.firstChild;
}
function PT(f, v, y) {
  return f === v ? y ? f.firstChild : f.lastChild : v && v.previousElementSibling ? v.previousElementSibling : y ? null : f.lastChild;
}
function xR(f, v) {
  if (v === void 0)
    return !0;
  let y = f.innerText;
  return y === void 0 && (y = f.textContent), y = y.trim().toLowerCase(), y.length === 0 ? !1 : v.repeating ? y[0] === v.keys[0] : y.indexOf(v.keys.join("")) === 0;
}
function tv(f, v, y, C, R, x) {
  let g = !1, L = R(f, v, v ? y : !1);
  for (; L; ) {
    if (L === f.firstChild) {
      if (g)
        return !1;
      g = !0;
    }
    const k = C ? !1 : L.disabled || L.getAttribute("aria-disabled") === "true";
    if (!L.hasAttribute("tabindex") || !xR(L, x) || k)
      L = R(f, L, y);
    else
      return L.focus(), !0;
  }
  return !1;
}
const TR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    // private
    // eslint-disable-next-line react/prop-types
    actions: C,
    autoFocus: R = !1,
    autoFocusItem: x = !1,
    children: g,
    className: L,
    disabledItemsFocusable: k = !1,
    disableListWrap: D = !1,
    onKeyDown: Y,
    variant: z = "selectedMenu"
  } = v, q = Et(v, eL), G = Q.useRef(null), J = Q.useRef({
    keys: [],
    repeating: !0,
    previousKeyMatched: !0,
    lastTime: null
  });
  Df(() => {
    R && G.current.focus();
  }, [R]), Q.useImperativeHandle(C, () => ({
    adjustStyleForScrollbar: (j, {
      direction: I
    }) => {
      const ee = !G.current.style.width;
      if (j.clientHeight < G.current.clientHeight && ee) {
        const ne = `${nR(ri(j))}px`;
        G.current.style[I === "rtl" ? "paddingLeft" : "paddingRight"] = ne, G.current.style.width = `calc(100% + ${ne})`;
      }
      return G.current;
    }
  }), []);
  const se = (j) => {
    const I = G.current, ee = j.key, ne = ri(I).activeElement;
    if (ee === "ArrowDown")
      j.preventDefault(), tv(I, ne, D, k, E0);
    else if (ee === "ArrowUp")
      j.preventDefault(), tv(I, ne, D, k, PT);
    else if (ee === "Home")
      j.preventDefault(), tv(I, null, D, k, E0);
    else if (ee === "End")
      j.preventDefault(), tv(I, null, D, k, PT);
    else if (ee.length === 1) {
      const Z = J.current, Ee = ee.toLowerCase(), ke = performance.now();
      Z.keys.length > 0 && (ke - Z.lastTime > 500 ? (Z.keys = [], Z.repeating = !0, Z.previousKeyMatched = !0) : Z.repeating && Ee !== Z.keys[0] && (Z.repeating = !1)), Z.lastTime = ke, Z.keys.push(Ee);
      const Ue = ne && !Z.repeating && xR(ne, Z);
      Z.previousKeyMatched && (Ue || tv(I, ne, !1, k, E0, Z)) ? j.preventDefault() : Z.previousKeyMatched = !1;
    }
    Y && Y(j);
  }, ie = ai(G, y);
  let ve = -1;
  Q.Children.forEach(g, (j, I) => {
    if (!/* @__PURE__ */ Q.isValidElement(j)) {
      ve === I && (ve += 1, ve >= g.length && (ve = -1));
      return;
    }
    process.env.NODE_ENV !== "production" && M0.isFragment(j) && console.error(["MUI: The Menu component doesn't accept a Fragment as a child.", "Consider providing an array instead."].join(`
`)), j.props.disabled || (z === "selectedMenu" && j.props.selected || ve === -1) && (ve = I), ve === I && (j.props.disabled || j.props.muiSkipListHighlight || j.type.muiSkipListHighlight) && (ve += 1, ve >= g.length && (ve = -1));
  });
  const me = Q.Children.map(g, (j, I) => {
    if (I === ve) {
      const ee = {};
      return x && (ee.autoFocus = !0), j.props.tabIndex === void 0 && z === "selectedMenu" && (ee.tabIndex = 0), /* @__PURE__ */ Q.cloneElement(j, ee);
    }
    return j;
  });
  return /* @__PURE__ */ he.jsx(UN, P({
    role: "menu",
    ref: ie,
    className: L,
    onKeyDown: se,
    tabIndex: R ? 0 : -1
  }, q, {
    children: me
  }));
});
process.env.NODE_ENV !== "production" && (TR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * If `true`, will focus the `[role="menu"]` container and move into tab order.
   * @default false
   */
  autoFocus: s.bool,
  /**
   * If `true`, will focus the first menuitem if `variant="menu"` or selected item
   * if `variant="selectedMenu"`.
   * @default false
   */
  autoFocusItem: s.bool,
  /**
   * MenuList contents, normally `MenuItem`s.
   */
  children: s.node,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * If `true`, will allow focus on disabled items.
   * @default false
   */
  disabledItemsFocusable: s.bool,
  /**
   * If `true`, the menu items will not wrap focus.
   * @default false
   */
  disableListWrap: s.bool,
  /**
   * @ignore
   */
  onKeyDown: s.func,
  /**
   * The variant to use. Use `menu` to prevent selected items from impacting the initial focus
   * and the vertical alignment relative to the anchor element.
   * @default 'selectedMenu'
   */
  variant: s.oneOf(["menu", "selectedMenu"])
});
function tL(f) {
  return Un("MuiPopover", f);
}
Vn("MuiPopover", ["root", "paper"]);
const nL = ["onEntering"], rL = ["action", "anchorEl", "anchorOrigin", "anchorPosition", "anchorReference", "children", "className", "container", "elevation", "marginThreshold", "open", "PaperProps", "slots", "slotProps", "transformOrigin", "TransitionComponent", "transitionDuration", "TransitionProps", "disableScrollLock"], aL = ["slotProps"];
function jT(f, v) {
  let y = 0;
  return typeof v == "number" ? y = v : v === "center" ? y = f.height / 2 : v === "bottom" && (y = f.height), y;
}
function HT(f, v) {
  let y = 0;
  return typeof v == "number" ? y = v : v === "center" ? y = f.width / 2 : v === "right" && (y = f.width), y;
}
function VT(f) {
  return [f.horizontal, f.vertical].map((v) => typeof v == "number" ? `${v}px` : v).join(" ");
}
function Cy(f) {
  return typeof f == "function" ? f() : f;
}
const iL = (f) => {
  const {
    classes: v
  } = f;
  return zn({
    root: ["root"],
    paper: ["paper"]
  }, tL, v);
}, oL = ut(yR, {
  name: "MuiPopover",
  slot: "Root",
  overridesResolver: (f, v) => v.root
})({}), RR = ut(fR, {
  name: "MuiPopover",
  slot: "Paper",
  overridesResolver: (f, v) => v.paper
})({
  position: "absolute",
  overflowY: "auto",
  overflowX: "hidden",
  // So we see the popover when it's empty.
  // It's most likely on issue on userland.
  minWidth: 16,
  minHeight: 16,
  maxWidth: "calc(100% - 32px)",
  maxHeight: "calc(100% - 32px)",
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0
}), wR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x;
  const g = rr({
    props: v,
    name: "MuiPopover"
  }), {
    action: L,
    anchorEl: k,
    anchorOrigin: D = {
      vertical: "top",
      horizontal: "left"
    },
    anchorPosition: Y,
    anchorReference: z = "anchorEl",
    children: q,
    className: G,
    container: J,
    elevation: se = 8,
    marginThreshold: ie = 16,
    open: ve,
    PaperProps: me = {},
    slots: j,
    slotProps: I,
    transformOrigin: ee = {
      vertical: "top",
      horizontal: "left"
    },
    TransitionComponent: ne = z0,
    transitionDuration: Z = "auto",
    TransitionProps: {
      onEntering: Ee
    } = {},
    disableScrollLock: ke = !1
  } = g, Ue = Et(g.TransitionProps, nL), Le = Et(g, rL), ye = (C = I == null ? void 0 : I.paper) != null ? C : me, oe = Q.useRef(), be = ai(oe, ye.ref), Se = P({}, g, {
    anchorOrigin: D,
    anchorReference: z,
    elevation: se,
    marginThreshold: ie,
    externalPaperSlotProps: ye,
    transformOrigin: ee,
    TransitionComponent: ne,
    transitionDuration: Z,
    TransitionProps: Ue
  }), xe = iL(Se), ze = Q.useCallback(() => {
    if (z === "anchorPosition")
      return process.env.NODE_ENV !== "production" && (Y || console.error('MUI: You need to provide a `anchorPosition` prop when using <Popover anchorReference="anchorPosition" />.')), Y;
    const Ge = Cy(k), nt = Ge && Ge.nodeType === 1 ? Ge : ri(oe.current).body, dt = nt.getBoundingClientRect();
    if (process.env.NODE_ENV !== "production") {
      const on = nt.getBoundingClientRect();
      process.env.NODE_ENV !== "test" && on.top === 0 && on.left === 0 && on.right === 0 && on.bottom === 0 && console.warn(["MUI: The `anchorEl` prop provided to the component is invalid.", "The anchor element should be part of the document layout.", "Make sure the element is present in the document or that it's not display none."].join(`
`));
    }
    return {
      top: dt.top + jT(dt, D.vertical),
      left: dt.left + HT(dt, D.horizontal)
    };
  }, [k, D.horizontal, D.vertical, Y, z]), W = Q.useCallback((Ge) => ({
    vertical: jT(Ge, ee.vertical),
    horizontal: HT(Ge, ee.horizontal)
  }), [ee.horizontal, ee.vertical]), de = Q.useCallback((Ge) => {
    const nt = {
      width: Ge.offsetWidth,
      height: Ge.offsetHeight
    }, dt = W(nt);
    if (z === "none")
      return {
        top: null,
        left: null,
        transformOrigin: VT(dt)
      };
    const on = ze();
    let Bn = on.top - dt.vertical, ar = on.left - dt.horizontal;
    const dr = Bn + nt.height, ir = ar + nt.width, Ct = Os(Cy(k)), Xt = Ct.innerHeight - ie, Qt = Ct.innerWidth - ie;
    if (ie !== null && Bn < ie) {
      const It = Bn - ie;
      Bn -= It, dt.vertical += It;
    } else if (ie !== null && dr > Xt) {
      const It = dr - Xt;
      Bn -= It, dt.vertical += It;
    }
    if (process.env.NODE_ENV !== "production" && nt.height > Xt && nt.height && Xt && console.error(["MUI: The popover component is too tall.", `Some part of it can not be seen on the screen (${nt.height - Xt}px).`, "Please consider adding a `max-height` to improve the user-experience."].join(`
`)), ie !== null && ar < ie) {
      const It = ar - ie;
      ar -= It, dt.horizontal += It;
    } else if (ir > Qt) {
      const It = ir - Qt;
      ar -= It, dt.horizontal += It;
    }
    return {
      top: `${Math.round(Bn)}px`,
      left: `${Math.round(ar)}px`,
      transformOrigin: VT(dt)
    };
  }, [k, z, ze, W, ie]), [pe, at] = Q.useState(ve), Xe = Q.useCallback(() => {
    const Ge = oe.current;
    if (!Ge)
      return;
    const nt = de(Ge);
    nt.top !== null && (Ge.style.top = nt.top), nt.left !== null && (Ge.style.left = nt.left), Ge.style.transformOrigin = nt.transformOrigin, at(!0);
  }, [de]);
  Q.useEffect(() => (ke && window.addEventListener("scroll", Xe), () => window.removeEventListener("scroll", Xe)), [k, ke, Xe]);
  const Tt = (Ge, nt) => {
    Ee && Ee(Ge, nt), Xe();
  }, it = () => {
    at(!1);
  };
  Q.useEffect(() => {
    ve && Xe();
  }), Q.useImperativeHandle(L, () => ve ? {
    updatePosition: () => {
      Xe();
    }
  } : null, [ve, Xe]), Q.useEffect(() => {
    if (!ve)
      return;
    const Ge = GT(() => {
      Xe();
    }), nt = Os(k);
    return nt.addEventListener("resize", Ge), () => {
      Ge.clear(), nt.removeEventListener("resize", Ge);
    };
  }, [k, ve, Xe]);
  let jt = Z;
  Z === "auto" && !ne.muiSupportAuto && (jt = void 0);
  const mt = J || (k ? ri(Cy(k)).body : void 0), Ht = (R = j == null ? void 0 : j.root) != null ? R : oL, $t = (x = j == null ? void 0 : j.paper) != null ? x : RR, an = Nf({
    elementType: $t,
    externalSlotProps: P({}, ye, {
      style: pe ? ye.style : P({}, ye.style, {
        opacity: 0
      })
    }),
    additionalProps: {
      elevation: se,
      ref: be
    },
    ownerState: Se,
    className: rn(xe.paper, ye == null ? void 0 : ye.className)
  }), cn = Nf({
    elementType: Ht,
    externalSlotProps: (I == null ? void 0 : I.root) || {},
    externalForwardedProps: Le,
    additionalProps: {
      ref: y,
      slotProps: {
        backdrop: {
          invisible: !0
        }
      },
      container: mt,
      open: ve
    },
    ownerState: Se,
    className: rn(xe.root, G)
  }), {
    slotProps: Ze
  } = cn, Rt = Et(cn, aL);
  return /* @__PURE__ */ he.jsx(Ht, P({}, Rt, !xy(Ht) && {
    slotProps: Ze,
    disableScrollLock: ke
  }, {
    children: /* @__PURE__ */ he.jsx(ne, P({
      appear: !0,
      in: ve,
      onEntering: Tt,
      onExited: it,
      timeout: jt
    }, Ue, {
      children: /* @__PURE__ */ he.jsx($t, P({}, an, {
        children: q
      }))
    }))
  }));
});
process.env.NODE_ENV !== "production" && (wR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * A ref for imperative actions.
   * It currently only supports updatePosition() action.
   */
  action: Mi,
  /**
   * An HTML element, [PopoverVirtualElement](/material-ui/react-popover/#virtual-element),
   * or a function that returns either.
   * It's used to set the position of the popover.
   */
  anchorEl: Oy(s.oneOfType([cv, s.func]), (f) => {
    if (f.open && (!f.anchorReference || f.anchorReference === "anchorEl")) {
      const v = Cy(f.anchorEl);
      if (v && v.nodeType === 1) {
        const y = v.getBoundingClientRect();
        if (process.env.NODE_ENV !== "test" && y.top === 0 && y.left === 0 && y.right === 0 && y.bottom === 0)
          return new Error(["MUI: The `anchorEl` prop provided to the component is invalid.", "The anchor element should be part of the document layout.", "Make sure the element is present in the document or that it's not display none."].join(`
`));
      } else
        return new Error(["MUI: The `anchorEl` prop provided to the component is invalid.", `It should be an Element or PopoverVirtualElement instance but it's \`${v}\` instead.`].join(`
`));
    }
    return null;
  }),
  /**
   * This is the point on the anchor where the popover's
   * `anchorEl` will attach to. This is not used when the
   * anchorReference is 'anchorPosition'.
   *
   * Options:
   * vertical: [top, center, bottom];
   * horizontal: [left, center, right].
   * @default {
   *   vertical: 'top',
   *   horizontal: 'left',
   * }
   */
  anchorOrigin: s.shape({
    horizontal: s.oneOfType([s.oneOf(["center", "left", "right"]), s.number]).isRequired,
    vertical: s.oneOfType([s.oneOf(["bottom", "center", "top"]), s.number]).isRequired
  }),
  /**
   * This is the position that may be used to set the position of the popover.
   * The coordinates are relative to the application's client area.
   */
  anchorPosition: s.shape({
    left: s.number.isRequired,
    top: s.number.isRequired
  }),
  /**
   * This determines which anchor prop to refer to when setting
   * the position of the popover.
   * @default 'anchorEl'
   */
  anchorReference: s.oneOf(["anchorEl", "anchorPosition", "none"]),
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * An HTML element, component instance, or function that returns either.
   * The `container` will passed to the Modal component.
   *
   * By default, it uses the body of the anchorEl's top-level document object,
   * so it's simply `document.body` most of the time.
   */
  container: s.oneOfType([cv, s.func]),
  /**
   * Disable the scroll lock behavior.
   * @default false
   */
  disableScrollLock: s.bool,
  /**
   * The elevation of the popover.
   * @default 8
   */
  elevation: iR,
  /**
   * Specifies how close to the edge of the window the popover can appear.
   * If null, the popover will not be constrained by the window.
   * @default 16
   */
  marginThreshold: s.number,
  /**
   * Callback fired when the component requests to be closed.
   * The `reason` parameter can optionally be used to control the response to `onClose`.
   */
  onClose: s.func,
  /**
   * If `true`, the component is shown.
   */
  open: s.bool.isRequired,
  /**
   * Props applied to the [`Paper`](/material-ui/api/paper/) element.
   *
   * This prop is an alias for `slotProps.paper` and will be overriden by it if both are used.
   * @deprecated Use `slotProps.paper` instead.
   *
   * @default {}
   */
  PaperProps: s.shape({
    component: XT
  }),
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * @default {}
   */
  slotProps: s.shape({
    paper: s.oneOfType([s.func, s.object]),
    root: s.oneOfType([s.func, s.object])
  }),
  /**
   * The components used for each slot inside.
   *
   * @default {}
   */
  slots: s.shape({
    paper: s.elementType,
    root: s.elementType
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * This is the point on the popover which
   * will attach to the anchor's origin.
   *
   * Options:
   * vertical: [top, center, bottom, x(px)];
   * horizontal: [left, center, right, x(px)].
   * @default {
   *   vertical: 'top',
   *   horizontal: 'left',
   * }
   */
  transformOrigin: s.shape({
    horizontal: s.oneOfType([s.oneOf(["center", "left", "right"]), s.number]).isRequired,
    vertical: s.oneOfType([s.oneOf(["bottom", "center", "top"]), s.number]).isRequired
  }),
  /**
   * The component used for the transition.
   * [Follow this guide](/material-ui/transitions/#transitioncomponent-prop) to learn more about the requirements for this component.
   * @default Grow
   */
  TransitionComponent: s.elementType,
  /**
   * Set to 'auto' to automatically calculate transition time based on height.
   * @default 'auto'
   */
  transitionDuration: s.oneOfType([s.oneOf(["auto"]), s.number, s.shape({
    appear: s.number,
    enter: s.number,
    exit: s.number
  })]),
  /**
   * Props applied to the transition element.
   * By default, the element is based on this [`Transition`](https://reactcommunity.org/react-transition-group/transition/) component.
   * @default {}
   */
  TransitionProps: s.object
});
function lL(f) {
  return Un("MuiMenu", f);
}
Vn("MuiMenu", ["root", "paper", "list"]);
const uL = ["onEntering"], sL = ["autoFocus", "children", "className", "disableAutoFocusItem", "MenuListProps", "onClose", "open", "PaperProps", "PopoverClasses", "transitionDuration", "TransitionProps", "variant", "slots", "slotProps"], cL = {
  vertical: "top",
  horizontal: "right"
}, fL = {
  vertical: "top",
  horizontal: "left"
}, dL = (f) => {
  const {
    classes: v
  } = f;
  return zn({
    root: ["root"],
    paper: ["paper"],
    list: ["list"]
  }, lL, v);
}, pL = ut(wR, {
  shouldForwardProp: (f) => vo(f) || f === "classes",
  name: "MuiMenu",
  slot: "Root",
  overridesResolver: (f, v) => v.root
})({}), vL = ut(RR, {
  name: "MuiMenu",
  slot: "Paper",
  overridesResolver: (f, v) => v.paper
})({
  // specZ: The maximum height of a simple menu should be one or more rows less than the view
  // height. This ensures a tappable area outside of the simple menu with which to dismiss
  // the menu.
  maxHeight: "calc(100% - 96px)",
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch"
}), hL = ut(TR, {
  name: "MuiMenu",
  slot: "List",
  overridesResolver: (f, v) => v.list
})({
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0
}), kR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R;
  const x = rr({
    props: v,
    name: "MuiMenu"
  }), {
    autoFocus: g = !0,
    children: L,
    className: k,
    disableAutoFocusItem: D = !1,
    MenuListProps: Y = {},
    onClose: z,
    open: q,
    PaperProps: G = {},
    PopoverClasses: J,
    transitionDuration: se = "auto",
    TransitionProps: {
      onEntering: ie
    } = {},
    variant: ve = "selectedMenu",
    slots: me = {},
    slotProps: j = {}
  } = x, I = Et(x.TransitionProps, uL), ee = Et(x, sL), ne = uM(), Z = P({}, x, {
    autoFocus: g,
    disableAutoFocusItem: D,
    MenuListProps: Y,
    onEntering: ie,
    PaperProps: G,
    transitionDuration: se,
    TransitionProps: I,
    variant: ve
  }), Ee = dL(Z), ke = g && !D && q, Ue = Q.useRef(null), Le = (W, de) => {
    Ue.current && Ue.current.adjustStyleForScrollbar(W, {
      direction: ne ? "rtl" : "ltr"
    }), ie && ie(W, de);
  }, ye = (W) => {
    W.key === "Tab" && (W.preventDefault(), z && z(W, "tabKeyDown"));
  };
  let oe = -1;
  Q.Children.map(L, (W, de) => {
    /* @__PURE__ */ Q.isValidElement(W) && (process.env.NODE_ENV !== "production" && M0.isFragment(W) && console.error(["MUI: The Menu component doesn't accept a Fragment as a child.", "Consider providing an array instead."].join(`
`)), W.props.disabled || (ve === "selectedMenu" && W.props.selected || oe === -1) && (oe = de));
  });
  const be = (C = me.paper) != null ? C : vL, Se = (R = j.paper) != null ? R : G, xe = Nf({
    elementType: me.root,
    externalSlotProps: j.root,
    ownerState: Z,
    className: [Ee.root, k]
  }), ze = Nf({
    elementType: be,
    externalSlotProps: Se,
    ownerState: Z,
    className: Ee.paper
  });
  return /* @__PURE__ */ he.jsx(pL, P({
    onClose: z,
    anchorOrigin: {
      vertical: "bottom",
      horizontal: ne ? "right" : "left"
    },
    transformOrigin: ne ? cL : fL,
    slots: {
      paper: be,
      root: me.root
    },
    slotProps: {
      root: xe,
      paper: ze
    },
    open: q,
    ref: y,
    transitionDuration: se,
    TransitionProps: P({
      onEntering: Le
    }, I),
    ownerState: Z
  }, ee, {
    classes: J,
    children: /* @__PURE__ */ he.jsx(hL, P({
      onKeyDown: ye,
      actions: Ue,
      autoFocus: g && (oe === -1 || D),
      autoFocusItem: ke,
      variant: ve
    }, Y, {
      className: rn(Ee.list, Y.className),
      children: L
    }))
  }));
});
process.env.NODE_ENV !== "production" && (kR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * An HTML element, or a function that returns one.
   * It's used to set the position of the menu.
   */
  anchorEl: s.oneOfType([cv, s.func]),
  /**
   * If `true` (Default) will focus the `[role="menu"]` if no focusable child is found. Disabled
   * children are not focusable. If you set this prop to `false` focus will be placed
   * on the parent modal container. This has severe accessibility implications
   * and should only be considered if you manage focus otherwise.
   * @default true
   */
  autoFocus: s.bool,
  /**
   * Menu contents, normally `MenuItem`s.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * When opening the menu will not focus the active item but the `[role="menu"]`
   * unless `autoFocus` is also set to `false`. Not using the default means not
   * following WAI-ARIA authoring practices. Please be considerate about possible
   * accessibility implications.
   * @default false
   */
  disableAutoFocusItem: s.bool,
  /**
   * Props applied to the [`MenuList`](/material-ui/api/menu-list/) element.
   * @default {}
   */
  MenuListProps: s.object,
  /**
   * Callback fired when the component requests to be closed.
   *
   * @param {object} event The event source of the callback.
   * @param {string} reason Can be: `"escapeKeyDown"`, `"backdropClick"`, `"tabKeyDown"`.
   */
  onClose: s.func,
  /**
   * If `true`, the component is shown.
   */
  open: s.bool.isRequired,
  /**
   * @ignore
   */
  PaperProps: s.object,
  /**
   * `classes` prop applied to the [`Popover`](/material-ui/api/popover/) element.
   */
  PopoverClasses: s.object,
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * @default {}
   */
  slotProps: s.shape({
    paper: s.oneOfType([s.func, s.object]),
    root: s.oneOfType([s.func, s.object])
  }),
  /**
   * The components used for each slot inside.
   *
   * @default {}
   */
  slots: s.shape({
    paper: s.elementType,
    root: s.elementType
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The length of the transition in `ms`, or 'auto'
   * @default 'auto'
   */
  transitionDuration: s.oneOfType([s.oneOf(["auto"]), s.number, s.shape({
    appear: s.number,
    enter: s.number,
    exit: s.number
  })]),
  /**
   * Props applied to the transition element.
   * By default, the element is based on this [`Transition`](https://reactcommunity.org/react-transition-group/transition/) component.
   * @default {}
   */
  TransitionProps: s.object,
  /**
   * The variant to use. Use `menu` to prevent selected items from impacting the initial focus.
   * @default 'selectedMenu'
   */
  variant: s.oneOf(["menu", "selectedMenu"])
});
function mL(f) {
  return Un("MuiNativeSelect", f);
}
const U0 = Vn("MuiNativeSelect", ["root", "select", "multiple", "filled", "outlined", "standard", "disabled", "icon", "iconOpen", "iconFilled", "iconOutlined", "iconStandard", "nativeInput", "error"]), yL = ["className", "disabled", "error", "IconComponent", "inputRef", "variant"], gL = (f) => {
  const {
    classes: v,
    variant: y,
    disabled: C,
    multiple: R,
    open: x,
    error: g
  } = f, L = {
    select: ["select", y, C && "disabled", R && "multiple", g && "error"],
    icon: ["icon", `icon${gn(y)}`, x && "iconOpen", C && "disabled"]
  };
  return zn(L, mL, v);
}, OR = ({
  ownerState: f,
  theme: v
}) => P({
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  // When interacting quickly, the text can end up selected.
  // Native select can't be selected either.
  userSelect: "none",
  borderRadius: 0,
  // Reset
  cursor: "pointer",
  "&:focus": P({}, v.vars ? {
    backgroundColor: `rgba(${v.vars.palette.common.onBackgroundChannel} / 0.05)`
  } : {
    backgroundColor: v.palette.mode === "light" ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)"
  }, {
    borderRadius: 0
    // Reset Chrome style
  }),
  // Remove IE11 arrow
  "&::-ms-expand": {
    display: "none"
  },
  [`&.${U0.disabled}`]: {
    cursor: "default"
  },
  "&[multiple]": {
    height: "auto"
  },
  "&:not([multiple]) option, &:not([multiple]) optgroup": {
    backgroundColor: (v.vars || v).palette.background.paper
  },
  // Bump specificity to allow extending custom inputs
  "&&&": {
    paddingRight: 24,
    minWidth: 16
    // So it doesn't collapse.
  }
}, f.variant === "filled" && {
  "&&&": {
    paddingRight: 32
  }
}, f.variant === "outlined" && {
  borderRadius: (v.vars || v).shape.borderRadius,
  "&:focus": {
    borderRadius: (v.vars || v).shape.borderRadius
    // Reset the reset for Chrome style
  },
  "&&&": {
    paddingRight: 32
  }
}), SL = ut("select", {
  name: "MuiNativeSelect",
  slot: "Select",
  shouldForwardProp: vo,
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.select, v[y.variant], y.error && v.error, {
      [`&.${U0.multiple}`]: v.multiple
    }];
  }
})(OR), DR = ({
  ownerState: f,
  theme: v
}) => P({
  // We use a position absolute over a flexbox in order to forward the pointer events
  // to the input and to support wrapping tags..
  position: "absolute",
  right: 0,
  top: "calc(50% - .5em)",
  // Center vertically, height is 1em
  pointerEvents: "none",
  // Don't block pointer events on the select under the icon.
  color: (v.vars || v).palette.action.active,
  [`&.${U0.disabled}`]: {
    color: (v.vars || v).palette.action.disabled
  }
}, f.open && {
  transform: "rotate(180deg)"
}, f.variant === "filled" && {
  right: 7
}, f.variant === "outlined" && {
  right: 7
}), bL = ut("svg", {
  name: "MuiNativeSelect",
  slot: "Icon",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.icon, y.variant && v[`icon${gn(y.variant)}`], y.open && v.iconOpen];
  }
})(DR), NR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const {
    className: C,
    disabled: R,
    error: x,
    IconComponent: g,
    inputRef: L,
    variant: k = "standard"
  } = v, D = Et(v, yL), Y = P({}, v, {
    disabled: R,
    variant: k,
    error: x
  }), z = gL(Y);
  return /* @__PURE__ */ he.jsxs(Q.Fragment, {
    children: [/* @__PURE__ */ he.jsx(SL, P({
      ownerState: Y,
      className: rn(z.select, C),
      disabled: R,
      ref: L || y
    }, D)), v.multiple ? null : /* @__PURE__ */ he.jsx(bL, {
      as: g,
      ownerState: Y,
      className: z.icon
    })]
  });
});
process.env.NODE_ENV !== "production" && (NR.propTypes = {
  /**
   * The option elements to populate the select with.
   * Can be some `<option>` elements.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * The CSS class name of the select element.
   */
  className: s.string,
  /**
   * If `true`, the select is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the `select input` will indicate an error.
   */
  error: s.bool,
  /**
   * The icon that displays the arrow.
   */
  IconComponent: s.elementType.isRequired,
  /**
   * Use that prop to pass a ref to the native select element.
   * @deprecated
   */
  inputRef: Mi,
  /**
   * @ignore
   */
  multiple: s.bool,
  /**
   * Name attribute of the `select` or hidden `input` element.
   */
  name: s.string,
  /**
   * Callback fired when a menu item is selected.
   *
   * @param {object} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * The input value.
   */
  value: s.any,
  /**
   * The variant to use.
   */
  variant: s.oneOf(["standard", "outlined", "filled"])
});
var BT;
const EL = ["children", "classes", "className", "label", "notched"], CL = ut("fieldset", {
  name: "MuiNotchedOutlined",
  shouldForwardProp: vo
})({
  textAlign: "left",
  position: "absolute",
  bottom: 0,
  right: 0,
  top: -5,
  left: 0,
  margin: 0,
  padding: "0 8px",
  pointerEvents: "none",
  borderRadius: "inherit",
  borderStyle: "solid",
  borderWidth: 1,
  overflow: "hidden",
  minWidth: "0%"
}), xL = ut("legend", {
  name: "MuiNotchedOutlined",
  shouldForwardProp: vo
})(({
  ownerState: f,
  theme: v
}) => P({
  float: "unset",
  // Fix conflict with bootstrap
  width: "auto",
  // Fix conflict with bootstrap
  overflow: "hidden"
}, !f.withLabel && {
  padding: 0,
  lineHeight: "11px",
  // sync with `height` in `legend` styles
  transition: v.transitions.create("width", {
    duration: 150,
    easing: v.transitions.easing.easeOut
  })
}, f.withLabel && P({
  display: "block",
  // Fix conflict with normalize.css and sanitize.css
  padding: 0,
  height: 11,
  // sync with `lineHeight` in `legend` styles
  fontSize: "0.75em",
  visibility: "hidden",
  maxWidth: 0.01,
  transition: v.transitions.create("max-width", {
    duration: 50,
    easing: v.transitions.easing.easeOut
  }),
  whiteSpace: "nowrap",
  "& > span": {
    paddingLeft: 5,
    paddingRight: 5,
    display: "inline-block",
    opacity: 0,
    visibility: "visible"
  }
}, f.notched && {
  maxWidth: "100%",
  transition: v.transitions.create("max-width", {
    duration: 100,
    easing: v.transitions.easing.easeOut,
    delay: 50
  })
})));
function MR(f) {
  const {
    className: v,
    label: y,
    notched: C
  } = f, R = Et(f, EL), x = y != null && y !== "", g = P({}, f, {
    notched: C,
    withLabel: x
  });
  return /* @__PURE__ */ he.jsx(CL, P({
    "aria-hidden": !0,
    className: v,
    ownerState: g
  }, R, {
    children: /* @__PURE__ */ he.jsx(xL, {
      ownerState: g,
      children: x ? /* @__PURE__ */ he.jsx("span", {
        children: y
      }) : (
        // notranslate needed while Google Translate will not fix zero-width space issue
        BT || (BT = /* @__PURE__ */ he.jsx("span", {
          className: "notranslate",
          children: "​"
        }))
      )
    })
  }));
}
process.env.NODE_ENV !== "production" && (MR.propTypes = {
  /**
   * The content of the component.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The label.
   */
  label: s.node,
  /**
   * If `true`, the outline is notched to accommodate the label.
   */
  notched: s.bool.isRequired,
  /**
   * @ignore
   */
  style: s.object
});
const TL = ["components", "fullWidth", "inputComponent", "label", "multiline", "notched", "slots", "type"], RL = (f) => {
  const {
    classes: v
  } = f, C = zn({
    root: ["root"],
    notchedOutline: ["notchedOutline"],
    input: ["input"]
  }, FM, v);
  return P({}, v, C);
}, wL = ut(Ly, {
  shouldForwardProp: (f) => vo(f) || f === "classes",
  name: "MuiOutlinedInput",
  slot: "Root",
  overridesResolver: My
})(({
  theme: f,
  ownerState: v
}) => {
  const y = f.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
  return P({
    position: "relative",
    borderRadius: (f.vars || f).shape.borderRadius,
    [`&:hover .${iu.notchedOutline}`]: {
      borderColor: (f.vars || f).palette.text.primary
    },
    // Reset on touch devices, it doesn't add specificity
    "@media (hover: none)": {
      [`&:hover .${iu.notchedOutline}`]: {
        borderColor: f.vars ? `rgba(${f.vars.palette.common.onBackgroundChannel} / 0.23)` : y
      }
    },
    [`&.${iu.focused} .${iu.notchedOutline}`]: {
      borderColor: (f.vars || f).palette[v.color].main,
      borderWidth: 2
    },
    [`&.${iu.error} .${iu.notchedOutline}`]: {
      borderColor: (f.vars || f).palette.error.main
    },
    [`&.${iu.disabled} .${iu.notchedOutline}`]: {
      borderColor: (f.vars || f).palette.action.disabled
    }
  }, v.startAdornment && {
    paddingLeft: 14
  }, v.endAdornment && {
    paddingRight: 14
  }, v.multiline && P({
    padding: "16.5px 14px"
  }, v.size === "small" && {
    padding: "8.5px 14px"
  }));
}), kL = ut(MR, {
  name: "MuiOutlinedInput",
  slot: "NotchedOutline",
  overridesResolver: (f, v) => v.notchedOutline
})(({
  theme: f
}) => {
  const v = f.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
  return {
    borderColor: f.vars ? `rgba(${f.vars.palette.common.onBackgroundChannel} / 0.23)` : v
  };
}), OL = ut(zy, {
  name: "MuiOutlinedInput",
  slot: "Input",
  overridesResolver: _y
})(({
  theme: f,
  ownerState: v
}) => P({
  padding: "16.5px 14px"
}, !f.vars && {
  "&:-webkit-autofill": {
    WebkitBoxShadow: f.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
    WebkitTextFillColor: f.palette.mode === "light" ? null : "#fff",
    caretColor: f.palette.mode === "light" ? null : "#fff",
    borderRadius: "inherit"
  }
}, f.vars && {
  "&:-webkit-autofill": {
    borderRadius: "inherit"
  },
  [f.getColorSchemeSelector("dark")]: {
    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #266798 inset",
      WebkitTextFillColor: "#fff",
      caretColor: "#fff"
    }
  }
}, v.size === "small" && {
  padding: "8.5px 14px"
}, v.multiline && {
  padding: 0
}, v.startAdornment && {
  paddingLeft: 0
}, v.endAdornment && {
  paddingRight: 0
})), Py = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C, R, x, g, L;
  const k = rr({
    props: v,
    name: "MuiOutlinedInput"
  }), {
    components: D = {},
    fullWidth: Y = !1,
    inputComponent: z = "input",
    label: q,
    multiline: G = !1,
    notched: J,
    slots: se = {},
    type: ie = "text"
  } = k, ve = Et(k, TL), me = RL(k), j = ou(), I = Ds({
    props: k,
    muiFormControl: j,
    states: ["color", "disabled", "error", "focused", "hiddenLabel", "size", "required"]
  }), ee = P({}, k, {
    color: I.color || "primary",
    disabled: I.disabled,
    error: I.error,
    focused: I.focused,
    formControl: j,
    fullWidth: Y,
    hiddenLabel: I.hiddenLabel,
    multiline: G,
    size: I.size,
    type: ie
  }), ne = (C = (R = se.root) != null ? R : D.Root) != null ? C : wL, Z = (x = (g = se.input) != null ? g : D.Input) != null ? x : OL;
  return /* @__PURE__ */ he.jsx(Uy, P({
    slots: {
      root: ne,
      input: Z
    },
    renderSuffix: (Ee) => /* @__PURE__ */ he.jsx(kL, {
      ownerState: ee,
      className: me.notchedOutline,
      label: q != null && q !== "" && I.required ? L || (L = /* @__PURE__ */ he.jsxs(Q.Fragment, {
        children: [q, " ", "*"]
      })) : q,
      notched: typeof J < "u" ? J : !!(Ee.startAdornment || Ee.filled || Ee.focused)
    }),
    fullWidth: Y,
    inputComponent: z,
    multiline: G,
    ref: y,
    type: ie
  }, ve, {
    classes: P({}, me, {
      notchedOutline: null
    })
  }));
});
process.env.NODE_ENV !== "production" && (Py.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * This prop helps users to fill forms faster, especially on mobile devices.
   * The name can be confusing, as it's more like an autofill.
   * You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
   */
  autoComplete: s.string,
  /**
   * If `true`, the `input` element is focused during the first mount.
   */
  autoFocus: s.bool,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * The prop defaults to the value (`'primary'`) inherited from the parent FormControl component.
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary"]), s.string]),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: s.shape({
    Input: s.elementType,
    Root: s.elementType
  }),
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the component is disabled.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  disabled: s.bool,
  /**
   * End `InputAdornment` for this component.
   */
  endAdornment: s.node,
  /**
   * If `true`, the `input` will indicate an error.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  error: s.bool,
  /**
   * If `true`, the `input` will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * The component used for the `input` element.
   * Either a string to use a HTML element or a component.
   * @default 'input'
   */
  inputComponent: s.elementType,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   * @default {}
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * The label of the `input`. It is only used for layout. The actual labelling
   * is handled by `InputLabel`.
   */
  label: s.node,
  /**
   * If `dense`, will adjust vertical spacing. This is normally obtained via context from
   * FormControl.
   * The prop defaults to the value (`'none'`) inherited from the parent FormControl component.
   */
  margin: s.oneOf(["dense", "none"]),
  /**
   * Maximum number of rows to display when multiline option is set to true.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display when multiline option is set to true.
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * If `true`, a [TextareaAutosize](/material-ui/react-textarea-autosize/) element is rendered.
   * @default false
   */
  multiline: s.bool,
  /**
   * Name attribute of the `input` element.
   */
  name: s.string,
  /**
   * If `true`, the outline is notched to accommodate the label.
   */
  notched: s.bool,
  /**
   * Callback fired when the value is changed.
   *
   * @param {React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * The short hint displayed in the `input` before the user enters a value.
   */
  placeholder: s.string,
  /**
   * It prevents the user from changing the value of the field
   * (not from interacting with the field).
   */
  readOnly: s.bool,
  /**
   * If `true`, the `input` element is required.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  required: s.bool,
  /**
   * Number of rows to display when multiline option is set to true.
   */
  rows: s.oneOfType([s.number, s.string]),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: s.shape({
    input: s.elementType,
    root: s.elementType
  }),
  /**
   * Start `InputAdornment` for this component.
   */
  startAdornment: s.node,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types).
   * @default 'text'
   */
  type: s.string,
  /**
   * The value of the `input` element, required for a controlled component.
   */
  value: s.any
});
Py.muiName = "Input";
function DL(f) {
  return Un("MuiSelect", f);
}
const nv = Vn("MuiSelect", ["root", "select", "multiple", "filled", "outlined", "standard", "disabled", "focused", "icon", "iconOpen", "iconFilled", "iconOutlined", "iconStandard", "nativeInput", "error"]);
var $T;
const NL = ["aria-describedby", "aria-label", "autoFocus", "autoWidth", "children", "className", "defaultOpen", "defaultValue", "disabled", "displayEmpty", "error", "IconComponent", "inputRef", "labelId", "MenuProps", "multiple", "name", "onBlur", "onChange", "onClose", "onFocus", "onOpen", "open", "readOnly", "renderValue", "SelectDisplayProps", "tabIndex", "type", "value", "variant"], ML = ut("div", {
  name: "MuiSelect",
  slot: "Select",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [
      // Win specificity over the input base
      {
        [`&.${nv.select}`]: v.select
      },
      {
        [`&.${nv.select}`]: v[y.variant]
      },
      {
        [`&.${nv.error}`]: v.error
      },
      {
        [`&.${nv.multiple}`]: v.multiple
      }
    ];
  }
})(OR, {
  // Win specificity over the input base
  [`&.${nv.select}`]: {
    height: "auto",
    // Resets for multiple select with chips
    minHeight: "1.4375em",
    // Required for select\text-field height consistency
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden"
  }
}), _L = ut("svg", {
  name: "MuiSelect",
  slot: "Icon",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.icon, y.variant && v[`icon${gn(y.variant)}`], y.open && v.iconOpen];
  }
})(DR), LL = ut("input", {
  shouldForwardProp: (f) => AN(f) && f !== "classes",
  name: "MuiSelect",
  slot: "NativeInput",
  overridesResolver: (f, v) => v.nativeInput
})({
  bottom: 0,
  left: 0,
  position: "absolute",
  opacity: 0,
  pointerEvents: "none",
  width: "100%",
  boxSizing: "border-box"
});
function IT(f, v) {
  return typeof v == "object" && v !== null ? f === v : String(f) === String(v);
}
function zL(f) {
  return f == null || typeof f == "string" && !f.trim();
}
const UL = (f) => {
  const {
    classes: v,
    variant: y,
    disabled: C,
    multiple: R,
    open: x,
    error: g
  } = f, L = {
    select: ["select", y, C && "disabled", R && "multiple", g && "error"],
    icon: ["icon", `icon${gn(y)}`, x && "iconOpen", C && "disabled"],
    nativeInput: ["nativeInput"]
  };
  return zn(L, DL, v);
}, _R = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  var C;
  const {
    "aria-describedby": R,
    "aria-label": x,
    autoFocus: g,
    autoWidth: L,
    children: k,
    className: D,
    defaultOpen: Y,
    defaultValue: z,
    disabled: q,
    displayEmpty: G,
    error: J = !1,
    IconComponent: se,
    inputRef: ie,
    labelId: ve,
    MenuProps: me = {},
    multiple: j,
    name: I,
    onBlur: ee,
    onChange: ne,
    onClose: Z,
    onFocus: Ee,
    onOpen: ke,
    open: Ue,
    readOnly: Le,
    renderValue: ye,
    SelectDisplayProps: oe = {},
    tabIndex: be,
    value: Se,
    variant: xe = "standard"
  } = v, ze = Et(v, NL), [W, de] = T0({
    controlled: Se,
    default: z,
    name: "Select"
  }), [pe, at] = T0({
    controlled: Ue,
    default: Y,
    name: "Select"
  }), Xe = Q.useRef(null), Tt = Q.useRef(null), [it, jt] = Q.useState(null), {
    current: mt
  } = Q.useRef(Ue != null), [Ht, $t] = Q.useState(), an = ai(y, ie), cn = Q.useCallback((Te) => {
    Tt.current = Te, Te && jt(Te);
  }, []), Ze = it == null ? void 0 : it.parentNode;
  Q.useImperativeHandle(an, () => ({
    focus: () => {
      Tt.current.focus();
    },
    node: Xe.current,
    value: W
  }), [W]), Q.useEffect(() => {
    Y && pe && it && !mt && ($t(L ? null : Ze.clientWidth), Tt.current.focus());
  }, [it, L]), Q.useEffect(() => {
    g && Tt.current.focus();
  }, [g]), Q.useEffect(() => {
    if (!ve)
      return;
    const Te = ri(Tt.current).getElementById(ve);
    if (Te) {
      const et = () => {
        getSelection().isCollapsed && Tt.current.focus();
      };
      return Te.addEventListener("click", et), () => {
        Te.removeEventListener("click", et);
      };
    }
  }, [ve]);
  const Rt = (Te, et) => {
    Te ? ke && ke(et) : Z && Z(et), mt || ($t(L ? null : Ze.clientWidth), at(Te));
  }, Ge = (Te) => {
    Te.button === 0 && (Te.preventDefault(), Tt.current.focus(), Rt(!0, Te));
  }, nt = (Te) => {
    Rt(!1, Te);
  }, dt = Q.Children.toArray(k), on = (Te) => {
    const et = dt.find((ft) => ft.props.value === Te.target.value);
    et !== void 0 && (de(et.props.value), ne && ne(Te, et));
  }, Bn = (Te) => (et) => {
    let ft;
    if (et.currentTarget.hasAttribute("tabindex")) {
      if (j) {
        ft = Array.isArray(W) ? W.slice() : [];
        const fn = W.indexOf(Te.props.value);
        fn === -1 ? ft.push(Te.props.value) : ft.splice(fn, 1);
      } else
        ft = Te.props.value;
      if (Te.props.onClick && Te.props.onClick(et), W !== ft && (de(ft), ne)) {
        const fn = et.nativeEvent || et, Zt = new fn.constructor(fn.type, fn);
        Object.defineProperty(Zt, "target", {
          writable: !0,
          value: {
            value: ft,
            name: I
          }
        }), ne(Zt, Te);
      }
      j || Rt(!1, et);
    }
  }, ar = (Te) => {
    Le || [
      " ",
      "ArrowUp",
      "ArrowDown",
      // The native select doesn't respond to enter on macOS, but it's recommended by
      // https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/
      "Enter"
    ].indexOf(Te.key) !== -1 && (Te.preventDefault(), Rt(!0, Te));
  }, dr = it !== null && pe, ir = (Te) => {
    !dr && ee && (Object.defineProperty(Te, "target", {
      writable: !0,
      value: {
        value: W,
        name: I
      }
    }), ee(Te));
  };
  delete ze["aria-invalid"];
  let Ct, Xt;
  const Qt = [];
  let It = !1, Sn = !1;
  (wy({
    value: W
  }) || G) && (ye ? Ct = ye(W) : It = !0);
  const or = dt.map((Te) => {
    if (!/* @__PURE__ */ Q.isValidElement(Te))
      return null;
    process.env.NODE_ENV !== "production" && M0.isFragment(Te) && console.error(["MUI: The Select component doesn't accept a Fragment as a child.", "Consider providing an array instead."].join(`
`));
    let et;
    if (j) {
      if (!Array.isArray(W))
        throw new Error(process.env.NODE_ENV !== "production" ? "MUI: The `value` prop must be an array when using the `Select` component with `multiple`." : KT(2));
      et = W.some((ft) => IT(ft, Te.props.value)), et && It && Qt.push(Te.props.children);
    } else
      et = IT(W, Te.props.value), et && It && (Xt = Te.props.children);
    return et && (Sn = !0), /* @__PURE__ */ Q.cloneElement(Te, {
      "aria-selected": et ? "true" : "false",
      onClick: Bn(Te),
      onKeyUp: (ft) => {
        ft.key === " " && ft.preventDefault(), Te.props.onKeyUp && Te.props.onKeyUp(ft);
      },
      role: "option",
      selected: et,
      value: void 0,
      // The value is most likely not a valid HTML attribute.
      "data-value": Te.props.value
      // Instead, we provide it as a data attribute.
    });
  });
  process.env.NODE_ENV !== "production" && Q.useEffect(() => {
    if (!Sn && !j && W !== "") {
      const Te = dt.map((et) => et.props.value);
      console.warn([`MUI: You have provided an out-of-range value \`${W}\` for the select ${I ? `(name="${I}") ` : ""}component.`, "Consider providing a value that matches one of the available options or ''.", `The available values are ${Te.filter((et) => et != null).map((et) => `\`${et}\``).join(", ") || '""'}.`].join(`
`));
    }
  }, [Sn, dt, j, I, W]), It && (j ? Qt.length === 0 ? Ct = null : Ct = Qt.reduce((Te, et, ft) => (Te.push(et), ft < Qt.length - 1 && Te.push(", "), Te), []) : Ct = Xt);
  let Ir = Ht;
  !L && mt && it && (Ir = Ze.clientWidth);
  let vt;
  typeof be < "u" ? vt = be : vt = q ? null : 0;
  const xa = oe.id || (I ? `mui-component-select-${I}` : void 0), ge = P({}, v, {
    variant: xe,
    value: W,
    open: dr,
    error: J
  }), Be = UL(ge), st = P({}, me.PaperProps, (C = me.slotProps) == null ? void 0 : C.paper), Mt = ZT();
  return /* @__PURE__ */ he.jsxs(Q.Fragment, {
    children: [/* @__PURE__ */ he.jsx(ML, P({
      ref: cn,
      tabIndex: vt,
      role: "combobox",
      "aria-controls": Mt,
      "aria-disabled": q ? "true" : void 0,
      "aria-expanded": dr ? "true" : "false",
      "aria-haspopup": "listbox",
      "aria-label": x,
      "aria-labelledby": [ve, xa].filter(Boolean).join(" ") || void 0,
      "aria-describedby": R,
      onKeyDown: ar,
      onMouseDown: q || Le ? null : Ge,
      onBlur: ir,
      onFocus: Ee
    }, oe, {
      ownerState: ge,
      className: rn(oe.className, Be.select, D),
      id: xa,
      children: zL(Ct) ? (
        // notranslate needed while Google Translate will not fix zero-width space issue
        $T || ($T = /* @__PURE__ */ he.jsx("span", {
          className: "notranslate",
          children: "​"
        }))
      ) : Ct
    })), /* @__PURE__ */ he.jsx(LL, P({
      "aria-invalid": J,
      value: Array.isArray(W) ? W.join(",") : W,
      name: I,
      ref: Xe,
      "aria-hidden": !0,
      onChange: on,
      tabIndex: -1,
      disabled: q,
      className: Be.nativeInput,
      autoFocus: g,
      ownerState: ge
    }, ze)), /* @__PURE__ */ he.jsx(_L, {
      as: se,
      className: Be.icon,
      ownerState: ge
    }), /* @__PURE__ */ he.jsx(kR, P({
      id: `menu-${I || ""}`,
      anchorEl: Ze,
      open: dr,
      onClose: nt,
      anchorOrigin: {
        vertical: "bottom",
        horizontal: "center"
      },
      transformOrigin: {
        vertical: "top",
        horizontal: "center"
      }
    }, me, {
      MenuListProps: P({
        "aria-labelledby": ve,
        role: "listbox",
        "aria-multiselectable": j ? "true" : void 0,
        disableListWrap: !0,
        id: Mt
      }, me.MenuListProps),
      slotProps: P({}, me.slotProps, {
        paper: P({}, st, {
          style: P({
            minWidth: Ir
          }, st != null ? st.style : null)
        })
      }),
      children: or
    }))]
  });
});
process.env.NODE_ENV !== "production" && (_R.propTypes = {
  /**
   * @ignore
   */
  "aria-describedby": s.string,
  /**
   * @ignore
   */
  "aria-label": s.string,
  /**
   * @ignore
   */
  autoFocus: s.bool,
  /**
   * If `true`, the width of the popover will automatically be set according to the items inside the
   * menu, otherwise it will be at least the width of the select input.
   */
  autoWidth: s.bool,
  /**
   * The option elements to populate the select with.
   * Can be some `<MenuItem>` elements.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * The CSS class name of the select element.
   */
  className: s.string,
  /**
   * If `true`, the component is toggled on mount. Use when the component open state is not controlled.
   * You can only use it when the `native` prop is `false` (default).
   */
  defaultOpen: s.bool,
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the select is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the selected item is displayed even if its value is empty.
   */
  displayEmpty: s.bool,
  /**
   * If `true`, the `select input` will indicate an error.
   */
  error: s.bool,
  /**
   * The icon that displays the arrow.
   */
  IconComponent: s.elementType.isRequired,
  /**
   * Imperative handle implementing `{ value: T, node: HTMLElement, focus(): void }`
   * Equivalent to `ref`
   */
  inputRef: Mi,
  /**
   * The ID of an element that acts as an additional label. The Select will
   * be labelled by the additional label and the selected value.
   */
  labelId: s.string,
  /**
   * Props applied to the [`Menu`](/material-ui/api/menu/) element.
   */
  MenuProps: s.object,
  /**
   * If `true`, `value` must be an array and the menu will support multiple selections.
   */
  multiple: s.bool,
  /**
   * Name attribute of the `select` or hidden `input` element.
   */
  name: s.string,
  /**
   * @ignore
   */
  onBlur: s.func,
  /**
   * Callback fired when a menu item is selected.
   *
   * @param {object} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (any).
   * @param {object} [child] The react element that was selected.
   */
  onChange: s.func,
  /**
   * Callback fired when the component requests to be closed.
   * Use in controlled mode (see open).
   *
   * @param {object} event The event source of the callback.
   */
  onClose: s.func,
  /**
   * @ignore
   */
  onFocus: s.func,
  /**
   * Callback fired when the component requests to be opened.
   * Use in controlled mode (see open).
   *
   * @param {object} event The event source of the callback.
   */
  onOpen: s.func,
  /**
   * If `true`, the component is shown.
   */
  open: s.bool,
  /**
   * @ignore
   */
  readOnly: s.bool,
  /**
   * Render the selected value.
   *
   * @param {any} value The `value` provided to the component.
   * @returns {ReactNode}
   */
  renderValue: s.func,
  /**
   * Props applied to the clickable div element.
   */
  SelectDisplayProps: s.object,
  /**
   * @ignore
   */
  tabIndex: s.oneOfType([s.number, s.string]),
  /**
   * @ignore
   */
  type: s.any,
  /**
   * The input value.
   */
  value: s.any,
  /**
   * The variant to use.
   */
  variant: s.oneOf(["standard", "outlined", "filled"])
});
const AL = ["autoWidth", "children", "classes", "className", "defaultOpen", "displayEmpty", "IconComponent", "id", "input", "inputProps", "label", "labelId", "MenuProps", "multiple", "native", "onClose", "onOpen", "open", "renderValue", "SelectDisplayProps", "variant"], FL = ["root"], PL = (f) => {
  const {
    classes: v
  } = f;
  return v;
}, A0 = {
  name: "MuiSelect",
  overridesResolver: (f, v) => v.root,
  shouldForwardProp: (f) => vo(f) && f !== "variant",
  slot: "Root"
}, jL = ut(Fy, A0)(""), HL = ut(Py, A0)(""), VL = ut(Ay, A0)(""), F0 = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    name: "MuiSelect",
    props: v
  }), {
    autoWidth: R = !1,
    children: x,
    classes: g = {},
    className: L,
    defaultOpen: k = !1,
    displayEmpty: D = !1,
    IconComponent: Y = jM,
    id: z,
    input: q,
    inputProps: G,
    label: J,
    labelId: se,
    MenuProps: ie,
    multiple: ve = !1,
    native: me = !1,
    onClose: j,
    onOpen: I,
    open: ee,
    renderValue: ne,
    SelectDisplayProps: Z,
    variant: Ee = "outlined"
  } = C, ke = Et(C, AL), Ue = me ? NR : _R, Le = ou(), ye = Ds({
    props: C,
    muiFormControl: Le,
    states: ["variant", "error"]
  }), oe = ye.variant || Ee, be = P({}, C, {
    variant: oe,
    classes: g
  }), Se = PL(be), xe = Et(Se, FL), ze = q || {
    standard: /* @__PURE__ */ he.jsx(jL, {
      ownerState: be
    }),
    outlined: /* @__PURE__ */ he.jsx(HL, {
      label: J,
      ownerState: be
    }),
    filled: /* @__PURE__ */ he.jsx(VL, {
      ownerState: be
    })
  }[oe], W = ai(y, dv(ze));
  return /* @__PURE__ */ he.jsx(Q.Fragment, {
    children: /* @__PURE__ */ Q.cloneElement(ze, P({
      // Most of the logic is implemented in `SelectInput`.
      // The `Select` component is a simple API wrapper to expose something better to play with.
      inputComponent: Ue,
      inputProps: P({
        children: x,
        error: ye.error,
        IconComponent: Y,
        variant: oe,
        type: void 0,
        // We render a select. We can ignore the type provided by the `Input`.
        multiple: ve
      }, me ? {
        id: z
      } : {
        autoWidth: R,
        defaultOpen: k,
        displayEmpty: D,
        labelId: se,
        MenuProps: ie,
        onClose: j,
        onOpen: I,
        open: ee,
        renderValue: ne,
        SelectDisplayProps: P({
          id: z
        }, Z)
      }, G, {
        classes: G ? Dy(xe, G.classes) : xe
      }, q ? q.props.inputProps : {})
    }, (ve && me || D) && oe === "outlined" ? {
      notched: !0
    } : {}, {
      ref: W,
      className: rn(ze.props.className, L, Se.root)
    }, !q && {
      variant: oe
    }, ke))
  });
});
process.env.NODE_ENV !== "production" && (F0.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * If `true`, the width of the popover will automatically be set according to the items inside the
   * menu, otherwise it will be at least the width of the select input.
   * @default false
   */
  autoWidth: s.bool,
  /**
   * The option elements to populate the select with.
   * Can be some `MenuItem` when `native` is false and `option` when `native` is true.
   *
   * ⚠️The `MenuItem` elements **must** be direct descendants when `native` is false.
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   * @default {}
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * If `true`, the component is initially open. Use when the component open state is not controlled (i.e. the `open` prop is not defined).
   * You can only use it when the `native` prop is `false` (default).
   * @default false
   */
  defaultOpen: s.bool,
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, a value is displayed even if no items are selected.
   *
   * In order to display a meaningful value, a function can be passed to the `renderValue` prop which
   * returns the value to be displayed when no items are selected.
   *
   * ⚠️ When using this prop, make sure the label doesn't overlap with the empty displayed value.
   * The label should either be hidden or forced to a shrunk state.
   * @default false
   */
  displayEmpty: s.bool,
  /**
   * The icon that displays the arrow.
   * @default ArrowDropDownIcon
   */
  IconComponent: s.elementType,
  /**
   * The `id` of the wrapper element or the `select` element when `native`.
   */
  id: s.string,
  /**
   * An `Input` element; does not have to be a material-ui specific `Input`.
   */
  input: s.element,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   * When `native` is `true`, the attributes are applied on the `select` element.
   */
  inputProps: s.object,
  /**
   * See [OutlinedInput#label](/material-ui/api/outlined-input/#props)
   */
  label: s.node,
  /**
   * The ID of an element that acts as an additional label. The Select will
   * be labelled by the additional label and the selected value.
   */
  labelId: s.string,
  /**
   * Props applied to the [`Menu`](/material-ui/api/menu/) element.
   */
  MenuProps: s.object,
  /**
   * If `true`, `value` must be an array and the menu will support multiple selections.
   * @default false
   */
  multiple: s.bool,
  /**
   * If `true`, the component uses a native `select` element.
   * @default false
   */
  native: s.bool,
  /**
   * Callback fired when a menu item is selected.
   *
   * @param {SelectChangeEvent<Value>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (any).
   * **Warning**: This is a generic event, not a change event, unless the change event is caused by browser autofill.
   * @param {object} [child] The react element that was selected when `native` is `false` (default).
   */
  onChange: s.func,
  /**
   * Callback fired when the component requests to be closed.
   * Use it in either controlled (see the `open` prop), or uncontrolled mode (to detect when the Select collapses).
   *
   * @param {object} event The event source of the callback.
   */
  onClose: s.func,
  /**
   * Callback fired when the component requests to be opened.
   * Use it in either controlled (see the `open` prop), or uncontrolled mode (to detect when the Select expands).
   *
   * @param {object} event The event source of the callback.
   */
  onOpen: s.func,
  /**
   * If `true`, the component is shown.
   * You can only use it when the `native` prop is `false` (default).
   */
  open: s.bool,
  /**
   * Render the selected value.
   * You can only use it when the `native` prop is `false` (default).
   *
   * @param {any} value The `value` provided to the component.
   * @returns {ReactNode}
   */
  renderValue: s.func,
  /**
   * Props applied to the clickable div element.
   */
  SelectDisplayProps: s.object,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The `input` value. Providing an empty string will select no options.
   * Set to an empty string `''` if you don't want any of the available options to be selected.
   *
   * If the value is an object it must have reference equality with the option in order to be selected.
   * If the value is not an object, the string representation must match with the string representation of the option in order to be selected.
   */
  value: s.oneOfType([s.oneOf([""]), s.any]),
  /**
   * The variant to use.
   * @default 'outlined'
   */
  variant: s.oneOf(["filled", "outlined", "standard"])
});
F0.muiName = "Select";
function BL(f) {
  return Un("MuiSwitch", f);
}
const na = Vn("MuiSwitch", ["root", "edgeStart", "edgeEnd", "switchBase", "colorPrimary", "colorSecondary", "sizeSmall", "sizeMedium", "checked", "disabled", "input", "thumb", "track"]), $L = ["className", "color", "edge", "size", "sx"], IL = (f) => {
  const {
    classes: v,
    edge: y,
    size: C,
    color: R,
    checked: x,
    disabled: g
  } = f, L = {
    root: ["root", y && `edge${gn(y)}`, `size${gn(C)}`],
    switchBase: ["switchBase", `color${gn(R)}`, x && "checked", g && "disabled"],
    thumb: ["thumb"],
    track: ["track"],
    input: ["input"]
  }, k = zn(L, BL, v);
  return P({}, v, k);
}, WL = ut("span", {
  name: "MuiSwitch",
  slot: "Root",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.root, y.edge && v[`edge${gn(y.edge)}`], v[`size${gn(y.size)}`]];
  }
})({
  display: "inline-flex",
  width: 34 + 12 * 2,
  height: 14 + 12 * 2,
  overflow: "hidden",
  padding: 12,
  boxSizing: "border-box",
  position: "relative",
  flexShrink: 0,
  zIndex: 0,
  // Reset the stacking context.
  verticalAlign: "middle",
  // For correct alignment with the text.
  "@media print": {
    colorAdjust: "exact"
  },
  variants: [{
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -8
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -8
    }
  }, {
    props: {
      size: "small"
    },
    style: {
      width: 40,
      height: 24,
      padding: 7,
      [`& .${na.thumb}`]: {
        width: 16,
        height: 16
      },
      [`& .${na.switchBase}`]: {
        padding: 4,
        [`&.${na.checked}`]: {
          transform: "translateX(16px)"
        }
      }
    }
  }]
}), YL = ut(mR, {
  name: "MuiSwitch",
  slot: "SwitchBase",
  overridesResolver: (f, v) => {
    const {
      ownerState: y
    } = f;
    return [v.switchBase, {
      [`& .${na.input}`]: v.input
    }, y.color !== "default" && v[`color${gn(y.color)}`]];
  }
})(({
  theme: f
}) => ({
  position: "absolute",
  top: 0,
  left: 0,
  zIndex: 1,
  // Render above the focus ripple.
  color: f.vars ? f.vars.palette.Switch.defaultColor : `${f.palette.mode === "light" ? f.palette.common.white : f.palette.grey[300]}`,
  transition: f.transitions.create(["left", "transform"], {
    duration: f.transitions.duration.shortest
  }),
  [`&.${na.checked}`]: {
    transform: "translateX(20px)"
  },
  [`&.${na.disabled}`]: {
    color: f.vars ? f.vars.palette.Switch.defaultDisabledColor : `${f.palette.mode === "light" ? f.palette.grey[100] : f.palette.grey[600]}`
  },
  [`&.${na.checked} + .${na.track}`]: {
    opacity: 0.5
  },
  [`&.${na.disabled} + .${na.track}`]: {
    opacity: f.vars ? f.vars.opacity.switchTrackDisabled : `${f.palette.mode === "light" ? 0.12 : 0.2}`
  },
  [`& .${na.input}`]: {
    left: "-100%",
    width: "300%"
  }
}), ({
  theme: f
}) => ({
  "&:hover": {
    backgroundColor: f.vars ? `rgba(${f.vars.palette.action.activeChannel} / ${f.vars.palette.action.hoverOpacity})` : sv(f.palette.action.active, f.palette.action.hoverOpacity),
    // Reset on touch devices, it doesn't add specificity
    "@media (hover: none)": {
      backgroundColor: "transparent"
    }
  },
  variants: [...Object.entries(f.palette).filter(([, v]) => v.main && v.light).map(([v]) => ({
    props: {
      color: v
    },
    style: {
      [`&.${na.checked}`]: {
        color: (f.vars || f).palette[v].main,
        "&:hover": {
          backgroundColor: f.vars ? `rgba(${f.vars.palette[v].mainChannel} / ${f.vars.palette.action.hoverOpacity})` : sv(f.palette[v].main, f.palette.action.hoverOpacity),
          "@media (hover: none)": {
            backgroundColor: "transparent"
          }
        },
        [`&.${na.disabled}`]: {
          color: f.vars ? f.vars.palette.Switch[`${v}DisabledColor`] : `${f.palette.mode === "light" ? FN(f.palette[v].main, 0.62) : PN(f.palette[v].main, 0.55)}`
        }
      },
      [`&.${na.checked} + .${na.track}`]: {
        backgroundColor: (f.vars || f).palette[v].main
      }
    }
  }))]
})), qL = ut("span", {
  name: "MuiSwitch",
  slot: "Track",
  overridesResolver: (f, v) => v.track
})(({
  theme: f
}) => ({
  height: "100%",
  width: "100%",
  borderRadius: 14 / 2,
  zIndex: -1,
  transition: f.transitions.create(["opacity", "background-color"], {
    duration: f.transitions.duration.shortest
  }),
  backgroundColor: f.vars ? f.vars.palette.common.onBackground : `${f.palette.mode === "light" ? f.palette.common.black : f.palette.common.white}`,
  opacity: f.vars ? f.vars.opacity.switchTrack : `${f.palette.mode === "light" ? 0.38 : 0.3}`
})), QL = ut("span", {
  name: "MuiSwitch",
  slot: "Thumb",
  overridesResolver: (f, v) => v.thumb
})(({
  theme: f
}) => ({
  boxShadow: (f.vars || f).shadows[1],
  backgroundColor: "currentColor",
  width: 20,
  height: 20,
  borderRadius: "50%"
})), ov = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiSwitch"
  }), {
    className: R,
    color: x = "primary",
    edge: g = !1,
    size: L = "medium",
    sx: k
  } = C, D = Et(C, $L), Y = P({}, C, {
    color: x,
    edge: g,
    size: L
  }), z = IL(Y), q = /* @__PURE__ */ he.jsx(QL, {
    className: z.thumb,
    ownerState: Y
  });
  return /* @__PURE__ */ he.jsxs(WL, {
    className: rn(z.root, R),
    sx: k,
    ownerState: Y,
    children: [/* @__PURE__ */ he.jsx(YL, P({
      type: "checkbox",
      icon: q,
      checkedIcon: q,
      ref: y,
      ownerState: Y
    }, D, {
      classes: P({}, z, {
        root: z.switchBase
      })
    })), /* @__PURE__ */ he.jsx(qL, {
      className: z.track,
      ownerState: Y
    })]
  });
});
process.env.NODE_ENV !== "production" && (ov.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * If `true`, the component is checked.
   */
  checked: s.bool,
  /**
   * The icon to display when the component is checked.
   */
  checkedIcon: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'primary'
   */
  color: s.oneOfType([s.oneOf(["default", "primary", "secondary", "error", "info", "success", "warning"]), s.string]),
  /**
   * The default checked state. Use when the component is not controlled.
   */
  defaultChecked: s.bool,
  /**
   * If `true`, the component is disabled.
   */
  disabled: s.bool,
  /**
   * If `true`, the ripple effect is disabled.
   * @default false
   */
  disableRipple: s.bool,
  /**
   * If given, uses a negative margin to counteract the padding on one
   * side (this is often helpful for aligning the left or right
   * side of the icon with content above or below, without ruining the border
   * size and shape).
   * @default false
   */
  edge: s.oneOf(["end", "start", !1]),
  /**
   * The icon to display when the component is unchecked.
   */
  icon: s.node,
  /**
   * The id of the `input` element.
   */
  id: s.string,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   */
  inputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * Callback fired when the state is changed.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   * You can pull out the new checked state by accessing `event.target.checked` (boolean).
   */
  onChange: s.func,
  /**
   * If `true`, the `input` element is required.
   * @default false
   */
  required: s.bool,
  /**
   * The size of the component.
   * `small` is equivalent to the dense switch styling.
   * @default 'medium'
   */
  size: s.oneOfType([s.oneOf(["medium", "small"]), s.string]),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * The value of the component. The DOM API casts this to a string.
   * The browser uses "on" as the default value.
   */
  value: s.any
});
function GL(f) {
  return Un("MuiTextField", f);
}
Vn("MuiTextField", ["root"]);
const KL = ["autoComplete", "autoFocus", "children", "className", "color", "defaultValue", "disabled", "error", "FormHelperTextProps", "fullWidth", "helperText", "id", "InputLabelProps", "inputProps", "InputProps", "inputRef", "label", "maxRows", "minRows", "multiline", "name", "onBlur", "onChange", "onFocus", "placeholder", "required", "rows", "select", "SelectProps", "type", "value", "variant"], XL = {
  standard: Fy,
  filled: Ay,
  outlined: Py
}, ZL = (f) => {
  const {
    classes: v
  } = f;
  return zn({
    root: ["root"]
  }, GL, v);
}, JL = ut(gR, {
  name: "MuiTextField",
  slot: "Root",
  overridesResolver: (f, v) => v.root
})({}), LR = /* @__PURE__ */ Q.forwardRef(function(v, y) {
  const C = rr({
    props: v,
    name: "MuiTextField"
  }), {
    autoComplete: R,
    autoFocus: x = !1,
    children: g,
    className: L,
    color: k = "primary",
    defaultValue: D,
    disabled: Y = !1,
    error: z = !1,
    FormHelperTextProps: q,
    fullWidth: G = !1,
    helperText: J,
    id: se,
    InputLabelProps: ie,
    inputProps: ve,
    InputProps: me,
    inputRef: j,
    label: I,
    maxRows: ee,
    minRows: ne,
    multiline: Z = !1,
    name: Ee,
    onBlur: ke,
    onChange: Ue,
    onFocus: Le,
    placeholder: ye,
    required: oe = !1,
    rows: be,
    select: Se = !1,
    SelectProps: xe,
    type: ze,
    value: W,
    variant: de = "outlined"
  } = C, pe = Et(C, KL), at = P({}, C, {
    autoFocus: x,
    color: k,
    disabled: Y,
    error: z,
    fullWidth: G,
    multiline: Z,
    required: oe,
    select: Se,
    variant: de
  }), Xe = ZL(at);
  process.env.NODE_ENV !== "production" && Se && !g && console.error("MUI: `children` must be passed when using the `TextField` component with `select`.");
  const Tt = {};
  de === "outlined" && (ie && typeof ie.shrink < "u" && (Tt.notched = ie.shrink), Tt.label = I), Se && ((!xe || !xe.native) && (Tt.id = void 0), Tt["aria-describedby"] = void 0);
  const it = ZT(se), jt = J && it ? `${it}-helper-text` : void 0, mt = I && it ? `${it}-label` : void 0, Ht = XL[de], $t = /* @__PURE__ */ he.jsx(Ht, P({
    "aria-describedby": jt,
    autoComplete: R,
    autoFocus: x,
    defaultValue: D,
    fullWidth: G,
    multiline: Z,
    name: Ee,
    rows: be,
    maxRows: ee,
    minRows: ne,
    type: ze,
    value: W,
    id: it,
    inputRef: j,
    onBlur: ke,
    onChange: Ue,
    onFocus: Le,
    placeholder: ye,
    inputProps: ve
  }, Tt, me));
  return /* @__PURE__ */ he.jsxs(JL, P({
    className: rn(Xe.root, L),
    disabled: Y,
    error: z,
    fullWidth: G,
    ref: y,
    required: oe,
    color: k,
    variant: de,
    ownerState: at
  }, pe, {
    children: [I != null && I !== "" && /* @__PURE__ */ he.jsx(CR, P({
      htmlFor: it,
      id: mt
    }, ie, {
      children: I
    })), Se ? /* @__PURE__ */ he.jsx(F0, P({
      "aria-describedby": jt,
      id: it,
      labelId: mt,
      value: W,
      input: $t
    }, xe, {
      children: g
    })) : $t, J && /* @__PURE__ */ he.jsx(bR, P({
      id: jt
    }, q, {
      children: J
    }))]
  }));
});
process.env.NODE_ENV !== "production" && (LR.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * This prop helps users to fill forms faster, especially on mobile devices.
   * The name can be confusing, as it's more like an autofill.
   * You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
   */
  autoComplete: s.string,
  /**
   * If `true`, the `input` element is focused during the first mount.
   * @default false
   */
  autoFocus: s.bool,
  /**
   * @ignore
   */
  children: s.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: s.object,
  /**
   * @ignore
   */
  className: s.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'primary'
   */
  color: s.oneOfType([s.oneOf(["primary", "secondary", "error", "info", "success", "warning"]), s.string]),
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue: s.any,
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled: s.bool,
  /**
   * If `true`, the label is displayed in an error state.
   * @default false
   */
  error: s.bool,
  /**
   * Props applied to the [`FormHelperText`](/material-ui/api/form-helper-text/) element.
   */
  FormHelperTextProps: s.object,
  /**
   * If `true`, the input will take up the full width of its container.
   * @default false
   */
  fullWidth: s.bool,
  /**
   * The helper text content.
   */
  helperText: s.node,
  /**
   * The id of the `input` element.
   * Use this prop to make `label` and `helperText` accessible for screen readers.
   */
  id: s.string,
  /**
   * Props applied to the [`InputLabel`](/material-ui/api/input-label/) element.
   * Pointer events like `onClick` are enabled if and only if `shrink` is `true`.
   */
  InputLabelProps: s.object,
  /**
   * [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element.
   */
  inputProps: s.object,
  /**
   * Props applied to the Input element.
   * It will be a [`FilledInput`](/material-ui/api/filled-input/),
   * [`OutlinedInput`](/material-ui/api/outlined-input/) or [`Input`](/material-ui/api/input/)
   * component depending on the `variant` prop value.
   */
  InputProps: s.object,
  /**
   * Pass a ref to the `input` element.
   */
  inputRef: Mi,
  /**
   * The label content.
   */
  label: s.node,
  /**
   * If `dense` or `normal`, will adjust vertical spacing of this and contained components.
   * @default 'none'
   */
  margin: s.oneOf(["dense", "none", "normal"]),
  /**
   * Maximum number of rows to display when multiline option is set to true.
   */
  maxRows: s.oneOfType([s.number, s.string]),
  /**
   * Minimum number of rows to display when multiline option is set to true.
   */
  minRows: s.oneOfType([s.number, s.string]),
  /**
   * If `true`, a `textarea` element is rendered instead of an input.
   * @default false
   */
  multiline: s.bool,
  /**
   * Name attribute of the `input` element.
   */
  name: s.string,
  /**
   * @ignore
   */
  onBlur: s.func,
  /**
   * Callback fired when the value is changed.
   *
   * @param {object} event The event source of the callback.
   * You can pull out the new value by accessing `event.target.value` (string).
   */
  onChange: s.func,
  /**
   * @ignore
   */
  onFocus: s.func,
  /**
   * The short hint displayed in the `input` before the user enters a value.
   */
  placeholder: s.string,
  /**
   * If `true`, the label is displayed as required and the `input` element is required.
   * @default false
   */
  required: s.bool,
  /**
   * Number of rows to display when multiline option is set to true.
   */
  rows: s.oneOfType([s.number, s.string]),
  /**
   * Render a [`Select`](/material-ui/api/select/) element while passing the Input element to `Select` as `input` parameter.
   * If this option is set you must pass the options of the select as children.
   * @default false
   */
  select: s.bool,
  /**
   * Props applied to the [`Select`](/material-ui/api/select/) element.
   */
  SelectProps: s.object,
  /**
   * The size of the component.
   */
  size: s.oneOfType([s.oneOf(["medium", "small"]), s.string]),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: s.oneOfType([s.arrayOf(s.oneOfType([s.func, s.object, s.bool])), s.func, s.object]),
  /**
   * Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types).
   */
  type: s.string,
  /**
   * The value of the `input` element, required for a controlled component.
   */
  value: s.any,
  /**
   * The variant to use.
   * @default 'outlined'
   */
  variant: s.oneOf(["filled", "outlined", "standard"])
});
function az() {
  const [f, v] = Q.useState({
    downloadFolder: "",
    useOriginalNames: !0,
    downloadMetadata: !1,
    maxResolution: "original",
    downloadAudio: !0,
    downloadThumbnails: !1
  });
  Q.useEffect(() => {
    y();
  }, []);
  async function y() {
    try {
      const x = await chrome.storage.sync.get(null);
      x && v({ ...f, ...x });
    } catch (x) {
      console.error("Failed to load config:", x);
    }
  }
  async function C() {
    try {
      await chrome.storage.sync.set(f), alert("Settings saved!");
    } catch (x) {
      console.error("Failed to save config:", x);
    }
  }
  function R(x, g) {
    v({ ...f, [x]: g });
  }
  return /* @__PURE__ */ he.jsxs(jN, { sx: { maxWidth: 600, margin: "40px auto", p: 3 }, children: [
    /* @__PURE__ */ he.jsx(R0, { variant: "h4", gutterBottom: !0, children: "Personal Media Downloader - Settings" }),
    /* @__PURE__ */ he.jsx(
      LR,
      {
        label: "Download Folder Name",
        value: f.downloadFolder,
        onChange: (x) => R("downloadFolder", x.target.value),
        fullWidth: !0,
        margin: "normal",
        placeholder: "Downloads"
      }
    ),
    /* @__PURE__ */ he.jsx(
      iv,
      {
        control: /* @__PURE__ */ he.jsx(
          ov,
          {
            checked: f.useOriginalNames,
            onChange: (x) => R("useOriginalNames", x.target.checked)
          }
        ),
        label: "Use Original Filenames"
      }
    ),
    /* @__PURE__ */ he.jsx(
      iv,
      {
        control: /* @__PURE__ */ he.jsx(
          ov,
          {
            checked: f.downloadMetadata,
            onChange: (x) => R("downloadMetadata", x.target.checked)
          }
        ),
        label: "Download Metadata (JSON)"
      }
    ),
    /* @__PURE__ */ he.jsx(
      iv,
      {
        control: /* @__PURE__ */ he.jsx(
          ov,
          {
            checked: f.downloadAudio,
            onChange: (x) => R("downloadAudio", x.target.checked)
          }
        ),
        label: "Download Video Audio Tracks"
      }
    ),
    /* @__PURE__ */ he.jsx(
      iv,
      {
        control: /* @__PURE__ */ he.jsx(
          ov,
          {
            checked: f.downloadThumbnails,
            onChange: (x) => R("downloadThumbnails", x.target.checked)
          }
        ),
        label: "Download Thumbnails"
      }
    ),
    /* @__PURE__ */ he.jsx(L0, { sx: { my: 2 } }),
    /* @__PURE__ */ he.jsx(HN, { variant: "contained", onClick: C, children: "Save Settings" })
  ] });
}
export {
  az as default
};
