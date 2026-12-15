// @__NO_SIDE_EFFECTS__
function Zr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const r of e.split(",")) t[r] = 1;
  return (r) => r in t;
}
const ae = {}, Tt = [], tt = () => {
}, Bi = () => !1, jn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), ke = Object.assign, eo = (e, t) => {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}, fl = Object.prototype.hasOwnProperty, ee = (e, t) => fl.call(e, t), W = Array.isArray, wt = (e) => gn(e) === "[object Map]", Nt = (e) => gn(e) === "[object Set]", ko = (e) => gn(e) === "[object Date]", Y = (e) => typeof e == "function", de = (e) => typeof e == "string", nt = (e) => typeof e == "symbol", re = (e) => e !== null && typeof e == "object", qi = (e) => (re(e) || Y(e)) && Y(e.then) && Y(e.catch), Ui = Object.prototype.toString, gn = (e) => Ui.call(e), dl = (e) => gn(e).slice(8, -1), Hi = (e) => gn(e) === "[object Object]", to = (e) => de(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xt = /* @__PURE__ */ Zr(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Vn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((r) => t[r] || (t[r] = e(r)));
}, hl = /-\w/g, qe = Vn(
  (e) => e.replace(hl, (t) => t.slice(1).toUpperCase())
), pl = /\B([A-Z])/g, Rt = Vn(
  (e) => e.replace(pl, "-$1").toLowerCase()
), ji = Vn((e) => e.charAt(0).toUpperCase() + e.slice(1)), or = Vn(
  (e) => e ? `on${ji(e)}` : ""
), et = (e, t) => !Object.is(e, t), Pn = (e, ...t) => {
  for (let r = 0; r < e.length; r++)
    e[r](...t);
}, zi = (e, t, r, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: r
  });
}, Kn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _o;
const Wn = () => _o || (_o = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function no(e) {
  if (W(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r], i = de(n) ? yl(n) : no(n);
      if (i)
        for (const a in i)
          t[a] = i[a];
    }
    return t;
  } else if (de(e) || re(e))
    return e;
}
const gl = /;(?![^(]*\))/g, ml = /:([^]+)/, bl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function yl(e) {
  const t = {};
  return e.replace(bl, (r) => r.startsWith("/*") ? "" : r).split(gl).forEach((r) => {
    if (r) {
      const n = r.split(ml);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Gn(e) {
  let t = "";
  if (de(e))
    t = e;
  else if (W(e))
    for (let r = 0; r < e.length; r++) {
      const n = Gn(e[r]);
      n && (t += n + " ");
    }
  else if (re(e))
    for (const r in e)
      e[r] && (t += r + " ");
  return t.trim();
}
const vl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", wl = /* @__PURE__ */ Zr(vl);
function Vi(e) {
  return !!e || e === "";
}
function kl(e, t, r) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let i = 0; n && i < e.length; i++)
    n = _t(e[i], t[i], r);
  return n;
}
function So(e, t, r) {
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
function _l(e, t, r) {
  let n = wt(e), i = wt(t);
  if (n || i || (n = Nt(e), i = Nt(t), n || i))
    return n && i ? So(e, t, r) : !1;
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
function xo(e, t, r, n) {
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
  let n = ko(e), i = ko(t);
  return n || i ? n && i ? e.getTime() === t.getTime() : !1 : (n = nt(e), i = nt(t), n || i ? e === t : (n = W(e), i = W(t), n || i ? n && i ? xo(e, t, r, kl) : !1 : (n = re(e), i = re(t), n || i ? !n || !i ? !1 : xo(e, t, r, _l) : String(e) === String(t))));
}
function Sl(e, t) {
  return e.findIndex((r) => _t(r, t));
}
const Ki = (e) => !!(e && e.__v_isRef === !0), X = (e) => de(e) ? e : e == null ? "" : W(e) || re(e) && (e.toString === Ui || !Y(e.toString)) ? Ki(e) ? X(e.value) : JSON.stringify(e, Wi, 2) : String(e), Wi = (e, t) => Ki(t) ? Wi(e, t.value) : wt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (r, [n, i], a) => (r[ir(n, a) + " =>"] = i, r),
    {}
  )
} : Nt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((r) => ir(r))
} : nt(t) ? ir(t) : re(t) && !W(t) && !Hi(t) ? String(t) : t, ir = (e, t = "") => {
  var r;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    nt(e) ? `Symbol(${(r = e.description) != null ? r : t})` : e
  );
};
let ge;
class xl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && ge && (ge.active ? (this.parent = ge, this.index = (ge.scopes || (ge.scopes = [])).push(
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
      const r = ge;
      try {
        return ge = this, t();
      } finally {
        ge = r;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ge, ge = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (ge === this)
        ge = this.prevScope;
      else {
        let t = ge;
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
function Cl() {
  return ge;
}
let ue;
const sr = /* @__PURE__ */ new WeakSet();
class Gi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ge && (ge.active ? ge.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, sr.has(this) && (sr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Qi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Co(this), Yi(this);
    const t = ue, r = Ue;
    ue = this, Ue = !0;
    try {
      return this.fn();
    } finally {
      Xi(this), ue = t, Ue = r, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        io(t);
      this.deps = this.depsTail = void 0, Co(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? sr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ur(this) && this.run();
  }
  get dirty() {
    return Ur(this);
  }
}
let Ji = 0, Zt, en;
function Qi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = en, en = e;
    return;
  }
  e.next = Zt, Zt = e;
}
function ro() {
  Ji++;
}
function oo() {
  if (--Ji > 0)
    return;
  if (en) {
    let t = en;
    for (en = void 0; t; ) {
      const r = t.next;
      t.next = void 0, t.flags &= -9, t = r;
    }
  }
  let e;
  for (; Zt; ) {
    let t = Zt;
    for (Zt = void 0; t; ) {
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
function Yi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Xi(e) {
  let t, r = e.depsTail, n = r;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === r && (r = i), io(n), Al(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = r;
}
function Ur(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Zi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Zi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === sn) || (e.globalVersion = sn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ur(e))))
    return;
  e.flags |= 2;
  const t = e.dep, r = ue, n = Ue;
  ue = e, Ue = !0;
  try {
    Yi(e);
    const i = e.fn(e._value);
    (t.version === 0 || et(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ue = r, Ue = n, Xi(e), e.flags &= -3;
  }
}
function io(e, t = !1) {
  const { dep: r, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), r.subs === e && (r.subs = n, !n && r.computed)) {
    r.computed.flags &= -5;
    for (let a = r.computed.deps; a; a = a.nextDep)
      io(a, !0);
  }
  !t && !--r.sc && r.map && r.map.delete(r.key);
}
function Al(e) {
  const { prevDep: t, nextDep: r } = e;
  t && (t.nextDep = r, e.prevDep = void 0), r && (r.prevDep = t, e.nextDep = void 0);
}
let Ue = !0;
const es = [];
function rt() {
  es.push(Ue), Ue = !1;
}
function ot() {
  const e = es.pop();
  Ue = e === void 0 ? !0 : e;
}
function Co(e) {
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
let sn = 0;
class El {
  constructor(t, r) {
    this.sub = t, this.dep = r, this.version = r.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class so {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ue || ue === this.computed)
      return;
    let r = this.activeLink;
    if (r === void 0 || r.sub !== ue)
      r = this.activeLink = new El(ue, this), ue.deps ? (r.prevDep = ue.depsTail, ue.depsTail.nextDep = r, ue.depsTail = r) : ue.deps = ue.depsTail = r, ts(r);
    else if (r.version === -1 && (r.version = this.version, r.nextDep)) {
      const n = r.nextDep;
      n.prevDep = r.prevDep, r.prevDep && (r.prevDep.nextDep = n), r.prevDep = ue.depsTail, r.nextDep = void 0, ue.depsTail.nextDep = r, ue.depsTail = r, ue.deps === r && (ue.deps = n);
    }
    return r;
  }
  trigger(t) {
    this.version++, sn++, this.notify(t);
  }
  notify(t) {
    ro();
    try {
      for (let r = this.subs; r; r = r.prevSub)
        r.sub.notify() && r.sub.dep.notify();
    } finally {
      oo();
    }
  }
}
function ts(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ts(n);
    }
    const r = e.dep.subs;
    r !== e && (e.prevSub = r, r && (r.nextSub = e)), e.dep.subs = e;
  }
}
const Hr = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ Symbol(
  ""
), jr = /* @__PURE__ */ Symbol(
  ""
), ln = /* @__PURE__ */ Symbol(
  ""
);
function ve(e, t, r) {
  if (Ue && ue) {
    let n = Hr.get(e);
    n || Hr.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(r);
    i || (n.set(r, i = new so()), i.map = n, i.key = r), i.track();
  }
}
function ct(e, t, r, n, i, a) {
  const o = Hr.get(e);
  if (!o) {
    sn++;
    return;
  }
  const s = (l) => {
    l && l.trigger();
  };
  if (ro(), t === "clear")
    o.forEach(s);
  else {
    const l = W(e), u = l && to(r);
    if (l && r === "length") {
      const c = Number(n);
      o.forEach((d, p) => {
        (p === "length" || p === ln || !nt(p) && p >= c) && s(d);
      });
    } else
      switch ((r !== void 0 || o.has(void 0)) && s(o.get(r)), u && s(o.get(ln)), t) {
        case "add":
          l ? u && s(o.get("length")) : (s(o.get(Lt)), wt(e) && s(o.get(jr)));
          break;
        case "delete":
          l || (s(o.get(Lt)), wt(e) && s(o.get(jr)));
          break;
        case "set":
          wt(e) && s(o.get(Lt));
          break;
      }
  }
  oo();
}
function $t(e) {
  const t = /* @__PURE__ */ te(e);
  return t === e || (ve(t, "iterate", ln), /* @__PURE__ */ De(e)) ? t : /* @__PURE__ */ it(e) ? /* @__PURE__ */ kt(e) ? t.map((r) => St($e(r))) : t.map(St) : t.map($e);
}
function Jn(e) {
  return ve(e = /* @__PURE__ */ te(e), "iterate", ln), e;
}
function Qe(e, t) {
  return /* @__PURE__ */ it(e) ? St(/* @__PURE__ */ kt(e) ? $e(t) : t) : $e(t);
}
const Pl = {
  __proto__: null,
  [Symbol.iterator]() {
    return lr(this, Symbol.iterator, (e) => Qe(this, e));
  },
  concat(...e) {
    return $t(this).concat(
      ...e.map((t) => W(t) ? $t(t) : t)
    );
  },
  entries() {
    return lr(this, "entries", (e) => (e[1] = Qe(this, e[1]), e));
  },
  every(e, t) {
    return lt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return lt(
      this,
      "filter",
      e,
      t,
      (r) => r.map((n) => Qe(this, n)),
      arguments
    );
  },
  find(e, t) {
    return lt(
      this,
      "find",
      e,
      t,
      (r) => Qe(this, r),
      arguments
    );
  },
  findIndex(e, t) {
    return lt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return lt(
      this,
      "findLast",
      e,
      t,
      (r) => Qe(this, r),
      arguments
    );
  },
  findLastIndex(e, t) {
    return lt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return lt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ar(this, "includes", e);
  },
  indexOf(...e) {
    return ar(this, "indexOf", e);
  },
  join(e) {
    return $t(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ar(this, "lastIndexOf", e);
  },
  map(e, t) {
    return lt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Kt(this, "pop");
  },
  push(...e) {
    return Kt(this, "push", e);
  },
  reduce(e, ...t) {
    return Eo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Eo(this, "reduceRight", e, t);
  },
  shift() {
    return Kt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return lt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Kt(this, "splice", e);
  },
  toReversed() {
    return $t(this).toReversed();
  },
  toSorted(e) {
    return $t(this).toSorted(e);
  },
  toSpliced(...e) {
    return $t(this).toSpliced(...e);
  },
  unshift(...e) {
    return Kt(this, "unshift", e);
  },
  values() {
    return lr(this, "values", (e) => Qe(this, e));
  }
};
function lr(e, t, r) {
  const n = Jn(e), i = n[t], a = i.call(n);
  if (n !== e && !/* @__PURE__ */ De(e)) {
    if (a[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(a));
      return o.next = () => Ao(a.next(), r), i !== ns[t] && Object.defineProperties(o, {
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
    a._next = a.next, a.next = () => Ao(a._next(), r);
  }
  return a;
}
function Ao(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const ns = Array.prototype;
function lt(e, t, r, n, i, a) {
  const o = Jn(e), s = o !== e && !/* @__PURE__ */ De(e), l = o[t];
  if (l !== ns[t]) {
    const d = l.apply(e, a);
    return s ? $e(d) : d;
  }
  let u = r;
  o !== e && (s ? u = function(d, p) {
    return r.call(this, Qe(e, d), p, e);
  } : r.length > 2 && (u = function(d, p) {
    return r.call(this, d, p, e);
  }));
  const c = l.call(o, u, n);
  return s && i ? i(c) : c;
}
function Eo(e, t, r, n) {
  const i = Jn(e), a = i !== e && !/* @__PURE__ */ De(e);
  let o = r, s = !1;
  i !== e && (a ? (s = n.length === 0, o = function(u, c, d) {
    return s && (s = !1, u = Qe(e, u)), r.call(this, u, Qe(e, c), d, e);
  }) : r.length > 3 && (o = function(u, c, d) {
    return r.call(this, u, c, d, e);
  }));
  const l = i[t](o, ...n);
  return s ? Qe(e, l) : l;
}
function ar(e, t, r) {
  const n = /* @__PURE__ */ te(e);
  ve(n, "iterate", ln);
  const i = n[t](...r);
  return (i === -1 || i === !1) && /* @__PURE__ */ uo(r[0]) ? (r[0] = /* @__PURE__ */ te(r[0]), n[t](...r)) : i;
}
function Kt(e, t, r = []) {
  rt(), ro();
  const n = (/* @__PURE__ */ te(e))[t].apply(e, r);
  return oo(), ot(), n;
}
const Tl = /* @__PURE__ */ Zr("__proto__,__v_isRef,__isVue"), rs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nt)
);
function Ml(e) {
  nt(e) || (e = String(e));
  const t = /* @__PURE__ */ te(this);
  return ve(t, "has", e), t.hasOwnProperty(e);
}
class os {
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
      return n === (i ? a ? ql : as : a ? ls : ss).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const o = W(t);
    if (!i) {
      let l;
      if (o && (l = Pl[r]))
        return l;
      if (r === "hasOwnProperty")
        return Ml;
    }
    const s = Reflect.get(
      t,
      r,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ we(t) ? t : n
    );
    if ((nt(r) ? rs.has(r) : Tl(r)) || (i || ve(t, "get", r), a))
      return s;
    if (/* @__PURE__ */ we(s)) {
      const l = o && to(r) ? s : s.value;
      return i && re(l) ? /* @__PURE__ */ Vr(l) : l;
    }
    return re(s) ? i ? /* @__PURE__ */ Vr(s) : /* @__PURE__ */ Qn(s) : s;
  }
}
class is extends os {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, r, n, i) {
    let a = t[r];
    const o = W(t) && to(r);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ it(a);
      if (!/* @__PURE__ */ De(n) && !/* @__PURE__ */ it(n) && (a = /* @__PURE__ */ te(a), n = /* @__PURE__ */ te(n)), !o && /* @__PURE__ */ we(a) && !/* @__PURE__ */ we(n))
        return u || (a.value = n), !0;
    }
    const s = o ? Number(r) < t.length : ee(t, r), l = Reflect.set(
      t,
      r,
      n,
      /* @__PURE__ */ we(t) ? t : i
    );
    return t === /* @__PURE__ */ te(i) && l && (s ? et(n, a) && ct(t, "set", r, n) : ct(t, "add", r, n)), l;
  }
  deleteProperty(t, r) {
    const n = ee(t, r);
    t[r];
    const i = Reflect.deleteProperty(t, r);
    return i && n && ct(t, "delete", r, void 0), i;
  }
  has(t, r) {
    const n = Reflect.has(t, r);
    return (!nt(r) || !rs.has(r)) && ve(t, "has", r), n;
  }
  ownKeys(t) {
    return ve(
      t,
      "iterate",
      W(t) ? "length" : Lt
    ), Reflect.ownKeys(t);
  }
}
class Ll extends os {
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
const Il = /* @__PURE__ */ new is(), Nl = /* @__PURE__ */ new Ll(), Rl = /* @__PURE__ */ new is(!0);
const zr = (e) => e, wn = (e) => Reflect.getPrototypeOf(e);
function Ol(e, t, r) {
  return function(...n) {
    const i = this.__v_raw, a = /* @__PURE__ */ te(i), o = wt(a), s = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...n), c = r ? zr : t ? St : $e;
    return !t && ve(
      a,
      "iterate",
      l ? jr : Lt
    ), ke(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: d, done: p } = u.next();
          return p ? { value: d, done: p } : {
            value: s ? [c(d[0]), c(d[1])] : c(d),
            done: p
          };
        }
      }
    );
  };
}
function kn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Fl(e, t) {
  const r = {
    get(i) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), s = /* @__PURE__ */ te(i);
      e || (et(i, s) && ve(o, "get", i), ve(o, "get", s));
      const { has: l } = wn(o), u = t ? zr : e ? St : $e;
      if (l.call(o, i))
        return u(a.get(i));
      if (l.call(o, s))
        return u(a.get(s));
      a !== o && a.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ve(/* @__PURE__ */ te(i), "iterate", Lt), i.size;
    },
    has(i) {
      const a = this.__v_raw, o = /* @__PURE__ */ te(a), s = /* @__PURE__ */ te(i);
      return e || (et(i, s) && ve(o, "has", i), ve(o, "has", s)), i === s ? a.has(i) : a.has(i) || a.has(s);
    },
    forEach(i, a) {
      const o = this, s = o.__v_raw, l = /* @__PURE__ */ te(s), u = t ? zr : e ? St : $e;
      return !e && ve(l, "iterate", Lt), s.forEach((c, d) => i.call(a, u(c), u(d), o));
    }
  };
  return ke(
    r,
    e ? {
      add: kn("add"),
      set: kn("set"),
      delete: kn("delete"),
      clear: kn("clear")
    } : {
      add(i) {
        const a = /* @__PURE__ */ te(this), o = wn(a), s = /* @__PURE__ */ te(i), l = !t && !/* @__PURE__ */ De(i) && !/* @__PURE__ */ it(i) ? s : i;
        return o.has.call(a, l) || et(i, l) && o.has.call(a, i) || et(s, l) && o.has.call(a, s) || (a.add(l), ct(a, "add", l, l)), this;
      },
      set(i, a) {
        !t && !/* @__PURE__ */ De(a) && !/* @__PURE__ */ it(a) && (a = /* @__PURE__ */ te(a));
        const o = /* @__PURE__ */ te(this), { has: s, get: l } = wn(o);
        let u = s.call(o, i);
        u || (i = /* @__PURE__ */ te(i), u = s.call(o, i));
        const c = l.call(o, i);
        return o.set(i, a), u ? et(a, c) && ct(o, "set", i, a) : ct(o, "add", i, a), this;
      },
      delete(i) {
        const a = /* @__PURE__ */ te(this), { has: o, get: s } = wn(a);
        let l = o.call(a, i);
        l || (i = /* @__PURE__ */ te(i), l = o.call(a, i)), s && s.call(a, i);
        const u = a.delete(i);
        return l && ct(a, "delete", i, void 0), u;
      },
      clear() {
        const i = /* @__PURE__ */ te(this), a = i.size !== 0, o = i.clear();
        return a && ct(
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
    r[i] = Ol(i, e, t);
  }), r;
}
function lo(e, t) {
  const r = Fl(e, t);
  return (n, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? n : Reflect.get(
    ee(r, i) && i in n ? r : n,
    i,
    a
  );
}
const Dl = {
  get: /* @__PURE__ */ lo(!1, !1)
}, $l = {
  get: /* @__PURE__ */ lo(!1, !0)
}, Bl = {
  get: /* @__PURE__ */ lo(!0, !1)
};
const ss = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ new WeakMap(), as = /* @__PURE__ */ new WeakMap(), ql = /* @__PURE__ */ new WeakMap();
function Ul(e) {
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
function Qn(e) {
  return /* @__PURE__ */ it(e) ? e : ao(
    e,
    !1,
    Il,
    Dl,
    ss
  );
}
// @__NO_SIDE_EFFECTS__
function us(e) {
  return ao(
    e,
    !1,
    Rl,
    $l,
    ls
  );
}
// @__NO_SIDE_EFFECTS__
function Vr(e) {
  return ao(
    e,
    !0,
    Nl,
    Bl,
    as
  );
}
function ao(e, t, r, n, i) {
  if (!re(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const a = i.get(e);
  if (a)
    return a;
  const o = Ul(dl(e));
  if (o === 0)
    return e;
  const s = new Proxy(
    e,
    o === 2 ? n : r
  );
  return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
  return /* @__PURE__ */ it(e) ? /* @__PURE__ */ kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function it(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function De(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function uo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ te(t) : e;
}
function Hl(e) {
  return !ee(e, "__v_skip") && Object.isExtensible(e) && zi(e, "__v_skip", !0), e;
}
const $e = (e) => re(e) ? /* @__PURE__ */ Qn(e) : e, St = (e) => re(e) ? /* @__PURE__ */ Vr(e) : e;
// @__NO_SIDE_EFFECTS__
function we(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return jl(e, !1);
}
function jl(e, t) {
  return /* @__PURE__ */ we(e) ? e : new zl(e, t);
}
class zl {
  constructor(t, r) {
    this.dep = new so(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = r ? t : /* @__PURE__ */ te(t), this._value = r ? t : $e(t), this.__v_isShallow = r;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const r = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ De(t) || /* @__PURE__ */ it(t);
    t = n ? t : /* @__PURE__ */ te(t), et(t, r) && (this._rawValue = t, this._value = n ? t : $e(t), this.dep.trigger());
  }
}
function le(e) {
  return /* @__PURE__ */ we(e) ? e.value : e;
}
const Vl = {
  get: (e, t, r) => t === "__v_raw" ? e : le(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const i = e[t];
    return /* @__PURE__ */ we(i) && !/* @__PURE__ */ we(r) ? (i.value = r, !0) : Reflect.set(e, t, r, n);
  }
};
function cs(e) {
  return /* @__PURE__ */ kt(e) ? e : new Proxy(e, Vl);
}
class Kl {
  constructor(t, r, n) {
    this.fn = t, this.setter = r, this._value = void 0, this.dep = new so(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = sn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !r, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return Qi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Zi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Wl(e, t, r = !1) {
  let n, i;
  return Y(e) ? n = e : (n = e.get, i = e.set), new Kl(n, i, r);
}
const _n = {}, Ln = /* @__PURE__ */ new WeakMap();
let Et;
function Gl(e, t = !1, r = Et) {
  if (r) {
    let n = Ln.get(r);
    n || Ln.set(r, n = []), n.push(e);
  }
}
function Jl(e, t, r = ae) {
  const { immediate: n, deep: i, once: a, scheduler: o, augmentJob: s, call: l } = r, u = (k) => i ? k : /* @__PURE__ */ De(k) || i === !1 || i === 0 ? ft(k, 1) : ft(k);
  let c, d, p, g, b = !1, w = !1;
  if (/* @__PURE__ */ we(e) ? (d = () => e.value, b = /* @__PURE__ */ De(e)) : /* @__PURE__ */ kt(e) ? (d = () => u(e), b = !0) : W(e) ? (w = !0, b = e.some((k) => /* @__PURE__ */ kt(k) || /* @__PURE__ */ De(k)), d = () => e.map((k) => {
    if (/* @__PURE__ */ we(k))
      return k.value;
    if (/* @__PURE__ */ kt(k))
      return u(k);
    if (Y(k))
      return l ? l(k, 2) : k();
  })) : Y(e) ? t ? d = l ? () => l(e, 2) : e : d = () => {
    if (p) {
      rt();
      try {
        p();
      } finally {
        ot();
      }
    }
    const k = Et;
    Et = c;
    try {
      return l ? l(e, 3, [g]) : e(g);
    } finally {
      Et = k;
    }
  } : d = tt, t && i) {
    const k = d, z = i === !0 ? 1 / 0 : i;
    d = () => ft(k(), z);
  }
  const $ = Cl(), x = () => {
    c.stop(), $ && $.active && eo($.effects, c);
  };
  if (a && t) {
    const k = t;
    t = (...z) => {
      try {
        return k(...z);
      } finally {
        x();
      }
    };
  }
  let S = w ? new Array(e.length).fill(_n) : _n;
  const T = (k) => {
    if (!(!(c.flags & 1) || !c.dirty && !k))
      if (t) {
        const z = c.run();
        if (k || i || b || (w ? z.some((C, m) => et(C, S[m])) : et(z, S))) {
          const C = Et;
          rt();
          try {
            p && p(), Et = c;
            const m = [
              z,
              // pass undefined as the old value when it's changed for the first time
              S === _n ? void 0 : w && S[0] === _n ? [] : S,
              g
            ];
            S = z, l ? l(t, 3, m) : (
              // @ts-expect-error
              t(...m)
            );
          } finally {
            Et = C, ot();
          }
        }
      } else
        c.run();
  };
  return s && s(T), c = new Gi(d), c.scheduler = o ? () => o(T, !1) : T, g = (k) => Gl(k, !1, c), p = c.onStop = () => {
    const k = Ln.get(c);
    if (k) {
      if (l)
        l(k, 4);
      else
        for (const z of k) z();
      Ln.delete(c);
    }
  }, t ? n ? T(!0) : S = c.run() : o ? o(T.bind(null, !0), !0) : c.run(), x.pause = c.pause.bind(c), x.resume = c.resume.bind(c), x.stop = x, x;
}
function ft(e, t = 1 / 0, r) {
  if (t <= 0 || !re(e) || e.__v_skip || (r = r || /* @__PURE__ */ new Map(), (r.get(e) || 0) >= t))
    return e;
  if (r.set(e, t), t--, /* @__PURE__ */ we(e))
    ft(e.value, t, r);
  else if (W(e))
    for (let n = 0; n < e.length; n++)
      ft(e[n], t, r);
  else if (Nt(e) || wt(e))
    e.forEach((n) => {
      ft(n, t, r);
    });
  else if (Hi(e)) {
    for (const n in e)
      ft(e[n], t, r);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && ft(e[n], t, r);
  }
  return e;
}
function mn(e, t, r, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    Yn(i, t, r);
  }
}
function He(e, t, r, n) {
  if (Y(e)) {
    const i = mn(e, t, r, n);
    return i && qi(i) && i.catch((a) => {
      Yn(a, t, r);
    }), i;
  }
  if (W(e)) {
    const i = [];
    for (let a = 0; a < e.length; a++)
      i.push(He(e[a], t, r, n));
    return i;
  }
}
function Yn(e, t, r, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || ae;
  if (t) {
    let s = t.parent;
    const l = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${r}`;
    for (; s; ) {
      const c = s.ec;
      if (c) {
        for (let d = 0; d < c.length; d++)
          if (c[d](e, l, u) === !1)
            return;
      }
      s = s.parent;
    }
    if (a) {
      rt(), mn(a, null, 10, [
        e,
        l,
        u
      ]), ot();
      return;
    }
  }
  Ql(e, r, i, n, o);
}
function Ql(e, t, r, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Se = [];
let Be = -1;
const Ye = [];
let yt = null, qt = 0;
const fs = /* @__PURE__ */ Promise.resolve();
let In = null;
function Nn(e) {
  const t = In || fs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Yl(e) {
  let t = Be + 1, r = Se.length;
  for (; t < r; ) {
    const n = t + r >>> 1, i = Se[n], a = an(i);
    a < e || a === e && i.flags & 2 ? t = n + 1 : r = n;
  }
  return t;
}
function co(e) {
  if (!(e.flags & 1)) {
    const t = an(e), r = Se[Se.length - 1];
    !r || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= an(r) ? Se.push(e) : Se.splice(Yl(t), 0, e), e.flags |= 1, ds();
  }
}
function ds() {
  In || (In = fs.then(gs));
}
function Xl(e) {
  if (!W(e))
    yt && e.id === -1 ? yt.splice(qt + 1, 0, e) : e.flags & 1 || (Ye.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Ye.push(e[t]);
  ds();
}
function hs(e, t, r, n = Be + 1) {
  for (; n < Se.length; n++) {
    const i = Se[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Se.splice(n, 1), n = e ? n - 1 : Be, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function ps(e, t, r = 0) {
  if (Ye.length) {
    let n = Ye, i = 0;
    if (t) {
      n = [];
      for (let o = 0; o < Ye.length; o++) {
        const s = Ye[o];
        (s.i !== void 0 ? !s.i || s.i.uid < r : t.has(s)) ? Ye[i++] = s : n.push(s);
      }
    }
    const a = [...new Set(n)].sort((o, s) => an(o) - an(s));
    if (Ye.length = i, yt) {
      for (let o = 0; o < a.length; o++)
        yt.push(a[o]);
      return;
    }
    for (yt = a, qt = 0; qt < yt.length; qt++) {
      const o = yt[qt];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    yt = null, qt = 0;
  }
}
let ur = !1;
function Zl(e, t) {
  if (ur) {
    e();
    return;
  }
  const r = t === void 0 ? void 0 : new Set(Ye);
  e(), ur = !0;
  try {
    hs(void 0, t), ps(void 0, r, t);
  } finally {
    ur = !1;
  }
}
const an = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function gs(e) {
  try {
    for (Be = 0; Be < Se.length; Be++) {
      const t = Se[Be];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), mn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Be < Se.length; Be++) {
      const t = Se[Be];
      t && (t.flags &= -2);
    }
    Be = -1, Se.length = 0, ps(), In = null, (Se.length || Ye.length) && gs();
  }
}
let Fe = null, ms = null;
function Rn(e) {
  const t = Fe;
  return Fe = e, ms = e && e.type.__scopeId || null, t;
}
function ea(e, t = Fe, r) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && $n(-1);
    const a = Rn(t), o = It.length;
    let s;
    try {
      s = e(...i);
    } finally {
      for (let l = It.length; l > o; l--) Us();
      Rn(a), n._d && $n(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function me(e, t) {
  if (Fe === null)
    return e;
  const r = nr(Fe), n = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [a, o, s, l = ae] = t[i];
    a && (Y(a) && (a = {
      mounted: a,
      updated: a
    }), a.deep && ft(o), n.push({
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
    l && (rt(), He(l, r, 8, [
      e.el,
      s,
      e,
      t
    ]), ot());
  }
}
function ta(e, t) {
  if (xe) {
    let r = xe.provides;
    const n = xe.parent && xe.parent.provides;
    n === r && (r = xe.provides = Object.create(n)), r[e] = t;
  }
}
function Tn(e, t, r = !1) {
  const n = Xa();
  if (n || Ht) {
    let i = Ht ? Ht._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return r && Y(t) ? t.call(n && n.proxy) : t;
  }
}
const na = /* @__PURE__ */ Symbol.for("v-scx"), ra = () => Tn(na);
function tn(e, t, r) {
  return bs(e, t, r);
}
function bs(e, t, r = ae) {
  const { immediate: n, deep: i, flush: a, once: o } = r, s = ke({}, r), l = t && n || !t && a !== "post";
  let u;
  if (dn) {
    if (a === "sync") {
      const g = ra();
      u = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!l) {
      const g = () => {
      };
      return g.stop = tt, g.resume = tt, g.pause = tt, g;
    }
  }
  const c = xe;
  s.call = (g, b, w) => He(g, c, b, w);
  let d = !1;
  a === "post" ? s.scheduler = (g) => {
    g.i = c, Pe(g, c && c.suspense);
  } : a !== "sync" && (d = !0, s.scheduler = (g, b) => {
    b ? g() : co(g);
  }), s.augmentJob = (g) => {
    t && (g.flags |= 4), d && (g.flags |= 2, c && (g.id = c.uid, g.i = c));
  };
  const p = Jl(e, t, s);
  return dn && (u ? u.push(p) : l && p()), p;
}
function oa(e, t, r) {
  const n = this.proxy, i = de(e) ? e.includes(".") ? ys(n, e) : () => n[e] : e.bind(n, n);
  let a;
  Y(t) ? a = t : (a = t.handler, r = t);
  const o = bn(this), s = bs(i, a.bind(n), r);
  return o(), s;
}
function ys(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < r.length && n; i++)
      n = n[r[i]];
    return n;
  };
}
const ia = /* @__PURE__ */ Symbol("_vte"), Xn = (e) => e.__isTeleport, cr = /* @__PURE__ */ Symbol("_leaveCb");
function sa(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const r of e)
      if (r.type !== je) {
        t = r;
        break;
      }
  }
  return t;
}
function vs(e) {
  if (!fo(e))
    return Xn(e.type) && e.children ? sa(e.children) : e;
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
function On(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const r = e.component.subTree;
    On(
      Xn(r.type) && vs(r) || r,
      t
    );
  } else if (e.shapeFlag & 128)
    e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  else if (e.transition = t, e.type === fe && W(e.children)) {
    const r = Ps(e.children, !1);
    r && On(r, t);
  }
}
function Kr(e) {
  if (e.component)
    return Kr(e.component.subTree);
  if (e.type === fe) {
    const t = W(e.children) && Ps(e.children, !1);
    return t ? Kr(t) : void 0;
  }
  if (e.type !== je)
    return e;
}
function ws(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Po(e, t) {
  let r;
  return !!((r = Object.getOwnPropertyDescriptor(e, t)) && !r.configurable);
}
const Fn = /* @__PURE__ */ new WeakMap();
function nn(e, t, r, n, i = !1) {
  if (W(e)) {
    e.forEach(
      (w, $) => nn(
        w,
        t && (W(t) ? t[$] : t),
        r,
        n,
        i
      )
    );
    return;
  }
  if (rn(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && nn(e, t, r, n.component.subTree);
    return;
  }
  const a = n.shapeFlag & 4 ? nr(n.component) : n.el, o = i ? null : a, { i: s, r: l } = e, u = t && t.r, c = s.refs === ae ? s.refs = {} : s.refs, d = s.setupState, p = /* @__PURE__ */ te(d), g = d === ae ? Bi : (w) => Po(c, w) ? !1 : ee(p, w), b = (w, $) => !($ && Po(c, $));
  if (u != null && u !== l) {
    if (To(t), de(u))
      c[u] = null, g(u) && (d[u] = null);
    else if (/* @__PURE__ */ we(u)) {
      const w = t;
      b(u, w.k) && (u.value = null), w.k && (c[w.k] = null);
    }
  }
  if (Y(l))
    mn(l, s, 12, [o, c]);
  else {
    const w = de(l), $ = /* @__PURE__ */ we(l);
    if (w || $) {
      const x = () => {
        if (e.f) {
          const S = w ? g(l) ? d[l] : c[l] : b() || !e.k ? l.value : c[e.k];
          if (i)
            W(S) && eo(S, a);
          else if (W(S))
            S.includes(a) || S.push(a);
          else if (w)
            c[l] = [a], g(l) && (d[l] = c[l]);
          else {
            const T = [a];
            b(l, e.k) && (l.value = T), e.k && (c[e.k] = T);
          }
        } else w ? (c[l] = o, g(l) && (d[l] = o)) : $ && (b(l, e.k) && (l.value = o), e.k && (c[e.k] = o));
      };
      if (o) {
        const S = () => {
          x(), Fn.delete(e);
        };
        S.id = -1, Fn.set(e, S), Pe(S, r);
      } else
        To(e), x();
    }
  }
}
function To(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Wn().requestIdleCallback;
Wn().cancelIdleCallback;
const rn = (e) => !!e.type.__asyncLoader, fo = (e) => e.type.__isKeepAlive;
function la(e, t) {
  ks(e, "a", t);
}
function aa(e, t) {
  ks(e, "da", t);
}
function ks(e, t, r = xe) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = r;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (Zn(t, n, r), r) {
    let i = r.parent;
    for (; i && i.parent; )
      fo(i.parent.vnode) && ua(n, t, r, i), i = i.parent;
  }
}
function ua(e, t, r, n) {
  const i = Zn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Ss(() => {
    eo(n[t], i);
  }, r);
}
function Zn(e, t, r = xe, n = !1) {
  if (r) {
    const i = r[e] || (r[e] = []), a = t.__weh || (t.__weh = (...o) => {
      rt();
      const s = bn(r), l = He(t, r, e, o);
      return s(), ot(), l;
    });
    return n ? i.unshift(a) : i.push(a), a;
  }
}
const pt = (e) => (t, r = xe) => {
  (!dn || e === "sp") && Zn(e, (...n) => t(...n), r);
}, ca = pt("bm"), _s = pt("m"), fa = pt(
  "bu"
), da = pt("u"), ha = pt(
  "bum"
), Ss = pt("um"), pa = pt(
  "sp"
), ga = pt("rtg"), ma = pt("rtc");
function ba(e, t = xe) {
  Zn("ec", e, t);
}
const ya = /* @__PURE__ */ Symbol.for("v-ndc");
function dt(e, t, r, n) {
  let i;
  const a = r, o = W(e);
  if (o || de(e)) {
    const s = o && /* @__PURE__ */ kt(e);
    let l = !1, u = !1;
    s && (l = !/* @__PURE__ */ De(e), u = /* @__PURE__ */ it(e), e = Jn(e)), i = new Array(e.length);
    for (let c = 0, d = e.length; c < d; c++)
      i[c] = t(
        l ? u ? St($e(e[c])) : $e(e[c]) : e[c],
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
  else if (re(e))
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
const Wr = (e) => e ? Vs(e) ? nr(e) : Wr(e.parent) : null, on = (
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
    $parent: (e) => Wr(e.parent),
    $root: (e) => Wr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Cs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      co(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Nn.bind(e.proxy)),
    $watch: (e) => oa.bind(e)
  })
), fr = (e, t) => e !== ae && !e.__isScriptSetup && ee(e, t), va = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: r, setupState: n, data: i, props: a, accessCache: o, type: s, appContext: l } = e;
    if (t[0] !== "$") {
      const p = o[t];
      if (p !== void 0)
        switch (p) {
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
        if (fr(n, t))
          return o[t] = 1, n[t];
        if (i !== ae && ee(i, t))
          return o[t] = 2, i[t];
        if (ee(a, t))
          return o[t] = 3, a[t];
        if (r !== ae && ee(r, t))
          return o[t] = 4, r[t];
        Gr && (o[t] = 0);
      }
    }
    const u = on[t];
    let c, d;
    if (u)
      return t === "$attrs" && ve(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (c = s.__cssModules) && (c = c[t])
    )
      return c;
    if (r !== ae && ee(r, t))
      return o[t] = 4, r[t];
    if (
      // global properties
      d = l.config.globalProperties, ee(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, r) {
    const { data: n, setupState: i, ctx: a } = e;
    return fr(i, t) ? (i[t] = r, !0) : n !== ae && ee(n, t) ? (n[t] = r, !0) : ee(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = r, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: r, ctx: n, appContext: i, props: a, type: o }
  }, s) {
    let l;
    return !!(r[s] || e !== ae && s[0] !== "$" && ee(e, s) || fr(t, s) || ee(a, s) || ee(n, s) || ee(on, s) || ee(i.config.globalProperties, s) || (l = o.__cssModules) && l[s]);
  },
  defineProperty(e, t, r) {
    return r.get != null ? e._.accessCache[t] = 0 : ee(r, "value") && this.set(e, t, r.value, null), Reflect.defineProperty(e, t, r);
  }
};
function Mo(e) {
  return W(e) ? e.reduce(
    (t, r) => (t[r] = null, t),
    {}
  ) : e;
}
let Gr = !0;
function wa(e) {
  const t = Cs(e), r = e.proxy, n = e.ctx;
  Gr = !1, t.beforeCreate && Lo(t.beforeCreate, e, "bc");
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
    beforeMount: d,
    mounted: p,
    beforeUpdate: g,
    updated: b,
    activated: w,
    deactivated: $,
    beforeDestroy: x,
    beforeUnmount: S,
    destroyed: T,
    unmounted: k,
    render: z,
    renderTracked: C,
    renderTriggered: m,
    errorCaptured: y,
    serverPrefetch: L,
    // public API
    expose: q,
    inheritAttrs: D,
    // assets
    components: H,
    directives: j,
    filters: U
  } = t;
  if (u && ka(u, n, null), o)
    for (const oe in o) {
      const ne = o[oe];
      Y(ne) && (n[oe] = ne.bind(r));
    }
  if (i) {
    const oe = i.call(r, r);
    re(oe) && (e.data = /* @__PURE__ */ Qn(oe));
  }
  if (Gr = !0, a)
    for (const oe in a) {
      const ne = a[oe], st = Y(ne) ? ne.bind(r, r) : Y(ne.get) ? ne.get.bind(r, r) : tt, gt = !Y(ne) && Y(ne.set) ? ne.set.bind(r) : tt, Ne = Ze({
        get: st,
        set: gt
      });
      Object.defineProperty(n, oe, {
        enumerable: !0,
        configurable: !0,
        get: () => Ne.value,
        set: (Ae) => Ne.value = Ae
      });
    }
  if (s)
    for (const oe in s)
      xs(s[oe], n, r, oe);
  if (l) {
    const oe = Y(l) ? l.call(r) : l;
    Reflect.ownKeys(oe).forEach((ne) => {
      ta(ne, oe[ne]);
    });
  }
  c && Lo(c, e, "c");
  function B(oe, ne) {
    W(ne) ? ne.forEach((st) => oe(st.bind(r))) : ne && oe(ne.bind(r));
  }
  if (B(ca, d), B(_s, p), B(fa, g), B(da, b), B(la, w), B(aa, $), B(ba, y), B(ma, C), B(ga, m), B(ha, S), B(Ss, k), B(pa, L), W(q))
    if (q.length) {
      const oe = e.exposed || (e.exposed = {});
      q.forEach((ne) => {
        Object.defineProperty(oe, ne, {
          get: () => r[ne],
          set: (st) => r[ne] = st,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === tt && (e.render = z), D != null && (e.inheritAttrs = D), H && (e.components = H), j && (e.directives = j), L && ws(e);
}
function ka(e, t, r = tt) {
  W(e) && (e = Jr(e));
  for (const n in e) {
    const i = e[n];
    let a;
    re(i) ? "default" in i ? a = Tn(
      i.from || n,
      i.default,
      !0
    ) : a = Tn(i.from || n) : a = Tn(i), /* @__PURE__ */ we(a) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => a.value,
      set: (o) => a.value = o
    }) : t[n] = a;
  }
}
function Lo(e, t, r) {
  He(
    W(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    r
  );
}
function xs(e, t, r, n) {
  let i = n.includes(".") ? ys(r, n) : () => r[n];
  if (de(e)) {
    const a = t[e];
    Y(a) && tn(i, a);
  } else if (Y(e))
    tn(i, e.bind(r));
  else if (re(e))
    if (W(e))
      e.forEach((a) => xs(a, t, r, n));
    else {
      const a = Y(e.handler) ? e.handler.bind(r) : t[e.handler];
      Y(a) && tn(i, a, e);
    }
}
function Cs(e) {
  const t = e.type, { mixins: r, extends: n } = t, {
    mixins: i,
    optionsCache: a,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = a.get(t);
  let l;
  return s ? l = s : !i.length && !r && !n ? l = t : (l = {}, i.length && i.forEach(
    (u) => Dn(l, u, o, !0)
  ), Dn(l, t, o)), re(t) && a.set(t, l), l;
}
function Dn(e, t, r, n = !1) {
  const { mixins: i, extends: a } = t;
  a && Dn(e, a, r, !0), i && i.forEach(
    (o) => Dn(e, o, r, !0)
  );
  for (const o in t)
    if (!(n && o === "expose")) {
      const s = _a[o] || r && r[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const _a = {
  data: Io,
  props: No,
  emits: No,
  // objects
  methods: Qt,
  computed: Qt,
  // lifecycle
  beforeCreate: _e,
  created: _e,
  beforeMount: _e,
  mounted: _e,
  beforeUpdate: _e,
  updated: _e,
  beforeDestroy: _e,
  beforeUnmount: _e,
  destroyed: _e,
  unmounted: _e,
  activated: _e,
  deactivated: _e,
  errorCaptured: _e,
  serverPrefetch: _e,
  // assets
  components: Qt,
  directives: Qt,
  // watch
  watch: xa,
  // provide / inject
  provide: Io,
  inject: Sa
};
function Io(e, t) {
  return t ? e ? function() {
    return ke(
      Y(e) ? e.call(this, this) : e,
      Y(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Sa(e, t) {
  return Qt(Jr(e), Jr(t));
}
function Jr(e) {
  if (W(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++)
      t[e[r]] = e[r];
    return t;
  }
  return e;
}
function _e(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Qt(e, t) {
  return e ? ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function No(e, t) {
  return e ? W(e) && W(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ke(
    /* @__PURE__ */ Object.create(null),
    Mo(e),
    Mo(t ?? {})
  ) : t;
}
function xa(e, t) {
  if (!e) return t;
  if (!t) return e;
  const r = ke(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    r[n] = _e(e[n], t[n]);
  return r;
}
function As() {
  return {
    app: null,
    config: {
      isNativeTag: Bi,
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
let Ca = 0;
function Aa(e, t) {
  return function(n, i = null) {
    Y(n) || (n = ke({}, n)), i != null && !re(i) && (i = null);
    const a = As(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let l = !1;
    const u = a.app = {
      _uid: Ca++,
      _component: n,
      _props: i,
      _container: null,
      _context: a,
      _instance: null,
      version: ou,
      get config() {
        return a.config;
      },
      set config(c) {
      },
      use(c, ...d) {
        return o.has(c) || (c && Y(c.install) ? (o.add(c), c.install(u, ...d)) : Y(c) && (o.add(c), c(u, ...d))), u;
      },
      mixin(c) {
        return a.mixins.includes(c) || a.mixins.push(c), u;
      },
      component(c, d) {
        return d ? (a.components[c] = d, u) : a.components[c];
      },
      directive(c, d) {
        return d ? (a.directives[c] = d, u) : a.directives[c];
      },
      mount(c, d, p) {
        if (!l) {
          const g = u._ceVNode || Ce(n, i);
          return g.appContext = a, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, c, p), l = !0, u._container = c, c.__vue_app__ = u, nr(g.component);
        }
      },
      onUnmount(c) {
        s.push(c);
      },
      unmount() {
        l && (He(
          s,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, d) {
        return a.provides[c] = d, u;
      },
      runWithContext(c) {
        const d = Ht;
        Ht = u;
        try {
          return c();
        } finally {
          Ht = d;
        }
      }
    };
    return u;
  };
}
let Ht = null;
const Ea = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${qe(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function Pa(e, t, ...r) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ae;
  let i = r;
  const a = t.startsWith("update:"), o = a && Ea(n, t.slice(7));
  o && (o.trim && (i = r.map((c) => de(c) ? c.trim() : c)), o.number && (i = i.map(Kn)));
  let s, l = n[s = or(t)] || // also try camelCase event handler (#2249)
  n[s = or(qe(t))];
  !l && a && (l = n[s = or(Rt(t))]), l && He(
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
    e.emitted[s] = !0, He(
      u,
      e,
      6,
      i
    );
  }
}
const Ta = /* @__PURE__ */ new WeakMap();
function Es(e, t, r = !1) {
  const n = r ? Ta : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const a = e.emits;
  let o = {}, s = !1;
  if (!Y(e)) {
    const l = (u) => {
      const c = Es(u, t, !0);
      c && (s = !0, ke(o, c));
    };
    !r && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !a && !s ? (re(e) && n.set(e, null), null) : (W(a) ? a.forEach((l) => o[l] = null) : ke(o, a), re(e) && n.set(e, o), o);
}
function er(e, t) {
  return !e || !jn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ee(e, t[0].toLowerCase() + t.slice(1)) || ee(e, Rt(t)) || ee(e, t));
}
function Ro(e) {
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
    props: d,
    data: p,
    setupState: g,
    ctx: b,
    inheritAttrs: w
  } = e, $ = Rn(e);
  let x, S;
  try {
    if (r.shapeFlag & 4) {
      const k = i || n, z = k;
      x = Xe(
        u.call(
          z,
          k,
          c,
          d,
          g,
          p,
          b
        )
      ), S = s;
    } else {
      const k = t;
      x = Xe(
        k.length > 1 ? k(
          d,
          { attrs: s, slots: o, emit: l }
        ) : k(
          d,
          null
        )
      ), S = t.props ? s : Ma(s);
    }
  } catch (k) {
    It.length = 0, Yn(k, e, 1), x = Ce(je);
  }
  let T = x;
  if (S && w !== !1) {
    const k = Object.keys(S), { shapeFlag: z } = T;
    k.length && z & 7 && (a && k.some(zn) && (S = La(
      S,
      a
    )), T = jt(T, S, !1, !0));
  }
  if (r.dirs && (T = jt(T, null, !1, !0), T.dirs = T.dirs ? T.dirs.concat(r.dirs) : r.dirs), r.transition) {
    const k = Xn(T.type) && vs(T) || T;
    On(k, r.transition);
  }
  return x = T, Rn($), x;
}
function Ps(e, t = !0) {
  let r;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (cn(i)) {
      if (i.type !== je || i.children === "v-if") {
        if (r)
          return;
        r = i;
      }
    } else
      return;
  }
  return r;
}
const Ma = (e) => {
  let t;
  for (const r in e)
    (r === "class" || r === "style" || jn(r)) && ((t || (t = {}))[r] = e[r]);
  return t;
}, La = (e, t) => {
  const r = {};
  for (const n in e)
    (!zn(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
  return r;
};
function Ia(e, t, r) {
  const { props: n, children: i, component: a } = e, { props: o, children: s, patchFlag: l } = t, u = a.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (r && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return n ? Oo(n, o, u) : !!o;
    if (l & 8) {
      const c = t.dynamicProps;
      for (let d = 0; d < c.length; d++) {
        const p = c[d];
        if (Ts(o, n, p) && !er(u, p))
          return !0;
      }
    }
  } else
    return (i || s) && (!s || !s.$stable) ? !0 : n === o ? !1 : n ? o ? Oo(n, o, u) : !0 : !!o;
  return !1;
}
function Oo(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const a = n[i];
    if (!ee(e, a) || Ts(t, e, a) && !er(r, a))
      return !0;
  }
  return !1;
}
function Ts(e, t, r) {
  const n = e[r], i = t[r];
  return r === "style" && re(n) && re(i) ? !_t(n, i) : n !== i;
}
function Na({ vnode: e, parent: t, suspense: r }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = n, e = i), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  r && r.activeBranch === e && (r.vnode.el = n);
}
const Ms = {}, Ls = () => Object.create(Ms), Is = (e) => Object.getPrototypeOf(e) === Ms;
function Ra(e, t, r, n = !1) {
  const i = {}, a = Ls();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ns(e, t, i, a);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  r ? e.props = n ? i : /* @__PURE__ */ us(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function Oa(e, t, r, n) {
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
      for (let d = 0; d < c.length; d++) {
        let p = c[d];
        if (er(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (l)
          if (ee(a, p))
            g !== a[p] && (a[p] = g, u = !0);
          else {
            const b = qe(p);
            i[b] = Qr(
              l,
              s,
              b,
              g,
              e,
              !1
            );
          }
        else
          g !== a[p] && (a[p] = g, u = !0);
      }
    }
  } else {
    Ns(e, t, i, a) && (u = !0);
    let c;
    for (const d in s)
      (!t || // for camelCase
      !ee(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Rt(d)) === d || !ee(t, c))) && (l ? r && // for camelCase
      (r[d] !== void 0 || // for kebab-case
      r[c] !== void 0) && (i[d] = Qr(
        l,
        s,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (a !== s)
      for (const d in a)
        (!t || !ee(t, d)) && (delete a[d], u = !0);
  }
  u && ct(e.attrs, "set", "");
}
function Ns(e, t, r, n) {
  const [i, a] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let l in t) {
      if (Xt(l))
        continue;
      const u = t[l];
      let c;
      i && ee(i, c = qe(l)) ? !a || !a.includes(c) ? r[c] = u : (s || (s = {}))[c] = u : er(e.emitsOptions, l) || (!(l in n) || u !== n[l]) && (n[l] = u, o = !0);
    }
  if (a) {
    const l = /* @__PURE__ */ te(r), u = s || ae;
    for (let c = 0; c < a.length; c++) {
      const d = a[c];
      r[d] = Qr(
        i,
        l,
        d,
        u[d],
        e,
        !ee(u, d)
      );
    }
  }
  return o;
}
function Qr(e, t, r, n, i, a) {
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
    ] && (n === "" || n === Rt(r)) && (n = !0));
  }
  return n;
}
const Fa = /* @__PURE__ */ new WeakMap();
function Rs(e, t, r = !1) {
  const n = r ? Fa : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const a = e.props, o = {}, s = [];
  let l = !1;
  if (!Y(e)) {
    const c = (d) => {
      l = !0;
      const [p, g] = Rs(d, t, !0);
      ke(o, p), g && s.push(...g);
    };
    !r && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!a && !l)
    return re(e) && n.set(e, Tt), Tt;
  if (W(a))
    for (let c = 0; c < a.length; c++) {
      const d = qe(a[c]);
      Fo(d) && (o[d] = ae);
    }
  else if (a)
    for (const c in a) {
      const d = qe(c);
      if (Fo(d)) {
        const p = a[c], g = o[d] = W(p) || Y(p) ? { type: p } : ke({}, p), b = g.type;
        let w = !1, $ = !0;
        if (W(b))
          for (let x = 0; x < b.length; ++x) {
            const S = b[x], T = Y(S) && S.name;
            if (T === "Boolean") {
              w = !0;
              break;
            } else T === "String" && ($ = !1);
          }
        else
          w = Y(b) && b.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = w, g[
          1
          /* shouldCastTrue */
        ] = $, (w || ee(g, "default")) && s.push(d);
      }
    }
  const u = [o, s];
  return re(e) && n.set(e, u), u;
}
function Fo(e) {
  return e[0] !== "$" && !Xt(e);
}
const ho = (e) => e === "_" || e === "_ctx" || e === "$stable", po = (e) => W(e) ? e.map(Xe) : [Xe(e)], Da = (e, t, r) => {
  if (t._n)
    return t;
  const n = ea((...i) => po(t(...i)), r);
  return n._c = !1, n;
}, Os = (e, t, r) => {
  const n = e._ctx;
  for (const i in e) {
    if (ho(i)) continue;
    const a = e[i];
    if (Y(a))
      t[i] = Da(i, a, n);
    else if (a != null) {
      const o = po(a);
      t[i] = () => o;
    }
  }
}, Fs = (e, t) => {
  const r = po(t);
  e.slots.default = () => r;
}, Ds = (e, t, r) => {
  for (const n in t)
    (r || !ho(n)) && (e[n] = t[n]);
}, $a = (e, t, r) => {
  const n = e.slots = Ls();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Ds(n, t, r), r && zi(n, "_", i, !0)) : Os(t, n);
  } else t && Fs(e, t);
}, Ba = (e, t, r) => {
  const { vnode: n, slots: i } = e;
  let a = !0, o = ae;
  if (n.shapeFlag & 32) {
    const s = t._;
    s ? r && s === 1 ? a = !1 : Ds(i, t, r) : (a = !t.$stable, Os(t, i)), o = t;
  } else t && (Fs(e, t), o = { default: 1 });
  if (a)
    for (const s in i)
      !ho(s) && o[s] == null && delete i[s];
}, Pe = za;
function qa(e) {
  return Ua(e);
}
function Ua(e, t) {
  const r = Wn();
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
    parentNode: d,
    nextSibling: p,
    setScopeId: g = tt,
    insertStaticContent: b
  } = e, w = (f, h, v, M = null, E = null, P = null, O = void 0, R = null, N = !!h.dynamicChildren) => {
    if (f === h)
      return;
    f && !Wt(f, h) && (M = Ee(f), Ae(f, E, P, !0), f = null), h.patchFlag === -2 && (N = !1, h.dynamicChildren = null), h.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (h.dynamicChildren === Tt && (h.dynamicChildren = []), h.dynamicChildren.hasOnce = !0);
    const { type: A, ref: V, shapeFlag: F } = h;
    switch (A) {
      case tr:
        $(f, h, v, M);
        break;
      case je:
        x(f, h, v, M);
        break;
      case hr:
        f == null && S(h, v, M, O);
        break;
      case fe:
        H(
          f,
          h,
          v,
          M,
          E,
          P,
          O,
          R,
          N
        );
        break;
      default:
        F & 1 ? z(
          f,
          h,
          v,
          M,
          E,
          P,
          O,
          R,
          N
        ) : F & 6 ? j(
          f,
          h,
          v,
          M,
          E,
          P,
          O,
          R,
          N
        ) : (F & 64 || F & 128) && A.process(
          f,
          h,
          v,
          M,
          E,
          P,
          O,
          R,
          N,
          Oe
        );
    }
    V != null && E ? nn(V, f && f.ref, P, h || f, !h) : V == null && f && f.ref != null && nn(f.ref, null, P, f, !0);
  }, $ = (f, h, v, M) => {
    if (f == null)
      n(
        h.el = s(h.children),
        v,
        M
      );
    else {
      const E = h.el = f.el;
      h.children !== f.children && u(E, h.children);
    }
  }, x = (f, h, v, M) => {
    f == null ? n(
      h.el = l(h.children || ""),
      v,
      M
    ) : h.el = f.el;
  }, S = (f, h, v, M) => {
    [f.el, f.anchor] = b(
      f.children,
      h,
      v,
      M,
      f.el,
      f.anchor
    );
  }, T = ({ el: f, anchor: h }, v, M) => {
    let E;
    for (; f && f !== h; )
      E = p(f), n(f, v, M), f = E;
    n(h, v, M);
  }, k = ({ el: f, anchor: h }) => {
    let v;
    for (; f && f !== h; )
      v = p(f), i(f), f = v;
    i(h);
  }, z = (f, h, v, M, E, P, O, R, N) => {
    if (h.type === "svg" ? O = "svg" : h.type === "math" && (O = "mathml"), f == null)
      C(
        h,
        v,
        M,
        E,
        P,
        O,
        R,
        N
      );
    else {
      const A = f.el && f.el._isVueCE ? f.el : null;
      try {
        A && A._beginPatch(), L(
          f,
          h,
          E,
          P,
          O,
          R,
          N
        );
      } finally {
        A && A._endPatch();
      }
    }
  }, C = (f, h, v, M, E, P, O, R) => {
    let N, A;
    const { props: V, shapeFlag: F, transition: K, dirs: G } = f;
    if (N = f.el = o(
      f.type,
      P,
      V && V.is,
      V
    ), F & 8 ? c(N, f.children) : F & 16 && y(
      f.children,
      N,
      null,
      M,
      E,
      dr(f, P),
      O,
      R
    ), G && Ct(f, null, M, "created"), m(N, f, f.scopeId, O, M), V) {
      for (const se in V)
        se !== "value" && !Xt(se) && a(N, se, null, V[se], P, M);
      "value" in V && a(N, "value", null, V.value, P), (A = V.onVnodeBeforeMount) && We(A, M, f);
    }
    G && Ct(f, null, M, "beforeMount");
    const Z = Ha(E, K);
    Z && K.beforeEnter(N), n(N, h, v), ((A = V && V.onVnodeMounted) || Z || G) && Pe(() => {
      A && We(A, M, f), Z && K.enter(N), G && Ct(f, null, M, "mounted");
    }, E);
  }, m = (f, h, v, M, E) => {
    if (v && g(f, v), M)
      for (let P = 0; P < M.length; P++)
        g(f, M[P]);
    if (E) {
      let P = E.subTree;
      if (h === P || qs(P.type) && (P.ssContent === h || P.ssFallback === h)) {
        const O = E.vnode;
        m(
          f,
          O,
          O.scopeId,
          O.slotScopeIds,
          E.parent
        );
      }
    }
  }, y = (f, h, v, M, E, P, O, R, N = 0) => {
    for (let A = N; A < f.length; A++) {
      const V = f[A] = R ? ut(f[A]) : Xe(f[A]);
      w(
        null,
        V,
        h,
        v,
        M,
        E,
        P,
        O,
        R
      );
    }
  }, L = (f, h, v, M, E, P, O) => {
    const R = h.el = f.el;
    let { patchFlag: N, dynamicChildren: A, dirs: V } = h;
    N |= f.patchFlag & 16;
    const F = f.props || ae, K = h.props || ae;
    let G;
    if (v && At(v, !1), (G = K.onVnodeBeforeUpdate) && We(G, v, h, f), V && Ct(h, f, v, "beforeUpdate"), v && At(v, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    A && (!f.dynamicChildren || f.dynamicChildren.length !== A.length) && (N = 0, O = !1, A = null), (F.innerHTML && K.innerHTML == null || F.textContent && K.textContent == null) && c(R, ""), A ? q(
      f.dynamicChildren,
      A,
      R,
      v,
      M,
      dr(h, E),
      P
    ) : O || ne(
      f,
      h,
      R,
      null,
      v,
      M,
      dr(h, E),
      P,
      !1
    ), N > 0) {
      if (N & 16)
        D(R, F, K, v, E);
      else if (N & 2 && F.class !== K.class && a(R, "class", null, K.class, E), N & 4 && a(R, "style", F.style, K.style, E), N & 8) {
        const Z = h.dynamicProps;
        for (let se = 0; se < Z.length; se++) {
          const ie = Z[se], he = F[ie], pe = K[ie];
          (pe !== he || ie === "value") && a(R, ie, he, pe, E, v);
        }
      }
      N & 1 && f.children !== h.children && c(R, h.children);
    } else !O && A == null && D(R, F, K, v, E);
    ((G = K.onVnodeUpdated) || V) && Pe(() => {
      G && We(G, v, h, f), V && Ct(h, f, v, "updated");
    }, M);
  }, q = (f, h, v, M, E, P, O) => {
    for (let R = 0; R < h.length; R++) {
      const N = f[R], A = h[R], V = N.el || Yr(N), F = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        V && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (N.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt(N, A) || // - In the case of a component, it could contain anything.
        N.shapeFlag & 198) ? d(V) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      w(
        N,
        A,
        F,
        null,
        M,
        E,
        P,
        O,
        !0
      );
    }
  }, D = (f, h, v, M, E) => {
    if (h !== v) {
      if (h !== ae)
        for (const P in h)
          !Xt(P) && !(P in v) && a(
            f,
            P,
            h[P],
            null,
            E,
            M
          );
      for (const P in v) {
        if (Xt(P)) continue;
        const O = v[P], R = h[P];
        O !== R && P !== "value" && a(f, P, R, O, E, M);
      }
      "value" in v && a(f, "value", h.value, v.value, E);
    }
  }, H = (f, h, v, M, E, P, O, R, N) => {
    const A = h.el = f ? f.el : s(""), V = h.anchor = f ? f.anchor : s("");
    let { patchFlag: F, dynamicChildren: K, slotScopeIds: G } = h;
    G && (R = R ? R.concat(G) : G), f == null ? (n(A, v, M), n(V, v, M), y(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      v,
      V,
      E,
      P,
      O,
      R,
      N
    )) : F > 0 && F & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === K.length ? (q(
      f.dynamicChildren,
      K,
      v,
      E,
      P,
      O,
      R
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || E && h === E.subTree) && $s(
      f,
      h,
      !0
      /* shallow */
    )) : ne(
      f,
      h,
      v,
      V,
      E,
      P,
      O,
      R,
      N
    );
  }, j = (f, h, v, M, E, P, O, R, N) => {
    h.slotScopeIds = R, f == null ? h.shapeFlag & 512 ? E.ctx.activate(
      h,
      v,
      M,
      O,
      N
    ) : U(
      h,
      v,
      M,
      E,
      P,
      O,
      N
    ) : I(f, h, N);
  }, U = (f, h, v, M, E, P, O) => {
    const R = f.component = Ya(
      f,
      M,
      E
    );
    if (fo(f) && (R.ctx.renderer = Oe), Za(R, !1, O), R.asyncDep) {
      if (E && E.registerDep(
        R,
        B,
        O,
        P
      ), !f.el) {
        const N = R.subTree = Ce(je);
        x(null, N, h, v), f.placeholder = N.el;
      }
    } else
      B(
        R,
        f,
        h,
        v,
        E,
        P,
        O
      );
  }, I = (f, h, v) => {
    const M = h.component = f.component;
    if (Ia(f, h, v))
      if (M.asyncDep && !M.asyncResolved) {
        h.el = f.el, h.placeholder = f.placeholder, oe(M, h, v);
        return;
      } else
        M.next = h, M.update();
    else
      h.el = f.el, h.placeholder = f.placeholder, M.vnode = h;
  }, B = (f, h, v, M, E, P, O) => {
    const R = () => {
      if (f.isMounted) {
        let { next: F, bu: K, u: G, parent: Z, vnode: se } = f;
        {
          const Ve = Bs(f);
          if (Ve) {
            F && (F.el = se.el, oe(f, F, O)), Ve.asyncDep.then(() => {
              Pe(() => {
                f.isUnmounted || A();
              }, E);
            });
            return;
          }
        }
        let ie = F, he;
        At(f, !1), F ? (F.el = se.el, oe(f, F, O)) : F = se, K && Pn(K), (he = F.props && F.props.onVnodeBeforeUpdate) && We(he, Z, F, se), At(f, !0);
        const pe = Ro(f), ze = f.subTree;
        f.subTree = pe, w(
          ze,
          pe,
          // parent may have changed if it's in a teleport
          d(ze.el),
          // anchor may have changed if it's in a fragment
          Ee(ze),
          f,
          E,
          P
        ), F.el = pe.el, ie === null && Na(f, pe.el), G && Pe(G, E), (he = F.props && F.props.onVnodeUpdated) && Pe(
          () => We(he, Z, F, se),
          E
        );
      } else {
        let F;
        const { el: K, props: G } = h, { bm: Z, m: se, parent: ie, root: he, type: pe } = f, ze = rn(h);
        At(f, !1), Z && Pn(Z), !ze && (F = G && G.onVnodeBeforeMount) && We(F, ie, h), At(f, !0);
        {
          he.ce && he.ce._hasShadowRoot() && he.ce._injectChildStyle(
            pe,
            f.parent ? f.parent.type : void 0
          );
          const Ve = f.subTree = Ro(f);
          w(
            null,
            Ve,
            v,
            M,
            f,
            E,
            P
          ), h.el = Ve.el;
        }
        if (se && Pe(se, E), !ze && (F = G && G.onVnodeMounted)) {
          const Ve = h;
          Pe(
            () => We(F, ie, Ve),
            E
          );
        }
        (h.shapeFlag & 256 || ie && rn(ie.vnode) && ie.vnode.shapeFlag & 256) && f.a && Pe(f.a, E), f.isMounted = !0, h = v = M = null;
      }
    };
    f.scope.on();
    const N = f.effect = new Gi(R);
    f.scope.off();
    const A = f.update = N.run.bind(N), V = f.job = N.runIfDirty.bind(N);
    V.i = f, V.id = f.uid, N.scheduler = () => co(V), At(f, !0), A();
  }, oe = (f, h, v) => {
    h.component = f;
    const M = f.vnode.props;
    f.vnode = h, f.next = null, Oa(f, h.props, M, v), Ba(f, h.children, v), rt(), hs(f), ot();
  }, ne = (f, h, v, M, E, P, O, R, N = !1) => {
    const A = f && f.children, V = f ? f.shapeFlag : 0, F = h.children, { patchFlag: K, shapeFlag: G } = h;
    if (K > 0) {
      if (K & 128) {
        gt(
          A,
          F,
          v,
          M,
          E,
          P,
          O,
          R,
          N
        );
        return;
      } else if (K & 256) {
        st(
          A,
          F,
          v,
          M,
          E,
          P,
          O,
          R,
          N
        );
        return;
      }
    }
    G & 8 ? (V & 16 && mt(A, E, P), F !== A && c(v, F)) : V & 16 ? G & 16 ? gt(
      A,
      F,
      v,
      M,
      E,
      P,
      O,
      R,
      N
    ) : mt(A, E, P, !0) : (V & 8 && c(v, ""), G & 16 && y(
      F,
      v,
      M,
      E,
      P,
      O,
      R,
      N
    ));
  }, st = (f, h, v, M, E, P, O, R, N) => {
    f = f || Tt, h = h || Tt;
    const A = f.length, V = h.length, F = Math.min(A, V);
    let K;
    for (K = 0; K < F; K++) {
      const G = h[K] = N ? ut(h[K]) : Xe(h[K]);
      w(
        f[K],
        G,
        v,
        null,
        E,
        P,
        O,
        R,
        N
      );
    }
    A > V ? mt(
      f,
      E,
      P,
      !0,
      !1,
      F
    ) : y(
      h,
      v,
      M,
      E,
      P,
      O,
      R,
      N,
      F
    );
  }, gt = (f, h, v, M, E, P, O, R, N) => {
    let A = 0;
    const V = h.length;
    let F = f.length - 1, K = V - 1;
    for (; A <= F && A <= K; ) {
      const G = f[A], Z = h[A] = N ? ut(h[A]) : Xe(h[A]);
      if (Wt(G, Z))
        w(
          G,
          Z,
          v,
          null,
          E,
          P,
          O,
          R,
          N
        );
      else
        break;
      A++;
    }
    for (; A <= F && A <= K; ) {
      const G = f[F], Z = h[K] = N ? ut(h[K]) : Xe(h[K]);
      if (Wt(G, Z))
        w(
          G,
          Z,
          v,
          null,
          E,
          P,
          O,
          R,
          N
        );
      else
        break;
      F--, K--;
    }
    if (A > F) {
      if (A <= K) {
        const G = K + 1, Z = G < V ? h[G].el : M;
        for (; A <= K; )
          w(
            null,
            h[A] = N ? ut(h[A]) : Xe(h[A]),
            v,
            Z,
            E,
            P,
            O,
            R,
            N
          ), A++;
      }
    } else if (A > K)
      for (; A <= F; )
        Ae(f[A], E, P, !0), A++;
    else {
      const G = A, Z = A, se = /* @__PURE__ */ new Map();
      for (A = Z; A <= K; A++) {
        const Me = h[A] = N ? ut(h[A]) : Xe(h[A]);
        Me.key != null && se.set(Me.key, A);
      }
      let ie, he = 0;
      const pe = K - Z + 1;
      let ze = !1, Ve = 0;
      const Vt = new Array(pe);
      for (A = 0; A < pe; A++) Vt[A] = 0;
      for (A = G; A <= F; A++) {
        const Me = f[A];
        if (he >= pe) {
          Ae(Me, E, P, !0);
          continue;
        }
        let Ke;
        if (Me.key != null)
          Ke = se.get(Me.key);
        else
          for (ie = Z; ie <= K; ie++)
            if (Vt[ie - Z] === 0 && Wt(Me, h[ie])) {
              Ke = ie;
              break;
            }
        Ke === void 0 ? Ae(Me, E, P, !0) : (Vt[Ke - Z] = A + 1, Ke >= Ve ? Ve = Ke : ze = !0, w(
          Me,
          h[Ke],
          v,
          null,
          E,
          P,
          O,
          R,
          N
        ), he++);
      }
      const yo = ze ? ja(Vt) : Tt;
      for (ie = yo.length - 1, A = pe - 1; A >= 0; A--) {
        const Me = Z + A, Ke = h[Me], vo = h[Me + 1], wo = Me + 1 < V ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          vo.el || Yr(vo)
        ) : M;
        Vt[A] === 0 ? w(
          null,
          Ke,
          v,
          wo,
          E,
          P,
          O,
          R,
          N
        ) : ze && (ie < 0 || A !== yo[ie] ? Ne(Ke, v, wo, 2) : ie--);
      }
    }
  }, Ne = (f, h, v, M, E = null) => {
    const { el: P, type: O, transition: R, children: N, shapeFlag: A } = f;
    if (A & 6) {
      Ne(f.component.subTree, h, v, M);
      return;
    }
    if (A & 128) {
      f.suspense.move(h, v, M);
      return;
    }
    if (A & 64) {
      O.move(f, h, v, Oe);
      return;
    }
    if (O === fe) {
      n(P, h, v);
      for (let F = 0; F < N.length; F++)
        Ne(N[F], h, v, M);
      n(f.anchor, h, v);
      return;
    }
    if (O === hr) {
      T(f, h, v);
      return;
    }
    if (M !== 2 && A & 1 && R)
      if (M === 0)
        R.persisted && !P[cr] ? n(P, h, v) : (R.beforeEnter(P), n(P, h, v), Pe(() => R.enter(P), E));
      else {
        const { leave: F, delayLeave: K, afterLeave: G } = R, Z = () => {
          f.ctx.isUnmounted ? i(P) : n(P, h, v);
        }, se = () => {
          const ie = P._isLeaving || !!P[cr];
          P._isLeaving && P[cr](
            !0
            /* cancelled */
          ), R.persisted && !ie ? Z() : F(P, () => {
            Z(), G && G();
          });
        };
        K ? K(P, Z, se) : se();
      }
    else
      n(P, h, v);
  }, Ae = (f, h, v, M = !1, E = !1) => {
    const {
      type: P,
      props: O,
      ref: R,
      children: N,
      dynamicChildren: A,
      shapeFlag: V,
      patchFlag: F,
      dirs: K,
      cacheIndex: G,
      memo: Z
    } = f;
    if ((F === -2 || A && A.hasOnce) && (E = !1), R != null && (rt(), nn(R, null, v, f, !0), ot()), G != null && (!f.ctx || f.ctx === h) && (h.renderCache[G] = void 0), V & 256) {
      h.ctx.deactivate(f);
      return;
    }
    const se = V & 1 && K, ie = !rn(f);
    let he;
    if (ie && (he = O && O.onVnodeBeforeUnmount) && We(he, h, f), V & 6)
      zt(f.component, v, M);
    else {
      if (V & 128) {
        f.suspense.unmount(v, M);
        return;
      }
      se && Ct(f, null, h, "beforeUnmount"), V & 64 ? f.type.remove(
        f,
        h,
        v,
        Oe,
        M
      ) : A && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !A.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (P !== fe || F > 0 && F & 64) ? mt(
        A,
        h,
        v,
        !1,
        !0
      ) : (P === fe && F & 384 || !E && V & 16) && mt(N, h, v), M && Dt(f);
    }
    const pe = Z != null && G == null;
    (ie && (he = O && O.onVnodeUnmounted) || se || pe) && Pe(() => {
      he && We(he, h, f), se && Ct(f, null, h, "unmounted"), pe && (f.el = null);
    }, v);
  }, Dt = (f) => {
    const { type: h, el: v, anchor: M, transition: E } = f, P = h === fe;
    if (P && !E) {
      yn(v, M);
      return;
    }
    if (h === hr) {
      k(f), E && !E.persisted && E.afterLeave && E.afterLeave();
      return;
    }
    const O = P ? Kr(f) : f, R = () => {
      P ? d(v) && yn(v, M) : i(v), E && !E.persisted && E.afterLeave && E.afterLeave();
    };
    if (O && O.shapeFlag & 1 && E && !E.persisted) {
      const { leave: N, delayLeave: A } = E, V = O.el, F = () => N(V, R);
      A ? A(V, R, F) : F();
    } else
      R();
  }, yn = (f, h) => {
    let v;
    for (; f !== h; )
      v = p(f), i(f), f = v;
    i(h);
  }, zt = (f, h, v) => {
    const { bum: M, scope: E, job: P, subTree: O, um: R, m: N, a: A } = f;
    Do(N), Do(A), M && Pn(M), E.stop(), P ? (P.flags |= 8, Ae(O, f, h, v)) : f.vnode.el && O && (O.transition = f.vnode.transition, Ae(O, f, h, v)), R && Pe(R, h), Pe(() => {
      f.isUnmounted = !0;
    }, h);
  }, mt = (f, h, v, M = !1, E = !1, P = 0) => {
    for (let O = P; O < f.length; O++)
      Ae(f[O], h, v, M, E);
  }, Ee = (f) => {
    if (f.shapeFlag & 6)
      return Ee(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const h = p(f.anchor || f.el), v = h && h[ia];
    return v ? p(v) : h;
  }, Re = (f, h, v) => {
    const M = f && h._vnode ? void 0 : f && f.component ? f.component.uid : Qa();
    Zl(() => {
      f == null ? h._vnode && Ae(h._vnode, null, null, !0) : w(
        h._vnode || null,
        f,
        h,
        null,
        null,
        null,
        v
      ), h._vnode = f;
    }, M);
  }, Oe = {
    p: w,
    um: Ae,
    m: Ne,
    r: Dt,
    mt: U,
    mc: y,
    pc: ne,
    pbc: q,
    n: Ee,
    o: e
  };
  return {
    render: Re,
    hydrate: void 0,
    createApp: Aa(Re)
  };
}
function dr({ type: e, props: t }, r) {
  return r === "svg" && e === "foreignObject" || r === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : r;
}
function At({ effect: e, job: t }, r) {
  r ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ha(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $s(e, t, r = !1) {
  const n = e.children, i = t.children;
  if (W(n) && W(i))
    for (let a = 0; a < n.length; a++) {
      const o = n[a];
      let s = i[a];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = i[a] = ut(i[a]), s.el = o.el), !r && s.patchFlag !== -2 && $s(o, s)), s.type === tr && (s.patchFlag === -1 && (s = i[a] = ut(s)), s.el = o.el), s.type === je && !s.el && (s.el = o.el);
    }
}
function ja(e) {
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
function Bs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Bs(t);
}
function Do(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Yr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Yr(t.subTree) : null;
}
const qs = (e) => e.__isSuspense;
function za(e, t) {
  t && t.pendingBranch ? W(e) ? t.effects.push(...e) : t.effects.push(e) : Xl(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), tr = /* @__PURE__ */ Symbol.for("v-txt"), je = /* @__PURE__ */ Symbol.for("v-cmt"), hr = /* @__PURE__ */ Symbol.for("v-stc"), It = [];
let Ie = null;
function J(e = !1) {
  It.push(Ie = e ? null : []);
}
function Us() {
  It.pop(), Ie = It[It.length - 1] || null;
}
let un = 1;
function $n(e, t = !1) {
  un += e, e < 0 && Ie && t && (Ie.hasOnce = !0);
}
function Hs(e) {
  return e.dynamicChildren = un > 0 ? Ie || Tt : null, Us(), un > 0 && Ie && Ie.push(e), e;
}
function Q(e, t, r, n, i, a) {
  return Hs(
    _(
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
function Va(e, t, r, n, i) {
  return Hs(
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
function cn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const js = ({ key: e }) => e ?? null, Mn = ({
  ref: e,
  ref_key: t,
  ref_for: r
}) => (typeof e == "number" && (e = "" + e), e != null ? de(e) || /* @__PURE__ */ we(e) || Y(e) ? { i: Fe, r: e, k: t, f: !!r } : e : null);
function _(e, t = null, r = null, n = 0, i = null, a = e === fe ? 0 : 1, o = !1, s = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && js(t),
    ref: t && Mn(t),
    scopeId: ms,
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
    ctx: Fe
  };
  return s ? (Bn(l, r), a & 128 && e.normalize(l)) : r && (l.shapeFlag |= de(r) ? 8 : 16), un > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ie && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || a & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ie.push(l), l;
}
const Ce = Ka;
function Ka(e, t = null, r = null, n = 0, i = null, a = !1) {
  if ((!e || e === ya) && (e = je), cn(e)) {
    const s = jt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return r && Bn(s, r), un > 0 && !a && Ie && (s.shapeFlag & 6 ? Ie[Ie.indexOf(e)] = s : Ie.push(s)), s.patchFlag = -2, s;
  }
  if (ru(e) && (e = e.__vccOpts), t) {
    t = Wa(t);
    let { class: s, style: l } = t;
    s && !de(s) && (t.class = Gn(s)), re(l) && (/* @__PURE__ */ uo(l) && !W(l) && (l = ke({}, l)), t.style = no(l));
  }
  const o = de(e) ? 1 : qs(e) ? 128 : Xn(e) ? 64 : re(e) ? 4 : Y(e) ? 2 : 0;
  return _(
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
function Wa(e) {
  return e ? /* @__PURE__ */ uo(e) || Is(e) ? ke({}, e) : e : null;
}
function jt(e, t, r = !1, n = !1) {
  const { props: i, ref: a, patchFlag: o, children: s, transition: l } = e, u = t ? Ga(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && js(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      r && a ? W(a) ? a.concat(Mn(t)) : [a, Mn(t)] : Mn(t)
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
    ssContent: e.ssContent && jt(e.ssContent),
    ssFallback: e.ssFallback && jt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && n && On(
    c,
    l.clone(c)
  ), c;
}
function ye(e = " ", t = 0) {
  return Ce(tr, null, e, t);
}
function Je(e = "", t = !1) {
  return t ? (J(), Va(je, null, e)) : Ce(je, null, e);
}
function Xe(e) {
  return e == null || typeof e == "boolean" ? Ce(je) : W(e) ? Ce(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : cn(e) ? ut(e) : Ce(tr, null, String(e));
}
function ut(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : jt(e);
}
function Bn(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (W(t))
    r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Bn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      r = 32;
      const i = t._;
      !i && !Is(t) ? t._ctx = Fe : i === 3 && Fe && (Fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Y(t)) {
    if (n & 65) {
      Bn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Fe }, r = 32;
  } else
    t = String(t), n & 64 ? (r = 16, t = [ye(t)]) : r = 8;
  e.children = t, e.shapeFlag |= r;
}
function Ga(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Gn([t.class, n.class]));
      else if (i === "style")
        t.style = no([t.style, n.style]);
      else if (jn(i)) {
        const a = t[i], o = n[i];
        o && a !== o && !(W(a) && a.includes(o)) ? t[i] = a ? [].concat(a, o) : o : o == null && a == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !zn(i) && (t[i] = o);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function We(e, t, r, n = null) {
  He(e, t, 7, [
    r,
    n
  ]);
}
const Ja = As();
let zs = 0;
function Qa() {
  return zs;
}
function Ya(e, t, r) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Ja, a = {
    uid: zs++,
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
    scope: new xl(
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
    propsOptions: Rs(n, i),
    emitsOptions: Es(n, i),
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
  return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Pa.bind(null, a), e.ce && e.ce(a), a;
}
let xe = null;
const Xa = () => xe || Fe;
let qn, fn;
{
  const e = Wn(), t = (r, n) => {
    let i;
    return (i = e[r]) || (i = e[r] = []), i.push(n), (a) => {
      i.length > 1 ? i.forEach((o) => o(a)) : i[0](a);
    };
  };
  qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (r) => xe = r
  ), fn = t(
    "__VUE_SSR_SETTERS__",
    (r) => dn = r
  );
}
const bn = (e) => {
  const t = xe;
  return qn(e), e.scope.on(), () => {
    e.scope.off(), qn(t);
  };
}, $o = () => {
  xe && xe.scope.off(), qn(null);
};
function Vs(e) {
  return e.vnode.shapeFlag & 4;
}
let dn = !1;
function Za(e, t = !1, r = !1) {
  t && fn(t);
  const { props: n, children: i } = e.vnode, a = Vs(e);
  Ra(e, n, a, t), $a(e, i, r || t);
  const o = a ? eu(e, t) : void 0;
  return t && fn(!1), o;
}
function eu(e, t) {
  const r = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, va);
  const { setup: n } = r;
  if (n) {
    rt();
    const i = e.setupContext = n.length > 1 ? nu(e) : null, a = bn(e), o = mn(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), s = qi(o);
    if (ot(), a(), (s || e.sp) && !rn(e) && ws(e), s) {
      if (o.then($o, $o), t)
        return o.then((l) => {
          fn(!0);
          try {
            Bo(e, l, t);
          } finally {
            fn(!1);
          }
        }).catch((l) => {
          Yn(l, e, 0);
        });
      e.asyncDep = o;
    } else
      Bo(e, o);
  } else
    Ks(e);
}
function Bo(e, t, r) {
  Y(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : re(t) && (e.setupState = cs(t)), Ks(e);
}
function Ks(e, t, r) {
  const n = e.type;
  e.render || (e.render = n.render || tt);
  {
    const i = bn(e);
    rt();
    try {
      wa(e);
    } finally {
      ot(), i();
    }
  }
}
const tu = {
  get(e, t) {
    return ve(e, "get", ""), e[t];
  }
};
function nu(e) {
  const t = (r) => {
    e.exposed = r || {};
  };
  return {
    attrs: new Proxy(e.attrs, tu),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function nr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(cs(Hl(e.exposed)), {
    get(t, r) {
      if (r in t)
        return t[r];
      if (r in on)
        return on[r](e);
    },
    has(t, r) {
      return r in t || r in on;
    }
  })) : e.proxy;
}
function ru(e) {
  return Y(e) && "__vccOpts" in e;
}
const Ze = (e, t) => /* @__PURE__ */ Wl(e, t, dn);
function hn(e, t, r) {
  try {
    $n(-1);
    const n = arguments.length;
    return n === 2 ? re(t) && !W(t) ? cn(t) ? Ce(e, null, [t]) : Ce(e, t) : Ce(e, null, t) : (n > 3 ? r = Array.prototype.slice.call(arguments, 2) : n === 3 && cn(r) && (r = [r]), Ce(e, t, r));
  } finally {
    $n(1);
  }
}
const ou = "3.5.44";
let Xr;
const qo = typeof window < "u" && window.trustedTypes;
if (qo)
  try {
    Xr = /* @__PURE__ */ qo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ws = Xr ? (e) => Xr.createHTML(e) : (e) => e, iu = "http://www.w3.org/2000/svg", su = "http://www.w3.org/1998/Math/MathML", at = typeof document < "u" ? document : null, Uo = at && /* @__PURE__ */ at.createElement("template"), lu = {
  insert: (e, t, r) => {
    t.insertBefore(e, r || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, r, n) => {
    const i = t === "svg" ? at.createElementNS(iu, e) : t === "mathml" ? at.createElementNS(su, e) : r ? at.createElement(e, { is: r }) : at.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
  },
  createText: (e) => at.createTextNode(e),
  createComment: (e) => at.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => at.querySelector(e),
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
      Uo.innerHTML = Ws(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const s = Uo.content;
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
}, au = /* @__PURE__ */ Symbol("_vtc");
function uu(e, t, r) {
  const n = e[au];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : r ? e.setAttribute("class", t) : e.className = t;
}
const Ho = /* @__PURE__ */ Symbol("_vod"), cu = /* @__PURE__ */ Symbol("_vsh"), fu = /* @__PURE__ */ Symbol(""), du = /(?:^|;)\s*display\s*:/;
function hu(e, t, r) {
  const n = e.style, i = de(r);
  let a = !1;
  if (r && !i) {
    if (t)
      if (de(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          r[s] == null && Yt(n, s, "");
        }
      else
        for (const o in t)
          r[o] == null && Yt(n, o, "");
    for (const o in r) {
      o === "display" && (a = !0);
      const s = r[o];
      s != null ? gu(
        e,
        o,
        !de(t) && t ? t[o] : void 0,
        s
      ) || Yt(n, o, s) : Yt(n, o, "");
    }
  } else if (i) {
    if (t !== r) {
      const o = n[fu];
      o && (r += ";" + o), n.cssText = r, a = du.test(r);
    }
  } else t && e.removeAttribute("style");
  Ho in e && ((!i || t !== r) && (e[Ho] = a ? n.display : ""), e[cu] && (n.display = "none"));
}
const Sn = /\s*!important$/;
function Yt(e, t, r) {
  if (W(r))
    r.forEach((n) => Yt(e, t, n));
  else if (r == null && (r = ""), t.startsWith("--"))
    Sn.test(r) ? e.setProperty(t, r.replace(Sn, ""), "important") : e.setProperty(t, r);
  else {
    const n = pu(e, t);
    Sn.test(r) ? e.setProperty(
      Rt(n),
      r.replace(Sn, ""),
      "important"
    ) : e[n] = r;
  }
}
const jo = ["Webkit", "Moz", "ms"], pr = {};
function pu(e, t) {
  const r = pr[t];
  if (r)
    return r;
  let n = qe(t);
  if (n !== "filter" && n in e)
    return pr[t] = n;
  n = ji(n);
  for (let i = 0; i < jo.length; i++) {
    const a = jo[i] + n;
    if (a in e)
      return pr[t] = a;
  }
  return t;
}
function gu(e, t, r, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && de(n) && r === n;
}
const zo = "http://www.w3.org/1999/xlink";
function Vo(e, t, r, n, i, a = wl(t)) {
  n && t.startsWith("xlink:") ? r == null ? e.removeAttributeNS(zo, t.slice(6, t.length)) : e.setAttributeNS(zo, t, r) : r == null || a && !Vi(r) ? e.removeAttribute(t) : e.setAttribute(
    t,
    a ? "" : nt(r) ? String(r) : r
  );
}
function Ko(e, t, r, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    r != null && (e[t] = t === "innerHTML" ? Ws(r) : r);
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
    s === "boolean" ? r = Vi(r) : r == null && s === "string" ? (r = "", o = !0) : s === "number" && (r = 0, o = !0);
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
function mu(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
const Wo = /* @__PURE__ */ Symbol("_vei");
function bu(e, t, r, n, i = null) {
  const a = e[Wo] || (e[Wo] = {}), o = a[t];
  if (n && o)
    o.value = n;
  else {
    const [s, l] = wu(t);
    if (n) {
      const u = a[t] = Su(
        n,
        i
      );
      Pt(e, s, u, l);
    } else o && (mu(e, s, o, l), a[t] = void 0);
  }
}
const yu = /(Once|Passive|Capture)$/, vu = /^on:?(?:Once|Passive|Capture)$/;
function wu(e) {
  let t, r;
  for (; (r = e.match(yu)) && !vu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - r[1].length), t[r[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let gr = 0;
const ku = /* @__PURE__ */ Promise.resolve(), _u = () => gr || (ku.then(() => gr = 0), gr = Date.now());
function Su(e, t) {
  const r = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= r.attached)
      return;
    const i = r.value;
    if (W(i)) {
      const a = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        a.call(n), n._stopped = !0;
      };
      const o = i.slice(), s = [n];
      for (let l = 0; l < o.length && !n._stopped; l++) {
        const u = o[l];
        u && He(
          u,
          t,
          5,
          s
        );
      }
    } else
      He(
        i,
        t,
        5,
        [n]
      );
  };
  return r.value = e, r.attached = _u(), r;
}
const Go = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, xu = (e, t, r, n, i, a) => {
  const o = i === "svg";
  t === "class" ? uu(e, n, o) : t === "style" ? hu(e, r, n) : jn(t) ? zn(t) || bu(e, t, r, n, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Cu(e, t, n, o)) ? (Ko(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Vo(e, t, n, o, a, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Au(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !de(n))) ? Ko(e, qe(t), n, a, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Vo(e, t, n, o));
};
function Cu(e, t, r, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Go(t) && Y(r));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Go(t) && de(r) ? !1 : t in e;
}
function Au(e, t) {
  const r = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!r)
    return !1;
  const n = qe(t);
  return Array.isArray(r) ? r.some((i) => qe(i) === n) : Object.keys(r).some((i) => qe(i) === n);
}
const Un = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return W(t) ? (r) => Pn(t, r) : t;
};
function Eu(e) {
  e.target.composing = !0;
}
function Jo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = /* @__PURE__ */ Symbol("_assign"), xn = /* @__PURE__ */ Symbol("_initialValue");
function mr(e, t, r) {
  return t && (e = e.trim()), r && (e = Kn(e)), e;
}
const vt = {
  created(e, { modifiers: { lazy: t, trim: r, number: n } }, i) {
    e.parentNode && (e.type === "text" ? e[xn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[xn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Mt] = Un(i);
    const a = n || i.props && i.props.type === "number";
    Pt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Mt](mr(e.value, r, a));
    }), (r || a) && Pt(e, "change", () => {
      e.value = mr(e.value, r, a);
    }), t || (Pt(e, "compositionstart", Eu), Pt(e, "compositionend", Jo), Pt(e, "change", Jo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: r, number: n } }) {
    const i = t ?? "", a = e[xn];
    delete e[xn], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Mt](mr(e.value, r, n)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: r, modifiers: { lazy: n, trim: i, number: a } }, o) {
    if (e[Mt] = Un(o), e.composing) return;
    const s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Kn(e.value) : e.value, l = t ?? "";
    if (s === l)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (n && t === r || i && e.value.trim() === l) || (e.value = l);
  }
}, ht = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: r } }, n) {
    e._modelValue = t, Pt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => r ? Kn(Hn(l)) : Hn(l)
      ), a = e.multiple, o = a ? Nt(e._modelValue) ? new Set(i) : i : i[0], s = e._pendingValue = [
        a,
        a ? W(o) ? i.slice() : i : o
      ];
      try {
        e[Mt](o);
      } finally {
        Nn(() => {
          e._pendingValue === s && (e._pendingValue = void 0);
        });
      }
    }), e[Mt] = Un(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Qo(e, t);
  },
  beforeUpdate(e, { value: t }, r) {
    e._modelValue = t, e[Mt] = Un(r);
  },
  updated(e, { value: t }) {
    const r = e._pendingValue;
    e._pendingValue = void 0, (!r || r[0] !== e.multiple || !Pu(t, r[1], r[0])) && Qo(e, t);
  }
};
function Pu(e, t, r) {
  if (!r || W(e)) return _t(e, t);
  if (Nt(e)) {
    if (e.size !== t.length) return !1;
    for (const n of t)
      if (!e.has(n)) return !1;
    return !0;
  }
  return !1;
}
function Qo(e, t) {
  const r = e.multiple, n = W(t);
  if (!(r && !n && !Nt(t))) {
    for (let i = 0, a = e.options.length; i < a; i++) {
      const o = e.options[i], s = Hn(o);
      if (r)
        if (n) {
          const l = typeof s;
          l === "string" || l === "number" ? o.selected = t.some((u) => String(u) === String(s)) : o.selected = Sl(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (_t(Hn(o), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Hn(e) {
  return "_value" in e ? e._value : e.value;
}
const Tu = ["ctrl", "shift", "alt", "meta"], Mu = {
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
  exact: (e, t) => Tu.some((r) => e[`${r}Key`] && !t.includes(r))
}, Cn = (e, t) => {
  if (!e) return e;
  const r = e._withMods || (e._withMods = {}), n = t.join(".");
  return r[n] || (r[n] = ((i, ...a) => {
    for (let o = 0; o < t.length; o++) {
      const s = Mu[t[o]];
      if (s && s(i, t)) return;
    }
    return e(i, ...a);
  }));
}, Lu = /* @__PURE__ */ ke({ patchProp: xu }, lu);
let Yo;
function Iu() {
  return Yo || (Yo = qa(Lu));
}
const Xo = ((...e) => {
  const t = Iu().createApp(...e), { mount: r } = t;
  return t.mount = (n) => {
    const i = Ru(n);
    if (!i) return;
    const a = t._component;
    !Y(a) && !a.render && !a.template && (a.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = r(i, !1, Nu(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Nu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ru(e) {
  return de(e) ? document.querySelector(e) : e;
}
const Ou = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
};
const Zo = (e) => e === "";
const Fu = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
const ei = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Du = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
);
const $u = (e) => {
  const t = Du(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
var Gt = {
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
const Bu = ({
  name: e,
  iconNode: t,
  absoluteStrokeWidth: r,
  "absolute-stroke-width": n,
  strokeWidth: i,
  "stroke-width": a,
  size: o = Gt.width,
  color: s = Gt.stroke,
  ...l
}, { slots: u }) => hn(
  "svg",
  {
    ...Gt,
    ...l,
    width: o,
    height: o,
    stroke: s,
    "stroke-width": Zo(r) || Zo(n) || r === !0 || n === !0 ? Number(i || a || Gt["stroke-width"]) * 24 / Number(o) : i || a || Gt["stroke-width"],
    class: Fu(
      "lucide",
      l.class,
      ...e ? [`lucide-${ei($u(e))}-icon`, `lucide-${ei(e)}`] : ["lucide-icon"]
    ),
    ...!u.default && !Ou(l) && { "aria-hidden": "true" }
  },
  [...t.map((c) => hn(...c)), ...u.default ? [u.default()] : []]
);
const Gs = (e, t) => (r, { slots: n, attrs: i }) => hn(
  Bu,
  {
    ...i,
    ...r,
    iconNode: t,
    name: e
  },
  n
);
const qu = Gs("printer", [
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
const Uu = Gs("qr-code", [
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
function Hu(e) {
  return !!e?.displayUom && e.displayUom !== e.stockUom && Number.isFinite(e.qtyInPack) && e.qtyInPack > 0;
}
function Js(e) {
  return e.skipPrepacking ? e.postpacking : e.prepacking;
}
function Qs(e) {
  const t = Number(Js(e)?.goodQty), r = Hu(e) ? e.qtyInPack : 1;
  return Math.max(1, Math.ceil(t / r - 1e-8));
}
function ti(e, t, r) {
  const n = Number(t), i = Number(r);
  if (t === "" || r === "" || !Number.isInteger(n) || !Number.isInteger(i)) return [];
  const [a, o] = n <= i ? [n, i] : [i, n];
  return [...new Set(e.map((s) => Number(s.label_number)))].filter((s) => s >= a && s <= o).sort((s, l) => s - l);
}
const be = /* @__PURE__ */ Qn({ workOrder: "", labelCount: 0, afterSave: "" });
function Ys(e, t, r = "") {
  be.workOrder = e, be.labelCount = t, be.afterSave = r;
}
const Xs = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, i] of t)
    r[n] = i;
  return r;
}, ju = {
  key: 0,
  class: "toolbar ws-label-actions"
}, zu = {
  __name: "WorkOrderLabelButton",
  props: { workOrder: { type: Object, required: !0 } },
  setup(e) {
    return (t, r) => le(Js)(e.workOrder)?.confirmed ? (J(), Q("div", ju, [
      _("button", {
        class: "btn ws-label-print",
        type: "button",
        onClick: r[0] || (r[0] = (n) => le(Ys)(e.workOrder.id, le(Qs)(e.workOrder)))
      }, [
        Ce(le(qu), {
          size: 14,
          "stroke-width": 2
        }),
        r[1] || (r[1] = ye(" Cetak Label ", -1))
      ])
    ])) : Je("", !0);
  }
}, Vu = /* @__PURE__ */ Xs(zu, [["__scopeId", "data-v-f7673d35"]]);
function Zs(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Ku(e) {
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
function Wu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var br = { exports: {} };
const Gu = {}, Ju = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gu
}, Symbol.toStringTag, { value: "Module" })), Qu = /* @__PURE__ */ Ku(Ju);
var ni;
function Yu() {
  return ni || (ni = 1, (function(e, t) {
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
              return n.tools.promise(function(c, d) {
                s = new n.tools.ws(o), n.websocket.connection = s, u = function() {
                  c(s);
                }, l = function(p) {
                  n.websocket.connection = null, d(p);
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
                var c = u.denied ? "Connection attempt denied by Local Network Access restrictions" : "Unable to establish connection with " + n.TITLE, d = new Error(c);
                throw s && u instanceof s.LnaError && (d.denied = u.denied, d.permission = u.permission), d;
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
                n.websocket.setup.findConnection(o, s, l);
              }, c;
              o.usingSecure ? c = o.protocol.secure + o.host[o.hostIndex] + ":" + o.port.secure[o.port.portIndex] : c = o.protocol.insecure + o.host[o.hostIndex] + ":" + o.port.insecure[o.port.portIndex];
              var d = n.websocket.setup.connectToAddress(c);
              d.then(
                //called on successful connection to qz, begins setup of websocket calls and resolves connect promise after certificate is sent
                function() {
                  if (n.log.info("Established connection with " + n.TITLE + " on " + c), n.websocket.setup.openConnection({ resolve: s, reject: l }), o.keepAlive > 0) {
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
                    c.then || (c = n.tools.promise(function(d) {
                      d(c);
                    })), c.then(function(d) {
                      return n.security.callSign(d);
                    }).then(function(d) {
                      n.log.trace("Signature for call", d), l.signature = d || "", l.signAlgorithm = n.security.signAlgorithm, n.signContent = void 0, n.websocket.connection.send(n.tools.stringify(l));
                    }).catch(function(d) {
                      n.log.error("Signing failed", d), l.promise != null && (l.promise.reject(new Error("Failed to sign request")), delete n.websocket.pendingCalls[l.uid]);
                    });
                  } else
                    n.log.trace("Signature for call", l.signature), n.websocket.connection.send(n.tools.stringify(l));
                } catch (d) {
                  n.log.error(d), l.promise != null && (l.promise.reject(d), delete n.websocket.pendingCalls[l.uid]);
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
            return n.tools.promise(function(c, d) {
              var p = {
                call: o,
                promise: { resolve: c, reject: d },
                params: s,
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
            function l(c, d) {
              if (c !== "promise")
                return d;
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
              if (typeof Wu == "function")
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
              return Qu.resolve(o);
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
            return n.tools.isVersion(2, 0) ? n.tools.promise(function(d, p) {
              n.websocket.dataPromise("websocket.getNetworkInfo", {
                hostname: o,
                port: s
              }, l, u).then(function(g) {
                d(typeof c < "u" ? c(g) : g);
              }, p);
            }) : n.tools.promise(function(d, p) {
              n.websocket.dataPromise("networking.device", {
                hostname: o,
                port: s
              }, l, u).then(function(g) {
                d({ ipAddress: g.ip, macAddress: g.mac });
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
            ], l = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], u = o.length / 4 + 2, c = Math.ceil(u / 16), d = new Array(c), p = 0; p < c; p++) {
              d[p] = new Array(16);
              for (var g = 0; g < 16; g++)
                d[p][g] = o.charCodeAt(p * 64 + g * 4) << 24 | o.charCodeAt(p * 64 + g * 4 + 1) << 16 | o.charCodeAt(p * 64 + g * 4 + 2) << 8 | o.charCodeAt(p * 64 + g * 4 + 3);
            }
            d[c - 1][14] = (o.length - 1) * 8 / Math.pow(2, 32), d[c - 1][14] = Math.floor(d[c - 1][14]), d[c - 1][15] = (o.length - 1) * 8 & 4294967295;
            for (var b = new Array(64), w, $, x, S, T, k, z, C, p = 0; p < c; p++) {
              for (var m = 0; m < 16; m++)
                b[m] = d[p][m];
              for (var m = 16; m < 64; m++)
                b[m] = n.SHA._dev1(b[m - 2]) + b[m - 7] + n.SHA._dev0(b[m - 15]) + b[m - 16] & 4294967295;
              w = l[0], $ = l[1], x = l[2], S = l[3], T = l[4], k = l[5], z = l[6], C = l[7];
              for (var m = 0; m < 64; m++) {
                var y = C + n.SHA._sig1(T) + n.SHA._ch(T, k, z) + s[m] + b[m], L = n.SHA._sig0(w) + n.SHA._maj(w, $, x);
                C = z, z = k, k = T, T = S + y & 4294967295, S = x, x = $, $ = w, w = y + L & 4294967295;
              }
              l[0] = l[0] + w & 4294967295, l[1] = l[1] + $ & 4294967295, l[2] = l[2] + x & 4294967295, l[3] = l[3] + S & 4294967295, l[4] = l[4] + T & 4294967295, l[5] = l[5] + k & 4294967295, l[6] = l[6] + z & 4294967295, l[7] = l[7] + C & 4294967295;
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
                const d = n.websocket.connection.readyState;
                if (d === n.tools.ws.OPEN) {
                  l(new Error("An open connection with " + n.TITLE + " already exists"));
                  return;
                } else if (d === n.tools.ws.CONNECTING) {
                  l(new Error("The current connection attempt has not returned yet"));
                  return;
                } else if (d === n.tools.ws.CLOSING) {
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
              var c = function(d) {
                var p = !1, g = function() {
                  p || (p = !0, o && d < o.retries ? c(d + 1) : (n.websocket.connection = null, l.apply(null, arguments)));
                }, b = function() {
                  var w = n.tools.extend({}, n.websocket.connectConfig, o);
                  n.websocket.setup.findConnection(w, s, g);
                };
                d == 0 ? b() : setTimeout(b, o.delay * 1e3);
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
          for (var d = 0; d < s.length; d++)
            n.tools.relative(s[d]), n.compatible.data(s[d]);
          for (var p = function(S) {
            var T = {
              printer: S.config.getPrinter(),
              options: S.config.getOptions(),
              data: S.data
            };
            return n.websocket.dataPromise("print", T, S.signature, S.timestamp);
          }, g = [], b = 0; b < o.length || b < s.length; b++)
            (function(S) {
              var T = {
                config: o[Math.min(S, o.length - 1)],
                data: s[Math.min(S, s.length - 1)],
                signature: u[S],
                timestamp: c[S]
              };
              g.push(function() {
                return p(T);
              });
            })(b);
          var w = null;
          if (l) {
            var $ = [];
            w = function(S) {
              $.push(S);
            }, g.push(function() {
              return n.tools.promise(function(S, T) {
                $.length ? T($) : S();
              });
            });
          }
          var x = null;
          return g.reduce(function(S, T) {
            return x = S.catch(w).then(T), x;
          }, n.tools.promise(function(S) {
            S();
          })), x;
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
  })(br)), br.exports;
}
var Xu = Yu();
const Te = /* @__PURE__ */ Zs(Xu);
var Bt = {}, yr, ri;
function Zu() {
  return ri || (ri = 1, yr = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), yr;
}
var vr = {}, bt = {}, oi;
function Ot() {
  if (oi) return bt;
  oi = 1;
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
  return bt.getSymbolSize = function(n) {
    if (!n) throw new Error('"version" cannot be null or undefined');
    if (n < 1 || n > 40) throw new Error('"version" should be in range from 1 to 40');
    return n * 4 + 17;
  }, bt.getSymbolTotalCodewords = function(n) {
    return t[n];
  }, bt.getBCHDigit = function(r) {
    let n = 0;
    for (; r !== 0; )
      n++, r >>>= 1;
    return n;
  }, bt.setToSJISFunction = function(n) {
    if (typeof n != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    e = n;
  }, bt.isKanjiModeEnabled = function() {
    return typeof e < "u";
  }, bt.toSJIS = function(n) {
    return e(n);
  }, bt;
}
var wr = {}, ii;
function go() {
  return ii || (ii = 1, (function(e) {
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
  })(wr)), wr;
}
var kr, si;
function ec() {
  if (si) return kr;
  si = 1;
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
  }, kr = e, kr;
}
var _r, li;
function tc() {
  if (li) return _r;
  li = 1;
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
  }, _r = e, _r;
}
var Sr = {}, ai;
function nc() {
  return ai || (ai = 1, (function(e) {
    const t = Ot().getSymbolSize;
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
  })(Sr)), Sr;
}
var xr = {}, ui;
function rc() {
  if (ui) return xr;
  ui = 1;
  const e = Ot().getSymbolSize, t = 7;
  return xr.getPositions = function(n) {
    const i = e(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [i - t, 0],
      // bottom-left
      [0, i - t]
    ];
  }, xr;
}
var Cr = {}, ci;
function oc() {
  return ci || (ci = 1, (function(e) {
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
      for (let d = 0; d < a; d++) {
        s = l = 0, u = c = null;
        for (let p = 0; p < a; p++) {
          let g = i.get(d, p);
          g === u ? s++ : (s >= 5 && (o += t.N1 + (s - 5)), u = g, s = 1), g = i.get(p, d), g === c ? l++ : (l >= 5 && (o += t.N1 + (l - 5)), c = g, l = 1);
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
  })(Cr)), Cr;
}
var An = {}, fi;
function el() {
  if (fi) return An;
  fi = 1;
  const e = go(), t = [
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
  return An.getBlocksCount = function(i, a) {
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
  }, An.getTotalCodewordsCount = function(i, a) {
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
  }, An;
}
var Ar = {}, Jt = {}, di;
function ic() {
  if (di) return Jt;
  di = 1;
  const e = new Uint8Array(512), t = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let i = 0; i < 255; i++)
      e[i] = n, t[n] = i, n <<= 1, n & 256 && (n ^= 285);
    for (let i = 255; i < 512; i++)
      e[i] = e[i - 255];
  })(), Jt.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return t[n];
  }, Jt.exp = function(n) {
    return e[n];
  }, Jt.mul = function(n, i) {
    return n === 0 || i === 0 ? 0 : e[t[n] + t[i]];
  }, Jt;
}
var hi;
function sc() {
  return hi || (hi = 1, (function(e) {
    const t = ic();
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
  })(Ar)), Ar;
}
var Er, pi;
function lc() {
  if (pi) return Er;
  pi = 1;
  const e = sc();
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
  }, Er = t, Er;
}
var Pr = {}, Tr = {}, Mr = {}, gi;
function tl() {
  return gi || (gi = 1, Mr.isValid = function(t) {
    return !isNaN(t) && t >= 1 && t <= 40;
  }), Mr;
}
var Ge = {}, mi;
function nl() {
  if (mi) return Ge;
  mi = 1;
  const e = "[0-9]+", t = "[A-Z $%*+\\-./:]+";
  let r = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  r = r.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + r + `)(?:.|[\r
]))+`;
  Ge.KANJI = new RegExp(r, "g"), Ge.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), Ge.BYTE = new RegExp(n, "g"), Ge.NUMERIC = new RegExp(e, "g"), Ge.ALPHANUMERIC = new RegExp(t, "g");
  const i = new RegExp("^" + r + "$"), a = new RegExp("^" + e + "$"), o = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return Ge.testKanji = function(l) {
    return i.test(l);
  }, Ge.testNumeric = function(l) {
    return a.test(l);
  }, Ge.testAlphanumeric = function(l) {
    return o.test(l);
  }, Ge;
}
var bi;
function Ft() {
  return bi || (bi = 1, (function(e) {
    const t = tl(), r = nl();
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
  })(Tr)), Tr;
}
var yi;
function ac() {
  return yi || (yi = 1, (function(e) {
    const t = Ot(), r = el(), n = go(), i = Ft(), a = tl(), o = 7973, s = t.getBCHDigit(o);
    function l(p, g, b) {
      for (let w = 1; w <= 40; w++)
        if (g <= e.getCapacity(w, b, p))
          return w;
    }
    function u(p, g) {
      return i.getCharCountIndicator(p, g) + 4;
    }
    function c(p, g) {
      let b = 0;
      return p.forEach(function(w) {
        const $ = u(w.mode, g);
        b += $ + w.getBitsLength();
      }), b;
    }
    function d(p, g) {
      for (let b = 1; b <= 40; b++)
        if (c(p, b) <= e.getCapacity(b, g, i.MIXED))
          return b;
    }
    e.from = function(g, b) {
      return a.isValid(g) ? parseInt(g, 10) : b;
    }, e.getCapacity = function(g, b, w) {
      if (!a.isValid(g))
        throw new Error("Invalid QR Code version");
      typeof w > "u" && (w = i.BYTE);
      const $ = t.getSymbolTotalCodewords(g), x = r.getTotalCodewordsCount(g, b), S = ($ - x) * 8;
      if (w === i.MIXED) return S;
      const T = S - u(w, g);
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
    }, e.getBestVersionForData = function(g, b) {
      let w;
      const $ = n.from(b, n.M);
      if (Array.isArray(g)) {
        if (g.length > 1)
          return d(g, $);
        if (g.length === 0)
          return 1;
        w = g[0];
      } else
        w = g;
      return l(w.mode, w.getLength(), $);
    }, e.getEncodedBits = function(g) {
      if (!a.isValid(g) || g < 7)
        throw new Error("Invalid QR Code version");
      let b = g << 12;
      for (; t.getBCHDigit(b) - s >= 0; )
        b ^= o << t.getBCHDigit(b) - s;
      return g << 12 | b;
    };
  })(Pr)), Pr;
}
var Lr = {}, vi;
function uc() {
  if (vi) return Lr;
  vi = 1;
  const e = Ot(), t = 1335, r = 21522, n = e.getBCHDigit(t);
  return Lr.getEncodedBits = function(a, o) {
    const s = a.bit << 3 | o;
    let l = s << 10;
    for (; e.getBCHDigit(l) - n >= 0; )
      l ^= t << e.getBCHDigit(l) - n;
    return (s << 10 | l) ^ r;
  }, Lr;
}
var Ir = {}, Nr, wi;
function cc() {
  if (wi) return Nr;
  wi = 1;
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
  }, Nr = t, Nr;
}
var Rr, ki;
function fc() {
  if (ki) return Rr;
  ki = 1;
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
  }, Rr = r, Rr;
}
var Or, _i;
function dc() {
  if (_i) return Or;
  _i = 1;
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
  }, Or = t, Or;
}
var Fr, Si;
function hc() {
  if (Si) return Fr;
  Si = 1;
  const e = Ft(), t = Ot();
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
  }, Fr = r, Fr;
}
var Dr = { exports: {} }, xi;
function pc() {
  return xi || (xi = 1, (function(e) {
    var t = {
      single_source_shortest_paths: function(r, n, i) {
        var a = {}, o = {};
        o[n] = 0;
        var s = t.PriorityQueue.make();
        s.push(n, 0);
        for (var l, u, c, d, p, g, b, w, $; !s.empty(); ) {
          l = s.pop(), u = l.value, d = l.cost, p = r[u] || {};
          for (c in p)
            p.hasOwnProperty(c) && (g = p[c], b = d + g, w = o[c], $ = typeof o[c] > "u", ($ || w > b) && (o[c] = b, s.push(c, b), a[c] = u));
        }
        if (typeof i < "u" && typeof o[i] > "u") {
          var x = ["Could not find a path from ", n, " to ", i, "."].join("");
          throw new Error(x);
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
  })(Dr)), Dr.exports;
}
var Ci;
function gc() {
  return Ci || (Ci = 1, (function(e) {
    const t = Ft(), r = cc(), n = fc(), i = dc(), a = hc(), o = nl(), s = Ot(), l = pc();
    function u(x) {
      return unescape(encodeURIComponent(x)).length;
    }
    function c(x, S, T) {
      const k = [];
      let z;
      for (; (z = x.exec(T)) !== null; )
        k.push({
          data: z[0],
          index: z.index,
          mode: S,
          length: z[0].length
        });
      return k;
    }
    function d(x) {
      const S = c(o.NUMERIC, t.NUMERIC, x), T = c(o.ALPHANUMERIC, t.ALPHANUMERIC, x);
      let k, z;
      return s.isKanjiModeEnabled() ? (k = c(o.BYTE, t.BYTE, x), z = c(o.KANJI, t.KANJI, x)) : (k = c(o.BYTE_KANJI, t.BYTE, x), z = []), S.concat(T, k, z).sort(function(m, y) {
        return m.index - y.index;
      }).map(function(m) {
        return {
          data: m.data,
          mode: m.mode,
          length: m.length
        };
      });
    }
    function p(x, S) {
      switch (S) {
        case t.NUMERIC:
          return r.getBitsLength(x);
        case t.ALPHANUMERIC:
          return n.getBitsLength(x);
        case t.KANJI:
          return a.getBitsLength(x);
        case t.BYTE:
          return i.getBitsLength(x);
      }
    }
    function g(x) {
      return x.reduce(function(S, T) {
        const k = S.length - 1 >= 0 ? S[S.length - 1] : null;
        return k && k.mode === T.mode ? (S[S.length - 1].data += T.data, S) : (S.push(T), S);
      }, []);
    }
    function b(x) {
      const S = [];
      for (let T = 0; T < x.length; T++) {
        const k = x[T];
        switch (k.mode) {
          case t.NUMERIC:
            S.push([
              k,
              { data: k.data, mode: t.ALPHANUMERIC, length: k.length },
              { data: k.data, mode: t.BYTE, length: k.length }
            ]);
            break;
          case t.ALPHANUMERIC:
            S.push([
              k,
              { data: k.data, mode: t.BYTE, length: k.length }
            ]);
            break;
          case t.KANJI:
            S.push([
              k,
              { data: k.data, mode: t.BYTE, length: u(k.data) }
            ]);
            break;
          case t.BYTE:
            S.push([
              { data: k.data, mode: t.BYTE, length: u(k.data) }
            ]);
        }
      }
      return S;
    }
    function w(x, S) {
      const T = {}, k = { start: {} };
      let z = ["start"];
      for (let C = 0; C < x.length; C++) {
        const m = x[C], y = [];
        for (let L = 0; L < m.length; L++) {
          const q = m[L], D = "" + C + L;
          y.push(D), T[D] = { node: q, lastCount: 0 }, k[D] = {};
          for (let H = 0; H < z.length; H++) {
            const j = z[H];
            T[j] && T[j].node.mode === q.mode ? (k[j][D] = p(T[j].lastCount + q.length, q.mode) - p(T[j].lastCount, q.mode), T[j].lastCount += q.length) : (T[j] && (T[j].lastCount = q.length), k[j][D] = p(q.length, q.mode) + 4 + t.getCharCountIndicator(q.mode, S));
          }
        }
        z = y;
      }
      for (let C = 0; C < z.length; C++)
        k[z[C]].end = 0;
      return { map: k, table: T };
    }
    function $(x, S) {
      let T;
      const k = t.getBestModeForData(x);
      if (T = t.from(S, k), T !== t.BYTE && T.bit < k.bit)
        throw new Error('"' + x + '" cannot be encoded with mode ' + t.toString(T) + `.
 Suggested mode is: ` + t.toString(k));
      switch (T === t.KANJI && !s.isKanjiModeEnabled() && (T = t.BYTE), T) {
        case t.NUMERIC:
          return new r(x);
        case t.ALPHANUMERIC:
          return new n(x);
        case t.KANJI:
          return new a(x);
        case t.BYTE:
          return new i(x);
      }
    }
    e.fromArray = function(S) {
      return S.reduce(function(T, k) {
        return typeof k == "string" ? T.push($(k, null)) : k.data && T.push($(k.data, k.mode)), T;
      }, []);
    }, e.fromString = function(S, T) {
      const k = d(S, s.isKanjiModeEnabled()), z = b(k), C = w(z, T), m = l.find_path(C.map, "start", "end"), y = [];
      for (let L = 1; L < m.length - 1; L++)
        y.push(C.table[m[L]].node);
      return e.fromArray(g(y));
    }, e.rawSplit = function(S) {
      return e.fromArray(
        d(S, s.isKanjiModeEnabled())
      );
    };
  })(Ir)), Ir;
}
var Ai;
function mc() {
  if (Ai) return vr;
  Ai = 1;
  const e = Ot(), t = go(), r = ec(), n = tc(), i = nc(), a = rc(), o = oc(), s = el(), l = lc(), u = ac(), c = uc(), d = Ft(), p = gc();
  function g(C, m) {
    const y = C.size, L = a.getPositions(m);
    for (let q = 0; q < L.length; q++) {
      const D = L[q][0], H = L[q][1];
      for (let j = -1; j <= 7; j++)
        if (!(D + j <= -1 || y <= D + j))
          for (let U = -1; U <= 7; U++)
            H + U <= -1 || y <= H + U || (j >= 0 && j <= 6 && (U === 0 || U === 6) || U >= 0 && U <= 6 && (j === 0 || j === 6) || j >= 2 && j <= 4 && U >= 2 && U <= 4 ? C.set(D + j, H + U, !0, !0) : C.set(D + j, H + U, !1, !0));
    }
  }
  function b(C) {
    const m = C.size;
    for (let y = 8; y < m - 8; y++) {
      const L = y % 2 === 0;
      C.set(y, 6, L, !0), C.set(6, y, L, !0);
    }
  }
  function w(C, m) {
    const y = i.getPositions(m);
    for (let L = 0; L < y.length; L++) {
      const q = y[L][0], D = y[L][1];
      for (let H = -2; H <= 2; H++)
        for (let j = -2; j <= 2; j++)
          H === -2 || H === 2 || j === -2 || j === 2 || H === 0 && j === 0 ? C.set(q + H, D + j, !0, !0) : C.set(q + H, D + j, !1, !0);
    }
  }
  function $(C, m) {
    const y = C.size, L = u.getEncodedBits(m);
    let q, D, H;
    for (let j = 0; j < 18; j++)
      q = Math.floor(j / 3), D = j % 3 + y - 8 - 3, H = (L >> j & 1) === 1, C.set(q, D, H, !0), C.set(D, q, H, !0);
  }
  function x(C, m, y) {
    const L = C.size, q = c.getEncodedBits(m, y);
    let D, H;
    for (D = 0; D < 15; D++)
      H = (q >> D & 1) === 1, D < 6 ? C.set(D, 8, H, !0) : D < 8 ? C.set(D + 1, 8, H, !0) : C.set(L - 15 + D, 8, H, !0), D < 8 ? C.set(8, L - D - 1, H, !0) : D < 9 ? C.set(8, 15 - D - 1 + 1, H, !0) : C.set(8, 15 - D - 1, H, !0);
    C.set(L - 8, 8, 1, !0);
  }
  function S(C, m) {
    const y = C.size;
    let L = -1, q = y - 1, D = 7, H = 0;
    for (let j = y - 1; j > 0; j -= 2)
      for (j === 6 && j--; ; ) {
        for (let U = 0; U < 2; U++)
          if (!C.isReserved(q, j - U)) {
            let I = !1;
            H < m.length && (I = (m[H] >>> D & 1) === 1), C.set(q, j - U, I), D--, D === -1 && (H++, D = 7);
          }
        if (q += L, q < 0 || y <= q) {
          q -= L, L = -L;
          break;
        }
      }
  }
  function T(C, m, y) {
    const L = new r();
    y.forEach(function(U) {
      L.put(U.mode.bit, 4), L.put(U.getLength(), d.getCharCountIndicator(U.mode, C)), U.write(L);
    });
    const q = e.getSymbolTotalCodewords(C), D = s.getTotalCodewordsCount(C, m), H = (q - D) * 8;
    for (L.getLengthInBits() + 4 <= H && L.put(0, 4); L.getLengthInBits() % 8 !== 0; )
      L.putBit(0);
    const j = (H - L.getLengthInBits()) / 8;
    for (let U = 0; U < j; U++)
      L.put(U % 2 ? 17 : 236, 8);
    return k(L, C, m);
  }
  function k(C, m, y) {
    const L = e.getSymbolTotalCodewords(m), q = s.getTotalCodewordsCount(m, y), D = L - q, H = s.getBlocksCount(m, y), j = L % H, U = H - j, I = Math.floor(L / H), B = Math.floor(D / H), oe = B + 1, ne = I - B, st = new l(ne);
    let gt = 0;
    const Ne = new Array(H), Ae = new Array(H);
    let Dt = 0;
    const yn = new Uint8Array(C.buffer);
    for (let Oe = 0; Oe < H; Oe++) {
      const vn = Oe < U ? B : oe;
      Ne[Oe] = yn.slice(gt, gt + vn), Ae[Oe] = st.encode(Ne[Oe]), gt += vn, Dt = Math.max(Dt, vn);
    }
    const zt = new Uint8Array(L);
    let mt = 0, Ee, Re;
    for (Ee = 0; Ee < Dt; Ee++)
      for (Re = 0; Re < H; Re++)
        Ee < Ne[Re].length && (zt[mt++] = Ne[Re][Ee]);
    for (Ee = 0; Ee < ne; Ee++)
      for (Re = 0; Re < H; Re++)
        zt[mt++] = Ae[Re][Ee];
    return zt;
  }
  function z(C, m, y, L) {
    let q;
    if (Array.isArray(C))
      q = p.fromArray(C);
    else if (typeof C == "string") {
      let I = m;
      if (!I) {
        const B = p.rawSplit(C);
        I = u.getBestVersionForData(B, y);
      }
      q = p.fromString(C, I || 40);
    } else
      throw new Error("Invalid data");
    const D = u.getBestVersionForData(q, y);
    if (!D)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!m)
      m = D;
    else if (m < D)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + D + `.
`
      );
    const H = T(m, y, q), j = e.getSymbolSize(m), U = new n(j);
    return g(U, m), b(U), w(U, m), x(U, y, 0), m >= 7 && $(U, m), S(U, H), isNaN(L) && (L = o.getBestMask(
      U,
      x.bind(null, U, y)
    )), o.applyMask(L, U), x(U, y, L), {
      modules: U,
      version: m,
      errorCorrectionLevel: y,
      maskPattern: L,
      segments: q
    };
  }
  return vr.create = function(m, y) {
    if (typeof m > "u" || m === "")
      throw new Error("No input text");
    let L = t.M, q, D;
    return typeof y < "u" && (L = t.from(y.errorCorrectionLevel, t.M), q = u.from(y.version), D = o.from(y.maskPattern), y.toSJISFunc && e.setToSJISFunction(y.toSJISFunc)), z(m, q, L, D);
  }, vr;
}
var $r = {}, Br = {}, Ei;
function rl() {
  return Ei || (Ei = 1, (function(e) {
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
      const o = i.modules.size, s = i.modules.data, l = e.getScale(o, a), u = Math.floor((o + a.margin * 2) * l), c = a.margin * l, d = [a.color.light, a.color.dark];
      for (let p = 0; p < u; p++)
        for (let g = 0; g < u; g++) {
          let b = (p * u + g) * 4, w = a.color.light;
          if (p >= c && g >= c && p < u - c && g < u - c) {
            const $ = Math.floor((p - c) / l), x = Math.floor((g - c) / l);
            w = d[s[$ * o + x] ? 1 : 0];
          }
          n[b++] = w.r, n[b++] = w.g, n[b++] = w.b, n[b] = w.a;
        }
    };
  })(Br)), Br;
}
var Pi;
function bc() {
  return Pi || (Pi = 1, (function(e) {
    const t = rl();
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
      const c = t.getImageWidth(a.modules.size, l), d = u.getContext("2d"), p = d.createImageData(c, c);
      return t.qrToImageData(p.data, a, l), r(d, u, c), d.putImageData(p, 0, 0), u;
    }, e.renderToDataURL = function(a, o, s) {
      let l = s;
      typeof l > "u" && (!o || !o.getContext) && (l = o, o = void 0), l || (l = {});
      const u = e.render(a, o, l), c = l.type || "image/png", d = l.rendererOpts || {};
      return u.toDataURL(c, d.quality);
    };
  })($r)), $r;
}
var qr = {}, Ti;
function yc() {
  if (Ti) return qr;
  Ti = 1;
  const e = rl();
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
    for (let d = 0; d < i.length; d++) {
      const p = Math.floor(d % a), g = Math.floor(d / a);
      !p && !u && (u = !0), i[d] ? (c++, d > 0 && p > 0 && i[d - 1] || (s += u ? r("M", p + o, 0.5 + g + o) : r("m", l, 0), l = 0, u = !1), p + 1 < a && i[d + 1] || (s += r("h", c), c = 0)) : l++;
    }
    return s;
  }
  return qr.render = function(a, o, s) {
    const l = e.getOptions(o), u = a.modules.size, c = a.modules.data, d = u + l.margin * 2, p = l.color.light.a ? "<path " + t(l.color.light, "fill") + ' d="M0 0h' + d + "v" + d + 'H0z"/>' : "", g = "<path " + t(l.color.dark, "stroke") + ' d="' + n(c, u, l.margin) + '"/>', b = 'viewBox="0 0 ' + d + " " + d + '"', $ = '<svg xmlns="http://www.w3.org/2000/svg" ' + (l.width ? 'width="' + l.width + '" height="' + l.width + '" ' : "") + b + ' shape-rendering="crispEdges">' + p + g + `</svg>
`;
    return typeof s == "function" && s(null, $), $;
  }, qr;
}
var Mi;
function vc() {
  if (Mi) return Bt;
  Mi = 1;
  const e = Zu(), t = mc(), r = bc(), n = yc();
  function i(a, o, s, l, u) {
    const c = [].slice.call(arguments, 1), d = c.length, p = typeof c[d - 1] == "function";
    if (!p && !e())
      throw new Error("Callback required as last argument");
    if (p) {
      if (d < 2)
        throw new Error("Too few arguments provided");
      d === 2 ? (u = s, s = o, o = l = void 0) : d === 3 && (o.getContext && typeof u > "u" ? (u = l, l = void 0) : (u = l, l = s, s = o, o = void 0));
    } else {
      if (d < 1)
        throw new Error("Too few arguments provided");
      return d === 1 ? (s = o, o = l = void 0) : d === 2 && !o.getContext && (l = s, s = o, o = void 0), new Promise(function(g, b) {
        try {
          const w = t.create(s, l);
          g(a(w, o, l));
        } catch (w) {
          b(w);
        }
      });
    }
    try {
      const g = t.create(s, l);
      u(null, a(g, o, l));
    } catch (g) {
      u(g);
    }
  }
  return Bt.create = t.create, Bt.toCanvas = i.bind(null, r.render), Bt.toDataURL = i.bind(null, r.renderToDataURL), Bt.toString = i.bind(null, function(a, o, s) {
    return n.render(a, s);
  }), Bt;
}
var wc = vc();
const Li = /* @__PURE__ */ Zs(wc), mo = "product_qr:wo_label_layout:v1", kc = Object.freeze([
  { value: "G", label: "Angka 6 Lurus — Geometris" },
  { value: "DSEG14", label: "DSEG14 Classic" },
  { value: "D", label: "Monospace — ZPL D" },
  { value: "0", label: "Zebra Klasik — ZPL 0" }
]), pn = Object.freeze({
  // Default ZPL: 400 dots/column, 160 dots high at 203 DPI; QR ^BQN,2,4.
  // Only top-left (adonan) and top-right (sequence) numbers use open-top geometric digits (^GFA)
  // with a straight stem on 6 (no downward hook) so 6 and 8 never look alike.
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
}), Ut = [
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
function xt(e = {}) {
  e = e && typeof e == "object" ? e : {};
  const t = { ...pn };
  for (const r of Ut) {
    const n = Number(e[r.key]);
    e[r.key] !== "" && e[r.key] != null && Number.isFinite(n) && (t[r.key] = Math.min(r.max, Math.max(r.min, n)));
  }
  t.columns = Math.round(t.columns), t.nameLines = Math.round(t.nameLines), t.qzTimeout = Math.round(t.qzTimeout), t.dpi = [203, 300, 600].includes(Number(e.dpi)) ? Number(e.dpi) : 203, t.align = ["left", "center", "right"].includes(e.align) ? e.align : "left", t.font = ["G", "DSEG14", "D", "0"].includes(e.font) ? e.font : pn.font;
  for (const r of ["showSku", "showMfg", "showExp", "showSequence", "showPrefix", "bold"])
    e[r] != null && (t[r] = e[r] === !0 || e[r] === 1);
  return t.printer = String(e.printer || "").slice(0, 200), t.footer = String(e.footer || "").slice(0, 100), t;
}
function rr(e = globalThis.localStorage) {
  try {
    const t = e?.getItem(mo);
    if (!t) return null;
    const r = JSON.parse(t);
    return r && typeof r == "object" && !Array.isArray(r) ? xt(r) : null;
  } catch {
    return null;
  }
}
function _c(e, t = globalThis.localStorage) {
  const r = xt(e);
  if (!t) throw new Error("Penyimpanan browser tidak tersedia.");
  return t.setItem(mo, JSON.stringify(r)), r;
}
function Sc(e = globalThis.localStorage) {
  if (!e) throw new Error("Penyimpanan browser tidak tersedia.");
  e.removeItem(mo);
}
const Ii = (e) => String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]), xc = (e) => String(e ?? "").replace(/[_^~\\]/g, (t) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[t]), Ni = (e) => e ? String(e).slice(0, 10).split("-").reverse().map((t, r) => r === 2 ? t.slice(-2) : t).join("-") : "-", Le = (e, t) => Math.round(e * t.dpi / 25.4), Cc = Object.freeze({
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
function ol(e) {
  const t = e.dpi / 203, r = (o) => Math.round(o * t), n = Le(e.margin, e), i = Math.round(e.fontSize * e.dpi / 72), a = Math.round(e.productFontSize * e.dpi / 72);
  return {
    unit: r,
    shift: n,
    size: i,
    productSize: a,
    column: Le(e.width, e),
    gap: Le(e.gap, e),
    height: Le(e.height, e),
    qrX: Math.max(0, r(68) + n + Le(e.leftX, e)),
    qrY: Math.max(0, r(32) + n + Le(e.leftY, e)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * e.qrSize / pn.qrSize * t))),
    textX: Math.max(0, r(192) + n + Le(e.rightX, e)),
    textY: Math.max(0, r(32) + n + Le(e.rightY, e)),
    sequenceX: Math.max(0, r(355) + n + Le(e.rightX, e)),
    sequenceY: Math.max(0, r(28) + n + Le(e.rightY, e)),
    fontRatio: i / 21,
    productRatio: a / 26
  };
}
function il(e, t) {
  return e.cornerFontSize > 0 ? Math.max(8, Math.round(e.cornerFontSize * e.dpi / 72)) : Math.round(18 * t.fontRatio);
}
function sl(e, t, r, n) {
  const i = [], a = Math.round(18 * n.fontRatio), o = il(r, n), s = n.unit(40), l = r.cornerFontSize > 0 ? Math.max(s, Math.round(o * 2.6)) : s, u = Math.max(0, n.sequenceX + s - l);
  r.showSequence && i.push({ x: u, y: n.sequenceY, size: o, width: l, text: String(t), sequence: !0, lines: 1 });
  let c = n.textY;
  const d = (p, g, b = 1, w = {}) => i.push({ x: n.textX, y: c, size: g, text: p, lines: b, ...w });
  if (e.item_name_prefix) {
    const p = r.prefixFontSize > 0 ? Math.round(r.prefixFontSize * r.dpi / 72) : a;
    r.showPrefix && d(e.item_name_prefix, p), c += Math.round(20 * p / 18 * r.lineHeight), d(e.item_name_main || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((28 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  } else
    d(e.item_name_main || e.item_name || "", n.productSize, r.nameLines, { isProduct: !0 }), c += Math.round((30 * n.productRatio + n.productSize * (r.nameLines - 1)) * r.lineHeight);
  for (const [p, g] of [[r.showSku, `SKU : ${e.sku}`], [r.showMfg, `MFG : ${Ni(e.manufacturing_date)}`], [r.showExp, `EXP : ${Ni(e.expiry_date)}`]])
    p && d(g, n.size), c += Math.round(24 * n.fontRatio * r.lineHeight);
  return r.footer && d(r.footer, n.size), i;
}
function ll(e, t, r) {
  if (e == null || e === "") return null;
  const n = Math.round(18 * r.fontRatio), i = il(t, r), a = Math.round(n * 2), o = Math.max(1, Math.round(n / 9)), s = Math.round((a - n) / 2), l = Math.min(i, Math.max(8, a - o * 2 - r.unit(2))), u = Math.round((a - l) / 2), c = Math.max(0, r.unit(8) + r.shift + Le(t.leftX, t));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: c,
    boxX: c + r.unit(5),
    y: Math.max(0, r.unit(28) - s + r.shift + Le(t.leftY, t)),
    w: a,
    h: a,
    border: o,
    size: l,
    pad: u,
    text: String(e)
  };
}
const En = (e) => {
  const t = String(e ?? ""), r = xc(t);
  return `${r === t ? "" : "^FH_"}^FD${r}^FS
`;
};
function al(e, t) {
  const r = Math.max(1, t.column - t.textX - t.shift);
  return e.textWidth > 0 ? Math.max(1, Math.min(r, Le(e.textWidth, e))) : r;
}
const Ac = Object.freeze({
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
}), Ec = Object.freeze({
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
function Ri(e, t, r, n, i = !0, a = 1) {
  const o = String(e ?? "");
  if (!/^[0-9]+$/.test(o)) return null;
  const s = n === "DSEG14" ? Ec : Ac, l = s[0][0].length, u = s[0].length, c = Math.max(12, Math.round(t)), d = i ? Math.max(1, a) : 0, p = o.length > 1 ? Math.max(1, Math.round(2 * c / u)) : 0, g = Math.max(6, Math.round(l * c / u)), b = r > 0 ? Math.max(6, r - d) : 0, w = b > 0 ? Math.min(g, Math.max(5, Math.floor((b - p * (o.length - 1)) / o.length))) : g, $ = w * o.length + p * (o.length - 1), x = $ + d, S = Math.ceil(x / 8), T = S * c, k = w + p, z = (m, y) => {
    if (m < 0 || m >= $) return !1;
    const L = Math.floor(m / k), q = m - L * k;
    if (L >= o.length || q >= w) return !1;
    const D = Math.min(l - 1, Math.floor(q * l / w));
    return s[o[L]][y][D] === "#";
  };
  let C = "";
  for (let m = 0; m < c; m++) {
    const y = Math.min(u - 1, Math.floor(m * u / c));
    for (let L = 0; L < S; L++) {
      let q = 0;
      for (let D = 0; D < 8; D++) {
        const H = L * 8 + D;
        H >= x || (z(H, y) || d > 0 && z(H - d, y)) && (q |= 1 << 7 - D);
      }
      C += q.toString(16).padStart(2, "0").toUpperCase();
    }
  }
  return { width: x, height: c, gfa: `^GFA,${T},${T},${S},${C}^FS
` };
}
function Oi(e, t, r, n) {
  if (n === "0") return { cmd: `^A0N,${e},${e}`, height: e };
  const i = String(t ?? "").length;
  if (e >= 34) {
    const a = Math.max(2, Math.round(e / 18));
    if (i * 12 * a <= r) return { cmd: `^ADN,${18 * a},${10 * a}`, height: 18 * a };
  }
  return e >= 26 && i * 16 <= r ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function Pc(e) {
  return e === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : e === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function ul(e, t) {
  const r = xt(t), n = ol(r), i = [], a = r.font === "G" || r.font === "DSEG14", o = (l, u, c, d, p) => {
    const g = (b) => `^FO${b},${u}^A0N,${c},${c}${d}${En(p)}`;
    return g(l) + (r.bold ? g(l + n.unit(1)) : "");
  }, s = (l, u) => {
    const c = l.sequence ? l.width || n.unit(40) : al(r, n), d = r.textWidth > 0 || l.lines > 1 || r.align !== "left", p = l.sequence ? `^FB${c},1,0,R` : d ? `^FB${c},${l.lines},0,${{ left: "L", center: "C", right: "R" }[r.align]}` : "";
    if (l.sequence && a) {
      const g = Ri(l.text, l.size, c, r.font, r.bold, n.unit(1));
      if (g)
        return `^FO${Math.max(u, u + l.x + c - g.width)},${l.y}${g.gfa}`;
    }
    if (r.font !== "0" && l.sequence) {
      const g = Oi(l.size, l.text, c, r.font), b = (w) => `^FO${w},${l.y}${g.cmd}${p}${En(l.text)}`;
      return b(u + l.x) + (r.bold ? b(u + l.x + n.unit(1)) : "");
    }
    return o(u + l.x, l.y, l.size, p, l.text);
  };
  for (let l = 0; l < e.labels.length; l += r.columns) {
    let u = `^XA
^PW${n.column * r.columns + n.gap * (r.columns - 1)}
^LL${n.height}
`;
    for (let c = 0; c < r.columns && l + c < e.labels.length; c++) {
      const d = e.labels[l + c], p = c * (n.column + n.gap), g = sl(e, d.label_number ?? l + c + 1, r, n);
      g[0]?.sequence && (u += s(g.shift(), p));
      const b = ll(d.adonan_ke ?? e.adonan_ke, r, n);
      if (b) {
        const w = `^FO${p + b.boxX},${b.y}^GB${b.w},${b.h},${b.border}^FS
`, $ = Math.max(8, b.w - b.border * 2 - n.unit(4)), x = a ? Ri(b.text, b.size, $, r.font, r.bold, n.unit(1)) : null;
        if (x) {
          const S = p + b.boxX + Math.round((b.w - x.width) / 2), T = b.y + Math.round((b.h - x.height) / 2);
          u += w + `^FO${S},${T}${x.gfa}`;
        } else {
          const S = p + b.x, T = Oi(b.size, b.text, b.w, r.font), k = (z) => `^FO${z},${b.y + b.pad}${T.cmd}^FB${b.w},1,0,C${En(b.text)}`;
          u += w + k(S) + (r.bold ? k(S + n.unit(1)) : "");
        }
      }
      u += `^FO${p + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${En(`QA,${d.qr_value}`)}`;
      for (const w of g) u += s(w, p);
    }
    i.push(u + `^XZ
`);
  }
  return i;
}
async function Tc(e, t) {
  const r = xt(t), n = ol(r), i = (u) => u * 25.4 / r.dpi, a = Pc(r.font), o = r.font === "0" ? "" : `.num,.adonan{font-family:${a};font-variant-numeric:tabular-nums slashed-zero;font-weight:${r.bold ? 700 : 400}}`, s = [];
  for (let u = 0; u < e.labels.length; u += r.columns) {
    const c = await Promise.all(e.labels.slice(u, u + r.columns).map(async (d, p) => {
      const g = { errorCorrectionLevel: "Q", margin: 0 }, b = await Li.toString(d.qr_value, { ...g, type: "svg" }), w = Li.create(d.qr_value, g).modules.size * n.qrScale, $ = sl(e, d.label_number ?? u + p + 1, r, n).map((k) => {
        const z = k.sequence ? k.width || n.unit(40) : al(r, n), C = k.lines > 1, m = C || !k.sequence && r.textWidth > 0, y = k.sequence && r.font !== "0" ? "label-text num" : "label-text", L = r.bold ? 700 : 400;
        return `<div class="${y}" style="left:${i(k.x)}mm;top:${i(k.y)}mm;font-size:${i(k.size)}mm;width:${i(z)}mm;text-align:${k.sequence ? "right" : r.align};font-weight:${L};white-space:${C ? "normal" : "nowrap"};${m ? `overflow-wrap:anywhere;max-height:${i(k.size * k.lines)}mm;overflow:hidden;` : ""}">${Ii(k.text)}</div>`;
      }).join(""), x = ll(d.adonan_ke ?? e.adonan_ke, r, n), S = (k) => `left:${i(k)}mm;top:${i(x.y)}mm;width:${i(x.w)}mm;height:${i(x.h)}mm`;
      return `<article>${x ? `<div class="adonan" style="${S(x.boxX)};border:${i(x.border)}mm solid #000"></div><div class="adonan" style="${S(r.font === "G" || r.font === "DSEG14" ? x.boxX : x.x)};font-size:${i(x.size)}mm;font-weight:${r.bold ? 700 : 400}">${Ii(x.text)}</div>` : ""}<div class="qr" style="left:${i(n.qrX)}mm;top:${i(n.qrY)}mm;width:${i(w)}mm;height:${i(w)}mm">${b}</div>${$}</article>`;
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
let Fi;
const Di = {
  async print(e, t) {
    const r = await Tc(e, t);
    Fi?.remove();
    const n = document.createElement("iframe");
    Fi = n, n.title = "Cetak label Work Order", n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0";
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
async function Mc(e) {
  const t = xt(e || rr());
  await bo(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const [r, n] = await Promise.allSettled([Te.printers.find(), Te.printers.getDefault()]);
  if (r.status === "rejected") throw r.reason;
  return {
    printers: Array.isArray(r.value) ? r.value : r.value ? [r.value] : [],
    defaultPrinter: n.status === "fulfilled" && n.value || ""
  };
}
async function Lc(e) {
  const t = xt(e), r = ul(Cc, t);
  await bo(null, { layoutTest: !0, timeoutSeconds: t.qzTimeout });
  const n = t.printer || await Te.printers.getDefault();
  return await Te.print(Te.configs.create(n, { encoding: "UTF-8" }), r), n;
}
function cl(e, t) {
  try {
    const n = JSON.parse(e?._server_messages || "[]").map((i) => JSON.parse(i).message).filter(Boolean).join(" ");
    if (n) return n;
  } catch {
  }
  return t;
}
async function Ic(e) {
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
  if (!t.ok) throw new Error(cl(r, "Gagal memuat nomor urut label yang sudah terbit"));
  return r.message || [];
}
function Nc(e, { layoutTest: t = !1 } = {}) {
  Te.security.setCertificatePromise(async () => {
    const r = t ? "/api/method/product_qr.wo_labels.qz_signing.layout_certificate" : `/api/method/product_qr.wo_labels.qz_signing.certificate?work_order=${encodeURIComponent(e)}`, n = await fetch(r, {
      cache: "no-store"
    });
    if (!n.ok) throw new Error("Sertifikat QZ Tray belum tersedia atau akses ditolak");
    return (await n.json()).message;
  }, { rejectOnFailure: !0 }), Te.security.setSignatureAlgorithm("SHA512"), Te.security.setSignaturePromise(async (r) => {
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
async function bo(e, { layoutTest: t = !1, timeoutSeconds: r = rr()?.qzTimeout } = {}) {
  const n = xt({ qzTimeout: r }).qzTimeout;
  if (Nc(e, { layoutTest: t }), !Te.websocket.isActive()) {
    let i;
    try {
      await Promise.race([
        Te.websocket.connect({ retries: 0 }),
        new Promise((a, o) => {
          i = setTimeout(() => {
            try {
              Promise.resolve(Te.websocket.disconnect()).catch(() => {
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
async function Rc(e, t = 0) {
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
    throw new Error(cl(a, "Gagal mengambil data label"));
  const { message: o } = a;
  if (!o)
    throw new Error("Data label kosong");
  const s = o.labels?.length || 0;
  if (!s || s !== o.label_count) throw new Error("Jumlah label tidak sesuai");
  const l = rr();
  if (r.output === "browser")
    try {
      return await Di.print(o, l), { browserPrint: !0 };
    } catch (u) {
      throw new Error(`Cetak browser gagal: ${u.message || u}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  try {
    await bo(e, { timeoutSeconds: l?.qzTimeout });
    const u = l?.printer || await Te.printers.getDefault(), c = Te.configs.create(u, {
      encoding: "UTF-8"
    });
    return await Te.print(c, ul(o, l)), !0;
  } catch (u) {
    console.error("QZ Tray Error:", u);
    try {
      return await Di.print(o, l), { browserFallback: !0 };
    } catch (c) {
      throw new Error(`Cetak gagal: ${u.message || u}. Cetak browser juga gagal: ${c.message || c}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  }
}
const Oc = {
  key: 0,
  class: "label-print-note",
  role: "status"
}, Fc = { id: "label-print-title" }, Dc = ["disabled"], $c = {
  key: 0,
  class: "label-count-field"
}, Bc = ["max"], qc = {
  key: 1,
  class: "label-count-field"
}, Uc = {
  key: 0,
  class: "label-print-note"
}, Hc = {
  key: 2,
  class: "label-count-field"
}, jc = { class: "label-print-note" }, zc = { key: 0 }, Vc = {
  key: 0,
  class: "label-print-note"
}, Kc = {
  key: 1,
  class: "label-print-note warning"
}, Wc = {
  key: 2,
  class: "label-print-note"
}, Gc = ["value"], Jc = {
  key: 1,
  class: "label-range"
}, Qc = ["value"], Yc = ["value"], Xc = {
  key: 4,
  class: "label-print-note"
}, Zc = { key: 3 }, ef = { key: 4 }, tf = { key: 5 }, nf = {
  key: 6,
  class: "label-print-note warning"
}, rf = { class: "dlg-actions" }, of = ["disabled"], sf = ["disabled"], lf = { id: "wo-label-error-title" }, af = { class: "error-dialog-message" }, uf = {
  key: 0,
  class: "error-dialog-details"
}, cf = { class: "dlg-actions" }, ff = {
  __name: "WorkOrderLabelDialogs",
  setup(e) {
    const t = /* @__PURE__ */ ce(null), r = /* @__PURE__ */ ce(null), n = /* @__PURE__ */ ce(null), i = /* @__PURE__ */ ce(null), a = /* @__PURE__ */ ce(""), o = /* @__PURE__ */ ce(!1), s = /* @__PURE__ */ ce("automatic"), l = /* @__PURE__ */ ce(1), u = /* @__PURE__ */ ce(0), c = /* @__PURE__ */ ce([]), d = /* @__PURE__ */ ce(""), p = /* @__PURE__ */ ce("single"), g = /* @__PURE__ */ ce(""), b = /* @__PURE__ */ ce(""), w = /* @__PURE__ */ ce(null), $ = /* @__PURE__ */ ce(!1), x = /* @__PURE__ */ ce("");
    let S = 0;
    const T = Ze(() => u.value !== "" && Number.isInteger(Number(u.value)) && Number(u.value) >= 0), k = Ze(() => l.value !== "" && Number.isInteger(Number(l.value)) && Number(l.value) >= 1 && Number(l.value) <= 1e4), z = Ze(() => Math.max(0, ...c.value.map((U) => Number(U.label_number) || 0))), C = Ze(() => p.value === "range" ? ti(c.value, g.value, b.value) : ti(c.value, d.value, d.value)), m = Ze(() => s.value === "automatic" ? be.labelCount + Number(u.value || 0) : s.value === "append" ? Number(l.value || 0) : C.value.length), y = Ze(() => s.value === "automatic" ? T.value && m.value >= 1 && m.value <= 1e4 : s.value === "append" ? c.value.length > 0 && k.value : m.value >= 1 && m.value <= 1e4);
    function L() {
      d.value = "", p.value = "single", g.value = "", b.value = "";
    }
    async function q(U = be.workOrder) {
      if (!U) return;
      a.value = "";
      const I = ++S;
      $.value = !0, x.value = "";
      try {
        const B = await Ic(U);
        I === S && U === be.workOrder && (c.value = B?.labels || [], w.value = B?.adonan_ke ?? null);
      } catch (B) {
        I === S && (c.value = [], w.value = null, x.value = B.message || "Gagal memuat nomor urut label.");
      } finally {
        I === S && ($.value = !1);
      }
    }
    tn(() => be.workOrder, (U) => {
      U && (s.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, q(U), Nn(() => {
        t.value?.open || t.value?.showModal();
      }));
    }), tn(i, (U) => {
      U && Nn(() => {
        r.value?.open || r.value?.showModal(), n.value?.focus();
      });
    });
    function D() {
      o.value || (t.value?.open && t.value.close(), S++, s.value = "automatic", l.value = 1, u.value = 0, c.value = [], L(), w.value = null, $.value = !1, x.value = "", be.workOrder = "", be.labelCount = 0, be.afterSave = "");
    }
    async function H(U = "printer") {
      const I = be.workOrder;
      if (!(!I || !y.value || o.value)) {
        o.value = !0;
        try {
          const B = s.value === "automatic" ? { extra: Number(u.value) } : s.value === "append" ? { appendCount: Number(l.value) } : { labelNumbers: C.value };
          U === "browser" && (B.output = "browser");
          const oe = await Rc(I, B);
          oe?.browserFallback ? a.value = "Cetak QZ gagal. Dialog cetak browser dibuka; pilih printer atau Save as PDF. Periksa label yang mungkin sudah tercetak agar tidak rangkap." : oe?.browserPrint && (a.value = "Dialog cetak browser dibuka. Pilih printer atau Save as PDF; membatalkan dialog tidak menghapus label yang sudah terbit."), o.value = !1, D();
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
    function j() {
      r.value?.open && r.value.close(), i.value = null;
    }
    return (U, I) => (J(), Q(fe, null, [
      a.value ? (J(), Q("p", Oc, X(a.value), 1)) : Je("", !0),
      _("dialog", {
        ref_key: "labelPrintDialog",
        ref: t,
        class: "dialog",
        "aria-labelledby": "label-print-title",
        onCancel: Cn(D, ["prevent"]),
        onClick: Cn(D, ["self"])
      }, [
        _("h3", Fc, X(le(be).afterSave ? `${le(be).afterSave} tersimpan` : "Cetak label?"), 1),
        _("p", null, [
          I[8] || (I[8] = ye("Cetak label untuk Work Order ", -1)),
          _("strong", null, X(le(be).workOrder), 1),
          I[9] || (I[9] = ye("?", -1))
        ]),
        _("p", null, [
          I[10] || (I[10] = ye("Usulan otomatis dari Good Qty dan UOM: ", -1)),
          _("strong", null, X(le(be).labelCount) + " label", 1)
        ]),
        I[30] || (I[30] = _("label", { for: "label-count-mode" }, "Cara menentukan jumlah", -1)),
        me(_("select", {
          id: "label-count-mode",
          "onUpdate:modelValue": I[0] || (I[0] = (B) => s.value = B),
          class: "input label-dialog-select",
          style: { display: "block", width: "100%", "margin-top": "6px" }
        }, [
          I[11] || (I[11] = _("option", { value: "automatic" }, "Otomatis dari Good Qty", -1)),
          _("option", {
            value: "append",
            disabled: $.value || !c.value.length
          }, "Tambah setelah cetak awal", 8, Dc),
          I[12] || (I[12] = _("option", { value: "specific" }, "Pilih nomor urut label untuk cetak ulang", -1))
        ], 512), [
          [ht, s.value]
        ]),
        s.value === "automatic" ? (J(), Q("div", $c, [
          I[13] || (I[13] = _("label", { for: "extra-label-count" }, "Label tambahan", -1)),
          me(_("input", {
            id: "extra-label-count",
            "onUpdate:modelValue": I[1] || (I[1] = (B) => u.value = B),
            type: "number",
            min: "0",
            max: Math.max(0, 1e4 - le(be).labelCount),
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 8, Bc), [
            [
              vt,
              u.value,
              void 0,
              { number: !0 }
            ]
          ]),
          I[14] || (I[14] = _("p", { class: "label-print-note" }, "Jumlah awal mengikuti Good Qty.", -1))
        ])) : Je("", !0),
        s.value === "append" ? (J(), Q("div", qc, [
          I[15] || (I[15] = _("label", { for: "append-label-count" }, "Jumlah label lanjutan", -1)),
          me(_("input", {
            id: "append-label-count",
            "onUpdate:modelValue": I[2] || (I[2] = (B) => l.value = B),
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
          k.value ? (J(), Q("p", Uc, "Nomor baru: #" + X(z.value + 1) + "–#" + X(z.value + Number(l.value)) + " · setelah label awal yang sudah terbit.", 1)) : Je("", !0)
        ])) : Je("", !0),
        s.value === "specific" ? (J(), Q("div", Hc, [
          I[26] || (I[26] = _("label", { for: "label-number-select" }, "Nomor urut label yang dicetak ulang", -1)),
          _("p", jc, [
            I[16] || (I[16] = ye("Nomor urut terikat ke Work Order ini", -1)),
            w.value !== null ? (J(), Q("span", zc, " · Adonan ke " + X(w.value), 1)) : Je("", !0),
            I[17] || (I[17] = ye(".", -1))
          ]),
          $.value ? (J(), Q("p", Vc, "Memuat nomor urut label…")) : x.value ? (J(), Q("p", Kc, X(x.value), 1)) : c.value.length ? (J(), Q(fe, { key: 3 }, [
            me(_("select", {
              id: "reprint-mode-select",
              "onUpdate:modelValue": I[3] || (I[3] = (B) => p.value = B),
              "aria-label": "Jenis cetak ulang",
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [...I[18] || (I[18] = [
              _("option", { value: "single" }, "Satu nomor", -1),
              _("option", { value: "range" }, "Rentang nomor", -1)
            ])], 512), [
              [ht, p.value]
            ]),
            p.value === "single" ? me((J(), Q("select", {
              key: 0,
              id: "label-number-select",
              "onUpdate:modelValue": I[4] || (I[4] = (B) => d.value = B),
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [
              I[19] || (I[19] = _("option", { value: "" }, "Pilih nomor label", -1)),
              (J(!0), Q(fe, null, dt(c.value, (B) => (J(), Q("option", {
                key: B.label_number,
                value: B.label_number
              }, " Label #" + X(B.label_number) + " · Adonan ke " + X(B.adonan_ke ?? "—"), 9, Gc))), 128))
            ], 512)), [
              [
                ht,
                d.value,
                void 0,
                { number: !0 }
              ]
            ]) : (J(), Q("div", Jc, [
              _("label", null, [
                I[21] || (I[21] = ye("Dari ", -1)),
                me(_("select", {
                  id: "label-range-from",
                  "onUpdate:modelValue": I[5] || (I[5] = (B) => g.value = B),
                  class: "input label-dialog-select"
                }, [
                  I[20] || (I[20] = _("option", { value: "" }, "#", -1)),
                  (J(!0), Q(fe, null, dt(c.value, (B) => (J(), Q("option", {
                    key: B.label_number,
                    value: B.label_number
                  }, "#" + X(B.label_number), 9, Qc))), 128))
                ], 512), [
                  [
                    ht,
                    g.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              _("label", null, [
                I[23] || (I[23] = ye("Sampai ", -1)),
                me(_("select", {
                  id: "label-range-to",
                  "onUpdate:modelValue": I[6] || (I[6] = (B) => b.value = B),
                  class: "input label-dialog-select"
                }, [
                  I[22] || (I[22] = _("option", { value: "" }, "#", -1)),
                  (J(!0), Q(fe, null, dt(c.value, (B) => (J(), Q("option", {
                    key: B.label_number,
                    value: B.label_number
                  }, "#" + X(B.label_number), 9, Yc))), 128))
                ], 512), [
                  [
                    ht,
                    b.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])
            ]))
          ], 64)) : (J(), Q("p", Wc, "Belum ada label terbit untuk Work Order ini. Cetak otomatis dari Good Qty dahulu.")),
          C.value.length ? (J(), Q("p", Xc, [
            I[24] || (I[24] = ye("Dipilih: ", -1)),
            _("strong", null, X(C.value.length === 1 ? `Label #${C.value[0]}` : `Label #${C.value[0]}–#${C.value.at(-1)} (${C.value.length} label)`), 1),
            I[25] || (I[25] = ye(". QR akan memakai mapping label yang sama.", -1))
          ])) : Je("", !0)
        ])) : Je("", !0),
        y.value && s.value === "automatic" ? (J(), Q("p", Zc, [
          I[27] || (I[27] = ye("Total cetak otomatis: ", -1)),
          _("strong", null, X(m.value) + " label", 1)
        ])) : y.value && s.value === "append" ? (J(), Q("p", ef, [
          I[28] || (I[28] = ye("Label lanjutan: ", -1)),
          _("strong", null, X(m.value) + " label", 1)
        ])) : y.value && s.value === "specific" ? (J(), Q("p", tf, [
          I[29] || (I[29] = ye("Total cetak ulang: ", -1)),
          _("strong", null, X(m.value) + " label", 1)
        ])) : (J(), Q("p", nf, X(s.value === "append" ? "Masukkan jumlah label lanjutan 1–10.000." : s.value === "specific" ? p.value === "range" ? "Pilih nomor awal dan akhir rentang label untuk dicetak ulang." : "Pilih satu nomor label untuk dicetak ulang." : "Masukkan jumlah ekstra bulat yang valid; batas 10.000 label per cetakan."), 1)),
        _("div", rf, [
          _("button", {
            class: "btn",
            disabled: o.value,
            onClick: D
          }, "Nanti saja", 8, of),
          _("button", {
            class: "btn btn-primary",
            disabled: !y.value || o.value,
            onClick: I[7] || (I[7] = (B) => H())
          }, X(o.value ? "Memproses…" : "Ya, Cetak Label"), 9, sf)
        ])
      ], 544),
      _("dialog", {
        ref_key: "errorDialog",
        ref: r,
        class: "dialog error-dialog",
        "aria-labelledby": "wo-label-error-title",
        onCancel: Cn(j, ["prevent"]),
        onClick: Cn(j, ["self"])
      }, [
        I[31] || (I[31] = _("div", {
          class: "error-dialog-icon",
          "aria-hidden": "true"
        }, "!", -1)),
        _("h2", lf, X(i.value?.title), 1),
        _("p", af, X(i.value?.message), 1),
        i.value?.details?.length ? (J(), Q("ul", uf, [
          (J(!0), Q(fe, null, dt(i.value.details, (B) => (J(), Q("li", { key: B }, X(B), 1))), 128))
        ])) : Je("", !0),
        _("div", cf, [
          _("button", {
            ref_key: "errorClose",
            ref: n,
            class: "btn btn-primary",
            onClick: j
          }, "Tutup", 512)
        ])
      ], 544)
    ], 64));
  }
}, df = /* @__PURE__ */ Xs(ff, [["__scopeId", "data-v-dea34345"]]);
function hf({ selected: e = "", printers: t = [], defaultPrinter: r = "", loaded: n = !1, lastPrinted: i = "" } = {}) {
  const a = e || r;
  return a ? n && t.includes(a) ? { name: a, detail: "Terdeteksi oleh QZ Tray. Status fisik online/offline belum diperiksa." } : i === a ? { name: a, detail: "Tujuan cetak TEST terakhir. Pengiriman job bukan konfirmasi hasil cetak fisik." } : { name: a, detail: n ? "Belum terdeteksi dalam daftar QZ Tray. Periksa printer atau muat ulang daftar." : "Nama tersimpan; belum diverifikasi oleh QZ Tray." } : {
    name: "Belum diketahui",
    detail: n ? "Printer default sistem belum tersedia. Pilih printer dari daftar." : "Klik Hubungkan / muat printer untuk melihat nama printer."
  };
}
const pf = {
  class: "panel settings-panel pqr-layout",
  "aria-labelledby": "pqr-layout-title"
}, gf = { class: "panel-head" }, mf = { class: "p-ico" }, bf = { class: "panel-body" }, yf = { class: "settings-block" }, vf = { class: "settings-control" }, wf = { class: "form-grid cols2" }, kf = { class: "field" }, _f = { value: "" }, Sf = ["value"], xf = { class: "field" }, Cf = { for: "pqr-qzTimeout" }, Af = ["min", "max", "step"], Ef = {
  class: "settings-note",
  "data-label-printer-destination": "",
  "aria-live": "polite"
}, Pf = { class: "pqr-layout-actions" }, Tf = ["disabled"], Mf = ["disabled"], Lf = { class: "settings-block" }, If = { class: "settings-control" }, Nf = { class: "form-grid cols2" }, Rf = ["for"], Of = ["id"], Ff = ["id", "onUpdate:modelValue", "min", "max", "step"], Df = { class: "hint" }, $f = { class: "settings-block" }, Bf = { class: "settings-control" }, qf = { class: "form-grid cols2" }, Uf = ["for"], Hf = ["id", "onUpdate:modelValue", "min", "max", "step"], jf = { class: "settings-block" }, zf = { class: "settings-control" }, Vf = { class: "form-grid cols2" }, Kf = ["for"], Wf = ["id", "onUpdate:modelValue", "min", "max", "step"], Gf = { class: "field" }, Jf = ["value"], Qf = { class: "field" }, Yf = ["for"], Xf = ["id", "min", "max", "step"], Zf = { class: "field" }, ed = { class: "field wide" }, td = {
  key: 0,
  class: "settings-alerts"
}, nd = { class: "panel-foot" }, rd = ["disabled"], od = ["disabled"], id = {
  __name: "LabelLayoutSettings",
  setup(e) {
    const t = /* @__PURE__ */ ce(rr() || { ...pn }), r = Ze(() => xt(t.value)), n = /* @__PURE__ */ ce([]), i = /* @__PURE__ */ ce(""), a = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(""), s = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(""), u = /* @__PURE__ */ ce(!1), c = Ze(() => [...new Set([t.value.printer, ...n.value].filter(Boolean))]), d = Ze(() => hf({
      selected: t.value.printer,
      printers: n.value,
      defaultPrinter: i.value,
      loaded: a.value,
      lastPrinted: o.value
    })), p = Ut.filter((C) => ["leftX", "leftY", "qrSize"].includes(C.key)), g = Ut.filter((C) => ["rightX", "rightY", "textWidth", "prefixFontSize", "fontSize", "productFontSize", "lineHeight", "nameLines"].includes(C.key)), b = Ut.find((C) => C.key === "qzTimeout"), w = Ut.find((C) => C.key === "cornerFontSize"), $ = Ut.filter((C) => C !== b && C !== w && !p.includes(C) && !g.includes(C));
    async function x(C, m) {
      if (!s.value) {
        s.value = !0, l.value = "", u.value = !1;
        try {
          await C(), l.value = m;
        } catch (y) {
          u.value = !0, l.value = y.message || "Pengaturan label gagal.";
        } finally {
          s.value = !1;
        }
      }
    }
    function S() {
      x(() => {
        t.value = _c(t.value);
      }, "Pengaturan label disimpan di perangkat ini.");
    }
    function T() {
      x(() => {
        Sc(), t.value = { ...pn };
      }, "Kembali menggunakan default ZPL asli.");
    }
    function k() {
      x(async () => {
        try {
          const C = await Mc(r.value);
          n.value = C.printers, i.value = C.defaultPrinter, a.value = !0;
        } catch (C) {
          throw n.value = [], i.value = "", a.value = !1, o.value = "", C;
        }
      }, "Daftar printer diperbarui.");
    }
    function z() {
      x(async () => {
        const C = r.value, m = await Lc(C);
        o.value = m, C.printer || (i.value = m);
      }, "Label TEST dikirim. Tidak ada serial produksi yang dibuat.");
    }
    return _s(k), (C, m) => (J(), Q("section", pf, [
      _("div", gf, [
        _("span", mf, [
          Ce(le(Uu), {
            size: 15,
            "stroke-width": 1.9
          })
        ]),
        m[7] || (m[7] = _("h2", { id: "pqr-layout-title" }, "Pengaturan layout label", -1)),
        m[8] || (m[8] = _("span", { class: "lead" }, "Khusus browser dan perangkat ini.", -1))
      ]),
      _("div", bf, [
        _("div", yf, [
          m[13] || (m[13] = _("div", { class: "settings-block-head" }, [
            _("h3", null, "Printer label"),
            _("p", { class: "hint" }, "Daftar printer dimuat otomatis saat pengaturan dibuka. Gunakan printer ZPL. Cetak TEST hanya untuk memeriksa layout dengan data contoh, tanpa Work Order.")
          ], -1)),
          _("div", vf, [
            _("div", wf, [
              _("div", kf, [
                m[9] || (m[9] = _("label", { for: "pqr-printer" }, "Printer label", -1)),
                me(_("select", {
                  id: "pqr-printer",
                  "onUpdate:modelValue": m[0] || (m[0] = (y) => t.value.printer = y),
                  class: "input"
                }, [
                  _("option", _f, X(i.value ? `Default sistem — ${i.value}` : "Printer default sistem (nama belum dimuat)"), 1),
                  (J(!0), Q(fe, null, dt(c.value, (y) => (J(), Q("option", {
                    key: y,
                    value: y
                  }, X(y) + X(a.value && !n.value.includes(y) ? " — belum terdeteksi" : ""), 9, Sf))), 128))
                ], 512), [
                  [ht, t.value.printer]
                ])
              ]),
              _("div", xf, [
                _("label", Cf, X(le(b).label), 1),
                me(_("input", {
                  id: "pqr-qzTimeout",
                  "onUpdate:modelValue": m[1] || (m[1] = (y) => t.value.qzTimeout = y),
                  class: "input",
                  type: "number",
                  min: le(b).min,
                  max: le(b).max,
                  step: le(b).step,
                  "aria-describedby": "pqr-timeout-note"
                }, null, 8, Af), [
                  [
                    vt,
                    t.value.qzTimeout,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])
            ]),
            m[12] || (m[12] = _("p", {
              id: "pqr-timeout-note",
              class: "hint"
            }, "1–60 detik; default 8. Batas menunggu koneksi QZ, bukan durasi cetak fisik. Simpan agar dipakai saat cetak Work Order. Jika koneksi gagal atau timeout, cetak Work Order beralih ke dialog cetak browser.", -1)),
            _("p", Ef, [
              m[10] || (m[10] = ye("Printer tujuan: ", -1)),
              _("strong", null, X(d.value.name), 1),
              m[11] || (m[11] = _("br", null, null, -1)),
              ye(X(d.value.detail), 1)
            ]),
            _("div", Pf, [
              _("button", {
                type: "button",
                class: "btn",
                disabled: s.value,
                onClick: k
              }, "Muat ulang printer", 8, Tf),
              _("button", {
                type: "button",
                class: "btn",
                disabled: s.value,
                onClick: z
              }, "Cetak label TEST", 8, Mf)
            ])
          ])
        ]),
        _("div", Lf, [
          m[16] || (m[16] = _("div", { class: "settings-block-head" }, [
            _("h3", null, "Ukuran dan media"),
            _("p", { class: "hint" }, "Dasar ZPL asli: 2 kolom, ^PW800, ^LL160, 203 DPI. Pengaturan ini hanya untuk penyesuaian.")
          ], -1)),
          _("div", If, [
            _("div", Nf, [
              (J(!0), Q(fe, null, dt(le($), (y) => (J(), Q("div", {
                key: y.key,
                class: "field"
              }, [
                _("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, Rf),
                y.key === "dpi" ? me((J(), Q("select", {
                  key: 0,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": m[2] || (m[2] = (L) => t.value.dpi = L),
                  class: "input"
                }, [...m[14] || (m[14] = [
                  _("option", { value: 203 }, "203", -1),
                  _("option", { value: 300 }, "300", -1),
                  _("option", { value: 600 }, "600", -1)
                ])], 8, Of)), [
                  [
                    ht,
                    t.value.dpi,
                    void 0,
                    { number: !0 }
                  ]
                ]) : me((J(), Q("input", {
                  key: 1,
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, Ff)), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            _("p", Df, "Lebar media: " + X(r.value.width * r.value.columns + r.value.gap * (r.value.columns - 1)) + " mm.", 1),
            m[15] || (m[15] = _("p", { class: "settings-note" }, "Margin tambahan 0 mempertahankan posisi asli. Pengaturan konten kiri/kanan di bawah berlaku di dalam setiap label, bukan untuk membedakan dua kolom cetak. Samakan ukuran media dan sensor gap di printer.", -1))
          ])
        ]),
        _("div", $f, [
          m[18] || (m[18] = _("div", { class: "settings-block-head" }, [
            _("h3", null, "Konten kiri — QR"),
            _("p", { class: "hint" }, 'Atur posisi dan ukuran QR tanpa menggeser konten kanan. QR selalu dicetak dengan identitas serial yang sama. Kotak "adonan ke" di kiri atas ikut bergeser bersama QR.')
          ], -1)),
          _("div", Bf, [
            _("div", qf, [
              (J(!0), Q(fe, null, dt(le(p), (y) => (J(), Q("div", {
                key: y.key,
                class: "field"
              }, [
                _("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, Uf),
                me(_("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, Hf), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            m[17] || (m[17] = _("p", { class: "settings-note" }, "Geser 0 memakai posisi ZPL asli. Nilai negatif menggeser ke kiri/atas, positif ke kanan/bawah; posisi tidak melewati titik nol media. QR acuan 16 memakai magnifikasi 4 pada 203 DPI. Perbesar area label bila konten terpotong.", -1))
          ])
        ]),
        _("div", jf, [
          m[24] || (m[24] = _("div", { class: "settings-block-head" }, [
            _("h3", null, "Konten kanan — Teks"),
            _("p", { class: "hint" }, "Atur blok prefix, nama produk, SKU, MFG, EXP, footer dan nomor urut secara terpisah dari QR. Nama produk tetap dicetak.")
          ], -1)),
          _("div", zf, [
            _("div", Vf, [
              (J(!0), Q(fe, null, dt(le(g), (y) => (J(), Q("div", {
                key: y.key,
                class: "field"
              }, [
                _("label", {
                  for: `pqr-${y.key}`
                }, X(y.label), 9, Kf),
                me(_("input", {
                  id: `pqr-${y.key}`,
                  "onUpdate:modelValue": (L) => t.value[y.key] = L,
                  class: "input",
                  type: "number",
                  min: y.min,
                  max: y.max,
                  step: y.step
                }, null, 8, Wf), [
                  [
                    vt,
                    t.value[y.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128)),
              _("div", Gf, [
                m[19] || (m[19] = _("label", { for: "pqr-font" }, "Font nomor pojok", -1)),
                me(_("select", {
                  id: "pqr-font",
                  "onUpdate:modelValue": m[3] || (m[3] = (y) => t.value.font = y),
                  class: "input"
                }, [
                  (J(!0), Q(fe, null, dt(le(kc), (y) => (J(), Q("option", {
                    key: y.value,
                    value: y.value
                  }, X(y.label), 9, Jf))), 128))
                ], 512), [
                  [ht, t.value.font]
                ])
              ]),
              _("div", Qf, [
                _("label", {
                  for: `pqr-${le(w).key}`
                }, X(le(w).label), 9, Yf),
                me(_("input", {
                  id: `pqr-${le(w).key}`,
                  "onUpdate:modelValue": m[4] || (m[4] = (y) => t.value[le(w).key] = y),
                  class: "input",
                  type: "number",
                  min: le(w).min,
                  max: le(w).max,
                  step: le(w).step
                }, null, 8, Xf), [
                  [
                    vt,
                    t.value[le(w).key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              _("div", Zf, [
                m[21] || (m[21] = _("label", { for: "pqr-align" }, "Perataan teks", -1)),
                me(_("select", {
                  id: "pqr-align",
                  "onUpdate:modelValue": m[5] || (m[5] = (y) => t.value.align = y),
                  class: "input"
                }, [...m[20] || (m[20] = [
                  _("option", { value: "left" }, "Kiri", -1),
                  _("option", { value: "center" }, "Tengah", -1),
                  _("option", { value: "right" }, "Kanan", -1)
                ])], 512), [
                  [ht, t.value.align]
                ])
              ]),
              _("div", ed, [
                m[22] || (m[22] = _("label", { for: "pqr-footer" }, "Footer", -1)),
                me(_("input", {
                  id: "pqr-footer",
                  "onUpdate:modelValue": m[6] || (m[6] = (y) => t.value.footer = y),
                  maxlength: "100",
                  class: "input"
                }, null, 512), [
                  [vt, t.value.footer]
                ])
              ])
            ]),
            m[23] || (m[23] = _("p", { class: "settings-note" }, "Lebar 0 mengikuti sisa area label; ukuran prefix 0 mengikuti font asli. Jumlah baris nama menambah ruang sebelum SKU/MFG/EXP. Geser teks juga memindahkan nomor urut, tanpa menggeser QR. Periksa hasil penyesuaian dengan cetak TEST.", -1))
          ])
        ])
      ]),
      l.value ? (J(), Q("div", td, [
        _("p", {
          role: "status",
          class: Gn(u.value ? "err" : "hint")
        }, X(l.value), 3)
      ])) : Je("", !0),
      _("div", nd, [
        _("button", {
          type: "button",
          class: "btn btn-primary",
          disabled: s.value,
          onClick: S
        }, "Simpan layout label", 8, rd),
        _("button", {
          type: "button",
          class: "btn",
          disabled: s.value,
          onClick: T
        }, "Pulihkan default ZPL", 8, od)
      ])
    ]));
  }
}, sd = "[data-product-qr-slot]";
let $i = !1;
function ld({ detail: e }) {
  const { workOrder: t, stage: r } = e || {};
  t?.id && (r === "prepacking" && !t.skipPrepacking || r === "postpacking" && t.skipPrepacking) && Ys(
    t.id,
    Qs(t),
    r === "prepacking" ? "Pre-Packing" : "Post-Packing"
  );
}
function ad() {
  if ($i) return;
  $i = !0;
  const e = document.createElement("link");
  e.rel = "stylesheet";
  const t = new URL(
    /* @vite-ignore */
    "./runtime.css",
    import.meta.url
  );
  t.search = new URL(import.meta.url).search, e.href = t.href, document.head.appendChild(e);
  const r = document.createElement("div");
  r.dataset.productQrDialogs = "", document.body.appendChild(r), Xo(df).mount(r);
  const n = /* @__PURE__ */ new Map();
  function i() {
    for (const [o, s] of n)
      o.isConnected || (s.app.unmount(), n.delete(o));
    for (const o of document.querySelectorAll(sd)) {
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
        const d = /* @__PURE__ */ us({ workOrder: c }), p = Xo({ render: () => s === "settings" ? hn(id) : hn(Vu, { workOrder: d.workOrder }) });
        u = { app: p, state: d, value: l }, n.set(o, u), p.mount(o);
      }
    }
  }
  new MutationObserver(i).observe(document.body, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["data-work-order", "data-product-qr-slot"]
  }), window.addEventListener("production:packing-saved", ld), i();
}
export {
  ld as onPackingSaved,
  ad as start
};
