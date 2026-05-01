import { getProjectDetail } from "@/lib/domain/projects";
import { fail, ok } from "@/lib/server/api-response";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectDetail(id);

  if (!project) return fail("Proyecto no encontrado", 404);

  return ok(project);
}
