import { buyerRepository } from "@/lib/server/repositories";
import { ok } from "@/lib/server/api-response";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const status = url.searchParams.get("status") ?? undefined;

  return ok(await buyerRepository.listUnits(status));
}
