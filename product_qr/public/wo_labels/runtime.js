// @__NO_SIDE_EFFECTS__
function ao(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const r of e.split(",")) t[r] = 1;
  return (r) => r in t;
}
const ae = {}, Tt = [], ot = () => {
}, Wi = () => !1, Wn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Gn = (e) => e.startsWith("onUpdate:"), ke = Object.assign, uo = (e, t) => {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}, bl = Object.prototype.hasOwnProperty, ee = (e, t) => bl.call(e, t), J = Array.isArray, kt = (e) => gn(e) === "[object Map]", Nt = (e) => gn(e) === "[object Set]", Lo = (e) => gn(e) === "[object Date]", Y = (e) => typeof e == "function", de = (e) => typeof e == "string", it = (e) => typeof e == "symbol", ie = (e) => e !== null && typeof e == "object", Gi = (e) => (ie(e) || Y(e)) && Y(e.then) && Y(e.catch), Ji = Object.prototype.toString, gn = (e) => Ji.call(e), yl = (e) => gn(e).slice(8, -1), Qi = (e) => gn(e) === "[object Object]", co = (e) => de(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ ao(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Jn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((r) => t[r] || (t[r] = e(r)));
}, wl = /-\w/g, ze = Jn(
  (e) => e.replace(wl, (t) => t.slice(1).toUpperCase())
), vl = /\B([A-Z])/g, Ot = Jn(
  (e) => e.replace(vl, "-$1").toLowerCase()
), Yi = Jn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ar = Jn(
  (e) => e ? `on${Yi(e)}` : ""
), rt = (e, t) => !Object.is(e, t), Ln = (e, ...t) => {
  for (let r = 0; r < e.length; r++)
    e[r](...t);
}, Xi = (e, t, r, n = !1) => {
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
const Yn = () => Ro || (Ro = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function fo(e) {
  if (J(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r], i = de(n) ? Sl(n) : fo(n);
      if (i)
        for (const a in i)
          t[a] = i[a];
    }
    return t;
  } else if (de(e) || ie(e))
    return e;
}
const kl = /;(?![^(]*\))/g, xl = /:([^]+)/, _l = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Sl(e) {
  const t = {};
  return e.replace(_l, (r) => r.startsWith("/*") ? "" : r).split(kl).forEach((r) => {
    if (r) {
      const n = r.split(xl);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Xn(e) {
  let t = "";
  if (de(e))
    t = e;
  else if (J(e))
    for (let r = 0; r < e.length; r++) {
      const n = Xn(e[r]);
      n && (t += n + " ");
    }
  else if (ie(e))
    for (const r in e)
      e[r] && (t += r + " ");
  return t.trim();
}
const Cl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", El = /* @__PURE__ */ ao(Cl);
function Zi(e) {
  return !!e || e === "";
}
function Al(e, t, r) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let i = 0; n && i < e.length; i++)
    n = _t(e[i], t[i], r);
  return n;
}
function Io(e, t, r) {
  if (e.size !== t.size) return !1;
  const n = Array.from(t), i = new Uint8Array(n.length);
  for (const a of e) {
    let o = -1;
    for (let s = 0; s < n.length; s++)
      if (!i[s] && _t(a, n[s], r)) {
        o = s;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function Pl(e, t, r) {
  let n = kt(e), i = kt(t);
  if (n || i || (n = Nt(e), i = Nt(t), n || i))
    return n && i ? Io(e, t, r) : !1;
  const a = Object.keys(e).length, o = Object.keys(t).length;
  if (a !== o)
    return !1;
  for (const s in e) {
    const l = e.hasOwnProperty(s), u = t.hasOwnProperty(s);
    if (l && !u || !l && u || !_t(e[s], t[s], r))
      return !1;
  }
  return String(e) === String(t);
}
function No(e, t, r, n) {
  r || (r = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, a] = r;
  if (i.has(e) || a.has(t))
    return i.get(e) === t && a.get(t) === e;
  i.set(e, t), a.set(t, e);
  const o = n(e, t, r);
  return i.delete(e), a.delete(t), o;
}
function _t(e, t, r) {
  if (e === t) return !0;
  let n = Lo(e), i = Lo(t);
  return n || i ? n && i ? e.getTime() === t.getTime() : !1 : (n = it(e), i = it(t), n || i ? e === t : (n = J(e), i = J(t), n || i ? n && i ? No(e, t, r, Al) : !1 : (n = ie(e), i = ie(t), n || i ? !n || !i ? !1 : No(e, t, r, Pl) : String(e) === String(t))));
}
function Tl(e, t) {
  return e.findIndex((r) => _t(r, t));
}
const es = (e) => !!(e && e.__v_isRef === !0), X = (e) => de(e) ? e : e == null ? "" : J(e) || ie(e) && (e.toString === Ji || !Y(e.toString)) ? es(e) ? X(e.value) : JSON.stringify(e, ts, 2) : String(e), ts = (e, t) => es(t) ? ts(e, t.value) : kt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (r, [n, i], a) => (r[ur(n, a) + " =>"] = i, r),
    {}
  )
} : Nt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((r) => ur(r))
} : it(t) ? ur(t) : ie(t) && !J(t) && !Qi(t) ? String(t) : t, ur = (e, t = "") => {
  var r;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    it(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e
  );
};
let me;
class Ml {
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
        const i = this.scopes.slice();
        for (t = 0, r = i.length; t < r; t++)
          i[t].resume();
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
        const i = this.scopes.slice();
        for (r = 0, n = i.length; r < n; r++)
          i[r].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ll() {
  return me;
}
let ue;
const cr = /* @__PURE__ */ new WeakSet();
class ns {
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || os(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Oo(this), is(this);
    const t = ue, r = Ve;
    ue = this, Ve = !0;
    try {
      return this.fn();
    } finally {
      ss(this), ue = t, Ve = r, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        go(t);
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
let rs = 0, en, tn;
function os(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = tn, tn = e;
    return;
  }
  e.next = en, en = e;
}
function ho() {
  rs++;
}
function po() {
  if (--rs > 0)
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
function is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ss(e) {
  let t, r = e.depsTail, n = r;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === r && (r = i), go(n), Rl(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = r;
}
function Jr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ls(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ls(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ln) || (e.globalVersion = ln, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Jr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, r = ue, n = Ve;
  ue = e, Ve = !0;
  try {
    is(e);
    const i = e.fn(e._value);
    (t.version === 0 || rt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ue = r, Ve = n, ss(e), e.flags &= -3;
  }
}
function go(e, t = !1) {
  const { dep: r, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), r.subs === e && (r.subs = n, !n && r.computed)) {
    r.computed.flags &= -5;
    for (let a = r.computed.deps; a; a = a.nextDep)
      go(a, !0);
  }
  !t && !--r.sc && r.map && r.map.delete(r.key);
}
function Rl(e) {
  const { prevDep: t, nextDep: r } = e;
  t && (t.nextDep = r, e.prevDep = void 0), r && (r.prevDep = t, e.nextDep = void 0);
}
let Ve = !0;
const as = [];
function st() {
  as.push(Ve), Ve = !1;
}
function lt() {
  const e = as.pop();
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
class mo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ve || ue === this.computed)
      return;
    let r = this.activeLink;
    if (r === void 0 || r.sub !== ue)
      r = this.activeLink = new Il(ue, this), ue.deps ? (r.prevDep = ue.depsTail, ue.depsTail.nextDep = r, ue.depsTail = r) : ue.deps = ue.depsTail = r, us(r);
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
    ho();
    try {
      for (let r = this.subs; r; r = r.prevSub)
        r.sub.notify() && r.sub.dep.notify();
    } finally {
      po();
    }
  }
}
function us(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        us(n);
    }
    const r = e.dep.subs;
    r !== e && (e.prevSub = r, r && (r.nextSub = e)), e.dep.subs = e;
  }
}
const Qr = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ Symbol(
  ""
), Yr = /* @__PURE__ */ Symbol(
  ""
), an = /* @__PURE__ */ Symbol(
  ""
);
function we(e, t, r) {
  if (Ve && ue) {
    let n = Qr.get(e);
    n || Qr.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(r);
    i || (n.set(r, i = new mo()), i.map = n, i.key = r), i.track();
  }
}
function ht(e, t, r, n, i, a) {
  const o = Qr.get(e);
  if (!o) {
    ln++;
    return;
  }
  const s = (l) => {
    l && l.trigger();
  };
  if (ho(), t === "clear")
    o.forEach(s);
  else {
    const l = J(e), u = l && co(r);
    if (l && r === "length") {
      const c = Number(n);
      o.forEach((f, h) => {
        (h === "length" || h === an || !it(h) && h >= c) && s(f);
      });
    } else
      switch ((r !== void 0 || o.has(void 0)) && s(o.get(r)), u && s(o.get(an)), t) {
        case "add":
          l ? u && s(o.get("length")) : (s(o.get(Rt)), kt(e) && s(o.get(Yr)));
          break;
        case "delete":
          l || (s(o.get(Rt)), kt(e) && s(o.get(Yr)));
          break;
        case "set":
          kt(e) && s(o.get(Rt));
          break;
      }
  }
  po();
}
function Bt(e) {
  const t = /* @__PURE__ */ te(e);
  return t === e || (we(t, "iterate", an), /* @__PURE__ */ Be(e)) ? t : /* @__PURE__ */ at(e) ? /* @__PURE__ */ xt(e) ? t.map((r) => St(De(r))) : t.map(St) : t.map(De);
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
    return Bt(this).concat(
      ...e.map((t) => J(t) ? Bt(t) : t)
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
    return Bt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return dr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ct(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Wt(this, "pop");
  },
  push(...e) {
    return Wt(this, "push", e);
  },
  reduce(e, ...t) {
    return Fo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Fo(this, "reduceRight", e, t);
  },
  shift() {
    return Wt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ct(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Wt(this, "splice", e);
  },
  toReversed() {
    return Bt(this).toReversed();
  },
  toSorted(e) {
    return Bt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Bt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Wt(this, "unshift", e);
  },
  values() {
    return fr(this, "values", (e) => Ze(this, e));
  }
};
function fr(e, t, r) {
  const n = Zn(e), i = n[t], a = i.call(n);
  if (n !== e && !/* @__PURE__ */ Be(e)) {
    if (a[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(a));
      return o.next = () => $o(a.next(), r), i !== cs[t] && Object.defineProperties(o, {
        return: {
          get() {
            const s = a.return;
            return typeof s == "function" ? s.bind(a) : s;
          }
        },
        throw: {
          get() {
            const s = a.throw;
            return typeof s == "function" ? s.bind(a) : s;
          }
        }
      }), o;
    }
    a._next = a.next, a.next = () => $o(a._next(), r);
  }
  return a;
}
function $o(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const cs = Array.prototype;
function ct(e, t, r, n, i, a) {
  const o = Zn(e), s = o !== e && !/* @__PURE__ */ Be(e), l = o[t];
  if (l !== cs[t]) {
    const f = l.apply(e, a);
    return s ? De(f) : f;
  }
  let u = r;
  o !== e && (s ? u = function(f, h) {
    return r.call(this, Ze(e, f), h, e);
  } : r.length > 2 && (u = function(f, h) {
    return r.call(this, f, h, e);
  }));
  const c = l.call(o, u, n);
  return s && i ? i(c) : c;
}
function Fo(e, t, r, n) {
  const i = Zn(e), a = i !== e && !/* @__PURE__ */ Be(e);
  let o = r, s = !1;
  i !== e && (a ? (s = n.length === 0, o = function(u, c, f) {
    return s && (s = !1, u = Ze(e, u)), r.call(this, u, Ze(e, c), f, e);
  }) : r.length > 3 && (o = function(u, c, f) {
    return r.call(this, u, c, f, e);
  }));
  const l = i[t](o, ...n);
  return s ? Ze(e, l) : l;
}
function dr(e, t, r) {
  const n = /* @__PURE__ */ te(e);
  we(n, "iterate", an);
  const i = n[t](...r);
  return (i === -1 || i === !1) && /* @__PURE__ */ wo(r[0]) ? (r[0] = /* @__PURE__ */ te(r[0]), n[t](...r)) : i;
}
function Wt(e, t, r = []) {
  st(), ho();
  const n = (/* @__PURE__ */ te(e))[t].apply(e, r);
  return po(), lt(), n;
}
const Ol = /* @__PURE__ */ ao("__proto__,__v_isRef,__isVue"), fs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(it)
);
function $l(e) {
  it(e) || (e = String(e));
  const t = /* @__PURE__ */ te(this);
  return we(t, "has", e), t.hasOwnProperty(e);
}
class ds {
  constructor(t = !1, r = !1) {
    this._isReadonly = t, this._isShallow = r;
  }
  get(t, r, n) {
    if (r === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, a = this._isShallow;
    if (r === "__v_isReactive")
      return !i;
    if (r === "__v_isReadonly")
      return i;
    if (r === "__v_isShallow")
      return a;
    if (r === "__v_raw")
      return n === (i ? a ? Kl : ms : a ? gs : ps).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const o = J(t);
    if (!i) {
      let l;
      if (o && (l = Nl[r]))
        return l;
      if (r === "hasOwnProperty")
        return $l;
    }
    const s = Reflect.get(
      t,
      r,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ve(t) ? t : n
    );
    if ((it(r) ? fs.has(r) : Ol(r)) || (i || we(t, "get", r), a))
      return s;
    if (/* @__PURE__ */ ve(s)) {
      const l = o && co(r) ? s : s.value;
      return i && ie(l) ? /* @__PURE__ */ Zr(l) : l;
    }
    return ie(s) ? i ? /* @__PURE__ */ Zr(s) : /* @__PURE__ */ er(s) : s;
  }
}
class hs extends ds {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, r, n, i) {
    let a = t[r];
    const o = J(t) && co(r);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ at(a);
      if (!/* @__PURE__ */ Be(n) && !/* @__PURE__ */ at(n) && (a = /* @__PURE__ */ te(a), n = /* @__PURE__ */ te(n)), !o && /* @__PURE__ */ ve(a) && !/* @__PURE__ */ ve(n))
        return u || (a.value = n), !0;
    }
    const s = o ? Number(r) < t.length : ee(t, r), l = Reflect.set(
      t,
      r,
      n,
      /* @__PURE__ */ ve(t) ? t : i
    );
    return t === /* @__PURE__ */ te(i) && l && (s ? rt(n, a) && ht(t, "set", r, n) : ht(t, "add", r, n)), l;
  }
  deleteProperty(t, r) {
    const n = ee(t, r);
    t[r];
    const i = Reflect.deleteProperty(t, r);
    return i && n && ht(t, "delete", r, void 0), i;
  }
  has(t, r) {
    const n = Reflect.has(t, r);
    return (!it(r) || !fs.has(r)) && we(t, "has", r), n;
  }
  ownKeys(t) {
    return we(
      t,
      "iterate",
      J(t) ? "length" : Rt
    ), Reflect.ownKeys(t);
  }
}
class Fl extends ds {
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
const ql = /* @__PURE__ */ new hs(), Bl = /* @__PURE__ */ new Fl(), Dl = /* @__PURE__ */ new hs(!0);
const Xr = (e) => e, _n = (e) => Reflect.getPrototypeOf(e);
function Ul(e, t, r) {
  return function(...n) {
    const i = this.__v_raw, a = /* @__PURE__ */ te(i), o = kt(a), s = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...n), c = r ? Xr : t ? St : De;
    return !t && we(
      a,
      "iterate",
      l ? Yr : Rt
    ), ke(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: f, done: h } = u.next();
          return h ? { value: f, done: h } : {
            value: s ? [c(f[0]), c(f[1])] : c(f),
            done: h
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
function jl(e, t) {
  const r = {
    get(i) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), s = /* @__PURE__ */ te(i);
      e || (rt(i, s) && we(o, "get", i), we(o, "get", s));
      const { has: l } = _n(o), u = t ? Xr : e ? St : De;
      if (l.call(o, i))
        return u(a.get(i));
      if (l.call(o, s))
        return u(a.get(s));
      a !== o && a.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && we(/* @__PURE__ */ te(i), "iterate", Rt), i.size;
    },
    has(i) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), s = /* @__PURE__ */ te(i);
      return e || (rt(i, s) && we(o, "has", i), we(o, "has", s)), i === s ? a.has(i) : a.has(i) || a.has(s);
    },
    forEach(i, a) {
      const o = this, s = o.__v_raw, l = /* @__PURE__ */ te(s), u = t ? Xr : e ? St : De;
      return !e && we(l, "iterate", Rt), s.forEach((c, f) => i.call(a, u(c), u(f), o));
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
      add(i) {
        const a = /* @__PURE__ */ te(this), o = _n(a), s = /* @__PURE__ */ te(i), l = !t && !/* @__PURE__ */ Be(i) && !/* @__PURE__ */ at(i) ? s : i;
        return o.has.call(a, l) || rt(i, l) && o.has.call(a, i) || rt(s, l) && o.has.call(a, s) || (a.add(l), ht(a, "add", l, l)), this;
      },
      set(i, a) {
        !t && !/* @__PURE__ */ Be(a) && !/* @__PURE__ */ at(a) && (a = /* @__PURE__ */ te(a));
        const o = /* @__PURE__ */ te(this), { has: s, get: l } = _n(o);
        let u = s.call(o, i);
        u || (i = /* @__PURE__ */ te(i), u = s.call(o, i));
        const c = l.call(o, i);
        return o.set(i, a), u ? rt(a, c) && ht(o, "set", i, a) : ht(o, "add", i, a), this;
      },
      delete(i) {
        const a = /* @__PURE__ */ te(this), { has: o, get: s } = _n(a);
        let l = o.call(a, i);
        l || (i = /* @__PURE__ */ te(i), l = o.call(a, i)), s && s.call(a, i);
        const u = a.delete(i);
        return l && ht(a, "delete", i, void 0), u;
      },
      clear() {
        const i = /* @__PURE__ */ te(this), a = i.size !== 0, o = i.clear();
        return a && ht(
          i,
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
  ].forEach((i) => {
    r[i] = Ul(i, e, t);
  }), r;
}
function bo(e, t) {
  const r = jl(e, t);
  return (n, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? n : Reflect.get(
    ee(r, i) && i in n ? r : n,
    i,
    a
  );
}
const Hl = {
  get: /* @__PURE__ */ bo(!1, !1)
}, zl = {
  get: /* @__PURE__ */ bo(!1, !0)
}, Vl = {
  get: /* @__PURE__ */ bo(!0, !1)
};
const ps = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), Kl = /* @__PURE__ */ new WeakMap();
function Wl(e) {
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
  return /* @__PURE__ */ at(e) ? e : yo(
    e,
    !1,
    ql,
    Hl,
    ps
  );
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  return yo(
    e,
    !1,
    Dl,
    zl,
    gs
  );
}
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  return yo(
    e,
    !0,
    Bl,
    Vl,
    ms
  );
}
function yo(e, t, r, n, i) {
  if (!ie(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const a = i.get(e);
  if (a)
    return a;
  const o = Wl(yl(e));
  if (o === 0)
    return e;
  const s = new Proxy(
    e,
    o === 2 ? n : r
  );
  return i.set(e, s), s;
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
function Be(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function wo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ te(t) : e;
}
function Gl(e) {
  return !ee(e, "__v_skip") && Object.isExtensible(e) && Xi(e, "__v_skip", !0), e;
}
const De = (e) => ie(e) ? /* @__PURE__ */ er(e) : e, St = (e) => ie(e) ? /* @__PURE__ */ Zr(e) : e;
// @__NO_SIDE_EFFECTS__
function ve(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return Jl(e, !1);
}
function Jl(e, t) {
  return /* @__PURE__ */ ve(e) ? e : new Ql(e, t);
}
class Ql {
  constructor(t, r) {
    this.dep = new mo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = r ? t : /* @__PURE__ */ te(t), this._value = r ? t : De(t), this.__v_isShallow = r;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const r = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Be(t) || /* @__PURE__ */ at(t);
    t = n ? t : /* @__PURE__ */ te(t), rt(t, r) && (this._rawValue = t, this._value = n ? t : De(t), this.dep.trigger());
  }
}
function oe(e) {
  return /* @__PURE__ */ ve(e) ? e.value : e;
}
const Yl = {
  get: (e, t, r) => t === "__v_raw" ? e : oe(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const i = e[t];
    return /* @__PURE__ */ ve(i) && !/* @__PURE__ */ ve(r) ? (i.value = r, !0) : Reflect.set(e, t, r, n);
  }
};
function ys(e) {
  return /* @__PURE__ */ xt(e) ? e : new Proxy(e, Yl);
}
class Xl {
  constructor(t, r, n) {
    this.fn = t, this.setter = r, this._value = void 0, this.dep = new mo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ln - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !r, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return os(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ls(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Zl(e, t, r = !1) {
  let n, i;
  return Y(e) ? n = e : (n = e.get, i = e.set), new Xl(n, i, r);
}
const Cn = {}, Nn = /* @__PURE__ */ new WeakMap();
let At;
function ea(e, t = !1, r = At) {
  if (r) {
    let n = Nn.get(r);
    n || Nn.set(r, n = []), n.push(e);
  }
}
function ta(e, t, r = ae) {
  const { immediate: n, deep: i, once: a, scheduler: o, augmentJob: s, call: l } = r, u = (k) => i ? k : /* @__PURE__ */ Be(k) || i === !1 || i === 0 ? pt(k, 1) : pt(k);
  let c, f, h, p, m = !1, w = !1;
  if (/* @__PURE__ */ ve(e) ? (f = () => e.value, m = /* @__PURE__ */ Be(e)) : /* @__PURE__ */ xt(e) ? (f = () => u(e), m = !0) : J(e) ? (w = !0, m = e.some((k) => /* @__PURE__ */ xt(k) || /* @__PURE__ */ Be(k)), f = () => e.map((k) => {
    if (/* @__PURE__ */ ve(k))
      return k.value;
    if (/* @__PURE__ */ xt(k))
      return u(k);
    if (Y(k))
      return l ? l(k, 2) : k();
  })) : Y(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
    if (h) {
      st();
      try {
        h();
      } finally {
        lt();
      }
    }
    const k = At;
    At = c;
    try {
      return l ? l(e, 3, [p]) : e(p);
    } finally {
      At = k;
    }
  } : f = ot, t && i) {
    const k = f, z = i === !0 ? 1 / 0 : i;
    f = () => pt(k(), z);
  }
  const q = Ll(), S = () => {
    c.stop(), q && q.active && uo(q.effects, c);
  };
  if (a && t) {
    const k = t;
    t = (...z) => {
      try {
        return k(...z);
      } finally {
        S();
      }
    };
  }
  let _ = w ? new Array(e.length).fill(Cn) : Cn;
  const T = (k) => {
    if (!(!(c.flags & 1) || !c.dirty && !k))
      if (t) {
        const z = c.run();
        if (k || i || m || (w ? z.some((C, b) => rt(C, _[b])) : rt(z, _))) {
          const C = At;
          st();
          try {
            h && h(), At = c;
            const b = [
              z,
              // pass undefined as the old value when it's changed for the first time
              _ === Cn ? void 0 : w && _[0] === Cn ? [] : _,
              p
            ];
            _ = z, l ? l(t, 3, b) : (
              // @ts-expect-error
              t(...b)
            );
          } finally {
            At = C, lt();
          }
        }
      } else
        c.run();
  };
  return s && s(T), c = new ns(f), c.scheduler = o ? () => o(T, !1) : T, p = (k) => ea(k, !1, c), h = c.onStop = () => {
    const k = Nn.get(c);
    if (k) {
      if (l)
        l(k, 4);
      else
        for (const z of k) z();
      Nn.delete(c);
    }
  }, t ? n ? T(!0) : _ = c.run() : o ? o(T.bind(null, !0), !0) : c.run(), S.pause = c.pause.bind(c), S.resume = c.resume.bind(c), S.stop = S, S;
}
function pt(e, t = 1 / 0, r) {
  if (t <= 0 || !ie(e) || e.__v_skip || (r = r || /* @__PURE__ */ new Map(), (r.get(e) || 0) >= t))
    return e;
  if (r.set(e, t), t--, /* @__PURE__ */ ve(e))
    pt(e.value, t, r);
  else if (J(e))
    for (let n = 0; n < e.length; n++)
      pt(e[n], t, r);
  else if (Nt(e) || kt(e))
    e.forEach((n) => {
      pt(n, t, r);
    });
  else if (Qi(e)) {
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
  } catch (i) {
    tr(i, t, r);
  }
}
function Ke(e, t, r, n) {
  if (Y(e)) {
    const i = mn(e, t, r, n);
    return i && Gi(i) && i.catch((a) => {
      tr(a, t, r);
    }), i;
  }
  if (J(e)) {
    const i = [];
    for (let a = 0; a < e.length; a++)
      i.push(Ke(e[a], t, r, n));
    return i;
  }
}
function tr(e, t, r, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || ae;
  if (t) {
    let s = t.parent;
    const l = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${r}`;
    for (; s; ) {
      const c = s.ec;
      if (c) {
        for (let f = 0; f < c.length; f++)
          if (c[f](e, l, u) === !1)
            return;
      }
      s = s.parent;
    }
    if (a) {
      st(), mn(a, null, 10, [
        e,
        l,
        u
      ]), lt();
      return;
    }
  }
  na(e, r, i, n, o);
}
function na(e, t, r, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const _e = [];
let Ue = -1;
const et = [];
let wt = null, Ut = 0;
const ws = /* @__PURE__ */ Promise.resolve();
let On = null;
function $n(e) {
  const t = On || ws;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ra(e) {
  let t = Ue + 1, r = _e.length;
  for (; t < r; ) {
    const n = t + r >>> 1, i = _e[n], a = un(i);
    a < e || a === e && i.flags & 2 ? t = n + 1 : r = n;
  }
  return t;
}
function vo(e) {
  if (!(e.flags & 1)) {
    const t = un(e), r = _e[_e.length - 1];
    !r || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= un(r) ? _e.push(e) : _e.splice(ra(t), 0, e), e.flags |= 1, vs();
  }
}
function vs() {
  On || (On = ws.then(_s));
}
function oa(e) {
  if (!J(e))
    wt && e.id === -1 ? wt.splice(Ut + 1, 0, e) : e.flags & 1 || (et.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      et.push(e[t]);
  vs();
}
function ks(e, t, r, n = Ue + 1) {
  for (; n < _e.length; n++) {
    const i = _e[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      _e.splice(n, 1), n = e ? n - 1 : Ue, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function xs(e, t, r = 0) {
  if (et.length) {
    let n = et, i = 0;
    if (t) {
      n = [];
      for (let o = 0; o < et.length; o++) {
        const s = et[o];
        (s.i !== void 0 ? !s.i || s.i.uid < r : t.has(s)) ? et[i++] = s : n.push(s);
      }
    }
    const a = [...new Set(n)].sort((o, s) => un(o) - un(s));
    if (et.length = i, wt) {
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
    ks(void 0, t), xs(void 0, r, t);
  } finally {
    hr = !1;
  }
}
const un = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function _s(e) {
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
    Ue = -1, _e.length = 0, xs(), On = null, (_e.length || et.length) && _s();
  }
}
let qe = null, Ss = null;
function Fn(e) {
  const t = qe;
  return qe = e, Ss = e && e.type.__scopeId || null, t;
}
function sa(e, t = qe, r) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && Un(-1);
    const a = Fn(t), o = It.length;
    let s;
    try {
      s = e(...i);
    } finally {
      for (let l = It.length; l > o; l--) Js();
      Fn(a), n._d && Un(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function pe(e, t) {
  if (qe === null)
    return e;
  const r = sr(qe), n = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [a, o, s, l = ae] = t[i];
    a && (Y(a) && (a = {
      mounted: a,
      updated: a
    }), a.deep && pt(o), n.push({
      dir: a,
      instance: r,
      value: o,
      oldValue: void 0,
      arg: s,
      modifiers: l
    }));
  }
  return e;
}
function Ct(e, t, r, n) {
  const i = e.dirs, a = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const s = i[o];
    a && (s.oldValue = a[o].value);
    let l = s.dir[n];
    l && (st(), Ke(l, r, 8, [
      e.el,
      s,
      e,
      t
    ]), lt());
  }
}
function la(e, t) {
  if (Se) {
    let r = Se.provides;
    const n = Se.parent && Se.parent.provides;
    n === r && (r = Se.provides = Object.create(n)), r[e] = t;
  }
}
function Rn(e, t, r = !1) {
  const n = ou();
  if (n || Ht) {
    let i = Ht ? Ht._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return r && Y(t) ? t.call(n && n.proxy) : t;
  }
}
const aa = /* @__PURE__ */ Symbol.for("v-scx"), ua = () => Rn(aa);
function nn(e, t, r) {
  return Cs(e, t, r);
}
function Cs(e, t, r = ae) {
  const { immediate: n, deep: i, flush: a, once: o } = r, s = ke({}, r), l = t && n || !t && a !== "post";
  let u;
  if (hn) {
    if (a === "sync") {
      const p = ua();
      u = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!l) {
      const p = () => {
      };
      return p.stop = ot, p.resume = ot, p.pause = ot, p;
    }
  }
  const c = Se;
  s.call = (p, m, w) => Ke(p, c, m, w);
  let f = !1;
  a === "post" ? s.scheduler = (p) => {
    p.i = c, Te(p, c && c.suspense);
  } : a !== "sync" && (f = !0, s.scheduler = (p, m) => {
    m ? p() : vo(p);
  }), s.augmentJob = (p) => {
    t && (p.flags |= 4), f && (p.flags |= 2, c && (p.id = c.uid, p.i = c));
  };
  const h = ta(e, t, s);
  return hn && (u ? u.push(h) : l && h()), h;
}
function ca(e, t, r) {
  const n = this.proxy, i = de(e) ? e.includes(".") ? Es(n, e) : () => n[e] : e.bind(n, n);
  let a;
  Y(t) ? a = t : (a = t.handler, r = t);
  const o = bn(this), s = Cs(i, a.bind(n), r);
  return o(), s;
}
function Es(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < r.length && n; i++)
      n = n[r[i]];
    return n;
  };
}
const fa = /* @__PURE__ */ Symbol("_vte"), nr = (e) => e.__isTeleport, pr = /* @__PURE__ */ Symbol("_leaveCb");
function da(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const r of e)
      if (r.type !== We) {
        t = r;
        break;
      }
  }
  return t;
}
function As(e) {
  if (!ko(e))
    return nr(e.type) && e.children ? da(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: r } = e;
  if (r) {
    if (t & 16)
      return r[0];
    if (t & 32 && Y(r.default))
      return r.default();
  }
}
function qn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const r = e.component.subTree;
    qn(
      nr(r.type) && As(r) || r,
      t
    );
  } else if (e.shapeFlag & 128)
    e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  else if (e.transition = t, e.type === fe && J(e.children)) {
    const r = $s(e.children, !1);
    r && qn(r, t);
  }
}
function eo(e) {
  if (e.component)
    return eo(e.component.subTree);
  if (e.type === fe) {
    const t = J(e.children) && $s(e.children, !1);
    return t ? eo(t) : void 0;
  }
  if (e.type !== We)
    return e;
}
function Ps(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function qo(e, t) {
  let r;
  return !!((r = Object.getOwnPropertyDescriptor(e, t)) && !r.configurable);
}
const Bn = /* @__PURE__ */ new WeakMap();
function rn(e, t, r, n, i = !1) {
  if (J(e)) {
    e.forEach(
      (w, q) => rn(
        w,
        t && (J(t) ? t[q] : t),
        r,
        n,
        i
      )
    );
    return;
  }
  if (on(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && rn(e, t, r, n.component.subTree);
    return;
  }
  const a = n.shapeFlag & 4 ? sr(n.component) : n.el, o = i ? null : a, { i: s, r: l } = e, u = t && t.r, c = s.refs === ae ? s.refs = {} : s.refs, f = s.setupState, h = /* @__PURE__ */ te(f), p = f === ae ? Wi : (w) => qo(c, w) ? !1 : ee(h, w), m = (w, q) => !(q && qo(c, q));
  if (u != null && u !== l) {
    if (Bo(t), de(u))
      c[u] = null, p(u) && (f[u] = null);
    else if (/* @__PURE__ */ ve(u)) {
      const w = t;
      m(u, w.k) && (u.value = null), w.k && (c[w.k] = null);
    }
  }
  if (Y(l))
    mn(l, s, 12, [o, c]);
  else {
    const w = de(l), q = /* @__PURE__ */ ve(l);
    if (w || q) {
      const S = () => {
        if (e.f) {
          const _ = w ? p(l) ? f[l] : c[l] : m() || !e.k ? l.value : c[e.k];
          if (i)
            J(_) && uo(_, a);
          else if (J(_))
            _.includes(a) || _.push(a);
          else if (w)
            c[l] = [a], p(l) && (f[l] = c[l]);
          else {
            const T = [a];
            m(l, e.k) && (l.value = T), e.k && (c[e.k] = T);
          }
        } else w ? (c[l] = o, p(l) && (f[l] = o)) : q && (m(l, e.k) && (l.value = o), e.k && (c[e.k] = o));
      };
      if (o) {
        const _ = () => {
          S(), Bn.delete(e);
        };
        _.id = -1, Bn.set(e, _), Te(_, r);
      } else
        Bo(e), S();
    }
  }
}
function Bo(e) {
  const t = Bn.get(e);
  t && (t.flags |= 8, Bn.delete(e));
}
Yn().requestIdleCallback;
Yn().cancelIdleCallback;
const on = (e) => !!e.type.__asyncLoader, ko = (e) => e.type.__isKeepAlive;
function ha(e, t) {
  Ts(e, "a", t);
}
function pa(e, t) {
  Ts(e, "da", t);
}
function Ts(e, t, r = Se) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = r;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (rr(t, n, r), r) {
    let i = r.parent;
    for (; i && i.parent; )
      ko(i.parent.vnode) && ga(n, t, r, i), i = i.parent;
  }
}
function ga(e, t, r, n) {
  const i = rr(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Ls(() => {
    uo(n[t], i);
  }, r);
}
function rr(e, t, r = Se, n = !1) {
  if (r) {
    const i = r[e] || (r[e] = []), a = t.__weh || (t.__weh = (...o) => {
      st();
      const s = bn(r), l = Ke(t, r, e, o);
      return s(), lt(), l;
    });
    return n ? i.unshift(a) : i.push(a), a;
  }
}
const gt = (e) => (t, r = Se) => {
  (!hn || e === "sp") && rr(e, (...n) => t(...n), r);
}, ma = gt("bm"), Ms = gt("m"), ba = gt(
  "bu"
), ya = gt("u"), wa = gt(
  "bum"
), Ls = gt("um"), va = gt(
  "sp"
), ka = gt("rtg"), xa = gt("rtc");
function _a(e, t = Se) {
  rr("ec", e, t);
}
const Sa = /* @__PURE__ */ Symbol.for("v-ndc");
function je(e, t, r, n) {
  let i;
  const a = r, o = J(e);
  if (o || de(e)) {
    const s = o && /* @__PURE__ */ xt(e);
    let l = !1, u = !1;
    s && (l = !/* @__PURE__ */ Be(e), u = /* @__PURE__ */ at(e), e = Zn(e)), i = new Array(e.length);
    for (let c = 0, f = e.length; c < f; c++)
      i[c] = t(
        l ? u ? St(De(e[c])) : De(e[c]) : e[c],
        c,
        void 0,
        a
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let s = 0; s < e; s++)
        i[s] = t(s + 1, s, void 0, a);
    }
  else if (ie(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (s, l) => t(s, l, void 0, a)
      );
    else {
      const s = Object.keys(e);
      i = new Array(s.length);
      for (let l = 0, u = s.length; l < u; l++) {
        const c = s[l];
        i[l] = t(e[c], c, l, a);
      }
    }
  else
    i = [];
  return i;
}
const to = (e) => e ? Zs(e) ? sr(e) : to(e.parent) : null, sn = (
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
    $options: (e) => Is(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      vo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = $n.bind(e.proxy)),
    $watch: (e) => ca.bind(e)
  })
), gr = (e, t) => e !== ae && !e.__isScriptSetup && ee(e, t), Ca = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: r, setupState: n, data: i, props: a, accessCache: o, type: s, appContext: l } = e;
    if (t[0] !== "$") {
      const h = o[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return n[t];
          case 2:
            return i[t];
          case 4:
            return r[t];
          case 3:
            return a[t];
        }
      else {
        if (gr(n, t))
          return o[t] = 1, n[t];
        if (i !== ae && ee(i, t))
          return o[t] = 2, i[t];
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
      (c = s.__cssModules) && (c = c[t])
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
    const { data: n, setupState: i, ctx: a } = e;
    return gr(i, t) ? (i[t] = r, !0) : n !== ae && ee(n, t) ? (n[t] = r, !0) : ee(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = r, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: r, ctx: n, appContext: i, props: a, type: o }
  }, s) {
    let l;
    return !!(r[s] || e !== ae && s[0] !== "$" && ee(e, s) || gr(t, s) || ee(a, s) || ee(n, s) || ee(sn, s) || ee(i.config.globalProperties, s) || (l = o.__cssModules) && l[s]);
  },
  defineProperty(e, t, r) {
    return r.get != null ? e._.accessCache[t] = 0 : ee(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
  }
};
function Do(e) {
  return J(e) ? e.reduce(
    (t, r) => (t[r] = null, t),
    {}
  ) : e;
}
let no = !0;
function Ea(e) {
  const t = Is(e), r = e.proxy, n = e.ctx;
  no = !1, t.beforeCreate && Uo(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: a,
    methods: o,
    watch: s,
    provide: l,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: f,
    mounted: h,
    beforeUpdate: p,
    updated: m,
    activated: w,
    deactivated: q,
    beforeDestroy: S,
    beforeUnmount: _,
    destroyed: T,
    unmounted: k,
    render: z,
    renderTracked: C,
    renderTriggered: b,
    errorCaptured: y,
    serverPrefetch: L,
    // public API
    expose: D,
    inheritAttrs: F,
    // assets
    components: j,
    directives: H,
    filters: U
  } = t;
  if (u && Aa(u, n, null), o)
    for (const ne in o) {
      const re = o[ne];
      Y(re) && (n[ne] = re.bind(r));
    }
  if (i) {
    const ne = i.call(r, r);
    ie(ne) && (e.data = /* @__PURE__ */ er(ne));
  }
  if (no = !0, a)
    for (const ne in a) {
      const re = a[ne], ut = Y(re) ? re.bind(r, r) : Y(re.get) ? re.get.bind(r, r) : ot, mt = !Y(re) && Y(re.set) ? re.set.bind(r) : ot, Oe = nt({
        get: ut,
        set: mt
      });
      Object.defineProperty(n, ne, {
        enumerable: !0,
        configurable: !0,
        get: () => Oe.value,
        set: (Ae) => Oe.value = Ae
      });
    }
  if (s)
    for (const ne in s)
      Rs(s[ne], n, r, ne);
  if (l) {
    const ne = Y(l) ? l.call(r) : l;
    Reflect.ownKeys(ne).forEach((re) => {
      la(re, ne[re]);
    });
  }
  c && Uo(c, e, "c");
  function B(ne, re) {
    J(re) ? re.forEach((ut) => ne(ut.bind(r))) : re && ne(re.bind(r));
  }
  if (B(ma, f), B(Ms, h), B(ba, p), B(ya, m), B(ha, w), B(pa, q), B(_a, y), B(xa, C), B(ka, b), B(wa, _), B(Ls, k), B(va, L), J(D))
    if (D.length) {
      const ne = e.exposed || (e.exposed = {});
      D.forEach((re) => {
        Object.defineProperty(ne, re, {
          get: () => r[re],
          set: (ut) => r[re] = ut,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === ot && (e.render = z), F != null && (e.inheritAttrs = F), j && (e.components = j), H && (e.directives = H), L && Ps(e);
}
function Aa(e, t, r = ot) {
  J(e) && (e = ro(e));
  for (const n in e) {
    const i = e[n];
    let a;
    ie(i) ? "default" in i ? a = Rn(
      i.from || n,
      i.default,
      !0
    ) : a = Rn(i.from || n) : a = Rn(i), /* @__PURE__ */ ve(a) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => a.value,
      set: (o) => a.value = o
    }) : t[n] = a;
  }
}
function Uo(e, t, r) {
  Ke(
    J(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    r
  );
}
function Rs(e, t, r, n) {
  let i = n.includes(".") ? Es(r, n) : () => r[n];
  if (de(e)) {
    const a = t[e];
    Y(a) && nn(i, a);
  } else if (Y(e))
    nn(i, e.bind(r));
  else if (ie(e))
    if (J(e))
      e.forEach((a) => Rs(a, t, r, n));
    else {
      const a = Y(e.handler) ? e.handler.bind(r) : t[e.handler];
      Y(a) && nn(i, a, e);
    }
}
function Is(e) {
  const t = e.type, { mixins: r, extends: n } = t, {
    mixins: i,
    optionsCache: a,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = a.get(t);
  let l;
  return s ? l = s : !i.length && !r && !n ? l = t : (l = {}, i.length && i.forEach(
    (u) => Dn(l, u, o, !0)
  ), Dn(l, t, o)), ie(t) && a.set(t, l), l;
}
function Dn(e, t, r, n = !1) {
  const { mixins: i, extends: a } = t;
  a && Dn(e, a, r, !0), i && i.forEach(
    (o) => Dn(e, o, r, !0)
  );
  for (const o in t)
    if (!(n && o === "expose")) {
      const s = Pa[o] || r && r[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const Pa = {
  data: jo,
  props: Ho,
  emits: Ho,
  // objects
  methods: Yt,
  computed: Yt,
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
  components: Yt,
  directives: Yt,
  // watch
  watch: Ma,
  // provide / inject
  provide: jo,
  inject: Ta
};
function jo(e, t) {
  return t ? e ? function() {
    return ke(
      Y(e) ? e.call(this, this) : e,
      Y(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ta(e, t) {
  return Yt(ro(e), ro(t));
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
function Yt(e, t) {
  return e ? ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ho(e, t) {
  return e ? J(e) && J(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ke(
    /* @__PURE__ */ Object.create(null),
    Do(e),
    Do(t ?? {})
  ) : t;
}
function Ma(e, t) {
  if (!e) return t;
  if (!t) return e;
  const r = ke(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    r[n] = xe(e[n], t[n]);
  return r;
}
function Ns() {
  return {
    app: null,
    config: {
      isNativeTag: Wi,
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
let La = 0;
function Ra(e, t) {
  return function(n, i = null) {
    Y(n) || (n = ke({}, n)), i != null && !ie(i) && (i = null);
    const a = Ns(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let l = !1;
    const u = a.app = {
      _uid: La++,
      _component: n,
      _props: i,
      _container: null,
      _context: a,
      _instance: null,
      version: cu,
      get config() {
        return a.config;
      },
      set config(c) {
      },
      use(c, ...f) {
        return o.has(c) || (c && Y(c.install) ? (o.add(c), c.install(u, ...f)) : Y(c) && (o.add(c), c(u, ...f))), u;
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
      mount(c, f, h) {
        if (!l) {
          const p = u._ceVNode || Ce(n, i);
          return p.appContext = a, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(p, c, h), l = !0, u._container = c, c.__vue_app__ = u, sr(p.component);
        }
      },
      onUnmount(c) {
        s.push(c);
      },
      unmount() {
        l && (Ke(
          s,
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
const Ia = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ze(t)}Modifiers`] || e[`${Ot(t)}Modifiers`];
function Na(e, t, ...r) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ae;
  let i = r;
  const a = t.startsWith("update:"), o = a && Ia(n, t.slice(7));
  o && (o.trim && (i = r.map((c) => de(c) ? c.trim() : c)), o.number && (i = i.map(Qn)));
  let s, l = n[s = ar(t)] || // also try camelCase event handler (#2249)
  n[s = ar(ze(t))];
  !l && a && (l = n[s = ar(Ot(t))]), l && Ke(
    l,
    e,
    6,
    i
  );
  const u = n[s + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[s])
      return;
    e.emitted[s] = !0, Ke(
      u,
      e,
      6,
      i
    );
  }
}
const Oa = /* @__PURE__ */ new WeakMap();
function Os(e, t, r = !1) {
  const n = r ? Oa : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const a = e.emits;
  let o = {}, s = !1;
  if (!Y(e)) {
    const l = (u) => {
      const c = Os(u, t, !0);
      c && (s = !0, ke(o, c));
    };
    !r && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !a && !s ? (ie(e) && n.set(e, null), null) : (J(a) ? a.forEach((l) => o[l] = null) : ke(o, a), ie(e) && n.set(e, o), o);
}
function or(e, t) {
  return !e || !Wn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ee(e, t[0].toLowerCase() + t.slice(1)) || ee(e, Ot(t)) || ee(e, t));
}
function zo(e) {
  const {
    type: t,
    vnode: r,
    proxy: n,
    withProxy: i,
    propsOptions: [a],
    slots: o,
    attrs: s,
    emit: l,
    render: u,
    renderCache: c,
    props: f,
    data: h,
    setupState: p,
    ctx: m,
    inheritAttrs: w
  } = e, q = Fn(e);
  let S, _;
  try {
    if (r.shapeFlag & 4) {
      const k = i || n, z = k;
      S = tt(
        u.call(
          z,
          k,
          c,
          f,
          p,
          h,
          m
        )
      ), _ = s;
    } else {
      const k = t;
      S = tt(
        k.length > 1 ? k(
          f,
          { attrs: s, slots: o, emit: l }
        ) : k(
          f,
          null
        )
      ), _ = t.props ? s : $a(s);
    }
  } catch (k) {
    It.length = 0, tr(k, e, 1), S = Ce(We);
  }
  let T = S;
  if (_ && w !== !1) {
    const k = Object.keys(_), { shapeFlag: z } = T;
    k.length && z & 7 && (a && k.some(Gn) && (_ = Fa(
      _,
      a
    )), T = zt(T, _, !1, !0));
  }
  if (r.dirs && (T = zt(T, null, !1, !0), T.dirs = T.dirs ? T.dirs.concat(r.dirs) : r.dirs), r.transition) {
    const k = nr(T.type) && As(T) || T;
    qn(k, r.transition);
  }
  return S = T, Fn(q), S;
}
function $s(e, t = !0) {
  let r;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (fn(i)) {
      if (i.type !== We || i.children === "v-if") {
        if (r)
          return;
        r = i;
      }
    } else
      return;
  }
  return r;
}
const $a = (e) => {
  let t;
  for (const r in e)
    (r === "class" || r === "style" || Wn(r)) && ((t || (t = {}))[r] = e[r]);
  return t;
}, Fa = (e, t) => {
  const r = {};
  for (const n in e)
    (!Gn(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
  return r;
};
function qa(e, t, r) {
  const { props: n, children: i, component: a } = e, { props: o, children: s, patchFlag: l } = t, u = a.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (r && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return n ? Vo(n, o, u) : !!o;
    if (l & 8) {
      const c = t.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        const h = c[f];
        if (Fs(o, n, h) && !or(u, h))
          return !0;
      }
    }
  } else
    return (i || s) && (!s || !s.$stable) ? !0 : n === o ? !1 : n ? o ? Vo(n, o, u) : !0 : !!o;
  return !1;
}
function Vo(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const a = n[i];
    if (!ee(e, a) || Fs(t, e, a) && !or(r, a))
      return !0;
  }
  return !1;
}
function Fs(e, t, r) {
  const n = e[r], i = t[r];
  return r === "style" && ie(n) && ie(i) ? !_t(n, i) : n !== i;
}
function Ba({ vnode: e, parent: t, suspense: r }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = n, e = i), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  r && r.activeBranch === e && (r.vnode.el = n);
}
const qs = {}, Bs = () => Object.create(qs), Ds = (e) => Object.getPrototypeOf(e) === qs;
function Da(e, t, r, n = !1) {
  const i = {}, a = Bs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Us(e, t, i, a);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  r ? e.props = n ? i : /* @__PURE__ */ bs(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function Ua(e, t, r, n) {
  const {
    props: i,
    attrs: a,
    vnode: { patchFlag: o }
  } = e, s = /* @__PURE__ */ te(i), [l] = e.propsOptions;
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
        let h = c[f];
        if (or(e.emitsOptions, h))
          continue;
        const p = t[h];
        if (l)
          if (ee(a, h))
            p !== a[h] && (a[h] = p, u = !0);
          else {
            const m = ze(h);
            i[m] = oo(
              l,
              s,
              m,
              p,
              e,
              !1
            );
          }
        else
          p !== a[h] && (a[h] = p, u = !0);
      }
    }
  } else {
    Us(e, t, i, a) && (u = !0);
    let c;
    for (const f in s)
      (!t || // for camelCase
      !ee(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Ot(f)) === f || !ee(t, c))) && (l ? r && // for camelCase
      (r[f] !== void 0 || // for kebab-case
      r[c] !== void 0) && (i[f] = oo(
        l,
        s,
        f,
        void 0,
        e,
        !0
      )) : delete i[f]);
    if (a !== s)
      for (const f in a)
        (!t || !ee(t, f)) && (delete a[f], u = !0);
  }
  u && ht(e.attrs, "set", "");
}
function Us(e, t, r, n) {
  const [i, a] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let l in t) {
      if (Zt(l))
        continue;
      const u = t[l];
      let c;
      i && ee(i, c = ze(l)) ? !a || !a.includes(c) ? r[c] = u : (s || (s = {}))[c] = u : or(e.emitsOptions, l) || (!(l in n) || u !== n[l]) && (n[l] = u, o = !0);
    }
  if (a) {
    const l = /* @__PURE__ */ te(r), u = s || ae;
    for (let c = 0; c < a.length; c++) {
      const f = a[c];
      r[f] = oo(
        i,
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
function oo(e, t, r, n, i, a) {
  const o = e[r];
  if (o != null) {
    const s = ee(o, "default");
    if (s && n === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && Y(l)) {
        const { propsDefaults: u } = i;
        if (r in u)
          n = u[r];
        else {
          const c = bn(i);
          n = u[r] = l.call(
            null,
            t
          ), c();
        }
      } else
        n = l;
      i.ce && i.ce._setProp(r, n);
    }
    o[
      0
      /* shouldCast */
    ] && (a && !s ? n = !1 : o[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Ot(r)) && (n = !0));
  }
  return n;
}
const ja = /* @__PURE__ */ new WeakMap();
function js(e, t, r = !1) {
  const n = r ? ja : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const a = e.props, o = {}, s = [];
  let l = !1;
  if (!Y(e)) {
    const c = (f) => {
      l = !0;
      const [h, p] = js(f, t, !0);
      ke(o, h), p && s.push(...p);
    };
    !r && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!a && !l)
    return ie(e) && n.set(e, Tt), Tt;
  if (J(a))
    for (let c = 0; c < a.length; c++) {
      const f = ze(a[c]);
      Ko(f) && (o[f] = ae);
    }
  else if (a)
    for (const c in a) {
      const f = ze(c);
      if (Ko(f)) {
        const h = a[c], p = o[f] = J(h) || Y(h) ? { type: h } : ke({}, h), m = p.type;
        let w = !1, q = !0;
        if (J(m))
          for (let S = 0; S < m.length; ++S) {
            const _ = m[S], T = Y(_) && _.name;
            if (T === "Boolean") {
              w = !0;
              break;
            } else T === "String" && (q = !1);
          }
        else
          w = Y(m) && m.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = w, p[
          1
          /* shouldCastTrue */
        ] = q, (w || ee(p, "default")) && s.push(f);
      }
    }
  const u = [o, s];
  return ie(e) && n.set(e, u), u;
}
function Ko(e) {
  return e[0] !== "$" && !Zt(e);
}
const xo = (e) => e === "_" || e === "_ctx" || e === "$stable", _o = (e) => J(e) ? e.map(tt) : [tt(e)], Ha = (e, t, r) => {
  if (t._n)
    return t;
  const n = sa((...i) => _o(t(...i)), r);
  return n._c = !1, n;
}, Hs = (e, t, r) => {
  const n = e._ctx;
  for (const i in e) {
    if (xo(i)) continue;
    const a = e[i];
    if (Y(a))
      t[i] = Ha(i, a, n);
    else if (a != null) {
      const o = _o(a);
      t[i] = () => o;
    }
  }
}, zs = (e, t) => {
  const r = _o(t);
  e.slots.default = () => r;
}, Vs = (e, t, r) => {
  for (const n in t)
    (r || !xo(n)) && (e[n] = t[n]);
}, za = (e, t, r) => {
  const n = e.slots = Bs();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Vs(n, t, r), r && Xi(n, "_", i, !0)) : Hs(t, n);
  } else t && zs(e, t);
}, Va = (e, t, r) => {
  const { vnode: n, slots: i } = e;
  let a = !0, o = ae;
  if (n.shapeFlag & 32) {
    const s = t._;
    s ? r && s === 1 ? a = !1 : Vs(i, t, r) : (a = !t.$stable, Hs(t, i)), o = t;
  } else t && (zs(e, t), o = { default: 1 });
  if (a)
    for (const s in i)
      !xo(s) && o[s] == null && delete i[s];
}, Te = Qa;
function Ka(e) {
  return Wa(e);
}
function Wa(e, t) {
  const r = Yn();
  r.__VUE__ = !0;
  const {
    insert: n,
    remove: i,
    patchProp: a,
    createElement: o,
    createText: s,
    createComment: l,
    setText: u,
    setElementText: c,
    parentNode: f,
    nextSibling: h,
    setScopeId: p = ot,
    insertStaticContent: m
  } = e, w = (d, g, v, M = null, A = null, P = null, O = void 0, N = null, I = !!g.dynamicChildren) => {
    if (d === g)
      return;
    d && !Gt(d, g) && (M = Pe(d), Ae(d, A, P, !0), d = null), g.patchFlag === -2 && (I = !1, g.dynamicChildren = null), g.dynamicChildren && d && d.dynamicChildren && d.dynamicChildren.hasOnce && (g.dynamicChildren === Tt && (g.dynamicChildren = []), g.dynamicChildren.hasOnce = !0);
    const { type: E, ref: V, shapeFlag: $ } = g;
    switch (E) {
      case ir:
        q(d, g, v, M);
        break;
      case We:
        S(d, g, v, M);
        break;
      case br:
        d == null && _(g, v, M, O);
        break;
      case fe:
        j(
          d,
          g,
          v,
          M,
          A,
          P,
          O,
          N,
          I
        );
        break;
      default:
        $ & 1 ? z(
          d,
          g,
          v,
          M,
          A,
          P,
          O,
          N,
          I
        ) : $ & 6 ? H(
          d,
          g,
          v,
          M,
          A,
          P,
          O,
          N,
          I
        ) : ($ & 64 || $ & 128) && E.process(
          d,
          g,
          v,
          M,
          A,
          P,
          O,
          N,
          I,
          Fe
        );
    }
    V != null && A ? rn(V, d && d.ref, P, g || d, !g) : V == null && d && d.ref != null && rn(d.ref, null, P, d, !0);
  }, q = (d, g, v, M) => {
    if (d == null)
      n(
        g.el = s(g.children),
        v,
        M
      );
    else {
      const A = g.el = d.el;
      g.children !== d.children && u(A, g.children);
    }
  }, S = (d, g, v, M) => {
    d == null ? n(
      g.el = l(g.children || ""),
      v,
      M
    ) : g.el = d.el;
  }, _ = (d, g, v, M) => {
    [d.el, d.anchor] = m(
      d.children,
      g,
      v,
      M,
      d.el,
      d.anchor
    );
  }, T = ({ el: d, anchor: g }, v, M) => {
    let A;
    for (; d && d !== g; )
      A = h(d), n(d, v, M), d = A;
    n(g, v, M);
  }, k = ({ el: d, anchor: g }) => {
    let v;
    for (; d && d !== g; )
      v = h(d), i(d), d = v;
    i(g);
  }, z = (d, g, v, M, A, P, O, N, I) => {
    if (g.type === "svg" ? O = "svg" : g.type === "math" && (O = "mathml"), d == null)
      C(
        g,
        v,
        M,
        A,
        P,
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
          A,
          P,
          O,
          N,
          I
        );
      } finally {
        E && E._endPatch();
      }
    }
  }, C = (d, g, v, M, A, P, O, N) => {
    let I, E;
    const { props: V, shapeFlag: $, transition: W, dirs: Q } = d;
    if (I = d.el = o(
      d.type,
      P,
      V && V.is,
      V
    ), $ & 8 ? c(I, d.children) : $ & 16 && y(
      d.children,
      I,
      null,
      M,
      A,
      mr(d, P),
      O,
      N
    ), Q && Ct(d, null, M, "created"), b(I, d, d.scopeId, O, M), V) {
      for (const le in V)
        le !== "value" && !Zt(le) && a(I, le, null, V[le], P, M);
      "value" in V && a(I, "value", null, V.value, P), (E = V.onVnodeBeforeMount) && Ye(E, M, d);
    }
    Q && Ct(d, null, M, "beforeMount");
    const Z = Ga(A, W);
    Z && W.beforeEnter(I), n(I, g, v), ((E = V && V.onVnodeMounted) || Z || Q) && Te(() => {
      E && Ye(E, M, d), Z && W.enter(I), Q && Ct(d, null, M, "mounted");
    }, A);
  }, b = (d, g, v, M, A) => {
    if (v && p(d, v), M)
      for (let P = 0; P < M.length; P++)
        p(d, M[P]);
    if (A) {
      let P = A.subTree;
      if (g === P || Gs(P.type) && (P.ssContent === g || P.ssFallback === g)) {
        const O = A.vnode;
        b(
          d,
          O,
          O.scopeId,
          O.slotScopeIds,
          A.parent
        );
      }
    }
  }, y = (d, g, v, M, A, P, O, N, I = 0) => {
    for (let E = I; E < d.length; E++) {
      const V = d[E] = N ? dt(d[E]) : tt(d[E]);
      w(
        null,
        V,
        g,
        v,
        M,
        A,
        P,
        O,
        N
      );
    }
  }, L = (d, g, v, M, A, P, O) => {
    const N = g.el = d.el;
    let { patchFlag: I, dynamicChildren: E, dirs: V } = g;
    I |= d.patchFlag & 16;
    const $ = d.props || ae, W = g.props || ae;
    let Q;
    if (v && Et(v, !1), (Q = W.onVnodeBeforeUpdate) && Ye(Q, v, g, d), V && Ct(g, d, v, "beforeUpdate"), v && Et(v, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    E && (!d.dynamicChildren || d.dynamicChildren.length !== E.length) && (I = 0, O = !1, E = null), ($.innerHTML && W.innerHTML == null || $.textContent && W.textContent == null) && c(N, ""), E ? D(
      d.dynamicChildren,
      E,
      N,
      v,
      M,
      mr(g, A),
      P
    ) : O || re(
      d,
      g,
      N,
      null,
      v,
      M,
      mr(g, A),
      P,
      !1
    ), I > 0) {
      if (I & 16)
        F(N, $, W, v, A);
      else if (I & 2 && $.class !== W.class && a(N, "class", null, W.class, A), I & 4 && a(N, "style", $.style, W.style, A), I & 8) {
        const Z = g.dynamicProps;
        for (let le = 0; le < Z.length; le++) {
          const se = Z[le], he = $[se], ge = W[se];
          (ge !== he || se === "value") && a(N, se, he, ge, A, v);
        }
      }
      I & 1 && d.children !== g.children && c(N, g.children);
    } else !O && E == null && F(N, $, W, v, A);
    ((Q = W.onVnodeUpdated) || V) && Te(() => {
      Q && Ye(Q, v, g, d), V && Ct(g, d, v, "updated");
    }, M);
  }, D = (d, g, v, M, A, P, O) => {
    for (let N = 0; N < g.length; N++) {
      const I = d[N], E = g[N], V = I.el || io(I), $ = (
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
          v
        )
      );
      w(
        I,
        E,
        $,
        null,
        M,
        A,
        P,
        O,
        !0
      );
    }
  }, F = (d, g, v, M, A) => {
    if (g !== v) {
      if (g !== ae)
        for (const P in g)
          !Zt(P) && !(P in v) && a(
            d,
            P,
            g[P],
            null,
            A,
            M
          );
      for (const P in v) {
        if (Zt(P)) continue;
        const O = v[P], N = g[P];
        O !== N && P !== "value" && a(d, P, N, O, A, M);
      }
      "value" in v && a(d, "value", g.value, v.value, A);
    }
  }, j = (d, g, v, M, A, P, O, N, I) => {
    const E = g.el = d ? d.el : s(""), V = g.anchor = d ? d.anchor : s("");
    let { patchFlag: $, dynamicChildren: W, slotScopeIds: Q } = g;
    Q && (N = N ? N.concat(Q) : Q), d == null ? (n(E, v, M), n(V, v, M), y(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      g.children || [],
      v,
      V,
      A,
      P,
      O,
      N,
      I
    )) : $ > 0 && $ & 64 && W && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren && d.dynamicChildren.length === W.length ? (D(
      d.dynamicChildren,
      W,
      v,
      A,
      P,
      O,
      N
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || A && g === A.subTree) && Ks(
      d,
      g,
      !0
      /* shallow */
    )) : re(
      d,
      g,
      v,
      V,
      A,
      P,
      O,
      N,
      I
    );
  }, H = (d, g, v, M, A, P, O, N, I) => {
    g.slotScopeIds = N, d == null ? g.shapeFlag & 512 ? A.ctx.activate(
      g,
      v,
      M,
      O,
      I
    ) : U(
      g,
      v,
      M,
      A,
      P,
      O,
      I
    ) : R(d, g, I);
  }, U = (d, g, v, M, A, P, O) => {
    const N = d.component = ru(
      d,
      M,
      A
    );
    if (ko(d) && (N.ctx.renderer = Fe), iu(N, !1, O), N.asyncDep) {
      if (A && A.registerDep(
        N,
        B,
        O,
        P
      ), !d.el) {
        const I = N.subTree = Ce(We);
        S(null, I, g, v), d.placeholder = I.el;
      }
    } else
      B(
        N,
        d,
        g,
        v,
        A,
        P,
        O
      );
  }, R = (d, g, v) => {
    const M = g.component = d.component;
    if (qa(d, g, v))
      if (M.asyncDep && !M.asyncResolved) {
        g.el = d.el, g.placeholder = d.placeholder, ne(M, g, v);
        return;
      } else
        M.next = g, M.update();
    else
      g.el = d.el, g.placeholder = d.placeholder, M.vnode = g;
  }, B = (d, g, v, M, A, P, O) => {
    const N = () => {
      if (d.isMounted) {
        let { next: $, bu: W, u: Q, parent: Z, vnode: le } = d;
        {
          const Je = Ws(d);
          if (Je) {
            $ && ($.el = le.el, ne(d, $, O)), Je.asyncDep.then(() => {
              Te(() => {
                d.isUnmounted || E();
              }, A);
            });
            return;
          }
        }
        let se = $, he;
        Et(d, !1), $ ? ($.el = le.el, ne(d, $, O)) : $ = le, W && Ln(W), (he = $.props && $.props.onVnodeBeforeUpdate) && Ye(he, Z, $, le), Et(d, !0);
        const ge = zo(d), Ge = d.subTree;
        d.subTree = ge, w(
          Ge,
          ge,
          // parent may have changed if it's in a teleport
          f(Ge.el),
          // anchor may have changed if it's in a fragment
          Pe(Ge),
          d,
          A,
          P
        ), $.el = ge.el, se === null && Ba(d, ge.el), Q && Te(Q, A), (he = $.props && $.props.onVnodeUpdated) && Te(
          () => Ye(he, Z, $, le),
          A
        );
      } else {
        let $;
        const { el: W, props: Q } = g, { bm: Z, m: le, parent: se, root: he, type: ge } = d, Ge = on(g);
        Et(d, !1), Z && Ln(Z), !Ge && ($ = Q && Q.onVnodeBeforeMount) && Ye($, se, g), Et(d, !0);
        {
          he.ce && he.ce._hasShadowRoot() && he.ce._injectChildStyle(
            ge,
            d.parent ? d.parent.type : void 0
          );
          const Je = d.subTree = zo(d);
          w(
            null,
            Je,
            v,
            M,
            d,
            A,
            P
          ), g.el = Je.el;
        }
        if (le && Te(le, A), !Ge && ($ = Q && Q.onVnodeMounted)) {
          const Je = g;
          Te(
            () => Ye($, se, Je),
            A
          );
        }
        (g.shapeFlag & 256 || se && on(se.vnode) && se.vnode.shapeFlag & 256) && d.a && Te(d.a, A), d.isMounted = !0, g = v = M = null;
      }
    };
    d.scope.on();
    const I = d.effect = new ns(N);
    d.scope.off();
    const E = d.update = I.run.bind(I), V = d.job = I.runIfDirty.bind(I);
    V.i = d, V.id = d.uid, I.scheduler = () => vo(V), Et(d, !0), E();
  }, ne = (d, g, v) => {
    g.component = d;
    const M = d.vnode.props;
    d.vnode = g, d.next = null, Ua(d, g.props, M, v), Va(d, g.children, v), st(), ks(d), lt();
  }, re = (d, g, v, M, A, P, O, N, I = !1) => {
    const E = d && d.children, V = d ? d.shapeFlag : 0, $ = g.children, { patchFlag: W, shapeFlag: Q } = g;
    if (W > 0) {
      if (W & 128) {
        mt(
          E,
          $,
          v,
          M,
          A,
          P,
          O,
          N,
          I
        );
        return;
      } else if (W & 256) {
        ut(
          E,
          $,
          v,
          M,
          A,
          P,
          O,
          N,
          I
        );
        return;
      }
    }
    Q & 8 ? (V & 16 && bt(E, A, P), $ !== E && c(v, $)) : V & 16 ? Q & 16 ? mt(
      E,
      $,
      v,
      M,
      A,
      P,
      O,
      N,
      I
    ) : bt(E, A, P, !0) : (V & 8 && c(v, ""), Q & 16 && y(
      $,
      v,
      M,
      A,
      P,
      O,
      N,
      I
    ));
  }, ut = (d, g, v, M, A, P, O, N, I) => {
    d = d || Tt, g = g || Tt;
    const E = d.length, V = g.length, $ = Math.min(E, V);
    let W;
    for (W = 0; W < $; W++) {
      const Q = g[W] = I ? dt(g[W]) : tt(g[W]);
      w(
        d[W],
        Q,
        v,
        null,
        A,
        P,
        O,
        N,
        I
      );
    }
    E > V ? bt(
      d,
      A,
      P,
      !0,
      !1,
      $
    ) : y(
      g,
      v,
      M,
      A,
      P,
      O,
      N,
      I,
      $
    );
  }, mt = (d, g, v, M, A, P, O, N, I) => {
    let E = 0;
    const V = g.length;
    let $ = d.length - 1, W = V - 1;
    for (; E <= $ && E <= W; ) {
      const Q = d[E], Z = g[E] = I ? dt(g[E]) : tt(g[E]);
      if (Gt(Q, Z))
        w(
          Q,
          Z,
          v,
          null,
          A,
          P,
          O,
          N,
          I
        );
      else
        break;
      E++;
    }
    for (; E <= $ && E <= W; ) {
      const Q = d[$], Z = g[W] = I ? dt(g[W]) : tt(g[W]);
      if (Gt(Q, Z))
        w(
          Q,
          Z,
          v,
          null,
          A,
          P,
          O,
          N,
          I
        );
      else
        break;
      $--, W--;
    }
    if (E > $) {
      if (E <= W) {
        const Q = W + 1, Z = Q < V ? g[Q].el : M;
        for (; E <= W; )
          w(
            null,
            g[E] = I ? dt(g[E]) : tt(g[E]),
            v,
            Z,
            A,
            P,
            O,
            N,
            I
          ), E++;
      }
    } else if (E > W)
      for (; E <= $; )
        Ae(d[E], A, P, !0), E++;
    else {
      const Q = E, Z = E, le = /* @__PURE__ */ new Map();
      for (E = Z; E <= W; E++) {
        const Re = g[E] = I ? dt(g[E]) : tt(g[E]);
        Re.key != null && le.set(Re.key, E);
      }
      let se, he = 0;
      const ge = W - Z + 1;
      let Ge = !1, Je = 0;
      const Kt = new Array(ge);
      for (E = 0; E < ge; E++) Kt[E] = 0;
      for (E = Q; E <= $; E++) {
        const Re = d[E];
        if (he >= ge) {
          Ae(Re, A, P, !0);
          continue;
        }
        let Qe;
        if (Re.key != null)
          Qe = le.get(Re.key);
        else
          for (se = Z; se <= W; se++)
            if (Kt[se - Z] === 0 && Gt(Re, g[se])) {
              Qe = se;
              break;
            }
        Qe === void 0 ? Ae(Re, A, P, !0) : (Kt[Qe - Z] = E + 1, Qe >= Je ? Je = Qe : Ge = !0, w(
          Re,
          g[Qe],
          v,
          null,
          A,
          P,
          O,
          N,
          I
        ), he++);
      }
      const Po = Ge ? Ja(Kt) : Tt;
      for (se = Po.length - 1, E = ge - 1; E >= 0; E--) {
        const Re = Z + E, Qe = g[Re], To = g[Re + 1], Mo = Re + 1 < V ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          To.el || io(To)
        ) : M;
        Kt[E] === 0 ? w(
          null,
          Qe,
          v,
          Mo,
          A,
          P,
          O,
          N,
          I
        ) : Ge && (se < 0 || E !== Po[se] ? Oe(Qe, v, Mo, 2) : se--);
      }
    }
  }, Oe = (d, g, v, M, A = null) => {
    const { el: P, type: O, transition: N, children: I, shapeFlag: E } = d;
    if (E & 6) {
      Oe(d.component.subTree, g, v, M);
      return;
    }
    if (E & 128) {
      d.suspense.move(g, v, M);
      return;
    }
    if (E & 64) {
      O.move(d, g, v, Fe);
      return;
    }
    if (O === fe) {
      n(P, g, v);
      for (let $ = 0; $ < I.length; $++)
        Oe(I[$], g, v, M);
      n(d.anchor, g, v);
      return;
    }
    if (O === br) {
      T(d, g, v);
      return;
    }
    if (M !== 2 && E & 1 && N)
      if (M === 0)
        N.persisted && !P[pr] ? n(P, g, v) : (N.beforeEnter(P), n(P, g, v), Te(() => N.enter(P), A));
      else {
        const { leave: $, delayLeave: W, afterLeave: Q } = N, Z = () => {
          d.ctx.isUnmounted ? i(P) : n(P, g, v);
        }, le = () => {
          const se = P._isLeaving || !!P[pr];
          P._isLeaving && P[pr](
            !0
            /* cancelled */
          ), N.persisted && !se ? Z() : $(P, () => {
            Z(), Q && Q();
          });
        };
        W ? W(P, Z, le) : le();
      }
    else
      n(P, g, v);
  }, Ae = (d, g, v, M = !1, A = !1) => {
    const {
      type: P,
      props: O,
      ref: N,
      children: I,
      dynamicChildren: E,
      shapeFlag: V,
      patchFlag: $,
      dirs: W,
      cacheIndex: Q,
      memo: Z
    } = d;
    if (($ === -2 || E && E.hasOnce) && (A = !1), N != null && (st(), rn(N, null, v, d, !0), lt()), Q != null && (!d.ctx || d.ctx === g) && (g.renderCache[Q] = void 0), V & 256) {
      g.ctx.deactivate(d);
      return;
    }
    const le = V & 1 && W, se = !on(d);
    let he;
    if (se && (he = O && O.onVnodeBeforeUnmount) && Ye(he, g, d), V & 6)
      Vt(d.component, v, M);
    else {
      if (V & 128) {
        d.suspense.unmount(v, M);
        return;
      }
      le && Ct(d, null, g, "beforeUnmount"), V & 64 ? d.type.remove(
        d,
        g,
        v,
        Fe,
        M
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (P !== fe || $ > 0 && $ & 64) ? bt(
        E,
        g,
        v,
        !1,
        !0
      ) : (P === fe && $ & 384 || !A && V & 16) && bt(I, g, v), M && qt(d);
    }
    const ge = Z != null && Q == null;
    (se && (he = O && O.onVnodeUnmounted) || le || ge) && Te(() => {
      he && Ye(he, g, d), le && Ct(d, null, g, "unmounted"), ge && (d.el = null);
    }, v);
  }, qt = (d) => {
    const { type: g, el: v, anchor: M, transition: A } = d, P = g === fe;
    if (P && !A) {
      kn(v, M);
      return;
    }
    if (g === br) {
      k(d), A && !A.persisted && A.afterLeave && A.afterLeave();
      return;
    }
    const O = P ? eo(d) : d, N = () => {
      P ? f(v) && kn(v, M) : i(v), A && !A.persisted && A.afterLeave && A.afterLeave();
    };
    if (O && O.shapeFlag & 1 && A && !A.persisted) {
      const { leave: I, delayLeave: E } = A, V = O.el, $ = () => I(V, N);
      E ? E(V, N, $) : $();
    } else
      N();
  }, kn = (d, g) => {
    let v;
    for (; d !== g; )
      v = h(d), i(d), d = v;
    i(g);
  }, Vt = (d, g, v) => {
    const { bum: M, scope: A, job: P, subTree: O, um: N, m: I, a: E } = d;
    Wo(I), Wo(E), M && Ln(M), A.stop(), P ? (P.flags |= 8, Ae(O, d, g, v)) : d.vnode.el && O && (O.transition = d.vnode.transition, Ae(O, d, g, v)), N && Te(N, g), Te(() => {
      d.isUnmounted = !0;
    }, g);
  }, bt = (d, g, v, M = !1, A = !1, P = 0) => {
    for (let O = P; O < d.length; O++)
      Ae(d[O], g, v, M, A);
  }, Pe = (d) => {
    if (d.shapeFlag & 6)
      return Pe(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const g = h(d.anchor || d.el), v = g && g[fa];
    return v ? h(v) : g;
  }, $e = (d, g, v) => {
    const M = d && g._vnode ? void 0 : d && d.component ? d.component.uid : nu();
    ia(() => {
      d == null ? g._vnode && Ae(g._vnode, null, null, !0) : w(
        g._vnode || null,
        d,
        g,
        null,
        null,
        null,
        v
      ), g._vnode = d;
    }, M);
  }, Fe = {
    p: w,
    um: Ae,
    m: Oe,
    r: qt,
    mt: U,
    mc: y,
    pc: re,
    pbc: D,
    n: Pe,
    o: e
  };
  return {
    render: $e,
    hydrate: void 0,
    createApp: Ra($e)
  };
}
function mr({ type: e, props: t }, r) {
  return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r;
}
function Et({ effect: e, job: t }, r) {
  r ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ga(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ks(e, t, r = !1) {
  const n = e.children, i = t.children;
  if (J(n) && J(i))
    for (let a = 0; a < n.length; a++) {
      const o = n[a];
      let s = i[a];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = i[a] = dt(i[a]), s.el = o.el), !r && s.patchFlag !== -2 && Ks(o, s)), s.type === ir && (s.patchFlag === -1 && (s = i[a] = dt(s)), s.el = o.el), s.type === We && !s.el && (s.el = o.el);
    }
}
function Ja(e) {
  const t = e.slice(), r = [0];
  let n, i, a, o, s;
  const l = e.length;
  for (n = 0; n < l; n++) {
    const u = e[n];
    if (u !== 0) {
      if (i = r[r.length - 1], e[i] < u) {
        t[n] = i, r.push(n);
        continue;
      }
      for (a = 0, o = r.length - 1; a < o; )
        s = a + o >> 1, e[r[s]] < u ? a = s + 1 : o = s;
      u < e[r[a]] && (a > 0 && (t[n] = r[a - 1]), r[a] = n);
    }
  }
  for (a = r.length, o = r[a - 1]; a-- > 0; )
    r[a] = o, o = t[o];
  return r;
}
function Ws(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ws(t);
}
function Wo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function io(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? io(t.subTree) : null;
}
const Gs = (e) => e.__isSuspense;
function Qa(e, t) {
  t && t.pendingBranch ? J(e) ? t.effects.push(...e) : t.effects.push(e) : oa(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), ir = /* @__PURE__ */ Symbol.for("v-txt"), We = /* @__PURE__ */ Symbol.for("v-cmt"), br = /* @__PURE__ */ Symbol.for("v-stc"), It = [];
let Ne = null;
function K(e = !1) {
  It.push(Ne = e ? null : []);
}
function Js() {
  It.pop(), Ne = It[It.length - 1] || null;
}
let cn = 1;
function Un(e, t = !1) {
  cn += e, e < 0 && Ne && t && (Ne.hasOnce = !0);
}
function Qs(e) {
  return e.dynamicChildren = cn > 0 ? Ne || Tt : null, Js(), cn > 0 && Ne && Ne.push(e), e;
}
function G(e, t, r, n, i, a) {
  return Qs(
    x(
      e,
      t,
      r,
      n,
      i,
      a,
      !0
    )
  );
}
function Ya(e, t, r, n, i) {
  return Qs(
    Ce(
      e,
      t,
      r,
      n,
      i,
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
const Ys = ({ key: e }) => e ?? null, In = ({
  ref: e,
  ref_key: t,
  ref_for: r
}) => (typeof e == "number" && (e = "" + e), e != null ? de(e) || /* @__PURE__ */ ve(e) || Y(e) ? { i: qe, r: e, k: t, f: !!r } : e : null);
function x(e, t = null, r = null, n = 0, i = null, a = e === fe ? 0 : 1, o = !1, s = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ys(t),
    ref: t && In(t),
    scopeId: Ss,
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
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: qe
  };
  return s ? (jn(l, r), a & 128 && e.normalize(l)) : r && (l.shapeFlag |= de(r) ? 8 : 16), cn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ne && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || a & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ne.push(l), l;
}
const Ce = Xa;
function Xa(e, t = null, r = null, n = 0, i = null, a = !1) {
  if ((!e || e === Sa) && (e = We), fn(e)) {
    const s = zt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return r && jn(s, r), cn > 0 && !a && Ne && (s.shapeFlag & 6 ? Ne[Ne.indexOf(e)] = s : Ne.push(s)), s.patchFlag = -2, s;
  }
  if (uu(e) && (e = e.__vccOpts), t) {
    t = Za(t);
    let { class: s, style: l } = t;
    s && !de(s) && (t.class = Xn(s)), ie(l) && (/* @__PURE__ */ wo(l) && !J(l) && (l = ke({}, l)), t.style = fo(l));
  }
  const o = de(e) ? 1 : Gs(e) ? 128 : nr(e) ? 64 : ie(e) ? 4 : Y(e) ? 2 : 0;
  return x(
    e,
    t,
    r,
    n,
    i,
    o,
    a,
    !0
  );
}
function Za(e) {
  return e ? /* @__PURE__ */ wo(e) || Ds(e) ? ke({}, e) : e : null;
}
function zt(e, t, r = !1, n = !1) {
  const { props: i, ref: a, patchFlag: o, children: s, transition: l } = e, u = t ? eu(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Ys(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      r && a ? J(a) ? a.concat(In(t)) : [a, In(t)] : In(t)
    ) : a,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: s,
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
    ssContent: e.ssContent && zt(e.ssContent),
    ssFallback: e.ssFallback && zt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && n && qn(
    c,
    l.clone(c)
  ), c;
}
function ye(e = " ", t = 0) {
  return Ce(ir, null, e, t);
}
function Me(e = "", t = !1) {
  return t ? (K(), Ya(We, null, e)) : Ce(We, null, e);
}
function tt(e) {
  return e == null || typeof e == "boolean" ? Ce(We) : J(e) ? Ce(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : fn(e) ? dt(e) : Ce(ir, null, String(e));
}
function dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : zt(e);
}
function jn(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (J(t))
    r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), jn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      r = 32;
      const i = t._;
      !i && !Ds(t) ? t._ctx = qe : i === 3 && qe && (qe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Y(t)) {
    if (n & 65) {
      jn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: qe }, r = 32;
  } else
    t = String(t), n & 64 ? (r = 16, t = [ye(t)]) : r = 8;
  e.children = t, e.shapeFlag |= r;
}
function eu(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Xn([t.class, n.class]));
      else if (i === "style")
        t.style = fo([t.style, n.style]);
      else if (Wn(i)) {
        const a = t[i], o = n[i];
        o && a !== o && !(J(a) && a.includes(o)) ? t[i] = a ? [].concat(a, o) : o : o == null && a == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Gn(i) && (t[i] = o);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function Ye(e, t, r, n = null) {
  Ke(e, t, 7, [
    r,
    n
  ]);
}
const tu = Ns();
let Xs = 0;
function nu() {
  return Xs;
}
function ru(e, t, r) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || tu, a = {
    uid: Xs++,
    vnode: e,
    type: n,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Ml(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: js(n, i),
    emitsOptions: Os(n, i),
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
const ou = () => Se || qe;
let Hn, dn;
{
  const e = Yn(), t = (r, n) => {
    let i;
    return (i = e[r]) || (i = e[r] = []), i.push(n), (a) => {
      i.length > 1 ? i.forEach((o) => o(a)) : i[0](a);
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
}, Go = () => {
  Se && Se.scope.off(), Hn(null);
};
function Zs(e) {
  return e.vnode.shapeFlag & 4;
}
let hn = !1;
function iu(e, t = !1, r = !1) {
  t && dn(t);
  const { props: n, children: i } = e.vnode, a = Zs(e);
  Da(e, n, a, t), za(e, i, r || t);
  const o = a ? su(e, t) : void 0;
  return t && dn(!1), o;
}
function su(e, t) {
  const r = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ca);
  const { setup: n } = r;
  if (n) {
    st();
    const i = e.setupContext = n.length > 1 ? au(e) : null, a = bn(e), o = mn(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), s = Gi(o);
    if (lt(), a(), (s || e.sp) && !on(e) && Ps(e), s) {
      if (o.then(Go, Go), t)
        return o.then((l) => {
          dn(!0);
          try {
            Jo(e, l, t);
          } finally {
            dn(!1);
          }
        }).catch((l) => {
          tr(l, e, 0);
        });
      e.asyncDep = o;
    } else
      Jo(e, o);
  } else
    el(e);
}
function Jo(e, t, r) {
  Y(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ie(t) && (e.setupState = ys(t)), el(e);
}
function el(e, t, r) {
  const n = e.type;
  e.render || (e.render = n.render || ot);
  {
    const i = bn(e);
    st();
    try {
      Ea(e);
    } finally {
      lt(), i();
    }
  }
}
const lu = {
  get(e, t) {
    return we(e, "get", ""), e[t];
  }
};
function au(e) {
  const t = (r) => {
    e.exposed = r || {};
  };
  return {
    attrs: new Proxy(e.attrs, lu),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ys(Gl(e.exposed)), {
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
function uu(e) {
  return Y(e) && "__vccOpts" in e;
}
const nt = (e, t) => /* @__PURE__ */ Zl(e, t, hn);
function pn(e, t, r) {
  try {
    Un(-1);
    const n = arguments.length;
    return n === 2 ? ie(t) && !J(t) ? fn(t) ? Ce(e, null, [t]) : Ce(e, t) : Ce(e, null, t) : (n > 3 ? r = Array.prototype.slice.call(arguments, 2) : n === 3 && fn(r) && (r = [r]), Ce(e, t, r));
  } finally {
    Un(1);
  }
}
const cu = "3.5.44";
let so;
const Qo = typeof window < "u" && window.trustedTypes;
if (Qo)
  try {
    so = /* @__PURE__ */ Qo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const tl = so ? (e) => so.createHTML(e) : (e) => e, fu = "http://www.w3.org/2000/svg", du = "http://www.w3.org/1998/Math/MathML", ft = typeof document < "u" ? document : null, Yo = ft && /* @__PURE__ */ ft.createElement("template"), hu = {
  insert: (e, t, r) => {
    t.insertBefore(e, r || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, r, n) => {
    const i = t === "svg" ? ft.createElementNS(fu, e) : t === "mathml" ? ft.createElementNS(du, e) : r ? ft.createElement(e, { is: r }) : ft.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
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
  insertStaticContent(e, t, r, n, i, a) {
    const o = r ? r.previousSibling : t.lastChild;
    if (i && (i === a || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), r), !(i === a || !(i = i.nextSibling)); )
        ;
    else {
      Yo.innerHTML = tl(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const s = Yo.content;
      if (n === "svg" || n === "mathml") {
        const l = s.firstChild;
        for (; l.firstChild; )
          s.appendChild(l.firstChild);
        s.removeChild(l);
      }
      t.insertBefore(s, r);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      r ? r.previousSibling : t.lastChild
    ];
  }
}, pu = /* @__PURE__ */ Symbol("_vtc");
function gu(e, t, r) {
  const n = e[pu];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t;
}
const Xo = /* @__PURE__ */ Symbol("_vod"), mu = /* @__PURE__ */ Symbol("_vsh"), bu = /* @__PURE__ */ Symbol(""), yu = /(?:^|;)\s*display\s*:/;
function wu(e, t, r) {
  const n = e.style, i = de(r);
  let a = !1;
  if (r && !i) {
    if (t)
      if (de(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          r[s] == null && Xt(n, s, "");
        }
      else
        for (const o in t)
          r[o] == null && Xt(n, o, "");
    for (const o in r) {
      o === "display" && (a = !0);
      const s = r[o];
      s != null ? ku(
        e,
        o,
        !de(t) && t ? t[o] : void 0,
        s
      ) || Xt(n, o, s) : Xt(n, o, "");
    }
  } else if (i) {
    if (t !== r) {
      const o = n[bu];
      o && (r += ";" + o), n.cssText = r, a = yu.test(r);
    }
  } else t && e.removeAttribute("style");
  Xo in e && ((!i || t !== r) && (e[Xo] = a ? n.display : ""), e[mu] && (n.display = "none"));
}
const En = /\s*!important$/;
function Xt(e, t, r) {
  if (J(r))
    r.forEach((n) => Xt(e, t, n));
  else if (r == null && (r = ""), t.startsWith("--"))
    En.test(r) ? e.setProperty(t, r.replace(En, ""), "important") : e.setProperty(t, r);
  else {
    const n = vu(e, t);
    En.test(r) ? e.setProperty(
      Ot(n),
      r.replace(En, ""),
      "important"
    ) : e[n] = r;
  }
}
const Zo = ["Webkit", "Moz", "ms"], yr = {};
function vu(e, t) {
  const r = yr[t];
  if (r)
    return r;
  let n = ze(t);
  if (n !== "filter" && n in e)
    return yr[t] = n;
  n = Yi(n);
  for (let i = 0; i < Zo.length; i++) {
    const a = Zo[i] + n;
    if (a in e)
      return yr[t] = a;
  }
  return t;
}
function ku(e, t, r, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && de(n) && r === n;
}
const ei = "http://www.w3.org/1999/xlink";
function ti(e, t, r, n, i, a = El(t)) {
  n && t.startsWith("xlink:") ? r == null ? e.removeAttributeNS(ei, t.slice(6, t.length)) : e.setAttributeNS(ei, t, r) : r == null || a && !Zi(r) ? e.removeAttribute(t) : e.setAttribute(
    t,
    a ? "" : it(r) ? String(r) : r
  );
}
function ni(e, t, r, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    r != null && (e[t] = t === "innerHTML" ? tl(r) : r);
    return;
  }
  const a = e.tagName;
  if (t === "value" && a !== "PROGRESS" && // custom elements may use _value internally
  !a.includes("-")) {
    const s = a === "OPTION" ? e.getAttribute("value") || "" : e.value, l = r == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(r);
    (s !== l || !("_value" in e)) && (e.value = l), r == null && e.removeAttribute(t), e._value = r;
    return;
  }
  let o = !1;
  if (r === "" || r == null) {
    const s = typeof e[t];
    s === "boolean" ? r = Zi(r) : r == null && s === "string" ? (r = "", o = !0) : s === "number" && (r = 0, o = !0);
  }
  try {
    e[t] = r;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function Pt(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function xu(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
const ri = /* @__PURE__ */ Symbol("_vei");
function _u(e, t, r, n, i = null) {
  const a = e[ri] || (e[ri] = {}), o = a[t];
  if (n && o)
    o.value = n;
  else {
    const [s, l] = Eu(t);
    if (n) {
      const u = a[t] = Tu(
        n,
        i
      );
      Pt(e, s, u, l);
    } else o && (xu(e, s, o, l), a[t] = void 0);
  }
}
const Su = /(Once|Passive|Capture)$/, Cu = /^on:?(?:Once|Passive|Capture)$/;
function Eu(e) {
  let t, r;
  for (; (r = e.match(Su)) && !Cu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - r[1].length), t[r[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ot(e.slice(2)), t];
}
let wr = 0;
const Au = /* @__PURE__ */ Promise.resolve(), Pu = () => wr || (Au.then(() => wr = 0), wr = Date.now());
function Tu(e, t) {
  const r = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= r.attached)
      return;
    const i = r.value;
    if (J(i)) {
      const a = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        a.call(n), n._stopped = !0;
      };
      const o = i.slice(), s = [n];
      for (let l = 0; l < o.length && !n._stopped; l++) {
        const u = o[l];
        u && Ke(
          u,
          t,
          5,
          s
        );
      }
    } else
      Ke(
        i,
        t,
        5,
        [n]
      );
  };
  return r.value = e, r.attached = Pu(), r;
}
const oi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mu = (e, t, r, n, i, a) => {
  const o = i === "svg";
  t === "class" ? gu(e, n, o) : t === "style" ? wu(e, r, n) : Wn(t) ? Gn(t) || _u(e, t, r, n, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Lu(e, t, n, o)) ? (ni(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ti(e, t, n, o, a, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Ru(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !de(n))) ? ni(e, ze(t), n, a, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ti(e, t, n, o));
};
function Lu(e, t, r, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && oi(t) && Y(r));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return oi(t) && de(r) ? !1 : t in e;
}
function Ru(e, t) {
  const r = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!r)
    return !1;
  const n = ze(t);
  return Array.isArray(r) ? r.some((i) => ze(i) === n) : Object.keys(r).some((i) => ze(i) === n);
}
const zn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return J(t) ? (r) => Ln(t, r) : t;
};
function Iu(e) {
  e.target.composing = !0;
}
function ii(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = /* @__PURE__ */ Symbol("_assign"), An = /* @__PURE__ */ Symbol("_initialValue");
function vr(e, t, r) {
  return t && (e = e.trim()), r && (e = Qn(e)), e;
}
const vt = {
  created(e, { modifiers: { lazy: t, trim: r, number: n } }, i) {
    e.parentNode && (e.type === "text" ? e[An] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[An] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Mt] = zn(i);
    const a = n || i.props && i.props.type === "number";
    Pt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Mt](vr(e.value, r, a));
    }), (r || a) && Pt(e, "change", () => {
      e.value = vr(e.value, r, a);
    }), t || (Pt(e, "compositionstart", Iu), Pt(e, "compositionend", ii), Pt(e, "change", ii));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: r, number: n } }) {
    const i = t ?? "", a = e[An];
    delete e[An], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Mt](vr(e.value, r, n)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: r, modifiers: { lazy: n, trim: i, number: a } }, o) {
    if (e[Mt] = zn(o), e.composing) return;
    const s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Qn(e.value) : e.value, l = t ?? "";
    if (s === l)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (n && t === r || i && e.value.trim() === l) || (e.value = l);
  }
}, He = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: r } }, n) {
    e._modelValue = t, Pt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => r ? Qn(Vn(l)) : Vn(l)
      ), a = e.multiple, o = a ? Nt(e._modelValue) ? new Set(i) : i : i[0], s = e._pendingValue = [
        a,
        a ? J(o) ? i.slice() : i : o
      ];
      try {
        e[Mt](o);
      } finally {
        $n(() => {
          e._pendingValue === s && (e._pendingValue = void 0);
        });
      }
    }), e[Mt] = zn(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    si(e, t);
  },
  beforeUpdate(e, { value: t }, r) {
    e._modelValue = t, e[Mt] = zn(r);
  },
  updated(e, { value: t }) {
    const r = e._pendingValue;
    e._pendingValue = void 0, (!r || r[0] !== e.multiple || !Nu(t, r[1], r[0])) && si(e, t);
  }
};
function Nu(e, t, r) {
  if (!r || J(e)) return _t(e, t);
  if (Nt(e)) {
    if (e.size !== t.length) return !1;
    for (const n of t)
      if (!e.has(n)) return !1;
    return !0;
  }
  return !1;
}
function si(e, t) {
  const r = e.multiple, n = J(t);
  if (!(r && !n && !Nt(t))) {
    for (let i = 0, a = e.options.length; i < a; i++) {
      const o = e.options[i], s = Vn(o);
      if (r)
        if (n) {
          const l = typeof s;
          l === "string" || l === "number" ? o.selected = t.some((u) => String(u) === String(s)) : o.selected = Tl(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (_t(Vn(o), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Vn(e) {
  return "_value" in e ? e._value : e.value;
}
const Ou = ["ctrl", "shift", "alt", "meta"], $u = {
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
  return r[n] || (r[n] = ((i, ...a) => {
    for (let o = 0; o < t.length; o++) {
      const s = $u[t[o]];
      if (s && s(i, t)) return;
    }
    return e(i, ...a);
  }));
}, Fu = /* @__PURE__ */ ke({ patchProp: Mu }, hu);
let li;
function qu() {
  return li || (li = Ka(Fu));
}
const ai = ((...e) => {
  const t = qu().createApp(...e), { mount: r } = t;
  return t.mount = (n) => {
    const i = Du(n);
    if (!i) return;
    const a = t._component;
    !Y(a) && !a.render && !a.template && (a.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = r(i, !1, Bu(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Bu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Du(e) {
  return de(e) ? document.querySelector(e) : e;
}
const Uu = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
};
const ui = (e) => e === "";
const ju = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
const ci = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Hu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
);
const zu = (e) => {
  const t = Hu(e);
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
const Vu = ({
  name: e,
  iconNode: t,
  absoluteStrokeWidth: r,
  "absolute-stroke-width": n,
  strokeWidth: i,
  "stroke-width": a,
  size: o = Jt.width,
  color: s = Jt.stroke,
  ...l
}, { slots: u }) => pn(
  "svg",
  {
    ...Jt,
    ...l,
    width: o,
    height: o,
    stroke: s,
    "stroke-width": ui(r) || ui(n) || r === !0 || n === !0 ? Number(i || a || Jt["stroke-width"]) * 24 / Number(o) : i || a || Jt["stroke-width"],
    class: ju(
      "lucide",
      l.class,
      ...e ? [`lucide-${ci(zu(e))}-icon`, `lucide-${ci(e)}`] : ["lucide-icon"]
    ),
    ...!u.default && !Uu(l) && { "aria-hidden": "true" }
  },
  [...t.map((c) => pn(...c)), ...u.default ? [u.default()] : []]
);
const nl = (e, t) => (r, { slots: n, attrs: i }) => pn(
  Vu,
  {
    ...i,
    ...r,
    iconNode: t,
    name: e
  },
  n
);
const Ku = nl("printer", [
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
const Wu = nl("qr-code", [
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
function Gu(e) {
  return !!e?.displayUom && e.displayUom !== e.stockUom && Number.isFinite(e.qtyInPack) && e.qtyInPack > 0;
}
function rl(e) {
  return e.skipPrepacking ? e.postpacking : e.prepacking;
}
function ol(e) {
  const t = Number(rl(e)?.goodQty), r = Gu(e) ? e.qtyInPack : 1;
  return Math.max(1, Math.ceil(t / r - 1e-8));
}
function fi(e, t, r) {
  const n = Number(t), i = Number(r);
  if (t === "" || r === "" || !Number.isInteger(n) || !Number.isInteger(i)) return [];
  const [a, o] = n <= i ? [n, i] : [i, n];
  return [...new Set(e.map((s) => Number(s.label_number)))].filter((s) => s >= a && s <= o).sort((s, l) => s - l);
}
const be = /* @__PURE__ */ er({ workOrder: "", labelCount: 0, afterSave: "" });
function il(e, t, r = "") {
  be.workOrder = e, be.labelCount = t, be.afterSave = r;
}
const sl = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, i] of t)
    r[n] = i;
  return r;
}, Ju = {
  key: 0,
  class: "toolbar ws-label-actions"
}, Qu = {
  __name: "WorkOrderLabelButton",
  props: { workOrder: { type: Object, required: !0 } },
  setup(e) {
    return (t, r) => oe(rl)(e.workOrder)?.confirmed ? (K(), G("div", Ju, [
      x("button", {
        class: "btn ws-label-print",
        type: "button",
        onClick: r[0] || (r[0] = (n) => oe(il)(e.workOrder.id, oe(ol)(e.workOrder)))
      }, [
        Ce(oe(Ku), {
          size: 14,
          "stroke-width": 2
        }),
        r[1] || (r[1] = ye(" Cetak Label ", -1))
      ])
    ])) : Me("", !0);
  }
}, Yu = /* @__PURE__ */ sl(Qu, [["__scopeId", "data-v-f7673d35"]]);
function ll(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Xu(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var r = function n() {
      var i = !1;
      try {
        i = this instanceof n;
      } catch {
      }
      return i ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    r.prototype = t.prototype;
  } else r = {};
  return Object.defineProperty(r, "__esModule", { value: !0 }), Object.keys(e).forEach(function(n) {
    var i = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(r, n, i.get ? i : {
      enumerable: !0,
      get: function() {
        return e[n];
      }
    });
  }), r;
}
function Zu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var kr = { exports: {} };
const ec = {}, tc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ec
}, Symbol.toStringTag, { value: "Module" })), nc = /* @__PURE__ */ Xu(tc);
var di;
function rc() {
  return di || (di = 1, (function(e, t) {
    var r = (function() {
      Array.isArray || (Array.isArray = function(o) {
        return Object.prototype.toString.call(o) === "[object Array]";
      }), Number.isInteger || (Number.isInteger = function(o) {
        return typeof o == "number" && isFinite(o) && Math.floor(o) === o;
      }), Array.from || (Array.from = function(o) {
        return [].slice.call(o);
      }), String.prototype.padStart || (String.prototype.padStart = function(s, l) {
        if (s = s >> 0, l = String(typeof l < "u" ? l : " "), this.length >= s)
          return String(this);
        for (var u = s - this.length, c = ""; c.length < u; )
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
              var s, l, u;
              return n.tools.promise(function(c, f) {
                s = new n.tools.ws(o), n.websocket.connection = s, u = function() {
                  c(s);
                }, l = function(h) {
                  n.websocket.connection = null, f(h);
                }, s.addEventListener("open", u), s.addEventListener("error", l), s.addEventListener("close", l);
              }).finally(function() {
                s.removeEventListener("open", u), s.removeEventListener("error", l), s.removeEventListener("close", l);
              });
            },
            connectToAddress: function(o) {
              var s = n.tools.getLna();
              n.log.trace("Attempting connection", o);
              var l;
              return s ? (n.log.trace("Connecting with lna.js"), l = s.detectLna(o, n.websocket.setup.webSocketPromise, {
                isWebSocket: !0,
                defaultAddressSpace: "public"
              })) : (n.log.trace("Connecting without lna.js"), l = n.websocket.setup.webSocketPromise(o)), l.catch(function(u) {
                var c = u.denied ? "Connection attempt denied by Local Network Access restrictions" : "Unable to establish connection with " + n.TITLE, f = new Error(c);
                throw s && u instanceof s.LnaError && (f.denied = u.denied, f.permission = u.permission), f;
              });
            },
            /** Loop through possible ports to open connection, sets web socket calls that will settle the promise. */
            findConnection: function(o, s, l) {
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
              var u = function(h) {
                if (n.websocket.shutdown) {
                  l(new Error("Connection attempt cancelled by user"));
                  return;
                }
                if (h.denied) {
                  l(h);
                  return;
                }
                if (o.port.portIndex++, o.usingSecure && o.port.portIndex >= o.port.secure.length || !o.usingSecure && o.port.portIndex >= o.port.insecure.length)
                  if (o.hostIndex >= o.host.length - 1) {
                    l(h);
                    return;
                  } else
                    o.hostIndex++, o.port.portIndex = 0;
                n.websocket.setup.findConnection(o, s, l);
              }, c;
              o.usingSecure ? c = o.protocol.secure + o.host[o.hostIndex] + ":" + o.port.secure[o.port.portIndex] : c = o.protocol.insecure + o.host[o.hostIndex] + ":" + o.port.insecure[o.port.portIndex];
              var f = n.websocket.setup.connectToAddress(c);
              f.then(
                //called on successful connection to qz, begins setup of websocket calls and resolves connect promise after certificate is sent
                function() {
                  if (n.log.info("Established connection with " + n.TITLE + " on " + c), n.websocket.setup.openConnection({ resolve: s, reject: l }), o.keepAlive > 0) {
                    var h = setInterval(function() {
                      if (!n.tools.isActive() || n.websocket.connection.interval !== h) {
                        clearInterval(h);
                        return;
                      }
                      n.websocket.connection.send("ping");
                    }, o.keepAlive * 1e3);
                    n.websocket.connection.interval = h;
                  }
                },
                //called for errors during setup (such as invalid ports), reject connect promise only if all ports have been tried
                function(h) {
                  n.log.trace(h), u(h);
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
              function s(l) {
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
              n.security.callCert().then(s).catch(function(l) {
                n.log.warn("Failed to get certificate:", l), n.security.rejectOnCertFailure ? o.reject(l) : s(null);
              });
            },
            /** Generate unique ID used to map a response to a call. */
            newUID: function() {
              var o = 6;
              return (new Array(o + 1).join("0") + (Math.random() * Math.pow(36, o) << 0).toString(36)).slice(-o);
            }
          },
          dataPromise: function(o, s, l, u) {
            return n.tools.promise(function(c, f) {
              var h = {
                call: o,
                promise: { resolve: c, reject: f },
                params: s,
                signature: l,
                timestamp: u
              };
              n.websocket.connection.sendData(h);
            });
          },
          /** Library of promises awaiting a response, uid -> promise */
          pendingCalls: {},
          /** List of functions to call on error from the websocket. */
          errorCallbacks: [],
          /** Calls all functions registered to listen for errors. */
          callError: function(o) {
            if (Array.isArray(n.websocket.errorCallbacks))
              for (var s = 0; s < n.websocket.errorCallbacks.length; s++)
                n.websocket.errorCallbacks[s](o);
            else
              n.websocket.errorCallbacks(o);
          },
          /** List of function to call on closing from the websocket. */
          closedCallbacks: [],
          /** Calls all functions registered to listen for closing. */
          callClose: function(o) {
            if (Array.isArray(n.websocket.closedCallbacks))
              for (var s = 0; s < n.websocket.closedCallbacks.length; s++)
                n.websocket.closedCallbacks[s](o);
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
              for (var s = 0; s < n.serial.serialCallbacks.length; s++)
                n.serial.serialCallbacks[s](o);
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
              for (var s = 0; s < n.socket.socketCallbacks.length; s++)
                n.socket.socketCallbacks[s](o);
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
              for (var s = 0; s < n.usb.usbCallbacks.length; s++)
                n.usb.usbCallbacks[s](o);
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
              for (var s = 0; s < n.hid.hidCallbacks.length; s++)
                n.hid.hidCallbacks[s](o);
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
              for (var s = 0; s < n.printers.printerCallbacks.length; s++)
                n.printers.printerCallbacks[s](o);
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
              for (var s = 0; s < n.file.fileCallbacks.length; s++)
                n.file.fileCallbacks[s](o);
            else
              n.file.fileCallbacks(o);
          }
        },
        security: {
          /** Function used to resolve promise when acquiring site's public certificate. */
          certHandler: function(o, s) {
            s();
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
            const s = [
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
            return o != null && s.indexOf(o) === -1;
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
            return n.tools.promise(function(s, l) {
              l(o);
            });
          },
          stringify: function(o) {
            var s = Array.prototype.toJSON;
            delete Array.prototype.toJSON;
            function l(c, f) {
              if (c !== "promise")
                return f;
            }
            var u = JSON.stringify(o, l);
            return s && (Array.prototype.toJSON = s), u;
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
              if (typeof Zu == "function")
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
              var s = document.createElement("a");
              return s.href = o, s.href;
            } else
              return nc.resolve(o);
          },
          relative: function(o) {
            for (var s = 0; s < o.length; s++)
              if (o[s].constructor === Object) {
                var l = !1;
                o[s].data && o[s].data.search && o[s].data.search(/data:image\/\w+;base64,/) === 0 ? (o[s].flavor = "base64", o[s].data = o[s].data.replace(/^data:image\/\w+;base64,/, "")) : o[s].flavor ? ["FILE", "XML"].indexOf(o[s].flavor.toUpperCase()) > -1 && (l = !0) : (o[s].format && ["HTML", "IMAGE", "PDF", "FILE", "XML"].indexOf(o[s].format.toUpperCase()) > -1 || o[s].type && (["PIXEL", "IMAGE", "PDF"].indexOf(o[s].type.toUpperCase()) > -1 && !o[s].format || ["HTML", "PDF"].indexOf(o[s].type.toUpperCase()) > -1 && (!o[s].format || o[s].format.toUpperCase() === "FILE"))) && (l = !0), l && (o[s].data = n.tools.absolute(o[s].data)), o[s].options && typeof o[s].options.overlay == "string" && (o[s].options.overlay = n.tools.absolute(o[s].options.overlay));
              }
          },
          /** Performs deep copy to target from remaining params */
          extend: function(o) {
            typeof o != "object" && (o = {});
            for (var s = 1; s < arguments.length; s++) {
              var l = arguments[s];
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
          versionCompare: function(o, s, l, u) {
            if (n.tools.assertActive()) {
              var c = n.websocket.connection.semver;
              if (Array.isArray(c)) {
                if (o != null && c.length > 0 && c[0] != o)
                  return c[0] - o;
                if (s != null && c.length > 1 && c[1] != s)
                  return c[1] - s;
                if (l != null && c.length > 2 && c[2] != l)
                  return c[2] - l;
                if (u != null && c.length > 3 && c[3] != u)
                  return Number.isInteger(c[3]) && Number.isInteger(u) ? c[3] - u : c[3].toString().localeCompare(u.toString());
              }
              return 0;
            }
          },
          isVersion: function(o, s, l, u) {
            return n.tools.versionCompare(o, s, l, u) == 0;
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
            return Array.from(o).map(function(s) {
              return s.toString(16).padStart(2, "0");
            }).join("");
          },
          uint8ArrayToBase64: function(o) {
            var s = [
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
              l += s[o[u - 2] >> 2], l += s[(o[u - 2] & 3) << 4 | o[u - 1] >> 4], l += s[(o[u - 1] & 15) << 2 | o[u] >> 6], l += s[o[u] & 63];
            return u === c + 1 && (l += s[o[u - 2] >> 2], l += s[(o[u - 2] & 3) << 4], l += "=="), u === c && (l += s[o[u - 2] >> 2], l += s[(o[u - 2] & 3) << 4 | o[u - 1] >> 4], l += s[(o[u - 1] & 15) << 2], l += "="), l;
          }
        },
        compatible: {
          /** Converts message format to a previous version's */
          data: function(o) {
            for (var s = 0; s < o.length; s++)
              if (o[s].constructor === Object && o[s].data instanceof Uint8Array && o[s].flavor) {
                var l = o[s].flavor.toString().toUpperCase();
                switch (l) {
                  case "BASE64":
                    o[s].data = n.tools.uint8ArrayToBase64(o[s].data);
                    break;
                  case "HEX":
                    o[s].data = n.tools.uint8ArrayToHex(o[s].data);
                    break;
                  default:
                    throw new Error("Uint8Array conversion to '" + l + "' is not supported.");
                }
              }
            if (n.tools.versionCompare(2, 2, 4) < 0)
              for (var s = 0; s < o.length; s++)
                o[s].constructor === Object && o[s].options && typeof o[s].options.dotDensity == "string" && (o[s].options.dotDensity = o[s].options.dotDensity.toLowerCase().replace("-legacy", ""));
            if (n.tools.isVersion(2, 0)) {
              n.log.trace("Converting print data to v2.0 for " + n.websocket.connection.version);
              for (var s = 0; s < o.length; s++)
                o[s].constructor === Object && (o[s].type && o[s].type.toUpperCase() === "RAW" && o[s].format && o[s].format.toUpperCase() === "IMAGE" && (o[s].flavor && o[s].flavor.toUpperCase() === "BASE64" && (o[s].data = "data:image/compat;base64," + o[s].data), o[s].flavor = "IMAGE"), (o[s].type && o[s].type.toUpperCase() === "RAW" || o[s].format && o[s].format.toUpperCase() === "COMMAND") && (o[s].format = "RAW"), o[s].type = o[s].format, o[s].format = o[s].flavor, delete o[s].flavor);
            }
          },
          /* Converts config defaults to match previous version */
          config: function(o, s) {
            return n.tools.isVersion(2, 0) && (s.rasterize || (o.rasterize = !0)), n.tools.versionCompare(2, 2) < 0 && o.forceRaw !== "undefined" && (o.altPrinting = o.forceRaw, delete o.forceRaw), n.tools.versionCompare(2, 1, 2, 11) < 0 && o.spool && (o.spool.size && (o.perSpool = o.spool.size, delete o.spool.size), o.spool.end && (o.endOfDoc = o.spool.end, delete o.spool.end), delete o.spool), o;
          },
          /** Compat wrapper with previous version **/
          networking: function(o, s, l, u, c) {
            return n.tools.isVersion(2, 0) ? n.tools.promise(function(f, h) {
              n.websocket.dataPromise("websocket.getNetworkInfo", {
                hostname: o,
                port: s
              }, l, u).then(function(p) {
                f(typeof c < "u" ? c(p) : p);
              }, h);
            }) : n.tools.promise(function(f, h) {
              n.websocket.dataPromise("networking.device", {
                hostname: o,
                port: s
              }, l, u).then(function(p) {
                f({ ipAddress: p.ip, macAddress: p.mac });
              }, h);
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
            for (var s = [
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
            ], l = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], u = o.length / 4 + 2, c = Math.ceil(u / 16), f = new Array(c), h = 0; h < c; h++) {
              f[h] = new Array(16);
              for (var p = 0; p < 16; p++)
                f[h][p] = o.charCodeAt(h * 64 + p * 4) << 24 | o.charCodeAt(h * 64 + p * 4 + 1) << 16 | o.charCodeAt(h * 64 + p * 4 + 2) << 8 | o.charCodeAt(h * 64 + p * 4 + 3);
            }
            f[c - 1][14] = (o.length - 1) * 8 / Math.pow(2, 32), f[c - 1][14] = Math.floor(f[c - 1][14]), f[c - 1][15] = (o.length - 1) * 8 & 4294967295;
            for (var m = new Array(64), w, q, S, _, T, k, z, C, h = 0; h < c; h++) {
              for (var b = 0; b < 16; b++)
                m[b] = f[h][b];
              for (var b = 16; b < 64; b++)
                m[b] = n.SHA._dev1(m[b - 2]) + m[b - 7] + n.SHA._dev0(m[b - 15]) + m[b - 16] & 4294967295;
              w = l[0], q = l[1], S = l[2], _ = l[3], T = l[4], k = l[5], z = l[6], C = l[7];
              for (var b = 0; b < 64; b++) {
                var y = C + n.SHA._sig1(T) + n.SHA._ch(T, k, z) + s[b] + m[b], L = n.SHA._sig0(w) + n.SHA._maj(w, q, S);
                C = z, z = k, k = T, T = _ + y & 4294967295, _ = S, S = q, q = w, w = y + L & 4294967295;
              }
              l[0] = l[0] + w & 4294967295, l[1] = l[1] + q & 4294967295, l[2] = l[2] + S & 4294967295, l[3] = l[3] + _ & 4294967295, l[4] = l[4] + T & 4294967295, l[5] = l[5] + k & 4294967295, l[6] = l[6] + z & 4294967295, l[7] = l[7] + C & 4294967295;
            }
            return n.SHA._hexStr(l[0]) + n.SHA._hexStr(l[1]) + n.SHA._hexStr(l[2]) + n.SHA._hexStr(l[3]) + n.SHA._hexStr(l[4]) + n.SHA._hexStr(l[5]) + n.SHA._hexStr(l[6]) + n.SHA._hexStr(l[7]);
          },
          // Rotates right (circular right shift) value x by n positions
          _rotr: function(o, s) {
            return s >>> o | s << 32 - o;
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
          _ch: function(o, s, l) {
            return o & s ^ ~o & l;
          },
          _maj: function(o, s, l) {
            return o & s ^ o & l ^ s & l;
          },
          // note can't use toString(16) as it is implementation-dependant, and in IE returns signed numbers when used on full words
          _hexStr: function(o) {
            for (var s = "", l, u = 7; u >= 0; u--)
              l = o >>> u * 4 & 15, s += l.toString(16);
            return s;
          },
          // implementation of deprecated unescape() based on https://cwestblog.com/2011/05/23/escape-unescape-deprecated/ (and comments)
          _unescape: function(o) {
            return o.replace(/%(u[\da-f]{4}|[\da-f]{2})/gi, function(s) {
              if (s.length - 1)
                return String.fromCharCode(parseInt(s.substring(s.length - 3 ? 2 : 1), 16));
              var l = s.charCodeAt(0);
              return l < 256 ? "%" + (0 + l.toString(16)).slice(-2).toUpperCase() : "%u" + ("000" + l.toString(16)).slice(-4).toUpperCase();
            });
          },
          _utf8Encode: function(o) {
            return n.SHA._unescape(encodeURIComponent(o));
          }
          //@formatter:on
        }
      };
      function i(o, s) {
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
        }, this.setPrinter(o), this.reconfigure(s);
      }
      i.prototype.print = function(o, s, l) {
        a.print(this, o, s, l);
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
            return n.tools.promise(function(s, l) {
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
                var h = !1, p = function() {
                  h || (h = !0, o && f < o.retries ? c(f + 1) : (n.websocket.connection = null, l.apply(null, arguments)));
                }, m = function() {
                  var w = n.tools.extend({}, n.websocket.connectConfig, o);
                  n.websocket.setup.findConnection(w, s, p);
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
            return n.tools.promise(function(o, s) {
              n.websocket.connection != null ? n.tools.isActive() || n.websocket.connection.readyState === n.tools.ws.CONNECTING ? (n.websocket.shutdown = !0, n.websocket.connection.promise = { resolve: o, reject: s }, n.websocket.connection.close()) : s(new Error("Current connection is still closing")) : s(new Error("No open connection with " + n.TITLE));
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
          getDefault: function(o, s) {
            return n.websocket.dataPromise("printers.getDefault", null, o, s);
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
          find: function(o, s, l) {
            return n.websocket.dataPromise("printers.find", { query: o }, s, l);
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
          startListening: function(o, s) {
            Array.isArray(o) || (o = [o]);
            var l = {
              printerNames: o
            };
            return s && s.jobData == !0 && (l.jobData = !0), s && s.maxJobData && (l.maxJobData = s.maxJobData), s && s.flavor && (l.flavor = s.flavor), n.websocket.dataPromise("printers.startListening", l);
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
          create: function(o, s) {
            return new i(o, s);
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
        print: function(o, s) {
          var l = !1, u = [], c = [];
          arguments.length >= 3 && (typeof arguments[2] == "boolean" ? (l = arguments[2], arguments.length >= 5 && (u = arguments[3], c = arguments[4])) : arguments.length >= 4 && (u = arguments[2], c = arguments[3]), u && !Array.isArray(u) && (u = [u]), c && !Array.isArray(c) && (c = [c])), Array.isArray(o) || (o = [o]), Array.isArray(s[0]) || (s = [s]);
          for (var f = 0; f < s.length; f++)
            n.tools.relative(s[f]), n.compatible.data(s[f]);
          for (var h = function(_) {
            var T = {
              printer: _.config.getPrinter(),
              options: _.config.getOptions(),
              data: _.data
            };
            return n.websocket.dataPromise("print", T, _.signature, _.timestamp);
          }, p = [], m = 0; m < o.length || m < s.length; m++)
            (function(_) {
              var T = {
                config: o[Math.min(_, o.length - 1)],
                data: s[Math.min(_, s.length - 1)],
                signature: u[_],
                timestamp: c[_]
              };
              p.push(function() {
                return h(T);
              });
            })(m);
          var w = null;
          if (l) {
            var q = [];
            w = function(_) {
              q.push(_);
            }, p.push(function() {
              return n.tools.promise(function(_, T) {
                q.length ? T(q) : _();
              });
            });
          }
          var S = null;
          return p.reduce(function(_, T) {
            return S = _.catch(w).then(T), S;
          }, n.tools.promise(function(_) {
            _();
          })), S;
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
          openPort: function(o, s) {
            var l = {
              port: o,
              options: s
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
          sendData: function(o, s, l) {
            n.tools.versionCompare(2, 1, 0, 12) >= 0 && (typeof s != "object" && (s = {
              data: s,
              type: "PLAIN"
            }), s.type && s.type.toUpperCase() == "FILE" && (s.data = n.tools.absolute(s.data)));
            var u = {
              port: o,
              data: s,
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
          open: function(o, s, l) {
            var u = {
              host: o,
              port: s,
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
          close: function(o, s) {
            var l = {
              host: o,
              port: s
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
          sendData: function(o, s, l) {
            typeof l != "object" && (l = {
              data: l,
              type: "PLAIN"
            });
            var u = {
              host: o,
              port: s,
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
          list: function(o, s) {
            var l = n.tools.extend({ path: o }, s);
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
          read: function(o, s) {
            var l = n.tools.extend({ path: o }, s);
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
          write: function(o, s) {
            var l = n.tools.extend({ path: o }, s);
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
          remove: function(o, s) {
            var l = n.tools.extend({ path: o }, s);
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
          startListening: function(o, s) {
            s && typeof s.include < "u" && !Array.isArray(s.include) && (s.include = [s.include]), s && typeof s.exclude < "u" && !Array.isArray(s.exclude) && (s.exclude = [s.exclude]);
            var l = n.tools.extend({ path: o }, s);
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
          stopListening: function(o, s) {
            var l = n.tools.extend({ path: o }, s);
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
          device: function(o, s) {
            return n.tools.isVersion(2, 0) ? n.compatible.networking(o, s, null, null, function(l) {
              return { ip: l.ipAddress, mac: l.macAddress };
            }) : n.websocket.dataPromise("networking.device", {
              hostname: o,
              port: s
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
          hostname: function(o, s) {
            return n.tools.versionCompare(2, 2, 2) < 0 ? n.tools.promise(function(l, u) {
              n.websocket.dataPromise("networking.device", { hostname: o, port: s }).then(function(c) {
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
          devices: function(o, s) {
            return n.tools.isVersion(2, 0) ? n.compatible.networking(o, s, null, null, function(l) {
              return [{ ip: l.ipAddress, mac: l.macAddress }];
            }) : n.websocket.dataPromise("networking.devices", {
              hostname: o,
              port: s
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
          setCertificatePromise: function(o, s) {
            n.security.certHandler = o, n.security.rejectOnCertFailure = !!(s && s.rejectOnFailure);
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
          isVersionGreater: function(o, s, l, u) {
            return n.tools.versionCompare(o, s, l, u) > 0;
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
          isVersionLess: function(o, s, l, u) {
            return n.tools.versionCompare(o, s, l, u) < 0;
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
var oc = rc();
const Le = /* @__PURE__ */ ll(oc);
var Dt = {}, xr, hi;
function ic() {
  return hi || (hi = 1, xr = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), xr;
}
var _r = {}, yt = {}, pi;
function $t() {
  if (pi) return yt;
  pi = 1;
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
var Sr = {}, gi;
function So() {
  return gi || (gi = 1, (function(e) {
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
    }, e.from = function(n, i) {
      if (e.isValid(n))
        return n;
      try {
        return t(n);
      } catch {
        return i;
      }
    };
  })(Sr)), Sr;
}
var Cr, mi;
function sc() {
  if (mi) return Cr;
  mi = 1;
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
var Er, bi;
function lc() {
  if (bi) return Er;
  bi = 1;
  function e(t) {
    if (!t || t < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = t, this.data = new Uint8Array(t * t), this.reservedBit = new Uint8Array(t * t);
  }
  return e.prototype.set = function(t, r, n, i) {
    const a = t * this.size + r;
    this.data[a] = n, i && (this.reservedBit[a] = !0);
  }, e.prototype.get = function(t, r) {
    return this.data[t * this.size + r];
  }, e.prototype.xor = function(t, r, n) {
    this.data[t * this.size + r] ^= n;
  }, e.prototype.isReserved = function(t, r) {
    return this.reservedBit[t * this.size + r];
  }, Er = e, Er;
}
var Ar = {}, yi;
function ac() {
  return yi || (yi = 1, (function(e) {
    const t = $t().getSymbolSize;
    e.getRowColCoords = function(n) {
      if (n === 1) return [];
      const i = Math.floor(n / 7) + 2, a = t(n), o = a === 145 ? 26 : Math.ceil((a - 13) / (2 * i - 2)) * 2, s = [a - 7];
      for (let l = 1; l < i - 1; l++)
        s[l] = s[l - 1] - o;
      return s.push(6), s.reverse();
    }, e.getPositions = function(n) {
      const i = [], a = e.getRowColCoords(n), o = a.length;
      for (let s = 0; s < o; s++)
        for (let l = 0; l < o; l++)
          s === 0 && l === 0 || // top-left
          s === 0 && l === o - 1 || // bottom-left
          s === o - 1 && l === 0 || i.push([a[s], a[l]]);
      return i;
    };
  })(Ar)), Ar;
}
var Pr = {}, wi;
function uc() {
  if (wi) return Pr;
  wi = 1;
  const e = $t().getSymbolSize, t = 7;
  return Pr.getPositions = function(n) {
    const i = e(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [i - t, 0],
      // bottom-left
      [0, i - t]
    ];
  }, Pr;
}
var Tr = {}, vi;
function cc() {
  return vi || (vi = 1, (function(e) {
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
    e.isValid = function(i) {
      return i != null && i !== "" && !isNaN(i) && i >= 0 && i <= 7;
    }, e.from = function(i) {
      return e.isValid(i) ? parseInt(i, 10) : void 0;
    }, e.getPenaltyN1 = function(i) {
      const a = i.size;
      let o = 0, s = 0, l = 0, u = null, c = null;
      for (let f = 0; f < a; f++) {
        s = l = 0, u = c = null;
        for (let h = 0; h < a; h++) {
          let p = i.get(f, h);
          p === u ? s++ : (s >= 5 && (o += t.N1 + (s - 5)), u = p, s = 1), p = i.get(h, f), p === c ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), c = p, l = 1);
        }
        s >= 5 && (o += t.N1 + (s - 5)), l >= 5 && (o += t.N1 + (l - 5));
      }
      return o;
    }, e.getPenaltyN2 = function(i) {
      const a = i.size;
      let o = 0;
      for (let s = 0; s < a - 1; s++)
        for (let l = 0; l < a - 1; l++) {
          const u = i.get(s, l) + i.get(s, l + 1) + i.get(s + 1, l) + i.get(s + 1, l + 1);
          (u === 4 || u === 0) && o++;
        }
      return o * t.N2;
    }, e.getPenaltyN3 = function(i) {
      const a = i.size;
      let o = 0, s = 0, l = 0;
      for (let u = 0; u < a; u++) {
        s = l = 0;
        for (let c = 0; c < a; c++)
          s = s << 1 & 2047 | i.get(u, c), c >= 10 && (s === 1488 || s === 93) && o++, l = l << 1 & 2047 | i.get(c, u), c >= 10 && (l === 1488 || l === 93) && o++;
      }
      return o * t.N3;
    }, e.getPenaltyN4 = function(i) {
      let a = 0;
      const o = i.data.length;
      for (let l = 0; l < o; l++) a += i.data[l];
      return Math.abs(Math.ceil(a * 100 / o / 5) - 10) * t.N4;
    };
    function r(n, i, a) {
      switch (n) {
        case e.Patterns.PATTERN000:
          return (i + a) % 2 === 0;
        case e.Patterns.PATTERN001:
          return i % 2 === 0;
        case e.Patterns.PATTERN010:
          return a % 3 === 0;
        case e.Patterns.PATTERN011:
          return (i + a) % 3 === 0;
        case e.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(a / 3)) % 2 === 0;
        case e.Patterns.PATTERN101:
          return i * a % 2 + i * a % 3 === 0;
        case e.Patterns.PATTERN110:
          return (i * a % 2 + i * a % 3) % 2 === 0;
        case e.Patterns.PATTERN111:
          return (i * a % 3 + (i + a) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    e.applyMask = function(i, a) {
      const o = a.size;
      for (let s = 0; s < o; s++)
        for (let l = 0; l < o; l++)
          a.isReserved(l, s) || a.xor(l, s, r(i, l, s));
    }, e.getBestMask = function(i, a) {
      const o = Object.keys(e.Patterns).length;
      let s = 0, l = 1 / 0;
      for (let u = 0; u < o; u++) {
        a(u), e.applyMask(u, i);
        const c = e.getPenaltyN1(i) + e.getPenaltyN2(i) + e.getPenaltyN3(i) + e.getPenaltyN4(i);
        e.applyMask(u, i), c < l && (l = c, s = u);
      }
      return s;
    };
  })(Tr)), Tr;
}
var Tn = {}, ki;
function al() {
  if (ki) return Tn;
  ki = 1;
  const e = So(), t = [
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
  return Tn.getBlocksCount = function(i, a) {
    switch (a) {
      case e.L:
        return t[(i - 1) * 4 + 0];
      case e.M:
        return t[(i - 1) * 4 + 1];
      case e.Q:
        return t[(i - 1) * 4 + 2];
      case e.H:
        return t[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, Tn.getTotalCodewordsCount = function(i, a) {
    switch (a) {
      case e.L:
        return r[(i - 1) * 4 + 0];
      case e.M:
        return r[(i - 1) * 4 + 1];
      case e.Q:
        return r[(i - 1) * 4 + 2];
      case e.H:
        return r[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, Tn;
}
var Mr = {}, Qt = {}, xi;
function fc() {
  if (xi) return Qt;
  xi = 1;
  const e = new Uint8Array(512), t = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let i = 0; i < 255; i++)
      e[i] = n, t[n] = i, n <<= 1, n & 256 && (n ^= 285);
    for (let i = 255; i < 512; i++)
      e[i] = e[i - 255];
  })(), Qt.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return t[n];
  }, Qt.exp = function(n) {
    return e[n];
  }, Qt.mul = function(n, i) {
    return n === 0 || i === 0 ? 0 : e[t[n] + t[i]];
  }, Qt;
}
var _i;
function dc() {
  return _i || (_i = 1, (function(e) {
    const t = fc();
    e.mul = function(n, i) {
      const a = new Uint8Array(n.length + i.length - 1);
      for (let o = 0; o < n.length; o++)
        for (let s = 0; s < i.length; s++)
          a[o + s] ^= t.mul(n[o], i[s]);
      return a;
    }, e.mod = function(n, i) {
      let a = new Uint8Array(n);
      for (; a.length - i.length >= 0; ) {
        const o = a[0];
        for (let l = 0; l < i.length; l++)
          a[l] ^= t.mul(i[l], o);
        let s = 0;
        for (; s < a.length && a[s] === 0; ) s++;
        a = a.slice(s);
      }
      return a;
    }, e.generateECPolynomial = function(n) {
      let i = new Uint8Array([1]);
      for (let a = 0; a < n; a++)
        i = e.mul(i, new Uint8Array([1, t.exp(a)]));
      return i;
    };
  })(Mr)), Mr;
}
var Lr, Si;
function hc() {
  if (Si) return Lr;
  Si = 1;
  const e = dc();
  function t(r) {
    this.genPoly = void 0, this.degree = r, this.degree && this.initialize(this.degree);
  }
  return t.prototype.initialize = function(n) {
    this.degree = n, this.genPoly = e.generateECPolynomial(this.degree);
  }, t.prototype.encode = function(n) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const i = new Uint8Array(n.length + this.degree);
    i.set(n);
    const a = e.mod(i, this.genPoly), o = this.degree - a.length;
    if (o > 0) {
      const s = new Uint8Array(this.degree);
      return s.set(a, o), s;
    }
    return a;
  }, Lr = t, Lr;
}
var Rr = {}, Ir = {}, Nr = {}, Ci;
function ul() {
  return Ci || (Ci = 1, Nr.isValid = function(t) {
    return !isNaN(t) && t >= 1 && t <= 40;
  }), Nr;
}
var Xe = {}, Ei;
function cl() {
  if (Ei) return Xe;
  Ei = 1;
  const e = "[0-9]+", t = "[A-Z $%*+\\-./:]+";
  let r = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  r = r.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + r + `)(?:.|[\r
]))+`;
  Xe.KANJI = new RegExp(r, "g"), Xe.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), Xe.BYTE = new RegExp(n, "g"), Xe.NUMERIC = new RegExp(e, "g"), Xe.ALPHANUMERIC = new RegExp(t, "g");
  const i = new RegExp("^" + r + "$"), a = new RegExp("^" + e + "$"), o = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return Xe.testKanji = function(l) {
    return i.test(l);
  }, Xe.testNumeric = function(l) {
    return a.test(l);
  }, Xe.testAlphanumeric = function(l) {
    return o.test(l);
  }, Xe;
}
var Ai;
function Ft() {
  return Ai || (Ai = 1, (function(e) {
    const t = ul(), r = cl();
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
    function n(i) {
      if (typeof i != "string")
        throw new Error("Param is not a string");
      switch (i.toLowerCase()) {
        case "numeric":
          return e.NUMERIC;
        case "alphanumeric":
          return e.ALPHANUMERIC;
        case "kanji":
          return e.KANJI;
        case "byte":
          return e.BYTE;
        default:
          throw new Error("Unknown mode: " + i);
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
  })(Ir)), Ir;
}
var Pi;
function pc() {
  return Pi || (Pi = 1, (function(e) {
    const t = $t(), r = al(), n = So(), i = Ft(), a = ul(), o = 7973, s = t.getBCHDigit(o);
    function l(h, p, m) {
      for (let w = 1; w <= 40; w++)
        if (p <= e.getCapacity(w, m, h))
          return w;
    }
    function u(h, p) {
      return i.getCharCountIndicator(h, p) + 4;
    }
    function c(h, p) {
      let m = 0;
      return h.forEach(function(w) {
        const q = u(w.mode, p);
        m += q + w.getBitsLength();
      }), m;
    }
    function f(h, p) {
      for (let m = 1; m <= 40; m++)
        if (c(h, m) <= e.getCapacity(m, p, i.MIXED))
          return m;
    }
    e.from = function(p, m) {
      return a.isValid(p) ? parseInt(p, 10) : m;
    }, e.getCapacity = function(p, m, w) {
      if (!a.isValid(p))
        throw new Error("Invalid QR Code version");
      typeof w > "u" && (w = i.BYTE);
      const q = t.getSymbolTotalCodewords(p), S = r.getTotalCodewordsCount(p, m), _ = (q - S) * 8;
      if (w === i.MIXED) return _;
      const T = _ - u(w, p);
      switch (w) {
        case i.NUMERIC:
          return Math.floor(T / 10 * 3);
        case i.ALPHANUMERIC:
          return Math.floor(T / 11 * 2);
        case i.KANJI:
          return Math.floor(T / 13);
        case i.BYTE:
        default:
          return Math.floor(T / 8);
      }
    }, e.getBestVersionForData = function(p, m) {
      let w;
      const q = n.from(m, n.M);
      if (Array.isArray(p)) {
        if (p.length > 1)
          return f(p, q);
        if (p.length === 0)
          return 1;
        w = p[0];
      } else
        w = p;
      return l(w.mode, w.getLength(), q);
    }, e.getEncodedBits = function(p) {
      if (!a.isValid(p) || p < 7)
        throw new Error("Invalid QR Code version");
      let m = p << 12;
      for (; t.getBCHDigit(m) - s >= 0; )
        m ^= o << t.getBCHDigit(m) - s;
      return p << 12 | m;
    };
  })(Rr)), Rr;
}
var Or = {}, Ti;
function gc() {
  if (Ti) return Or;
  Ti = 1;
  const e = $t(), t = 1335, r = 21522, n = e.getBCHDigit(t);
  return Or.getEncodedBits = function(a, o) {
    const s = a.bit << 3 | o;
    let l = s << 10;
    for (; e.getBCHDigit(l) - n >= 0; )
      l ^= t << e.getBCHDigit(l) - n;
    return (s << 10 | l) ^ r;
  }, Or;
}
var $r = {}, Fr, Mi;
function mc() {
  if (Mi) return Fr;
  Mi = 1;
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
    let i, a, o;
    for (i = 0; i + 3 <= this.data.length; i += 3)
      a = this.data.substr(i, 3), o = parseInt(a, 10), n.put(o, 10);
    const s = this.data.length - i;
    s > 0 && (a = this.data.substr(i), o = parseInt(a, 10), n.put(o, s * 3 + 1));
  }, Fr = t, Fr;
}
var qr, Li;
function bc() {
  if (Li) return qr;
  Li = 1;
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
  return r.getBitsLength = function(i) {
    return 11 * Math.floor(i / 2) + 6 * (i % 2);
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(i) {
    let a;
    for (a = 0; a + 2 <= this.data.length; a += 2) {
      let o = t.indexOf(this.data[a]) * 45;
      o += t.indexOf(this.data[a + 1]), i.put(o, 11);
    }
    this.data.length % 2 && i.put(t.indexOf(this.data[a]), 6);
  }, qr = r, qr;
}
var Br, Ri;
function yc() {
  if (Ri) return Br;
  Ri = 1;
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
    for (let n = 0, i = this.data.length; n < i; n++)
      r.put(this.data[n], 8);
  }, Br = t, Br;
}
var Dr, Ii;
function wc() {
  if (Ii) return Dr;
  Ii = 1;
  const e = Ft(), t = $t();
  function r(n) {
    this.mode = e.KANJI, this.data = n;
  }
  return r.getBitsLength = function(i) {
    return i * 13;
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(n) {
    let i;
    for (i = 0; i < this.data.length; i++) {
      let a = t.toSJIS(this.data[i]);
      if (a >= 33088 && a <= 40956)
        a -= 33088;
      else if (a >= 57408 && a <= 60351)
        a -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[i] + `
Make sure your charset is UTF-8`
        );
      a = (a >>> 8 & 255) * 192 + (a & 255), n.put(a, 13);
    }
  }, Dr = r, Dr;
}
var Ur = { exports: {} }, Ni;
function vc() {
  return Ni || (Ni = 1, (function(e) {
    var t = {
      single_source_shortest_paths: function(r, n, i) {
        var a = {}, o = {};
        o[n] = 0;
        var s = t.PriorityQueue.make();
        s.push(n, 0);
        for (var l, u, c, f, h, p, m, w, q; !s.empty(); ) {
          l = s.pop(), u = l.value, f = l.cost, h = r[u] || {};
          for (c in h)
            h.hasOwnProperty(c) && (p = h[c], m = f + p, w = o[c], q = typeof o[c] > "u", (q || w > m) && (o[c] = m, s.push(c, m), a[c] = u));
        }
        if (typeof i < "u" && typeof o[i] > "u") {
          var S = ["Could not find a path from ", n, " to ", i, "."].join("");
          throw new Error(S);
        }
        return a;
      },
      extract_shortest_path_from_predecessor_list: function(r, n) {
        for (var i = [], a = n; a; )
          i.push(a), r[a], a = r[a];
        return i.reverse(), i;
      },
      find_path: function(r, n, i) {
        var a = t.single_source_shortest_paths(r, n, i);
        return t.extract_shortest_path_from_predecessor_list(
          a,
          i
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(r) {
          var n = t.PriorityQueue, i = {}, a;
          r = r || {};
          for (a in n)
            n.hasOwnProperty(a) && (i[a] = n[a]);
          return i.queue = [], i.sorter = r.sorter || n.default_sorter, i;
        },
        default_sorter: function(r, n) {
          return r.cost - n.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(r, n) {
          var i = { value: r, cost: n };
          this.queue.push(i), this.queue.sort(this.sorter);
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
var Oi;
function kc() {
  return Oi || (Oi = 1, (function(e) {
    const t = Ft(), r = mc(), n = bc(), i = yc(), a = wc(), o = cl(), s = $t(), l = vc();
    function u(S) {
      return unescape(encodeURIComponent(S)).length;
    }
    function c(S, _, T) {
      const k = [];
      let z;
      for (; (z = S.exec(T)) !== null; )
        k.push({
          data: z[0],
          index: z.index,
          mode: _,
          length: z[0].length
        });
      return k;
    }
    function f(S) {
      const _ = c(o.NUMERIC, t.NUMERIC, S), T = c(o.ALPHANUMERIC, t.ALPHANUMERIC, S);
      let k, z;
      return s.isKanjiModeEnabled() ? (k = c(o.BYTE, t.BYTE, S), z = c(o.KANJI, t.KANJI, S)) : (k = c(o.BYTE_KANJI, t.BYTE, S), z = []), _.concat(T, k, z).sort(function(b, y) {
        return b.index - y.index;
      }).map(function(b) {
        return {
          data: b.data,
          mode: b.mode,
          length: b.length
        };
      });
    }
    function h(S, _) {
      switch (_) {
        case t.NUMERIC:
          return r.getBitsLength(S);
        case t.ALPHANUMERIC:
          return n.getBitsLength(S);
        case t.KANJI:
          return a.getBitsLength(S);
        case t.BYTE:
          return i.getBitsLength(S);
      }
    }
    function p(S) {
      return S.reduce(function(_, T) {
        const k = _.length - 1 >= 0 ? _[_.length - 1] : null;
        return k && k.mode === T.mode ? (_[_.length - 1].data += T.data, _) : (_.push(T), _);
      }, []);
    }
    function m(S) {
      const _ = [];
      for (let T = 0; T < S.length; T++) {
        const k = S[T];
        switch (k.mode) {
          case t.NUMERIC:
            _.push([
              k,
              { data: k.data, mode: t.ALPHANUMERIC, length: k.length },
              { data: k.data, mode: t.BYTE, length: k.length }
            ]);
            break;
          case t.ALPHANUMERIC:
            _.push([
              k,
              { data: k.data, mode: t.BYTE, length: k.length }
            ]);
            break;
          case t.KANJI:
            _.push([
              k,
              { data: k.data, mode: t.BYTE, length: u(k.data) }
            ]);
            break;
          case t.BYTE:
            _.push([
              { data: k.data, mode: t.BYTE, length: u(k.data) }
            ]);
        }
      }
      return _;
    }
    function w(S, _) {
      const T = {}, k = { start: {} };
      let z = ["start"];
      for (let C = 0; C < S.length; C++) {
        const b = S[C], y = [];
        for (let L = 0; L < b.length; L++) {
          const D = b[L], F = "" + C + L;
          y.push(F), T[F] = { node: D, lastCount: 0 }, k[F] = {};
          for (let j = 0; j < z.length; j++) {
            const H = z[j];
            T[H] && T[H].node.mode === D.mode ? (k[H][F] = h(T[H].lastCount + D.length, D.mode) - h(T[H].lastCount, D.mode), T[H].lastCount += D.length) : (T[H] && (T[H].lastCount = D.length), k[H][F] = h(D.length, D.mode) + 4 + t.getCharCountIndicator(D.mode, _));
          }
        }
        z = y;
      }
      for (let C = 0; C < z.length; C++)
        k[z[C]].end = 0;
      return { map: k, table: T };
    }
    function q(S, _) {
      let T;
      const k = t.getBestModeForData(S);
      if (T = t.from(_, k), T !== t.BYTE && T.bit < k.bit)
        throw new Error('"' + S + '" cannot be encoded with mode ' + t.toString(T) + `.
 Suggested mode is: ` + t.toString(k));
      switch (T === t.KANJI && !s.isKanjiModeEnabled() && (T = t.BYTE), T) {
        case t.NUMERIC:
          return new r(S);
        case t.ALPHANUMERIC:
          return new n(S);
        case t.KANJI:
          return new a(S);
        case t.BYTE:
          return new i(S);
      }
    }
    e.fromArray = function(_) {
      return _.reduce(function(T, k) {
        return typeof k == "string" ? T.push(q(k, null)) : k.data && T.push(q(k.data, k.mode)), T;
      }, []);
    }, e.fromString = function(_, T) {
      const k = f(_, s.isKanjiModeEnabled()), z = m(k), C = w(z, T), b = l.find_path(C.map, "start", "end"), y = [];
      for (let L = 1; L < b.length - 1; L++)
        y.push(C.table[b[L]].node);
      return e.fromArray(p(y));
    }, e.rawSplit = function(_) {
      return e.fromArray(
        f(_, s.isKanjiModeEnabled())
      );
    };
  })($r)), $r;
}
var $i;
function xc() {
  if ($i) return _r;
  $i = 1;
  const e = $t(), t = So(), r = sc(), n = lc(), i = ac(), a = uc(), o = cc(), s = al(), l = hc(), u = pc(), c = gc(), f = Ft(), h = kc();
  function p(C, b) {
    const y = C.size, L = a.getPositions(b);
    for (let D = 0; D < L.length; D++) {
      const F = L[D][0], j = L[D][1];
      for (let H = -1; H <= 7; H++)
        if (!(F + H <= -1 || y <= F + H))
          for (let U = -1; U <= 7; U++)
            j + U <= -1 || y <= j + U || (H >= 0 && H <= 6 && (U === 0 || U === 6) || U >= 0 && U <= 6 && (H === 0 || H === 6) || H >= 2 && H <= 4 && U >= 2 && U <= 4 ? C.set(F + H, j + U, !0, !0) : C.set(F + H, j + U, !1, !0));
    }
  }
  function m(C) {
    const b = C.size;
    for (let y = 8; y < b - 8; y++) {
      const L = y % 2 === 0;
      C.set(y, 6, L, !0), C.set(6, y, L, !0);
    }
  }
  function w(C, b) {
    const y = i.getPositions(b);
    for (let L = 0; L < y.length; L++) {
      const D = y[L][0], F = y[L][1];
      for (let j = -2; j <= 2; j++)
        for (let H = -2; H <= 2; H++)
          j === -2 || j === 2 || H === -2 || H === 2 || j === 0 && H === 0 ? C.set(D + j, F + H, !0, !0) : C.set(D + j, F + H, !1, !0);
    }
  }
  function q(C, b) {
    const y = C.size, L = u.getEncodedBits(b);
    let D, F, j;
    for (let H = 0; H < 18; H++)
      D = Math.floor(H / 3), F = H % 3 + y - 8 - 3, j = (L >> H & 1) === 1, C.set(D, F, j, !0), C.set(F, D, j, !0);
  }
  function S(C, b, y) {
    const L = C.size, D = c.getEncodedBits(b, y);
    let F, j;
    for (F = 0; F < 15; F++)
      j = (D >> F & 1) === 1, F < 6 ? C.set(F, 8, j, !0) : F < 8 ? C.set(F + 1, 8, j, !0) : C.set(L - 15 + F, 8, j, !0), F < 8 ? C.set(8, L - F - 1, j, !0) : F < 9 ? C.set(8, 15 - F - 1 + 1, j, !0) : C.set(8, 15 - F - 1, j, !0);
    C.set(L - 8, 8, 1, !0);
  }
  function _(C, b) {
    const y = C.size;
    let L = -1, D = y - 1, F = 7, j = 0;
    for (let H = y - 1; H > 0; H -= 2)
      for (H === 6 && H--; ; ) {
        for (let U = 0; U < 2; U++)
          if (!C.isReserved(D, H - U)) {
            let R = !1;
            j < b.length && (R = (b[j] >>> F & 1) === 1), C.set(D, H - U, R), F--, F === -1 && (j++, F = 7);
          }
        if (D += L, D < 0 || y <= D) {
          D -= L, L = -L;
          break;
        }
      }
  }
  function T(C, b, y) {
    const L = new r();
    y.forEach(function(U) {
      L.put(U.mode.bit, 4), L.put(U.getLength(), f.getCharCountIndicator(U.mode, C)), U.write(L);
    });
    const D = e.getSymbolTotalCodewords(C), F = s.getTotalCodewordsCount(C, b), j = (D - F) * 8;
    for (L.getLengthInBits() + 4 <= j && L.put(0, 4); L.getLengthInBits() % 8 !== 0; )
      L.putBit(0);
    const H = (j - L.getLengthInBits()) / 8;
    for (let U = 0; U < H; U++)
      L.put(U % 2 ? 17 : 236, 8);
    return k(L, C, b);
  }
  function k(C, b, y) {
    const L = e.getSymbolTotalCodewords(b), D = s.getTotalCodewordsCount(b, y), F = L - D, j = s.getBlocksCount(b, y), H = L % j, U = j - H, R = Math.floor(L / j), B = Math.floor(F / j), ne = B + 1, re = R - B, ut = new l(re);
    let mt = 0;
    const Oe = new Array(j), Ae = new Array(j);
    let qt = 0;
    const kn = new Uint8Array(C.buffer);
    for (let Fe = 0; Fe < j; Fe++) {
      const xn = Fe < U ? B : ne;
      Oe[Fe] = kn.slice(mt, mt + xn), Ae[Fe] = ut.encode(Oe[Fe]), mt += xn, qt = Math.max(qt, xn);
    }
    const Vt = new Uint8Array(L);
    let bt = 0, Pe, $e;
    for (Pe = 0; Pe < qt; Pe++)
      for ($e = 0; $e < j; $e++)
        Pe < Oe[$e].length && (Vt[bt++] = Oe[$e][Pe]);
    for (Pe = 0; Pe < re; Pe++)
      for ($e = 0; $e < j; $e++)
        Vt[bt++] = Ae[$e][Pe];
    return Vt;
  }
  function z(C, b, y, L) {
    let D;
    if (Array.isArray(C))
      D = h.fromArray(C);
    else if (typeof C == "string") {
      let R = b;
      if (!R) {
        const B = h.rawSplit(C);
        R = u.getBestVersionForData(B, y);
      }
      D = h.fromString(C, R || 40);
    } else
      throw new Error("Invalid data");
    const F = u.getBestVersionForData(D, y);
    if (!F)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!b)
      b = F;
    else if (b < F)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + F + `.
`
      );
    const j = T(b, y, D), H = e.getSymbolSize(b), U = new n(H);
    return p(U, b), m(U), w(U, b), S(U, y, 0), b >= 7 && q(U, b), _(U, j), isNaN(L) && (L = o.getBestMask(
      U,
      S.bind(null, U, y)
    )), o.applyMask(L, U), S(U, y, L), {
      modules: U,
      version: b,
      errorCorrectionLevel: y,
      maskPattern: L,
      segments: D
    };
  }
  return _r.create = function(b, y) {
    if (typeof b > "u" || b === "")
      throw new Error("No input text");
    let L = t.M, D, F;
    return typeof y < "u" && (L = t.from(y.errorCorrectionLevel, t.M), D = u.from(y.version), F = o.from(y.maskPattern), y.toSJISFunc && e.setToSJISFunction(y.toSJISFunc)), z(b, D, L, F);
  }, _r;
}
var jr = {}, Hr = {}, Fi;
function fl() {
  return Fi || (Fi = 1, (function(e) {
    function t(r) {
      if (typeof r == "number" && (r = r.toString()), typeof r != "string")
        throw new Error("Color should be defined as hex string");
      let n = r.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8)
        throw new Error("Invalid hex color: " + r);
      (n.length === 3 || n.length === 4) && (n = Array.prototype.concat.apply([], n.map(function(a) {
        return [a, a];
      }))), n.length === 6 && n.push("F", "F");
      const i = parseInt(n.join(""), 16);
      return {
        r: i >> 24 & 255,
        g: i >> 16 & 255,
        b: i >> 8 & 255,
        a: i & 255,
        hex: "#" + n.slice(0, 6).join("")
      };
    }
    e.getOptions = function(n) {
      n || (n = {}), n.color || (n.color = {});
      const i = typeof n.margin > "u" || n.margin === null || n.margin < 0 ? 4 : n.margin, a = n.width && n.width >= 21 ? n.width : void 0, o = n.scale || 4;
      return {
        width: a,
        scale: a ? 4 : o,
        margin: i,
        color: {
          dark: t(n.color.dark || "#000000ff"),
          light: t(n.color.light || "#ffffffff")
        },
        type: n.type,
        rendererOpts: n.rendererOpts || {}
      };
    }, e.getScale = function(n, i) {
      return i.width && i.width >= n + i.margin * 2 ? i.width / (n + i.margin * 2) : i.scale;
    }, e.getImageWidth = function(n, i) {
      const a = e.getScale(n, i);
      return Math.floor((n + i.margin * 2) * a);
    }, e.qrToImageData = function(n, i, a) {
      const o = i.modules.size, s = i.modules.data, l = e.getScale(o, a), u = Math.floor((o + a.margin * 2) * l), c = a.margin * l, f = [a.color.light, a.color.dark];
      for (let h = 0; h < u; h++)
        for (let p = 0; p < u; p++) {
          let m = (h * u + p) * 4, w = a.color.light;
          if (h >= c && p >= c && h < u - c && p < u - c) {
            const q = Math.floor((h - c) / l), S = Math.floor((p - c) / l);
            w = f[s[q * o + S] ? 1 : 0];
          }
          n[m++] = w.r, n[m++] = w.g, n[m++] = w.b, n[m] = w.a;
        }
    };
  })(Hr)), Hr;
}
var qi;
function _c() {
  return qi || (qi = 1, (function(e) {
    const t = fl();
    function r(i, a, o) {
      i.clearRect(0, 0, a.width, a.height), a.style || (a.style = {}), a.height = o, a.width = o, a.style.height = o + "px", a.style.width = o + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    e.render = function(a, o, s) {
      let l = s, u = o;
      typeof l > "u" && (!o || !o.getContext) && (l = o, o = void 0), o || (u = n()), l = t.getOptions(l);
      const c = t.getImageWidth(a.modules.size, l), f = u.getContext("2d"), h = f.createImageData(c, c);
      return t.qrToImageData(h.data, a, l), r(f, u, c), f.putImageData(h, 0, 0), u;
    }, e.renderToDataURL = function(a, o, s) {
      let l = s;
      typeof l > "u" && (!o || !o.getContext) && (l = o, o = void 0), l || (l = {});
      const u = e.render(a, o, l), c = l.type || "image/png", f = l.rendererOpts || {};
      return u.toDataURL(c, f.quality);
    };
  })(jr)), jr;
}
var zr = {}, Bi;
function Sc() {
  if (Bi) return zr;
  Bi = 1;
  const e = fl();
  function t(i, a) {
    const o = i.a / 255, s = a + '="' + i.hex + '"';
    return o < 1 ? s + " " + a + '-opacity="' + o.toFixed(2).slice(1) + '"' : s;
  }
  function r(i, a, o) {
    let s = i + a;
    return typeof o < "u" && (s += " " + o), s;
  }
  function n(i, a, o) {
    let s = "", l = 0, u = !1, c = 0;
    for (let f = 0; f < i.length; f++) {
      const h = Math.floor(f % a), p = Math.floor(f / a);
      !h && !u && (u = !0), i[f] ? (c++, f > 0 && h > 0 && i[f - 1] || (s += u ? r("M", h + o, 0.5 + p + o) : r("m", l, 0), l = 0, u = !1), h + 1 < a && i[f + 1] || (s += r("h", c), c = 0)) : l++;
    }
    return s;
  }
  return zr.render = function(a, o, s) {
    const l = e.getOptions(o), u = a.modules.size, c = a.modules.data, f = u + l.margin * 2, h = l.color.light.a ? "<path " + t(l.color.light, "fill") + ' d="M0 0h' + f + "v" + f + 'H0z"/>' : "", p = "<path " + t(l.color.dark, "stroke") + ' d="' + n(c, u, l.margin) + '"/>', m = 'viewBox="0 0 ' + f + " " + f + '"', q = '<svg xmlns="http://www.w3.org/2000/svg" ' + (l.width ? 'width="' + l.width + '" height="' + l.width + '" ' : "") + m + ' shape-rendering="crispEdges">' + h + p + `</svg>
`;
    return typeof s == "function" && s(null, q), q;
  }, zr;
}
var Di;
function Cc() {
  if (Di) return Dt;
  Di = 1;
  const e = ic(), t = xc(), r = _c(), n = Sc();
  function i(a, o, s, l, u) {
    const c = [].slice.call(arguments, 1), f = c.length, h = typeof c[f - 1] == "function";
    if (!h && !e())
      throw new Error("Callback required as last argument");
    if (h) {
      if (f < 2)
        throw new Error("Too few arguments provided");
      f === 2 ? (u = s, s = o, o = l = void 0) : f === 3 && (o.getContext && typeof u > "u" ? (u = l, l = void 0) : (u = l, l = s, s = o, o = void 0));
    } else {
      if (f < 1)
        throw new Error("Too few arguments provided");
      return f === 1 ? (s = o, o = l = void 0) : f === 2 && !o.getContext && (l = s, s = o, o = void 0), new Promise(function(p, m) {
        try {
          const w = t.create(s, l);
          p(a(w, o, l));
        } catch (w) {
          m(w);
        }
      });
    }
    try {
      const p = t.create(s, l);
      u(null, a(p, o, l));
    } catch (p) {
      u(p);
    }
  }
  return Dt.create = t.create, Dt.toCanvas = i.bind(null, r.render), Dt.toDataURL = i.bind(null, r.renderToDataURL), Dt.toString = i.bind(null, function(a, o, s) {
    return n.render(a, s);
  }), Dt;
}
var Ec = Cc();
const Ui = /* @__PURE__ */ ll(Ec), Co = "product_qr:wo_label_layout:v1", Ac = Object.freeze([
  { value: "qz", label: "QZ Tray" },
  { value: "rawbt", label: "RawBT Android" },
  { value: "browser", label: "Browser Print" }
]), Pc = Object.freeze([
  { value: "zpl", label: "ZPL" },
  { value: "tspl", label: "TSPL" },
  { value: "cpcl", label: "CPCL" },
  { value: "epl2", label: "EPL2" },
  { value: "escpos", label: "ESC/POS" }
]), Tc = Object.freeze([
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
}), jt = [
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
function Ee(e = {}) {
  e = e && typeof e == "object" ? e : {};
  const t = { ...Lt };
  for (const r of jt) {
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
    const t = e?.getItem(Co);
    if (!t) return null;
    const r = JSON.parse(t);
    return r && typeof r == "object" && !Array.isArray(r) ? Ee(r) : null;
  } catch {
    return null;
  }
}
function Mc(e, t = globalThis.localStorage) {
  const r = Ee(e);
  if (!t) throw new Error("Penyimpanan browser tidak tersedia.");
  return t.setItem(Co, JSON.stringify(r)), r;
}
function Lc(e = globalThis.localStorage) {
  if (!e) throw new Error("Penyimpanan browser tidak tersedia.");
  e.removeItem(Co);
}
const ji = (e) => String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]), Rc = (e) => String(e ?? "").replace(/[_^~\\]/g, (t) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[t]), Kn = (e) => e ? String(e).slice(0, 10).split("-").reverse().map((t, r) => r === 2 ? t.slice(-2) : t).join("-") : "-", Ie = (e, t) => Math.round(e * t.dpi / 25.4), Vr = Object.freeze({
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
  const t = e.dpi / 203, r = (o) => Math.round(o * t), n = Ie(e.margin, e), i = Math.round(e.fontSize * e.dpi / 72), a = Math.round(e.productFontSize * e.dpi / 72);
  return {
    unit: r,
    shift: n,
    size: i,
    productSize: a,
    column: Ie(e.width, e),
    gap: Ie(e.gap, e),
    height: Ie(e.height, e),
    qrX: Math.max(0, r(68) + n + Ie(e.leftX, e)),
    qrY: Math.max(0, r(32) + n + Ie(e.leftY, e)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * e.qrSize / Lt.qrSize * t))),
    textX: Math.max(0, r(192) + n + Ie(e.rightX, e)),
    textY: Math.max(0, r(32) + n + Ie(e.rightY, e)),
    sequenceX: Math.max(0, r(355) + n + Ie(e.rightX, e)),
    sequenceY: Math.max(0, r(28) + n + Ie(e.rightY, e)),
    fontRatio: i / 21,
    productRatio: a / 26
  };
}
function dl(e, t) {
  return e.cornerFontSize > 0 ? Math.max(8, Math.round(e.cornerFontSize * e.dpi / 72)) : Math.round(18 * t.fontRatio);
}
function wn(e, t, r, n) {
  const i = [], a = Math.round(18 * n.fontRatio), o = dl(r, n), s = n.unit(40), l = r.cornerFontSize > 0 ? Math.max(s, Math.round(o * 2.6)) : s, u = Math.max(0, n.sequenceX + s - l);
  r.showSequence && i.push({ x: u, y: n.sequenceY, size: o, width: l, text: String(t), sequence: !0, lines: 1 });
  let c = n.textY;
  const f = (h, p, m = 1, w = {}) => i.push({ x: n.textX, y: c, size: p, text: h, lines: m, ...w });
  if (e.item_name_prefix) {
    const h = r.prefixFontSize > 0 ? Math.round(r.prefixFontSize * r.dpi / 72) : a;
    r.showPrefix && f(e.item_name_prefix, h), c += Math.round(20 * h / 18 * r.lineHeight), f(e.item_name_main || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((28 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  } else
    f(e.item_name_main || e.item_name || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((30 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  for (const [h, p] of [[r.showSku, `SKU : ${e.sku}`], [r.showMfg, `MFG : ${Kn(e.manufacturing_date)}`], [r.showExp, `EXP : ${Kn(e.expiry_date)}`]])
    h && f(p, n.size), c += Math.round(24 * n.fontRatio * r.lineHeight);
  return r.footer && f(r.footer, n.size), i;
}
function vn(e, t, r) {
  if (e == null || e === "") return null;
  const n = Math.round(18 * r.fontRatio), i = dl(t, r), a = Math.round(n * 2), o = Math.max(1, Math.round(n / 9)), s = Math.round((a - n) / 2), l = Math.min(i, Math.max(8, a - o * 2 - r.unit(2))), u = Math.round((a - l) / 2), c = Math.max(0, r.unit(8) + r.shift + Ie(t.leftX, t));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: c,
    boxX: c + r.unit(5),
    y: Math.max(0, r.unit(28) - s + r.shift + Ie(t.leftY, t)),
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
function hl(e, t) {
  const r = Math.max(1, t.column - t.textX - t.shift);
  return e.textWidth > 0 ? Math.max(1, Math.min(r, Ie(e.textWidth, e))) : r;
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
function Hi(e, t, r, n, i = !0, a = 1) {
  const o = String(e ?? "");
  if (!/^[0-9]+$/.test(o)) return null;
  const s = n === "DSEG14" ? Nc : Ic, l = s[0][0].length, u = s[0].length, c = Math.max(12, Math.round(t)), f = i ? Math.max(1, a) : 0, h = o.length > 1 ? Math.max(1, Math.round(2 * c / u)) : 0, p = Math.max(6, Math.round(l * c / u)), m = r > 0 ? Math.max(6, r - f) : 0, w = m > 0 ? Math.min(p, Math.max(5, Math.floor((m - h * (o.length - 1)) / o.length))) : p, q = w * o.length + h * (o.length - 1), S = q + f, _ = Math.ceil(S / 8), T = _ * c, k = w + h, z = (b, y) => {
    if (b < 0 || b >= q) return !1;
    const L = Math.floor(b / k), D = b - L * k;
    if (L >= o.length || D >= w) return !1;
    const F = Math.min(l - 1, Math.floor(D * l / w));
    return s[o[L]][y][F] === "#";
  };
  let C = "";
  for (let b = 0; b < c; b++) {
    const y = Math.min(u - 1, Math.floor(b * u / c));
    for (let L = 0; L < _; L++) {
      let D = 0;
      for (let F = 0; F < 8; F++) {
        const j = L * 8 + F;
        j >= S || (z(j, y) || f > 0 && z(j - f, y)) && (D |= 1 << 7 - F);
      }
      C += D.toString(16).padStart(2, "0").toUpperCase();
    }
  }
  return { width: S, height: c, gfa: `^GFA,${T},${T},${_},${C}^FS
` };
}
function zi(e, t, r, n) {
  if (n === "0") return { cmd: `^A0N,${e},${e}`, height: e };
  const i = String(t ?? "").length;
  if (e >= 34) {
    const a = Math.max(2, Math.round(e / 18));
    if (i * 12 * a <= r) return { cmd: `^ADN,${18 * a},${10 * a}`, height: 18 * a };
  }
  return e >= 26 && i * 16 <= r ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function Oc(e) {
  return e === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : e === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function Eo(e, t) {
  const r = Ee(t), n = yn(r), i = [], a = r.font === "G" || r.font === "DSEG14", o = (l, u, c, f, h) => {
    const p = (m) => `^FO${m},${u}^A0N,${c},${c}${f}${Mn(h)}`;
    return p(l) + (r.bold ? p(l + n.unit(1)) : "");
  }, s = (l, u) => {
    const c = l.sequence ? l.width || n.unit(40) : hl(r, n), f = r.textWidth > 0 || l.lines > 1 || r.align !== "left", h = l.sequence ? `^FB${c},1,0,R` : f ? `^FB${c},${l.lines},0,${{ left: "L", center: "C", right: "R" }[r.align]}` : "";
    if (l.sequence && a) {
      const p = n.unit(10), m = Hi(l.text, l.size, Math.max(10, c - p), r.font, r.bold, n.unit(1));
      if (m)
        return `^FO${Math.max(u, u + l.x + c - p - m.width)},${l.y}${m.gfa}`;
    }
    if (r.font !== "0" && l.sequence) {
      const p = zi(l.size, l.text, c, r.font), m = (w) => `^FO${w},${l.y}${p.cmd}${h}${Mn(l.text)}`;
      return m(u + l.x) + (r.bold ? m(u + l.x + n.unit(1)) : "");
    }
    return o(u + l.x, l.y, l.size, h, l.text);
  };
  for (let l = 0; l < e.labels.length; l += r.columns) {
    let u = `^XA
^PW${n.column * r.columns + n.gap * (r.columns - 1)}
^LL${n.height}
`;
    for (let c = 0; c < r.columns && l + c < e.labels.length; c++) {
      const f = e.labels[l + c], h = c * (n.column + n.gap), p = wn(e, f.label_number ?? l + c + 1, r, n);
      p[0]?.sequence && (u += s(p.shift(), h));
      const m = vn(f.adonan_ke ?? e.adonan_ke, r, n);
      if (m) {
        const w = `^FO${h + m.boxX},${m.y}^GB${m.w},${m.h},${m.border}^FS
`, q = Math.max(8, m.w - m.border * 2 - n.unit(4)), S = a ? Hi(m.text, m.size, q, r.font, r.bold, n.unit(1)) : null;
        if (S) {
          const _ = h + m.boxX + Math.round((m.w - S.width) / 2), T = m.y + Math.round((m.h - S.height) / 2);
          u += w + `^FO${_},${T}${S.gfa}`;
        } else {
          const _ = h + m.x, T = zi(m.size, m.text, m.w, r.font), k = (z) => `^FO${z},${m.y + m.pad}${T.cmd}^FB${m.w},1,0,C${Mn(m.text)}`;
          u += w + k(_) + (r.bold ? k(_ + n.unit(1)) : "");
        }
      }
      u += `^FO${h + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${Mn(`QA,${f.qr_value}`)}`;
      for (const w of p) u += s(w, h);
    }
    i.push(u + `^XZ
`);
  }
  return i;
}
async function $c(e, t) {
  const r = Ee(t), n = yn(r), i = (u) => u * 25.4 / r.dpi, a = Oc(r.font), o = r.font === "0" ? "" : `.num,.adonan{font-family:${a};font-variant-numeric:tabular-nums slashed-zero;font-weight:${r.bold ? 700 : 400}}`, s = [];
  for (let u = 0; u < e.labels.length; u += r.columns) {
    const c = await Promise.all(e.labels.slice(u, u + r.columns).map(async (f, h) => {
      const p = { errorCorrectionLevel: "Q", margin: 0 }, m = await Ui.toString(f.qr_value, { ...p, type: "svg" }), w = Ui.create(f.qr_value, p).modules.size * n.qrScale, q = wn(e, f.label_number ?? u + h + 1, r, n).map((k) => {
        const z = k.sequence ? k.width || n.unit(40) : hl(r, n), C = k.lines > 1, b = C || !k.sequence && r.textWidth > 0, y = k.sequence && r.font !== "0" ? "label-text num" : "label-text", L = r.bold ? 700 : 400;
        return `<div class="${y}" style="left:${i(k.x)}mm;top:${i(k.y)}mm;font-size:${i(k.size)}mm;width:${i(z)}mm;text-align:${k.sequence ? "right" : r.align};font-weight:${L};white-space:${C ? "normal" : "nowrap"};${b ? `overflow-wrap:anywhere;max-height:${i(k.size * k.lines)}mm;overflow:hidden;` : ""}">${ji(k.text)}</div>`;
      }).join(""), S = vn(f.adonan_ke ?? e.adonan_ke, r, n), _ = (k) => `left:${i(k)}mm;top:${i(S.y)}mm;width:${i(S.w)}mm;height:${i(S.h)}mm`;
      return `<article>${S ? `<div class="adonan" style="${_(S.boxX)};border:${i(S.border)}mm solid #000"></div><div class="adonan" style="${_(r.font === "G" || r.font === "DSEG14" ? S.boxX : S.x)};font-size:${i(S.size)}mm;font-weight:${r.bold ? 700 : 400}">${ji(S.text)}</div>` : ""}<div class="qr" style="left:${i(n.qrX)}mm;top:${i(n.qrY)}mm;width:${i(w)}mm;height:${i(w)}mm">${m}</div>${q}</article>`;
    }));
    s.push(`<section>${c.join("")}</section>`);
  }
  const l = r.width * r.columns + r.gap * (r.columns - 1);
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
    @page{size:${l}mm ${r.height}mm;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:Arial,sans-serif;color:#000}
    section{width:${l}mm;height:${r.height}mm;display:flex;gap:${r.gap}mm;break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}
    article{width:${r.width}mm;height:${r.height}mm;position:relative;overflow:hidden;flex-shrink:0;background:white}
    .qr,.label-text,.adonan{position:absolute}.adonan{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;line-height:1}.qr svg{width:100%;height:100%;display:block}.label-text{font-family:Arial,sans-serif;font-weight:700;line-height:1;white-space:nowrap}${o}
    @media screen{body{background:#eee}section{margin-bottom:4px}}
    </style></head><body>${s.join("")}</body></html>`;
}
const Kr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/"/g, '\\["]'), Wr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").trim(), Gr = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/["\\]/g, " ");
function Fc(e, t) {
  const r = Ee(t), n = yn(r), i = Number((r.width * r.columns + r.gap * Math.max(0, r.columns - 1)).toFixed(2)), a = [];
  for (let o = 0; o < e.labels.length; o += r.columns) {
    const s = [`SIZE ${i} mm,${r.height} mm`, "GAP 2 mm,0 mm", "DIRECTION 1", "DENSITY 8", "CLS"];
    for (let l = 0; l < r.columns && o + l < e.labels.length; l++) {
      const u = e.labels[o + l], c = l * (n.column + n.gap), f = wn(e, u.label_number ?? o + l + 1, r, n), h = vn(u.adonan_ke ?? e.adonan_ke, r, n);
      if (h) {
        const p = c + h.boxX;
        s.push(`BOX ${p},${h.y},${p + h.w},${h.y + h.h},${h.border}`), s.push(`TEXT ${p + Math.max(4, Math.round((h.w - String(h.text).length * 12) / 2))},${h.y + Math.max(4, Math.round((h.h - 20) / 2))},"2",0,1,1,"${Kr(h.text)}"`);
      }
      s.push(`QRCODE ${c + n.qrX},${n.qrY},Q,${Math.max(2, n.qrScale)},A,0,M2,S7,"${Kr(u.qr_value)}"`);
      for (const p of f) {
        const m = p.isProduct ? "3" : (p.sequence, "2"), w = p.sequence ? Math.max(c, c + p.x + (p.width || n.unit(40)) - String(p.text).length * 12) : c + p.x;
        s.push(`TEXT ${w},${p.y},"${m}",0,1,1,"${Kr(p.text)}"`);
      }
    }
    s.push("PRINT 1,1"), a.push(s.join(`\r
`) + `\r
`);
  }
  return a.join("");
}
function qc(e, t) {
  const r = Ee(t), n = yn(r), i = r.dpi === 300 ? 300 : 200, a = n.column * r.columns + n.gap * Math.max(0, r.columns - 1), o = [];
  for (let s = 0; s < e.labels.length; s += r.columns) {
    const l = [`! 0 ${i} ${i} ${n.height} 1`, `PW ${a}`];
    for (let u = 0; u < r.columns && s + u < e.labels.length; u++) {
      const c = e.labels[s + u], f = u * (n.column + n.gap), h = wn(e, c.label_number ?? s + u + 1, r, n), p = vn(c.adonan_ke ?? e.adonan_ke, r, n);
      if (p) {
        const m = f + p.boxX;
        l.push(`BOX ${m} ${p.y} ${m + p.w} ${p.y + p.h} ${p.border}`), l.push(`T 7 0 ${m + Math.max(4, Math.round((p.w - String(p.text).length * 12) / 2))} ${p.y + Math.max(4, Math.round((p.h - 20) / 2))} ${Wr(p.text)}`);
      }
      l.push(`B QR ${f + n.qrX} ${n.qrY} M 2 U ${Math.max(2, n.qrScale)}`), l.push(`QA,${Wr(c.qr_value)}`), l.push("ENDQR");
      for (const m of h) {
        const w = m.sequence ? Math.max(f, f + m.x + (m.width || n.unit(40)) - String(m.text).length * 12) : f + m.x;
        l.push(`T ${m.isProduct ? "7 0" : "0 2"} ${w} ${m.y} ${Wr(m.text)}`);
      }
    }
    l.push("FORM", "PRINT"), o.push(l.join(`\r
`) + `\r
`);
  }
  return o.join("");
}
function Bc(e, t) {
  const r = Ee(t), n = yn(r), i = n.column * r.columns + n.gap * Math.max(0, r.columns - 1), a = Math.round(2 * r.dpi / 25.4), o = [];
  for (let s = 0; s < e.labels.length; s += r.columns) {
    const l = ["", "N", `q${i}`, `Q${n.height},${a}`, "D8"];
    for (let u = 0; u < r.columns && s + u < e.labels.length; u++) {
      const c = e.labels[s + u], f = u * (n.column + n.gap), h = wn(e, c.label_number ?? s + u + 1, r, n), p = vn(c.adonan_ke ?? e.adonan_ke, r, n);
      if (p) {
        const m = f + p.boxX;
        l.push(`X${m},${p.y},${p.border},${m + p.w},${p.y + p.h}`), l.push(`A${m + Math.max(4, Math.round((p.w - String(p.text).length * 10) / 2))},${p.y + Math.max(4, Math.round((p.h - 18) / 2))},0,3,1,1,N,"${Gr(p.text)}"`);
      }
      l.push(`b${f + n.qrX},${n.qrY},Q,m2,s${Math.max(2, n.qrScale)},"${Gr(c.qr_value)}"`);
      for (const m of h) {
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
function Dc(e, t) {
  const r = Ee(t), n = [], i = (...o) => o.forEach((s) => n.push(s & 255)), a = (o) => {
    const s = String(o ?? "").replace(/[^\x20-\x7e]/g, " ");
    for (let l = 0; l < s.length; l++) n.push(s.charCodeAt(l));
  };
  i(27, 64);
  for (let o = 0; o < e.labels.length; o++) {
    const s = e.labels[o], l = s.label_number ?? o + 1, u = s.adonan_ke ?? e.adonan_ke, c = [e.item_name_prefix, e.item_name_main || e.item_name].filter(Boolean).join(" ").slice(0, 32);
    i(27, 97, 1), i(27, 69, 1);
    const f = [u != null && u !== "" ? `[${u}]` : "", r.showSequence ? `#${l}` : ""].filter(Boolean).join("   ");
    f && (a(f), i(10)), c && (a(c), i(10)), i(27, 69, 0);
    const h = String(s.qr_value || "").replace(/[^\x20-\x7e]/g, "");
    if (h) {
      const p = h.length + 3;
      i(29, 40, 107, 4, 0, 49, 65, 50, 0), i(29, 40, 107, 3, 0, 49, 67, 6), i(29, 40, 107, 3, 0, 49, 69, 50), i(29, 40, 107, p & 255, p >> 8 & 255, 49, 80, 48), a(h), i(29, 40, 107, 3, 0, 49, 81, 48), i(10);
    }
    r.showSku && e.sku && (a(`SKU : ${e.sku}`), i(10)), r.showMfg && (a(`MFG : ${Kn(e.manufacturing_date)}`), i(10)), r.showExp && (a(`EXP : ${Kn(e.expiry_date)}`), i(10)), r.footer && (a(r.footer), i(10)), a("------------------------"), i(10);
  }
  return i(10, 10, 10), new Uint8Array(n);
}
function Uc(e, t) {
  const r = Ee(t);
  return r.rawbtLang === "escpos" ? Dc(e, r) : r.rawbtLang === "tspl" ? Fc(e, r) : r.rawbtLang === "cpcl" ? qc(e, r) : r.rawbtLang === "epl2" ? Bc(e, r) : Eo(e, r).join("").trim();
}
let Vi;
const lo = {
  async print(e, t) {
    const r = await $c(e, t);
    Vi?.remove();
    const n = document.createElement("iframe");
    Vi = n, n.title = "Cetak label Work Order", n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0";
    try {
      await new Promise((i, a) => {
        const o = setTimeout(() => a(new Error("Halaman cetak browser tidak selesai dimuat.")), 15e3);
        n.onload = () => {
          clearTimeout(o), i();
        }, n.onerror = () => {
          clearTimeout(o), a(new Error("Gagal memuat halaman cetak browser."));
        }, n.srcdoc = r, document.body.appendChild(n);
      }), n.contentWindow.addEventListener("afterprint", () => n.remove(), { once: !0 }), n.contentWindow.focus(), n.contentWindow.print();
    } catch (i) {
      throw n.remove(), i;
    }
  }
};
function pl(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 32768)
    t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
function jc(e) {
  return pl(new TextEncoder().encode(String(e ?? "")));
}
function Hc(e) {
  let t = "";
  if (e instanceof Uint8Array) {
    if (!e.length) throw new Error("Data cetak RawBT kosong.");
    t = pl(e);
  } else {
    const r = String(e ?? "");
    if (!r.trim()) throw new Error("Data cetak RawBT kosong.");
    t = jc(r);
  }
  return `intent:base64,${t}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
}
const gl = {
  async print(e, t) {
    const r = Ee(t), n = Uc(e, r), i = Hc(n);
    if (typeof document < "u" && document.body) {
      const a = document.createElement("a");
      a.href = i, a.style.display = "none", document.body.appendChild(a);
      try {
        a.click();
      } finally {
        a.remove();
      }
    } else typeof window < "u" && window.location && (window.location.href = i);
    return { rawbtPrint: !0, lang: r.rawbtLang, url: i };
  }
};
async function zc(e) {
  const t = Ee(e || lr());
  await Ao(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const [r, n] = await Promise.allSettled([Le.printers.find(), Le.printers.getDefault()]);
  if (r.status === "rejected") throw r.reason;
  return {
    printers: Array.isArray(r.value) ? r.value : r.value ? [r.value] : [],
    defaultPrinter: n.status === "fulfilled" && n.value || ""
  };
}
async function Vc(e) {
  const t = Ee(e);
  if (t.printMethod === "rawbt")
    return await gl.print(Vr, t), "RawBT Android";
  if (t.printMethod === "browser")
    return await lo.print(Vr, t), "Browser Print";
  const r = Eo(Vr, t);
  await Ao(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const n = t.printer || await Le.printers.getDefault();
  return await Le.print(Le.configs.create(n, { encoding: "UTF-8" }), r), n;
}
function ml(e, t) {
  try {
    const n = JSON.parse(e?._server_messages || "[]").map((i) => JSON.parse(i).message).filter(Boolean).join(" ");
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
  if (!t.ok) throw new Error(ml(r, "Gagal memuat nomor urut label yang sudah terbit"));
  return r.message || [];
}
function Wc(e, { layoutTest: t = !1 } = {}) {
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
async function Ao(e, { layoutTest: t = !1, timeoutSeconds: r = lr()?.qzTimeout } = {}) {
  const n = Ee({ qzTimeout: r }).qzTimeout;
  if (Wc(e, { layoutTest: t }), !Le.websocket.isActive()) {
    let i;
    try {
      await Promise.race([
        Le.websocket.connect({ retries: 0 }),
        new Promise((a, o) => {
          i = setTimeout(() => {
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
      clearTimeout(i);
    }
  }
}
async function Gc(e, t = 0) {
  const r = t && typeof t == "object" ? t : { extra: t }, n = { name: e, extra: r.extra ?? 0 };
  r.appendCount !== void 0 && (n.append_count = r.appendCount), r.labelNumbers !== void 0 && (n.label_numbers = r.labelNumbers);
  const i = await fetch("/api/method/product_qr.wo_labels.labels.get_label_data", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-Frappe-CSRF-Token": window.csrf_token || ""
    },
    body: JSON.stringify(n)
  }), a = await i.json();
  if (!i.ok)
    throw new Error(ml(a, "Gagal mengambil data label"));
  const { message: o } = a;
  if (!o)
    throw new Error("Data label kosong");
  const s = o.labels?.length || 0;
  if (!s || s !== o.label_count) throw new Error("Jumlah label tidak sesuai");
  const l = lr(), u = Ee(l);
  if (r.output === "rawbt" || !r.output && u.printMethod === "rawbt")
    try {
      return await gl.print(o, l), { rawbtPrint: !0 };
    } catch (c) {
      throw new Error(`Cetak RawBT gagal: ${c.message || c}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  if (r.output === "browser" || !r.output && u.printMethod === "browser")
    try {
      return await lo.print(o, l), { browserPrint: !0 };
    } catch (c) {
      throw new Error(`Cetak browser gagal: ${c.message || c}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  try {
    await Ao(e, { timeoutSeconds: l?.qzTimeout });
    const c = l?.printer || await Le.printers.getDefault(), f = Le.configs.create(c, {
      encoding: "UTF-8"
    });
    return await Le.print(f, Eo(o, l)), !0;
  } catch (c) {
    console.error("QZ Tray Error:", c);
    try {
      return await lo.print(o, l), { browserFallback: !0 };
    } catch (f) {
      throw new Error(`Cetak gagal: ${c.message || c}. Cetak browser juga gagal: ${f.message || f}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  }
}
const Jc = {
  key: 0,
  class: "label-print-note",
  role: "status"
}, Qc = { id: "label-print-title" }, Yc = ["disabled"], Xc = {
  key: 0,
  class: "label-count-field"
}, Zc = ["max"], ef = {
  key: 1,
  class: "label-count-field"
}, tf = {
  key: 0,
  class: "label-print-note"
}, nf = {
  key: 2,
  class: "label-count-field"
}, rf = { class: "label-print-note" }, of = { key: 0 }, sf = {
  key: 0,
  class: "label-print-note"
}, lf = {
  key: 1,
  class: "label-print-note warning"
}, af = {
  key: 2,
  class: "label-print-note"
}, uf = ["value"], cf = {
  key: 1,
  class: "label-range"
}, ff = ["value"], df = ["value"], hf = {
  key: 4,
  class: "label-print-note"
}, pf = { key: 3 }, gf = { key: 4 }, mf = { key: 5 }, bf = {
  key: 6,
  class: "label-print-note warning"
}, yf = { class: "dlg-actions" }, wf = ["disabled"], vf = ["disabled"], kf = { id: "wo-label-error-title" }, xf = { class: "error-dialog-message" }, _f = {
  key: 0,
  class: "error-dialog-details"
}, Sf = { class: "dlg-actions" }, Cf = {
  __name: "WorkOrderLabelDialogs",
  setup(e) {
    const t = /* @__PURE__ */ ce(null), r = /* @__PURE__ */ ce(null), n = /* @__PURE__ */ ce(null), i = /* @__PURE__ */ ce(null), a = /* @__PURE__ */ ce(""), o = /* @__PURE__ */ ce(!1), s = /* @__PURE__ */ ce("automatic"), l = /* @__PURE__ */ ce(1), u = /* @__PURE__ */ ce(0), c = /* @__PURE__ */ ce([]), f = /* @__PURE__ */ ce(""), h = /* @__PURE__ */ ce("single"), p = /* @__PURE__ */ ce(""), m = /* @__PURE__ */ ce(""), w = /* @__PURE__ */ ce(null), q = /* @__PURE__ */ ce(!1), S = /* @__PURE__ */ ce("");
    let _ = 0;
    const T = nt(() => u.value !== "" && Number.isInteger(Number(u.value)) && Number(u.value) >= 0), k = nt(() => l.value !== "" && Number.isInteger(Number(l.value)) && Number(l.value) >= 1 && Number(l.value) <= 1e4), z = nt(() => Math.max(0, ...c.value.map((U) => Number(U.label_number) || 0))), C = nt(() => h.value === "range" ? fi(c.value, p.value, m.value) : fi(c.value, f.value, f.value)), b = nt(() => s.value === "automatic" ? be.labelCount + Number(u.value || 0) : s.value === "append" ? Number(l.value || 0) : C.value.length), y = nt(() => s.value === "automatic" ? T.value && b.value >= 1 && b.value <= 1e4 : s.value === "append" ? c.value.length > 0 && k.value : b.value >= 1 && b.value <= 1e4);
    function L() {
      f.value = "", h.value = "single", p.value = "", m.value = "";
    }
    async function D(U = be.workOrder) {
      if (!U) return;
      a.value = "";
      const R = ++_;
      q.value = !0, S.value = "";
      try {
        const B = await Kc(U);
        R === _ && U === be.workOrder && (c.value = B?.labels || [], w.value = B?.adonan_ke ?? null);
      } catch (B) {
        R === _ && (c.value = [], w.value = null, S.value = B.message || "Gagal memuat nomor urut label.");
      } finally {
        R === _ && (q.value = !1);
      }
    }
    nn(() => be.workOrder, (U) => {
      U && (s.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, D(U), $n(() => {
        t.value?.open || t.value?.showModal();
      }));
    }), nn(i, (U) => {
      U && $n(() => {
        r.value?.open || r.value?.showModal(), n.value?.focus();
      });
    });
    function F() {
      o.value || (t.value?.open && t.value.close(), _++, s.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, q.value = !1, S.value = "", be.workOrder = "", be.labelCount = 0, be.afterSave = "");
    }
    async function j(U = "printer") {
      const R = be.workOrder;
      if (!(!R || !y.value || o.value)) {
        o.value = !0;
        try {
          const B = s.value === "automatic" ? { extra: Number(u.value) } : s.value === "append" ? { appendCount: Number(l.value) } : { labelNumbers: C.value };
          U === "browser" && (B.output = "browser");
          const ne = await Gc(R, B);
          ne?.browserFallback ? a.value = "Cetak QZ gagal. Dialog cetak browser dibuka; pilih printer atau Save as PDF. Periksa label yang mungkin sudah tercetak agar tidak rangkap." : ne?.rawbtPrint ? a.value = "Pop-up cetak RawBT Android dibuka. Periksa hasil cetak di printer Bluetooth Anda." : ne?.browserPrint && (a.value = "Dialog cetak browser dibuka. Pilih printer atau Save as PDF; membatalkan dialog tidak menghapus label yang sudah terbit."), o.value = !1, F();
        } catch (B) {
          i.value = {
            title: U === "browser" ? "Cetak Browser Gagal" : "Cetak Label Gagal",
            message: B.message || "Gagal terhubung ke QZ Tray atau printer.",
            details: [],
            hint: /sign|sertifikat|certificate/i.test(B.message || "") ? "Periksa sertifikat QZ Tray di komputer dan private key di server." : "Pastikan QZ Tray sedang berjalan di komputer Anda."
          };
        } finally {
          o.value = !1;
        }
      }
    }
    function H() {
      r.value?.open && r.value.close(), i.value = null;
    }
    return (U, R) => (K(), G(fe, null, [
      a.value ? (K(), G("p", Jc, X(a.value), 1)) : Me("", !0),
      x("dialog", {
        ref_key: "labelPrintDialog",
        ref: t,
        class: "dialog",
        "aria-labelledby": "label-print-title",
        onCancel: Pn(F, ["prevent"]),
        onClick: Pn(F, ["self"])
      }, [
        x("h3", Qc, X(oe(be).afterSave ? `${oe(be).afterSave} tersimpan` : "Cetak label?"), 1),
        x("p", null, [
          R[8] || (R[8] = ye("Cetak label untuk Work Order ", -1)),
          x("strong", null, X(oe(be).workOrder), 1),
          R[9] || (R[9] = ye("?", -1))
        ]),
        x("p", null, [
          R[10] || (R[10] = ye("Usulan otomatis dari Good Qty dan UOM: ", -1)),
          x("strong", null, X(oe(be).labelCount) + " label", 1)
        ]),
        R[30] || (R[30] = x("label", { for: "label-count-mode" }, "Cara menentukan jumlah", -1)),
        pe(x("select", {
          id: "label-count-mode",
          "onUpdate:modelValue": R[0] || (R[0] = (B) => s.value = B),
          class: "input label-dialog-select",
          style: { display: "block", width: "100%", "margin-top": "6px" }
        }, [
          R[11] || (R[11] = x("option", { value: "automatic" }, "Otomatis dari Good Qty", -1)),
          x("option", {
            value: "append",
            disabled: q.value || !c.value.length
          }, "Tambah setelah cetak awal", 8, Yc),
          R[12] || (R[12] = x("option", { value: "specific" }, "Pilih nomor urut label untuk cetak ulang", -1))
        ], 512), [
          [He, s.value]
        ]),
        s.value === "automatic" ? (K(), G("div", Xc, [
          R[13] || (R[13] = x("label", { for: "extra-label-count" }, "Label tambahan", -1)),
          pe(x("input", {
            id: "extra-label-count",
            "onUpdate:modelValue": R[1] || (R[1] = (B) => u.value = B),
            type: "number",
            min: "0",
            max: Math.max(0, 1e4 - oe(be).labelCount),
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 8, Zc), [
            [
              vt,
              u.value,
              void 0,
              { number: !0 }
            ]
          ]),
          R[14] || (R[14] = x("p", { class: "label-print-note" }, "Jumlah awal mengikuti Good Qty.", -1))
        ])) : Me("", !0),
        s.value === "append" ? (K(), G("div", ef, [
          R[15] || (R[15] = x("label", { for: "append-label-count" }, "Jumlah label lanjutan", -1)),
          pe(x("input", {
            id: "append-label-count",
            "onUpdate:modelValue": R[2] || (R[2] = (B) => l.value = B),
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
          k.value ? (K(), G("p", tf, "Nomor baru: #" + X(z.value + 1) + "–#" + X(z.value + Number(l.value)) + " · setelah label awal yang sudah terbit.", 1)) : Me("", !0)
        ])) : Me("", !0),
        s.value === "specific" ? (K(), G("div", nf, [
          R[26] || (R[26] = x("label", { for: "label-number-select" }, "Nomor urut label yang dicetak ulang", -1)),
          x("p", rf, [
            R[16] || (R[16] = ye("Nomor urut terikat ke Work Order ini", -1)),
            w.value !== null ? (K(), G("span", of, " · Adonan ke " + X(w.value), 1)) : Me("", !0),
            R[17] || (R[17] = ye(".", -1))
          ]),
          q.value ? (K(), G("p", sf, "Memuat nomor urut label…")) : S.value ? (K(), G("p", lf, X(S.value), 1)) : c.value.length ? (K(), G(fe, { key: 3 }, [
            pe(x("select", {
              id: "reprint-mode-select",
              "onUpdate:modelValue": R[3] || (R[3] = (B) => h.value = B),
              "aria-label": "Jenis cetak ulang",
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [...R[18] || (R[18] = [
              x("option", { value: "single" }, "Satu nomor", -1),
              x("option", { value: "range" }, "Rentang nomor", -1)
            ])], 512), [
              [He, h.value]
            ]),
            h.value === "single" ? pe((K(), G("select", {
              key: 0,
              id: "label-number-select",
              "onUpdate:modelValue": R[4] || (R[4] = (B) => f.value = B),
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [
              R[19] || (R[19] = x("option", { value: "" }, "Pilih nomor label", -1)),
              (K(!0), G(fe, null, je(c.value, (B) => (K(), G("option", {
                key: B.label_number,
                value: B.label_number
              }, " Label #" + X(B.label_number) + " · Adonan ke " + X(B.adonan_ke ?? "—"), 9, uf))), 128))
            ], 512)), [
              [
                He,
                f.value,
                void 0,
                { number: !0 }
              ]
            ]) : (K(), G("div", cf, [
              x("label", null, [
                R[21] || (R[21] = ye("Dari ", -1)),
                pe(x("select", {
                  id: "label-range-from",
                  "onUpdate:modelValue": R[5] || (R[5] = (B) => p.value = B),
                  class: "input label-dialog-select"
                }, [
                  R[20] || (R[20] = x("option", { value: "" }, "#", -1)),
                  (K(!0), G(fe, null, je(c.value, (B) => (K(), G("option", {
                    key: B.label_number,
                    value: B.label_number
                  }, "#" + X(B.label_number), 9, ff))), 128))
                ], 512), [
                  [
                    He,
                    p.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              x("label", null, [
                R[23] || (R[23] = ye("Sampai ", -1)),
                pe(x("select", {
                  id: "label-range-to",
                  "onUpdate:modelValue": R[6] || (R[6] = (B) => m.value = B),
                  class: "input label-dialog-select"
                }, [
                  R[22] || (R[22] = x("option", { value: "" }, "#", -1)),
                  (K(!0), G(fe, null, je(c.value, (B) => (K(), G("option", {
                    key: B.label_number,
                    value: B.label_number
                  }, "#" + X(B.label_number), 9, df))), 128))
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
          ], 64)) : (K(), G("p", af, "Belum ada label terbit untuk Work Order ini. Cetak otomatis dari Good Qty dahulu.")),
          C.value.length ? (K(), G("p", hf, [
            R[24] || (R[24] = ye("Dipilih: ", -1)),
            x("strong", null, X(C.value.length === 1 ? `Label #${C.value[0]}` : `Label #${C.value[0]}–#${C.value.at(-1)} (${C.value.length} label)`), 1),
            R[25] || (R[25] = ye(". QR akan memakai mapping label yang sama.", -1))
          ])) : Me("", !0)
        ])) : Me("", !0),
        y.value && s.value === "automatic" ? (K(), G("p", pf, [
          R[27] || (R[27] = ye("Total cetak otomatis: ", -1)),
          x("strong", null, X(b.value) + " label", 1)
        ])) : y.value && s.value === "append" ? (K(), G("p", gf, [
          R[28] || (R[28] = ye("Label lanjutan: ", -1)),
          x("strong", null, X(b.value) + " label", 1)
        ])) : y.value && s.value === "specific" ? (K(), G("p", mf, [
          R[29] || (R[29] = ye("Total cetak ulang: ", -1)),
          x("strong", null, X(b.value) + " label", 1)
        ])) : (K(), G("p", bf, X(s.value === "append" ? "Masukkan jumlah label lanjutan 1–10.000." : s.value === "specific" ? h.value === "range" ? "Pilih nomor awal dan akhir rentang label untuk dicetak ulang." : "Pilih satu nomor label untuk dicetak ulang." : "Masukkan jumlah ekstra bulat yang valid; batas 10.000 label per cetakan."), 1)),
        x("div", yf, [
          x("button", {
            class: "btn",
            disabled: o.value,
            onClick: F
          }, "Nanti saja", 8, wf),
          x("button", {
            class: "btn btn-primary",
            disabled: !y.value || o.value,
            onClick: R[7] || (R[7] = (B) => j())
          }, X(o.value ? "Memproses…" : "Ya, Cetak Label"), 9, vf)
        ])
      ], 544),
      x("dialog", {
        ref_key: "errorDialog",
        ref: r,
        class: "dialog error-dialog",
        "aria-labelledby": "wo-label-error-title",
        onCancel: Pn(H, ["prevent"]),
        onClick: Pn(H, ["self"])
      }, [
        R[31] || (R[31] = x("div", {
          class: "error-dialog-icon",
          "aria-hidden": "true"
        }, "!", -1)),
        x("h2", kf, X(i.value?.title), 1),
        x("p", xf, X(i.value?.message), 1),
        i.value?.details?.length ? (K(), G("ul", _f, [
          (K(!0), G(fe, null, je(i.value.details, (B) => (K(), G("li", { key: B }, X(B), 1))), 128))
        ])) : Me("", !0),
        x("div", Sf, [
          x("button", {
            ref_key: "errorClose",
            ref: n,
            class: "btn btn-primary",
            onClick: H
          }, "Tutup", 512)
        ])
      ], 544)
    ], 64));
  }
}, Ef = /* @__PURE__ */ sl(Cf, [["__scopeId", "data-v-0f74b8cc"]]);
function Af({ selected: e = "", printers: t = [], defaultPrinter: r = "", loaded: n = !1, lastPrinted: i = "" } = {}) {
  const a = e || r;
  return a ? n && t.includes(a) ? { name: a, detail: "Terdeteksi oleh QZ Tray. Status fisik online/offline belum diperiksa." } : i === a ? { name: a, detail: "Tujuan cetak TEST terakhir. Pengiriman job bukan konfirmasi hasil cetak fisik." } : { name: a, detail: n ? "Belum terdeteksi dalam daftar QZ Tray. Periksa printer atau muat ulang daftar." : "Nama tersimpan; belum diverifikasi oleh QZ Tray." } : {
    name: "Belum diketahui",
    detail: n ? "Printer default sistem belum tersedia. Pilih printer dari daftar." : "Klik Hubungkan / muat printer untuk melihat nama printer."
  };
}
const Pf = {
  class: "panel settings-panel pqr-layout",
  "aria-labelledby": "pqr-layout-title"
}, Tf = { class: "panel-head" }, Mf = { class: "p-ico" }, Lf = { class: "panel-body" }, Rf = { class: "settings-block" }, If = { class: "settings-control" }, Nf = { class: "form-grid cols2" }, Of = { class: "field" }, $f = ["value"], Ff = {
  key: 0,
  class: "field"
}, qf = ["value"], Bf = {
  key: 1,
  class: "field"
}, Df = { value: "" }, Uf = ["value"], jf = {
  key: 2,
  class: "field"
}, Hf = { for: "pqr-qzTimeout" }, zf = ["min", "max", "step"], Vf = {
  class: "settings-note",
  "data-label-printer-destination": "",
  "aria-live": "polite"
}, Kf = {
  key: 1,
  class: "settings-note",
  "aria-live": "polite"
}, Wf = {
  key: 2,
  class: "settings-note",
  "aria-live": "polite"
}, Gf = { class: "pqr-layout-actions" }, Jf = ["disabled"], Qf = ["disabled"], Yf = { class: "settings-block" }, Xf = { class: "settings-control" }, Zf = { class: "form-grid cols2" }, ed = ["for"], td = ["id"], nd = ["id", "onUpdate:modelValue", "min", "max", "step"], rd = { class: "hint" }, od = { class: "settings-block" }, id = { class: "settings-control" }, sd = { class: "form-grid cols2" }, ld = ["for"], ad = ["id", "onUpdate:modelValue", "min", "max", "step"], ud = { class: "settings-block" }, cd = { class: "settings-control" }, fd = { class: "form-grid cols2" }, dd = ["for"], hd = ["id", "onUpdate:modelValue", "min", "max", "step"], pd = { class: "field" }, gd = ["value"], md = { class: "field" }, bd = ["for"], yd = ["id", "min", "max", "step"], wd = { class: "field" }, vd = { class: "field wide" }, kd = {
  key: 0,
  class: "settings-alerts"
}, xd = { class: "panel-foot" }, _d = ["disabled"], Sd = ["disabled"], Cd = {
  __name: "LabelLayoutSettings",
  setup(e) {
    const t = /* @__PURE__ */ ce(lr() || { ...Lt }), r = nt(() => Ee(t.value)), n = /* @__PURE__ */ ce([]), i = /* @__PURE__ */ ce(""), a = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(""), s = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(""), u = /* @__PURE__ */ ce(!1), c = nt(() => [...new Set([t.value.printer, ...n.value].filter(Boolean))]), f = nt(() => Af({
      selected: t.value.printer,
      printers: n.value,
      defaultPrinter: i.value,
      loaded: a.value,
      lastPrinted: o.value
    })), h = jt.filter((C) => ["leftX", "leftY", "qrSize"].includes(C.key)), p = jt.filter((C) => ["rightX", "rightY", "textWidth", "prefixFontSize", "fontSize", "productFontSize", "lineHeight", "nameLines"].includes(C.key)), m = jt.find((C) => C.key === "qzTimeout"), w = jt.find((C) => C.key === "cornerFontSize"), q = jt.filter((C) => C !== m && C !== w && !h.includes(C) && !p.includes(C));
    async function S(C, b) {
      if (!s.value) {
        s.value = !0, l.value = "", u.value = !1;
        try {
          await C(), l.value = b;
        } catch (y) {
          u.value = !0, l.value = y.message || "Pengaturan label gagal.";
        } finally {
          s.value = !1;
        }
      }
    }
    function _() {
      S(() => {
        t.value = Mc(t.value);
      }, "Pengaturan label disimpan di perangkat ini.");
    }
    function T() {
      S(() => {
        Lc(), t.value = { ...Lt };
      }, "Kembali menggunakan default ZPL asli.");
    }
    function k() {
      r.value.printMethod === "qz" && S(async () => {
        try {
          const C = await zc(r.value);
          n.value = C.printers, i.value = C.defaultPrinter, a.value = !0;
        } catch (C) {
          throw n.value = [], i.value = "", a.value = !1, o.value = "", C;
        }
      }, "Daftar printer diperbarui.");
    }
    function z() {
      const C = r.value.printMethod;
      S(async () => {
        const y = r.value, L = await Vc(y);
        o.value = L, y.printMethod === "qz" && !y.printer && (i.value = L);
      }, C === "rawbt" ? "Pop-up cetak TEST RawBT dibuka. Tidak ada serial produksi yang dibuat." : C === "browser" ? "Dialog cetak TEST browser dibuka. Tidak ada serial produksi yang dibuat." : "Label TEST dikirim. Tidak ada serial produksi yang dibuat.");
    }
    return Ms(k), (C, b) => (K(), G("section", Pf, [
      x("div", Tf, [
        x("span", Mf, [
          Ce(oe(Wu), {
            size: 15,
            "stroke-width": 1.9
          })
        ]),
        b[9] || (b[9] = x("h2", { id: "pqr-layout-title" }, "Pengaturan layout label", -1)),
        b[10] || (b[10] = x("span", { class: "lead" }, "Khusus browser dan perangkat ini.", -1))
      ]),
      x("div", Lf, [
        x("div", Rf, [
          b[17] || (b[17] = x("div", { class: "settings-block-head" }, [
            x("h3", null, "Printer label"),
            x("p", { class: "hint" }, "Daftar printer dimuat otomatis saat pengaturan dibuka. Gunakan printer ZPL. Cetak TEST hanya untuk memeriksa layout dengan data contoh, tanpa Work Order.")
          ], -1)),
          x("div", If, [
            x("div", Nf, [
              x("div", Of, [
                b[11] || (b[11] = x("label", { for: "pqr-printMethod" }, "Metode cetak", -1)),
                pe(x("select", {
                  id: "pqr-printMethod",
                  "onUpdate:modelValue": b[0] || (b[0] = (y) => t.value.printMethod = y),
                  class: "input"
                }, [
                  (K(!0), G(fe, null, je(oe(Ac), (y) => (K(), G("option", {
                    key: y.value,
                    value: y.value
                  }, X(y.label), 9, $f))), 128))
                ], 512), [
                  [He, t.value.printMethod]
                ])
              ]),
              t.value.printMethod === "rawbt" ? (K(), G("div", Ff, [
                b[12] || (b[12] = x("label", { for: "pqr-rawbtLang" }, "Bahasa printer", -1)),
                pe(x("select", {
                  id: "pqr-rawbtLang",
                  "onUpdate:modelValue": b[1] || (b[1] = (y) => t.value.rawbtLang = y),
                  class: "input"
                }, [
                  (K(!0), G(fe, null, je(oe(Pc), (y) => (K(), G("option", {
                    key: y.value,
                    value: y.value
                  }, X(y.label), 9, qf))), 128))
                ], 512), [
                  [He, t.value.rawbtLang]
                ])
              ])) : Me("", !0),
              t.value.printMethod === "qz" ? (K(), G("div", Bf, [
                b[13] || (b[13] = x("label", { for: "pqr-printer" }, "Printer label", -1)),
                pe(x("select", {
                  id: "pqr-printer",
                  "onUpdate:modelValue": b[2] || (b[2] = (y) => t.value.printer = y),
                  class: "input"
                }, [
                  x("option", Df, X(i.value ? `Default sistem — ${i.value}` : "Printer default sistem (nama belum dimuat)"), 1),
                  (K(!0), G(fe, null, je(c.value, (y) => (K(), G("option", {
                    key: y,
                    value: y
                  }, X(y) + X(a.value && !n.value.includes(y) ? " — belum terdeteksi" : ""), 9, Uf))), 128))
                ], 512), [
                  [He, t.value.printer]
                ])
              ])) : Me("", !0),
              t.value.printMethod === "qz" ? (K(), G("div", jf, [
                x("label", Hf, X(oe(m).label), 1),
                pe(x("input", {
                  id: "pqr-qzTimeout",
                  "onUpdate:modelValue": b[3] || (b[3] = (y) => t.value.qzTimeout = y),
                  class: "input",
                  type: "number",
                  min: oe(m).min,
                  max: oe(m).max,
                  step: oe(m).step,
                  "aria-describedby": "pqr-timeout-note"
                }, null, 8, zf), [
                  [
                    vt,
                    t.value.qzTimeout,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : Me("", !0)
            ]),
            t.value.printMethod === "qz" ? (K(), G(fe, { key: 0 }, [
              b[16] || (b[16] = x("p", {
                id: "pqr-timeout-note",
                class: "hint"
              }, "1–60 detik; default 8. Batas menunggu koneksi QZ, bukan durasi cetak fisik. Simpan agar dipakai saat cetak Work Order. Jika koneksi gagal atau timeout, cetak Work Order beralih ke dialog cetak browser.", -1)),
              x("p", Vf, [
                b[14] || (b[14] = ye("Printer tujuan: ", -1)),
                x("strong", null, X(f.value.name), 1),
                b[15] || (b[15] = x("br", null, null, -1)),
                ye(X(f.value.detail), 1)
              ])
            ], 64)) : t.value.printMethod === "rawbt" ? (K(), G("p", Kf, "Cetak langsung dari HP Android ke printer thermal Bluetooth melalui aplikasi RawBT. Simpan pengaturan ini agar tombol cetak Work Order langsung membuka RawBT.")) : (K(), G("p", Wf, "Membuka dialog cetak browser atau layanan cetak perangkat ini.")),
            x("div", Gf, [
              t.value.printMethod === "qz" ? (K(), G("button", {
                key: 0,
                type: "button",
                class: "btn",
                disabled: s.value,
                onClick: k
              }, "Muat ulang printer", 8, Jf)) : Me("", !0),
              x("button", {
                type: "button",
                class: "btn",
                disabled: s.value,
                onClick: z
              }, "Cetak label TEST", 8, Qf)
            ])
          ])
        ]),
        x("div", Yf, [
          b[20] || (b[20] = x("div", { class: "settings-block-head" }, [
            x("h3", null, "Ukuran dan media"),
            x("p", { class: "hint" }, "Dasar ZPL asli: 2 kolom, ^PW800, ^LL160, 203 DPI. Pengaturan ini hanya untuk penyesuaian.")
          ], -1)),
          x("div", Xf, [
            x("div", Zf, [
              (K(!0), G(fe, null, je(oe(q), (y) => (K(), G("div", {
                key: y.key,
                class: "field"
              }, [
                x("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, ed),
                y.key === "dpi" ? pe((K(), G("select", {
                  key: 0,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": b[4] || (b[4] = (L) => t.value.dpi = L),
                  class: "input"
                }, [...b[18] || (b[18] = [
                  x("option", { value: 203 }, "203", -1),
                  x("option", { value: 300 }, "300", -1),
                  x("option", { value: 600 }, "600", -1)
                ])], 8, td)), [
                  [
                    He,
                    t.value.dpi,
                    void 0,
                    { number: !0 }
                  ]
                ]) : pe((K(), G("input", {
                  key: 1,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, nd)), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            x("p", rd, "Lebar media: " + X(r.value.width * r.value.columns + r.value.gap * (r.value.columns - 1)) + " mm.", 1),
            b[19] || (b[19] = x("p", { class: "settings-note" }, "Margin tambahan 0 mempertahankan posisi asli. Pengaturan konten kiri/kanan di bawah berlaku di dalam setiap label, bukan untuk membedakan dua kolom cetak. Samakan ukuran media dan sensor gap di printer.", -1))
          ])
        ]),
        x("div", od, [
          b[22] || (b[22] = x("div", { class: "settings-block-head" }, [
            x("h3", null, "Konten kiri — QR"),
            x("p", { class: "hint" }, 'Atur posisi dan ukuran QR tanpa menggeser konten kanan. QR selalu dicetak dengan identitas serial yang sama. Kotak "adonan ke" di kiri atas ikut bergeser bersama QR.')
          ], -1)),
          x("div", id, [
            x("div", sd, [
              (K(!0), G(fe, null, je(oe(h), (y) => (K(), G("div", {
                key: y.key,
                class: "field"
              }, [
                x("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, ld),
                pe(x("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, ad), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            b[21] || (b[21] = x("p", { class: "settings-note" }, "Geser 0 memakai posisi ZPL asli. Nilai negatif menggeser ke kiri/atas, positif ke kanan/bawah; posisi tidak melewati titik nol media. QR acuan 16 memakai magnifikasi 4 pada 203 DPI. Perbesar area label bila konten terpotong.", -1))
          ])
        ]),
        x("div", ud, [
          b[28] || (b[28] = x("div", { class: "settings-block-head" }, [
            x("h3", null, "Konten kanan — Teks"),
            x("p", { class: "hint" }, "Atur blok prefix, nama produk, SKU, MFG, EXP, footer dan nomor urut secara terpisah dari QR. Nama produk tetap dicetak.")
          ], -1)),
          x("div", cd, [
            x("div", fd, [
              (K(!0), G(fe, null, je(oe(p), (y) => (K(), G("div", {
                key: y.key,
                class: "field"
              }, [
                x("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, dd),
                pe(x("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, hd), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128)),
              x("div", pd, [
                b[23] || (b[23] = x("label", { for: "pqr-font" }, "Font nomor pojok", -1)),
                pe(x("select", {
                  id: "pqr-font",
                  "onUpdate:modelValue": b[5] || (b[5] = (y) => t.value.font = y),
                  class: "input"
                }, [
                  (K(!0), G(fe, null, je(oe(Tc), (y) => (K(), G("option", {
                    key: y.value,
                    value: y.value
                  }, X(y.label), 9, gd))), 128))
                ], 512), [
                  [He, t.value.font]
                ])
              ]),
              x("div", md, [
                x("label", {
                  for: `pqr-${oe(w).key}`
                }, X(oe(w).label), 9, bd),
                pe(x("input", {
                  id: `pqr-${oe(w).key}`,
                  "onUpdate:modelValue": b[6] || (b[6] = (y) => t.value[oe(w).key] = y),
                  class: "input",
                  type: "number",
                  min: oe(w).min,
                  max: oe(w).max,
                  step: oe(w).step
                }, null, 8, yd), [
                  [
                    vt,
                    t.value[oe(w).key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              x("div", wd, [
                b[25] || (b[25] = x("label", { for: "pqr-align" }, "Perataan teks", -1)),
                pe(x("select", {
                  id: "pqr-align",
                  "onUpdate:modelValue": b[7] || (b[7] = (y) => t.value.align = y),
                  class: "input"
                }, [...b[24] || (b[24] = [
                  x("option", { value: "left" }, "Kiri", -1),
                  x("option", { value: "center" }, "Tengah", -1),
                  x("option", { value: "right" }, "Kanan", -1)
                ])], 512), [
                  [He, t.value.align]
                ])
              ]),
              x("div", vd, [
                b[26] || (b[26] = x("label", { for: "pqr-footer" }, "Footer", -1)),
                pe(x("input", {
                  id: "pqr-footer",
                  "onUpdate:modelValue": b[8] || (b[8] = (y) => t.value.footer = y),
                  maxlength: "100",
                  class: "input"
                }, null, 512), [
                  [vt, t.value.footer]
                ])
              ])
            ]),
            b[27] || (b[27] = x("p", { class: "settings-note" }, "Lebar 0 mengikuti sisa area label; ukuran prefix 0 mengikuti font asli. Jumlah baris nama menambah ruang sebelum SKU/MFG/EXP. Geser teks juga memindahkan nomor urut, tanpa menggeser QR. Periksa hasil penyesuaian dengan cetak TEST.", -1))
          ])
        ])
      ]),
      l.value ? (K(), G("div", kd, [
        x("p", {
          role: "status",
          class: Xn(u.value ? "err" : "hint")
        }, X(l.value), 3)
      ])) : Me("", !0),
      x("div", xd, [
        x("button", {
          type: "button",
          class: "btn btn-primary",
          disabled: s.value,
          onClick: _
        }, "Simpan layout label", 8, _d),
        x("button", {
          type: "button",
          class: "btn",
          disabled: s.value,
          onClick: T
        }, "Pulihkan default ZPL", 8, Sd)
      ])
    ]));
  }
}, Ed = "[data-product-qr-slot]";
let Ki = !1;
function Ad({ detail: e }) {
  const { workOrder: t, stage: r } = e || {};
  t?.id && (r === "prepacking" && !t.skipPrepacking || r === "postpacking" && t.skipPrepacking) && il(
    t.id,
    ol(t),
    r === "prepacking" ? "Pre-Packing" : "Post-Packing"
  );
}
function Pd() {
  if (Ki) return;
  Ki = !0;
  const e = document.createElement("link");
  e.rel = "stylesheet";
  const t = new URL(
    /* @vite-ignore */
    "./runtime.css",
    import.meta.url
  );
  t.search = new URL(import.meta.url).search, e.href = t.href, document.head.appendChild(e);
  const r = document.createElement("div");
  r.dataset.productQrDialogs = "", document.body.appendChild(r), ai(Ef).mount(r);
  const n = /* @__PURE__ */ new Map();
  function i() {
    for (const [o, s] of n)
      o.isConnected || (s.app.unmount(), n.delete(o));
    for (const o of document.querySelectorAll(Ed)) {
      const s = o.dataset.productQrSlot;
      if (!["actions", "settings"].includes(s)) continue;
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
        const f = /* @__PURE__ */ bs({ workOrder: c }), h = ai({ render: () => s === "settings" ? pn(Cd) : pn(Yu, { workOrder: f.workOrder }) });
        u = { app: h, state: f, value: l }, n.set(o, u), h.mount(o);
      }
    }
  }
  new MutationObserver(i).observe(document.body, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["data-work-order", "data-product-qr-slot"]
  }), window.addEventListener("production:packing-saved", Ad), i();
}
export {
  Ad as onPackingSaved,
  Pd as start
};
