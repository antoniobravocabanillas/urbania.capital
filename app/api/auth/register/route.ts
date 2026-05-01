import { registerUser, type RegisterInput } from "@/lib/domain/auth";
import { created, fail } from "@/lib/server/api-response";
import { participantRepository } from "@/lib/server/repositories";

export async function POST(request: Request) {
  const body = (await request.json()) as RegisterInput;
  const result = registerUser(body);

  if (!result.ok || !result.participant) return fail("No se pudo crear el registro", 422, result.errors);

  const { password: _password, acceptTerms: _acceptTerms, ...participantInput } = body;
  const participant = result.participant;
  const persisted = await participantRepository.create({
    ...participantInput,
    code: participant.id,
    status: participant.status,
    complianceNotes: participant.complianceNotes,
  });

  return created({
    ...result,
    participant: persisted,
    user: {
      ...result.user,
      participantId: persisted.id,
    },
  });
}
