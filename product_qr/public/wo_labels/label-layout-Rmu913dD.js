function ye(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Ye(t) {
  if (Object.prototype.hasOwnProperty.call(t, "__esModule")) return t;
  var o = t.default;
  if (typeof o == "function") {
    var e = function n() {
      var r = !1;
      try {
        r = this instanceof n;
      } catch {
      }
      return r ? Reflect.construct(o, arguments, this.constructor) : o.apply(this, arguments);
    };
    e.prototype = o.prototype;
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
var z = {}, Q, Rt;
function we() {
  return Rt || (Rt = 1, Q = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Q;
}
var W = {}, $ = {}, Tt;
function v() {
  if (Tt) return $;
  Tt = 1;
  let t;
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
  return $.getSymbolSize = function(n) {
    if (!n) throw new Error('"version" cannot be null or undefined');
    if (n < 1 || n > 40) throw new Error('"version" should be in range from 1 to 40');
    return n * 4 + 17;
  }, $.getSymbolTotalCodewords = function(n) {
    return o[n];
  }, $.getBCHDigit = function(e) {
    let n = 0;
    for (; e !== 0; )
      n++, e >>>= 1;
    return n;
  }, $.setToSJISFunction = function(n) {
    if (typeof n != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = n;
  }, $.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, $.toSJIS = function(n) {
    return t(n);
  }, $;
}
var Z = {}, Pt;
function Mt() {
  return Pt || (Pt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function o(e) {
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
        return o(n);
      } catch {
        return r;
      }
    };
  })(Z)), Z;
}
var tt, Nt;
function be() {
  if (Nt) return tt;
  Nt = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(o) {
      const e = Math.floor(o / 8);
      return (this.buffer[e] >>> 7 - o % 8 & 1) === 1;
    },
    put: function(o, e) {
      for (let n = 0; n < e; n++)
        this.putBit((o >>> e - n - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(o) {
      const e = Math.floor(this.length / 8);
      this.buffer.length <= e && this.buffer.push(0), o && (this.buffer[e] |= 128 >>> this.length % 8), this.length++;
    }
  }, tt = t, tt;
}
var et, kt;
function Ee() {
  if (kt) return et;
  kt = 1;
  function t(o) {
    if (!o || o < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = o, this.data = new Uint8Array(o * o), this.reservedBit = new Uint8Array(o * o);
  }
  return t.prototype.set = function(o, e, n, r) {
    const i = o * this.size + e;
    this.data[i] = n, r && (this.reservedBit[i] = !0);
  }, t.prototype.get = function(o, e) {
    return this.data[o * this.size + e];
  }, t.prototype.xor = function(o, e, n) {
    this.data[o * this.size + e] ^= n;
  }, t.prototype.isReserved = function(o, e) {
    return this.reservedBit[o * this.size + e];
  }, et = t, et;
}
var nt = {}, It;
function Me() {
  return It || (It = 1, (function(t) {
    const o = v().getSymbolSize;
    t.getRowColCoords = function(n) {
      if (n === 1) return [];
      const r = Math.floor(n / 7) + 2, i = o(n), a = i === 145 ? 26 : Math.ceil((i - 13) / (2 * r - 2)) * 2, u = [i - 7];
      for (let s = 1; s < r - 1; s++)
        u[s] = u[s - 1] - a;
      return u.push(6), u.reverse();
    }, t.getPositions = function(n) {
      const r = [], i = t.getRowColCoords(n), a = i.length;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          u === 0 && s === 0 || // top-left
          u === 0 && s === a - 1 || // bottom-left
          u === a - 1 && s === 0 || r.push([i[u], i[s]]);
      return r;
    };
  })(nt)), nt;
}
var rt = {}, _t;
function Se() {
  if (_t) return rt;
  _t = 1;
  const t = v().getSymbolSize, o = 7;
  return rt.getPositions = function(n) {
    const r = t(n);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - o, 0],
      // bottom-left
      [0, r - o]
    ];
  }, rt;
}
var ot = {}, qt;
function Ce() {
  return qt || (qt = 1, (function(t) {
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
    const o = {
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
      const i = r.size;
      let a = 0, u = 0, s = 0, l = null, c = null;
      for (let g = 0; g < i; g++) {
        u = s = 0, l = c = null;
        for (let d = 0; d < i; d++) {
          let f = r.get(g, d);
          f === l ? u++ : (u >= 5 && (a += o.N1 + (u - 5)), l = f, u = 1), f = r.get(d, g), f === c ? s++ : (s >= 5 && (a += o.N1 + (s - 5)), c = f, s = 1);
        }
        u >= 5 && (a += o.N1 + (u - 5)), s >= 5 && (a += o.N1 + (s - 5));
      }
      return a;
    }, t.getPenaltyN2 = function(r) {
      const i = r.size;
      let a = 0;
      for (let u = 0; u < i - 1; u++)
        for (let s = 0; s < i - 1; s++) {
          const l = r.get(u, s) + r.get(u, s + 1) + r.get(u + 1, s) + r.get(u + 1, s + 1);
          (l === 4 || l === 0) && a++;
        }
      return a * o.N2;
    }, t.getPenaltyN3 = function(r) {
      const i = r.size;
      let a = 0, u = 0, s = 0;
      for (let l = 0; l < i; l++) {
        u = s = 0;
        for (let c = 0; c < i; c++)
          u = u << 1 & 2047 | r.get(l, c), c >= 10 && (u === 1488 || u === 93) && a++, s = s << 1 & 2047 | r.get(c, l), c >= 10 && (s === 1488 || s === 93) && a++;
      }
      return a * o.N3;
    }, t.getPenaltyN4 = function(r) {
      let i = 0;
      const a = r.data.length;
      for (let s = 0; s < a; s++) i += r.data[s];
      return Math.abs(Math.ceil(i * 100 / a / 5) - 10) * o.N4;
    };
    function e(n, r, i) {
      switch (n) {
        case t.Patterns.PATTERN000:
          return (r + i) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return i % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + i) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(i / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * i % 2 + r * i % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * i % 2 + r * i % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * i % 3 + (r + i) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    t.applyMask = function(r, i) {
      const a = i.size;
      for (let u = 0; u < a; u++)
        for (let s = 0; s < a; s++)
          i.isReserved(s, u) || i.xor(s, u, e(r, s, u));
    }, t.getBestMask = function(r, i) {
      const a = Object.keys(t.Patterns).length;
      let u = 0, s = 1 / 0;
      for (let l = 0; l < a; l++) {
        i(l), t.applyMask(l, r);
        const c = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(l, r), c < s && (s = c, u = l);
      }
      return u;
    };
  })(ot)), ot;
}
var j = {}, Lt;
function ie() {
  if (Lt) return j;
  Lt = 1;
  const t = Mt(), o = [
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
  return j.getBlocksCount = function(r, i) {
    switch (i) {
      case t.L:
        return o[(r - 1) * 4 + 0];
      case t.M:
        return o[(r - 1) * 4 + 1];
      case t.Q:
        return o[(r - 1) * 4 + 2];
      case t.H:
        return o[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, j.getTotalCodewordsCount = function(r, i) {
    switch (i) {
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
  }, j;
}
var it = {}, O = {}, xt;
function Be() {
  if (xt) return O;
  xt = 1;
  const t = new Uint8Array(512), o = new Uint8Array(256);
  return (function() {
    let n = 1;
    for (let r = 0; r < 255; r++)
      t[r] = n, o[n] = r, n <<= 1, n & 256 && (n ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), O.log = function(n) {
    if (n < 1) throw new Error("log(" + n + ")");
    return o[n];
  }, O.exp = function(n) {
    return t[n];
  }, O.mul = function(n, r) {
    return n === 0 || r === 0 ? 0 : t[o[n] + o[r]];
  }, O;
}
var $t;
function Ae() {
  return $t || ($t = 1, (function(t) {
    const o = Be();
    t.mul = function(n, r) {
      const i = new Uint8Array(n.length + r.length - 1);
      for (let a = 0; a < n.length; a++)
        for (let u = 0; u < r.length; u++)
          i[a + u] ^= o.mul(n[a], r[u]);
      return i;
    }, t.mod = function(n, r) {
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
    }, t.generateECPolynomial = function(n) {
      let r = new Uint8Array([1]);
      for (let i = 0; i < n; i++)
        r = t.mul(r, new Uint8Array([1, o.exp(i)]));
      return r;
    };
  })(it)), it;
}
var st, vt;
function Re() {
  if (vt) return st;
  vt = 1;
  const t = Ae();
  function o(e) {
    this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
  }
  return o.prototype.initialize = function(n) {
    this.degree = n, this.genPoly = t.generateECPolynomial(this.degree);
  }, o.prototype.encode = function(n) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(n.length + this.degree);
    r.set(n);
    const i = t.mod(r, this.genPoly), a = this.degree - i.length;
    if (a > 0) {
      const u = new Uint8Array(this.degree);
      return u.set(i, a), u;
    }
    return i;
  }, st = o, st;
}
var at = {}, ut = {}, lt = {}, Dt;
function se() {
  return Dt || (Dt = 1, lt.isValid = function(o) {
    return !isNaN(o) && o >= 1 && o <= 40;
  }), lt;
}
var _ = {}, Ft;
function ae() {
  if (Ft) return _;
  Ft = 1;
  const t = "[0-9]+", o = "[A-Z $%*+\\-./:]+";
  let e = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  e = e.replace(/u/g, "\\u");
  const n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + e + `)(?:.|[\r
]))+`;
  _.KANJI = new RegExp(e, "g"), _.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), _.BYTE = new RegExp(n, "g"), _.NUMERIC = new RegExp(t, "g"), _.ALPHANUMERIC = new RegExp(o, "g");
  const r = new RegExp("^" + e + "$"), i = new RegExp("^" + t + "$"), a = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return _.testKanji = function(s) {
    return r.test(s);
  }, _.testNumeric = function(s) {
    return i.test(s);
  }, _.testAlphanumeric = function(s) {
    return a.test(s);
  }, _;
}
var zt;
function D() {
  return zt || (zt = 1, (function(t) {
    const o = se(), e = ae();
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
    }, t.getCharCountIndicator = function(i, a) {
      if (!i.ccBits) throw new Error("Invalid mode: " + i);
      if (!o.isValid(a))
        throw new Error("Invalid version: " + a);
      return a >= 1 && a < 10 ? i.ccBits[0] : a < 27 ? i.ccBits[1] : i.ccBits[2];
    }, t.getBestModeForData = function(i) {
      return e.testNumeric(i) ? t.NUMERIC : e.testAlphanumeric(i) ? t.ALPHANUMERIC : e.testKanji(i) ? t.KANJI : t.BYTE;
    }, t.toString = function(i) {
      if (i && i.id) return i.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(i) {
      return i && i.bit && i.ccBits;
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
    t.from = function(i, a) {
      if (t.isValid(i))
        return i;
      try {
        return n(i);
      } catch {
        return a;
      }
    };
  })(ut)), ut;
}
var Ut;
function Te() {
  return Ut || (Ut = 1, (function(t) {
    const o = v(), e = ie(), n = Mt(), r = D(), i = se(), a = 7973, u = o.getBCHDigit(a);
    function s(d, f, h) {
      for (let S = 1; S <= 40; S++)
        if (f <= t.getCapacity(S, h, d))
          return S;
    }
    function l(d, f) {
      return r.getCharCountIndicator(d, f) + 4;
    }
    function c(d, f) {
      let h = 0;
      return d.forEach(function(S) {
        const N = l(S.mode, f);
        h += N + S.getBitsLength();
      }), h;
    }
    function g(d, f) {
      for (let h = 1; h <= 40; h++)
        if (c(d, h) <= t.getCapacity(h, f, r.MIXED))
          return h;
    }
    t.from = function(f, h) {
      return i.isValid(f) ? parseInt(f, 10) : h;
    }, t.getCapacity = function(f, h, S) {
      if (!i.isValid(f))
        throw new Error("Invalid QR Code version");
      typeof S > "u" && (S = r.BYTE);
      const N = o.getSymbolTotalCodewords(f), y = e.getTotalCodewordsCount(f, h), T = (N - y) * 8;
      if (S === r.MIXED) return T;
      const B = T - l(S, f);
      switch (S) {
        case r.NUMERIC:
          return Math.floor(B / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(B / 11 * 2);
        case r.KANJI:
          return Math.floor(B / 13);
        case r.BYTE:
        default:
          return Math.floor(B / 8);
      }
    }, t.getBestVersionForData = function(f, h) {
      let S;
      const N = n.from(h, n.M);
      if (Array.isArray(f)) {
        if (f.length > 1)
          return g(f, N);
        if (f.length === 0)
          return 1;
        S = f[0];
      } else
        S = f;
      return s(S.mode, S.getLength(), N);
    }, t.getEncodedBits = function(f) {
      if (!i.isValid(f) || f < 7)
        throw new Error("Invalid QR Code version");
      let h = f << 12;
      for (; o.getBCHDigit(h) - u >= 0; )
        h ^= a << o.getBCHDigit(h) - u;
      return f << 12 | h;
    };
  })(at)), at;
}
var ct = {}, Ot;
function Pe() {
  if (Ot) return ct;
  Ot = 1;
  const t = v(), o = 1335, e = 21522, n = t.getBCHDigit(o);
  return ct.getEncodedBits = function(i, a) {
    const u = i.bit << 3 | a;
    let s = u << 10;
    for (; t.getBCHDigit(s) - n >= 0; )
      s ^= o << t.getBCHDigit(s) - n;
    return (u << 10 | s) ^ e;
  }, ct;
}
var ft = {}, ht, Gt;
function Ne() {
  if (Gt) return ht;
  Gt = 1;
  const t = D();
  function o(e) {
    this.mode = t.NUMERIC, this.data = e.toString();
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
  }, ht = o, ht;
}
var dt, jt;
function ke() {
  if (jt) return dt;
  jt = 1;
  const t = D(), o = [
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
    let i;
    for (i = 0; i + 2 <= this.data.length; i += 2) {
      let a = o.indexOf(this.data[i]) * 45;
      a += o.indexOf(this.data[i + 1]), r.put(a, 11);
    }
    this.data.length % 2 && r.put(o.indexOf(this.data[i]), 6);
  }, dt = e, dt;
}
var gt, Yt;
function Ie() {
  if (Yt) return gt;
  Yt = 1;
  const t = D();
  function o(e) {
    this.mode = t.BYTE, typeof e == "string" ? this.data = new TextEncoder().encode(e) : this.data = new Uint8Array(e);
  }
  return o.getBitsLength = function(n) {
    return n * 8;
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(e) {
    for (let n = 0, r = this.data.length; n < r; n++)
      e.put(this.data[n], 8);
  }, gt = o, gt;
}
var mt, Ht;
function _e() {
  if (Ht) return mt;
  Ht = 1;
  const t = D(), o = v();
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
  }, mt = e, mt;
}
var pt = { exports: {} }, Vt;
function qe() {
  return Vt || (Vt = 1, (function(t) {
    var o = {
      single_source_shortest_paths: function(e, n, r) {
        var i = {}, a = {};
        a[n] = 0;
        var u = o.PriorityQueue.make();
        u.push(n, 0);
        for (var s, l, c, g, d, f, h, S, N; !u.empty(); ) {
          s = u.pop(), l = s.value, g = s.cost, d = e[l] || {};
          for (c in d)
            d.hasOwnProperty(c) && (f = d[c], h = g + f, S = a[c], N = typeof a[c] > "u", (N || S > h) && (a[c] = h, u.push(c, h), i[c] = l));
        }
        if (typeof r < "u" && typeof a[r] > "u") {
          var y = ["Could not find a path from ", n, " to ", r, "."].join("");
          throw new Error(y);
        }
        return i;
      },
      extract_shortest_path_from_predecessor_list: function(e, n) {
        for (var r = [], i = n; i; )
          r.push(i), e[i], i = e[i];
        return r.reverse(), r;
      },
      find_path: function(e, n, r) {
        var i = o.single_source_shortest_paths(e, n, r);
        return o.extract_shortest_path_from_predecessor_list(
          i,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(e) {
          var n = o.PriorityQueue, r = {}, i;
          e = e || {};
          for (i in n)
            n.hasOwnProperty(i) && (r[i] = n[i]);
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
    t.exports = o;
  })(pt)), pt.exports;
}
var Kt;
function Le() {
  return Kt || (Kt = 1, (function(t) {
    const o = D(), e = Ne(), n = ke(), r = Ie(), i = _e(), a = ae(), u = v(), s = qe();
    function l(y) {
      return unescape(encodeURIComponent(y)).length;
    }
    function c(y, T, B) {
      const p = [];
      let k;
      for (; (k = y.exec(B)) !== null; )
        p.push({
          data: k[0],
          index: k.index,
          mode: T,
          length: k[0].length
        });
      return p;
    }
    function g(y) {
      const T = c(a.NUMERIC, o.NUMERIC, y), B = c(a.ALPHANUMERIC, o.ALPHANUMERIC, y);
      let p, k;
      return u.isKanjiModeEnabled() ? (p = c(a.BYTE, o.BYTE, y), k = c(a.KANJI, o.KANJI, y)) : (p = c(a.BYTE_KANJI, o.BYTE, y), k = []), T.concat(B, p, k).sort(function(b, M) {
        return b.index - M.index;
      }).map(function(b) {
        return {
          data: b.data,
          mode: b.mode,
          length: b.length
        };
      });
    }
    function d(y, T) {
      switch (T) {
        case o.NUMERIC:
          return e.getBitsLength(y);
        case o.ALPHANUMERIC:
          return n.getBitsLength(y);
        case o.KANJI:
          return i.getBitsLength(y);
        case o.BYTE:
          return r.getBitsLength(y);
      }
    }
    function f(y) {
      return y.reduce(function(T, B) {
        const p = T.length - 1 >= 0 ? T[T.length - 1] : null;
        return p && p.mode === B.mode ? (T[T.length - 1].data += B.data, T) : (T.push(B), T);
      }, []);
    }
    function h(y) {
      const T = [];
      for (let B = 0; B < y.length; B++) {
        const p = y[B];
        switch (p.mode) {
          case o.NUMERIC:
            T.push([
              p,
              { data: p.data, mode: o.ALPHANUMERIC, length: p.length },
              { data: p.data, mode: o.BYTE, length: p.length }
            ]);
            break;
          case o.ALPHANUMERIC:
            T.push([
              p,
              { data: p.data, mode: o.BYTE, length: p.length }
            ]);
            break;
          case o.KANJI:
            T.push([
              p,
              { data: p.data, mode: o.BYTE, length: l(p.data) }
            ]);
            break;
          case o.BYTE:
            T.push([
              { data: p.data, mode: o.BYTE, length: l(p.data) }
            ]);
        }
      }
      return T;
    }
    function S(y, T) {
      const B = {}, p = { start: {} };
      let k = ["start"];
      for (let w = 0; w < y.length; w++) {
        const b = y[w], M = [];
        for (let m = 0; m < b.length; m++) {
          const A = b[m], E = "" + w + m;
          M.push(E), B[E] = { node: A, lastCount: 0 }, p[E] = {};
          for (let C = 0; C < k.length; C++) {
            const R = k[C];
            B[R] && B[R].node.mode === A.mode ? (p[R][E] = d(B[R].lastCount + A.length, A.mode) - d(B[R].lastCount, A.mode), B[R].lastCount += A.length) : (B[R] && (B[R].lastCount = A.length), p[R][E] = d(A.length, A.mode) + 4 + o.getCharCountIndicator(A.mode, T));
          }
        }
        k = M;
      }
      for (let w = 0; w < k.length; w++)
        p[k[w]].end = 0;
      return { map: p, table: B };
    }
    function N(y, T) {
      let B;
      const p = o.getBestModeForData(y);
      if (B = o.from(T, p), B !== o.BYTE && B.bit < p.bit)
        throw new Error('"' + y + '" cannot be encoded with mode ' + o.toString(B) + `.
 Suggested mode is: ` + o.toString(p));
      switch (B === o.KANJI && !u.isKanjiModeEnabled() && (B = o.BYTE), B) {
        case o.NUMERIC:
          return new e(y);
        case o.ALPHANUMERIC:
          return new n(y);
        case o.KANJI:
          return new i(y);
        case o.BYTE:
          return new r(y);
      }
    }
    t.fromArray = function(T) {
      return T.reduce(function(B, p) {
        return typeof p == "string" ? B.push(N(p, null)) : p.data && B.push(N(p.data, p.mode)), B;
      }, []);
    }, t.fromString = function(T, B) {
      const p = g(T, u.isKanjiModeEnabled()), k = h(p), w = S(k, B), b = s.find_path(w.map, "start", "end"), M = [];
      for (let m = 1; m < b.length - 1; m++)
        M.push(w.table[b[m]].node);
      return t.fromArray(f(M));
    }, t.rawSplit = function(T) {
      return t.fromArray(
        g(T, u.isKanjiModeEnabled())
      );
    };
  })(ft)), ft;
}
var Jt;
function xe() {
  if (Jt) return W;
  Jt = 1;
  const t = v(), o = Mt(), e = be(), n = Ee(), r = Me(), i = Se(), a = Ce(), u = ie(), s = Re(), l = Te(), c = Pe(), g = D(), d = Le();
  function f(w, b) {
    const M = w.size, m = i.getPositions(b);
    for (let A = 0; A < m.length; A++) {
      const E = m[A][0], C = m[A][1];
      for (let R = -1; R <= 7; R++)
        if (!(E + R <= -1 || M <= E + R))
          for (let P = -1; P <= 7; P++)
            C + P <= -1 || M <= C + P || (R >= 0 && R <= 6 && (P === 0 || P === 6) || P >= 0 && P <= 6 && (R === 0 || R === 6) || R >= 2 && R <= 4 && P >= 2 && P <= 4 ? w.set(E + R, C + P, !0, !0) : w.set(E + R, C + P, !1, !0));
    }
  }
  function h(w) {
    const b = w.size;
    for (let M = 8; M < b - 8; M++) {
      const m = M % 2 === 0;
      w.set(M, 6, m, !0), w.set(6, M, m, !0);
    }
  }
  function S(w, b) {
    const M = r.getPositions(b);
    for (let m = 0; m < M.length; m++) {
      const A = M[m][0], E = M[m][1];
      for (let C = -2; C <= 2; C++)
        for (let R = -2; R <= 2; R++)
          C === -2 || C === 2 || R === -2 || R === 2 || C === 0 && R === 0 ? w.set(A + C, E + R, !0, !0) : w.set(A + C, E + R, !1, !0);
    }
  }
  function N(w, b) {
    const M = w.size, m = l.getEncodedBits(b);
    let A, E, C;
    for (let R = 0; R < 18; R++)
      A = Math.floor(R / 3), E = R % 3 + M - 8 - 3, C = (m >> R & 1) === 1, w.set(A, E, C, !0), w.set(E, A, C, !0);
  }
  function y(w, b, M) {
    const m = w.size, A = c.getEncodedBits(b, M);
    let E, C;
    for (E = 0; E < 15; E++)
      C = (A >> E & 1) === 1, E < 6 ? w.set(E, 8, C, !0) : E < 8 ? w.set(E + 1, 8, C, !0) : w.set(m - 15 + E, 8, C, !0), E < 8 ? w.set(8, m - E - 1, C, !0) : E < 9 ? w.set(8, 15 - E - 1 + 1, C, !0) : w.set(8, 15 - E - 1, C, !0);
    w.set(m - 8, 8, 1, !0);
  }
  function T(w, b) {
    const M = w.size;
    let m = -1, A = M - 1, E = 7, C = 0;
    for (let R = M - 1; R > 0; R -= 2)
      for (R === 6 && R--; ; ) {
        for (let P = 0; P < 2; P++)
          if (!w.isReserved(A, R - P)) {
            let x = !1;
            C < b.length && (x = (b[C] >>> E & 1) === 1), w.set(A, R - P, x), E--, E === -1 && (C++, E = 7);
          }
        if (A += m, A < 0 || M <= A) {
          A -= m, m = -m;
          break;
        }
      }
  }
  function B(w, b, M) {
    const m = new e();
    M.forEach(function(P) {
      m.put(P.mode.bit, 4), m.put(P.getLength(), g.getCharCountIndicator(P.mode, w)), P.write(m);
    });
    const A = t.getSymbolTotalCodewords(w), E = u.getTotalCodewordsCount(w, b), C = (A - E) * 8;
    for (m.getLengthInBits() + 4 <= C && m.put(0, 4); m.getLengthInBits() % 8 !== 0; )
      m.putBit(0);
    const R = (C - m.getLengthInBits()) / 8;
    for (let P = 0; P < R; P++)
      m.put(P % 2 ? 17 : 236, 8);
    return p(m, w, b);
  }
  function p(w, b, M) {
    const m = t.getSymbolTotalCodewords(b), A = u.getTotalCodewordsCount(b, M), E = m - A, C = u.getBlocksCount(b, M), R = m % C, P = C - R, x = Math.floor(m / C), U = Math.floor(E / C), ge = U + 1, Ct = x - U, me = new s(Ct);
    let V = 0;
    const G = new Array(C), Bt = new Array(C);
    let K = 0;
    const pe = new Uint8Array(w.buffer);
    for (let F = 0; F < C; F++) {
      const X = F < P ? U : ge;
      G[F] = pe.slice(V, V + X), Bt[F] = me.encode(G[F]), V += X, K = Math.max(K, X);
    }
    const J = new Uint8Array(m);
    let At = 0, q, L;
    for (q = 0; q < K; q++)
      for (L = 0; L < C; L++)
        q < G[L].length && (J[At++] = G[L][q]);
    for (q = 0; q < Ct; q++)
      for (L = 0; L < C; L++)
        J[At++] = Bt[L][q];
    return J;
  }
  function k(w, b, M, m) {
    let A;
    if (Array.isArray(w))
      A = d.fromArray(w);
    else if (typeof w == "string") {
      let x = b;
      if (!x) {
        const U = d.rawSplit(w);
        x = l.getBestVersionForData(U, M);
      }
      A = d.fromString(w, x || 40);
    } else
      throw new Error("Invalid data");
    const E = l.getBestVersionForData(A, M);
    if (!E)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!b)
      b = E;
    else if (b < E)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + E + `.
`
      );
    const C = B(b, M, A), R = t.getSymbolSize(b), P = new n(R);
    return f(P, b), h(P), S(P, b), y(P, M, 0), b >= 7 && N(P, b), T(P, C), isNaN(m) && (m = a.getBestMask(
      P,
      y.bind(null, P, M)
    )), a.applyMask(m, P), y(P, M, m), {
      modules: P,
      version: b,
      errorCorrectionLevel: M,
      maskPattern: m,
      segments: A
    };
  }
  return W.create = function(b, M) {
    if (typeof b > "u" || b === "")
      throw new Error("No input text");
    let m = o.M, A, E;
    return typeof M < "u" && (m = o.from(M.errorCorrectionLevel, o.M), A = l.from(M.version), E = a.from(M.maskPattern), M.toSJISFunc && t.setToSJISFunction(M.toSJISFunc)), k(b, A, m, E);
  }, W;
}
var yt = {}, wt = {}, Xt;
function ue() {
  return Xt || (Xt = 1, (function(t) {
    function o(e) {
      if (typeof e == "number" && (e = e.toString()), typeof e != "string")
        throw new Error("Color should be defined as hex string");
      let n = e.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8)
        throw new Error("Invalid hex color: " + e);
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
    t.getOptions = function(n) {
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
    }, t.getScale = function(n, r) {
      return r.width && r.width >= n + r.margin * 2 ? r.width / (n + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(n, r) {
      const i = t.getScale(n, r);
      return Math.floor((n + r.margin * 2) * i);
    }, t.qrToImageData = function(n, r, i) {
      const a = r.modules.size, u = r.modules.data, s = t.getScale(a, i), l = Math.floor((a + i.margin * 2) * s), c = i.margin * s, g = [i.color.light, i.color.dark];
      for (let d = 0; d < l; d++)
        for (let f = 0; f < l; f++) {
          let h = (d * l + f) * 4, S = i.color.light;
          if (d >= c && f >= c && d < l - c && f < l - c) {
            const N = Math.floor((d - c) / s), y = Math.floor((f - c) / s);
            S = g[u[N * a + y] ? 1 : 0];
          }
          n[h++] = S.r, n[h++] = S.g, n[h++] = S.b, n[h] = S.a;
        }
    };
  })(wt)), wt;
}
var Qt;
function $e() {
  return Qt || (Qt = 1, (function(t) {
    const o = ue();
    function e(r, i, a) {
      r.clearRect(0, 0, i.width, i.height), i.style || (i.style = {}), i.height = a, i.width = a, i.style.height = a + "px", i.style.width = a + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(i, a, u) {
      let s = u, l = a;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), a || (l = n()), s = o.getOptions(s);
      const c = o.getImageWidth(i.modules.size, s), g = l.getContext("2d"), d = g.createImageData(c, c);
      return o.qrToImageData(d.data, i, s), e(g, l, c), g.putImageData(d, 0, 0), l;
    }, t.renderToDataURL = function(i, a, u) {
      let s = u;
      typeof s > "u" && (!a || !a.getContext) && (s = a, a = void 0), s || (s = {});
      const l = t.render(i, a, s), c = s.type || "image/png", g = s.rendererOpts || {};
      return l.toDataURL(c, g.quality);
    };
  })(yt)), yt;
}
var bt = {}, Wt;
function ve() {
  if (Wt) return bt;
  Wt = 1;
  const t = ue();
  function o(r, i) {
    const a = r.a / 255, u = i + '="' + r.hex + '"';
    return a < 1 ? u + " " + i + '-opacity="' + a.toFixed(2).slice(1) + '"' : u;
  }
  function e(r, i, a) {
    let u = r + i;
    return typeof a < "u" && (u += " " + a), u;
  }
  function n(r, i, a) {
    let u = "", s = 0, l = !1, c = 0;
    for (let g = 0; g < r.length; g++) {
      const d = Math.floor(g % i), f = Math.floor(g / i);
      !d && !l && (l = !0), r[g] ? (c++, g > 0 && d > 0 && r[g - 1] || (u += l ? e("M", d + a, 0.5 + f + a) : e("m", s, 0), s = 0, l = !1), d + 1 < i && r[g + 1] || (u += e("h", c), c = 0)) : s++;
    }
    return u;
  }
  return bt.render = function(i, a, u) {
    const s = t.getOptions(a), l = i.modules.size, c = i.modules.data, g = l + s.margin * 2, d = s.color.light.a ? "<path " + o(s.color.light, "fill") + ' d="M0 0h' + g + "v" + g + 'H0z"/>' : "", f = "<path " + o(s.color.dark, "stroke") + ' d="' + n(c, l, s.margin) + '"/>', h = 'viewBox="0 0 ' + g + " " + g + '"', N = '<svg xmlns="http://www.w3.org/2000/svg" ' + (s.width ? 'width="' + s.width + '" height="' + s.width + '" ' : "") + h + ' shape-rendering="crispEdges">' + d + f + `</svg>
`;
    return typeof u == "function" && u(null, N), N;
  }, bt;
}
var Zt;
function De() {
  if (Zt) return z;
  Zt = 1;
  const t = we(), o = xe(), e = $e(), n = ve();
  function r(i, a, u, s, l) {
    const c = [].slice.call(arguments, 1), g = c.length, d = typeof c[g - 1] == "function";
    if (!d && !t())
      throw new Error("Callback required as last argument");
    if (d) {
      if (g < 2)
        throw new Error("Too few arguments provided");
      g === 2 ? (l = u, u = a, a = s = void 0) : g === 3 && (a.getContext && typeof l > "u" ? (l = s, s = void 0) : (l = s, s = u, u = a, a = void 0));
    } else {
      if (g < 1)
        throw new Error("Too few arguments provided");
      return g === 1 ? (u = a, a = s = void 0) : g === 2 && !a.getContext && (s = u, u = a, a = void 0), new Promise(function(f, h) {
        try {
          const S = o.create(u, s);
          f(i(S, a, s));
        } catch (S) {
          h(S);
        }
      });
    }
    try {
      const f = o.create(u, s);
      l(null, i(f, a, s));
    } catch (f) {
      l(f);
    }
  }
  return z.create = o.create, z.toCanvas = r.bind(null, e.render), z.toDataURL = r.bind(null, e.renderToDataURL), z.toString = r.bind(null, function(i, a, u) {
    return n.render(i, u);
  }), z;
}
var Fe = De();
const te = /* @__PURE__ */ ye(Fe), St = "product_qr:wo_label_layout:v1", He = Object.freeze([
  { value: "G", label: "Angka 6 Lurus — Geometris" },
  { value: "DSEG14", label: "DSEG14 Classic" },
  { value: "D", label: "Monospace — ZPL D" },
  { value: "0", label: "Zebra Klasik — ZPL 0" }
]), Et = Object.freeze({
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
}), ze = [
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
function H(t = {}) {
  t = t && typeof t == "object" ? t : {};
  const o = { ...Et };
  for (const e of ze) {
    const n = Number(t[e.key]);
    t[e.key] !== "" && t[e.key] != null && Number.isFinite(n) && (o[e.key] = Math.min(e.max, Math.max(e.min, n)));
  }
  o.columns = Math.round(o.columns), o.nameLines = Math.round(o.nameLines), o.qzTimeout = Math.round(o.qzTimeout), o.dpi = [203, 300, 600].includes(Number(t.dpi)) ? Number(t.dpi) : 203, o.align = ["left", "center", "right"].includes(t.align) ? t.align : "left", o.font = ["G", "DSEG14", "D", "0"].includes(t.font) ? t.font : Et.font;
  for (const e of ["showSku", "showMfg", "showExp", "showSequence", "showPrefix", "bold"])
    t[e] != null && (o[e] = t[e] === !0 || t[e] === 1);
  return o.printer = String(t.printer || "").slice(0, 200), o.footer = String(t.footer || "").slice(0, 100), o;
}
function Ve(t = globalThis.localStorage) {
  try {
    const o = t?.getItem(St);
    if (!o) return null;
    const e = JSON.parse(o);
    return e && typeof e == "object" && !Array.isArray(e) ? H(e) : null;
  } catch {
    return null;
  }
}
function Ke(t, o = globalThis.localStorage) {
  const e = H(t);
  if (!o) throw new Error("Penyimpanan browser tidak tersedia.");
  return o.setItem(St, JSON.stringify(e)), e;
}
function Je(t = globalThis.localStorage) {
  if (!t) throw new Error("Penyimpanan browser tidak tersedia.");
  t.removeItem(St);
}
const ee = (t) => String(t ?? "").replace(/[&<>"']/g, (o) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[o]), Ue = (t) => String(t ?? "").replace(/[_^~\\]/g, (o) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" })[o]), ne = (t) => t ? String(t).slice(0, 10).split("-").reverse().map((o, e) => e === 2 ? o.slice(-2) : o).join("-") : "-", I = (t, o) => Math.round(t * o.dpi / 25.4), Xe = Object.freeze({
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
function le(t) {
  const o = t.dpi / 203, e = (a) => Math.round(a * o), n = I(t.margin, t), r = Math.round(t.fontSize * t.dpi / 72), i = Math.round(t.productFontSize * t.dpi / 72);
  return {
    unit: e,
    shift: n,
    size: r,
    productSize: i,
    column: I(t.width, t),
    gap: I(t.gap, t),
    height: I(t.height, t),
    qrX: Math.max(0, e(68) + n + I(t.leftX, t)),
    qrY: Math.max(0, e(32) + n + I(t.leftY, t)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * t.qrSize / Et.qrSize * o))),
    textX: Math.max(0, e(192) + n + I(t.rightX, t)),
    textY: Math.max(0, e(32) + n + I(t.rightY, t)),
    sequenceX: Math.max(0, e(355) + n + I(t.rightX, t)),
    sequenceY: Math.max(0, e(28) + n + I(t.rightY, t)),
    fontRatio: r / 21,
    productRatio: i / 26
  };
}
function ce(t, o) {
  return t.cornerFontSize > 0 ? Math.max(8, Math.round(t.cornerFontSize * t.dpi / 72)) : Math.round(18 * o.fontRatio);
}
function fe(t, o, e, n) {
  const r = [], i = Math.round(18 * n.fontRatio), a = ce(e, n), u = n.unit(40), s = e.cornerFontSize > 0 ? Math.max(u, Math.round(a * 2.6)) : u, l = Math.max(0, n.sequenceX + u - s);
  e.showSequence && r.push({ x: l, y: n.sequenceY, size: a, width: s, text: String(o), sequence: !0, lines: 1 });
  let c = n.textY;
  const g = (d, f, h = 1, S = {}) => r.push({ x: n.textX, y: c, size: f, text: d, lines: h, ...S });
  if (t.item_name_prefix) {
    const d = e.prefixFontSize > 0 ? Math.round(e.prefixFontSize * e.dpi / 72) : i;
    e.showPrefix && g(t.item_name_prefix, d), c += Math.round(20 * d / 18 * e.lineHeight), g(t.item_name_main || "", n.productSize, e.nameLines, { isProduct: !0 }), c += Math.round((28 * n.productRatio + n.productSize * (e.nameLines - 1)) * e.lineHeight);
  } else
    g(t.item_name_main || t.item_name || "", n.productSize, e.nameLines, { isProduct: !0 }), c += Math.round((30 * n.productRatio + n.productSize * (e.nameLines - 1)) * e.lineHeight);
  for (const [d, f] of [[e.showSku, `SKU : ${t.sku}`], [e.showMfg, `MFG : ${ne(t.manufacturing_date)}`], [e.showExp, `EXP : ${ne(t.expiry_date)}`]])
    d && g(f, n.size), c += Math.round(24 * n.fontRatio * e.lineHeight);
  return e.footer && g(e.footer, n.size), r;
}
function he(t, o, e) {
  if (t == null || t === "") return null;
  const n = Math.round(18 * e.fontRatio), r = ce(o, e), i = Math.round(n * 2), a = Math.max(1, Math.round(n / 9)), u = Math.round((i - n) / 2), s = Math.min(r, Math.max(8, i - a * 2 - e.unit(2))), l = Math.round((i - s) / 2), c = Math.max(0, e.unit(8) + e.shift + I(o.leftX, o));
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x: c,
    boxX: c + e.unit(5),
    y: Math.max(0, e.unit(28) - u + e.shift + I(o.leftY, o)),
    w: i,
    h: i,
    border: a,
    size: s,
    pad: l,
    text: String(t)
  };
}
const Y = (t) => {
  const o = String(t ?? ""), e = Ue(o);
  return `${e === o ? "" : "^FH_"}^FD${e}^FS
`;
};
function de(t, o) {
  const e = Math.max(1, o.column - o.textX - o.shift);
  return t.textWidth > 0 ? Math.max(1, Math.min(e, I(t.textWidth, t))) : e;
}
const Oe = Object.freeze({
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
}), Ge = Object.freeze({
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
function re(t, o, e, n, r = !0, i = 1) {
  const a = String(t ?? "");
  if (!/^[0-9]+$/.test(a)) return null;
  const u = n === "DSEG14" ? Ge : Oe, s = u[0][0].length, l = u[0].length, c = Math.max(12, Math.round(o)), g = r ? Math.max(1, i) : 0, d = a.length > 1 ? Math.max(1, Math.round(2 * c / l)) : 0, f = Math.max(6, Math.round(s * c / l)), h = e > 0 ? Math.max(6, e - g) : 0, S = h > 0 ? Math.min(f, Math.max(5, Math.floor((h - d * (a.length - 1)) / a.length))) : f, N = S * a.length + d * (a.length - 1), y = N + g, T = Math.ceil(y / 8), B = T * c, p = S + d, k = (b, M) => {
    if (b < 0 || b >= N) return !1;
    const m = Math.floor(b / p), A = b - m * p;
    if (m >= a.length || A >= S) return !1;
    const E = Math.min(s - 1, Math.floor(A * s / S));
    return u[a[m]][M][E] === "#";
  };
  let w = "";
  for (let b = 0; b < c; b++) {
    const M = Math.min(l - 1, Math.floor(b * l / c));
    for (let m = 0; m < T; m++) {
      let A = 0;
      for (let E = 0; E < 8; E++) {
        const C = m * 8 + E;
        C >= y || (k(C, M) || g > 0 && k(C - g, M)) && (A |= 1 << 7 - E);
      }
      w += A.toString(16).padStart(2, "0").toUpperCase();
    }
  }
  return { width: y, height: c, gfa: `^GFA,${B},${B},${T},${w}^FS
` };
}
function oe(t, o, e, n) {
  if (n === "0") return { cmd: `^A0N,${t},${t}`, height: t };
  const r = String(o ?? "").length;
  if (t >= 34) {
    const i = Math.max(2, Math.round(t / 18));
    if (r * 12 * i <= e) return { cmd: `^ADN,${18 * i},${10 * i}`, height: 18 * i };
  }
  return t >= 26 && r * 16 <= e ? { cmd: "^AFN,26,13", height: 26 } : { cmd: "^ADN,18,10", height: 18 };
}
function je(t) {
  return t === "DSEG14" ? "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace" : t === "D" ? "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace" : "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif";
}
function Qe(t, o) {
  const e = H(o), n = le(e), r = [], i = e.font === "G" || e.font === "DSEG14", a = (s, l, c, g, d) => {
    const f = (h) => `^FO${h},${l}^A0N,${c},${c}${g}${Y(d)}`;
    return f(s) + (e.bold ? f(s + n.unit(1)) : "");
  }, u = (s, l) => {
    const c = s.sequence ? s.width || n.unit(40) : de(e, n), g = e.textWidth > 0 || s.lines > 1 || e.align !== "left", d = s.sequence ? `^FB${c},1,0,R` : g ? `^FB${c},${s.lines},0,${{ left: "L", center: "C", right: "R" }[e.align]}` : "";
    if (s.sequence && i) {
      const f = re(s.text, s.size, c, e.font, e.bold, n.unit(1));
      if (f)
        return `^FO${Math.max(l, l + s.x + c - f.width)},${s.y}${f.gfa}`;
    }
    if (e.font !== "0" && s.sequence) {
      const f = oe(s.size, s.text, c, e.font), h = (S) => `^FO${S},${s.y}${f.cmd}${d}${Y(s.text)}`;
      return h(l + s.x) + (e.bold ? h(l + s.x + n.unit(1)) : "");
    }
    return a(l + s.x, s.y, s.size, d, s.text);
  };
  for (let s = 0; s < t.labels.length; s += e.columns) {
    let l = `^XA
^PW${n.column * e.columns + n.gap * (e.columns - 1)}
^LL${n.height}
`;
    for (let c = 0; c < e.columns && s + c < t.labels.length; c++) {
      const g = t.labels[s + c], d = c * (n.column + n.gap), f = fe(t, g.label_number ?? s + c + 1, e, n);
      f[0]?.sequence && (l += u(f.shift(), d));
      const h = he(g.adonan_ke ?? t.adonan_ke, e, n);
      if (h) {
        const S = `^FO${d + h.boxX},${h.y}^GB${h.w},${h.h},${h.border}^FS
`, N = Math.max(8, h.w - h.border * 2 - n.unit(4)), y = i ? re(h.text, h.size, N, e.font, e.bold, n.unit(1)) : null;
        if (y) {
          const T = d + h.boxX + Math.round((h.w - y.width) / 2), B = h.y + Math.round((h.h - y.height) / 2);
          l += S + `^FO${T},${B}${y.gfa}`;
        } else {
          const T = d + h.x, B = oe(h.size, h.text, h.w, e.font), p = (k) => `^FO${k},${h.y + h.pad}${B.cmd}^FB${h.w},1,0,C${Y(h.text)}`;
          l += S + p(T) + (e.bold ? p(T + n.unit(1)) : "");
        }
      }
      l += `^FO${d + n.qrX},${n.qrY}^BQN,2,${n.qrScale}${Y(`QA,${g.qr_value}`)}`;
      for (const S of f) l += u(S, d);
    }
    r.push(l + `^XZ
`);
  }
  return r;
}
async function We(t, o) {
  const e = H(o), n = le(e), r = (l) => l * 25.4 / e.dpi, i = je(e.font), a = e.font === "0" ? "" : `.num,.adonan{font-family:${i};font-variant-numeric:tabular-nums slashed-zero;font-weight:${e.bold ? 700 : 400}}`, u = [];
  for (let l = 0; l < t.labels.length; l += e.columns) {
    const c = await Promise.all(t.labels.slice(l, l + e.columns).map(async (g, d) => {
      const f = { errorCorrectionLevel: "Q", margin: 0 }, h = await te.toString(g.qr_value, { ...f, type: "svg" }), S = te.create(g.qr_value, f).modules.size * n.qrScale, N = fe(t, g.label_number ?? l + d + 1, e, n).map((p) => {
        const k = p.sequence ? p.width || n.unit(40) : de(e, n), w = p.lines > 1, b = w || !p.sequence && e.textWidth > 0, M = p.sequence && e.font !== "0" ? "label-text num" : "label-text", m = e.bold ? 700 : 400;
        return `<div class="${M}" style="left:${r(p.x)}mm;top:${r(p.y)}mm;font-size:${r(p.size)}mm;width:${r(k)}mm;text-align:${p.sequence ? "right" : e.align};font-weight:${m};white-space:${w ? "normal" : "nowrap"};${b ? `overflow-wrap:anywhere;max-height:${r(p.size * p.lines)}mm;overflow:hidden;` : ""}">${ee(p.text)}</div>`;
      }).join(""), y = he(g.adonan_ke ?? t.adonan_ke, e, n), T = (p) => `left:${r(p)}mm;top:${r(y.y)}mm;width:${r(y.w)}mm;height:${r(y.h)}mm`;
      return `<article>${y ? `<div class="adonan" style="${T(y.boxX)};border:${r(y.border)}mm solid #000"></div><div class="adonan" style="${T(e.font === "G" || e.font === "DSEG14" ? y.boxX : y.x)};font-size:${r(y.size)}mm;font-weight:${e.bold ? 700 : 400}">${ee(y.text)}</div>` : ""}<div class="qr" style="left:${r(n.qrX)}mm;top:${r(n.qrY)}mm;width:${r(S)}mm;height:${r(S)}mm">${h}</div>${N}</article>`;
    }));
    u.push(`<section>${c.join("")}</section>`);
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
export {
  Et as L,
  Xe as S,
  ye as a,
  We as b,
  Qe as c,
  ze as d,
  He as e,
  Ye as g,
  Ve as l,
  H as n,
  Je as r,
  Ke as s
};
