"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ParticipantInput, ParticipantRole } from "@/lib/domain/types";

const roles: { value: ParticipantRole; label: string; hint: string }[] = [
  { value: "owner", label: "Propietario", hint: "Aporta terreno o casa subutilizada." },
  { value: "investor", label: "Inversor privado", hint: "Accede a participaciones internas." },
  { value: "buyer", label: "Comprador", hint: "Separa unidades en preventa." },
  { value: "strategic_partner", label: "Socio estrategico", hint: "Participa en originacion o gestion." },
  { value: "legal_advisor", label: "Abogado estructurador", hint: "Revisa soporte documental." },
];

const initialForm: ParticipantInput & { password: string; acceptTerms: boolean } = {
  type: "natural",
  role: "investor",
  name: "",
  document: "",
  email: "",
  phone: "",
  district: "Pueblo Libre",
  ticketTarget: 1000,
  riskProfile: "balanced",
  password: "",
  acceptTerms: false,
};

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [nextStep, setNextStep] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setErrors([]);
    setNextStep("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const text = await response.text();
      const payload = text ? JSON.parse(text) : null;

      if (!response.ok) {
        setErrors(payload?.error?.details ?? [payload?.error?.message ?? "No se pudo crear el usuario."]);
        return;
      }

      window.localStorage.setItem("urbania_session", JSON.stringify({ token: payload.data.token, user: payload.data.user }));
      window.dispatchEvent(new Event("urbania-session-change"));
      setNextStep(payload.data.nextStep);
      setTimeout(() => router.push("/dashboard"), 900);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : "No se pudo conectar con el servidor."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass rounded-lg p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">REGISTRO</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Crear acceso privado</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            El registro crea un usuario demo y abre un expediente de participante para validacion documental.
          </p>
        </div>
        <ShieldCheck className="text-[#ECAD0A]" />
      </div>

      <div className="mt-6 grid gap-3">
        {roles.map((role) => (
          <button
            key={role.value}
            type="button"
            onClick={() => setForm({ ...form, role: role.value })}
            className={`rounded-md border p-4 text-left transition ${form.role === role.value ? "border-[#ECAD0A] bg-[#ECAD0A]/12" : "border-white/10 bg-white/5 hover:bg-white/8"}`}
          >
            <p className="font-semibold text-white">{role.label}</p>
            <p className="mt-1 text-sm text-slate-400">{role.hint}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Tipo">
          <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as ParticipantInput["type"] })}>
            <option value="natural">Persona natural</option>
            <option value="company">Empresa</option>
          </select>
        </Field>
        <Field label="Nombre / razon social">
          <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Documento">
          <input className="input" value={form.document} onChange={(e) => setForm({ ...form, document: e.target.value })} placeholder="DNI, CE o RUC" />
        </Field>
        <Field label="Correo">
          <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Telefono">
          <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </Field>
        <Field label="Contrasena">
          <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        <Field label="Distrito / interes">
          <select className="input" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>
            <option>Pueblo Libre</option>
            <option>Magdalena</option>
            <option>Jesus Maria</option>
          </select>
        </Field>
        <Field label="Ticket objetivo USD">
          <input className="input" type="number" min={1000} value={form.ticketTarget ?? 1000} onChange={(e) => setForm({ ...form, ticketTarget: Number(e.target.value) })} />
        </Field>
      </div>

      <label className="mt-5 flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        <input type="checkbox" checked={form.acceptTerms} onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })} className="mt-1" />
        Acepto que esta es una plataforma privada, con inversion de riesgo, liquidez no garantizada y participaciones digitales internas sujetas a validacion.
      </label>

      {errors.length > 0 ? (
        <div className="mt-5 rounded-md border border-red-300/20 bg-red-400/10 p-4 text-sm text-red-100">
          {errors.map((error) => <p key={error}>{error}</p>)}
        </div>
      ) : null}

      {nextStep ? (
        <div className="mt-5 rounded-md border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
          <p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={17} /> Registro creado</p>
          <p className="mt-2 text-slate-300">{nextStep}</p>
        </div>
      ) : null}

      <Button onClick={submit} disabled={loading} className="mt-6 w-full" size="lg">
        {loading ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
        Crear cuenta y expediente
      </Button>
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
