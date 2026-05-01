import { getOnboardingChecklist } from "@/lib/domain/onboarding";
import type { ParticipantRole } from "@/lib/domain/types";
import { fail, ok } from "@/lib/server/api-response";

const roles: ParticipantRole[] = ["owner", "investor", "buyer", "strategic_partner", "legal_advisor"];

export async function GET(request: Request) {
  const url = new URL(request.url);
  const role = url.searchParams.get("role") as ParticipantRole | null;

  if (!role || !roles.includes(role)) {
    return fail("Rol invalido. Usa owner, investor, buyer, strategic_partner o legal_advisor.", 400);
  }

  return ok(getOnboardingChecklist(role));
}
