import { projects } from "@/lib/mock-data";
import { marketplaceRepository } from "@/lib/server/repositories";
import { ok } from "@/lib/server/api-response";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const projectId = url.searchParams.get("projectId") ?? undefined;

  const allProjects = await Promise.resolve(projects);
  const offers = (await marketplaceRepository.listOffers(projectId)).map((offer) => {
    const project = allProjects.find((item) => item.id === offer.projectId);
    return {
      ...offer,
      projectName: project?.name ?? "Proyecto no encontrado",
      referencePrice: project?.referencePrice,
      total: offer.amount * offer.price,
    };
  });

  return ok(offers);
}
