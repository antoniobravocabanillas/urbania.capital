import { ok } from "@/lib/server/api-response";

export async function GET() {
  return ok({
    owner: "Familia Rivas",
    land: {
      district: "Pueblo Libre",
      area: 420,
      estimatedValue: 280000,
    },
    participation: {
      economicShare: 20,
      alternative: "3 departamentos",
      project: "Alameda Pueblo Libre",
    },
    progress: [
      { milestone: "Tasacion", status: "Completado" },
      { milestone: "Anteproyecto", status: "Completado" },
      { milestone: "Capital privado", status: "En curso" },
      { milestone: "Licencia", status: "Siguiente" },
    ],
  });
}
