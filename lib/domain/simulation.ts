import type { SimulationInput } from "@/lib/domain/types";

const districtAssumptions = {
  "Pueblo Libre": { floors: 7, saleValueM2: 1350, constructionM2: 780 },
  Magdalena: { floors: 8, saleValueM2: 1480, constructionM2: 840 },
  "Jesus Maria": { floors: 6, saleValueM2: 1320, constructionM2: 760 },
};

export function runPropertySimulation(input: SimulationInput) {
  const assumptions = districtAssumptions[input.district];
  const buildableArea = input.area * assumptions.floors * 0.82;
  const units = Math.max(12, Math.min(24, Math.round(buildableArea / 58)));
  const projectValue = Math.round(buildableArea * assumptions.saleValueM2);
  const constructionCost = Math.round(buildableArea * assumptions.constructionM2);
  const softCosts = Math.round(projectValue * 0.11);
  const estimatedMargin = Math.round(((projectValue - constructionCost - softCosts) / projectValue) * 1000) / 10;
  const ownerOption = input.area >= 380 ? "3 departamentos o 20% del proyecto" : "2 departamentos o 16% del proyecto";

  return {
    address: input.address,
    district: input.district,
    floors: assumptions.floors,
    units,
    projectValue,
    constructionCost,
    softCosts,
    estimatedMargin,
    ownerOption,
    disclaimer: "Resultado preliminar sujeto a evaluacion profesional, legal, tecnica y financiera.",
  };
}
