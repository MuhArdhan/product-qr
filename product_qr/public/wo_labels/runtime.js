// @__NO_SIDE_EFFECTS__
function uo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const r of e.split(",")) t[r] = 1;
  return (r) => r in t;
}
const ae = {}, Tt = [], ot = () => {
}, Gs = () => !1, Kn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Gn = (e) => e.startsWith("onUpdate:"), ke = Object.assign, co = (e, t) => {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}, yl = Object.prototype.hasOwnProperty, ee = (e, t) => yl.call(e, t), J = Array.isArray, kt = (e) => gn(e) === "[object Map]", It = (e) => gn(e) === "[object Set]", $o = (e) => gn(e) === "[object Date]", X = (e) => typeof e == "function", de = (e) => typeof e == "string", st = (e) => typeof e == "symbol", se = (e) => e !== null && typeof e == "object", Js = (e) => (se(e) || X(e)) && X(e.then) && X(e.catch), Qs = Object.prototype.toString, gn = (e) => Qs.call(e), wl = (e) => gn(e).slice(8, -1), Xs = (e) => gn(e) === "[object Object]", fo = (e) => de(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ uo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Jn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((r) => t[r] || (t[r] = e(r)));
}, vl = /-\w/g, je = Jn(
  (e) => e.replace(vl, (t) => t.slice(1).toUpperCase())
), kl = /\B([A-Z])/g, Nt = Jn(
  (e) => e.replace(kl, "-$1").toLowerCase()
), Ys = Jn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ar = Jn(
  (e) => e ? `on${Ys(e)}` : ""
), rt = (e, t) => !Object.is(e, t), Ln = (e, ...t) => {
  for (let r = 0; r < e.length; r++)
    e[r](...t);
}, Zs = (e, t, r, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: r
  });
}, Qn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ro;
const Xn = () => Ro || (Ro = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ho(e) {
  if (J(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r], s = de(n) ? Cl(n) : ho(n);
      if (s)
        for (const a in s)
          t[a] = s[a];
    }
    return t;
  } else if (de(e) || se(e))
    return e;
}
const xl = /;(?![^(]*\))/g, _l = /:([^]+)/, Sl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Cl(e) {
  const t = {};
  return e.replace(Sl, (r) => r.startsWith("/*") ? "" : r).split(xl).forEach((r) => {
    if (r) {
      const n = r.split(_l);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Yn(e) {
  let t = "";
  if (de(e))
    t = e;
  else if (J(e))
    for (let r = 0; r < e.length; r++) {
      const n = Yn(e[r]);
      n && (t += n + " ");
    }
  else if (se(e))
    for (const r in e)
      e[r] && (t += r + " ");
  return t.trim();
}
const Al = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", El = /* @__PURE__ */ uo(Al);
function ei(e) {
  return !!e || e === "";
}
function Pl(e, t, r) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = _t(e[s], t[s], r);
  return n;
}
function Io(e, t, r) {
  if (e.size !== t.size) return !1;
  const n = Array.from(t), s = new Uint8Array(n.length);
  for (const a of e) {
    let o = -1;
    for (let i = 0; i < n.length; i++)
      if (!s[i] && _t(a, n[i], r)) {
        o = i;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function Tl(e, t, r) {
  let n = kt(e), s = kt(t);
  if (n || s || (n = It(e), s = It(t), n || s))
    return n && s ? Io(e, t, r) : !1;
  const a = Object.keys(e).length, o = Object.keys(t).length;
  if (a !== o)
    return !1;
  for (const i in e) {
    const l = e.hasOwnProperty(i), u = t.hasOwnProperty(i);
    if (l && !u || !l && u || !_t(e[i], t[i], r))
      return !1;
  }
  return String(e) === String(t);
}
function No(e, t, r, n) {
  r || (r = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, a] = r;
  if (s.has(e) || a.has(t))
    return s.get(e) === t && a.get(t) === e;
  s.set(e, t), a.set(t, e);
  const o = n(e, t, r);
  return s.delete(e), a.delete(t), o;
}
function _t(e, t, r) {
  if (e === t) return !0;
  let n = $o(e), s = $o(t);
  return n || s ? n && s ? e.getTime() === t.getTime() : !1 : (n = st(e), s = st(t), n || s ? e === t : (n = J(e), s = J(t), n || s ? n && s ? No(e, t, r, Pl) : !1 : (n = se(e), s = se(t), n || s ? !n || !s ? !1 : No(e, t, r, Tl) : String(e) === String(t))));
}
function Ml(e, t) {
  return e.findIndex((r) => _t(r, t));
}
const ti = (e) => !!(e && e.__v_isRef === !0), Y = (e) => de(e) ? e : e == null ? "" : J(e) || se(e) && (e.toString === Qs || !X(e.toString)) ? ti(e) ? Y(e.value) : JSON.stringify(e, ni, 2) : String(e), ni = (e, t) => ti(t) ? ni(e, t.value) : kt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (r, [n, s], a) => (r[ur(n, a) + " =>"] = s, r),
    {}
  )
} : It(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((r) => ur(r))
} : st(t) ? ur(t) : se(t) && !J(t) && !Xs(t) ? String(t) : t, ur = (e, t = "") => {
  var r;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    st(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e
  );
};
let me;
class Ll {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && me && (me.active ? (this.parent = me, this.index = (me.scopes || (me.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, r;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, r = n.length; t < r; t++)
          n[t].pause();
      }
      for (t = 0, r = this.effects.length; t < r; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, r;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, r = s.length; t < r; t++)
          s[t].resume();
      }
      const n = this.effects.slice();
      for (t = 0, r = n.length; t < r; t++)
        n[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const r = me;
      try {
        return me = this, t();
      } finally {
        me = r;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = me, me = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (me === this)
        me = this.prevScope;
      else {
        let t = me;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let r, n;
      for (r = 0, n = this.effects.length; r < n; r++)
        this.effects[r].stop();
      for (this.effects.length = 0, r = 0, n = this.cleanups.length; r < n; r++)
        this.cleanups[r]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (r = 0, n = s.length; r < n; r++)
          s[r].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function $l() {
  return me;
}
let ue;
const cr = /* @__PURE__ */ new WeakSet();
class ri {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, me && (me.active ? me.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, cr.has(this) && (cr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || si(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Oo(this), ii(this);
    const t = ue, r = Ve;
    ue = this, Ve = !0;
    try {
      return this.fn();
    } finally {
      li(this), ue = t, Ve = r, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        mo(t);
      this.deps = this.depsTail = void 0, Oo(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Jr(this) && this.run();
  }
  get dirty() {
    return Jr(this);
  }
}
let oi = 0, en, tn;
function si(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = tn, tn = e;
    return;
  }
  e.next = en, en = e;
}
function po() {
  oi++;
}
function go() {
  if (--oi > 0)
    return;
  if (tn) {
    let t = tn;
    for (tn = void 0; t; ) {
      const r = t.next;
      t.next = void 0, t.flags &= -9, t = r;
    }
  }
  let e;
  for (; en; ) {
    let t = en;
    for (en = void 0; t; ) {
      const r = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = r;
    }
  }
  if (e) throw e;
}
function ii(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function li(e) {
  let t, r = e.depsTail, n = r;
  for (; n; ) {
    const s = n.prevDep;
    n.version === -1 ? (n === r && (r = s), mo(n), Rl(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = s;
  }
  e.deps = t, e.depsTail = r;
}
function Jr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ai(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ai(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ln) || (e.globalVersion = ln, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Jr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, r = ue, n = Ve;
  ue = e, Ve = !0;
  try {
    ii(e);
    const s = e.fn(e._value);
    (t.version === 0 || rt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    ue = r, Ve = n, li(e), e.flags &= -3;
  }
}
function mo(e, t = !1) {
  const { dep: r, prevSub: n, nextSub: s } = e;
  if (n && (n.nextSub = s, e.prevSub = void 0), s && (s.prevSub = n, e.nextSub = void 0), r.subs === e && (r.subs = n, !n && r.computed)) {
    r.computed.flags &= -5;
    for (let a = r.computed.deps; a; a = a.nextDep)
      mo(a, !0);
  }
  !t && !--r.sc && r.map && r.map.delete(r.key);
}
function Rl(e) {
  const { prevDep: t, nextDep: r } = e;
  t && (t.nextDep = r, e.prevDep = void 0), r && (r.prevDep = t, e.nextDep = void 0);
}
let Ve = !0;
const ui = [];
function it() {
  ui.push(Ve), Ve = !1;
}
function lt() {
  const e = ui.pop();
  Ve = e === void 0 ? !0 : e;
}
function Oo(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const r = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = r;
    }
  }
}
let ln = 0;
class Il {
  constructor(t, r) {
    this.sub = t, this.dep = r, this.version = r.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class bo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ve || ue === this.computed)
      return;
    let r = this.activeLink;
    if (r === void 0 || r.sub !== ue)
      r = this.activeLink = new Il(ue, this), ue.deps ? (r.prevDep = ue.depsTail, ue.depsTail.nextDep = r, ue.depsTail = r) : ue.deps = ue.depsTail = r, ci(r);
    else if (r.version === -1 && (r.version = this.version, r.nextDep)) {
      const n = r.nextDep;
      n.prevDep = r.prevDep, r.prevDep && (r.prevDep.nextDep = n), r.prevDep = ue.depsTail, r.nextDep = void 0, ue.depsTail.nextDep = r, ue.depsTail = r, ue.deps === r && (ue.deps = n);
    }
    return r;
  }
  trigger(t) {
    this.version++, ln++, this.notify(t);
  }
  notify(t) {
    po();
    try {
      for (let r = this.subs; r; r = r.prevSub)
        r.sub.notify() && r.sub.dep.notify();
    } finally {
      go();
    }
  }
}
function ci(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ci(n);
    }
    const r = e.dep.subs;
    r !== e && (e.prevSub = r, r && (r.nextSub = e)), e.dep.subs = e;
  }
}
const Qr = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ Symbol(
  ""
), Xr = /* @__PURE__ */ Symbol(
  ""
), an = /* @__PURE__ */ Symbol(
  ""
);
function we(e, t, r) {
  if (Ve && ue) {
    let n = Qr.get(e);
    n || Qr.set(e, n = /* @__PURE__ */ new Map());
    let s = n.get(r);
    s || (n.set(r, s = new bo()), s.map = n, s.key = r), s.track();
  }
}
function ht(e, t, r, n, s, a) {
  const o = Qr.get(e);
  if (!o) {
    ln++;
    return;
  }
  const i = (l) => {
    l && l.trigger();
  };
  if (po(), t === "clear")
    o.forEach(i);
  else {
    const l = J(e), u = l && fo(r);
    if (l && r === "length") {
      const c = Number(n);
      o.forEach((f, p) => {
        (p === "length" || p === an || !st(p) && p >= c) && i(f);
      });
    } else
      switch ((r !== void 0 || o.has(void 0)) && i(o.get(r)), u && i(o.get(an)), t) {
        case "add":
          l ? u && i(o.get("length")) : (i(o.get($t)), kt(e) && i(o.get(Xr)));
          break;
        case "delete":
          l || (i(o.get($t)), kt(e) && i(o.get(Xr)));
          break;
        case "set":
          kt(e) && i(o.get($t));
          break;
      }
  }
  go();
}
function qt(e) {
  const t = /* @__PURE__ */ te(e);
  return t === e || (we(t, "iterate", an), /* @__PURE__ */ qe(e)) ? t : /* @__PURE__ */ at(e) ? /* @__PURE__ */ xt(e) ? t.map((r) => St(De(r))) : t.map(St) : t.map(De);
}
function Zn(e) {
  return we(e = /* @__PURE__ */ te(e), "iterate", an), e;
}
function Ze(e, t) {
  return /* @__PURE__ */ at(e) ? St(/* @__PURE__ */ xt(e) ? De(t) : t) : De(t);
}
const Nl = {
  __proto__: null,
  [Symbol.iterator]() {
    return fr(this, Symbol.iterator, (e) => Ze(this, e));
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => J(t) ? qt(t) : t)
    );
  },
  entries() {
    return fr(this, "entries", (e) => (e[1] = Ze(this, e[1]), e));
  },
  every(e, t) {
    return ct(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ct(
      this,
      "filter",
      e,
      t,
      (r) => r.map((n) => Ze(this, n)),
      arguments
    );
  },
  find(e, t) {
    return ct(
      this,
      "find",
      e,
      t,
      (r) => Ze(this, r),
      arguments
    );
  },
  findIndex(e, t) {
    return ct(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ct(
      this,
      "findLast",
      e,
      t,
      (r) => Ze(this, r),
      arguments
    );
  },
  findLastIndex(e, t) {
    return ct(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ct(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return dr(this, "includes", e);
  },
  indexOf(...e) {
    return dr(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return dr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ct(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Kt(this, "pop");
  },
  push(...e) {
    return Kt(this, "push", e);
  },
  reduce(e, ...t) {
    return Bo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Bo(this, "reduceRight", e, t);
  },
  shift() {
    return Kt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ct(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Kt(this, "splice", e);
  },
  toReversed() {
    return qt(this).toReversed();
  },
  toSorted(e) {
    return qt(this).toSorted(e);
  },
  toSpliced(...e) {
    return qt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Kt(this, "unshift", e);
  },
  values() {
    return fr(this, "values", (e) => Ze(this, e));
  }
};
function fr(e, t, r) {
  const n = Zn(e), s = n[t], a = s.call(n);
  if (n !== e && !/* @__PURE__ */ qe(e)) {
    if (a[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(a));
      return o.next = () => Fo(a.next(), r), s !== fi[t] && Object.defineProperties(o, {
        return: {
          get() {
            const i = a.return;
            return typeof i == "function" ? i.bind(a) : i;
          }
        },
        throw: {
          get() {
            const i = a.throw;
            return typeof i == "function" ? i.bind(a) : i;
          }
        }
      }), o;
    }
    a._next = a.next, a.next = () => Fo(a._next(), r);
  }
  return a;
}
function Fo(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const fi = Array.prototype;
function ct(e, t, r, n, s, a) {
  const o = Zn(e), i = o !== e && !/* @__PURE__ */ qe(e), l = o[t];
  if (l !== fi[t]) {
    const f = l.apply(e, a);
    return i ? De(f) : f;
  }
  let u = r;
  o !== e && (i ? u = function(f, p) {
    return r.call(this, Ze(e, f), p, e);
  } : r.length > 2 && (u = function(f, p) {
    return r.call(this, f, p, e);
  }));
  const c = l.call(o, u, n);
  return i && s ? s(c) : c;
}
function Bo(e, t, r, n) {
  const s = Zn(e), a = s !== e && !/* @__PURE__ */ qe(e);
  let o = r, i = !1;
  s !== e && (a ? (i = n.length === 0, o = function(u, c, f) {
    return i && (i = !1, u = Ze(e, u)), r.call(this, u, Ze(e, c), f, e);
  }) : r.length > 3 && (o = function(u, c, f) {
    return r.call(this, u, c, f, e);
  }));
  const l = s[t](o, ...n);
  return i ? Ze(e, l) : l;
}
function dr(e, t, r) {
  const n = /* @__PURE__ */ te(e);
  we(n, "iterate", an);
  const s = n[t](...r);
  return (s === -1 || s === !1) && /* @__PURE__ */ vo(r[0]) ? (r[0] = /* @__PURE__ */ te(r[0]), n[t](...r)) : s;
}
function Kt(e, t, r = []) {
  it(), po();
  const n = (/* @__PURE__ */ te(e))[t].apply(e, r);
  return go(), lt(), n;
}
const Ol = /* @__PURE__ */ uo("__proto__,__v_isRef,__isVue"), di = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(st)
);
function Fl(e) {
  st(e) || (e = String(e));
  const t = /* @__PURE__ */ te(this);
  return we(t, "has", e), t.hasOwnProperty(e);
}
class hi {
  constructor(t = !1, r = !1) {
    this._isReadonly = t, this._isShallow = r;
  }
  get(t, r, n) {
    if (r === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, a = this._isShallow;
    if (r === "__v_isReactive")
      return !s;
    if (r === "__v_isReadonly")
      return s;
    if (r === "__v_isShallow")
      return a;
    if (r === "__v_raw")
      return n === (s ? a ? Kl : bi : a ? mi : gi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const o = J(t);
    if (!s) {
      let l;
      if (o && (l = Nl[r]))
        return l;
      if (r === "hasOwnProperty")
        return Fl;
    }
    const i = Reflect.get(
      t,
      r,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ve(t) ? t : n
    );
    if ((st(r) ? di.has(r) : Ol(r)) || (s || we(t, "get", r), a))
      return i;
    if (/* @__PURE__ */ ve(i)) {
      const l = o && fo(r) ? i : i.value;
      return s && se(l) ? /* @__PURE__ */ Zr(l) : l;
    }
    return se(i) ? s ? /* @__PURE__ */ Zr(i) : /* @__PURE__ */ er(i) : i;
  }
}
class pi extends hi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, r, n, s) {
    let a = t[r];
    const o = J(t) && fo(r);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ at(a);
      if (!/* @__PURE__ */ qe(n) && !/* @__PURE__ */ at(n) && (a = /* @__PURE__ */ te(a), n = /* @__PURE__ */ te(n)), !o && /* @__PURE__ */ ve(a) && !/* @__PURE__ */ ve(n))
        return u || (a.value = n), !0;
    }
    const i = o ? Number(r) < t.length : ee(t, r), l = Reflect.set(
      t,
      r,
      n,
      /* @__PURE__ */ ve(t) ? t : s
    );
    return t === /* @__PURE__ */ te(s) && l && (i ? rt(n, a) && ht(t, "set", r, n) : ht(t, "add", r, n)), l;
  }
  deleteProperty(t, r) {
    const n = ee(t, r);
    t[r];
    const s = Reflect.deleteProperty(t, r);
    return s && n && ht(t, "delete", r, void 0), s;
  }
  has(t, r) {
    const n = Reflect.has(t, r);
    return (!st(r) || !di.has(r)) && we(t, "has", r), n;
  }
  ownKeys(t) {
    return we(
      t,
      "iterate",
      J(t) ? "length" : $t
    ), Reflect.ownKeys(t);
  }
}
class Bl extends hi {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, r) {
    return !0;
  }
  deleteProperty(t, r) {
    return !0;
  }
}
const ql = /* @__PURE__ */ new pi(), Dl = /* @__PURE__ */ new Bl(), Ul = /* @__PURE__ */ new pi(!0);
const Yr = (e) => e, _n = (e) => Reflect.getPrototypeOf(e);
function zl(e, t, r) {
  return function(...n) {
    const s = this.__v_raw, a = /* @__PURE__ */ te(s), o = kt(a), i = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = s[e](...n), c = r ? Yr : t ? St : De;
    return !t && we(
      a,
      "iterate",
      l ? Xr : $t
    ), ke(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: f, done: p } = u.next();
          return p ? { value: f, done: p } : {
            value: i ? [c(f[0]), c(f[1])] : c(f),
            done: p
          };
        }
      }
    );
  };
}
function Sn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Hl(e, t) {
  const r = {
    get(s) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), i = /* @__PURE__ */ te(s);
      e || (rt(s, i) && we(o, "get", s), we(o, "get", i));
      const { has: l } = _n(o), u = t ? Yr : e ? St : De;
      if (l.call(o, s))
        return u(a.get(s));
      if (l.call(o, i))
        return u(a.get(i));
      a !== o && a.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && we(/* @__PURE__ */ te(s), "iterate", $t), s.size;
    },
    has(s) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), i = /* @__PURE__ */ te(s);
      return e || (rt(s, i) && we(o, "has", s), we(o, "has", i)), s === i ? a.has(s) : a.has(s) || a.has(i);
    },
    forEach(s, a) {
      const o = this, i = o.__v_raw, l = /* @__PURE__ */ te(i), u = t ? Yr : e ? St : De;
      return !e && we(l, "iterate", $t), i.forEach((c, f) => s.call(a, u(c), u(f), o));
    }
  };
  return ke(
    r,
    e ? {
      add: Sn("add"),
      set: Sn("set"),
      delete: Sn("delete"),
      clear: Sn("clear")
    } : {
      add(s) {
        const a = /* @__PURE__ */ te(this), o = _n(a), i = /* @__PURE__ */ te(s), l = !t && !/* @__PURE__ */ qe(s) && !/* @__PURE__ */ at(s) ? i : s;
        return o.has.call(a, l) || rt(s, l) && o.has.call(a, s) || rt(i, l) && o.has.call(a, i) || (a.add(l), ht(a, "add", l, l)), this;
      },
      set(s, a) {
        !t && !/* @__PURE__ */ qe(a) && !/* @__PURE__ */ at(a) && (a = /* @__PURE__ */ te(a));
        const o = /* @__PURE__ */ te(this), { has: i, get: l } = _n(o);
        let u = i.call(o, s);
        u || (s = /* @__PURE__ */ te(s), u = i.call(o, s));
        const c = l.call(o, s);
        return o.set(s, a), u ? rt(a, c) && ht(o, "set", s, a) : ht(o, "add", s, a), this;
      },
      delete(s) {
        const a = /* @__PURE__ */ te(this), { has: o, get: i } = _n(a);
        let l = o.call(a, s);
        l || (s = /* @__PURE__ */ te(s), l = o.call(a, s)), i && i.call(a, s);
        const u = a.delete(s);
        return l && ht(a, "delete", s, void 0), u;
      },
      clear() {
        const s = /* @__PURE__ */ te(this), a = s.size !== 0, o = s.clear();
        return a && ht(
          s,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    r[s] = zl(s, e, t);
  }), r;
}
function yo(e, t) {
  const r = Hl(e, t);
  return (n, s, a) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? n : Reflect.get(
    ee(r, s) && s in n ? r : n,
    s,
    a
  );
}
const jl = {
  get: /* @__PURE__ */ yo(!1, !1)
}, Vl = {
  get: /* @__PURE__ */ yo(!1, !0)
}, Wl = {
  get: /* @__PURE__ */ yo(!0, !1)
};
const gi = /* @__PURE__ */ new WeakMap(), mi = /* @__PURE__ */ new WeakMap(), bi = /* @__PURE__ */ new WeakMap(), Kl = /* @__PURE__ */ new WeakMap();
function Gl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function er(e) {
  return /* @__PURE__ */ at(e) ? e : wo(
    e,
    !1,
    ql,
    jl,
    gi
  );
}
// @__NO_SIDE_EFFECTS__
function yi(e) {
  return wo(
    e,
    !1,
    Ul,
    Vl,
    mi
  );
}
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  return wo(
    e,
    !0,
    Dl,
    Wl,
    bi
  );
}
function wo(e, t, r, n, s) {
  if (!se(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const a = s.get(e);
  if (a)
    return a;
  const o = Gl(wl(e));
  if (o === 0)
    return e;
  const i = new Proxy(
    e,
    o === 2 ? n : r
  );
  return s.set(e, i), i;
}
// @__NO_SIDE_EFFECTS__
function xt(e) {
  return /* @__PURE__ */ at(e) ? /* @__PURE__ */ xt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function at(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function qe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function vo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ te(t) : e;
}
function Jl(e) {
  return !ee(e, "__v_skip") && Object.isExtensible(e) && Zs(e, "__v_skip", !0), e;
}
const De = (e) => se(e) ? /* @__PURE__ */ er(e) : e, St = (e) => se(e) ? /* @__PURE__ */ Zr(e) : e;
// @__NO_SIDE_EFFECTS__
function ve(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return Ql(e, !1);
}
function Ql(e, t) {
  return /* @__PURE__ */ ve(e) ? e : new Xl(e, t);
}
class Xl {
  constructor(t, r) {
    this.dep = new bo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = r ? t : /* @__PURE__ */ te(t), this._value = r ? t : De(t), this.__v_isShallow = r;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const r = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ qe(t) || /* @__PURE__ */ at(t);
    t = n ? t : /* @__PURE__ */ te(t), rt(t, r) && (this._rawValue = t, this._value = n ? t : De(t), this.dep.trigger());
  }
}
function oe(e) {
  return /* @__PURE__ */ ve(e) ? e.value : e;
}
const Yl = {
  get: (e, t, r) => t === "__v_raw" ? e : oe(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const s = e[t];
    return /* @__PURE__ */ ve(s) && !/* @__PURE__ */ ve(r) ? (s.value = r, !0) : Reflect.set(e, t, r, n);
  }
};
function wi(e) {
  return /* @__PURE__ */ xt(e) ? e : new Proxy(e, Yl);
}
class Zl {
  constructor(t, r, n) {
    this.fn = t, this.setter = r, this._value = void 0, this.dep = new bo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ln - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !r, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return si(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ai(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function ea(e, t, r = !1) {
  let n, s;
  return X(e) ? n = e : (n = e.get, s = e.set), new Zl(n, s, r);
}
const Cn = {}, In = /* @__PURE__ */ new WeakMap();
let Et;
function ta(e, t = !1, r = Et) {
  if (r) {
    let n = In.get(r);
    n || In.set(r, n = []), n.push(e);
  }
}
function na(e, t, r = ae) {
  const { immediate: n, deep: s, once: a, scheduler: o, augmentJob: i, call: l } = r, u = (x) => s ? x : /* @__PURE__ */ qe(x) || s === !1 || s === 0 ? pt(x, 1) : pt(x);
  let c, f, p, h, m = !1, w = !1;
  if (/* @__PURE__ */ ve(e) ? (f = () => e.value, m = /* @__PURE__ */ qe(e)) : /* @__PURE__ */ xt(e) ? (f = () => u(e), m = !0) : J(e) ? (w = !0, m = e.some((x) => /* @__PURE__ */ xt(x) || /* @__PURE__ */ qe(x)), f = () => e.map((x) => {
    if (/* @__PURE__ */ ve(x))
      return x.value;
    if (/* @__PURE__ */ xt(x))
      return u(x);
    if (X(x))
      return l ? l(x, 2) : x();
  })) : X(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
    if (p) {
      it();
      try {
        p();
      } finally {
        lt();
      }
    }
    const x = Et;
    Et = c;
    try {
      return l ? l(e, 3, [h]) : e(h);
    } finally {
      Et = x;
    }
  } : f = ot, t && s) {
    const x = f, B = s === !0 ? 1 / 0 : s;
    f = () => pt(x(), B);
  }
  const $ = $l(), A = () => {
    c.stop(), $ && $.active && co($.effects, c);
  };
  if (a && t) {
    const x = t;
    t = (...B) => {
      try {
        return x(...B);
      } finally {
        A();
      }
    };
  }
  let v = w ? new Array(e.length).fill(Cn) : Cn;
  const k = (x) => {
    if (!(!(c.flags & 1) || !c.dirty && !x))
      if (t) {
        const B = c.run();
        if (x || s || m || (w ? B.some((S, b) => rt(S, v[b])) : rt(B, v))) {
          const S = Et;
          it();
          try {
            p && p(), Et = c;
            const b = [
              B,
              // pass undefined as the old value when it's changed for the first time
              v === Cn ? void 0 : w && v[0] === Cn ? [] : v,
              h
            ];
            v = B, l ? l(t, 3, b) : (
              // @ts-expect-error
              t(...b)
            );
          } finally {
            Et = S, lt();
          }
        }
      } else
        c.run();
  };
  return i && i(k), c = new ri(f), c.scheduler = o ? () => o(k, !1) : k, h = (x) => ta(x, !1, c), p = c.onStop = () => {
    const x = In.get(c);
    if (x) {
      if (l)
        l(x, 4);
      else
        for (const B of x) B();
      In.delete(c);
    }
  }, t ? n ? k(!0) : v = c.run() : o ? o(k.bind(null, !0), !0) : c.run(), A.pause = c.pause.bind(c), A.resume = c.resume.bind(c), A.stop = A, A;
}
function pt(e, t = 1 / 0, r) {
  if (t <= 0 || !se(e) || e.__v_skip || (r = r || /* @__PURE__ */ new Map(), (r.get(e) || 0) >= t))
    return e;
  if (r.set(e, t), t--, /* @__PURE__ */ ve(e))
    pt(e.value, t, r);
  else if (J(e))
    for (let n = 0; n < e.length; n++)
      pt(e[n], t, r);
  else if (It(e) || kt(e))
    e.forEach((n) => {
      pt(n, t, r);
    });
  else if (Xs(e)) {
    for (const n in e)
      pt(e[n], t, r);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && pt(e[n], t, r);
  }
  return e;
}
function mn(e, t, r, n) {
  try {
    return n ? e(...n) : e();
  } catch (s) {
    tr(s, t, r);
  }
}
function We(e, t, r, n) {
  if (X(e)) {
    const s = mn(e, t, r, n);
    return s && Js(s) && s.catch((a) => {
      tr(a, t, r);
    }), s;
  }
  if (J(e)) {
    const s = [];
    for (let a = 0; a < e.length; a++)
      s.push(We(e[a], t, r, n));
    return s;
  }
}
function tr(e, t, r, n = !0) {
  const s = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || ae;
  if (t) {
    let i = t.parent;
    const l = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${r}`;
    for (; i; ) {
      const c = i.ec;
      if (c) {
        for (let f = 0; f < c.length; f++)
          if (c[f](e, l, u) === !1)
            return;
      }
      i = i.parent;
    }
    if (a) {
      it(), mn(a, null, 10, [
        e,
        l,
        u
      ]), lt();
      return;
    }
  }
  ra(e, r, s, n, o);
}
function ra(e, t, r, n = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const _e = [];
let Ue = -1;
const et = [];
let wt = null, Ut = 0;
const vi = /* @__PURE__ */ Promise.resolve();
let Nn = null;
function On(e) {
  const t = Nn || vi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function oa(e) {
  let t = Ue + 1, r = _e.length;
  for (; t < r; ) {
    const n = t + r >>> 1, s = _e[n], a = un(s);
    a < e || a === e && s.flags & 2 ? t = n + 1 : r = n;
  }
  return t;
}
function ko(e) {
  if (!(e.flags & 1)) {
    const t = un(e), r = _e[_e.length - 1];
    !r || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= un(r) ? _e.push(e) : _e.splice(oa(t), 0, e), e.flags |= 1, ki();
  }
}
function ki() {
  Nn || (Nn = vi.then(Si));
}
function sa(e) {
  if (!J(e))
    wt && e.id === -1 ? wt.splice(Ut + 1, 0, e) : e.flags & 1 || (et.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      et.push(e[t]);
  ki();
}
function xi(e, t, r, n = Ue + 1) {
  for (; n < _e.length; n++) {
    const s = _e[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      _e.splice(n, 1), n = e ? n - 1 : Ue, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function _i(e, t, r = 0) {
  if (et.length) {
    let n = et, s = 0;
    if (t) {
      n = [];
      for (let o = 0; o < et.length; o++) {
        const i = et[o];
        (i.i !== void 0 ? !i.i || i.i.uid < r : t.has(i)) ? et[s++] = i : n.push(i);
      }
    }
    const a = [...new Set(n)].sort((o, i) => un(o) - un(i));
    if (et.length = s, wt) {
      for (let o = 0; o < a.length; o++)
        wt.push(a[o]);
      return;
    }
    for (wt = a, Ut = 0; Ut < wt.length; Ut++) {
      const o = wt[Ut];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    wt = null, Ut = 0;
  }
}
let hr = !1;
function ia(e, t) {
  if (hr) {
    e();
    return;
  }
  const r = t === void 0 ? void 0 : new Set(et);
  e(), hr = !0;
  try {
    xi(void 0, t), _i(void 0, r, t);
  } finally {
    hr = !1;
  }
}
const un = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Si(e) {
  try {
    for (Ue = 0; Ue < _e.length; Ue++) {
      const t = _e[Ue];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), mn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ue < _e.length; Ue++) {
      const t = _e[Ue];
      t && (t.flags &= -2);
    }
    Ue = -1, _e.length = 0, _i(), Nn = null, (_e.length || et.length) && Si();
  }
}
let Be = null, Ci = null;
function Fn(e) {
  const t = Be;
  return Be = e, Ci = e && e.type.__scopeId || null, t;
}
function la(e, t = Be, r) {
  if (!t || e._n)
    return e;
  const n = (...s) => {
    n._d && Un(-1);
    const a = Fn(t), o = Rt.length;
    let i;
    try {
      i = e(...s);
    } finally {
      for (let l = Rt.length; l > o; l--) Qi();
      Fn(a), n._d && Un(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function pe(e, t) {
  if (Be === null)
    return e;
  const r = ir(Be), n = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [a, o, i, l = ae] = t[s];
    a && (X(a) && (a = {
      mounted: a,
      updated: a
    }), a.deep && pt(o), n.push({
      dir: a,
      instance: r,
      value: o,
      oldValue: void 0,
      arg: i,
      modifiers: l
    }));
  }
  return e;
}
function Ct(e, t, r, n) {
  const s = e.dirs, a = t && t.dirs;
  for (let o = 0; o < s.length; o++) {
    const i = s[o];
    a && (i.oldValue = a[o].value);
    let l = i.dir[n];
    l && (it(), We(l, r, 8, [
      e.el,
      i,
      e,
      t
    ]), lt());
  }
}
function aa(e, t) {
  if (Se) {
    let r = Se.provides;
    const n = Se.parent && Se.parent.provides;
    n === r && (r = Se.provides = Object.create(n)), r[e] = t;
  }
}
function $n(e, t, r = !1) {
  const n = su();
  if (n || Ht) {
    let s = Ht ? Ht._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return r && X(t) ? t.call(n && n.proxy) : t;
  }
}
const ua = /* @__PURE__ */ Symbol.for("v-scx"), ca = () => $n(ua);
function nn(e, t, r) {
  return Ai(e, t, r);
}
function Ai(e, t, r = ae) {
  const { immediate: n, deep: s, flush: a, once: o } = r, i = ke({}, r), l = t && n || !t && a !== "post";
  let u;
  if (hn) {
    if (a === "sync") {
      const h = ca();
      u = h.__watcherHandles || (h.__watcherHandles = []);
    } else if (!l) {
      const h = () => {
      };
      return h.stop = ot, h.resume = ot, h.pause = ot, h;
    }
  }
  const c = Se;
  i.call = (h, m, w) => We(h, c, m, w);
  let f = !1;
  a === "post" ? i.scheduler = (h) => {
    h.i = c, Te(h, c && c.suspense);
  } : a !== "sync" && (f = !0, i.scheduler = (h, m) => {
    m ? h() : ko(h);
  }), i.augmentJob = (h) => {
    t && (h.flags |= 4), f && (h.flags |= 2, c && (h.id = c.uid, h.i = c));
  };
  const p = na(e, t, i);
  return hn && (u ? u.push(p) : l && p()), p;
}
function fa(e, t, r) {
  const n = this.proxy, s = de(e) ? e.includes(".") ? Ei(n, e) : () => n[e] : e.bind(n, n);
  let a;
  X(t) ? a = t : (a = t.handler, r = t);
  const o = bn(this), i = Ai(s, a.bind(n), r);
  return o(), i;
}
function Ei(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let s = 0; s < r.length && n; s++)
      n = n[r[s]];
    return n;
  };
}
const da = /* @__PURE__ */ Symbol("_vte"), nr = (e) => e.__isTeleport, pr = /* @__PURE__ */ Symbol("_leaveCb");
function ha(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const r of e)
      if (r.type !== Ke) {
        t = r;
        break;
      }
  }
  return t;
}
function Pi(e) {
  if (!xo(e))
    return nr(e.type) && e.children ? ha(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: r } = e;
  if (r) {
    if (t & 16)
      return r[0];
    if (t & 32 && X(r.default))
      return r.default();
  }
}
function Bn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const r = e.component.subTree;
    Bn(
      nr(r.type) && Pi(r) || r,
      t
    );
  } else if (e.shapeFlag & 128)
    e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  else if (e.transition = t, e.type === fe && J(e.children)) {
    const r = Fi(e.children, !1);
    r && Bn(r, t);
  }
}
function eo(e) {
  if (e.component)
    return eo(e.component.subTree);
  if (e.type === fe) {
    const t = J(e.children) && Fi(e.children, !1);
    return t ? eo(t) : void 0;
  }
  if (e.type !== Ke)
    return e;
}
function Ti(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function qo(e, t) {
  let r;
  return !!((r = Object.getOwnPropertyDescriptor(e, t)) && !r.configurable);
}
const qn = /* @__PURE__ */ new WeakMap();
function rn(e, t, r, n, s = !1) {
  if (J(e)) {
    e.forEach(
      (w, $) => rn(
        w,
        t && (J(t) ? t[$] : t),
        r,
        n,
        s
      )
    );
    return;
  }
  if (on(n) && !s) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && rn(e, t, r, n.component.subTree);
    return;
  }
  const a = n.shapeFlag & 4 ? ir(n.component) : n.el, o = s ? null : a, { i, r: l } = e, u = t && t.r, c = i.refs === ae ? i.refs = {} : i.refs, f = i.setupState, p = /* @__PURE__ */ te(f), h = f === ae ? Gs : (w) => qo(c, w) ? !1 : ee(p, w), m = (w, $) => !($ && qo(c, $));
  if (u != null && u !== l) {
    if (Do(t), de(u))
      c[u] = null, h(u) && (f[u] = null);
    else if (/* @__PURE__ */ ve(u)) {
      const w = t;
      m(u, w.k) && (u.value = null), w.k && (c[w.k] = null);
    }
  }
  if (X(l))
    mn(l, i, 12, [o, c]);
  else {
    const w = de(l), $ = /* @__PURE__ */ ve(l);
    if (w || $) {
      const A = () => {
        if (e.f) {
          const v = w ? h(l) ? f[l] : c[l] : m() || !e.k ? l.value : c[e.k];
          if (s)
            J(v) && co(v, a);
          else if (J(v))
            v.includes(a) || v.push(a);
          else if (w)
            c[l] = [a], h(l) && (f[l] = c[l]);
          else {
            const k = [a];
            m(l, e.k) && (l.value = k), e.k && (c[e.k] = k);
          }
        } else w ? (c[l] = o, h(l) && (f[l] = o)) : $ && (m(l, e.k) && (l.value = o), e.k && (c[e.k] = o));
      };
      if (o) {
        const v = () => {
          A(), qn.delete(e);
        };
        v.id = -1, qn.set(e, v), Te(v, r);
      } else
        Do(e), A();
    }
  }
}
function Do(e) {
  const t = qn.get(e);
  t && (t.flags |= 8, qn.delete(e));
}
Xn().requestIdleCallback;
Xn().cancelIdleCallback;
const on = (e) => !!e.type.__asyncLoader, xo = (e) => e.type.__isKeepAlive;
function pa(e, t) {
  Mi(e, "a", t);
}
function ga(e, t) {
  Mi(e, "da", t);
}
function Mi(e, t, r = Se) {
  const n = e.__wdc || (e.__wdc = () => {
    let s = r;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (rr(t, n, r), r) {
    let s = r.parent;
    for (; s && s.parent; )
      xo(s.parent.vnode) && ma(n, t, r, s), s = s.parent;
  }
}
function ma(e, t, r, n) {
  const s = rr(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  $i(() => {
    co(n[t], s);
  }, r);
}
function rr(e, t, r = Se, n = !1) {
  if (r) {
    const s = r[e] || (r[e] = []), a = t.__weh || (t.__weh = (...o) => {
      it();
      const i = bn(r), l = We(t, r, e, o);
      return i(), lt(), l;
    });
    return n ? s.unshift(a) : s.push(a), a;
  }
}
const gt = (e) => (t, r = Se) => {
  (!hn || e === "sp") && rr(e, (...n) => t(...n), r);
}, ba = gt("bm"), Li = gt("m"), ya = gt(
  "bu"
), wa = gt("u"), va = gt(
  "bum"
), $i = gt("um"), ka = gt(
  "sp"
), xa = gt("rtg"), _a = gt("rtc");
function Sa(e, t = Se) {
  rr("ec", e, t);
}
const Ca = /* @__PURE__ */ Symbol.for("v-ndc");
function ze(e, t, r, n) {
  let s;
  const a = r, o = J(e);
  if (o || de(e)) {
    const i = o && /* @__PURE__ */ xt(e);
    let l = !1, u = !1;
    i && (l = !/* @__PURE__ */ qe(e), u = /* @__PURE__ */ at(e), e = Zn(e)), s = new Array(e.length);
    for (let c = 0, f = e.length; c < f; c++)
      s[c] = t(
        l ? u ? St(De(e[c])) : De(e[c]) : e[c],
        c,
        void 0,
        a
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let i = 0; i < e; i++)
        s[i] = t(i + 1, i, void 0, a);
    }
  else if (se(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (i, l) => t(i, l, void 0, a)
      );
    else {
      const i = Object.keys(e);
      s = new Array(i.length);
      for (let l = 0, u = i.length; l < u; l++) {
        const c = i[l];
        s[l] = t(e[c], c, l, a);
      }
    }
  else
    s = [];
  return s;
}
const to = (e) => e ? el(e) ? ir(e) : to(e.parent) : null, sn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ke(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => to(e.parent),
    $root: (e) => to(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ii(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ko(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = On.bind(e.proxy)),
    $watch: (e) => fa.bind(e)
  })
), gr = (e, t) => e !== ae && !e.__isScriptSetup && ee(e, t), Aa = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: r, setupState: n, data: s, props: a, accessCache: o, type: i, appContext: l } = e;
    if (t[0] !== "$") {
      const p = o[t];
      if (p !== void 0)
        switch (p) {
          case 1:
            return n[t];
          case 2:
            return s[t];
          case 4:
            return r[t];
          case 3:
            return a[t];
        }
      else {
        if (gr(n, t))
          return o[t] = 1, n[t];
        if (s !== ae && ee(s, t))
          return o[t] = 2, s[t];
        if (ee(a, t))
          return o[t] = 3, a[t];
        if (r !== ae && ee(r, t))
          return o[t] = 4, r[t];
        no && (o[t] = 0);
      }
    }
    const u = sn[t];
    let c, f;
    if (u)
      return t === "$attrs" && we(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (c = i.__cssModules) && (c = c[t])
    )
      return c;
    if (r !== ae && ee(r, t))
      return o[t] = 4, r[t];
    if (
      // global properties
      f = l.config.globalProperties, ee(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, r) {
    const { data: n, setupState: s, ctx: a } = e;
    return gr(s, t) ? (s[t] = r, !0) : n !== ae && ee(n, t) ? (n[t] = r, !0) : ee(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = r, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: r, ctx: n, appContext: s, props: a, type: o }
  }, i) {
    let l;
    return !!(r[i] || e !== ae && i[0] !== "$" && ee(e, i) || gr(t, i) || ee(a, i) || ee(n, i) || ee(sn, i) || ee(s.config.globalProperties, i) || (l = o.__cssModules) && l[i]);
  },
  defineProperty(e, t, r) {
    return r.get != null ? e._.accessCache[t] = 0 : ee(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
  }
};
function Uo(e) {
  return J(e) ? e.reduce(
    (t, r) => (t[r] = null, t),
    {}
  ) : e;
}
let no = !0;
function Ea(e) {
  const t = Ii(e), r = e.proxy, n = e.ctx;
  no = !1, t.beforeCreate && zo(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: a,
    methods: o,
    watch: i,
    provide: l,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: f,
    mounted: p,
    beforeUpdate: h,
    updated: m,
    activated: w,
    deactivated: $,
    beforeDestroy: A,
    beforeUnmount: v,
    destroyed: k,
    unmounted: x,
    render: B,
    renderTracked: S,
    renderTriggered: b,
    errorCaptured: y,
    serverPrefetch: L,
    // public API
    expose: U,
    inheritAttrs: q,
    // assets
    components: j,
    directives: H,
    filters: z
  } = t;
  if (u && Pa(u, n, null), o)
    for (const ne in o) {
      const re = o[ne];
      X(re) && (n[ne] = re.bind(r));
    }
  if (s) {
    const ne = s.call(r, r);
    se(ne) && (e.data = /* @__PURE__ */ er(ne));
  }
  if (no = !0, a)
    for (const ne in a) {
      const re = a[ne], ut = X(re) ? re.bind(r, r) : X(re.get) ? re.get.bind(r, r) : ot, mt = !X(re) && X(re.set) ? re.set.bind(r) : ot, Ne = nt({
        get: ut,
        set: mt
      });
      Object.defineProperty(n, ne, {
        enumerable: !0,
        configurable: !0,
        get: () => Ne.value,
        set: (Ee) => Ne.value = Ee
      });
    }
  if (i)
    for (const ne in i)
      Ri(i[ne], n, r, ne);
  if (l) {
    const ne = X(l) ? l.call(r) : l;
    Reflect.ownKeys(ne).forEach((re) => {
      aa(re, ne[re]);
    });
  }
  c && zo(c, e, "c");
  function D(ne, re) {
    J(re) ? re.forEach((ut) => ne(ut.bind(r))) : re && ne(re.bind(r));
  }
  if (D(ba, f), D(Li, p), D(ya, h), D(wa, m), D(pa, w), D(ga, $), D(Sa, y), D(_a, S), D(xa, b), D(va, v), D($i, x), D(ka, L), J(U))
    if (U.length) {
      const ne = e.exposed || (e.exposed = {});
      U.forEach((re) => {
        Object.defineProperty(ne, re, {
          get: () => r[re],
          set: (ut) => r[re] = ut,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === ot && (e.render = B), q != null && (e.inheritAttrs = q), j && (e.components = j), H && (e.directives = H), L && Ti(e);
}
function Pa(e, t, r = ot) {
  J(e) && (e = ro(e));
  for (const n in e) {
    const s = e[n];
    let a;
    se(s) ? "default" in s ? a = $n(
      s.from || n,
      s.default,
      !0
    ) : a = $n(s.from || n) : a = $n(s), /* @__PURE__ */ ve(a) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => a.value,
      set: (o) => a.value = o
    }) : t[n] = a;
  }
}
function zo(e, t, r) {
  We(
    J(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    r
  );
}
function Ri(e, t, r, n) {
  let s = n.includes(".") ? Ei(r, n) : () => r[n];
  if (de(e)) {
    const a = t[e];
    X(a) && nn(s, a);
  } else if (X(e))
    nn(s, e.bind(r));
  else if (se(e))
    if (J(e))
      e.forEach((a) => Ri(a, t, r, n));
    else {
      const a = X(e.handler) ? e.handler.bind(r) : t[e.handler];
      X(a) && nn(s, a, e);
    }
}
function Ii(e) {
  const t = e.type, { mixins: r, extends: n } = t, {
    mixins: s,
    optionsCache: a,
    config: { optionMergeStrategies: o }
  } = e.appContext, i = a.get(t);
  let l;
  return i ? l = i : !s.length && !r && !n ? l = t : (l = {}, s.length && s.forEach(
    (u) => Dn(l, u, o, !0)
  ), Dn(l, t, o)), se(t) && a.set(t, l), l;
}
function Dn(e, t, r, n = !1) {
  const { mixins: s, extends: a } = t;
  a && Dn(e, a, r, !0), s && s.forEach(
    (o) => Dn(e, o, r, !0)
  );
  for (const o in t)
    if (!(n && o === "expose")) {
      const i = Ta[o] || r && r[o];
      e[o] = i ? i(e[o], t[o]) : t[o];
    }
  return e;
}
const Ta = {
  data: Ho,
  props: jo,
  emits: jo,
  // objects
  methods: Xt,
  computed: Xt,
  // lifecycle
  beforeCreate: xe,
  created: xe,
  beforeMount: xe,
  mounted: xe,
  beforeUpdate: xe,
  updated: xe,
  beforeDestroy: xe,
  beforeUnmount: xe,
  destroyed: xe,
  unmounted: xe,
  activated: xe,
  deactivated: xe,
  errorCaptured: xe,
  serverPrefetch: xe,
  // assets
  components: Xt,
  directives: Xt,
  // watch
  watch: La,
  // provide / inject
  provide: Ho,
  inject: Ma
};
function Ho(e, t) {
  return t ? e ? function() {
    return ke(
      X(e) ? e.call(this, this) : e,
      X(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ma(e, t) {
  return Xt(ro(e), ro(t));
}
function ro(e) {
  if (J(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++)
      t[e[r]] = e[r];
    return t;
  }
  return e;
}
function xe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Xt(e, t) {
  return e ? ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function jo(e, t) {
  return e ? J(e) && J(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ke(
    /* @__PURE__ */ Object.create(null),
    Uo(e),
    Uo(t ?? {})
  ) : t;
}
function La(e, t) {
  if (!e) return t;
  if (!t) return e;
  const r = ke(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    r[n] = xe(e[n], t[n]);
  return r;
}
function Ni() {
  return {
    app: null,
    config: {
      isNativeTag: Gs,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let $a = 0;
function Ra(e, t) {
  return function(n, s = null) {
    X(n) || (n = ke({}, n)), s != null && !se(s) && (s = null);
    const a = Ni(), o = /* @__PURE__ */ new WeakSet(), i = [];
    let l = !1;
    const u = a.app = {
      _uid: $a++,
      _component: n,
      _props: s,
      _container: null,
      _context: a,
      _instance: null,
      version: fu,
      get config() {
        return a.config;
      },
      set config(c) {
      },
      use(c, ...f) {
        return o.has(c) || (c && X(c.install) ? (o.add(c), c.install(u, ...f)) : X(c) && (o.add(c), c(u, ...f))), u;
      },
      mixin(c) {
        return a.mixins.includes(c) || a.mixins.push(c), u;
      },
      component(c, f) {
        return f ? (a.components[c] = f, u) : a.components[c];
      },
      directive(c, f) {
        return f ? (a.directives[c] = f, u) : a.directives[c];
      },
      mount(c, f, p) {
        if (!l) {
          const h = u._ceVNode || Ce(n, s);
          return h.appContext = a, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(h, c, p), l = !0, u._container = c, c.__vue_app__ = u, ir(h.component);
        }
      },
      onUnmount(c) {
        i.push(c);
      },
      unmount() {
        l && (We(
          i,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, f) {
        return a.provides[c] = f, u;
      },
      runWithContext(c) {
        const f = Ht;
        Ht = u;
        try {
          return c();
        } finally {
          Ht = f;
        }
      }
    };
    return u;
  };
}
let Ht = null;
const Ia = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${je(t)}Modifiers`] || e[`${Nt(t)}Modifiers`];
function Na(e, t, ...r) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ae;
  let s = r;
  const a = t.startsWith("update:"), o = a && Ia(n, t.slice(7));
  o && (o.trim && (s = r.map((c) => de(c) ? c.trim() : c)), o.number && (s = s.map(Qn)));
  let i, l = n[i = ar(t)] || // also try camelCase event handler (#2249)
  n[i = ar(je(t))];
  !l && a && (l = n[i = ar(Nt(t))]), l && We(
    l,
    e,
    6,
    s
  );
  const u = n[i + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, We(
      u,
      e,
      6,
      s
    );
  }
}
const Oa = /* @__PURE__ */ new WeakMap();
function Oi(e, t, r = !1) {
  const n = r ? Oa : t.emitsCache, s = n.get(e);
  if (s !== void 0)
    return s;
  const a = e.emits;
  let o = {}, i = !1;
  if (!X(e)) {
    const l = (u) => {
      const c = Oi(u, t, !0);
      c && (i = !0, ke(o, c));
    };
    !r && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !a && !i ? (se(e) && n.set(e, null), null) : (J(a) ? a.forEach((l) => o[l] = null) : ke(o, a), se(e) && n.set(e, o), o);
}
function or(e, t) {
  return !e || !Kn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ee(e, t[0].toLowerCase() + t.slice(1)) || ee(e, Nt(t)) || ee(e, t));
}
function Vo(e) {
  const {
    type: t,
    vnode: r,
    proxy: n,
    withProxy: s,
    propsOptions: [a],
    slots: o,
    attrs: i,
    emit: l,
    render: u,
    renderCache: c,
    props: f,
    data: p,
    setupState: h,
    ctx: m,
    inheritAttrs: w
  } = e, $ = Fn(e);
  let A, v;
  try {
    if (r.shapeFlag & 4) {
      const x = s || n, B = x;
      A = tt(
        u.call(
          B,
          x,
          c,
          f,
          h,
          p,
          m
        )
      ), v = i;
    } else {
      const x = t;
      A = tt(
        x.length > 1 ? x(
          f,
          { attrs: i, slots: o, emit: l }
        ) : x(
          f,
          null
        )
      ), v = t.props ? i : Fa(i);
    }
  } catch (x) {
    Rt.length = 0, tr(x, e, 1), A = Ce(Ke);
  }
  let k = A;
  if (v && w !== !1) {
    const x = Object.keys(v), { shapeFlag: B } = k;
    x.length && B & 7 && (a && x.some(Gn) && (v = Ba(
      v,
      a
    )), k = jt(k, v, !1, !0));
  }
  if (r.dirs && (k = jt(k, null, !1, !0), k.dirs = k.dirs ? k.dirs.concat(r.dirs) : r.dirs), r.transition) {
    const x = nr(k.type) && Pi(k) || k;
    Bn(x, r.transition);
  }
  return A = k, Fn($), A;
}
function Fi(e, t = !0) {
  let r;
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (fn(s)) {
      if (s.type !== Ke || s.children === "v-if") {
        if (r)
          return;
        r = s;
      }
    } else
      return;
  }
  return r;
}
const Fa = (e) => {
  let t;
  for (const r in e)
    (r === "class" || r === "style" || Kn(r)) && ((t || (t = {}))[r] = e[r]);
  return t;
}, Ba = (e, t) => {
  const r = {};
  for (const n in e)
    (!Gn(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
  return r;
};
function qa(e, t, r) {
  const { props: n, children: s, component: a } = e, { props: o, children: i, patchFlag: l } = t, u = a.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (r && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return n ? Wo(n, o, u) : !!o;
    if (l & 8) {
      const c = t.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        const p = c[f];
        if (Bi(o, n, p) && !or(u, p))
          return !0;
      }
    }
  } else
    return (s || i) && (!i || !i.$stable) ? !0 : n === o ? !1 : n ? o ? Wo(n, o, u) : !0 : !!o;
  return !1;
}
function Wo(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < n.length; s++) {
    const a = n[s];
    if (!ee(e, a) || Bi(t, e, a) && !or(r, a))
      return !0;
  }
  return !1;
}
function Bi(e, t, r) {
  const n = e[r], s = t[r];
  return r === "style" && se(n) && se(s) ? !_t(n, s) : n !== s;
}
function Da({ vnode: e, parent: t, suspense: r }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = n, e = s), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  r && r.activeBranch === e && (r.vnode.el = n);
}
const qi = {}, Di = () => Object.create(qi), Ui = (e) => Object.getPrototypeOf(e) === qi;
function Ua(e, t, r, n = !1) {
  const s = {}, a = Di();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), zi(e, t, s, a);
  for (const o in e.propsOptions[0])
    o in s || (s[o] = void 0);
  r ? e.props = n ? s : /* @__PURE__ */ yi(s) : e.type.props ? e.props = s : e.props = a, e.attrs = a;
}
function za(e, t, r, n) {
  const {
    props: s,
    attrs: a,
    vnode: { patchFlag: o }
  } = e, i = /* @__PURE__ */ te(s), [l] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const c = e.vnode.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        let p = c[f];
        if (or(e.emitsOptions, p))
          continue;
        const h = t[p];
        if (l)
          if (ee(a, p))
            h !== a[p] && (a[p] = h, u = !0);
          else {
            const m = je(p);
            s[m] = oo(
              l,
              i,
              m,
              h,
              e,
              !1
            );
          }
        else
          h !== a[p] && (a[p] = h, u = !0);
      }
    }
  } else {
    zi(e, t, s, a) && (u = !0);
    let c;
    for (const f in i)
      (!t || // for camelCase
      !ee(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Nt(f)) === f || !ee(t, c))) && (l ? r && // for camelCase
      (r[f] !== void 0 || // for kebab-case
      r[c] !== void 0) && (s[f] = oo(
        l,
        i,
        f,
        void 0,
        e,
        !0
      )) : delete s[f]);
    if (a !== i)
      for (const f in a)
        (!t || !ee(t, f)) && (delete a[f], u = !0);
  }
  u && ht(e.attrs, "set", "");
}
function zi(e, t, r, n) {
  const [s, a] = e.propsOptions;
  let o = !1, i;
  if (t)
    for (let l in t) {
      if (Zt(l))
        continue;
      const u = t[l];
      let c;
      s && ee(s, c = je(l)) ? !a || !a.includes(c) ? r[c] = u : (i || (i = {}))[c] = u : or(e.emitsOptions, l) || (!(l in n) || u !== n[l]) && (n[l] = u, o = !0);
    }
  if (a) {
    const l = /* @__PURE__ */ te(r), u = i || ae;
    for (let c = 0; c < a.length; c++) {
      const f = a[c];
      r[f] = oo(
        s,
        l,
        f,
        u[f],
        e,
        !ee(u, f)
      );
    }
  }
  return o;
}
function oo(e, t, r, n, s, a) {
  const o = e[r];
  if (o != null) {
    const i = ee(o, "default");
    if (i && n === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && X(l)) {
        const { propsDefaults: u } = s;
        if (r in u)
          n = u[r];
        else {
          const c = bn(s);
          n = u[r] = l.call(
            null,
            t
          ), c();
        }
      } else
        n = l;
      s.ce && s.ce._setProp(r, n);
    }
    o[
      0
      /* shouldCast */
    ] && (a && !i ? n = !1 : o[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Nt(r)) && (n = !0));
  }
  return n;
}
const Ha = /* @__PURE__ */ new WeakMap();
function Hi(e, t, r = !1) {
  const n = r ? Ha : t.propsCache, s = n.get(e);
  if (s)
    return s;
  const a = e.props, o = {}, i = [];
  let l = !1;
  if (!X(e)) {
    const c = (f) => {
      l = !0;
      const [p, h] = Hi(f, t, !0);
      ke(o, p), h && i.push(...h);
    };
    !r && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!a && !l)
    return se(e) && n.set(e, Tt), Tt;
  if (J(a))
    for (let c = 0; c < a.length; c++) {
      const f = je(a[c]);
      Ko(f) && (o[f] = ae);
    }
  else if (a)
    for (const c in a) {
      const f = je(c);
      if (Ko(f)) {
        const p = a[c], h = o[f] = J(p) || X(p) ? { type: p } : ke({}, p), m = h.type;
        let w = !1, $ = !0;
        if (J(m))
          for (let A = 0; A < m.length; ++A) {
            const v = m[A], k = X(v) && v.name;
            if (k === "Boolean") {
              w = !0;
              break;
            } else k === "String" && ($ = !1);
          }
        else
          w = X(m) && m.name === "Boolean";
        h[
          0
          /* shouldCast */
        ] = w, h[
          1
          /* shouldCastTrue */
        ] = $, (w || ee(h, "default")) && i.push(f);
      }
    }
  const u = [o, i];
  return se(e) && n.set(e, u), u;
}
function Ko(e) {
  return e[0] !== "$" && !Zt(e);
}
const _o = (e) => e === "_" || e === "_ctx" || e === "$stable", So = (e) => J(e) ? e.map(tt) : [tt(e)], ja = (e, t, r) => {
  if (t._n)
    return t;
  const n = la((...s) => So(t(...s)), r);
  return n._c = !1, n;
}, ji = (e, t, r) => {
  const n = e._ctx;
  for (const s in e) {
    if (_o(s)) continue;
    const a = e[s];
    if (X(a))
      t[s] = ja(s, a, n);
    else if (a != null) {
      const o = So(a);
      t[s] = () => o;
    }
  }
}, Vi = (e, t) => {
  const r = So(t);
  e.slots.default = () => r;
}, Wi = (e, t, r) => {
  for (const n in t)
    (r || !_o(n)) && (e[n] = t[n]);
}, Va = (e, t, r) => {
  const n = e.slots = Di();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Wi(n, t, r), r && Zs(n, "_", s, !0)) : ji(t, n);
  } else t && Vi(e, t);
}, Wa = (e, t, r) => {
  const { vnode: n, slots: s } = e;
  let a = !0, o = ae;
  if (n.shapeFlag & 32) {
    const i = t._;
    i ? r && i === 1 ? a = !1 : Wi(s, t, r) : (a = !t.$stable, ji(t, s)), o = t;
  } else t && (Vi(e, t), o = { default: 1 });
  if (a)
    for (const i in s)
      !_o(i) && o[i] == null && delete s[i];
}, Te = Xa;
function Ka(e) {
  return Ga(e);
}
function Ga(e, t) {
  const r = Xn();
  r.__VUE__ = !0;
  const {
    insert: n,
    remove: s,
    patchProp: a,
    createElement: o,
    createText: i,
    createComment: l,
    setText: u,
    setElementText: c,
    parentNode: f,
    nextSibling: p,
    setScopeId: h = ot,
    insertStaticContent: m
  } = e, w = (d, g, _, M = null, P = null, T = null, O = void 0, N = null, I = !!g.dynamicChildren) => {
    if (d === g)
      return;
    d && !Gt(d, g) && (M = Pe(d), Ee(d, P, T, !0), d = null), g.patchFlag === -2 && (I = !1, g.dynamicChildren = null), g.dynamicChildren && d && d.dynamicChildren && d.dynamicChildren.hasOnce && (g.dynamicChildren === Tt && (g.dynamicChildren = []), g.dynamicChildren.hasOnce = !0);
    const { type: E, ref: V, shapeFlag: F } = g;
    switch (E) {
      case sr:
        $(d, g, _, M);
        break;
      case Ke:
        A(d, g, _, M);
        break;
      case br:
        d == null && v(g, _, M, O);
        break;
      case fe:
        j(
          d,
          g,
          _,
          M,
          P,
          T,
          O,
          N,
          I
        );
        break;
      default:
        F & 1 ? B(
          d,
          g,
          _,
          M,
          P,
          T,
          O,
          N,
          I
        ) : F & 6 ? H(
          d,
          g,
          _,
          M,
          P,
          T,
          O,
          N,
          I
        ) : (F & 64 || F & 128) && E.process(
          d,
          g,
          _,
          M,
          P,
          T,
          O,
          N,
          I,
          Fe
        );
    }
    V != null && P ? rn(V, d && d.ref, T, g || d, !g) : V == null && d && d.ref != null && rn(d.ref, null, T, d, !0);
  }, $ = (d, g, _, M) => {
    if (d == null)
      n(
        g.el = i(g.children),
        _,
        M
      );
    else {
      const P = g.el = d.el;
      g.children !== d.children && u(P, g.children);
    }
  }, A = (d, g, _, M) => {
    d == null ? n(
      g.el = l(g.children || ""),
      _,
      M
    ) : g.el = d.el;
  }, v = (d, g, _, M) => {
    [d.el, d.anchor] = m(
      d.children,
      g,
      _,
      M,
      d.el,
      d.anchor
    );
  }, k = ({ el: d, anchor: g }, _, M) => {
    let P;
    for (; d && d !== g; )
      P = p(d), n(d, _, M), d = P;
    n(g, _, M);
  }, x = ({ el: d, anchor: g }) => {
    let _;
    for (; d && d !== g; )
      _ = p(d), s(d), d = _;
    s(g);
  }, B = (d, g, _, M, P, T, O, N, I) => {
    if (g.type === "svg" ? O = "svg" : g.type === "math" && (O = "mathml"), d == null)
      S(
        g,
        _,
        M,
        P,
        T,
        O,
        N,
        I
      );
    else {
      const E = d.el && d.el._isVueCE ? d.el : null;
      try {
        E && E._beginPatch(), L(
          d,
          g,
          P,
          T,
          O,
          N,
          I
        );
      } finally {
        E && E._endPatch();
      }
    }
  }, S = (d, g, _, M, P, T, O, N) => {
    let I, E;
    const { props: V, shapeFlag: F, transition: K, dirs: Q } = d;
    if (I = d.el = o(
      d.type,
      T,
      V && V.is,
      V
    ), F & 8 ? c(I, d.children) : F & 16 && y(
      d.children,
      I,
      null,
      M,
      P,
      mr(d, T),
      O,
      N
    ), Q && Ct(d, null, M, "created"), b(I, d, d.scopeId, O, M), V) {
      for (const le in V)
        le !== "value" && !Zt(le) && a(I, le, null, V[le], T, M);
      "value" in V && a(I, "value", null, V.value, T), (E = V.onVnodeBeforeMount) && Xe(E, M, d);
    }
    Q && Ct(d, null, M, "beforeMount");
    const Z = Ja(P, K);
    Z && K.beforeEnter(I), n(I, g, _), ((E = V && V.onVnodeMounted) || Z || Q) && Te(() => {
      E && Xe(E, M, d), Z && K.enter(I), Q && Ct(d, null, M, "mounted");
    }, P);
  }, b = (d, g, _, M, P) => {
    if (_ && h(d, _), M)
      for (let T = 0; T < M.length; T++)
        h(d, M[T]);
    if (P) {
      let T = P.subTree;
      if (g === T || Ji(T.type) && (T.ssContent === g || T.ssFallback === g)) {
        const O = P.vnode;
        b(
          d,
          O,
          O.scopeId,
          O.slotScopeIds,
          P.parent
        );
      }
    }
  }, y = (d, g, _, M, P, T, O, N, I = 0) => {
    for (let E = I; E < d.length; E++) {
      const V = d[E] = N ? dt(d[E]) : tt(d[E]);
      w(
        null,
        V,
        g,
        _,
        M,
        P,
        T,
        O,
        N
      );
    }
  }, L = (d, g, _, M, P, T, O) => {
    const N = g.el = d.el;
    let { patchFlag: I, dynamicChildren: E, dirs: V } = g;
    I |= d.patchFlag & 16;
    const F = d.props || ae, K = g.props || ae;
    let Q;
    if (_ && At(_, !1), (Q = K.onVnodeBeforeUpdate) && Xe(Q, _, g, d), V && Ct(g, d, _, "beforeUpdate"), _ && At(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    E && (!d.dynamicChildren || d.dynamicChildren.length !== E.length) && (I = 0, O = !1, E = null), (F.innerHTML && K.innerHTML == null || F.textContent && K.textContent == null) && c(N, ""), E ? U(
      d.dynamicChildren,
      E,
      N,
      _,
      M,
      mr(g, P),
      T
    ) : O || re(
      d,
      g,
      N,
      null,
      _,
      M,
      mr(g, P),
      T,
      !1
    ), I > 0) {
      if (I & 16)
        q(N, F, K, _, P);
      else if (I & 2 && F.class !== K.class && a(N, "class", null, K.class, P), I & 4 && a(N, "style", F.style, K.style, P), I & 8) {
        const Z = g.dynamicProps;
        for (let le = 0; le < Z.length; le++) {
          const ie = Z[le], he = F[ie], ge = K[ie];
          (ge !== he || ie === "value") && a(N, ie, he, ge, P, _);
        }
      }
      I & 1 && d.children !== g.children && c(N, g.children);
    } else !O && E == null && q(N, F, K, _, P);
    ((Q = K.onVnodeUpdated) || V) && Te(() => {
      Q && Xe(Q, _, g, d), V && Ct(g, d, _, "updated");
    }, M);
  }, U = (d, g, _, M, P, T, O) => {
    for (let N = 0; N < g.length; N++) {
      const I = d[N], E = g[N], V = I.el || so(I), F = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        V && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (I.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(I, E) || // - In the case of a component, it could contain anything.
        I.shapeFlag & 198) ? f(V) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      w(
        I,
        E,
        F,
        null,
        M,
        P,
        T,
        O,
        !0
      );
    }
  }, q = (d, g, _, M, P) => {
    if (g !== _) {
      if (g !== ae)
        for (const T in g)
          !Zt(T) && !(T in _) && a(
            d,
            T,
            g[T],
            null,
            P,
            M
          );
      for (const T in _) {
        if (Zt(T)) continue;
        const O = _[T], N = g[T];
        O !== N && T !== "value" && a(d, T, N, O, P, M);
      }
      "value" in _ && a(d, "value", g.value, _.value, P);
    }
  }, j = (d, g, _, M, P, T, O, N, I) => {
    const E = g.el = d ? d.el : i(""), V = g.anchor = d ? d.anchor : i("");
    let { patchFlag: F, dynamicChildren: K, slotScopeIds: Q } = g;
    Q && (N = N ? N.concat(Q) : Q), d == null ? (n(E, _, M), n(V, _, M), y(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      g.children || [],
      _,
      V,
      P,
      T,
      O,
      N,
      I
    )) : F > 0 && F & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren && d.dynamicChildren.length === K.length ? (U(
      d.dynamicChildren,
      K,
      _,
      P,
      T,
      O,
      N
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || P && g === P.subTree) && Ki(
      d,
      g,
      !0
      /* shallow */
    )) : re(
      d,
      g,
      _,
      V,
      P,
      T,
      O,
      N,
      I
    );
  }, H = (d, g, _, M, P, T, O, N, I) => {
    g.slotScopeIds = N, d == null ? g.shapeFlag & 512 ? P.ctx.activate(
      g,
      _,
      M,
      O,
      I
    ) : z(
      g,
      _,
      M,
      P,
      T,
      O,
      I
    ) : R(d, g, I);
  }, z = (d, g, _, M, P, T, O) => {
    const N = d.component = ou(
      d,
      M,
      P
    );
    if (xo(d) && (N.ctx.renderer = Fe), iu(N, !1, O), N.asyncDep) {
      if (P && P.registerDep(
        N,
        D,
        O,
        T
      ), !d.el) {
        const I = N.subTree = Ce(Ke);
        A(null, I, g, _), d.placeholder = I.el;
      }
    } else
      D(
        N,
        d,
        g,
        _,
        P,
        T,
        O
      );
  }, R = (d, g, _) => {
    const M = g.component = d.component;
    if (qa(d, g, _))
      if (M.asyncDep && !M.asyncResolved) {
        g.el = d.el, g.placeholder = d.placeholder, ne(M, g, _);
        return;
      } else
        M.next = g, M.update();
    else
      g.el = d.el, g.placeholder = d.placeholder, M.vnode = g;
  }, D = (d, g, _, M, P, T, O) => {
    const N = () => {
      if (d.isMounted) {
        let { next: F, bu: K, u: Q, parent: Z, vnode: le } = d;
        {
          const Je = Gi(d);
          if (Je) {
            F && (F.el = le.el, ne(d, F, O)), Je.asyncDep.then(() => {
              Te(() => {
                d.isUnmounted || E();
              }, P);
            });
            return;
          }
        }
        let ie = F, he;
        At(d, !1), F ? (F.el = le.el, ne(d, F, O)) : F = le, K && Ln(K), (he = F.props && F.props.onVnodeBeforeUpdate) && Xe(he, Z, F, le), At(d, !0);
        const ge = Vo(d), Ge = d.subTree;
        d.subTree = ge, w(
          Ge,
          ge,
          // parent may have changed if it's in a teleport
          f(Ge.el),
          // anchor may have changed if it's in a fragment
          Pe(Ge),
          d,
          P,
          T
        ), F.el = ge.el, ie === null && Da(d, ge.el), Q && Te(Q, P), (he = F.props && F.props.onVnodeUpdated) && Te(
          () => Xe(he, Z, F, le),
          P
        );
      } else {
        let F;
        const { el: K, props: Q } = g, { bm: Z, m: le, parent: ie, root: he, type: ge } = d, Ge = on(g);
        At(d, !1), Z && Ln(Z), !Ge && (F = Q && Q.onVnodeBeforeMount) && Xe(F, ie, g), At(d, !0);
        {
          he.ce && he.ce._hasShadowRoot() && he.ce._injectChildStyle(
            ge,
            d.parent ? d.parent.type : void 0
          );
          const Je = d.subTree = Vo(d);
          w(
            null,
            Je,
            _,
            M,
            d,
            P,
            T
          ), g.el = Je.el;
        }
        if (le && Te(le, P), !Ge && (F = Q && Q.onVnodeMounted)) {
          const Je = g;
          Te(
            () => Xe(F, ie, Je),
            P
          );
        }
        (g.shapeFlag & 256 || ie && on(ie.vnode) && ie.vnode.shapeFlag & 256) && d.a && Te(d.a, P), d.isMounted = !0, g = _ = M = null;
      }
    };
    d.scope.on();
    const I = d.effect = new ri(N);
    d.scope.off();
    const E = d.update = I.run.bind(I), V = d.job = I.runIfDirty.bind(I);
    V.i = d, V.id = d.uid, I.scheduler = () => ko(V), At(d, !0), E();
  }, ne = (d, g, _) => {
    g.component = d;
    const M = d.vnode.props;
    d.vnode = g, d.next = null, za(d, g.props, M, _), Wa(d, g.children, _), it(), xi(d), lt();
  }, re = (d, g, _, M, P, T, O, N, I = !1) => {
    const E = d && d.children, V = d ? d.shapeFlag : 0, F = g.children, { patchFlag: K, shapeFlag: Q } = g;
    if (K > 0) {
      if (K & 128) {
        mt(
          E,
          F,
          _,
          M,
          P,
          T,
          O,
          N,
          I
        );
        return;
      } else if (K & 256) {
        ut(
          E,
          F,
          _,
          M,
          P,
          T,
          O,
          N,
          I
        );
        return;
      }
    }
    Q & 8 ? (V & 16 && bt(E, P, T), F !== E && c(_, F)) : V & 16 ? Q & 16 ? mt(
      E,
      F,
      _,
      M,
      P,
      T,
      O,
      N,
      I
    ) : bt(E, P, T, !0) : (V & 8 && c(_, ""), Q & 16 && y(
      F,
      _,
      M,
      P,
      T,
      O,
      N,
      I
    ));
  }, ut = (d, g, _, M, P, T, O, N, I) => {
    d = d || Tt, g = g || Tt;
    const E = d.length, V = g.length, F = Math.min(E, V);
    let K;
    for (K = 0; K < F; K++) {
      const Q = g[K] = I ? dt(g[K]) : tt(g[K]);
      w(
        d[K],
        Q,
        _,
        null,
        P,
        T,
        O,
        N,
        I
      );
    }
    E > V ? bt(
      d,
      P,
      T,
      !0,
      !1,
      F
    ) : y(
      g,
      _,
      M,
      P,
      T,
      O,
      N,
      I,
      F
    );
  }, mt = (d, g, _, M, P, T, O, N, I) => {
    let E = 0;
    const V = g.length;
    let F = d.length - 1, K = V - 1;
    for (; E <= F && E <= K; ) {
      const Q = d[E], Z = g[E] = I ? dt(g[E]) : tt(g[E]);
      if (Gt(Q, Z))
        w(
          Q,
          Z,
          _,
          null,
          P,
          T,
          O,
          N,
          I
        );
      else
        break;
      E++;
    }
    for (; E <= F && E <= K; ) {
      const Q = d[F], Z = g[K] = I ? dt(g[K]) : tt(g[K]);
      if (Gt(Q, Z))
        w(
          Q,
          Z,
          _,
          null,
          P,
          T,
          O,
          N,
          I
        );
      else
        break;
      F--, K--;
    }
    if (E > F) {
      if (E <= K) {
        const Q = K + 1, Z = Q < V ? g[Q].el : M;
        for (; E <= K; )
          w(
            null,
            g[E] = I ? dt(g[E]) : tt(g[E]),
            _,
            Z,
            P,
            T,
            O,
            N,
            I
          ), E++;
      }
    } else if (E > K)
      for (; E <= F; )
        Ee(d[E], P, T, !0), E++;
    else {
      const Q = E, Z = E, le = /* @__PURE__ */ new Map();
      for (E = Z; E <= K; E++) {
        const $e = g[E] = I ? dt(g[E]) : tt(g[E]);
        $e.key != null && le.set($e.key, E);
      }
      let ie, he = 0;
      const ge = K - Z + 1;
      let Ge = !1, Je = 0;
      const Wt = new Array(ge);
      for (E = 0; E < ge; E++) Wt[E] = 0;
      for (E = Q; E <= F; E++) {
        const $e = d[E];
        if (he >= ge) {
          Ee($e, P, T, !0);
          continue;
        }
        let Qe;
        if ($e.key != null)
          Qe = le.get($e.key);
        else
          for (ie = Z; ie <= K; ie++)
            if (Wt[ie - Z] === 0 && Gt($e, g[ie])) {
              Qe = ie;
              break;
            }
        Qe === void 0 ? Ee($e, P, T, !0) : (Wt[Qe - Z] = E + 1, Qe >= Je ? Je = Qe : Ge = !0, w(
          $e,
          g[Qe],
          _,
          null,
          P,
          T,
          O,
          N,
          I
        ), he++);
      }
      const To = Ge ? Qa(Wt) : Tt;
      for (ie = To.length - 1, E = ge - 1; E >= 0; E--) {
        const $e = Z + E, Qe = g[$e], Mo = g[$e + 1], Lo = $e + 1 < V ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Mo.el || so(Mo)
        ) : M;
        Wt[E] === 0 ? w(
          null,
          Qe,
          _,
          Lo,
          P,
          T,
          O,
          N,
          I
        ) : Ge && (ie < 0 || E !== To[ie] ? Ne(Qe, _, Lo, 2) : ie--);
      }
    }
  }, Ne = (d, g, _, M, P = null) => {
    const { el: T, type: O, transition: N, children: I, shapeFlag: E } = d;
    if (E & 6) {
      Ne(d.component.subTree, g, _, M);
      return;
    }
    if (E & 128) {
      d.suspense.move(g, _, M);
      return;
    }
    if (E & 64) {
      O.move(d, g, _, Fe);
      return;
    }
    if (O === fe) {
      n(T, g, _);
      for (let F = 0; F < I.length; F++)
        Ne(I[F], g, _, M);
      n(d.anchor, g, _);
      return;
    }
    if (O === br) {
      k(d, g, _);
      return;
    }
    if (M !== 2 && E & 1 && N)
      if (M === 0)
        N.persisted && !T[pr] ? n(T, g, _) : (N.beforeEnter(T), n(T, g, _), Te(() => N.enter(T), P));
      else {
        const { leave: F, delayLeave: K, afterLeave: Q } = N, Z = () => {
          d.ctx.isUnmounted ? s(T) : n(T, g, _);
        }, le = () => {
          const ie = T._isLeaving || !!T[pr];
          T._isLeaving && T[pr](
            !0
            /* cancelled */
          ), N.persisted && !ie ? Z() : F(T, () => {
            Z(), Q && Q();
          });
        };
        K ? K(T, Z, le) : le();
      }
    else
      n(T, g, _);
  }, Ee = (d, g, _, M = !1, P = !1) => {
    const {
      type: T,
      props: O,
      ref: N,
      children: I,
      dynamicChildren: E,
      shapeFlag: V,
      patchFlag: F,
      dirs: K,
      cacheIndex: Q,
      memo: Z
    } = d;
    if ((F === -2 || E && E.hasOnce) && (P = !1), N != null && (it(), rn(N, null, _, d, !0), lt()), Q != null && (!d.ctx || d.ctx === g) && (g.renderCache[Q] = void 0), V & 256) {
      g.ctx.deactivate(d);
      return;
    }
    const le = V & 1 && K, ie = !on(d);
    let he;
    if (ie && (he = O && O.onVnodeBeforeUnmount) && Xe(he, g, d), V & 6)
      Vt(d.component, _, M);
    else {
      if (V & 128) {
        d.suspense.unmount(_, M);
        return;
      }
      le && Ct(d, null, g, "beforeUnmount"), V & 64 ? d.type.remove(
        d,
        g,
        _,
        Fe,
        M
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (T !== fe || F > 0 && F & 64) ? bt(
        E,
        g,
        _,
        !1,
        !0
      ) : (T === fe && F & 384 || !P && V & 16) && bt(I, g, _), M && Bt(d);
    }
    const ge = Z != null && Q == null;
    (ie && (he = O && O.onVnodeUnmounted) || le || ge) && Te(() => {
      he && Xe(he, g, d), le && Ct(d, null, g, "unmounted"), ge && (d.el = null);
    }, _);
  }, Bt = (d) => {
    const { type: g, el: _, anchor: M, transition: P } = d, T = g === fe;
    if (T && !P) {
      kn(_, M);
      return;
    }
    if (g === br) {
      x(d), P && !P.persisted && P.afterLeave && P.afterLeave();
      return;
    }
    const O = T ? eo(d) : d, N = () => {
      T ? f(_) && kn(_, M) : s(_), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (O && O.shapeFlag & 1 && P && !P.persisted) {
      const { leave: I, delayLeave: E } = P, V = O.el, F = () => I(V, N);
      E ? E(V, N, F) : F();
    } else
      N();
  }, kn = (d, g) => {
    let _;
    for (; d !== g; )
      _ = p(d), s(d), d = _;
    s(g);
  }, Vt = (d, g, _) => {
    const { bum: M, scope: P, job: T, subTree: O, um: N, m: I, a: E } = d;
    Go(I), Go(E), M && Ln(M), P.stop(), T ? (T.flags |= 8, Ee(O, d, g, _)) : d.vnode.el && O && (O.transition = d.vnode.transition, Ee(O, d, g, _)), N && Te(N, g), Te(() => {
      d.isUnmounted = !0;
    }, g);
  }, bt = (d, g, _, M = !1, P = !1, T = 0) => {
    for (let O = T; O < d.length; O++)
      Ee(d[O], g, _, M, P);
  }, Pe = (d) => {
    if (d.shapeFlag & 6)
      return Pe(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const g = p(d.anchor || d.el), _ = g && g[da];
    return _ ? p(_) : g;
  }, Oe = (d, g, _) => {
    const M = d && g._vnode ? void 0 : d && d.component ? d.component.uid : ru();
    ia(() => {
      d == null ? g._vnode && Ee(g._vnode, null, null, !0) : w(
        g._vnode || null,
        d,
        g,
        null,
        null,
        null,
        _
      ), g._vnode = d;
    }, M);
  }, Fe = {
    p: w,
    um: Ee,
    m: Ne,
    r: Bt,
    mt: z,
    mc: y,
    pc: re,
    pbc: U,
    n: Pe,
    o: e
  };
  return {
    render: Oe,
    hydrate: void 0,
    createApp: Ra(Oe)
  };
}
function mr({ type: e, props: t }, r) {
  return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r;
}
function At({ effect: e, job: t }, r) {
  r ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ja(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ki(e, t, r = !1) {
  const n = e.children, s = t.children;
  if (J(n) && J(s))
    for (let a = 0; a < n.length; a++) {
      const o = n[a];
      let i = s[a];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = s[a] = dt(s[a]), i.el = o.el), !r && i.patchFlag !== -2 && Ki(o, i)), i.type === sr && (i.patchFlag === -1 && (i = s[a] = dt(i)), i.el = o.el), i.type === Ke && !i.el && (i.el = o.el);
    }
}
function Qa(e) {
  const t = e.slice(), r = [0];
  let n, s, a, o, i;
  const l = e.length;
  for (n = 0; n < l; n++) {
    const u = e[n];
    if (u !== 0) {
      if (s = r[r.length - 1], e[s] < u) {
        t[n] = s, r.push(n);
        continue;
      }
      for (a = 0, o = r.length - 1; a < o; )
        i = a + o >> 1, e[r[i]] < u ? a = i + 1 : o = i;
      u < e[r[a]] && (a > 0 && (t[n] = r[a - 1]), r[a] = n);
    }
  }
  for (a = r.length, o = r[a - 1]; a-- > 0; )
    r[a] = o, o = t[o];
  return r;
}
function Gi(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Gi(t);
}
function Go(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function so(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? so(t.subTree) : null;
}
const Ji = (e) => e.__isSuspense;
function Xa(e, t) {
  t && t.pendingBranch ? J(e) ? t.effects.push(...e) : t.effects.push(e) : sa(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), sr = /* @__PURE__ */ Symbol.for("v-txt"), Ke = /* @__PURE__ */ Symbol.for("v-cmt"), br = /* @__PURE__ */ Symbol.for("v-stc"), Rt = [];
let Ie = null;
function W(e = !1) {
  Rt.push(Ie = e ? null : []);
}
function Qi() {
  Rt.pop(), Ie = Rt[Rt.length - 1] || null;
}
let cn = 1;
function Un(e, t = !1) {
  cn += e, e < 0 && Ie && t && (Ie.hasOnce = !0);
}
function Xi(e) {
  return e.dynamicChildren = cn > 0 ? Ie || Tt : null, Qi(), cn > 0 && Ie && Ie.push(e), e;
}
function G(e, t, r, n, s, a) {
  return Xi(
    C(
      e,
      t,
      r,
      n,
      s,
      a,
      !0
    )
  );
}
function Ya(e, t, r, n, s) {
  return Xi(
    Ce(
      e,
      t,
      r,
      n,
      s,
      !0
    )
  );
}
function fn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Yi = ({ key: e }) => e ?? null, Rn = ({
  ref: e,
  ref_key: t,
  ref_for: r
}) => (typeof e == "number" && (e = "" + e), e != null ? de(e) || /* @__PURE__ */ ve(e) || X(e) ? { i: Be, r: e, k: t, f: !!r } : e : null);
function C(e, t = null, r = null, n = 0, s = null, a = e === fe ? 0 : 1, o = !1, i = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Yi(t),
    ref: t && Rn(t),
    scopeId: Ci,
    slotScopeIds: null,
    children: r,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: a,
    patchFlag: n,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Be
  };
  return i ? (zn(l, r), a & 128 && e.normalize(l)) : r && (l.shapeFlag |= de(r) ? 8 : 16), cn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ie && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || a & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ie.push(l), l;
}
const Ce = Za;
function Za(e, t = null, r = null, n = 0, s = null, a = !1) {
  if ((!e || e === Ca) && (e = Ke), fn(e)) {
    const i = jt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return r && zn(i, r), cn > 0 && !a && Ie && (i.shapeFlag & 6 ? Ie[Ie.indexOf(e)] = i : Ie.push(i)), i.patchFlag = -2, i;
  }
  if (cu(e) && (e = e.__vccOpts), t) {
    t = eu(t);
    let { class: i, style: l } = t;
    i && !de(i) && (t.class = Yn(i)), se(l) && (/* @__PURE__ */ vo(l) && !J(l) && (l = ke({}, l)), t.style = ho(l));
  }
  const o = de(e) ? 1 : Ji(e) ? 128 : nr(e) ? 64 : se(e) ? 4 : X(e) ? 2 : 0;
  return C(
    e,
    t,
    r,
    n,
    s,
    o,
    a,
    !0
  );
}
function eu(e) {
  return e ? /* @__PURE__ */ vo(e) || Ui(e) ? ke({}, e) : e : null;
}
function jt(e, t, r = !1, n = !1) {
  const { props: s, ref: a, patchFlag: o, children: i, transition: l } = e, u = t ? tu(s || {}, t) : s, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Yi(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      r && a ? J(a) ? a.concat(Rn(t)) : [a, Rn(t)] : Rn(t)
    ) : a,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== fe ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && jt(e.ssContent),
    ssFallback: e.ssFallback && jt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && n && Bn(
    c,
    l.clone(c)
  ), c;
}
function ye(e = " ", t = 0) {
  return Ce(sr, null, e, t);
}
function Me(e = "", t = !1) {
  return t ? (W(), Ya(Ke, null, e)) : Ce(Ke, null, e);
}
function tt(e) {
  return e == null || typeof e == "boolean" ? Ce(Ke) : J(e) ? Ce(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : fn(e) ? dt(e) : Ce(sr, null, String(e));
}
function dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : jt(e);
}
function zn(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (J(t))
    r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), zn(e, s()), s._c && (s._d = !0));
      return;
    } else {
      r = 32;
      const s = t._;
      !s && !Ui(t) ? t._ctx = Be : s === 3 && Be && (Be.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (X(t)) {
    if (n & 65) {
      zn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Be }, r = 32;
  } else
    t = String(t), n & 64 ? (r = 16, t = [ye(t)]) : r = 8;
  e.children = t, e.shapeFlag |= r;
}
function tu(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const s in n)
      if (s === "class")
        t.class !== n.class && (t.class = Yn([t.class, n.class]));
      else if (s === "style")
        t.style = ho([t.style, n.style]);
      else if (Kn(s)) {
        const a = t[s], o = n[s];
        o && a !== o && !(J(a) && a.includes(o)) ? t[s] = a ? [].concat(a, o) : o : o == null && a == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Gn(s) && (t[s] = o);
      } else s !== "" && (t[s] = n[s]);
  }
  return t;
}
function Xe(e, t, r, n = null) {
  We(e, t, 7, [
    r,
    n
  ]);
}
const nu = Ni();
let Zi = 0;
function ru() {
  return Zi;
}
function ou(e, t, r) {
  const n = e.type, s = (t ? t.appContext : e.appContext) || nu, a = {
    uid: Zi++,
    vnode: e,
    type: n,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Ll(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Hi(n, s),
    emitsOptions: Oi(n, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ae,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: ae,
    data: ae,
    props: ae,
    attrs: ae,
    slots: ae,
    refs: ae,
    setupState: ae,
    setupContext: null,
    // suspense related
    suspense: r,
    suspenseId: r ? r.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Na.bind(null, a), e.ce && e.ce(a), a;
}
let Se = null;
const su = () => Se || Be;
let Hn, dn;
{
  const e = Xn(), t = (r, n) => {
    let s;
    return (s = e[r]) || (s = e[r] = []), s.push(n), (a) => {
      s.length > 1 ? s.forEach((o) => o(a)) : s[0](a);
    };
  };
  Hn = t(
    "__VUE_INSTANCE_SETTERS__",
    (r) => Se = r
  ), dn = t(
    "__VUE_SSR_SETTERS__",
    (r) => hn = r
  );
}
const bn = (e) => {
  const t = Se;
  return Hn(e), e.scope.on(), () => {
    e.scope.off(), Hn(t);
  };
}, Jo = () => {
  Se && Se.scope.off(), Hn(null);
};
function el(e) {
  return e.vnode.shapeFlag & 4;
}
let hn = !1;
function iu(e, t = !1, r = !1) {
  t && dn(t);
  const { props: n, children: s } = e.vnode, a = el(e);
  Ua(e, n, a, t), Va(e, s, r || t);
  const o = a ? lu(e, t) : void 0;
  return t && dn(!1), o;
}
function lu(e, t) {
  const r = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Aa);
  const { setup: n } = r;
  if (n) {
    it();
    const s = e.setupContext = n.length > 1 ? uu(e) : null, a = bn(e), o = mn(
      n,
      e,
      0,
      [
        e.props,
        s
      ]
    ), i = Js(o);
    if (lt(), a(), (i || e.sp) && !on(e) && Ti(e), i) {
      if (o.then(Jo, Jo), t)
        return o.then((l) => {
          dn(!0);
          try {
            Qo(e, l, t);
          } finally {
            dn(!1);
          }
        }).catch((l) => {
          tr(l, e, 0);
        });
      e.asyncDep = o;
    } else
      Qo(e, o);
  } else
    tl(e);
}
function Qo(e, t, r) {
  X(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : se(t) && (e.setupState = wi(t)), tl(e);
}
function tl(e, t, r) {
  const n = e.type;
  e.render || (e.render = n.render || ot);
  {
    const s = bn(e);
    it();
    try {
      Ea(e);
    } finally {
      lt(), s();
    }
  }
}
const au = {
  get(e, t) {
    return we(e, "get", ""), e[t];
  }
};
function uu(e) {
  const t = (r) => {
    e.exposed = r || {};
  };
  return {
    attrs: new Proxy(e.attrs, au),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ir(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(wi(Jl(e.exposed)), {
    get(t, r) {
      if (r in t)
        return t[r];
      if (r in sn)
        return sn[r](e);
    },
    has(t, r) {
      return r in t || r in sn;
    }
  })) : e.proxy;
}
function cu(e) {
  return X(e) && "__vccOpts" in e;
}
const nt = (e, t) => /* @__PURE__ */ ea(e, t, hn);
function pn(e, t, r) {
  try {
    Un(-1);
    const n = arguments.length;
    return n === 2 ? se(t) && !J(t) ? fn(t) ? Ce(e, null, [t]) : Ce(e, t) : Ce(e, null, t) : (n > 3 ? r = Array.prototype.slice.call(arguments, 2) : n === 3 && fn(r) && (r = [r]), Ce(e, t, r));
  } finally {
    Un(1);
  }
}
const fu = "3.5.44";
let io;
const Xo = typeof window < "u" && window.trustedTypes;
if (Xo)
  try {
    io = /* @__PURE__ */ Xo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const nl = io ? (e) => io.createHTML(e) : (e) => e, du = "http://www.w3.org/2000/svg", hu = "http://www.w3.org/1998/Math/MathML", ft = typeof document < "u" ? document : null, Yo = ft && /* @__PURE__ */ ft.createElement("template"), pu = {
  insert: (e, t, r) => {
    t.insertBefore(e, r || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, r, n) => {
    const s = t === "svg" ? ft.createElementNS(du, e) : t === "mathml" ? ft.createElementNS(hu, e) : r ? ft.createElement(e, { is: r }) : ft.createElement(e);
    return e === "select" && n && n.multiple != null && s.setAttribute("multiple", n.multiple), s;
  },
  createText: (e) => ft.createTextNode(e),
  createComment: (e) => ft.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ft.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, r, n, s, a) {
    const o = r ? r.previousSibling : t.lastChild;
    if (s && (s === a || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), r), !(s === a || !(s = s.nextSibling)); )
        ;
    else {
      Yo.innerHTML = nl(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Yo.content;
      if (n === "svg" || n === "mathml") {
        const l = i.firstChild;
        for (; l.firstChild; )
          i.appendChild(l.firstChild);
        i.removeChild(l);
      }
      t.insertBefore(i, r);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      r ? r.previousSibling : t.lastChild
    ];
  }
}, gu = /* @__PURE__ */ Symbol("_vtc");
function mu(e, t, r) {
  const n = e[gu];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t;
}
const Zo = /* @__PURE__ */ Symbol("_vod"), bu = /* @__PURE__ */ Symbol("_vsh"), yu = /* @__PURE__ */ Symbol(""), wu = /(?:^|;)\s*display\s*:/;
function vu(e, t, r) {
  const n = e.style, s = de(r);
  let a = !1;
  if (r && !s) {
    if (t)
      if (de(t))
        for (const o of t.split(";")) {
          const i = o.slice(0, o.indexOf(":")).trim();
          r[i] == null && Yt(n, i, "");
        }
      else
        for (const o in t)
          r[o] == null && Yt(n, o, "");
    for (const o in r) {
      o === "display" && (a = !0);
      const i = r[o];
      i != null ? xu(
        e,
        o,
        !de(t) && t ? t[o] : void 0,
        i
      ) || Yt(n, o, i) : Yt(n, o, "");
    }
  } else if (s) {
    if (t !== r) {
      const o = n[yu];
      o && (r += ";" + o), n.cssText = r, a = wu.test(r);
    }
  } else t && e.removeAttribute("style");
  Zo in e && ((!s || t !== r) && (e[Zo] = a ? n.display : ""), e[bu] && (n.display = "none"));
}
const An = /\s*!important$/;
function Yt(e, t, r) {
  if (J(r))
    r.forEach((n) => Yt(e, t, n));
  else if (r == null && (r = ""), t.startsWith("--"))
    An.test(r) ? e.setProperty(t, r.replace(An, ""), "important") : e.setProperty(t, r);
  else {
    const n = ku(e, t);
    An.test(r) ? e.setProperty(
      Nt(n),
      r.replace(An, ""),
      "important"
    ) : e[n] = r;
  }
}
const es = ["Webkit", "Moz", "ms"], yr = {};
function ku(e, t) {
  const r = yr[t];
  if (r)
    return r;
  let n = je(t);
  if (n !== "filter" && n in e)
    return yr[t] = n;
  n = Ys(n);
  for (let s = 0; s < es.length; s++) {
    const a = es[s] + n;
    if (a in e)
      return yr[t] = a;
  }
  return t;
}
function xu(e, t, r, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && de(n) && r === n;
}
const ts = "http://www.w3.org/1999/xlink";
function ns(e, t, r, n, s, a = El(t)) {
  n && t.startsWith("xlink:") ? r == null ? e.removeAttributeNS(ts, t.slice(6, t.length)) : e.setAttributeNS(ts, t, r) : r == null || a && !ei(r) ? e.removeAttribute(t) : e.setAttribute(
    t,
    a ? "" : st(r) ? String(r) : r
  );
}
function rs(e, t, r, n, s) {
  if (t === "innerHTML" || t === "textContent") {
    r != null && (e[t] = t === "innerHTML" ? nl(r) : r);
    return;
  }
  const a = e.tagName;
  if (t === "value" && a !== "PROGRESS" && // custom elements may use _value internally
  !a.includes("-")) {
    const i = a === "OPTION" ? e.getAttribute("value") || "" : e.value, l = r == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(r);
    (i !== l || !("_value" in e)) && (e.value = l), r == null && e.removeAttribute(t), e._value = r;
    return;
  }
  let o = !1;
  if (r === "" || r == null) {
    const i = typeof e[t];
    i === "boolean" ? r = ei(r) : r == null && i === "string" ? (r = "", o = !0) : i === "number" && (r = 0, o = !0);
  }
  try {
    e[t] = r;
  } catch {
  }
  o && e.removeAttribute(s || t);
}
function Pt(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function _u(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
const os = /* @__PURE__ */ Symbol("_vei");
function Su(e, t, r, n, s = null) {
  const a = e[os] || (e[os] = {}), o = a[t];
  if (n && o)
    o.value = n;
  else {
    const [i, l] = Eu(t);
    if (n) {
      const u = a[t] = Mu(
        n,
        s
      );
      Pt(e, i, u, l);
    } else o && (_u(e, i, o, l), a[t] = void 0);
  }
}
const Cu = /(Once|Passive|Capture)$/, Au = /^on:?(?:Once|Passive|Capture)$/;
function Eu(e) {
  let t, r;
  for (; (r = e.match(Cu)) && !Au.test(e); )
    t || (t = {}), e = e.slice(0, e.length - r[1].length), t[r[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Nt(e.slice(2)), t];
}
let wr = 0;
const Pu = /* @__PURE__ */ Promise.resolve(), Tu = () => wr || (Pu.then(() => wr = 0), wr = Date.now());
function Mu(e, t) {
  const r = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= r.attached)
      return;
    const s = r.value;
    if (J(s)) {
      const a = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        a.call(n), n._stopped = !0;
      };
      const o = s.slice(), i = [n];
      for (let l = 0; l < o.length && !n._stopped; l++) {
        const u = o[l];
        u && We(
          u,
          t,
          5,
          i
        );
      }
    } else
      We(
        s,
        t,
        5,
        [n]
      );
  };
  return r.value = e, r.attached = Tu(), r;
}
const ss = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Lu = (e, t, r, n, s, a) => {
  const o = s === "svg";
  t === "class" ? mu(e, n, o) : t === "style" ? vu(e, r, n) : Kn(t) ? Gn(t) || Su(e, t, r, n, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : $u(e, t, n, o)) ? (rs(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ns(e, t, n, o, a, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Ru(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !de(n))) ? rs(e, je(t), n, a, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ns(e, t, n, o));
};
function $u(e, t, r, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ss(t) && X(r));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return ss(t) && de(r) ? !1 : t in e;
}
function Ru(e, t) {
  const r = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!r)
    return !1;
  const n = je(t);
  return Array.isArray(r) ? r.some((s) => je(s) === n) : Object.keys(r).some((s) => je(s) === n);
}
const jn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return J(t) ? (r) => Ln(t, r) : t;
};
function Iu(e) {
  e.target.composing = !0;
}
function is(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = /* @__PURE__ */ Symbol("_assign"), En = /* @__PURE__ */ Symbol("_initialValue");
function vr(e, t, r) {
  return t && (e = e.trim()), r && (e = Qn(e)), e;
}
const vt = {
  created(e, { modifiers: { lazy: t, trim: r, number: n } }, s) {
    e.parentNode && (e.type === "text" ? e[En] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[En] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Mt] = jn(s);
    const a = n || s.props && s.props.type === "number";
    Pt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Mt](vr(e.value, r, a));
    }), (r || a) && Pt(e, "change", () => {
      e.value = vr(e.value, r, a);
    }), t || (Pt(e, "compositionstart", Iu), Pt(e, "compositionend", is), Pt(e, "change", is));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: r, number: n } }) {
    const s = t ?? "", a = e[En];
    delete e[En], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Mt](vr(e.value, r, n)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: r, modifiers: { lazy: n, trim: s, number: a } }, o) {
    if (e[Mt] = jn(o), e.composing) return;
    const i = (a || e.type === "number") && !/^0\d/.test(e.value) ? Qn(e.value) : e.value, l = t ?? "";
    if (i === l)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (n && t === r || s && e.value.trim() === l) || (e.value = l);
  }
}, He = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: r } }, n) {
    e._modelValue = t, Pt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => r ? Qn(Vn(l)) : Vn(l)
      ), a = e.multiple, o = a ? It(e._modelValue) ? new Set(s) : s : s[0], i = e._pendingValue = [
        a,
        a ? J(o) ? s.slice() : s : o
      ];
      try {
        e[Mt](o);
      } finally {
        On(() => {
          e._pendingValue === i && (e._pendingValue = void 0);
        });
      }
    }), e[Mt] = jn(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    ls(e, t);
  },
  beforeUpdate(e, { value: t }, r) {
    e._modelValue = t, e[Mt] = jn(r);
  },
  updated(e, { value: t }) {
    const r = e._pendingValue;
    e._pendingValue = void 0, (!r || r[0] !== e.multiple || !Nu(t, r[1], r[0])) && ls(e, t);
  }
};
function Nu(e, t, r) {
  if (!r || J(e)) return _t(e, t);
  if (It(e)) {
    if (e.size !== t.length) return !1;
    for (const n of t)
      if (!e.has(n)) return !1;
    return !0;
  }
  return !1;
}
function ls(e, t) {
  const r = e.multiple, n = J(t);
  if (!(r && !n && !It(t))) {
    for (let s = 0, a = e.options.length; s < a; s++) {
      const o = e.options[s], i = Vn(o);
      if (r)
        if (n) {
          const l = typeof i;
          l === "string" || l === "number" ? o.selected = t.some((u) => String(u) === String(i)) : o.selected = Ml(t, i) > -1;
        } else
          o.selected = t.has(i);
      else if (_t(Vn(o), t)) {
        e.selectedIndex !== s && (e.selectedIndex = s);
        return;
      }
    }
    !r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Vn(e) {
  return "_value" in e ? e._value : e.value;
}
const Ou = ["ctrl", "shift", "alt", "meta"], Fu = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Ou.some((r) => e[`${r}Key`] && !t.includes(r))
}, Pn = (e, t) => {
  if (!e) return e;
  const r = e._withMods || (e._withMods = {}), n = t.join(".");
  return r[n] || (r[n] = ((s, ...a) => {
    for (let o = 0; o < t.length; o++) {
      const i = Fu[t[o]];
      if (i && i(s, t)) return;
    }
    return e(s, ...a);
  }));
}, Bu = /* @__PURE__ */ ke({ patchProp: Lu }, pu);
let as;
function qu() {
  return as || (as = Ka(Bu));
}
const us = ((...e) => {
  const t = qu().createApp(...e), { mount: r } = t;
  return t.mount = (n) => {
    const s = Uu(n);
    if (!s) return;
    const a = t._component;
    !X(a) && !a.render && !a.template && (a.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = r(s, !1, Du(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, t;
});
function Du(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Uu(e) {
  return de(e) ? document.querySelector(e) : e;
}
const zu = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
};
const cs = (e) => e === "";
const Hu = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
const fs = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const ju = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
);
const Vu = (e) => {
  const t = ju(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
var Jt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
const Wu = ({
  name: e,
  iconNode: t,
  absoluteStrokeWidth: r,
  "absolute-stroke-width": n,
  strokeWidth: s,
  "stroke-width": a,
  size: o = Jt.width,
  color: i = Jt.stroke,
  ...l
}, { slots: u }) => pn(
  "svg",
  {
    ...Jt,
    ...l,
    width: o,
    height: o,
    stroke: i,
    "stroke-width": cs(r) || cs(n) || r === !0 || n === !0 ? Number(s || a || Jt["stroke-width"]) * 24 / Number(o) : s || a || Jt["stroke-width"],
    class: Hu(
      "lucide",
      l.class,
      ...e ? [`lucide-${fs(Vu(e))}-icon`, `lucide-${fs(e)}`] : ["lucide-icon"]
    ),
    ...!u.default && !zu(l) && { "aria-hidden": "true" }
  },
  [...t.map((c) => pn(...c)), ...u.default ? [u.default()] : []]
);
const rl = (e, t) => (r, { slots: n, attrs: s }) => pn(
  Wu,
  {
    ...s,
    ...r,
    iconNode: t,
    name: e
  },
  n
);
const Ku = rl("printer", [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
]);
const Gu = rl("qr-code", [
  ["rect", { width: "5", height: "5", x: "3", y: "3", rx: "1", key: "1tu5fj" }],
  ["rect", { width: "5", height: "5", x: "16", y: "3", rx: "1", key: "1v8r4q" }],
  ["rect", { width: "5", height: "5", x: "3", y: "16", rx: "1", key: "1x03jg" }],
  ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3", key: "177gqh" }],
  ["path", { d: "M21 21v.01", key: "ents32" }],
  ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7", key: "8crl2c" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M12 3h.01", key: "n36tog" }],
  ["path", { d: "M12 16v.01", key: "133mhm" }],
  ["path", { d: "M16 12h1", key: "1slzba" }],
  ["path", { d: "M21 12v.01", key: "1lwtk9" }],
  ["path", { d: "M12 21v-1", key: "1880an" }]
]);
function Ju(e) {
  return !!e?.displayUom && e.displayUom !== e.stockUom && Number.isFinite(e.qtyInPack) && e.qtyInPack > 0;
}
function ol(e) {
  return e.skipPrepacking ? e.postpacking : e.prepacking;
}
function sl(e) {
  const t = Number(ol(e)?.goodQty), r = Ju(e) ? e.qtyInPack : 1;
  return Math.max(1, Math.ceil(t / r - 1e-8));
}
function ds(e, t, r) {
  const n = Number(t), s = Number(r);
  if (t === "" || r === "" || !Number.isInteger(n) || !Number.isInteger(s)) return [];
  const [a, o] = n <= s ? [n, s] : [s, n];
  return [...new Set(e.map((i) => Number(i.label_number)))].filter((i) => i >= a && i <= o).sort((i, l) => i - l);
}
const be = /* @__PURE__ */ er({ workOrder: "", labelCount: 0, afterSave: "" });
function il(e, t, r = "") {
  be.workOrder = e, be.labelCount = t, be.afterSave = r;
}
const ll = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, s] of t)
    r[n] = s;
  return r;
}, Qu = {
  key: 0,
  class: "toolbar ws-label-actions"
}, Xu = {
  __name: "WorkOrderLabelButton",
  props: { workOrder: { type: Object, required: !0 } },
  setup(e) {
    return (t, r) => oe(ol)(e.workOrder)?.confirmed ? (W(), G("div", Qu, [
      C("button", {
        class: "btn ws-label-print",
        type: "button",
        onClick: r[0] || (r[0] = (n) => oe(il)(e.workOrder.id, oe(sl)(e.workOrder)))
      }, [
        Ce(oe(Ku), {
          size: 14,
          "stroke-width": 2
        }),
        r[1] || (r[1] = ye(" Cetak Label ", -1))
      ])
    ])) : Me("", !0);
  }
}, Yu = /* @__PURE__ */ ll(Xu, [["__scopeId", "data-v-f7673d35"]]);
function al(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Zu(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var r = function n() {
      var s = !1;
      try {
        s = this instanceof n;
      } catch {
      }
      return s ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    r.prototype = t.prototype;
  } else r = {};
  return Object.defineProperty(r, "__esModule", { value: !0 }), Object.keys(e).forEach(function(n) {
    var s = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(r, n, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[n];
      }
    });
  }), r;
}
function ec(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var kr = { exports: {} };
const tc = {}, nc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tc
}, Symbol.toStringTag, { value: "Module" })), rc = /* @__PURE__ */ Zu(nc);
var hs;
function oc() {
  return hs || (hs = 1, (function(e, t) {
    var r = (function() {
      Array.isArray || (Array.isArray = function(o) {
        return Object.prototype.toString.call(o) === "[object Array]";
      }), Number.isInteger || (Number.isInteger = function(o) {
        return typeof o == "number" && isFinite(o) && Math.floor(o) === o;
      }), Array.from || (Array.from = function(o) {
        return [].slice.call(o);
      }), String.prototype.padStart || (String.prototype.padStart = function(i, l) {
        if (i = i >> 0, l = String(typeof l < "u" ? l : " "), this.length >= i)
          return String(this);
        for (var u = i - this.length, c = ""; c.length < u; )
          c += l;
        return c.slice(0, u) + String(this);
      });
      var n = {
        TITLE: "QZ Tray",
        VERSION: "2.2.6",
        //must match @version above
        DEBUG: !1,
        log: {
          /** Debugging messages */
          trace: function() {
            n.DEBUG && console.log.apply(console, arguments);
          },
          /** General messages */
          info: function() {
            console.info.apply(console, arguments);
          },
          /** General warnings */
          warn: function() {
            console.warn.apply(console, arguments);
          },
          /** Debugging errors */
          allay: function() {
            n.DEBUG && console.warn.apply(console, arguments);
          },
          /** General errors */
          error: function() {
            console.error.apply(console, arguments);
          }
        },
        //stream types
        streams: {
          serial: "SERIAL",
          usb: "USB",
          hid: "HID",
          printer: "PRINTER",
          file: "FILE",
          socket: "SOCKET"
        },
        websocket: {
          /** The actual websocket object managing the connection. */
          connection: null,
          /** Track if a connection attempt is being cancelled. */
          shutdown: !1,
          /** Default parameters used on new connections. Override values using options parameter on {@link qz.websocket.connect}. */
          connectConfig: {
            host: ["localhost", "localhost.qz.io"],
            //hosts QZ Tray can be running on
            hostIndex: 0,
            //internal var - index on host array
            usingSecure: !0,
            //boolean use of secure protocol
            usingSurf: !0,
            //append suffix to non-qualified hostnames
            surfDomain: "qz.surf",
            //surf suffix to append
            protocol: {
              secure: "wss://",
              //secure websocket
              insecure: "ws://"
              //insecure websocket
            },
            port: {
              secure: [8181, 8282, 8383, 8484],
              //list of secure ports QZ Tray could be listening on
              insecure: [8182, 8283, 8384, 8485],
              //list of insecure ports QZ Tray could be listening on
              portIndex: 0
              //internal var - index on active port array
            },
            keepAlive: 60,
            //time between pings to keep connection alive, in seconds
            retries: 0,
            //number of times to reconnect before failing
            delay: 0
            //seconds before firing a connection
          },
          setup: {
            webSocketPromise: function(o) {
              var i, l, u;
              return n.tools.promise(function(c, f) {
                i = new n.tools.ws(o), n.websocket.connection = i, u = function() {
                  c(i);
                }, l = function(p) {
                  n.websocket.connection = null, f(p);
                }, i.addEventListener("open", u), i.addEventListener("error", l), i.addEventListener("close", l);
              }).finally(function() {
                i.removeEventListener("open", u), i.removeEventListener("error", l), i.removeEventListener("close", l);
              });
            },
            connectToAddress: function(o) {
              var i = n.tools.getLna();
              n.log.trace("Attempting connection", o);
              var l;
              return i ? (n.log.trace("Connecting with lna.js"), l = i.detectLna(o, n.websocket.setup.webSocketPromise, {
                isWebSocket: !0,
                defaultAddressSpace: "public"
              })) : (n.log.trace("Connecting without lna.js"), l = n.websocket.setup.webSocketPromise(o)), l.catch(function(u) {
                var c = u.denied ? "Connection attempt denied by Local Network Access restrictions" : "Unable to establish connection with " + n.TITLE, f = new Error(c);
                throw i && u instanceof i.LnaError && (f.denied = u.denied, f.permission = u.permission), f;
              });
            },
            /** Loop through possible ports to open connection, sets web socket calls that will settle the promise. */
            findConnection: function(o, i, l) {
              if (n.websocket.shutdown) {
                l(new Error("Connection attempt cancelled by user"));
                return;
              }
              if (o.port.secure.length)
                !o.port.insecure.length && !o.usingSecure && (n.log.trace("No insecure ports specified - forcing secure connection"), o.usingSecure = !0);
              else if (o.port.insecure.length)
                o.usingSecure && (n.log.error("No secure ports specified - forcing insecure connection"), o.usingSecure = !1);
              else {
                l(new Error("No ports have been specified to connect over"));
                return;
              }
              var u = function(p) {
                if (n.websocket.shutdown) {
                  l(new Error("Connection attempt cancelled by user"));
                  return;
                }
                if (p.denied) {
                  l(p);
                  return;
                }
                if (o.port.portIndex++, o.usingSecure && o.port.portIndex >= o.port.secure.length || !o.usingSecure && o.port.portIndex >= o.port.insecure.length)
                  if (o.hostIndex >= o.host.length - 1) {
                    l(p);
                    return;
                  } else
                    o.hostIndex++, o.port.portIndex = 0;
                n.websocket.setup.findConnection(o, i, l);
              }, c;
              o.usingSecure ? c = o.protocol.secure + o.host[o.hostIndex] + ":" + o.port.secure[o.port.portIndex] : c = o.protocol.insecure + o.host[o.hostIndex] + ":" + o.port.insecure[o.port.portIndex];
              var f = n.websocket.setup.connectToAddress(c);
              f.then(
                //called on successful connection to qz, begins setup of websocket calls and resolves connect promise after certificate is sent
                function() {
                  if (n.log.info("Established connection with " + n.TITLE + " on " + c), n.websocket.setup.openConnection({ resolve: i, reject: l }), o.keepAlive > 0) {
                    var p = setInterval(function() {
                      if (!n.tools.isActive() || n.websocket.connection.interval !== p) {
                        clearInterval(p);
                        return;
                      }
                      n.websocket.connection.send("ping");
                    }, o.keepAlive * 1e3);
                    n.websocket.connection.interval = p;
                  }
                },
                //called for errors during setup (such as invalid ports), reject connect promise only if all ports have been tried
                function(p) {
                  n.log.trace(p), u(p);
                }
              );
            },
            /** Finish setting calls on successful connection, sets web socket calls that won't settle the promise. */
            openConnection: function(o) {
              n.websocket.connection.onclose = function(l) {
                n.log.trace(l), n.websocket.connection = null, n.websocket.callClose(l), n.log.info("Closed connection with " + n.TITLE);
                for (var u in n.websocket.pendingCalls)
                  n.websocket.pendingCalls.hasOwnProperty(u) && n.websocket.pendingCalls[u].reject(new Error("Connection closed before response received"));
                this.promise != null && this.promise.resolve();
              }, n.websocket.connection.onerror = function(l) {
                n.websocket.callError(l);
              }, n.websocket.connection.sendData = function(l) {
                n.log.trace("Preparing object for websocket", l), l.timestamp == null && (l.timestamp = Date.now(), typeof l.timestamp != "number" && (l.timestamp = (/* @__PURE__ */ new Date()).getTime())), l.promise != null && (l.uid = n.websocket.setup.newUID(), n.websocket.pendingCalls[l.uid] = l.promise), l.position = {
                  x: typeof screen < "u" ? (screen.availWidth || screen.width) / 2 + (screen.left || screen.availLeft || 0) : 0,
                  y: typeof screen < "u" ? (screen.availHeight || screen.height) / 2 + (screen.top || screen.availTop || 0) : 0
                };
                try {
                  if (l.call != null && l.signature == null && n.security.needsSigned(l.call)) {
                    var u = {
                      call: l.call,
                      params: l.params,
                      timestamp: l.timestamp
                    }, c = n.tools.hash(n.tools.stringify(u));
                    c.then || (c = n.tools.promise(function(f) {
                      f(c);
                    })), c.then(function(f) {
                      return n.security.callSign(f);
                    }).then(function(f) {
                      n.log.trace("Signature for call", f), l.signature = f || "", l.signAlgorithm = n.security.signAlgorithm, n.signContent = void 0, n.websocket.connection.send(n.tools.stringify(l));
                    }).catch(function(f) {
                      n.log.error("Signing failed", f), l.promise != null && (l.promise.reject(new Error("Failed to sign request")), delete n.websocket.pendingCalls[l.uid]);
                    });
                  } else
                    n.log.trace("Signature for call", l.signature), n.websocket.connection.send(n.tools.stringify(l));
                } catch (f) {
                  n.log.error(f), l.promise != null && (l.promise.reject(f), delete n.websocket.pendingCalls[l.uid]);
                }
              }, n.websocket.connection.onmessage = function(l) {
                var u = JSON.parse(l.data);
                if (u.uid == null) {
                  if (u.type == null)
                    n.websocket.connection.close(4003, "Connected to incompatible " + n.TITLE + " version");
                  else
                    switch (u.type) {
                      case n.streams.serial:
                        u.event || (u.event = JSON.stringify({ portName: u.key, output: u.data })), n.serial.callSerial(JSON.parse(u.event));
                        break;
                      case n.streams.socket:
                        n.socket.callSocket(JSON.parse(u.event));
                        break;
                      case n.streams.usb:
                        u.event || (u.event = JSON.stringify({ vendorId: u.key[0], productId: u.key[1], output: u.data })), n.usb.callUsb(JSON.parse(u.event));
                        break;
                      case n.streams.hid:
                        n.hid.callHid(JSON.parse(u.event));
                        break;
                      case n.streams.printer:
                        n.printers.callPrinter(JSON.parse(u.event));
                        break;
                      case n.streams.file:
                        n.file.callFile(JSON.parse(u.event));
                        break;
                      default:
                        n.log.allay("Cannot determine stream type for callback", u);
                        break;
                    }
                  return;
                }
                n.log.trace("Received response from websocket", u);
                var c = n.websocket.pendingCalls[u.uid];
                c == null ? n.log.allay("No promise found for returned response") : u.error != null ? c.reject(new Error(u.error)) : c.resolve(u.result), delete n.websocket.pendingCalls[u.uid];
              };
              function i(l) {
                l === void 0 && (l = null), a.api.getVersion().then(function(u) {
                  n.websocket.connection.version = u, n.websocket.connection.semver = u.toLowerCase().replace(/-rc\./g, "-rc").split(/[\\+\\.-]/g);
                  for (var c = 0; c < n.websocket.connection.semver.length; c++) {
                    try {
                      if (c == 3 && n.websocket.connection.semver[c].toLowerCase().indexOf("rc") == 0) {
                        n.websocket.connection.semver[c] = -n.websocket.connection.semver[c].replace(/\D/g, "");
                        continue;
                      }
                      n.websocket.connection.semver[c] = parseInt(n.websocket.connection.semver[c]);
                    } catch {
                    }
                    n.websocket.connection.semver.length < 4 && (n.websocket.connection.semver[3] = 0);
                  }
                  n.compatible.algorithm(!0);
                }).then(function() {
                  n.websocket.connection.sendData({ certificate: l, promise: o });
                });
              }
              n.security.callCert().then(i).catch(function(l) {
                n.log.warn("Failed to get certificate:", l), n.security.rejectOnCertFailure ? o.reject(l) : i(null);
              });
            },
            /** Generate unique ID used to map a response to a call. */
            newUID: function() {
              var o = 6;
              return (new Array(o + 1).join("0") + (Math.random() * Math.pow(36, o) << 0).toString(36)).slice(-o);
            }
          },
          dataPromise: function(o, i, l, u) {
            return n.tools.promise(function(c, f) {
              var p = {
                call: o,
                promise: { resolve: c, reject: f },
                params: i,
                signature: l,
                timestamp: u
              };
              n.websocket.connection.sendData(p);
            });
          },
          /** Library of promises awaiting a response, uid -> promise */
          pendingCalls: {},
          /** List of functions to call on error from the websocket. */
          errorCallbacks: [],
          /** Calls all functions registered to listen for errors. */
          callError: function(o) {
            if (Array.isArray(n.websocket.errorCallbacks))
              for (var i = 0; i < n.websocket.errorCallbacks.length; i++)
                n.websocket.errorCallbacks[i](o);
            else
              n.websocket.errorCallbacks(o);
          },
          /** List of function to call on closing from the websocket. */
          closedCallbacks: [],
          /** Calls all functions registered to listen for closing. */
          callClose: function(o) {
            if (Array.isArray(n.websocket.closedCallbacks))
              for (var i = 0; i < n.websocket.closedCallbacks.length; i++)
                n.websocket.closedCallbacks[i](o);
            else
              n.websocket.closedCallbacks(o);
          }
        },
        printing: {
          /** Default options used for new printer configs. Can be overridden using {@link qz.configs.setDefaults}. */
          defaultConfig: {
            //value purposes are explained in the qz.configs.setDefaults docs
            bounds: null,
            colorType: "color",
            copies: 1,
            density: 0,
            duplex: !1,
            fallbackDensity: null,
            interpolation: "bicubic",
            jobName: null,
            legacy: !1,
            margins: 0,
            orientation: null,
            paperThickness: null,
            printerTray: null,
            rasterize: !1,
            rotation: 0,
            scaleContent: !0,
            size: null,
            units: "in",
            forceRaw: !1,
            encoding: null,
            spool: null
          }
        },
        serial: {
          /** List of functions called when receiving data from serial connection. */
          serialCallbacks: [],
          /** Calls all functions registered to listen for serial events. */
          callSerial: function(o) {
            if (Array.isArray(n.serial.serialCallbacks))
              for (var i = 0; i < n.serial.serialCallbacks.length; i++)
                n.serial.serialCallbacks[i](o);
            else
              n.serial.serialCallbacks(o);
          }
        },
        socket: {
          /** List of functions called when receiving data from network socket connection. */
          socketCallbacks: [],
          /** Calls all functions registered to listen for network socket events. */
          callSocket: function(o) {
            if (Array.isArray(n.socket.socketCallbacks))
              for (var i = 0; i < n.socket.socketCallbacks.length; i++)
                n.socket.socketCallbacks[i](o);
            else
              n.socket.socketCallbacks(o);
          }
        },
        usb: {
          /** List of functions called when receiving data from usb connection. */
          usbCallbacks: [],
          /** Calls all functions registered to listen for usb events. */
          callUsb: function(o) {
            if (Array.isArray(n.usb.usbCallbacks))
              for (var i = 0; i < n.usb.usbCallbacks.length; i++)
                n.usb.usbCallbacks[i](o);
            else
              n.usb.usbCallbacks(o);
          }
        },
        hid: {
          /** List of functions called when receiving data from hid connection. */
          hidCallbacks: [],
          /** Calls all functions registered to listen for hid events. */
          callHid: function(o) {
            if (Array.isArray(n.hid.hidCallbacks))
              for (var i = 0; i < n.hid.hidCallbacks.length; i++)
                n.hid.hidCallbacks[i](o);
            else
              n.hid.hidCallbacks(o);
          }
        },
        printers: {
          /** List of functions called when receiving data from printer connection. */
          printerCallbacks: [],
          /** Calls all functions registered to listen for printer events. */
          callPrinter: function(o) {
            if (Array.isArray(n.printers.printerCallbacks))
              for (var i = 0; i < n.printers.printerCallbacks.length; i++)
                n.printers.printerCallbacks[i](o);
            else
              n.printers.printerCallbacks(o);
          }
        },
        file: {
          /** List of functions called when receiving info regarding file changes. */
          fileCallbacks: [],
          /** Calls all functions registered to listen for file events. */
          callFile: function(o) {
            if (Array.isArray(n.file.fileCallbacks))
              for (var i = 0; i < n.file.fileCallbacks.length; i++)
                n.file.fileCallbacks[i](o);
            else
              n.file.fileCallbacks(o);
          }
        },
        security: {
          /** Function used to resolve promise when acquiring site's public certificate. */
          certHandler: function(o, i) {
            i();
          },
          /** Called to create new promise (using {@link _qz.security.certHandler}) for certificate retrieval. */
          callCert: function() {
            return typeof n.security.certHandler.then == "function" ? n.security.certHandler : n.security.certHandler.constructor.name === "AsyncFunction" ? n.security.certHandler() : n.tools.promise(n.security.certHandler);
          },
          /** Function used to create promise resolver when requiring signed calls. */
          signatureFactory: function() {
            return function(o) {
              o();
            };
          },
          /** Called to create new promise (using {@link _qz.security.signatureFactory}) for signed calls. */
          callSign: function(o) {
            return n.security.signatureFactory.constructor.name === "AsyncFunction" ? n.security.signatureFactory(o) : n.tools.promise(n.security.signatureFactory(o));
          },
          /** Signing algorithm used on signatures */
          signAlgorithm: "SHA1",
          rejectOnCertFailure: !1,
          needsSigned: function(o) {
            const i = [
              "printers.getStatus",
              "printers.stopListening",
              "usb.isClaimed",
              "usb.closeStream",
              "usb.releaseDevice",
              "hid.stopListening",
              "hid.isClaimed",
              "hid.closeStream",
              "hid.releaseDevice",
              "file.stopListening",
              "getVersion"
            ];
            return o != null && i.indexOf(o) === -1;
          }
        },
        tools: {
          /** Create a new promise */
          promise: function(o) {
            if (typeof RSVP < "u")
              return new RSVP.Promise(o);
            if (typeof Promise < "u")
              return new Promise(o);
            n.log.error("Promise/A+ support is required.  See qz.api.setPromiseType(...)");
          },
          /** Stub for rejecting with an Error from withing a Promise */
          reject: function(o) {
            return n.tools.promise(function(i, l) {
              l(o);
            });
          },
          stringify: function(o) {
            var i = Array.prototype.toJSON;
            delete Array.prototype.toJSON;
            function l(c, f) {
              if (c !== "promise")
                return f;
            }
            var u = JSON.stringify(o, l);
            return i && (Array.prototype.toJSON = i), u;
          },
          hash: function(o) {
            return typeof Sha256 < "u" ? Sha256.hash(o) : n.SHA.hash(o);
          },
          ws: typeof WebSocket < "u" ? WebSocket : null,
          lna: void 0,
          getLna: function() {
            return n.tools.lna === void 0 && (n.tools.lna = n.tools.loadLna() || null), n.tools.lna;
          },
          loadLna: function() {
            if (!(typeof self > "u")) {
              if (self.lna && self.lna.detectLna)
                return self.lna;
              if (typeof ec == "function")
                try {
                  return require("lna");
                } catch (o) {
                  n.log.warn("Unable to load LNA library", o);
                }
            }
          },
          /**
           * Normalize a host string by appending a "surf"" tld if necessary.
           * Ignored if "usingSurf" is set to false
           */
          appendSurf: function(o) {
            return n.tools.isQualified(o) ? o : o + "." + n.websocket.connectConfig.surfDomain;
          },
          /**
           * Returns if the provided hostname is fully-qualified either as a domain
           * name or as an ip address. Used to determine whether to append a "surf" suffix
           * (e.g. ".qz.surf") at the end.
           */
          isQualified: function(o) {
            return o.toLowerCase() === "localhost" || o.indexOf(".") !== -1 || o.indexOf(":") !== -1;
          },
          absolute: function(o) {
            if (typeof window < "u" && typeof document.createElement == "function") {
              var i = document.createElement("a");
              return i.href = o, i.href;
            } else
              return rc.resolve(o);
          },
          relative: function(o) {
            for (var i = 0; i < o.length; i++)
              if (o[i].constructor === Object) {
                var l = !1;
                o[i].data && o[i].data.search && o[i].data.search(/data:image\/\w+;base64,/) === 0 ? (o[i].flavor = "base64", o[i].data = o[i].data.replace(/^data:image\/\w+;base64,/, "")) : o[i].flavor ? ["FILE", "XML"].indexOf(o[i].flavor.toUpperCase()) > -1 && (l = !0) : (o[i].format && ["HTML", "IMAGE", "PDF", "FILE", "XML"].indexOf(o[i].format.toUpperCase()) > -1 || o[i].type && (["PIXEL", "IMAGE", "PDF"].indexOf(o[i].type.toUpperCase()) > -1 && !o[i].format || ["HTML", "PDF"].indexOf(o[i].type.toUpperCase()) > -1 && (!o[i].format || o[i].format.toUpperCase() === "FILE"))) && (l = !0), l && (o[i].data = n.tools.absolute(o[i].data)), o[i].options && typeof o[i].options.overlay == "string" && (o[i].options.overlay = n.tools.absolute(o[i].options.overlay));
              }
          },
          /** Performs deep copy to target from remaining params */
          extend: function(o) {
            typeof o != "object" && (o = {});
            for (var i = 1; i < arguments.length; i++) {
              var l = arguments[i];
              if (l) {
                for (var u in l)
                  if (l.hasOwnProperty(u)) {
                    if (o === l[u])
                      continue;
                    if (l[u] && l[u].constructor && l[u].constructor === Object) {
                      var c;
                      Array.isArray(l[u]) ? c = o[u] || [] : c = o[u] || {}, o[u] = n.tools.extend(c, l[u]);
                    } else l[u] !== void 0 && (o[u] = l[u]);
                  }
              }
            }
            return o;
          },
          versionCompare: function(o, i, l, u) {
            if (n.tools.assertActive()) {
              var c = n.websocket.connection.semver;
              if (Array.isArray(c)) {
                if (o != null && c.length > 0 && c[0] != o)
                  return c[0] - o;
                if (i != null && c.length > 1 && c[1] != i)
                  return c[1] - i;
                if (l != null && c.length > 2 && c[2] != l)
                  return c[2] - l;
                if (u != null && c.length > 3 && c[3] != u)
                  return Number.isInteger(c[3]) && Number.isInteger(u) ? c[3] - u : c[3].toString().localeCompare(u.toString());
              }
              return 0;
            }
          },
          isVersion: function(o, i, l, u) {
            return n.tools.versionCompare(o, i, l, u) == 0;
          },
          isActive: function() {
            return !n.websocket.shutdown && n.websocket.connection != null && n.websocket.connection.readyState === n.tools.ws.OPEN;
          },
          assertActive: function() {
            if (n.tools.isActive())
              return !0;
            throw new Error("A connection to " + n.TITLE + " has not been established yet");
          },
          uint8ArrayToHex: function(o) {
            return Array.from(o).map(function(i) {
              return i.toString(16).padStart(2, "0");
            }).join("");
          },
          uint8ArrayToBase64: function(o) {
            var i = [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
              "M",
              "N",
              "O",
              "P",
              "Q",
              "R",
              "S",
              "T",
              "U",
              "V",
              "W",
              "X",
              "Y",
              "Z",
              "a",
              "b",
              "c",
              "d",
              "e",
              "f",
              "g",
              "h",
              "i",
              "j",
              "k",
              "l",
              "m",
              "n",
              "o",
              "p",
              "q",
              "r",
              "s",
              "t",
              "u",
              "v",
              "w",
              "x",
              "y",
              "z",
              "0",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "+",
              "/"
            ], l = "", u, c = o.length;
            for (u = 2; u < c; u += 3)
              l += i[o[u - 2] >> 2], l += i[(o[u - 2] & 3) << 4 | o[u - 1] >> 4], l += i[(o[u - 1] & 15) << 2 | o[u] >> 6], l += i[o[u] & 63];
            return u === c + 1 && (l += i[o[u - 2] >> 2], l += i[(o[u - 2] & 3) << 4], l += "=="), u === c && (l += i[o[u - 2] >> 2], l += i[(o[u - 2] & 3) << 4 | o[u - 1] >> 4], l += i[(o[u - 1] & 15) << 2], l += "="), l;
          }
        },
        compatible: {
          /** Converts message format to a previous version's */
          data: function(o) {
            for (var i = 0; i < o.length; i++)
              if (o[i].constructor === Object && o[i].data instanceof Uint8Array && o[i].flavor) {
                var l = o[i].flavor.toString().toUpperCase();
                switch (l) {
                  case "BASE64":
                    o[i].data = n.tools.uint8ArrayToBase64(o[i].data);
                    break;
                  case "HEX":
                    o[i].data = n.tools.uint8ArrayToHex(o[i].data);
                    break;
                  default:
                    throw new Error("Uint8Array conversion to '" + l + "' is not supported.");
                }
              }
            if (n.tools.versionCompare(2, 2, 4) < 0)
              for (var i = 0; i < o.length; i++)
                o[i].constructor === Object && o[i].options && typeof o[i].options.dotDensity == "string" && (o[i].options.dotDensity = o[i].options.dotDensity.toLowerCase().replace("-legacy", ""));
            if (n.tools.isVersion(2, 0)) {
              n.log.trace("Converting print data to v2.0 for " + n.websocket.connection.version);
              for (var i = 0; i < o.length; i++)
                o[i].constructor === Object && (o[i].type && o[i].type.toUpperCase() === "RAW" && o[i].format && o[i].format.toUpperCase() === "IMAGE" && (o[i].flavor && o[i].flavor.toUpperCase() === "BASE64" && (o[i].data = "data:image/compat;base64," + o[i].data), o[i].flavor = "IMAGE"), (o[i].type && o[i].type.toUpperCase() === "RAW" || o[i].format && o[i].format.toUpperCase() === "COMMAND") && (o[i].format = "RAW"), o[i].type = o[i].format, o[i].format = o[i].flavor, delete o[i].flavor);
            }
          },
          /* Converts config defaults to match previous version */
          config: function(o, i) {
            return n.tools.isVersion(2, 0) && (i.rasterize || (o.rasterize = !0)), n.tools.versionCompare(2, 2) < 0 && o.forceRaw !== "undefined" && (o.altPrinting = o.forceRaw, delete o.forceRaw), n.tools.versionCompare(2, 1, 2, 11) < 0 && o.spool && (o.spool.size && (o.perSpool = o.spool.size, delete o.spool.size), o.spool.end && (o.endOfDoc = o.spool.end, delete o.spool.end), delete o.spool), o;
          },
          /** Compat wrapper with previous version **/
          networking: function(o, i, l, u, c) {
            return n.tools.isVersion(2, 0) ? n.tools.promise(function(f, p) {
              n.websocket.dataPromise("websocket.getNetworkInfo", {
                hostname: o,
                port: i
              }, l, u).then(function(h) {
                f(typeof c < "u" ? c(h) : h);
              }, p);
            }) : n.tools.promise(function(f, p) {
              n.websocket.dataPromise("networking.device", {
                hostname: o,
                port: i
              }, l, u).then(function(h) {
                f({ ipAddress: h.ip, macAddress: h.mac });
              }, p);
            });
          },
          /** Check if QZ version supports chosen algorithm */
          algorithm: function(o) {
            return n.tools.isActive() && n.websocket.connection.semver && n.tools.isVersion(2, 0) ? (o || n.log.warn("Connected to an older version of " + n.TITLE + ", alternate signature algorithms are not supported"), !1) : !0;
          }
        },
        /**
         * Adapted from Chris Veness's code under MIT Licence (C) 2002
         * see http://www.movable-type.co.uk/scripts/sha256.html
         */
        SHA: {
          //@formatter:off - keep this block compact
          hash: function(o) {
            o = n.SHA._utf8Encode(o) + "";
            for (var i = [
              1116352408,
              1899447441,
              3049323471,
              3921009573,
              961987163,
              1508970993,
              2453635748,
              2870763221,
              3624381080,
              310598401,
              607225278,
              1426881987,
              1925078388,
              2162078206,
              2614888103,
              3248222580,
              3835390401,
              4022224774,
              264347078,
              604807628,
              770255983,
              1249150122,
              1555081692,
              1996064986,
              2554220882,
              2821834349,
              2952996808,
              3210313671,
              3336571891,
              3584528711,
              113926993,
              338241895,
              666307205,
              773529912,
              1294757372,
              1396182291,
              1695183700,
              1986661051,
              2177026350,
              2456956037,
              2730485921,
              2820302411,
              3259730800,
              3345764771,
              3516065817,
              3600352804,
              4094571909,
              275423344,
              430227734,
              506948616,
              659060556,
              883997877,
              958139571,
              1322822218,
              1537002063,
              1747873779,
              1955562222,
              2024104815,
              2227730452,
              2361852424,
              2428436474,
              2756734187,
              3204031479,
              3329325298
            ], l = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], u = o.length / 4 + 2, c = Math.ceil(u / 16), f = new Array(c), p = 0; p < c; p++) {
              f[p] = new Array(16);
              for (var h = 0; h < 16; h++)
                f[p][h] = o.charCodeAt(p * 64 + h * 4) << 24 | o.charCodeAt(p * 64 + h * 4 + 1) << 16 | o.charCodeAt(p * 64 + h * 4 + 2) << 8 | o.charCodeAt(p * 64 + h * 4 + 3);
            }
            f[c - 1][14] = (o.length - 1) * 8 / Math.pow(2, 32), f[c - 1][14] = Math.floor(f[c - 1][14]), f[c - 1][15] = (o.length - 1) * 8 & 4294967295;
            for (var m = new Array(64), w, $, A, v, k, x, B, S, p = 0; p < c; p++) {
              for (var b = 0; b < 16; b++)
                m[b] = f[p][b];
              for (var b = 16; b < 64; b++)
                m[b] = n.SHA._dev1(m[b - 2]) + m[b - 7] + n.SHA._dev0(m[b - 15]) + m[b - 16] & 4294967295;
              w = l[0], $ = l[1], A = l[2], v = l[3], k = l[4], x = l[5], B = l[6], S = l[7];
              for (var b = 0; b < 64; b++) {
                var y = S + n.SHA._sig1(k) + n.SHA._ch(k, x, B) + i[b] + m[b], L = n.SHA._sig0(w) + n.SHA._maj(w, $, A);
                S = B, B = x, x = k, k = v + y & 4294967295, v = A, A = $, $ = w, w = y + L & 4294967295;
              }
              l[0] = l[0] + w & 4294967295, l[1] = l[1] + $ & 4294967295, l[2] = l[2] + A & 4294967295, l[3] = l[3] + v & 4294967295, l[4] = l[4] + k & 4294967295, l[5] = l[5] + x & 4294967295, l[6] = l[6] + B & 4294967295, l[7] = l[7] + S & 4294967295;
            }
            return n.SHA._hexStr(l[0]) + n.SHA._hexStr(l[1]) + n.SHA._hexStr(l[2]) + n.SHA._hexStr(l[3]) + n.SHA._hexStr(l[4]) + n.SHA._hexStr(l[5]) + n.SHA._hexStr(l[6]) + n.SHA._hexStr(l[7]);
          },
          // Rotates right (circular right shift) value x by n positions
          _rotr: function(o, i) {
            return i >>> o | i << 32 - o;
          },
          // logical functions
          _sig0: function(o) {
            return n.SHA._rotr(2, o) ^ n.SHA._rotr(13, o) ^ n.SHA._rotr(22, o);
          },
          _sig1: function(o) {
            return n.SHA._rotr(6, o) ^ n.SHA._rotr(11, o) ^ n.SHA._rotr(25, o);
          },
          _dev0: function(o) {
            return n.SHA._rotr(7, o) ^ n.SHA._rotr(18, o) ^ o >>> 3;
          },
          _dev1: function(o) {
            return n.SHA._rotr(17, o) ^ n.SHA._rotr(19, o) ^ o >>> 10;
          },
          _ch: function(o, i, l) {
            return o & i ^ ~o & l;
          },
          _maj: function(o, i, l) {
            return o & i ^ o & l ^ i & l;
          },
          // note can't use toString(16) as it is implementation-dependant, and in IE returns signed numbers when used on full words
          _hexStr: function(o) {
            for (var i = "", l, u = 7; u >= 0; u--)
              l = o >>> u * 4 & 15, i += l.toString(16);
            return i;
          },
          // implementation of deprecated unescape() based on https://cwestblog.com/2011/05/23/escape-unescape-deprecated/ (and comments)
          _unescape: function(o) {
            return o.replace(/%(u[\da-f]{4}|[\da-f]{2})/gi, function(i) {
              if (i.length - 1)
                return String.fromCharCode(parseInt(i.substring(i.length - 3 ? 2 : 1), 16));
              var l = i.charCodeAt(0);
              return l < 256 ? "%" + (0 + l.toString(16)).slice(-2).toUpperCase() : "%u" + ("000" + l.toString(16)).slice(-4).toUpperCase();
            });
          },
          _utf8Encode: function(o) {
            return n.SHA._unescape(encodeURIComponent(o));
          }
          //@formatter:on
        }
      };
      function s(o, i) {
        this.config = n.tools.extend({}, n.printing.defaultConfig), this._dirtyOpts = {}, this.setPrinter = function(l) {
          typeof l == "string" && (l = { name: l }), this.printer = l;
        }, this.getPrinter = function() {
          return this.printer;
        }, this.reconfigure = function(l) {
          for (var u in l)
            l[u] !== void 0 && (this._dirtyOpts[u] = !0);
          n.tools.extend(this.config, l);
        }, this.getOptions = function() {
          return n.compatible.config(this.config, this._dirtyOpts);
        }, this.setPrinter(o), this.reconfigure(i);
      }
      s.prototype.print = function(o, i, l) {
        a.print(this, o, i, l);
      };
      var a = {
        /**
         * Calls related specifically to the web socket connection.
         * @namespace qz.websocket
         */
        websocket: {
          /**
           * Check connection status. Active connection is necessary for other calls to run.
           *
           * @returns {boolean} If there is an active connection with QZ Tray.
           *
           * @see connect
           *
           * @memberof  qz.websocket
           */
          isActive: function() {
            return n.tools.isActive();
          },
          /**
           * Call to setup connection with QZ Tray on user's system.
           *
           * @param {Object} [options] Configuration options for the web socket connection.
           *  @param {string|Array<string>} [options.host=['localhost', 'localhost.qz.io']] Host running the QZ Tray software.
           *  @param {Object} [options.port] Config options for ports to cycle.
           *   @param {Array<number>} [options.port.secure=[8181, 8282, 8383, 8484]] Array of secure (WSS) ports to try
           *   @param {Array<number>} [options.port.insecure=[8182, 8283, 8384, 8485]] Array of insecure (WS) ports to try
           *  @param {boolean} [options.usingSecure=true] If the web socket should try to use secure ports for connecting.
           *  @param {number} [options.keepAlive=60] Seconds between keep-alive pings to keep connection open. Set to 0 to disable.
           *  @param {number} [options.retries=0] Number of times to reconnect before failing.
           *  @param {number} [options.delay=0] Seconds before firing a connection.  Ignored if <code>options.retries</code> is 0.
           *
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.websocket
           */
          connect: function(o) {
            return n.tools.promise(function(i, l) {
              if (n.websocket.connection) {
                const f = n.websocket.connection.readyState;
                if (f === n.tools.ws.OPEN) {
                  l(new Error("An open connection with " + n.TITLE + " already exists"));
                  return;
                } else if (f === n.tools.ws.CONNECTING) {
                  l(new Error("The current connection attempt has not returned yet"));
                  return;
                } else if (f === n.tools.ws.CLOSING) {
                  l(new Error("Waiting for previous disconnect request to complete"));
                  return;
                }
              }
              if (n.tools.ws) {
                if (!n.tools.ws.CLOSED || n.tools.ws.CLOSED == 2) {
                  l(new Error("Unsupported WebSocket version detected: HyBi-00/Hixie-76"));
                  return;
                }
              } else {
                l(new Error("WebSocket not supported by this browser"));
                return;
              }
              if (o == null && (o = {}), (typeof location > "u" || location.protocol !== "https:") && typeof o.usingSecure > "u" && (n.log.trace("Disabling secure ports due to insecure page"), o.usingSecure = !1), typeof o.host < "u" && !Array.isArray(o.host) && (o.host = [o.host], n.websocket.connectConfig.usingSurf))
                for (var u = 0; u < o.host.length; u++)
                  o.host[u] = n.tools.appendSurf(o.host[u]);
              n.websocket.shutdown = !1;
              var c = function(f) {
                var p = !1, h = function() {
                  p || (p = !0, o && f < o.retries ? c(f + 1) : (n.websocket.connection = null, l.apply(null, arguments)));
                }, m = function() {
                  var w = n.tools.extend({}, n.websocket.connectConfig, o);
                  n.websocket.setup.findConnection(w, i, h);
                };
                f == 0 ? m() : setTimeout(m, o.delay * 1e3);
              };
              c(0);
            });
          },
          /**
           * Stop any active connection with QZ Tray.
           *
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.websocket
           */
          disconnect: function() {
            return n.tools.promise(function(o, i) {
              n.websocket.connection != null ? n.tools.isActive() || n.websocket.connection.readyState === n.tools.ws.CONNECTING ? (n.websocket.shutdown = !0, n.websocket.connection.promise = { resolve: o, reject: i }, n.websocket.connection.close()) : i(new Error("Current connection is still closing")) : i(new Error("No open connection with " + n.TITLE));
            });
          },
          /**
           * List of functions called for any connections errors outside of an API call.<p/>
           * Also called if {@link websocket#connect} fails to connect.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Event} event)</code> calls.
           *
           * @memberof qz.websocket
           */
          setErrorCallbacks: function(o) {
            n.websocket.errorCallbacks = o;
          },
          /**
           * List of functions called for any connection closing event outside of an API call.<p/>
           * Also called when {@link websocket#disconnect} is called.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Event} event)</code> calls.
           *
           * @memberof qz.websocket
           */
          setClosedCallbacks: function(o) {
            n.websocket.closedCallbacks = o;
          },
          /**
           * Whether to append the "surf" domain (e.g. "qz.surf") to the end of non-qualified hosts (except "localhost")
           *
           * @param {boolean} usingSurf=true Toggles automatic "surf" domain appending
           * @since 2.2.6
           *
           * @memberof qz.websocket
           */
          setUsingSurf: function(o) {
            n.websocket.connectConfig.usingSurf = o;
          },
          /**
           * The domain to automagically append to non-qualified hosts, such as "qz.surf", or "example.com"
           *
           * @param {string} surfDomain="qz.surf" The domain to append to non-qualified hosts.
           * @since 2.2.6
           *
           * @memberof qz.websocket
           */
          setSurfDomain: function(o) {
            o.indexOf(".") === 0 && (o = o.substring(1)), n.websocket.connectConfig.surfDomain = o;
          },
          /**
           * @deprecated Since 2.1.0.  Please use qz.networking.device() instead
           *
           * @param {string} [hostname] Hostname to try to connect to when determining network interfaces, defaults to "google.com"
           * @param {number} [port] Port to use with custom hostname, defaults to 443
           * @param {string} [signature] Pre-signed signature of hashed JSON string containing <code>call='websocket.getNetworkInfo'</code>, <code>params</code> object, and <code>timestamp</code>.
           * @param {number} [signingTimestamp] Required with <code>signature</code>. Timestamp used with pre-signed content.
           *
           * @returns {Promise<Object<{ipAddress: string, macAddress: string}>|Error>} Connected system's network information.
           *
           * @memberof qz.websocket
           */
          getNetworkInfo: n.compatible.networking,
          /**
           * @returns {Object<{socket: String, host: String, port: Number}>} Details of active websocket connection
           *
           * @memberof qz.websocket
           */
          getConnectionInfo: function() {
            if (n.tools.assertActive()) {
              var o = n.websocket.connection.url.split(/[:\/]+/g);
              return { socket: o[0], host: o[1], port: +o[2] };
            }
          }
        },
        /**
         * Calls related to getting printer information from the connection.
         * @namespace qz.printers
         */
        printers: {
          /**
           * @param {string} [signature] Pre-signed signature of hashed JSON string containing <code>call='printers.getDefault</code>, <code>params</code>, and <code>timestamp</code>.
           * @param {number} [signingTimestamp] Required with <code>signature</code>. Timestamp used with pre-signed content.
           *
           * @returns {Promise<string|Error>} Name of the connected system's default printer.
           *
           * @memberof qz.printers
           */
          getDefault: function(o, i) {
            return n.websocket.dataPromise("printers.getDefault", null, o, i);
          },
          /**
           * @param {string} [query] Search for a specific printer. All printers are returned if not provided.
           * @param {string} [signature] Pre-signed signature of hashed JSON string containing <code>call='printers.find'</code>, <code>params</code>, and <code>timestamp</code>.
           * @param {number} [signingTimestamp] Required with <code>signature</code>. Timestamp used with pre-signed content.
           *
           * @returns {Promise<Array<string>|string|Error>} The matched printer name if <code>query</code> is provided.
           *                                                Otherwise an array of printer names found on the connected system.
           *
           * @memberof qz.printers
           */
          find: function(o, i, l) {
            return n.websocket.dataPromise("printers.find", { query: o }, i, l);
          },
          /**
           * Provides a list, with additional information, for each printer available to QZ.
           *
           * @returns {Promise<Array<Object>|Object|Error>}
           *
           * @memberof qz.printers
           */
          details: function() {
            return n.websocket.dataPromise("printers.detail");
          },
          /**
           * Start listening for printer status events, such as paper_jam events.
           * Reported under the ACTION type in the streamEvent on callbacks.
           *
           * @returns {Promise<null|Error>}
           * @since 2.1.0
           *
           * @see qz.printers.setPrinterCallbacks
           *
           * @param {null|string|Array<string>} printers Printer or list of printers to listen to, null listens to all.
           * @param {Object|null} [options] Printer listener options
           *  @param {null|boolean} [options.jobData=false] Flag indicating if raw spool file content should be return as well as status information (Windows only)
           *  @param {null|number} [options.maxJobData=-1] Maximum number of bytes to returns for raw spooled file content (Windows only)
           *  @param {null|string} [options.flavor="plain"] Flavor of data format returned. Valid flavors are <code>[base64 | hex | plain*]</code> (Windows only)
           *
           * @memberof qz.printers
           */
          startListening: function(o, i) {
            Array.isArray(o) || (o = [o]);
            var l = {
              printerNames: o
            };
            return i && i.jobData == !0 && (l.jobData = !0), i && i.maxJobData && (l.maxJobData = i.maxJobData), i && i.flavor && (l.flavor = i.flavor), n.websocket.dataPromise("printers.startListening", l);
          },
          /**
           * Clear the queue of a specified printer or printers. Does not delete retained jobs.
           *
           * @param {string|Object} [options] Name of printer to clear
           *  @param {string} [options.printerName] Name of printer to clear
           *  @param {number} [options.jobId] Cancel a job of a specific JobId instead of canceling all. Must include a printerName.
           *
           * @returns {Promise<null|Error>}
           * @since 2.2.4
           *
           * @memberof qz.printers
           */
          clearQueue: function(o) {
            return typeof o != "object" && (o = {
              printerName: o
            }), n.websocket.dataPromise("printers.clearQueue", o);
          },
          /**
           * Stop listening for printer status actions.
           *
           * @returns {Promise<null|Error>}
           * @since 2.1.0
           *
           * @see qz.printers.setPrinterCallbacks
           *
           * @memberof qz.printers
           */
          stopListening: function() {
            return n.websocket.dataPromise("printers.stopListening");
          },
          /**
           * Retrieve current printer status from any active listeners.
           *
           * @returns {Promise<null|Error>}
           * @since 2.1.0
           *
           * @see qz.printers.startListening
           *
           * @memberof qz.printers
           */
          getStatus: function() {
            return n.websocket.dataPromise("printers.getStatus");
          },
          /**
           * List of functions called for any printer status change.
           * Event data will contain <code>{string} printerName</code> and <code>{string} status</code> for all types.
           *  For RECEIVE types, <code>{Array} output</code> (in hexadecimal format).
           *  For ERROR types, <code>{string} exception</code>.
           *  For ACTION types, <code>{string} actionType</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Object} eventData)</code> calls.
           * @since 2.1.0
           *
           * @memberof qz.printers
           */
          setPrinterCallbacks: function(o) {
            n.printers.printerCallbacks = o;
          }
        },
        /**
         * Calls related to setting up new printer configurations.
         * @namespace qz.configs
         */
        configs: {
          /**
           * Default options used by new configs if not overridden.
           * Setting a value to NULL will use the printer's default options.
           * Updating these will not update the options on any created config.
           *
           * @param {Object} options Default options used by printer configs if not overridden.
           *
           *  @param {Object} [options.bounds=null] Bounding box rectangle.
           *   @param {number} [options.bounds.x=0] Distance from left for bounding box starting corner
           *   @param {number} [options.bounds.y=0] Distance from top for bounding box starting corner
           *   @param {number} [options.bounds.width=0] Width of bounding box
           *   @param {number} [options.bounds.height=0] Height of bounding box
           *  @param {string} [options.colorType='color'] Valid values <code>[color | grayscale | blackwhite | default]</code>
           *  @param {number} [options.copies=1] Number of copies to be printed.
           *  @param {number|Array<number>|Object|Array<Object>|string} [options.density=0] Pixel density (DPI, DPMM, or DPCM depending on <code>[options.units]</code>).
           *      If provided as an array, uses the first supported density found (or the first entry if none found).
           *      If provided as a string, valid values are <code>[best | draft]</code>, corresponding to highest or lowest reported density respectively.
           *  @param {number} [options.density.cross=0] Asymmetric pixel density for the cross feed direction.
           *  @param {number} [options.density.feed=0] Asymmetric pixel density for the feed direction.
           *  @param {boolean|string} [options.duplex=false] Double sided printing, Can specify duplex style by passing a string value: <code>[one-sided | duplex | long-edge | tumble | short-edge]</code>
           *  @param {number} [options.fallbackDensity=null] Value used when default density value cannot be read, or in cases where reported as "Normal" by the driver, (in DPI, DPMM, or DPCM depending on <code>[options.units]</code>).
           *  @param {string} [options.interpolation='bicubic'] Valid values <code>[bicubic | bilinear | nearest-neighbor]</code>. Controls how images are handled when resized.
           *  @param {string} [options.jobName=null] Name to display in print queue.
           *  @param {boolean} [options.legacy=false] If legacy style printing should be used.
           *  @param {Object|number} [options.margins=0] If just a number is provided, it is used as the margin for all sides.
           *   @param {number} [options.margins.top=0]
           *   @param {number} [options.margins.right=0]
           *   @param {number} [options.margins.bottom=0]
           *   @param {number} [options.margins.left=0]
           *  @param {string} [options.orientation=null] Valid values <code>[portrait | landscape | reverse-landscape | null]</code>.
           *                                             If set to <code>null</code>, orientation will be determined automatically.
           *  @param {number} [options.paperThickness=null]
           *  @param {string|number} [options.printerTray=null] Printer tray to pull from. The number N assumes string equivalent of 'Tray N'. Uses printer default if NULL.
           *  @param {boolean} [options.rasterize=false] Whether documents should be rasterized before printing.
           *                                             Specifying <code>[options.density]</code> for PDF print formats will set this to <code>true</code>.
           *  @param {number} [options.rotation=0] Image rotation in degrees.
           *  @param {boolean} [options.scaleContent=true] Scales print content to page size, keeping ratio.
           *  @param {Object} [options.size=null] Paper size.
           *   @param {number} [options.size.width=null] Page width.
           *   @param {number} [options.size.height=null] Page height.
           *   @param {boolean} [options.size.custom=false] If the provided page size is not included in the driver.
           *  @param {string} [options.units='in'] Page units, applies to paper size, margins, and density. Valid value <code>[in | cm | mm]</code>
           *
           *  @param {boolean} [options.forceRaw=false] Print the specified raw data using direct method, skipping the driver.  Not yet supported on Windows.
           *  @param {string|Object} [options.encoding=null] Character set for commands. Can be provided as an object for converting encoding types for RAW types.
           *   @param {string} [options.encoding.from] If this encoding type is provided, RAW type commands will be parsed from this for the purpose of being converted to the <code>encoding.to</code> value.
           *   @param {string} [options.encoding.to] Encoding RAW type commands will be converted into. If <Code>encoding.from</code> is not provided, this will be treated as if a string was passed for encoding.
           *  @param {string} [options.endOfDoc=null] DEPRECATED Raw only: Character(s) denoting end of a page to control spooling.
           *  @param {number} [options.perSpool=1] DEPRECATED: Raw only: Number of pages per spool.
           *  @param {boolean} [options.retainTemp=false] Retain any temporary files used.  Ignored unless <code>forceRaw</code> <code>true</code>.
           *  @param {Object} [options.spool=null] Advanced spooling options.
           *   @param {number} [options.spool.size=null] Number of pages per spool.  Default is no limit.  If <code>spool.end</code> is provided, defaults to <code>1</code>
           *   @param {string} [options.spool.end=null] Raw only: Character(s) denoting end of a page to control spooling.
           *
           * @memberof qz.configs
           */
          setDefaults: function(o) {
            n.tools.extend(n.printing.defaultConfig, o);
          },
          /**
           * Creates new printer config to be used in printing.
           *
           * @param {string|object} printer Name of printer. Use object type to specify printing to file or host.
           *  @param {string} [printer.name] Name of printer to send printing.
           *  @param {string} [printer.file] Name of file to send printing.
           *  @param {string} [printer.host] IP address or host name to send printing.
           *  @param {string} [printer.port] Port used by &lt;printer.host>.
           * @param {Object} [options] Override any of the default options for this config only.
           *
           * @returns {Config} The new config.
           *
           * @see configs.setDefaults
           *
           * @memberof qz.configs
           */
          create: function(o, i) {
            return new s(o, i);
          }
        },
        /**
         * Send data to selected config for printing.
         * The promise for this method will resolve when the document has been sent to the printer. Actual printing may not be complete.
         * <p/>
         * Optionally, print requests can be pre-signed:
         * Signed content consists of a JSON object string containing no spacing,
         * following the format of the "call" and "params" keys in the API call, with the addition of a "timestamp" key in milliseconds
         * ex. <code>'{"call":"<callName>","params":{...},"timestamp":1450000000}'</code>
         *
         * @param {Object<Config>|Array<Object<Config>>} configs Previously created config object or objects.
         * @param {Array<Object|string>|Array<Array<Object|string>>} data Array of data being sent to the printer.<br/>
         *      String values are interpreted as <code>{type: 'raw', format: 'command', flavor: 'plain', data: &lt;string>}</code>.
         *  @param {string} data.data
         *  @param {string} data.type Printing type. Valid types are <code>[pixel | raw*]</code>. *Default
         *  @param {string} data.format Format of data type used. *Default per type<p/>
         *      For <code>[pixel]</code> types, valid formats are <code>[html | image* | pdf]</code>.<p/>
         *      For <code>[raw]</code> types, valid formats are <code>[command* | html | image | pdf]</code>.
         *  @param {string} data.flavor Flavor of data format used. *Default per format<p/>
         *      For <code>[command]</code> formats, valid flavors are <code>[base64 | file | hex | plain* | xml]</code>.<p/>
         *      For <code>[html]</code> formats, valid flavors are <code>[file* | plain]</code>.<p/>
         *      For <code>[image]</code> formats, valid flavors are <code>[base64 | file*]</code>.<p/>
         *      For <code>[pdf]</code> formats, valid flavors are <code>[base64 | file*]</code>.
         *  @param {Object} [data.options]
         *   @param {string} [data.options.language] Required with <code>[raw]</code> type + <code>[html|image|pdf]</code> format. Printer language.
         *   @param {string} [data.options.quantization="alpha"] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format. The "black pixel" quantization method used.  Valid values are <code>[alpha* | black | luma | dither]</code>.
         *   @param {number} [data.options.threshold=127] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format. The "black pixel" threshold used for quantization.  Default is <code>127</code>.
         *   @param {number} [data.options.x=0] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format for language(s) <code>[cpcl|epl]</code>. The X position of the image.
         *   @param {number} [data.options.y=0] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format for language(s) <code>[cpcl|epl]</code>. The Y position of the image.
         *   @param {string|number} [data.options.dotDensity="single"] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format for language(s) <code>[escpos]</code>.  Valid values are <code>[single* | double | triple | single-legacy | double-legacy]</code> or the escpos "decimal" equivalent
         *   @param {string} [data.options.imageEncoding="esc_asterisk"] Optional with <code>[raw]</code> type + <code>[html|image|pdf]</code> format for language(s) <code>[escpos]</code> and imageEncoding(s) <code>esc_asterisk</code>.  Valid values are <code>[esc_asterisk* | gs_l | gs_v_0]</code>.
         *   @param {number} [data.options.precision=128] Optional with <code>[raw]</code> type <code>[html|image|pdf]</code> format for language(s) <code>[evolis]</code>. Bit precision of the ribbons.
         *   @param {boolean|string|Array<Array<number>>} [data.options.overlay=false] Optional with <code>[raw]</code> type <code>[html|image|pdf]</code> format for language(s) <code>[evolis]</code>.  Instructions for printing the "clear" overlay ribbon.
         *       Boolean sets entire layer, string sets mask image, Array sets array of rectangles in format <code>[x1,y1,x2,y2]</code>.
         *   @param {string} [data.options.logoId] Mandatory with <code>[raw]</code> type <code>[html|image|pdf]</code> format for language(s) <code>[pgl]</code>. Logo identifier to append for storing in the printer's memory.
         *   @param {boolean} [data.options.igpDots=false] Optional with <code>[raw]</code> type <code>[html|image|pdf]</code> format for language(s) <code>[pgl]</code>. When set to <code>true</code> instructs printer to fallback to legacy 60x72 dpi when printing graphics
         *   @param {string} [data.options.xmlTag] Required with <code>[xml]</code> flavor. Tag name containing base64 formatted data.
         *   @param {number} [data.options.pageWidth] Optional with <code>[html | pdf]</code> formats. Width of the rendering.
         *       Defaults to paper width.
         *   @param {number} [data.options.pageHeight] Optional with <code>[html | pdf]</code> formats. Height of the rendering.
         *       Defaults to paper height for <code>[pdf]</code>, or auto sized for <code>[html]</code>.
         *   @param {string} [data.options.pageRanges] Optional with <code>[pdf]</code> formats. Comma-separated list of page ranges to include.
         *   @param {boolean} [data.options.ignoreTransparency=false] Optional with <code>[pdf]</code> formats. Instructs transparent PDF elements to be ignored.
         *       Transparent PDF elements are known to degrade performance and quality when printing.
         *   @param {boolean} [data.options.altFontRendering=false] Optional with <code>[pdf]</code> formats. Instructs PDF to be rendered using PDFBOX 1.8 techniques.
         *       Drastically improves low-DPI PDF print quality on Windows.
         * @param {...*} [arguments] Additionally three more parameters can be specified:<p/>
         *     <code>{boolean} [resumeOnError=false]</code> Whether the chain should continue printing if it hits an error on one the the prints.<p/>
         *     <code>{string|Array<string>} [signature]</code> Pre-signed signature(s) of the JSON string for containing <code>call</code>, <code>params</code>, and <code>timestamp</code>.<p/>
         *     <code>{number|Array<number>} [signingTimestamps]</code> Required to match with <code>signature</code>. Timestamps for each of the passed pre-signed content.
         *
         * @returns {Promise<null|Error>}
         *
         * @see qz.configs.create
         *
         * @memberof qz
         */
        print: function(o, i) {
          var l = !1, u = [], c = [];
          arguments.length >= 3 && (typeof arguments[2] == "boolean" ? (l = arguments[2], arguments.length >= 5 && (u = arguments[3], c = arguments[4])) : arguments.length >= 4 && (u = arguments[2], c = arguments[3]), u && !Array.isArray(u) && (u = [u]), c && !Array.isArray(c) && (c = [c])), Array.isArray(o) || (o = [o]), Array.isArray(i[0]) || (i = [i]);
          for (var f = 0; f < i.length; f++)
            n.tools.relative(i[f]), n.compatible.data(i[f]);
          for (var p = function(v) {
            var k = {
              printer: v.config.getPrinter(),
              options: v.config.getOptions(),
              data: v.data
            };
            return n.websocket.dataPromise("print", k, v.signature, v.timestamp);
          }, h = [], m = 0; m < o.length || m < i.length; m++)
            (function(v) {
              var k = {
                config: o[Math.min(v, o.length - 1)],
                data: i[Math.min(v, i.length - 1)],
                signature: u[v],
                timestamp: c[v]
              };
              h.push(function() {
                return p(k);
              });
            })(m);
          var w = null;
          if (l) {
            var $ = [];
            w = function(v) {
              $.push(v);
            }, h.push(function() {
              return n.tools.promise(function(v, k) {
                $.length ? k($) : v();
              });
            });
          }
          var A = null;
          return h.reduce(function(v, k) {
            return A = v.catch(w).then(k), A;
          }, n.tools.promise(function(v) {
            v();
          })), A;
        },
        /**
         * Calls related to interaction with serial ports.
         * @namespace qz.serial
         */
        serial: {
          /**
           * @returns {Promise<Array<string>|Error>} Communication (RS232, COM, TTY) ports available on connected system.
           *
           * @memberof qz.serial
           */
          findPorts: function() {
            return n.websocket.dataPromise("serial.findPorts");
          },
          /**
           * List of functions called for any response from open serial ports.
           * Event data will contain <code>{string} portName</code> for all types.
           *  For RECEIVE types, <code>{string} output</code>.
           *  For ERROR types, <code>{string} exception</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({object} streamEvent)</code> calls.
           *
           * @memberof qz.serial
           */
          setSerialCallbacks: function(o) {
            n.serial.serialCallbacks = o;
          },
          /**
           * Opens a serial port for sending and receiving data
           *
           * @param {string} port Name of serial port to open.
           * @param {Object} [options] Serial port configurations.
           *  @param {number} [options.baudRate=9600] Serial port speed. Set to 0 for auto negotiation.
           *  @param {number} [options.dataBits=8] Serial port data bits. Set to 0 for auto negotiation.
           *  @param {number} [options.stopBits=1] Serial port stop bits. Set to 0 for auto negotiation.
           *  @param {string} [options.parity='NONE'] Serial port parity. Set to AUTO for auto negotiation. Valid values <code>[NONE | EVEN | ODD | MARK | SPACE | AUTO]</code>
           *  @param {string} [options.flowControl='NONE'] Serial port flow control. Set to AUTO for auto negotiation. Valid values <code>[NONE | XONXOFF | XONXOFF_OUT | XONXOFF_IN | RTSCTS | RTSCTS_OUT | RTSCTS_IN | AUTO]</code>
           *  @param {string} [options.encoding='UTF-8'] Character set for communications.
           *  @param {string} [options.start=0x0002] DEPRECATED: Legacy character denoting start of serial response. Use <code>options.rx.start</code> instead.
           *  @param {string} [options.end=0x000D] DEPRECATED: Legacy character denoting end of serial response. Use <code>options.rx.end</code> instead.
           *  @param {number} [options.width] DEPRECATED: Legacy use for fixed-width response serial communication. Use <code>options.rx.width</code> instead.
           *  @param {Object} [options.rx] Serial communications response definitions. If an object is passed but no options are defined, all response data will be sent back as it is received unprocessed.
           *   @param {string|Array<string>} [options.rx.start] Character(s) denoting start of response bytes. Used in conjunction with `end`, `width`, or `lengthbit` property.
           *   @param {string} [options.rx.end] Character denoting end of response bytes. Used in conjunction with `start` property.
           *   @param {number} [options.rx.width] Fixed width size of response bytes (not including header if `start` is set). Used alone or in conjunction with `start` property.
           *   @param {boolean} [options.rx.untilNewline] Returns data between newline characters (`\n` or `\r`) Truncates empty responses.  Overrides `start`, `end`, `width`.
           *   @param {number|Object} [options.rx.lengthBytes] If a number is passed it is treated as the length index. Other values are left as their defaults.
           *    @param {number} [options.rx.lengthBytes.index=0] Position of the response byte (not including response `start` bytes) used to denote the length of the remaining response data.
           *    @param {number} [options.rx.lengthBytes.length=1] Length of response length bytes after response header.
           *    @param {string} [options.rx.lengthBytes.endian='BIG'] Byte endian for multi-byte length values. Valid values <code>[BIG | LITTLE]</code>
           *   @param {number|Object} [options.rx.crcBytes] If a number is passed it is treated as the crc length. Other values are left as their defaults.
           *    @param {number} [options.rx.crcBytes.index=0] Position after the response data (not including length or data bytes) used to denote the crc.
           *    @param {number} [options.rx.crcBytes.length=1] Length of response crc bytes after the response data length.
           *   @param {boolean} [options.rx.includeHeader=false] Whether any of the header bytes (`start` bytes and any length bytes) should be included in the processed response.
           *   @param {string} [options.rx.encoding] Override the encoding used for response data. Uses the same value as <code>options.encoding</code> otherwise.
           *
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.serial
           */
          openPort: function(o, i) {
            var l = {
              port: o,
              options: i
            };
            return n.websocket.dataPromise("serial.openPort", l);
          },
          /**
           * Send commands over a serial port.
           * Any responses from the device will be sent to serial callback functions.
           *
           * @param {string} port An open serial port to send data.
           * @param {string|Array<string>|Object} data Data to be sent to the serial device.
           *  @param {string} [data.type='PLAIN'] Valid values <code>[FILE | PLAIN | HEX | BASE64]</code>
           *  @param {string|Array<string>} data.data Data to be sent to the serial device.
           * @param {Object} options Serial port configuration updates. See <code>qz.serial.openPort</code> `options` docs for available values.
           *     For best performance, it is recommended to only set these values on the port open call.
           *
           * @returns {Promise<null|Error>}
           *
           * @see qz.serial.setSerialCallbacks
           *
           * @memberof qz.serial
           */
          sendData: function(o, i, l) {
            n.tools.versionCompare(2, 1, 0, 12) >= 0 && (typeof i != "object" && (i = {
              data: i,
              type: "PLAIN"
            }), i.type && i.type.toUpperCase() == "FILE" && (i.data = n.tools.absolute(i.data)));
            var u = {
              port: o,
              data: i,
              options: l
            };
            return n.websocket.dataPromise("serial.sendData", u);
          },
          /**
           * @param {string} port Name of port to close.
           *
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.serial
           */
          closePort: function(o) {
            return n.websocket.dataPromise("serial.closePort", { port: o });
          }
        },
        /**
         * Calls related to interaction with communication sockets.
         * @namespace qz.socket
         */
        socket: {
          /**
           * Opens a network port for sending and receiving data.
           *
           * @param {string} host The connection hostname.
           * @param {number} port The connection port number.
           * @param {Object} [options] Network socket configuration.
           *  @param {string} [options.encoding='UTF-8'] Character set for communications.
           *
           * @memberof qz.socket
           */
          open: function(o, i, l) {
            var u = {
              host: o,
              port: i,
              options: l
            };
            return n.websocket.dataPromise("socket.open", u);
          },
          /**
           * @param {string} host The connection hostname.
           * @param {number} port The connection port number.
           *
           * @memberof qz.socket
           */
          close: function(o, i) {
            var l = {
              host: o,
              port: i
            };
            return n.websocket.dataPromise("socket.close", l);
          },
          /**
           * Send data over an open socket.
           *
           * @param {string} host The connection hostname.
           * @param {number} port The connection port number.
           * @param {string|Object} data Data to be sent over the port.
           *  @param {string} [data.type='PLAIN'] Valid values <code>[PLAIN]</code>
           *  @param {string} data.data Data to be sent over the port.
           *
           * @memberof qz.socket
           */
          sendData: function(o, i, l) {
            typeof l != "object" && (l = {
              data: l,
              type: "PLAIN"
            });
            var u = {
              host: o,
              port: i,
              data: l
            };
            return n.websocket.dataPromise("socket.sendData", u);
          },
          /**
           * List of functions called for any response from open network sockets.
           * Event data will contain <code>{string} host</code> and <code>{number} port</code> for all types.
           *  For RECEIVE types, <code>{string} response</code>.
           *  For ERROR types, <code>{string} exception</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Object} eventData)</code> calls.
           *
           * @memberof qz.socket
           */
          setSocketCallbacks: function(o) {
            n.socket.socketCallbacks = o;
          }
        },
        /**
         * Calls related to interaction with USB devices.
         * @namespace qz.usb
         */
        usb: {
          /**
           * List of available USB devices. Includes (hexadecimal) vendor ID, (hexadecimal) product ID, and hub status.
           * If supported, also returns manufacturer and product descriptions.
           *
           * @param includeHubs Whether to include USB hubs.
           * @returns {Promise<Array<Object>|Error>} Array of JSON objects containing information on connected USB devices.
           *
           * @memberof qz.usb
           */
          listDevices: function(o) {
            return n.websocket.dataPromise("usb.listDevices", { includeHubs: o });
          },
          /**
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           * @returns {Promise<Array<string>|Error>} List of available (hexadecimal) interfaces on a USB device.
           *
           * @memberof qz.usb
           */
          listInterfaces: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("usb.listInterfaces", o);
          },
          /**
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.iface Hex string of interface on the USB device to search.
           * @returns {Promise<Array<string>|Error>} List of available (hexadecimal) endpoints on a USB device's interface.
           *
           * @memberof qz.usb
           */
          listEndpoints: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              interface: arguments[2]
            }), n.websocket.dataPromise("usb.listEndpoints", o);
          },
          /**
           * List of functions called for any response from open usb devices.
           * Event data will contain <code>{string} vendorId</code> and <code>{string} productId</code> for all types.
           *  For RECEIVE types, <code>{Array} output</code> (in hexadecimal format).
           *  For ERROR types, <code>{string} exception</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Object} eventData)</code> calls.
           *
           * @memberof qz.usb
           */
          setUsbCallbacks: function(o) {
            n.usb.usbCallbacks = o;
          },
          /**
           * Claim a USB device's interface to enable sending/reading data across an endpoint.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.interface Hex string of interface on the USB device to claim.
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.usb
           */
          claimDevice: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              interface: arguments[2]
            }), n.websocket.dataPromise("usb.claimDevice", o);
          },
          /**
           * Check the current claim state of a USB device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           * @returns {Promise<boolean|Error>}
           *
           * @since 2.0.2
           * @memberOf qz.usb
           */
          isClaimed: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("usb.isClaimed", o);
          },
          /**
           * Send data to a claimed USB device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.endpoint Hex string of endpoint on the claimed interface for the USB device.
           *  @param deviceInfo.data Bytes to send over specified endpoint.
           *  @param {string} [deviceInfo.type='PLAIN'] Valid values <code>[FILE | PLAIN | HEX | BASE64]</code>
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.usb
           */
          sendData: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              data: arguments[3]
            }), n.tools.versionCompare(2, 1, 0, 12) >= 0 && (typeof o.data != "object" && (o.data = {
              data: o.data,
              type: "PLAIN"
            }), o.data.type && o.data.type.toUpperCase() == "FILE" && (o.data.data = n.tools.absolute(o.data.data))), n.websocket.dataPromise("usb.sendData", o);
          },
          /**
           * Read data from a claimed USB device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.endpoint Hex string of endpoint on the claimed interface for the USB device.
           *  @param deviceInfo.responseSize Size of the byte array to receive a response in.
           * @returns {Promise<Array<string>|Error>} List of (hexadecimal) bytes received from the USB device.
           *
           * @memberof qz.usb
           */
          readData: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              responseSize: arguments[3]
            }), n.websocket.dataPromise("usb.readData", o);
          },
          /**
           * Provides a continuous stream of read data from a claimed USB device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.endpoint Hex string of endpoint on the claimed interface for the USB device.
           *  @param deviceInfo.responseSize Size of the byte array to receive a response in.
           *  @param deviceInfo.interval=100 Frequency to send read data back, in milliseconds.
           * @returns {Promise<null|Error>}
           *
           * @see qz.usb.setUsbCallbacks
           *
           * @memberof qz.usb
           */
          openStream: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              responseSize: arguments[3],
              interval: arguments[4]
            }), n.websocket.dataPromise("usb.openStream", o);
          },
          /**
           * Stops the stream of read data from a claimed USB device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           *  @param deviceInfo.endpoint Hex string of endpoint on the claimed interface for the USB device.
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.usb
           */
          closeStream: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2]
            }), n.websocket.dataPromise("usb.closeStream", o);
          },
          /**
           * Release a claimed USB device to free resources after sending/reading data.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.usb
           */
          releaseDevice: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("usb.releaseDevice", o);
          }
        },
        /**
         * Calls related to interaction with HID USB devices<br/>
         * Many of these calls can be accomplished from the <code>qz.usb</code> namespace,
         * but HID allows for simpler interaction
         * @namespace qz.hid
         * @since 2.0.1
         */
        hid: {
          /**
           * List of available HID devices. Includes (hexadecimal) vendor ID and (hexadecimal) product ID.
           * If available, also returns manufacturer and product descriptions.
           *
           * @returns {Promise<Array<Object>|Error>} Array of JSON objects containing information on connected HID devices.
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          listDevices: function() {
            return n.websocket.dataPromise("hid.listDevices");
          },
          /**
           * Start listening for HID device actions, such as attach / detach events.
           * Reported under the ACTION type in the streamEvent on callbacks.
           *
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @see qz.hid.setHidCallbacks
           *
           * @memberof qz.hid
           */
          startListening: function() {
            return n.websocket.dataPromise("hid.startListening");
          },
          /**
           * Stop listening for HID device actions.
           *
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @see qz.hid.setHidCallbacks
           *
           * @memberof qz.hid
           */
          stopListening: function() {
            return n.websocket.dataPromise("hid.stopListening");
          },
          /**
           * List of functions called for any response from open usb devices.
           * Event data will contain <code>{string} vendorId</code> and <code>{string} productId</code> for all types.
           *  For RECEIVE types, <code>{Array} output</code> (in hexadecimal format).
           *  For ERROR types, <code>{string} exception</code>.
           *  For ACTION types, <code>{string} actionType</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Object} eventData)</code> calls.
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          setHidCallbacks: function(o) {
            n.hid.hidCallbacks = o;
          },
          /**
           * Claim a HID device to enable sending/reading data across.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          claimDevice: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("hid.claimDevice", o);
          },
          /**
           * Check the current claim state of a HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           * @returns {Promise<boolean|Error>}
           *
           * @since 2.0.2
           * @memberOf qz.hid
           */
          isClaimed: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("hid.isClaimed", o);
          },
          /**
           * Send data to a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           *  @param deviceInfo.data Bytes to send over specified endpoint.
           *  @param deviceInfo.endpoint=0x00 First byte of the data packet signifying the HID report ID.
           *                             Must be 0x00 for devices only supporting a single report.
           *  @param deviceInfo.reportId=0x00 Alias for <code>deviceInfo.endpoint</code>. Not used if endpoint is provided.
           *  @param {string} [deviceInfo.type='PLAIN'] Valid values <code>[FILE | PLAIN | HEX | BASE64]</code>
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          sendData: function(o) {
            if (typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              data: arguments[2],
              endpoint: arguments[3]
            }), n.tools.versionCompare(2, 1, 0, 12) >= 0)
              typeof o.data != "object" && (o.data = {
                data: o.data,
                type: "PLAIN"
              }), o.data.type && o.data.type.toUpperCase() == "FILE" && (o.data.data = n.tools.absolute(o.data.data));
            else if (typeof o.data == "object") {
              if (o.data.type.toUpperCase() !== "PLAIN" || typeof o.data.data != "string")
                return n.tools.reject(new Error("Data format is not supported with connected " + n.TITLE + " version " + n.websocket.connection.version));
              o.data = o.data.data;
            }
            return n.websocket.dataPromise("hid.sendData", o);
          },
          /**
           * Read data from a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           *  @param deviceInfo.responseSize Size of the byte array to receive a response in.
           * @returns {Promise<Array<string>|Error>} List of (hexadecimal) bytes received from the HID device.
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          readData: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              responseSize: arguments[2]
            }), n.websocket.dataPromise("hid.readData", o);
          },
          /**
           * Send a feature report to a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           *  @param deviceInfo.data Bytes to send over specified endpoint.
           *  @param deviceInfo.endpoint=0x00 First byte of the data packet signifying the HID report ID.
           *                             Must be 0x00 for devices only supporting a single report.
           *  @param deviceInfo.reportId=0x00 Alias for <code>deviceInfo.endpoint</code>. Not used if endpoint is provided.
           *  @param {string} [deviceInfo.type='PLAIN'] Valid values <code>[FILE | PLAIN | HEX | BASE64]</code>
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.hid
           */
          sendFeatureReport: function(o) {
            return n.websocket.dataPromise("hid.sendFeatureReport", o);
          },
          /**
           * Get a feature report from a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           *  @param deviceInfo.responseSize Size of the byte array to receive a response in.
           * @returns {Promise<Array<string>|Error>} List of (hexadecimal) bytes received from the HID device.
           *
           * @memberof qz.hid
           */
          getFeatureReport: function(o) {
            return n.websocket.dataPromise("hid.getFeatureReport", o);
          },
          /**
           * Provides a continuous stream of read data from a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           *  @param deviceInfo.responseSize Size of the byte array to receive a response in.
           *  @param deviceInfo.interval=100 Frequency to send read data back, in milliseconds.
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @see qz.hid.setHidCallbacks
           *
           * @memberof qz.hid
           */
          openStream: function(o) {
            return typeof o != "object" && (o = {
              vendorId: arguments[0],
              productId: arguments[1],
              responseSize: arguments[2],
              interval: arguments[3]
            }), n.websocket.dataPromise("hid.openStream", o);
          },
          /**
           * Stops the stream of read data from a claimed HID device.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          closeStream: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("hid.closeStream", o);
          },
          /**
           * Release a claimed HID device to free resources after sending/reading data.
           *
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of HID device's vendor ID.
           *  @param deviceInfo.productId Hex string of HID device's product ID.
           *  @param deviceInfo.usagePage Hex string of HID device's usage page when multiple are present.
           *  @param deviceInfo.serial Serial ID of HID device.
           * @returns {Promise<null|Error>}
           * @since 2.0.1
           *
           * @memberof qz.hid
           */
          releaseDevice: function(o) {
            return typeof o != "object" && (o = { vendorId: arguments[0], productId: arguments[1] }), n.websocket.dataPromise("hid.releaseDevice", o);
          }
        },
        /**
         * Calls related to interactions with the filesystem
         * @namespace qz.file
         * @since 2.1
         */
        file: {
          /**
           * List of files available at the given directory.<br/>
           * Due to security reasons, paths are limited to the qz data directory unless overridden via properties file.
           *
           * @param {string} path Relative or absolute directory path. Must reside in qz data directory or a white-listed location.
           * @param {Object} [params] Object containing file access parameters
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           * @returns {Promise<Array<String>|Error>} Array of files at the given path
           *
           * @memberof qz.file
           */
          list: function(o, i) {
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.list", l);
          },
          /**
           * Reads contents of file at the given path.<br/>
           * Due to security reasons, paths are limited to the qz data directory unless overridden via properties file.
           *
           * @param {string} path Relative or absolute file path. Must reside in qz data directory or a white-listed location.
           * @param {Object} [params] Object containing file access parameters
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           *  @param {string} [params.flavor='plain'] Flavor of data format used, valid flavors are <code>[base64 | hex | plain]</code>.
           * @returns {Promise<String|Error>} String containing the file contents
           *
           * @memberof qz.file
           */
          read: function(o, i) {
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.read", l);
          },
          /**
           * Writes data to the file at the given path.<br/>
           * Due to security reasons, paths are limited to the qz data directory unless overridden via properties file.
           *
           * @param {string} path Relative or absolute file path. Must reside in qz data directory or a white-listed location.
           * @param {Object} params Object containing file access parameters
           *  @param {string} params.data File data to be written
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           *  @param {boolean} [params.append=false] Appends to the end of the file if set, otherwise overwrites existing contents
           *  @param {string} [params.flavor='plain'] Flavor of data format used, valid flavors are <code>[base64 | file | hex | plain]</code>.
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.file
           */
          write: function(o, i) {
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.write", l);
          },
          /**
           * Deletes a file at given path.<br/>
           * Due to security reasons, paths are limited to the qz data directory unless overridden via properties file.
           *
           * @param {string} path Relative or absolute file path. Must reside in qz data directory or a white-listed location.
           * @param {Object} [params] Object containing file access parameters
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.file
           */
          remove: function(o, i) {
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.remove", l);
          },
          /**
           * Provides a continuous stream of events (and optionally data) from a local file.
           *
           * @param {string} path Relative or absolute directory path. Must reside in qz data directory or a white-listed location.
           * @param {Object} [params] Object containing file access parameters
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           *  @param {Object} [params.listener] If defined, file data will be returned on events
           *   @param {number} [params.listener.bytes=-1] Number of bytes to return or -1 for all
           *   @param {number} [params.listener.lines=-1] Number of lines to return or -1 for all
           *   @param {boolean} [params.listener.reverse] Controls whether data should be returned from the bottom of the file.  Default value is true for line mode and false for byte mode.
           *   @param {string|Array<string>} [params.include] File patterns to match.  Blank values will be ignored.
           *   @param {string|Array<string>} [params.exclude] File patterns to exclude.  Blank values will be ignored.  Takes priority over <code>params.include</code>.
           *   @param {boolean} [params.ignoreCase=true] Whether <code>params.include</code> or <code>params.exclude</code> are case-sensitive.
           * @returns {Promise<null|Error>}
           * @since 2.1.0
           *
           * @see qz.file.setFileCallbacks
           *
           * @memberof qz.file
           */
          startListening: function(o, i) {
            i && typeof i.include < "u" && !Array.isArray(i.include) && (i.include = [i.include]), i && typeof i.exclude < "u" && !Array.isArray(i.exclude) && (i.exclude = [i.exclude]);
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.startListening", l);
          },
          /**
           * Closes listeners with the provided settings. Omitting the path parameter will result in all listeners closing.
           *
           * @param {string} [path] Previously opened directory path of listener to close, or omit to close all.
           * @param {Object} [params] Object containing file access parameters
           *  @param {boolean} [params.sandbox=true] If relative location from root is only available to the certificate's connection, otherwise all connections
           *  @param {boolean} [params.shared=true] If relative location from root is accessible to all users on the system, otherwise just the current user
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.file
           */
          stopListening: function(o, i) {
            var l = n.tools.extend({ path: o }, i);
            return n.websocket.dataPromise("file.stopListening", l);
          },
          /**
           * List of functions called for any response from a file listener.
           *  For ERROR types event data will contain, <code>{string} message</code>.
           *  For ACTION types event data will contain, <code>{string} file {string} eventType {string} [data]</code>.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Object} eventData)</code> calls.
           * @since 2.1.0
           *
           * @memberof qz.file
           */
          setFileCallbacks: function(o) {
            n.file.fileCallbacks = o;
          }
        },
        /**
         * Calls related to networking information
         * @namespace qz.networking
         * @since 2.1.0
         */
        networking: {
          /**
           * @param {string} [hostname] Hostname to try to connect to when determining network interfaces, defaults to "google.com"
           * @param {number} [port] Port to use with custom hostname, defaults to 443
           * @returns {Promise<Object|Error>} Connected system's network information.
           *
           * @memberof qz.networking
           * @since 2.1.0
           */
          device: function(o, i) {
            return n.tools.isVersion(2, 0) ? n.compatible.networking(o, i, null, null, function(l) {
              return { ip: l.ipAddress, mac: l.macAddress };
            }) : n.websocket.dataPromise("networking.device", {
              hostname: o,
              port: i
            });
          },
          /**
           * Get computer hostname
           *
           * @param {string} [hostname] DEPRECATED Hostname to try to connect to when determining network interfaces, defaults to "google.com"
           * @param {number} [port] DEPRECATED Port to use with custom hostname, defaults to 443
           * @returns {Promise<string|Error>} Connected system's hostname.
           *
           * @memberof qz.networking
           * @since 2.2.2
           */
          hostname: function(o, i) {
            return n.tools.versionCompare(2, 2, 2) < 0 ? n.tools.promise(function(l, u) {
              n.websocket.dataPromise("networking.device", { hostname: o, port: i }).then(function(c) {
                console.log(c), l(c.hostname);
              });
            }) : n.websocket.dataPromise("networking.hostname");
          },
          /**
           * @param {string} [hostname] Hostname to try to connect to when determining network interfaces, defaults to "google.com"
           * @param {number} [port] Port to use with custom hostname, defaults to 443
           * @returns {Promise<Array<Object>|Error>} Connected system's network information.
           *
           * @memberof qz.networking
           * @since 2.1.0
           */
          devices: function(o, i) {
            return n.tools.isVersion(2, 0) ? n.compatible.networking(o, i, null, null, function(l) {
              return [{ ip: l.ipAddress, mac: l.macAddress }];
            }) : n.websocket.dataPromise("networking.devices", {
              hostname: o,
              port: i
            });
          }
        },
        /**
         * Calls related to signing connection requests.
         * @namespace qz.security
         */
        security: {
          /**
           * Set promise resolver for calls to acquire the site's certificate.
           *
           * @param {Function|AsyncFunction|Promise<string>} promiseHandler Either a function that will be used as a promise resolver (of format <code>Function({function} resolve, {function}reject)</code>),
           *     an async function, or a promise. Any of which should return the public certificate via their respective <code>resolve</code> call.
           * @param {Object} [options] Configuration options for the certificate resolver
           *  @param {boolean} [options.rejectOnFailure=[false]] Overrides default behavior to call resolve with a blank certificate on failure.
           * @memberof qz.security
           */
          setCertificatePromise: function(o, i) {
            n.security.certHandler = o, n.security.rejectOnCertFailure = !!(i && i.rejectOnFailure);
          },
          /**
           * Set promise factory for calls to sign API calls.
           *
           * @param {Function|AsyncFunction} promiseFactory Either a function that accepts a string parameter of the data to be signed
           *     and returns a function to be used as a promise resolver (of format <code>Function({function} resolve, {function}reject)</code>),
           *     or an async function that can take a string parameter of the data to be signed. Either of which should return the signed contents of
           *     the passed string parameter via their respective <code>resolve</code> call.
           *
           * @example
           *  qz.security.setSignaturePromise(function(dataToSign) {
           *    return function(resolve, reject) {
           *      $.ajax("/signing-url?data=" + dataToSign).then(resolve, reject);
           *    }
           *  })
           *
           * @memberof qz.security
           */
          setSignaturePromise: function(o) {
            n.security.signatureFactory = o;
          },
          /**
           * Set which signing algorithm QZ will check signatures against.
           *
           * @param {string} algorithm The algorithm used in signing. Valid values: <code>[SHA1 | SHA256 | SHA512]</code>
           * @since 2.1.0
           *
           * @memberof qz.security
           */
          setSignatureAlgorithm: function(o) {
            n.compatible.algorithm() && (["SHA1", "SHA256", "SHA512"].indexOf(o.toUpperCase()) < 0 ? n.log.error("Signing algorithm '" + o + "' is not supported.") : n.security.signAlgorithm = o);
          },
          /**
           * Get the signing algorithm QZ will be checking signatures against.
           *
           * @returns {string} The algorithm used in signing.
           * @since 2.1.0
           *
           * @memberof qz.security
           */
          getSignatureAlgorithm: function() {
            return n.security.signAlgorithm;
          }
        },
        /**
         * Calls related to compatibility adjustments
         * @namespace qz.api
         */
        api: {
          /**
           * Show or hide QZ api debugging statements in the browser console.
           *
           * @param {boolean} show Whether the debugging logs for QZ should be shown. Hidden by default.
           * @returns {boolean} Value of debugging flag
           * @memberof qz.api
           */
          showDebug: function(o) {
            return n.DEBUG = o;
          },
          /**
           * Get internal branding title used by logs and exceptions (e.g "QZ Tray")
           *
           * @returns {string} Internal title used for logs and exceptions
           *
           * @memberof qz.api
           */
          getTitle: function() {
            return n.TITLE;
          },
          /**
           * Get version of connected QZ Tray application.
           *
           * @param {Object} [options] Version options
           *  @param {boolean} [options.details=false] Returns additional details such as <code>title</code>, <code>vendor</code>, <code>url</code> and <code>email</code>.
           * @returns {Promise<string|Error>} Version number of QZ Tray.
           *
           * @memberof qz.api
           */
          getVersion: function(o) {
            return n.websocket.dataPromise("getVersion", o);
          },
          /**
           * Checks for the specified version of connected QZ Tray application.
           *
           * @param {string|number} [major] Major version to check
           * @param {string|number} [minor] Minor version to check
           * @param {string|number} [patch] Patch version to check
           *
           * @memberof qz.api
           */
          isVersion: n.tools.isVersion,
          /**
           * Checks if the connected QZ Tray application is greater than the specified version.
           *
           * @param {string|number} major Major version to check
           * @param {string|number} [minor] Minor version to check
           * @param {string|number} [patch] Patch version to check
           * @param {string|number} [build] Build version to check
           * @returns {boolean} True if connected version is greater than the version specified.
           *
           * @memberof qz.api
           * @since 2.1.0-4
           */
          isVersionGreater: function(o, i, l, u) {
            return n.tools.versionCompare(o, i, l, u) > 0;
          },
          /**
           * Checks if the connected QZ Tray application is less than the specified version.
           *
           * @param {string|number} major Major version to check
           * @param {string|number} [minor] Minor version to check
           * @param {string|number} [patch] Patch version to check
           * @param {string|number} [build] Build version to check
           * @returns {boolean} True if connected version is less than the version specified.
           *
           * @memberof qz.api
           * @since 2.1.0-4
           */
          isVersionLess: function(o, i, l, u) {
            return n.tools.versionCompare(o, i, l, u) < 0;
          },
          /**
           * Change the promise library used by QZ API.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} promiser <code>Function({function} resolver)</code> called to create new promises.
           *
           * @memberof qz.api
           */
          setPromiseType: function(o) {
            n.tools.promise = o;
          },
          /**
           * Change the SHA-256 hashing function used by QZ API.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} hasher <code>Function({function} message)</code> called to create hash of passed string.
           *
           * @memberof qz.api
           */
          setSha256Type: function(o) {
            n.tools.hash = o;
          },
          /**
           * Change the internal branding of "QZ Tray" for logs and exceptions
           * Must be called before any connection attempts are made to appear in messaging
           *
           * @param {string} title Internal name to be used in place of "QZ Tray" for logs and exceptions
           *
           * @memberof qz.api
           */
          setTitle: function(o) {
            n.TITLE = o;
          },
          /**
           * Change the WebSocket handler.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} ws <code>Function({function} WebSocket)</code> called to override the internal WebSocket handler.
           *
           * @memberof qz.api
           */
          setWebSocketType: function(o) {
            n.tools.ws = o;
          }
        },
        /**
         * Version of this JavaScript library
         *
         * @constant {string}
         *
         * @memberof qz
         */
        version: n.VERSION
      };
      return a;
    })();
    (function() {
      e.exports = r;
    })();
  })(kr)), kr.exports;
}
var sc = oc();
const Le = /* @__PURE__ */ al(sc);
var Dt = {}, xr, ps;
function ic() {
  return ps || (ps = 1, xr = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), xr;
}
var _r = {}, yt = {}, gs;
function Ot() {
  if (gs) return yt;
  gs = 1;
  let e;
  const t = [
    0,
    // Not used
    26,
    44,
    70,
    100,
    134,
    172,
    196,
    242,
    292,
    346,
    404,
    466,
    532,
    581,
    655,
    733,
    815,
    901,
    991,
    1085,
    1156,
    1258,
    1364,
    1474,
    1588,
    1706,
    1828,
    1921,
    2051,
    2185,
    2323,
    2465,
    2611,
    2761,
    2876,
    3034,
    3196,
    3362,
    3532,
    3706
  ];
  return yt.getSymbolSize = function(n) {
    if (!n) throw new Error('"version" cannot be null or undefined');
    if (n < 1 || n > 40) throw new Error('"version" should be in range from 1 to 40');
    return n * 4 + 17;
  }, yt.getSymbolTotalCodewords = function(n) {
    return t[n];
  }, yt.getBCHDigit = function(r) {
    let n = 0;
    for (; r !== 0; )
      n++, r >>>= 1;
    return n;
  }, yt.setToSJISFunction = function(n) {
    if (typeof n != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    e = n;
  }, yt.isKanjiModeEnabled = function() {
    return typeof e < "u";
  }, yt.toSJIS = function(n) {
    return e(n);
  }, yt;
}
var Sr = {}, ms;
function Co() {
  return ms || (ms = 1, (function(e) {
    e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 };
    function t(r) {
      if (typeof r != "string")
        throw new Error("Param is not a string");
      switch (r.toLowerCase()) {
        case "l":
        case "low":
          return e.L;
        case "m":
        case "medium":
          return e.M;
        case "q":
        case "quartile":
          return e.Q;
        case "h":
        case "high":
          return e.H;
        default:
          throw new Error("Unknown EC Level: " + r);
      }
    }
    e.isValid = function(n) {
      return n && typeof n.bit < "u" && n.bit >= 0 && n.bit < 4;
    }, e.from = function(n, s) {
      if (e.isValid(n))
        return n;
      try {
        return t(n);
      } catch {
        return s;
      }
    };
  })(Sr)), Sr;
}
var Cr, bs;
function lc() {
  if (bs) return Cr;
  bs = 1;
  function e() {
    this.buffer = [], this.length = 0;
  }
  return e.prototype = {
    get: function(t) {
      const r = Math.floor(t / 8);
      return (this.buffer[r] >>> 7 - t % 8 & 1) === 1;
    },
    put: function(t, r) {
      for (let n = 0; n < r; n++)
        this.putBit((t >>> r - n - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(t) {
      const r = Math.floor(this.length / 8);
      this.buffer.length <= r && this.buffer.push(0), t && (this.buffer[r] |= 128 >>> this.length % 8), this.length++;
    }
  }, Cr = e, Cr;
}
var Ar, ys;
function ac() {
  if (ys) return Ar;
  ys = 1;
  function e(t) {
    if (!t || t < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = t, this.data = new Uint8Array(t * t), this.reservedBit = new Uint8Array(t * t);
  }
  return e.prototype.set = function(t, r, n, s) {
    const a = t * this.size + r;
    this.data[a] = n, s && (this.reservedBit[a] = !0);
  }, e.prototype.get = function(t, r) {
    return this.data[t * this.size + r];
  }, e.prototype.xor = function(t, r, n) {
    this.data[t * this.size + r] ^= n;
  }, e.prototype.isReserved = function(t, r) {
    return this.reservedBit[t * this.size + r];
  }, Ar = e, Ar;
}
var Er = {}, ws;
function uc() {
  return ws || (ws = 1, (function(e) {
    const t = Ot().getSymbolSize;
    e.getRowColCoords = function(n) {
      if (n === 1) return [];
      const s = Math.floor(n / 7) + 2, a = t(n), o = a === 145 ? 26 : Math.ceil((a - 13) / (2 * s - 2)) * 2, i = [a - 7];
      for (let l = 1; l < s - 1; l++)
        i[l] = i[l - 1] - o;
      return i.push(6), i.reverse();
    }, e.getPositions = function(n) {
      const s = [], a = e.getRowColCoords(n), o = a.length;
      for (let i = 0; i < o; i++)
        for (let l = 0; l < o; l++)
          i === 0 && l === 0 || // top-left
          i === 0 && l === o - 1 || // bottom-left
          i === o - 1 && l === 0 || s.push([a[i], a[l]]);
      return s;
    };
  })(Er)), Er;
}
var Pr = {}, vs;
function cc() {
  if (vs) return Pr;
  vs = 1;
  const e = Ot().getSymbolSize, t = 7;
  return Pr.getPositions = function(n) {
    const s = e(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [s - t, 0],
      // bottom-left
      [0, s - t]
    ];
  }, Pr;
}
var Tr = {}, ks;
function fc() {
  return ks || (ks = 1, (function(e) {
    e.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    const t = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    e.isValid = function(s) {
      return s != null && s !== "" && !isNaN(s) && s >= 0 && s <= 7;
    }, e.from = function(s) {
      return e.isValid(s) ? parseInt(s, 10) : void 0;
    }, e.getPenaltyN1 = function(s) {
      const a = s.size;
      let o = 0, i = 0, l = 0, u = null, c = null;
      for (let f = 0; f < a; f++) {
        i = l = 0, u = c = null;
        for (let p = 0; p < a; p++) {
          let h = s.get(f, p);
          h === u ? i++ : (i >= 5 && (o += t.N1 + (i - 5)), u = h, i = 1), h = s.get(p, f), h === c ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), c = h, l = 1);
        }
        i >= 5 && (o += t.N1 + (i - 5)), l >= 5 && (o += t.N1 + (l - 5));
      }
      return o;
    }, e.getPenaltyN2 = function(s) {
      const a = s.size;
      let o = 0;
      for (let i = 0; i < a - 1; i++)
        for (let l = 0; l < a - 1; l++) {
          const u = s.get(i, l) + s.get(i, l + 1) + s.get(i + 1, l) + s.get(i + 1, l + 1);
          (u === 4 || u === 0) && o++;
        }
      return o * t.N2;
    }, e.getPenaltyN3 = function(s) {
      const a = s.size;
      let o = 0, i = 0, l = 0;
      for (let u = 0; u < a; u++) {
        i = l = 0;
        for (let c = 0; c < a; c++)
          i = i << 1 & 2047 | s.get(u, c), c >= 10 && (i === 1488 || i === 93) && o++, l = l << 1 & 2047 | s.get(c, u), c >= 10 && (l === 1488 || l === 93) && o++;
      }
      return o * t.N3;
    }, e.getPenaltyN4 = function(s) {
      let a = 0;
      const o = s.data.length;
      for (let l = 0; l < o; l++) a += s.data[l];
      return Math.abs(Math.ceil(a * 100 / o / 5) - 10) * t.N4;
    };
    function r(n, s, a) {
      switch (n) {
        case e.Patterns.PATTERN000:
          return (s + a) % 2 === 0;
        case e.Patterns.PATTERN001:
          return s % 2 === 0;
        case e.Patterns.PATTERN010:
          return a % 3 === 0;
        case e.Patterns.PATTERN011:
          return (s + a) % 3 === 0;
        case e.Patterns.PATTERN100:
          return (Math.floor(s / 2) + Math.floor(a / 3)) % 2 === 0;
        case e.Patterns.PATTERN101:
          return s * a % 2 + s * a % 3 === 0;
        case e.Patterns.PATTERN110:
          return (s * a % 2 + s * a % 3) % 2 === 0;
        case e.Patterns.PATTERN111:
          return (s * a % 3 + (s + a) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    e.applyMask = function(s, a) {
      const o = a.size;
      for (let i = 0; i < o; i++)
        for (let l = 0; l < o; l++)
          a.isReserved(l, i) || a.xor(l, i, r(s, l, i));
    }, e.getBestMask = function(s, a) {
      const o = Object.keys(e.Patterns).length;
      let i = 0, l = 1 / 0;
      for (let u = 0; u < o; u++) {
        a(u), e.applyMask(u, s);
        const c = e.getPenaltyN1(s) + e.getPenaltyN2(s) + e.getPenaltyN3(s) + e.getPenaltyN4(s);
        e.applyMask(u, s), c < l && (l = c, i = u);
      }
      return i;
    };
  })(Tr)), Tr;
}
var Tn = {}, xs;
function ul() {
  if (xs) return Tn;
  xs = 1;
  const e = Co(), t = [
    // L  M  Q  H
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    1,
    2,
    2,
    4,
    1,
    2,
    4,
    4,
    2,
    4,
    4,
    4,
    2,
    4,
    6,
    5,
    2,
    4,
    6,
    6,
    2,
    5,
    8,
    8,
    4,
    5,
    8,
    8,
    4,
    5,
    8,
    11,
    4,
    8,
    10,
    11,
    4,
    9,
    12,
    16,
    4,
    9,
    16,
    16,
    6,
    10,
    12,
    18,
    6,
    10,
    17,
    16,
    6,
    11,
    16,
    19,
    6,
    13,
    18,
    21,
    7,
    14,
    21,
    25,
    8,
    16,
    20,
    25,
    8,
    17,
    23,
    25,
    9,
    17,
    23,
    34,
    9,
    18,
    25,
    30,
    10,
    20,
    27,
    32,
    12,
    21,
    29,
    35,
    12,
    23,
    34,
    37,
    12,
    25,
    34,
    40,
    13,
    26,
    35,
    42,
    14,
    28,
    38,
    45,
    15,
    29,
    40,
    48,
    16,
    31,
    43,
    51,
    17,
    33,
    45,
    54,
    18,
    35,
    48,
    57,
    19,
    37,
    51,
    60,
    19,
    38,
    53,
    63,
    20,
    40,
    56,
    66,
    21,
    43,
    59,
    70,
    22,
    45,
    62,
    74,
    24,
    47,
    65,
    77,
    25,
    49,
    68,
    81
  ], r = [
    // L  M  Q  H
    7,
    10,
    13,
    17,
    10,
    16,
    22,
    28,
    15,
    26,
    36,
    44,
    20,
    36,
    52,
    64,
    26,
    48,
    72,
    88,
    36,
    64,
    96,
    112,
    40,
    72,
    108,
    130,
    48,
    88,
    132,
    156,
    60,
    110,
    160,
    192,
    72,
    130,
    192,
    224,
    80,
    150,
    224,
    264,
    96,
    176,
    260,
    308,
    104,
    198,
    288,
    352,
    120,
    216,
    320,
    384,
    132,
    240,
    360,
    432,
    144,
    280,
    408,
    480,
    168,
    308,
    448,
    532,
    180,
    338,
    504,
    588,
    196,
    364,
    546,
    650,
    224,
    416,
    600,
    700,
    224,
    442,
    644,
    750,
    252,
    476,
    690,
    816,
    270,
    504,
    750,
    900,
    300,
    560,
    810,
    960,
    312,
    588,
    870,
    1050,
    336,
    644,
    952,
    1110,
    360,
    700,
    1020,
    1200,
    390,
    728,
    1050,
    1260,
    420,
    784,
    1140,
    1350,
    450,
    812,
    1200,
    1440,
    480,
    868,
    1290,
    1530,
    510,
    924,
    1350,
    1620,
    540,
    980,
    1440,
    1710,
    570,
    1036,
    1530,
    1800,
    570,
    1064,
    1590,
    1890,
    600,
    1120,
    1680,
    1980,
    630,
    1204,
    1770,
    2100,
    660,
    1260,
    1860,
    2220,
    720,
    1316,
    1950,
    2310,
    750,
    1372,
    2040,
    2430
  ];
  return Tn.getBlocksCount = function(s, a) {
    switch (a) {
      case e.L:
        return t[(s - 1) * 4 + 0];
      case e.M:
        return t[(s - 1) * 4 + 1];
      case e.Q:
        return t[(s - 1) * 4 + 2];
      case e.H:
        return t[(s - 1) * 4 + 3];
      default:
        return;
    }
  }, Tn.getTotalCodewordsCount = function(s, a) {
    switch (a) {
      case e.L:
        return r[(s - 1) * 4 + 0];
      case e.M:
        return r[(s - 1) * 4 + 1];
      case e.Q:
        return r[(s - 1) * 4 + 2];
      case e.H:
        return r[(s - 1) * 4 + 3];
      default:
        return;
    }
  }, Tn;
}
var Mr = {}, Qt = {}, _s;
function dc() {
  if (_s) return Qt;
  _s = 1;
  const e = new Uint8Array(512), t = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let s = 0; s < 255; s++)
      e[s] = n, t[n] = s, n <<= 1, n & 256 && (n ^= 285);
    for (let s = 255; s < 512; s++)
      e[s] = e[s - 255];
  })(), Qt.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return t[n];
  }, Qt.exp = function(n) {
    return e[n];
  }, Qt.mul = function(n, s) {
    return n === 0 || s === 0 ? 0 : e[t[n] + t[s]];
  }, Qt;
}
var Ss;
function hc() {
  return Ss || (Ss = 1, (function(e) {
    const t = dc();
    e.mul = function(n, s) {
      const a = new Uint8Array(n.length + s.length - 1);
      for (let o = 0; o < n.length; o++)
        for (let i = 0; i < s.length; i++)
          a[o + i] ^= t.mul(n[o], s[i]);
      return a;
    }, e.mod = function(n, s) {
      let a = new Uint8Array(n);
      for (; a.length - s.length >= 0; ) {
        const o = a[0];
        for (let l = 0; l < s.length; l++)
          a[l] ^= t.mul(s[l], o);
        let i = 0;
        for (; i < a.length && a[i] === 0; ) i++;
        a = a.slice(i);
      }
      return a;
    }, e.generateECPolynomial = function(n) {
      let s = new Uint8Array([1]);
      for (let a = 0; a < n; a++)
        s = e.mul(s, new Uint8Array([1, t.exp(a)]));
      return s;
    };
  })(Mr)), Mr;
}
var Lr, Cs;
function pc() {
  if (Cs) return Lr;
  Cs = 1;
  const e = hc();
  function t(r) {
    this.genPoly = void 0, this.degree = r, this.degree && this.initialize(this.degree);
  }
  return t.prototype.initialize = function(n) {
    this.degree = n, this.genPoly = e.generateECPolynomial(this.degree);
  }, t.prototype.encode = function(n) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const s = new Uint8Array(n.length + this.degree);
    s.set(n);
    const a = e.mod(s, this.genPoly), o = this.degree - a.length;
    if (o > 0) {
      const i = new Uint8Array(this.degree);
      return i.set(a, o), i;
    }
    return a;
  }, Lr = t, Lr;
}
var $r = {}, Rr = {}, Ir = {}, As;
function cl() {
  return As || (As = 1, Ir.isValid = function(t) {
    return !isNaN(t) && t >= 1 && t <= 40;
  }), Ir;
}
var Ye = {}, Es;
function fl() {
  if (Es) return Ye;
  Es = 1;
  const e = "[0-9]+", t = "[A-Z $%*+\\-./:]+";
  let r = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  r = r.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + r + `)(?:.|[\r
]))+`;
  Ye.KANJI = new RegExp(r, "g"), Ye.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), Ye.BYTE = new RegExp(n, "g"), Ye.NUMERIC = new RegExp(e, "g"), Ye.ALPHANUMERIC = new RegExp(t, "g");
  const s = new RegExp("^" + r + "$"), a = new RegExp("^" + e + "$"), o = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return Ye.testKanji = function(l) {
    return s.test(l);
  }, Ye.testNumeric = function(l) {
    return a.test(l);
  }, Ye.testAlphanumeric = function(l) {
    return o.test(l);
  }, Ye;
}
var Ps;
function Ft() {
  return Ps || (Ps = 1, (function(e) {
    const t = cl(), r = fl();
    e.NUMERIC = {
      id: "Numeric",
      bit: 1,
      ccBits: [10, 12, 14]
    }, e.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 2,
      ccBits: [9, 11, 13]
    }, e.BYTE = {
      id: "Byte",
      bit: 4,
      ccBits: [8, 16, 16]
    }, e.KANJI = {
      id: "Kanji",
      bit: 8,
      ccBits: [8, 10, 12]
    }, e.MIXED = {
      bit: -1
    }, e.getCharCountIndicator = function(a, o) {
      if (!a.ccBits) throw new Error("Invalid mode: " + a);
      if (!t.isValid(o))
        throw new Error("Invalid version: " + o);
      return o >= 1 && o < 10 ? a.ccBits[0] : o < 27 ? a.ccBits[1] : a.ccBits[2];
    }, e.getBestModeForData = function(a) {
      return r.testNumeric(a) ? e.NUMERIC : r.testAlphanumeric(a) ? e.ALPHANUMERIC : r.testKanji(a) ? e.KANJI : e.BYTE;
    }, e.toString = function(a) {
      if (a && a.id) return a.id;
      throw new Error("Invalid mode");
    }, e.isValid = function(a) {
      return a && a.bit && a.ccBits;
    };
    function n(s) {
      if (typeof s != "string")
        throw new Error("Param is not a string");
      switch (s.toLowerCase()) {
        case "numeric":
          return e.NUMERIC;
        case "alphanumeric":
          return e.ALPHANUMERIC;
        case "kanji":
          return e.KANJI;
        case "byte":
          return e.BYTE;
        default:
          throw new Error("Unknown mode: " + s);
      }
    }
    e.from = function(a, o) {
      if (e.isValid(a))
        return a;
      try {
        return n(a);
      } catch {
        return o;
      }
    };
  })(Rr)), Rr;
}
var Ts;
function gc() {
  return Ts || (Ts = 1, (function(e) {
    const t = Ot(), r = ul(), n = Co(), s = Ft(), a = cl(), o = 7973, i = t.getBCHDigit(o);
    function l(p, h, m) {
      for (let w = 1; w <= 40; w++)
        if (h <= e.getCapacity(w, m, p))
          return w;
    }
    function u(p, h) {
      return s.getCharCountIndicator(p, h) + 4;
    }
    function c(p, h) {
      let m = 0;
      return p.forEach(function(w) {
        const $ = u(w.mode, h);
        m += $ + w.getBitsLength();
      }), m;
    }
    function f(p, h) {
      for (let m = 1; m <= 40; m++)
        if (c(p, m) <= e.getCapacity(m, h, s.MIXED))
          return m;
    }
    e.from = function(h, m) {
      return a.isValid(h) ? parseInt(h, 10) : m;
    }, e.getCapacity = function(h, m, w) {
      if (!a.isValid(h))
        throw new Error("Invalid QR Code version");
      typeof w > "u" && (w = s.BYTE);
      const $ = t.getSymbolTotalCodewords(h), A = r.getTotalCodewordsCount(h, m), v = ($ - A) * 8;
      if (w === s.MIXED) return v;
      const k = v - u(w, h);
      switch (w) {
        case s.NUMERIC:
          return Math.floor(k / 10 * 3);
        case s.ALPHANUMERIC:
          return Math.floor(k / 11 * 2);
        case s.KANJI:
          return Math.floor(k / 13);
        case s.BYTE:
        default:
          return Math.floor(k / 8);
      }
    }, e.getBestVersionForData = function(h, m) {
      let w;
      const $ = n.from(m, n.M);
      if (Array.isArray(h)) {
        if (h.length > 1)
          return f(h, $);
        if (h.length === 0)
          return 1;
        w = h[0];
      } else
        w = h;
      return l(w.mode, w.getLength(), $);
    }, e.getEncodedBits = function(h) {
      if (!a.isValid(h) || h < 7)
        throw new Error("Invalid QR Code version");
      let m = h << 12;
      for (; t.getBCHDigit(m) - i >= 0; )
        m ^= o << t.getBCHDigit(m) - i;
      return h << 12 | m;
    };
  })($r)), $r;
}
var Nr = {}, Ms;
function mc() {
  if (Ms) return Nr;
  Ms = 1;
  const e = Ot(), t = 1335, r = 21522, n = e.getBCHDigit(t);
  return Nr.getEncodedBits = function(a, o) {
    const i = a.bit << 3 | o;
    let l = i << 10;
    for (; e.getBCHDigit(l) - n >= 0; )
      l ^= t << e.getBCHDigit(l) - n;
    return (i << 10 | l) ^ r;
  }, Nr;
}
var Or = {}, Fr, Ls;
function bc() {
  if (Ls) return Fr;
  Ls = 1;
  const e = Ft();
  function t(r) {
    this.mode = e.NUMERIC, this.data = r.toString();
  }
  return t.getBitsLength = function(n) {
    return 10 * Math.floor(n / 3) + (n % 3 ? n % 3 * 3 + 1 : 0);
  }, t.prototype.getLength = function() {
    return this.data.length;
  }, t.prototype.getBitsLength = function() {
    return t.getBitsLength(this.data.length);
  }, t.prototype.write = function(n) {
    let s, a, o;
    for (s = 0; s + 3 <= this.data.length; s += 3)
      a = this.data.substr(s, 3), o = parseInt(a, 10), n.put(o, 10);
    const i = this.data.length - s;
    i > 0 && (a = this.data.substr(s), o = parseInt(a, 10), n.put(o, i * 3 + 1));
  }, Fr = t, Fr;
}
var Br, $s;
function yc() {
  if ($s) return Br;
  $s = 1;
  const e = Ft(), t = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":"
  ];
  function r(n) {
    this.mode = e.ALPHANUMERIC, this.data = n;
  }
  return r.getBitsLength = function(s) {
    return 11 * Math.floor(s / 2) + 6 * (s % 2);
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(s) {
    let a;
    for (a = 0; a + 2 <= this.data.length; a += 2) {
      let o = t.indexOf(this.data[a]) * 45;
      o += t.indexOf(this.data[a + 1]), s.put(o, 11);
    }
    this.data.length % 2 && s.put(t.indexOf(this.data[a]), 6);
  }, Br = r, Br;
}
var qr, Rs;
function wc() {
  if (Rs) return qr;
  Rs = 1;
  const e = Ft();
  function t(r) {
    this.mode = e.BYTE, typeof r == "string" ? this.data = new TextEncoder().encode(r) : this.data = new Uint8Array(r);
  }
  return t.getBitsLength = function(n) {
    return n * 8;
  }, t.prototype.getLength = function() {
    return this.data.length;
  }, t.prototype.getBitsLength = function() {
    return t.getBitsLength(this.data.length);
  }, t.prototype.write = function(r) {
    for (let n = 0, s = this.data.length; n < s; n++)
      r.put(this.data[n], 8);
  }, qr = t, qr;
}
var Dr, Is;
function vc() {
  if (Is) return Dr;
  Is = 1;
  const e = Ft(), t = Ot();
  function r(n) {
    this.mode = e.KANJI, this.data = n;
  }
  return r.getBitsLength = function(s) {
    return s * 13;
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(n) {
    let s;
    for (s = 0; s < this.data.length; s++) {
      let a = t.toSJIS(this.data[s]);
      if (a >= 33088 && a <= 40956)
        a -= 33088;
      else if (a >= 57408 && a <= 60351)
        a -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[s] + `
Make sure your charset is UTF-8`
        );
      a = (a >>> 8 & 255) * 192 + (a & 255), n.put(a, 13);
    }
  }, Dr = r, Dr;
}
var Ur = { exports: {} }, Ns;
function kc() {
  return Ns || (Ns = 1, (function(e) {
    var t = {
      single_source_shortest_paths: function(r, n, s) {
        var a = {}, o = {};
        o[n] = 0;
        var i = t.PriorityQueue.make();
        i.push(n, 0);
        for (var l, u, c, f, p, h, m, w, $; !i.empty(); ) {
          l = i.pop(), u = l.value, f = l.cost, p = r[u] || {};
          for (c in p)
            p.hasOwnProperty(c) && (h = p[c], m = f + h, w = o[c], $ = typeof o[c] > "u", ($ || w > m) && (o[c] = m, i.push(c, m), a[c] = u));
        }
        if (typeof s < "u" && typeof o[s] > "u") {
          var A = ["Could not find a path from ", n, " to ", s, "."].join("");
          throw new Error(A);
        }
        return a;
      },
      extract_shortest_path_from_predecessor_list: function(r, n) {
        for (var s = [], a = n; a; )
          s.push(a), r[a], a = r[a];
        return s.reverse(), s;
      },
      find_path: function(r, n, s) {
        var a = t.single_source_shortest_paths(r, n, s);
        return t.extract_shortest_path_from_predecessor_list(
          a,
          s
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(r) {
          var n = t.PriorityQueue, s = {}, a;
          r = r || {};
          for (a in n)
            n.hasOwnProperty(a) && (s[a] = n[a]);
          return s.queue = [], s.sorter = r.sorter || n.default_sorter, s;
        },
        default_sorter: function(r, n) {
          return r.cost - n.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(r, n) {
          var s = { value: r, cost: n };
          this.queue.push(s), this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    e.exports = t;
  })(Ur)), Ur.exports;
}
var Os;
function xc() {
  return Os || (Os = 1, (function(e) {
    const t = Ft(), r = bc(), n = yc(), s = wc(), a = vc(), o = fl(), i = Ot(), l = kc();
    function u(A) {
      return unescape(encodeURIComponent(A)).length;
    }
    function c(A, v, k) {
      const x = [];
      let B;
      for (; (B = A.exec(k)) !== null; )
        x.push({
          data: B[0],
          index: B.index,
          mode: v,
          length: B[0].length
        });
      return x;
    }
    function f(A) {
      const v = c(o.NUMERIC, t.NUMERIC, A), k = c(o.ALPHANUMERIC, t.ALPHANUMERIC, A);
      let x, B;
      return i.isKanjiModeEnabled() ? (x = c(o.BYTE, t.BYTE, A), B = c(o.KANJI, t.KANJI, A)) : (x = c(o.BYTE_KANJI, t.BYTE, A), B = []), v.concat(k, x, B).sort(function(b, y) {
        return b.index - y.index;
      }).map(function(b) {
        return {
          data: b.data,
          mode: b.mode,
          length: b.length
        };
      });
    }
    function p(A, v) {
      switch (v) {
        case t.NUMERIC:
          return r.getBitsLength(A);
        case t.ALPHANUMERIC:
          return n.getBitsLength(A);
        case t.KANJI:
          return a.getBitsLength(A);
        case t.BYTE:
          return s.getBitsLength(A);
      }
    }
    function h(A) {
      return A.reduce(function(v, k) {
        const x = v.length - 1 >= 0 ? v[v.length - 1] : null;
        return x && x.mode === k.mode ? (v[v.length - 1].data += k.data, v) : (v.push(k), v);
      }, []);
    }
    function m(A) {
      const v = [];
      for (let k = 0; k < A.length; k++) {
        const x = A[k];
        switch (x.mode) {
          case t.NUMERIC:
            v.push([
              x,
              { data: x.data, mode: t.ALPHANUMERIC, length: x.length },
              { data: x.data, mode: t.BYTE, length: x.length }
            ]);
            break;
          case t.ALPHANUMERIC:
            v.push([
              x,
              { data: x.data, mode: t.BYTE, length: x.length }
            ]);
            break;
          case t.KANJI:
            v.push([
              x,
              { data: x.data, mode: t.BYTE, length: u(x.data) }
            ]);
            break;
          case t.BYTE:
            v.push([
              { data: x.data, mode: t.BYTE, length: u(x.data) }
            ]);
        }
      }
      return v;
    }
    function w(A, v) {
      const k = {}, x = { start: {} };
      let B = ["start"];
      for (let S = 0; S < A.length; S++) {
        const b = A[S], y = [];
        for (let L = 0; L < b.length; L++) {
          const U = b[L], q = "" + S + L;
          y.push(q), k[q] = { node: U, lastCount: 0 }, x[q] = {};
          for (let j = 0; j < B.length; j++) {
            const H = B[j];
            k[H] && k[H].node.mode === U.mode ? (x[H][q] = p(k[H].lastCount + U.length, U.mode) - p(k[H].lastCount, U.mode), k[H].lastCount += U.length) : (k[H] && (k[H].lastCount = U.length), x[H][q] = p(U.length, U.mode) + 4 + t.getCharCountIndicator(U.mode, v));
          }
        }
        B = y;
      }
      for (let S = 0; S < B.length; S++)
        x[B[S]].end = 0;
      return { map: x, table: k };
    }
    function $(A, v) {
      let k;
      const x = t.getBestModeForData(A);
      if (k = t.from(v, x), k !== t.BYTE && k.bit < x.bit)
        throw new Error('"' + A + '" cannot be encoded with mode ' + t.toString(k) + `.
 Suggested mode is: ` + t.toString(x));
      switch (k === t.KANJI && !i.isKanjiModeEnabled() && (k = t.BYTE), k) {
        case t.NUMERIC:
          return new r(A);
        case t.ALPHANUMERIC:
          return new n(A);
        case t.KANJI:
          return new a(A);
        case t.BYTE:
          return new s(A);
      }
    }
    e.fromArray = function(v) {
      return v.reduce(function(k, x) {
        return typeof x == "string" ? k.push($(x, null)) : x.data && k.push($(x.data, x.mode)), k;
      }, []);
    }, e.fromString = function(v, k) {
      const x = f(v, i.isKanjiModeEnabled()), B = m(x), S = w(B, k), b = l.find_path(S.map, "start", "end"), y = [];
      for (let L = 1; L < b.length - 1; L++)
        y.push(S.table[b[L]].node);
      return e.fromArray(h(y));
    }, e.rawSplit = function(v) {
      return e.fromArray(
        f(v, i.isKanjiModeEnabled())
      );
    };
  })(Or)), Or;
}
var Fs;
function _c() {
  if (Fs) return _r;
  Fs = 1;
  const e = Ot(), t = Co(), r = lc(), n = ac(), s = uc(), a = cc(), o = fc(), i = ul(), l = pc(), u = gc(), c = mc(), f = Ft(), p = xc();
  function h(S, b) {
    const y = S.size, L = a.getPositions(b);
    for (let U = 0; U < L.length; U++) {
      const q = L[U][0], j = L[U][1];
      for (let H = -1; H <= 7; H++)
        if (!(q + H <= -1 || y <= q + H))
          for (let z = -1; z <= 7; z++)
            j + z <= -1 || y <= j + z || (H >= 0 && H <= 6 && (z === 0 || z === 6) || z >= 0 && z <= 6 && (H === 0 || H === 6) || H >= 2 && H <= 4 && z >= 2 && z <= 4 ? S.set(q + H, j + z, !0, !0) : S.set(q + H, j + z, !1, !0));
    }
  }
  function m(S) {
    const b = S.size;
    for (let y = 8; y < b - 8; y++) {
      const L = y % 2 === 0;
      S.set(y, 6, L, !0), S.set(6, y, L, !0);
    }
  }
  function w(S, b) {
    const y = s.getPositions(b);
    for (let L = 0; L < y.length; L++) {
      const U = y[L][0], q = y[L][1];
      for (let j = -2; j <= 2; j++)
        for (let H = -2; H <= 2; H++)
          j === -2 || j === 2 || H === -2 || H === 2 || j === 0 && H === 0 ? S.set(U + j, q + H, !0, !0) : S.set(U + j, q + H, !1, !0);
    }
  }
  function $(S, b) {
    const y = S.size, L = u.getEncodedBits(b);
    let U, q, j;
    for (let H = 0; H < 18; H++)
      U = Math.floor(H / 3), q = H % 3 + y - 8 - 3, j = (L >> H & 1) === 1, S.set(U, q, j, !0), S.set(q, U, j, !0);
  }
  function A(S, b, y) {
    const L = S.size, U = c.getEncodedBits(b, y);
    let q, j;
    for (q = 0; q < 15; q++)
      j = (U >> q & 1) === 1, q < 6 ? S.set(q, 8, j, !0) : q < 8 ? S.set(q + 1, 8, j, !0) : S.set(L - 15 + q, 8, j, !0), q < 8 ? S.set(8, L - q - 1, j, !0) : q < 9 ? S.set(8, 15 - q - 1 + 1, j, !0) : S.set(8, 15 - q - 1, j, !0);
    S.set(L - 8, 8, 1, !0);
  }
  function v(S, b) {
    const y = S.size;
    let L = -1, U = y - 1, q = 7, j = 0;
    for (let H = y - 1; H > 0; H -= 2)
      for (H === 6 && H--; ; ) {
        for (let z = 0; z < 2; z++)
          if (!S.isReserved(U, H - z)) {
            let R = !1;
            j < b.length && (R = (b[j] >>> q & 1) === 1), S.set(U, H - z, R), q--, q === -1 && (j++, q = 7);
          }
        if (U += L, U < 0 || y <= U) {
          U -= L, L = -L;
          break;
        }
      }
  }
  function k(S, b, y) {
    const L = new r();
    y.forEach(function(z) {
      L.put(z.mode.bit, 4), L.put(z.getLength(), f.getCharCountIndicator(z.mode, S)), z.write(L);
    });
    const U = e.getSymbolTotalCodewords(S), q = i.getTotalCodewordsCount(S, b), j = (U - q) * 8;
    for (L.getLengthInBits() + 4 <= j && L.put(0, 4); L.getLengthInBits() % 8 !== 0; )
      L.putBit(0);
    const H = (j - L.getLengthInBits()) / 8;
    for (let z = 0; z < H; z++)
      L.put(z % 2 ? 17 : 236, 8);
    return x(L, S, b);
  }
  function x(S, b, y) {
    const L = e.getSymbolTotalCodewords(b), U = i.getTotalCodewordsCount(b, y), q = L - U, j = i.getBlocksCount(b, y), H = L % j, z = j - H, R = Math.floor(L / j), D = Math.floor(q / j), ne = D + 1, re = R - D, ut = new l(re);
    let mt = 0;
    const Ne = new Array(j), Ee = new Array(j);
    let Bt = 0;
    const kn = new Uint8Array(S.buffer);
    for (let Fe = 0; Fe < j; Fe++) {
      const xn = Fe < z ? D : ne;
      Ne[Fe] = kn.slice(mt, mt + xn), Ee[Fe] = ut.encode(Ne[Fe]), mt += xn, Bt = Math.max(Bt, xn);
    }
    const Vt = new Uint8Array(L);
    let bt = 0, Pe, Oe;
    for (Pe = 0; Pe < Bt; Pe++)
      for (Oe = 0; Oe < j; Oe++)
        Pe < Ne[Oe].length && (Vt[bt++] = Ne[Oe][Pe]);
    for (Pe = 0; Pe < re; Pe++)
      for (Oe = 0; Oe < j; Oe++)
        Vt[bt++] = Ee[Oe][Pe];
    return Vt;
  }
  function B(S, b, y, L) {
    let U;
    if (Array.isArray(S))
      U = p.fromArray(S);
    else if (typeof S == "string") {
      let R = b;
      if (!R) {
        const D = p.rawSplit(S);
        R = u.getBestVersionForData(D, y);
      }
      U = p.fromString(S, R || 40);
    } else
      throw new Error("Invalid data");
    const q = u.getBestVersionForData(U, y);
    if (!q)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!b)
      b = q;
    else if (b < q)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + q + `.
`
      );
    const j = k(b, y, U), H = e.getSymbolSize(b), z = new n(H);
    return h(z, b), m(z), w(z, b), A(z, y, 0), b >= 7 && $(z, b), v(z, j), isNaN(L) && (L = o.getBestMask(
      z,
      A.bind(null, z, y)
    )), o.applyMask(L, z), A(z, y, L), {
      modules: z,
      version: b,
      errorCorrectionLevel: y,
      maskPattern: L,
      segments: U
    };
  }
  return _r.create = function(b, y) {
    if (typeof b > "u" || b === "")
      throw new Error("No input text");
    let L = t.M, U, q;
    return typeof y < "u" && (L = t.from(y.errorCorrectionLevel, t.M), U = u.from(y.version), q = o.from(y.maskPattern), y.toSJISFunc && e.setToSJISFunction(y.toSJISFunc)), B(b, U, L, q);
  }, _r;
}
var zr = {}, Hr = {}, Bs;
function dl() {
  return Bs || (Bs = 1, (function(e) {
    function t(r) {
      if (typeof r == "number" && (r = r.toString()), typeof r != "string")
        throw new Error("Color should be defined as hex string");
      let n = r.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8)
        throw new Error("Invalid hex color: " + r);
      (n.length === 3 || n.length === 4) && (n = Array.prototype.concat.apply([], n.map(function(a) {
        return [a, a];
      }))), n.length === 6 && n.push("F", "F");
      const s = parseInt(n.join(""), 16);
      return {
        r: s >> 24 & 255,
        g: s >> 16 & 255,
        b: s >> 8 & 255,
        a: s & 255,
        hex: "#" + n.slice(0, 6).join("")
      };
    }
    e.getOptions = function(n) {
      n || (n = {}), n.color || (n.color = {});
      const s = typeof n.margin > "u" || n.margin === null || n.margin < 0 ? 4 : n.margin, a = n.width && n.width >= 21 ? n.width : void 0, o = n.scale || 4;
      return {
        width: a,
        scale: a ? 4 : o,
        margin: s,
        color: {
          dark: t(n.color.dark || "#000000ff"),
          light: t(n.color.light || "#ffffffff")
        },
        type: n.type,
        rendererOpts: n.rendererOpts || {}
      };
    }, e.getScale = function(n, s) {
      return s.width && s.width >= n + s.margin * 2 ? s.width / (n + s.margin * 2) : s.scale;
    }, e.getImageWidth = function(n, s) {
      const a = e.getScale(n, s);
      return Math.floor((n + s.margin * 2) * a);
    }, e.qrToImageData = function(n, s, a) {
      const o = s.modules.size, i = s.modules.data, l = e.getScale(o, a), u = Math.floor((o + a.margin * 2) * l), c = a.margin * l, f = [a.color.light, a.color.dark];
      for (let p = 0; p < u; p++)
        for (let h = 0; h < u; h++) {
          let m = (p * u + h) * 4, w = a.color.light;
          if (p >= c && h >= c && p < u - c && h < u - c) {
            const $ = Math.floor((p - c) / l), A = Math.floor((h - c) / l);
            w = f[i[$ * o + A] ? 1 : 0];
          }
          n[m++] = w.r, n[m++] = w.g, n[m++] = w.b, n[m] = w.a;
        }
    };
  })(Hr)), Hr;
}
var qs;
function Sc() {
  return qs || (qs = 1, (function(e) {
    const t = dl();
    function r(s, a, o) {
      s.clearRect(0, 0, a.width, a.height), a.style || (a.style = {}), a.height = o, a.width = o, a.style.height = o + "px", a.style.width = o + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    e.render = function(a, o, i) {
      let l = i, u = o;
      typeof l > "u" && (!o || !o.getContext) && (l = o, o = void 0), o || (u = n()), l = t.getOptions(l);
      const c = t.getImageWidth(a.modules.size, l), f = u.getContext("2d"), p = f.createImageData(c, c);
      return t.qrToImageData(p.data, a, l), r(f, u, c), f.putImageData(p, 0, 0), u;
    }, e.renderToDataURL = function(a, o, i) {
      let l = i;
      typeof l > "u" && (!o || !o.getContext) && (l = o, o = void 0), l || (l = {});
      const u = e.render(a, o, l), c = l.type || "image/png", f = l.rendererOpts || {};
      return u.toDataURL(c, f.quality);
    };
  })(zr)), zr;
}
var jr = {}, Ds;
function Cc() {
  if (Ds) return jr;
  Ds = 1;
  const e = dl();
  function t(s, a) {
    const o = s.a / 255, i = a + '="' + s.hex + '"';
    return o < 1 ? i + " " + a + '-opacity="' + o.toFixed(2).slice(1) + '"' : i;
  }
  function r(s, a, o) {
    let i = s + a;
    return typeof o < "u" && (i += " " + o), i;
  }
  function n(s, a, o) {
    let i = "", l = 0, u = !1, c = 0;
    for (let f = 0; f < s.length; f++) {
      const p = Math.floor(f % a), h = Math.floor(f / a);
      !p && !u && (u = !0), s[f] ? (c++, f > 0 && p > 0 && s[f - 1] || (i += u ? r("M", p + o, 0.5 + h + o) : r("m", l, 0), l = 0, u = !1), p + 1 < a && s[f + 1] || (i += r("h", c), c = 0)) : l++;
    }
    return i;
  }
  return jr.render = function(a, o, i) {
    const l = e.getOptions(o), u = a.modules.size, c = a.modules.data, f = u + l.margin * 2, p = l.color.light.a ? "<path " + t(l.color.light, "fill") + ' d="M0 0h' + f + "v" + f + 'H0z"/>' : "", h = "<path " + t(l.color.dark, "stroke") + ' d="' + n(c, u, l.margin) + '"/>', m = 'viewBox="0 0 ' + f + " " + f + '"', $ = '<svg xmlns="http://www.w3.org/2000/svg" ' + (l.width ? 'width="' + l.width + '" height="' + l.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + p + h + `</svg>
`;
    return typeof i == "function" && i(null, $), $;
  }, jr;
}
var Us;
function Ac() {
  if (Us) return Dt;
  Us = 1;
  const e = ic(), t = _c(), r = Sc(), n = Cc();
  function s(a, o, i, l, u) {
    const c = [].slice.call(arguments, 1), f = c.length, p = typeof c[f - 1] == "function";
    if (!p && !e())
      throw new Error("Callback required as last argument");
    if (p) {
      if (f < 2)
        throw new Error("Too few arguments provided");
      f === 2 ? (u = i, i = o, o = l = void 0) : f === 3 && (o.getContext && typeof u > "u" ? (u = l, l = void 0) : (u = l, l = i, i = o, o = void 0));
    } else {
      if (f < 1)
        throw new Error("Too few arguments provided");
      return f === 1 ? (i = o, o = l = void 0) : f === 2 && !o.getContext && (l = i, i = o, o = void 0), new Promise(function(h, m) {
        try {
          const w = t.create(i, l);
          h(a(w, o, l));
        } catch (w) {
          m(w);
        }
      });
    }
    try {
      const h = t.create(i, l);
      u(null, a(h, o, l));
    } catch (h) {
      u(h);
    }
  }
  return Dt.create = t.create, Dt.toCanvas = s.bind(null, r.render), Dt.toDataURL = s.bind(null, r.renderToDataURL), Dt.toString = s.bind(null, function(a, o, i) {
    return n.render(a, i);
  }), Dt;
}
var Ec = Ac();
const zs = /* @__PURE__ */ al(Ec), Ao = "product_qr:wo_label_layout:v1", Pc = Object.freeze([
  { value: "qz", label: "QZ Tray" },
  { value: "rawbt", label: "RawBT Android" },
  { value: "browser", label: "Browser Print" }
]), Tc = Object.freeze([
  { value: "zpl", label: "ZPL" },
  { value: "tspl", label: "TSPL" },
  { value: "cpcl", label: "CPCL" },
  { value: "epl2", label: "EPL2" },
  { value: "escpos", label: "ESC/POS" }
]), Mc = Object.freeze([
  { value: "G", label: "Angka 6 Lurus — Geometris" },
  { value: "DSEG14", label: "DSEG14 Classic" },
  { value: "D", label: "Monospace — ZPL D" },
  { value: "0", label: "Zebra Klasik — ZPL 0" }
]), Lt = Object.freeze({
  // Default ZPL: 400 dots/column, 160 dots high at 203 DPI; QR ^BQN,2,4.
  // Only top-left (adonan) and top-right (sequence) numbers use open-top geometric digits (^GFA)
  // with a straight stem on 6 (no downward hook) so 6 and 8 never look alike.
  printMethod: "qz",
  rawbtLang: "zpl",
  printer: "",
  width: 50,
  height: 20,
  columns: 2,
  gap: 0,
  dpi: 203,
  margin: 0,
  qrSize: 16,
  fontSize: 7.45,
  productFontSize: 9.22,
  lineHeight: 1,
  align: "left",
  font: "G",
  showSku: !0,
  showMfg: !0,
  showExp: !0,
  showSequence: !0,
  footer: "",
  leftX: 0,
  leftY: 0,
  rightX: 0,
  rightY: 0,
  textWidth: 0,
  prefixFontSize: 0,
  cornerFontSize: 0,
  nameLines: 1,
  showPrefix: !0,
  bold: !0,
  qzTimeout: 8
}), zt = [
  { key: "qzTimeout", label: "Timeout koneksi QZ (detik)", min: 1, max: 60, step: 1 },
  { key: "width", label: "Lebar label (mm)", min: 30, max: 120, step: 0.5 },
  { key: "height", label: "Tinggi label (mm)", min: 20, max: 150, step: 0.5 },
  { key: "columns", label: "Jumlah kolom", min: 1, max: 3, step: 1 },
  { key: "gap", label: "Jarak antarkolom (mm)", min: 0, max: 10, step: 0.5 },
  { key: "dpi", label: "Resolusi printer (DPI)", min: 203, max: 600, step: 1 },
  { key: "margin", label: "Margin tambahan (mm)", min: 0, max: 8, step: 0.5 },
  { key: "qrSize", label: "Ukuran QR acuan (mm)", min: 10, max: 30, step: 0.5 },
  { key: "fontSize", label: "Ukuran teks (pt)", min: 6, max: 18, step: 0.01 },
  { key: "productFontSize", label: "Ukuran nama produk (pt)", min: 8, max: 30, step: 0.01 },
  { key: "lineHeight", label: "Spasi baris", min: 1, max: 2, step: 0.1 },
  { key: "leftX", label: "Geser QR horizontal (mm)", min: -50, max: 50, step: 0.1 },
  { key: "leftY", label: "Geser QR vertikal (mm)", min: -50, max: 50, step: 0.1 },
  { key: "rightX", label: "Geser teks horizontal (mm)", min: -50, max: 50, step: 0.1 },
  { key: "rightY", label: "Geser teks vertikal (mm)", min: -50, max: 50, step: 0.1 },
  { key: "textWidth", label: "Lebar area teks (mm; 0 = otomatis)", min: 0, max: 120, step: 0.5 },
  { key: "prefixFontSize", label: "Ukuran prefix (pt; 0 = otomatis)", min: 0, max: 18, step: 0.01 },
  { key: "cornerFontSize", label: "Ukuran nomor pojok (pt; 0 = otomatis)", min: 0, max: 24, step: 0.5 },
  { key: "nameLines", label: "Maksimal baris nama produk", min: 1, max: 4, step: 1 }
];
function Ae(e = {}) {
  e = e && typeof e == "object" ? e : {};
  const t = { ...Lt };
  for (const r of zt) {
    const n = Number(e[r.key]);
    e[r.key] !== "" && e[r.key] != null && Number.isFinite(n) && (t[r.key] = Math.min(r.max, Math.max(r.min, n)));
  }
  t.columns = Math.round(t.columns), t.nameLines = Math.round(t.nameLines), t.qzTimeout = Math.round(t.qzTimeout), t.dpi = [203, 300, 600].includes(Number(e.dpi)) ? Number(e.dpi) : 203, t.align = ["left", "center", "right"].includes(e.align) ? e.align : "left", t.font = ["G", "DSEG14", "D", "0"].includes(e.font) ? e.font : Lt.font, t.printMethod = ["qz", "rawbt", "browser"].includes(e.printMethod) ? e.printMethod : Lt.printMethod, t.rawbtLang = ["zpl", "tspl", "cpcl", "epl2", "escpos"].includes(e.rawbtLang) ? e.rawbtLang : Lt.rawbtLang;
  for (const r of ["showSku", "showMfg", "showExp", "showSequence", "showPrefix", "bold"])
    e[r] != null && (t[r] = e[r] === !0 || e[r] === 1);
  return t.printer = String(e.printer || "").slice(0, 200), t.footer = String(e.footer || "").slice(0, 100), t;
}
function lr(e = globalThis.localStorage) {
  try {
    const t = e?.getItem(Ao);
    if (!t) return null;
    const r = JSON.parse(t);
    return r && typeof r == "object" && !Array.isArray(r) ? Ae(r) : null;
  } catch {
    return null;
  }
}
function Lc(e, t = globalThis.localStorage) {
  const r = Ae(e);
  if (!t) throw new Error("Penyimpanan browser tidak tersedia.");
  return t.setItem(Ao, JSON.stringify(r)), r;
}
function $c(e = globalThis.localStorage) {
  if (!e) throw new Error("Penyimpanan browser tidak tersedia.");
  e.removeItem(Ao);
}
const Hs = (e) => String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]), Rc = (e) => String(e ?? "").replace(/[_^~\\]/g, (t) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[t]), Wn = (e) => e ? String(e).slice(0, 10).split("-").reverse().map((t, r) => r === 2 ? t.slice(-2) : t).join("-") : "-", Re = (e, t) => Math.round(e * t.dpi / 25.4), Vr = Object.freeze({
  sku: "SKU-TEST",
  item_name: "Dough Ropi Butter",
  item_name_prefix: "Dough",
  item_name_main: "Ropi Butter",
  manufacturing_date: "2026-10-20",
  expiry_date: "2026-11-20",
  label_count: 1,
  adonan_ke: 1,
  labels: [{ label_number: 1, adonan_ke: 1, qr_value: "TEST-NOT-A-PRODUCTION-SERIAL", serial_no: "TEST" }]
});
function yn(e) {
  const t = e.dpi / 203, r = (o) => Math.round(o * t), n = Re(e.margin, e), s = Math.round(e.fontSize * e.dpi / 72), a = Math.round(e.productFontSize * e.dpi / 72);
  return {
    unit: r,
    shift: n,
    size: s,
    productSize: a,
    column: Re(e.width, e),
    gap: Re(e.gap, e),
    height: Re(e.height, e),
    qrX: Math.max(0, r(68) + n + Re(e.leftX, e)),
    qrY: Math.max(0, r(32) + n + Re(e.leftY, e)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * e.qrSize / Lt.qrSize * t))),
    textX: Math.max(0, r(192) + n + Re(e.rightX, e)),
    textY: Math.max(0, r(32) + n + Re(e.rightY, e)),
    sequenceX: Math.max(0, r(355) + n + Re(e.rightX, e)),
    sequenceY: Math.max(0, r(28) + n + Re(e.rightY, e)),
    fontRatio: s / 21,
    productRatio: a / 26
  };
}
function hl(e, t) {
  return e.cornerFontSize > 0 ? Math.max(8, Math.round(e.cornerFontSize * e.dpi / 72)) : Math.round(18 * t.fontRatio);
}
function wn(e, t, r, n) {
  const s = [], a = Math.round(18 * n.fontRatio), o = hl(r, n), i = n.unit(40), l = r.cornerFontSize > 0 ? Math.max(i, Math.round(o * 2.6)) : i, u = Math.max(0, n.sequenceX + i - l);
  r.showSequence && s.push({ x: u, y: n.sequenceY, size: o, width: l, text: String(t), sequence: !0, lines: 1 });
  let c = n.textY;
  const f = (p, h, m = 1, w = {}) => s.push({ x: n.textX, y: c, size: h, text: p, lines: m, ...w });
  if (e.item_name_prefix) {
    const p = r.prefixFontSize > 0 ? Math.round(r.prefixFontSize * r.dpi / 72) : a;
    r.showPrefix && f(e.item_name_prefix, p), c += Math.round(20 * p / 18 * r.lineHeight), f(e.item_name_main || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((28 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  } else
    f(e.item_name_main || e.item_name || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((30 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  for (const [p, h] of [[r.showSku, `SKU : ${e.sku}`], [r.showMfg, `MFG : ${Wn(e.manufacturing_date)}`], [r.showExp, `EXP : ${Wn(e.expiry_date)}`]])
    p && f(h, n.size), c += Math.round(24 * n.fontRatio * r.lineHeight);
  return r.footer && f(r.footer, n.size), s;
}
function vn(e, t, r) {
  if (e == null || e === "") return null;
  const n = Math.round(18 * r.fontRatio), s = hl(t, r), a = Math.round(n * 2), o = Math.max(1, Math.round(n / 9)), i = Math.round((a - n) / 2), l = Math.min(s, Math.max(8, a - o * 2 - r.unit(2))), u = Math.round((a - l) / 2), c = Math.max(0, r.unit(8) + r.shift + Re(t.leftX, t));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: c,
    boxX: c + r.unit(5),
    y: Math.max(0, r.unit(28) - i + r.shift + Re(t.leftY, t)),
    w: a,
    h: a,
    border: o,
    size: l,
    pad: u,
    text: String(e)
  };
}
const Mn = (e) => {
  const t = String(e ?? ""), r = Rc(t);
  return `${r === t ? "" : "^FH_"}^FD${r}^FS
`;
};
function pl(e, t) {
  const r = Math.max(1, t.column - t.textX - t.shift);
  return e.textWidth > 0 ? Math.max(1, Math.min(r, Re(e.textWidth, e))) : r;
}
const Ic = Object.freeze({
  0: ["..######..", ".########.", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", ".########.", "..######.."],
  1: ["....###...", "...####...", "..#####...", ".###.##...", ".##..##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".....##...", ".########.", ".########."],
  2: [".#######..", "#########.", "##.....##.", "##.....##.", ".......##.", ".......##.", "......##..", ".....##...", "....##....", "...##.....", "..##......", ".##.......", "##........", "##........", "##........", "##........", "#########.", "#########."],
  3: [".#######..", "#########.", "##.....##.", ".......##.", ".......##.", ".......##.", "......##..", "...#####..", "...#####..", "......##..", ".......##.", ".......##.", ".......##.", ".......##.", "##.....##.", "##.....##.", "#########.", ".#######.."],
  4: [".....###..", "....####..", "...##.##..", "..##..##..", ".##...##..", "##....##..", "##....##..", "##....##..", "##....##..", "##....##..", "##########", "##########", "......##..", "......##..", "......##..", "......##..", "......##..", "......##.."],
  5: ["#########.", "#########.", "##........", "##........", "##........", "##........", "########..", "#########.", ".......##.", ".......##.", ".......##.", ".......##.", ".......##.", ".......##.", "##.....##.", "##.....##.", "#########.", ".#######.."],
  6: ["......##..", ".....##...", "....##....", "...##.....", "..##......", ".##.......", ".##.......", ".#######..", "#########.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", ".#######..", "..#####..."],
  7: ["#########.", "#########.", ".......##.", "......##..", "......##..", ".....##...", ".....##...", "....##....", "....##....", "...##.....", "...##.....", "..##......", "..##......", "..##......", "..##......", "..##......", "..##......", "..##......"],
  8: ["..######..", ".########.", "##......##", "##......##", "##......##", "##......##", ".########.", "..######..", ".########.", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", "##......##", ".########.", "..######.."],
  9: ["..#####...", ".#######..", "##.....##.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", "##.....##.", ".########.", "..#######.", "......##..", ".....##...", "....##....", "...##.....", "..##......", ".##.......", ".##.......", ".##......."]
}), Nc = Object.freeze({
  0: ["..#######..", "..#######..", "##.......##", "##.....#.##", "##....##.##", "##....#..##", "##...##..##", "##...#...##", "...........", "...........", "##...#...##", "##..##...##", "##..#....##", "##.##....##", "##.#.....##", "##.......##", "..#######..", "..#######.."],
  1: ["...........", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "...........", "...........", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "....##.....", "..........."],
  2: ["..#######..", "..#######..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "..###.###..", "..###.###..", "##.........", "##.........", "##.........", "##.........", "##.........", "##.........", "..#######..", "..#######.."],
  3: ["..#######..", "..#######..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "..###.###..", "..###.###..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "..#######..", "..#######.."],
  4: ["...........", "...........", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "..###.###..", "..###.###..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "...........", "..........."],
  5: ["..#######..", "..#######..", "##.........", "##.........", "##.........", "##.........", "##.........", "##.........", "..###.###..", "..###.###..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "..#######..", "..#######.."],
  6: ["..#######..", "..#######..", "##.........", "##.........", "##.........", "##.........", "##.........", "##.........", "..###.###..", "..###.###..", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "..#######..", "..#######.."],
  7: ["..#######..", "..#######..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "...........", "...........", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "...........", "..........."],
  8: ["..#######..", "..#######..", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "..###.###..", "..###.###..", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "..#######..", "..#######.."],
  9: ["..#######..", "..#######..", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "##.......##", "..###.###..", "..###.###..", ".........##", ".........##", ".........##", ".........##", ".........##", ".........##", "..#######..", "..#######.."]
});
function lo(e, t, r, n, s = !0, a = 1) {
  const o = String(e ?? "");
  if (!/^[0-9]+$/.test(o)) return null;
  const i = n === "DSEG14" ? Nc : Ic, l = i[0][0].length, u = i[0].length, c = Math.max(12, Math.round(t)), f = s ? Math.max(1, a) : 0, p = o.length > 1 ? Math.max(1, Math.round(2 * c / u)) : 0, h = Math.max(6, Math.round(l * c / u)), m = r > 0 ? Math.max(6, r - f) : 0, w = m > 0 ? Math.min(h, Math.max(5, Math.floor((m - p * (o.length - 1)) / o.length))) : h, $ = w * o.length + p * (o.length - 1), A = $ + f, v = Math.ceil(A / 8), k = new Uint8Array(v * c), x = w + p, B = (S, b) => {
    if (S < 0 || S >= $) return !1;
    const y = Math.floor(S / x), L = S - y * x;
    if (y >= o.length || L >= w) return !1;
    const U = Math.min(l - 1, Math.floor(L * l / w));
    return i[o[y]][b][U] === "#";
  };
  for (let S = 0; S < c; S++) {
    const b = Math.min(u - 1, Math.floor(S * u / c));
    for (let y = 0; y < v; y++) {
      let L = 0;
      for (let U = 0; U < 8; U++) {
        const q = y * 8 + U;
        q >= A || (B(q, b) || f > 0 && B(q - f, b)) && (L |= 1 << 7 - U);
      }
      k[S * v + y] = L;
    }
  }
  return { width: A, height: c, bytesPerRow: v, bytes: k };
}
function js(e, t, r, n, s = !0, a = 1) {
  const o = lo(e, t, r, n, s, a);
  if (!o) return null;
  let i = "";
  for (let l = 0; l < o.bytes.length; l++)
    i += o.bytes[l].toString(16).padStart(2, "0").toUpperCase();
  return {
    width: o.width,
    height: o.height,
    gfa: `^GFA,${o.bytes.length},${o.bytes.length},${o.bytesPerRow},${i}^FS
`
  };
}
function Vs(e, t, r, n) {
  if (n === "0") return { cmd: `^A0N,${e},${e}`, height: e };
  const s = String(t ?? "").length;
  if (e >= 34) {
    const a = Math.max(2, Math.round(e / 18));
    if (s * 12 * a <= r) return { cmd: `^ADN,${18 * a},${10 * a}`, height: 18 * a };
  }
  return e >= 26 && s * 16 <= r ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function Oc(e) {
  return e === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : e === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function Eo(e, t) {
  const r = Ae(t), n = yn(r), s = [], a = r.font === "G" || r.font === "DSEG14", o = (l, u, c, f, p) => {
    const h = (m) => `^FO${m},${u}^A0N,${c},${c}${f}${Mn(p)}`;
    return h(l) + (r.bold ? h(l + n.unit(1)) : "");
  }, i = (l, u) => {
    const c = l.sequence ? l.width || n.unit(40) : pl(r, n), f = r.textWidth > 0 || l.lines > 1 || r.align !== "left", p = l.sequence ? `^FB${c},1,0,R` : f ? `^FB${c},${l.lines},0,${{ left: "L", center: "C", right: "R" }[r.align]}` : "";
    if (l.sequence && a) {
      const h = n.unit(10), m = js(l.text, l.size, Math.max(10, c - h), r.font, r.bold, n.unit(1));
      if (m)
        return `^FO${Math.max(u, u + l.x + c - h - m.width)},${l.y}${m.gfa}`;
    }
    if (r.font !== "0" && l.sequence) {
      const h = Vs(l.size, l.text, c, r.font), m = (w) => `^FO${w},${l.y}${h.cmd}${p}${Mn(l.text)}`;
      return m(u + l.x) + (r.bold ? m(u + l.x + n.unit(1)) : "");
    }
    return o(u + l.x, l.y, l.size, p, l.text);
  };
  for (let l = 0; l < e.labels.length; l += r.columns) {
    let u = `^XA
^PW${n.column * r.columns + n.gap * (r.columns - 1)}
^LL${n.height}
`;
    for (let c = 0; c < r.columns && l + c < e.labels.length; c++) {
      const f = e.labels[l + c], p = c * (n.column + n.gap), h = wn(e, f.label_number ?? l + c + 1, r, n);
      h[0]?.sequence && (u += i(h.shift(), p));
      const m = vn(f.adonan_ke ?? e.adonan_ke, r, n);
      if (m) {
        const w = `^FO${p + m.boxX},${m.y}^GB${m.w},${m.h},${m.border}^FS
`, $ = Math.max(8, m.w - m.border * 2 - n.unit(4)), A = a ? js(m.text, m.size, $, r.font, r.bold, n.unit(1)) : null;
        if (A) {
          const v = p + m.boxX + Math.round((m.w - A.width) / 2), k = m.y + Math.round((m.h - A.height) / 2);
          u += w + `^FO${v},${k}${A.gfa}`;
        } else {
          const v = p + m.x, k = Vs(m.size, m.text, m.w, r.font), x = (B) => `^FO${B},${m.y + m.pad}${k.cmd}^FB${m.w},1,0,C${Mn(m.text)}`;
          u += w + x(v) + (r.bold ? x(v + n.unit(1)) : "");
        }
      }
      u += `^FO${p + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${Mn(`QA,${f.qr_value}`)}`;
      for (const w of h) u += i(w, p);
    }
    s.push(u + `^XZ
`);
  }
  return s;
}
async function Fc(e, t) {
  const r = Ae(t), n = yn(r), s = (u) => u * 25.4 / r.dpi, a = Oc(r.font), o = r.font === "0" ? "" : `.num,.adonan{font-family:${a};font-variant-numeric:tabular-nums slashed-zero;font-weight:${r.bold ? 700 : 400}}`, i = [];
  for (let u = 0; u < e.labels.length; u += r.columns) {
    const c = await Promise.all(e.labels.slice(u, u + r.columns).map(async (f, p) => {
      const h = { errorCorrectionLevel: "Q", margin: 0 }, m = await zs.toString(f.qr_value, { ...h, type: "svg" }), w = zs.create(f.qr_value, h).modules.size * n.qrScale, $ = wn(e, f.label_number ?? u + p + 1, r, n).map((x) => {
        const B = x.sequence ? x.width || n.unit(40) : pl(r, n), S = x.lines > 1, b = S || !x.sequence && r.textWidth > 0, y = x.sequence && r.font !== "0" ? "label-text num" : "label-text", L = r.bold ? 700 : 400;
        return `<div class="${y}" style="left:${s(x.x)}mm;top:${s(x.y)}mm;font-size:${s(x.size)}mm;width:${s(B)}mm;text-align:${x.sequence ? "right" : r.align};font-weight:${L};white-space:${S ? "normal" : "nowrap"};${b ? `overflow-wrap:anywhere;max-height:${s(x.size * x.lines)}mm;overflow:hidden;` : ""}">${Hs(x.text)}</div>`;
      }).join(""), A = vn(f.adonan_ke ?? e.adonan_ke, r, n), v = (x) => `left:${s(x)}mm;top:${s(A.y)}mm;width:${s(A.w)}mm;height:${s(A.h)}mm`;
      return `<article>${A ? `<div class="adonan" style="${v(A.boxX)};border:${s(A.border)}mm solid #000"></div><div class="adonan" style="${v(r.font === "G" || r.font === "DSEG14" ? A.boxX : A.x)};font-size:${s(A.size)}mm;font-weight:${r.bold ? 700 : 400}">${Hs(A.text)}</div>` : ""}<div class="qr" style="left:${s(n.qrX)}mm;top:${s(n.qrY)}mm;width:${s(w)}mm;height:${s(w)}mm">${m}</div>${$}</article>`;
    }));
    i.push(`<section>${c.join("")}</section>`);
  }
  const l = r.width * r.columns + r.gap * (r.columns - 1);
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
    @page{size:${l}mm ${r.height}mm;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:Arial,sans-serif;color:#000}
    section{width:${l}mm;height:${r.height}mm;display:flex;gap:${r.gap}mm;break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}
    article{width:${r.width}mm;height:${r.height}mm;position:relative;overflow:hidden;flex-shrink:0;background:white}
    .qr,.label-text,.adonan{position:absolute}.adonan{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;line-height:1}.qr svg{width:100%;height:100%;display:block}.label-text{font-family:Arial,sans-serif;font-weight:700;line-height:1;white-space:nowrap}${o}
    @media screen{body{background:#eee}section{margin-bottom:4px}}
    </style></head><body>${i.join("")}</body></html>`;
}
const Wr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/"/g, '\\["]'), Kr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").trim(), Gr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/["\\]/g, " ");
function Bc(e, t) {
  const r = Ae(t), n = yn(r), s = r.font === "G" || r.font === "DSEG14", a = Number((r.width * r.columns + r.gap * Math.max(0, r.columns - 1)).toFixed(2)), o = [], i = (h) => {
    const m = String(h ?? "").replace(/[^\x20-\x7e\r\n]/g, " ");
    for (let w = 0; w < m.length; w++) o.push(m.charCodeAt(w));
  }, l = (h) => i(`${h}\r
`), u = (h, m, w) => {
    i(`BITMAP ${h},${m},${w.bytesPerRow},${w.height},0,`);
    for (let $ = 0; $ < w.bytes.length; $++) o.push(~w.bytes[$] & 255);
    i(`\r
`);
  }, c = (h) => Math.max(5, Math.round(h * 72 / r.dpi)), f = (h, m, w, $, A = !1) => {
    const v = Wr($), k = n.unit(1);
    l(`TEXT ${h},${m},"0",0,${w},${w},"${v}"`), r.bold && (l(`TEXT ${h + k},${m},"0",0,${w},${w},"${v}"`), A && l(`TEXT ${h},${m + k},"0",0,${w},${w},"${v}"`));
  }, p = (h, m, w, $) => {
    const A = Wr($), v = n.unit(1), k = w >= 26 ? "3" : "2";
    l(`TEXT ${h},${m},"${k}",0,1,1,"${A}"`), r.bold && l(`TEXT ${h + v},${m},"${k}",0,1,1,"${A}"`);
  };
  for (let h = 0; h < e.labels.length; h += r.columns) {
    l(`SIZE ${a} mm,${r.height} mm`), l("GAP 2 mm,0 mm"), l("DIRECTION 1"), l("CLS");
    for (let m = 0; m < r.columns && h + m < e.labels.length; m++) {
      const w = e.labels[h + m], $ = m * (n.column + n.gap), A = wn(e, w.label_number ?? h + m + 1, r, n), v = vn(w.adonan_ke ?? e.adonan_ke, r, n);
      if (v) {
        const k = $ + v.boxX;
        l(`BOX ${k},${v.y},${k + v.w},${v.y + v.h},${v.border}`);
        const x = Math.max(8, v.w - v.border * 2 - n.unit(4)), B = s ? lo(v.text, v.size, x, r.font, r.bold, n.unit(1)) : null;
        if (B) {
          const S = k + Math.round((v.w - B.width) / 2), b = v.y + Math.round((v.h - B.height) / 2);
          u(S, b, B);
        } else if (r.font === "0") {
          const S = c(v.size), b = Math.round(String(v.text).length * v.size * 0.55), y = k + Math.max(v.border + 2, Math.round((v.w - b) / 2)), L = v.y + Math.max(v.border + 2, Math.round((v.h - v.size) / 2));
          f(y, L, S, v.text);
        } else {
          const S = v.size >= 26 ? 16 : 12, b = v.size >= 26 ? 24 : 20, y = k + Math.max(v.border + 2, Math.round((v.w - String(v.text).length * S) / 2)), L = v.y + Math.max(v.border + 2, Math.round((v.h - b) / 2));
          p(y, L, v.size, v.text);
        }
      }
      l(`QRCODE ${$ + n.qrX},${n.qrY},Q,${Math.max(2, n.qrScale)},A,0,M2,S7,"${Wr(w.qr_value)}"`);
      for (const k of A)
        if (k.sequence) {
          const x = k.width || n.unit(40), B = n.unit(10), S = s ? lo(k.text, k.size, Math.max(10, x - B), r.font, r.bold, n.unit(1)) : null;
          if (S) {
            const b = Math.max($, $ + k.x + x - B - S.width);
            u(b, k.y, S);
          } else if (r.font === "0") {
            const b = c(k.size), y = Math.round(String(k.text).length * k.size * 0.55), L = Math.max($, $ + k.x + x - B - y);
            f(L, k.y, b, k.text);
          } else {
            const b = k.size >= 26 ? 16 : 12, y = Math.max($, $ + k.x + x - B - String(k.text).length * b);
            p(y, k.y, k.size, k.text);
          }
        } else {
          const x = c(k.size), B = !k.isProduct && k.size >= n.size;
          f($ + k.x, k.y, x, k.text, B);
        }
    }
    l("PRINT 1,1");
  }
  return new Uint8Array(o);
}
function qc(e, t) {
  const r = Ae(t), n = yn(r), s = r.dpi === 300 ? 300 : 200, a = n.column * r.columns + n.gap * Math.max(0, r.columns - 1), o = [];
  for (let i = 0; i < e.labels.length; i += r.columns) {
    const l = [`! 0 ${s} ${s} ${n.height} 1`, `PW ${a}`];
    for (let u = 0; u < r.columns && i + u < e.labels.length; u++) {
      const c = e.labels[i + u], f = u * (n.column + n.gap), p = wn(e, c.label_number ?? i + u + 1, r, n), h = vn(c.adonan_ke ?? e.adonan_ke, r, n);
      if (h) {
        const m = f + h.boxX;
        l.push(`BOX ${m} ${h.y} ${m + h.w} ${h.y + h.h} ${h.border}`), l.push(`T 7 0 ${m + Math.max(4, Math.round((h.w - String(h.text).length * 12) / 2))} ${h.y + Math.max(4, Math.round((h.h - 20) / 2))} ${Kr(h.text)}`);
      }
      l.push(`B QR ${f + n.qrX} ${n.qrY} M 2 U ${Math.max(2, n.qrScale)}`), l.push(`QA,${Kr(c.qr_value)}`), l.push("ENDQR");
      for (const m of p) {
        const w = m.sequence ? Math.max(f, f + m.x + (m.width || n.unit(40)) - String(m.text).length * 12) : f + m.x;
        l.push(`T ${m.isProduct ? "7 0" : "0 2"} ${w} ${m.y} ${Kr(m.text)}`);
      }
    }
    l.push("FORM", "PRINT"), o.push(l.join(`\r
`) + `\r
`);
  }
  return o.join("");
}
function Dc(e, t) {
  const r = Ae(t), n = yn(r), s = n.column * r.columns + n.gap * Math.max(0, r.columns - 1), a = Math.round(2 * r.dpi / 25.4), o = [];
  for (let i = 0; i < e.labels.length; i += r.columns) {
    const l = ["", "N", `q${s}`, `Q${n.height},${a}`, "D8"];
    for (let u = 0; u < r.columns && i + u < e.labels.length; u++) {
      const c = e.labels[i + u], f = u * (n.column + n.gap), p = wn(e, c.label_number ?? i + u + 1, r, n), h = vn(c.adonan_ke ?? e.adonan_ke, r, n);
      if (h) {
        const m = f + h.boxX;
        l.push(`X${m},${h.y},${h.border},${m + h.w},${h.y + h.h}`), l.push(`A${m + Math.max(4, Math.round((h.w - String(h.text).length * 10) / 2))},${h.y + Math.max(4, Math.round((h.h - 18) / 2))},0,3,1,1,N,"${Gr(h.text)}"`);
      }
      l.push(`b${f + n.qrX},${n.qrY},Q,m2,s${Math.max(2, n.qrScale)},"${Gr(c.qr_value)}"`);
      for (const m of p) {
        const w = m.sequence ? Math.max(f, f + m.x + (m.width || n.unit(40)) - String(m.text).length * 10) : f + m.x;
        l.push(`A${w},${m.y},0,${m.isProduct ? 3 : 2},1,1,N,"${Gr(m.text)}"`);
      }
    }
    l.push("P1"), o.push(l.join(`\r
`) + `\r
`);
  }
  return o.join("");
}
function Uc(e, t) {
  const r = Ae(t), n = [], s = (...o) => o.forEach((i) => n.push(i & 255)), a = (o) => {
    const i = String(o ?? "").replace(/[^\x20-\x7e]/g, " ");
    for (let l = 0; l < i.length; l++) n.push(i.charCodeAt(l));
  };
  s(27, 64);
  for (let o = 0; o < e.labels.length; o++) {
    const i = e.labels[o], l = i.label_number ?? o + 1, u = i.adonan_ke ?? e.adonan_ke, c = [e.item_name_prefix, e.item_name_main || e.item_name].filter(Boolean).join(" ").slice(0, 32);
    s(27, 97, 1), s(27, 69, 1);
    const f = [u != null && u !== "" ? `[${u}]` : "", r.showSequence ? `#${l}` : ""].filter(Boolean).join("   ");
    f && (a(f), s(10)), c && (a(c), s(10)), s(27, 69, 0);
    const p = String(i.qr_value || "").replace(/[^\x20-\x7e]/g, "");
    if (p) {
      const h = p.length + 3;
      s(29, 40, 107, 4, 0, 49, 65, 50, 0), s(29, 40, 107, 3, 0, 49, 67, 6), s(29, 40, 107, 3, 0, 49, 69, 50), s(29, 40, 107, h & 255, h >> 8 & 255, 49, 80, 48), a(p), s(29, 40, 107, 3, 0, 49, 81, 48), s(10);
    }
    r.showSku && e.sku && (a(`SKU : ${e.sku}`), s(10)), r.showMfg && (a(`MFG : ${Wn(e.manufacturing_date)}`), s(10)), r.showExp && (a(`EXP : ${Wn(e.expiry_date)}`), s(10)), r.footer && (a(r.footer), s(10)), a("------------------------"), s(10);
  }
  return s(10, 10, 10), new Uint8Array(n);
}
function zc(e, t) {
  const r = Ae(t);
  return r.rawbtLang === "escpos" ? Uc(e, r) : r.rawbtLang === "tspl" ? Bc(e, r) : r.rawbtLang === "cpcl" ? qc(e, r) : r.rawbtLang === "epl2" ? Dc(e, r) : Eo(e, r).join("").trim();
}
let Ws;
const ao = {
  async print(e, t) {
    const r = await Fc(e, t);
    Ws?.remove();
    const n = document.createElement("iframe");
    Ws = n, n.title = "Cetak label Work Order", n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0";
    try {
      await new Promise((s, a) => {
        const o = setTimeout(() => a(new Error("Halaman cetak browser tidak selesai dimuat.")), 15e3);
        n.onload = () => {
          clearTimeout(o), s();
        }, n.onerror = () => {
          clearTimeout(o), a(new Error("Gagal memuat halaman cetak browser."));
        }, n.srcdoc = r, document.body.appendChild(n);
      }), n.contentWindow.addEventListener("afterprint", () => n.remove(), { once: !0 }), n.contentWindow.focus(), n.contentWindow.print();
    } catch (s) {
      throw n.remove(), s;
    }
  }
};
function gl(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768)
    t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function Hc(e) {
  return gl(new TextEncoder().encode(String(e ?? "")));
}
function jc(e) {
  let t = "";
  if (e instanceof Uint8Array) {
    if (!e.length) throw new Error("Data cetak RawBT kosong.");
    t = gl(e);
  } else {
    const r = String(e ?? "");
    if (!r.trim()) throw new Error("Data cetak RawBT kosong.");
    t = Hc(r);
  }
  return `intent:base64,${t}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
}
const ml = {
  async print(e, t) {
    const r = Ae(t), n = zc(e, r), s = jc(n);
    if (typeof document < "u" && document.body) {
      const a = document.createElement("a");
      a.href = s, a.style.display = "none", document.body.appendChild(a);
      try {
        a.click();
      } finally {
        a.remove();
      }
    } else typeof window < "u" && window.location && (window.location.href = s);
    return { rawbtPrint: !0, lang: r.rawbtLang, url: s };
  }
};
async function Vc(e) {
  const t = Ae(e || lr());
  await Po(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const [r, n] = await Promise.allSettled([Le.printers.find(), Le.printers.getDefault()]);
  if (r.status === "rejected") throw r.reason;
  return {
    printers: Array.isArray(r.value) ? r.value : r.value ? [r.value] : [],
    defaultPrinter: n.status === "fulfilled" && n.value || ""
  };
}
async function Wc(e) {
  const t = Ae(e);
  if (t.printMethod === "rawbt")
    return await ml.print(Vr, t), "RawBT Android";
  if (t.printMethod === "browser")
    return await ao.print(Vr, t), "Browser Print";
  const r = Eo(Vr, t);
  await Po(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const n = t.printer || await Le.printers.getDefault();
  return await Le.print(Le.configs.create(n, { encoding: "UTF-8" }), r), n;
}
function bl(e, t) {
  try {
    const n = JSON.parse(e?._server_messages || "[]").map((s) => JSON.parse(s).message).filter(Boolean).join(" ");
    if (n) return n;
  } catch {
  }
  return t;
}
async function Kc(e) {
  const t = await fetch("/api/method/product_qr.wo_labels.labels.get_existing_label_numbers", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      "X-Frappe-CSRF-Token": window.csrf_token || ""
    },
    body: JSON.stringify({ name: e })
  }), r = await t.json();
  if (!t.ok) throw new Error(bl(r, "Gagal memuat nomor urut label yang sudah terbit"));
  return r.message || [];
}
function Gc(e, { layoutTest: t = !1 } = {}) {
  Le.security.setCertificatePromise(async () => {
    const r = t ? "/api/method/product_qr.wo_labels.qz_signing.layout_certificate" : `/api/method/product_qr.wo_labels.qz_signing.certificate?work_order=${encodeURIComponent(e)}`, n = await fetch(r, {
      cache: "no-store"
    });
    if (!n.ok) throw new Error("Sertifikat QZ Tray belum tersedia atau akses ditolak");
    return (await n.json()).message;
  }, { rejectOnFailure: !0 }), Le.security.setSignatureAlgorithm("SHA512"), Le.security.setSignaturePromise(async (r) => {
    const n = await fetch(t ? "/api/method/product_qr.wo_labels.qz_signing.layout_sign" : "/api/method/product_qr.wo_labels.qz_signing.sign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Frappe-CSRF-Token": window.csrf_token || ""
      },
      credentials: "same-origin",
      cache: "no-store",
      body: JSON.stringify(t ? { request: r } : { work_order: e, request: r })
    });
    if (!n.ok) throw new Error("Gagal menandatangani permintaan QZ Tray");
    return (await n.json()).message;
  });
}
async function Po(e, { layoutTest: t = !1, timeoutSeconds: r = lr()?.qzTimeout } = {}) {
  const n = Ae({ qzTimeout: r }).qzTimeout;
  if (Gc(e, { layoutTest: t }), !Le.websocket.isActive()) {
    let s;
    try {
      await Promise.race([
        Le.websocket.connect({ retries: 0 }),
        new Promise((a, o) => {
          s = setTimeout(() => {
            try {
              Promise.resolve(Le.websocket.disconnect()).catch(() => {
              });
            } catch {
            }
            o(new Error(`QZ Tray tidak merespons dalam ${n} detik.`));
          }, n * 1e3);
        })
      ]);
    } finally {
      clearTimeout(s);
    }
  }
}
async function Jc(e, t = 0) {
  const r = t && typeof t == "object" ? t : { extra: t }, n = { name: e, extra: r.extra ?? 0 };
  r.appendCount !== void 0 && (n.append_count = r.appendCount), r.labelNumbers !== void 0 && (n.label_numbers = r.labelNumbers);
  const s = await fetch("/api/method/product_qr.wo_labels.labels.get_label_data", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-Frappe-CSRF-Token": window.csrf_token || ""
    },
    body: JSON.stringify(n)
  }), a = await s.json();
  if (!s.ok)
    throw new Error(bl(a, "Gagal mengambil data label"));
  const { message: o } = a;
  if (!o)
    throw new Error("Data label kosong");
  const i = o.labels?.length || 0;
  if (!i || i !== o.label_count) throw new Error("Jumlah label tidak sesuai");
  const l = lr(), u = Ae(l);
  if (r.output === "rawbt" || !r.output && u.printMethod === "rawbt")
    try {
      return await ml.print(o, l), { rawbtPrint: !0 };
    } catch (c) {
      throw new Error(`Cetak RawBT gagal: ${c.message || c}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  if (r.output === "browser" || !r.output && u.printMethod === "browser")
    try {
      return await ao.print(o, l), { browserPrint: !0 };
    } catch (c) {
      throw new Error(`Cetak browser gagal: ${c.message || c}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  try {
    await Po(e, { timeoutSeconds: l?.qzTimeout });
    const c = l?.printer || await Le.printers.getDefault(), f = Le.configs.create(c, {
      encoding: "UTF-8"
    });
    return await Le.print(f, Eo(o, l)), !0;
  } catch (c) {
    console.error("QZ Tray Error:", c);
    try {
      return await ao.print(o, l), { browserFallback: !0 };
    } catch (f) {
      throw new Error(`Cetak gagal: ${c.message || c}. Cetak browser juga gagal: ${f.message || f}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  }
}
const Qc = {
  key: 0,
  class: "label-print-note",
  role: "status"
}, Xc = { id: "label-print-title" }, Yc = ["disabled"], Zc = {
  key: 0,
  class: "label-count-field"
}, ef = ["max"], tf = {
  key: 1,
  class: "label-count-field"
}, nf = {
  key: 0,
  class: "label-print-note"
}, rf = {
  key: 2,
  class: "label-count-field"
}, of = { class: "label-print-note" }, sf = { key: 0 }, lf = {
  key: 0,
  class: "label-print-note"
}, af = {
  key: 1,
  class: "label-print-note warning"
}, uf = {
  key: 2,
  class: "label-print-note"
}, cf = ["value"], ff = {
  key: 1,
  class: "label-range"
}, df = ["value"], hf = ["value"], pf = {
  key: 4,
  class: "label-print-note"
}, gf = { key: 3 }, mf = { key: 4 }, bf = { key: 5 }, yf = {
  key: 6,
  class: "label-print-note warning"
}, wf = { class: "dlg-actions" }, vf = ["disabled"], kf = ["disabled"], xf = { id: "wo-label-error-title" }, _f = { class: "error-dialog-message" }, Sf = {
  key: 0,
  class: "error-dialog-details"
}, Cf = { class: "dlg-actions" }, Af = {
  __name: "WorkOrderLabelDialogs",
  setup(e) {
    const t = /* @__PURE__ */ ce(null), r = /* @__PURE__ */ ce(null), n = /* @__PURE__ */ ce(null), s = /* @__PURE__ */ ce(null), a = /* @__PURE__ */ ce(""), o = /* @__PURE__ */ ce(!1), i = /* @__PURE__ */ ce("automatic"), l = /* @__PURE__ */ ce(1), u = /* @__PURE__ */ ce(0), c = /* @__PURE__ */ ce([]), f = /* @__PURE__ */ ce(""), p = /* @__PURE__ */ ce("single"), h = /* @__PURE__ */ ce(""), m = /* @__PURE__ */ ce(""), w = /* @__PURE__ */ ce(null), $ = /* @__PURE__ */ ce(!1), A = /* @__PURE__ */ ce("");
    let v = 0;
    const k = nt(() => u.value !== "" && Number.isInteger(Number(u.value)) && Number(u.value) >= 0), x = nt(() => l.value !== "" && Number.isInteger(Number(l.value)) && Number(l.value) >= 1 && Number(l.value) <= 1e4), B = nt(() => Math.max(0, ...c.value.map((z) => Number(z.label_number) || 0))), S = nt(() => p.value === "range" ? ds(c.value, h.value, m.value) : ds(c.value, f.value, f.value)), b = nt(() => i.value === "automatic" ? be.labelCount + Number(u.value || 0) : i.value === "append" ? Number(l.value || 0) : S.value.length), y = nt(() => i.value === "automatic" ? k.value && b.value >= 1 && b.value <= 1e4 : i.value === "append" ? c.value.length > 0 && x.value : b.value >= 1 && b.value <= 1e4);
    function L() {
      f.value = "", p.value = "single", h.value = "", m.value = "";
    }
    async function U(z = be.workOrder) {
      if (!z) return;
      a.value = "";
      const R = ++v;
      $.value = !0, A.value = "";
      try {
        const D = await Kc(z);
        R === v && z === be.workOrder && (c.value = D?.labels || [], w.value = D?.adonan_ke ?? null);
      } catch (D) {
        R === v && (c.value = [], w.value = null, A.value = D.message || "Gagal memuat nomor urut label.");
      } finally {
        R === v && ($.value = !1);
      }
    }
    nn(() => be.workOrder, (z) => {
      z && (i.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, U(z), On(() => {
        t.value?.open || t.value?.showModal();
      }));
    }), nn(s, (z) => {
      z && On(() => {
        r.value?.open || r.value?.showModal(), n.value?.focus();
      });
    });
    function q() {
      o.value || (t.value?.open && t.value.close(), v++, i.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, $.value = !1, A.value = "", be.workOrder = "", be.labelCount = 0, be.afterSave = "");
    }
    async function j(z = "printer") {
      const R = be.workOrder;
      if (!(!R || !y.value || o.value)) {
        o.value = !0;
        try {
          const D = i.value === "automatic" ? { extra: Number(u.value) } : i.value === "append" ? { appendCount: Number(l.value) } : { labelNumbers: S.value };
          z === "browser" && (D.output = "browser");
          const ne = await Jc(R, D);
          ne?.browserFallback ? a.value = "Cetak QZ gagal. Dialog cetak browser dibuka; pilih printer atau Save as PDF. Periksa label yang mungkin sudah tercetak agar tidak rangkap." : ne?.rawbtPrint ? a.value = "Pop-up cetak RawBT Android dibuka. Periksa hasil cetak di printer Bluetooth Anda." : ne?.browserPrint && (a.value = "Dialog cetak browser dibuka. Pilih printer atau Save as PDF; membatalkan dialog tidak menghapus label yang sudah terbit."), o.value = !1, q();
        } catch (D) {
          s.value = {
            title: z === "browser" ? "Cetak Browser Gagal" : "Cetak Label Gagal",
            message: D.message || "Gagal terhubung ke QZ Tray atau printer.",
            details: [],
            hint: /sign|sertifikat|certificate/i.test(D.message || "") ? "Periksa sertifikat QZ Tray di komputer dan private key di server." : "Pastikan QZ Tray sedang berjalan di komputer Anda."
          };
        } finally {
          o.value = !1;
        }
      }
    }
    function H() {
      r.value?.open && r.value.close(), s.value = null;
    }
    return (z, R) => (W(), G(fe, null, [
      a.value ? (W(), G("p", Qc, Y(a.value), 1)) : Me("", !0),
      C("dialog", {
        ref_key: "labelPrintDialog",
        ref: t,
        class: "dialog",
        "aria-labelledby": "label-print-title",
        onCancel: Pn(q, ["prevent"]),
        onClick: Pn(q, ["self"])
      }, [
        C("h3", Xc, Y(oe(be).afterSave ? `${oe(be).afterSave} tersimpan` : "Cetak label?"), 1),
        C("p", null, [
          R[8] || (R[8] = ye("Cetak label untuk Work Order ", -1)),
          C("strong", null, Y(oe(be).workOrder), 1),
          R[9] || (R[9] = ye("?", -1))
        ]),
        C("p", null, [
          R[10] || (R[10] = ye("Usulan otomatis dari Good Qty dan UOM: ", -1)),
          C("strong", null, Y(oe(be).labelCount) + " label", 1)
        ]),
        R[30] || (R[30] = C("label", { for: "label-count-mode" }, "Cara menentukan jumlah", -1)),
        pe(C("select", {
          id: "label-count-mode",
          "onUpdate:modelValue": R[0] || (R[0] = (D) => i.value = D),
          class: "input label-dialog-select",
          style: { display: "block", width: "100%", "margin-top": "6px" }
        }, [
          R[11] || (R[11] = C("option", { value: "automatic" }, "Otomatis dari Good Qty", -1)),
          C("option", {
            value: "append",
            disabled: $.value || !c.value.length
          }, "Tambah setelah cetak awal", 8, Yc),
          R[12] || (R[12] = C("option", { value: "specific" }, "Pilih nomor urut label untuk cetak ulang", -1))
        ], 512), [
          [He, i.value]
        ]),
        i.value === "automatic" ? (W(), G("div", Zc, [
          R[13] || (R[13] = C("label", { for: "extra-label-count" }, "Label tambahan", -1)),
          pe(C("input", {
            id: "extra-label-count",
            "onUpdate:modelValue": R[1] || (R[1] = (D) => u.value = D),
            type: "number",
            min: "0",
            max: Math.max(0, 1e4 - oe(be).labelCount),
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 8, ef), [
            [
              vt,
              u.value,
              void 0,
              { number: !0 }
            ]
          ]),
          R[14] || (R[14] = C("p", { class: "label-print-note" }, "Jumlah awal mengikuti Good Qty.", -1))
        ])) : Me("", !0),
        i.value === "append" ? (W(), G("div", tf, [
          R[15] || (R[15] = C("label", { for: "append-label-count" }, "Jumlah label lanjutan", -1)),
          pe(C("input", {
            id: "append-label-count",
            "onUpdate:modelValue": R[2] || (R[2] = (D) => l.value = D),
            type: "number",
            min: "1",
            max: "10000",
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 512), [
            [
              vt,
              l.value,
              void 0,
              { number: !0 }
            ]
          ]),
          x.value ? (W(), G("p", nf, "Nomor baru: #" + Y(B.value + 1) + "–#" + Y(B.value + Number(l.value)) + " · setelah label awal yang sudah terbit.", 1)) : Me("", !0)
        ])) : Me("", !0),
        i.value === "specific" ? (W(), G("div", rf, [
          R[26] || (R[26] = C("label", { for: "label-number-select" }, "Nomor urut label yang dicetak ulang", -1)),
          C("p", of, [
            R[16] || (R[16] = ye("Nomor urut terikat ke Work Order ini", -1)),
            w.value !== null ? (W(), G("span", sf, " · Adonan ke " + Y(w.value), 1)) : Me("", !0),
            R[17] || (R[17] = ye(".", -1))
          ]),
          $.value ? (W(), G("p", lf, "Memuat nomor urut label…")) : A.value ? (W(), G("p", af, Y(A.value), 1)) : c.value.length ? (W(), G(fe, { key: 3 }, [
            pe(C("select", {
              id: "reprint-mode-select",
              "onUpdate:modelValue": R[3] || (R[3] = (D) => p.value = D),
              "aria-label": "Jenis cetak ulang",
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [...R[18] || (R[18] = [
              C("option", { value: "single" }, "Satu nomor", -1),
              C("option", { value: "range" }, "Rentang nomor", -1)
            ])], 512), [
              [He, p.value]
            ]),
            p.value === "single" ? pe((W(), G("select", {
              key: 0,
              id: "label-number-select",
              "onUpdate:modelValue": R[4] || (R[4] = (D) => f.value = D),
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [
              R[19] || (R[19] = C("option", { value: "" }, "Pilih nomor label", -1)),
              (W(!0), G(fe, null, ze(c.value, (D) => (W(), G("option", {
                key: D.label_number,
                value: D.label_number
              }, " Label #" + Y(D.label_number) + " · Adonan ke " + Y(D.adonan_ke ?? "—"), 9, cf))), 128))
            ], 512)), [
              [
                He,
                f.value,
                void 0,
                { number: !0 }
              ]
            ]) : (W(), G("div", ff, [
              C("label", null, [
                R[21] || (R[21] = ye("Dari ", -1)),
                pe(C("select", {
                  id: "label-range-from",
                  "onUpdate:modelValue": R[5] || (R[5] = (D) => h.value = D),
                  class: "input label-dialog-select"
                }, [
                  R[20] || (R[20] = C("option", { value: "" }, "#", -1)),
                  (W(!0), G(fe, null, ze(c.value, (D) => (W(), G("option", {
                    key: D.label_number,
                    value: D.label_number
                  }, "#" + Y(D.label_number), 9, df))), 128))
                ], 512), [
                  [
                    He,
                    h.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              C("label", null, [
                R[23] || (R[23] = ye("Sampai ", -1)),
                pe(C("select", {
                  id: "label-range-to",
                  "onUpdate:modelValue": R[6] || (R[6] = (D) => m.value = D),
                  class: "input label-dialog-select"
                }, [
                  R[22] || (R[22] = C("option", { value: "" }, "#", -1)),
                  (W(!0), G(fe, null, ze(c.value, (D) => (W(), G("option", {
                    key: D.label_number,
                    value: D.label_number
                  }, "#" + Y(D.label_number), 9, hf))), 128))
                ], 512), [
                  [
                    He,
                    m.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])
            ]))
          ], 64)) : (W(), G("p", uf, "Belum ada label terbit untuk Work Order ini. Cetak otomatis dari Good Qty dahulu.")),
          S.value.length ? (W(), G("p", pf, [
            R[24] || (R[24] = ye("Dipilih: ", -1)),
            C("strong", null, Y(S.value.length === 1 ? `Label #${S.value[0]}` : `Label #${S.value[0]}–#${S.value.at(-1)} (${S.value.length} label)`), 1),
            R[25] || (R[25] = ye(". QR akan memakai mapping label yang sama.", -1))
          ])) : Me("", !0)
        ])) : Me("", !0),
        y.value && i.value === "automatic" ? (W(), G("p", gf, [
          R[27] || (R[27] = ye("Total cetak otomatis: ", -1)),
          C("strong", null, Y(b.value) + " label", 1)
        ])) : y.value && i.value === "append" ? (W(), G("p", mf, [
          R[28] || (R[28] = ye("Label lanjutan: ", -1)),
          C("strong", null, Y(b.value) + " label", 1)
        ])) : y.value && i.value === "specific" ? (W(), G("p", bf, [
          R[29] || (R[29] = ye("Total cetak ulang: ", -1)),
          C("strong", null, Y(b.value) + " label", 1)
        ])) : (W(), G("p", yf, Y(i.value === "append" ? "Masukkan jumlah label lanjutan 1–10.000." : i.value === "specific" ? p.value === "range" ? "Pilih nomor awal dan akhir rentang label untuk dicetak ulang." : "Pilih satu nomor label untuk dicetak ulang." : "Masukkan jumlah ekstra bulat yang valid; batas 10.000 label per cetakan."), 1)),
        C("div", wf, [
          C("button", {
            class: "btn",
            disabled: o.value,
            onClick: q
          }, "Nanti saja", 8, vf),
          C("button", {
            class: "btn btn-primary",
            disabled: !y.value || o.value,
            onClick: R[7] || (R[7] = (D) => j())
          }, Y(o.value ? "Memproses…" : "Ya, Cetak Label"), 9, kf)
        ])
      ], 544),
      C("dialog", {
        ref_key: "errorDialog",
        ref: r,
        class: "dialog error-dialog",
        "aria-labelledby": "wo-label-error-title",
        onCancel: Pn(H, ["prevent"]),
        onClick: Pn(H, ["self"])
      }, [
        R[31] || (R[31] = C("div", {
          class: "error-dialog-icon",
          "aria-hidden": "true"
        }, "!", -1)),
        C("h2", xf, Y(s.value?.title), 1),
        C("p", _f, Y(s.value?.message), 1),
        s.value?.details?.length ? (W(), G("ul", Sf, [
          (W(!0), G(fe, null, ze(s.value.details, (D) => (W(), G("li", { key: D }, Y(D), 1))), 128))
        ])) : Me("", !0),
        C("div", Cf, [
          C("button", {
            ref_key: "errorClose",
            ref: n,
            class: "btn btn-primary",
            onClick: H
          }, "Tutup", 512)
        ])
      ], 544)
    ], 64));
  }
}, Ef = /* @__PURE__ */ ll(Af, [["__scopeId", "data-v-0f74b8cc"]]);
function Pf({ selected: e = "", printers: t = [], defaultPrinter: r = "", loaded: n = !1, lastPrinted: s = "" } = {}) {
  const a = e || r;
  return a ? n && t.includes(a) ? { name: a, detail: "Terdeteksi oleh QZ Tray. Status fisik online/offline belum diperiksa." } : s === a ? { name: a, detail: "Tujuan cetak TEST terakhir. Pengiriman job bukan konfirmasi hasil cetak fisik." } : { name: a, detail: n ? "Belum terdeteksi dalam daftar QZ Tray. Periksa printer atau muat ulang daftar." : "Nama tersimpan; belum diverifikasi oleh QZ Tray." } : {
    name: "Belum diketahui",
    detail: n ? "Printer default sistem belum tersedia. Pilih printer dari daftar." : "Klik Hubungkan / muat printer untuk melihat nama printer."
  };
}
const Tf = {
  class: "panel settings-panel pqr-layout",
  "aria-labelledby": "pqr-layout-title"
}, Mf = { class: "panel-head" }, Lf = { class: "p-ico" }, $f = { class: "panel-body" }, Rf = { class: "settings-block" }, If = { class: "settings-control" }, Nf = { class: "form-grid cols2" }, Of = { class: "field" }, Ff = ["value"], Bf = {
  key: 0,
  class: "field"
}, qf = ["value"], Df = {
  key: 1,
  class: "field"
}, Uf = { value: "" }, zf = ["value"], Hf = {
  key: 2,
  class: "field"
}, jf = { for: "pqr-qzTimeout" }, Vf = ["min", "max", "step"], Wf = {
  class: "settings-note",
  "data-label-printer-destination": "",
  "aria-live": "polite"
}, Kf = {
  key: 1,
  class: "settings-note",
  "aria-live": "polite"
}, Gf = {
  key: 2,
  class: "settings-note",
  "aria-live": "polite"
}, Jf = { class: "pqr-layout-actions" }, Qf = ["disabled"], Xf = ["disabled"], Yf = { class: "settings-block" }, Zf = { class: "settings-control" }, ed = { class: "form-grid cols2" }, td = ["for"], nd = ["id"], rd = ["id", "onUpdate:modelValue", "min", "max", "step"], od = { class: "hint" }, sd = { class: "settings-block" }, id = { class: "settings-control" }, ld = { class: "form-grid cols2" }, ad = ["for"], ud = ["id", "onUpdate:modelValue", "min", "max", "step"], cd = { class: "settings-block" }, fd = { class: "settings-control" }, dd = { class: "form-grid cols2" }, hd = ["for"], pd = ["id", "onUpdate:modelValue", "min", "max", "step"], gd = { class: "field" }, md = ["value"], bd = { class: "field" }, yd = ["for"], wd = ["id", "min", "max", "step"], vd = { class: "field" }, kd = { class: "field wide" }, xd = {
  key: 0,
  class: "settings-alerts"
}, _d = { class: "panel-foot" }, Sd = ["disabled"], Cd = ["disabled"], Ad = {
  __name: "LabelLayoutSettings",
  setup(e) {
    const t = /* @__PURE__ */ ce(lr() || { ...Lt }), r = nt(() => Ae(t.value)), n = /* @__PURE__ */ ce([]), s = /* @__PURE__ */ ce(""), a = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(""), i = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(""), u = /* @__PURE__ */ ce(!1), c = nt(() => [...new Set([t.value.printer, ...n.value].filter(Boolean))]), f = nt(() => Pf({
      selected: t.value.printer,
      printers: n.value,
      defaultPrinter: s.value,
      loaded: a.value,
      lastPrinted: o.value
    })), p = zt.filter((S) => ["leftX", "leftY", "qrSize"].includes(S.key)), h = zt.filter((S) => ["rightX", "rightY", "textWidth", "prefixFontSize", "fontSize", "productFontSize", "lineHeight", "nameLines"].includes(S.key)), m = zt.find((S) => S.key === "qzTimeout"), w = zt.find((S) => S.key === "cornerFontSize"), $ = zt.filter((S) => S !== m && S !== w && !p.includes(S) && !h.includes(S));
    async function A(S, b) {
      if (!i.value) {
        i.value = !0, l.value = "", u.value = !1;
        try {
          await S(), l.value = b;
        } catch (y) {
          u.value = !0, l.value = y.message || "Pengaturan label gagal.";
        } finally {
          i.value = !1;
        }
      }
    }
    function v() {
      A(() => {
        t.value = Lc(t.value);
      }, "Pengaturan label disimpan di perangkat ini.");
    }
    function k() {
      A(() => {
        $c(), t.value = { ...Lt };
      }, "Kembali menggunakan default ZPL asli.");
    }
    function x() {
      r.value.printMethod === "qz" && A(async () => {
        try {
          const S = await Vc(r.value);
          n.value = S.printers, s.value = S.defaultPrinter, a.value = !0;
        } catch (S) {
          throw n.value = [], s.value = "", a.value = !1, o.value = "", S;
        }
      }, "Daftar printer diperbarui.");
    }
    function B() {
      const S = r.value.printMethod;
      A(async () => {
        const y = r.value, L = await Wc(y);
        o.value = L, y.printMethod === "qz" && !y.printer && (s.value = L);
      }, S === "rawbt" ? "Pop-up cetak TEST RawBT dibuka. Tidak ada serial produksi yang dibuat." : S === "browser" ? "Dialog cetak TEST browser dibuka. Tidak ada serial produksi yang dibuat." : "Label TEST dikirim. Tidak ada serial produksi yang dibuat.");
    }
    return Li(x), (S, b) => (W(), G("section", Tf, [
      C("div", Mf, [
        C("span", Lf, [
          Ce(oe(Gu), {
            size: 15,
            "stroke-width": 1.9
          })
        ]),
        b[9] || (b[9] = C("h2", { id: "pqr-layout-title" }, "Pengaturan layout label", -1)),
        b[10] || (b[10] = C("span", { class: "lead" }, "Khusus browser dan perangkat ini.", -1))
      ]),
      C("div", $f, [
        C("div", Rf, [
          b[17] || (b[17] = C("div", { class: "settings-block-head" }, [
            C("h3", null, "Printer label"),
            C("p", { class: "hint" }, "Daftar printer dimuat otomatis saat pengaturan dibuka. Gunakan printer ZPL. Cetak TEST hanya untuk memeriksa layout dengan data contoh, tanpa Work Order.")
          ], -1)),
          C("div", If, [
            C("div", Nf, [
              C("div", Of, [
                b[11] || (b[11] = C("label", { for: "pqr-printMethod" }, "Metode cetak", -1)),
                pe(C("select", {
                  id: "pqr-printMethod",
                  "onUpdate:modelValue": b[0] || (b[0] = (y) => t.value.printMethod = y),
                  class: "input"
                }, [
                  (W(!0), G(fe, null, ze(oe(Pc), (y) => (W(), G("option", {
                    key: y.value,
                    value: y.value
                  }, Y(y.label), 9, Ff))), 128))
                ], 512), [
                  [He, t.value.printMethod]
                ])
              ]),
              t.value.printMethod === "rawbt" ? (W(), G("div", Bf, [
                b[12] || (b[12] = C("label", { for: "pqr-rawbtLang" }, "Bahasa printer", -1)),
                pe(C("select", {
                  id: "pqr-rawbtLang",
                  "onUpdate:modelValue": b[1] || (b[1] = (y) => t.value.rawbtLang = y),
                  class: "input"
                }, [
                  (W(!0), G(fe, null, ze(oe(Tc), (y) => (W(), G("option", {
                    key: y.value,
                    value: y.value
                  }, Y(y.label), 9, qf))), 128))
                ], 512), [
                  [He, t.value.rawbtLang]
                ])
              ])) : Me("", !0),
              t.value.printMethod === "qz" ? (W(), G("div", Df, [
                b[13] || (b[13] = C("label", { for: "pqr-printer" }, "Printer label", -1)),
                pe(C("select", {
                  id: "pqr-printer",
                  "onUpdate:modelValue": b[2] || (b[2] = (y) => t.value.printer = y),
                  class: "input"
                }, [
                  C("option", Uf, Y(s.value ? `Default sistem — ${s.value}` : "Printer default sistem (nama belum dimuat)"), 1),
                  (W(!0), G(fe, null, ze(c.value, (y) => (W(), G("option", {
                    key: y,
                    value: y
                  }, Y(y) + Y(a.value && !n.value.includes(y) ? " — belum terdeteksi" : ""), 9, zf))), 128))
                ], 512), [
                  [He, t.value.printer]
                ])
              ])) : Me("", !0),
              t.value.printMethod === "qz" ? (W(), G("div", Hf, [
                C("label", jf, Y(oe(m).label), 1),
                pe(C("input", {
                  id: "pqr-qzTimeout",
                  "onUpdate:modelValue": b[3] || (b[3] = (y) => t.value.qzTimeout = y),
                  class: "input",
                  type: "number",
                  min: oe(m).min,
                  max: oe(m).max,
                  step: oe(m).step,
                  "aria-describedby": "pqr-timeout-note"
                }, null, 8, Vf), [
                  [
                    vt,
                    t.value.qzTimeout,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : Me("", !0)
            ]),
            t.value.printMethod === "qz" ? (W(), G(fe, { key: 0 }, [
              b[16] || (b[16] = C("p", {
                id: "pqr-timeout-note",
                class: "hint"
              }, "1–60 detik; default 8. Batas menunggu koneksi QZ, bukan durasi cetak fisik. Simpan agar dipakai saat cetak Work Order. Jika koneksi gagal atau timeout, cetak Work Order beralih ke dialog cetak browser.", -1)),
              C("p", Wf, [
                b[14] || (b[14] = ye("Printer tujuan: ", -1)),
                C("strong", null, Y(f.value.name), 1),
                b[15] || (b[15] = C("br", null, null, -1)),
                ye(Y(f.value.detail), 1)
              ])
            ], 64)) : t.value.printMethod === "rawbt" ? (W(), G("p", Kf, "Cetak langsung dari HP Android ke printer thermal Bluetooth melalui aplikasi RawBT. Simpan pengaturan ini agar tombol cetak Work Order langsung membuka RawBT.")) : (W(), G("p", Gf, "Membuka dialog cetak browser atau layanan cetak perangkat ini.")),
            C("div", Jf, [
              t.value.printMethod === "qz" ? (W(), G("button", {
                key: 0,
                type: "button",
                class: "btn",
                disabled: i.value,
                onClick: x
              }, "Muat ulang printer", 8, Qf)) : Me("", !0),
              C("button", {
                type: "button",
                class: "btn",
                disabled: i.value,
                onClick: B
              }, "Cetak label TEST", 8, Xf)
            ])
          ])
        ]),
        C("div", Yf, [
          b[20] || (b[20] = C("div", { class: "settings-block-head" }, [
            C("h3", null, "Ukuran dan media"),
            C("p", { class: "hint" }, "Dasar ZPL asli: 2 kolom, ^PW800, ^LL160, 203 DPI. Pengaturan ini hanya untuk penyesuaian.")
          ], -1)),
          C("div", Zf, [
            C("div", ed, [
              (W(!0), G(fe, null, ze(oe($), (y) => (W(), G("div", {
                key: y.key,
                class: "field"
              }, [
                C("label", {
                  for: `pqr-${y.key}`
                }, Y(y.label), 9, td),
                y.key === "dpi" ? pe((W(), G("select", {
                  key: 0,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": b[4] || (b[4] = (L) => t.value.dpi = L),
                  class: "input"
                }, [...b[18] || (b[18] = [
                  C("option", { value: 203 }, "203", -1),
                  C("option", { value: 300 }, "300", -1),
                  C("option", { value: 600 }, "600", -1)
                ])], 8, nd)), [
                  [
                    He,
                    t.value.dpi,
                    void 0,
                    { number: !0 }
                  ]
                ]) : pe((W(), G("input", {
                  key: 1,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, rd)), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            C("p", od, "Lebar media: " + Y(r.value.width * r.value.columns + r.value.gap * (r.value.columns - 1)) + " mm.", 1),
            b[19] || (b[19] = C("p", { class: "settings-note" }, "Margin tambahan 0 mempertahankan posisi asli. Pengaturan konten kiri/kanan di bawah berlaku di dalam setiap label, bukan untuk membedakan dua kolom cetak. Samakan ukuran media dan sensor gap di printer.", -1))
          ])
        ]),
        C("div", sd, [
          b[22] || (b[22] = C("div", { class: "settings-block-head" }, [
            C("h3", null, "Konten kiri — QR"),
            C("p", { class: "hint" }, 'Atur posisi dan ukuran QR tanpa menggeser konten kanan. QR selalu dicetak dengan identitas serial yang sama. Kotak "adonan ke" di kiri atas ikut bergeser bersama QR.')
          ], -1)),
          C("div", id, [
            C("div", ld, [
              (W(!0), G(fe, null, ze(oe(p), (y) => (W(), G("div", {
                key: y.key,
                class: "field"
              }, [
                C("label", {
                  for: `pqr-${y.key}`
                }, Y(y.label), 9, ad),
                pe(C("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, ud), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            b[21] || (b[21] = C("p", { class: "settings-note" }, "Geser 0 memakai posisi ZPL asli. Nilai negatif menggeser ke kiri/atas, positif ke kanan/bawah; posisi tidak melewati titik nol media. QR acuan 16 memakai magnifikasi 4 pada 203 DPI. Perbesar area label bila konten terpotong.", -1))
          ])
        ]),
        C("div", cd, [
          b[28] || (b[28] = C("div", { class: "settings-block-head" }, [
            C("h3", null, "Konten kanan — Teks"),
            C("p", { class: "hint" }, "Atur blok prefix, nama produk, SKU, MFG, EXP, footer dan nomor urut secara terpisah dari QR. Nama produk tetap dicetak.")
          ], -1)),
          C("div", fd, [
            C("div", dd, [
              (W(!0), G(fe, null, ze(oe(h), (y) => (W(), G("div", {
                key: y.key,
                class: "field"
              }, [
                C("label", {
                  for: `pqr-${y.key}`
                }, Y(y.label), 9, hd),
                pe(C("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, pd), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128)),
              C("div", gd, [
                b[23] || (b[23] = C("label", { for: "pqr-font" }, "Font nomor pojok", -1)),
                pe(C("select", {
                  id: "pqr-font",
                  "onUpdate:modelValue": b[5] || (b[5] = (y) => t.value.font = y),
                  class: "input"
                }, [
                  (W(!0), G(fe, null, ze(oe(Mc), (y) => (W(), G("option", {
                    key: y.value,
                    value: y.value
                  }, Y(y.label), 9, md))), 128))
                ], 512), [
                  [He, t.value.font]
                ])
              ]),
              C("div", bd, [
                C("label", {
                  for: `pqr-${oe(w).key}`
                }, Y(oe(w).label), 9, yd),
                pe(C("input", {
                  id: `pqr-${oe(w).key}`,
                  "onUpdate:modelValue": b[6] || (b[6] = (y) => t.value[oe(w).key] = y),
                  class: "input",
                  type: "number",
                  min: oe(w).min,
                  max: oe(w).max,
                  step: oe(w).step
                }, null, 8, wd), [
                  [
                    vt,
                    t.value[oe(w).key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              C("div", vd, [
                b[25] || (b[25] = C("label", { for: "pqr-align" }, "Perataan teks", -1)),
                pe(C("select", {
                  id: "pqr-align",
                  "onUpdate:modelValue": b[7] || (b[7] = (y) => t.value.align = y),
                  class: "input"
                }, [...b[24] || (b[24] = [
                  C("option", { value: "left" }, "Kiri", -1),
                  C("option", { value: "center" }, "Tengah", -1),
                  C("option", { value: "right" }, "Kanan", -1)
                ])], 512), [
                  [He, t.value.align]
                ])
              ]),
              C("div", kd, [
                b[26] || (b[26] = C("label", { for: "pqr-footer" }, "Footer", -1)),
                pe(C("input", {
                  id: "pqr-footer",
                  "onUpdate:modelValue": b[8] || (b[8] = (y) => t.value.footer = y),
                  maxlength: "100",
                  class: "input"
                }, null, 512), [
                  [vt, t.value.footer]
                ])
              ])
            ]),
            b[27] || (b[27] = C("p", { class: "settings-note" }, "Lebar 0 mengikuti sisa area label; ukuran prefix 0 mengikuti font asli. Jumlah baris nama menambah ruang sebelum SKU/MFG/EXP. Geser teks juga memindahkan nomor urut, tanpa menggeser QR. Periksa hasil penyesuaian dengan cetak TEST.", -1))
          ])
        ])
      ]),
      l.value ? (W(), G("div", xd, [
        C("p", {
          role: "status",
          class: Yn(u.value ? "err" : "hint")
        }, Y(l.value), 3)
      ])) : Me("", !0),
      C("div", _d, [
        C("button", {
          type: "button",
          class: "btn btn-primary",
          disabled: i.value,
          onClick: v
        }, "Simpan layout label", 8, Sd),
        C("button", {
          type: "button",
          class: "btn",
          disabled: i.value,
          onClick: k
        }, "Pulihkan default ZPL", 8, Cd)
      ])
    ]));
  }
}, Ed = "[data-product-qr-slot]";
let Ks = !1;
function Pd({ detail: e }) {
  const { workOrder: t, stage: r } = e || {};
  t?.id && (r === "prepacking" && !t.skipPrepacking || r === "postpacking" && t.skipPrepacking) && il(
    t.id,
    sl(t),
    r === "prepacking" ? "Pre-Packing" : "Post-Packing"
  );
}
function Td() {
  if (Ks) return;
  Ks = !0;
  const e = document.createElement("link");
  e.rel = "stylesheet";
  const t = new URL(
    /* @vite-ignore */
    "./runtime.css",
    import.meta.url
  );
  t.search = new URL(import.meta.url).search, e.href = t.href, document.head.appendChild(e);
  const r = document.createElement("div");
  r.dataset.productQrDialogs = "", document.body.appendChild(r), us(Ef).mount(r);
  const n = /* @__PURE__ */ new Map();
  function s() {
    for (const [o, i] of n)
      o.isConnected || (i.app.unmount(), n.delete(o));
    for (const o of document.querySelectorAll(Ed)) {
      const i = o.dataset.productQrSlot;
      if (!["actions", "settings"].includes(i)) continue;
      const l = o.dataset.workOrder || "{}";
      let u = n.get(o);
      if (u?.value === l) continue;
      let c;
      try {
        c = JSON.parse(l);
      } catch {
        continue;
      }
      if (u)
        u.value = l, u.state.workOrder = c;
      else {
        const f = /* @__PURE__ */ yi({ workOrder: c }), p = us({ render: () => i === "settings" ? pn(Ad) : pn(Yu, { workOrder: f.workOrder }) });
        u = { app: p, state: f, value: l }, n.set(o, u), p.mount(o);
      }
    }
  }
  new MutationObserver(s).observe(document.body, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["data-work-order", "data-product-qr-slot"]
  }), window.addEventListener("production:packing-saved", Pd), s();
}
export {
  Pd as onPackingSaved,
  Td as start
};
