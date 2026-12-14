(function () {
  "use strict";
  var c = window,
    m = {
      error: 1,
      unhandledrejection: 1,
      visibilitychange: 1,
      beforeunload: 1,
      pagehide: 1,
      readystatechange: 1,
      load: 1,
      scroll: 1,
      dState: 1,
      pageshow: 1,
    },
    h = ["_g_34e87wd", "gpp", "_showApk"],
    e = null;
  c.PON_Gate = function (f, l) {
    if (e)
      return (
        f &&
          [].concat(f).forEach(function (n) {
            e.eng.indexOf(n) < 0 && e.eng.push(n);
          }),
        l && (e.gate = l),
        e
      );
    e = {
      eng: f ? [].concat(f) : [],
      gate:
        l ||
        function () {
          return !0;
        },
      armed: 0,
      hits: {},
      gated: 0,
      passed: 0,
      seamGated: 0,
      seamPassed: 0,
    };
    for (var v = 0; v < h.length; v++)
      (function (n) {
        var r;
        try {
          Object.defineProperty(c, n, {
            configurable: !0,
            get: function () {
              return r;
            },
            set: function (t) {
              r =
                typeof t == "function"
                  ? function () {
                      if (e.gate())
                        return (e.seamPassed++, t.apply(this, arguments));
                      e.seamGated++;
                    }
                  : t;
            },
          });
        } catch (t) {}
      })(h[v]);
    var a = c.EventTarget && c.EventTarget.prototype;
    if (a && a.addEventListener) {
      var E = a.addEventListener,
        L = a.removeEventListener,
        g = new WeakMap();
      ((a.addEventListener = function (n, r, t) {
        if (r && typeof r == "function" && !m[n]) {
          var s = !1,
            i = null;
          try {
            var o = String(new Error().stack || "").split("\n");
            if (o.length > 2) {
              o = o.slice(2).join("\n");
              for (var d = 0; d < e.eng.length; d++)
                if (o.indexOf(e.eng[d]) !== -1) {
                  ((s = !0), (i = e.eng[d]));
                  break;
                }
            }
          } catch (T) {}
          if (s) {
            var O = t === !0 || !!(t && t.capture),
              u = g.get(r);
            u || ((u = {}), g.set(r, u));
            var y = n + (O ? "|1" : "|0"),
              p = u[y];
            return (
              p ||
                (e.armed++,
                i && (e.hits[i] = (e.hits[i] || 0) + 1),
                (p = u[y] =
                  function () {
                    if (e.gate()) return (e.passed++, r.apply(this, arguments));
                    e.gated++;
                  })),
              E.call(this, n, p, t)
            );
          }
        }
        return E.call(this, n, r, t);
      }),
        (a.removeEventListener = function (n, r, t) {
          var s = r && g.get(r),
            i = s && s[n + (t === !0 || (t && t.capture) ? "|1" : "|0")];
          return L.call(this, n, i || r, t);
        }));
    }
    return e;
  };
})();
