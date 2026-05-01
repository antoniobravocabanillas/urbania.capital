"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { FileText } from "lucide-react";
import { FinancialBreakdown } from "@/components/financial-breakdown";
import { MarketplaceCard } from "@/components/marketplace-card";
import { Timeline } from "@/components/timeline";
import { marketplaceOffers } from "@/lib/mock-data";
import { currency } from "@/lib/utils";
import type { projects } from "@/lib/mock-data";

type Project = (typeof projects)[number];

export function ProjectDetailTabs({ project }: { project: Project }) {
  const offers = marketplaceOffers.filter((offer) => offer.projectId === project.id);

  return (
    <Tabs.Root defaultValue="resumen" className="mt-8">
      <Tabs.List className="flex gap-2 overflow-x-auto border-b border-white/10 pb-2">
        {["resumen", "finanzas", "avance", "documentos", "marketplace"].map((tab) => (
          <Tabs.Trigger key={tab} value={tab} className="rounded-md px-4 py-2 text-sm font-semibold capitalize text-slate-300 data-[state=active]:bg-[#ECAD0A] data-[state=active]:text-[#071522]">
            {tab}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      <Tabs.Content value="resumen" className="mt-6">
        <div className="glass rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-white">{project.name}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">{project.description}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Info label="Distrito" value={project.district} />
            <Info label="Direccion" value={project.address} />
            <Info label="Producto" value={`${project.floors} pisos / ${project.units} unidades`} />
          </div>
        </div>
      </Tabs.Content>

      <Tabs.Content value="finanzas" className="mt-6">
        <div className="glass rounded-lg p-6">
          <h2 className="mb-5 text-2xl font-semibold text-white">Capital estructurado</h2>
          <FinancialBreakdown owner={project.ownerContribution} investors={project.targetCapital} presale={project.presale} debt={project.debt} />
        </div>
      </Tabs.Content>

      <Tabs.Content value="avance" className="mt-6">
        <div className="glass rounded-lg p-6">
          <h2 className="mb-5 text-2xl font-semibold text-white">Avance del proyecto</h2>
          <Timeline items={project.timeline} />
        </div>
      </Tabs.Content>

      <Tabs.Content value="documentos" className="mt-6">
        <div className="grid gap-4 md:grid-cols-2">
          {["Memorando de oportunidad", "Resumen legal", "Presupuesto de obra", "Reglas del mercado privado"].map((doc) => (
            <div key={doc} className="glass rounded-lg p-5">
              <FileText className="text-[#ECAD0A]" size={22} />
              <h3 className="mt-4 font-semibold text-white">{doc}</h3>
              <p className="mt-2 text-sm text-slate-400">Documento mock para demo institucional.</p>
            </div>
          ))}
        </div>
      </Tabs.Content>

      <Tabs.Content value="marketplace" className="mt-6">
        <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
          <div className="grid gap-4 md:grid-cols-2">
            {offers.map((offer) => (
              <MarketplaceCard key={offer.id} project={project.name} seller={offer.seller} amount={offer.amount} price={offer.price} spread={offer.spread} />
            ))}
          </div>
          <aside className="glass rounded-lg p-5">
            <p className="text-sm text-slate-400">Precio de referencia</p>
            <p className="mt-2 text-3xl font-semibold text-white">{currency(project.referencePrice)}</p>
            <p className="mt-5 text-sm text-slate-400">Ultima operacion</p>
            <p className="mt-2 text-xl font-semibold text-white">{currency(project.lastOperation)}</p>
            <div className="mt-6 space-y-2 text-sm leading-6 text-slate-300">
              <p>Mercado privado controlado.</p>
              <p>No garantiza liquidez.</p>
              <p>Solo usuarios verificados.</p>
            </div>
          </aside>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 font-semibold text-white">{value}</p>
    </div>
  );
}
