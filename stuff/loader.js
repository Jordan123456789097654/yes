(() => {
  const e = () => {
    "New Tab" !== document.title && (document.title = "New Tab");
  };
  (e(),
    new MutationObserver(e).observe(document, {
      childList: !0,
      subtree: !0,
      characterData: !0,
    }),
    document.addEventListener("DOMContentLoaded", e));
})();
const e = ["localhost", "127.0.0.1", "ngrok-free"];
window.devMode =
  e.includes(location.hostname) ||
  e.includes(location.hostname.split(".").at(-2) || location.hostname);
const t = [
  ,
  "cdn.vipersfutbol.com",
  "cdn.pcesc.org",
  "cdn.kcchallengevbc.com",
  "cdn.goaplytexas.org",
  "cdn.clearfieldswimming.com",
  "cdn.richardacademy.cfd",
  "cdn.gatotravel.com",
  "wss://athollcottage.com/connection/",
  "wss://kidsprepglade.org/vv/",
  "wss://shop.kristenblackburnvolleyballcamps.com/wi/",
  "wss://mathematics.aplusmartialarts-templehills.com/wind/",
  "wss://mathematics.southpadreislandkiteboarding.com/wind/",
];
((window.controller = null),
  (window.transport = null),
  (window.shadowRoot = null));
const o = (e) => new Promise((t) => setTimeout(t, e)),
  r = (e, t) => {
    try {
      if (void 0 === t) return localStorage[e];
      localStorage[e] = t;
    } catch {}
  },
  n = (e) => e.includes("://"),
  a = (e) => (n(e) ? e : `wss://${e}/`);
function testWlspDomain(e) {
  return new Promise((t) => {
    let o;
    try {
      o = new WebSocket(a(e));
    } catch {
      return t(null);
    }
    o.binaryType = "arraybuffer";
    const r = (Math.floor(4294967294 * Math.random()) + 1) >>> 0;
    let n = !1,
      i = 0;
    const c = (e) => {
        (clearTimeout(l), (o.onmessage = o.onerror = o.onclose = null));
        try {
          o.close();
        } catch {}
        t(e);
      },
      l = setTimeout(() => c(null), 3e3);
    ((o.onerror = o.onclose = () => c(null)),
      (o.onmessage = ({ data: e }) => {
        if (!(e instanceof ArrayBuffer) || e.byteLength < 5) return c(null);
        const t = new DataView(e),
          a = t.getUint8(0),
          l = t.getUint32(1, !0);
        if (n) return l === r && c(Math.round(performance.now() - i));
        if (0 === l)
          if (5 === a) o.send(new Uint8Array([5, 0, 0, 0, 0, 2, 1]));
          else if (3 === a) {
            const e = new Uint8Array([
              1,
              0,
              0,
              0,
              0,
              1,
              69,
              0,
              ...new TextEncoder().encode("127.0.0.1"),
            ]);
            (new DataView(e.buffer).setUint32(1, r, !0),
              (n = !0),
              (i = performance.now()),
              o.send(e));
          }
      }));
  });
}
async function getWlsp() {
  const e = r("WID") ? +r("WID") : NaN,
    o = new Set(Number.isInteger(e) && t[e] && !n(t[e]) ? [e] : []);
  t.forEach((e, t) => o.add(t));
  let i = 0;
  for (const e of o) {
    v(`finding unblocked Opium server (${++i}/${o.size})`);
    const c = await testWlspDomain(t[e]);
    if (null !== c)
      return (
        n(t[e]) || r("WID", e),
        (window.WlspPing = c),
        (window.WlspIsBackup = n(t[e])),
        a(t[e])
      );
  }
  return ((window.WlspIsBackup = n(t.at(-1))), a(t.at(-1)));
}
const i = () =>
  window.assetsBase ||
  "https://cdn.jsdelivr.net/gh/lightspeedsystems-inc/storage@main/";
((window.getAsset = (e) =>
  devMode
    ? `${location.origin}/stuff/${e}`
    : i() + e + (e.includes("?") ? "&" : "?") + "raw"),
  (window.loadScript = (e, t, o, r, n) =>
    new Promise((a, i) => {
      const c = document.createElement("script");
      ((c.src = e),
        r && (c.id = r),
        (c.onload = () => {
          (t ? t() : c.remove(), a());
        }),
        (c.onerror = () => {
          (o ? o() : c.remove(),
            i(new Error("failed to load " + e, ". try CTRL + SHIFT + R")));
        }),
        (n || document.head || document.documentElement).appendChild(c));
    })));
const c = (() => {
    try {
      return navigator.serviceWorker;
    } catch {}
  })(),
  l = (
    e = (() => {
      const e = window.swPath || "sw.js";
      return e + (e.includes("?") ? "&" : "?") + "raw";
    })(),
  ) => c.register(e, { updateViaCache: "none" });
async function saveAssetsBase() {
  try {
    const e = indexedDB.open("O");
    e.onupgradeneeded = () => {
      const t = {
        cache: "",
        chats: "id",
        bookmarks: "id",
        mvies: "id",
        routes: "",
        auth: "",
        blox: "",
        relay: "",
      };
      for (const o in t)
        e.result.createObjectStore(o, t[o] ? { keyPath: t[o] } : void 0);
    };
    const t = await new Promise((t, o) => {
        ((e.onsuccess = () => t(e.result)), (e.onerror = o));
      }),
      o = t.transaction("cache", "readwrite");
    (o.objectStore("cache").put(i(), "assetsBase"),
      await new Promise((e) => {
        o.oncomplete = o.onerror = o.onabort = e;
      }),
      t.close());
  } catch {}
}
async function swStart() {
  const e = await Promise.race([l(), o(1e4)]);
  if (!e) throw new Error("service worker registration timed out");
  if (!c.controller) {
    const t = new Promise((e) =>
        c.addEventListener("controllerchange", e, { once: !0 }),
      ),
      r = e.installing || e.waiting,
      n = new Promise((e) => {
        ("redundant" === r?.state && e(),
          r?.addEventListener(
            "statechange",
            () => "redundant" === r.state && e(),
          ));
      });
    (e.active?.postMessage({ type: "OPM:claim" }),
      await Promise.race([t, n, o(r ? 1e4 : 5e3)]));
  }
  if (!c.controller) {
    const t = !(!e.installing && !e.waiting);
    if (!t && swSoftReload()) return !1;
    throw Object.assign(
      new Error(
        t
          ? "service worker is still installing (slow network)"
          : "page never came under service worker control",
      ),
      { noReset: t },
    );
  }
  if (!(await swAlive(e))) throw new Error("service worker is not responding");
  try {
    delete sessionStorage.swSoft;
  } catch {}
  return !0;
}
function swSoftReload() {
  try {
    if (sessionStorage.swSoft) return !1;
    sessionStorage.swSoft = 1;
  } catch {
    return !1;
  }
  return (location.reload(), !0);
}
async function swReset() {
  try {
    if (sessionStorage.swReloaded) return !1;
    sessionStorage.swReloaded = 1;
  } catch {
    return !1;
  }
  return (
    await Promise.race([
      c
        .getRegistrations()
        .then((e) => Promise.all(e.map((e) => e.unregister())))
        .catch(() => {}),
      o(2e3),
    ]),
    location.reload(),
    !0
  );
}
async function swAlive(e) {
  for (let t = 0; t < 20; t++) {
    const t = new AbortController(),
      r = setTimeout(() => t.abort(), 2e3);
    try {
      const o = await fetch(new URL("__sw_alive", e.scope), {
        cache: "no-store",
        signal: t.signal,
      });
      if ("true" === (await o.text())) return !0;
    } catch {
    } finally {
      clearTimeout(r);
    }
    await o(100);
  }
  return !1;
}
let s = () => "",
  d = (e) => e,
  u = "";
const p = (e) =>
    !(1 === e.nodeType ? e : e.parentElement)?.closest(
      "script,style,template,textarea,title,noscript,svg,math,.katex,option",
    ),
  f = (e) => {
    for (const t of e.querySelectorAll("[placeholder]"))
      t.setAttribute("placeholder", s(t.getAttribute("placeholder")));
    for (
      const t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      t.nextNode();
    )
      p(t.currentNode) && (t.currentNode.data = s(t.currentNode.data));
  },
  w = (e) => {
    const t = document.createElement("template");
    return ((t.innerHTML = e), f(t.content), t.innerHTML);
  },
  m = (e) => {
    let t = 0;
    for (let o = 0; o < e.length; o += 4)
      t += ((e[o] << 24) | (e[o + 1] << 16) | (e[o + 2] << 8) | e[o + 3]) >>> 0;
    return t >>> 0;
  },
  h = async () => {
    try {
      if ("0" === r("OB")) throw 0;
      const e = await fetch(getAsset("ob.bin"), {
        cache: "no-store",
        signal: AbortSignal.timeout?.(1e4),
      });
      if (!e.ok) throw "ob.bin " + e.status;
      const t = new Uint8Array(
          await new Response(
            e.body.pipeThrough(new DecompressionStream("deflate-raw")),
          ).arrayBuffer(),
        ),
        o = t.indexOf(10),
        {
          chars: n,
          codes: a,
          faces: i,
        } = JSON.parse(new TextDecoder().decode(t.subarray(0, o))),
        c = new Set(),
        l = {},
        f = {},
        h = () => {
          const e =
            57344 + (crypto.getRandomValues(new Uint16Array(1))[0] % 6400);
          return c.has(e) ? h() : (c.add(e), String.fromCharCode(e));
        };
      for (const e of n) {
        l[e] = Array.from({ length: a }, h);
        for (const t of l[e]) f[t] = e;
      }
      const g = (e, r) => {
          const a = o + 1 + e.offset,
            i = t.slice(a, a + e.size),
            c = new DataView(i.buffer),
            s = ((e) => {
              const t = e.length + 1,
                o = 2 ** Math.floor(Math.log2(t)),
                r = new Uint8Array(28 + 8 * t),
                n = new DataView(r.buffer);
              return (
                [
                  0,
                  1,
                  3,
                  1,
                  0,
                  12,
                  4,
                  r.length - 12,
                  0,
                  2 * t,
                  2 * o,
                  Math.log2(o),
                  2 * t - 2 * o,
                ].forEach((e, t) => n.setUint16(2 * t, e)),
                [...e, [65535, 0]].forEach(([e, o], r) => {
                  (n.setUint16(26 + 2 * r, e),
                    n.setUint16(28 + 2 * t + 2 * r, e),
                    n.setUint16(28 + 4 * t + 2 * r, o - e));
                }),
                r
              );
            })(
              [...n]
                .flatMap((e, t) => l[e].map((e) => [e.charCodeAt(), r[t]]))
                .sort((e, t) => e[0] - t[0]),
            );
          return (
            i.set(s, e.cmapAt),
            c.setUint32(e.cmapSumAt, m(s)),
            c.setUint32(e.headAdjAt, (2981146554 - m(i)) >>> 0),
            i
          );
        },
        y = async (e, t, o, r = "U+E000-F8FF") =>
          document.fonts.add(
            await new FontFace(e, o, {
              weight: "" + t.weight,
              style: t.style,
              unicodeRange: r,
            }).load(),
          );
      (await Promise.all(
        i.flatMap((e) => [
          y(e.family, e, g(e, e.gids)),
          e.caps && y(e.caps, e, g(e, e.capsGids)),
          e.local &&
            y(
              e.local,
              e,
              `local("${e.local}")`,
              "U+0-DFFF,U+F900-10FFFF",
            ).catch(() => {}),
        ]),
      ),
        (s = (e) =>
          e.replace(/[\p{L}\p{N}]/gu, (e) =>
            l[e] ? l[e][(Math.random() * a) | 0] : e,
          )),
        (d = (e) => e.replace(/[\u{E000}-\u{F8FF}]/gu, (e) => f[e] || e)));
      const v = (e) => e.ownerDocument === document && p(e),
        b = (e) =>
          "string" == typeof e || "number" == typeof e ? s("" + e) : e,
        k = (e, t, o, r = v) => {
          const n = Object.getOwnPropertyDescriptor(e, t),
            a = n.set ? "set" : "value",
            i = n[a];
          ((n[a] = function (...e) {
            return i.apply(this, r(this) ? e.map(o) : e);
          }),
            Object.defineProperty(e, t, n));
        };
      (k(Node.prototype, "textContent", b),
        k(Node.prototype, "nodeValue", b),
        k(CharacterData.prototype, "data", b),
        k(HTMLElement.prototype, "innerText", b),
        k(Element.prototype, "innerHTML", w));
      for (const e of [HTMLInputElement, HTMLTextAreaElement])
        k(e.prototype, "placeholder", b, (e) => e.ownerDocument === document);
      for (const e of [
        "append",
        "prepend",
        "replaceChildren",
        "before",
        "after",
        "replaceWith",
      ])
        k(Element.prototype, e, b);
      (k(Element.prototype, "insertAdjacentText", (e, t) => (t ? b(e) : e)),
        k(Element.prototype, "insertAdjacentHTML", (e, t) => (t ? w(e) : e)),
        k(Document.prototype, "createTextNode", b, (e) => e === document),
        document.addEventListener("copy", (e) => {
          const t = "" + (shadowRoot?.getSelection?.() || getSelection()),
            o = d(t);
          o !== t &&
            (e.clipboardData.setData("text/plain", o), e.preventDefault());
        }),
        (u = ":where(button,input,select,textarea){font-family:inherit}"));
    } catch (e) {
      ((s = (e) => e), e && console.warn("font obfuscation is off:", e));
    }
  },
  g = { blank: "About:Blank Cloak", blob: "Blob Cloak" };
function cloakMode() {
  let e = {};
  try {
    e = JSON.parse(localStorage.SETTINGS || "{}").Privacy || {};
  } catch (e) {}
  return e[g.blob] ? "blob" : e[g.blank] ? "blank" : null;
}
function cloakScript(e) {
  return `(function () {\n    var originalUrl = ${JSON.stringify(e)};\n    window.addEventListener('storage', function (e) {\n        if (e.key !== 'SETTINGS') return;\n        var s; try { s = JSON.parse(localStorage.getItem('SETTINGS') || '{}'); } catch (err) { s = {}; }\n        var p = s.Privacy || {};\n        if (p['${g.blank}'] || p['${g.blob}']) return;\n        try { document.getElementById('cloakFrame').contentWindow.allowUnload = true; } catch (err) {}\n        window.location.href = originalUrl;\n    });\n})();`.replace(
    /</g,
    "\\u003c",
  );
}
const y =
  "html,body{margin:0;padding:0;height:100vh;overflow:hidden}iframe{border:0;display:block}";
function cloakWrite(e, t) {
  const o = e.document,
    r = (e, t, r) => e.appendChild(Object.assign(o.createElement(t), r));
  ((o.title = "New Tab"),
    r(o.head, "meta", {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0",
    }),
    r(o.head, "style", { textContent: y }),
    r(o.body, "iframe", {
      id: "cloakFrame",
      width: "100%",
      height: "100%",
      src: t,
    }),
    r(o.head, "script", { textContent: cloakScript(t) }));
}
function cloakBlobUrl(e) {
  const t =
    '<!DOCTYPE html><html><head><meta charset="utf-8"><title>New Tab</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>' +
    y +
    "</style><script>" +
    cloakScript(e) +
    "<\/script></head><body><script>(function () {var f = document.createElement('iframe'); f.id = 'cloakFrame'; f.width = '100%'; f.height = '100%';f.src = " +
    JSON.stringify(e).replace(/</g, "\\u003c") +
    "; document.body.appendChild(f);})();<\/script></body></html>";
  return URL.createObjectURL(new Blob([t], { type: "text/html" }));
}
function cloakWindow(e, t) {
  if ("blob" === t) return window.open(cloakBlobUrl(e), "_blank");
  const o = window.open("about:blank", "_blank");
  return (o && cloakWrite(o, e), o);
}
function cloakLoaded(e, t = 3e3) {
  return new Promise((o) => {
    const r = Date.now();
    !(function n() {
      let a = !1;
      try {
        a =
          "blob:" === e.location.protocol &&
          "loading" !== e.document.readyState;
      } catch (e) {}
      if (a || e.closed || Date.now() - r > t) return o();
      setTimeout(n, 50);
    })();
  });
}
function openCloak(e = location.href, t = cloakMode() || "blank") {
  let o = null;
  try {
    if (((o = cloakWindow(e, t)), !o)) return !1;
    window.onbeforeunload = null;
    const r = () => location.replace("https://clever.com/");
    return ("blob" === t ? cloakLoaded(o).then(r) : r(), !0);
  } catch (e) {
    try {
      o?.close();
    } catch (e) {}
    return !1;
  }
}
function runCloakGate() {
  const e = location.href,
    t = document.createElement("div");
  ((t.textContent = "click to open"),
    (t.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#000;color:#fff;font:20px/1.4 Inter,system-ui,sans-serif;cursor:pointer"));
  const o = document.createElement("button");
  return (
    (o.textContent = "Turn off cloak and load normally"),
    (o.style.cssText =
      "font:13px/1 Inter,system-ui,sans-serif;color:#9a9a9a;background:none;border:1px solid #333;border-radius:8px;padding:9px 14px;cursor:pointer"),
    (o.onpointerenter = () => {
      ((o.style.color = "#fff"), (o.style.borderColor = "#555"));
    }),
    (o.onpointerleave = () => {
      ((o.style.color = "#9a9a9a"), (o.style.borderColor = "#333"));
    }),
    t.appendChild(o),
    document.documentElement.appendChild(t),
    new Promise((r) => {
      const n = (a) => (
        document.removeEventListener("click", n),
        o.contains(a.target)
          ? (cloakOff(), t.remove(), r(!1))
          : openCloak(e)
            ? r(!0)
            : (t.remove(), void r(!1))
      );
      document.addEventListener("click", n);
    })
  );
}
function cloakOff() {
  try {
    const e = JSON.parse(localStorage.SETTINGS || "{}");
    ((e.Privacy = { ...e.Privacy, [g.blank]: !1, [g.blob]: !1 }),
      (localStorage.SETTINGS = JSON.stringify(e)));
  } catch (e) {}
}
((window.__openCloak = (e) =>
  openCloak(location.href, e) || (location.replace(location.href), !1)),
  (window.__cloakOpen = (e) => {
    let t = null;
    try {
      return e
        ? ((t = cloakWindow(e, cloakMode() || "blank")), t || null)
        : null;
    } catch (e) {
      try {
        t?.close();
      } catch (e) {}
      return null;
    }
  }));
let v = () => {};
(async () => {
  if (
    (document.body ||
      (await new Promise((e) =>
        document.addEventListener("DOMContentLoaded", e, { once: !0 }),
      )),
    location.pathname.includes("/npm"))
  )
    return (
      alert(
        "you are on a legacy link! don't worry, we will redirect you to a more updated link\njoin our DlSCORD for more (shorter) unblocked links!",
      ),
      (window.onbeforeunload = null),
      void (window.location.href =
        "https://cdn.jsdelivr.net/gh/opiumbest/svg@main/icon.svg")
    );
  if (location.pathname.startsWith("/gh/")) {
    const e = location.pathname.match(
      /^\/gh\/([^\/]+)\/([^\/@]+)(?:@([^\/]+))?(\/.*)?$/,
    );
    if (e) {
      const [, t, o, r, n = ""] = e;
      if (!r || "latest" === r)
        return (
          alert(
            "you are on a legacy link! don't worry, we will redirect you to a more updated link\njoin our DlSCORD for more (shorter) unblocked links!",
          ),
          (window.onbeforeunload = null),
          void window.location.replace(
            `https://cdn.jsdelivr.net/gh/${t}/${o}@main${n}`,
          )
        );
    }
  }
  if (window.self === window.top && cloakMode() && (await runCloakGate()))
    return;
  const e = h();
  (await new Promise((e) => setTimeout(e, 1e3)),
    document.body.replaceChildren());
  for (const e of [...document.head.childNodes]) e.remove();
  const t = document.createElement("div");
  ((t.style.cssText = "position:fixed;inset:0;z-index:99999"),
    document.body.appendChild(t));
  const r = t.attachShadow({ mode: "closed" }),
    n = document.createElement("div");
  ((n.style.cssText =
    "position:fixed;top:0;left:0;width:100%;height:100%;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;z-index:999999;font-size:20px;font-family:Inter,sans-serif"),
    r.appendChild(n));
  let a = "start";
  ((v = (e) => n.isConnected && (n.innerText = s((a = e)))),
    v(a),
    e.then(() => v(a)));
  const i =
    new URLSearchParams(location.search).has("sf") ||
    /[?&]sf(?:[=&]|$)/.test(location.href);
  if (window.top !== window.self && i) {
    v("singlefile, waiting for top frame");
    const e = Math.random().toString(36).slice(2);
    await new Promise((t) => {
      (addEventListener("message", function o(r) {
        r.data === e && (removeEventListener("message", o), t());
      }),
        window.top.postMessage(e, "*"));
    });
  }
  const d = Promise.race([saveAssetsBase(), o(4e3)]);
  v("loading jet");
  const p = ["jet.core.js", "jet.api.js", "jet.utils.js"].map((e) =>
    getAsset("sj/" + e),
  );
  for (const e of p.slice(1))
    document.head.appendChild(
      Object.assign(document.createElement("link"), {
        rel: "preload",
        as: "script",
        href: e,
      }),
    );
  for (const e of p) await loadScript(e);
  if (!c)
    return v("service workers are disabled or unsupported in this browser");
  v(
    "registering service worker (if you are stuck here for over 30 seconds, reload)",
  );
  const w = setTimeout(
    () =>
      v(
        "registering service worker (slow network or device, still working...)",
      ),
    5e3,
  );
  try {
    if ((await d, !(await swStart()))) return;
  } catch (e) {
    if (!e.noReset && (await swReset())) return;
    return v(
      "service worker failed: " + (e?.message || e) + " (reload to try again)",
    );
  } finally {
    clearTimeout(w);
  }
  let m = null;
  const g = () =>
    (m ||= (async () => {
      try {
        const e = await c.getRegistration();
        if (e) {
          if (!(await swAlive(e)) && (await swReset())) return;
        } else await l();
      } catch {}
      !controller ||
        !c.controller ||
        (c.controller === controller.serviceWorkerController && C().size) ||
        ((controller.serviceWorkerController = c.controller),
        controller.setupMessagePort());
    })().finally(() => (m = null)));
  let y;
  (setInterval(g, 1e4),
    addEventListener("focus", g),
    v("finding unblocked Opium server"),
    window.wlspServer ||
      (window.wlspServer = devMode
        ? (location.protocol.includes("s") ? "wss://" : "ws://") +
          location.host +
          "/"
        : await getWlsp()),
    v("initializing transport"),
    (transport = new (await import(getAsset("curl/index.mjs"))).default({
      wisp: window.wlspServer,
      legitHeaders: !0,
    })),
    await transport.init(),
    v("initializing SJ"),
    (controller = new $jetController.Controller({
      serviceworker: c.controller,
      transport: transport,
      jetConfig: { maskedfiles: ["jet.inject.js", "jet.wasm.js"] },
      config: {
        jetPath: getAsset("sj/jet.core.js"),
        wasmPath: getAsset("sj/jet.wasm"),
        injectPath: getAsset("sj/jet.inject.js"),
        virtualWasmPath: "jet.wasm.js",
        codec: {
          encode: (e) => {
            if (!e) return e;
            let t =
              globalThis.__jck ??
              Object.defineProperty(globalThis, "__jck", {
                value: [
                  location.origin.replace(/^\w+:\/\/|:\d+$/g, ""),
                  navigator.hardwareConcurrency,
                  navigator.deviceMemory,
                  navigator.platform,
                  navigator.userAgent.replace(/[\d.]+/g, ""),
                ]
                  .join()
                  .split("")
                  .reduce(
                    (e, t) => Math.imul(e ^ t.charCodeAt(), 16777619),
                    2166136261,
                  ),
              }).__jck;
            const o = e.startsWith("https://") && e.length > 8,
              r = new TextEncoder().encode(o ? e.slice(8) : e);
            for (let e, o = 0; o < r.length; o++, e >>>= 8)
              (3 & o ||
                ((t ^= t << 13), (t ^= t >>> 17), (t ^= t << 5), (e = t)),
                (r[o] ^= e));
            let n = "";
            for (let e = 0; e < r.length; e += 8192)
              n += String.fromCharCode.apply(null, r.subarray(e, e + 8192));
            return (
              (o ? "" : "Z0") +
              btoa(n)
                .slice(0, ((4 * r.length + 2) / 3) | 0)
                .replace(/Z/g, "Zz")
                .replace(/\+/g, "Zp")
                .replace(/\//g, "Zs")
            );
          },
          decode: (e) => {
            if (!e) return e;
            let t =
              globalThis.__jck ??
              Object.defineProperty(globalThis, "__jck", {
                value: [
                  location.origin.replace(/^\w+:\/\/|:\d+$/g, ""),
                  navigator.hardwareConcurrency,
                  navigator.deviceMemory,
                  navigator.platform,
                  navigator.userAgent.replace(/[\d.]+/g, ""),
                ]
                  .join()
                  .split("")
                  .reduce(
                    (e, t) => Math.imul(e ^ t.charCodeAt(), 16777619),
                    2166136261,
                  ),
              }).__jck;
            const o = e.startsWith("Z0"),
              r = e.slice(2 * o),
              n = r.replace(/Zp/g, "+").replace(/Zs/g, "/").replace(/Zz/g, "Z"),
              a =
                /^(?:[^\WZ_]|Z[zps])*$/.test(r) && n.length % 4 != 1
                  ? atob(n)
                  : "",
              i = new Uint8Array(a.length);
            for (let e, o = 0; o < i.length; o++, e >>>= 8)
              (3 & o ||
                ((t ^= t << 13), (t ^= t >>> 17), (t ^= t << 5), (e = t)),
                (i[o] = a.charCodeAt(o) ^ e));
            try {
              const e = new TextDecoder("utf-8", {
                ignoreBOM: !0,
                fatal: !0,
              }).decode(i);
              if (
                a &&
                btoa(a).slice(0, n.length) == n &&
                !/[\0-\x1f\x7f]/.test(e)
              )
                return (o ? "" : "https://") + e;
            } catch {}
            return e;
          },
        },
        prefix: new URL("./~/", location.href).pathname,
      },
    })));
  const b = new Promise((e) => (y = e)),
    k = controller.readyResolve;
  controller.readyResolve = (...e) => (y(!0), k.apply(controller, e));
  const S = new WeakMap(),
    C = () =>
      S.get(controller.port) ||
      S.set(controller.port, new Set()).get(controller.port),
    { recieve: x, sendRaw: E } = controller.rpc;
  ((controller.rpc.recieve = function (e) {
    return (
      "request" === e?.[this.id]?.$type && C().add(e[this.id].$token),
      x.call(this, e)
    );
  }),
    (controller.rpc.sendRaw = function (e, t) {
      return (
        "response" === e?.[this.id]?.$type && C().delete(e[this.id].$token),
        E.call(this, e, t)
      );
    }),
    addEventListener("pagehide", () => {
      for (const e of C())
        controller.rpc.sendRaw(
          {
            [controller.rpc.id]: {
              $type: "response",
              $token: e,
              $error: "page closed",
            },
          },
          [],
        );
    }),
    c.addEventListener("controllerchange", () => {
      c.controller &&
        ((controller.serviceWorkerController = c.controller),
        controller.setupMessagePort());
    }));
  let T = 0;
  c.addEventListener("message", (e) => {
    const t = e.data?.$controller$swrevive;
    !t ||
      void 0 === t.id ||
      t.id === controller.id ||
      Date.now() - T < 2e3 ||
      ((T = Date.now()),
      (controller.serviceWorkerController =
        c.controller || controller.serviceWorkerController),
      controller.setupMessagePort());
  });
  for (let e = 0; !(await Promise.race([b, o(4e3)])); e++) {
    if (5 === e) {
      if (await swReset()) return;
      throw new Error("the service worker never answered the jet handshake");
    }
    (v("initializing SJ (retrying)"),
      (controller.serviceWorkerController =
        c.controller || controller.serviceWorkerController),
      controller.setupMessagePort());
  }
  (await controller.wait(),
    (controller.guardServiceWorkerRevive = !1),
    v("loading UI"));
  const j = new AbortController(),
    P = setTimeout(() => j.abort(new Error("main.html timed out")), 3e4),
    A = await fetch(getAsset("main.html"), {
      cache: "no-store",
      signal: j.signal,
    });
  if (!A.ok) throw new Error("main.html " + A.status);
  const M = new DOMParser().parseFromString(await A.text(), "text/html");
  if ((clearTimeout(P), await e, f(M.body), u))
    for (const e of M.querySelectorAll("style"))
      e.textContent = e.textContent.replace(
        /\{([^{}]*text-transform:\s*uppercase[^{}]*)\}/g,
        "{$1;font-family:'Inter Caps',Inter,sans-serif}",
      );
  for (const e of [...M.head.children])
    if ("LINK" === e.tagName)
      (document.head.appendChild(e.cloneNode(!0)),
        "stylesheet" !== e.rel ||
          /fonts\.googleapis\.com/.test(e.href) ||
          r.appendChild(e.cloneNode(!0)));
    else if ("STYLE" === e.tagName) {
      const t = e.cloneNode(!0);
      ((t.textContent = t.textContent.replace(/:root\b/g, ":host")),
        r.appendChild(t));
    }
  (u &&
    r.appendChild(
      Object.assign(document.createElement("style"), { textContent: u }),
    ),
    (shadowRoot = r));
  const D = document.createElement("div");
  ((D.style.cssText =
    "position:fixed;inset:0;width:100%;height:calc(var(--vh, 1vh) * 100);overflow:hidden;background:#080810;font-family:'Inter', sans-serif;color:#e0e0e0;display:flex;flex-direction:column;align-items:center;justify-content:center"),
    r.appendChild(D));
  for (const e of [...M.body.children])
    "SCRIPT" !== e.tagName && D.appendChild(e.cloneNode(!0));
  const {
    getElementById: N,
    querySelector: L,
    querySelectorAll: O,
  } = Document.prototype;
  ((Document.prototype.getElementById = function (e) {
    return (this === document && r.getElementById(e)) || N.call(this, e);
  }),
    (Document.prototype.querySelector = function (e) {
      if (this === document)
        try {
          return r.querySelector(e) || L.call(this, e);
        } catch {}
      return L.call(this, e);
    }),
    (Document.prototype.querySelectorAll = function (e) {
      if (this === document)
        try {
          const t = r.querySelectorAll(e);
          if (t.length) return t;
        } catch {}
      return O.call(this, e);
    }));
  const I = (e) =>
      new Promise((t) =>
        addEventListener("OPM-UI", function o(r) {
          e.includes(r.detail) &&
            (removeEventListener("OPM-UI", o), t(r.detail));
        }),
      ),
    U = I(["loaded", "error", "ready"]),
    R = I(["ready", "error"]);
  for (const e of [
    ...M.head.querySelectorAll("script"),
    ...M.body.querySelectorAll("script"),
  ]) {
    const t = document.createElement("script");
    (e.src
      ? ((t.src = e.src),
        await new Promise((e) => {
          ((t.onload = t.onerror = e), document.head.appendChild(t));
        }))
      : ((t.textContent = e.textContent), document.head.appendChild(t)),
      t.remove());
  }
  let $ = await Promise.race([U, o(6e4)]);
  if (("loaded" === $ && ($ = await Promise.race([R, o(1e4)])), "error" === $))
    return v("failed to start UI: JS script error (reload to try again)");
  n.remove();
})().catch((e) => {
  (console.error(e),
    v("failed to start: " + (e?.message || e) + " (reload to try again)"));
});
