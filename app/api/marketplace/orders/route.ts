import { priceMarketplaceOrder } from "@/lib/domain/investments";
import type { MarketplaceOrderInput } from "@/lib/domain/types";
import { created, fail } from "@/lib/server/api-response";

export async function POST(request: Request) {
  const body = (await request.json()) as MarketplaceOrderInput;
  const result = await priceMarketplaceOrder(body);

  if (!result.accepted) return fail(result.reason ?? "Orden no aceptada", 422);

  return created(result);
}
