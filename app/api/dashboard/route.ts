import { getInvestorDashboard } from "@/lib/domain/dashboard";
import { ok } from "@/lib/server/api-response";

export async function GET() {
  return ok(await getInvestorDashboard());
}
