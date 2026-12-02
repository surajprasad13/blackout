import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

type SqlParam = string | number | boolean | null;

const globalForDb = globalThis as unknown as {
  __blackoutPool?: Pool;
  __blackoutDbWarned?: boolean;
};

/**
 * Returns a shared mysql2 connection pool, or null when DATABASE_URL is not set.
 * The pool is stored on globalThis so hot reloads in development reuse it
 * instead of opening a new pool on every edit.
 */
export function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) {
    if (!globalForDb.__blackoutDbWarned) {
      globalForDb.__blackoutDbWarned = true;
      console.warn("[db] DATABASE_URL is not set. Showing built-in seed content until MySQL is connected.");
    }
    return null;
  }

  if (!globalForDb.__blackoutPool) {
    globalForDb.__blackoutPool = mysql.createPool({
      uri: url,
      waitForConnections: true,
      connectionLimit: 10,
      maxIdle: 10,
      idleTimeout: 60_000,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
      connectTimeout: 5_000,
      // Return DATE/DATETIME columns as strings so dates never shift between time zones.
      dateStrings: true,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
    });
  }
  return globalForDb.__blackoutPool;
}

function describeError(error: unknown): string {
  if (error && typeof error === "object") {
    const e = error as { code?: string; message?: string };
    return [e.code, e.message].filter(Boolean).join(": ");
  }
  return String(error);
}

/**
 * Runs a parameterized SELECT. Returns null (never throws) when the database
 * is not configured or the query fails, so callers can fall back gracefully.
 */
export async function queryRows<T extends RowDataPacket>(sql: string, params: SqlParam[] = []): Promise<T[] | null> {
  const pool = getPool();
  if (!pool) return null;
  try {
    const [rows] = await pool.execute<T[]>(sql, params);
    return rows;
  } catch (error) {
    console.error(`[db] Read failed: ${describeError(error)}`);
    return null;
  }
}

export type WriteResult =
  | { ok: true; insertId: number }
  | { ok: false; reason: "not-configured" | "failed" };

/** Runs a parameterized INSERT/UPDATE/DELETE without throwing. */
export async function executeWrite(sql: string, params: SqlParam[]): Promise<WriteResult> {
  const pool = getPool();
  if (!pool) return { ok: false, reason: "not-configured" };
  try {
    const [result] = await pool.execute<ResultSetHeader>(sql, params);
    return { ok: true, insertId: result.insertId };
  } catch (error) {
    console.error(`[db] Write failed: ${describeError(error)}`);
    return { ok: false, reason: "failed" };
  }
}
