import { projects } from "@/lib/mock-data";
import { marketplaceRepository } from "@/lib/server/repositories";
import { ok } from "@/lib/server/api-response";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const projectId = url.searchParams.get("projectId") ?? undefined;

  const offers = marketplaceRepository.listOffers(projectId).map((offer) => {
    const project = projects.find((item) => item.id === offer.projectId);
    return {
      ...offer,
      projectName: project?.name ?? "Proyecto no encontrado",
      referencePrice: project?.referencePrice,
      total: offer.amount * offer.price,
    };
  });

  return ok(offers);
}
