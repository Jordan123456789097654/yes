!(function () {
  "use strict";
  var t = { enginePage: "", brand: "opmBLOX", accent: "#2b6cb0" };
  if (!window.__opmBloxExt) {
    window.__opmBloxExt = !0;
    var e = document,
      r = window,
      n = {
        SCRIPT: 1,
        STYLE: 1,
        NOSCRIPT: 1,
        TEXTAREA: 1,
        INPUT: 1,
        CODE: 1,
        PRE: 1,
      },
      o = [/Roblox Corporation/i, /©\s*Roblox/i, /Roblox China/i],
      a =
        /Roblox(\s+(?:app|mobile|app\s+store|on\s+your\s+phone|Corporation))/gi,
      i = /^(play|play now|join|join game|resume)$/i;
    try {
      window.__opmSaveEngineRoute = R;
    } catch (t) {}
    try {
      R(0);
    } catch (t) {}
    var c = { id: "", at: 0 };
    window.__opmOpenEngine = N;
    try {
      window.__opmEngineUrl = O;
    } catch (t) {}
    try {
      window.__opmEngineDoc = L;
    } catch (t) {}
    var l = !1,
      s = "opm_auth_bounce",
      u = 6e4,
      d = 0,
      p = null,
      f =
        /^(log ?in|sign ?in|sign up|log ?in with email|sign ?in with email|email me a one-time code|email a one-time code|use a one-time code|one[-\s]?time code|email code|forgot password or username\?|forgot password\?|don'?t have an account\??|create (an )?account|new to (opmblox|opium)\??|email a code|qr code|other sign[- ]?in options|or|continue with (google|apple|facebook)|use (a )?passkey)$/i;
    "loading" === e.readyState
      ? e.addEventListener("DOMContentLoaded", pt, { once: !0 })
      : pt();
  }
  function m(t) {
    if (t) {
      for (
        var r = e.createTreeWalker(t, NodeFilter.SHOW_TEXT, {
            acceptNode: function (t) {
              return /roblox/i.test(t.nodeValue || "") &&
                !(function (t) {
                  var e = t.parentElement;
                  if (!e) return !0;
                  if (n[e.tagName]) return !0;
                  if (e.closest('[data-opm], [contenteditable="true"]'))
                    return !0;
                  if (e.closest('a[href*="/users/"]')) return !0;
                  if ((t.nodeValue || "").length > 120) return !0;
                  for (var r = 0; r < o.length; r++)
                    if (o[r].test(t.nodeValue || "")) return !0;
                  return !1;
                })(t)
                ? NodeFilter.FILTER_ACCEPT
                : NodeFilter.FILTER_REJECT;
            },
          }),
          a = [];
        r.nextNode();
      )
        a.push(r.currentNode);
      for (var i = 0; i < a.length; i++) {
        var c = h(a[i].nodeValue);
        c !== a[i].nodeValue && (a[i].nodeValue = c);
      }
    }
  }
  function h(e) {
    var r = [],
      n = String(e).replace(a, function (t) {
        return (r.push(t), "" + (r.length - 1) + "");
      });
    return (n = n.replace(/roblox/gi, t.brand)).replace(
      /\u0001(\d+)\u0002/g,
      function (t, e) {
        return r[Number(e)];
      },
    );
  }
  function g(t) {
    var r = "http://www.w3.org/2000/svg",
      n = e.createElementNS(r, "svg");
    (n.setAttribute("viewBox", "157 157 710 710"),
      n.setAttribute("width", String(t)),
      n.setAttribute("height", String(t)));
    var o = e.createElementNS(r, "path");
    return (
      o.setAttribute("fill", "currentColor"),
      o.setAttribute("fill-rule", "evenodd"),
      o.setAttribute(
        "d",
        "M307.201 157.281L157.281 716.799L716.799 866.719L866.719 307.201L307.201 157.281ZM569.242 611.157L412.893 569.242L454.807 412.893L611.219 454.807L569.242 611.157Z",
      ),
      n.appendChild(o),
      n
    );
  }
  function y() {
    if (!e.getElementById("opm-login-css")) {
      var r = e.createElement("style");
      ((r.id = "opm-login-css"),
        (r.textContent =
          [
            "body{background:#08080c !important}",
            '#login-username,#login-password,input[type="password"],input[name="username"]{',
            "background:#0b0f14 !important;color:#e8eaed !important;border:1px solid #232b36 !important;",
            "border-radius:9px !important;box-shadow:none !important}",
            "#login-username:focus,#login-password:focus{outline:2px solid " +
              t.accent +
              " !important;outline-offset:1px}",
            '#login-button,button[data-testid="login-button"]{',
            "background:" +
              t.accent +
              " !important;border:0 !important;border-radius:10px !important;",
            "color:#fff !important;font-weight:600 !important}",
            "#otp-login-button,#cross-device-login-button{",
            "background:#131820 !important;border:1px solid #232b36 !important;border-radius:10px !important;",
            "color:#c9d2de !important}",
            "#otp-login-button:hover,#cross-device-login-button:hover{border-color:" +
              t.accent +
              " !important}",
            'img[alt*="roblox" i],img[alt*="opmblox" i],svg[aria-label*="roblox" i],svg[aria-label*="opmblox" i],picture img[alt*="roblox" i]{display:none !important}',
            "#opm-login-brand{display:flex;align-items:center;gap:10px;margin:0 0 14px}",
            "#opm-login-brand b{font-size:22px;letter-spacing:.2px;color:#fff}",
            "#opm-cookie-box{margin-top:14px;font:13px/1.5 system-ui,sans-serif;color:#8b93a1}",
            "#opm-cookie-box summary{cursor:pointer;color:#6fb3ff}",
            "#opm-cookie-box textarea{width:100%;box-sizing:border-box;min-height:70px;margin-top:8px;padding:9px;",
            "border-radius:8px;border:1px solid #232b36;background:#0b0f14;color:#e8eaed;",
            "font:12px/1.45 ui-monospace,monospace}",
            "#opm-cookie-box button{margin-top:8px;padding:9px 14px;border-radius:8px;border:0;",
            "background:" +
              t.accent +
              ";color:#fff;font:600 13px system-ui,sans-serif;cursor:pointer}",
            "#opm-cookie-msg{margin-top:6px;min-height:16px;font-size:12px}",
            "#opm-cookie-msg.err{color:#ff9b9b}",
            "#opm-cookie-msg.ok{color:#7ee2a8}",
          ].join("") +
          "\n" +
          [
            "#login-username, #login-password { display: none !important; }",
            'span[class*="icon-logo" i], img[class*="logo" i], [class*="wordmark" i] { display: none !important; }',
          ].join("\n")),
        (e.head || e.documentElement).appendChild(r));
    }
  }
  function v() {
    for (
      var t = [
          function () {
            return top;
          },
          function () {
            return parent;
          },
          function () {
            return window;
          },
        ],
        e = 0;
      e < t.length;
      e++
    )
      try {
        var r = t[e]();
        if (!r) continue;
        var n = r.controller || r.$controller;
        if (n && n.cookieJar && "function" == typeof n.cookieJar.setCookies)
          return n.cookieJar;
        if (r.cookieJar && "function" == typeof r.cookieJar.setCookies)
          return r.cookieJar;
      } catch (t) {}
    return null;
  }
  function b(t) {
    try {
      var e = tt(),
        r = e && e.controller,
        n = r && r.config && r.config.codec;
      if (n && "function" == typeof n.encode)
        return e.location.origin + "/~/" + n.encode(t);
    } catch (t) {}
    return null;
  }
  function x() {
    var t = tt();
    try {
      if (t && "function" == typeof t.navigate)
        return void t.navigate("https://www.roblox.com/home");
    } catch (t) {}
    var e = b("https://www.roblox.com/home");
    if (e)
      try {
        location.href = e;
      } catch (t) {}
  }
  function w() {
    if (!e.getElementById("opm-cookie-box")) {
      var t =
          e.querySelector("#login-username") ||
          e.querySelector('input[name="username"]') ||
          e.querySelector('input[type="email"]'),
        r = null;
      try {
        r = t ? t.closest("form") || t.parentElement : null;
      } catch (t) {}
      var n = e.createElement("div");
      n.id = "opm-cookie-box";
      var o = !1;
      try {
        o = "cookie" === e.body.getAttribute("data-opm-mode");
      } catch (t) {}
      n.setAttribute(
        "style",
        "display:" +
          (o ? "block" : "none") +
          ";margin-top:14px;border:1px solid #2a2a38;border-radius:10px;padding:10px 12px;background:#12121a",
      );
      var a = e.createElement("div");
      a.setAttribute("data-opm-panel", "1");
      var i = !1;
      try {
        i = "cookie" === e.body.getAttribute("data-opm-mode");
      } catch (t) {}
      (a.setAttribute("data-opm-panel", "1"),
        a.setAttribute(
          "style",
          "display:" + (i ? "block" : "none") + ";margin-top:0",
        ));
      var c = e.createElement("textarea");
      ((c.placeholder = ".ROBLOSECURITY value"),
        c.setAttribute(
          "style",
          "width:100%;min-height:58px;box-sizing:border-box;background:#0d0d13;color:#ddd;border:1px solid #2a2a38;border-radius:6px;padding:6px;font:12px ui-monospace,monospace",
        ));
      var l = e.createElement("button");
      ((l.type = "button"),
        rt(l, "Use this cookie"),
        l.setAttribute("data-opm-keep", "1"),
        l.setAttribute(
          "style",
          "margin-top:6px;width:100%;background:#26263a;color:#fff;border:1px solid #3a3a55;border-radius:7px;padding:7px;cursor:pointer;font:13px system-ui",
        ));
      var s = e.createElement("div");
      ((s.id = "opm-cookie-msg"),
        s.setAttribute("style", "margin-top:6px;font:12px system-ui"),
        a.appendChild(c),
        a.appendChild(l),
        a.appendChild(s),
        n.appendChild(a),
        (l.onclick = function () {
          var t = (c.value || "").trim();
          if (!t) return u("Paste the cookie value first.", "err");
          var e,
            r = t.replace(/^\.?ROBLOSECURITY=/i, ""),
            n = v();
          if (!n)
            return u(
              "This client does not expose its cookie jar, so the cookie cannot be stored.",
              "err",
            );
          try {
            n.setCookies(
              ".ROBLOSECURITY=" +
                r +
                "; domain=.roblox.com; path=/; secure; samesite=lax",
              new URL("https://www.roblox.com/"),
            );
          } catch (t) {
            return u(
              "Could not store the cookie: " + ((t && t.message) || t),
              "err",
            );
          }
          u("Cookie stored, checking…");
          try {
            C();
          } catch (t) {}
          ((e = b("https://users.roblox.com/v1/users/authenticated")),
          e
            ? fetch(e, { credentials: "include" })
                .then(function (t) {
                  return t.text().then(function (e) {
                    try {
                      return t.ok ? JSON.parse(e) : null;
                    } catch (t) {
                      return null;
                    }
                  });
                })
                .catch(function () {
                  return null;
                })
            : Promise.resolve(null)).then(function (t) {
            if (t && t.name) {
              u("Signed in as " + t.name + ". Loading…", "ok");
              try {
                C();
              } catch (t) {}
              setTimeout(x, 600);
            } else {
              u("Cookie stored. Opening home…", "ok");
              try {
                C();
              } catch (t) {}
              setTimeout(x, 900);
            }
          });
        }),
        r
          ? r.appendChild(n)
          : (n.setAttribute(
              "style",
              n.getAttribute("style") +
                ";position:fixed;left:14px;bottom:14px;z-index:2147483600;width:300px;box-shadow:0 12px 30px rgba(0,0,0,.5)",
            ),
            e.body.appendChild(n)));
    }
    function u(t, e) {
      ((s.textContent = t || ""), (s.className = e || ""));
    }
  }
  function k() {
    for (
      var t = [
          function () {
            return top;
          },
          function () {
            return parent;
          },
          function () {
            return window;
          },
        ],
        e = 0;
      e < t.length;
      e++
    )
      try {
        var r = t[e](),
          n = r && (r.wlspServer || r.wispServer);
        if ("string" == typeof n && n)
          return /^wss?:\/\//i.test(n) ? n : "wss://" + n;
      } catch (t) {}
    return "";
  }
  function S() {
    for (
      var t = [
          function () {
            return top;
          },
          function () {
            return parent;
          },
          function () {
            return window;
          },
        ],
        e = 0;
      e < t.length;
      e++
    )
      try {
        var r = t[e]();
        if (!r) continue;
        if ("function" == typeof r.getAsset) {
          var n = r.getAsset("curl/index.mjs");
          if ("string" == typeof n && n) return n;
        }
        if ("string" == typeof r.assetsBase && r.assetsBase)
          return r.assetsBase + "curl/index.mjs";
      } catch (t) {}
    return "";
  }
  function E(t) {
    for (
      var e = [
          function () {
            return top;
          },
          function () {
            return parent;
          },
          function () {
            return window;
          },
        ],
        r = 0;
      r < e.length;
      r++
    )
      try {
        var n = e[r]();
        if (n && "function" == typeof n.getAsset) {
          var o = n.getAsset(t);
          if ("string" == typeof o && o) return o;
        }
      } catch (t) {}
    var a = (function () {
      for (
        var t = [
            function () {
              return top;
            },
            function () {
              return parent;
            },
            function () {
              return window;
            },
          ],
          e = 0;
        e < t.length;
        e++
      )
        try {
          var r = t[e]();
          if (r && "string" == typeof r.assetsBase && r.assetsBase)
            return r.assetsBase;
        } catch (t) {}
      return "";
    })();
    return a
      ? a + t + (t.indexOf("?") >= 0 ? "&" : "?") + "raw"
      : "/stuff/" + t;
  }
  function A() {
    var t = (function () {
      try {
        var t = tt();
        if (t && t.indexedDB && t.indexedDB !== indexedDB) return t.indexedDB;
      } catch (t) {}
      try {
        return indexedDB;
      } catch (t) {
        return null;
      }
    })();
    return t
      ? new Promise(function (e) {
          var r,
            n = !1,
            o = function (t) {
              n || ((n = !0), e(t));
            };
          try {
            r = t.open("O");
          } catch (t) {
            return o(null);
          }
          ((r.onerror = function () {
            o(null);
          }),
            (r.onsuccess = function () {
              var e = r.result;
              if (
                !["routes", "cache", "chats", "bookmarks", "auth"].filter(
                  function (t) {
                    return !e.objectStoreNames.contains(t);
                  },
                ).length
              )
                return o(e);
              var n,
                a = e.version + 1;
              try {
                e.close();
              } catch (t) {}
              try {
                n = t.open("O", a);
              } catch (t) {
                return o(null);
              }
              ((n.onupgradeneeded = function () {
                !(function (t) {
                  try {
                    t.objectStoreNames.contains("routes") ||
                      t.createObjectStore("routes");
                  } catch (t) {}
                  try {
                    t.objectStoreNames.contains("cache") ||
                      t.createObjectStore("cache");
                  } catch (t) {}
                  try {
                    t.objectStoreNames.contains("chats") ||
                      t.createObjectStore("chats", { keyPath: "id" });
                  } catch (t) {}
                  try {
                    t.objectStoreNames.contains("bookmarks") ||
                      t.createObjectStore("bookmarks", { keyPath: "id" });
                  } catch (t) {}
                  try {
                    t.objectStoreNames.contains("auth") ||
                      t.createObjectStore("auth");
                  } catch (t) {}
                })(n.result);
              }),
                (n.onerror = function () {
                  o(null);
                }),
                (n.onsuccess = function () {
                  o(n.result);
                }),
                setTimeout(function () {
                  o(null);
                }, 4e3));
            }),
            setTimeout(function () {
              o(null);
            }, 4e3));
        })
      : Promise.resolve(null);
  }
  function _() {
    try {
      var t = tt(),
        e = t && (t.controller || t.$controller);
      if (e && e.cookieJar && "function" == typeof e.cookieJar.setCookies)
        return e.cookieJar;
    } catch (t) {}
    return null;
  }
  function C() {
    var t,
      e = _();
    if (!e) return Promise.resolve(!1);
    try {
      t = JSON.stringify(e.cookies || {});
    } catch (t) {
      return Promise.resolve(!1);
    }
    return t && "{}" !== t
      ? A()
          .then(function (e) {
            return (
              !!e &&
              new Promise(function (r) {
                try {
                  var n = e.transaction("auth", "readwrite");
                  (n.objectStore("auth").put(t, "jar"),
                    (n.oncomplete = function () {
                      try {
                        e.close();
                      } catch (t) {}
                      r(!0);
                    }),
                    (n.onerror = n.onabort =
                      function () {
                        try {
                          e.close();
                        } catch (t) {}
                        r(!1);
                      }));
                } catch (t) {
                  r(!1);
                }
              })
            );
          })
          .catch(function () {
            return !1;
          })
      : Promise.resolve(!1);
  }
  function I() {
    try {
      var t = tt();
      if (!t || t.__opmSession) return;
      t.__opmSession = !0;
    } catch (t) {
      return;
    }
    var e = 0,
      r = function () {
        if (!_()) {
          if (++e > 60) return;
          return setTimeout(r, 250);
        }
        (A()
          .then(function (t) {
            return t
              ? new Promise(function (e) {
                  try {
                    var r = t
                      .transaction("auth", "readonly")
                      .objectStore("auth")
                      .get("jar");
                    ((r.onsuccess = function () {
                      try {
                        t.close();
                      } catch (t) {}
                      var n,
                        o = r.result;
                      if (!o) return e(0);
                      try {
                        n = JSON.parse(o);
                      } catch (t) {
                        return e(0);
                      }
                      var a = _();
                      if (!a) return e(0);
                      var i = a.cookies || {},
                        c = Date.now(),
                        l = 0;
                      for (var s in n)
                        if (
                          Object.prototype.hasOwnProperty.call(n, s) &&
                          !Object.prototype.hasOwnProperty.call(i, s)
                        ) {
                          var u = n[s];
                          if (
                            u &&
                            u.name &&
                            null != u.value &&
                            "" !== u.value &&
                            !("number" == typeof u.expires && u.expires <= c)
                          ) {
                            var d =
                              u.name +
                              "=" +
                              u.value +
                              "; path=" +
                              (u.path || "/");
                            (u.hostOnly ||
                              (d += "; domain=" + (u.domain || ".roblox.com")),
                              "number" == typeof u.expires &&
                                (d +=
                                  "; expires=" +
                                  new Date(u.expires).toUTCString()),
                              u.secure && (d += "; secure"),
                              u.httpOnly && (d += "; httponly"),
                              u.sameSite && (d += "; samesite=" + u.sameSite));
                            try {
                              (a.setCookies(
                                d,
                                new URL(
                                  "https://" +
                                    String(u.domain || ".roblox.com").replace(
                                      /^\./,
                                      "",
                                    ) +
                                    "/",
                                ),
                              ),
                                l++);
                            } catch (t) {}
                          }
                        }
                      e(l);
                    }),
                      (r.onerror = function () {
                        try {
                          t.close();
                        } catch (t) {}
                        e(0);
                      }));
                  } catch (t) {
                    e(0);
                  }
                })
              : 0;
          })
          .catch(function () {
            return 0;
          })
          .then(function () {
            C();
          }),
          setInterval(function () {
            C();
          }, 5e3));
        try {
          (window.addEventListener("pagehide", function () {
            C();
          }),
            window.addEventListener("beforeunload", function () {
              C();
            }));
        } catch (t) {}
      };
    r();
  }
  function B() {
    return (function () {
      if (window.__opmEngineHtml)
        return Promise.resolve(window.__opmEngineHtml);
      var t = null;
      try {
        t = E("opmBlox/engine.html");
      } catch (t) {}
      if (!t) return Promise.resolve(null);
      var e = null;
      try {
        e = tt();
      } catch (t) {}
      return ((e && e.fetch) || fetch)
        .call(e || window, t, { credentials: "omit" })
        .then(function (t) {
          return t.ok
            ? t.text().then(function (t) {
                if (!t || t.length < 200) return null;
                try {
                  window.__opmEngineHtml = t;
                } catch (t) {}
                return t;
              })
            : null;
        })
        .catch(function () {
          return null;
        });
    })()
      .then(function (t) {
        if (!t) return !1;
        var e = null;
        try {
          e = tt().navigator.serviceWorker;
        } catch (t) {}
        if (!e)
          try {
            e = navigator.serviceWorker;
          } catch (t) {}
        if (!e) return !1;
        var r = {
            type: "OPM:route",
            key: "/engine",
            body: t,
            contentType: "text/html; charset=utf-8",
          },
          n = function (t) {
            if (!t) return !1;
            try {
              return (t.postMessage(r), !0);
            } catch (t) {
              return !1;
            }
          };
        if (n(e.controller)) return !0;
        try {
          if (n(e.active)) return !0;
        } catch (t) {}
        try {
          if (n(e.ready && null)) return !0;
        } catch (t) {}
        return e.ready
          .then(function (t) {
            return n(t.active) || n(e.controller);
          })
          .catch(function () {
            return !1;
          });
      })
      .catch(function () {
        return !1;
      });
  }
  function R(t) {
    B().then(function (e) {
      try {
        ((window.__opmRouteTries = (window.__opmRouteTries || 0) + 1),
          (window.__opmRouteOk = !!e));
      } catch (t) {}
      e ||
        (t || 0) >= 12 ||
        setTimeout(function () {
          R((t || 0) + 1);
        }, 800);
    });
  }
  function q(t, e) {
    var r = { p: String(t || ""), w: k() || "", c: S() || "", a: E("") };
    e && (r.s = String(e));
    var n = (function () {
      for (
        var t = [
            function () {
              return top;
            },
            function () {
              return parent;
            },
            function () {
              return window;
            },
          ],
          e = "",
          r = null,
          n = 0;
        n < t.length;
        n++
      )
        try {
          var o = t[n]();
          if (!o) continue;
          if (null === r) {
            var a = void 0 !== o.opmbloxRelay ? o.opmbloxRelay : o.opmRelay;
            null != a && "" !== a && (r = a);
          }
          if (!e && "function" == typeof o.getBase)
            try {
              var i = o.getBase();
              "string" == typeof i && i && (e = i);
            } catch (t) {}
        } catch (t) {}
      if (!1 === r) return "";
      if ("string" == typeof r && r) {
        if (/^wss?:[/][/]/i.test(r)) return r;
        if (/^[/]/.test(r) && e)
          return e.replace(/^http/i, "ws").replace(/[/]$/, "") + r;
      }
      if (!e) {
        var c = k(),
          l = String(c).match(/^wss?:[/][/]([^/]+)/i);
        l && (e = "https://" + l[1]);
      }
      return e ? e.replace(/^http/i, "ws").replace(/[/]$/, "") + "/wt" : "";
    })();
    return (n && (r.r = n), r);
  }
  function O(e, r) {
    var n = t.enginePage;
    if (!n)
      try {
        n = new URL(
          "engine",
          (function () {
            for (
              var t = [
                  function () {
                    return top;
                  },
                  function () {
                    return parent;
                  },
                  function () {
                    return window;
                  },
                ],
                e = 0;
              e < t.length;
              e++
            )
              try {
                var r = t[e]();
                if (r && r.location && r.location.href) return r.location.href;
              } catch (t) {}
            return location.href;
          })(),
        ).href;
      } catch (t) {
        n = "engine";
      }
    var o = q(e, r);
    !(function (t) {
      try {
        tt().localStorage.setItem("OPMBLX.L", JSON.stringify(t));
      } catch (t) {}
    })(o);
    var a = (function (t) {
      try {
        for (
          var e = new TextEncoder().encode(JSON.stringify(t)), r = "", n = 0;
          n < e.length;
          n += 8192
        )
          r += String.fromCharCode.apply(null, e.subarray(n, n + 8192));
        for (
          var o = btoa(r).replace(/=+$/, ""), a = "", i = o.length - 1;
          i >= 0;
          i--
        )
          a += o.charAt(i);
        return a;
      } catch (t) {
        return "";
      }
    })(o);
    return a ? n + "?" + a : n;
  }
  function T(t) {
    if (!(0 !== t.button || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey)) {
      try {
        if (t.__opmHandled) return;
      } catch (t) {}
      if (z()) {
        var r = null;
        try {
          r = t.composedPath ? t.composedPath() : null;
        } catch (t) {}
        var n = null;
        if (r && r.length)
          for (var o = 0; o < r.length && o < 16; o++) {
            var a = r[o];
            if (
              a &&
              a.matches &&
              a.matches(
                'a, button, [role="button"], [data-testid="play-button"]',
              )
            ) {
              n = a;
              break;
            }
          }
        if (!n)
          for (
            var c = r && r.length ? r[0] : t.target, l = 0;
            c && l < 6;
            l++, c = c.parentElement
          )
            if (
              c.matches &&
              c.matches(
                'a, button, [role="button"], [data-testid="play-button"]',
              )
            ) {
              n = c;
              break;
            }
        if (
          (function (t) {
            if (!t || !t.closest) return !1;
            var e = t.getAttribute && t.getAttribute("href");
            if (e && /^roblox-player:/i.test(e)) return !0;
            if (
              t.getAttribute &&
              "play-button" === t.getAttribute("data-testid")
            )
              return !0;
            var r = (
                (t.getAttribute && t.getAttribute("aria-label")) ||
                ""
              ).trim(),
              n = (t.innerText || t.textContent || "").trim();
            return i.test(r) || i.test(n);
          })(n)
        ) {
          var s =
            z() ||
            (function (t) {
              var r = location.pathname.match(/\/games\/(\d+)/);
              if (r) return r[1];
              var n =
                  (t && t.closest && t.closest("[data-place-id]")) ||
                  e.querySelector("[data-place-id]"),
                o = n && n.getAttribute("data-place-id");
              return o && /^\d+$/.test(o) ? o : null;
            })(n);
          if (s) {
            try {
              t.__opmHandled = !0;
            } catch (t) {}
            (t.preventDefault(),
              t.stopPropagation(),
              t.stopImmediatePropagation && t.stopImmediatePropagation(),
              N(s, J(location.href) || J(document.referrer || "")));
          }
        }
      }
    }
  }
  function L(t, e) {
    try {
      return O(t || "", e || "");
    } catch (t) {
      return "engine";
    }
  }
  function N(t, e) {
    try {
      var r = Date.now();
      if (c.id === String(t) && r - c.at < 1500) return !0;
      c = { id: String(t), at: r };
    } catch (t) {}
    var n = L(t, e),
      o = !1,
      a = function () {
        o || ((o = !0), P(n));
      };
    try {
      (B().then(a, a), setTimeout(a, 900));
    } catch (t) {
      a();
    }
    return !0;
  }
  function P(t) {
    var e = "popup,width=1280,height=800",
      r = { url: t, top: null, frame: null, anchor: null };
    try {
      window.__opmOpenTrace = r;
    } catch (t) {}
    var n = null;
    try {
      n = tt();
    } catch (t) {}
    try {
      for (var o = (n && n.__opmEngineWins) || [], a = 0; a < o.length; a++)
        try {
          o[a] && !o[a].closed && o[a].close();
        } catch (t) {}
      n && (n.__opmEngineWins = []);
    } catch (t) {}
    var i = null;
    if (n && n !== window)
      try {
        ((i = n.open(t, (id, "opmblox-engine"), e)),
          (r.top = i ? "opened" : "null"));
      } catch (t) {
        r.top = "THREW " + (t && t.name);
      }
    if (!i)
      try {
        ((i = window.open(t, (id, "opmblox-engine"), e)),
          (r.frame = i ? "opened" : "null"));
      } catch (t) {
        r.frame = "THREW " + (t && t.name);
      }
    if (!i)
      try {
        var c = tt().document,
          l = c.createElement("a");
        ((l.href = t),
          (l.target = "_blank"),
          (l.rel = "opener"),
          (l.style.display = "none"),
          c.body.appendChild(l),
          l.click(),
          l.remove(),
          (i = !0),
          (r.anchor = "ok"));
      } catch (t) {
        r.anchor = "THREW " + (t && t.name);
      }
    if (i && !0 !== i) {
      try {
        n && ((n.__opmEngineWin = i), (n.__opmEngineWins = [i]));
      } catch (t) {}
      i;
      try {
        i.focus();
      } catch (t) {}
    }
    return !!i;
  }
  function j(t) {
    try {
      return !!(
        t.querySelector("#login-username") ||
        t.querySelector("#login-password") ||
        t.querySelector('[data-testid="play-button"]') ||
        t.querySelector('input[type="email"]')
      );
    } catch (t) {
      return !1;
    }
  }
  function M() {
    try {
      var t = window.__opmBootSrc;
      if (!t || j(e)) return;
      for (var r = e.querySelectorAll("iframe"), n = 0; n < r.length; n++) {
        var o = null,
          a = null;
        try {
          ((o = r[n].contentWindow), (a = r[n].contentDocument));
        } catch (t) {
          continue;
        }
        if (o && a && !o.__opmBooted && j(a))
          try {
            ((o.__opmBooted = !0), o.eval("(" + t + ")()"));
          } catch (t) {
            ut("boot-child", t);
          }
      }
    } catch (t) {}
  }
  function D() {
    if (
      e.querySelector("#login-username") ||
      e.querySelector("#login-password")
    )
      return !0;
    if (e.querySelector('input[type="email"]')) return !0;
    var t = "";
    try {
      t =
        (e.title || "") +
        " " +
        ((e.querySelector("h1, h2") || {}).textContent || "");
    } catch (t) {}
    return /log ?in|sign ?in|one[-\s]?time code/i.test(t);
  }
  function U() {
    var t = [e];
    try {
      window.top &&
        window.top.document &&
        window.top.document !== e &&
        t.push(window.top.document);
    } catch (t) {}
    for (var r = 0; r < t.length; r++)
      try {
        for (
          var n = t[r].querySelectorAll('button, [role="button"]'), o = 0;
          o < n.length;
          o++
        ) {
          var a = n[o];
          if (/^okay[.!]?$/i.test(String(a.textContent || "").trim())) {
            for (
              var i = "", c = a, l = 0;
              l < 5 &&
              c &&
              ((c = c.parentElement) && c.textContent && (i = c.textContent),
              !/ads help keep|read me/i.test(i));
              l++
            );
            if (/ads help keep|read me/i.test(i)) return (a.click(), !0);
          }
        }
      } catch (t) {}
    return !1;
  }
  function J(t) {
    try {
      var e = String(t || "").match(
        /[?&](?:gameInstanceId|serverId|gameId)=([0-9a-fA-F-]+)/i,
      );
      if (e) return e[1];
      var r = F(t);
      if (r !== t) {
        var n = r.match(
          /[?&](?:gameInstanceId|serverId|gameId)=([0-9a-fA-F-]+)/i,
        );
        if (n) return n[1];
      }
    } catch (t) {}
    return "";
  }
  function H(t) {
    try {
      var e = String(t || ""),
        r = e.match(/[?&]placeId=(\d+)/i) || e.match(/\/games\/(\d+)/i);
      if (r) return r[1];
      if (
        /roblox:\/\//i.test(e) ||
        /placelauncher[.]ashx/i.test(e) ||
        /\/games\/start/i.test(e)
      ) {
        var n = e.match(/(?:placeId|placeid)[=:](\d+)/i);
        if (n) return n[1];
      }
    } catch (t) {}
    return "";
  }
  function W(t) {
    var e = String(t || "");
    return (
      !!/\/games\/start/i.test(e) ||
      !!/placelauncher[.]ashx/i.test(e) ||
      !!/^roblox(-player)?:\/\//i.test(e) ||
      !(
        !/\/games\/\d+/i.test(e) ||
        !/[?&](?:gameInstanceId|serverId|gameId)=/i.test(e)
      )
    );
  }
  function z() {
    var t = [];
    try {
      t.push(String(location.href || ""));
    } catch (t) {}
    try {
      t.push(String(document.referrer || ""));
    } catch (t) {}
    for (var e = 0; e < t.length; e++) {
      var r = t[e];
      if (r) {
        var n = String(r).match(/\/games\/(\d+)/);
        if (n) return n[1];
        var o = F(r);
        if (o && o !== r) {
          var a = String(o).match(/\/games\/(\d+)/);
          if (a) return a[1];
        }
      }
    }
    return "";
  }
  function F(t) {
    var e = String(t || ""),
      r = e.match(/\/~\/([^?#/]+)/);
    if (!r) return e;
    var n = [];
    try {
      "undefined" != typeof controller && controller && n.push(controller);
    } catch (t) {}
    try {
      var o = tt();
      o && o.controller && n.push(o.controller);
    } catch (t) {}
    for (var a = 0; a < n.length; a++)
      try {
        var i = n[a];
        if (i.config && i.config.codec && i.config.codec.decode) {
          var c = i.config.codec.decode(r[1]);
          if (c) return c;
        }
      } catch (t) {}
    return e;
  }
  function V(t) {
    var e = String(t || ""),
      r = H(e);
    if (r) return r;
    var n = F(e);
    return n !== e && (r = H(n)) ? r : "";
  }
  function $(t) {
    var e = String(t || "");
    if (W(e)) return !0;
    var r = F(e);
    return r !== e && W(r);
  }
  function X(t, e) {
    if (t && e) {
      try {
        if (e.__opmJoinGuard) return;
        e.__opmJoinGuard = !0;
      } catch (t) {
        return;
      }
      try {
        var r = t.open;
        if (r && !r.__opmJoin) {
          var n = function (e) {
            try {
              if (e && !arguments[1] && $(e)) {
                var n = V(e);
                if (n) return (N(n, J(e)), null);
              }
            } catch (t) {}
            return r.apply(t, arguments);
          };
          ((n.__opmJoin = !0), (t.open = n));
        }
      } catch (t) {}
      try {
        e.addEventListener(
          "click",
          function (t) {
            try {
              var e = t.target;
              if (t.__opmHandled) return;
              for (var r = 0; r < 6 && e; r++) {
                var n =
                  e.getAttribute &&
                  (e.getAttribute("href") || e.getAttribute("data-href"));
                if (n && $(n)) {
                  var o = V(n);
                  if (o)
                    return (
                      (t.__opmHandled = !0),
                      t.preventDefault(),
                      t.stopPropagation(),
                      void N(o, J(n))
                    );
                }
                e = e.parentElement;
              }
            } catch (t) {}
          },
          !0,
        );
      } catch (t) {}
    }
  }
  function K(t, e) {
    try {
      X(t, e);
    } catch (t) {}
    try {
      !(function (t) {
        if (t && !t.__opmKeyless) {
          try {
            t.__opmKeyless = !0;
          } catch (t) {
            return;
          }
          var e = function (t) {
              if (!t) return !1;
              var e = String(t);
              if (/\/v2\/\/api\.js/i.test(e)) return !0;
              var r = F(e);
              return r !== e && /\/v2\/\/api\.js/i.test(String(r));
            },
            r = function () {
              try {
                for (
                  var r = t.querySelectorAll("script[src]"), n = 0;
                  n < r.length;
                  n++
                ) {
                  var o = r[n];
                  if (e(o.getAttribute("src")))
                    try {
                      o.remove();
                    } catch (t) {
                      o.parentNode && o.parentNode.removeChild(o);
                    }
                }
              } catch (t) {}
            };
          r();
          try {
            new MutationObserver(r).observe(t.documentElement, {
              childList: !0,
              subtree: !0,
              attributes: !0,
              attributeFilter: ["src"],
            });
          } catch (t) {}
          try {
            var n =
                t.defaultView &&
                t.defaultView.HTMLScriptElement &&
                t.defaultView.HTMLScriptElement.prototype,
              o = n && Object.getOwnPropertyDescriptor(n, "src");
            if (o && o.set && !o.set.__opmKeyless) {
              var a = o.set,
                i = function (t) {
                  if (!e(t)) return a.call(this, t);
                };
              ((i.__opmKeyless = !0),
                Object.defineProperty(n, "src", {
                  configurable: !0,
                  enumerable: o.enumerable,
                  get: o.get,
                  set: i,
                }));
            }
          } catch (t) {}
        }
      })(e);
    } catch (t) {}
    return;
  }
  function Y() {
    K(r, e);
  }
  function G() {
    try {
      !(function (t, e) {
        try {
          if (!t || !t.HTMLIFrameElement) return;
          var r = t.HTMLIFrameElement.prototype;
          if (!r || r.__opmPmFix) return;
          var n = Object.getOwnPropertyDescriptor(r, "contentWindow");
          if (!n || !n.get) return;
          ((r.__opmPmFix = !0),
            Object.defineProperty(r, "contentWindow", {
              configurable: !0,
              enumerable: n.enumerable,
              get: function () {
                var e = n.get.call(this);
                if (!e) return e;
                try {
                  if (!e.__opmPmShim) {
                    e.__opmPmShim = !0;
                    var r = e.postMessage;
                    e.postMessage = function (n, o, a) {
                      try {
                        return r.call(e, n, o, a);
                      } catch (r) {
                        try {
                          var i = new e.MessageEvent("message", {
                            data: n,
                            origin: String("*" === o ? t.location.origin : o),
                            source: t,
                          });
                          if (a && a.length)
                            try {
                              Object.defineProperty(i, "ports", {
                                value: a,
                                configurable: !0,
                              });
                            } catch (t) {}
                          e.dispatchEvent(i);
                        } catch (t) {}
                        return;
                      }
                    };
                  }
                } catch (t) {}
                return e;
              },
            }));
        } catch (t) {}
      })(r);
    } catch (t) {}
    if (
      (function () {
        try {
          var t =
            e.getElementById("px-captcha") ||
            e.querySelector('[id*="px-captcha"]');
          if (t) {
            var r = t.getBoundingClientRect();
            if (r.width > 120 && r.height > 80) return !0;
          }
          for (var n = e.querySelectorAll("iframe"), o = 0; o < n.length; o++) {
            var a = n[o],
              i = a.getBoundingClientRect();
            if (!(i.width < 150 || i.height < 100)) {
              var c = String(a.getAttribute("src") || "");
              if (/arkose|px-cloud|funcaptcha|enforcement|challenge/i.test(c))
                return !0;
              try {
                var l = a.contentDocument;
                if (l && l.getElementById && l.getElementById("FunCaptcha"))
                  return !0;
              } catch (t) {}
            }
          }
        } catch (t) {}
        return !1;
      })()
    )
      try {
        var n = e.getElementById("opm-login-chooser");
        n && (n.style.display = "none");
      } catch (t) {}
    else {
      try {
        Y();
      } catch (t) {}
      try {
        M();
      } catch (t) {}
      try {
        /opmblox/i.test(e.title) ||
          (/roblox/i.test(e.title) &&
            (e.title = e.title.replace(/roblox/gi, t.brand)));
      } catch (t) {
        ut("title", t);
      }
      try {
        !(function () {
          var r = e.querySelector("span.icon-logo, .icon-logo");
          if (r && !r.querySelector('[data-opm="logo"]')) {
            var n = e.createElement("span");
            (n.setAttribute("data-opm", "word"),
              (n.style.cssText =
                "margin-left:8px;font:600 18px/1 system-ui,sans-serif;white-space:nowrap"),
              (n.textContent = t.brand),
              r.setAttribute("data-opm", "branded"),
              (r.style.backgroundImage = "none"),
              (r.style.width = "auto"),
              (r.style.height = "auto"),
              (r.style.display = "inline-flex"),
              (r.style.alignItems = "center"));
            var o = g(26);
            (o.setAttribute("data-opm", "logo"), r.replaceChildren(o, n));
          }
        })();
      } catch (t) {
        ut("logo", t);
      }
      try {
        m(e.body || e.documentElement);
      } catch (t) {
        ut("text", t);
      }
      try {
        !(function () {
          for (
            var t = e.querySelectorAll(
                "[aria-label], [title], [alt], [placeholder]",
              ),
              r = 0;
            r < t.length;
            r++
          ) {
            var n = t[r];
            if (!n.closest("[data-opm]"))
              for (
                var o = ["aria-label", "title", "alt", "placeholder"], a = 0;
                a < o.length;
                a++
              ) {
                var i = n.getAttribute(o[a]);
                i &&
                  /roblox/i.test(i) &&
                  !/Roblox Corporation/i.test(i) &&
                  n.setAttribute(o[a], h(i));
              }
          }
        })();
      } catch (t) {
        ut("attrs", t);
      }
      if (D()) {
        try {
          y();
        } catch (t) {
          ut("style", t);
        }
        try {
          !(function () {
            if (!e.getElementById("opm-login-brand")) {
              e.querySelector("form") || e.body;
              for (
                var r = null,
                  n = e.querySelectorAll(
                    'h1, h2, [class*="heading"], [class*="title"]',
                  ),
                  o = 0;
                o < n.length;
                o++
              )
                if (/log ?in/i.test(n[o].textContent || "")) {
                  r = n[o];
                  break;
                }
              var a = r && r.parentElement;
              if (a) {
                var i = e.createElement("div");
                i.id = "opm-login-brand";
                var c = g(26);
                i.appendChild(c);
                var l = e.createElement("b");
                ((l.textContent = "Sign in to " + t.brand),
                  i.appendChild(l),
                  a.insertBefore(i, r),
                  (r.style.display = "none"));
                var s = e.querySelectorAll("img, svg, picture");
                for (o = 0; o < s.length; o++) {
                  var u = s[o];
                  if (!u.closest("#opm-login-brand")) {
                    var d =
                      (u.getAttribute("alt") || "") +
                      " " +
                      (u.getAttribute("aria-label") || "") +
                      " " +
                      (u.className && void 0 !== u.className.baseVal
                        ? u.className.baseVal
                        : u.className || "");
                    /roblox|logo/i.test(d) && (u.style.display = "none");
                  }
                }
              }
            }
          })();
        } catch (t) {
          ut("brand", t);
        }
        try {
          !(function () {
            for (
              var t = e.querySelectorAll('button, a, [role="button"]'), r = 0;
              r < t.length;
              r++
            ) {
              var n = t[r];
              if ("no-quicksignin" !== n.getAttribute("data-opm")) {
                var o = (n.textContent || "").replace(/\s+/g, " ").trim(),
                  a = n.getAttribute("aria-label") || "";
                (/quick[\s-]*sign[\s-]*in/i.test(o) ||
                  /quick[\s-]*sign[\s-]*in/i.test(a)) &&
                  ((n.style.display = "none"),
                  n.setAttribute("data-opm", "no-quicksignin"));
              }
            }
          })();
        } catch (t) {
          ut("quick", t);
        }
        try {
          st();
        } catch (t) {
          ut("chooser", t);
        }
        try {
          w();
        } catch (t) {
          ut("cookie", t);
        }
        try {
          I();
        } catch (t) {
          ut("session", t);
        }
        try {
          Q();
        } catch (t) {
          ut("redirect2", t);
        }
      }
      try {
        if (!window.__opmNoticeTick && !U()) {
          var o = 0;
          window.__opmNoticeTick = setInterval(function () {
            (U() || ++o > 30) &&
              (clearInterval(window.__opmNoticeTick),
              (window.__opmNoticeTick = null));
          }, 400);
        }
      } catch (t) {}
      try {
        window.__opmProxyTick ||
          (window.__opmProxyTick = setInterval(function () {
            try {
              Y();
            } catch (t) {}
          }, 1500));
      } catch (t) {}
    }
  }
  function Z() {
    l ||
      ((l = !0),
      setTimeout(function () {
        ((l = !1), G());
      }, 80));
  }
  function Q() {
    !d &&
      D() &&
      ((e.body && "1" === e.body.getAttribute("data-opm-redirected")) ||
        (!(function () {
          try {
            var t = parseInt(sessionStorage.getItem(s) || "0", 10) || 0;
            return t > 0 && Date.now() - t < u;
          } catch (t) {
            return !1;
          }
        })() &&
          (function () {
            var t = v();
            if (!t) return !1;
            var e = /(?:^|[;,]\s*)\.?ROBLOSECURITY\s*=/;
            function r(t) {
              return (
                !!t &&
                ("string" == typeof t
                  ? e.test(t)
                  : ".ROBLOSECURITY" === t.name || ".ROBLOSECURITY" === t.key)
              );
            }
            try {
              if ("function" == typeof t.getCookies) {
                var n = t.getCookies(new URL("https://www.roblox.com/"));
                if ("string" == typeof n) return r(n);
                if (Array.isArray(n)) {
                  for (var o = 0; o < n.length; o++) if (r(n[o])) return !0;
                  return !1;
                }
                if (n && "object" == typeof n)
                  for (var a = Object.keys(n), i = 0; i < a.length; i++)
                    if (r(n[a[i]])) return !0;
              }
            } catch (t) {}
            try {
              if (t.cookies && "object" == typeof t.cookies)
                for (var c = Object.keys(t.cookies), l = 0; l < c.length; l++)
                  if (r(t.cookies[c[l]])) return !0;
            } catch (t) {}
            return !1;
          })() &&
          ((d = 1),
          fetch("https://users.roblox.com/v1/users/authenticated", {
            credentials: "include",
          })
            .then(function (t) {
              return t.text().then(function (e) {
                try {
                  return t.ok ? JSON.parse(e) : null;
                } catch (t) {
                  return null;
                }
              });
            })
            .catch(function () {
              return null;
            })
            .then(function (t) {
              if (t && t.id && D()) {
                try {
                  e.body.setAttribute("data-opm-redirected", "1");
                } catch (t) {}
                (!(function () {
                  try {
                    sessionStorage.setItem(s, String(Date.now()));
                  } catch (t) {}
                })(),
                  x());
              }
            }))));
  }
  function tt() {
    try {
      if (window.top) return window.top;
    } catch (t) {}
    return window;
  }
  function et(t, e) {
    var r = "";
    try {
      r = new URL(t, location.href).searchParams.get("placeId") || "";
    } catch (t) {}
    return N(r);
  }
  function rt(t, e) {
    try {
      t.appendChild(new Text(String(e)));
    } catch (r) {
      t.textContent = e;
    }
    return t;
  }
  function nt(t) {
    var r;
    try {
      r = t.attachShadow({ mode: "open" });
    } catch (e) {
      return t;
    }
    null === p &&
      (p = (function () {
        try {
          var t = e.createElement("div");
          return ((t.textContent = "A"), "A" !== (t.textContent || ""));
        } catch (t) {
          return !1;
        }
      })());
    var n = e.createElement("style");
    return (
      rt(
        n,
        ':host{all:initial}*{box-sizing:border-box;letter-spacing:normal !important;word-spacing:normal !important;text-transform:none !important;text-shadow:none !important;font-variant:normal !important;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}',
      ),
      r.appendChild(n),
      r
    );
  }
  function ot(t) {
    try {
      var e = t.getElementById("opm-engine-host");
      if (e) return e;
    } catch (t) {}
    for (var r = allElements(t), n = 0; n < r.length; n++) {
      var o = r[n].shadowRoot;
      if (o && o.getElementById && o.getElementById("opm-engine-host"))
        return o.getElementById("opm-engine-host");
    }
    return null;
  }
  function at(t) {
    return t.documentElement || t.body;
  }
  function it(t) {
    if (t) {
      for (
        var e = t, r = 0;
        r < 4 &&
        e &&
        e.parentElement &&
        !(e.parentElement.querySelectorAll("input").length > 1);
        r++
      )
        e = e.parentElement;
      e && ((e.style.display = "none"), e.setAttribute("data-opm-hidden", "1"));
    }
  }
  function ct() {
    var t = null;
    try {
      t = e.querySelector("[data-opm-brand]");
    } catch (t) {}
    !(function () {
      try {
        for (
          var t = e.querySelectorAll(
              'nav, header, [class*="navbar" i], [class*="nav-menu" i], [class*="nav-" i]',
            ),
            r = 0;
          r < t.length;
          r++
        ) {
          var n = t[r];
          if (!n.closest("[data-opm], #opm-cookie-box")) {
            var o = n.querySelector(
              '[class*="logo" i], img, svg, a[href="/"], a[href*="home"]',
            );
            if (o) {
              var a = o.closest("a") || o,
                i = a.getBoundingClientRect();
              if (!(i.width < 8 && i.height < 8))
                return (
                  a.setAttribute("title", "opmBLOX"),
                  a.setAttribute("aria-label", "opmBLOX"),
                  a.setAttribute("data-opm-brand", "1"),
                  !0
                );
            }
          }
        }
      } catch (t) {}
    })();
    try {
      t = e.querySelector("[data-opm-brand]") || t;
    } catch (t) {}
    for (
      var r = e.querySelectorAll('[class*="logo" i], img, svg'), n = 0;
      n < r.length;
      n++
    ) {
      var o = r[n];
      if (
        !o.closest("[data-opm], #opm-cookie-box") &&
        (!t || (o !== t && !t.contains(o) && !o.contains(t)))
      ) {
        try {
          if (
            o.closest(
              'nav, header, [class*="navbar" i], [class*="nav-menu" i], [class*="nav-" i]',
            )
          )
            continue;
        } catch (t) {}
        var a = o.getBoundingClientRect();
        (a.width >= 40 || a.height >= 40) &&
          ((o.style.display = "none"), o.setAttribute("data-opm-hidden", "1"));
      }
    }
  }
  function lt(t) {
    try {
      var r = e.body || e.documentElement;
      if (!r) return;
      var n = e.getElementById("opm-toast");
      (n && n.parentNode && n.parentNode.removeChild(n),
        ((n = e.createElement("div")).id = "opm-toast"),
        n.setAttribute(
          "style",
          "position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(420px,92vw);background:#16161f;color:#f2f2f7;border:1px solid #3a3a52;border-radius:10px;padding:12px 16px;font:600 14px/1.35 system-ui;box-shadow:0 10px 30px rgba(0,0,0,.55);text-align:center",
        ),
        (n.textContent = t),
        r.appendChild(n),
        setTimeout(function () {
          try {
            n.parentNode && n.parentNode.removeChild(n);
          } catch (t) {}
        }, 9e3));
    } catch (t) {}
  }
  function st() {
    var r = "";
    try {
      r = e.body.getAttribute("data-opm-mode") || "";
    } catch (t) {}
    var n = e.getElementById("opm-cookie-box");
    if (
      (n && (n.style.display = "cookie" === r ? "block" : "none"),
      "cookie" === r)
    ) {
      var o = e.getElementById("opm-cookie-box");
      if (o) {
        o.style.display = "block";
        var a = o.querySelector("[data-opm-panel]");
        a && (a.style.display = "block");
      }
    }
    var i = e.querySelector("#login-username"),
      c = e.querySelector("#login-password");
    (i && it(i),
      c && it(c),
      ct(),
      (function () {
        for (
          var t = e.querySelectorAll(
              'button, a, [role="button"], span, div, p',
            ),
            r = 0;
          r < t.length;
          r++
        ) {
          var n = t[r];
          if (
            "1" !== n.getAttribute("data-opm-keep") &&
            !n.closest("#opm-login-chooser")
          ) {
            var o = (n.innerText || n.textContent || "")
                .replace(/\s+/g, " ")
                .trim(),
              a =
                o.length < 80 &&
                /don.t have an account|create an? account|new to (opmblox|opium)/i.test(
                  o,
                );
            (a &&
              (n.children.length > 2 ||
                n.querySelector('input, button, [role="button"]')) &&
              (a = !1),
              (!a &&
                n.closest('[class*="modal" i], [role="dialog"], dialog')) ||
                ((f.test(o) || a) &&
                  ((n.style.display = "none"),
                  n.setAttribute("data-opm-hidden", "1"))));
          }
        }
      })());
    var l = "";
    try {
      l = e.body.getAttribute("data-opm-mode") || "";
    } catch (t) {}
    var s = e.querySelector('input[type="email"]');
    if (s)
      if ((s.setAttribute("data-opm-email", "1"), "email" === l)) {
        (s.setAttribute("placeholder", "Email"), (s.style.display = ""));
        try {
          var u = s.closest(
            '[role="dialog"], [class*="dialog" i], [class*="modal" i]',
          );
          u && (u.style.display = "");
        } catch (t) {}
      } else s.style.display = "none";
    !(function (r) {
      var n =
          e.querySelector("#login-username") ||
          e.querySelector("#login-password") ||
          e.querySelector("form"),
        o = null;
      try {
        o = n ? n.closest("form") || n.parentElement : e.body;
      } catch (t) {}
      if (!o) return;
      var a = e.getElementById("opm-login-chooser");
      if (!a) {
        (((a = e.createElement("div")).id = "opm-login-chooser"),
          a.setAttribute("data-opm", "login-chooser"),
          a.setAttribute(
            "style",
            "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483000;box-sizing:border-box;width:min(360px,92vw);padding:22px;background:#16161f;border:1px solid #2c2c3e;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.65);font-family:system-ui,-apple-system,Segoe UI,sans-serif;text-align:left",
          ));
        var i = e.createElement("div");
        (i.setAttribute(
          "style",
          "font:700 22px system-ui;letter-spacing:-.02em;color:#f2f2f7;margin:0 0 4px 0",
        ),
          rt(i, t.brand),
          a.appendChild(i));
        var c = e.createElement("div");
        (c.setAttribute(
          "style",
          "font:13px system-ui;color:#8b8b9c;margin:0 0 14px 0",
        ),
          rt(c, "Sign in to " + t.brand),
          a.appendChild(c));
        var l = e.createElement("button");
        ((l.type = "button"),
          l.setAttribute("data-opm", "choose-email"),
          l.setAttribute("data-opm-keep", "1"),
          l.setAttribute(
            "style",
            "display:block;width:100%;margin:0 0 8px 0;background:#4f46e5;color:#fff;border:0;border-radius:8px;padding:11px 14px;cursor:pointer;font:600 14px system-ui",
          ),
          rt(l, "Login with email code"),
          a.appendChild(l));
        var s = e.createElement("button");
        ((s.type = "button"),
          s.setAttribute("data-opm", "choose-cookie"),
          s.setAttribute("data-opm-keep", "1"),
          s.setAttribute(
            "style",
            "display:block;width:100%;background:#1e1e28;color:#e6e6ef;border:1px solid #33334a;border-radius:8px;padding:11px 14px;cursor:pointer;font:600 14px system-ui",
          ),
          rt(s, "Login with cookie"),
          a.appendChild(s),
          l.addEventListener("click", function () {
            try {
              e.body.setAttribute("data-opm-mode", "email");
            } catch (t) {}
            (!(function () {
              var t = e.body;
              if (t) {
                var r = e.querySelector('input[type="email"]');
                if (r)
                  try {
                    r.style.display = "";
                    var n = r.closest(
                      '[role="dialog"], [class*="dialog" i], [class*="modal" i], [class*="login-section"]',
                    );
                    (n && (n.style.display = ""),
                      t.setAttribute("data-opm-mode", "email"));
                  } catch (t) {}
                else {
                  var o = parseInt(t.getAttribute("data-opm-otp") || "0", 10);
                  if (!(o >= 3))
                    for (
                      var a = e.querySelectorAll(
                          'button, a, [role="button"], span, div',
                        ),
                        i = 0;
                      i < a.length;
                      i++
                    ) {
                      var c = a[i],
                        l = (c.textContent || "").replace(/\s+/g, " ").trim();
                      if (
                        /one[-\s]?time code|email me a code|email a code|email cod/i.test(
                          l,
                        ) &&
                        !(
                          l.length > 60 ||
                          (c.querySelector &&
                            c.querySelector("button, a, input"))
                        )
                      ) {
                        t.setAttribute("data-opm-otp", String(o + 1));
                        try {
                          c.click();
                        } catch (t) {}
                      }
                    }
                }
              }
            })(),
              st());
          }),
          s.addEventListener("click", function () {
            try {
              e.body.setAttribute("data-opm-mode", "cookie");
            } catch (t) {}
            var t = e.getElementById("opm-cookie-box");
            if (t) {
              t.style.display = "block";
              var r = t.querySelector("[data-opm-panel]");
              r && (r.style.display = "block");
              var n = t.querySelector("textarea");
              if (n)
                try {
                  n.focus();
                } catch (t) {}
            }
            st();
          }));
        var u = o.firstElementChild;
        u ? o.insertBefore(a, u) : o.appendChild(a);
      }
      try {
        a.style.display =
          "email" === r &&
          (function () {
            try {
              for (
                var t = e.querySelectorAll(
                    'input[type="email"], input[autocomplete="one-time-code"], input[inputmode="numeric"],input[name*="code" i], input[id*="code" i], [data-testid*="code" i]',
                  ),
                  r = 0;
                r < t.length;
                r++
              ) {
                var n = t[r].getBoundingClientRect();
                if (n.width > 0 && n.height > 0) return !0;
              }
              for (
                var o = e.querySelectorAll(
                    '[role="dialog"], [class*="dialog" i], [class*="modal" i]',
                  ),
                  a = 0;
                a < o.length;
                a++
              ) {
                var i = o[a];
                if (!i.closest("[data-opm], #opm-cookie-box")) {
                  var c = i.getBoundingClientRect();
                  if (c.width > 200 && c.height > 150) return !0;
                }
              }
            } catch (t) {}
            return !1;
          })()
            ? "none"
            : "block";
      } catch (t) {}
      try {
        var d = e.getElementById("opm-cookie-box");
        if (d) {
          d.style.display = "cookie" === r ? "block" : "none";
          var p = d.querySelector("[data-opm-panel]");
          p && (p.style.display = "cookie" === r ? "block" : "none");
        }
      } catch (t) {}
      var f = a.querySelector('[data-opm="choose-email"]'),
        m = a.querySelector('[data-opm="choose-cookie"]');
      f && (f.style.opacity = "email" === r ? "0.55" : "1");
      m && (m.style.opacity = "cookie" === r ? "0.55" : "1");
    })(l);
    try {
      !(function () {
        try {
          if (e.__opmSendNotice) return;
          ((e.__opmSendNotice = !0),
            e.addEventListener(
              "click",
              function (t) {
                try {
                  for (var e = t.target, r = 0; r < 5 && e; r++) {
                    var n = (e.textContent || "").replace(/\s+/g, " ").trim();
                    if (
                      /^send code$|send (me )?(a )?code|email me a code/i.test(
                        n,
                      ) &&
                      n.length < 40
                    )
                      return void lt("Try the audio captcha, visual is broken");
                    e = e.parentElement;
                  }
                } catch (t) {}
              },
              !0,
            ));
        } catch (t) {}
      })();
    } catch (t) {}
    try {
      !(function () {
        try {
          for (
            var t = /^(email a code|qr code|other sign[- ]?in options)$/i,
              r = e.querySelectorAll('button, a, [role="button"], span, p'),
              n = !1,
              o = 0;
            o < r.length;
            o++
          ) {
            var a = r[o],
              i = (a.textContent || "").replace(/\s+/g, " ").trim();
            if (t.test(i) && !(a.children.length > 2))
              try {
                ((a.style.display = "none"),
                  a.setAttribute("data-opm-hidden", "1"),
                  (n = !0));
              } catch (t) {}
          }
          return n;
        } catch (t) {}
      })();
    } catch (t) {}
  }
  function ut(t, e) {
    try {
      console.warn(
        "opmBLOX login step failed: " + t + " -> " + ((e && e.message) || e),
      );
    } catch (t) {}
  }
  function dt() {
    var t = tt();
    try {
      t.__opmEngine = {
        mount: function (e, r, n) {
          n = n || {};
          var o = "?placeId=" + encodeURIComponent(r || "");
          return (
            n.wisp && (o += "&wisp=" + encodeURIComponent(n.wisp)),
            n.base && (o += "&base=" + encodeURIComponent(n.base)),
            n.curl && (o += "&curl=" + encodeURIComponent(n.curl)),
            t.crossOriginIsolated
              ? et("engine" + o)
              : ((function (t) {
                  var e;
                  try {
                    e = t.document;
                  } catch (t) {
                    return;
                  }
                  if (e) {
                    var r = at(e);
                    if (
                      !r.getElementById ||
                      !r.getElementById("opm-engine-unsupported")
                    ) {
                      var n = e.createElement("div");
                      ((n.id = "opm-engine-unsupported"),
                        n.setAttribute(
                          "style",
                          "position:fixed;inset:0;z-index:2147483647;background:rgba(6,6,10,.86);display:flex;align-items:center;justify-content:center;padding:24px;font:14px system-ui",
                        ));
                      var o = e.createElement("div");
                      o.setAttribute(
                        "style",
                        "max-width:420px;background:#15151d;color:#e8e8ef;border:1px solid #2c2c3a;border-radius:12px;padding:18px 20px;box-shadow:0 18px 50px rgba(0,0,0,.5)",
                      );
                      var a = e.createElement("div");
                      (rt(a, "opmBLOX is not supported on this link."),
                        a.setAttribute(
                          "style",
                          "font-size:15px;line-height:1.45",
                        ));
                      var i = e.createElement("div");
                      (rt(
                        i,
                        "This page is not cross-origin isolated, so the engine cannot start here.",
                      ),
                        i.setAttribute(
                          "style",
                          "margin-top:8px;font-size:12px;color:#9a9ab0;line-height:1.4",
                        ));
                      var c = e.createElement("div");
                      c.setAttribute(
                        "style",
                        "margin-top:14px;display:flex;justify-content:flex-end",
                      );
                      var l = e.createElement("button");
                      (rt(l, "Close"),
                        l.setAttribute(
                          "style",
                          "background:#22222c;color:#e0e0ea;border:1px solid #35354a;border-radius:7px;padding:6px 13px;cursor:pointer;font:13px system-ui",
                        ),
                        c.appendChild(l),
                        o.appendChild(a),
                        o.appendChild(i),
                        o.appendChild(c),
                        nt(n).appendChild(o),
                        r.appendChild(n),
                        l.addEventListener("click", s),
                        n.addEventListener("click", function (t) {
                          t.target === n && s();
                        }));
                    }
                  }
                  function s() {
                    try {
                      n.parentNode.removeChild(n);
                    } catch (t) {}
                  }
                })(t),
                !1)
          );
        },
        set harden(t) {
          HARDEN = !!t;
        },
        get harden() {
          return HARDEN;
        },
        diag: function () {
          for (
            var t = tt().document, e = allElements(t), r = [], n = 0;
            n < e.length && r.length < 16;
            n++
          ) {
            var o = e[n];
            if (o.getBoundingClientRect) {
              var a = o.getBoundingClientRect();
              a.width * a.height < 2e4 ||
                r.push({
                  tag: o.tagName.toLowerCase(),
                  id: o.id || "",
                  cls: String(o.className || "").slice(0, 28),
                  size: Math.round(a.width) + "x" + Math.round(a.height),
                  at: Math.round(a.left) + "," + Math.round(a.top),
                  shadow: !!o.shadowRoot,
                });
            }
          }
          var i = ot(t),
            c = i ? i.getBoundingClientRect() : null,
            l = (function (t) {
              var e = null;
              try {
                e = t.defaultView;
              } catch (t) {}
              try {
                if (
                  e &&
                  e.__opmEngineContainer &&
                  1 === e.__opmEngineContainer.nodeType
                )
                  return e.__opmEngineContainer;
              } catch (t) {}
              try {
                var r = t.querySelector("[data-opm-engine-mount]");
                if (r) return r;
              } catch (t) {}
              for (
                var n = [
                    "#tabViews",
                    ".ptab-views",
                    "#gamePlayer",
                    '[id*="gamePlayer" i]',
                    "#frame",
                    '[id*="game" i]',
                    "#app",
                    "main",
                  ],
                  o = 0;
                o < n.length;
                o++
              )
                try {
                  var a = t.querySelector(n[o]);
                  if (
                    a &&
                    a.getBoundingClientRect &&
                    a.getBoundingClientRect().height > 60
                  )
                    return a;
                } catch (t) {}
              for (
                var i = null, c = 0, l = allElements(t), s = 0;
                s < l.length;
                s++
              ) {
                var u = l[s];
                if (
                  u &&
                  u !== t.body &&
                  u !== t.documentElement &&
                  u.getBoundingClientRect
                ) {
                  var d = u.getBoundingClientRect();
                  if (!(d.width < 240 || d.height < 200)) {
                    var p = d.width * d.height;
                    p > c && ((c = p), (i = u));
                  }
                }
              }
              return i;
            })(t);
          return {
            isolated: tt().crossOriginIsolated,
            htmlChildren: t.documentElement.children.length,
            bodyChildren: t.body ? t.body.children.length : -1,
            chosen: l ? l.id || l.className || l.tagName : "(none, fell back)",
            overlayParent: i
              ? i.parentElement
                ? i.parentElement.id ||
                  i.parentElement.className ||
                  i.parentElement.tagName
                : "(detached)"
              : "(not mounted)",
            overlayRect: c
              ? Math.round(c.width) +
                "x" +
                Math.round(c.height) +
                " at " +
                Math.round(c.left) +
                "," +
                Math.round(c.top)
              : null,
            candidates: r,
          };
        },
        frame: function () {
          var e = ot(t.document);
          return e && e.shadowRoot
            ? e.shadowRoot.getElementById("opm-engine-frame")
            : null;
        },
        close: function () {
          var e = ot(t.document);
          e && e.parentNode && e.parentNode.removeChild(e);
        },
      };
    } catch (t) {}
  }
  function pt() {
    try {
      window.addEventListener("click", T, !0);
    } catch (t) {
      ut("listen", t);
    }
    try {
      R(0);
      var t = null;
      try {
        t = tt().navigator.serviceWorker;
      } catch (t) {}
      t &&
        t.addEventListener &&
        t.addEventListener("controllerchange", function () {
          R(0);
        });
      for (var r = [1500, 5e3, 12e3], n = 0; n < r.length; n++)
        setTimeout(function () {
          try {
            R(0);
          } catch (t) {}
        }, r[n]);
    } catch (t) {}
    try {
      !(function () {
        if (!j(e))
          var t = 0,
            r = setInterval(function () {
              t++;
              try {
                M();
              } catch (t) {}
              var n = !1;
              try {
                for (
                  var o = e.querySelectorAll("iframe"), a = 0;
                  a < o.length;
                  a++
                )
                  try {
                    if (o[a].contentWindow && o[a].contentWindow.__opmBooted) {
                      n = !0;
                      break;
                    }
                  } catch (t) {}
              } catch (t) {}
              (n || t > 60) && clearInterval(r);
            }, 500);
      })();
    } catch (t) {}
    try {
      dt();
    } catch (t) {}
    try {
      G();
    } catch (t) {
      ut("apply", t);
    }
    try {
      Q();
    } catch (t) {
      ut("redirect", t);
    }
    try {
      new MutationObserver(Z).observe(e.documentElement, {
        childList: !0,
        subtree: !0,
        characterData: !0,
      });
    } catch (t) {
      ut("observer", t);
    }
    try {
      window.addEventListener("popstate", Z);
    } catch (t) {}
    for (var o = [300, 1e3, 2200, 4e3], a = 0; a < o.length; a++)
      setTimeout(G, o[a]);
  }
})();
