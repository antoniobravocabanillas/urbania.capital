import { loginUser, type LoginInput } from "@/lib/domain/auth";
import { fail, ok } from "@/lib/server/api-response";

export async function POST(request: Request) {
  const body = (await request.json()) as LoginInput;
  const result = loginUser(body);

  if (!result.ok) return fail("Credenciales invalidas", 401, result.errors);

  return ok(result);
}
