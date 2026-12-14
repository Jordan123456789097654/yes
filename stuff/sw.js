try {
  importScripts(getAsset("sj/jet.sw.js"));
} catch (e) {
  console.warn("[sw] jet.sw.js did not load:", e && (e.message || e));
}
self.addEventListener("install", () => {
  void self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("message", (event) => {
  var _ = "_";
  const _1 = event.data;
  _ = 12;
  if (!_1 || typeof _1 !== "object") return;
  if (_1.type === "OPM:claim")
    event.waitUntil(self.clients.claim().catch(() => {}));
  if (_1.type === "OPM:route" && _1.key) _kj(_1, event);
  if (_1.type === "OPM:unroute" && _1.key) _kk(_1.key, event);
  if (_1.type === "OPM:relay") {
    _km(event.source && event.source.id, !!_1.on);
    var _2 = (function (s, h) {
      return s + h;
    })(7, 2);
    const _a = event.ports && event.ports[0];
    _2 = 13;
    if (_a) _a.postMessage({ ok: !![], relay: _3n.size });
  }
  if (_1.type === "OPM:mirror") _kp(_1.prefix, _1.base === ![] ? ![] : _1.base);
});
self.addEventListener("error", function (event) {
  if (_ke(event.error ?? event)) {
    try {
      event.preventDefault();
    } catch {}
    _kf();
  }
});
self.addEventListener("unhandledrejection", function (event) {
  if (_ke(event.reason ?? event)) {
    try {
      event.preventDefault();
    } catch {}
    _kf();
  }
});
var _3 = "_3";
const XO = {
  "Cross-Origin-Embedder-Policy": "credentialless",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "cross-origin",
};
_3 = (function () {
  return 8;
})();
function _kd(res) {
  try {
    if (!res) return res;
    var _4 = (function (s, h) {
      return s ^ h;
    })(831129, 831129);
    const _b = res.headers.has("X-Frame-Options");
    _4 = 2;
    var _5 = (function (s, h) {
      return s + h;
    })(0, 3);
    const _c = res.headers.get("Content-Security-Policy") || "";
    _5 = 11;
    if (!_b && !/frame-ancestors/i.test(_c)) return res;
    var _6 = (function (s, h) {
      return s ^ h;
    })(151433, 151436);
    const h = new Headers(res.headers);
    _6 = 9;
    h.delete("X-Frame-Options");
    if (/frame-ancestors/i.test(_c)) {
      var _7 = (function (s, h) {
        return s ^ h;
      })(148872, 148879);
      const _d = _c
        .split(";")
        .map((d) => d.trim())
        .filter((d) => d && !/^frame-ancestors/i.test(d));
      _7 = 13;
      if (_d.length) h.set("Content-Security-Policy", _d.join("; "));
      else h.delete("Content-Security-Policy");
    }
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers: h,
    });
  } catch (e) {
    return res;
  }
}
var _8 = "_8";
const _e = (req) =>
  req.mode === "navigate" ||
  ["document", "iframe", "frame", "embed", "object"].includes(req.destination);
_8 = 2;
function _ke(e) {
  var _9 = "_9";
  const s = [e?.name, e?.message, String(e)].join(" ");
  _9 = (function () {
    return 0;
  })();
  if (!/NotFound/i.test(s)) return ![];
  if (/cache/i.test(s)) return ![];
  return /IDB|IndexedDB|IDBDatabase|IDBObjectStore|"transaction" on|"open" on|deleteDatabase|object store/i.test(
    s,
  );
}
var _10 = (function (s, h) {
  return s ^ h;
})(174561, 174565);
let _f = ![];
_10 = (function () {
  return "_10";
})();
async function _kf() {
  var _75 = "2|1|0".split("|"),
    _76 = 0;
  while (!![]) {
    switch (+_75[_76++]) {
      case 0:
        try {
          var _11 = (function (s, h) {
            return s ^ h;
          })(443541, 443540);
          const _g = (name) =>
            new Promise((res) => {
              const _h = () => {
                const _i = indexedDB.deleteDatabase(name);
                _i.onsuccess = _i.onerror = _i.onblocked = res;
              };
              const _j = indexedDB.open(name);
              _j.onsuccess = () => {
                var _77 = "0|1".split("|"),
                  _78 = 0;
                while (!![]) {
                  switch (+_77[_78++]) {
                    case 0:
                      _j.result.close();
                      continue;
                    case 1:
                      _h();
                      continue;
                  }
                  break;
                }
              };
              _j.onerror = _h;
            });
          _11 = (function () {
            return 3;
          })();
          await _g("__jet_controller");
          var _12 = (function (s, h) {
            return s ^ h;
          })(973341, 973333);
          const _k = await self.clients.matchAll({
            type: "window",
            includeUncontrolled: !![],
          });
          _12 = (function () {
            return 3;
          })();
          var _13 = (function (s, h) {
            return s ^ h;
          })(220551, 220559);
          const _l = await caches.keys();
          _13 = (function () {
            return "_13";
          })();
          await Promise.all(_l.map((name) => caches.delete(name)));
          await self.registration.unregister();
          for (const _m of _k) _m.navigate(_m.url);
          console.log("[sw] attempted to fix self");
        } catch (err) {
          console.error("failed to fix:", err);
        }
        continue;
      case 1:
        _f = (function () {
          return !![];
        })();
        continue;
      case 2:
        if (_f) return;
        continue;
    }
    break;
  }
}
var _14 = "_14";
const _n = new Map();
_14 = (function () {
  return "_14";
})();
var _15 = "_15";
const _o = "relay";
_15 = (function () {
  return "_15";
})();
var _16 = (function (s, h) {
  return s + h;
})(1, 3);
let _p = ![];
_16 = (function () {
  return 3;
})();
function _kg() {
  var _17 = (function (s, h) {
    return s + h;
  })(2, 3);
  const _q = {
    cache: "",
    chats: "id",
    bookmarks: "id",
    mvies: "id",
    routes: "",
    auth: "",
    blox: "",
    relay: "",
  };
  _17 = (function () {
    return 5;
  })();
  var _18 = (function (s, h) {
    return s + h;
  })(9, 3);
  const _r = (d) => {
    for (const n in _q) {
      try {
        if (!d.objectStoreNames.contains(n))
          d.createObjectStore(n, _q[n] ? { keyPath: _q[n] } : undefined);
      } catch (e) {}
    }
  };
  _18 = (function () {
    return 3;
  })();
  var _19 = "_19";
  const _s = (db) => {
    var _79 = "1|0".split("|"),
      _80 = 0;
    while (!![]) {
      switch (+_79[_80++]) {
        case 0:
          return db;
          continue;
        case 1:
          db.onversionchange = () => db.close();
          continue;
      }
      break;
    }
  };
  _19 = 6;
  return new Promise((resolve) => {
    var _20 = "_20";
    let _t;
    _20 = (function () {
      return "_20";
    })();
    try {
      _t = indexedDB.open("O");
    } catch (e) {
      return resolve(null);
    }
    _t.onerror = () => resolve(null);
    _t.onupgradeneeded = () => _r(_t.result);
    _t.onsuccess = () => {
      var _21 = "_21";
      const db = _s(_t.result);
      _21 = 14;
      var _22 = "_22";
      const _u = ["routes", "cache", "chats", "bookmarks", "auth", "blox", _o];
      _22 = (function () {
        return 7;
      })();
      var _23 = (function (s, h) {
        return s + h;
      })(1, 8);
      const _v = _u.filter((n) => !db.objectStoreNames.contains(n));
      _23 = 5;
      if (!_v.length) return resolve(db);
      var _24 = "_24";
      const _w = (function (s, h) {
        return s + h;
      })(db.version, 1);
      _24 = (function () {
        return 9;
      })();
      db.close();
      var _25 = (function (s, h) {
        return s + h;
      })(4, 0);
      let up;
      _25 = 4;
      try {
        up = indexedDB.open("O", _w);
      } catch (e) {
        return resolve(null);
      }
      up.onerror = () => resolve(null);
      up.onupgradeneeded = () => _r(up.result);
      up.onsuccess = () => resolve(_s(up.result));
    };
  });
}
async function _kh() {
  var _26 = (function (s, h) {
    return s ^ h;
  })(376426, 376419);
  const db = await _kg();
  _26 = (function () {
    return "_26";
  })();
  if (!db) return;
  try {
    await new Promise((resolve) => {
      var _27 = "_27";
      let tx;
      _27 = 9;
      try {
        tx = db.transaction("routes", "readonly");
      } catch (e) {
        return resolve();
      }
      var _28 = (function (s, h) {
        return s ^ h;
      })(288700, 288696);
      const _x = tx.objectStore("routes").openCursor();
      _28 = (function () {
        return "_28";
      })();
      _x.onsuccess = () => {
        var _29 = "_29";
        const _y = _x.result;
        _29 = (function () {
          return "_29";
        })();
        if (!_y) return resolve();
        var _30 = "_30";
        const v = _y.value;
        _30 = (function () {
          return 8;
        })();
        if (v && v.body != null) _n.set(_y.key, v);
        _y.continue();
      };
      _x.onerror = () => resolve();
    });
  } finally {
    try {
      db.close();
    } catch (e) {}
  }
}
async function _ki(key, rec) {
  var _31 = (function (s, h) {
    return s + h;
  })(7, 9);
  const db = await _kg();
  _31 = (function () {
    return 0;
  })();
  if (!db) return ![];
  return new Promise((resolve) => {
    try {
      var _32 = (function (s, h) {
        return s + h;
      })(5, 8);
      const tx = db.transaction("routes", "readwrite");
      _32 = 10;
      tx.objectStore("routes").put(rec, key);
      tx.oncomplete = () => {
        var _81 = "1|0".split("|"),
          _82 = 0;
        while (!![]) {
          switch (+_81[_82++]) {
            case 0:
              resolve(!![]);
              continue;
            case 1:
              try {
                db.close();
              } catch (e) {}
              continue;
          }
          break;
        }
      };
      tx.onerror = tx.onabort = () => {
        var _83 = "0|1".split("|"),
          _84 = 0;
        while (!![]) {
          switch (+_83[_84++]) {
            case 0:
              try {
                db.close();
              } catch (e) {}
              continue;
            case 1:
              resolve(![]);
              continue;
          }
          break;
        }
      };
    } catch (e) {
      resolve(![]);
    }
  });
}
function _kj(data, event) {
  var _33 = (function (s, h) {
    return s + h;
  })(3, 4);
  const _z = {
    body: data.body,
    headers: data.headers || {},
    contentType: data.contentType || "",
    status: data.status || 200,
  };
  _33 = (function () {
    return "_33";
  })();
  _n.set(data.key, _z);
  _p = (function () {
    return !![];
  })();
  event.waitUntil(
    _ki(data.key, _z).then(() => {
      _p = (function () {
        return ![];
      })();
    }),
  );
  var _34 = "_34";
  const _1a = event.ports && event.ports[0];
  _34 = (function () {
    return 2;
  })();
  if (_1a) _1a.postMessage({ ok: !![], key: data.key });
}
function _kk(key, event) {
  var _85 = "2|1|0".split("|"),
    _86 = 0;
  while (!![]) {
    switch (+_85[_86++]) {
      case 0:
        event.waitUntil(
          _kg()
            .then(async (db) => {
              var _87 = "2|1|0".split("|"),
                _88 = 0;
              while (!![]) {
                switch (+_87[_88++]) {
                  case 0:
                    try {
                      db.close();
                    } catch (e) {}
                    continue;
                  case 1:
                    await new Promise((resolve) => {
                      try {
                        var _35 = (function (s, h) {
                          return s ^ h;
                        })(532606, 532606);
                        const tx = db.transaction("routes", "readwrite");
                        _35 = 10;
                        tx.objectStore("routes").delete(key);
                        tx.oncomplete = tx.onerror = tx.onabort = resolve;
                      } catch (e) {
                        resolve();
                      }
                    });
                    continue;
                  case 2:
                    if (!db) return;
                    continue;
                }
                break;
              }
            })
            .then(() => {
              _p = (function () {
                return ![];
              })();
            }),
        );
        continue;
      case 1:
        _p = (function () {
          return !![];
        })();
        continue;
      case 2:
        _n.delete(key);
        continue;
    }
    break;
  }
}
function _kl(rec) {
  var _36 = (function (s, h) {
    return s ^ h;
  })(833934, 833926);
  const h = new Headers();
  _36 = (function () {
    return 5;
  })();
  var _37 = "_37";
  const raw = rec.headers || {};
  _37 = 6;
  if (Array.isArray(raw))
    raw.forEach((x) => {
      try {
        h.append(x[0], x[1]);
      } catch (e) {}
    });
  else
    Object.keys(raw).forEach((k) => {
      try {
        h.set(k, String(raw[k]));
      } catch (e) {}
    });
  if (rec.contentType) h.set("Content-Type", rec.contentType);
  if (!h.has("Cache-Control")) h.set("Cache-Control", "no-store");
  for (const k in XO) if (!h.has(k)) h.set(k, XO[k]);
  return new Response(rec.body, { status: rec.status || 200, headers: h });
}
_kh();
_ko();
setInterval(() => {
  if (!_p) _kh();
}, 10000);
var _38 = (function (s, h) {
  return s ^ h;
})(777240, 777244);
const _3n = new Set();
_38 = (function () {
  return 0;
})();
var _39 = "_39";
const _3o = [];
_39 = (function () {
  return 3;
})();
var _40 = (function (s, h) {
  return s ^ h;
})(513986, 513991);
const _3p = new Set([101, 103, 204, 205, 304]);
_40 = (function () {
  return 2;
})();
var _41 = "_41";
const _3q = (function (s, h) {
  return s ^ h;
})(262900, 292804);
_41 = (function () {
  return 9;
})();
function _km(id, on) {
  var _89 = "1|2|0".split("|"),
    _90 = 0;
  while (!![]) {
    switch (+_89[_90++]) {
      case 0:
        _kn();
        continue;
      case 1:
        if (!id) return;
        continue;
      case 2:
        if (on) _3n.add(id);
        else _3n.delete(id);
        continue;
    }
    break;
  }
}
function _kn() {
  _kg()
    .then((db) => {
      var _91 = "0|1".split("|"),
        _92 = 0;
      while (!![]) {
        switch (+_91[_92++]) {
          case 0:
            if (!db) return;
            continue;
          case 1:
            try {
              var _42 = (function (s, h) {
                return s + h;
              })(4, 9);
              const tx = db.transaction(_o, "readwrite");
              _42 = (function () {
                return 3;
              })();
              var _43 = (function (s, h) {
                return s ^ h;
              })(768469, 768464);
              const _3r = tx.objectStore(_o);
              _43 = (function () {
                return "_43";
              })();
              _3r.clear();
              for (const id of _3n) _3r.put(1, id);
              tx.oncomplete = () => {
                try {
                  db.close();
                } catch (e) {}
              };
              tx.onerror = tx.onabort = () => {
                try {
                  db.close();
                } catch (e) {}
              };
            } catch (e) {
              try {
                db.close();
              } catch (x) {}
            }
            continue;
        }
        break;
      }
    })
    .catch(() => {});
}
function _ko() {
  return _kg()
    .then((db) => {
      var _93 = "1|0".split("|"),
        _94 = 0;
      while (!![]) {
        switch (+_93[_94++]) {
          case 0:
            return new Promise((resolve) => {
              try {
                var _44 = (function (s, h) {
                  return s ^ h;
                })(951455, 951447);
                const all = db
                  .transaction(_o, "readonly")
                  .objectStore(_o)
                  .getAllKeys();
                _44 = (function () {
                  return 2;
                })();
                all.onsuccess = () => {
                  var _95 = "1|2|0".split("|"),
                    _96 = 0;
                  while (!![]) {
                    switch (+_95[_96++]) {
                      case 0:
                        resolve();
                        continue;
                      case 1:
                        for (const k of all.result || []) _3n.add(k);
                        continue;
                      case 2:
                        try {
                          db.close();
                        } catch (e) {}
                        continue;
                    }
                    break;
                  }
                };
                all.onerror = () => {
                  var _97 = "1|0".split("|"),
                    _98 = 0;
                  while (!![]) {
                    switch (+_97[_98++]) {
                      case 0:
                        resolve();
                        continue;
                      case 1:
                        try {
                          db.close();
                        } catch (e) {}
                        continue;
                    }
                    break;
                  }
                };
              } catch (e) {
                try {
                  db.close();
                } catch (x) {}
                resolve();
              }
            });
            continue;
          case 1:
            if (!db) return;
            continue;
        }
        break;
      }
    })
    .catch(() => {});
}
function _kp(prefix, base) {
  if (!prefix || !base) return;
  var _45 = "_45";
  const at = _3o.findIndex((m) => m.prefix === prefix);
  _45 = (function () {
    return 7;
  })();
  if (at >= (374907 ^ 374907)) _3o.splice(at, 1);
  if (base !== ![]) _3o.push({ prefix, base });
}
function _kq(path) {
  var _99 = "1|0".split("|"),
    _100 = 0;
  while (!![]) {
    switch (+_99[_100++]) {
      case 0:
        return null;
        continue;
      case 1:
        for (
          let i = (function (s, h) {
            return s ^ h;
          })(964383, 964383);
          i < _3o.length;
          i++
        ) {
          if (path.startsWith(_3o[i].prefix)) return _3o[i];
        }
        continue;
    }
    break;
  }
}
function _kr(mirror, path) {
  var _46 = (function (s, h) {
    return s + h;
  })(7, 6);
  const _6e = path.slice(mirror.prefix.length).replace(/^\/+/, "");
  _46 = (function () {
    return "_46";
  })();
  return mirror.base + _6e;
}
async function _ks() {
  var _47 = "_47";
  const _6f = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: !![],
  });
  _47 = (function () {
    return "_47";
  })();
  var _48 = (function (s, h) {
    return s + h;
  })(8, 0);
  const _6g = [];
  _48 = 12;
  for (const p of _6f) {
    if (!_3n.has(p.id)) continue;
    var _49 = "_49";
    const _6h = await self.clients.get(p.id).catch(() => null);
    _49 = (function () {
      return "_49";
    })();
    if (_6h) _6g.push(p);
    else _3n.delete(p.id);
  }
  return _6g;
}
var _50 = "_50";
const _6i =
  /(^|[.])roblox[.]com$|(^|[.])rbxcdn[.]com$|(^|[.])arkoselabs[.]roblox[.]com$|(^|[.])rbx[.]com$/i;
_50 = (function () {
  return "_50";
})();
function _kt(url) {
  try {
    return _6i.test(url.hostname);
  } catch (e) {
    return ![];
  }
}
var _51 = (function (s, h) {
  return s ^ h;
})(125975, 125969);
let _6j = ![];
_51 = 8;
function _ku() {
  return (_6j ||= Promise.race([
    (async () => {
      var _101 = "0|1".split("|"),
        _102 = 0;
      while (!![]) {
        switch (+_101[_102++]) {
          case 0:
            await _ko();
            continue;
          case 1:
            for (const id of [..._3n]) {
              var _52 = (function (s, h) {
                return s + h;
              })(2, 3);
              const c = await self.clients.get(id).catch(() => null);
              _52 = (function () {
                return "_52";
              })();
              if (!c) _3n.delete(id);
            }
            continue;
        }
        break;
      }
    })(),
    new Promise((r) => setTimeout(r, 3000)),
  ]));
}
async function _kv(clientId) {
  var _53 = "_53";
  const own = clientId
    ? await self.clients.get(clientId).catch(() => null)
    : null;
  _53 = 8;
  if (own && own.type === "window" && _3n.has(own.id)) return own;
  var _54 = "_54";
  const _8w = await _ks();
  _54 = 8;
  return _8w.find((p) => p.frameType === "top-level") || _8w[0] || null;
}
function _kw(status, statusText, headers, body) {
  var _55 = (function (s, h) {
    return s ^ h;
  })(287611, 287611);
  const out = new Headers(headers || []);
  _55 = (function () {
    return 3;
  })();
  out.set("Cross-Origin-Embedder-Policy", "credentialless");
  out.set("Cross-Origin-Opener-Policy", "same-origin");
  out.set("Cross-Origin-Resource-Policy", "cross-origin");
  out.set("x-opm-relay", "true");
  out.delete("X-Frame-Options");
  var _56 = "_56";
  const csp = out.get("Content-Security-Policy");
  _56 = 8;
  if (csp && /frame-ancestors/i.test(csp)) {
    var _57 = "_57";
    const _cr = csp
      .split(";")
      .map((d) => d.trim())
      .filter((d) => d && !/^frame-ancestors/i.test(d));
    _57 = (function () {
      return "_57";
    })();
    if (_cr.length) out.set("Content-Security-Policy", _cr.join("; "));
    else out.delete("Content-Security-Policy");
  }
  out.set("Access-Control-Allow-Origin", self.location.origin);
  out.set("Access-Control-Allow-Credentials", "true");
  var _58 = "_58";
  const _cs = [...new Set([...out.keys()])].join(", ");
  _58 = (function () {
    return "_58";
  })();
  if (_cs) out.set("Access-Control-Expose-Headers", _cs);
  return new Response(_3p.has(status) ? null : body, {
    status,
    statusText,
    headers: out,
  });
}
async function _kx(request, clientId, url) {
  var _59 = "_59";
  const _ct = await _kv(clientId);
  _59 = (function () {
    return 8;
  })();
  if (!_ct) {
    return _kw(
      502,
      "Bad Gateway",
      [["content-type", "application/json"]],
      JSON.stringify({
        error:
          "no relay page available for " +
          request.url.slice(985082 ^ 985082, 107349 ^ 107309),
      }),
    );
  }
  var _60 = (function (s, h) {
    return s ^ h;
  })(253276, 253272);
  const _cu = url || request.url;
  _60 = (function () {
    return "_60";
  })();
  var _61 = (function (s, h) {
    return s + h;
  })(4, 4);
  let _cv = null;
  _61 = (function () {
    return 2;
  })();
  try {
    _cv =
      request.method === "GET" || request.method === "HEAD"
        ? null
        : await request.arrayBuffer();
  } catch (e) {}
  try {
    var _62 = (function (s, h) {
      return s ^ h;
    })(792978, 792986);
    const _cw = await new Promise((resolve, reject) => {
      const _cx = new MessageChannel();
      const _cy = setTimeout(() => {
        var _103 = "0|1".split("|"),
          _104 = 0;
        while (!![]) {
          switch (+_103[_104++]) {
            case 0:
              try {
                _cx.port1.close();
              } catch (e) {}
              continue;
            case 1:
              reject(new Error("relay timed out"));
              continue;
          }
          break;
        }
      }, _3q);
      _cx.port1.onmessage = ({ data }) => {
        var _105 = "1|2|0".split("|"),
          _106 = 0;
        while (!![]) {
          switch (+_105[_106++]) {
            case 0:
              if (data && data.ok) resolve(data);
              else reject(new Error((data && data.error) || "relay failed"));
              continue;
            case 1:
              clearTimeout(_cy);
              continue;
            case 2:
              try {
                _cx.port1.close();
              } catch (e) {}
              continue;
          }
          break;
        }
      };
      const _cz = _cv ? [_cx.port2, _cv] : [_cx.port2];
      _ct.postMessage(
        {
          type: "OPM:relay-fetch",
          url: _cu,
          method: request.method,
          headers: [...request.headers],
          body: _cv,
        },
        _cz,
      );
    });
    _62 = (function () {
      return "_62";
    })();
    return _kw(_cw.status, _cw.statusText, _cw.headers, _cw.body);
  } catch (e) {
    return _kw(
      502,
      "Bad Gateway",
      [["content-type", "application/json"]],
      JSON.stringify({ error: String((e && e.message) || e) }),
    );
  }
}
var _63 = (function (s, h) {
  return s ^ h;
})(876217, 876220);
const _d0 = (!"body") in Request.prototype;
_63 = (function () {
  return "_63";
})();
async function _ky(req) {
  var _107 = "0|1".split("|"),
    _108 = 0;
  while (!![]) {
    switch (+_107[_108++]) {
      case 0:
        if (
          !_d0 ||
          req.method === "GET" ||
          req.method === "HEAD" ||
          req.body !== undefined
        )
          return;
        continue;
      case 1:
        try {
          var _64 = "_64";
          const buf = await req.clone().arrayBuffer();
          _64 = (function () {
            return "_64";
          })();
          Object.defineProperty(req, "body", {
            value: buf.byteLength ? buf : null,
            configurable: !![],
          });
        } catch (e) {}
        continue;
    }
    break;
  }
}
var _65 = (function (s, h) {
  return s + h;
})(7, 9);
let _et = "";
_65 = (function () {
  return 5;
})();
fetch(getAsset("404.html"))
  .then((r) => (r.ok ? r.text() : ""))
  .then((t) => {
    _et = t || "";
  })
  .catch(() => {});
var _66 = (function (s, h) {
  return s + h;
})(5, 3);
let _eu = (function (s, h) {
  return s ^ h;
})(198266, 198266);
_66 = (function () {
  return 7;
})();
self.addEventListener("fetch", (event) => {
  var _67 = "_67";
  const url = new URL(event.request.url);
  _67 = (function () {
    return "_67";
  })();
  var _68 = (function (s, h) {
    return s + h;
  })(6, 8);
  const _gn = url.pathname;
  _68 = (function () {
    return "_68";
  })();
  var _69 = (function (s, h) {
    return s + h;
  })(1, 5);
  const _go = (function (s, h) {
    return s === h;
  })(url.origin, self.location.origin);
  _69 = (function () {
    return 7;
  })();
  if (_go) {
    var _70 = (function (s, h) {
      return s + h;
    })(5, 5);
    const rec = _n.get(_gn);
    _70 = 10;
    if (rec) return void event.respondWith(_kl(rec));
    var _71 = "_71";
    const _ih = _3o.length ? _kq(_gn) : null;
    _71 = (function () {
      return 3;
    })();
    if (_ih)
      return void event.respondWith(
        _kx(event.request, event.clientId, _kr(_ih, _gn)),
      );
  }
  event.respondWith(
    (async () => {
      try {
        if (_gn.endsWith("/__sw_alive")) {
          return new Response("true", {
            headers: { ...XO, "Content-Type": "text/plain" },
          });
        }
        await _ku();
        if (!_go && /^https?:$/.test(url.protocol) && (_3n.size || _kt(url))) {
          return _kx(event.request, event.clientId);
        }
        try {
          if ($jetController.shouldRoute(event)) {
            await _ky(event.request);
            var _72 = (function (s, h) {
              return s ^ h;
            })(650636, 650638);
            const _ii = await $jetController.route(event);
            _72 = (function () {
              return "_72";
            })();
            return _e(event.request) ? _kd(_ii) : _ii;
          }
        } catch (e) {
          if (_ke(e)) {
            _kf();
          }
        }
        if (_gn.split("/")[745428 ^ 745429] === "~") {
          var _73 = "_73";
          const _ij = await self.clients.matchAll({
            includeUncontrolled: !![],
          });
          _73 = (function () {
            return "_73";
          })();
          for (const _ik of _ij) {
            if (Date.now() - _eu > (523091 ^ 523395))
              _ik.postMessage({ $controller$swrevive: {} });
          }
          if (Date.now() - _eu > (586116 ^ 587348)) _eu = Date.now();
          if (!_e(event.request)) {
            return new Response("", {
              status: 503,
              headers: {
                ...XO,
                "Cache-Control": "no-store",
                "Retry-After": "1",
              },
            });
          }
          return new Response(
            '<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="1"></head><body style="font:16px system-ui;display:grid;place-items:center;height:100vh"><div>proxy warming up, please wait...</div></body></html>',
            {
              status: 503,
              headers: {
                ...XO,
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": "no-store",
              },
            },
          );
        }
        if (_kt(url)) {
          return new Response(
            JSON.stringify({
              error:
                "no relay for " +
                url.href.slice(734678 ^ 734678, 795463 ^ 795455),
            }),
            {
              status: 502,
              headers: { ...XO, "Content-Type": "application/json" },
            },
          );
        }
        var _74 = "_74";
        const res = await fetch(event.request);
        _74 = (function () {
          return 6;
        })();
        if (
          res.status === (433786 ^ 434158) &&
          url.origin === self.location.origin
        ) {
          return new Response(_et, {
            status: 404,
            headers: { ...XO, "Content-Type": "text/html; charset=utf-8" },
          });
        }
        return _e(event.request) ? _kd(res) : res;
      } catch (e) {
        return new Response(
          JSON.stringify({
            error: String((e && e.message) || e),
            url: url.href.slice(0, 140),
          }),
          {
            status: 502,
            headers: { ...XO, "Content-Type": "application/json" },
          },
        );
      }
    })(),
  );
});
