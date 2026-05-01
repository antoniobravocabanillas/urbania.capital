import { NextResponse } from "next/server";
import { runPropertySimulation } from "@/lib/domain/simulation";
import type { SimulationInput } from "@/lib/domain/types";

export async function POST(request: Request) {
  const body = (await request.json()) as SimulationInput;

  if (!body.address || !body.district || !body.area) {
    return NextResponse.json({ error: "Direccion, distrito y area son obligatorios" }, { status: 400 });
  }

  return NextResponse.json({ data: runPropertySimulation(body) });
}
