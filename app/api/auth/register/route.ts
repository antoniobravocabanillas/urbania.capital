import { NextResponse } from "next/server";
import { registerUser, type RegisterInput } from "@/lib/domain/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as RegisterInput;
  const result = registerUser(body);

  return NextResponse.json(result, { status: result.ok ? 201 : 422 });
}
