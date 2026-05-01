import { NextResponse } from "next/server";
import { createParticipant, evaluateParticipantReadiness, participantSeeds } from "@/lib/domain/participants";
import type { ParticipantInput } from "@/lib/domain/types";

export async function GET() {
  return NextResponse.json({
    data: participantSeeds.map((participant) => ({
      ...participant,
      readiness: evaluateParticipantReadiness(participant),
    })),
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as ParticipantInput;
  const participant = createParticipant(body);

  return NextResponse.json(
    {
      data: {
        ...participant,
        readiness: evaluateParticipantReadiness(participant),
      },
    },
    { status: 201 },
  );
}
