"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Participant, ParticipantInput, ParticipantRole } from "@/lib/domain/types";

const roleOptions: { value: ParticipantRole; label: string }[] = [
  { value: "owner", label: "Propietario" },
  { value: "investor", label: "Inversor privado" },
  { value: "buyer", label: "Comprador" },
  { value: "strategic_partner", label: "Socio estrategico" },
  { value: "legal_advisor", label: "Abogado estructurador" },
];

const baseInput: ParticipantInput = {
  type: "natural",
  role: "investor",
  name: "",
  document: "",
  email: "",
  phone: "",
  district: "Pueblo Libre",
  ticketTarget: 1000,
  riskProfile: "balanced",
};

export function ParticipantForm() {
  const [form, setForm] = useState<ParticipantInput>(baseInput);
  const [created, setCreated] = useState<Participant | null>(null);
  const [loading, setLoading] = useState(false);

  const roleCopy = useMemo(() => {
    if (form.role === "owner") return "Registra titularidad, distrito y estado documental del inmueble.";
    if (form.role === "investor") return "Valida ticket minimo, perfil de riesgo y origen de fondos.";
    if (form.role === "buyer") return "Prepara separacion de unidades y seguimiento comercial.";
    return "Habilita colaboracion profesional dentro de la estructura privada.";
  }, [form.role]);

  async function submit() {
    setLoading(true);
    setCreated(null);
    const response = await fetch("/api/participants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const payload = await response.json();
    setCreated(payload.data);
    setLoading(false);
  }

  return (
    <div className="glass rounded-lg p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">CREACION DE PARTICIPANTES</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Alta operativa</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">{roleCopy}</p>
        </div>
        <UserPlus className="text-[#ECAD0A]" />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Tipo">
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as ParticipantInput["type"] })} className="input">
            <option value="natural">Persona natural</option>
            <option value="company">Empresa</option>
          </select>
        </Field>
        <Field label="Rol">
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as ParticipantRole })} className="input">
            {roleOptions.map((role) => <option key={role.value} value={role.value}>{role.label}</option>)}
          </select>
        </Field>
        <Field label="Nombre / razon social">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Nombre completo" />
        </Field>
        <Field label="Documento">
          <input value={form.document} onChange={(e) => setForm({ ...form, document: e.target.value })} className="input" placeholder="DNI, CE o RUC" />
        </Field>
        <Field label="Correo">
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" placeholder="correo@empresa.com" />
        </Field>
        <Field label="Telefono">
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" placeholder="+51 999 999 999" />
        </Field>
        <Field label="Distrito / interes">
          <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="input">
            <option>Pueblo Libre</option>
            <option>Magdalena</option>
            <option>Jesus Maria</option>
          </select>
        </Field>
        <Field label="Ticket objetivo USD">
          <input type="number" min={1000} value={form.ticketTarget ?? 1000} onChange={(e) => setForm({ ...form, ticketTarget: Number(e.target.value) })} className="input" />
        </Field>
      </div>

      <Button type="button" onClick={submit} disabled={loading} className="mt-6 w-full">
        {loading ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
        Crear participante
      </Button>

      {created ? (
        <div className="mt-5 rounded-md border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="font-semibold text-emerald-100">{created.id} creado como {created.status}</p>
          <p className="mt-2 text-sm text-slate-300">{created.complianceNotes.join(". ")}</p>
        </div>
      ) : null}
    </div>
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
