function xe(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Ze(t) {
  if (Object.prototype.hasOwnProperty.call(t, "__esModule")) return t;
  var i = t.default;
  if (typeof i == "function") {
    var e = function n() {
      var r = !1;
      try {
        r = this instanceof n;
      } catch {
      }
      return r ? Reflect.construct(i, arguments, this.constructor) : i.apply(this, arguments);
    };
    e.prototype = i.prototype;
  } else e = {};
  return Object.defineProperty(e, "__esModule", { value: !0 }), Object.keys(t).forEach(function(n) {
    var r = Object.getOwnPropertyDescriptor(t, n);
    Object.defineProperty(e, n, r.get ? r : {
      enumerable: !0,
      get: function() {
        return t[n];
      }
    });
  }), e;
}
var U = {}, nt, Lt;
function Me() {
  return Lt || (Lt = 1, nt = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), nt;
}
var rt = {}, v = {}, Nt;
function D() {
  if (Nt) return v;
  Nt = 1;
  let t;
  const i = [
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
  return v.getSymbolSize = function(n) {
    if (!n) throw new Error('"version" cannot be null or undefined');
    if (n < 1 || n > 40) throw new Error('"version" should be in range from 1 to 40');
    return n * 4 + 17;
  }, v.getSymbolTotalCodewords = function(n) {
    return i[n];
  }, v.getBCHDigit = function(e) {
    let n = 0;
    for (; e !== 0; )
      n++, e >>>= 1;
    return n;
  }, v.setToSJISFunction = function(n) {
    if (typeof n != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = n;
  }, v.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, v.toSJIS = function(n) {
    return t(n);
  }, v;
}
var ot = {}, kt;
function Tt() {
  return kt || (kt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function i(e) {
      if (typeof e != "string")
        throw new Error("Param is not a string");
      switch (e.toLowerCase()) {
        case "l":
        case "low":
          return t.L;
        case "m":
        case "medium":
          return t.M;
        case "q":
        case "quartile":
          return t.Q;
        case "h":
        case "high":
          return t.H;
        default:
          throw new Error("Unknown EC Level: " + e);
      }
    }
    t.isValid = function(n) {
      return n && typeof n.bit < "u" && n.bit >= 0 && n.bit < 4;
    }, t.from = function(n, r) {
      if (t.isValid(n))
        return n;
      try {
        return i(n);
      } catch {
        return r;
      }
    };
  })(ot)), ot;
}
var it, It;
function Se() {
  if (It) return it;
  It = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(i) {
      const e = Math.floor(i / 8);
      return (this.buffer[e] >>> 7 - i % 8 & 1) === 1;
    },
    put: function(i, e) {
      for (let n = 0; n < e; n++)
        this.putBit((i >>> e - n - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(i) {
      const e = Math.floor(this.length / 8);
      this.buffer.length <= e && this.buffer.push(0), i && (this.buffer[e] |= 128 >>> this.length % 8), this.length++;
    }
  }, it = t, it;
}
var st, vt;
function Ee() {
  if (vt) return st;
  vt = 1;
  function t(i) {
    if (!i || i < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = i, this.data = new Uint8Array(i * i), this.reservedBit = new Uint8Array(i * i);
  }
  return t.prototype.set = function(i, e, n, r) {
    const o = i * this.size + e;
    this.data[o] = n, r && (this.reservedBit[o] = !0);
  }, t.prototype.get = function(i, e) {
    return this.data[i * this.size + e];
  }, t.prototype.xor = function(i, e, n) {
    this.data[i * this.size + e] ^= n;
  }, t.prototype.isReserved = function(i, e) {
    return this.reservedBit[i * this.size + e];
  }, st = t, st;
}
var at = {}, Dt;
function Ce() {
  return Dt || (Dt = 1, (function(t) {
    const i = D().getSymbolSize;
    t.getRowColCoords = function(n) {
      if (n === 1) return [];
      const r = Math.floor(n / 7) + 2, o = i(n), a = o === 145 ? 26 : Math.ceil((o - 13) / (2 * r - 2)) * 2, u = [o - 7];
      for (let s = 1; s < r - 1; s++)
        u[s] = u[s - 1] - a;
      return u.push(6), u.reverse();
    }, t.getPositions = function(n) {
      const r = [], o = t.getRowColCoords(n), a = o.length;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          u === 0 && s === 0 || // top-left
          u === 0 && s === a - 1 || // bottom-left
          u === a - 1 && s === 0 || r.push([o[u], o[s]]);
      return r;
    };
  })(at)), at;
}
var ut = {}, zt;
function $e() {
  if (zt) return ut;
  zt = 1;
  const t = D().getSymbolSize, i = 7;
  return ut.getPositions = function(n) {
    const r = t(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - i, 0],
      // bottom-left
      [0, r - i]
    ];
  }, ut;
}
var lt = {}, Ft;
function Be() {
  return Ft || (Ft = 1, (function(t) {
    t.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    const i = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    t.isValid = function(r) {
      return r != null && r !== "" && !isNaN(r) && r >= 0 && r <= 7;
    }, t.from = function(r) {
      return t.isValid(r) ? parseInt(r, 10) : void 0;
    }, t.getPenaltyN1 = function(r) {
      const o = r.size;
      let a = 0, u = 0, s = 0, c = null, h = null;
      for (let g = 0; g < o; g++) {
        u = s = 0, c = h = null;
        for (let d = 0; d < o; d++) {
          let l = r.get(g, d);
          l === c ? u++ : (u >= 5 && (a += i.N1 + (u - 5)), c = l, u = 1), l = r.get(d, g), l === h ? s++ : (s >= 5 && (a += i.N1 + (s - 5)), h = l, s = 1);
        }
        u >= 5 && (a += i.N1 + (u - 5)), s >= 5 && (a += i.N1 + (s - 5));
      }
      return a;
    }, t.getPenaltyN2 = function(r) {
      const o = r.size;
      let a = 0;
      for (let u = 0; u < o - 1; u++)
        for (let s = 0; s < o - 1; s++) {
          const c = r.get(u, s) + r.get(u, s + 1) + r.get(u + 1, s) + r.get(u + 1, s + 1);
          (c === 4 || c === 0) && a++;
        }
      return a * i.N2;
    }, t.getPenaltyN3 = function(r) {
      const o = r.size;
      let a = 0, u = 0, s = 0;
      for (let c = 0; c < o; c++) {
        u = s = 0;
        for (let h = 0; h < o; h++)
          u = u << 1 & 2047 | r.get(c, h), h >= 10 && (u === 1488 || u === 93) && a++, s = s << 1 & 2047 | r.get(h, c), h >= 10 && (s === 1488 || s === 93) && a++;
      }
      return a * i.N3;
    }, t.getPenaltyN4 = function(r) {
      let o = 0;
      const a = r.data.length;
      for (let s = 0; s < a; s++) o += r.data[s];
      return Math.abs(Math.ceil(o * 100 / a / 5) - 10) * i.N4;
    };
    function e(n, r, o) {
      switch (n) {
        case t.Patterns.PATTERN000:
          return (r + o) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return o % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + o) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(o / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * o % 2 + r * o % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * o % 2 + r * o % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * o % 3 + (r + o) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    t.applyMask = function(r, o) {
      const a = o.size;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          o.isReserved(s, u) || o.xor(s, u, e(r, s, u));
    }, t.getBestMask = function(r, o) {
      const a = Object.keys(t.Patterns).length;
      let u = 0, s = 1 / 0;
      for (let c = 0; c < a; c++) {
        o(c), t.applyMask(c, r);
        const h = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(c, r), h < s && (s = h, u = c);
      }
      return u;
    };
  })(lt)), lt;
}
var K = {}, Ut;
function fe() {
  if (Ut) return K;
  Ut = 1;
  const t = Tt(), i = [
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
  ], e = [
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
  return K.getBlocksCount = function(r, o) {
    switch (o) {
      case t.L:
        return i[(r - 1) * 4 + 0];
      case t.M:
        return i[(r - 1) * 4 + 1];
      case t.Q:
        return i[(r - 1) * 4 + 2];
      case t.H:
        return i[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, K.getTotalCodewordsCount = function(r, o) {
    switch (o) {
      case t.L:
        return e[(r - 1) * 4 + 0];
      case t.M:
        return e[(r - 1) * 4 + 1];
      case t.Q:
        return e[(r - 1) * 4 + 2];
      case t.H:
        return e[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, K;
}
var ct = {}, j = {}, Ot;
function Ae() {
  if (Ot) return j;
  Ot = 1;
  const t = new Uint8Array(512), i = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let r = 0; r < 255; r++)
      t[r] = n, i[n] = r, n <<= 1, n & 256 && (n ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), j.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return i[n];
  }, j.exp = function(n) {
    return t[n];
  }, j.mul = function(n, r) {
    return n === 0 || r === 0 ? 0 : t[i[n] + i[r]];
  }, j;
}
var jt;
function Te() {
  return jt || (jt = 1, (function(t) {
    const i = Ae();
    t.mul = function(n, r) {
      const o = new Uint8Array(n.length + r.length - 1);
      for (let a = 0; a < n.length; a++)
        for (let u = 0; u < r.length; u++)
          o[a + u] ^= i.mul(n[a], r[u]);
      return o;
    }, t.mod = function(n, r) {
      let o = new Uint8Array(n);
      for (; o.length - r.length >= 0; ) {
        const a = o[0];
        for (let s = 0; s < r.length; s++)
          o[s] ^= i.mul(r[s], a);
        let u = 0;
        for (; u < o.length && o[u] === 0; ) u++;
        o = o.slice(u);
      }
      return o;
    }, t.generateECPolynomial = function(n) {
      let r = new Uint8Array([1]);
      for (let o = 0; o < n; o++)
        r = t.mul(r, new Uint8Array([1, i.exp(o)]));
      return r;
    };
  })(ct)), ct;
}
var ft, Gt;
function Re() {
  if (Gt) return ft;
  Gt = 1;
  const t = Te();
  function i(e) {
    this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
  }
  return i.prototype.initialize = function(n) {
    this.degree = n, this.genPoly = t.generateECPolynomial(this.degree);
  }, i.prototype.encode = function(n) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(n.length + this.degree);
    r.set(n);
    const o = t.mod(r, this.genPoly), a = this.degree - o.length;
    if (a > 0) {
      const u = new Uint8Array(this.degree);
      return u.set(o, a), u;
    }
    return o;
  }, ft = i, ft;
}
var ht = {}, dt = {}, gt = {}, Yt;
function he() {
  return Yt || (Yt = 1, gt.isValid = function(i) {
    return !isNaN(i) && i >= 1 && i <= 40;
  }), gt;
}
var q = {}, Ht;
function de() {
  if (Ht) return q;
  Ht = 1;
  const t = "[0-9]+", i = "[A-Z $%*+\\-./:]+";
  let e = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  e = e.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + e + `)(?:.|[\r
]))+`;
  q.KANJI = new RegExp(e, "g"), q.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), q.BYTE = new RegExp(n, "g"), q.NUMERIC = new RegExp(t, "g"), q.ALPHANUMERIC = new RegExp(i, "g");
  const r = new RegExp("^" + e + "$"), o = new RegExp("^" + t + "$"), a = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return q.testKanji = function(s) {
    return r.test(s);
  }, q.testNumeric = function(s) {
    return o.test(s);
  }, q.testAlphanumeric = function(s) {
    return a.test(s);
  }, q;
}
var Xt;
function z() {
  return Xt || (Xt = 1, (function(t) {
    const i = he(), e = de();
    t.NUMERIC = {
      id: "Numeric",
      bit: 1,
      ccBits: [10, 12, 14]
    }, t.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 2,
      ccBits: [9, 11, 13]
    }, t.BYTE = {
      id: "Byte",
      bit: 4,
      ccBits: [8, 16, 16]
    }, t.KANJI = {
      id: "Kanji",
      bit: 8,
      ccBits: [8, 10, 12]
    }, t.MIXED = {
      bit: -1
    }, t.getCharCountIndicator = function(o, a) {
      if (!o.ccBits) throw new Error("Invalid mode: " + o);
      if (!i.isValid(a))
        throw new Error("Invalid version: " + a);
      return a >= 1 && a < 10 ? o.ccBits[0] : a < 27 ? o.ccBits[1] : o.ccBits[2];
    }, t.getBestModeForData = function(o) {
      return e.testNumeric(o) ? t.NUMERIC : e.testAlphanumeric(o) ? t.ALPHANUMERIC : e.testKanji(o) ? t.KANJI : t.BYTE;
    }, t.toString = function(o) {
      if (o && o.id) return o.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(o) {
      return o && o.bit && o.ccBits;
    };
    function n(r) {
      if (typeof r != "string")
        throw new Error("Param is not a string");
      switch (r.toLowerCase()) {
        case "numeric":
          return t.NUMERIC;
        case "alphanumeric":
          return t.ALPHANUMERIC;
        case "kanji":
          return t.KANJI;
        case "byte":
          return t.BYTE;
        default:
          throw new Error("Unknown mode: " + r);
      }
    }
    t.from = function(o, a) {
      if (t.isValid(o))
        return o;
      try {
        return n(o);
      } catch {
        return a;
      }
    };
  })(dt)), dt;
}
var Vt;
function Pe() {
  return Vt || (Vt = 1, (function(t) {
    const i = D(), e = fe(), n = Tt(), r = z(), o = he(), a = 7973, u = i.getBCHDigit(a);
    function s(d, l, f) {
      for (let w = 1; w <= 40; w++)
        if (l <= t.getCapacity(w, f, d))
          return w;
    }
    function c(d, l) {
      return r.getCharCountIndicator(d, l) + 4;
    }
    function h(d, l) {
      let f = 0;
      return d.forEach(function(w) {
        const R = c(w.mode, l);
        f += R + w.getBitsLength();
      }), f;
    }
    function g(d, l) {
      for (let f = 1; f <= 40; f++)
        if (h(d, f) <= t.getCapacity(f, l, r.MIXED))
          return f;
    }
    t.from = function(l, f) {
      return o.isValid(l) ? parseInt(l, 10) : f;
    }, t.getCapacity = function(l, f, w) {
      if (!o.isValid(l))
        throw new Error("Invalid QR Code version");
      typeof w > "u" && (w = r.BYTE);
      const R = i.getSymbolTotalCodewords(l), b = e.getTotalCodewordsCount(l, f), A = (R - b) * 8;
      if (w === r.MIXED) return A;
      const C = A - c(w, l);
      switch (w) {
        case r.NUMERIC:
          return Math.floor(C / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(C / 11 * 2);
        case r.KANJI:
          return Math.floor(C / 13);
        case r.BYTE:
        default:
          return Math.floor(C / 8);
      }
    }, t.getBestVersionForData = function(l, f) {
      let w;
      const R = n.from(f, n.M);
      if (Array.isArray(l)) {
        if (l.length > 1)
          return g(l, R);
        if (l.length === 0)
          return 1;
        w = l[0];
      } else
        w = l;
      return s(w.mode, w.getLength(), R);
    }, t.getEncodedBits = function(l) {
      if (!o.isValid(l) || l < 7)
        throw new Error("Invalid QR Code version");
      let f = l << 12;
      for (; i.getBCHDigit(f) - u >= 0; )
        f ^= a << i.getBCHDigit(f) - u;
      return l << 12 | f;
    };
  })(ht)), ht;
}
var mt = {}, Kt;
function _e() {
  if (Kt) return mt;
  Kt = 1;
  const t = D(), i = 1335, e = 21522, n = t.getBCHDigit(i);
  return mt.getEncodedBits = function(o, a) {
    const u = o.bit << 3 | a;
    let s = u << 10;
    for (; t.getBCHDigit(s) - n >= 0; )
      s ^= i << t.getBCHDigit(s) - n;
    return (u << 10 | s) ^ e;
  }, mt;
}
var pt = {}, bt, Jt;
function qe() {
  if (Jt) return bt;
  Jt = 1;
  const t = z();
  function i(e) {
    this.mode = t.NUMERIC, this.data = e.toString();
  }
  return i.getBitsLength = function(n) {
    return 10 * Math.floor(n / 3) + (n % 3 ? n % 3 * 3 + 1 : 0);
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(n) {
    let r, o, a;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      o = this.data.substr(r, 3), a = parseInt(o, 10), n.put(a, 10);
    const u = this.data.length - r;
    u > 0 && (o = this.data.substr(r), a = parseInt(o, 10), n.put(a, u * 3 + 1));
  }, bt = i, bt;
}
var wt, Qt;
function Le() {
  if (Qt) return wt;
  Qt = 1;
  const t = z(), i = [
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
  function e(n) {
    this.mode = t.ALPHANUMERIC, this.data = n;
  }
  return e.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, e.prototype.getLength = function() {
    return this.data.length;
  }, e.prototype.getBitsLength = function() {
    return e.getBitsLength(this.data.length);
  }, e.prototype.write = function(r) {
    let o;
    for (o = 0; o + 2 <= this.data.length; o += 2) {
      let a = i.indexOf(this.data[o]) * 45;
      a += i.indexOf(this.data[o + 1]), r.put(a, 11);
    }
    this.data.length % 2 && r.put(i.indexOf(this.data[o]), 6);
  }, wt = e, wt;
}
var yt, Wt;
function Ne() {
  if (Wt) return yt;
  Wt = 1;
  const t = z();
  function i(e) {
    this.mode = t.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
  }
  return i.getBitsLength = function(n) {
    return n * 8;
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(e) {
    for (let n = 0, r = this.data.length; n < r; n++)
      e.put(this.data[n], 8);
  }, yt = i, yt;
}
var xt, Zt;
function ke() {
  if (Zt) return xt;
  Zt = 1;
  const t = z(), i = D();
  function e(n) {
    this.mode = t.KANJI, this.data = n;
  }
  return e.getBitsLength = function(r) {
    return r * 13;
  }, e.prototype.getLength = function() {
    return this.data.length;
  }, e.prototype.getBitsLength = function() {
    return e.getBitsLength(this.data.length);
  }, e.prototype.write = function(n) {
    let r;
    for (r = 0; r < this.data.length; r++) {
      let o = i.toSJIS(this.data[r]);
      if (o >= 33088 && o <= 40956)
        o -= 33088;
      else if (o >= 57408 && o <= 60351)
        o -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[r] + `
Make sure your charset is UTF-8`
        );
      o = (o >>> 8 & 255) * 192 + (o & 255), n.put(o, 13);
    }
  }, xt = e, xt;
}
var Mt = { exports: {} }, te;
function Ie() {
  return te || (te = 1, (function(t) {
    var i = {
      single_source_shortest_paths: function(e, n, r) {
        var o = {}, a = {};
        a[n] = 0;
        var u = i.PriorityQueue.make();
        u.push(n, 0);
        for (var s, c, h, g, d, l, f, w, R; !u.empty(); ) {
          s = u.pop(), c = s.value, g = s.cost, d = e[c] || {};
          for (h in d)
            d.hasOwnProperty(h) && (l = d[h], f = g + l, w = a[h], R = typeof a[h] > "u", (R || w > f) && (a[h] = f, u.push(h, f), o[h] = c));
        }
        if (typeof r < "u" && typeof a[r] > "u") {
          var b = ["Could not find a path from ", n, " to ", r, "."].join("");
          throw new Error(b);
        }
        return o;
      },
      extract_shortest_path_from_predecessor_list: function(e, n) {
        for (var r = [], o = n; o; )
          r.push(o), e[o], o = e[o];
        return r.reverse(), r;
      },
      find_path: function(e, n, r) {
        var o = i.single_source_shortest_paths(e, n, r);
        return i.extract_shortest_path_from_predecessor_list(
          o,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(e) {
          var n = i.PriorityQueue, r = {}, o;
          e = e || {};
          for (o in n)
            n.hasOwnProperty(o) && (r[o] = n[o]);
          return r.queue = [], r.sorter = e.sorter || n.default_sorter, r;
        },
        default_sorter: function(e, n) {
          return e.cost - n.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(e, n) {
          var r = { value: e, cost: n };
          this.queue.push(r), this.queue.sort(this.sorter);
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
    t.exports = i;
  })(Mt)), Mt.exports;
}
var ee;
function ve() {
  return ee || (ee = 1, (function(t) {
    const i = z(), e = qe(), n = Le(), r = Ne(), o = ke(), a = de(), u = D(), s = Ie();
    function c(b) {
      return unescape(encodeURIComponent(b)).length;
    }
    function h(b, A, C) {
      const p = [];
      let P;
      for (; (P = b.exec(C)) !== null; )
        p.push({
          data: P[0],
          index: P.index,
          mode: A,
          length: P[0].length
        });
      return p;
    }
    function g(b) {
      const A = h(a.NUMERIC, i.NUMERIC, b), C = h(a.ALPHANUMERIC, i.ALPHANUMERIC, b);
      let p, P;
      return u.isKanjiModeEnabled() ? (p = h(a.BYTE, i.BYTE, b), P = h(a.KANJI, i.KANJI, b)) : (p = h(a.BYTE_KANJI, i.BYTE, b), P = []), A.concat(C, p, P).sort(function(x, S) {
        return x.index - S.index;
      }).map(function(x) {
        return {
          data: x.data,
          mode: x.mode,
          length: x.length
        };
      });
    }
    function d(b, A) {
      switch (A) {
        case i.NUMERIC:
          return e.getBitsLength(b);
        case i.ALPHANUMERIC:
          return n.getBitsLength(b);
        case i.KANJI:
          return o.getBitsLength(b);
        case i.BYTE:
          return r.getBitsLength(b);
      }
    }
    function l(b) {
      return b.reduce(function(A, C) {
        const p = A.length - 1 >= 0 ? A[A.length - 1] : null;
        return p && p.mode === C.mode ? (A[A.length - 1].data += C.data, A) : (A.push(C), A);
      }, []);
    }
    function f(b) {
      const A = [];
      for (let C = 0; C < b.length; C++) {
        const p = b[C];
        switch (p.mode) {
          case i.NUMERIC:
            A.push([
              p,
              { data: p.data, mode: i.ALPHANUMERIC, length: p.length },
              { data: p.data, mode: i.BYTE, length: p.length }
            ]);
            break;
          case i.ALPHANUMERIC:
            A.push([
              p,
              { data: p.data, mode: i.BYTE, length: p.length }
            ]);
            break;
          case i.KANJI:
            A.push([
              p,
              { data: p.data, mode: i.BYTE, length: c(p.data) }
            ]);
            break;
          case i.BYTE:
            A.push([
              { data: p.data, mode: i.BYTE, length: c(p.data) }
            ]);
        }
      }
      return A;
    }
    function w(b, A) {
      const C = {}, p = { start: {} };
      let P = ["start"];
      for (let y = 0; y < b.length; y++) {
        const x = b[y], S = [];
        for (let m = 0; m < x.length; m++) {
          const $ = x[m], M = "" + y + m;
          S.push(M), C[M] = { node: $, lastCount: 0 }, p[M] = {};
          for (let E = 0; E < P.length; E++) {
            const B = P[E];
            C[B] && C[B].node.mode === $.mode ? (p[B][M] = d(C[B].lastCount + $.length, $.mode) - d(C[B].lastCount, $.mode), C[B].lastCount += $.length) : (C[B] && (C[B].lastCount = $.length), p[B][M] = d($.length, $.mode) + 4 + i.getCharCountIndicator($.mode, A));
          }
        }
        P = S;
      }
      for (let y = 0; y < P.length; y++)
        p[P[y]].end = 0;
      return { map: p, table: C };
    }
    function R(b, A) {
      let C;
      const p = i.getBestModeForData(b);
      if (C = i.from(A, p), C !== i.BYTE && C.bit < p.bit)
        throw new Error('"' + b + '" cannot be encoded with mode ' + i.toString(C) + `.
 Suggested mode is: ` + i.toString(p));
      switch (C === i.KANJI && !u.isKanjiModeEnabled() && (C = i.BYTE), C) {
        case i.NUMERIC:
          return new e(b);
        case i.ALPHANUMERIC:
          return new n(b);
        case i.KANJI:
          return new o(b);
        case i.BYTE:
          return new r(b);
      }
    }
    t.fromArray = function(A) {
      return A.reduce(function(C, p) {
        return typeof p == "string" ? C.push(R(p, null)) : p.data && C.push(R(p.data, p.mode)), C;
      }, []);
    }, t.fromString = function(A, C) {
      const p = g(A, u.isKanjiModeEnabled()), P = f(p), y = w(P, C), x = s.find_path(y.map, "start", "end"), S = [];
      for (let m = 1; m < x.length - 1; m++)
        S.push(y.table[x[m]].node);
      return t.fromArray(l(S));
    }, t.rawSplit = function(A) {
      return t.fromArray(
        g(A, u.isKanjiModeEnabled())
      );
    };
  })(pt)), pt;
}
var ne;
function De() {
  if (ne) return rt;
  ne = 1;
  const t = D(), i = Tt(), e = Se(), n = Ee(), r = Ce(), o = $e(), a = Be(), u = fe(), s = Re(), c = Pe(), h = _e(), g = z(), d = ve();
  function l(y, x) {
    const S = y.size, m = o.getPositions(x);
    for (let $ = 0; $ < m.length; $++) {
      const M = m[$][0], E = m[$][1];
      for (let B = -1; B <= 7; B++)
        if (!(M + B <= -1 || S <= M + B))
          for (let T = -1; T <= 7; T++)
            E + T <= -1 || S <= E + T || (B >= 0 && B <= 6 && (T === 0 || T === 6) || T >= 0 && T <= 6 && (B === 0 || B === 6) || B >= 2 && B <= 4 && T >= 2 && T <= 4 ? y.set(M + B, E + T, !0, !0) : y.set(M + B, E + T, !1, !0));
    }
  }
  function f(y) {
    const x = y.size;
    for (let S = 8; S < x - 8; S++) {
      const m = S % 2 === 0;
      y.set(S, 6, m, !0), y.set(6, S, m, !0);
    }
  }
  function w(y, x) {
    const S = r.getPositions(x);
    for (let m = 0; m < S.length; m++) {
      const $ = S[m][0], M = S[m][1];
      for (let E = -2; E <= 2; E++)
        for (let B = -2; B <= 2; B++)
          E === -2 || E === 2 || B === -2 || B === 2 || E === 0 && B === 0 ? y.set($ + E, M + B, !0, !0) : y.set($ + E, M + B, !1, !0);
    }
  }
  function R(y, x) {
    const S = y.size, m = c.getEncodedBits(x);
    let $, M, E;
    for (let B = 0; B < 18; B++)
      $ = Math.floor(B / 3), M = B % 3 + S - 8 - 3, E = (m >> B & 1) === 1, y.set($, M, E, !0), y.set(M, $, E, !0);
  }
  function b(y, x, S) {
    const m = y.size, $ = h.getEncodedBits(x, S);
    let M, E;
    for (M = 0; M < 15; M++)
      E = ($ >> M & 1) === 1, M < 6 ? y.set(M, 8, E, !0) : M < 8 ? y.set(M + 1, 8, E, !0) : y.set(m - 15 + M, 8, E, !0), M < 8 ? y.set(8, m - M - 1, E, !0) : M < 9 ? y.set(8, 15 - M - 1 + 1, E, !0) : y.set(8, 15 - M - 1, E, !0);
    y.set(m - 8, 8, 1, !0);
  }
  function A(y, x) {
    const S = y.size;
    let m = -1, $ = S - 1, M = 7, E = 0;
    for (let B = S - 1; B > 0; B -= 2)
      for (B === 6 && B--; ; ) {
        for (let T = 0; T < 2; T++)
          if (!y.isReserved($, B - T)) {
            let I = !1;
            E < x.length && (I = (x[E] >>> M & 1) === 1), y.set($, B - T, I), M--, M === -1 && (E++, M = 7);
          }
        if ($ += m, $ < 0 || S <= $) {
          $ -= m, m = -m;
          break;
        }
      }
  }
  function C(y, x, S) {
    const m = new e();
    S.forEach(function(T) {
      m.put(T.mode.bit, 4), m.put(T.getLength(), g.getCharCountIndicator(T.mode, y)), T.write(m);
    });
    const $ = t.getSymbolTotalCodewords(y), M = u.getTotalCodewordsCount(y, x), E = ($ - M) * 8;
    for (m.getLengthInBits() + 4 <= E && m.put(0, 4); m.getLengthInBits() % 8 !== 0; )
      m.putBit(0);
    const B = (E - m.getLengthInBits()) / 8;
    for (let T = 0; T < B; T++)
      m.put(T % 2 ? 17 : 236, 8);
    return p(m, y, x);
  }
  function p(y, x, S) {
    const m = t.getSymbolTotalCodewords(x), $ = u.getTotalCodewordsCount(x, S), M = m - $, E = u.getBlocksCount(x, S), B = m % E, T = E - B, I = Math.floor(m / E), O = Math.floor(M / E), be = O + 1, Pt = I - O, we = new s(Pt);
    let W = 0;
    const V = new Array(E), _t = new Array(E);
    let Z = 0;
    const ye = new Uint8Array(y.buffer);
    for (let F = 0; F < E; F++) {
      const et = F < T ? O : be;
      V[F] = ye.slice(W, W + et), _t[F] = we.encode(V[F]), W += et, Z = Math.max(Z, et);
    }
    const tt = new Uint8Array(m);
    let qt = 0, L, N;
    for (L = 0; L < Z; L++)
      for (N = 0; N < E; N++)
        L < V[N].length && (tt[qt++] = V[N][L]);
    for (L = 0; L < Pt; L++)
      for (N = 0; N < E; N++)
        tt[qt++] = _t[N][L];
    return tt;
  }
  function P(y, x, S, m) {
    let $;
    if (Array.isArray(y))
      $ = d.fromArray(y);
    else if (typeof y == "string") {
      let I = x;
      if (!I) {
        const O = d.rawSplit(y);
        I = c.getBestVersionForData(O, S);
      }
      $ = d.fromString(y, I || 40);
    } else
      throw new Error("Invalid data");
    const M = c.getBestVersionForData($, S);
    if (!M)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!x)
      x = M;
    else if (x < M)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + M + `.
`
      );
    const E = C(x, S, $), B = t.getSymbolSize(x), T = new n(B);
    return l(T, x), f(T), w(T, x), b(T, S, 0), x >= 7 && R(T, x), A(T, E), isNaN(m) && (m = a.getBestMask(
      T,
      b.bind(null, T, S)
    )), a.applyMask(m, T), b(T, S, m), {
      modules: T,
      version: x,
      errorCorrectionLevel: S,
      maskPattern: m,
      segments: $
    };
  }
  return rt.create = function(x, S) {
    if (typeof x > "u" || x === "")
      throw new Error("No input text");
    let m = i.M, $, M;
    return typeof S < "u" && (m = i.from(S.errorCorrectionLevel, i.M), $ = c.from(S.version), M = a.from(S.maskPattern), S.toSJISFunc && t.setToSJISFunction(S.toSJISFunc)), P(x, $, m, M);
  }, rt;
}
var St = {}, Et = {}, re;
function ge() {
  return re || (re = 1, (function(t) {
    function i(e) {
      if (typeof e == "number" && (e = e.toString()), typeof e != "string")
        throw new Error("Color should be defined as hex string");
      let n = e.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8)
        throw new Error("Invalid hex color: " + e);
      (n.length === 3 || n.length === 4) && (n = Array.prototype.concat.apply([], n.map(function(o) {
        return [o, o];
      }))), n.length === 6 && n.push("F", "F");
      const r = parseInt(n.join(""), 16);
      return {
        r: r >> 24 & 255,
        g: r >> 16 & 255,
        b: r >> 8 & 255,
        a: r & 255,
        hex: "#" + n.slice(0, 6).join("")
      };
    }
    t.getOptions = function(n) {
      n || (n = {}), n.color || (n.color = {});
      const r = typeof n.margin > "u" || n.margin === null || n.margin < 0 ? 4 : n.margin, o = n.width && n.width >= 21 ? n.width : void 0, a = n.scale || 4;
      return {
        width: o,
        scale: o ? 4 : a,
        margin: r,
        color: {
          dark: i(n.color.dark || "#000000ff"),
          light: i(n.color.light || "#ffffffff")
        },
        type: n.type,
        rendererOpts: n.rendererOpts || {}
      };
    }, t.getScale = function(n, r) {
      return r.width && r.width >= n + r.margin * 2 ? r.width / (n + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(n, r) {
      const o = t.getScale(n, r);
      return Math.floor((n + r.margin * 2) * o);
    }, t.qrToImageData = function(n, r, o) {
      const a = r.modules.size, u = r.modules.data, s = t.getScale(a, o), c = Math.floor((a + o.margin * 2) * s), h = o.margin * s, g = [o.color.light, o.color.dark];
      for (let d = 0; d < c; d++)
        for (let l = 0; l < c; l++) {
          let f = (d * c + l) * 4, w = o.color.light;
          if (d >= h && l >= h && d < c - h && l < c - h) {
            const R = Math.floor((d - h) / s), b = Math.floor((l - h) / s);
            w = g[u[R * a + b] ? 1 : 0];
          }
          n[f++] = w.r, n[f++] = w.g, n[f++] = w.b, n[f] = w.a;
        }
    };
  })(Et)), Et;
}
var oe;
function ze() {
  return oe || (oe = 1, (function(t) {
    const i = ge();
    function e(r, o, a) {
      r.clearRect(0, 0, o.width, o.height), o.style || (o.style = {}), o.height = a, o.width = a, o.style.height = a + "px", o.style.width = a + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(o, a, u) {
      let s = u, c = a;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), a || (c = n()), s = i.getOptions(s);
      const h = i.getImageWidth(o.modules.size, s), g = c.getContext("2d"), d = g.createImageData(h, h);
      return i.qrToImageData(d.data, o, s), e(g, c, h), g.putImageData(d, 0, 0), c;
    }, t.renderToDataURL = function(o, a, u) {
      let s = u;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), s || (s = {});
      const c = t.render(o, a, s), h = s.type || "image/png", g = s.rendererOpts || {};
      return c.toDataURL(h, g.quality);
    };
  })(St)), St;
}
var Ct = {}, ie;
function Fe() {
  if (ie) return Ct;
  ie = 1;
  const t = ge();
  function i(r, o) {
    const a = r.a / 255, u = o + '="' + r.hex + '"';
    return a < 1 ? u + " " + o + '-opacity="' + a.toFixed(2).slice(1) + '"' : u;
  }
  function e(r, o, a) {
    let u = r + o;
    return typeof a < "u" && (u += " " + a), u;
  }
  function n(r, o, a) {
    let u = "", s = 0, c = !1, h = 0;
    for (let g = 0; g < r.length; g++) {
      const d = Math.floor(g % o), l = Math.floor(g / o);
      !d && !c && (c = !0), r[g] ? (h++, g > 0 && d > 0 && r[g - 1] || (u += c ? e("M", d + a, 0.5 + l + a) : e("m", s, 0), s = 0, c = !1), d + 1 < o && r[g + 1] || (u += e("h", h), h = 0)) : s++;
    }
    return u;
  }
  return Ct.render = function(o, a, u) {
    const s = t.getOptions(a), c = o.modules.size, h = o.modules.data, g = c + s.margin * 2, d = s.color.light.a ? "<path " + i(s.color.light, "fill") + ' d="M0 0h' + g + "v" + g + 'H0z"/>' : "", l = "<path " + i(s.color.dark, "stroke") + ' d="' + n(h, c, s.margin) + '"/>', f = 'viewBox="0 0 ' + g + " " + g + '"', R = '<svg xmlns="http://www.w3.org/2000/svg" ' + (s.width ? 'width="' + s.width + '" height="' + s.width + '" ' : "") + f + ' shape-rendering="crispEdges">' + d + l + `</svg>
`;
    return typeof u == "function" && u(null, R), R;
  }, Ct;
}
var se;
function Ue() {
  if (se) return U;
  se = 1;
  const t = Me(), i = De(), e = ze(), n = Fe();
  function r(o, a, u, s, c) {
    const h = [].slice.call(arguments, 1), g = h.length, d = typeof h[g - 1] == "function";
    if (!d && !t())
      throw new Error("Callback required as last argument");
    if (d) {
      if (g < 2)
        throw new Error("Too few arguments provided");
      g === 2 ? (c = u, u = a, a = s = void 0) : g === 3 && (a.getContext && typeof c > "u" ? (c = s, s = void 0) : (c = s, s = u, u = a, a = void 0));
    } else {
      if (g < 1)
        throw new Error("Too few arguments provided");
      return g === 1 ? (u = a, a = s = void 0) : g === 2 && !a.getContext && (s = u, u = a, a = void 0), new Promise(function(l, f) {
        try {
          const w = i.create(u, s);
          l(o(w, a, s));
        } catch (w) {
          f(w);
        }
      });
    }
    try {
      const l = i.create(u, s);
      c(null, o(l, a, s));
    } catch (l) {
      c(l);
    }
  }
  return U.create = i.create, U.toCanvas = r.bind(null, e.render), U.toDataURL = r.bind(null, e.renderToDataURL), U.toString = r.bind(null, function(o, a, u) {
    return n.render(o, u);
  }), U;
}
var Oe = Ue();
const ae = /* @__PURE__ */ xe(Oe), Rt = "product_qr:wo_label_layout:v1", tn = Object.freeze([
  { value: "qz", label: "QZ Tray" },
  { value: "rawbt", label: "RawBT Android" },
  { value: "browser", label: "Browser Print" }
]), en = Object.freeze([
  { value: "zpl", label: "ZPL" },
  { value: "tspl", label: "TSPL" },
  { value: "cpcl", label: "CPCL" },
  { value: "epl2", label: "EPL2" },
  { value: "escpos", label: "ESC/POS" }
]), nn = Object.freeze([
  { value: "G", label: "Angka 6 Lurus — Geometris" },
  { value: "DSEG14", label: "DSEG14 Classic" },
  { value: "D", label: "Monospace — ZPL D" },
  { value: "0", label: "Zebra Klasik — ZPL 0" }
]), G = Object.freeze({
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
}), je = [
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
function k(t = {}) {
  t = t && typeof t == "object" ? t : {};
  const i = { ...G };
  for (const e of je) {
    const n = Number(t[e.key]);
    t[e.key] !== "" && t[e.key] != null && Number.isFinite(n) && (i[e.key] = Math.min(e.max, Math.max(e.min, n)));
  }
  i.columns = Math.round(i.columns), i.nameLines = Math.round(i.nameLines), i.qzTimeout = Math.round(i.qzTimeout), i.dpi = [203, 300, 600].includes(Number(t.dpi)) ? Number(t.dpi) : 203, i.align = ["left", "center", "right"].includes(t.align) ? t.align : "left", i.font = ["G", "DSEG14", "D", "0"].includes(t.font) ? t.font : G.font, i.printMethod = ["qz", "rawbt", "browser"].includes(t.printMethod) ? t.printMethod : G.printMethod, i.rawbtLang = ["zpl", "tspl", "cpcl", "epl2", "escpos"].includes(t.rawbtLang) ? t.rawbtLang : G.rawbtLang;
  for (const e of ["showSku", "showMfg", "showExp", "showSequence", "showPrefix", "bold"])
    t[e] != null && (i[e] = t[e] === !0 || t[e] === 1);
  return i.printer = String(t.printer || "").slice(0, 200), i.footer = String(t.footer || "").slice(0, 100), i;
}
function rn(t = globalThis.localStorage) {
  try {
    const i = t?.getItem(Rt);
    if (!i) return null;
    const e = JSON.parse(i);
    return e && typeof e == "object" && !Array.isArray(e) ? k(e) : null;
  } catch {
    return null;
  }
}
function on(t, i = globalThis.localStorage) {
  const e = k(t);
  if (!i) throw new Error("Penyimpanan browser tidak tersedia.");
  return i.setItem(Rt, JSON.stringify(e)), e;
}
function sn(t = globalThis.localStorage) {
  if (!t) throw new Error("Penyimpanan browser tidak tersedia.");
  t.removeItem(Rt);
}
const ue = (t) => String(t ?? "").replace(/[&<>"']/g, (i) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[i]), Ge = (t) => String(t ?? "").replace(/[_^~\\]/g, (i) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[i]), Q = (t) => t ? String(t).slice(0, 10).split("-").reverse().map((i, e) => e === 2 ? i.slice(-2) : i).join("-") : "-", _ = (t, i) => Math.round(t * i.dpi / 25.4), an = Object.freeze({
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
function Y(t) {
  const i = t.dpi / 203, e = (a) => Math.round(a * i), n = _(t.margin, t), r = Math.round(t.fontSize * t.dpi / 72), o = Math.round(t.productFontSize * t.dpi / 72);
  return {
    unit: e,
    shift: n,
    size: r,
    productSize: o,
    column: _(t.width, t),
    gap: _(t.gap, t),
    height: _(t.height, t),
    qrX: Math.max(0, e(68) + n + _(t.leftX, t)),
    qrY: Math.max(0, e(32) + n + _(t.leftY, t)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * t.qrSize / G.qrSize * i))),
    textX: Math.max(0, e(192) + n + _(t.rightX, t)),
    textY: Math.max(0, e(32) + n + _(t.rightY, t)),
    sequenceX: Math.max(0, e(355) + n + _(t.rightX, t)),
    sequenceY: Math.max(0, e(28) + n + _(t.rightY, t)),
    fontRatio: r / 21,
    productRatio: o / 26
  };
}
function me(t, i) {
  return t.cornerFontSize > 0 ? Math.max(8, Math.round(t.cornerFontSize * t.dpi / 72)) : Math.round(18 * i.fontRatio);
}
function H(t, i, e, n) {
  const r = [], o = Math.round(18 * n.fontRatio), a = me(e, n), u = n.unit(40), s = e.cornerFontSize > 0 ? Math.max(u, Math.round(a * 2.6)) : u, c = Math.max(0, n.sequenceX + u - s);
  e.showSequence && r.push({ x: c, y: n.sequenceY, size: a, width: s, text: String(i), sequence: !0, lines: 1 });
  let h = n.textY;
  const g = (d, l, f = 1, w = {}) => r.push({ x: n.textX, y: h, size: l, text: d, lines: f, ...w });
  if (t.item_name_prefix) {
    const d = e.prefixFontSize > 0 ? Math.round(e.prefixFontSize * e.dpi / 72) : o;
    e.showPrefix && g(t.item_name_prefix, d), h += Math.round(20 * d / 18 * e.lineHeight), g(t.item_name_main || "", n.productSize, e.nameLines, { isProduct: !0 }), h += Math.round((28 * n.productRatio + n.productSize * (e.nameLines - 1)) * e.lineHeight);
  } else
    g(t.item_name_main || t.item_name || "", n.productSize, e.nameLines, { isProduct: !0 }), h += Math.round((30 * n.productRatio + n.productSize * (e.nameLines - 1)) * e.lineHeight);
  for (const [d, l] of [[e.showSku, `SKU : ${t.sku}`], [e.showMfg, `MFG : ${Q(t.manufacturing_date)}`], [e.showExp, `EXP : ${Q(t.expiry_date)}`]])
    d && g(l, n.size), h += Math.round(24 * n.fontRatio * e.lineHeight);
  return e.footer && g(e.footer, n.size), r;
}
function X(t, i, e) {
  if (t == null || t === "") return null;
  const n = Math.round(18 * e.fontRatio), r = me(i, e), o = Math.round(n * 2), a = Math.max(1, Math.round(n / 9)), u = Math.round((o - n) / 2), s = Math.min(r, Math.max(8, o - a * 2 - e.unit(2))), c = Math.round((o - s) / 2), h = Math.max(0, e.unit(8) + e.shift + _(i.leftX, i));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: h,
    boxX: h + e.unit(5),
    y: Math.max(0, e.unit(28) - u + e.shift + _(i.leftY, i)),
    w: o,
    h: o,
    border: a,
    size: s,
    pad: c,
    text: String(t)
  };
}
const J = (t) => {
  const i = String(t ?? ""), e = Ge(i);
  return `${e === i ? "" : "^FH_"}^FD${e}^FS
`;
};
function pe(t, i) {
  const e = Math.max(1, i.column - i.textX - i.shift);
  return t.textWidth > 0 ? Math.max(1, Math.min(e, _(t.textWidth, t))) : e;
}
const Ye = Object.freeze({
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
}), He = Object.freeze({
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
function le(t, i, e, n, r = !0, o = 1) {
  const a = String(t ?? "");
  if (!/^[0-9]+$/.test(a)) return null;
  const u = n === "DSEG14" ? He : Ye, s = u[0][0].length, c = u[0].length, h = Math.max(12, Math.round(i)), g = r ? Math.max(1, o) : 0, d = a.length > 1 ? Math.max(1, Math.round(2 * h / c)) : 0, l = Math.max(6, Math.round(s * h / c)), f = e > 0 ? Math.max(6, e - g) : 0, w = f > 0 ? Math.min(l, Math.max(5, Math.floor((f - d * (a.length - 1)) / a.length))) : l, R = w * a.length + d * (a.length - 1), b = R + g, A = Math.ceil(b / 8), C = A * h, p = w + d, P = (x, S) => {
    if (x < 0 || x >= R) return !1;
    const m = Math.floor(x / p), $ = x - m * p;
    if (m >= a.length || $ >= w) return !1;
    const M = Math.min(s - 1, Math.floor($ * s / w));
    return u[a[m]][S][M] === "#";
  };
  let y = "";
  for (let x = 0; x < h; x++) {
    const S = Math.min(c - 1, Math.floor(x * c / h));
    for (let m = 0; m < A; m++) {
      let $ = 0;
      for (let M = 0; M < 8; M++) {
        const E = m * 8 + M;
        E >= b || (P(E, S) || g > 0 && P(E - g, S)) && ($ |= 1 << 7 - M);
      }
      y += $.toString(16).padStart(2, "0").toUpperCase();
    }
  }
  return { width: b, height: h, gfa: `^GFA,${C},${C},${A},${y}^FS
` };
}
function ce(t, i, e, n) {
  if (n === "0") return { cmd: `^A0N,${t},${t}`, height: t };
  const r = String(i ?? "").length;
  if (t >= 34) {
    const o = Math.max(2, Math.round(t / 18));
    if (r * 12 * o <= e) return { cmd: `^ADN,${18 * o},${10 * o}`, height: 18 * o };
  }
  return t >= 26 && r * 16 <= e ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function Xe(t) {
  return t === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : t === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function Ve(t, i) {
  const e = k(i), n = Y(e), r = [], o = e.font === "G" || e.font === "DSEG14", a = (s, c, h, g, d) => {
    const l = (f) => `^FO${f},${c}^A0N,${h},${h}${g}${J(d)}`;
    return l(s) + (e.bold ? l(s + n.unit(1)) : "");
  }, u = (s, c) => {
    const h = s.sequence ? s.width || n.unit(40) : pe(e, n), g = e.textWidth > 0 || s.lines > 1 || e.align !== "left", d = s.sequence ? `^FB${h},1,0,R` : g ? `^FB${h},${s.lines},0,${{ left: "L", center: "C", right: "R" }[e.align]}` : "";
    if (s.sequence && o) {
      const l = n.unit(10), f = le(s.text, s.size, Math.max(10, h - l), e.font, e.bold, n.unit(1));
      if (f)
        return `^FO${Math.max(c, c + s.x + h - l - f.width)},${s.y}${f.gfa}`;
    }
    if (e.font !== "0" && s.sequence) {
      const l = ce(s.size, s.text, h, e.font), f = (w) => `^FO${w},${s.y}${l.cmd}${d}${J(s.text)}`;
      return f(c + s.x) + (e.bold ? f(c + s.x + n.unit(1)) : "");
    }
    return a(c + s.x, s.y, s.size, d, s.text);
  };
  for (let s = 0; s < t.labels.length; s += e.columns) {
    let c = `^XA
^PW${n.column * e.columns + n.gap * (e.columns - 1)}
^LL${n.height}
`;
    for (let h = 0; h < e.columns && s + h < t.labels.length; h++) {
      const g = t.labels[s + h], d = h * (n.column + n.gap), l = H(t, g.label_number ?? s + h + 1, e, n);
      l[0]?.sequence && (c += u(l.shift(), d));
      const f = X(g.adonan_ke ?? t.adonan_ke, e, n);
      if (f) {
        const w = `^FO${d + f.boxX},${f.y}^GB${f.w},${f.h},${f.border}^FS
`, R = Math.max(8, f.w - f.border * 2 - n.unit(4)), b = o ? le(f.text, f.size, R, e.font, e.bold, n.unit(1)) : null;
        if (b) {
          const A = d + f.boxX + Math.round((f.w - b.width) / 2), C = f.y + Math.round((f.h - b.height) / 2);
          c += w + `^FO${A},${C}${b.gfa}`;
        } else {
          const A = d + f.x, C = ce(f.size, f.text, f.w, e.font), p = (P) => `^FO${P},${f.y + f.pad}${C.cmd}^FB${f.w},1,0,C${J(f.text)}`;
          c += w + p(A) + (e.bold ? p(A + n.unit(1)) : "");
        }
      }
      c += `^FO${d + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${J(`QA,${g.qr_value}`)}`;
      for (const w of l) c += u(w, d);
    }
    r.push(c + `^XZ
`);
  }
  return r;
}
async function un(t, i) {
  const e = k(i), n = Y(e), r = (c) => c * 25.4 / e.dpi, o = Xe(e.font), a = e.font === "0" ? "" : `.num,.adonan{font-family:${o};font-variant-numeric:tabular-nums slashed-zero;font-weight:${e.bold ? 700 : 400}}`, u = [];
  for (let c = 0; c < t.labels.length; c += e.columns) {
    const h = await Promise.all(t.labels.slice(c, c + e.columns).map(async (g, d) => {
      const l = { errorCorrectionLevel: "Q", margin: 0 }, f = await ae.toString(g.qr_value, { ...l, type: "svg" }), w = ae.create(g.qr_value, l).modules.size * n.qrScale, R = H(t, g.label_number ?? c + d + 1, e, n).map((p) => {
        const P = p.sequence ? p.width || n.unit(40) : pe(e, n), y = p.lines > 1, x = y || !p.sequence && e.textWidth > 0, S = p.sequence && e.font !== "0" ? "label-text num" : "label-text", m = e.bold ? 700 : 400;
        return `<div class="${S}" style="left:${r(p.x)}mm;top:${r(p.y)}mm;font-size:${r(p.size)}mm;width:${r(P)}mm;text-align:${p.sequence ? "right" : e.align};font-weight:${m};white-space:${y ? "normal" : "nowrap"};${x ? `overflow-wrap:anywhere;max-height:${r(p.size * p.lines)}mm;overflow:hidden;` : ""}">${ue(p.text)}</div>`;
      }).join(""), b = X(g.adonan_ke ?? t.adonan_ke, e, n), A = (p) => `left:${r(p)}mm;top:${r(b.y)}mm;width:${r(b.w)}mm;height:${r(b.h)}mm`;
      return `<article>${b ? `<div class="adonan" style="${A(b.boxX)};border:${r(b.border)}mm solid #000"></div><div class="adonan" style="${A(e.font === "G" || e.font === "DSEG14" ? b.boxX : b.x)};font-size:${r(b.size)}mm;font-weight:${e.bold ? 700 : 400}">${ue(b.text)}</div>` : ""}<div class="qr" style="left:${r(n.qrX)}mm;top:${r(n.qrY)}mm;width:${r(w)}mm;height:${r(w)}mm">${f}</div>${R}</article>`;
    }));
    u.push(`<section>${h.join("")}</section>`);
  }
  const s = e.width * e.columns + e.gap * (e.columns - 1);
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
    @page{size:${s}mm ${e.height}mm;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:Arial,sans-serif;color:#000}
    section{width:${s}mm;height:${e.height}mm;display:flex;gap:${e.gap}mm;break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}
    article{width:${e.width}mm;height:${e.height}mm;position:relative;overflow:hidden;flex-shrink:0;background:white}
    .qr,.label-text,.adonan{position:absolute}.adonan{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;line-height:1}.qr svg{width:100%;height:100%;display:block}.label-text{font-family:Arial,sans-serif;font-weight:700;line-height:1;white-space:nowrap}${a}
    @media screen{body{background:#eee}section{margin-bottom:4px}}
    </style></head><body>${u.join("")}</body></html>`;
}
const $t = (t) => String(t ?? "").replace(/[\r\n]+/g, " ").replace(/"/g, '\\["]'), Bt = (t) => String(t ?? "").replace(/[\r\n]+/g, " ").trim(), At = (t) => String(t ?? "").replace(/[\r\n]+/g, " ").replace(/["\\]/g, " ");
function Ke(t, i) {
  const e = k(i), n = Y(e), r = Number((e.width * e.columns + e.gap * Math.max(0, e.columns - 1)).toFixed(2)), o = [];
  for (let a = 0; a < t.labels.length; a += e.columns) {
    const u = [`SIZE ${r} mm,${e.height} mm`, "GAP 2 mm,0 mm", "DIRECTION 1", "DENSITY 8", "CLS"];
    for (let s = 0; s < e.columns && a + s < t.labels.length; s++) {
      const c = t.labels[a + s], h = s * (n.column + n.gap), g = H(t, c.label_number ?? a + s + 1, e, n), d = X(c.adonan_ke ?? t.adonan_ke, e, n);
      if (d) {
        const l = h + d.boxX;
        u.push(`BOX ${l},${d.y},${l + d.w},${d.y + d.h},${d.border}`), u.push(`TEXT ${l + Math.max(4, Math.round((d.w - String(d.text).length * 12) / 2))},${d.y + Math.max(4, Math.round((d.h - 20) / 2))},"2",0,1,1,"${$t(d.text)}"`);
      }
      u.push(`QRCODE ${h + n.qrX},${n.qrY},Q,${Math.max(2, n.qrScale)},A,0,M2,S7,"${$t(c.qr_value)}"`);
      for (const l of g) {
        const f = l.isProduct ? "3" : (l.sequence, "2"), w = l.sequence ? Math.max(h, h + l.x + (l.width || n.unit(40)) - String(l.text).length * 12) : h + l.x;
        u.push(`TEXT ${w},${l.y},"${f}",0,1,1,"${$t(l.text)}"`);
      }
    }
    u.push("PRINT 1,1"), o.push(u.join(`\r
`) + `\r
`);
  }
  return o.join("");
}
function Je(t, i) {
  const e = k(i), n = Y(e), r = e.dpi === 300 ? 300 : 200, o = n.column * e.columns + n.gap * Math.max(0, e.columns - 1), a = [];
  for (let u = 0; u < t.labels.length; u += e.columns) {
    const s = [`! 0 ${r} ${r} ${n.height} 1`, `PW ${o}`];
    for (let c = 0; c < e.columns && u + c < t.labels.length; c++) {
      const h = t.labels[u + c], g = c * (n.column + n.gap), d = H(t, h.label_number ?? u + c + 1, e, n), l = X(h.adonan_ke ?? t.adonan_ke, e, n);
      if (l) {
        const f = g + l.boxX;
        s.push(`BOX ${f} ${l.y} ${f + l.w} ${l.y + l.h} ${l.border}`), s.push(`T 7 0 ${f + Math.max(4, Math.round((l.w - String(l.text).length * 12) / 2))} ${l.y + Math.max(4, Math.round((l.h - 20) / 2))} ${Bt(l.text)}`);
      }
      s.push(`B QR ${g + n.qrX} ${n.qrY} M 2 U ${Math.max(2, n.qrScale)}`), s.push(`QA,${Bt(h.qr_value)}`), s.push("ENDQR");
      for (const f of d) {
        const w = f.sequence ? Math.max(g, g + f.x + (f.width || n.unit(40)) - String(f.text).length * 12) : g + f.x;
        s.push(`T ${f.isProduct ? "7 0" : "0 2"} ${w} ${f.y} ${Bt(f.text)}`);
      }
    }
    s.push("FORM", "PRINT"), a.push(s.join(`\r
`) + `\r
`);
  }
  return a.join("");
}
function Qe(t, i) {
  const e = k(i), n = Y(e), r = n.column * e.columns + n.gap * Math.max(0, e.columns - 1), o = Math.round(2 * e.dpi / 25.4), a = [];
  for (let u = 0; u < t.labels.length; u += e.columns) {
    const s = ["", "N", `q${r}`, `Q${n.height},${o}`, "D8"];
    for (let c = 0; c < e.columns && u + c < t.labels.length; c++) {
      const h = t.labels[u + c], g = c * (n.column + n.gap), d = H(t, h.label_number ?? u + c + 1, e, n), l = X(h.adonan_ke ?? t.adonan_ke, e, n);
      if (l) {
        const f = g + l.boxX;
        s.push(`X${f},${l.y},${l.border},${f + l.w},${l.y + l.h}`), s.push(`A${f + Math.max(4, Math.round((l.w - String(l.text).length * 10) / 2))},${l.y + Math.max(4, Math.round((l.h - 18) / 2))},0,3,1,1,N,"${At(l.text)}"`);
      }
      s.push(`b${g + n.qrX},${n.qrY},Q,m2,s${Math.max(2, n.qrScale)},"${At(h.qr_value)}"`);
      for (const f of d) {
        const w = f.sequence ? Math.max(g, g + f.x + (f.width || n.unit(40)) - String(f.text).length * 10) : g + f.x;
        s.push(`A${w},${f.y},0,${f.isProduct ? 3 : 2},1,1,N,"${At(f.text)}"`);
      }
    }
    s.push("P1"), a.push(s.join(`\r
`) + `\r
`);
  }
  return a.join("");
}
function We(t, i) {
  const e = k(i), n = [], r = (...a) => a.forEach((u) => n.push(u & 255)), o = (a) => {
    const u = String(a ?? "").replace(/[^\x20-\x7e]/g, " ");
    for (let s = 0; s < u.length; s++) n.push(u.charCodeAt(s));
  };
  r(27, 64);
  for (let a = 0; a < t.labels.length; a++) {
    const u = t.labels[a], s = u.label_number ?? a + 1, c = u.adonan_ke ?? t.adonan_ke, h = [t.item_name_prefix, t.item_name_main || t.item_name].filter(Boolean).join(" ").slice(0, 32);
    r(27, 97, 1), r(27, 69, 1);
    const g = [c != null && c !== "" ? `[${c}]` : "", e.showSequence ? `#${s}` : ""].filter(Boolean).join("   ");
    g && (o(g), r(10)), h && (o(h), r(10)), r(27, 69, 0);
    const d = String(u.qr_value || "").replace(/[^\x20-\x7e]/g, "");
    if (d) {
      const l = d.length + 3;
      r(29, 40, 107, 4, 0, 49, 65, 50, 0), r(29, 40, 107, 3, 0, 49, 67, 6), r(29, 40, 107, 3, 0, 49, 69, 50), r(29, 40, 107, l & 255, l >> 8 & 255, 49, 80, 48), o(d), r(29, 40, 107, 3, 0, 49, 81, 48), r(10);
    }
    e.showSku && t.sku && (o(`SKU : ${t.sku}`), r(10)), e.showMfg && (o(`MFG : ${Q(t.manufacturing_date)}`), r(10)), e.showExp && (o(`EXP : ${Q(t.expiry_date)}`), r(10)), e.footer && (o(e.footer), r(10)), o("------------------------"), r(10);
  }
  return r(10, 10, 10), new Uint8Array(n);
}
function ln(t, i) {
  const e = k(i);
  return e.rawbtLang === "escpos" ? We(t, e) : e.rawbtLang === "tspl" ? Ke(t, e) : e.rawbtLang === "cpcl" ? Je(t, e) : e.rawbtLang === "epl2" ? Qe(t, e) : Ve(t, e).join("").trim();
}
export {
  G as L,
  an as S,
  xe as a,
  un as b,
  ln as c,
  Ve as d,
  je as e,
  tn as f,
  Ze as g,
  en as h,
  nn as i,
  rn as l,
  k as n,
  sn as r,
  on as s
};
