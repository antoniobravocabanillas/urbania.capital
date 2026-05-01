import { Building2, Landmark, LineChart, Percent } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { Timeline } from "@/components/timeline";

export default function OwnerPage() {
  return (
    <div className="section-shell py-10">
      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        <section>
          <p className="text-sm font-semibold text-[#ffd56a]">PORTAL DEL PROPIETARIO</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Tu propiedad se transforma en un activo inmobiliario desarrollado profesionalmente.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">Visualiza el valor estimado del terreno aportado, tu participacion economica, el avance tecnico y la estructura del proyecto.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <MetricCard label="Terreno aportado" value="420 m2" detail="Pueblo Libre" />
            <MetricCard label="Valor estimado" value="USD 280,000" detail="Sujeto a tasacion" />
            <MetricCard label="Participacion" value="20%" detail="O 3 departamentos equivalentes" />
            <MetricCard label="Proyecto" value="Alameda Pueblo Libre" detail="7 pisos / 18 unidades" />
          </div>
        </section>
        <aside className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Avance</h2>
          <div className="mt-6">
            <Timeline items={[["Tasacion", "Completado"], ["Anteproyecto", "Completado"], ["Capital privado", "En curso"], ["Licencia", "Siguiente"], ["Obra", "Programado"]]} />
          </div>
        </aside>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[Landmark, Building2, Percent, LineChart].map((Icon, index) => (
          <div key={index} className="glass rounded-lg p-5">
            <Icon className="text-[#ECAD0A]" />
            <p className="mt-4 text-sm leading-6 text-slate-300">{["Aporte no dinerario documentado", "Desarrollo profesional 6-8 pisos", "Participacion economica privada", "Reportes de avance y presupuesto"][index]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
