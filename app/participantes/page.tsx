import { BriefcaseBusiness, FileCheck2, ShieldCheck, UserRoundCheck } from "lucide-react";
import { ParticipantForm } from "@/components/participant-form";
import { MetricCard } from "@/components/metric-card";
import { participantSeeds, evaluateParticipantReadiness, getRoleLabel } from "@/lib/domain/participants";

export default function ParticipantsPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#ffd56a]">OPERACIONES</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Participantes y cumplimiento</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">
          Alta, segmentacion y revision documental de propietarios, inversores, compradores, socios estrategicos y abogados estructuradores.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Participantes" value="128" detail="Base privada demo" />
        <MetricCard label="Verificados" value="74%" detail="Listos para operar" />
        <MetricCard label="En revision" value="19" detail="Documentacion pendiente" />
        <MetricCard label="Ticket promedio" value="USD 4,800" detail="Inversores privados" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_460px]">
        <section className="glass overflow-hidden rounded-lg">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-xl font-semibold text-white">Registro operativo</h2>
          </div>
          <div className="divide-y divide-white/10">
            {participantSeeds.map((participant) => (
              <div key={participant.id} className="grid gap-4 p-5 lg:grid-cols-[1fr_170px_120px_120px] lg:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white/8 text-[#ECAD0A]">
                    {participant.role === "legal_advisor" ? <BriefcaseBusiness size={19} /> : <UserRoundCheck size={19} />}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{participant.name}</p>
                    <p className="text-sm text-slate-400">{participant.id} · {participant.document}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300">{getRoleLabel(participant.role)}</p>
                <p className="text-sm font-semibold text-white">{evaluateParticipantReadiness(participant)}% listo</p>
                <p className="text-sm capitalize text-slate-300">{participant.status.replace("_", " ")}</p>
              </div>
            ))}
          </div>
        </section>

        <ParticipantForm />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          [ShieldCheck, "KYC / KYB", "Validacion de identidad, titularidad, poderes y origen de fondos."],
          [FileCheck2, "Documentos", "Checklists internos para contratos, partidas y declaraciones."],
          [BriefcaseBusiness, "Roles", "Permisos diferenciados para propietario, inversor, comprador y asesor legal."],
        ].map(([Icon, title, copy]) => {
          const IconComponent = Icon as typeof ShieldCheck;
          return (
            <div key={String(title)} className="glass rounded-lg p-5">
              <IconComponent className="text-[#ECAD0A]" />
              <h3 className="mt-4 font-semibold text-white">{String(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{String(copy)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
