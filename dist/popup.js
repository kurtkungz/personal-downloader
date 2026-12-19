import { b as c, aa as Re, c as l, Z as Se, U as Ce, N as Le, $ as ie, Y as De, L as Ee, K as Me, J as xe, a4 as _e, V as Ve, M as Ae, m as le, ab as ze, j as i, y as W, E as U, n as C, F as q, _ as F, W as se, l as P, x as H, H as j, I, P as a, ac as $e, ad as he, h as Ie, ae as K, k as pe, S as we, a0 as _, af as Fe, ag as Ue, R as Q, a8 as re, a3 as Ge, a9 as Be } from "./chunks/List-Bta3VFf6.js";
function Ke(e, o) {
  return process.env.NODE_ENV === "production" ? () => null : (t, r, n, d, f) => {
    const u = n || "<<anonymous>>", b = f || r;
    return typeof t[r] < "u" ? new Error(`The ${d} \`${b}\` of \`${u}\` is deprecated. ${o}`) : null;
  };
}
function We(e, o) {
  if (process.env.NODE_ENV === "production")
    return () => null;
  const t = o ? c({}, o.propTypes) : null;
  return (n) => (d, f, u, b, s, ...y) => {
    const m = s || f, $ = t == null ? void 0 : t[m];
    if ($) {
      const x = $(d, f, u, b, s, ...y);
      if (x)
        return x;
    }
    return typeof d[f] < "u" && !d[n] ? new Error(`The prop \`${m}\` of \`${e}\` can only be used together with the \`${n}\` prop.`) : null;
  };
}
function ke(e, o, t, r, n) {
  if (process.env.NODE_ENV === "production")
    return null;
  const d = n || o;
  return typeof e[o] < "u" ? new Error(`The prop \`${d}\` is not supported. Please remove it.`) : null;
}
const qe = {
  configure: (e) => {
    process.env.NODE_ENV !== "production" && console.warn(["MUI: `ClassNameGenerator` import from `@mui/material/utils` is outdated and might cause unexpected issues.", "", "You should use `import { unstable_ClassNameGenerator } from '@mui/material/className'` instead", "", "The detail of the issue: https://github.com/mui/material-ui/issues/30011#issuecomment-1024993401", "", "The updated documentation: https://mui.com/guides/classname-generator/"].join(`
`)), Re.configure(e);
  }
}, He = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  capitalize: l,
  createChainedFunction: Se,
  createSvgIcon: Ce,
  debounce: Le,
  deprecatedPropType: Ke,
  isMuiElement: ie,
  ownerDocument: De,
  ownerWindow: Ee,
  requirePropFactory: We,
  setRef: Me,
  unstable_ClassNameGenerator: qe,
  unstable_useEnhancedEffect: xe,
  unstable_useId: _e,
  unsupportedProp: ke,
  useControlled: Ve,
  useEventCallback: Ae,
  useForkRef: le,
  useIsFocusVisible: ze
}, Symbol.toStringTag, { value: "Module" })), Ye = Ce(/* @__PURE__ */ i.jsx("path", {
  d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
}), "Cancel");
function Ze(e) {
  return W("MuiChip", e);
}
const p = U("MuiChip", ["root", "sizeSmall", "sizeMedium", "colorError", "colorInfo", "colorPrimary", "colorSecondary", "colorSuccess", "colorWarning", "disabled", "clickable", "clickableColorPrimary", "clickableColorSecondary", "deletable", "deletableColorPrimary", "deletableColorSecondary", "outlined", "filled", "outlinedPrimary", "outlinedSecondary", "filledPrimary", "filledSecondary", "avatar", "avatarSmall", "avatarMedium", "avatarColorPrimary", "avatarColorSecondary", "icon", "iconSmall", "iconMedium", "iconColorPrimary", "iconColorSecondary", "label", "labelSmall", "labelMedium", "deleteIcon", "deleteIconSmall", "deleteIconMedium", "deleteIconColorPrimary", "deleteIconColorSecondary", "deleteIconOutlinedColorPrimary", "deleteIconOutlinedColorSecondary", "deleteIconFilledColorPrimary", "deleteIconFilledColorSecondary", "focusVisible"]), Je = ["avatar", "className", "clickable", "color", "component", "deleteIcon", "disabled", "icon", "label", "onClick", "onDelete", "onKeyDown", "onKeyUp", "size", "variant", "tabIndex", "skipFocusWhenDisabled"], Qe = (e) => {
  const {
    classes: o,
    disabled: t,
    size: r,
    color: n,
    iconColor: d,
    onDelete: f,
    clickable: u,
    variant: b
  } = e, s = {
    root: ["root", b, t && "disabled", `size${l(r)}`, `color${l(n)}`, u && "clickable", u && `clickableColor${l(n)}`, f && "deletable", f && `deletableColor${l(n)}`, `${b}${l(n)}`],
    label: ["label", `label${l(r)}`],
    avatar: ["avatar", `avatar${l(r)}`, `avatarColor${l(n)}`],
    icon: ["icon", `icon${l(r)}`, `iconColor${l(d)}`],
    deleteIcon: ["deleteIcon", `deleteIcon${l(r)}`, `deleteIconColor${l(n)}`, `deleteIcon${l(b)}Color${l(n)}`]
  };
  return H(s, Ze, o);
}, Xe = j("div", {
  name: "MuiChip",
  slot: "Root",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e, {
      color: r,
      iconColor: n,
      clickable: d,
      onDelete: f,
      size: u,
      variant: b
    } = t;
    return [{
      [`& .${p.avatar}`]: o.avatar
    }, {
      [`& .${p.avatar}`]: o[`avatar${l(u)}`]
    }, {
      [`& .${p.avatar}`]: o[`avatarColor${l(r)}`]
    }, {
      [`& .${p.icon}`]: o.icon
    }, {
      [`& .${p.icon}`]: o[`icon${l(u)}`]
    }, {
      [`& .${p.icon}`]: o[`iconColor${l(n)}`]
    }, {
      [`& .${p.deleteIcon}`]: o.deleteIcon
    }, {
      [`& .${p.deleteIcon}`]: o[`deleteIcon${l(u)}`]
    }, {
      [`& .${p.deleteIcon}`]: o[`deleteIconColor${l(r)}`]
    }, {
      [`& .${p.deleteIcon}`]: o[`deleteIcon${l(b)}Color${l(r)}`]
    }, o.root, o[`size${l(u)}`], o[`color${l(r)}`], d && o.clickable, d && r !== "default" && o[`clickableColor${l(r)})`], f && o.deletable, f && r !== "default" && o[`deletableColor${l(r)}`], o[b], o[`${b}${l(r)}`]];
  }
})(({
  theme: e,
  ownerState: o
}) => {
  const t = e.palette.mode === "light" ? e.palette.grey[700] : e.palette.grey[300];
  return c({
    maxWidth: "100%",
    fontFamily: e.typography.fontFamily,
    fontSize: e.typography.pxToRem(13),
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 32,
    color: (e.vars || e).palette.text.primary,
    backgroundColor: (e.vars || e).palette.action.selected,
    borderRadius: 32 / 2,
    whiteSpace: "nowrap",
    transition: e.transitions.create(["background-color", "box-shadow"]),
    // reset cursor explicitly in case ButtonBase is used
    cursor: "unset",
    // We disable the focus ring for mouse, touch and keyboard users.
    outline: 0,
    textDecoration: "none",
    border: 0,
    // Remove `button` border
    padding: 0,
    // Remove `button` padding
    verticalAlign: "middle",
    boxSizing: "border-box",
    [`&.${p.disabled}`]: {
      opacity: (e.vars || e).palette.action.disabledOpacity,
      pointerEvents: "none"
    },
    [`& .${p.avatar}`]: {
      marginLeft: 5,
      marginRight: -6,
      width: 24,
      height: 24,
      color: e.vars ? e.vars.palette.Chip.defaultAvatarColor : t,
      fontSize: e.typography.pxToRem(12)
    },
    [`& .${p.avatarColorPrimary}`]: {
      color: (e.vars || e).palette.primary.contrastText,
      backgroundColor: (e.vars || e).palette.primary.dark
    },
    [`& .${p.avatarColorSecondary}`]: {
      color: (e.vars || e).palette.secondary.contrastText,
      backgroundColor: (e.vars || e).palette.secondary.dark
    },
    [`& .${p.avatarSmall}`]: {
      marginLeft: 4,
      marginRight: -4,
      width: 18,
      height: 18,
      fontSize: e.typography.pxToRem(10)
    },
    [`& .${p.icon}`]: c({
      marginLeft: 5,
      marginRight: -6
    }, o.size === "small" && {
      fontSize: 18,
      marginLeft: 4,
      marginRight: -4
    }, o.iconColor === o.color && c({
      color: e.vars ? e.vars.palette.Chip.defaultIconColor : t
    }, o.color !== "default" && {
      color: "inherit"
    })),
    [`& .${p.deleteIcon}`]: c({
      WebkitTapHighlightColor: "transparent",
      color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.26)` : I(e.palette.text.primary, 0.26),
      fontSize: 22,
      cursor: "pointer",
      margin: "0 5px 0 -6px",
      "&:hover": {
        color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.4)` : I(e.palette.text.primary, 0.4)
      }
    }, o.size === "small" && {
      fontSize: 16,
      marginRight: 4,
      marginLeft: -4
    }, o.color !== "default" && {
      color: e.vars ? `rgba(${e.vars.palette[o.color].contrastTextChannel} / 0.7)` : I(e.palette[o.color].contrastText, 0.7),
      "&:hover, &:active": {
        color: (e.vars || e).palette[o.color].contrastText
      }
    })
  }, o.size === "small" && {
    height: 24
  }, o.color !== "default" && {
    backgroundColor: (e.vars || e).palette[o.color].main,
    color: (e.vars || e).palette[o.color].contrastText
  }, o.onDelete && {
    [`&.${p.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : I(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
    }
  }, o.onDelete && o.color !== "default" && {
    [`&.${p.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette[o.color].dark
    }
  });
}, ({
  theme: e,
  ownerState: o
}) => c({}, o.clickable && {
  userSelect: "none",
  WebkitTapHighlightColor: "transparent",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : I(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity)
  },
  [`&.${p.focusVisible}`]: {
    backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : I(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
  },
  "&:active": {
    boxShadow: (e.vars || e).shadows[1]
  }
}, o.clickable && o.color !== "default" && {
  [`&:hover, &.${p.focusVisible}`]: {
    backgroundColor: (e.vars || e).palette[o.color].dark
  }
}), ({
  theme: e,
  ownerState: o
}) => c({}, o.variant === "outlined" && {
  backgroundColor: "transparent",
  border: e.vars ? `1px solid ${e.vars.palette.Chip.defaultBorder}` : `1px solid ${e.palette.mode === "light" ? e.palette.grey[400] : e.palette.grey[700]}`,
  [`&.${p.clickable}:hover`]: {
    backgroundColor: (e.vars || e).palette.action.hover
  },
  [`&.${p.focusVisible}`]: {
    backgroundColor: (e.vars || e).palette.action.focus
  },
  [`& .${p.avatar}`]: {
    marginLeft: 4
  },
  [`& .${p.avatarSmall}`]: {
    marginLeft: 2
  },
  [`& .${p.icon}`]: {
    marginLeft: 4
  },
  [`& .${p.iconSmall}`]: {
    marginLeft: 2
  },
  [`& .${p.deleteIcon}`]: {
    marginRight: 5
  },
  [`& .${p.deleteIconSmall}`]: {
    marginRight: 3
  }
}, o.variant === "outlined" && o.color !== "default" && {
  color: (e.vars || e).palette[o.color].main,
  border: `1px solid ${e.vars ? `rgba(${e.vars.palette[o.color].mainChannel} / 0.7)` : I(e.palette[o.color].main, 0.7)}`,
  [`&.${p.clickable}:hover`]: {
    backgroundColor: e.vars ? `rgba(${e.vars.palette[o.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : I(e.palette[o.color].main, e.palette.action.hoverOpacity)
  },
  [`&.${p.focusVisible}`]: {
    backgroundColor: e.vars ? `rgba(${e.vars.palette[o.color].mainChannel} / ${e.vars.palette.action.focusOpacity})` : I(e.palette[o.color].main, e.palette.action.focusOpacity)
  },
  [`& .${p.deleteIcon}`]: {
    color: e.vars ? `rgba(${e.vars.palette[o.color].mainChannel} / 0.7)` : I(e.palette[o.color].main, 0.7),
    "&:hover, &:active": {
      color: (e.vars || e).palette[o.color].main
    }
  }
})), eo = j("span", {
  name: "MuiChip",
  slot: "Label",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e, {
      size: r
    } = t;
    return [o.label, o[`label${l(r)}`]];
  }
})(({
  ownerState: e
}) => c({
  overflow: "hidden",
  textOverflow: "ellipsis",
  paddingLeft: 12,
  paddingRight: 12,
  whiteSpace: "nowrap"
}, e.variant === "outlined" && {
  paddingLeft: 11,
  paddingRight: 11
}, e.size === "small" && {
  paddingLeft: 8,
  paddingRight: 8
}, e.size === "small" && e.variant === "outlined" && {
  paddingLeft: 7,
  paddingRight: 7
}));
function ue(e) {
  return e.key === "Backspace" || e.key === "Delete";
}
const Pe = /* @__PURE__ */ C.forwardRef(function(o, t) {
  const r = q({
    props: o,
    name: "MuiChip"
  }), {
    avatar: n,
    className: d,
    clickable: f,
    color: u = "default",
    component: b,
    deleteIcon: s,
    disabled: y = !1,
    icon: m,
    label: $,
    onClick: x,
    onDelete: v,
    onKeyDown: h,
    onKeyUp: k,
    size: O = "medium",
    variant: V = "filled",
    tabIndex: ee,
    skipFocusWhenDisabled: Y = !1
    // TODO v6: Rename to `focusableWhenDisabled`.
  } = r, oe = F(r, Je), G = C.useRef(null), ae = le(G, t), Z = (g) => {
    g.stopPropagation(), v && v(g);
  }, te = (g) => {
    g.currentTarget === g.target && ue(g) && g.preventDefault(), h && h(g);
  }, J = (g) => {
    g.currentTarget === g.target && (v && ue(g) ? v(g) : g.key === "Escape" && G.current && G.current.blur()), k && k(g);
  }, L = f !== !1 && x ? !0 : f, D = L || v ? se : b || "div", T = c({}, r, {
    component: D,
    disabled: y,
    size: O,
    color: u,
    iconColor: /* @__PURE__ */ C.isValidElement(m) && m.props.color || u,
    onDelete: !!v,
    clickable: L,
    variant: V
  }), N = Qe(T), A = D === se ? c({
    component: b || "div",
    focusVisibleClassName: N.focusVisible
  }, v && {
    disableRipple: !0
  }) : {};
  let B = null;
  v && (B = s && /* @__PURE__ */ C.isValidElement(s) ? /* @__PURE__ */ C.cloneElement(s, {
    className: P(s.props.className, N.deleteIcon),
    onClick: Z
  }) : /* @__PURE__ */ i.jsx(Ye, {
    className: P(N.deleteIcon),
    onClick: Z
  }));
  let z = null;
  n && /* @__PURE__ */ C.isValidElement(n) && (z = /* @__PURE__ */ C.cloneElement(n, {
    className: P(N.avatar, n.props.className)
  }));
  let R = null;
  return m && /* @__PURE__ */ C.isValidElement(m) && (R = /* @__PURE__ */ C.cloneElement(m, {
    className: P(N.icon, m.props.className)
  })), process.env.NODE_ENV !== "production" && z && R && console.error("MUI: The Chip component can not handle the avatar and the icon prop at the same time. Pick one."), /* @__PURE__ */ i.jsxs(Xe, c({
    as: D,
    className: P(N.root, d),
    disabled: L && y ? !0 : void 0,
    onClick: x,
    onKeyDown: te,
    onKeyUp: J,
    ref: ae,
    tabIndex: Y && y ? -1 : ee,
    ownerState: T
  }, A, oe, {
    children: [z || R, /* @__PURE__ */ i.jsx(eo, {
      className: P(N.label),
      ownerState: T,
      children: $
    }), B]
  }));
});
process.env.NODE_ENV !== "production" && (Pe.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The Avatar element to display.
   */
  avatar: a.element,
  /**
   * This prop isn't supported.
   * Use the `component` prop if you need to change the children structure.
   */
  children: ke,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: a.object,
  /**
   * @ignore
   */
  className: a.string,
  /**
   * If `true`, the chip will appear clickable, and will raise when pressed,
   * even if the onClick prop is not defined.
   * If `false`, the chip will not appear clickable, even if onClick prop is defined.
   * This can be used, for example,
   * along with the component prop to indicate an anchor Chip is clickable.
   * Note: this controls the UI and does not affect the onClick event.
   */
  clickable: a.bool,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'default'
   */
  color: a.oneOfType([a.oneOf(["default", "primary", "secondary", "error", "info", "success", "warning"]), a.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: a.elementType,
  /**
   * Override the default delete icon element. Shown only if `onDelete` is set.
   */
  deleteIcon: a.element,
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled: a.bool,
  /**
   * Icon element.
   */
  icon: a.element,
  /**
   * The content of the component.
   */
  label: a.node,
  /**
   * @ignore
   */
  onClick: a.func,
  /**
   * Callback fired when the delete icon is clicked.
   * If set, the delete icon will be shown.
   */
  onDelete: a.func,
  /**
   * @ignore
   */
  onKeyDown: a.func,
  /**
   * @ignore
   */
  onKeyUp: a.func,
  /**
   * The size of the component.
   * @default 'medium'
   */
  size: a.oneOfType([a.oneOf(["medium", "small"]), a.string]),
  /**
   * If `true`, allows the disabled chip to escape focus.
   * If `false`, allows the disabled chip to receive focus.
   * @default false
   */
  skipFocusWhenDisabled: a.bool,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: a.oneOfType([a.arrayOf(a.oneOfType([a.func, a.object, a.bool])), a.func, a.object]),
  /**
   * @ignore
   */
  tabIndex: a.number,
  /**
   * The variant to use.
   * @default 'filled'
   */
  variant: a.oneOfType([a.oneOf(["filled", "outlined"]), a.string])
});
function oo(e) {
  return W("MuiCircularProgress", e);
}
U("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const ao = ["className", "color", "disableShrink", "size", "style", "thickness", "value", "variant"];
let X = (e) => e, fe, be, ye, me;
const S = 44, to = he(fe || (fe = X`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`)), ro = he(be || (be = X`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`)), no = (e) => {
  const {
    classes: o,
    variant: t,
    color: r,
    disableShrink: n
  } = e, d = {
    root: ["root", t, `color${l(r)}`],
    svg: ["svg"],
    circle: ["circle", `circle${l(t)}`, n && "circleDisableShrink"]
  };
  return H(d, oo, o);
}, so = j("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e;
    return [o.root, o[t.variant], o[`color${l(t.color)}`]];
  }
})(({
  ownerState: e,
  theme: o
}) => c({
  display: "inline-block"
}, e.variant === "determinate" && {
  transition: o.transitions.create("transform")
}, e.color !== "inherit" && {
  color: (o.vars || o).palette[e.color].main
}), ({
  ownerState: e
}) => e.variant === "indeterminate" && $e(ye || (ye = X`
      animation: ${0} 1.4s linear infinite;
    `), to)), io = j("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (e, o) => o.svg
})({
  display: "block"
  // Keeps the progress centered
}), lo = j("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e;
    return [o.circle, o[`circle${l(t.variant)}`], t.disableShrink && o.circleDisableShrink];
  }
})(({
  ownerState: e,
  theme: o
}) => c({
  stroke: "currentColor"
}, e.variant === "determinate" && {
  transition: o.transitions.create("stroke-dashoffset")
}, e.variant === "indeterminate" && {
  // Some default value that looks fine waiting for the animation to kicks in.
  strokeDasharray: "80px, 200px",
  strokeDashoffset: 0
  // Add the unit to fix a Edge 16 and below bug.
}), ({
  ownerState: e
}) => e.variant === "indeterminate" && !e.disableShrink && $e(me || (me = X`
      animation: ${0} 1.4s ease-in-out infinite;
    `), ro)), Oe = /* @__PURE__ */ C.forwardRef(function(o, t) {
  const r = q({
    props: o,
    name: "MuiCircularProgress"
  }), {
    className: n,
    color: d = "primary",
    disableShrink: f = !1,
    size: u = 40,
    style: b,
    thickness: s = 3.6,
    value: y = 0,
    variant: m = "indeterminate"
  } = r, $ = F(r, ao), x = c({}, r, {
    color: d,
    disableShrink: f,
    size: u,
    thickness: s,
    value: y,
    variant: m
  }), v = no(x), h = {}, k = {}, O = {};
  if (m === "determinate") {
    const V = 2 * Math.PI * ((S - s) / 2);
    h.strokeDasharray = V.toFixed(3), O["aria-valuenow"] = Math.round(y), h.strokeDashoffset = `${((100 - y) / 100 * V).toFixed(3)}px`, k.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ i.jsx(so, c({
    className: P(v.root, n),
    style: c({
      width: u,
      height: u
    }, k, b),
    ownerState: x,
    ref: t,
    role: "progressbar"
  }, O, $, {
    children: /* @__PURE__ */ i.jsx(io, {
      className: v.svg,
      ownerState: x,
      viewBox: `${S / 2} ${S / 2} ${S} ${S}`,
      children: /* @__PURE__ */ i.jsx(lo, {
        className: v.circle,
        style: h,
        ownerState: x,
        cx: S,
        cy: S,
        r: (S - s) / 2,
        fill: "none",
        strokeWidth: s
      })
    })
  }));
});
process.env.NODE_ENV !== "production" && (Oe.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Override or extend the styles applied to the component.
   */
  classes: a.object,
  /**
   * @ignore
   */
  className: a.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * @default 'primary'
   */
  color: a.oneOfType([a.oneOf(["inherit", "primary", "secondary", "error", "info", "success", "warning"]), a.string]),
  /**
   * If `true`, the shrink animation is disabled.
   * This only works if variant is `indeterminate`.
   * @default false
   */
  disableShrink: Ie(a.bool, (e) => e.disableShrink && e.variant && e.variant !== "indeterminate" ? new Error("MUI: You have provided the `disableShrink` prop with a variant other than `indeterminate`. This will have no effect.") : null),
  /**
   * The size of the component.
   * If using a number, the pixel unit is assumed.
   * If using a string, you need to provide the CSS unit, for example '3rem'.
   * @default 40
   */
  size: a.oneOfType([a.number, a.string]),
  /**
   * @ignore
   */
  style: a.object,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: a.oneOfType([a.arrayOf(a.oneOfType([a.func, a.object, a.bool])), a.func, a.object]),
  /**
   * The thickness of the circle.
   * @default 3.6
   */
  thickness: a.number,
  /**
   * The value of the progress indicator for the determinate variant.
   * Value between 0 and 100.
   * @default 0
   */
  value: a.number,
  /**
   * The variant to use.
   * Use indeterminate when there is no progress value.
   * @default 'indeterminate'
   */
  variant: a.oneOf(["determinate", "indeterminate"])
});
function co(e) {
  return W("MuiListItem", e);
}
const w = U("MuiListItem", ["root", "container", "focusVisible", "dense", "alignItemsFlexStart", "disabled", "divider", "gutters", "padding", "button", "secondaryAction", "selected"]), po = U("MuiListItemButton", ["root", "focusVisible", "dense", "alignItemsFlexStart", "disabled", "divider", "gutters", "selected"]);
function uo(e) {
  return W("MuiListItemSecondaryAction", e);
}
U("MuiListItemSecondaryAction", ["root", "disableGutters"]);
const fo = ["className"], bo = (e) => {
  const {
    disableGutters: o,
    classes: t
  } = e;
  return H({
    root: ["root", o && "disableGutters"]
  }, uo, t);
}, yo = j("div", {
  name: "MuiListItemSecondaryAction",
  slot: "Root",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e;
    return [o.root, t.disableGutters && o.disableGutters];
  }
})(({
  ownerState: e
}) => c({
  position: "absolute",
  right: 16,
  top: "50%",
  transform: "translateY(-50%)"
}, e.disableGutters && {
  right: 0
})), ce = /* @__PURE__ */ C.forwardRef(function(o, t) {
  const r = q({
    props: o,
    name: "MuiListItemSecondaryAction"
  }), {
    className: n
  } = r, d = F(r, fo), f = C.useContext(K), u = c({}, r, {
    disableGutters: f.disableGutters
  }), b = bo(u);
  return /* @__PURE__ */ i.jsx(yo, c({
    className: P(b.root, n),
    ownerState: u,
    ref: t
  }, d));
});
process.env.NODE_ENV !== "production" && (ce.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * The content of the component, normally an `IconButton` or selection control.
   */
  children: a.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: a.object,
  /**
   * @ignore
   */
  className: a.string,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: a.oneOfType([a.arrayOf(a.oneOfType([a.func, a.object, a.bool])), a.func, a.object])
});
ce.muiName = "ListItemSecondaryAction";
const mo = ["className"], vo = ["alignItems", "autoFocus", "button", "children", "className", "component", "components", "componentsProps", "ContainerComponent", "ContainerProps", "dense", "disabled", "disableGutters", "disablePadding", "divider", "focusVisibleClassName", "secondaryAction", "selected", "slotProps", "slots"], go = (e, o) => {
  const {
    ownerState: t
  } = e;
  return [o.root, t.dense && o.dense, t.alignItems === "flex-start" && o.alignItemsFlexStart, t.divider && o.divider, !t.disableGutters && o.gutters, !t.disablePadding && o.padding, t.button && o.button, t.hasSecondaryAction && o.secondaryAction];
}, Co = (e) => {
  const {
    alignItems: o,
    button: t,
    classes: r,
    dense: n,
    disabled: d,
    disableGutters: f,
    disablePadding: u,
    divider: b,
    hasSecondaryAction: s,
    selected: y
  } = e;
  return H({
    root: ["root", n && "dense", !f && "gutters", !u && "padding", b && "divider", d && "disabled", t && "button", o === "flex-start" && "alignItemsFlexStart", s && "secondaryAction", y && "selected"],
    container: ["container"]
  }, co, r);
}, xo = j("div", {
  name: "MuiListItem",
  slot: "Root",
  overridesResolver: go
})(({
  theme: e,
  ownerState: o
}) => c({
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "center",
  position: "relative",
  textDecoration: "none",
  width: "100%",
  boxSizing: "border-box",
  textAlign: "left"
}, !o.disablePadding && c({
  paddingTop: 8,
  paddingBottom: 8
}, o.dense && {
  paddingTop: 4,
  paddingBottom: 4
}, !o.disableGutters && {
  paddingLeft: 16,
  paddingRight: 16
}, !!o.secondaryAction && {
  // Add some space to avoid collision as `ListItemSecondaryAction`
  // is absolutely positioned.
  paddingRight: 48
}), !!o.secondaryAction && {
  [`& > .${po.root}`]: {
    paddingRight: 48
  }
}, {
  [`&.${w.focusVisible}`]: {
    backgroundColor: (e.vars || e).palette.action.focus
  },
  [`&.${w.selected}`]: {
    backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : I(e.palette.primary.main, e.palette.action.selectedOpacity),
    [`&.${w.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : I(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
    }
  },
  [`&.${w.disabled}`]: {
    opacity: (e.vars || e).palette.action.disabledOpacity
  }
}, o.alignItems === "flex-start" && {
  alignItems: "flex-start"
}, o.divider && {
  borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
  backgroundClip: "padding-box"
}, o.button && {
  transition: e.transitions.create("background-color", {
    duration: e.transitions.duration.shortest
  }),
  "&:hover": {
    textDecoration: "none",
    backgroundColor: (e.vars || e).palette.action.hover,
    // Reset on touch devices, it doesn't add specificity
    "@media (hover: none)": {
      backgroundColor: "transparent"
    }
  },
  [`&.${w.selected}:hover`]: {
    backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : I(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity),
    // Reset on touch devices, it doesn't add specificity
    "@media (hover: none)": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : I(e.palette.primary.main, e.palette.action.selectedOpacity)
    }
  }
}, o.hasSecondaryAction && {
  // Add some space to avoid collision as `ListItemSecondaryAction`
  // is absolutely positioned.
  paddingRight: 48
})), $o = j("li", {
  name: "MuiListItem",
  slot: "Container",
  overridesResolver: (e, o) => o.container
})({
  position: "relative"
}), Te = /* @__PURE__ */ C.forwardRef(function(o, t) {
  const r = q({
    props: o,
    name: "MuiListItem"
  }), {
    alignItems: n = "center",
    autoFocus: d = !1,
    button: f = !1,
    children: u,
    className: b,
    component: s,
    components: y = {},
    componentsProps: m = {},
    ContainerComponent: $ = "li",
    ContainerProps: {
      className: x
    } = {},
    dense: v = !1,
    disabled: h = !1,
    disableGutters: k = !1,
    disablePadding: O = !1,
    divider: V = !1,
    focusVisibleClassName: ee,
    secondaryAction: Y,
    selected: oe = !1,
    slotProps: G = {},
    slots: ae = {}
  } = r, Z = F(r.ContainerProps, mo), te = F(r, vo), J = C.useContext(K), L = C.useMemo(() => ({
    dense: v || J.dense || !1,
    alignItems: n,
    disableGutters: k
  }), [n, J.dense, v, k]), D = C.useRef(null);
  xe(() => {
    d && (D.current ? D.current.focus() : process.env.NODE_ENV !== "production" && console.error("MUI: Unable to set focus to a ListItem whose component has not been rendered."));
  }, [d]);
  const T = C.Children.toArray(u), N = T.length && ie(T[T.length - 1], ["ListItemSecondaryAction"]), A = c({}, r, {
    alignItems: n,
    autoFocus: d,
    button: f,
    dense: L.dense,
    disabled: h,
    disableGutters: k,
    disablePadding: O,
    divider: V,
    hasSecondaryAction: N,
    selected: oe
  }), B = Co(A), z = le(D, t), R = ae.root || y.Root || xo, g = G.root || m.root || {}, E = c({
    className: P(B.root, g.className, b),
    disabled: h
  }, te);
  let M = s || "li";
  return f && (E.component = s || "div", E.focusVisibleClassName = P(w.focusVisible, ee), M = se), N ? (M = !E.component && !s ? "div" : M, $ === "li" && (M === "li" ? M = "div" : E.component === "li" && (E.component = "div")), /* @__PURE__ */ i.jsx(K.Provider, {
    value: L,
    children: /* @__PURE__ */ i.jsxs($o, c({
      as: $,
      className: P(B.container, x),
      ref: z,
      ownerState: A
    }, Z, {
      children: [/* @__PURE__ */ i.jsx(R, c({}, g, !pe(R) && {
        as: M,
        ownerState: c({}, A, g.ownerState)
      }, E, {
        children: T
      })), T.pop()]
    }))
  })) : /* @__PURE__ */ i.jsx(K.Provider, {
    value: L,
    children: /* @__PURE__ */ i.jsxs(R, c({}, g, {
      as: M,
      ref: z
    }, !pe(R) && {
      ownerState: c({}, A, g.ownerState)
    }, E, {
      children: [T, Y && /* @__PURE__ */ i.jsx(ce, {
        children: Y
      })]
    }))
  });
});
process.env.NODE_ENV !== "production" && (Te.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Defines the `align-items` style property.
   * @default 'center'
   */
  alignItems: a.oneOf(["center", "flex-start"]),
  /**
   * If `true`, the list item is focused during the first mount.
   * Focus will also be triggered if the value changes from false to true.
   * @default false
   * @deprecated checkout [ListItemButton](/material-ui/api/list-item-button/) instead
   */
  autoFocus: a.bool,
  /**
   * If `true`, the list item is a button (using `ButtonBase`). Props intended
   * for `ButtonBase` can then be applied to `ListItem`.
   * @default false
   * @deprecated checkout [ListItemButton](/material-ui/api/list-item-button/) instead
   */
  button: a.bool,
  /**
   * The content of the component if a `ListItemSecondaryAction` is used it must
   * be the last child.
   */
  children: Ie(a.node, (e) => {
    const o = C.Children.toArray(e.children);
    let t = -1;
    for (let r = o.length - 1; r >= 0; r -= 1) {
      const n = o[r];
      if (ie(n, ["ListItemSecondaryAction"])) {
        t = r;
        break;
      }
    }
    return t !== -1 && t !== o.length - 1 ? new Error("MUI: You used an element after ListItemSecondaryAction. For ListItem to detect that it has a secondary action you must pass it as the last child to ListItem.") : null;
  }),
  /**
   * Override or extend the styles applied to the component.
   */
  classes: a.object,
  /**
   * @ignore
   */
  className: a.string,
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: a.elementType,
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `slots` prop.
   * It's recommended to use the `slots` prop instead.
   *
   * @default {}
   */
  components: a.shape({
    Root: a.elementType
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
  componentsProps: a.shape({
    root: a.object
  }),
  /**
   * The container component used when a `ListItemSecondaryAction` is the last child.
   * @default 'li'
   * @deprecated
   */
  ContainerComponent: we,
  /**
   * Props applied to the container component if used.
   * @default {}
   * @deprecated
   */
  ContainerProps: a.object,
  /**
   * If `true`, compact vertical padding designed for keyboard and mouse input is used.
   * The prop defaults to the value inherited from the parent List component.
   * @default false
   */
  dense: a.bool,
  /**
   * If `true`, the component is disabled.
   * @default false
   * @deprecated checkout [ListItemButton](/material-ui/api/list-item-button/) instead
   */
  disabled: a.bool,
  /**
   * If `true`, the left and right padding is removed.
   * @default false
   */
  disableGutters: a.bool,
  /**
   * If `true`, all padding is removed.
   * @default false
   */
  disablePadding: a.bool,
  /**
   * If `true`, a 1px light border is added to the bottom of the list item.
   * @default false
   */
  divider: a.bool,
  /**
   * @ignore
   */
  focusVisibleClassName: a.string,
  /**
   * The element to display at the end of ListItem.
   */
  secondaryAction: a.node,
  /**
   * Use to apply selected styling.
   * @default false
   * @deprecated checkout [ListItemButton](/material-ui/api/list-item-button/) instead
   */
  selected: a.bool,
  /**
   * The extra props for the slot components.
   * You can override the existing props or add new ones.
   *
   * This prop is an alias for the `componentsProps` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slotProps: a.shape({
    root: a.object
  }),
  /**
   * The components used for each slot inside.
   *
   * This prop is an alias for the `components` prop, which will be deprecated in the future.
   *
   * @default {}
   */
  slots: a.shape({
    root: a.elementType
  }),
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: a.oneOfType([a.arrayOf(a.oneOfType([a.func, a.object, a.bool])), a.func, a.object])
});
function ho(e) {
  return W("MuiListItemText", e);
}
const ve = U("MuiListItemText", ["root", "multiline", "dense", "inset", "primary", "secondary"]), Io = ["children", "className", "disableTypography", "inset", "primary", "primaryTypographyProps", "secondary", "secondaryTypographyProps"], ko = (e) => {
  const {
    classes: o,
    inset: t,
    primary: r,
    secondary: n,
    dense: d
  } = e;
  return H({
    root: ["root", t && "inset", d && "dense", r && n && "multiline"],
    primary: ["primary"],
    secondary: ["secondary"]
  }, ho, o);
}, Po = j("div", {
  name: "MuiListItemText",
  slot: "Root",
  overridesResolver: (e, o) => {
    const {
      ownerState: t
    } = e;
    return [{
      [`& .${ve.primary}`]: o.primary
    }, {
      [`& .${ve.secondary}`]: o.secondary
    }, o.root, t.inset && o.inset, t.primary && t.secondary && o.multiline, t.dense && o.dense];
  }
})(({
  ownerState: e
}) => c({
  flex: "1 1 auto",
  minWidth: 0,
  marginTop: 4,
  marginBottom: 4
}, e.primary && e.secondary && {
  marginTop: 6,
  marginBottom: 6
}, e.inset && {
  paddingLeft: 56
})), Ne = /* @__PURE__ */ C.forwardRef(function(o, t) {
  const r = q({
    props: o,
    name: "MuiListItemText"
  }), {
    children: n,
    className: d,
    disableTypography: f = !1,
    inset: u = !1,
    primary: b,
    primaryTypographyProps: s,
    secondary: y,
    secondaryTypographyProps: m
  } = r, $ = F(r, Io), {
    dense: x
  } = C.useContext(K);
  let v = b ?? n, h = y;
  const k = c({}, r, {
    disableTypography: f,
    inset: u,
    primary: !!v,
    secondary: !!h,
    dense: x
  }), O = ko(k);
  return v != null && v.type !== _ && !f && (v = /* @__PURE__ */ i.jsx(_, c({
    variant: x ? "body2" : "body1",
    className: O.primary,
    component: s != null && s.variant ? void 0 : "span",
    display: "block"
  }, s, {
    children: v
  }))), h != null && h.type !== _ && !f && (h = /* @__PURE__ */ i.jsx(_, c({
    variant: "body2",
    className: O.secondary,
    color: "text.secondary",
    display: "block"
  }, m, {
    children: h
  }))), /* @__PURE__ */ i.jsxs(Po, c({
    className: P(O.root, d),
    ownerState: k,
    ref: t
  }, $, {
    children: [v, h]
  }));
});
process.env.NODE_ENV !== "production" && (Ne.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Alias for the `primary` prop.
   */
  children: a.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: a.object,
  /**
   * @ignore
   */
  className: a.string,
  /**
   * If `true`, the children won't be wrapped by a Typography component.
   * This can be useful to render an alternative Typography variant by wrapping
   * the `children` (or `primary`) text, and optional `secondary` text
   * with the Typography component.
   * @default false
   */
  disableTypography: a.bool,
  /**
   * If `true`, the children are indented.
   * This should be used if there is no left avatar or left icon.
   * @default false
   */
  inset: a.bool,
  /**
   * The main content element.
   */
  primary: a.node,
  /**
   * These props will be forwarded to the primary typography component
   * (as long as disableTypography is not `true`).
   */
  primaryTypographyProps: a.object,
  /**
   * The secondary content element.
   */
  secondary: a.node,
  /**
   * These props will be forwarded to the secondary typography component
   * (as long as disableTypography is not `true`).
   */
  secondaryTypographyProps: a.object,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: a.oneOfType([a.arrayOf(a.oneOfType([a.func, a.object, a.bool])), a.func, a.object])
});
var de = {}, ne = {};
const Oo = /* @__PURE__ */ Fe(He);
var ge;
function To() {
  return ge || (ge = 1, function(e) {
    "use client";
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), Object.defineProperty(e, "default", {
      enumerable: !0,
      get: function() {
        return o.createSvgIcon;
      }
    });
    var o = Oo;
  }(ne)), ne;
}
var No = Ue;
Object.defineProperty(de, "__esModule", {
  value: !0
});
var je = de.default = void 0, jo = No(To()), Ro = i;
je = de.default = (0, jo.default)(/* @__PURE__ */ (0, Ro.jsx)("path", {
  d: "M5 20h14v-2H5zM19 9h-4V3H9v6H5l7 7z"
}), "Download");
function Lo() {
  const [e, o] = Q.useState([]), [t, r] = Q.useState(!1), [n, d] = Q.useState("");
  Q.useEffect(() => {
    f();
  }, []);
  async function f() {
    var s, y;
    r(!0);
    try {
      const m = await chrome.tabs.query({ active: !0, currentWindow: !0 });
      if (m[0]) {
        const [$, x] = await Promise.allSettled([
          chrome.tabs.sendMessage(m[0].id, { action: "get-media" }),
          chrome.tabs.sendMessage(m[0].id, { action: "get-cookies" })
        ]);
        $.status === "fulfilled" && ((s = $.value) != null && s.media) && o($.value.media), x.status === "fulfilled" && ((y = x.value) != null && y.cookies) && d(x.value.cookies);
      }
    } catch (m) {
      console.error("Failed to load page data:", m);
    } finally {
      r(!1);
    }
  }
  async function u(s, y) {
    const m = s.split(".").pop() || "jpg", $ = `media-${y}.${m}`;
    chrome.runtime.sendMessage({
      action: "download",
      url: s,
      filename: $,
      cookies: n
    });
  }
  async function b() {
    e.forEach((s, y) => u(s.url, y));
  }
  return /* @__PURE__ */ i.jsxs(re, { sx: { width: 350, p: 2 }, children: [
    /* @__PURE__ */ i.jsxs(re, { display: "flex", alignItems: "center", mb: 2, children: [
      /* @__PURE__ */ i.jsx(je, { sx: { mr: 1 } }),
      /* @__PURE__ */ i.jsx(_, { variant: "h6", children: "Personal Downloader" })
    ] }),
    t ? /* @__PURE__ */ i.jsx(re, { display: "flex", justifyContent: "center", p: 2, children: /* @__PURE__ */ i.jsx(Oe, {}) }) : e.length === 0 ? /* @__PURE__ */ i.jsx(_, { color: "text.secondary", children: "No media found on this page." }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs(_, { variant: "body2", color: "text.secondary", mb: 1, children: [
        "Found ",
        e.length,
        " items"
      ] }),
      /* @__PURE__ */ i.jsx(Ge, { dense: !0, children: e.slice(0, 10).map((s, y) => /* @__PURE__ */ i.jsxs(Te, { button: !0, onClick: () => u(s.url, y), children: [
        /* @__PURE__ */ i.jsx(
          Ne,
          {
            primary: `Item ${y + 1}`,
            secondary: s.type
          }
        ),
        /* @__PURE__ */ i.jsx(Pe, { label: s.type, size: "small" })
      ] }, y)) }),
      /* @__PURE__ */ i.jsxs(
        Be,
        {
          fullWidth: !0,
          variant: "contained",
          onClick: b,
          sx: { mt: 2 },
          children: [
            "Download All (",
            e.length,
            ")"
          ]
        }
      )
    ] })
  ] });
}
export {
  Lo as default
};
