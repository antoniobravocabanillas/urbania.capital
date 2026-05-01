import Link from "next/link";
import { ArrowUpRight, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { currency, percent } from "@/lib/utils";
import type { projects } from "@/lib/mock-data";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  const financed = Math.round((project.raisedCapital / project.targetCapital) * 100);

  return (
    <article className="glass rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-[#ffd56a]">{project.district}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{project.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{project.description}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-md border border-white/10 bg-white/5 p-3">
          <p className="flex items-center gap-2 text-xs text-slate-400"><DollarSign size={14} /> Capital objetivo</p>
          <p className="mt-2 font-semibold text-white">{currency(project.targetCapital)}</p>
        </div>
        <div className="rounded-md border border-white/10 bg-white/5 p-3">
          <p className="flex items-center gap-2 text-xs text-slate-400"><Clock size={14} /> Duracion</p>
          <p className="mt-2 font-semibold text-white">{project.durationMonths} meses</p>
        </div>
      </div>
      <div className="mt-5">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Financiado</span>
          <span className="font-semibold text-white">{financed}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-[#ECAD0A]" style={{ width: `${financed}%` }} />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">ROI proyectado</p>
          <p className="text-lg font-semibold text-white">{percent(project.roi)}</p>
        </div>
        <Button asChild>
          <Link href={`/proyectos/${project.id}`}>
            Ver detalle <ArrowUpRight size={16} />
          </Link>
        </Button>
      </div>
    </article>
  );
}
