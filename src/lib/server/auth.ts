import { createServerFn } from "@tanstack/react-start";
import { randomUUID, randomBytes, scryptSync } from "crypto";
import { getDb } from "../db";

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derived = scryptSync(password, salt, 64).toString("hex");
  try {
    if (derived.length !== hash.length) return false;
    let match = 0;
    for (let i = 0; i < derived.length; i++) {
      match |= derived.charCodeAt(i) ^ hash.charCodeAt(i);
    }
    return match === 0;
  } catch {
    return false;
  }
}

export const register = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { username: string; password: string })
  .handler(async ({ data }) => {
    const { username, password } = data;
    if (!username || username.length < 3) return { error: "Usuário precisa ter pelo menos 3 caracteres" };
    if (!password || password.length < 4) return { error: "Senha precisa ter pelo menos 4 caracteres" };

    const db = getDb();
    const existing = db.prepare("SELECT id FROM users WHERE username = ?").get(username);
    if (existing) return { error: "Usuário já existe" };

    const passwordHash = hashPassword(password);
    const result = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)").run(username, passwordHash);
    const token = randomUUID();
    db.prepare("INSERT INTO sessions (user_id, token) VALUES (?, ?)").run(result.lastInsertRowid, token);

    return { token, user: { id: Number(result.lastInsertRowid), username } };
  });

export const login = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { username: string; password: string })
  .handler(async ({ data }) => {
    const { username, password } = data;
    const db = getDb();
    const user = db.prepare("SELECT id, username, password_hash FROM users WHERE username = ?").get(username) as
      | { id: number; username: string; password_hash: string }
      | undefined;

    if (!user || !verifyPassword(password, user.password_hash)) {
      return { error: "Usuário ou senha inválidos" };
    }

    const token = randomUUID();
    db.prepare("INSERT INTO sessions (user_id, token) VALUES (?, ?)").run(user.id, token);
    return { token, user: { id: user.id, username: user.username } };
  });

export const logout = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { token: string })
  .handler(async ({ data }) => {
    const db = getDb();
    db.prepare("DELETE FROM sessions WHERE token = ?").run(data.token);
    return { success: true };
  });

export const verifySession = createServerFn({ method: "GET" })
  .validator((input: unknown) => input as { token: string })
  .handler(async ({ data }) => {
    if (!data.token) return null;
    const db = getDb();
    const row = db.prepare(
      "SELECT u.id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?",
    ).get(data.token) as { id: number; username: string } | undefined;
    return row ?? null;
  });
