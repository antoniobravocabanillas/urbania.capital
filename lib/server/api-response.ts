import { NextResponse } from "next/server";

export type ApiMeta = {
  requestId: string;
  generatedAt: string;
  environment: "demo" | "production";
};

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(
    {
      data,
      meta: createMeta(),
    },
    init,
  );
}

export function created<T>(data: T) {
  return ok(data, { status: 201 });
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    {
      error: {
        message,
        details,
      },
      meta: createMeta(),
    },
    { status },
  );
}

export function parseNumber(value: string | null, fallback?: number) {
  if (value === null || value === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function createMeta(): ApiMeta {
  return {
    requestId: `req_${Math.random().toString(36).slice(2, 10)}`,
    generatedAt: new Date().toISOString(),
    environment: "demo",
  };
}
