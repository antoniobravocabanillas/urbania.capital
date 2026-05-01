import { ok } from "@/lib/server/api-response";

export async function GET() {
  return ok({
    status: "ok",
    service: "urbania-capital-api",
    deployTarget: "netlify",
    version: "1.0.0",
    capabilities: ["auth", "participants", "projects", "simulations", "marketplace", "wallet", "dashboard"],
  });
}
