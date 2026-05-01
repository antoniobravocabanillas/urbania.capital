import { getProjectPipeline } from "@/lib/domain/projects";
import { ok } from "@/lib/server/api-response";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const district = url.searchParams.get("district") ?? undefined;
  const status = url.searchParams.get("status") ?? undefined;

  return ok(await getProjectPipeline({ district, status }));
}
