import { NextResponse } from "next/server";
import { loginUser, type LoginInput } from "@/lib/domain/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as LoginInput;
  const result = loginUser(body);

  return NextResponse.json(result, { status: result.ok ? 200 : 401 });
}
