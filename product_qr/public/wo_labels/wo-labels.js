import { reactive as ge, unref as x, openBlock as b, createElementBlock as m, createElementVNode as o, createVNode as le, createTextVNode as U, createCommentVNode as M, ref as _, computed as V, watch as ne, nextTick as re, Fragment as I, toDisplayString as h, withModifiers as W, withDirectives as L, vModelSelect as z, vModelText as j, renderList as H, onMounted as ve, normalizeClass as ye } from "vue";
import { Printer as we, QrCode as he } from "lucide-vue-next";
import { g as Ce, a as Se, b as xe, n as B, c as Ae, l as J, d as ue, S as X, L as ae, e as Q, f as Pe, h as _e, i as Te, s as Le, r as Ee } from "./label-layout-bAUUGpg-.js";
function Ne(f) {
  return !!f?.displayUom && f.displayUom !== f.stockUom && Number.isFinite(f.qtyInPack) && f.qtyInPack > 0;
}
function ce(f) {
  return f.skipPrepacking ? f.postpacking : f.prepacking;
}
function Oe(f) {
  const i = Number(ce(f)?.goodQty), c = Ne(f) ? f.qtyInPack : 1;
  return Math.max(1, Math.ceil(i / c - 1e-8));
}
function oe(f, i, c) {
  const t = Number(i), g = Number(c);
  if (i === "" || c === "" || !Number.isInteger(t) || !Number.isInteger(g)) return [];
  const [y, e] = t <= g ? [t, g] : [g, t];
  return [...new Set(f.map((n) => Number(n.label_number)))].filter((n) => n >= y && n <= e).sort((n, r) => n - r);
}
const O = ge({ workOrder: "", labelCount: 0, afterSave: "" });
function qe(f, i, c = "") {
  O.workOrder = f, O.labelCount = i, O.afterSave = c;
}
const de = (f, i) => {
  const c = f.__vccOpts || f;
  for (const [t, g] of i)
    c[t] = g;
  return c;
}, Ue = {
  key: 0,
  class: "toolbar ws-label-actions"
}, Fe = {
  __name: "WorkOrderLabelButton",
  props: { workOrder: { type: Object, required: !0 } },
  setup(f) {
    return (i, c) => x(ce)(f.workOrder)?.confirmed ? (b(), m("div", Ue, [
      o("button", {
        class: "btn ws-label-print",
        type: "button",
        onClick: c[0] || (c[0] = (t) => x(qe)(f.workOrder.id, x(Oe)(f.workOrder)))
      }, [
        le(x(we), {
          size: 14,
          "stroke-width": 2
        }),
        c[1] || (c[1] = U(" Cetak Label ", -1))
      ])
    ])) : M("", !0);
  }
}, _n = /* @__PURE__ */ de(Fe, [["__scopeId", "data-v-f7673d35"]]);
function Me(f) {
  throw new Error('Could not dynamically require "' + f + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Y = { exports: {} };
const Ie = {}, De = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ie
}, Symbol.toStringTag, { value: "Module" })), $e = /* @__PURE__ */ Ce(De);
var se;
function He() {
  return se || (se = 1, (function(f, i) {
    var c = (function() {
      Array.isArray || (Array.isArray = function(e) {
        return Object.prototype.toString.call(e) === "[object Array]";
      }), Number.isInteger || (Number.isInteger = function(e) {
        return typeof e == "number" && isFinite(e) && Math.floor(e) === e;
      }), Array.from || (Array.from = function(e) {
        return [].slice.call(e);
      }), String.prototype.padStart || (String.prototype.padStart = function(n, r) {
        if (n = n >> 0, r = String(typeof r < "u" ? r : " "), this.length >= n)
          return String(this);
        for (var a = n - this.length, s = ""; s.length < a; )
          s += r;
        return s.slice(0, a) + String(this);
      });
      var t = {
        TITLE: "QZ Tray",
        VERSION: "2.2.6",
        //must match @version above
        DEBUG: !1,
        log: {
          /** Debugging messages */
          trace: function() {
            t.DEBUG && console.log.apply(console, arguments);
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
            t.DEBUG && console.warn.apply(console, arguments);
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
            webSocketPromise: function(e) {
              var n, r, a;
              return t.tools.promise(function(s, p) {
                n = new t.tools.ws(e), t.websocket.connection = n, a = function() {
                  s(n);
                }, r = function(k) {
                  t.websocket.connection = null, p(k);
                }, n.addEventListener("open", a), n.addEventListener("error", r), n.addEventListener("close", r);
              }).finally(function() {
                n.removeEventListener("open", a), n.removeEventListener("error", r), n.removeEventListener("close", r);
              });
            },
            connectToAddress: function(e) {
              var n = t.tools.getLna();
              t.log.trace("Attempting connection", e);
              var r;
              return n ? (t.log.trace("Connecting with lna.js"), r = n.detectLna(e, t.websocket.setup.webSocketPromise, {
                isWebSocket: !0,
                defaultAddressSpace: "public"
              })) : (t.log.trace("Connecting without lna.js"), r = t.websocket.setup.webSocketPromise(e)), r.catch(function(a) {
                var s = a.denied ? "Connection attempt denied by Local Network Access restrictions" : "Unable to establish connection with " + t.TITLE, p = new Error(s);
                throw n && a instanceof n.LnaError && (p.denied = a.denied, p.permission = a.permission), p;
              });
            },
            /** Loop through possible ports to open connection, sets web socket calls that will settle the promise. */
            findConnection: function(e, n, r) {
              if (t.websocket.shutdown) {
                r(new Error("Connection attempt cancelled by user"));
                return;
              }
              if (e.port.secure.length)
                !e.port.insecure.length && !e.usingSecure && (t.log.trace("No insecure ports specified - forcing secure connection"), e.usingSecure = !0);
              else if (e.port.insecure.length)
                e.usingSecure && (t.log.error("No secure ports specified - forcing insecure connection"), e.usingSecure = !1);
              else {
                r(new Error("No ports have been specified to connect over"));
                return;
              }
              var a = function(k) {
                if (t.websocket.shutdown) {
                  r(new Error("Connection attempt cancelled by user"));
                  return;
                }
                if (k.denied) {
                  r(k);
                  return;
                }
                if (e.port.portIndex++, e.usingSecure && e.port.portIndex >= e.port.secure.length || !e.usingSecure && e.port.portIndex >= e.port.insecure.length)
                  if (e.hostIndex >= e.host.length - 1) {
                    r(k);
                    return;
                  } else
                    e.hostIndex++, e.port.portIndex = 0;
                t.websocket.setup.findConnection(e, n, r);
              }, s;
              e.usingSecure ? s = e.protocol.secure + e.host[e.hostIndex] + ":" + e.port.secure[e.port.portIndex] : s = e.protocol.insecure + e.host[e.hostIndex] + ":" + e.port.insecure[e.port.portIndex];
              var p = t.websocket.setup.connectToAddress(s);
              p.then(
                //called on successful connection to qz, begins setup of websocket calls and resolves connect promise after certificate is sent
                function() {
                  if (t.log.info("Established connection with " + t.TITLE + " on " + s), t.websocket.setup.openConnection({ resolve: n, reject: r }), e.keepAlive > 0) {
                    var k = setInterval(function() {
                      if (!t.tools.isActive() || t.websocket.connection.interval !== k) {
                        clearInterval(k);
                        return;
                      }
                      t.websocket.connection.send("ping");
                    }, e.keepAlive * 1e3);
                    t.websocket.connection.interval = k;
                  }
                },
                //called for errors during setup (such as invalid ports), reject connect promise only if all ports have been tried
                function(k) {
                  t.log.trace(k), a(k);
                }
              );
            },
            /** Finish setting calls on successful connection, sets web socket calls that won't settle the promise. */
            openConnection: function(e) {
              t.websocket.connection.onclose = function(r) {
                t.log.trace(r), t.websocket.connection = null, t.websocket.callClose(r), t.log.info("Closed connection with " + t.TITLE);
                for (var a in t.websocket.pendingCalls)
                  t.websocket.pendingCalls.hasOwnProperty(a) && t.websocket.pendingCalls[a].reject(new Error("Connection closed before response received"));
                this.promise != null && this.promise.resolve();
              }, t.websocket.connection.onerror = function(r) {
                t.websocket.callError(r);
              }, t.websocket.connection.sendData = function(r) {
                t.log.trace("Preparing object for websocket", r), r.timestamp == null && (r.timestamp = Date.now(), typeof r.timestamp != "number" && (r.timestamp = (/* @__PURE__ */ new Date()).getTime())), r.promise != null && (r.uid = t.websocket.setup.newUID(), t.websocket.pendingCalls[r.uid] = r.promise), r.position = {
                  x: typeof screen < "u" ? (screen.availWidth || screen.width) / 2 + (screen.left || screen.availLeft || 0) : 0,
                  y: typeof screen < "u" ? (screen.availHeight || screen.height) / 2 + (screen.top || screen.availTop || 0) : 0
                };
                try {
                  if (r.call != null && r.signature == null && t.security.needsSigned(r.call)) {
                    var a = {
                      call: r.call,
                      params: r.params,
                      timestamp: r.timestamp
                    }, s = t.tools.hash(t.tools.stringify(a));
                    s.then || (s = t.tools.promise(function(p) {
                      p(s);
                    })), s.then(function(p) {
                      return t.security.callSign(p);
                    }).then(function(p) {
                      t.log.trace("Signature for call", p), r.signature = p || "", r.signAlgorithm = t.security.signAlgorithm, t.signContent = void 0, t.websocket.connection.send(t.tools.stringify(r));
                    }).catch(function(p) {
                      t.log.error("Signing failed", p), r.promise != null && (r.promise.reject(new Error("Failed to sign request")), delete t.websocket.pendingCalls[r.uid]);
                    });
                  } else
                    t.log.trace("Signature for call", r.signature), t.websocket.connection.send(t.tools.stringify(r));
                } catch (p) {
                  t.log.error(p), r.promise != null && (r.promise.reject(p), delete t.websocket.pendingCalls[r.uid]);
                }
              }, t.websocket.connection.onmessage = function(r) {
                var a = JSON.parse(r.data);
                if (a.uid == null) {
                  if (a.type == null)
                    t.websocket.connection.close(4003, "Connected to incompatible " + t.TITLE + " version");
                  else
                    switch (a.type) {
                      case t.streams.serial:
                        a.event || (a.event = JSON.stringify({ portName: a.key, output: a.data })), t.serial.callSerial(JSON.parse(a.event));
                        break;
                      case t.streams.socket:
                        t.socket.callSocket(JSON.parse(a.event));
                        break;
                      case t.streams.usb:
                        a.event || (a.event = JSON.stringify({ vendorId: a.key[0], productId: a.key[1], output: a.data })), t.usb.callUsb(JSON.parse(a.event));
                        break;
                      case t.streams.hid:
                        t.hid.callHid(JSON.parse(a.event));
                        break;
                      case t.streams.printer:
                        t.printers.callPrinter(JSON.parse(a.event));
                        break;
                      case t.streams.file:
                        t.file.callFile(JSON.parse(a.event));
                        break;
                      default:
                        t.log.allay("Cannot determine stream type for callback", a);
                        break;
                    }
                  return;
                }
                t.log.trace("Received response from websocket", a);
                var s = t.websocket.pendingCalls[a.uid];
                s == null ? t.log.allay("No promise found for returned response") : a.error != null ? s.reject(new Error(a.error)) : s.resolve(a.result), delete t.websocket.pendingCalls[a.uid];
              };
              function n(r) {
                r === void 0 && (r = null), y.api.getVersion().then(function(a) {
                  t.websocket.connection.version = a, t.websocket.connection.semver = a.toLowerCase().replace(/-rc\./g, "-rc").split(/[\\+\\.-]/g);
                  for (var s = 0; s < t.websocket.connection.semver.length; s++) {
                    try {
                      if (s == 3 && t.websocket.connection.semver[s].toLowerCase().indexOf("rc") == 0) {
                        t.websocket.connection.semver[s] = -t.websocket.connection.semver[s].replace(/\D/g, "");
                        continue;
                      }
                      t.websocket.connection.semver[s] = parseInt(t.websocket.connection.semver[s]);
                    } catch {
                    }
                    t.websocket.connection.semver.length < 4 && (t.websocket.connection.semver[3] = 0);
                  }
                  t.compatible.algorithm(!0);
                }).then(function() {
                  t.websocket.connection.sendData({ certificate: r, promise: e });
                });
              }
              t.security.callCert().then(n).catch(function(r) {
                t.log.warn("Failed to get certificate:", r), t.security.rejectOnCertFailure ? e.reject(r) : n(null);
              });
            },
            /** Generate unique ID used to map a response to a call. */
            newUID: function() {
              var e = 6;
              return (new Array(e + 1).join("0") + (Math.random() * Math.pow(36, e) << 0).toString(36)).slice(-e);
            }
          },
          dataPromise: function(e, n, r, a) {
            return t.tools.promise(function(s, p) {
              var k = {
                call: e,
                promise: { resolve: s, reject: p },
                params: n,
                signature: r,
                timestamp: a
              };
              t.websocket.connection.sendData(k);
            });
          },
          /** Library of promises awaiting a response, uid -> promise */
          pendingCalls: {},
          /** List of functions to call on error from the websocket. */
          errorCallbacks: [],
          /** Calls all functions registered to listen for errors. */
          callError: function(e) {
            if (Array.isArray(t.websocket.errorCallbacks))
              for (var n = 0; n < t.websocket.errorCallbacks.length; n++)
                t.websocket.errorCallbacks[n](e);
            else
              t.websocket.errorCallbacks(e);
          },
          /** List of function to call on closing from the websocket. */
          closedCallbacks: [],
          /** Calls all functions registered to listen for closing. */
          callClose: function(e) {
            if (Array.isArray(t.websocket.closedCallbacks))
              for (var n = 0; n < t.websocket.closedCallbacks.length; n++)
                t.websocket.closedCallbacks[n](e);
            else
              t.websocket.closedCallbacks(e);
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
          callSerial: function(e) {
            if (Array.isArray(t.serial.serialCallbacks))
              for (var n = 0; n < t.serial.serialCallbacks.length; n++)
                t.serial.serialCallbacks[n](e);
            else
              t.serial.serialCallbacks(e);
          }
        },
        socket: {
          /** List of functions called when receiving data from network socket connection. */
          socketCallbacks: [],
          /** Calls all functions registered to listen for network socket events. */
          callSocket: function(e) {
            if (Array.isArray(t.socket.socketCallbacks))
              for (var n = 0; n < t.socket.socketCallbacks.length; n++)
                t.socket.socketCallbacks[n](e);
            else
              t.socket.socketCallbacks(e);
          }
        },
        usb: {
          /** List of functions called when receiving data from usb connection. */
          usbCallbacks: [],
          /** Calls all functions registered to listen for usb events. */
          callUsb: function(e) {
            if (Array.isArray(t.usb.usbCallbacks))
              for (var n = 0; n < t.usb.usbCallbacks.length; n++)
                t.usb.usbCallbacks[n](e);
            else
              t.usb.usbCallbacks(e);
          }
        },
        hid: {
          /** List of functions called when receiving data from hid connection. */
          hidCallbacks: [],
          /** Calls all functions registered to listen for hid events. */
          callHid: function(e) {
            if (Array.isArray(t.hid.hidCallbacks))
              for (var n = 0; n < t.hid.hidCallbacks.length; n++)
                t.hid.hidCallbacks[n](e);
            else
              t.hid.hidCallbacks(e);
          }
        },
        printers: {
          /** List of functions called when receiving data from printer connection. */
          printerCallbacks: [],
          /** Calls all functions registered to listen for printer events. */
          callPrinter: function(e) {
            if (Array.isArray(t.printers.printerCallbacks))
              for (var n = 0; n < t.printers.printerCallbacks.length; n++)
                t.printers.printerCallbacks[n](e);
            else
              t.printers.printerCallbacks(e);
          }
        },
        file: {
          /** List of functions called when receiving info regarding file changes. */
          fileCallbacks: [],
          /** Calls all functions registered to listen for file events. */
          callFile: function(e) {
            if (Array.isArray(t.file.fileCallbacks))
              for (var n = 0; n < t.file.fileCallbacks.length; n++)
                t.file.fileCallbacks[n](e);
            else
              t.file.fileCallbacks(e);
          }
        },
        security: {
          /** Function used to resolve promise when acquiring site's public certificate. */
          certHandler: function(e, n) {
            n();
          },
          /** Called to create new promise (using {@link _qz.security.certHandler}) for certificate retrieval. */
          callCert: function() {
            return typeof t.security.certHandler.then == "function" ? t.security.certHandler : t.security.certHandler.constructor.name === "AsyncFunction" ? t.security.certHandler() : t.tools.promise(t.security.certHandler);
          },
          /** Function used to create promise resolver when requiring signed calls. */
          signatureFactory: function() {
            return function(e) {
              e();
            };
          },
          /** Called to create new promise (using {@link _qz.security.signatureFactory}) for signed calls. */
          callSign: function(e) {
            return t.security.signatureFactory.constructor.name === "AsyncFunction" ? t.security.signatureFactory(e) : t.tools.promise(t.security.signatureFactory(e));
          },
          /** Signing algorithm used on signatures */
          signAlgorithm: "SHA1",
          rejectOnCertFailure: !1,
          needsSigned: function(e) {
            const n = [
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
            return e != null && n.indexOf(e) === -1;
          }
        },
        tools: {
          /** Create a new promise */
          promise: function(e) {
            if (typeof RSVP < "u")
              return new RSVP.Promise(e);
            if (typeof Promise < "u")
              return new Promise(e);
            t.log.error("Promise/A+ support is required.  See qz.api.setPromiseType(...)");
          },
          /** Stub for rejecting with an Error from withing a Promise */
          reject: function(e) {
            return t.tools.promise(function(n, r) {
              r(e);
            });
          },
          stringify: function(e) {
            var n = Array.prototype.toJSON;
            delete Array.prototype.toJSON;
            function r(s, p) {
              if (s !== "promise")
                return p;
            }
            var a = JSON.stringify(e, r);
            return n && (Array.prototype.toJSON = n), a;
          },
          hash: function(e) {
            return typeof Sha256 < "u" ? Sha256.hash(e) : t.SHA.hash(e);
          },
          ws: typeof WebSocket < "u" ? WebSocket : null,
          lna: void 0,
          getLna: function() {
            return t.tools.lna === void 0 && (t.tools.lna = t.tools.loadLna() || null), t.tools.lna;
          },
          loadLna: function() {
            if (!(typeof self > "u")) {
              if (self.lna && self.lna.detectLna)
                return self.lna;
              if (typeof Me == "function")
                try {
                  return require("lna");
                } catch (e) {
                  t.log.warn("Unable to load LNA library", e);
                }
            }
          },
          /**
           * Normalize a host string by appending a "surf"" tld if necessary.
           * Ignored if "usingSurf" is set to false
           */
          appendSurf: function(e) {
            return t.tools.isQualified(e) ? e : e + "." + t.websocket.connectConfig.surfDomain;
          },
          /**
           * Returns if the provided hostname is fully-qualified either as a domain
           * name or as an ip address. Used to determine whether to append a "surf" suffix
           * (e.g. ".qz.surf") at the end.
           */
          isQualified: function(e) {
            return e.toLowerCase() === "localhost" || e.indexOf(".") !== -1 || e.indexOf(":") !== -1;
          },
          absolute: function(e) {
            if (typeof window < "u" && typeof document.createElement == "function") {
              var n = document.createElement("a");
              return n.href = e, n.href;
            } else
              return $e.resolve(e);
          },
          relative: function(e) {
            for (var n = 0; n < e.length; n++)
              if (e[n].constructor === Object) {
                var r = !1;
                e[n].data && e[n].data.search && e[n].data.search(/data:image\/\w+;base64,/) === 0 ? (e[n].flavor = "base64", e[n].data = e[n].data.replace(/^data:image\/\w+;base64,/, "")) : e[n].flavor ? ["FILE", "XML"].indexOf(e[n].flavor.toUpperCase()) > -1 && (r = !0) : (e[n].format && ["HTML", "IMAGE", "PDF", "FILE", "XML"].indexOf(e[n].format.toUpperCase()) > -1 || e[n].type && (["PIXEL", "IMAGE", "PDF"].indexOf(e[n].type.toUpperCase()) > -1 && !e[n].format || ["HTML", "PDF"].indexOf(e[n].type.toUpperCase()) > -1 && (!e[n].format || e[n].format.toUpperCase() === "FILE"))) && (r = !0), r && (e[n].data = t.tools.absolute(e[n].data)), e[n].options && typeof e[n].options.overlay == "string" && (e[n].options.overlay = t.tools.absolute(e[n].options.overlay));
              }
          },
          /** Performs deep copy to target from remaining params */
          extend: function(e) {
            typeof e != "object" && (e = {});
            for (var n = 1; n < arguments.length; n++) {
              var r = arguments[n];
              if (r) {
                for (var a in r)
                  if (r.hasOwnProperty(a)) {
                    if (e === r[a])
                      continue;
                    if (r[a] && r[a].constructor && r[a].constructor === Object) {
                      var s;
                      Array.isArray(r[a]) ? s = e[a] || [] : s = e[a] || {}, e[a] = t.tools.extend(s, r[a]);
                    } else r[a] !== void 0 && (e[a] = r[a]);
                  }
              }
            }
            return e;
          },
          versionCompare: function(e, n, r, a) {
            if (t.tools.assertActive()) {
              var s = t.websocket.connection.semver;
              if (Array.isArray(s)) {
                if (e != null && s.length > 0 && s[0] != e)
                  return s[0] - e;
                if (n != null && s.length > 1 && s[1] != n)
                  return s[1] - n;
                if (r != null && s.length > 2 && s[2] != r)
                  return s[2] - r;
                if (a != null && s.length > 3 && s[3] != a)
                  return Number.isInteger(s[3]) && Number.isInteger(a) ? s[3] - a : s[3].toString().localeCompare(a.toString());
              }
              return 0;
            }
          },
          isVersion: function(e, n, r, a) {
            return t.tools.versionCompare(e, n, r, a) == 0;
          },
          isActive: function() {
            return !t.websocket.shutdown && t.websocket.connection != null && t.websocket.connection.readyState === t.tools.ws.OPEN;
          },
          assertActive: function() {
            if (t.tools.isActive())
              return !0;
            throw new Error("A connection to " + t.TITLE + " has not been established yet");
          },
          uint8ArrayToHex: function(e) {
            return Array.from(e).map(function(n) {
              return n.toString(16).padStart(2, "0");
            }).join("");
          },
          uint8ArrayToBase64: function(e) {
            var n = [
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
            ], r = "", a, s = e.length;
            for (a = 2; a < s; a += 3)
              r += n[e[a - 2] >> 2], r += n[(e[a - 2] & 3) << 4 | e[a - 1] >> 4], r += n[(e[a - 1] & 15) << 2 | e[a] >> 6], r += n[e[a] & 63];
            return a === s + 1 && (r += n[e[a - 2] >> 2], r += n[(e[a - 2] & 3) << 4], r += "=="), a === s && (r += n[e[a - 2] >> 2], r += n[(e[a - 2] & 3) << 4 | e[a - 1] >> 4], r += n[(e[a - 1] & 15) << 2], r += "="), r;
          }
        },
        compatible: {
          /** Converts message format to a previous version's */
          data: function(e) {
            for (var n = 0; n < e.length; n++)
              if (e[n].constructor === Object && e[n].data instanceof Uint8Array && e[n].flavor) {
                var r = e[n].flavor.toString().toUpperCase();
                switch (r) {
                  case "BASE64":
                    e[n].data = t.tools.uint8ArrayToBase64(e[n].data);
                    break;
                  case "HEX":
                    e[n].data = t.tools.uint8ArrayToHex(e[n].data);
                    break;
                  default:
                    throw new Error("Uint8Array conversion to '" + r + "' is not supported.");
                }
              }
            if (t.tools.versionCompare(2, 2, 4) < 0)
              for (var n = 0; n < e.length; n++)
                e[n].constructor === Object && e[n].options && typeof e[n].options.dotDensity == "string" && (e[n].options.dotDensity = e[n].options.dotDensity.toLowerCase().replace("-legacy", ""));
            if (t.tools.isVersion(2, 0)) {
              t.log.trace("Converting print data to v2.0 for " + t.websocket.connection.version);
              for (var n = 0; n < e.length; n++)
                e[n].constructor === Object && (e[n].type && e[n].type.toUpperCase() === "RAW" && e[n].format && e[n].format.toUpperCase() === "IMAGE" && (e[n].flavor && e[n].flavor.toUpperCase() === "BASE64" && (e[n].data = "data:image/compat;base64," + e[n].data), e[n].flavor = "IMAGE"), (e[n].type && e[n].type.toUpperCase() === "RAW" || e[n].format && e[n].format.toUpperCase() === "COMMAND") && (e[n].format = "RAW"), e[n].type = e[n].format, e[n].format = e[n].flavor, delete e[n].flavor);
            }
          },
          /* Converts config defaults to match previous version */
          config: function(e, n) {
            return t.tools.isVersion(2, 0) && (n.rasterize || (e.rasterize = !0)), t.tools.versionCompare(2, 2) < 0 && e.forceRaw !== "undefined" && (e.altPrinting = e.forceRaw, delete e.forceRaw), t.tools.versionCompare(2, 1, 2, 11) < 0 && e.spool && (e.spool.size && (e.perSpool = e.spool.size, delete e.spool.size), e.spool.end && (e.endOfDoc = e.spool.end, delete e.spool.end), delete e.spool), e;
          },
          /** Compat wrapper with previous version **/
          networking: function(e, n, r, a, s) {
            return t.tools.isVersion(2, 0) ? t.tools.promise(function(p, k) {
              t.websocket.dataPromise("websocket.getNetworkInfo", {
                hostname: e,
                port: n
              }, r, a).then(function(A) {
                p(typeof s < "u" ? s(A) : A);
              }, k);
            }) : t.tools.promise(function(p, k) {
              t.websocket.dataPromise("networking.device", {
                hostname: e,
                port: n
              }, r, a).then(function(A) {
                p({ ipAddress: A.ip, macAddress: A.mac });
              }, k);
            });
          },
          /** Check if QZ version supports chosen algorithm */
          algorithm: function(e) {
            return t.tools.isActive() && t.websocket.connection.semver && t.tools.isVersion(2, 0) ? (e || t.log.warn("Connected to an older version of " + t.TITLE + ", alternate signature algorithms are not supported"), !1) : !0;
          }
        },
        /**
         * Adapted from Chris Veness's code under MIT Licence (C) 2002
         * see http://www.movable-type.co.uk/scripts/sha256.html
         */
        SHA: {
          //@formatter:off - keep this block compact
          hash: function(e) {
            e = t.SHA._utf8Encode(e) + "";
            for (var n = [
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
            ], r = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], a = e.length / 4 + 2, s = Math.ceil(a / 16), p = new Array(s), k = 0; k < s; k++) {
              p[k] = new Array(16);
              for (var A = 0; A < 16; A++)
                p[k][A] = e.charCodeAt(k * 64 + A * 4) << 24 | e.charCodeAt(k * 64 + A * 4 + 1) << 16 | e.charCodeAt(k * 64 + A * 4 + 2) << 8 | e.charCodeAt(k * 64 + A * 4 + 3);
            }
            p[s - 1][14] = (e.length - 1) * 8 / Math.pow(2, 32), p[s - 1][14] = Math.floor(p[s - 1][14]), p[s - 1][15] = (e.length - 1) * 8 & 4294967295;
            for (var P = new Array(64), S, N, T, C, E, $, R, w, k = 0; k < s; k++) {
              for (var l = 0; l < 16; l++)
                P[l] = p[k][l];
              for (var l = 16; l < 64; l++)
                P[l] = t.SHA._dev1(P[l - 2]) + P[l - 7] + t.SHA._dev0(P[l - 15]) + P[l - 16] & 4294967295;
              S = r[0], N = r[1], T = r[2], C = r[3], E = r[4], $ = r[5], R = r[6], w = r[7];
              for (var l = 0; l < 64; l++) {
                var u = w + t.SHA._sig1(E) + t.SHA._ch(E, $, R) + n[l] + P[l], q = t.SHA._sig0(S) + t.SHA._maj(S, N, T);
                w = R, R = $, $ = E, E = C + u & 4294967295, C = T, T = N, N = S, S = u + q & 4294967295;
              }
              r[0] = r[0] + S & 4294967295, r[1] = r[1] + N & 4294967295, r[2] = r[2] + T & 4294967295, r[3] = r[3] + C & 4294967295, r[4] = r[4] + E & 4294967295, r[5] = r[5] + $ & 4294967295, r[6] = r[6] + R & 4294967295, r[7] = r[7] + w & 4294967295;
            }
            return t.SHA._hexStr(r[0]) + t.SHA._hexStr(r[1]) + t.SHA._hexStr(r[2]) + t.SHA._hexStr(r[3]) + t.SHA._hexStr(r[4]) + t.SHA._hexStr(r[5]) + t.SHA._hexStr(r[6]) + t.SHA._hexStr(r[7]);
          },
          // Rotates right (circular right shift) value x by n positions
          _rotr: function(e, n) {
            return n >>> e | n << 32 - e;
          },
          // logical functions
          _sig0: function(e) {
            return t.SHA._rotr(2, e) ^ t.SHA._rotr(13, e) ^ t.SHA._rotr(22, e);
          },
          _sig1: function(e) {
            return t.SHA._rotr(6, e) ^ t.SHA._rotr(11, e) ^ t.SHA._rotr(25, e);
          },
          _dev0: function(e) {
            return t.SHA._rotr(7, e) ^ t.SHA._rotr(18, e) ^ e >>> 3;
          },
          _dev1: function(e) {
            return t.SHA._rotr(17, e) ^ t.SHA._rotr(19, e) ^ e >>> 10;
          },
          _ch: function(e, n, r) {
            return e & n ^ ~e & r;
          },
          _maj: function(e, n, r) {
            return e & n ^ e & r ^ n & r;
          },
          // note can't use toString(16) as it is implementation-dependant, and in IE returns signed numbers when used on full words
          _hexStr: function(e) {
            for (var n = "", r, a = 7; a >= 0; a--)
              r = e >>> a * 4 & 15, n += r.toString(16);
            return n;
          },
          // implementation of deprecated unescape() based on https://cwestblog.com/2011/05/23/escape-unescape-deprecated/ (and comments)
          _unescape: function(e) {
            return e.replace(/%(u[\da-f]{4}|[\da-f]{2})/gi, function(n) {
              if (n.length - 1)
                return String.fromCharCode(parseInt(n.substring(n.length - 3 ? 2 : 1), 16));
              var r = n.charCodeAt(0);
              return r < 256 ? "%" + (0 + r.toString(16)).slice(-2).toUpperCase() : "%u" + ("000" + r.toString(16)).slice(-4).toUpperCase();
            });
          },
          _utf8Encode: function(e) {
            return t.SHA._unescape(encodeURIComponent(e));
          }
          //@formatter:on
        }
      };
      function g(e, n) {
        this.config = t.tools.extend({}, t.printing.defaultConfig), this._dirtyOpts = {}, this.setPrinter = function(r) {
          typeof r == "string" && (r = { name: r }), this.printer = r;
        }, this.getPrinter = function() {
          return this.printer;
        }, this.reconfigure = function(r) {
          for (var a in r)
            r[a] !== void 0 && (this._dirtyOpts[a] = !0);
          t.tools.extend(this.config, r);
        }, this.getOptions = function() {
          return t.compatible.config(this.config, this._dirtyOpts);
        }, this.setPrinter(e), this.reconfigure(n);
      }
      g.prototype.print = function(e, n, r) {
        y.print(this, e, n, r);
      };
      var y = {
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
            return t.tools.isActive();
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
          connect: function(e) {
            return t.tools.promise(function(n, r) {
              if (t.websocket.connection) {
                const p = t.websocket.connection.readyState;
                if (p === t.tools.ws.OPEN) {
                  r(new Error("An open connection with " + t.TITLE + " already exists"));
                  return;
                } else if (p === t.tools.ws.CONNECTING) {
                  r(new Error("The current connection attempt has not returned yet"));
                  return;
                } else if (p === t.tools.ws.CLOSING) {
                  r(new Error("Waiting for previous disconnect request to complete"));
                  return;
                }
              }
              if (t.tools.ws) {
                if (!t.tools.ws.CLOSED || t.tools.ws.CLOSED == 2) {
                  r(new Error("Unsupported WebSocket version detected: HyBi-00/Hixie-76"));
                  return;
                }
              } else {
                r(new Error("WebSocket not supported by this browser"));
                return;
              }
              if (e == null && (e = {}), (typeof location > "u" || location.protocol !== "https:") && typeof e.usingSecure > "u" && (t.log.trace("Disabling secure ports due to insecure page"), e.usingSecure = !1), typeof e.host < "u" && !Array.isArray(e.host) && (e.host = [e.host], t.websocket.connectConfig.usingSurf))
                for (var a = 0; a < e.host.length; a++)
                  e.host[a] = t.tools.appendSurf(e.host[a]);
              t.websocket.shutdown = !1;
              var s = function(p) {
                var k = !1, A = function() {
                  k || (k = !0, e && p < e.retries ? s(p + 1) : (t.websocket.connection = null, r.apply(null, arguments)));
                }, P = function() {
                  var S = t.tools.extend({}, t.websocket.connectConfig, e);
                  t.websocket.setup.findConnection(S, n, A);
                };
                p == 0 ? P() : setTimeout(P, e.delay * 1e3);
              };
              s(0);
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
            return t.tools.promise(function(e, n) {
              t.websocket.connection != null ? t.tools.isActive() || t.websocket.connection.readyState === t.tools.ws.CONNECTING ? (t.websocket.shutdown = !0, t.websocket.connection.promise = { resolve: e, reject: n }, t.websocket.connection.close()) : n(new Error("Current connection is still closing")) : n(new Error("No open connection with " + t.TITLE));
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
          setErrorCallbacks: function(e) {
            t.websocket.errorCallbacks = e;
          },
          /**
           * List of functions called for any connection closing event outside of an API call.<p/>
           * Also called when {@link websocket#disconnect} is called.
           *
           * @param {Function|Array<Function>} calls Single or array of <code>Function({Event} event)</code> calls.
           *
           * @memberof qz.websocket
           */
          setClosedCallbacks: function(e) {
            t.websocket.closedCallbacks = e;
          },
          /**
           * Whether to append the "surf" domain (e.g. "qz.surf") to the end of non-qualified hosts (except "localhost")
           *
           * @param {boolean} usingSurf=true Toggles automatic "surf" domain appending
           * @since 2.2.6
           *
           * @memberof qz.websocket
           */
          setUsingSurf: function(e) {
            t.websocket.connectConfig.usingSurf = e;
          },
          /**
           * The domain to automagically append to non-qualified hosts, such as "qz.surf", or "example.com"
           *
           * @param {string} surfDomain="qz.surf" The domain to append to non-qualified hosts.
           * @since 2.2.6
           *
           * @memberof qz.websocket
           */
          setSurfDomain: function(e) {
            e.indexOf(".") === 0 && (e = e.substring(1)), t.websocket.connectConfig.surfDomain = e;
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
          getNetworkInfo: t.compatible.networking,
          /**
           * @returns {Object<{socket: String, host: String, port: Number}>} Details of active websocket connection
           *
           * @memberof qz.websocket
           */
          getConnectionInfo: function() {
            if (t.tools.assertActive()) {
              var e = t.websocket.connection.url.split(/[:\/]+/g);
              return { socket: e[0], host: e[1], port: +e[2] };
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
          getDefault: function(e, n) {
            return t.websocket.dataPromise("printers.getDefault", null, e, n);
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
          find: function(e, n, r) {
            return t.websocket.dataPromise("printers.find", { query: e }, n, r);
          },
          /**
           * Provides a list, with additional information, for each printer available to QZ.
           *
           * @returns {Promise<Array<Object>|Object|Error>}
           *
           * @memberof qz.printers
           */
          details: function() {
            return t.websocket.dataPromise("printers.detail");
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
          startListening: function(e, n) {
            Array.isArray(e) || (e = [e]);
            var r = {
              printerNames: e
            };
            return n && n.jobData == !0 && (r.jobData = !0), n && n.maxJobData && (r.maxJobData = n.maxJobData), n && n.flavor && (r.flavor = n.flavor), t.websocket.dataPromise("printers.startListening", r);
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
          clearQueue: function(e) {
            return typeof e != "object" && (e = {
              printerName: e
            }), t.websocket.dataPromise("printers.clearQueue", e);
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
            return t.websocket.dataPromise("printers.stopListening");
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
            return t.websocket.dataPromise("printers.getStatus");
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
          setPrinterCallbacks: function(e) {
            t.printers.printerCallbacks = e;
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
          setDefaults: function(e) {
            t.tools.extend(t.printing.defaultConfig, e);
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
          create: function(e, n) {
            return new g(e, n);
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
        print: function(e, n) {
          var r = !1, a = [], s = [];
          arguments.length >= 3 && (typeof arguments[2] == "boolean" ? (r = arguments[2], arguments.length >= 5 && (a = arguments[3], s = arguments[4])) : arguments.length >= 4 && (a = arguments[2], s = arguments[3]), a && !Array.isArray(a) && (a = [a]), s && !Array.isArray(s) && (s = [s])), Array.isArray(e) || (e = [e]), Array.isArray(n[0]) || (n = [n]);
          for (var p = 0; p < n.length; p++)
            t.tools.relative(n[p]), t.compatible.data(n[p]);
          for (var k = function(C) {
            var E = {
              printer: C.config.getPrinter(),
              options: C.config.getOptions(),
              data: C.data
            };
            return t.websocket.dataPromise("print", E, C.signature, C.timestamp);
          }, A = [], P = 0; P < e.length || P < n.length; P++)
            (function(C) {
              var E = {
                config: e[Math.min(C, e.length - 1)],
                data: n[Math.min(C, n.length - 1)],
                signature: a[C],
                timestamp: s[C]
              };
              A.push(function() {
                return k(E);
              });
            })(P);
          var S = null;
          if (r) {
            var N = [];
            S = function(C) {
              N.push(C);
            }, A.push(function() {
              return t.tools.promise(function(C, E) {
                N.length ? E(N) : C();
              });
            });
          }
          var T = null;
          return A.reduce(function(C, E) {
            return T = C.catch(S).then(E), T;
          }, t.tools.promise(function(C) {
            C();
          })), T;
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
            return t.websocket.dataPromise("serial.findPorts");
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
          setSerialCallbacks: function(e) {
            t.serial.serialCallbacks = e;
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
          openPort: function(e, n) {
            var r = {
              port: e,
              options: n
            };
            return t.websocket.dataPromise("serial.openPort", r);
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
          sendData: function(e, n, r) {
            t.tools.versionCompare(2, 1, 0, 12) >= 0 && (typeof n != "object" && (n = {
              data: n,
              type: "PLAIN"
            }), n.type && n.type.toUpperCase() == "FILE" && (n.data = t.tools.absolute(n.data)));
            var a = {
              port: e,
              data: n,
              options: r
            };
            return t.websocket.dataPromise("serial.sendData", a);
          },
          /**
           * @param {string} port Name of port to close.
           *
           * @returns {Promise<null|Error>}
           *
           * @memberof qz.serial
           */
          closePort: function(e) {
            return t.websocket.dataPromise("serial.closePort", { port: e });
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
          open: function(e, n, r) {
            var a = {
              host: e,
              port: n,
              options: r
            };
            return t.websocket.dataPromise("socket.open", a);
          },
          /**
           * @param {string} host The connection hostname.
           * @param {number} port The connection port number.
           *
           * @memberof qz.socket
           */
          close: function(e, n) {
            var r = {
              host: e,
              port: n
            };
            return t.websocket.dataPromise("socket.close", r);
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
          sendData: function(e, n, r) {
            typeof r != "object" && (r = {
              data: r,
              type: "PLAIN"
            });
            var a = {
              host: e,
              port: n,
              data: r
            };
            return t.websocket.dataPromise("socket.sendData", a);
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
          setSocketCallbacks: function(e) {
            t.socket.socketCallbacks = e;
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
          listDevices: function(e) {
            return t.websocket.dataPromise("usb.listDevices", { includeHubs: e });
          },
          /**
           * @param {object} deviceInfo Config details of the HID device.
           *  @param deviceInfo.vendorId Hex string of USB device's vendor ID.
           *  @param deviceInfo.productId Hex string of USB device's product ID.
           * @returns {Promise<Array<string>|Error>} List of available (hexadecimal) interfaces on a USB device.
           *
           * @memberof qz.usb
           */
          listInterfaces: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("usb.listInterfaces", e);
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
          listEndpoints: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              interface: arguments[2]
            }), t.websocket.dataPromise("usb.listEndpoints", e);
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
          setUsbCallbacks: function(e) {
            t.usb.usbCallbacks = e;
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
          claimDevice: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              interface: arguments[2]
            }), t.websocket.dataPromise("usb.claimDevice", e);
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
          isClaimed: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("usb.isClaimed", e);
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
          sendData: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              data: arguments[3]
            }), t.tools.versionCompare(2, 1, 0, 12) >= 0 && (typeof e.data != "object" && (e.data = {
              data: e.data,
              type: "PLAIN"
            }), e.data.type && e.data.type.toUpperCase() == "FILE" && (e.data.data = t.tools.absolute(e.data.data))), t.websocket.dataPromise("usb.sendData", e);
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
          readData: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              responseSize: arguments[3]
            }), t.websocket.dataPromise("usb.readData", e);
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
          openStream: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2],
              responseSize: arguments[3],
              interval: arguments[4]
            }), t.websocket.dataPromise("usb.openStream", e);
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
          closeStream: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              endpoint: arguments[2]
            }), t.websocket.dataPromise("usb.closeStream", e);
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
          releaseDevice: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("usb.releaseDevice", e);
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
            return t.websocket.dataPromise("hid.listDevices");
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
            return t.websocket.dataPromise("hid.startListening");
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
            return t.websocket.dataPromise("hid.stopListening");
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
          setHidCallbacks: function(e) {
            t.hid.hidCallbacks = e;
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
          claimDevice: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("hid.claimDevice", e);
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
          isClaimed: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("hid.isClaimed", e);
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
          sendData: function(e) {
            if (typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              data: arguments[2],
              endpoint: arguments[3]
            }), t.tools.versionCompare(2, 1, 0, 12) >= 0)
              typeof e.data != "object" && (e.data = {
                data: e.data,
                type: "PLAIN"
              }), e.data.type && e.data.type.toUpperCase() == "FILE" && (e.data.data = t.tools.absolute(e.data.data));
            else if (typeof e.data == "object") {
              if (e.data.type.toUpperCase() !== "PLAIN" || typeof e.data.data != "string")
                return t.tools.reject(new Error("Data format is not supported with connected " + t.TITLE + " version " + t.websocket.connection.version));
              e.data = e.data.data;
            }
            return t.websocket.dataPromise("hid.sendData", e);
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
          readData: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              responseSize: arguments[2]
            }), t.websocket.dataPromise("hid.readData", e);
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
          sendFeatureReport: function(e) {
            return t.websocket.dataPromise("hid.sendFeatureReport", e);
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
          getFeatureReport: function(e) {
            return t.websocket.dataPromise("hid.getFeatureReport", e);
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
          openStream: function(e) {
            return typeof e != "object" && (e = {
              vendorId: arguments[0],
              productId: arguments[1],
              responseSize: arguments[2],
              interval: arguments[3]
            }), t.websocket.dataPromise("hid.openStream", e);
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
          closeStream: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("hid.closeStream", e);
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
          releaseDevice: function(e) {
            return typeof e != "object" && (e = { vendorId: arguments[0], productId: arguments[1] }), t.websocket.dataPromise("hid.releaseDevice", e);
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
          list: function(e, n) {
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.list", r);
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
          read: function(e, n) {
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.read", r);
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
          write: function(e, n) {
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.write", r);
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
          remove: function(e, n) {
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.remove", r);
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
          startListening: function(e, n) {
            n && typeof n.include < "u" && !Array.isArray(n.include) && (n.include = [n.include]), n && typeof n.exclude < "u" && !Array.isArray(n.exclude) && (n.exclude = [n.exclude]);
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.startListening", r);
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
          stopListening: function(e, n) {
            var r = t.tools.extend({ path: e }, n);
            return t.websocket.dataPromise("file.stopListening", r);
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
          setFileCallbacks: function(e) {
            t.file.fileCallbacks = e;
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
          device: function(e, n) {
            return t.tools.isVersion(2, 0) ? t.compatible.networking(e, n, null, null, function(r) {
              return { ip: r.ipAddress, mac: r.macAddress };
            }) : t.websocket.dataPromise("networking.device", {
              hostname: e,
              port: n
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
          hostname: function(e, n) {
            return t.tools.versionCompare(2, 2, 2) < 0 ? t.tools.promise(function(r, a) {
              t.websocket.dataPromise("networking.device", { hostname: e, port: n }).then(function(s) {
                console.log(s), r(s.hostname);
              });
            }) : t.websocket.dataPromise("networking.hostname");
          },
          /**
           * @param {string} [hostname] Hostname to try to connect to when determining network interfaces, defaults to "google.com"
           * @param {number} [port] Port to use with custom hostname, defaults to 443
           * @returns {Promise<Array<Object>|Error>} Connected system's network information.
           *
           * @memberof qz.networking
           * @since 2.1.0
           */
          devices: function(e, n) {
            return t.tools.isVersion(2, 0) ? t.compatible.networking(e, n, null, null, function(r) {
              return [{ ip: r.ipAddress, mac: r.macAddress }];
            }) : t.websocket.dataPromise("networking.devices", {
              hostname: e,
              port: n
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
          setCertificatePromise: function(e, n) {
            t.security.certHandler = e, t.security.rejectOnCertFailure = !!(n && n.rejectOnFailure);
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
          setSignaturePromise: function(e) {
            t.security.signatureFactory = e;
          },
          /**
           * Set which signing algorithm QZ will check signatures against.
           *
           * @param {string} algorithm The algorithm used in signing. Valid values: <code>[SHA1 | SHA256 | SHA512]</code>
           * @since 2.1.0
           *
           * @memberof qz.security
           */
          setSignatureAlgorithm: function(e) {
            t.compatible.algorithm() && (["SHA1", "SHA256", "SHA512"].indexOf(e.toUpperCase()) < 0 ? t.log.error("Signing algorithm '" + e + "' is not supported.") : t.security.signAlgorithm = e);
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
            return t.security.signAlgorithm;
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
          showDebug: function(e) {
            return t.DEBUG = e;
          },
          /**
           * Get internal branding title used by logs and exceptions (e.g "QZ Tray")
           *
           * @returns {string} Internal title used for logs and exceptions
           *
           * @memberof qz.api
           */
          getTitle: function() {
            return t.TITLE;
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
          getVersion: function(e) {
            return t.websocket.dataPromise("getVersion", e);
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
          isVersion: t.tools.isVersion,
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
          isVersionGreater: function(e, n, r, a) {
            return t.tools.versionCompare(e, n, r, a) > 0;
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
          isVersionLess: function(e, n, r, a) {
            return t.tools.versionCompare(e, n, r, a) < 0;
          },
          /**
           * Change the promise library used by QZ API.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} promiser <code>Function({function} resolver)</code> called to create new promises.
           *
           * @memberof qz.api
           */
          setPromiseType: function(e) {
            t.tools.promise = e;
          },
          /**
           * Change the SHA-256 hashing function used by QZ API.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} hasher <code>Function({function} message)</code> called to create hash of passed string.
           *
           * @memberof qz.api
           */
          setSha256Type: function(e) {
            t.tools.hash = e;
          },
          /**
           * Change the internal branding of "QZ Tray" for logs and exceptions
           * Must be called before any connection attempts are made to appear in messaging
           *
           * @param {string} title Internal name to be used in place of "QZ Tray" for logs and exceptions
           *
           * @memberof qz.api
           */
          setTitle: function(e) {
            t.TITLE = e;
          },
          /**
           * Change the WebSocket handler.
           * Should be called before any initialization to avoid possible errors.
           *
           * @param {Function} ws <code>Function({function} WebSocket)</code> called to override the internal WebSocket handler.
           *
           * @memberof qz.api
           */
          setWebSocketType: function(e) {
            t.tools.ws = e;
          }
        },
        /**
         * Version of this JavaScript library
         *
         * @constant {string}
         *
         * @memberof qz
         */
        version: t.VERSION
      };
      return y;
    })();
    (function() {
      f.exports = c;
    })();
  })(Y)), Y.exports;
}
var ze = He();
const D = /* @__PURE__ */ Se(ze);
let ie;
const ee = {
  async print(f, i) {
    const c = await xe(f, i);
    ie?.remove();
    const t = document.createElement("iframe");
    ie = t, t.title = "Cetak label Work Order", t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0";
    try {
      await new Promise((g, y) => {
        const e = setTimeout(() => y(new Error("Halaman cetak browser tidak selesai dimuat.")), 15e3);
        t.onload = () => {
          clearTimeout(e), g();
        }, t.onerror = () => {
          clearTimeout(e), y(new Error("Gagal memuat halaman cetak browser."));
        }, t.srcdoc = c, document.body.appendChild(t);
      }), t.contentWindow.addEventListener("afterprint", () => t.remove(), { once: !0 }), t.contentWindow.focus(), t.contentWindow.print();
    } catch (g) {
      throw t.remove(), g;
    }
  }
};
function fe(f) {
  let i = "";
  for (let t = 0; t < f.length; t += 32768)
    i += String.fromCharCode(...f.subarray(t, t + 32768));
  return btoa(i);
}
function Re(f) {
  return fe(new TextEncoder().encode(String(f ?? "")));
}
function Ve(f) {
  let i = "";
  if (f instanceof Uint8Array) {
    if (!f.length) throw new Error("Data cetak RawBT kosong.");
    i = fe(f);
  } else {
    const c = String(f ?? "");
    if (!c.trim()) throw new Error("Data cetak RawBT kosong.");
    i = Re(c);
  }
  return `intent:base64,${i}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
}
const pe = {
  async print(f, i) {
    const c = B(i), t = Ae(f, c), g = Ve(t);
    if (typeof document < "u" && document.body) {
      const y = document.createElement("a");
      y.href = g, y.style.display = "none", document.body.appendChild(y);
      try {
        y.click();
      } finally {
        y.remove();
      }
    } else typeof window < "u" && window.location && (window.location.href = g);
    return { rawbtPrint: !0, lang: c.rawbtLang, url: g };
  }
};
async function je(f) {
  const i = B(f || J());
  await te(null, { layoutTest: !0, timeoutSeconds: i.qzTimeout });
  const [c, t] = await Promise.allSettled([D.printers.find(), D.printers.getDefault()]);
  if (c.status === "rejected") throw c.reason;
  return {
    printers: Array.isArray(c.value) ? c.value : c.value ? [c.value] : [],
    defaultPrinter: t.status === "fulfilled" && t.value || ""
  };
}
async function Be(f) {
  const i = B(f);
  if (i.printMethod === "rawbt")
    return await pe.print(X, i), "RawBT Android";
  if (i.printMethod === "browser")
    return await ee.print(X, i), "Browser Print";
  const c = ue(X, i);
  await te(null, { layoutTest: !0, timeoutSeconds: i.qzTimeout });
  const t = i.printer || await D.printers.getDefault();
  return await D.print(D.configs.create(t, { encoding: "UTF-8" }), c), t;
}
function be(f, i) {
  try {
    const t = JSON.parse(f?._server_messages || "[]").map((g) => JSON.parse(g).message).filter(Boolean).join(" ");
    if (t) return t;
  } catch {
  }
  return i;
}
async function Qe(f) {
  const i = await fetch("/api/method/product_qr.wo_labels.labels.get_existing_label_numbers", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      "X-Frappe-CSRF-Token": window.csrf_token || ""
    },
    body: JSON.stringify({ name: f })
  }), c = await i.json();
  if (!i.ok) throw new Error(be(c, "Gagal memuat nomor urut label yang sudah terbit"));
  return c.message || [];
}
function Ge(f, { layoutTest: i = !1 } = {}) {
  D.security.setCertificatePromise(async () => {
    const c = i ? "/api/method/product_qr.wo_labels.qz_signing.layout_certificate" : `/api/method/product_qr.wo_labels.qz_signing.certificate?work_order=${encodeURIComponent(f)}`, t = await fetch(c, {
      cache: "no-store"
    });
    if (!t.ok) throw new Error("Sertifikat QZ Tray belum tersedia atau akses ditolak");
    return (await t.json()).message;
  }, { rejectOnFailure: !0 }), D.security.setSignatureAlgorithm("SHA512"), D.security.setSignaturePromise(async (c) => {
    const t = await fetch(i ? "/api/method/product_qr.wo_labels.qz_signing.layout_sign" : "/api/method/product_qr.wo_labels.qz_signing.sign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Frappe-CSRF-Token": window.csrf_token || ""
      },
      credentials: "same-origin",
      cache: "no-store",
      body: JSON.stringify(i ? { request: c } : { work_order: f, request: c })
    });
    if (!t.ok) throw new Error("Gagal menandatangani permintaan QZ Tray");
    return (await t.json()).message;
  });
}
async function te(f, { layoutTest: i = !1, timeoutSeconds: c = J()?.qzTimeout } = {}) {
  const t = B({ qzTimeout: c }).qzTimeout;
  if (Ge(f, { layoutTest: i }), !D.websocket.isActive()) {
    let g;
    try {
      await Promise.race([
        D.websocket.connect({ retries: 0 }),
        new Promise((y, e) => {
          g = setTimeout(() => {
            try {
              Promise.resolve(D.websocket.disconnect()).catch(() => {
              });
            } catch {
            }
            e(new Error(`QZ Tray tidak merespons dalam ${t} detik.`));
          }, t * 1e3);
        })
      ]);
    } finally {
      clearTimeout(g);
    }
  }
}
async function We(f, i = 0) {
  const c = i && typeof i == "object" ? i : { extra: i }, t = { name: f, extra: c.extra ?? 0 };
  c.appendCount !== void 0 && (t.append_count = c.appendCount), c.labelNumbers !== void 0 && (t.label_numbers = c.labelNumbers);
  const g = await fetch("/api/method/product_qr.wo_labels.labels.get_label_data", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-Frappe-CSRF-Token": window.csrf_token || ""
    },
    body: JSON.stringify(t)
  }), y = await g.json();
  if (!g.ok)
    throw new Error(be(y, "Gagal mengambil data label"));
  const { message: e } = y;
  if (!e)
    throw new Error("Data label kosong");
  const n = e.labels?.length || 0;
  if (!n || n !== e.label_count) throw new Error("Jumlah label tidak sesuai");
  const r = J(), a = B(r);
  if (c.output === "rawbt" || !c.output && a.printMethod === "rawbt")
    try {
      return await pe.print(e, r), { rawbtPrint: !0 };
    } catch (s) {
      throw new Error(`Cetak RawBT gagal: ${s.message || s}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  if (c.output === "browser" || !c.output && a.printMethod === "browser")
    try {
      return await ee.print(e, r), { browserPrint: !0 };
    } catch (s) {
      throw new Error(`Cetak browser gagal: ${s.message || s}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  try {
    await te(f, { timeoutSeconds: r?.qzTimeout });
    const s = r?.printer || await D.printers.getDefault(), p = D.configs.create(s, {
      encoding: "UTF-8"
    });
    return await D.print(p, ue(e, r)), !0;
  } catch (s) {
    console.error("QZ Tray Error:", s);
    try {
      return await ee.print(e, r), { browserFallback: !0 };
    } catch (p) {
      throw new Error(`Cetak gagal: ${s.message || s}. Cetak browser juga gagal: ${p.message || p}. Gunakan cetak ulang nomor label yang sudah terbit; jangan tambah label lagi.`);
    }
  }
}
const Je = {
  key: 0,
  class: "label-print-note",
  role: "status"
}, Ze = { id: "label-print-title" }, Ke = ["disabled"], Xe = {
  key: 0,
  class: "label-count-field"
}, Ye = ["max"], et = {
  key: 1,
  class: "label-count-field"
}, tt = {
  key: 0,
  class: "label-print-note"
}, nt = {
  key: 2,
  class: "label-count-field"
}, rt = { class: "label-print-note" }, at = { key: 0 }, ot = {
  key: 0,
  class: "label-print-note"
}, st = {
  key: 1,
  class: "label-print-note warning"
}, it = {
  key: 2,
  class: "label-print-note"
}, lt = ["value"], ut = {
  key: 1,
  class: "label-range"
}, ct = ["value"], dt = ["value"], ft = {
  key: 4,
  class: "label-print-note"
}, pt = { key: 3 }, bt = { key: 4 }, mt = { key: 5 }, kt = {
  key: 6,
  class: "label-print-note warning"
}, gt = { class: "dlg-actions" }, vt = ["disabled"], yt = ["disabled"], wt = { id: "wo-label-error-title" }, ht = { class: "error-dialog-message" }, Ct = {
  key: 0,
  class: "error-dialog-details"
}, St = { class: "dlg-actions" }, xt = {
  __name: "WorkOrderLabelDialogs",
  setup(f) {
    const i = _(null), c = _(null), t = _(null), g = _(null), y = _(""), e = _(!1), n = _("automatic"), r = _(1), a = _(0), s = _([]), p = _(""), k = _("single"), A = _(""), P = _(""), S = _(null), N = _(!1), T = _("");
    let C = 0;
    const E = V(() => a.value !== "" && Number.isInteger(Number(a.value)) && Number(a.value) >= 0), $ = V(() => r.value !== "" && Number.isInteger(Number(r.value)) && Number(r.value) >= 1 && Number(r.value) <= 1e4), R = V(() => Math.max(0, ...s.value.map((F) => Number(F.label_number) || 0))), w = V(() => k.value === "range" ? oe(s.value, A.value, P.value) : oe(s.value, p.value, p.value)), l = V(() => n.value === "automatic" ? O.labelCount + Number(a.value || 0) : n.value === "append" ? Number(r.value || 0) : w.value.length), u = V(() => n.value === "automatic" ? E.value && l.value >= 1 && l.value <= 1e4 : n.value === "append" ? s.value.length > 0 && $.value : l.value >= 1 && l.value <= 1e4);
    function q() {
      p.value = "", k.value = "single", A.value = "", P.value = "";
    }
    async function me(F = O.workOrder) {
      if (!F) return;
      y.value = "";
      const d = ++C;
      N.value = !0, T.value = "";
      try {
        const v = await Qe(F);
        d === C && F === O.workOrder && (s.value = v?.labels || [], S.value = v?.adonan_ke ?? null);
      } catch (v) {
        d === C && (s.value = [], S.value = null, T.value = v.message || "Gagal memuat nomor urut label.");
      } finally {
        d === C && (N.value = !1);
      }
    }
    ne(() => O.workOrder, (F) => {
      F && (n.value = "automatic", r.value = 1, a.value = 0, s.value = [], q(), S.value = null, me(F), re(() => {
        i.value?.open || i.value?.showModal();
      }));
    }), ne(g, (F) => {
      F && re(() => {
        c.value?.open || c.value?.showModal(), t.value?.focus();
      });
    });
    function G() {
      e.value || (i.value?.open && i.value.close(), C++, n.value = "automatic", r.value = 1, a.value = 0, s.value = [], q(), S.value = null, N.value = !1, T.value = "", O.workOrder = "", O.labelCount = 0, O.afterSave = "");
    }
    async function ke(F = "printer") {
      const d = O.workOrder;
      if (!(!d || !u.value || e.value)) {
        e.value = !0;
        try {
          const v = n.value === "automatic" ? { extra: Number(a.value) } : n.value === "append" ? { appendCount: Number(r.value) } : { labelNumbers: w.value };
          F === "browser" && (v.output = "browser");
          const K = await We(d, v);
          K?.browserFallback ? y.value = "Cetak QZ gagal. Dialog cetak browser dibuka; pilih printer atau Save as PDF. Periksa label yang mungkin sudah tercetak agar tidak rangkap." : K?.rawbtPrint ? y.value = "Pop-up cetak RawBT Android dibuka. Periksa hasil cetak di printer Bluetooth Anda." : K?.browserPrint && (y.value = "Dialog cetak browser dibuka. Pilih printer atau Save as PDF; membatalkan dialog tidak menghapus label yang sudah terbit."), e.value = !1, G();
        } catch (v) {
          g.value = {
            title: F === "browser" ? "Cetak Browser Gagal" : "Cetak Label Gagal",
            message: v.message || "Gagal terhubung ke QZ Tray atau printer.",
            details: [],
            hint: /sign|sertifikat|certificate/i.test(v.message || "") ? "Periksa sertifikat QZ Tray di komputer dan private key di server." : "Pastikan QZ Tray sedang berjalan di komputer Anda."
          };
        } finally {
          e.value = !1;
        }
      }
    }
    function Z() {
      c.value?.open && c.value.close(), g.value = null;
    }
    return (F, d) => (b(), m(I, null, [
      y.value ? (b(), m("p", Je, h(y.value), 1)) : M("", !0),
      o("dialog", {
        ref_key: "labelPrintDialog",
        ref: i,
        class: "dialog",
        "aria-labelledby": "label-print-title",
        onCancel: W(G, ["prevent"]),
        onClick: W(G, ["self"])
      }, [
        o("h3", Ze, h(x(O).afterSave ? `${x(O).afterSave} tersimpan` : "Cetak label?"), 1),
        o("p", null, [
          d[8] || (d[8] = U("Cetak label untuk Work Order ", -1)),
          o("strong", null, h(x(O).workOrder), 1),
          d[9] || (d[9] = U("?", -1))
        ]),
        o("p", null, [
          d[10] || (d[10] = U("Usulan otomatis dari Good Qty dan UOM: ", -1)),
          o("strong", null, h(x(O).labelCount) + " label", 1)
        ]),
        d[30] || (d[30] = o("label", { for: "label-count-mode" }, "Cara menentukan jumlah", -1)),
        L(o("select", {
          id: "label-count-mode",
          "onUpdate:modelValue": d[0] || (d[0] = (v) => n.value = v),
          class: "input label-dialog-select",
          style: { display: "block", width: "100%", "margin-top": "6px" }
        }, [
          d[11] || (d[11] = o("option", { value: "automatic" }, "Otomatis dari Good Qty", -1)),
          o("option", {
            value: "append",
            disabled: N.value || !s.value.length
          }, "Tambah setelah cetak awal", 8, Ke),
          d[12] || (d[12] = o("option", { value: "specific" }, "Pilih nomor urut label untuk cetak ulang", -1))
        ], 512), [
          [z, n.value]
        ]),
        n.value === "automatic" ? (b(), m("div", Xe, [
          d[13] || (d[13] = o("label", { for: "extra-label-count" }, "Label tambahan", -1)),
          L(o("input", {
            id: "extra-label-count",
            "onUpdate:modelValue": d[1] || (d[1] = (v) => a.value = v),
            type: "number",
            min: "0",
            max: Math.max(0, 1e4 - x(O).labelCount),
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 8, Ye), [
            [
              j,
              a.value,
              void 0,
              { number: !0 }
            ]
          ]),
          d[14] || (d[14] = o("p", { class: "label-print-note" }, "Jumlah awal mengikuti Good Qty.", -1))
        ])) : M("", !0),
        n.value === "append" ? (b(), m("div", et, [
          d[15] || (d[15] = o("label", { for: "append-label-count" }, "Jumlah label lanjutan", -1)),
          L(o("input", {
            id: "append-label-count",
            "onUpdate:modelValue": d[2] || (d[2] = (v) => r.value = v),
            type: "number",
            min: "1",
            max: "10000",
            step: "1",
            inputmode: "numeric",
            class: "input",
            style: { display: "block", width: "100%", "margin-top": "6px" }
          }, null, 512), [
            [
              j,
              r.value,
              void 0,
              { number: !0 }
            ]
          ]),
          $.value ? (b(), m("p", tt, "Nomor baru: #" + h(R.value + 1) + "–#" + h(R.value + Number(r.value)) + " · setelah label awal yang sudah terbit.", 1)) : M("", !0)
        ])) : M("", !0),
        n.value === "specific" ? (b(), m("div", nt, [
          d[26] || (d[26] = o("label", { for: "label-number-select" }, "Nomor urut label yang dicetak ulang", -1)),
          o("p", rt, [
            d[16] || (d[16] = U("Nomor urut terikat ke Work Order ini", -1)),
            S.value !== null ? (b(), m("span", at, " · Adonan ke " + h(S.value), 1)) : M("", !0),
            d[17] || (d[17] = U(".", -1))
          ]),
          N.value ? (b(), m("p", ot, "Memuat nomor urut label…")) : T.value ? (b(), m("p", st, h(T.value), 1)) : s.value.length ? (b(), m(I, { key: 3 }, [
            L(o("select", {
              id: "reprint-mode-select",
              "onUpdate:modelValue": d[3] || (d[3] = (v) => k.value = v),
              "aria-label": "Jenis cetak ulang",
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [...d[18] || (d[18] = [
              o("option", { value: "single" }, "Satu nomor", -1),
              o("option", { value: "range" }, "Rentang nomor", -1)
            ])], 512), [
              [z, k.value]
            ]),
            k.value === "single" ? L((b(), m("select", {
              key: 0,
              id: "label-number-select",
              "onUpdate:modelValue": d[4] || (d[4] = (v) => p.value = v),
              class: "input label-dialog-select",
              style: { display: "block", width: "100%", "margin-top": "6px" }
            }, [
              d[19] || (d[19] = o("option", { value: "" }, "Pilih nomor label", -1)),
              (b(!0), m(I, null, H(s.value, (v) => (b(), m("option", {
                key: v.label_number,
                value: v.label_number
              }, " Label #" + h(v.label_number) + " · Adonan ke " + h(v.adonan_ke ?? "—"), 9, lt))), 128))
            ], 512)), [
              [
                z,
                p.value,
                void 0,
                { number: !0 }
              ]
            ]) : (b(), m("div", ut, [
              o("label", null, [
                d[21] || (d[21] = U("Dari ", -1)),
                L(o("select", {
                  id: "label-range-from",
                  "onUpdate:modelValue": d[5] || (d[5] = (v) => A.value = v),
                  class: "input label-dialog-select"
                }, [
                  d[20] || (d[20] = o("option", { value: "" }, "#", -1)),
                  (b(!0), m(I, null, H(s.value, (v) => (b(), m("option", {
                    key: v.label_number,
                    value: v.label_number
                  }, "#" + h(v.label_number), 9, ct))), 128))
                ], 512), [
                  [
                    z,
                    A.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              o("label", null, [
                d[23] || (d[23] = U("Sampai ", -1)),
                L(o("select", {
                  id: "label-range-to",
                  "onUpdate:modelValue": d[6] || (d[6] = (v) => P.value = v),
                  class: "input label-dialog-select"
                }, [
                  d[22] || (d[22] = o("option", { value: "" }, "#", -1)),
                  (b(!0), m(I, null, H(s.value, (v) => (b(), m("option", {
                    key: v.label_number,
                    value: v.label_number
                  }, "#" + h(v.label_number), 9, dt))), 128))
                ], 512), [
                  [
                    z,
                    P.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])
            ]))
          ], 64)) : (b(), m("p", it, "Belum ada label terbit untuk Work Order ini. Cetak otomatis dari Good Qty dahulu.")),
          w.value.length ? (b(), m("p", ft, [
            d[24] || (d[24] = U("Dipilih: ", -1)),
            o("strong", null, h(w.value.length === 1 ? `Label #${w.value[0]}` : `Label #${w.value[0]}–#${w.value.at(-1)} (${w.value.length} label)`), 1),
            d[25] || (d[25] = U(". QR akan memakai mapping label yang sama.", -1))
          ])) : M("", !0)
        ])) : M("", !0),
        u.value && n.value === "automatic" ? (b(), m("p", pt, [
          d[27] || (d[27] = U("Total cetak otomatis: ", -1)),
          o("strong", null, h(l.value) + " label", 1)
        ])) : u.value && n.value === "append" ? (b(), m("p", bt, [
          d[28] || (d[28] = U("Label lanjutan: ", -1)),
          o("strong", null, h(l.value) + " label", 1)
        ])) : u.value && n.value === "specific" ? (b(), m("p", mt, [
          d[29] || (d[29] = U("Total cetak ulang: ", -1)),
          o("strong", null, h(l.value) + " label", 1)
        ])) : (b(), m("p", kt, h(n.value === "append" ? "Masukkan jumlah label lanjutan 1–10.000." : n.value === "specific" ? k.value === "range" ? "Pilih nomor awal dan akhir rentang label untuk dicetak ulang." : "Pilih satu nomor label untuk dicetak ulang." : "Masukkan jumlah ekstra bulat yang valid; batas 10.000 label per cetakan."), 1)),
        o("div", gt, [
          o("button", {
            class: "btn",
            disabled: e.value,
            onClick: G
          }, "Nanti saja", 8, vt),
          o("button", {
            class: "btn btn-primary",
            disabled: !u.value || e.value,
            onClick: d[7] || (d[7] = (v) => ke())
          }, h(e.value ? "Memproses…" : "Ya, Cetak Label"), 9, yt)
        ])
      ], 544),
      o("dialog", {
        ref_key: "errorDialog",
        ref: c,
        class: "dialog error-dialog",
        "aria-labelledby": "wo-label-error-title",
        onCancel: W(Z, ["prevent"]),
        onClick: W(Z, ["self"])
      }, [
        d[31] || (d[31] = o("div", {
          class: "error-dialog-icon",
          "aria-hidden": "true"
        }, "!", -1)),
        o("h2", wt, h(g.value?.title), 1),
        o("p", ht, h(g.value?.message), 1),
        g.value?.details?.length ? (b(), m("ul", Ct, [
          (b(!0), m(I, null, H(g.value.details, (v) => (b(), m("li", { key: v }, h(v), 1))), 128))
        ])) : M("", !0),
        o("div", St, [
          o("button", {
            ref_key: "errorClose",
            ref: t,
            class: "btn btn-primary",
            onClick: Z
          }, "Tutup", 512)
        ])
      ], 544)
    ], 64));
  }
}, Tn = /* @__PURE__ */ de(xt, [["__scopeId", "data-v-0f74b8cc"]]);
function At({ selected: f = "", printers: i = [], defaultPrinter: c = "", loaded: t = !1, lastPrinted: g = "" } = {}) {
  const y = f || c;
  return y ? t && i.includes(y) ? { name: y, detail: "Terdeteksi oleh QZ Tray. Status fisik online/offline belum diperiksa." } : g === y ? { name: y, detail: "Tujuan cetak TEST terakhir. Pengiriman job bukan konfirmasi hasil cetak fisik." } : { name: y, detail: t ? "Belum terdeteksi dalam daftar QZ Tray. Periksa printer atau muat ulang daftar." : "Nama tersimpan; belum diverifikasi oleh QZ Tray." } : {
    name: "Belum diketahui",
    detail: t ? "Printer default sistem belum tersedia. Pilih printer dari daftar." : "Klik Hubungkan / muat printer untuk melihat nama printer."
  };
}
const Pt = {
  class: "panel settings-panel pqr-layout",
  "aria-labelledby": "pqr-layout-title"
}, _t = { class: "panel-head" }, Tt = { class: "p-ico" }, Lt = { class: "panel-body" }, Et = { class: "settings-block" }, Nt = { class: "settings-control" }, Ot = { class: "form-grid cols2" }, qt = { class: "field" }, Ut = ["value"], Ft = {
  key: 0,
  class: "field"
}, Mt = ["value"], It = {
  key: 1,
  class: "field"
}, Dt = { value: "" }, $t = ["value"], Ht = {
  key: 2,
  class: "field"
}, zt = { for: "pqr-qzTimeout" }, Rt = ["min", "max", "step"], Vt = {
  class: "settings-note",
  "data-label-printer-destination": "",
  "aria-live": "polite"
}, jt = {
  key: 1,
  class: "settings-note",
  "aria-live": "polite"
}, Bt = {
  key: 2,
  class: "settings-note",
  "aria-live": "polite"
}, Qt = { class: "pqr-layout-actions" }, Gt = ["disabled"], Wt = ["disabled"], Jt = { class: "settings-block" }, Zt = { class: "settings-control" }, Kt = { class: "form-grid cols2" }, Xt = ["for"], Yt = ["id"], en = ["id", "onUpdate:modelValue", "min", "max", "step"], tn = { class: "hint" }, nn = { class: "settings-block" }, rn = { class: "settings-control" }, an = { class: "form-grid cols2" }, on = ["for"], sn = ["id", "onUpdate:modelValue", "min", "max", "step"], ln = { class: "settings-block" }, un = { class: "settings-control" }, cn = { class: "form-grid cols2" }, dn = ["for"], fn = ["id", "onUpdate:modelValue", "min", "max", "step"], pn = { class: "field" }, bn = ["value"], mn = { class: "field" }, kn = ["for"], gn = ["id", "min", "max", "step"], vn = { class: "field" }, yn = { class: "field wide" }, wn = {
  key: 0,
  class: "settings-alerts"
}, hn = { class: "panel-foot" }, Cn = ["disabled"], Sn = ["disabled"], Ln = {
  __name: "LabelLayoutSettings",
  setup(f) {
    const i = _(J() || { ...ae }), c = V(() => B(i.value)), t = _([]), g = _(""), y = _(!1), e = _(""), n = _(!1), r = _(""), a = _(!1), s = V(() => [...new Set([i.value.printer, ...t.value].filter(Boolean))]), p = V(() => At({
      selected: i.value.printer,
      printers: t.value,
      defaultPrinter: g.value,
      loaded: y.value,
      lastPrinted: e.value
    })), k = Q.filter((w) => ["leftX", "leftY", "qrSize"].includes(w.key)), A = Q.filter((w) => ["rightX", "rightY", "textWidth", "prefixFontSize", "fontSize", "productFontSize", "lineHeight", "nameLines"].includes(w.key)), P = Q.find((w) => w.key === "qzTimeout"), S = Q.find((w) => w.key === "cornerFontSize"), N = Q.filter((w) => w !== P && w !== S && !k.includes(w) && !A.includes(w));
    async function T(w, l) {
      if (!n.value) {
        n.value = !0, r.value = "", a.value = !1;
        try {
          await w(), r.value = l;
        } catch (u) {
          a.value = !0, r.value = u.message || "Pengaturan label gagal.";
        } finally {
          n.value = !1;
        }
      }
    }
    function C() {
      T(() => {
        i.value = Le(i.value);
      }, "Pengaturan label disimpan di perangkat ini.");
    }
    function E() {
      T(() => {
        Ee(), i.value = { ...ae };
      }, "Kembali menggunakan default ZPL asli.");
    }
    function $() {
      c.value.printMethod === "qz" && T(async () => {
        try {
          const w = await je(c.value);
          t.value = w.printers, g.value = w.defaultPrinter, y.value = !0;
        } catch (w) {
          throw t.value = [], g.value = "", y.value = !1, e.value = "", w;
        }
      }, "Daftar printer diperbarui.");
    }
    function R() {
      const w = c.value.printMethod;
      T(async () => {
        const u = c.value, q = await Be(u);
        e.value = q, u.printMethod === "qz" && !u.printer && (g.value = q);
      }, w === "rawbt" ? "Pop-up cetak TEST RawBT dibuka. Tidak ada serial produksi yang dibuat." : w === "browser" ? "Dialog cetak TEST browser dibuka. Tidak ada serial produksi yang dibuat." : "Label TEST dikirim. Tidak ada serial produksi yang dibuat.");
    }
    return ve($), (w, l) => (b(), m("section", Pt, [
      o("div", _t, [
        o("span", Tt, [
          le(x(he), {
            size: 15,
            "stroke-width": 1.9
          })
        ]),
        l[9] || (l[9] = o("h2", { id: "pqr-layout-title" }, "Pengaturan layout label", -1)),
        l[10] || (l[10] = o("span", { class: "lead" }, "Khusus browser dan perangkat ini.", -1))
      ]),
      o("div", Lt, [
        o("div", Et, [
          l[17] || (l[17] = o("div", { class: "settings-block-head" }, [
            o("h3", null, "Printer label"),
            o("p", { class: "hint" }, "Daftar printer dimuat otomatis saat pengaturan dibuka. Gunakan printer ZPL. Cetak TEST hanya untuk memeriksa layout dengan data contoh, tanpa Work Order.")
          ], -1)),
          o("div", Nt, [
            o("div", Ot, [
              o("div", qt, [
                l[11] || (l[11] = o("label", { for: "pqr-printMethod" }, "Metode cetak", -1)),
                L(o("select", {
                  id: "pqr-printMethod",
                  "onUpdate:modelValue": l[0] || (l[0] = (u) => i.value.printMethod = u),
                  class: "input"
                }, [
                  (b(!0), m(I, null, H(x(Pe), (u) => (b(), m("option", {
                    key: u.value,
                    value: u.value
                  }, h(u.label), 9, Ut))), 128))
                ], 512), [
                  [z, i.value.printMethod]
                ])
              ]),
              i.value.printMethod === "rawbt" ? (b(), m("div", Ft, [
                l[12] || (l[12] = o("label", { for: "pqr-rawbtLang" }, "Bahasa printer", -1)),
                L(o("select", {
                  id: "pqr-rawbtLang",
                  "onUpdate:modelValue": l[1] || (l[1] = (u) => i.value.rawbtLang = u),
                  class: "input"
                }, [
                  (b(!0), m(I, null, H(x(_e), (u) => (b(), m("option", {
                    key: u.value,
                    value: u.value
                  }, h(u.label), 9, Mt))), 128))
                ], 512), [
                  [z, i.value.rawbtLang]
                ])
              ])) : M("", !0),
              i.value.printMethod === "qz" ? (b(), m("div", It, [
                l[13] || (l[13] = o("label", { for: "pqr-printer" }, "Printer label", -1)),
                L(o("select", {
                  id: "pqr-printer",
                  "onUpdate:modelValue": l[2] || (l[2] = (u) => i.value.printer = u),
                  class: "input"
                }, [
                  o("option", Dt, h(g.value ? `Default sistem — ${g.value}` : "Printer default sistem (nama belum dimuat)"), 1),
                  (b(!0), m(I, null, H(s.value, (u) => (b(), m("option", {
                    key: u,
                    value: u
                  }, h(u) + h(y.value && !t.value.includes(u) ? " — belum terdeteksi" : ""), 9, $t))), 128))
                ], 512), [
                  [z, i.value.printer]
                ])
              ])) : M("", !0),
              i.value.printMethod === "qz" ? (b(), m("div", Ht, [
                o("label", zt, h(x(P).label), 1),
                L(o("input", {
                  id: "pqr-qzTimeout",
                  "onUpdate:modelValue": l[3] || (l[3] = (u) => i.value.qzTimeout = u),
                  class: "input",
                  type: "number",
                  min: x(P).min,
                  max: x(P).max,
                  step: x(P).step,
                  "aria-describedby": "pqr-timeout-note"
                }, null, 8, Rt), [
                  [
                    j,
                    i.value.qzTimeout,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : M("", !0)
            ]),
            i.value.printMethod === "qz" ? (b(), m(I, { key: 0 }, [
              l[16] || (l[16] = o("p", {
                id: "pqr-timeout-note",
                class: "hint"
              }, "1–60 detik; default 8. Batas menunggu koneksi QZ, bukan durasi cetak fisik. Simpan agar dipakai saat cetak Work Order. Jika koneksi gagal atau timeout, cetak Work Order beralih ke dialog cetak browser.", -1)),
              o("p", Vt, [
                l[14] || (l[14] = U("Printer tujuan: ", -1)),
                o("strong", null, h(p.value.name), 1),
                l[15] || (l[15] = o("br", null, null, -1)),
                U(h(p.value.detail), 1)
              ])
            ], 64)) : i.value.printMethod === "rawbt" ? (b(), m("p", jt, "Cetak langsung dari HP Android ke printer thermal Bluetooth melalui aplikasi RawBT. Simpan pengaturan ini agar tombol cetak Work Order langsung membuka RawBT.")) : (b(), m("p", Bt, "Membuka dialog cetak browser atau layanan cetak perangkat ini.")),
            o("div", Qt, [
              i.value.printMethod === "qz" ? (b(), m("button", {
                key: 0,
                type: "button",
                class: "btn",
                disabled: n.value,
                onClick: $
              }, "Muat ulang printer", 8, Gt)) : M("", !0),
              o("button", {
                type: "button",
                class: "btn",
                disabled: n.value,
                onClick: R
              }, "Cetak label TEST", 8, Wt)
            ])
          ])
        ]),
        o("div", Jt, [
          l[20] || (l[20] = o("div", { class: "settings-block-head" }, [
            o("h3", null, "Ukuran dan media"),
            o("p", { class: "hint" }, "Dasar ZPL asli: 2 kolom, ^PW800, ^LL160, 203 DPI. Pengaturan ini hanya untuk penyesuaian.")
          ], -1)),
          o("div", Zt, [
            o("div", Kt, [
              (b(!0), m(I, null, H(x(N), (u) => (b(), m("div", {
                key: u.key,
                class: "field"
              }, [
                o("label", {
                  for: `pqr-${u.key}`
                }, h(u.label), 9, Xt),
                u.key === "dpi" ? L((b(), m("select", {
                  key: 0,
                  id: `pqr-${u.key}`,
                  "onUpdate:modelValue": l[4] || (l[4] = (q) => i.value.dpi = q),
                  class: "input"
                }, [...l[18] || (l[18] = [
                  o("option", { value: 203 }, "203", -1),
                  o("option", { value: 300 }, "300", -1),
                  o("option", { value: 600 }, "600", -1)
                ])], 8, Yt)), [
                  [
                    z,
                    i.value.dpi,
                    void 0,
                    { number: !0 }
                  ]
                ]) : L((b(), m("input", {
                  key: 1,
                  id: `pqr-${u.key}`,
                  "onUpdate:modelValue": (q) => i.value[u.key] = q,
                  class: "input",
                  type: "number",
                  min: u.min,
                  max: u.max,
                  step: u.step
                }, null, 8, en)), [
                  [
                    j,
                    i.value[u.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            o("p", tn, "Lebar media: " + h(c.value.width * c.value.columns + c.value.gap * (c.value.columns - 1)) + " mm.", 1),
            l[19] || (l[19] = o("p", { class: "settings-note" }, "Margin tambahan 0 mempertahankan posisi asli. Pengaturan konten kiri/kanan di bawah berlaku di dalam setiap label, bukan untuk membedakan dua kolom cetak. Samakan ukuran media dan sensor gap di printer.", -1))
          ])
        ]),
        o("div", nn, [
          l[22] || (l[22] = o("div", { class: "settings-block-head" }, [
            o("h3", null, "Konten kiri — QR"),
            o("p", { class: "hint" }, 'Atur posisi dan ukuran QR tanpa menggeser konten kanan. QR selalu dicetak dengan identitas serial yang sama. Kotak "adonan ke" di kiri atas ikut bergeser bersama QR.')
          ], -1)),
          o("div", rn, [
            o("div", an, [
              (b(!0), m(I, null, H(x(k), (u) => (b(), m("div", {
                key: u.key,
                class: "field"
              }, [
                o("label", {
                  for: `pqr-${u.key}`
                }, h(u.label), 9, on),
                L(o("input", {
                  id: `pqr-${u.key}`,
                  "onUpdate:modelValue": (q) => i.value[u.key] = q,
                  class: "input",
                  type: "number",
                  min: u.min,
                  max: u.max,
                  step: u.step
                }, null, 8, sn), [
                  [
                    j,
                    i.value[u.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128))
            ]),
            l[21] || (l[21] = o("p", { class: "settings-note" }, "Geser 0 memakai posisi ZPL asli. Nilai negatif menggeser ke kiri/atas, positif ke kanan/bawah; posisi tidak melewati titik nol media. QR acuan 16 memakai magnifikasi 4 pada 203 DPI. Perbesar area label bila konten terpotong.", -1))
          ])
        ]),
        o("div", ln, [
          l[28] || (l[28] = o("div", { class: "settings-block-head" }, [
            o("h3", null, "Konten kanan — Teks"),
            o("p", { class: "hint" }, "Atur blok prefix, nama produk, SKU, MFG, EXP, footer dan nomor urut secara terpisah dari QR. Nama produk tetap dicetak.")
          ], -1)),
          o("div", un, [
            o("div", cn, [
              (b(!0), m(I, null, H(x(A), (u) => (b(), m("div", {
                key: u.key,
                class: "field"
              }, [
                o("label", {
                  for: `pqr-${u.key}`
                }, h(u.label), 9, dn),
                L(o("input", {
                  id: `pqr-${u.key}`,
                  "onUpdate:modelValue": (q) => i.value[u.key] = q,
                  class: "input",
                  type: "number",
                  min: u.min,
                  max: u.max,
                  step: u.step
                }, null, 8, fn), [
                  [
                    j,
                    i.value[u.key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]))), 128)),
              o("div", pn, [
                l[23] || (l[23] = o("label", { for: "pqr-font" }, "Font nomor pojok", -1)),
                L(o("select", {
                  id: "pqr-font",
                  "onUpdate:modelValue": l[5] || (l[5] = (u) => i.value.font = u),
                  class: "input"
                }, [
                  (b(!0), m(I, null, H(x(Te), (u) => (b(), m("option", {
                    key: u.value,
                    value: u.value
                  }, h(u.label), 9, bn))), 128))
                ], 512), [
                  [z, i.value.font]
                ])
              ]),
              o("div", mn, [
                o("label", {
                  for: `pqr-${x(S).key}`
                }, h(x(S).label), 9, kn),
                L(o("input", {
                  id: `pqr-${x(S).key}`,
                  "onUpdate:modelValue": l[6] || (l[6] = (u) => i.value[x(S).key] = u),
                  class: "input",
                  type: "number",
                  min: x(S).min,
                  max: x(S).max,
                  step: x(S).step
                }, null, 8, gn), [
                  [
                    j,
                    i.value[x(S).key],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              o("div", vn, [
                l[25] || (l[25] = o("label", { for: "pqr-align" }, "Perataan teks", -1)),
                L(o("select", {
                  id: "pqr-align",
                  "onUpdate:modelValue": l[7] || (l[7] = (u) => i.value.align = u),
                  class: "input"
                }, [...l[24] || (l[24] = [
                  o("option", { value: "left" }, "Kiri", -1),
                  o("option", { value: "center" }, "Tengah", -1),
                  o("option", { value: "right" }, "Kanan", -1)
                ])], 512), [
                  [z, i.value.align]
                ])
              ]),
              o("div", yn, [
                l[26] || (l[26] = o("label", { for: "pqr-footer" }, "Footer", -1)),
                L(o("input", {
                  id: "pqr-footer",
                  "onUpdate:modelValue": l[8] || (l[8] = (u) => i.value.footer = u),
                  maxlength: "100",
                  class: "input"
                }, null, 512), [
                  [j, i.value.footer]
                ])
              ])
            ]),
            l[27] || (l[27] = o("p", { class: "settings-note" }, "Lebar 0 mengikuti sisa area label; ukuran prefix 0 mengikuti font asli. Jumlah baris nama menambah ruang sebelum SKU/MFG/EXP. Geser teks juga memindahkan nomor urut, tanpa menggeser QR. Periksa hasil penyesuaian dengan cetak TEST.", -1))
          ])
        ])
      ]),
      r.value ? (b(), m("div", wn, [
        o("p", {
          role: "status",
          class: ye(a.value ? "err" : "hint")
        }, h(r.value), 3)
      ])) : M("", !0),
      o("div", hn, [
        o("button", {
          type: "button",
          class: "btn btn-primary",
          disabled: n.value,
          onClick: C
        }, "Simpan layout label", 8, Cn),
        o("button", {
          type: "button",
          class: "btn",
          disabled: n.value,
          onClick: E
        }, "Pulihkan default ZPL", 8, Sn)
      ])
    ]));
  }
};
function En(f, i = 0) {
  const c = `/product_qr_work_order_label?name=${encodeURIComponent(f)}`;
  return i > 0 ? `${c}&extra=${i}` : c;
}
export {
  Ln as LabelLayoutSettings,
  _n as WorkOrderLabelButton,
  Tn as WorkOrderLabelDialogs,
  te as connectQz,
  Oe as labelCountForWorkOrder,
  O as labelPrintPrompt,
  ce as labelSource,
  qe as offerLabelPrint,
  We as printLabels,
  En as workOrderLabelUrl
};
