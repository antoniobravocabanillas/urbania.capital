import { registerUser, type RegisterInput } from "@/lib/domain/auth";
import { created, fail } from "@/lib/server/api-response";
import { participantRepository } from "@/lib/server/repositories";

export async function POST(request: Request) {
  try {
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
  } catch (error) {
    return fail("No se pudo crear el registro", 500, normalizeRegisterError(error));
  }
}

function normalizeRegisterError(error: unknown) {
  if (error instanceof Error) {
    if (error.message.includes("Unique constraint")) {
      return ["Ya existe una cuenta con ese correo o documento."];
    }
    if (error.message.includes("does not exist") || error.message.includes("P2021")) {
      return ["La base de datos todavia no esta inicializada. Vuelve a desplegar en Netlify con DATABASE_URL configurado."];
    }
    return [error.message];
  }

  return ["Error inesperado en el servidor."];
}
