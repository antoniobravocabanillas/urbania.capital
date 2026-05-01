"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2, LockKeyhole, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";

type ProjectRow = {
  id: string;
  name: string;
  district: string;
  status: string;
  targetCapital: number;
  raisedCapital: number;
  roi: number;
  referencePrice: number;
};

type ParticipantRow = {
  id: string;
  name: string;
  role: string;
  status: string;
  email: string;
  phone: string;
  ticketTarget?: number;
  complianceNotes: string[];
};

type OfferRow = {
  id: string | number;
  projectId: string;
  projectName?: string;
  seller: string;
  amount: number;
  price: number;
  spread: number;
};

type UnitRow = {
  id: string;
  project: string;
  unit: string;
  area: number;
  price: number;
  status: string;
};

export function AdminWorkspace({
  projects,
  participants,
  offers,
  units,
}: {
  projects: ProjectRow[];
  participants: ParticipantRow[];
  offers: OfferRow[];
  units: UnitRow[];
}) {
  const [active, setActive] = useState("projects");
  const [projectRows, setProjectRows] = useState(projects);
  const [participantRows, setParticipantRows] = useState(participants);
  const [offerRows, setOfferRows] = useState(offers);
  const [unitRows, setUnitRows] = useState(units);
  const [saving, setSaving] = useState("");
  const [message, setMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [brand, setBrand] = useState({
    tagline: "Estructuramos hoy los espacios que generan valor manana.",
    tone: "Banca privada, solidez institucional y vision inmobiliaria de largo plazo.",
    primary: "#021120",
    gold: "#E6AA35",
  });

  useEffect(() => {
    const raw = window.localStorage.getItem("urbania_session");
    if (!raw) return;
    const session = JSON.parse(raw);
    setIsAdmin(session?.user?.role === "admin");
  }, []);

  useEffect(() => {
    const raw = window.localStorage.getItem("urbania_brand_settings");
    if (raw) setBrand(JSON.parse(raw));
  }, []);

  const tabs = useMemo(
    () => [
      ["projects", "Proyectos"],
      ["participants", "Participantes"],
      ["offers", "Marketplace"],
      ["units", "Preventa"],
      ["brand", "Identidad"],
    ],
    [],
  );

  async function patch<T>(url: string, body: unknown, onSuccess: (data: T) => void) {
    setSaving(url);
    setMessage("");
    try {
      const response = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error?.message ?? "No se pudo actualizar.");
      onSuccess(payload.data);
      setMessage("Cambios guardados correctamente.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo actualizar.");
    } finally {
      setSaving("");
    }
  }

  function saveBrand() {
    window.localStorage.setItem("urbania_brand_settings", JSON.stringify(brand));
    setMessage("Identidad actualizada en este navegador. Para produccion, conectar tabla BrandSettings.");
  }

  return (
    <section className="glass mt-6 rounded-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Workspace editable</h2>
          <p className="mt-2 text-sm text-slate-400">Actualiza datos operativos conectados a API routes serverless.</p>
        </div>
        <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${isAdmin ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-100" : "border-[#E6AA35]/25 bg-[#E6AA35]/8 text-[#ffd56a]"}`}>
          <LockKeyhole size={14} />
          {isAdmin ? "Sesion admin activa" : "Login admin recomendado"}
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto border-b border-white/10 pb-2">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`rounded-md px-4 py-2 text-sm font-semibold ${active === id ? "bg-[#E6AA35] text-[#071522]" : "bg-white/5 text-slate-300 hover:bg-white/8"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {message ? (
        <div className="mt-5 flex items-center gap-2 rounded-md border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
          <CheckCircle2 size={16} className="text-[#E6AA35]" />
          {message}
        </div>
      ) : null}

      {active === "projects" ? (
        <div className="mt-5 space-y-4">
          {projectRows.map((project, index) => (
            <div key={project.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="grid gap-3 lg:grid-cols-[1.4fr_.8fr_.8fr_.7fr_.7fr_.7fr_auto] lg:items-end">
                <Field label="Proyecto"><input className="input" value={project.name} onChange={(event) => updateList(projectRows, setProjectRows, index, { name: event.target.value })} /></Field>
                <Field label="Estado">
                  <select className="input" value={project.status} onChange={(event) => updateList(projectRows, setProjectRows, index, { status: event.target.value })}>
                    <option>Estructuracion</option><option>Financiando</option><option>En obra</option><option>Preventa</option>
                  </select>
                </Field>
                <Field label="Objetivo"><input className="input" type="number" value={project.targetCapital} onChange={(event) => updateList(projectRows, setProjectRows, index, { targetCapital: Number(event.target.value) })} /></Field>
                <Field label="Levantado"><input className="input" type="number" value={project.raisedCapital} onChange={(event) => updateList(projectRows, setProjectRows, index, { raisedCapital: Number(event.target.value) })} /></Field>
                <Field label="ROI"><input className="input" type="number" value={project.roi} onChange={(event) => updateList(projectRows, setProjectRows, index, { roi: Number(event.target.value) })} /></Field>
                <Field label="Ref."><input className="input" type="number" value={project.referencePrice} onChange={(event) => updateList(projectRows, setProjectRows, index, { referencePrice: Number(event.target.value) })} /></Field>
                <Button onClick={() => patch<ProjectRow>(`/api/projects/${project.id}`, project, (data) => updateList(projectRows, setProjectRows, index, data))} disabled={saving === `/api/projects/${project.id}`}>
                  {saving === `/api/projects/${project.id}` ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                  Guardar
                </Button>
              </div>
              <p className="mt-3 text-xs text-slate-400">Capital: {currency(project.raisedCapital)} / {currency(project.targetCapital)}</p>
            </div>
          ))}
        </div>
      ) : null}

      {active === "participants" ? (
        <div className="mt-5 space-y-4">
          {participantRows.map((participant, index) => (
            <div key={participant.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="grid gap-3 lg:grid-cols-[1.2fr_.8fr_.8fr_1fr_1.3fr_auto] lg:items-end">
                <Field label="Participante"><input className="input" value={participant.name} disabled /></Field>
                <Field label="Rol"><input className="input" value={participant.role} disabled /></Field>
                <Field label="Estado">
                  <select className="input" value={participant.status} onChange={(event) => updateList(participantRows, setParticipantRows, index, { status: event.target.value })}>
                    <option value="draft">draft</option><option value="pending_review">pending_review</option><option value="verified">verified</option><option value="rejected">rejected</option>
                  </select>
                </Field>
                <Field label="Ticket"><input className="input" type="number" value={participant.ticketTarget ?? 0} onChange={(event) => updateList(participantRows, setParticipantRows, index, { ticketTarget: Number(event.target.value) })} /></Field>
                <Field label="Notas"><textarea className="input min-h-11" value={participant.complianceNotes.join("\n")} onChange={(event) => updateList(participantRows, setParticipantRows, index, { complianceNotes: event.target.value.split("\n") })} /></Field>
                <Button onClick={() => patch<ParticipantRow>(`/api/participants/${participant.id}`, participant, (data) => updateList(participantRows, setParticipantRows, index, data))} disabled={saving === `/api/participants/${participant.id}`}>
                  {saving === `/api/participants/${participant.id}` ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                  Guardar
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {active === "offers" ? (
        <div className="mt-5 space-y-4">
          {offerRows.map((offer, index) => (
            <div key={String(offer.id)} className="grid gap-3 rounded-lg border border-white/10 bg-white/5 p-4 lg:grid-cols-[1.5fr_.8fr_.8fr_.8fr_auto] lg:items-end">
              <Field label="Proyecto"><input className="input" value={offer.projectName ?? offer.projectId} disabled /></Field>
              <Field label="Cantidad"><input className="input" type="number" value={offer.amount} onChange={(event) => updateList(offerRows, setOfferRows, index, { amount: Number(event.target.value) })} /></Field>
              <Field label="Precio"><input className="input" type="number" value={offer.price} onChange={(event) => updateList(offerRows, setOfferRows, index, { price: Number(event.target.value) })} /></Field>
              <Field label="Spread"><input className="input" type="number" value={offer.spread} onChange={(event) => updateList(offerRows, setOfferRows, index, { spread: Number(event.target.value) })} /></Field>
              <Button onClick={() => patch<OfferRow>(`/api/marketplace/offers/${offer.id}`, offer, (data) => updateList(offerRows, setOfferRows, index, { ...offer, ...data }))} disabled={saving === `/api/marketplace/offers/${offer.id}`}>
                {saving === `/api/marketplace/offers/${offer.id}` ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                Guardar
              </Button>
            </div>
          ))}
        </div>
      ) : null}

      {active === "units" ? (
        <div className="mt-5 space-y-4">
          {unitRows.map((unit, index) => (
            <div key={unit.id} className="grid gap-3 rounded-lg border border-white/10 bg-white/5 p-4 lg:grid-cols-[1.4fr_.5fr_.7fr_.8fr_auto] lg:items-end">
              <Field label="Proyecto"><input className="input" value={`${unit.project} / ${unit.unit}`} disabled /></Field>
              <Field label="Area"><input className="input" type="number" value={unit.area} onChange={(event) => updateList(unitRows, setUnitRows, index, { area: Number(event.target.value) })} /></Field>
              <Field label="Precio"><input className="input" type="number" value={unit.price} onChange={(event) => updateList(unitRows, setUnitRows, index, { price: Number(event.target.value) })} /></Field>
              <Field label="Estado">
                <select className="input" value={unit.status} onChange={(event) => updateList(unitRows, setUnitRows, index, { status: event.target.value })}>
                  <option>Disponible</option><option>Reservado</option><option>Vendido</option>
                </select>
              </Field>
              <Button onClick={() => patch<UnitRow>(`/api/buyers/units/${unit.id}`, unit, (data) => updateList(unitRows, setUnitRows, index, data))} disabled={saving === `/api/buyers/units/${unit.id}`}>
                {saving === `/api/buyers/units/${unit.id}` ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                Guardar
              </Button>
            </div>
          ))}
        </div>
      ) : null}

      {active === "brand" ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <Field label="Tagline"><input className="input" value={brand.tagline} onChange={(event) => setBrand({ ...brand, tagline: event.target.value })} /></Field>
          <Field label="Tono institucional"><input className="input" value={brand.tone} onChange={(event) => setBrand({ ...brand, tone: event.target.value })} /></Field>
          <Field label="Azul principal"><input className="input" value={brand.primary} onChange={(event) => setBrand({ ...brand, primary: event.target.value })} /></Field>
          <Field label="Dorado"><input className="input" value={brand.gold} onChange={(event) => setBrand({ ...brand, gold: event.target.value })} /></Field>
          <div className="lg:col-span-2">
            <Button onClick={saveBrand}><Save size={16} /> Guardar identidad</Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-300">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function updateList<T>(items: T[], setter: (items: T[]) => void, index: number, patch: Partial<T>) {
  setter(items.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
}
