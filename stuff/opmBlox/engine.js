(() => {
  "use strict";
  const e = document.getElementById("status"),
    t = document.getElementById("opm-log"),
    r = document.getElementById("loading-overlay");
  window.__opmLog = [];
  const n = document.getElementById("opm-bar-fill"),
    o = document.getElementById("opm-stage"),
    s = (e, r) => {
      const n = window.__opmLog;
      r ? (n[n.length - 1] = e) : n.push(e);
      try {
        t.hidden ||
          ((t.textContent = n.join("\n") + "\n"),
          (t.scrollTop = t.scrollHeight));
      } catch (e) {}
    },
    i = (e, t, r) => {
      s("[" + e + "] " + t, r);
    },
    a = (t) => {
      try {
        e.textContent = t;
      } catch (e) {}
    },
    c = (e) => {
      (a(e), i("fail", e));
    },
    l = (e) => (Number(e) / 1e3).toFixed(1) + "s",
    d = "OPMBLX.DL",
    h = { bytes: 0, active: !1, total: 104857600 };
  try {
    h.total = Number(localStorage.getItem(d)) || h.total;
  } catch (e) {}
  let u = 0,
    m = 0,
    f = 0,
    g = "booting";
  const p = () => {
      const e = h.active
        ? "downloading client - " + (h.bytes / 1048576).toFixed(1) + " MB"
        : g;
      try {
        n.style.width = m.toFixed(1) + "%";
      } catch (e) {}
      try {
        o.textContent = Math.floor(m) + "% " + e;
      } catch (e) {}
    },
    y = (e, t, r, n) => {
      const o = Math.min(100, e);
      o < u ||
        ((u = o),
        (m = Math.max(m, u)),
        (f = Math.max(m, n || 0)),
        (g = t + (r ? " - " + r : "")),
        p());
    },
    w = setInterval(() => {
      if (h.active)
        m = Math.max(m, Math.min(48, 12 + (36 * h.bytes) / h.total));
      else {
        if (!(m < f)) return;
        m = Math.min(f, m + Math.min(1, Math.max(0.05, 0.08 * (f - m))));
      }
      p();
    }, 200);
  let b = !1;
  const v = () => {
    if (!b) {
      ((b = !0), clearInterval(w), y(100, "running"));
      try {
        ((r.hidden = !0), (t.hidden = !0));
      } catch (e) {}
    }
  };
  let S = 0,
    x = 0,
    R = "";
  const C = () => {
    const e = "[net] " + S + " via wisp, " + x + " failed, 0 direct";
    if (e === R) return;
    const t = window.__opmLog;
    (s(e, !!R && t[t.length - 1] === R), (R = e));
  };
  const E = (function () {
      const e = (function (e) {
        if (!e || e.indexOf("=") >= 0) return null;
        try {
          const t = decodeURIComponent(
              escape(atob(String(e).split("").reverse().join(""))),
            ),
            r = JSON.parse(t);
          return r && "object" == typeof r ? r : null;
        } catch (e) {
          return null;
        }
      })(
        String(location.search || "")
          .replace(/^\?/, "")
          .split("&")[0],
      );
      if (e) return { cfg: e, from: "url" };
      try {
        const e = localStorage.getItem("opmblox.launch");
        if (e) {
          const t = JSON.parse(e);
          if (t && t.w) return { cfg: t, from: "storage" };
        }
      } catch (e) {}
      return { cfg: {}, from: "none" };
    })(),
    k = E.cfg || {},
    O = String(k.p || ""),
    j = String(k.s || ""),
    T = String(k.w || ""),
    I = String(k.c || "");
  if (("url" !== E.from && i("boot", "token from " + E.from), O)) {
    const e = URLSearchParams.prototype.get,
      t = URLSearchParams.prototype.has;
    ((URLSearchParams.prototype.get = function (t) {
      return "placeId" === t
        ? O
        : "gameInstanceId" === t
          ? j || null
          : e.call(this, t);
    }),
      (URLSearchParams.prototype.has = function (e) {
        return (
          "placeId" === e || ("gameInstanceId" === e ? !!j : t.call(this, e))
        );
      }));
  }
  if (
    (i("boot", "crossOriginIsolated=" + self.crossOriginIsolated),
    i("boot", "placeId=" + (O || "(none)") + (j ? " server=" + j : "")),
    !window.isSecureContext)
  )
    return c("This page needs HTTPS.");
  if (!self.crossOriginIsolated || "undefined" == typeof SharedArrayBuffer)
    return c("This page is not cross-origin isolated. Reload it from the app.");
  if (!T)
    return c(
      "No wisp server in this launch. Go back to the app and press Play again.",
    );
  const L =
      O && j && /^[A-Za-z0-9-]{1,64}$/.test(j)
        ? { placeId: O, serverId: j }
        : null,
    M = ".ROBLOSECURITY",
    P = /(^|\.)(roblox\.com|rbxcdn\.com|robloxlabs\.com)$/i,
    N = 3e4,
    W = {
      cookie: 1,
      "content-length": 1,
      host: 1,
      origin: 1,
      referer: 1,
      connection: 1,
    },
    B = {
      "content-encoding": 1,
      "content-length": 1,
      "transfer-encoding": 1,
      connection: 1,
      "keep-alive": 1,
      "set-cookie": 1,
      "access-control-allow-origin": 1,
      "access-control-allow-credentials": 1,
      "access-control-allow-headers": 1,
      "access-control-allow-methods": 1,
      "access-control-expose-headers": 1,
      "cross-origin-opener-policy": 1,
      "cross-origin-embedder-policy": 1,
      "cross-origin-resource-policy": 1,
      "strict-transport-security": 1,
    };
  let A = [];
  const U = () => A.filter((e) => !e.expires || e.expires > Date.now()),
    D = (e) => {
      ((A = e), V("jar", JSON.stringify(e)));
      for (const t of e) t.name === M && V("cookie", String(t.value));
    },
    _ = (e) =>
      U()
        .filter((t) => {
          return (
            ((e, t) =>
              e === t.domain ||
              (!t.hostOnly &&
                e.slice(-(t.domain.length + 1)) === "." + t.domain))(
              e.hostname,
              t,
            ) &&
            ((r = e.pathname),
            (n = t.path),
            r === n ||
              0 === r.indexOf("/" === n.charAt(n.length - 1) ? n : n + "/"))
          );
          var r, n;
        })
        .map((e) => e.name + "=" + e.value)
        .join("; ");
  function F(e, t) {
    const r = e.filter(
      (e) => !(e.name === t.name && e.domain === t.domain && e.path === t.path),
    );
    return ((!t.expires || t.expires > Date.now()) && r.push(t), r);
  }
  function J(e, t) {
    const r = String(t).split(";"),
      n = r.shift() || "",
      o = n.indexOf("=");
    if (o <= 0) return null;
    const s = {
      name: n.slice(0, o).trim(),
      value: n.slice(o + 1).trim(),
      domain: e.hostname,
      hostOnly: !0,
      path: "/",
      expires: 0,
    };
    let i = null;
    for (const t of r) {
      const r = t.indexOf("="),
        n = (r < 0 ? t : t.slice(0, r)).trim().toLowerCase(),
        o = r < 0 ? "" : t.slice(r + 1).trim();
      if ("domain" === n && o) {
        const t = o.replace(/^\./, "").toLowerCase();
        if (e.hostname !== t && e.hostname.slice(-(t.length + 1)) !== "." + t)
          return null;
        ((s.domain = t), (s.hostOnly = !1));
      } else if ("path" === n && "/" === o.charAt(0)) s.path = o;
      else if ("expires" === n) {
        const e = Date.parse(o);
        isFinite(e) && (s.expires = e);
      } else "max-age" === n && /^-?\d+$/.test(o) && (i = Number(o));
    }
    return (null !== i && (s.expires = i <= 0 ? 1 : Date.now() + 1e3 * i), s);
  }
  function q(e) {
    const t = U().filter((e) => e.name !== M);
    D(
      F(t, {
        name: M,
        value: e,
        domain: "roblox.com",
        hostOnly: !1,
        path: "/",
        expires: 0,
      }),
    );
  }
  function z() {
    return new Promise((e) => {
      let t;
      try {
        t = indexedDB.open("O");
      } catch (t) {
        return e(null);
      }
      ((t.onupgradeneeded = () => {
        try {
          t.result.objectStoreNames.contains("blox") ||
            t.result.createObjectStore("blox");
        } catch (e) {}
      }),
        (t.onerror = () => e(null)),
        (t.onsuccess = () => {
          const r = t.result;
          if (r.objectStoreNames.contains("blox")) return e(r);
          const n = r.version + 1;
          let o;
          r.close();
          try {
            o = indexedDB.open("O", n);
          } catch (t) {
            return e(null);
          }
          ((o.onupgradeneeded = () => {
            try {
              o.result.objectStoreNames.contains("blox") ||
                o.result.createObjectStore("blox");
            } catch (e) {}
          }),
            (o.onerror = () => e(null)),
            (o.onsuccess = () => e(o.result)));
        }));
    });
  }
  function V(e, t) {
    z()
      .then((r) => {
        if (r)
          try {
            const n = r.transaction("blox", "readwrite");
            (n.objectStore("blox").put(t, e),
              (n.oncomplete = () => {
                try {
                  r.close();
                } catch (e) {}
              }),
              (n.onerror = n.onabort =
                () => {
                  try {
                    r.close();
                  } catch (e) {}
                }));
          } catch (e) {
            try {
              r.close();
            } catch (e) {}
          }
      })
      .catch(() => {});
  }
  function $(e) {
    return z()
      .then((t) =>
        t
          ? new Promise((r) => {
              try {
                const n = t
                  .transaction("blox", "readonly")
                  .objectStore("blox")
                  .get(e);
                ((n.onsuccess = () => {
                  try {
                    t.close();
                  } catch (e) {}
                  r(void 0 === n.result ? null : n.result);
                }),
                  (n.onerror = () => {
                    try {
                      t.close();
                    } catch (e) {}
                    r(null);
                  }));
              } catch (e) {
                try {
                  t.close();
                } catch (e) {}
                r(null);
              }
            })
          : null,
      )
      .catch(() => null);
  }
  let H = null;
  function G() {
    if (H) return H;
    let e = I;
    if (!e)
      try {
        e = (window.top.getAsset || window.getAsset)("curl/index.mjs");
      } catch (e) {}
    return (
      e || (e = location.origin + "/stuff/curl/index.mjs"),
      (H = import(e).then((e) => {
        const t = e.default || e.LibcurlClient;
        if ("function" != typeof t)
          throw new Error("the transport module did not export LibcurlClient");
        const r = new t({ wisp: T });
        return Promise.resolve(r.init()).then(() => r);
      })),
      H
    );
  }
  const K = (e) =>
    String(e)
      .replace(/Roblox\/Web\s+\w+\s+Desktop/, "Roblox/WinInet")
      .replace(/\s*Browser\/\S+/, "");
  function Q(e) {
    const t = e.UdmuxEndpoints && e.UdmuxEndpoints[0];
    let r = String(e.NetStackTokenValue || "");
    if (!(t && r && e.MachineAddress && e.NetStackPort)) return null;
    if (((r = r.toLowerCase()), !/^[0-9a-f]{32}$/.test(r)))
      try {
        r = Array.from(atob(e.NetStackTokenValue))
          .map((e) => ("0" + e.charCodeAt(0).toString(16)).slice(-2))
          .join("");
      } catch (e) {
        return null;
      }
    if (32 !== r.length) return null;
    const n = String(t.Address).split(".").map(Number),
      o = String(e.MachineAddress).split(".").map(Number),
      s = (e) =>
        4 === e.length &&
        e.every((e) => e === Math.floor(e) && e >= 0 && e <= 255);
    if (!s(n) || !s(o)) return null;
    if (((n[3] += 1), n[3] > 255)) return null;
    const i = (e) => e.map((e) => ("0" + e.toString(16)).slice(-2)).join("");
    return (
      r +
      "-" +
      i(o) +
      "-" +
      Number(e.NetStackPort).toString(16) +
      "." +
      i(n) +
      ".qdmux.roblox.com"
    );
  }
  function X(e) {
    try {
      const t = JSON.parse(new TextDecoder().decode(e));
      if (!t || !t.joinScript) return e;
      const r = (t.joinScript.UdmuxEndpoints || [])[0];
      if (
        (r &&
          r.Address &&
          i("join", "game server " + r.Address + (r.Port ? ":" + r.Port : "")),
        t.joinScript.gameFqdn)
      )
        return e;
      const n = Q(t.joinScript);
      return n
        ? ((t.joinScript.gameFqdn = n),
          i("join", "gameFqdn=" + n),
          new TextEncoder().encode(JSON.stringify(t)).buffer)
        : e;
    } catch (t) {
      return e;
    }
  }
  const Y = (e) =>
      e.NetStackPort
        ? e.NetStackConfig
          ? e.gameFqdn || Q(e)
            ? ""
            : "no relay address"
          : "no NetStackConfig"
        : "no NetStackPort",
    Z = (e) => {
      try {
        return JSON.parse(new TextDecoder().decode(e));
      } catch (e) {
        return null;
      }
    };
  async function ee(e, t, r, n) {
    const o = Z(n),
      s = o && o.joinScript ? Y(o.joinScript) : "";
    if (!s) return X(n);
    i("join", "this server cannot be reached from a browser (" + s + ")");
    const a =
      "/v1/join-game" === t.pathname && r
        ? await (async function (e, t) {
            const r = Z(t);
            if (!r || r.isTeleport) return null;
            for (let r = 1; r <= 3; r++) {
              await new Promise((e) => setTimeout(e, 1500));
              try {
                const n = await ne(
                    {
                      url: e.url,
                      method: "POST",
                      headers: e.headers,
                      body: t.slice(0),
                    },
                    !0,
                  ),
                  o = (Z(n.body) || {}).joinScript;
                if (o && !Y(o))
                  return (i("join", "reachable server on retry " + r), n.body);
              } catch (e) {}
            }
            return null;
          })(e, r)
        : null;
    return (
      a || i("fail", "no server a browser can reach was found"),
      X(a || n)
    );
  }
  const te = (e) =>
      "setup.rbxcdn.com" === e.hostname &&
      /\/version-[0-9a-f]{16}-/.test(e.pathname),
    re = () => {
      try {
        return caches.open("opmblox-client");
      } catch (e) {
        return Promise.reject(e);
      }
    };
  async function ne(e, t) {
    const r = new URL(e.url),
      n = "GET" === e.method && te(r),
      o = n
        ? await (async function (e) {
            try {
              const t = await (await re()).match(e.href);
              return t
                ? {
                    status: 200,
                    statusText: "OK",
                    headers: [...t.headers],
                    body: await t.arrayBuffer(),
                  }
                : null;
            } catch (e) {
              return null;
            }
          })(r)
        : null;
    if (o)
      return (
        /\.wasm$/.test(r.pathname) &&
          (i(
            "net",
            "client loaded from cache, " +
              (o.body.byteLength / 1048576).toFixed(1) +
              " MB",
          ),
          y(48, "client loaded from cache")),
        o
      );
    S += 1;
    const s = new Map();
    for (const [t, r] of e.headers || []) {
      const e = String(t).toLowerCase();
      W[e] || 0 === e.indexOf("sec-") || s.set(e, r);
    }
    const a = P.test(r.hostname),
      c = a && "gamejoin.roblox.com" === r.hostname && "POST" === e.method;
    (s.set("origin", a ? "https://www.roblox.com" : r.origin),
      s.set("referer", a ? "https://www.roblox.com/" : r.origin + "/"));
    let u = e.body || null;
    c
      ? (s.set("rbx-user-agent", "Roblox/Darwin"),
        (u = (function (e, t) {
          if (!L || "/v1/join-game" !== e.pathname || !t) return t;
          try {
            const r = JSON.parse(new TextDecoder().decode(t));
            return String(r.placeId) !== L.placeId || r.isTeleport
              ? t
              : ((e.pathname = "/v1/join-game-instance"),
                new TextEncoder().encode(
                  JSON.stringify({ ...r, gameId: L.serverId }),
                ).buffer);
          } catch (e) {
            return t;
          }
        })(r, u)))
      : a &&
        s.has("rbx-user-agent") &&
        s.set("rbx-user-agent", K(s.get("rbx-user-agent")));
    const m = _(r);
    m && s.set("cookie", m);
    const f = c && !t && u ? u.slice(0) : null,
      g = "setup.rbxcdn.com" === r.hostname,
      p = g && /\.wasm$/.test(r.pathname),
      w = performance.now(),
      b = await G();
    let v;
    p && (h.active = !0);
    const x = new Promise((e, t) => {
      v = setTimeout(
        () => t(new Error("no answer from " + r.hostname + " through " + T)),
        N,
      );
    });
    let R;
    try {
      R = await Promise.race([
        b.request(
          r,
          e.method,
          u && u.byteLength ? u : null,
          Array.from(s),
          void 0,
        ),
        x,
      ]);
    } catch (e) {
      throw (p && (h.active = !1), e);
    } finally {
      clearTimeout(v);
    }
    const C = R.headers || {},
      E = Array.isArray(C)
        ? C
        : "function" == typeof C.forEach
          ? (() => {
              const e = [];
              return (C.forEach((t, r) => e.push([r, t])), e);
            })()
          : Object.keys(C).map((e) => [e, C[e]]);
    let k = null;
    const O = [];
    for (const [e, t] of E) {
      const n = String(e).toLowerCase(),
        o = String(t);
      if ("set-cookie" === n) {
        const e = J(r, o);
        e && (k = F(k || U(), e));
      } else if ("location" === n)
        try {
          O.push([n, new URL(o, r).href]);
        } catch (e) {
          O.push([n, o]);
        }
      else B[n] || O.push([n, o]);
    }
    let j;
    k && D(k);
    try {
      j = await (async function (e, t) {
        if (void 0 === e.body || null === e.body) return new ArrayBuffer(0);
        if (!t || !e.body.getReader) return new Response(e.body).arrayBuffer();
        const r = e.body.getReader(),
          n = [];
        let o = 0;
        for (;;) {
          const { done: e, value: t } = await r.read();
          if (e) break;
          (n.push(t), (o += t.byteLength), (h.bytes += t.byteLength));
        }
        const s = new Uint8Array(o);
        let i = 0;
        for (const e of n) (s.set(e, i), (i += e.byteLength));
        return s.buffer;
      })(R, g);
    } finally {
      p && (h.active = !1);
    }
    if (
      (n &&
        200 === R.status &&
        (function (e, t) {
          try {
            const r = new Response(t.body, {
              headers: t.headers.filter(([e]) => "vary" !== e),
            });
            re()
              .then((t) => t.put(e.href, r))
              .catch(() => {});
          } catch (e) {}
        })(r, { headers: O, body: j }),
      p)
    ) {
      i(
        "net",
        "client downloaded, " +
          (h.bytes / 1048576).toFixed(1) +
          " MB in " +
          l(performance.now() - w),
      );
      try {
        h.bytes > 1048576 && localStorage.setItem(d, h.bytes);
      } catch (e) {}
    }
    return (
      c && 200 === R.status && !t && (j = await ee(e, r, f, j)),
      {
        status: R.status || 200,
        statusText: R.statusText || "",
        headers: O,
        body: j,
      }
    );
  }
  try {
    navigator.serviceWorker.addEventListener("message", function (e) {
      const t = e.data;
      if (!t || "OPM:relay-fetch" !== t.type) return;
      const r = e.ports && e.ports[0];
      r &&
        ne(t).then(
          (e) => {
            try {
              r.postMessage(
                {
                  ok: !0,
                  status: e.status,
                  statusText: e.statusText,
                  headers: e.headers,
                  body: e.body,
                },
                [e.body],
              );
            } catch (e) {
              r.postMessage({ ok: !1, error: String((e && e.message) || e) });
            }
          },
          (e) => {
            ((x += 1),
              i(
                "net",
                "relay failed " +
                  String((e && e.message) || e) +
                  " " +
                  String(t.url).slice(0, 90),
              ));
            try {
              r.postMessage({ ok: !1, error: String((e && e.message) || e) });
            } catch (e) {}
          },
        );
    });
  } catch (e) {}
  try {
    navigator.serviceWorker.startMessages();
  } catch (e) {}
  function oe() {
    return new Promise((e) => {
      let t;
      try {
        t = navigator.serviceWorker.controller;
      } catch (e) {}
      if (!t) return e(!1);
      try {
        const r = new MessageChannel(),
          n = setTimeout(() => e(!1), 3e3);
        ((r.port1.onmessage = () => {
          (clearTimeout(n), e(!0));
        }),
          t.postMessage({ type: "OPM:relay", on: !0 }, [r.port2]));
      } catch (t) {
        e(!1);
      }
    });
  }
  const se = [
      [
        /Selected (WebGPU|WebGL)/,
        14,
        "gfx",
        (e) => e[1].toLowerCase() + " selected",
      ],
      [/Device initialized/, 15, "gfx", () => "webgpu device ready"],
      [
        /Wasm Memory Bytes = (\d+)/,
        16,
        "wasm",
        (e) => "heap reserved " + (Number(e[1]) / 1048576).toFixed(0) + " MB",
      ],
      [
        /createWebClient starting/,
        17,
        "wasm",
        () => "instantiating the client",
        49.5,
      ],
      [
        /onRuntimeInitialized(?:: \+([\d.]+)ms)?/,
        50,
        "wasm",
        (e) => "runtime initialised" + (e[1] ? " in " + l(e[1]) : ""),
      ],
      [
        /Indexed (\d+) assets/,
        51,
        "wasm",
        (e) => "indexed " + e[1] + " assets",
      ],
      [/main\(\) entered/, 52, "wasm", () => "main() entered"],
      [/initialize\(\) entered/, 53, "wasm", () => "initialize()"],
      [/\[pthread\] thread #(\d+)/, 0, "wasm", null],
      [
        /initialize\(\) total: ([\d.]+)ms|createWebClient resolved/,
        57,
        "wasm",
        (e) => "engine initialised" + (e[1] ? " in " + l(e[1]) : ""),
        66,
      ],
      [/Hello [Ww]orld/, 67, "luau", () => "luau running", 94],
      [
        /OutputDevice \d+: .*?(\d{4,6})\/(\d+)/,
        68,
        "audio",
        (e) => "audio device up, " + e[1] + " Hz " + e[2] + " ch",
        94,
      ],
      [
        /UgcExperienceController: join/,
        95,
        "join",
        () => "joining the experience",
      ],
      [/Loaded (\d+) shaders/, 0, "gfx", (e) => "loaded " + e[1] + " shaders"],
      [
        /SurfaceController.*start dataModel/,
        99,
        "gfx",
        () => "renderer started",
      ],
      [/HttpTraceError/, 0, "net", () => "a client request was aborted"],
      [/RuntimeError|unreachable/, 0, "fail", () => "client hit a wasm trap"],
    ],
    ie = new Set();
  let ae = 0,
    ce = 0;
  const le = (e) => {
    for (const t of se) {
      const [r, n, o, s, a] = t,
        c = String(e).match(r);
      if (c)
        return s
          ? (ie.has(t) ||
              (ie.add(t),
              i(o, s(c)),
              n && y(n, n >= 95 ? "joining" : s(c), "", a),
              99 === n && setTimeout(v, 6e3)),
            !0)
          : ((ae += 1),
            y(53 + Math.min(3, ae / 6), "starting workers", ae + " running"),
            ie.has(t) ||
              (clearTimeout(ce),
              (ce = setTimeout(() => {
                (ie.add(t), i("wasm", ae + " worker threads running"));
              }, 400))),
            !0);
    }
    return !1;
  };
  const de = "/opm-worker-boot.js",
    he = "/engine-asset",
    ue = "/opm-worker-shim.js",
    me = "opm-net",
    fe = [
      "(function () {",
      "  var src = new URL(self.location.href).searchParams.get('src');",
      "  if (!src) return;",
      "  var realHref = src;",
      "  if (new URL(self.location.href).searchParams.get('relay')) {",
      "    try { importScripts(" +
        JSON.stringify(ue) +
        "); } catch (e) { try { console.error('[opmBLOX] worker shim failed: ' + e); } catch (x) {} }",
      "  }",
      "  try { Object.defineProperty(self, 'location', { configurable: true, get: function () { var u = new URL(realHref); u.search = ''; return u; } }); } catch (e) {}",
      "  try { importScripts(src); } catch (e) { try { console.error('[opmBLOX] worker source failed: ' + e); } catch (x) {} throw e; }",
      "})();",
    ].join("\n");
  let ge = null;
  const pe = 8e3,
    ye = 2e3,
    we = 3,
    be = 250,
    ve = "opmblox.relayfirst",
    Se = () => {
      try {
        return Date.now() - Number(localStorage.getItem(ve)) < 216e5;
      } catch (e) {
        return !1;
      }
    },
    xe = (e) => {
      try {
        e ? localStorage.setItem(ve, Date.now()) : localStorage.removeItem(ve);
      } catch (e) {}
    },
    Re = () => {
      const e = [];
      for (const t of [
        () => window,
        () => window.parent,
        () => window.top,
        () => window.opener,
      ])
        try {
          const r = t();
          r && e.indexOf(r) < 0 && e.push(r);
        } catch (e) {}
      return e;
    };
  function Ce() {
    const e = Re(),
      t = (t) => {
        for (const r of e)
          try {
            const e = t(r);
            if (e) return e;
          } catch (e) {}
        return "";
      };
    if (t((e) => !1 === e.opmbloxRelay)) return "";
    const r = String(
      t((e) => "function" == typeof e.getBase && e.getBase()) || "",
    );
    if (/^(https|wss):[/][/][^/]/i.test(r))
      return r.replace(/^https:/i, "wss:").replace(/[/]+$/, "") + "/wt";
    const n = String(k.r || "");
    return /^wss:[/][/][^/]/i.test(n)
      ? n
      : String(
          t(
            (e) =>
              "string" == typeof e.opmbloxRelay &&
              /^wss:[/][/][^/]/i.test(e.opmbloxRelay) &&
              e.opmbloxRelay,
          ) || "",
        );
  }
  function Ee() {
    const e =
      "function" == typeof window.WebTransport ? window.WebTransport : null;
    if (window.__opmTransport || (!e && !Ce())) return;
    window.__opmTransport = !0;
    const t = 1024,
      r = new TextEncoder(),
      n = new TextDecoder(),
      o = (e) =>
        e instanceof Uint8Array
          ? e
          : ArrayBuffer.isView(e)
            ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
            : new Uint8Array(e),
      s = (e) => {
        const t = o(e);
        let r = "";
        for (let e = 0; e < t.length; e++) r += String.fromCharCode(t[e]);
        return btoa(r);
      },
      a = (e, t) => e + (e.indexOf("?") < 0 ? "?" : "&") + t,
      l = (e, t) =>
        ((e[t] << 24) | (e[t + 1] << 16) | (e[t + 2] << 8) | e[t + 3]) >>> 0,
      d = (e, t, r, n) => {
        const s = void 0 === t ? 1 : void 0 === n ? 5 : 9,
          i = r ? o(r) : null,
          a = new Uint8Array(s + (i ? i.length : 0)),
          c = new DataView(a.buffer);
        return (
          (a[0] = e),
          s >= 5 && c.setUint32(1, t >>> 0),
          9 === s && c.setUint32(5, n >>> 0),
          i && a.set(i, s),
          a
        );
      },
      h = (e, t, r) => {
        const n = window.WebTransportError;
        if ("function" == typeof n)
          try {
            return new n(e, {
              source: t,
              streamErrorCode: void 0 === r ? null : r,
            });
          } catch (o) {}
        const o = new Error(e);
        return (
          (o.name = "WebTransportError"),
          (o.source = t),
          (o.streamErrorCode = void 0 === r ? null : r),
          o
        );
      },
      u = (e) =>
        e && Number.isInteger(e.streamErrorCode) && e.streamErrorCode >= 0
          ? e.streamErrorCode >>> 0
          : 0,
      m = (e) =>
        "number" == typeof e && Number.isFinite(e) && e >= 0 ? e : -1,
      f = (e) =>
        String(
          e && e.message ? (e.name ? e.name + ": " : "") + e.message : e,
        ).slice(0, 160),
      g = (e) => setTimeout(() => i("net", e), 0);
    class p {
      #e = null;
      #t = "";
      #r = "";
      #n = !1;
      #o = "connecting";
      #s = 0;
      #i = 0;
      #a = 0;
      #c = [];
      #l = !1;
      #d = 1200;
      #h = new Map();
      #u = new Map();
      #m = 0;
      #f = null;
      #g = null;
      #p = null;
      #y = null;
      #w = null;
      #b = null;
      #v = null;
      #S = {
        bytesSent: 0,
        bytesReceived: 0,
        datagramsSent: 0,
        datagramsReceived: 0,
        droppedIncoming: 0,
        expiredOutgoing: 0,
        srtt: -1,
        minRtt: -1,
        rttVar: -1,
        up: null,
      };
      constructor(e, n, o) {
        ((this.ready = new Promise((e, t) => {
          ((this.#y = e), (this.#w = t));
        })),
          (this.closed = new Promise((e, t) => {
            ((this.#b = e), (this.#v = t));
          })),
          this.ready.catch(() => {}),
          this.closed.catch(() => {}),
          (this.reliability = "supports-unreliable"),
          (this.congestionControl = "default"),
          (this.protocol = ""),
          (this.incomingUnidirectionalStreams = new ReadableStream({
            start: (e) => {
              this.#f = e;
            },
          })),
          (this.incomingBidirectionalStreams = new ReadableStream({
            start: (e) => {
              this.#g = e;
            },
          })));
        const i = this,
          a = () => new WritableStream({ write: (e) => i.#x(e) });
        ((this.datagrams = {
          readable: new ReadableStream(
            {
              start: (e) => {
                this.#p = e;
              },
              pull: (e) => {
                if (this.#c.length)
                  try {
                    e.enqueue(this.#c.shift());
                  } catch (e) {}
                else this.#l = !0;
              },
            },
            { highWaterMark: 0 },
          ),
          writable: a(),
          createWritable: a,
          incomingHighWaterMark: t,
          outgoingHighWaterMark: t,
          incomingMaxAge: null,
          outgoingMaxAge: null,
          get maxDatagramSize() {
            return i.#d;
          },
        }),
          (this.#s = setTimeout(
            () => this.#R("no answer in " + pe / 1e3 + "s"),
            pe,
          )),
          (this.#t = e),
          (this.#r = (() => {
            const e = new Uint8Array(12);
            crypto.getRandomValues(e);
            let t = "";
            for (let r = 0; r < e.length; r++)
              t += (e[r] + 256).toString(16).slice(1);
            return t;
          })()));
        const c = [
          "u=" +
            ((l = r.encode(n)),
            s(l).replace(/[+]/g, "-").replace(/[/]/g, "_").replace(/=+$/, "")),
        ];
        var l;
        for (const e of (o && o.serverCertificateHashes) || [])
          try {
            e &&
              "sha-256" === String(e.algorithm).toLowerCase() &&
              e.value &&
              c.push("h=" + encodeURIComponent(s(e.value)));
          } catch (e) {}
        (c.push("n=" + this.#r), this.#C(c, 0));
      }
      #C(e, t) {
        let r = null;
        try {
          r = new WebSocket(a(this.#t, e.join("&")));
        } catch (r) {
          return t + 1 < we
            ? void setTimeout(() => this.#C(e, t + 1), be * (t + 1))
            : void setTimeout(() => this.#R(f(r)), 0);
        }
        ((this.#e = r),
          (this.#n = !1),
          (r.binaryType = "arraybuffer"),
          (r.onopen = () => {
            this.#e === r && (this.#n = !0);
          }),
          (r.onmessage = (e) => {
            this.#e === r && this.#E(e.data);
          }),
          (r.onclose = (n) => {
            this.#e === r &&
              ("connecting" === this.#o
                ? this.#n
                  ? this.#R("closed " + n.code + " before it was ready")
                  : t + 1 < we
                    ? setTimeout(() => this.#C(e, t + 1), be * (t + 1))
                    : this.#k()
                : "relay" === this.#o &&
                  this.#O(
                    null,
                    h("relay connection lost (" + n.code + ")", "session"),
                  ));
          }));
      }
      #k() {
        let e = null,
          t = !1;
        const r = (r, n, o) => {
            if (t) return;
            if (((t = !0), e)) {
              ((e.onmessage = null), (e.onclose = null));
              try {
                e.close();
              } catch (i) {}
            }
            const s = 503 === r && n.indexOf("queue is full") >= 0,
              i = h(
                s
                  ? "the relay is full" +
                      (o > 0 ? " (" + o + " sessions)" : "") +
                      ", try again in a moment"
                  : "relay refused the WebSocket handshake: " +
                      (r ? r + " " : "") +
                      n,
                "session",
              );
            try {
              ((i.status = r), (i.body = n), (i.full = s));
            } catch (e) {}
            this.#R(i);
          },
          n = "status not visible to the page";
        setTimeout(() => r(0, n), ye);
        try {
          e = new WebSocket(a(this.#t, "why=" + this.#r));
        } catch (e) {
          return void r(0, n);
        }
        ((e.onmessage = (e) => {
          let t = null;
          try {
            t = JSON.parse(String(e.data));
          } catch (e) {}
          t && t.status > 0
            ? r(t.status, String(t.body || ""), Number(t.max) || 0)
            : r(0, n);
        }),
          (e.onclose = () => r(0, n)));
      }
      #j(e) {
        this.#e && 1 === this.#e.readyState && this.#e.send(e);
      }
      #R(e) {
        "connecting" === this.#o &&
          this.#O(null, "string" == typeof e ? h(e, "session") : e);
      }
      #E(e) {
        if (!(e instanceof ArrayBuffer) || 0 === e.byteLength) return;
        const r = new Uint8Array(e),
          o = r[0];
        if (6 === o) {
          let e = null;
          try {
            e = JSON.parse(n.decode(r.subarray(1)));
          } catch (e) {}
          return void (e && this.#T(e));
        }
        if (5 === o && "connecting" === this.#o)
          return void this.#R("refused: " + n.decode(r.subarray(5)));
        if ("relay" !== this.#o) return;
        const s = this.#S;
        if (1 === o) {
          if (
            ((s.datagramsReceived += 1),
            (s.bytesReceived += r.length - 1),
            this.#l)
          ) {
            this.#l = !1;
            try {
              this.#p.enqueue(r.subarray(1));
            } catch (e) {}
          } else
            this.#c.push(r.subarray(1)) > t &&
              (this.#c.shift(), (s.droppedIncoming += 1));
          return;
        }
        if (r.length < 5) return;
        const i = l(r, 1),
          a = r.length >= 9 ? l(r, 5) : 0;
        if (2 === o) {
          if (this.#u.has(i)) return;
          const e = new ReadableStream({
            start: (e) => {
              this.#u.set(i, e);
            },
            cancel: (e) => {
              this.#u.delete(i) && this.#j(d(8, i, null, u(e)));
            },
          });
          try {
            this.#f.enqueue(e);
          } catch (e) {}
        } else if (3 === o) {
          const e = this.#u.get(i);
          if (!e) return;
          s.bytesReceived += r.length - 5;
          try {
            e.enqueue(r.subarray(5));
          } catch (e) {}
        } else if (4 === o) {
          const e = this.#u.get(i);
          if (!e) return;
          this.#u.delete(i);
          try {
            e.close();
          } catch (e) {}
        } else if (7 === o) {
          const e = this.#u.get(i);
          if (!e) return;
          this.#u.delete(i);
          try {
            e.error(h("stream reset by the server", "stream", a));
          } catch (e) {}
        } else if (8 === o) {
          const e = this.#h.get(i);
          if (!e) return;
          this.#h.delete(i);
          try {
            e.error(h("stream stopped by the server", "stream", a));
          } catch (e) {}
        } else
          5 === o &&
            this.#O({ closeCode: i, reason: n.decode(r.subarray(5)) }, null);
      }
      #T(e) {
        if (e.ready && "connecting" === this.#o)
          return (
            clearTimeout(this.#s),
            Number.isFinite(e.maxDatagramSize) &&
              e.maxDatagramSize > 0 &&
              (this.#d = e.maxDatagramSize),
            (this.#o = "relay"),
            this.#y(),
            this.#I(),
            void (this.#i = setInterval(() => this.#I(), 200))
          );
        if (void 0 !== e.pong) {
          this.#a = 0;
          const t = performance.now() - Number(e.pong),
            r = this.#S;
          (Number.isFinite(t) &&
            t >= 0 &&
            ((r.rttVar =
              r.srtt < 0
                ? t / 2
                : 0.75 * r.rttVar + 0.25 * Math.abs(r.srtt - t)),
            (r.srtt = r.srtt < 0 ? t : 0.875 * r.srtt + 0.125 * t),
            (r.minRtt = r.minRtt < 0 ? t : Math.min(r.minRtt, t))),
            (r.up = e));
        }
      }
      #O(e, t) {
        if ("closed" === this.#o) return;
        const r = "connecting" === this.#o;
        ((this.#o = "closed"), clearTimeout(this.#s), clearInterval(this.#i));
        const n = t || h("session closed", "session");
        for (const e of this.#u.values())
          try {
            e.error(n);
          } catch (e) {}
        for (const e of this.#h.values())
          try {
            e.error(n);
          } catch (e) {}
        (this.#u.clear(), this.#h.clear());
        for (const t of [this.#f, this.#g, this.#p])
          try {
            e ? t.close() : t.error(n);
          } catch (e) {}
        (r && this.#w(n), e ? this.#b(e) : this.#v(n));
        const o = this.#e;
        if (((this.#e = null), o)) {
          ((o.onopen = null), (o.onmessage = null), (o.onclose = null));
          try {
            o.close(1e3);
          } catch (e) {}
        }
      }
      #I() {
        const e = performance.now();
        var t;
        (this.#a && e - this.#a < 4e3) ||
          ((this.#a = e),
          this.#j(
            ((t = { ping: e }), d(6, void 0, r.encode(JSON.stringify(t)))),
          ));
      }
      async #L() {
        for (
          ;
          "relay" === this.#o && this.#e && this.#e.bufferedAmount > 1048576;
        )
          await new Promise((e) => setTimeout(e, 5));
        if ("relay" !== this.#o) throw h("session is closed", "session");
      }
      async #x(e) {
        if ("relay" !== this.#o) throw h("session is closed", "session");
        const t = o(e),
          r = this.#S.srtt,
          n =
            r >= 0 &&
            this.#a &&
            performance.now() - this.#a > Math.max(250, 3 * r);
        t.length > this.#d || n || this.#e.bufferedAmount > 65536
          ? (this.#S.expiredOutgoing += 1)
          : ((this.#S.datagramsSent += 1),
            (this.#S.bytesSent += t.length),
            this.#j(d(1, void 0, t)));
      }
      async createUnidirectionalStream() {
        if ("relay" !== this.#o) throw h("session is closed", "session");
        const e = this.#m;
        return (
          (this.#m += 1),
          this.#j(d(2, e)),
          new WritableStream({
            start: (t) => {
              this.#h.set(e, t);
            },
            write: async (t) => {
              if (!this.#h.has(e)) throw h("stream is closed", "stream");
              const r = o(t);
              for (let t = 0; t < r.length; t += 32768)
                this.#j(d(3, e, r.subarray(t, t + 32768)));
              ((this.#S.bytesSent += r.length), await this.#L());
            },
            close: () => {
              this.#h.delete(e) && this.#j(d(4, e));
            },
            abort: (t) => {
              this.#h.delete(e) && this.#j(d(7, e, null, u(t)));
            },
          })
        );
      }
      async createBidirectionalStream() {
        throw new DOMException(
          "the relay carries unidirectional streams only",
          "NotSupportedError",
        );
      }
      async getStats() {
        const e = this.#S,
          t = e.up || {},
          r = (e, t) => (e >= 0 ? e + Math.max(0, m(t)) : -1);
        return {
          timestamp: performance.now(),
          bytesSent: e.bytesSent,
          bytesSentOverhead: -1,
          bytesAcknowledged: -1,
          packetsSent: m(t.packetsSent),
          bytesReceived: e.bytesReceived,
          packetsReceived: m(t.packetsReceived),
          bytesLost: m(t.bytesLost),
          packetsLost: m(t.packetsLost),
          smoothedRtt: r(e.srtt, t.smoothedRtt),
          rttVariation: r(e.rttVar, t.rttVariation),
          minRtt: r(e.minRtt, t.minRtt),
          estimatedSendRate: -1,
          atSendCapacity: !1,
          datagrams: {
            timestamp: performance.now(),
            expiredOutgoing: e.expiredOutgoing,
            droppedIncoming: e.droppedIncoming,
            lostOutgoing: 0,
            expiredIncoming: 0,
          },
        };
      }
      close(e) {
        if ("closed" === this.#o) return;
        if ("connecting" === this.#o)
          return void this.#O(
            null,
            h("session closed before it was ready", "session"),
          );
        const t = e && Number.isInteger(e.closeCode) ? e.closeCode >>> 0 : 0,
          n = e && e.reason ? String(e.reason) : "";
        let o = r.encode(n);
        (o.length > 1024 && (o = o.subarray(0, 1024)),
          this.#j(d(5, t, o)),
          this.#O({ closeCode: t, reason: n }, null));
      }
    }
    window.WebTransport = class {
      #M = null;
      #P = null;
      #N = "direct";
      #W = !1;
      #B = null;
      #A = null;
      #U = null;
      #D;
      #_;
      #y;
      #w;
      #b;
      #v;
      constructor(t, r) {
        const n = Ce();
        if (!n) {
          if (!e) throw new TypeError("WebTransport is not available");
          const n = void 0 === r ? new e(t) : new e(t, r);
          return (
            n.ready.then(
              () => g("transport direct"),
              (e) =>
                g(
                  "transport failed, direct: " + f(e) + ", no relay configured",
                ),
            ),
            n
          );
        }
        const o = String(t);
        let s = "";
        try {
          s = new URL(o).href;
        } catch (e) {}
        const i = () => (void 0 === r ? new e(t) : new e(t, r)),
          a = !!e && /^https:/i.test(s) && Se();
        let c = null;
        try {
          e
            ? (c = a ? null : i())
            : (this.#B = new DOMException(
                "WebTransport is not available",
                "NotSupportedError",
              ));
        } catch (e) {
          if (!/^https:/i.test(s) || (e && "SyntaxError" === e.name)) throw e;
          this.#B = e;
        }
        ((this.#D = new Promise((e, t) => {
          ((this.#y = e), (this.#w = t));
        })),
          (this.#_ = new Promise((e, t) => {
            ((this.#b = e), (this.#v = t));
          })),
          this.#D.catch(() => {}),
          this.#_.catch(() => {}),
          c ? this.#F(c, () => this.#J(n, o, r)) : this.#J(n, o, r, a && i));
      }
      #F(e, t) {
        ((this.#M = e),
          (this.#P = e),
          e.ready.then(
            () => {
              (t || xe(!1),
                this.#q(
                  "transport direct" +
                    (t ? "" : ", relay failed: " + f(this.#U)),
                ));
            },
            (e) => {
              ((this.#B = e),
                this.#W || !t ? this.#R(this.#U ? f(this.#U) : "") : t());
            },
          ),
          e.closed.then(
            (t) => {
              this.#P === e && "up" === this.#N && this.#b(t);
            },
            (t) => {
              this.#P === e && "up" === this.#N ? this.#v(t) : (this.#A = t);
            },
          ));
      }
      #J(e, t, r, n) {
        this.#N = "relay";
        const o = new p(e, t, r);
        ((this.#P = o),
          o.ready.then(
            () => {
              (this.#M && xe(!0),
                this.#q(
                  "transport via relay, direct " +
                    (n
                      ? "skipped, it failed here earlier"
                      : "failed: " + f(this.#B)),
                ));
            },
            (e) => {
              if (((this.#U = e), !n || this.#W)) return this.#R(f(e));
              try {
                this.#F(n());
              } catch (t) {
                ((this.#B = t), this.#R(f(e)));
              }
            },
          ),
          o.closed.then(
            (e) => {
              this.#P === o && "up" === this.#N && this.#b(e);
            },
            (e) => {
              this.#P === o && "up" === this.#N && this.#v(e);
            },
          ));
      }
      #q(e) {
        "up" !== this.#N &&
          "failed" !== this.#N &&
          ((this.#N = "up"), this.#y(), g(e));
      }
      #R(e) {
        if ("up" === this.#N || "failed" === this.#N) return;
        ((this.#N = "failed"), this.#M && (this.#P = this.#M));
        const t = this.#B || h("session closed", "session");
        (this.#w(t),
          this.#v(this.#A || t),
          this.#W ||
            (this.#U && this.#U.full && c(this.#U.message),
            g("transport failed, direct: " + f(this.#B) + ", relay: " + e)));
      }
      get ready() {
        return this.#D;
      }
      get closed() {
        return this.#_;
      }
      get datagrams() {
        return this.#P.datagrams;
      }
      get incomingUnidirectionalStreams() {
        return this.#P.incomingUnidirectionalStreams;
      }
      get incomingBidirectionalStreams() {
        return this.#P.incomingBidirectionalStreams;
      }
      get reliability() {
        return this.#P.reliability;
      }
      get congestionControl() {
        return this.#P.congestionControl;
      }
      get protocol() {
        return this.#P.protocol;
      }
      get getStats() {
        const e = this.#P;
        return "function" == typeof e.getStats ? () => e.getStats() : void 0;
      }
      get viaRelay() {
        return "up" === this.#N && this.#P !== this.#M;
      }
      createUnidirectionalStream(e) {
        return this.#P.createUnidirectionalStream(e);
      }
      createBidirectionalStream(e) {
        return this.#P.createBidirectionalStream(e);
      }
      close(e) {
        return ((this.#W = !0), this.#P.close(e));
      }
    };
  }
  !(function () {
    const e = document.getElementById("opm-fs"),
      t = () => {
        try {
          navigator.keyboard.lock().catch(() => {});
        } catch (e) {}
        return document.documentElement
          .requestFullscreen({ navigationUI: "hide" })
          .catch(() => {});
      };
    try {
      document.getElementById("canvas").requestFullscreen = t;
    } catch (e) {}
    (e.addEventListener("mousedown", (e) => e.preventDefault()),
      e.addEventListener("click", () => {
        document.fullscreenElement
          ? document.exitFullscreen().catch(() => {})
          : t();
      }),
      document.addEventListener("fullscreenchange", () => {
        const t = !!document.fullscreenElement;
        e.title = t ? "Exit fullscreen (or hold Esc)" : "Fullscreen";
        try {
          t || navigator.keyboard.unlock();
        } catch (e) {}
      }),
      window.addEventListener(
        "keydown",
        (e) => {
          if (!document.fullscreenElement) return;
          const t =
            (e.ctrlKey || e.metaKey) && !e.altKey && /^[acvxzy]$/i.test(e.key);
          (/^F\d+$/.test(e.key) ||
            ((e.ctrlKey || e.metaKey || e.altKey) && !t)) &&
            e.preventDefault();
        },
        !0,
      ));
  })();
  (async function () {
    (y(1, "booting"),
      a("Connecting..."),
      await ("serviceWorker" in navigator
        ? navigator.serviceWorker.ready
            .then(() => {
              if (!navigator.serviceWorker.controller)
                return new Promise((e) => {
                  let t = !1;
                  const r = () => {
                    t || ((t = !0), e());
                  };
                  (navigator.serviceWorker.addEventListener(
                    "controllerchange",
                    r,
                    { once: !0 },
                  ),
                    setTimeout(r, 3e3));
                });
            })
            .then(() => {
              if (!navigator.serviceWorker.controller)
                throw new Error(
                  "The service worker did not take control of this page. Reload to try again.",
                );
              oe();
            })
        : Promise.reject(
            new Error("This browser has no service worker support."),
          )),
      y(2, "service worker ready"),
      await oe(),
      setInterval(oe, 4e3),
      document.addEventListener("visibilitychange", oe),
      y(3, "loading stored session"),
      await (async function () {
        const e = await $("jar");
        if (e)
          try {
            const t = JSON.parse(e);
            Array.isArray(t) && (A = t);
          } catch (e) {}
        if (!A.some((e) => e.name === M)) {
          const e = await $("cookie");
          e && q(String(e));
        }
      })(),
      y(4, "opening transport", "", 6),
      await G(),
      y(7, "transport ready"),
      i("net", "transport ready via " + T.replace(/^wss?:\/\//, "")));
    const e = await (async function () {
      for (let e = 0; e < 12; e++) {
        const e = await new Promise((e) => {
          let t;
          try {
            t = indexedDB.open("O");
          } catch (t) {
            return e(null);
          }
          ((t.onupgradeneeded = () => {
            try {
              t.transaction.abort();
            } catch (e) {}
          }),
            (t.onerror = () => e(null)),
            (t.onsuccess = () => {
              const r = t.result,
                n = (t) => {
                  try {
                    r.close();
                  } catch (e) {}
                  e(t);
                };
              try {
                if (!r.objectStoreNames.contains("auth")) return n(null);
                const e = r
                  .transaction("auth", "readonly")
                  .objectStore("auth")
                  .get("jar");
                ((e.onsuccess = () => {
                  try {
                    const t = JSON.parse(e.result || "{}");
                    for (const e of Object.keys(t)) {
                      const r = t[e];
                      if (r && r.name === M && r.value)
                        return n(String(r.value));
                    }
                  } catch (e) {}
                  n(null);
                }),
                  (e.onerror = () => n(null)));
              } catch (e) {
                n(null);
              }
            }));
        });
        if (e) return e;
        const t = await $("cookie");
        if (t) return String(t);
        await new Promise((e) => setTimeout(e, 700));
      }
      return null;
    })();
    (e
      ? (q(e), i("auth", "session=present (from app)"))
      : i(
          "auth",
          "session=" +
            ((() => {
              const e = U();
              for (const t of e) if (t.name === M) return t.value;
              return null;
            })()
              ? "present (stored)"
              : "none"),
        ),
      y(8, "resolving engine version", "", 9),
      a("Resolving the engine version..."));
    const t = await ne({
      url: "https://clientsettings.roblox.com/v2/client-version/WebClientApp",
      method: "GET",
      headers: [["accept", "application/json"]],
      body: null,
    });
    if (200 !== t.status)
      throw new Error("clientsettings answered " + t.status);
    let r = "";
    try {
      r = String(
        (JSON.parse(new TextDecoder().decode(t.body)) || {})
          .clientVersionUpload || "",
      );
    } catch (e) {}
    if (!/^version-[0-9a-f]{16}$/.test(r))
      throw new Error("unexpected client-version response");
    (i("wasm", "engine version=" + r),
      ((e) => {
        re()
          .then((t) =>
            t
              .keys()
              .then((r) =>
                Promise.all(
                  r
                    .filter((t) => t.url.indexOf("/" + e + "-") < 0)
                    .map((e) => t.delete(e)),
                ),
              ),
          )
          .catch(() => {});
      })(r),
      y(10, "engine version resolved", r));
    const n = "https://setup.rbxcdn.com/webclient/" + r + "-RobloxWebClient/",
      o = location.origin + he;
    try {
      navigator.serviceWorker.controller.postMessage({
        type: "OPM:mirror",
        prefix: he + "/",
        base: n,
      });
    } catch (e) {
      i("net", "mirror failed: " + ((e && e.message) || e));
    }
    var s;
    (i("boot", "engineBase=" + o + " -> " + n),
      y(10, "mirror registered", he),
      (() => {
        const e = Ce();
        if (!e) return;
        let t = null;
        try {
          t = new URL(e);
        } catch (e) {
          return;
        }
        ((t.protocol = "https:"), (t.pathname = "/"), (t.search = ""));
        const r = () => {
          try {
            fetch(t.href, {
              mode: "no-cors",
              cache: "no-store",
              credentials: "omit",
              keepalive: !1,
            }).catch(() => {});
          } catch (e) {}
        };
        (r(), setTimeout(r, 4e3));
      })(),
      a("Starting the game..."),
      (window.__wasmLoaderContext = {
        engineBase: o,
        channel: null,
        server: "prod",
      }),
      (window.__opmEngineReady = {
        placeId: O,
        serverId: j,
        wisp: T,
        isolated: !0,
        version: r,
        engineBase: n,
      }),
      y(11, "loading WasmPlayer.js", "", 12),
      (() => {
        try {
          const e = navigator.serviceWorker.controller;
          if (!e) return;
          for (const [t, r] of [
            [de, fe],
            [
              ue,
              [
                "(() => {",
                "  'use strict';",
                "  const relay = String(new URL(self.location.href).searchParams.get('relay') || '');",
                "  if (!relay) return;",
                "  const window = self;",
                "  const RELAY_MS = " + pe + ";",
                "  const WHY_MS = " + ye + ";",
                "  const CONNECT_TRIES = " + we + ";",
                "  const CONNECT_BACKOFF = " + be + ";",
                "  const relayEndpoint = () => relay;",
                "  const net = typeof BroadcastChannel === 'function' ? new BroadcastChannel(" +
                  JSON.stringify(me) +
                  ") : null;",
                "  let first = new URL(self.location.href).searchParams.get('first') === '1';",
                "  const relayFirst = () => first;",
                "  const setRelayFirst = (on) => { first = on; try { if (net) net.postMessage({ first: on }); } catch (e) {} };",
                "  if (net) net.onmessage = (ev) => { if (ev.data && typeof ev.data.first === 'boolean') first = ev.data.first; };",
                "  const log = (tag, line) => {",
                "    try { console.log('[opmBLOX] [' + tag + '] ' + line); } catch (e) {}",
                "    try { if (net) net.postMessage({ tag, line }); } catch (e) {}",
                "  };",
                "  const fail = (m) => {",
                "    try { console.log('[opmBLOX] [fail] ' + m); } catch (e) {}",
                "    try { if (net) net.postMessage({ fail: m }); } catch (e) {}",
                "  };",
                Function.prototype.toString.call(Ee),
                "  installTransport();",
                "})();",
              ].join("\n"),
            ],
          ])
            e.postMessage({
              type: "OPM:route",
              key: t,
              body: r,
              contentType: "text/javascript; charset=utf-8",
              status: 200,
            });
        } catch (e) {}
      })(),
      Ee(),
      (() => {
        try {
          ((ge = new BroadcastChannel(me)),
            (ge.onmessage = (e) => {
              const t = e.data;
              t && "boolean" == typeof t.first
                ? xe(t.first)
                : t && "string" == typeof t.fail
                  ? c(t.fail)
                  : t &&
                    "string" == typeof t.line &&
                    i(String(t.tag || "net"), "worker " + t.line);
            }));
        } catch (e) {}
      })(),
      (() => {
        try {
          if (window.__opmWorkerBridge) return;
          window.__opmWorkerBridge = !0;
          const e = window.Worker,
            t = (e) => {
              if ("blob:" === e.slice(0, 5)) return e;
              const t = new URL(e, location.href);
              return t.origin === location.origin &&
                0 === t.pathname.indexOf(he + "/")
                ? t.href
                : "";
            },
            r = function (r, n) {
              try {
                const o = t(String(r));
                if (o && (!n || "module" !== n.type))
                  return new e(
                    de +
                      "?src=" +
                      encodeURIComponent(o) +
                      "&relay=" +
                      encodeURIComponent(Ce()) +
                      "&first=" +
                      (Se() ? 1 : 0),
                    n,
                  );
              } catch (e) {}
              return new e(r, n);
            };
          ((r.prototype = e.prototype),
            (r.toString = function () {
              return "function Worker() { [native code] }";
            }),
            (window.Worker = r));
        } catch (e) {}
      })(),
      await (async () => {
        for (let e = 0; e < 3; e++) {
          try {
            return (await fetch("/__sw_alive", { cache: "no-store" }), !0);
          } catch (e) {}
          await new Promise((e) => setTimeout(e, 120));
        }
        return !1;
      })(),
      setInterval(() => {
        fetch("/__sw_alive", { cache: "no-store" }).catch(() => {});
      }, 15e3),
      (function () {
        try {
          const e = console.log.bind(console),
            t = (e) =>
              function () {
                try {
                  const e = Array.prototype.map
                    .call(arguments, (e) => {
                      if ("string" == typeof e) return e;
                      try {
                        return String(e);
                      } catch (e) {
                        return "";
                      }
                    })
                    .join(" ");
                  0 !== e.indexOf("[opmBLOX]") && e.length > 8 && le(e);
                } catch (e) {}
                return e.apply(console, arguments);
              };
          ((console.log = t(e)),
            (console.info = t(console.info.bind(console))),
            (console.warn = t(console.warn.bind(console))));
        } catch (e) {}
      })(),
      (function () {
        try {
          const e = document.getElementById("loading-experience-title");
          let t = "";
          new MutationObserver(() => {
            const r = e.textContent.trim();
            r &&
              r !== t &&
              !/^(opmBlox|Roblox|Joining experience)$/i.test(r) &&
              ((t = r), i("join", "experience: " + r));
          }).observe(e, { childList: !0, characterData: !0, subtree: !0 });
        } catch (e) {}
      })(),
      (function () {
        let e = null,
          t = !1;
        try {
          Object.defineProperty(window, "__onDefaultLoadingScreenRemoved", {
            configurable: !0,
            set: (t) => {
              e = t;
            },
            get: () =>
              function () {
                return (
                  t || i("join", "in game after " + l(performance.now())),
                  (t = !0),
                  v(),
                  e && e.apply(this, arguments)
                );
              },
          });
        } catch (e) {}
      })(),
      (function () {
        const e = document.getElementById("canvas"),
          t = document.createElement("canvas");
        t.width = t.height = 32;
        const r = t.getContext("2d", { willReadFrequently: !0 });
        let n = 0,
          o = !1,
          s = 0;
        const a = () => {
          if (((o = !1), b)) return;
          let t = 0,
            s = 0,
            a = 0;
          try {
            (r.clearRect(0, 0, 32, 32), r.drawImage(e, 0, 0, 32, 32));
            const n = r.getImageData(0, 0, 32, 32).data;
            for (let e = 0; e < n.length; e += 4) {
              const r = Math.max(n[e], n[e + 1], n[e + 2]),
                o = e >> 2;
              (r > t && (t = r),
                !(31 & ~o) && r > s && (s = r),
                o >= 992 && r > a && (a = r));
            }
          } catch (e) {
            return;
          }
          t < 12 ||
            (n ||
              ((n = performance.now()),
              i("gfx", "first frame drawn after " + l(n)),
              setTimeout(v, 2500)),
            s > 4 && a > 4 && v());
        };
        try {
          const e = GPUQueue.prototype.submit;
          GPUQueue.prototype.submit = function () {
            const t = e.apply(this, arguments);
            return (
              b
                ? (GPUQueue.prototype.submit = e)
                : !o &&
                  performance.now() - s > 120 &&
                  ((o = !0), (s = performance.now()), queueMicrotask(a)),
              t
            );
          };
        } catch (e) {}
        const c = setInterval(() => {
          if (!b && performance.now() < 18e4) return a();
          (clearInterval(c),
            b || i("gfx", "no frame after 180s, leaving the panel up"));
        }, 500);
      })(),
      await ((s = o + "/WasmPlayer.js"),
      new Promise((e, t) => {
        const r = document.createElement("script");
        ((r.src = s),
          (r.onload = e),
          (r.onerror = () => t(new Error("failed to load " + s))),
          document.body.appendChild(r));
      })),
      (function () {
        const e = window.__onEngineLoadingStatus;
        if ("function" != typeof e) return;
        let t = "",
          r = 0;
        window.__onEngineLoadingStatus = (n) => {
          try {
            const e = "failure" === n.kind,
              o = String(n.message || "").trim(),
              s = o + (e && n.errorCode ? " (code " + n.errorCode + ")" : "");
            if (s && s !== t) {
              const n = window.__opmLog;
              (i(
                e ? "fail" : "join",
                s,
                e && t === o && n[n.length - 1] === "[fail] " + o,
              ),
                (t = s),
                e || y(Math.min(98, 96 + r++), "joining"));
            }
          } catch (e) {}
          return e(n);
        };
      })(),
      i("wasm", "WasmPlayer loaded, engine booting"),
      y(12, "WasmPlayer loaded", "starting the client", 13),
      C(),
      setInterval(C, 3e3));
  })().catch((e) => {
    const t = (e && e.message) || String(e);
    (i("fail", t),
      /session|auth|401|403/i.test(t)
        ? c(
            "Roblox needs a signed-in session. Sign in from the app, then press Play again.",
          )
        : c("Could not start: " + t));
  });
})();
