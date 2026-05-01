import { fail, ok } from "@/lib/server/api-response";
import { marketplaceRepository } from "@/lib/server/repositories";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const offer = await marketplaceRepository.updateOffer(id, {
    amount: toNumber(body.amount),
    price: toNumber(body.price),
    spread: toNumber(body.spread),
  });

  if (!offer) return fail("Oferta no encontrada", 404);

  return ok(offer);
}

function toNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
