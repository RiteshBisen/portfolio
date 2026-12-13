import { NextRequest, NextResponse } from "next/server";
import {
  createNote,
  isValidNoteColor,
  listNotes,
  sanitizePlainText,
} from "@/lib/notes-db";

const MAX_MESSAGE_LENGTH = 220;
const MAX_AUTHOR_LENGTH = 24;

// Simple in-memory IP rate limiter: max 5 submissions per 60 seconds
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

const BLOCKED_PATTERNS = [
  /https?:\/\//i,
  /www\./i,
  /<script/i,
  /javascript:/i,
];

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "local-visitor";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit") || "12");
    const offset = Number(searchParams.get("offset") || "0");

    const data = await listNotes(
      Number.isFinite(limit) ? limit : 12,
      Number.isFinite(offset) ? offset : 0
    );

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load notice board notes right now." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Slow down a little—please wait a minute before pinning another note." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const rawMessage = typeof body.message === "string" ? body.message : "";
    const rawAuthor = typeof body.author === "string" ? body.author : "";
    const rawColor = body.color;

    if (!isValidNoteColor(rawColor)) {
      return NextResponse.json(
        { error: "Please choose one of the four sticky note colors." },
        { status: 400 }
      );
    }

    const message = sanitizePlainText(rawMessage, MAX_MESSAGE_LENGTH);
    const author = sanitizePlainText(rawAuthor, MAX_AUTHOR_LENGTH);

    if (message.length < 2) {
      return NextResponse.json(
        { error: "Write a short message (at least 2 characters) before pinning." },
        { status: 400 }
      );
    }

    if (BLOCKED_PATTERNS.some((pattern) => pattern.test(rawMessage))) {
      return NextResponse.json(
        { error: "Links and markup are not allowed on the notice board." },
        { status: 400 }
      );
    }

    const note = await createNote({
      message,
      author,
      color: rawColor,
    });

    return NextResponse.json({ note }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not pin your note right now. Please try again." },
      { status: 500 }
    );
  }
}
