import { fail, ok } from "@/lib/server/api-response";
import { buyerRepository } from "@/lib/server/repositories";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const unit = await buyerRepository.updateUnit(id, {
    status: typeof body.status === "string" ? body.status : undefined,
    price: toNumber(body.price),
    area: toNumber(body.area),
  });

  if (!unit) return fail("Unidad no encontrada", 404);

  return ok(unit);
}

function toNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
