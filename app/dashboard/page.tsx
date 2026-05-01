import Link from "next/link";
import { ArrowUpRight, HandCoins, Store } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PortfolioChart } from "@/components/portfolio-chart";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#ffd56a]">DASHBOARD INVERSOR</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Portafolio privado</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Valor total invertido" value="USD 30,890" detail="3 proyectos activos" />
        <MetricCard label="ROI proyectado" value="18.7%" detail="Promedio ponderado" />
        <MetricCard label="Proyectos activos" value="3" detail="Lima moderna" />
        <MetricCard label="Valor de referencia" value="USD 32,410" detail="No garantizado" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <section className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Evolucion del portafolio</h2>
          <PortfolioChart />
        </section>
        <aside className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Acciones</h2>
          <div className="mt-5 grid gap-3">
            <Button asChild size="lg"><Link href="/proyectos"><HandCoins size={18} /> Invertir</Link></Button>
            <Button asChild variant="secondary" size="lg"><Link href="/marketplace"><Store size={18} /> Vender</Link></Button>
          </div>
          <div className="mt-7 space-y-3">
            {projects.map((project) => (
              <Link key={project.id} href={`/proyectos/${project.id}`} className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 p-3 text-sm text-slate-300 hover:bg-white/8">
                {project.name}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
