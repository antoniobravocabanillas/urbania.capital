import { Building2, Home, Landmark, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";

export function SimulationResult({
  area,
  district,
}: {
  area: number;
  district: string;
}) {
  const floors = district === "Magdalena" ? 8 : district === "Jesus Maria" ? 6 : 7;
  const units = Math.max(12, Math.min(24, Math.round(area / 18)));
  const projectValue = area * floors * 1350;
  const constructionCost = area * floors * 780;
  const margin = ((projectValue - constructionCost) / projectValue) * 100;

  return (
    <div className="glass rounded-lg p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">Resultado preliminar</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Potencial de desarrollo residencial</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Podrias recibir 3 departamentos o 20% del proyecto, sujeto a evaluacion tecnica, legal y financiera.
          </p>
        </div>
        <Button>Solicitar evaluacion profesional</Button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Edificio estimado" value={`${floors} pisos`} detail="Segun zonificacion estimada" />
        <MetricCard label="Unidades" value={`${units} departamentos`} detail="Rango viable 12-24" />
        <MetricCard label="Valor del proyecto" value={currency(projectValue)} detail="Valor de referencia" />
        <MetricCard label="Costo construccion" value={currency(constructionCost)} detail={`${margin.toFixed(1)}% margen estimado`} />
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {[Landmark, Building2, Home, TrendingUp].map((Icon, index) => (
          <div key={index} className="rounded-md border border-white/10 bg-white/5 p-4">
            <Icon className="text-[#ECAD0A]" size={20} />
            <p className="mt-3 text-sm text-slate-300">
              {["Aporte de terreno", "Estructura profesional", "Preventa ordenada", "Seguimiento digital"][index]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
