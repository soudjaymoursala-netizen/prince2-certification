// API de synchronisation pour l'outil de révision PRINCE2 7.
// Cloudflare Worker + base D1 liée sous le nom "DB".
// Variable optionnelle ALLOWED_ORIGINS : origines autorisées séparées par des virgules.
const DEFAULT_ORIGINS = ["https://soudjaymoursala-netizen.github.io", "http://localhost:8765"];
const SESSION_DAYS = 60;
const ITER = 100000; // maximum PBKDF2 supporté par Workers
const MAX_FAILS = 8, WINDOW_MS = 15 * 60 * 1000;
const MAX_BODY = 512 * 1024;
// Identifiant : pseudo (lettres, chiffres, . _ -) ou adresse e-mail.
const USER_RE = /^(?:[a-z0-9._-]{3,32}|[a-z0-9._%+-]{1,64}@[a-z0-9.-]+\.[a-z]{2,24})$/;
const USER_MSG = "Identifiant invalide : une adresse e-mail, ou 3 à 32 caractères (lettres, chiffres, . _ -).";
// Code de secours : 16 caractères sans 0/O/1/I, affiché XXXX-XXXX-XXXX-XXXX.
const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newCode() { const b = crypto.getRandomValues(new Uint8Array(16)); let c = ""; for (const x of b) c += ALPH[x % 32]; return c.match(/.{4}/g).join("-"); }
const normCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
async function setRecovery(env, u) {
  const code = newCode(), rsalt = rand(16);
  await env.DB.prepare("UPDATE users SET rsalt=?, rhash=? WHERE username=?").bind(rsalt, await pbkdf2(normCode(code), rsalt), u).run();
  return code;
}
const pwOk = pw => pw.length >= 6 && pw.length <= 200;

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));

async function pbkdf2(pw, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITER }, key, 256);
  return hex(bits);
}
function same(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

function cors(req, env) {
  const allowed = env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(",").map(s => s.trim()) : DEFAULT_ORIGINS;
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": allowed.includes(o) ? o : allowed[0],
    "Access-Control-Allow-Methods": "GET,PUT,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
const json = (data, status, h) => new Response(JSON.stringify(data), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8" } });

async function body(req) {
  const t = await req.text();
  if (t.length > MAX_BODY) throw new Error("too_large");
  try { return JSON.parse(t || "{}"); } catch { throw new Error("bad_json"); }
}
async function tooMany(env, key) {
  const r = await env.DB.prepare("SELECT n, reset_at FROM attempts WHERE key=?").bind(key).first();
  return r && r.reset_at > Date.now() && r.n >= MAX_FAILS;
}
async function fail(env, key) {
  const now = Date.now();
  await env.DB.prepare("INSERT INTO attempts(key,n,reset_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET n=CASE WHEN reset_at<? THEN 1 ELSE n+1 END, reset_at=CASE WHEN reset_at<? THEN ? ELSE reset_at END")
    .bind(key, now + WINDOW_MS, now, now, now + WINDOW_MS).run();
}
async function newSession(env, u) {
  const token = rand(32);
  await env.DB.prepare("INSERT INTO sessions(token,username,expires_at) VALUES(?,?,?)").bind(token, u, Date.now() + SESSION_DAYS * 864e5).run();
  return token;
}
async function auth(req, env) {
  const m = (req.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/);
  if (!m) return null;
  const r = await env.DB.prepare("SELECT username, expires_at FROM sessions WHERE token=?").bind(m[1]).first();
  return r && r.expires_at > Date.now() ? { user: r.username, token: m[1] } : null;
}

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const path = new URL(req.url).pathname.replace(/\/+$/, "");
    try {
      if (path === "" || path === "/api/health") return json({ ok: true, service: "prince2-revision-api" }, 200, h);

      if ((path === "/api/register" || path === "/api/login") && req.method === "POST") {
        const b = await body(req);
        const u = String(b.username || "").trim().toLowerCase(), pw = String(b.password || "");
        if (!USER_RE.test(u) || u.length > 120) return json({ error: USER_MSG }, 400, h);
        if (!pwOk(pw)) return json({ error: "Mot de passe : 6 caractères minimum." }, 400, h);
        const ip = req.headers.get("CF-Connecting-IP") || "?";
        if (path === "/api/register") {
          if (await tooMany(env, "reg:" + ip)) return json({ error: "Trop de tentatives, réessaie dans 15 minutes." }, 429, h);
          const exists = await env.DB.prepare("SELECT 1 FROM users WHERE username=?").bind(u).first();
          if (exists) { await fail(env, "reg:" + ip); return json({ error: "Cet identifiant existe déjà." }, 409, h); }
          const salt = rand(16);
          await env.DB.prepare("INSERT INTO users(username,salt,hash) VALUES(?,?,?)").bind(u, salt, await pbkdf2(pw, salt)).run();
          const recovery_code = await setRecovery(env, u);
          return json({ token: await newSession(env, u), username: u, recovery_code }, 201, h);
        }
        const key = "login:" + u;
        if (await tooMany(env, key)) return json({ error: "Trop de tentatives, réessaie dans 15 minutes." }, 429, h);
        const r = await env.DB.prepare("SELECT salt, hash FROM users WHERE username=?").bind(u).first();
        if (!r || !same(await pbkdf2(pw, r.salt), r.hash)) { await fail(env, key); return json({ error: "Identifiant ou mot de passe incorrect." }, 401, h); }
        await env.DB.prepare("DELETE FROM attempts WHERE key=?").bind(key).run();
        await env.DB.prepare("DELETE FROM sessions WHERE username=? AND expires_at<?").bind(u, Date.now()).run();
        return json({ token: await newSession(env, u), username: u }, 200, h);
      }

      // Mot de passe oublié : identifiant + code de secours + nouveau mot de passe
      if (path === "/api/reset" && req.method === "POST") {
        const b = await body(req);
        const u = String(b.username || "").trim().toLowerCase(), pw = String(b.password || ""), code = normCode(b.code);
        if (!USER_RE.test(u)) return json({ error: USER_MSG }, 400, h);
        if (!pwOk(pw)) return json({ error: "Nouveau mot de passe : 6 caractères minimum." }, 400, h);
        const key = "reset:" + u;
        if (await tooMany(env, key)) return json({ error: "Trop de tentatives, réessaie dans 15 minutes." }, 429, h);
        const r = await env.DB.prepare("SELECT rsalt, rhash FROM users WHERE username=?").bind(u).first();
        if (!r || !r.rhash || code.length !== 16 || !same(await pbkdf2(code, r.rsalt), r.rhash)) { await fail(env, key); return json({ error: "Identifiant ou code de secours incorrect." }, 401, h); }
        const salt = rand(16);
        await env.DB.prepare("UPDATE users SET salt=?, hash=? WHERE username=?").bind(salt, await pbkdf2(pw, salt), u).run();
        await env.DB.prepare("DELETE FROM sessions WHERE username=?").bind(u).run();
        await env.DB.prepare("DELETE FROM attempts WHERE key=? OR key=?").bind(key, "login:" + u).run();
        const recovery_code = await setRecovery(env, u);
        return json({ token: await newSession(env, u), username: u, recovery_code }, 200, h);
      }

      const s = await auth(req, env);
      if (!s) return json({ error: "Session expirée, reconnecte-toi." }, 401, h);

      if (path === "/api/progress" && req.method === "GET") {
        const r = await env.DB.prepare("SELECT data, updated_at FROM progress WHERE username=?").bind(s.user).first();
        return json(r ? { data: JSON.parse(r.data), updated_at: r.updated_at } : { data: null, updated_at: 0 }, 200, h);
      }
      if (path === "/api/progress" && req.method === "PUT") {
        const b = await body(req);
        if (!b.data || typeof b.data !== "object") return json({ error: "Données manquantes." }, 400, h);
        const ts = Number(b.updated_at) || Date.now();
        await env.DB.prepare("INSERT INTO progress(username,data,updated_at) VALUES(?,?,?) ON CONFLICT(username) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at WHERE excluded.updated_at>=progress.updated_at")
          .bind(s.user, JSON.stringify(b.data), ts).run();
        return json({ ok: true, updated_at: ts }, 200, h);
      }
      // Changer le mot de passe ou régénérer le code de secours (mot de passe actuel requis)
      if ((path === "/api/password" || path === "/api/recovery") && req.method === "POST") {
        const b = await body(req);
        const key = "login:" + s.user;
        if (await tooMany(env, key)) return json({ error: "Trop de tentatives, réessaie dans 15 minutes." }, 429, h);
        const r = await env.DB.prepare("SELECT salt, hash FROM users WHERE username=?").bind(s.user).first();
        if (!r || !same(await pbkdf2(String(b.current || ""), r.salt), r.hash)) { await fail(env, key); return json({ error: "Mot de passe actuel incorrect." }, 401, h); }
        if (path === "/api/recovery") return json({ recovery_code: await setRecovery(env, s.user) }, 200, h);
        const pw = String(b.password || "");
        if (!pwOk(pw)) return json({ error: "Nouveau mot de passe : 6 caractères minimum." }, 400, h);
        const salt = rand(16);
        await env.DB.prepare("UPDATE users SET salt=?, hash=? WHERE username=?").bind(salt, await pbkdf2(pw, salt), s.user).run();
        await env.DB.prepare("DELETE FROM sessions WHERE username=? AND token<>?").bind(s.user, s.token).run();
        return json({ ok: true }, 200, h);
      }
      if (path === "/api/logout" && req.method === "POST") {
        await env.DB.prepare("DELETE FROM sessions WHERE token=?").bind(s.token).run();
        return json({ ok: true }, 200, h);
      }
      return json({ error: "Introuvable." }, 404, h);
    } catch (e) {
      const m = e && e.message;
      if (m === "too_large") return json({ error: "Données trop volumineuses." }, 413, h);
      if (m === "bad_json") return json({ error: "Requête invalide." }, 400, h);
      return json({ error: "Erreur serveur." }, 500, h);
    }
  }
};
