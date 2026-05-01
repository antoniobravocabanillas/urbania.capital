import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/mock-data";

export default function ProjectsPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">OPORTUNIDADES PRIVADAS</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Proyectos estructurados en Lima</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">Cada oportunidad incluye documentos, avance, valor de referencia y reglas internas de participacion.</p>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <p className="mt-8 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
        Aviso: la inversion inmobiliaria privada implica riesgo. Las proyecciones no garantizan resultados y la liquidez del mercado privado interno no esta garantizada.
      </p>
    </div>
  );
}
