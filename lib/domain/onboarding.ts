import type { ParticipantRole } from "@/lib/domain/types";

const checklists: Record<ParticipantRole, string[]> = {
  owner: ["DNI o RUC", "Partida registral", "HR/PU", "Recibo de servicios", "Autorizacion de evaluacion"],
  investor: ["DNI o RUC", "Perfil de riesgo", "Declaracion de origen de fondos", "Aceptacion de reglas privadas"],
  buyer: ["DNI", "Ficha de separacion", "Sustento de ingresos", "Aceptacion de condiciones de preventa"],
  strategic_partner: ["RUC", "Poderes vigentes", "Acuerdo de colaboracion", "Declaracion de conflictos"],
  legal_advisor: ["RUC o colegiatura", "Poder del estudio", "Alcance de revision", "Acuerdo de confidencialidad"],
};

export function getOnboardingChecklist(role: ParticipantRole) {
  return {
    role,
    checklist: checklists[role],
    nextAction: getNextAction(role),
  };
}

function getNextAction(role: ParticipantRole) {
  if (role === "owner") return "Completar evaluacion profesional del inmueble.";
  if (role === "investor") return "Validar perfil y habilitar inversion minima.";
  if (role === "buyer") return "Seleccionar unidad y generar solicitud de separacion.";
  return "Validar autorizaciones profesionales y permisos internos.";
}
