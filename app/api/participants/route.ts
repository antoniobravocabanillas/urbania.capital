import { createParticipant, evaluateParticipantReadiness } from "@/lib/domain/participants";
import type { ParticipantInput } from "@/lib/domain/types";
import { created, ok } from "@/lib/server/api-response";
import { participantRepository } from "@/lib/server/repositories";

export async function GET() {
  const participants = await participantRepository.list();
  return ok(
    participants.map((participant) => ({
      ...participant,
      readiness: evaluateParticipantReadiness(participant),
    })),
  );
}

export async function POST(request: Request) {
  const body = (await request.json()) as ParticipantInput;
  const participant = createParticipant(body);
  const persisted = await participantRepository.create({
    ...body,
    code: participant.id,
    status: participant.status,
    complianceNotes: participant.complianceNotes,
  });

  return created({
    ...persisted,
    readiness: evaluateParticipantReadiness(persisted),
  });
}
