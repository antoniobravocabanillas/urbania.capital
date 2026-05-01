import { createParticipant, evaluateParticipantReadiness, participantSeeds } from "@/lib/domain/participants";
import type { ParticipantInput } from "@/lib/domain/types";
import { created, ok } from "@/lib/server/api-response";

export async function GET() {
  return ok(
    participantSeeds.map((participant) => ({
      ...participant,
      readiness: evaluateParticipantReadiness(participant),
    })),
  );
}

export async function POST(request: Request) {
  const body = (await request.json()) as ParticipantInput;
  const participant = createParticipant(body);

  return created({
    ...participant,
    readiness: evaluateParticipantReadiness(participant),
  });
}
