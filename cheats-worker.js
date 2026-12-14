const vm = require("vm");
const WebSocket = require("ws");

const MAX_BOTS = 25;

function solveKahootChallenge(rawToken, challengeStr) {
  const tokenBytes = Buffer.from(rawToken, "base64").toString("binary");
  let offsetExpr = "0";
  const m = /var\s+offset\s*=\s*([^;]+);/.exec(challengeStr);
  if (m) offsetExpr = m[1];
  const sandbox = {
    _: {
      replace: (str, fn) => {
        let out = "";
        for (let i = 0; i < str.length; i++) {
          out += fn(str[i], i);
        }
        return out;
      },
    },
    angular: { isArray: Array.isArray, isDate: (d) => d instanceof Date, isObject: (o) => o && typeof o === "object", isString: (s) => typeof s === "string" },
  };
  let decoded = "";
  try {
    const fn = vm.runInNewContext(`(${challengeStr})`, sandbox, { timeout: 250 });
    if (typeof fn === "function") {
      // Modern Kahoot challenge functions expect (message, offset) or use decode.call(this, '...')
      const msgMatch = /decode\.call\([^,]+,\s*'([^']+)'\)/.exec(challengeStr);
      const challengeMsg = msgMatch ? msgMatch[1] : "";
      const offsetVal = vm.runInNewContext(offsetExpr, sandbox, { timeout: 100 });
      if (challengeMsg && typeof offsetVal === "number") {
        for (let i = 0; i < challengeMsg.length; i++) {
          decoded += String.fromCharCode((((challengeMsg.charCodeAt(i) * i) + offsetVal) % 77) + 48);
        }
      }
    }
  } catch {
    // fallback below
  }
  if (!decoded) {
    const msgMatch = /'([A-Za-z0-9]+)'/.exec(challengeStr);
    const challengeMsg = msgMatch ? msgMatch[1] : "";
    let offsetVal = 0;
    try {
      offsetVal = Number(vm.runInNewContext(offsetExpr, {}, { timeout: 100 })) || 0;
    } catch {}
    for (let i = 0; i < challengeMsg.length; i++) {
      decoded += String.fromCharCode((((challengeMsg.charCodeAt(i) * i) + offsetVal) % 77) + 48);
    }
  }
  let sessionToken = "";
  for (let i = 0; i < tokenBytes.length; i++) {
    const c1 = tokenBytes.charCodeAt(i);
    const c2 = decoded.charCodeAt(i % decoded.length) || 0;
    sessionToken += String.fromCharCode(c1 ^ c2);
  }
  return sessionToken;
}

class KahootBot {
  constructor(fleet, idx, name, pin, token) {
    this.fleet = fleet;
    this.id = `b${idx + 1}`;
    this.name = name;
    this.pin = pin;
    this.token = token;
    this.ws = null;
    this.clientId = null;
    this.msgId = 1;
    this.alive = false;
    this.answered = false;
    this.score = 0;
  }

  send(channel, data) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const payload = [{ id: String(this.msgId++), channel, ...(this.clientId ? { clientId: this.clientId } : {}), ...data }];
    this.ws.send(JSON.stringify(payload));
  }

  connect() {
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok, err) => {
        if (settled) return;
        settled = true;
        resolve({ ok, err });
      };
      const timer = setTimeout(() => {
        this.close();
        done(false, "timed out");
      }, 9000);

      try {
        this.ws = new WebSocket(`wss://kahoot.it/cometd/${this.pin}/${this.token}`, {
          headers: { "User-Agent": "Mozilla/5.0 MathLab/1.0", Origin: "https://kahoot.it" },
        });
      } catch (e) {
        clearTimeout(timer);
        return done(false, e.message);
      }

      this.ws.on("open", () => {
        this.send("/meta/handshake", {
          version: "1.0",
          minimumVersion: "1.0",
          supportedConnectionTypes: ["websocket"],
          advice: { timeout: 60000, interval: 0 },
        });
      });

      this.ws.on("message", (raw) => {
        let msgs;
        try {
          msgs = JSON.parse(raw.toString());
        } catch {
          return;
        }
        if (!Array.isArray(msgs)) msgs = [msgs];
        for (const m of msgs) {
          if (m.channel === "/meta/handshake") {
            if (!m.successful || !m.clientId) {
              clearTimeout(timer);
              return done(false, "handshake failed");
            }
            this.clientId = m.clientId;
            this.send("/meta/connect", { connectionType: "websocket", advice: { timeout: 0 } });
            this.send("/service/controller", {
              data: {
                type: "login",
                gameid: String(this.pin),
                host: "kahoot.it",
                name: this.name,
                content: JSON.stringify({ device: { userAgent: "Mozilla/5.0", screen: { width: 1280, height: 720 } } }),
              },
            });
          } else if (m.channel === "/meta/connect" && m.successful) {
            this.send("/meta/connect", { connectionType: "websocket" });
          } else if (m.channel === "/service/controller" && m.data) {
            if (m.data.type === "loginResponse") {
              clearTimeout(timer);
              if (m.data.error) {
                done(false, m.data.description || m.data.error);
              } else {
                this.alive = true;
                this.fleet.emit("botJoin", { name: this.name });
                done(true);
              }
            }
          } else if (m.channel === "/service/player" && m.data) {
            this.fleet.onPlayerEvent(this, m.data);
          }
        }
      });

      this.ws.on("close", () => {
        clearTimeout(timer);
        if (this.alive) {
          this.alive = false;
          this.fleet.emit("botDrop", { name: this.name });
        }
        done(false, "connection closed");
      });

      this.ws.on("error", (err) => {
        clearTimeout(timer);
        done(false, err.message);
      });
    });
  }

  answer(choice, qIndex, qType) {
    if (!this.alive) return false;
    this.answered = true;
    this.send("/service/controller", {
      data: {
        id: 45,
        type: "message",
        gameid: String(this.pin),
        host: "kahoot.it",
        content: JSON.stringify({
          type: qType || "quiz",
          choice,
          questionIndex: qIndex || 0,
        }),
      },
    });
    return true;
  }

  close() {
    this.alive = false;
    try {
      this.ws && this.ws.close();
    } catch {}
    this.ws = null;
  }
}

class CheatsSession {
  constructor(ws) {
    this.ws = ws;
    this.fleets = new Map();
    this.seq = 0;
  }

  send(obj) {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(obj));
    }
  }

  emit(fleetId, event, extra = {}) {
    this.send({ event, fleetId, ...extra });
  }

  async handle(msg) {
    const { id, action } = msg;
    const ok = (data = {}) => this.send({ id, ok: true, data });
    const fail = (error) => this.send({ id, ok: false, error });

    if (action === "ping") return ok({});

    if (action === "joinKahoot") {
      const pin = String(msg.pin || "").trim();
      const prefix = String(msg.prefix || "bot").trim().slice(0, 12) || "bot";
      const amount = Math.max(1, Math.min(MAX_BOTS, Number(msg.amount) || 10));
      const fleetId = `f${++this.seq}`;

      ok({ id: fleetId });

      try {
        const res = await fetch(`https://kahoot.it/reserve/session/${pin}/?${Date.now()}`, {
          signal: AbortSignal.timeout(6000),
          headers: { "User-Agent": "Mozilla/5.0 MathLab/1.0" },
        });
        if (!res.ok) {
          return this.emit(fleetId, "fleetError", { error: `Kahoot PIN ${pin} not found (HTTP ${res.status}).` });
        }
        const rawToken = res.headers.get("x-kahoot-session-token");
        const body = await res.json();
        if (!rawToken || !body || !body.challenge) {
          return this.emit(fleetId, "fleetError", { error: "Invalid Kahoot session response." });
        }
        const token = solveKahootChallenge(rawToken, body.challenge);
        const fleet = {
          id: fleetId,
          game: "kahoot",
          pin,
          prefix,
          amount,
          auto: "off",
          q: null,
          bots: [],
          emit: (ev, ex) => this.emit(fleetId, ev, ex),
          onPlayerEvent: (bot, data) => {
            if (bot !== fleet.bots.find((b) => b.alive)) return;
            let content = {};
            try {
              content = typeof data.content === "string" ? JSON.parse(data.content) : data.content || {};
            } catch {}
            if (data.id === 2) {
              fleet.q = {
                key: `${content.questionIndex ?? 0}`,
                index: content.questionIndex ?? 0,
                type: content.type || "quiz",
                phase: "start",
                choices: content.numberOfChoices || 4,
              };
              fleet.bots.forEach((b) => (b.answered = false));
              this.emit(fleetId, "question", { question: fleet.q });
              if (fleet.auto === "random") {
                for (const b of fleet.bots) {
                  if (b.alive) b.answer(Math.floor(Math.random() * fleet.q.choices), fleet.q.index, fleet.q.type);
                }
              }
            } else if (data.id === 8) {
              this.emit(fleetId, "kahootReveal", {
                botId: bot.id,
                isCorrect: !!content.isCorrect,
                correctChoices: content.correctChoices || [],
              });
            } else if (data.id === 10) {
              this.emit(fleetId, "fleetEnd", { reason: "ended" });
              fleet.bots.forEach((b) => b.close());
              this.fleets.delete(fleetId);
            }
          },
        };
        this.fleets.set(fleetId, fleet);

        let joined = 0;
        let failed = 0;
        for (let i = 0; i < amount; i++) {
          if (!this.fleets.has(fleetId)) return;
          const bName = amount === 1 ? prefix : `${prefix}${i + 1}`;
          const bot = new KahootBot(fleet, i, bName, pin, token);
          fleet.bots.push(bot);
          const r = await bot.connect();
          if (r.ok) joined++;
          else {
            failed++;
            this.emit(fleetId, "botFail", { name: bName, error: r.err });
          }
          await new Promise((r) => setTimeout(r, 75));
        }
        if (joined === 0) {
          this.fleets.delete(fleetId);
          return this.emit(fleetId, "fleetError", { error: "No bots could join that Kahoot game." });
        }
        this.emit(fleetId, "fleetReady", {
          result: { ok: true, joined, failed },
          fleet: { id: fleetId, game: "kahoot", pin, prefix, amount, alive: joined, autoAnswer: fleet.auto },
        });
      } catch (err) {
        this.emit(fleetId, "fleetError", { error: err.message || "Failed to connect to Kahoot." });
      }
      return;
    }

    if (action === "joinBlooket") {
      const game = String(msg.game || "blooket").toLowerCase();
      const pin = String(msg.pin || "").trim();
      if (game === "quizizz") {
        try {
          const r = await fetch("https://game.quizizz.com/play-api/v5/checkRoom", {
            method: "POST",
            headers: { "content-type": "application/json", "User-Agent": "Mozilla/5.0 MathLab/1.0" },
            body: JSON.stringify({ roomCode: pin }),
            signal: AbortSignal.timeout(6000),
          });
          const d = await r.json().catch(() => ({}));
          if (!r.ok || !d.room) return fail(`Quizizz room ${pin} not found.`);
          return fail(`Quizizz room ${pin} is live (${d.room.type || "quiz"}), but Quizizz bot auth requires a player account token.`);
        } catch (err) {
          return fail(err.message || "Could not reach Quizizz.");
        }
      }
      if (game === "gimkit") {
        try {
          const r = await fetch("https://www.gimkit.com/api/matchmaker/find-info-from-code", {
            method: "POST",
            headers: { "content-type": "application/json", "User-Agent": "Mozilla/5.0 MathLab/1.0" },
            body: JSON.stringify({ code: pin }),
            signal: AbortSignal.timeout(6000),
          });
          const d = await r.json().catch(() => ({}));
          if (!r.ok || !d.roomId) return fail(`Gimkit code ${pin} not found.`);
          return fail(`Gimkit room ${pin} is live (${d.mode || "game"}), but Gimkit requires interactive browser join.`);
        } catch (err) {
          return fail(err.message || "Could not reach Gimkit.");
        }
      }
      try {
        const r = await fetch(`https://fb.blooket.com/c/firebase/id?id=${encodeURIComponent(pin)}`, {
          headers: { "User-Agent": "Mozilla/5.0 MathLab/1.0", Origin: "https://play.blooket.com" },
          signal: AbortSignal.timeout(6000),
        });
        if (r.status === 404) {
          return fail(`Blooket game ${pin} not found or Blooket's legacy join API is unavailable (HTTP 404).`);
        }
        if (r.status === 403) {
          return fail("Blooket blocked the request (HTTP 403 — browser verification required on play.blooket.com).");
        }
        const d = await r.json().catch(() => ({}));
        if (!d || !d.success) {
          return fail(d?.msg || `Blooket game ${pin} could not be joined (HTTP ${r.status}).`);
        }
        return fail("Blooket session found, but live Firebase bot joining requires browser authentication on play.blooket.com.");
      } catch (err) {
        return fail(err.message || "Could not reach Blooket.");
      }
    }

    const fleet = this.fleets.get(msg.fleetId);
    if (!fleet) return ok({});

    if (action === "roster") {
      return ok({
        bots: fleet.bots.map((b) => ({ id: b.id, name: b.name, alive: b.alive, answered: b.answered, score: b.score })),
      });
    }
    if (action === "autoAnswer") {
      fleet.auto = msg.mode || "off";
      return ok({});
    }
    if (action === "answerAll") {
      let count = 0;
      const qIdx = fleet.q ? fleet.q.index : 0;
      const qType = fleet.q ? fleet.q.type : "quiz";
      for (const b of fleet.bots) {
        if (b.alive && b.answer(msg.choice, qIdx, qType)) count++;
      }
      return ok(count);
    }
    if (action === "kick") {
      const bot = fleet.bots.find((b) => b.id === msg.botId);
      if (bot) {
        bot.close();
        this.emit(fleet.id, "botKick", { name: bot.name });
      }
      return ok({});
    }
    if (action === "leave") {
      fleet.bots.forEach((b) => b.close());
      this.fleets.delete(fleet.id);
      this.emit(fleet.id, "fleetEnd", { reason: "left" });
      return ok({});
    }
    ok({});
  }

  destroy() {
    for (const fleet of this.fleets.values()) {
      fleet.bots.forEach((b) => b.close());
    }
    this.fleets.clear();
  }
}

module.exports = { MAX_BOTS, CheatsSession };
