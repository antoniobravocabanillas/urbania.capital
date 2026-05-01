import { registerUser, type RegisterInput } from "@/lib/domain/auth";
import { created, fail } from "@/lib/server/api-response";

export async function POST(request: Request) {
  const body = (await request.json()) as RegisterInput;
  const result = registerUser(body);

  if (!result.ok) return fail("No se pudo crear el registro", 422, result.errors);

  return created(result);
}
