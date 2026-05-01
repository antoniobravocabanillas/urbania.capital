import { projects } from "@/lib/mock-data";
import { participantSeeds } from "@/lib/domain/participants";
import type { MarketplaceOrderInput } from "@/lib/domain/types";
import { marketplaceRepository, participantRepository, projectRepository } from "@/lib/server/repositories";

export async function evaluateInvestmentEligibility(participantId: string, amountUsd: number) {
  const participant = (await participantRepository.findById(participantId)) ?? participantSeeds.find((item) => item.id === participantId);

  if (!participant) return { approved: false, reason: "Participante no encontrado" };
  if (participant.role !== "investor") return { approved: false, reason: "Solo inversores pueden invertir en participaciones internas" };
  if (participant.status !== "verified") return { approved: false, reason: "El participante debe estar verificado" };
  if (amountUsd < 1000) return { approved: false, reason: "Ticket minimo USD 1,000" };

  return { approved: true, reason: "Elegible para revision y firma documental" };
}

export async function priceMarketplaceOrder(input: MarketplaceOrderInput) {
  const project = (await projectRepository.findById(input.projectId)) ?? projects.find((item) => item.id === input.projectId);
  if (!project) return { accepted: false, reason: "Proyecto no encontrado" };

  const total = input.amount * input.limitPrice;
  const eligibility = await evaluateInvestmentEligibility(input.participantId, total);
  if (!eligibility.approved) return { accepted: false, reason: eligibility.reason };

  const spread = ((input.limitPrice - project.referencePrice) / project.referencePrice) * 100;
  const similarOffers = await marketplaceRepository.listOffers(input.projectId);

  return {
    accepted: true,
    project: project.name,
    total,
    referencePrice: project.referencePrice,
    spread: Math.round(spread * 10) / 10,
    availableOffers: similarOffers.length,
    settlement: "Operacion sujeta a validacion privada y documentacion interna.",
  };
}
