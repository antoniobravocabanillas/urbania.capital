import type { Participant, ParticipantInput } from "@/lib/domain/types";

const roleLabels = {
  owner: "Propietario",
  investor: "Inversor privado",
  buyer: "Comprador",
  strategic_partner: "Socio estrategico",
  legal_advisor: "Abogado estructurador",
};

export const participantSeeds: Participant[] = [
  {
    id: "UC-P-1001",
    type: "natural",
    role: "owner",
    name: "Familia Rivas",
    document: "DNI 40122987",
    email: "propietario@demo.pe",
    phone: "+51 999 120 430",
    district: "Pueblo Libre",
    status: "verified",
    createdAt: "2026-04-12T10:30:00.000Z",
    complianceNotes: ["Identidad validada", "Titularidad pendiente de partida literal actualizada"],
  },
  {
    id: "UC-P-1002",
    type: "natural",
    role: "investor",
    name: "Inversor Privado 2841",
    document: "DNI 46810231",
    email: "inversor@demo.pe",
    phone: "+51 988 420 110",
    ticketTarget: 5000,
    riskProfile: "balanced",
    status: "verified",
    createdAt: "2026-04-18T15:20:00.000Z",
    complianceNotes: ["Perfil de riesgo completo", "Declaracion de origen de fondos recibida"],
  },
  {
    id: "UC-P-1003",
    type: "company",
    role: "legal_advisor",
    name: "Estudio Legal Estructura",
    document: "RUC 20601844321",
    email: "legal@demo.pe",
    phone: "+51 1 640 2300",
    status: "pending_review",
    createdAt: "2026-04-25T09:00:00.000Z",
    complianceNotes: ["Revision de poderes en proceso"],
  },
];

export function getRoleLabel(role: Participant["role"]) {
  return roleLabels[role];
}

export function createParticipant(input: ParticipantInput): Participant {
  const complianceNotes = validateParticipant(input);

  return {
    ...input,
    id: `UC-P-${Math.floor(1000 + Math.random() * 9000)}`,
    status: complianceNotes.length === 0 ? "pending_review" : "draft",
    createdAt: new Date().toISOString(),
    complianceNotes: complianceNotes.length === 0 ? ["Pendiente de revision documental"] : complianceNotes,
  };
}

export function validateParticipant(input: ParticipantInput) {
  const notes: string[] = [];

  if (input.name.trim().length < 3) notes.push("Nombre o razon social incompleta");
  if (!input.email.includes("@")) notes.push("Correo electronico invalido");
  if (input.phone.replace(/\D/g, "").length < 7) notes.push("Telefono incompleto");
  if (input.document.trim().length < 6) notes.push("Documento de identidad o RUC incompleto");
  if (input.role === "investor" && (!input.ticketTarget || input.ticketTarget < 1000)) {
    notes.push("El ticket minimo para inversores es USD 1,000");
  }
  if (input.role === "owner" && !input.district) notes.push("El propietario debe indicar distrito del inmueble");

  return notes;
}

export function evaluateParticipantReadiness(participant: Participant) {
  const base = participant.status === "verified" ? 85 : participant.status === "pending_review" ? 62 : 38;
  const penalty = Math.min(participant.complianceNotes.length * 8, 24);
  return Math.max(20, base - penalty);
}
