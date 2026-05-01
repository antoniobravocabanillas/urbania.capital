import { fail, ok } from "@/lib/server/api-response";
import { participantRepository } from "@/lib/server/repositories";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const participant = await participantRepository.update(id, {
    status: typeof body.status === "string" ? body.status : undefined,
    complianceNotes: Array.isArray(body.complianceNotes)
      ? body.complianceNotes
      : typeof body.complianceNotes === "string"
        ? body.complianceNotes.split("\n").map((item: string) => item.trim()).filter(Boolean)
        : undefined,
    ticketTarget: toNumber(body.ticketTarget),
    district: typeof body.district === "string" ? body.district : undefined,
    phone: typeof body.phone === "string" ? body.phone : undefined,
    email: typeof body.email === "string" ? body.email : undefined,
  });

  if (!participant) return fail("Participante no encontrado", 404);

  return ok(participant);
}

function toNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
