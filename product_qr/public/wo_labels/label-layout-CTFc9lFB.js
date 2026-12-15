function Me(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function tn(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var o = e.default;
  if (typeof o == "function") {
    var t = function n() {
      var r = !1;
      try {
        r = this instanceof n;
      } catch {
      }
      return r ? Reflect.construct(o, arguments, this.constructor) : o.apply(this, arguments);
    };
    t.prototype = o.prototype;
  } else t = {};
  return Object.defineProperty(t, "__esModule", { value: !0 }), Object.keys(e).forEach(function(n) {
    var r = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(t, n, r.get ? r : {
      enumerable: !0,
      get: function() {
        return e[n];
      }
    });
  }), t;
}
var U = {}, nt, Nt;
function Se() {
  return Nt || (Nt = 1, nt = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), nt;
}
var rt = {}, z = {}, kt;
function v() {
  if (kt) return z;
  kt = 1;
  let e;
  const o = [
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
  return z.getSymbolSize = function(n) {
    if (!n) throw new Error('"version" cannot be null or undefined');
    if (n < 1 || n > 40) throw new Error('"version" should be in range from 1 to 40');
    return n * 4 + 17;
  }, z.getSymbolTotalCodewords = function(n) {
    return o[n];
  }, z.getBCHDigit = function(t) {
    let n = 0;
    for (; t !== 0; )
      n++, t >>>= 1;
    return n;
  }, z.setToSJISFunction = function(n) {
    if (typeof n != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    e = n;
  }, z.isKanjiModeEnabled = function() {
    return typeof e < "u";
  }, z.toSJIS = function(n) {
    return e(n);
  }, z;
}
var ot = {}, It;
function Pt() {
  return It || (It = 1, (function(e) {
    e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 };
    function o(t) {
      if (typeof t != "string")
        throw new Error("Param is not a string");
      switch (t.toLowerCase()) {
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
          throw new Error("Unknown EC Level: " + t);
      }
    }
    e.isValid = function(n) {
      return n && typeof n.bit < "u" && n.bit >= 0 && n.bit < 4;
    }, e.from = function(n, r) {
      if (e.isValid(n))
        return n;
      try {
        return o(n);
      } catch {
        return r;
      }
    };
  })(ot)), ot;
}
var it, zt;
function Ee() {
  if (zt) return it;
  zt = 1;
  function e() {
    this.buffer = [], this.length = 0;
  }
  return e.prototype = {
    get: function(o) {
      const t = Math.floor(o / 8);
      return (this.buffer[t] >>> 7 - o % 8 & 1) === 1;
    },
    put: function(o, t) {
      for (let n = 0; n < t; n++)
        this.putBit((o >>> t - n - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(o) {
      const t = Math.floor(this.length / 8);
      this.buffer.length <= t && this.buffer.push(0), o && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
    }
  }, it = e, it;
}
var st, vt;
function Ce() {
  if (vt) return st;
  vt = 1;
  function e(o) {
    if (!o || o < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = o, this.data = new Uint8Array(o * o), this.reservedBit = new Uint8Array(o * o);
  }
  return e.prototype.set = function(o, t, n, r) {
    const i = o * this.size + t;
    this.data[i] = n, r && (this.reservedBit[i] = !0);
  }, e.prototype.get = function(o, t) {
    return this.data[o * this.size + t];
  }, e.prototype.xor = function(o, t, n) {
    this.data[o * this.size + t] ^= n;
  }, e.prototype.isReserved = function(o, t) {
    return this.reservedBit[o * this.size + t];
  }, st = e, st;
}
var at = {}, Dt;
function $e() {
  return Dt || (Dt = 1, (function(e) {
    const o = v().getSymbolSize;
    e.getRowColCoords = function(n) {
      if (n === 1) return [];
      const r = Math.floor(n / 7) + 2, i = o(n), a = i === 145 ? 26 : Math.ceil((i - 13) / (2 * r - 2)) * 2, u = [i - 7];
      for (let s = 1; s < r - 1; s++)
        u[s] = u[s - 1] - a;
      return u.push(6), u.reverse();
    }, e.getPositions = function(n) {
      const r = [], i = e.getRowColCoords(n), a = i.length;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          u === 0 && s === 0 || // top-left
          u === 0 && s === a - 1 || // bottom-left
          u === a - 1 && s === 0 || r.push([i[u], i[s]]);
      return r;
    };
  })(at)), at;
}
var ut = {}, Ft;
function Be() {
  if (Ft) return ut;
  Ft = 1;
  const e = v().getSymbolSize, o = 7;
  return ut.getPositions = function(n) {
    const r = e(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - o, 0],
      // bottom-left
      [0, r - o]
    ];
  }, ut;
}
var lt = {}, Ut;
function Te() {
  return Ut || (Ut = 1, (function(e) {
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
    const o = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    e.isValid = function(r) {
      return r != null && r !== "" && !isNaN(r) && r >= 0 && r <= 7;
    }, e.from = function(r) {
      return e.isValid(r) ? parseInt(r, 10) : void 0;
    }, e.getPenaltyN1 = function(r) {
      const i = r.size;
      let a = 0, u = 0, s = 0, f = null, h = null;
      for (let g = 0; g < i; g++) {
        u = s = 0, f = h = null;
        for (let p = 0; p < i; p++) {
          let l = r.get(g, p);
          l === f ? u++ : (u >= 5 && (a += o.N1 + (u - 5)), f = l, u = 1), l = r.get(p, g), l === h ? s++ : (s >= 5 && (a += o.N1 + (s - 5)), h = l, s = 1);
        }
        u >= 5 && (a += o.N1 + (u - 5)), s >= 5 && (a += o.N1 + (s - 5));
      }
      return a;
    }, e.getPenaltyN2 = function(r) {
      const i = r.size;
      let a = 0;
      for (let u = 0; u < i - 1; u++)
        for (let s = 0; s < i - 1; s++) {
          const f = r.get(u, s) + r.get(u, s + 1) + r.get(u + 1, s) + r.get(u + 1, s + 1);
          (f === 4 || f === 0) && a++;
        }
      return a * o.N2;
    }, e.getPenaltyN3 = function(r) {
      const i = r.size;
      let a = 0, u = 0, s = 0;
      for (let f = 0; f < i; f++) {
        u = s = 0;
        for (let h = 0; h < i; h++)
          u = u << 1 & 2047 | r.get(f, h), h >= 10 && (u === 1488 || u === 93) && a++, s = s << 1 & 2047 | r.get(h, f), h >= 10 && (s === 1488 || s === 93) && a++;
      }
      return a * o.N3;
    }, e.getPenaltyN4 = function(r) {
      let i = 0;
      const a = r.data.length;
      for (let s = 0; s < a; s++) i += r.data[s];
      return Math.abs(Math.ceil(i * 100 / a / 5) - 10) * o.N4;
    };
    function t(n, r, i) {
      switch (n) {
        case e.Patterns.PATTERN000:
          return (r + i) % 2 === 0;
        case e.Patterns.PATTERN001:
          return r % 2 === 0;
        case e.Patterns.PATTERN010:
          return i % 3 === 0;
        case e.Patterns.PATTERN011:
          return (r + i) % 3 === 0;
        case e.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(i / 3)) % 2 === 0;
        case e.Patterns.PATTERN101:
          return r * i % 2 + r * i % 3 === 0;
        case e.Patterns.PATTERN110:
          return (r * i % 2 + r * i % 3) % 2 === 0;
        case e.Patterns.PATTERN111:
          return (r * i % 3 + (r + i) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    e.applyMask = function(r, i) {
      const a = i.size;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          i.isReserved(s, u) || i.xor(s, u, t(r, s, u));
    }, e.getBestMask = function(r, i) {
      const a = Object.keys(e.Patterns).length;
      let u = 0, s = 1 / 0;
      for (let f = 0; f < a; f++) {
        i(f), e.applyMask(f, r);
        const h = e.getPenaltyN1(r) + e.getPenaltyN2(r) + e.getPenaltyN3(r) + e.getPenaltyN4(r);
        e.applyMask(f, r), h < s && (s = h, u = f);
      }
      return u;
    };
  })(lt)), lt;
}
var K = {}, Ot;
function he() {
  if (Ot) return K;
  Ot = 1;
  const e = Pt(), o = [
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
  ], t = [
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
  return K.getBlocksCount = function(r, i) {
    switch (i) {
      case e.L:
        return o[(r - 1) * 4 + 0];
      case e.M:
        return o[(r - 1) * 4 + 1];
      case e.Q:
        return o[(r - 1) * 4 + 2];
      case e.H:
        return o[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, K.getTotalCodewordsCount = function(r, i) {
    switch (i) {
      case e.L:
        return t[(r - 1) * 4 + 0];
      case e.M:
        return t[(r - 1) * 4 + 1];
      case e.Q:
        return t[(r - 1) * 4 + 2];
      case e.H:
        return t[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, K;
}
var ct = {}, G = {}, Gt;
function Ae() {
  if (Gt) return G;
  Gt = 1;
  const e = new Uint8Array(512), o = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let r = 0; r < 255; r++)
      e[r] = n, o[n] = r, n <<= 1, n & 256 && (n ^= 285);
    for (let r = 255; r < 512; r++)
      e[r] = e[r - 255];
  })(), G.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return o[n];
  }, G.exp = function(n) {
    return e[n];
  }, G.mul = function(n, r) {
    return n === 0 || r === 0 ? 0 : e[o[n] + o[r]];
  }, G;
}
var jt;
function Pe() {
  return jt || (jt = 1, (function(e) {
    const o = Ae();
    e.mul = function(n, r) {
      const i = new Uint8Array(n.length + r.length - 1);
      for (let a = 0; a < n.length; a++)
        for (let u = 0; u < r.length; u++)
          i[a + u] ^= o.mul(n[a], r[u]);
      return i;
    }, e.mod = function(n, r) {
      let i = new Uint8Array(n);
      for (; i.length - r.length >= 0; ) {
        const a = i[0];
        for (let s = 0; s < r.length; s++)
          i[s] ^= o.mul(r[s], a);
        let u = 0;
        for (; u < i.length && i[u] === 0; ) u++;
        i = i.slice(u);
      }
      return i;
    }, e.generateECPolynomial = function(n) {
      let r = new Uint8Array([1]);
      for (let i = 0; i < n; i++)
        r = e.mul(r, new Uint8Array([1, o.exp(i)]));
      return r;
    };
  })(ct)), ct;
}
var ft, Yt;
function Re() {
  if (Yt) return ft;
  Yt = 1;
  const e = Pe();
  function o(t) {
    this.genPoly = void 0, this.degree = t, this.degree && this.initialize(this.degree);
  }
  return o.prototype.initialize = function(n) {
    this.degree = n, this.genPoly = e.generateECPolynomial(this.degree);
  }, o.prototype.encode = function(n) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(n.length + this.degree);
    r.set(n);
    const i = e.mod(r, this.genPoly), a = this.degree - i.length;
    if (a > 0) {
      const u = new Uint8Array(this.degree);
      return u.set(i, a), u;
    }
    return i;
  }, ft = o, ft;
}
var ht = {}, dt = {}, gt = {}, Xt;
function de() {
  return Xt || (Xt = 1, gt.isValid = function(o) {
    return !isNaN(o) && o >= 1 && o <= 40;
  }), gt;
}
var q = {}, Ht;
function ge() {
  if (Ht) return q;
  Ht = 1;
  const e = "[0-9]+", o = "[A-Z $%*+\\-./:]+";
  let t = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  t = t.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + t + `)(?:.|[\r
]))+`;
  q.KANJI = new RegExp(t, "g"), q.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), q.BYTE = new RegExp(n, "g"), q.NUMERIC = new RegExp(e, "g"), q.ALPHANUMERIC = new RegExp(o, "g");
  const r = new RegExp("^" + t + "$"), i = new RegExp("^" + e + "$"), a = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return q.testKanji = function(s) {
    return r.test(s);
  }, q.testNumeric = function(s) {
    return i.test(s);
  }, q.testAlphanumeric = function(s) {
    return a.test(s);
  }, q;
}
var Vt;
function D() {
  return Vt || (Vt = 1, (function(e) {
    const o = de(), t = ge();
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
    }, e.getCharCountIndicator = function(i, a) {
      if (!i.ccBits) throw new Error("Invalid mode: " + i);
      if (!o.isValid(a))
        throw new Error("Invalid version: " + a);
      return a >= 1 && a < 10 ? i.ccBits[0] : a < 27 ? i.ccBits[1] : i.ccBits[2];
    }, e.getBestModeForData = function(i) {
      return t.testNumeric(i) ? e.NUMERIC : t.testAlphanumeric(i) ? e.ALPHANUMERIC : t.testKanji(i) ? e.KANJI : e.BYTE;
    }, e.toString = function(i) {
      if (i && i.id) return i.id;
      throw new Error("Invalid mode");
    }, e.isValid = function(i) {
      return i && i.bit && i.ccBits;
    };
    function n(r) {
      if (typeof r != "string")
        throw new Error("Param is not a string");
      switch (r.toLowerCase()) {
        case "numeric":
          return e.NUMERIC;
        case "alphanumeric":
          return e.ALPHANUMERIC;
        case "kanji":
          return e.KANJI;
        case "byte":
          return e.BYTE;
        default:
          throw new Error("Unknown mode: " + r);
      }
    }
    e.from = function(i, a) {
      if (e.isValid(i))
        return i;
      try {
        return n(i);
      } catch {
        return a;
      }
    };
  })(dt)), dt;
}
var Kt;
function _e() {
  return Kt || (Kt = 1, (function(e) {
    const o = v(), t = he(), n = Pt(), r = D(), i = de(), a = 7973, u = o.getBCHDigit(a);
    function s(p, l, c) {
      for (let b = 1; b <= 40; b++)
        if (l <= e.getCapacity(b, c, p))
          return b;
    }
    function f(p, l) {
      return r.getCharCountIndicator(p, l) + 4;
    }
    function h(p, l) {
      let c = 0;
      return p.forEach(function(b) {
        const A = f(b.mode, l);
        c += A + b.getBitsLength();
      }), c;
    }
    function g(p, l) {
      for (let c = 1; c <= 40; c++)
        if (h(p, c) <= e.getCapacity(c, l, r.MIXED))
          return c;
    }
    e.from = function(l, c) {
      return i.isValid(l) ? parseInt(l, 10) : c;
    }, e.getCapacity = function(l, c, b) {
      if (!i.isValid(l))
        throw new Error("Invalid QR Code version");
      typeof b > "u" && (b = r.BYTE);
      const A = o.getSymbolTotalCodewords(l), M = t.getTotalCodewordsCount(l, c), d = (A - M) * 8;
      if (b === r.MIXED) return d;
      const m = d - f(b, l);
      switch (b) {
        case r.NUMERIC:
          return Math.floor(m / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(m / 11 * 2);
        case r.KANJI:
          return Math.floor(m / 13);
        case r.BYTE:
        default:
          return Math.floor(m / 8);
      }
    }, e.getBestVersionForData = function(l, c) {
      let b;
      const A = n.from(c, n.M);
      if (Array.isArray(l)) {
        if (l.length > 1)
          return g(l, A);
        if (l.length === 0)
          return 1;
        b = l[0];
      } else
        b = l;
      return s(b.mode, b.getLength(), A);
    }, e.getEncodedBits = function(l) {
      if (!i.isValid(l) || l < 7)
        throw new Error("Invalid QR Code version");
      let c = l << 12;
      for (; o.getBCHDigit(c) - u >= 0; )
        c ^= a << o.getBCHDigit(c) - u;
      return l << 12 | c;
    };
  })(ht)), ht;
}
var mt = {}, Wt;
function qe() {
  if (Wt) return mt;
  Wt = 1;
  const e = v(), o = 1335, t = 21522, n = e.getBCHDigit(o);
  return mt.getEncodedBits = function(i, a) {
    const u = i.bit << 3 | a;
    let s = u << 10;
    for (; e.getBCHDigit(s) - n >= 0; )
      s ^= o << e.getBCHDigit(s) - n;
    return (u << 10 | s) ^ t;
  }, mt;
}
var pt = {}, bt, Jt;
function Le() {
  if (Jt) return bt;
  Jt = 1;
  const e = D();
  function o(t) {
    this.mode = e.NUMERIC, this.data = t.toString();
  }
  return o.getBitsLength = function(n) {
    return 10 * Math.floor(n / 3) + (n % 3 ? n % 3 * 3 + 1 : 0);
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(n) {
    let r, i, a;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      i = this.data.substr(r, 3), a = parseInt(i, 10), n.put(a, 10);
    const u = this.data.length - r;
    u > 0 && (i = this.data.substr(r), a = parseInt(i, 10), n.put(a, u * 3 + 1));
  }, bt = o, bt;
}
var yt, Qt;
function Ne() {
  if (Qt) return yt;
  Qt = 1;
  const e = D(), o = [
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
  function t(n) {
    this.mode = e.ALPHANUMERIC, this.data = n;
  }
  return t.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, t.prototype.getLength = function() {
    return this.data.length;
  }, t.prototype.getBitsLength = function() {
    return t.getBitsLength(this.data.length);
  }, t.prototype.write = function(r) {
    let i;
    for (i = 0; i + 2 <= this.data.length; i += 2) {
      let a = o.indexOf(this.data[i]) * 45;
      a += o.indexOf(this.data[i + 1]), r.put(a, 11);
    }
    this.data.length % 2 && r.put(o.indexOf(this.data[i]), 6);
  }, yt = t, yt;
}
var wt, Zt;
function ke() {
  if (Zt) return wt;
  Zt = 1;
  const e = D();
  function o(t) {
    this.mode = e.BYTE, typeof t == "string" ? this.data = new TextEncoder().encode(t) : this.data = new Uint8Array(t);
  }
  return o.getBitsLength = function(n) {
    return n * 8;
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(t) {
    for (let n = 0, r = this.data.length; n < r; n++)
      t.put(this.data[n], 8);
  }, wt = o, wt;
}
var xt, te;
function Ie() {
  if (te) return xt;
  te = 1;
  const e = D(), o = v();
  function t(n) {
    this.mode = e.KANJI, this.data = n;
  }
  return t.getBitsLength = function(r) {
    return r * 13;
  }, t.prototype.getLength = function() {
    return this.data.length;
  }, t.prototype.getBitsLength = function() {
    return t.getBitsLength(this.data.length);
  }, t.prototype.write = function(n) {
    let r;
    for (r = 0; r < this.data.length; r++) {
      let i = o.toSJIS(this.data[r]);
      if (i >= 33088 && i <= 40956)
        i -= 33088;
      else if (i >= 57408 && i <= 60351)
        i -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[r] + `
Make sure your charset is UTF-8`
        );
      i = (i >>> 8 & 255) * 192 + (i & 255), n.put(i, 13);
    }
  }, xt = t, xt;
}
var Mt = { exports: {} }, ee;
function ze() {
  return ee || (ee = 1, (function(e) {
    var o = {
      single_source_shortest_paths: function(t, n, r) {
        var i = {}, a = {};
        a[n] = 0;
        var u = o.PriorityQueue.make();
        u.push(n, 0);
        for (var s, f, h, g, p, l, c, b, A; !u.empty(); ) {
          s = u.pop(), f = s.value, g = s.cost, p = t[f] || {};
          for (h in p)
            p.hasOwnProperty(h) && (l = p[h], c = g + l, b = a[h], A = typeof a[h] > "u", (A || b > c) && (a[h] = c, u.push(h, c), i[h] = f));
        }
        if (typeof r < "u" && typeof a[r] > "u") {
          var M = ["Could not find a path from ", n, " to ", r, "."].join("");
          throw new Error(M);
        }
        return i;
      },
      extract_shortest_path_from_predecessor_list: function(t, n) {
        for (var r = [], i = n; i; )
          r.push(i), t[i], i = t[i];
        return r.reverse(), r;
      },
      find_path: function(t, n, r) {
        var i = o.single_source_shortest_paths(t, n, r);
        return o.extract_shortest_path_from_predecessor_list(
          i,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(t) {
          var n = o.PriorityQueue, r = {}, i;
          t = t || {};
          for (i in n)
            n.hasOwnProperty(i) && (r[i] = n[i]);
          return r.queue = [], r.sorter = t.sorter || n.default_sorter, r;
        },
        default_sorter: function(t, n) {
          return t.cost - n.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(t, n) {
          var r = { value: t, cost: n };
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
    e.exports = o;
  })(Mt)), Mt.exports;
}
var ne;
function ve() {
  return ne || (ne = 1, (function(e) {
    const o = D(), t = Le(), n = Ne(), r = ke(), i = Ie(), a = ge(), u = v(), s = ze();
    function f(M) {
      return unescape(encodeURIComponent(M)).length;
    }
    function h(M, d, m) {
      const w = [];
      let R;
      for (; (R = M.exec(m)) !== null; )
        w.push({
          data: R[0],
          index: R.index,
          mode: d,
          length: R[0].length
        });
      return w;
    }
    function g(M) {
      const d = h(a.NUMERIC, o.NUMERIC, M), m = h(a.ALPHANUMERIC, o.ALPHANUMERIC, M);
      let w, R;
      return u.isKanjiModeEnabled() ? (w = h(a.BYTE, o.BYTE, M), R = h(a.KANJI, o.KANJI, M)) : (w = h(a.BYTE_KANJI, o.BYTE, M), R = []), d.concat(m, w, R).sort(function(E, S) {
        return E.index - S.index;
      }).map(function(E) {
        return {
          data: E.data,
          mode: E.mode,
          length: E.length
        };
      });
    }
    function p(M, d) {
      switch (d) {
        case o.NUMERIC:
          return t.getBitsLength(M);
        case o.ALPHANUMERIC:
          return n.getBitsLength(M);
        case o.KANJI:
          return i.getBitsLength(M);
        case o.BYTE:
          return r.getBitsLength(M);
      }
    }
    function l(M) {
      return M.reduce(function(d, m) {
        const w = d.length - 1 >= 0 ? d[d.length - 1] : null;
        return w && w.mode === m.mode ? (d[d.length - 1].data += m.data, d) : (d.push(m), d);
      }, []);
    }
    function c(M) {
      const d = [];
      for (let m = 0; m < M.length; m++) {
        const w = M[m];
        switch (w.mode) {
          case o.NUMERIC:
            d.push([
              w,
              { data: w.data, mode: o.ALPHANUMERIC, length: w.length },
              { data: w.data, mode: o.BYTE, length: w.length }
            ]);
            break;
          case o.ALPHANUMERIC:
            d.push([
              w,
              { data: w.data, mode: o.BYTE, length: w.length }
            ]);
            break;
          case o.KANJI:
            d.push([
              w,
              { data: w.data, mode: o.BYTE, length: f(w.data) }
            ]);
            break;
          case o.BYTE:
            d.push([
              { data: w.data, mode: o.BYTE, length: f(w.data) }
            ]);
        }
      }
      return d;
    }
    function b(M, d) {
      const m = {}, w = { start: {} };
      let R = ["start"];
      for (let y = 0; y < M.length; y++) {
        const E = M[y], S = [];
        for (let x = 0; x < E.length; x++) {
          const $ = E[x], C = "" + y + x;
          S.push(C), m[C] = { node: $, lastCount: 0 }, w[C] = {};
          for (let T = 0; T < R.length; T++) {
            const B = R[T];
            m[B] && m[B].node.mode === $.mode ? (w[B][C] = p(m[B].lastCount + $.length, $.mode) - p(m[B].lastCount, $.mode), m[B].lastCount += $.length) : (m[B] && (m[B].lastCount = $.length), w[B][C] = p($.length, $.mode) + 4 + o.getCharCountIndicator($.mode, d));
          }
        }
        R = S;
      }
      for (let y = 0; y < R.length; y++)
        w[R[y]].end = 0;
      return { map: w, table: m };
    }
    function A(M, d) {
      let m;
      const w = o.getBestModeForData(M);
      if (m = o.from(d, w), m !== o.BYTE && m.bit < w.bit)
        throw new Error('"' + M + '" cannot be encoded with mode ' + o.toString(m) + `.
 Suggested mode is: ` + o.toString(w));
      switch (m === o.KANJI && !u.isKanjiModeEnabled() && (m = o.BYTE), m) {
        case o.NUMERIC:
          return new t(M);
        case o.ALPHANUMERIC:
          return new n(M);
        case o.KANJI:
          return new i(M);
        case o.BYTE:
          return new r(M);
      }
    }
    e.fromArray = function(d) {
      return d.reduce(function(m, w) {
        return typeof w == "string" ? m.push(A(w, null)) : w.data && m.push(A(w.data, w.mode)), m;
      }, []);
    }, e.fromString = function(d, m) {
      const w = g(d, u.isKanjiModeEnabled()), R = c(w), y = b(R, m), E = s.find_path(y.map, "start", "end"), S = [];
      for (let x = 1; x < E.length - 1; x++)
        S.push(y.table[E[x]].node);
      return e.fromArray(l(S));
    }, e.rawSplit = function(d) {
      return e.fromArray(
        g(d, u.isKanjiModeEnabled())
      );
    };
  })(pt)), pt;
}
var re;
function De() {
  if (re) return rt;
  re = 1;
  const e = v(), o = Pt(), t = Ee(), n = Ce(), r = $e(), i = Be(), a = Te(), u = he(), s = Re(), f = _e(), h = qe(), g = D(), p = ve();
  function l(y, E) {
    const S = y.size, x = i.getPositions(E);
    for (let $ = 0; $ < x.length; $++) {
      const C = x[$][0], T = x[$][1];
      for (let B = -1; B <= 7; B++)
        if (!(C + B <= -1 || S <= C + B))
          for (let P = -1; P <= 7; P++)
            T + P <= -1 || S <= T + P || (B >= 0 && B <= 6 && (P === 0 || P === 6) || P >= 0 && P <= 6 && (B === 0 || B === 6) || B >= 2 && B <= 4 && P >= 2 && P <= 4 ? y.set(C + B, T + P, !0, !0) : y.set(C + B, T + P, !1, !0));
    }
  }
  function c(y) {
    const E = y.size;
    for (let S = 8; S < E - 8; S++) {
      const x = S % 2 === 0;
      y.set(S, 6, x, !0), y.set(6, S, x, !0);
    }
  }
  function b(y, E) {
    const S = r.getPositions(E);
    for (let x = 0; x < S.length; x++) {
      const $ = S[x][0], C = S[x][1];
      for (let T = -2; T <= 2; T++)
        for (let B = -2; B <= 2; B++)
          T === -2 || T === 2 || B === -2 || B === 2 || T === 0 && B === 0 ? y.set($ + T, C + B, !0, !0) : y.set($ + T, C + B, !1, !0);
    }
  }
  function A(y, E) {
    const S = y.size, x = f.getEncodedBits(E);
    let $, C, T;
    for (let B = 0; B < 18; B++)
      $ = Math.floor(B / 3), C = B % 3 + S - 8 - 3, T = (x >> B & 1) === 1, y.set($, C, T, !0), y.set(C, $, T, !0);
  }
  function M(y, E, S) {
    const x = y.size, $ = h.getEncodedBits(E, S);
    let C, T;
    for (C = 0; C < 15; C++)
      T = ($ >> C & 1) === 1, C < 6 ? y.set(C, 8, T, !0) : C < 8 ? y.set(C + 1, 8, T, !0) : y.set(x - 15 + C, 8, T, !0), C < 8 ? y.set(8, x - C - 1, T, !0) : C < 9 ? y.set(8, 15 - C - 1 + 1, T, !0) : y.set(8, 15 - C - 1, T, !0);
    y.set(x - 8, 8, 1, !0);
  }
  function d(y, E) {
    const S = y.size;
    let x = -1, $ = S - 1, C = 7, T = 0;
    for (let B = S - 1; B > 0; B -= 2)
      for (B === 6 && B--; ; ) {
        for (let P = 0; P < 2; P++)
          if (!y.isReserved($, B - P)) {
            let I = !1;
            T < E.length && (I = (E[T] >>> C & 1) === 1), y.set($, B - P, I), C--, C === -1 && (T++, C = 7);
          }
        if ($ += x, $ < 0 || S <= $) {
          $ -= x, x = -x;
          break;
        }
      }
  }
  function m(y, E, S) {
    const x = new t();
    S.forEach(function(P) {
      x.put(P.mode.bit, 4), x.put(P.getLength(), g.getCharCountIndicator(P.mode, y)), P.write(x);
    });
    const $ = e.getSymbolTotalCodewords(y), C = u.getTotalCodewordsCount(y, E), T = ($ - C) * 8;
    for (x.getLengthInBits() + 4 <= T && x.put(0, 4); x.getLengthInBits() % 8 !== 0; )
      x.putBit(0);
    const B = (T - x.getLengthInBits()) / 8;
    for (let P = 0; P < B; P++)
      x.put(P % 2 ? 17 : 236, 8);
    return w(x, y, E);
  }
  function w(y, E, S) {
    const x = e.getSymbolTotalCodewords(E), $ = u.getTotalCodewordsCount(E, S), C = x - $, T = u.getBlocksCount(E, S), B = x % T, P = T - B, I = Math.floor(x / T), O = Math.floor(C / T), ye = O + 1, _t = I - O, we = new s(_t);
    let Q = 0;
    const V = new Array(T), qt = new Array(T);
    let Z = 0;
    const xe = new Uint8Array(y.buffer);
    for (let F = 0; F < T; F++) {
      const et = F < P ? O : ye;
      V[F] = xe.slice(Q, Q + et), qt[F] = we.encode(V[F]), Q += et, Z = Math.max(Z, et);
    }
    const tt = new Uint8Array(x);
    let Lt = 0, L, N;
    for (L = 0; L < Z; L++)
      for (N = 0; N < T; N++)
        L < V[N].length && (tt[Lt++] = V[N][L]);
    for (L = 0; L < _t; L++)
      for (N = 0; N < T; N++)
        tt[Lt++] = qt[N][L];
    return tt;
  }
  function R(y, E, S, x) {
    let $;
    if (Array.isArray(y))
      $ = p.fromArray(y);
    else if (typeof y == "string") {
      let I = E;
      if (!I) {
        const O = p.rawSplit(y);
        I = f.getBestVersionForData(O, S);
      }
      $ = p.fromString(y, I || 40);
    } else
      throw new Error("Invalid data");
    const C = f.getBestVersionForData($, S);
    if (!C)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!E)
      E = C;
    else if (E < C)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + C + `.
`
      );
    const T = m(E, S, $), B = e.getSymbolSize(E), P = new n(B);
    return l(P, E), c(P), b(P, E), M(P, S, 0), E >= 7 && A(P, E), d(P, T), isNaN(x) && (x = a.getBestMask(
      P,
      M.bind(null, P, S)
    )), a.applyMask(x, P), M(P, S, x), {
      modules: P,
      version: E,
      errorCorrectionLevel: S,
      maskPattern: x,
      segments: $
    };
  }
  return rt.create = function(E, S) {
    if (typeof E > "u" || E === "")
      throw new Error("No input text");
    let x = o.M, $, C;
    return typeof S < "u" && (x = o.from(S.errorCorrectionLevel, o.M), $ = f.from(S.version), C = a.from(S.maskPattern), S.toSJISFunc && e.setToSJISFunction(S.toSJISFunc)), R(E, $, x, C);
  }, rt;
}
var St = {}, Et = {}, oe;
function me() {
  return oe || (oe = 1, (function(e) {
    function o(t) {
      if (typeof t == "number" && (t = t.toString()), typeof t != "string")
        throw new Error("Color should be defined as hex string");
      let n = t.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8)
        throw new Error("Invalid hex color: " + t);
      (n.length === 3 || n.length === 4) && (n = Array.prototype.concat.apply([], n.map(function(i) {
        return [i, i];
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
    e.getOptions = function(n) {
      n || (n = {}), n.color || (n.color = {});
      const r = typeof n.margin > "u" || n.margin === null || n.margin < 0 ? 4 : n.margin, i = n.width && n.width >= 21 ? n.width : void 0, a = n.scale || 4;
      return {
        width: i,
        scale: i ? 4 : a,
        margin: r,
        color: {
          dark: o(n.color.dark || "#000000ff"),
          light: o(n.color.light || "#ffffffff")
        },
        type: n.type,
        rendererOpts: n.rendererOpts || {}
      };
    }, e.getScale = function(n, r) {
      return r.width && r.width >= n + r.margin * 2 ? r.width / (n + r.margin * 2) : r.scale;
    }, e.getImageWidth = function(n, r) {
      const i = e.getScale(n, r);
      return Math.floor((n + r.margin * 2) * i);
    }, e.qrToImageData = function(n, r, i) {
      const a = r.modules.size, u = r.modules.data, s = e.getScale(a, i), f = Math.floor((a + i.margin * 2) * s), h = i.margin * s, g = [i.color.light, i.color.dark];
      for (let p = 0; p < f; p++)
        for (let l = 0; l < f; l++) {
          let c = (p * f + l) * 4, b = i.color.light;
          if (p >= h && l >= h && p < f - h && l < f - h) {
            const A = Math.floor((p - h) / s), M = Math.floor((l - h) / s);
            b = g[u[A * a + M] ? 1 : 0];
          }
          n[c++] = b.r, n[c++] = b.g, n[c++] = b.b, n[c] = b.a;
        }
    };
  })(Et)), Et;
}
var ie;
function Fe() {
  return ie || (ie = 1, (function(e) {
    const o = me();
    function t(r, i, a) {
      r.clearRect(0, 0, i.width, i.height), i.style || (i.style = {}), i.height = a, i.width = a, i.style.height = a + "px", i.style.width = a + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    e.render = function(i, a, u) {
      let s = u, f = a;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), a || (f = n()), s = o.getOptions(s);
      const h = o.getImageWidth(i.modules.size, s), g = f.getContext("2d"), p = g.createImageData(h, h);
      return o.qrToImageData(p.data, i, s), t(g, f, h), g.putImageData(p, 0, 0), f;
    }, e.renderToDataURL = function(i, a, u) {
      let s = u;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), s || (s = {});
      const f = e.render(i, a, s), h = s.type || "image/png", g = s.rendererOpts || {};
      return f.toDataURL(h, g.quality);
    };
  })(St)), St;
}
var Ct = {}, se;
function Ue() {
  if (se) return Ct;
  se = 1;
  const e = me();
  function o(r, i) {
    const a = r.a / 255, u = i + '="' + r.hex + '"';
    return a < 1 ? u + " " + i + '-opacity="' + a.toFixed(2).slice(1) + '"' : u;
  }
  function t(r, i, a) {
    let u = r + i;
    return typeof a < "u" && (u += " " + a), u;
  }
  function n(r, i, a) {
    let u = "", s = 0, f = !1, h = 0;
    for (let g = 0; g < r.length; g++) {
      const p = Math.floor(g % i), l = Math.floor(g / i);
      !p && !f && (f = !0), r[g] ? (h++, g > 0 && p > 0 && r[g - 1] || (u += f ? t("M", p + a, 0.5 + l + a) : t("m", s, 0), s = 0, f = !1), p + 1 < i && r[g + 1] || (u += t("h", h), h = 0)) : s++;
    }
    return u;
  }
  return Ct.render = function(i, a, u) {
    const s = e.getOptions(a), f = i.modules.size, h = i.modules.data, g = f + s.margin * 2, p = s.color.light.a ? "<path " + o(s.color.light, "fill") + ' d="M0 0h' + g + "v" + g + 'H0z"/>' : "", l = "<path " + o(s.color.dark, "stroke") + ' d="' + n(h, f, s.margin) + '"/>', c = 'viewBox="0 0 ' + g + " " + g + '"', A = '<svg xmlns="http://www.w3.org/2000/svg" ' + (s.width ? 'width="' + s.width + '" height="' + s.width + '" ' : "") + c + ' shape-rendering="crispEdges">' + p + l + `</svg>
`;
    return typeof u == "function" && u(null, A), A;
  }, Ct;
}
var ae;
function Oe() {
  if (ae) return U;
  ae = 1;
  const e = Se(), o = De(), t = Fe(), n = Ue();
  function r(i, a, u, s, f) {
    const h = [].slice.call(arguments, 1), g = h.length, p = typeof h[g - 1] == "function";
    if (!p && !e())
      throw new Error("Callback required as last argument");
    if (p) {
      if (g < 2)
        throw new Error("Too few arguments provided");
      g === 2 ? (f = u, u = a, a = s = void 0) : g === 3 && (a.getContext && typeof f > "u" ? (f = s, s = void 0) : (f = s, s = u, u = a, a = void 0));
    } else {
      if (g < 1)
        throw new Error("Too few arguments provided");
      return g === 1 ? (u = a, a = s = void 0) : g === 2 && !a.getContext && (s = u, u = a, a = void 0), new Promise(function(l, c) {
        try {
          const b = o.create(u, s);
          l(i(b, a, s));
        } catch (b) {
          c(b);
        }
      });
    }
    try {
      const l = o.create(u, s);
      f(null, i(l, a, s));
    } catch (l) {
      f(l);
    }
  }
  return U.create = o.create, U.toCanvas = r.bind(null, t.render), U.toDataURL = r.bind(null, t.renderToDataURL), U.toString = r.bind(null, function(i, a, u) {
    return n.render(i, u);
  }), U;
}
var Ge = Oe();
const ue = /* @__PURE__ */ Me(Ge), Rt = "product_qr:wo_label_layout:v1", en = Object.freeze([
  { value: "qz", label: "QZ Tray" },
  { value: "rawbt", label: "RawBT Android" },
  { value: "browser", label: "Browser Print" }
]), nn = Object.freeze([
  { value: "zpl", label: "ZPL" },
  { value: "tspl", label: "TSPL" },
  { value: "cpcl", label: "CPCL" },
  { value: "epl2", label: "EPL2" },
  { value: "escpos", label: "ESC/POS" }
]), rn = Object.freeze([
  { value: "G", label: "Angka 6 Lurus — Geometris" },
  { value: "DSEG14", label: "DSEG14 Classic" },
  { value: "D", label: "Monospace — ZPL D" },
  { value: "0", label: "Zebra Klasik — ZPL 0" }
]), j = Object.freeze({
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
function k(e = {}) {
  e = e && typeof e == "object" ? e : {};
  const o = { ...j };
  for (const t of je) {
    const n = Number(e[t.key]);
    e[t.key] !== "" && e[t.key] != null && Number.isFinite(n) && (o[t.key] = Math.min(t.max, Math.max(t.min, n)));
  }
  o.columns = Math.round(o.columns), o.nameLines = Math.round(o.nameLines), o.qzTimeout = Math.round(o.qzTimeout), o.dpi = [203, 300, 600].includes(Number(e.dpi)) ? Number(e.dpi) : 203, o.align = ["left", "center", "right"].includes(e.align) ? e.align : "left", o.font = ["G", "DSEG14", "D", "0"].includes(e.font) ? e.font : j.font, o.printMethod = ["qz", "rawbt", "browser"].includes(e.printMethod) ? e.printMethod : j.printMethod, o.rawbtLang = ["zpl", "tspl", "cpcl", "epl2", "escpos"].includes(e.rawbtLang) ? e.rawbtLang : j.rawbtLang;
  for (const t of ["showSku", "showMfg", "showExp", "showSequence", "showPrefix", "bold"])
    e[t] != null && (o[t] = e[t] === !0 || e[t] === 1);
  return o.printer = String(e.printer || "").slice(0, 200), o.footer = String(e.footer || "").slice(0, 100), o;
}
function on(e = globalThis.localStorage) {
  try {
    const o = e?.getItem(Rt);
    if (!o) return null;
    const t = JSON.parse(o);
    return t && typeof t == "object" && !Array.isArray(t) ? k(t) : null;
  } catch {
    return null;
  }
}
function sn(e, o = globalThis.localStorage) {
  const t = k(e);
  if (!o) throw new Error("Penyimpanan browser tidak tersedia.");
  return o.setItem(Rt, JSON.stringify(t)), t;
}
function an(e = globalThis.localStorage) {
  if (!e) throw new Error("Penyimpanan browser tidak tersedia.");
  e.removeItem(Rt);
}
const le = (e) => String(e ?? "").replace(/[&<>"']/g, (o) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[o]), Ye = (e) => String(e ?? "").replace(/[_^~\\]/g, (o) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[o]), J = (e) => e ? String(e).slice(0, 10).split("-").reverse().map((o, t) => t === 2 ? o.slice(-2) : o).join("-") : "-", _ = (e, o) => Math.round(e * o.dpi / 25.4), un = Object.freeze({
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
function Y(e) {
  const o = e.dpi / 203, t = (a) => Math.round(a * o), n = _(e.margin, e), r = Math.round(e.fontSize * e.dpi / 72), i = Math.round(e.productFontSize * e.dpi / 72);
  return {
    unit: t,
    shift: n,
    size: r,
    productSize: i,
    column: _(e.width, e),
    gap: _(e.gap, e),
    height: _(e.height, e),
    qrX: Math.max(0, t(68) + n + _(e.leftX, e)),
    qrY: Math.max(0, t(32) + n + _(e.leftY, e)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * e.qrSize / j.qrSize * o))),
    textX: Math.max(0, t(192) + n + _(e.rightX, e)),
    textY: Math.max(0, t(32) + n + _(e.rightY, e)),
    sequenceX: Math.max(0, t(355) + n + _(e.rightX, e)),
    sequenceY: Math.max(0, t(28) + n + _(e.rightY, e)),
    fontRatio: r / 21,
    productRatio: i / 26
  };
}
function pe(e, o) {
  return e.cornerFontSize > 0 ? Math.max(8, Math.round(e.cornerFontSize * e.dpi / 72)) : Math.round(18 * o.fontRatio);
}
function X(e, o, t, n) {
  const r = [], i = Math.round(18 * n.fontRatio), a = pe(t, n), u = n.unit(40), s = t.cornerFontSize > 0 ? Math.max(u, Math.round(a * 2.6)) : u, f = Math.max(0, n.sequenceX + u - s);
  t.showSequence && r.push({ x: f, y: n.sequenceY, size: a, width: s, text: String(o), sequence: !0, lines: 1 });
  let h = n.textY;
  const g = (p, l, c = 1, b = {}) => r.push({ x: n.textX, y: h, size: l, text: p, lines: c, ...b });
  if (e.item_name_prefix) {
    const p = t.prefixFontSize > 0 ? Math.round(t.prefixFontSize * t.dpi / 72) : i;
    t.showPrefix && g(e.item_name_prefix, p), h += Math.round(20 * p / 18 * t.lineHeight), g(e.item_name_main || "", n.productSize, t.nameLines, { isProduct: !0 }), h += Math.round((28 * n.productRatio + n.productSize * (t.nameLines - 1)) * t.lineHeight);
  } else
    g(e.item_name_main || e.item_name || "", n.productSize, t.nameLines, { isProduct: !0 }), h += Math.round((30 * n.productRatio + n.productSize * (t.nameLines - 1)) * t.lineHeight);
  for (const [p, l] of [[t.showSku, `SKU : ${e.sku}`], [t.showMfg, `MFG : ${J(e.manufacturing_date)}`], [t.showExp, `EXP : ${J(e.expiry_date)}`]])
    p && g(l, n.size), h += Math.round(24 * n.fontRatio * t.lineHeight);
  return t.footer && g(t.footer, n.size), r;
}
function H(e, o, t) {
  if (e == null || e === "") return null;
  const n = Math.round(18 * t.fontRatio), r = pe(o, t), i = Math.round(n * 2), a = Math.max(1, Math.round(n / 9)), u = Math.round((i - n) / 2), s = Math.min(r, Math.max(8, i - a * 2 - t.unit(2))), f = Math.round((i - s) / 2), h = Math.max(0, t.unit(8) + t.shift + _(o.leftX, o));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: h,
    boxX: h + t.unit(5),
    y: Math.max(0, t.unit(28) - u + t.shift + _(o.leftY, o)),
    w: i,
    h: i,
    border: a,
    size: s,
    pad: f,
    text: String(e)
  };
}
const W = (e) => {
  const o = String(e ?? ""), t = Ye(o);
  return `${t === o ? "" : "^FH_"}^FD${t}^FS
`;
};
function be(e, o) {
  const t = Math.max(1, o.column - o.textX - o.shift);
  return e.textWidth > 0 ? Math.max(1, Math.min(t, _(e.textWidth, e))) : t;
}
const Xe = Object.freeze({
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
function At(e, o, t, n, r = !0, i = 1) {
  const a = String(e ?? "");
  if (!/^[0-9]+$/.test(a)) return null;
  const u = n === "DSEG14" ? He : Xe, s = u[0][0].length, f = u[0].length, h = Math.max(12, Math.round(o)), g = r ? Math.max(1, i) : 0, p = a.length > 1 ? Math.max(1, Math.round(2 * h / f)) : 0, l = Math.max(6, Math.round(s * h / f)), c = t > 0 ? Math.max(6, t - g) : 0, b = c > 0 ? Math.min(l, Math.max(5, Math.floor((c - p * (a.length - 1)) / a.length))) : l, A = b * a.length + p * (a.length - 1), M = A + g, d = Math.ceil(M / 8), m = new Uint8Array(d * h), w = b + p, R = (y, E) => {
    if (y < 0 || y >= A) return !1;
    const S = Math.floor(y / w), x = y - S * w;
    if (S >= a.length || x >= b) return !1;
    const $ = Math.min(s - 1, Math.floor(x * s / b));
    return u[a[S]][E][$] === "#";
  };
  for (let y = 0; y < h; y++) {
    const E = Math.min(f - 1, Math.floor(y * f / h));
    for (let S = 0; S < d; S++) {
      let x = 0;
      for (let $ = 0; $ < 8; $++) {
        const C = S * 8 + $;
        C >= M || (R(C, E) || g > 0 && R(C - g, E)) && (x |= 1 << 7 - $);
      }
      m[y * d + S] = x;
    }
  }
  return { width: M, height: h, bytesPerRow: d, bytes: m };
}
function ce(e, o, t, n, r = !0, i = 1) {
  const a = At(e, o, t, n, r, i);
  if (!a) return null;
  let u = "";
  for (let s = 0; s < a.bytes.length; s++)
    u += a.bytes[s].toString(16).padStart(2, "0").toUpperCase();
  return {
    width: a.width,
    height: a.height,
    gfa: `^GFA,${a.bytes.length},${a.bytes.length},${a.bytesPerRow},${u}^FS
`
  };
}
function fe(e, o, t, n) {
  if (n === "0") return { cmd: `^A0N,${e},${e}`, height: e };
  const r = String(o ?? "").length;
  if (e >= 34) {
    const i = Math.max(2, Math.round(e / 18));
    if (r * 12 * i <= t) return { cmd: `^ADN,${18 * i},${10 * i}`, height: 18 * i };
  }
  return e >= 26 && r * 16 <= t ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function Ve(e) {
  return e === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : e === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function Ke(e, o) {
  const t = k(o), n = Y(t), r = [], i = t.font === "G" || t.font === "DSEG14", a = (s, f, h, g, p) => {
    const l = (c) => `^FO${c},${f}^A0N,${h},${h}${g}${W(p)}`;
    return l(s) + (t.bold ? l(s + n.unit(1)) : "");
  }, u = (s, f) => {
    const h = s.sequence ? s.width || n.unit(40) : be(t, n), g = t.textWidth > 0 || s.lines > 1 || t.align !== "left", p = s.sequence ? `^FB${h},1,0,R` : g ? `^FB${h},${s.lines},0,${{ left: "L", center: "C", right: "R" }[t.align]}` : "";
    if (s.sequence && i) {
      const l = n.unit(10), c = ce(s.text, s.size, Math.max(10, h - l), t.font, t.bold, n.unit(1));
      if (c)
        return `^FO${Math.max(f, f + s.x + h - l - c.width)},${s.y}${c.gfa}`;
    }
    if (t.font !== "0" && s.sequence) {
      const l = fe(s.size, s.text, h, t.font), c = (b) => `^FO${b},${s.y}${l.cmd}${p}${W(s.text)}`;
      return c(f + s.x) + (t.bold ? c(f + s.x + n.unit(1)) : "");
    }
    return a(f + s.x, s.y, s.size, p, s.text);
  };
  for (let s = 0; s < e.labels.length; s += t.columns) {
    let f = `^XA
^PW${n.column * t.columns + n.gap * (t.columns - 1)}
^LL${n.height}
`;
    for (let h = 0; h < t.columns && s + h < e.labels.length; h++) {
      const g = e.labels[s + h], p = h * (n.column + n.gap), l = X(e, g.label_number ?? s + h + 1, t, n);
      l[0]?.sequence && (f += u(l.shift(), p));
      const c = H(g.adonan_ke ?? e.adonan_ke, t, n);
      if (c) {
        const b = `^FO${p + c.boxX},${c.y}^GB${c.w},${c.h},${c.border}^FS
`, A = Math.max(8, c.w - c.border * 2 - n.unit(4)), M = i ? ce(c.text, c.size, A, t.font, t.bold, n.unit(1)) : null;
        if (M) {
          const d = p + c.boxX + Math.round((c.w - M.width) / 2), m = c.y + Math.round((c.h - M.height) / 2);
          f += b + `^FO${d},${m}${M.gfa}`;
        } else {
          const d = p + c.x, m = fe(c.size, c.text, c.w, t.font), w = (R) => `^FO${R},${c.y + c.pad}${m.cmd}^FB${c.w},1,0,C${W(c.text)}`;
          f += b + w(d) + (t.bold ? w(d + n.unit(1)) : "");
        }
      }
      f += `^FO${p + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${W(`QA,${g.qr_value}`)}`;
      for (const b of l) f += u(b, p);
    }
    r.push(f + `^XZ
`);
  }
  return r;
}
async function ln(e, o) {
  const t = k(o), n = Y(t), r = (f) => f * 25.4 / t.dpi, i = Ve(t.font), a = t.font === "0" ? "" : `.num,.adonan{font-family:${i};font-variant-numeric:tabular-nums slashed-zero;font-weight:${t.bold ? 700 : 400}}`, u = [];
  for (let f = 0; f < e.labels.length; f += t.columns) {
    const h = await Promise.all(e.labels.slice(f, f + t.columns).map(async (g, p) => {
      const l = { errorCorrectionLevel: "Q", margin: 0 }, c = await ue.toString(g.qr_value, { ...l, type: "svg" }), b = ue.create(g.qr_value, l).modules.size * n.qrScale, A = X(e, g.label_number ?? f + p + 1, t, n).map((w) => {
        const R = w.sequence ? w.width || n.unit(40) : be(t, n), y = w.lines > 1, E = y || !w.sequence && t.textWidth > 0, S = w.sequence && t.font !== "0" ? "label-text num" : "label-text", x = t.bold ? 700 : 400;
        return `<div class="${S}" style="left:${r(w.x)}mm;top:${r(w.y)}mm;font-size:${r(w.size)}mm;width:${r(R)}mm;text-align:${w.sequence ? "right" : t.align};font-weight:${x};white-space:${y ? "normal" : "nowrap"};${E ? `overflow-wrap:anywhere;max-height:${r(w.size * w.lines)}mm;overflow:hidden;` : ""}">${le(w.text)}</div>`;
      }).join(""), M = H(g.adonan_ke ?? e.adonan_ke, t, n), d = (w) => `left:${r(w)}mm;top:${r(M.y)}mm;width:${r(M.w)}mm;height:${r(M.h)}mm`;
      return `<article>${M ? `<div class="adonan" style="${d(M.boxX)};border:${r(M.border)}mm solid #000"></div><div class="adonan" style="${d(t.font === "G" || t.font === "DSEG14" ? M.boxX : M.x)};font-size:${r(M.size)}mm;font-weight:${t.bold ? 700 : 400}">${le(M.text)}</div>` : ""}<div class="qr" style="left:${r(n.qrX)}mm;top:${r(n.qrY)}mm;width:${r(b)}mm;height:${r(b)}mm">${c}</div>${A}</article>`;
    }));
    u.push(`<section>${h.join("")}</section>`);
  }
  const s = t.width * t.columns + t.gap * (t.columns - 1);
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
    @page{size:${s}mm ${t.height}mm;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:Arial,sans-serif;color:#000}
    section{width:${s}mm;height:${t.height}mm;display:flex;gap:${t.gap}mm;break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}
    article{width:${t.width}mm;height:${t.height}mm;position:relative;overflow:hidden;flex-shrink:0;background:white}
    .qr,.label-text,.adonan{position:absolute}.adonan{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;line-height:1}.qr svg{width:100%;height:100%;display:block}.label-text{font-family:Arial,sans-serif;font-weight:700;line-height:1;white-space:nowrap}${a}
    @media screen{body{background:#eee}section{margin-bottom:4px}}
    </style></head><body>${u.join("")}</body></html>`;
}
const $t = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/"/g, '\\["]'), Bt = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").trim(), Tt = (e) => String(e ?? "").replace(/[\r\n]+/g, " ").replace(/["\\]/g, " ");
function We(e, o) {
  const t = k(o), n = Y(t), r = t.font === "G" || t.font === "DSEG14", i = Number((t.width * t.columns + t.gap * Math.max(0, t.columns - 1)).toFixed(2)), a = [], u = (l) => {
    const c = String(l ?? "").replace(/[^\x20-\x7e\r\n]/g, " ");
    for (let b = 0; b < c.length; b++) a.push(c.charCodeAt(b));
  }, s = (l) => u(`${l}\r
`), f = (l, c, b) => {
    u(`BITMAP ${l},${c},${b.bytesPerRow},${b.height},0,`);
    for (let A = 0; A < b.bytes.length; A++) a.push(~b.bytes[A] & 255);
    u(`\r
`);
  }, h = (l) => Math.max(5, Math.round(l * 72 / t.dpi)), g = (l, c, b, A, M = !1) => {
    const d = $t(A), m = n.unit(1);
    s(`TEXT ${l},${c},"0",0,${b},${b},"${d}"`), t.bold && (s(`TEXT ${l + m},${c},"0",0,${b},${b},"${d}"`), M && s(`TEXT ${l},${c + m},"0",0,${b},${b},"${d}"`));
  }, p = (l, c, b, A) => {
    const M = $t(A), d = n.unit(1), m = b >= 26 ? "3" : "2";
    s(`TEXT ${l},${c},"${m}",0,1,1,"${M}"`), t.bold && s(`TEXT ${l + d},${c},"${m}",0,1,1,"${M}"`);
  };
  for (let l = 0; l < e.labels.length; l += t.columns) {
    s(`SIZE ${i} mm,${t.height} mm`), s("GAP 2 mm,0 mm"), s("DIRECTION 1"), s("CLS");
    for (let c = 0; c < t.columns && l + c < e.labels.length; c++) {
      const b = e.labels[l + c], A = c * (n.column + n.gap), M = X(e, b.label_number ?? l + c + 1, t, n), d = H(b.adonan_ke ?? e.adonan_ke, t, n);
      if (d) {
        const m = A + d.boxX;
        s(`BOX ${m},${d.y},${m + d.w},${d.y + d.h},${d.border}`);
        const w = Math.max(8, d.w - d.border * 2 - n.unit(4)), R = r ? At(d.text, d.size, w, t.font, t.bold, n.unit(1)) : null;
        if (R) {
          const y = m + Math.round((d.w - R.width) / 2), E = d.y + Math.round((d.h - R.height) / 2);
          f(y, E, R);
        } else if (t.font === "0") {
          const y = h(d.size), E = Math.round(String(d.text).length * d.size * 0.55), S = m + Math.max(d.border + 2, Math.round((d.w - E) / 2)), x = d.y + Math.max(d.border + 2, Math.round((d.h - d.size) / 2));
          g(S, x, y, d.text);
        } else {
          const y = d.size >= 26 ? 16 : 12, E = d.size >= 26 ? 24 : 20, S = m + Math.max(d.border + 2, Math.round((d.w - String(d.text).length * y) / 2)), x = d.y + Math.max(d.border + 2, Math.round((d.h - E) / 2));
          p(S, x, d.size, d.text);
        }
      }
      s(`QRCODE ${A + n.qrX},${n.qrY},Q,${Math.max(2, n.qrScale)},A,0,M2,S7,"${$t(b.qr_value)}"`);
      for (const m of M)
        if (m.sequence) {
          const w = m.width || n.unit(40), R = n.unit(10), y = r ? At(m.text, m.size, Math.max(10, w - R), t.font, t.bold, n.unit(1)) : null;
          if (y) {
            const E = Math.max(A, A + m.x + w - R - y.width);
            f(E, m.y, y);
          } else if (t.font === "0") {
            const E = h(m.size), S = Math.round(String(m.text).length * m.size * 0.55), x = Math.max(A, A + m.x + w - R - S);
            g(x, m.y, E, m.text);
          } else {
            const E = m.size >= 26 ? 16 : 12, S = Math.max(A, A + m.x + w - R - String(m.text).length * E);
            p(S, m.y, m.size, m.text);
          }
        } else {
          const w = h(m.size), R = !m.isProduct && m.size >= n.size;
          g(A + m.x, m.y, w, m.text, R);
        }
    }
    s("PRINT 1,1");
  }
  return new Uint8Array(a);
}
function Je(e, o) {
  const t = k(o), n = Y(t), r = t.dpi === 300 ? 300 : 200, i = n.column * t.columns + n.gap * Math.max(0, t.columns - 1), a = [];
  for (let u = 0; u < e.labels.length; u += t.columns) {
    const s = [`! 0 ${r} ${r} ${n.height} 1`, `PW ${i}`];
    for (let f = 0; f < t.columns && u + f < e.labels.length; f++) {
      const h = e.labels[u + f], g = f * (n.column + n.gap), p = X(e, h.label_number ?? u + f + 1, t, n), l = H(h.adonan_ke ?? e.adonan_ke, t, n);
      if (l) {
        const c = g + l.boxX;
        s.push(`BOX ${c} ${l.y} ${c + l.w} ${l.y + l.h} ${l.border}`), s.push(`T 7 0 ${c + Math.max(4, Math.round((l.w - String(l.text).length * 12) / 2))} ${l.y + Math.max(4, Math.round((l.h - 20) / 2))} ${Bt(l.text)}`);
      }
      s.push(`B QR ${g + n.qrX} ${n.qrY} M 2 U ${Math.max(2, n.qrScale)}`), s.push(`QA,${Bt(h.qr_value)}`), s.push("ENDQR");
      for (const c of p) {
        const b = c.sequence ? Math.max(g, g + c.x + (c.width || n.unit(40)) - String(c.text).length * 12) : g + c.x;
        s.push(`T ${c.isProduct ? "7 0" : "0 2"} ${b} ${c.y} ${Bt(c.text)}`);
      }
    }
    s.push("FORM", "PRINT"), a.push(s.join(`\r
`) + `\r
`);
  }
  return a.join("");
}
function Qe(e, o) {
  const t = k(o), n = Y(t), r = n.column * t.columns + n.gap * Math.max(0, t.columns - 1), i = Math.round(2 * t.dpi / 25.4), a = [];
  for (let u = 0; u < e.labels.length; u += t.columns) {
    const s = ["", "N", `q${r}`, `Q${n.height},${i}`, "D8"];
    for (let f = 0; f < t.columns && u + f < e.labels.length; f++) {
      const h = e.labels[u + f], g = f * (n.column + n.gap), p = X(e, h.label_number ?? u + f + 1, t, n), l = H(h.adonan_ke ?? e.adonan_ke, t, n);
      if (l) {
        const c = g + l.boxX;
        s.push(`X${c},${l.y},${l.border},${c + l.w},${l.y + l.h}`), s.push(`A${c + Math.max(4, Math.round((l.w - String(l.text).length * 10) / 2))},${l.y + Math.max(4, Math.round((l.h - 18) / 2))},0,3,1,1,N,"${Tt(l.text)}"`);
      }
      s.push(`b${g + n.qrX},${n.qrY},Q,m2,s${Math.max(2, n.qrScale)},"${Tt(h.qr_value)}"`);
      for (const c of p) {
        const b = c.sequence ? Math.max(g, g + c.x + (c.width || n.unit(40)) - String(c.text).length * 10) : g + c.x;
        s.push(`A${b},${c.y},0,${c.isProduct ? 3 : 2},1,1,N,"${Tt(c.text)}"`);
      }
    }
    s.push("P1"), a.push(s.join(`\r
`) + `\r
`);
  }
  return a.join("");
}
function Ze(e, o) {
  const t = k(o), n = [], r = (...a) => a.forEach((u) => n.push(u & 255)), i = (a) => {
    const u = String(a ?? "").replace(/[^\x20-\x7e]/g, " ");
    for (let s = 0; s < u.length; s++) n.push(u.charCodeAt(s));
  };
  r(27, 64);
  for (let a = 0; a < e.labels.length; a++) {
    const u = e.labels[a], s = u.label_number ?? a + 1, f = u.adonan_ke ?? e.adonan_ke, h = [e.item_name_prefix, e.item_name_main || e.item_name].filter(Boolean).join(" ").slice(0, 32);
    r(27, 97, 1), r(27, 69, 1);
    const g = [f != null && f !== "" ? `[${f}]` : "", t.showSequence ? `#${s}` : ""].filter(Boolean).join("   ");
    g && (i(g), r(10)), h && (i(h), r(10)), r(27, 69, 0);
    const p = String(u.qr_value || "").replace(/[^\x20-\x7e]/g, "");
    if (p) {
      const l = p.length + 3;
      r(29, 40, 107, 4, 0, 49, 65, 50, 0), r(29, 40, 107, 3, 0, 49, 67, 6), r(29, 40, 107, 3, 0, 49, 69, 50), r(29, 40, 107, l & 255, l >> 8 & 255, 49, 80, 48), i(p), r(29, 40, 107, 3, 0, 49, 81, 48), r(10);
    }
    t.showSku && e.sku && (i(`SKU : ${e.sku}`), r(10)), t.showMfg && (i(`MFG : ${J(e.manufacturing_date)}`), r(10)), t.showExp && (i(`EXP : ${J(e.expiry_date)}`), r(10)), t.footer && (i(t.footer), r(10)), i("------------------------"), r(10);
  }
  return r(10, 10, 10), new Uint8Array(n);
}
function cn(e, o) {
  const t = k(o);
  return t.rawbtLang === "escpos" ? Ze(e, t) : t.rawbtLang === "tspl" ? We(e, t) : t.rawbtLang === "cpcl" ? Je(e, t) : t.rawbtLang === "epl2" ? Qe(e, t) : Ke(e, t).join("").trim();
}
export {
  j as L,
  un as S,
  Me as a,
  ln as b,
  cn as c,
  Ke as d,
  je as e,
  en as f,
  tn as g,
  nn as h,
  rn as i,
  on as l,
  k as n,
  an as r,
  sn as s
};
