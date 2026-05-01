import { projects } from "@/lib/mock-data";
import { walletRepository } from "@/lib/server/repositories";

export async function getInvestorDashboard() {
  const rows = await walletRepository.listRows();
  const investedValue = rows.reduce((total, row) => total + row.value, 0);
  const activeProjects = new Set(rows.map((row) => row.project)).size;
  const projectedRoi =
    projects.reduce((total, project) => total + project.roi, 0) / Math.max(projects.length, 1);

  return {
    investedValue,
    referenceValue: Math.round(investedValue * 1.049),
    projectedRoi: Math.round(projectedRoi * 10) / 10,
    activeProjects,
    series: walletRepository.series(),
    actions: [
      { id: "invest", label: "Invertir", href: "/proyectos" },
      { id: "sell", label: "Vender", href: "/marketplace" },
    ],
    disclaimers: [
      "Valores calculados con datos mock.",
      "El valor de referencia no representa promesa de recompra.",
    ],
  };
}

export async function getWalletSummary() {
  const rows = await walletRepository.listRows();
  const totalUnits = rows.reduce((total, row) => total + row.units, 0);
  const currentValue = rows.reduce((total, row) => total + row.value, 0);

  return {
    totalUnits,
    currentValue,
    movements: rows.length,
    rows,
  };
}
