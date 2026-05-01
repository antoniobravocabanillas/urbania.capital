import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { buyerUnits } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function BuyersPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#ffd56a]">COMPRADORES EN PREVENTA</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Unidades disponibles</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">Separacion comercial de departamentos en proyectos estructurados por URBANIA CAPITAL S.A.</p>
      </div>
      <section className="glass overflow-hidden rounded-lg">
        <div className="grid border-b border-white/10 p-4 text-sm font-semibold text-slate-400 md:grid-cols-[1fr_100px_120px_150px_120px]">
          <span>Unidad</span><span>Area</span><span>Precio</span><span>Estado</span><span>Accion</span>
        </div>
        <div className="divide-y divide-white/10">
          {buyerUnits.map((unit) => (
            <div key={`${unit.project}-${unit.unit}`} className="grid gap-3 p-4 md:grid-cols-[1fr_100px_120px_150px_120px] md:items-center">
              <div>
                <p className="font-semibold text-white">{unit.project}</p>
                <p className="text-sm text-slate-400">Departamento {unit.unit}</p>
              </div>
              <p className="text-slate-300">{unit.area} m2</p>
              <p className="font-semibold text-white">{currency(unit.price)}</p>
              <StatusBadge status={unit.status} className="w-fit" />
              <Button disabled={unit.status !== "Disponible"} size="sm">Separar</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
