import { projectRepository } from "@/lib/server/repositories";

export async function getProjectPipeline(filters?: { district?: string; status?: string }) {
  const projects = await projectRepository.list(filters);
  return projects.map(enrichProject);
}

export async function getProjectDetail(id: string) {
  const project = await projectRepository.findById(id);
  if (!project) return null;

  return {
    ...enrichProject(project),
    documents: [
      { id: "memo", name: "Memorando de oportunidad", status: "Disponible" },
      { id: "legal", name: "Resumen legal", status: "En revision" },
      { id: "budget", name: "Presupuesto de obra", status: "Disponible" },
      { id: "market-rules", name: "Reglas del mercado privado", status: "Disponible" },
    ],
    riskNotes: [
      "Inversion inmobiliaria privada con riesgo.",
      "El ROI es proyectado y no garantizado.",
      "La liquidez del mercado privado interno no esta garantizada.",
    ],
  };
}

function enrichProject(project: Awaited<ReturnType<typeof projectRepository.list>>[number]) {
  const financedPercent = Math.round((project.raisedCapital / project.targetCapital) * 100);
  const totalStructuredCapital = project.ownerContribution + project.targetCapital + project.presale + project.debt;
  const fundingGap = Math.max(project.targetCapital - project.raisedCapital, 0);

  return {
    ...project,
    financedPercent,
    fundingGap,
    totalStructuredCapital,
    minimumTicketAllowed: project.minInvestment,
  };
}
