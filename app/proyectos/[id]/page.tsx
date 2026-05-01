import { notFound } from "next/navigation";
import { MetricCard } from "@/components/metric-card";
import { ProjectDetailTabs } from "@/components/project-detail-tabs";
import { StatusBadge } from "@/components/status-badge";
import { projects } from "@/lib/mock-data";
import { currency, percent } from "@/lib/utils";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) notFound();

  const financed = Math.round((project.raisedCapital / project.targetCapital) * 100);

  return (
    <div className="section-shell py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">{project.district}</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{project.name}</h1>
          <p className="mt-3 text-slate-300">{project.address}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Capital objetivo" value={currency(project.targetCapital)} />
        <MetricCard label="Capital levantado" value={currency(project.raisedCapital)} />
        <MetricCard label="% financiado" value={`${financed}%`} />
        <MetricCard label="ROI proyectado" value={percent(project.roi)} />
        <MetricCard label="Duracion" value={`${project.durationMonths} meses`} />
      </div>
      <ProjectDetailTabs project={project} />
      <p className="mt-8 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
        Participaciones digitales internas sujetas a documentos privados. El valor de referencia no representa precio garantizado ni obligacion de recompra.
      </p>
    </div>
  );
}
