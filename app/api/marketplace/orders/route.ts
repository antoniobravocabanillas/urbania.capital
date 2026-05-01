import { NextResponse } from "next/server";
import { priceMarketplaceOrder } from "@/lib/domain/investments";
import type { MarketplaceOrderInput } from "@/lib/domain/types";

export async function POST(request: Request) {
  const body = (await request.json()) as MarketplaceOrderInput;
  const result = priceMarketplaceOrder(body);

  return NextResponse.json({ data: result }, { status: result.accepted ? 201 : 422 });
}
