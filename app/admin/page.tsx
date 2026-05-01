import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ClipboardCheck,
  FileText,
  Landmark,
  LineChart,
  Paintbrush,
  Settings2,
  ShieldCheck,
  Store,
  UsersRound,
} from "lucide-react";
import { AdminWorkspace } from "@/components/admin/admin-workspace";
import { UrbaniaLogo } from "@/components/brand/urbania-logo";
import { MetricCard } from "@/components/metric-card";
import { Button } from "@/components/ui/button";
import { getAdminSummary } from "@/lib/domain/admin";
import { getProjectPipeline } from "@/lib/domain/projects";
import { marketplaceRepository, participantRepository, buyerRepository } from "@/lib/server/repositories";
import { currency } from "@/lib/utils";

const adminModules = [
  { icon: Building2, title: "Proyectos", copy: "Editar capital objetivo, estado, ROI, hitos y documentos.", href: "/proyectos" },
  { icon: UsersRound, title: "Participantes", copy: "Aprobar propietarios, inversores, compradores y asesores.", href: "/participantes" },
  { icon: Store, title: "Marketplace", copy: "Moderar ofertas, referencia interna y operaciones privadas.", href: "/marketplace" },
  { icon: Landmark, title: "Propietarios", copy: "Gestionar terrenos, alternativas de pago y participacion.", href: "/propietario" },
  { icon: FileText, title: "Documentos", copy: "Checklist legal, presupuestos, contratos y reglas internas.", href: "/admin" },
  { icon: Paintbrush, title: "Identidad", copy: "Control de marca, logos, colores y tono institucional.", href: "/admin" },
];

export default async function AdminPage() {
  const [summary, projects, participants, offers, units] = await Promise.all([
    getAdminSummary(),
    getProjectPipeline(),
    participantRepository.list(),
    marketplaceRepository.listOffers(),
    buyerRepository.listUnits(),
  ]);
  const offersWithProjects = offers.map((offer) => ({
    ...offer,
    projectName: projects.find((project) => project.id === offer.projectId)?.name ?? offer.projectId,
  }));

  return (
    <div className="section-shell py-10">
      <div className="mb-8 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">PANEL ADMINISTRADOR</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Centro de gestion URBANIA CAPITAL S.A.</h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            Desde este panel se administra la operacion completa: proyectos, participantes, documentos, mercado privado, preventa, identidad corporativa y reportes ejecutivos.
          </p>
        </div>
        <div className="glass rounded-lg p-5">
          <UrbaniaLogo />
          <div className="mt-5 rounded-md border border-[#E6AA35]/25 bg-[#E6AA35]/8 p-3 text-sm text-[#ffd56a]">
            Admin demo: admin@urbania.capital / UrbaniaAdmin123
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-300">
            Identidad institucional: azul profundo, dorado arquitectonico, alto contraste y lenguaje de banca privada.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Proyectos activos" value={`${summary.metrics.projects}`} detail={`${summary.metrics.fundedPercent}% capital levantado`} />
        <MetricCard label="Capital objetivo" value={currency(summary.metrics.totalTargetCapital)} detail="Pipeline total" />
        <MetricCard label="Participantes" value={`${summary.metrics.participants}`} detail={`${summary.metrics.pendingParticipants} en revision`} />
        <MetricCard label="Unidades disponibles" value={`${summary.metrics.availableUnits}`} detail="Preventa comercial" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_390px]">
        <section className="glass rounded-lg p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Modulos de administracion</h2>
              <p className="mt-2 text-sm text-slate-400">Arquitectura operativa para escalar a producto real.</p>
            </div>
            <Button variant="secondary">
              <Settings2 size={17} />
              Configurar permisos
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {adminModules.map((module) => (
              <Link key={module.title} href={module.href} className="rounded-lg border border-white/10 bg-white/5 p-5 transition hover:border-[#E6AA35]/40 hover:bg-white/8">
                <module.icon className="text-[#E6AA35]" size={24} />
                <h3 className="mt-4 font-semibold text-white">{module.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{module.copy}</p>
              </Link>
            ))}
          </div>
        </section>

        <aside className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Operaciones pendientes</h2>
          <div className="mt-5 space-y-3">
            {summary.operations.map((operation) => (
              <div key={operation.label} className="rounded-md border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{operation.label}</p>
                  <span className="text-xl font-semibold text-[#ffd56a]">{operation.value}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{operation.status}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[420px_1fr]">
        <section className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Identidad corporativa</h2>
          <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-white">
            <Image
              src="/brand/urbania-identity-board.png"
              alt="Manual visual de URBANIA CAPITAL"
              width={1536}
              height={1024}
              className="h-auto w-full"
              priority
            />
          </div>
        </section>

        <section className="glass rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white">Flujo de actualizacion</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              [ClipboardCheck, "1. Captura", "Registrar datos de proyecto, terreno, participante u oferta."],
              [ShieldCheck, "2. Revision", "Validar compliance, documentos y permisos del rol."],
              [LineChart, "3. Publicacion", "Actualizar dashboard, proyectos, marketplace y reportes."],
              [FileText, "4. Auditoria", "Guardar historial de cambios para abogados y socios."],
            ].map(([Icon, title, copy]) => {
              const IconComponent = Icon as typeof ClipboardCheck;
              return (
                <div key={String(title)} className="rounded-md border border-white/10 bg-white/5 p-4">
                  <IconComponent className="text-[#E6AA35]" />
                  <h3 className="mt-4 font-semibold text-white">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{String(copy)}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 rounded-lg border border-[#E6AA35]/25 bg-[#E6AA35]/8 p-5">
            <p className="font-semibold text-[#ffd56a]">Proxima fase tecnica</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Agregar roles admin, formularios CRUD conectados a Prisma, auditoria de cambios y almacenamiento de documentos.
            </p>
          </div>
        </section>
      </div>

      <AdminWorkspace projects={projects} participants={participants} offers={offersWithProjects} units={units} />
    </div>
  );
}
