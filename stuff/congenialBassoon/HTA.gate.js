(function () {
  "use strict";
  var w = window,
    D = ["ecc874"],
    s = null;
  function A(c) {
    if (!c || typeof c.add !== "function") return c;
    if (s.core === c) return c;
    s.core = c;
    s.armed++;
    var a = c.add;
    c.add = function (u, o) {
      if (o && !o.__g) {
        o.__g = 1;
        var f = typeof o.shouldFire === "function" ? o.shouldFire : null;
        o.shouldFire = function () {
          var k;
          try {
            k = !!s.gate();
          } catch (e) {
            k = !0;
          }
          if (!k) {
            s.seamGated++;
            return !1;
          }
          s.seamPassed++;
          return f ? f.apply(this, arguments) : !0;
        };
      }
      return a.apply(this, arguments);
    };
    return c;
  }
  function T(n) {
    if (s.t[n]) return;
    s.t[n] = 1;
    var v, r;
    try {
      r = Object.getOwnPropertyDescriptor(w, n);
      if (r && "value" in r) v = r.value;
    } catch (e) {}
    try {
      Object.defineProperty(w, n, {
        configurable: !0,
        get: function () {
          return v;
        },
        set: function (x) {
          v = x;
          s.hits[n] = (s.hits[n] || 0) + 1;
          if (typeof x !== "string" || !x) return;
          try {
            Object.defineProperty(w, x, {
              configurable: !0,
              get: function () {
                return s.core;
              },
              set: A,
            });
          } catch (e) {}
        },
      });
    } catch (e) {}
  }
  w.HTA_Gate = function (names, gate) {
    if (s) {
      if (names)
        [].concat(names).forEach(function (n) {
          s.eng.indexOf(n) < 0 && (s.eng.push(n), T(n));
        });
      if (gate) s.gate = gate;
      return s;
    }
    s = {
      eng: names ? [].concat(names) : D.slice(),
      gate:
        gate ||
        function () {
          return !0;
        },
      armed: 0,
      hits: {},
      seamGated: 0,
      seamPassed: 0,
      core: null,
      t: {},
    };
    s.eng.forEach(T);
    var t0 = Date.now(),
      i = setInterval(function () {
        if (s.core || Date.now() - t0 > 4e3) return clearInterval(i);
        for (var k in w) {
          var o;
          try {
            o = w[k];
          } catch (e) {
            continue;
          }
          if (
            o &&
            typeof o === "object" &&
            typeof o.add === "function" &&
            typeof o.getStack === "function"
          ) {
            clearInterval(i);
            A(o);
            return;
          }
        }
      }, 250);
    return s;
  };
})();
