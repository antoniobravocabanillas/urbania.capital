import { runPropertySimulation } from "@/lib/domain/simulation";
import type { SimulationInput } from "@/lib/domain/types";
import { fail, ok } from "@/lib/server/api-response";

export async function POST(request: Request) {
  const body = (await request.json()) as SimulationInput;

  if (!body.address || !body.district || !body.area) {
    return fail("Direccion, distrito y area son obligatorios", 400);
  }

  return ok(runPropertySimulation(body));
}
