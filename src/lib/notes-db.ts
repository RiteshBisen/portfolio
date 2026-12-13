import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export type NoteColor = "yellow" | "pink" | "blue" | "green";

export interface NoticeNote {
  id: number;
  message: string;
  author: string;
  color: NoteColor;
  rotation: number;
  createdAt: string;
}

const VALID_COLORS: ReadonlySet<NoteColor> = new Set([
  "yellow",
  "pink",
  "blue",
  "green",
]);

const REDIS_NOTES_KEY = "rb:notice_notes";
const REDIS_SEQ_KEY = "rb:notice_notes:seq";

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

async function redisCommand<T = unknown>(
  config: { url: string; token: string },
  command: (string | number)[]
): Promise<T> {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis error: ${res.status}`);
  }
  const json = (await res.json()) as { result: T; error?: string };
  if (json.error) {
    throw new Error(json.error);
  }
  return json.result;
}

let dbInstance: DatabaseSync | null = null;

function resolveDbPath(): string {
  if (process.env.NOTES_DB_PATH) {
    return process.env.NOTES_DB_PATH;
  }
  const localDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, "notice-board.db");
  } catch {
    return path.join("/tmp", "notice-board.db");
  }
}

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dbPath = resolveDbPath();
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS notice_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message TEXT NOT NULL,
      author TEXT NOT NULL DEFAULT 'Visitor',
      color TEXT NOT NULL CHECK(color IN ('yellow', 'pink', 'blue', 'green')),
      rotation REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_notice_notes_created_at ON notice_notes(id DESC);
  `);

  dbInstance = db;
  return db;
}

export function isValidNoteColor(value: unknown): value is NoteColor {
  return typeof value === "string" && VALID_COLORS.has(value as NoteColor);
}

export function sanitizePlainText(input: string, maxLen: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export async function listNotes(
  limit = 12,
  offset = 0
): Promise<{
  notes: NoticeNote[];
  total: number;
  hasMore: boolean;
}> {
  const safeLimit = Math.min(Math.max(1, limit), 30);
  const safeOffset = Math.max(0, offset);

  const redis = getRedisConfig();
  if (redis) {
    const [total, rawItems] = await Promise.all([
      redisCommand<number>(redis, ["LLEN", REDIS_NOTES_KEY]),
      redisCommand<string[]>(redis, [
        "LRANGE",
        REDIS_NOTES_KEY,
        safeOffset,
        safeOffset + safeLimit - 1,
      ]),
    ]);

    const notes: NoticeNote[] = (rawItems || [])
      .map((raw) => {
        try {
          return JSON.parse(raw) as NoticeNote;
        } catch {
          return null;
        }
      })
      .filter((n): n is NoticeNote => n !== null);

    return {
      notes,
      total: Number(total) || 0,
      hasMore: safeOffset + notes.length < (Number(total) || 0),
    };
  }

  const db = getDb();

  const countRow = db
    .prepare("SELECT COUNT(*) as count FROM notice_notes")
    .get() as { count: number };

  const rows = db
    .prepare(
      `SELECT id, message, author, color, rotation, created_at
       FROM notice_notes
       ORDER BY id DESC
       LIMIT ? OFFSET ?`
    )
    .all(safeLimit, safeOffset) as Array<{
    id: number;
    message: string;
    author: string;
    color: NoteColor;
    rotation: number;
    created_at: string;
  }>;

  const notes: NoticeNote[] = rows.map((r) => ({
    id: r.id,
    message: r.message,
    author: r.author,
    color: r.color,
    rotation: r.rotation,
    createdAt: r.created_at,
  }));

  return {
    notes,
    total: countRow.count,
    hasMore: safeOffset + notes.length < countRow.count,
  };
}

export async function createNote(params: {
  message: string;
  author?: string;
  color: NoteColor;
}): Promise<NoticeNote> {
  const createdAt = new Date().toISOString();
  const rotation = Number(((Math.random() - 0.5) * 6.4).toFixed(2));
  const author =
    params.author && params.author.length > 0 ? params.author : "Visitor";

  const redis = getRedisConfig();
  if (redis) {
    const nextId = await redisCommand<number>(redis, ["INCR", REDIS_SEQ_KEY]);
    const note: NoticeNote = {
      id: Number(nextId),
      message: params.message,
      author,
      color: params.color,
      rotation,
      createdAt,
    };
    await redisCommand(redis, ["LPUSH", REDIS_NOTES_KEY, JSON.stringify(note)]);
    return note;
  }

  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO notice_notes (message, author, color, rotation, created_at)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(params.message, author, params.color, rotation, createdAt);

  return {
    id: Number(result.lastInsertRowid),
    message: params.message,
    author,
    color: params.color,
    rotation,
    createdAt,
  };
}
