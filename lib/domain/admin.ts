import { getProjectPipeline } from "@/lib/domain/projects";
import { participantRepository, marketplaceRepository, buyerRepository } from "@/lib/server/repositories";

export async function getAdminSummary() {
  const [projects, participants, offers, units] = await Promise.all([
    getProjectPipeline(),
    participantRepository.list(),
    marketplaceRepository.listOffers(),
    buyerRepository.listUnits(),
  ]);

  const totalTargetCapital = projects.reduce((total, project) => total + project.targetCapital, 0);
  const totalRaisedCapital = projects.reduce((total, project) => total + project.raisedCapital, 0);
  const pendingParticipants = participants.filter((participant) => participant.status !== "verified").length;
  const availableUnits = units.filter((unit) => unit.status === "Disponible").length;

  return {
    metrics: {
      projects: projects.length,
      totalTargetCapital,
      totalRaisedCapital,
      fundedPercent: Math.round((totalRaisedCapital / Math.max(totalTargetCapital, 1)) * 100),
      participants: participants.length,
      pendingParticipants,
      marketplaceOffers: offers.length,
      availableUnits,
    },
    operations: [
      { label: "Participantes pendientes", value: pendingParticipants, status: "Revision documental" },
      { label: "Ofertas activas", value: offers.length, status: "Mercado privado" },
      { label: "Unidades disponibles", value: availableUnits, status: "Preventa" },
      { label: "Proyectos financiando", value: projects.filter((project) => project.status === "Financiando").length, status: "Capital privado" },
    ],
    modules: [
      "Proyectos y estructuracion",
      "Participantes y compliance",
      "Marketplace interno",
      "Wallet y movimientos",
      "Preventa de unidades",
      "Contenido e identidad corporativa",
      "Documentos legales",
      "Reportes ejecutivos",
    ],
  };
}
