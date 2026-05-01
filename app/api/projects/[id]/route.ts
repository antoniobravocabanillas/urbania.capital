import { getProjectDetail } from "@/lib/domain/projects";
import { fail, ok } from "@/lib/server/api-response";
import { projectRepository } from "@/lib/server/repositories";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectDetail(id);

  if (!project) return fail("Proyecto no encontrado", 404);

  return ok(project);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const project = await projectRepository.update(id, normalizeProjectPayload(body));

  if (!project) return fail("Proyecto no encontrado", 404);

  return ok(project);
}

function normalizeProjectPayload(body: Record<string, unknown>) {
  return {
    name: typeof body.name === "string" ? body.name : undefined,
    district: typeof body.district === "string" ? body.district : undefined,
    status: typeof body.status === "string" ? body.status : undefined,
    description: typeof body.description === "string" ? body.description : undefined,
    targetCapital: toNumber(body.targetCapital),
    raisedCapital: toNumber(body.raisedCapital),
    roi: toNumber(body.roi),
    durationMonths: toNumber(body.durationMonths),
    minInvestment: toNumber(body.minInvestment),
    referencePrice: toNumber(body.referencePrice),
    lastOperation: toNumber(body.lastOperation),
  };
}

function toNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
