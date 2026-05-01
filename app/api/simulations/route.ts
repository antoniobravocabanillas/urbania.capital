import { runPropertySimulation } from "@/lib/domain/simulation";
import type { SimulationInput } from "@/lib/domain/types";
import { fail, ok } from "@/lib/server/api-response";
import { hasDatabaseUrl, prisma } from "@/lib/server/db";

export async function POST(request: Request) {
  const body = (await request.json()) as SimulationInput;

  if (!body.address || !body.district || !body.area) {
    return fail("Direccion, distrito y area son obligatorios", 400);
  }

  const result = runPropertySimulation(body);

  if (hasDatabaseUrl()) {
    await prisma.propertySimulation.create({
      data: {
        address: body.address,
        district: body.district,
        area: body.area,
        zoning: body.zoning,
        propertyState: body.propertyState,
        floors: result.floors,
        units: result.units,
        projectValue: result.projectValue,
        constructionCost: result.constructionCost,
        softCosts: result.softCosts,
        estimatedMargin: result.estimatedMargin,
        ownerOption: result.ownerOption,
      },
    });
  }

  return ok(result);
}
