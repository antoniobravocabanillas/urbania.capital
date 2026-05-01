import { getAdminSummary } from "@/lib/domain/admin";
import { ok } from "@/lib/server/api-response";

export async function GET() {
  return ok(await getAdminSummary());
}
